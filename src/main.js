// Compra C · <ucjc-compra>
// Cumple presentacion-campus@1: colores, tipografía, radios y espacios salen de --ucjc-* (con valor
// de reserva), sin la marca «important», y todo listener puesto en window se quita en disconnectedCallback.
import { ESTILOS } from './estilos.js';
import {
  MAX_POR_LINEA,
  MONEDAS,
  aCent,
  deCent,
  enMoneda,
  importe,
  nuevoPedidoId,
  claveLinea,
  productoValido,
  fusionarLineas,
  guardado,
} from './producto.js';

export { MONEDAS };

const EVT_ADD = 'ucjc:descubrimiento:anadir-al-carrito@1';
const EVT_SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_PREF = 'ucjc:identidad:preferencias-cambiadas@1';
const EVT_CAMPANA = 'ucjc:descubrimiento:campana-cambiada@1';
const EVT_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
const EVT_PED_V2 = 'ucjc:compra:pedido-confirmado@2';
// Firmado el 09/12 (v0.2.16): Compra lo manda al pulsar «Ir a pagar», nunca con el carrito vacío.
const EVT_CHECKOUT = 'ucjc:compra:checkout-iniciado@1';
const EVT_CARRITO = 'ucjc:compra:carrito-cambiado@1';
const EVT_LISTA_PEDIDOS = 'ucjc:datos:lista-pedidos-cambiada@1';
const EVT_SEGUIR_COMPRANDO = 'ucjc:interno:seguir-comprando';
const EVT_VOLVER_CARRITO = 'ucjc:interno:volver-al-carrito';
const EVT_SIN_DESCUENTO = 'ucjc:interno:producto-sin-descuento';

// pedido-confirmado@2 está firmado: se emite el @2 (con moneda y campaña) en lugar del @1.
export const EMITIR_PEDIDO_V2 = true;

const esc = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const hora = (iso, idioma = 'es') =>
  new Date(iso).toLocaleTimeString(idioma === 'en' ? 'en-GB' : 'es-ES', { hour: '2-digit', minute: '2-digit' });

const TEXTOS_EN = {
  'Carrito': 'Cart',
  'Invitado': 'Guest',
  'Sesión': 'Session',
  'Producto': 'Product',
  'Cantidad': 'Quantity',
  'Precio': 'Price',
  'Acciones': 'Actions',
  'ud.': 'unit',
  'Quitar': 'Remove',
  'Vaciar': 'Clear',
  'Deshacer': 'Undo',
  'Ir a pagar': 'Proceed to checkout',
  'Volver al carrito': 'Back to cart',
  'Confirmar pedido': 'Confirm order',
  '1. Carrito': '1. Cart',
  '2. Pago': '2. Payment',
  '3. Confirmar': '3. Confirm',
  'Tu carrito está vacío. Añade productos desde el catálogo.': 'Your cart is empty. Add products from the catalog.',
  'Precios y moneda según el catálogo. Un mismo producto en otra moneda o en campaña aparece en una línea aparte.': 'Prices and currency follow the catalog. The same product in another currency or campaign appears on a separate line.',
  'Artículos con descuento de campaña': 'Items with campaign discount',
  'Cada moneda se paga por separado: sus importes no se suman entre sí.': 'Each currency is paid separately: amounts are not added together.',
  '0 artículos': '0 items',
  'Total a pagar': 'Total to pay',
  '✅ Pedido confirmado': '✅ Order confirmed',
  'Carrito vaciado.': 'Cart cleared.',
  'Carrito recuperado.': 'Cart restored.',
  'El carrito está vacío: añade un producto del catálogo para poder confirmar.': 'Your cart is empty: add a product from the catalog to confirm.',
  'Inicia sesión en Identidad para confirmar el pedido.': 'Sign in with Identity to confirm your order.',
  'Pulsa «Ir a pagar» para revisar el pago antes de confirmar.': 'Click "Proceed to checkout" to review payment before confirming.',
  'Pago iniciado: revisa el pedido y pulsa «Confirmar pedido».': 'Payment started: review your order and click "Confirm order".',
  'Pago iniciado.': 'Payment started.',
  'activo': 'active',
  'Los productos que añadas ahora llevan el descuento de la campaña.': 'Products you add now include the campaign discount.',
  'Progreso de la compra': 'Checkout progress',
  'Último pedido confirmado': 'Latest confirmed order',
  'Pedido confirmado. Esperando que Datos actualice Mis pedidos.': 'Order confirmed. Waiting for Data to update My orders.',
  'No hay pedidos registrados.': 'No orders recorded.',
  'El pedido recién confirmado ya aparece en Mis pedidos.': 'The newly confirmed order already appears in My orders.',
  'Producto visto en catálogo': 'Viewed in catalog',
  'Añadir al carrito': 'Add to cart',
  'Ya en el carrito': 'Already in cart',
};

const NOMBRES_MONEDA_EN = {
  EUR: 'euros',
  USD: 'dollars',
  GBP: 'pounds',
};

const PRODUCTOS_EN = {
  'Camiseta Técnica UCJC': 'UCJC performance T-shirt',
  'Sudadera con capucha': 'Hoodie',
  'Mochila UCJC': 'UCJC backpack',
  'Equipación oficial fútbol': 'Official football kit',
  'Chaqueta cortavientos': 'Windbreaker jacket',
  'Cuaderno A4': 'A4 notebook',
  'Taza de graduación': 'Graduation mug',
  'Llavero metálico': 'Metal keyring',
};

// Valida preferencias-cambiadas@1
function preferenciasValidas(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return null;
  if (typeof d.idioma !== 'string' || !/^[a-z]{2}(?:-[A-Z]{2})?$/.test(d.idioma.trim())) return null;
  if (d.densidad !== 'comoda' && d.densidad !== 'compacta') return null;
  if (typeof d.momento !== 'string' || !Number.isFinite(Date.parse(d.momento))) return null;
  return {
    idioma: d.idioma.trim().toLowerCase().startsWith('en') ? 'en' : 'es',
    densidad: d.densidad,
  };
}

// Valida seleccion-cambiada@1: producto abierto o { productoId: null, nombre: null, precio: null, momento }
function seleccionValida(d) {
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

// Valida lista-pedidos-cambiada@1: exactamente sus cuatro campos obligatorios.
function listaPedidosValida(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return false;

  const claves = Object.keys(d).sort();
  if (claves.join('|') !== 'momento|totalPedidos|ultimoPedidoId|usuarioId') return false;

  const usuarioValido =
    d.usuarioId === null ||
    (typeof d.usuarioId === 'string' && d.usuarioId.trim().length > 0);

  const ultimoPedidoValido =
    d.ultimoPedidoId === null ||
    (typeof d.ultimoPedidoId === 'string' && d.ultimoPedidoId.trim().length > 0);

  const momentoValido =
    typeof d.momento === 'string' &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(d.momento) &&
    Number.isFinite(Date.parse(d.momento));

  if (!usuarioValido || !ultimoPedidoValido || !momentoValido) return false;
  if (!Number.isInteger(d.totalPedidos) || d.totalPedidos < 0) return false;

  if (d.totalPedidos === 0 && d.ultimoPedidoId !== null) return false;
  if (d.totalPedidos > 0 && d.ultimoPedidoId === null) return false;

  if (d.usuarioId === null && (d.totalPedidos !== 0 || d.ultimoPedidoId !== null)) {
    return false;
  }

  return true;
}

// ---------- Campus (presentacion-campus@1) ----------
const campus = () => (globalThis.window?.ucjcCampus?.version === '1' ? window.ucjcCampus : null);

function escuchar(nombre, manejador) {
  const c = campus();
  if (c) return c.escuchar(nombre, manejador);
  window.addEventListener(nombre, manejador);
  return () => window.removeEventListener(nombre, manejador);
}

function emitir(nombre, detail) {
  console.log('[evento ucjc]', nombre, detail);
  const c = campus();
  if (c) c.emitir(nombre, detail);
  else window.dispatchEvent(new CustomEvent(nombre, { detail }));
}

class UcjcCompra extends HTMLElement {
  #lineas = guardado.leer(null);
  #usuario = null;
  #campana = null;
  #moneda = 'EUR';
  #idioma = 'es';
  #densidad = 'comoda';
  #seleccion = null;
  #flash = { texto: '', tipo: 'ok' };
  #deshacer = null;
  #ultimoPedido = null;
  #enPago = false; // true desde «Ir a pagar» hasta confirmar, volver o cambiar el carrito
  #listaPedidos = null;
  #pedidosPendientesSync = null;
  #pedidoSincronizado = false;
  #sinDescuentoId = null;
  #quitar = [];

  #t(clave) {
    return this.#idioma === 'en' ? (TEXTOS_EN[clave] ?? clave) : clave;
  }

  #nombreMoneda(m) {
    return this.#idioma === 'en' ? (NOMBRES_MONEDA_EN[m] ?? MONEDAS[m].nombre) : MONEDAS[m].nombre;
  }

  #nombreProducto(nombre) {
    return this.#idioma === 'en' ? (PRODUCTOS_EN[nombre] ?? nombre) : nombre;
  }

  #plural(n, singularEs, pluralEs, singularEn, pluralEn) {
    if (this.#idioma === 'en') return `${n} ${n === 1 ? singularEn : pluralEn}`;
    return `${n} ${n === 1 ? singularEs : pluralEs}`;
  }

  get #usuarioId() {
    return this.#usuario?.id ?? null;
  }

  // ---------- Emite: carrito-cambiado@1 ----------
  #notificarCarrito() {
    emitir(EVT_CARRITO, {
      lineas: this.#lineas.map(({ productoId, nombre, precio, cantidad }) => ({
        productoId,
        nombre,
        precio,
        cantidad,
      })),
      totalLineas: this.#unidades(),
      momento: new Date().toISOString(),
    });
  }

  #agregarProducto(p, { ignorarSinDescuento = false } = {}) {
    const sinDescuento = !ignorarSinDescuento && this.#sinDescuentoId === p.productoId;
    if (!ignorarSinDescuento) this.#sinDescuentoId = null;
    const aplicaCampana = this.#campana && !sinDescuento;

    const nueva = {
      ...p,
      moneda: this.#moneda,
      campana: aplicaCampana ? this.#campana.codigo : null,
      etiqueta: aplicaCampana ? this.#campana.etiqueta : null,
    };
    const existente = this.#lineas.find((l) => claveLinea(l) === claveLinea(nueva));
    const actual = existente ? existente.cantidad : 0;
    const total = Math.min(MAX_POR_LINEA, actual + nueva.cantidad);
    if (existente) existente.cantidad = total;
    else this.#lineas.push({ ...nueva, cantidad: total });

    this.#deshacer = null;
    if (this.#enPago) {
      this.#enPago = false;
      window.dispatchEvent(new CustomEvent(EVT_VOLVER_CARRITO));
    }
    const tope = total < actual + nueva.cantidad;
    const nombreVis = this.#nombreProducto(nueva.nombre);
    const msg = tope
      ? (this.#idioma === 'en' ? `Maximum ${MAX_POR_LINEA} units of "${nombreVis}"` : `Máximo ${MAX_POR_LINEA} unidades de «${nombreVis}»`)
      : `${this.#idioma === 'en' ? 'Added' : 'Añadido'}: ${nombreVis}${nueva.etiqueta ? ` (${nueva.etiqueta})` : ''}`;
    this.#avisar(msg, tope ? 'aviso' : 'ok');
    this.#notificarCarrito();
  }

  // ---------- Escucha: anadir-al-carrito@1 ----------
  #onAdd = (e) => {
    const p = productoValido(e.detail);
    if (!p) {
      console.warn(`[compra] ${EVT_ADD} con datos que no cumplen el contrato; se ignora`, e.detail);
      return;
    }
    this.#agregarProducto(p);
  };

  // ---------- Escucha: seleccion-cambiada@1 ----------
  #onSeleccion = (e) => {
    const res = seleccionValida(e.detail);
    if (!res.ok) {
      console.warn(`[compra] ${EVT_SELECCION} con datos que no cumplen el contrato; se ignora`, e.detail);
      return;
    }
    this.#seleccion = res.seleccion;
    this.#pintar();
  };

  // ---------- Escucha: sesion-cambiada@1 ----------
  #onSes = (e) => {
    const d = e.detail || {};
    const antes = this.#usuarioId;
    const u = d.autenticado === true && d.usuario && d.usuario.id != null ? d.usuario : null;
    this.#usuario = u ? { id: String(u.id), email: u.email ?? '', nombre: u.nombre ?? '' } : null;
    const ahora = this.#usuarioId;

    if (antes !== ahora) {
      this.#flash = { texto: '', tipo: 'ok' };
      this.#ultimoPedido = null;
      this.#listaPedidos = null;
      this.#pedidosPendientesSync = null;
      this.#pedidoSincronizado = false;
      this.#deshacer = null;
      if (!ahora && this.#enPago) {
        this.#enPago = false;
        window.dispatchEvent(new CustomEvent(EVT_VOLVER_CARRITO));
      }

      if (ahora) {
        const lineasInvitado = antes === null ? this.#lineas : guardado.leer(null);
        const lineasUsuario = guardado.leer(ahora);
        this.#lineas = fusionarLineas(lineasUsuario, lineasInvitado);
        if (lineasInvitado.length > 0) {
          guardado.escribir([], null);
        }
        guardado.escribir(this.#lineas, ahora);
      } else {
        if (antes) guardado.escribir(this.#lineas, antes);
        this.#lineas = guardado.leer(null);
      }
      this.#notificarCarrito();
    }

    this.#pintar();
  };

  // ---------- Escucha: preferencias-cambiadas@1 ----------
  #onPreferencias = (e) => {
    const prefs = preferenciasValidas(e.detail);
    if (!prefs) {
      console.warn(`[compra] ${EVT_PREF} con datos que no cumplen el contrato; se ignora`, e.detail);
      return;
    }
    this.#idioma = prefs.idioma;
    this.#densidad = prefs.densidad;
    this.lang = this.#idioma;
    this.setAttribute('data-densidad', this.#densidad);
    this.#pintar();
  };

  // ---------- Escucha: campana-cambiada@1 ----------
  #onCampana = (e) => {
    const d = e.detail || {};
    if (typeof d.activa !== 'boolean' || typeof d.codigo !== 'string' || !d.codigo) {
      console.warn(`[compra] ${EVT_CAMPANA} con datos que no cumplen el contrato; se ignora`, d);
      return;
    }
    const etiqueta = typeof d.etiqueta === 'string' && d.etiqueta ? d.etiqueta : d.codigo;
    const antes = this.#campana?.codigo ?? null;
    this.#campana = d.activa ? { codigo: d.codigo, etiqueta } : null;
    if (antes === (this.#campana?.codigo ?? null)) {
      this.#pintar();
      return;
    }
    const msg = d.activa
      ? (this.#idioma === 'en' ? `${etiqueta} active: items added now include its discount.` : `${etiqueta} activado: lo que añadas ahora lleva su descuento.`)
      : (this.#idioma === 'en' ? `${etiqueta} has ended.` : `${etiqueta} ha terminado.`);
    this.#avisar(msg);
  };

  // ---------- Escucha: moneda-cambiada@1 ----------
  #onMoneda = (e) => {
    const m = e.detail?.moneda;
    if (!(m in MONEDAS)) {
      console.warn(`[compra] ${EVT_MONEDA} con una moneda que no conocemos; se ignora`, e.detail);
      return;
    }
    if (m === this.#moneda) return;
    this.#moneda = m;
    this.#pintar();
  };

  // ---------- Escucha: lista-pedidos-cambiada@1 ----------
  #onListaPedidos = (e) => {
    const d = e.detail;

    if (!listaPedidosValida(d)) {
      console.warn(
        `[compra] ${EVT_LISTA_PEDIDOS} con datos que no cumplen el contrato; se ignora`,
        d,
      );
      return;
    }

    // Evita mostrar actualizaciones pertenecientes a otra sesión.
    if (d.usuarioId !== this.#usuarioId) return;

    this.#listaPedidos = { ...d };

    const pendiente = this.#pedidosPendientesSync;
    this.#pedidoSincronizado = Boolean(
      pendiente &&
      pendiente.usuarioId === d.usuarioId &&
      d.ultimoPedidoId !== null &&
      pendiente.pedidoIds.has(d.ultimoPedidoId),
    );

    this.#pintar();
  };

  // ---------- Sincronización interna con Descubrimiento ----------
  #onSeguirComprando = () => {
    if (this.#enPago) {
      this.#enPago = false;
      this.#avisar('');
    }
  };

  #onSinDescuento = (e) => {
    this.#sinDescuentoId = e.detail?.productoId ?? null;
  };

  connectedCallback() {
    if (!campus()) console.warn('[compra] sin campus: se usan los valores de reserva y window.dispatchEvent');
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.addEventListener('click', (e) => this.#clic(e));
    }
    this.lang = this.#idioma;
    this.setAttribute('data-densidad', this.#densidad);
    this.#quitar.forEach((q) => q());
    window.addEventListener(EVT_SEGUIR_COMPRANDO, this.#onSeguirComprando);
    window.addEventListener(EVT_SIN_DESCUENTO, this.#onSinDescuento);
    this.#quitar = [
      escuchar(EVT_ADD, this.#onAdd),
      escuchar(EVT_SELECCION, this.#onSeleccion),
      escuchar(EVT_SES, this.#onSes),
      escuchar(EVT_PREF, this.#onPreferencias),
      escuchar(EVT_CAMPANA, this.#onCampana),
      escuchar(EVT_MONEDA, this.#onMoneda),
      escuchar(EVT_LISTA_PEDIDOS, this.#onListaPedidos),
      () => window.removeEventListener(EVT_SEGUIR_COMPRANDO, this.#onSeguirComprando),
      () => window.removeEventListener(EVT_SIN_DESCUENTO, this.#onSinDescuento),
    ];
    this.#pintar();
    this.#notificarCarrito();
  }

  disconnectedCallback() {
    this.#quitar.forEach((q) => q());
    this.#quitar = [];
  }

  // ---------- Cálculos ----------
  #totalCent(lineas = this.#lineas) {
    return lineas.reduce((s, l) => s + aCent(l.precio) * l.cantidad, 0);
  }

  #totalEnMoneda(moneda, lineas = this.#lineas) {
    return lineas.filter((l) => l.moneda === moneda).reduce((s, l) => s + enMoneda(l.precio, moneda) * l.cantidad, 0);
  }

  #monedasUsadas(lineas = this.#lineas) {
    return Object.keys(MONEDAS).filter((m) => lineas.some((l) => l.moneda === m));
  }

  #unidades() {
    return this.#lineas.reduce((s, l) => s + l.cantidad, 0);
  }

  #motivo() {
    if (!this.#lineas.length) return this.#t('El carrito está vacío: añade un producto del catálogo para poder confirmar.');
    if (!this.#usuarioId) return this.#t('Inicia sesión en Identidad para confirmar el pedido.');
    if (!this.#enPago) return this.#t('Pulsa «Ir a pagar» para revisar el pago antes de confirmar.');
    return null;
  }

  // Moneda e importe del pago: si todo el carrito está en una moneda, en esa; si mezcla monedas, en euros.
  #resumenPago() {
    const monedas = this.#monedasUsadas();
    const moneda = monedas.length === 1 ? monedas[0] : 'EUR';
    const cent = monedas.length === 1 && moneda !== 'EUR' ? this.#totalEnMoneda(moneda) : this.#totalCent();
    return { totalLineas: this.#unidades(), totalImporte: deCent(cent), moneda };
  }

  // ---------- Emite: checkout-iniciado@1 ----------
  #irAPagar() {
    if (!this.#lineas.length) return; // el contrato: nunca con el carrito vacío
    const { totalLineas, totalImporte, moneda } = this.#resumenPago();
    // Exactamente los 4 campos del contrato.
    emitir(EVT_CHECKOUT, { totalLineas, totalImporte, moneda, momento: new Date().toISOString() });
    this.#enPago = true;
    this.#deshacer = null;
    this.#avisar(this.#usuarioId ? this.#t('Pago iniciado: revisa el pedido y pulsa «Confirmar pedido».') : this.#t('Pago iniciado.'));
  }

  #volverAlCarrito() {
    this.#enPago = false;
    window.dispatchEvent(new CustomEvent(EVT_VOLVER_CARRITO));
    this.#avisar('');
  }

  // ---------- Emite: pedido-confirmado@2 ----------
  #confirmar() {
    if (this.#motivo()) return;
    const lineas = this.#lineas.map((l) => ({ ...l }));
    const creadoEn = new Date().toISOString();
    const pedidoBaseId = nuevoPedidoId();

    const detailV1 = {
      pedidoId: pedidoBaseId,
      usuarioId: this.#usuarioId,
      creadoEn,
      total: deCent(this.#totalCent(lineas)),
      lineas: lineas.map(({ productoId, nombre, precio, cantidad }) => ({ productoId, nombre, precio, cantidad })),
    };

    this.#lineas = [];
    this.#deshacer = null;
    this.#enPago = false;
    this.#ultimoPedido = { ...detailV1, detalle: lineas };

    const monedas = this.#monedasUsadas(lineas);
    const idsEmitidos = EMITIR_PEDIDO_V2
      ? monedas.map((m) => (monedas.length === 1 ? pedidoBaseId : `${pedidoBaseId}-${m}`))
      : [pedidoBaseId];

    this.#pedidosPendientesSync = {
      usuarioId: this.#usuarioId,
      pedidoIds: new Set(idsEmitidos),
    };
    this.#pedidoSincronizado = false;

    if (EMITIR_PEDIDO_V2) {
      monedas.forEach((m) => {
        const sublineas = lineas.filter((l) => l.moneda === m);
        const pedidoId = monedas.length === 1 ? pedidoBaseId : `${pedidoBaseId}-${m}`;
        emitir(EVT_PED_V2, this.#detalleV2({ pedidoId, usuarioId: this.#usuarioId, creadoEn }, sublineas, m));
      });
    } else {
      emitir(EVT_PED, detailV1);
    }

    const pagado = this.#monedasUsadas(lineas).map((m) => importe(this.#totalEnMoneda(m, lineas), m)).join(' · ');
    const msgOk = this.#idioma === 'en'
      ? `Order ${pedidoBaseId} confirmed (${pagado})`
      : `Pedido ${pedidoBaseId} confirmado (${pagado})`;
    this.#avisar(msgOk);
    this.#notificarCarrito();
  }

  #detalleV2(base, lineas, moneda) {
    const campanas = [...new Set(lineas.map((l) => l.campana).filter(Boolean))];
    const v2 = {
      pedidoId: base.pedidoId,
      usuarioId: base.usuarioId,
      creadoEn: base.creadoEn,
      moneda,
      total: moneda === 'EUR' ? deCent(this.#totalCent(lineas)) : deCent(this.#totalEnMoneda(moneda, lineas)),
      lineas: lineas.map(({ productoId, nombre, precio, cantidad }) => ({
        productoId,
        nombre,
        precio: moneda === 'EUR' ? precio : deCent(enMoneda(precio, moneda)),
        cantidad,
      })),
    };
    if (campanas.length === 1) v2['campaña'] = campanas[0];
    return v2;
  }

  #cambiar(clave, delta) {
    const l = this.#lineas.find((x) => claveLinea(x) === clave);
    if (!l) return;
    const nombreVis = this.#nombreProducto(l.nombre);
    if (delta > 0 && l.cantidad >= MAX_POR_LINEA) {
      this.#avisar(
        this.#idioma === 'en' ? `Maximum ${MAX_POR_LINEA} units of "${nombreVis}"` : `Máximo ${MAX_POR_LINEA} unidades de «${nombreVis}»`,
        'aviso',
      );
      return;
    }
    l.cantidad += delta;
    if (this.#enPago) {
      this.#enPago = false;
      window.dispatchEvent(new CustomEvent(EVT_VOLVER_CARRITO));
    }
    if (l.cantidad < 1) {
      this.#lineas = this.#lineas.filter((x) => x !== l);
      this.#avisar(`${this.#idioma === 'en' ? 'Removed' : 'Quitado'}: ${nombreVis}`);
      this.#notificarCarrito();
      return;
    }
    this.#avisar('');
    this.#notificarCarrito();
  }

  #vaciar() {
    if (!this.#lineas.length) return;
    this.#deshacer = this.#lineas.map((l) => ({ ...l }));
    this.#lineas = [];
    if (this.#enPago) {
      this.#enPago = false;
      window.dispatchEvent(new CustomEvent(EVT_VOLVER_CARRITO));
    }
    this.#avisar(this.#t('Carrito vaciado.'));
    this.#notificarCarrito();
  }

  #recuperar() {
    if (!this.#deshacer) return;
    this.#lineas = this.#deshacer;
    this.#deshacer = null;
    this.#avisar(this.#t('Carrito recuperado.'));
    this.#notificarCarrito();
  }

  #anadirSeleccionado() {
    if (!this.#seleccion || this.#enPago) return;
    this.#agregarProducto(
      {
        productoId: this.#seleccion.productoId,
        nombre: this.#seleccion.nombre,
        precio: this.#seleccion.precio,
        cantidad: 1,
      },
      { ignorarSinDescuento: true },
    );
  }

  #avisar(texto, tipo = 'ok') {
    this.#flash = { texto, tipo };
    guardado.escribir(this.#lineas, this.#usuarioId);
    this.#pintar();
  }

  #clic(e) {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (b.dataset.a === 'ok') this.#confirmar();
    else if (b.dataset.a === 'pagar') this.#irAPagar();
    else if (b.dataset.a === 'volver') this.#volverAlCarrito();
    else if (b.dataset.a === 'vaciar') this.#vaciar();
    else if (b.dataset.a === 'deshacer') this.#recuperar();
    else if (b.dataset.a === 'anadir-seleccion') this.#anadirSeleccionado();
    else if (b.dataset.mas) this.#cambiar(b.dataset.mas, +1);
    else if (b.dataset.menos) this.#cambiar(b.dataset.menos, -1);
    else if (b.dataset.quitar) this.#cambiar(b.dataset.quitar, -Infinity);
  }

  // ---------- Pintar ----------
  #etiquetas(l) {
    const tags = [];
    if (l.campana) tags.push(`<span class="etiqueta bf" data-campana="${esc(l.campana)}">🏷️ ${esc(l.etiqueta || l.campana)}</span>`);
    if (l.moneda !== 'EUR') tags.push(`<span class="etiqueta" data-moneda-linea="${l.moneda}">${l.moneda}</span>`);
    return tags.length ? `<span class="etiquetas">${tags.join('')}</span>` : '';
  }

  #pintar() {
    const r = this.shadowRoot;
    if (!r) return;

    const activo = r.activeElement;
    const claveFoco = activo?.dataset
      ? Object.entries(activo.dataset)
          .map(([k, v]) => `[data-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}="${String(v).replace(/["\\]/g, '\\$&')}"]`)
          .join('')
      : '';

    const motivo = this.#motivo();
    const hay = this.#lineas.length > 0;
    const pago = this.#enPago && hay ? this.#resumenPago() : null;
    const unidades = this.#unidades();
    const u = this.#usuario;
    const c = this.#campana;
    const sel = this.#seleccion;

    let bloqueSeleccion = '';
    if (sel) {
      const nombreSel = esc(this.#nombreProducto(sel.nombre));
      const precioSel = importe(enMoneda(sel.precio, this.#moneda), this.#moneda);
      const enCarritoSel = this.#lineas
        .filter((l) => l.productoId === sel.productoId)
        .reduce((s, l) => s + l.cantidad, 0);
      const lineaMismaConfig = this.#lineas.find(
        (l) => claveLinea(l) === claveLinea({ productoId: sel.productoId, moneda: this.#moneda, campana: c?.codigo ?? null }),
      );
      const topeSel = (lineaMismaConfig?.cantidad ?? 0) >= MAX_POR_LINEA;
      bloqueSeleccion = `<section class="seleccion" role="status" data-seleccion="${esc(sel.productoId)}">
        <div class="seleccion-info">
          <small>🔎 ${this.#t('Producto visto en catálogo')}</small>
          <div class="seleccion-meta">
            <strong>${nombreSel}</strong>
            <span>· ${precioSel}</span>
            ${enCarritoSel > 0 ? `<span class="etiqueta">${this.#t('Ya en el carrito')} (${enCarritoSel})</span>` : ''}
          </div>
        </div>
        <button type="button" data-a="anadir-seleccion" ${this.#enPago || topeSel ? 'disabled' : ''}>${this.#t('Añadir al carrito')}</button>
      </section>`;
    }

    const filas = hay
      ? this.#lineas
          .map((l) => {
            const n = esc(this.#nombreProducto(l.nombre));
            const k = esc(claveLinea(l));
            const unidad = enMoneda(l.precio, l.moneda);
            const ariaMenos = this.#idioma === 'en' ? `Remove one unit of ${n}` : `Quitar una unidad de ${n}`;
            const ariaCant = this.#idioma === 'en' ? `Quantity of ${n}` : `Cantidad de ${n}`;
            const ariaMas = this.#idioma === 'en' ? `Add one unit of ${n}` : `Añadir una unidad de ${n}`;
            const ariaQuitar = this.#idioma === 'en' ? `Remove ${n} from cart` : `Quitar ${n} del carrito`;
            return `<tr data-linea="${k}">
              <td>${n}
                <span class="ud">${importe(unidad, l.moneda)} / ${this.#t('ud.')}</span>
                ${this.#etiquetas(l)}
              </td>
              <td class="r"><span class="cant">
                <button type="button" data-menos="${k}" aria-label="${ariaMenos}">−</button>
                <output aria-label="${ariaCant}">${l.cantidad}</output>
                <button type="button" data-mas="${k}" aria-label="${ariaMas}" ${l.cantidad >= MAX_POR_LINEA ? 'disabled' : ''}>+</button>
              </span></td>
              <td class="r subtotal">${importe(unidad * l.cantidad, l.moneda)}</td>
              <td class="r acciones"><button type="button" class="quitar" data-quitar="${k}" aria-label="${ariaQuitar}">${this.#t('Quitar')}</button></td>
            </tr>`;
          })
          .join('')
      : `<tr><td colspan="4" class="vacio">${this.#t('Tu carrito está vacío. Añade productos desde el catálogo.')}</td></tr>`;

    const monedas = this.#monedasUsadas();
    const totales = hay
      ? monedas
          .map((m) => {
            const n = this.#lineas.filter((l) => l.moneda === m).reduce((s, l) => s + l.cantidad, 0);
            const nombreM = this.#nombreMoneda(m);
            const artTexto = this.#plural(n, 'artículo', 'artículos', 'item', 'items');
            const prefijo = this.#idioma === 'en'
              ? `${artTexto} in ${nombreM}`
              : `${artTexto} en ${nombreM}`;
            const etiquetaTotal = this.#idioma === 'en'
              ? `Total to pay in ${nombreM}:`
              : `Total a pagar en ${nombreM}:`;
            return `<p class="total final" data-total-moneda="${m}"><small>${prefijo}</small><b>${etiquetaTotal} <span data-total>${importe(this.#totalEnMoneda(m), m)}</span></b></p>`;
          })
          .join('') +
        (monedas.length > 1 ? `<p class="sub" data-separado>${this.#t('Cada moneda se paga por separado: sus importes no se suman entre sí.')}</p>` : '')
      : `<p class="total final"><small>${this.#t('0 artículos')}</small><b>${this.#t('Total a pagar')}: <span data-total>${importe(0)}</span></b></p>`;
    const enCampana = this.#lineas.filter((l) => l.campana).reduce((s, l) => s + l.cantidad, 0);
    const p = this.#ultimoPedido;
    const pendienteActual = Boolean(
      p &&
      this.#pedidosPendientesSync &&
      this.#pedidosPendientesSync.usuarioId === this.#usuarioId,
    );

    const lista = this.#listaPedidos;
    let estadoLista = '';

    if (lista && lista.usuarioId === this.#usuarioId) {
      const cantidad = this.#plural(lista.totalPedidos, 'pedido', 'pedidos', 'order', 'orders');

      const ultimo = lista.ultimoPedidoId
        ? (this.#idioma === 'en'
          ? `Latest recorded order: ${esc(lista.ultimoPedidoId)}.`
          : `Último pedido registrado: ${esc(lista.ultimoPedidoId)}.`)
        : this.#t('No hay pedidos registrados.');

      const detalle = pendienteActual
        ? this.#pedidoSincronizado
          ? this.#t('El pedido recién confirmado ya aparece en Mis pedidos.')
          : (this.#idioma === 'en'
            ? `The newly confirmed order does not appear in My orders yet. ${ultimo}`
            : `El pedido recién confirmado todavía no aparece en Mis pedidos. ${ultimo}`)
        : ultimo;

      estadoLista = this.#idioma === 'en'
        ? `Data updated My orders: ${cantidad}. ${detalle}`
        : `Datos ha actualizado Mis pedidos: ${cantidad}. ${detalle}`;
    } else if (pendienteActual) {
      estadoLista = this.#t('Pedido confirmado. Esperando que Datos actualice Mis pedidos.');
    }

    const resumen = p
      ? `<section class="resumen" aria-label="${this.#t('Último pedido confirmado')}">
          <h3>${this.#t('✅ Pedido confirmado')}</h3>
          <p><b>${esc(p.pedidoId)}</b> · ${hora(p.creadoEn, this.#idioma)} · ${esc(u?.email || p.usuarioId)}</p>
          <ul>${p.detalle
            .map((l) => `<li>${l.cantidad} × ${esc(this.#nombreProducto(l.nombre))}${l.campana ? ` <b>(${esc(l.etiqueta || l.campana)})</b>` : ''} — ${importe(enMoneda(l.precio, l.moneda) * l.cantidad, l.moneda)}</li>`)
            .join('')}</ul>
          ${this.#monedasUsadas(p.detalle)
            .map((m) => {
              const etiquetaPagado = this.#idioma === 'en'
                ? `Total paid in ${this.#nombreMoneda(m)}`
                : `Total pagado en ${this.#nombreMoneda(m)}`;
              return `<p class="total final" data-pagado="${m}"><span>${etiquetaPagado}</span><b>${importe(this.#totalEnMoneda(m, p.detalle), m)}</b></p>`;
            })
            .join('')}
        </section>`
      : '';

    const textoPago = pago
      ? (this.#idioma === 'en'
        ? `💳 Payment in progress: ${this.#plural(pago.totalLineas, 'artículo', 'artículos', 'item', 'items')} · ${importe(aCent(pago.totalImporte), pago.moneda)}`
        : `💳 Pago en curso: ${this.#plural(pago.totalLineas, 'artículo', 'artículos', 'item', 'items')} · ${importe(aCent(pago.totalImporte), pago.moneda)}`)
      : '';

    r.innerHTML = `
      <style>${ESTILOS}</style>
      <header>
        <h1>UCJC Compra${unidades ? ` <span class="contador" aria-label="${this.#plural(unidades, 'artículo en el carrito', 'artículos en el carrito', 'item in cart', 'items in cart')}">${unidades}</span>` : ''}</h1>
        <span class="chip ${u ? '' : 'sin'}" title="${u ? esc(u.email) : ''}">${u ? `${this.#t('Sesión')}: ${esc(u.nombre || u.email || u.id)}` : this.#t('Invitado')}</span>
      </header>
      ${c ? `<div class="campana" role="status" data-campana-activa="${esc(c.codigo)}">🏷️ ${esc(c.etiqueta)} ${this.#t('activo')} <small>${this.#t('Los productos que añadas ahora llevan el descuento de la campaña.')}</small></div>` : ''}
      <main><div class="contenido">
        <ol class="pasos" aria-label="${this.#t('Progreso de la compra')}">
          <li class="${hay ? 'hecho' : ''}">${this.#t('1. Carrito')}</li>
          <li class="${this.#enPago ? 'hecho' : ''}">${this.#t('2. Pago')}</li>
          <li class="${motivo ? '' : 'hecho'}">${this.#t('3. Confirmar')}</li>
        </ol>
        <h2>${this.#t('Carrito')}</h2>
        <p class="sub">${this.#t('Precios y moneda según el catálogo. Un mismo producto en otra moneda o en campaña aparece en una línea aparte.')}</p>
        ${bloqueSeleccion}
        <div class="box">
          <div class="lista"><table>
            <tr class="cabecera"><th>${this.#t('Producto')}</th><th class="r">${this.#t('Cantidad')}</th><th class="r">${this.#t('Precio')}</th><th><span hidden>${this.#t('Acciones')}</span></th></tr>
            ${filas}
          </table></div>
          <div class="totales">
            ${enCampana ? `<p class="total" data-en-campana><small>${this.#t('Artículos con descuento de campaña')}</small><span>${enCampana}</span></p>` : ''}
            ${totales}
          </div>
          ${pago ? `<p class="pago" role="status" data-pago>${textoPago}</p>` : ''}
          <div class="row">
            <button type="button" data-a="vaciar" ${hay ? '' : 'disabled'}>${this.#t('Vaciar')}</button>
            ${this.#enPago
              ? `<button type="button" data-a="volver">${this.#t('Volver al carrito')}</button>`
              : `<button type="button" data-a="pagar" class="main" ${hay ? '' : 'disabled aria-describedby="motivo"'}>${this.#t('Ir a pagar')}</button>`}
            <button type="button" data-a="ok" class="main" ${motivo ? 'disabled aria-describedby="motivo"' : ''}>${this.#t('Confirmar pedido')}</button>
          </div>
          ${motivo ? `<p id="motivo" class="motivo">${motivo}</p>` : ''}
          <p class="ok ${this.#flash.tipo === 'aviso' ? 'aviso' : ''}" role="status">${esc(this.#flash.texto)}${
            this.#deshacer ? ` <button type="button" class="enlace" data-a="deshacer">${this.#t('Deshacer')}</button>` : ''
          }</p>
        </div>
        ${resumen}
        ${estadoLista ? `<p class="sub" role="status" data-lista-pedidos>${estadoLista}</p>` : ''}
      </div></main>`;

    if (claveFoco) r.querySelector(claveFoco)?.focus();
  }
}

if (!customElements.get('ucjc-compra')) {
  customElements.define('ucjc-compra', UcjcCompra);
}

export default { nombre: 'compra', version: '0.4.16' };