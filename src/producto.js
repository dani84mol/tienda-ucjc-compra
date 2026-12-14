// Lógica de dominio de productos, líneas de carrito, monedas y persistencia para Compra C.
// Cumple Opción A (Mesa 14/12): carrito mono-moneda agregado por productoId.

export const CLAVE_GUARDADO = 'ucjc-compra:carrito';
export const MAX_POR_LINEA = 99;

// La moneda NO se elige en Compra: la marca el catálogo con moneda-cambiada@1.
// Internamente cada línea guarda el precio base en EUR; al pintar o emitir eventos en otra moneda
// se reexpresa con el tipo de referencia del BCE (16/11/2026), redondeando hacia abajo.
export const MONEDAS = {
  EUR: { simbolo: '€', nombre: 'euros', tasa: 1 },
  USD: { simbolo: '$', nombre: 'dólares', tasa: 1.1014 },
  GBP: { simbolo: '£', nombre: 'libras', tasa: 0.8345 },
};

// ---------- Utilidades monetarias ----------
export const aCent = (euros) => Math.round(euros * 100);
export const deCent = (cent) => cent / 100;
export const enMoneda = (precioEur, moneda) => Math.floor(aCent(precioEur) * MONEDAS[moneda].tasa + 1e-9);
export const aEurosDesdeMoneda = (precioEnMoneda, moneda) => {
  if (moneda === 'EUR') return deCent(aCent(precioEnMoneda));
  return deCent(Math.ceil((aCent(precioEnMoneda) - 1e-9) / MONEDAS[moneda].tasa));
};
export const importe = (cent, moneda = 'EUR') => `${deCent(cent).toFixed(2).replace('.', ',')} ${MONEDAS[moneda].simbolo}`;

export function nuevoPedidoId() {
  const fecha = new Date().toISOString().slice(0, 10).replaceAll('-', '');
  const azar = (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(16).slice(2))
    .replaceAll('-', '')
    .slice(0, 6)
    .toUpperCase();
  return `PED-${fecha}-${azar}`;
}

// ---------- Líneas del carrito (Opción A: una línea por productoId) ----------
export const claveLinea = (l) => String(l.productoId);

// Valida el detail de anadir-al-carrito@1 (4 campos, precio en EUR) o anadir-al-carrito@2 (5 campos, precio en moneda).
export function productoValido(d, { exigirMoneda = false } = {}) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return null;
  const productoId = d.productoId == null ? '' : String(d.productoId).trim();
  const nombre = typeof d.nombre === 'string' ? d.nombre.trim() : '';
  const precio = Number(d.precio);
  const cantidad = Number(d.cantidad);
  if (!productoId || !nombre) return null;
  if (!Number.isFinite(precio) || precio < 0) return null;
  if (!Number.isInteger(cantidad) || cantidad < 1) return null;

  if (exigirMoneda) {
    if (typeof d.moneda !== 'string' || !(d.moneda in MONEDAS)) return null;
    return {
      productoId,
      nombre,
      precio: aEurosDesdeMoneda(precio, d.moneda),
      cantidad,
      monedaOrigen: d.moneda,
    };
  }

  return { productoId, nombre, precio, cantidad, monedaOrigen: 'EUR' };
}

// Valida seleccion-cambiada@1: producto abierto o { productoId: null, nombre: null, precio: null, momento }
export function seleccionValida(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return { ok: false };
  if (typeof d.momento !== 'string' || !Number.isFinite(Date.parse(d.momento))) return { ok: false };

  if (d.productoId === null && d.nombre === null && d.precio === null) {
    return { ok: true, seleccion: null };
  }

  const productoId = typeof d.productoId === 'string' ? d.productoId.trim() : '';
  const nombre = typeof d.nombre === 'string' ? d.nombre.trim() : '';
  const precio = Number(d.precio);
  if (!productoId || !nombre || !Number.isFinite(precio) || precio < 0) {
    return { ok: false };
  }

  return {
    ok: true,
    seleccion: { productoId, nombre, precio },
  };
}

// Valida una línea guardada (agregada por productoId).
export function lineaGuardada(d) {
  const p = productoValido(d);
  if (!p) return null;
  const campana = typeof d.campana === 'string' && d.campana ? d.campana : null;
  const etiqueta = campana && typeof d.etiqueta === 'string' && d.etiqueta ? d.etiqueta : campana;
  return {
    productoId: p.productoId,
    nombre: p.nombre,
    precio: p.precio,
    cantidad: Math.min(MAX_POR_LINEA, p.cantidad),
    campana,
    etiqueta,
  };
}

export function claveStorageUsuario(usuarioId = null) {
  const id = usuarioId != null && String(usuarioId).trim() !== '' ? String(usuarioId).trim() : 'invitado';
  return `${CLAVE_GUARDADO}:${id}`;
}

export function fusionarLineas(destino, origen) {
  const resultado = [];
  for (const linea of [...destino, ...origen]) {
    const existente = resultado.find((x) => claveLinea(x) === claveLinea(linea));
    if (existente) {
      existente.cantidad = Math.min(MAX_POR_LINEA, existente.cantidad + linea.cantidad);
      existente.precio = linea.precio;
      existente.nombre = linea.nombre;
      existente.campana = linea.campana ?? null;
      existente.etiqueta = linea.etiqueta ?? null;
    } else {
      resultado.push({ ...linea, cantidad: Math.min(MAX_POR_LINEA, linea.cantidad) });
    }
  }
  return resultado;
}

export const guardado = {
  leer(usuarioId = null) {
    try {
      const clave = claveStorageUsuario(usuarioId);
      let crudo = localStorage.getItem(clave);

      // Migración retrocompatible desde la clave única antigua 'ucjc-compra:carrito'
      if (crudo == null && !usuarioId) {
        const legado = localStorage.getItem(CLAVE_GUARDADO);
        if (legado != null) {
          crudo = legado;
          localStorage.setItem(clave, legado);
          localStorage.removeItem(CLAVE_GUARDADO);
        }
      }

      const datos = JSON.parse(crudo || '[]');
      if (!Array.isArray(datos)) return [];
      return fusionarLineas([], datos.map(lineaGuardada).filter(Boolean));
    } catch {
      return [];
    }
  },
  escribir(lineas, usuarioId = null) {
    try {
      localStorage.setItem(claveStorageUsuario(usuarioId), JSON.stringify(lineas));
    } catch {
      /* sin almacenamiento: el carrito vive solo en memoria */
    }
  },
};