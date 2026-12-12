// src/estilos.js
var e = "ucjc-compra:carrito", t = {
	EUR: {
		simbolo: "€",
		nombre: "euros",
		tasa: 1
	},
	USD: {
		simbolo: "$",
		nombre: "dólares",
		tasa: 1.1014
	},
	GBP: {
		simbolo: "£",
		nombre: "libras",
		tasa: .8345
	}
}, n = (e) => Math.round(e * 100), r = (e) => e / 100, i = (e, r) => Math.floor(n(e) * t[r].tasa + 1e-9), a = (e, n = "EUR") => `${r(e).toFixed(2).replace(".", ",")} ${t[n].simbolo}`;
function o() {
	return `PED-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replaceAll("-", "")}-${(globalThis.crypto?.randomUUID?.() ?? Math.random().toString(16).slice(2)).replaceAll("-", "").slice(0, 6).toUpperCase()}`;
}
var s = (e) => `${e.productoId}|${e.moneda}|${e.campana ?? ""}`;
function c(e) {
	if (!e || typeof e != "object") return null;
	let t = e.productoId == null ? "" : String(e.productoId).trim(), n = typeof e.nombre == "string" ? e.nombre.trim() : "", r = Number(e.precio), i = Number(e.cantidad);
	return !t || !n || !Number.isFinite(r) || r < 0 || !Number.isInteger(i) || i < 1 ? null : {
		productoId: t,
		nombre: n,
		precio: r,
		cantidad: i
	};
}
function l(e) {
	let n = c(e);
	if (!n) return null;
	let r = e.moneda in t ? e.moneda : "EUR", i = typeof e.campana == "string" && e.campana ? e.campana : null, a = i && typeof e.etiqueta == "string" && e.etiqueta ? e.etiqueta : i;
	return {
		...n,
		moneda: r,
		campana: i,
		etiqueta: a
	};
}
function u(t = null) {
	return `${e}:${t != null && String(t).trim() !== "" ? String(t).trim() : "invitado"}`;
}
function d(e, t) {
	let n = e.map((e) => ({ ...e }));
	for (let e of t) {
		let t = n.find((t) => s(t) === s(e));
		t ? t.cantidad = Math.min(99, t.cantidad + e.cantidad) : n.push({
			...e,
			cantidad: Math.min(99, e.cantidad)
		});
	}
	return n;
}
var f = {
	leer(t = null) {
		try {
			let n = u(t), r = localStorage.getItem(n);
			if (r == null && !t) {
				let t = localStorage.getItem(e);
				t != null && (r = t, localStorage.setItem(n, t), localStorage.removeItem(e));
			}
			let i = JSON.parse(r || "[]");
			return Array.isArray(i) ? i.map(l).filter(Boolean) : [];
		} catch {
			return [];
		}
	},
	escribir(e, t = null) {
		try {
			localStorage.setItem(u(t), JSON.stringify(e));
		} catch {}
	}
}, p = "ucjc:descubrimiento:anadir-al-carrito@1", m = "ucjc:identidad:sesion-cambiada@1", h = "ucjc:descubrimiento:campana-cambiada@1", g = "ucjc:descubrimiento:moneda-cambiada@1", _ = "ucjc:compra:pedido-confirmado@2", v = "ucjc:compra:checkout-iniciado@1", y = "ucjc:compra:carrito-cambiado@1", b = "ucjc:datos:lista-pedidos-cambiada@1", x = !0, S = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), C = (e) => new Date(e).toLocaleTimeString("es-ES", {
	hour: "2-digit",
	minute: "2-digit"
});
function w(e) {
	if (!e || typeof e != "object" || Array.isArray(e) || Object.keys(e).sort().join("|") !== "momento|totalPedidos|ultimoPedidoId|usuarioId") return !1;
	let t = e.usuarioId === null || typeof e.usuarioId == "string" && e.usuarioId.trim().length > 0, n = e.ultimoPedidoId === null || typeof e.ultimoPedidoId == "string" && e.ultimoPedidoId.trim().length > 0, r = typeof e.momento == "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(e.momento) && Number.isFinite(Date.parse(e.momento));
	return !(!t || !n || !r || !Number.isInteger(e.totalPedidos) || e.totalPedidos < 0 || e.totalPedidos === 0 && e.ultimoPedidoId !== null || e.totalPedidos > 0 && e.ultimoPedidoId === null || e.usuarioId === null && (e.totalPedidos !== 0 || e.ultimoPedidoId !== null));
}
var T = () => globalThis.window?.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function E(e, t) {
	let n = T();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
function D(e, t) {
	console.log("[evento ucjc]", e, t);
	let n = T();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var O = class extends HTMLElement {
	#e = f.leer(null);
	#t = null;
	#n = null;
	#r = "EUR";
	#i = {
		texto: "",
		tipo: "ok"
	};
	#a = null;
	#o = null;
	#s = !1;
	#c = null;
	#l = null;
	#u = !1;
	#d = [];
	get #f() {
		return this.#t?.id ?? null;
	}
	#p() {
		D(y, {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			})),
			totalLineas: this.#S(),
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	#m = (e) => {
		let t = c(e.detail);
		if (!t) {
			console.warn(`[compra] ${p} con datos que no cumplen el contrato; se ignora`, e.detail);
			return;
		}
		let n = {
			...t,
			moneda: this.#r,
			campana: this.#n?.codigo ?? null,
			etiqueta: this.#n?.etiqueta ?? null
		}, r = this.#e.find((e) => s(e) === s(n)), i = r ? r.cantidad : 0, a = Math.min(99, i + n.cantidad);
		r ? r.cantidad = a : this.#e.push({
			...n,
			cantidad: a
		}), this.#a = null, this.#s = !1;
		let o = a < i + n.cantidad;
		this.#M(o ? `Máximo 99 unidades de «${n.nombre}»` : `Añadido: ${n.nombre}${n.etiqueta ? ` (${n.etiqueta})` : ""}`, o ? "aviso" : "ok"), this.#p();
	};
	#h = (e) => {
		let t = e.detail || {}, n = this.#f, r = t.autenticado === !0 && t.usuario && t.usuario.id != null ? t.usuario : null;
		this.#t = r ? {
			id: String(r.id),
			email: r.email ?? "",
			nombre: r.nombre ?? ""
		} : null;
		let i = this.#f;
		if (n !== i) {
			if (this.#i = {
				texto: "",
				tipo: "ok"
			}, this.#o = null, this.#c = null, this.#l = null, this.#u = !1, this.#a = null, i || (this.#s = !1), i) {
				let e = n === null ? this.#e : f.leer(null), t = f.leer(i);
				this.#e = d(t, e), e.length > 0 && f.escribir([], null), f.escribir(this.#e, i);
			} else n && f.escribir(this.#e, n), this.#e = f.leer(null);
			this.#p();
		}
		this.#F();
	};
	#g = (e) => {
		let t = e.detail || {};
		if (typeof t.activa != "boolean" || typeof t.codigo != "string" || !t.codigo) {
			console.warn(`[compra] ${h} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		let n = typeof t.etiqueta == "string" && t.etiqueta ? t.etiqueta : t.codigo, r = this.#n?.codigo ?? null;
		this.#n = t.activa ? {
			codigo: t.codigo,
			etiqueta: n
		} : null, r === (this.#n?.codigo ?? null) ? this.#F() : this.#M(t.activa ? `${n} activado: lo que añadas ahora lleva su descuento.` : `${n} ha terminado.`);
	};
	#_ = (e) => {
		let n = e.detail?.moneda;
		n in t ? n !== this.#r && (this.#r = n, this.#F()) : console.warn(`[compra] ${g} con una moneda que no conocemos; se ignora`, e.detail);
	};
	#v = (e) => {
		let t = e.detail;
		if (!w(t)) {
			console.warn(`[compra] ${b} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		if (t.usuarioId !== this.#f) return;
		this.#c = { ...t };
		let n = this.#l;
		this.#u = !!(n && n.usuarioId === t.usuarioId && t.ultimoPedidoId !== null && n.pedidoIds.has(t.ultimoPedidoId)), this.#F();
	};
	connectedCallback() {
		T() || console.warn("[compra] sin campus: se usan los valores de reserva y window.dispatchEvent"), this.shadowRoot || (this.attachShadow({ mode: "open" }), this.shadowRoot.addEventListener("click", (e) => this.#N(e))), this.#d.forEach((e) => e()), this.#d = [
			E(p, this.#m),
			E(m, this.#h),
			E(h, this.#g),
			E(g, this.#_),
			E(b, this.#v)
		], this.#F(), this.#p();
	}
	disconnectedCallback() {
		this.#d.forEach((e) => e()), this.#d = [];
	}
	#y(e = this.#e) {
		return e.reduce((e, t) => e + n(t.precio) * t.cantidad, 0);
	}
	#b(e, t = this.#e) {
		return t.filter((t) => t.moneda === e).reduce((t, n) => t + i(n.precio, e) * n.cantidad, 0);
	}
	#x(e = this.#e) {
		return Object.keys(t).filter((t) => e.some((e) => e.moneda === t));
	}
	#S() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#C() {
		return this.#e.length ? this.#f ? this.#s ? null : "Pulsa «Ir a pagar» para revisar el pago antes de confirmar." : "Inicia sesión en Identidad para confirmar el pedido." : "El carrito está vacío: añade un producto del catálogo para poder confirmar.";
	}
	#w() {
		let e = this.#x(), t = e.length === 1 ? e[0] : "EUR", n = e.length === 1 && t !== "EUR" ? this.#b(t) : this.#y();
		return {
			totalLineas: this.#S(),
			totalImporte: r(n),
			moneda: t
		};
	}
	#T() {
		if (!this.#e.length) return;
		let { totalLineas: e, totalImporte: t, moneda: n } = this.#w();
		D(v, {
			totalLineas: e,
			totalImporte: t,
			moneda: n,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#s = !0, this.#a = null, this.#M(this.#f ? "Pago iniciado: revisa el pedido y pulsa «Confirmar pedido»." : "Pago iniciado.");
	}
	#E() {
		this.#s = !1, this.#M("");
	}
	#D() {
		if (this.#C()) return;
		let e = this.#e.map((e) => ({ ...e })), t = (/* @__PURE__ */ new Date()).toISOString(), n = o(), i = {
			pedidoId: n,
			usuarioId: this.#f,
			creadoEn: t,
			total: r(this.#y(e)),
			lineas: e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			}))
		};
		this.#e = [], this.#a = null, this.#s = !1, this.#o = {
			...i,
			detalle: e
		};
		let s = this.#x(e), c = s.map((e) => s.length === 1 ? n : `${n}-${e}`);
		this.#l = {
			usuarioId: this.#f,
			pedidoIds: new Set(c)
		}, this.#u = !1, s.forEach((r) => {
			let i = e.filter((e) => e.moneda === r), a = s.length === 1 ? n : `${n}-${r}`;
			D(_, this.#O({
				pedidoId: a,
				usuarioId: this.#f,
				creadoEn: t
			}, i, r));
		});
		let l = this.#x(e).map((t) => a(this.#b(t, e), t)).join(" · ");
		this.#M(`Pedido ${n} confirmado (${l})`), this.#p();
	}
	#O(e, t, n) {
		let a = [...new Set(t.map((e) => e.campana).filter(Boolean))], o = {
			pedidoId: e.pedidoId,
			usuarioId: e.usuarioId,
			creadoEn: e.creadoEn,
			moneda: n,
			total: r(n === "EUR" ? this.#y(t) : this.#b(n, t)),
			lineas: t.map(({ productoId: e, nombre: t, precio: a, cantidad: o }) => ({
				productoId: e,
				nombre: t,
				precio: n === "EUR" ? a : r(i(a, n)),
				cantidad: o
			}))
		};
		return a.length === 1 && (o.campaña = a[0]), o;
	}
	#k(e, t) {
		let n = this.#e.find((t) => s(t) === e);
		n && (t > 0 && n.cantidad >= 99 ? this.#M(`Máximo 99 unidades de «${n.nombre}»`, "aviso") : (n.cantidad += t, this.#s = !1, n.cantidad < 1 ? (this.#e = this.#e.filter((e) => e !== n), this.#M(`Quitado: ${n.nombre}`), this.#p()) : (this.#M(""), this.#p())));
	}
	#A() {
		this.#e.length && (this.#a = this.#e.map((e) => ({ ...e })), this.#e = [], this.#s = !1, this.#M("Carrito vaciado."), this.#p());
	}
	#j() {
		this.#a && (this.#e = this.#a, this.#a = null, this.#M("Carrito recuperado."), this.#p());
	}
	#M(e, t = "ok") {
		this.#i = {
			texto: e,
			tipo: t
		}, f.escribir(this.#e, this.#f), this.#F();
	}
	#N(e) {
		let t = e.target.closest("button");
		t && !t.disabled && (t.dataset.a === "ok" ? this.#D() : t.dataset.a === "pagar" ? this.#T() : t.dataset.a === "volver" ? this.#E() : t.dataset.a === "vaciar" ? this.#A() : t.dataset.a === "deshacer" ? this.#j() : t.dataset.mas ? this.#k(t.dataset.mas, 1) : t.dataset.menos ? this.#k(t.dataset.menos, -1) : t.dataset.quitar && this.#k(t.dataset.quitar, -Infinity));
	}
	#P(e) {
		let t = [];
		return e.campana && t.push(`<span class="etiqueta bf" data-campana="${S(e.campana)}">🏷️ ${S(e.etiqueta || e.campana)}</span>`), e.moneda !== "EUR" && t.push(`<span class="etiqueta" data-moneda-linea="${e.moneda}">${e.moneda}</span>`), t.length ? `<span class="etiquetas">${t.join("")}</span>` : "";
	}
	#F() {
		let e = this.shadowRoot;
		if (!e) return;
		let r = e.activeElement, o = r?.dataset ? Object.entries(r.dataset).map(([e, t]) => `[data-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}="${String(t).replace(/["\\]/g, "\\$&")}"]`).join("") : "", c = this.#C(), l = this.#e.length > 0, u = this.#s && l ? this.#w() : null, d = this.#S(), f = this.#t, p = this.#n, m = l ? this.#e.map((e) => {
			let t = S(e.nombre), n = S(s(e)), r = i(e.precio, e.moneda);
			return `<tr data-linea="${n}">
              <td>${t}
                <span class="ud">${a(r, e.moneda)} / ud.</span>
                ${this.#P(e)}
              </td>
              <td class="r"><span class="cant">
                <button type="button" data-menos="${n}" aria-label="Quitar una unidad de ${t}">−</button>
                <output aria-label="Cantidad de ${t}">${e.cantidad}</output>
                <button type="button" data-mas="${n}" aria-label="Añadir una unidad de ${t}" ${e.cantidad >= 99 ? "disabled" : ""}>+</button>
              </span></td>
              <td class="r subtotal">${a(r * e.cantidad, e.moneda)}</td>
              <td class="r acciones"><button type="button" class="quitar" data-quitar="${n}" aria-label="Quitar ${t} del carrito">Quitar</button></td>
            </tr>`;
		}).join("") : "<tr><td colspan=\"4\" class=\"vacio\">Tu carrito está vacío. Añade productos desde el catálogo.</td></tr>", h = this.#x(), g = l ? h.map((e) => {
			let n = this.#e.filter((t) => t.moneda === e).reduce((e, t) => e + t.cantidad, 0);
			return `<p class="total final" data-total-moneda="${e}"><small>${n} artículo${n === 1 ? "" : "s"} en ${t[e].nombre}</small><b>Total a pagar en ${t[e].nombre}: <span data-total>${a(this.#b(e), e)}</span></b></p>`;
		}).join("") + (h.length > 1 ? "<p class=\"sub\" data-separado>Cada moneda se paga por separado: sus importes no se suman entre sí.</p>" : "") : `<p class="total final"><small>0 artículos</small><b>Total a pagar: <span data-total>${a(0)}</span></b></p>`, _ = this.#e.filter((e) => e.campana).reduce((e, t) => e + t.cantidad, 0), v = this.#o, y = !!(v && this.#l && this.#l.usuarioId === this.#f), b = this.#c, x = "";
		if (b && b.usuarioId === this.#f) {
			let e = `${b.totalPedidos} ${b.totalPedidos === 1 ? "pedido" : "pedidos"}`, t = b.ultimoPedidoId ? `Último pedido registrado: ${S(b.ultimoPedidoId)}.` : "No hay pedidos registrados.";
			x = `Datos ha actualizado Mis pedidos: ${e}. ${y ? this.#u ? "El pedido recién confirmado ya aparece en Mis pedidos." : `El pedido recién confirmado todavía no aparece en Mis pedidos. ${t}` : t}`;
		} else y && (x = "Pedido confirmado. Esperando que Datos actualice Mis pedidos.");
		let w = v ? `<section class="resumen" aria-label="Último pedido confirmado">
          <h3>✅ Pedido confirmado</h3>
          <p><b>${S(v.pedidoId)}</b> · ${C(v.creadoEn)} · ${S(f?.email || v.usuarioId)}</p>
          <ul>${v.detalle.map((e) => `<li>${e.cantidad} × ${S(e.nombre)}${e.campana ? ` <b>(${S(e.etiqueta || e.campana)})</b>` : ""} — ${a(i(e.precio, e.moneda) * e.cantidad, e.moneda)}</li>`).join("")}</ul>
          ${this.#x(v.detalle).map((e) => `<p class="total final" data-pagado="${e}"><span>Total pagado en ${t[e].nombre}</span><b>${a(this.#b(e, v.detalle), e)}</b></p>`).join("")}
        </section>` : "";
		e.innerHTML = `
      <style>
  :host {
    display: block;
    font-family: var(--ucjc-font-sans, "Segoe UI", sans-serif);
    font-size: 1rem;
    line-height: 1.5;
    color: var(--ucjc-ink, #1a242c);
  }
  * { box-sizing: border-box; }

  header {
    background: var(--ucjc-brand, #0b3d4a);
    color: var(--ucjc-panel, #fbfcfb);
    padding: var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem);
    display: flex; justify-content: space-between; align-items: center;
    gap: var(--ucjc-space, 0.75rem); flex-wrap: wrap;
  }
  header h1 {
    margin: 0; font-size: 1.25rem;
    font-family: var(--ucjc-font-display, Georgia, serif);
    display: flex; align-items: center; gap: 0.5rem;
  }
  .contador {
    font-family: var(--ucjc-font-sans, "Segoe UI", sans-serif);
    font-size: 0.8rem; font-weight: 700; padding: 0 0.55rem; border-radius: 999px;
    background: var(--ucjc-panel, #fbfcfb); color: var(--ucjc-brand, #0b3d4a);
  }
  .chip {
    font-size: 0.8rem; font-weight: 700; padding: 0.15rem 0.6rem; border-radius: 999px;
    background: var(--ucjc-panel, #fbfcfb); color: var(--ucjc-leaf, #2f6f4e);
    max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .chip.sin { color: var(--ucjc-warn, #8a3a3a); }

  .campana {
    display: flex; align-items: center; gap: var(--ucjc-space, 0.75rem); flex-wrap: wrap;
    padding: var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem);
    background: var(--ucjc-brand-bright, #146b7a); color: var(--ucjc-panel, #fbfcfb);
    font-weight: 700;
  }
  .campana small { font-weight: 400; }

  main { max-width: var(--ucjc-max, 72rem); margin: var(--ucjc-space-lg, 1.25rem) auto; padding: 0 var(--ucjc-space, 0.75rem); }
  .contenido { max-width: 44rem; margin: 0 auto; }

  ol.pasos { display: flex; gap: 0.4rem; list-style: none; padding: 0; margin: 0 0 var(--ucjc-space, 0.75rem); font-size: 0.8rem; }
  ol.pasos li {
    flex: 1; text-align: center; padding: 0.25rem; border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-mist, #e6ece8); color: var(--ucjc-muted, #5a6a76);
  }
  ol.pasos li.hecho { background: var(--ucjc-brand, #0b3d4a); color: var(--ucjc-panel, #fbfcfb); font-weight: 700; }

  h2 { font-family: var(--ucjc-font-display, Georgia, serif); font-size: 1.25rem; margin: 0 0 0.25rem; }
  .sub { margin: 0 0 var(--ucjc-space, 0.75rem); color: var(--ucjc-muted, #5a6a76); font-size: 0.9rem; }

  .box {
    background: var(--ucjc-panel, #fbfcfb);
    border: 1px solid var(--ucjc-edge, #c9d3cd);
    border-radius: var(--ucjc-radius, 6px);
    padding: var(--ucjc-space-lg, 1.25rem);
  }
  .lista { max-height: 20rem; overflow-y: auto; border-bottom: 1px solid var(--ucjc-mist, #e6ece8); }
  table { width: 100%; border-collapse: collapse; }
  th {
    position: sticky; top: 0; z-index: 1; text-align: left; font-size: 0.8rem; padding: 0.4rem 0.25rem;
    background: var(--ucjc-panel, #fbfcfb); color: var(--ucjc-muted, #5a6a76);
    border-bottom: 1px solid var(--ucjc-edge, #c9d3cd);
  }
  td { padding: 0.5rem 0.25rem; border-bottom: 1px solid var(--ucjc-mist, #e6ece8); vertical-align: middle; }
  .r { text-align: right; }
  .ud { display: block; font-size: 0.75rem; color: var(--ucjc-muted, #5a6a76); }
  .etiquetas { display: flex; flex-wrap: wrap; gap: 0.3rem; margin-top: 0.2rem; }
  .etiqueta {
    font-size: 0.7rem; font-weight: 700; padding: 0.05rem 0.45rem; border-radius: 999px;
    border: 1px solid var(--ucjc-edge, #c9d3cd); color: var(--ucjc-muted, #5a6a76);
  }
  .etiqueta.bf { background: var(--ucjc-brand-bright, #146b7a); border-color: var(--ucjc-brand-bright, #146b7a); color: var(--ucjc-panel, #fbfcfb); }

  .cant { display: inline-flex; align-items: center; gap: 0.4rem; }
  .cant output { min-width: 1.5em; text-align: center; font-variant-numeric: tabular-nums; }
  .cant button { width: 2rem; height: 2rem; padding: 0; border-radius: 50%; font-size: 1.05rem; line-height: 1; }
  .quitar { padding: 0.2rem 0.55rem; font-size: 0.8rem; }
  .vacio { color: var(--ucjc-muted, #5a6a76); font-style: italic; text-align: center; padding: var(--ucjc-space-lg, 1.25rem) 0.25rem; }

  .totales { margin: var(--ucjc-space, 0.75rem) 0; }
  .total { display: flex; justify-content: space-between; align-items: baseline; margin: 0.3rem 0; font-size: 0.95rem; }
  .total small { color: var(--ucjc-muted, #5a6a76); font-size: 0.85rem; }
  .total.final { font-size: 1.15rem; padding-top: 0.4rem; border-top: 1px solid var(--ucjc-mist, #e6ece8); }

  .row { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; }
  button {
    font: inherit; font-size: 0.95rem; cursor: pointer;
    padding: 0.5rem var(--ucjc-space, 0.75rem);
    border: 1px solid var(--ucjc-edge, #c9d3cd); border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-mist, #e6ece8); color: var(--ucjc-ink, #1a242c);
    transition: background-color 0.15s var(--ucjc-ease, ease);
  }
  button:hover:not(:disabled) { background: var(--ucjc-fog, #f3f6f4); }
  button.main {
    margin-left: auto; font-weight: 700;
    background: var(--ucjc-brand-bright, #146b7a); border-color: var(--ucjc-brand-bright, #146b7a);
    color: var(--ucjc-panel, #fbfcfb);
  }
  button.main:hover:not(:disabled) { background: var(--ucjc-brand, #0b3d4a); }
  button.enlace { background: none; border: none; padding: 0 0.25rem; color: var(--ucjc-brand-bright, #146b7a); text-decoration: underline; font-weight: 700; }
  button:disabled { cursor: not-allowed; opacity: 0.55; }
  button:focus-visible { outline: 3px solid var(--ucjc-brand-bright, #146b7a); outline-offset: 2px; }

  .pago {
    margin: 0 0 var(--ucjc-space, 0.75rem); padding: 0.5rem var(--ucjc-space, 0.75rem);
    border-radius: var(--ucjc-radius, 6px); font-weight: 700;
    background: var(--ucjc-brand-bright, #146b7a); color: var(--ucjc-panel, #fbfcfb);
  }
  button.main + button.main { margin-left: 0; }
  .motivo { margin: var(--ucjc-space, 0.75rem) 0 0; font-size: 0.9rem; color: var(--ucjc-warn, #8a3a3a); text-align: right; }
  .ok { margin: var(--ucjc-space, 0.75rem) 0 0; font-size: 0.9rem; color: var(--ucjc-leaf, #2f6f4e); min-height: 1.2em; }
  .ok.aviso { color: var(--ucjc-warn, #8a3a3a); }

  .resumen {
    margin-top: var(--ucjc-space-lg, 1.25rem); padding: var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem);
    background: var(--ucjc-fog, #f3f6f4);
    border: 1px solid var(--ucjc-leaf, #2f6f4e); border-radius: var(--ucjc-radius, 6px);
  }
  .resumen h3 { margin: 0 0 0.4rem; font-family: var(--ucjc-font-display, Georgia, serif); font-size: 1rem; color: var(--ucjc-leaf, #2f6f4e); }
  .resumen p { margin: 0 0 0.5rem; font-size: 0.9rem; color: var(--ucjc-muted, #5a6a76); }
  .resumen ul { margin: 0 0 0.5rem; padding-left: 1.1rem; font-size: 0.9rem; }

  @media (max-width: 520px) {
    table, tbody, tr, td { display: block; width: 100%; }
    tr.cabecera { display: none; }
    tr { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 0.5rem; padding: 0.5rem 0; border-bottom: 1px solid var(--ucjc-mist, #e6ece8); }
    td { border: none; padding: 0.1rem 0; }
    td.r { text-align: left; }
    td.subtotal, td.acciones { text-align: right; }
    button.main { width: 100%; margin-left: 0; }
  }
</style>
      <header>
        <h1>UCJC Compra${d ? ` <span class="contador" aria-label="${d} artículos en el carrito">${d}</span>` : ""}</h1>
        <span class="chip ${f ? "" : "sin"}" title="${f ? S(f.email) : ""}">${f ? `Sesión: ${S(f.nombre || f.email || f.id)}` : "Sin sesión"}</span>
      </header>
      ${p ? `<div class="campana" role="status" data-campana-activa="${S(p.codigo)}">🏷️ ${S(p.etiqueta)} activo <small>Los productos que añadas ahora llevan el descuento de la campaña.</small></div>` : ""}
      <main><div class="contenido">
        <ol class="pasos" aria-label="Progreso de la compra">
          <li class="${l ? "hecho" : ""}">1. Carrito</li>
          <li class="${this.#s ? "hecho" : ""}">2. Pago</li>
          <li class="${c ? "" : "hecho"}">3. Confirmar</li>
        </ol>
        <h2>Carrito</h2>
        <p class="sub">Precios y moneda según el catálogo. Un mismo producto en otra moneda o en campaña aparece en una línea aparte.</p>
        <div class="box">
          <div class="lista"><table>
            <tr class="cabecera"><th>Producto</th><th class="r">Cantidad</th><th class="r">Precio</th><th><span hidden>Acciones</span></th></tr>
            ${m}
          </table></div>
          <div class="totales">
            ${_ ? `<p class="total" data-en-campana><small>Artículos con descuento de campaña</small><span>${_}</span></p>` : ""}
            ${g}
          </div>
          ${u ? `<p class="pago" role="status" data-pago>💳 Pago en curso: ${u.totalLineas} artículo${u.totalLineas === 1 ? "" : "s"} · ${a(n(u.totalImporte), u.moneda)}</p>` : ""}
          <div class="row">
            <button type="button" data-a="vaciar" ${l ? "" : "disabled"}>Vaciar</button>
            ${this.#s ? "<button type=\"button\" data-a=\"volver\">Volver al carrito</button>" : `<button type="button" data-a="pagar" class="main" ${l ? "" : "disabled aria-describedby=\"motivo\""}>Ir a pagar</button>`}
            <button type="button" data-a="ok" class="main" ${c ? "disabled aria-describedby=\"motivo\"" : ""}>Confirmar pedido</button>
          </div>
          ${c ? `<p id="motivo" class="motivo">${c}</p>` : ""}
          <p class="ok ${this.#i.tipo === "aviso" ? "aviso" : ""}" role="status">${S(this.#i.texto)}${this.#a ? " <button type=\"button\" class=\"enlace\" data-a=\"deshacer\">Deshacer</button>" : ""}</p>
        </div>
        ${w}
        ${x ? `<p class="sub" role="status" data-lista-pedidos>${x}</p>` : ""}
      </div></main>`, o && e.querySelector(o)?.focus();
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", O);
var k = {
	nombre: "compra",
	version: "0.4.13"
};
export { x as EMITIR_PEDIDO_V2, t as MONEDAS, k as default };
