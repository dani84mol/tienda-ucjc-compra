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
}, p = "ucjc:descubrimiento:anadir-al-carrito@1", m = "ucjc:descubrimiento:seleccion-cambiada@1", h = "ucjc:identidad:sesion-cambiada@1", g = "ucjc:identidad:preferencias-cambiadas@1", _ = "ucjc:descubrimiento:campana-cambiada@1", v = "ucjc:descubrimiento:moneda-cambiada@1", y = "ucjc:compra:pedido-confirmado@2", b = "ucjc:compra:checkout-iniciado@1", x = "ucjc:compra:carrito-cambiado@1", S = "ucjc:datos:lista-pedidos-cambiada@1", C = "ucjc:interno:seguir-comprando", w = "ucjc:interno:volver-al-carrito", T = "ucjc:interno:producto-sin-descuento", E = !0, D = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), O = (e, t = "es") => new Date(e).toLocaleTimeString(t === "en" ? "en-GB" : "es-ES", {
	hour: "2-digit",
	minute: "2-digit"
}), k = {
	Carrito: "Cart",
	Invitado: "Guest",
	Sesión: "Session",
	Producto: "Product",
	Cantidad: "Quantity",
	Precio: "Price",
	Acciones: "Actions",
	"ud.": "unit",
	Quitar: "Remove",
	Vaciar: "Clear",
	Deshacer: "Undo",
	"Ir a pagar": "Proceed to checkout",
	"Volver al carrito": "Back to cart",
	"Confirmar pedido": "Confirm order",
	"1. Carrito": "1. Cart",
	"2. Pago": "2. Payment",
	"3. Confirmar": "3. Confirm",
	"Tu carrito está vacío. Añade productos desde el catálogo.": "Your cart is empty. Add products from the catalog.",
	"Precios y moneda según el catálogo. Un mismo producto en otra moneda o en campaña aparece en una línea aparte.": "Prices and currency follow the catalog. The same product in another currency or campaign appears on a separate line.",
	"Artículos con descuento de campaña": "Items with campaign discount",
	"Cada moneda se paga por separado: sus importes no se suman entre sí.": "Each currency is paid separately: amounts are not added together.",
	"0 artículos": "0 items",
	"Total a pagar": "Total to pay",
	"✅ Pedido confirmado": "✅ Order confirmed",
	"Carrito vaciado.": "Cart cleared.",
	"Carrito recuperado.": "Cart restored.",
	"El carrito está vacío: añade un producto del catálogo para poder confirmar.": "Your cart is empty: add a product from the catalog to confirm.",
	"Inicia sesión en Identidad para confirmar el pedido.": "Sign in with Identity to confirm your order.",
	"Pulsa «Ir a pagar» para revisar el pago antes de confirmar.": "Click \"Proceed to checkout\" to review payment before confirming.",
	"Pago iniciado: revisa el pedido y pulsa «Confirmar pedido».": "Payment started: review your order and click \"Confirm order\".",
	"Pago iniciado.": "Payment started.",
	activo: "active",
	"Los productos que añadas ahora llevan el descuento de la campaña.": "Products you add now include the campaign discount.",
	"Progreso de la compra": "Checkout progress",
	"Último pedido confirmado": "Latest confirmed order",
	"Pedido confirmado. Esperando que Datos actualice Mis pedidos.": "Order confirmed. Waiting for Data to update My orders.",
	"No hay pedidos registrados.": "No orders recorded.",
	"El pedido recién confirmado ya aparece en Mis pedidos.": "The newly confirmed order already appears in My orders.",
	"Producto visto en catálogo": "Viewed in catalog",
	"Añadir al carrito": "Add to cart",
	"Ya en el carrito": "Already in cart"
}, A = {
	EUR: "euros",
	USD: "dollars",
	GBP: "pounds"
}, j = {
	"Camiseta Técnica UCJC": "UCJC performance T-shirt",
	"Sudadera con capucha": "Hoodie",
	"Mochila UCJC": "UCJC backpack",
	"Equipación oficial fútbol": "Official football kit",
	"Chaqueta cortavientos": "Windbreaker jacket",
	"Cuaderno A4": "A4 notebook",
	"Taza de graduación": "Graduation mug",
	"Llavero metálico": "Metal keyring"
};
function M(e) {
	return !e || typeof e != "object" || Array.isArray(e) || typeof e.idioma != "string" || !/^[a-z]{2}(?:-[A-Z]{2})?$/.test(e.idioma.trim()) || e.densidad !== "comoda" && e.densidad !== "compacta" || typeof e.momento != "string" || !Number.isFinite(Date.parse(e.momento)) ? null : {
		idioma: e.idioma.trim().toLowerCase().startsWith("en") ? "en" : "es",
		densidad: e.densidad
	};
}
function N(e) {
	if (!e || typeof e != "object" || Array.isArray(e) || typeof e.momento != "string" || !Number.isFinite(Date.parse(e.momento))) return { ok: !1 };
	if (e.productoId === null && e.nombre === null && e.precio === null) return {
		ok: !0,
		seleccion: null
	};
	let t = typeof e.productoId == "string" ? e.productoId.trim() : "", n = typeof e.nombre == "string" ? e.nombre.trim() : "", r = Number(e.precio);
	return !t || !n || !Number.isFinite(r) || r < 0 ? { ok: !1 } : {
		ok: !0,
		seleccion: {
			productoId: t,
			nombre: n,
			precio: r
		}
	};
}
function P(e) {
	if (!e || typeof e != "object" || Array.isArray(e) || Object.keys(e).sort().join("|") !== "momento|totalPedidos|ultimoPedidoId|usuarioId") return !1;
	let t = e.usuarioId === null || typeof e.usuarioId == "string" && e.usuarioId.trim().length > 0, n = e.ultimoPedidoId === null || typeof e.ultimoPedidoId == "string" && e.ultimoPedidoId.trim().length > 0, r = typeof e.momento == "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(e.momento) && Number.isFinite(Date.parse(e.momento));
	return !(!t || !n || !r || !Number.isInteger(e.totalPedidos) || e.totalPedidos < 0 || e.totalPedidos === 0 && e.ultimoPedidoId !== null || e.totalPedidos > 0 && e.ultimoPedidoId === null || e.usuarioId === null && (e.totalPedidos !== 0 || e.ultimoPedidoId !== null));
}
var F = () => globalThis.window?.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function I(e, t) {
	let n = F();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
function L(e, t) {
	console.log("[evento ucjc]", e, t);
	let n = F();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var R = class extends HTMLElement {
	#e = f.leer(null);
	#t = null;
	#n = null;
	#r = "EUR";
	#i = "es";
	#a = "comoda";
	#o = null;
	#s = {
		texto: "",
		tipo: "ok"
	};
	#c = null;
	#l = null;
	#u = !1;
	#d = null;
	#f = null;
	#p = !1;
	#m = null;
	#h = [];
	#g(e) {
		return this.#i === "en" ? k[e] ?? e : e;
	}
	#_(e) {
		return this.#i === "en" ? A[e] ?? t[e].nombre : t[e].nombre;
	}
	#v(e) {
		return this.#i === "en" ? j[e] ?? e : e;
	}
	#y(e, t, n, r, i) {
		return this.#i === "en" ? `${e} ${e === 1 ? r : i}` : `${e} ${e === 1 ? t : n}`;
	}
	get #b() {
		return this.#t?.id ?? null;
	}
	#x() {
		L(x, {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			})),
			totalLineas: this.#F(),
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	#S(e, { ignorarSinDescuento: t = !1 } = {}) {
		let n = !t && this.#m === e.productoId;
		t || (this.#m = null);
		let r = this.#n && !n, i = {
			...e,
			moneda: this.#r,
			campana: r ? this.#n.codigo : null,
			etiqueta: r ? this.#n.etiqueta : null
		}, a = this.#e.find((e) => s(e) === s(i)), o = a ? a.cantidad : 0, c = Math.min(99, o + i.cantidad);
		a ? a.cantidad = c : this.#e.push({
			...i,
			cantidad: c
		}), this.#c = null, this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(w)));
		let l = c < o + i.cantidad, u = this.#v(i.nombre), d = l ? this.#i === "en" ? `Maximum 99 units of "${u}"` : `Máximo 99 unidades de «${u}»` : `${this.#i === "en" ? "Added" : "Añadido"}: ${u}${i.etiqueta ? ` (${i.etiqueta})` : ""}`;
		this.#K(d, l ? "aviso" : "ok"), this.#x();
	}
	#C = (e) => {
		let t = c(e.detail);
		t ? this.#S(t) : console.warn(`[compra] ${p} con datos que no cumplen el contrato; se ignora`, e.detail);
	};
	#w = (e) => {
		let t = N(e.detail);
		t.ok ? (this.#o = t.seleccion, this.#Y()) : console.warn(`[compra] ${m} con datos que no cumplen el contrato; se ignora`, e.detail);
	};
	#T = (e) => {
		let t = e.detail || {}, n = this.#b, r = t.autenticado === !0 && t.usuario && t.usuario.id != null ? t.usuario : null;
		this.#t = r ? {
			id: String(r.id),
			email: r.email ?? "",
			nombre: r.nombre ?? ""
		} : null;
		let i = this.#b;
		if (n !== i) {
			if (this.#s = {
				texto: "",
				tipo: "ok"
			}, this.#l = null, this.#d = null, this.#f = null, this.#p = !1, this.#c = null, !i && this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(w))), i) {
				let e = n === null ? this.#e : f.leer(null), t = f.leer(i);
				this.#e = d(t, e), e.length > 0 && f.escribir([], null), f.escribir(this.#e, i);
			} else n && f.escribir(this.#e, n), this.#e = f.leer(null);
			this.#x();
		}
		this.#Y();
	};
	#E = (e) => {
		let t = M(e.detail);
		t ? (this.#i = t.idioma, this.#a = t.densidad, this.lang = this.#i, this.setAttribute("data-densidad", this.#a), this.#Y()) : console.warn(`[compra] ${g} con datos que no cumplen el contrato; se ignora`, e.detail);
	};
	#D = (e) => {
		let t = e.detail || {};
		if (typeof t.activa != "boolean" || typeof t.codigo != "string" || !t.codigo) {
			console.warn(`[compra] ${_} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		let n = typeof t.etiqueta == "string" && t.etiqueta ? t.etiqueta : t.codigo, r = this.#n?.codigo ?? null;
		if (this.#n = t.activa ? {
			codigo: t.codigo,
			etiqueta: n
		} : null, r === (this.#n?.codigo ?? null)) {
			this.#Y();
			return;
		}
		let i = t.activa ? this.#i === "en" ? `${n} active: items added now include its discount.` : `${n} activado: lo que añadas ahora lleva su descuento.` : this.#i === "en" ? `${n} has ended.` : `${n} ha terminado.`;
		this.#K(i);
	};
	#O = (e) => {
		let n = e.detail?.moneda;
		n in t ? n !== this.#r && (this.#r = n, this.#Y()) : console.warn(`[compra] ${v} con una moneda que no conocemos; se ignora`, e.detail);
	};
	#k = (e) => {
		let t = e.detail;
		if (!P(t)) {
			console.warn(`[compra] ${S} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		if (t.usuarioId !== this.#b) return;
		this.#d = { ...t };
		let n = this.#f;
		this.#p = !!(n && n.usuarioId === t.usuarioId && t.ultimoPedidoId !== null && n.pedidoIds.has(t.ultimoPedidoId)), this.#Y();
	};
	#A = () => {
		this.#u && (this.#u = !1, this.#K(""));
	};
	#j = (e) => {
		this.#m = e.detail?.productoId ?? null;
	};
	connectedCallback() {
		F() || console.warn("[compra] sin campus: se usan los valores de reserva y window.dispatchEvent"), this.shadowRoot || (this.attachShadow({ mode: "open" }), this.shadowRoot.addEventListener("click", (e) => this.#q(e))), this.lang = this.#i, this.setAttribute("data-densidad", this.#a), this.#h.forEach((e) => e()), window.addEventListener(C, this.#A), window.addEventListener(T, this.#j), this.#h = [
			I(p, this.#C),
			I(m, this.#w),
			I(h, this.#T),
			I(g, this.#E),
			I(_, this.#D),
			I(v, this.#O),
			I(S, this.#k),
			() => window.removeEventListener(C, this.#A),
			() => window.removeEventListener(T, this.#j)
		], this.#Y(), this.#x();
	}
	disconnectedCallback() {
		this.#h.forEach((e) => e()), this.#h = [];
	}
	#M(e = this.#e) {
		return e.reduce((e, t) => e + n(t.precio) * t.cantidad, 0);
	}
	#N(e, t = this.#e) {
		return t.filter((t) => t.moneda === e).reduce((t, n) => t + i(n.precio, e) * n.cantidad, 0);
	}
	#P(e = this.#e) {
		return Object.keys(t).filter((t) => e.some((e) => e.moneda === t));
	}
	#F() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#I() {
		return this.#e.length ? this.#b ? this.#u ? null : this.#g("Pulsa «Ir a pagar» para revisar el pago antes de confirmar.") : this.#g("Inicia sesión en Identidad para confirmar el pedido.") : this.#g("El carrito está vacío: añade un producto del catálogo para poder confirmar.");
	}
	#L() {
		let e = this.#P(), t = e.length === 1 ? e[0] : "EUR", n = e.length === 1 && t !== "EUR" ? this.#N(t) : this.#M();
		return {
			totalLineas: this.#F(),
			totalImporte: r(n),
			moneda: t
		};
	}
	#R() {
		if (!this.#e.length) return;
		let { totalLineas: e, totalImporte: t, moneda: n } = this.#L();
		L(b, {
			totalLineas: e,
			totalImporte: t,
			moneda: n,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#u = !0, this.#c = null, this.#K(this.#b ? this.#g("Pago iniciado: revisa el pedido y pulsa «Confirmar pedido».") : this.#g("Pago iniciado."));
	}
	#z() {
		this.#u = !1, window.dispatchEvent(new CustomEvent(w)), this.#K("");
	}
	#B() {
		if (this.#I()) return;
		let e = this.#e.map((e) => ({ ...e })), t = (/* @__PURE__ */ new Date()).toISOString(), n = o(), i = {
			pedidoId: n,
			usuarioId: this.#b,
			creadoEn: t,
			total: r(this.#M(e)),
			lineas: e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			}))
		};
		this.#e = [], this.#c = null, this.#u = !1, this.#l = {
			...i,
			detalle: e
		};
		let s = this.#P(e), c = s.map((e) => s.length === 1 ? n : `${n}-${e}`);
		this.#f = {
			usuarioId: this.#b,
			pedidoIds: new Set(c)
		}, this.#p = !1, s.forEach((r) => {
			let i = e.filter((e) => e.moneda === r), a = s.length === 1 ? n : `${n}-${r}`;
			L(y, this.#V({
				pedidoId: a,
				usuarioId: this.#b,
				creadoEn: t
			}, i, r));
		});
		let l = this.#P(e).map((t) => a(this.#N(t, e), t)).join(" · "), u = this.#i === "en" ? `Order ${n} confirmed (${l})` : `Pedido ${n} confirmado (${l})`;
		this.#K(u), this.#x();
	}
	#V(e, t, n) {
		let a = [...new Set(t.map((e) => e.campana).filter(Boolean))], o = {
			pedidoId: e.pedidoId,
			usuarioId: e.usuarioId,
			creadoEn: e.creadoEn,
			moneda: n,
			total: r(n === "EUR" ? this.#M(t) : this.#N(n, t)),
			lineas: t.map(({ productoId: e, nombre: t, precio: a, cantidad: o }) => ({
				productoId: e,
				nombre: t,
				precio: n === "EUR" ? a : r(i(a, n)),
				cantidad: o
			}))
		};
		return a.length === 1 && (o.campaña = a[0]), o;
	}
	#H(e, t) {
		let n = this.#e.find((t) => s(t) === e);
		if (!n) return;
		let r = this.#v(n.nombre);
		t > 0 && n.cantidad >= 99 ? this.#K(this.#i === "en" ? `Maximum 99 units of "${r}"` : `Máximo 99 unidades de «${r}»`, "aviso") : (n.cantidad += t, this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(w))), n.cantidad < 1 ? (this.#e = this.#e.filter((e) => e !== n), this.#K(`${this.#i === "en" ? "Removed" : "Quitado"}: ${r}`), this.#x()) : (this.#K(""), this.#x()));
	}
	#U() {
		this.#e.length && (this.#c = this.#e.map((e) => ({ ...e })), this.#e = [], this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(w))), this.#K(this.#g("Carrito vaciado.")), this.#x());
	}
	#W() {
		this.#c && (this.#e = this.#c, this.#c = null, this.#K(this.#g("Carrito recuperado.")), this.#x());
	}
	#G() {
		!this.#o || this.#u || this.#S({
			productoId: this.#o.productoId,
			nombre: this.#o.nombre,
			precio: this.#o.precio,
			cantidad: 1
		}, { ignorarSinDescuento: !0 });
	}
	#K(e, t = "ok") {
		this.#s = {
			texto: e,
			tipo: t
		}, f.escribir(this.#e, this.#b), this.#Y();
	}
	#q(e) {
		let t = e.target.closest("button");
		t && !t.disabled && (t.dataset.a === "ok" ? this.#B() : t.dataset.a === "pagar" ? this.#R() : t.dataset.a === "volver" ? this.#z() : t.dataset.a === "vaciar" ? this.#U() : t.dataset.a === "deshacer" ? this.#W() : t.dataset.a === "anadir-seleccion" ? this.#G() : t.dataset.mas ? this.#H(t.dataset.mas, 1) : t.dataset.menos ? this.#H(t.dataset.menos, -1) : t.dataset.quitar && this.#H(t.dataset.quitar, -Infinity));
	}
	#J(e) {
		let t = [];
		return e.campana && t.push(`<span class="etiqueta bf" data-campana="${D(e.campana)}">🏷️ ${D(e.etiqueta || e.campana)}</span>`), e.moneda !== "EUR" && t.push(`<span class="etiqueta" data-moneda-linea="${e.moneda}">${e.moneda}</span>`), t.length ? `<span class="etiquetas">${t.join("")}</span>` : "";
	}
	#Y() {
		let e = this.shadowRoot;
		if (!e) return;
		let t = e.activeElement, r = t?.dataset ? Object.entries(t.dataset).map(([e, t]) => `[data-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}="${String(t).replace(/["\\]/g, "\\$&")}"]`).join("") : "", o = this.#I(), c = this.#e.length > 0, l = this.#u && c ? this.#L() : null, u = this.#F(), d = this.#t, f = this.#n, p = this.#o, m = "";
		if (p) {
			let e = D(this.#v(p.nombre)), t = a(i(p.precio, this.#r), this.#r), n = this.#e.filter((e) => e.productoId === p.productoId).reduce((e, t) => e + t.cantidad, 0), r = (this.#e.find((e) => s(e) === s({
				productoId: p.productoId,
				moneda: this.#r,
				campana: f?.codigo ?? null
			}))?.cantidad ?? 0) >= 99;
			m = `<section class="seleccion" role="status" data-seleccion="${D(p.productoId)}">
        <div class="seleccion-info">
          <small>🔎 ${this.#g("Producto visto en catálogo")}</small>
          <div class="seleccion-meta">
            <strong>${e}</strong>
            <span>· ${t}</span>
            ${n > 0 ? `<span class="etiqueta">${this.#g("Ya en el carrito")} (${n})</span>` : ""}
          </div>
        </div>
        <button type="button" data-a="anadir-seleccion" ${this.#u || r ? "disabled" : ""}>${this.#g("Añadir al carrito")}</button>
      </section>`;
		}
		let h = c ? this.#e.map((e) => {
			let t = D(this.#v(e.nombre)), n = D(s(e)), r = i(e.precio, e.moneda), o = this.#i === "en" ? `Remove one unit of ${t}` : `Quitar una unidad de ${t}`, c = this.#i === "en" ? `Quantity of ${t}` : `Cantidad de ${t}`, l = this.#i === "en" ? `Add one unit of ${t}` : `Añadir una unidad de ${t}`, u = this.#i === "en" ? `Remove ${t} from cart` : `Quitar ${t} del carrito`;
			return `<tr data-linea="${n}">
              <td>${t}
                <span class="ud">${a(r, e.moneda)} / ${this.#g("ud.")}</span>
                ${this.#J(e)}
              </td>
              <td class="r"><span class="cant">
                <button type="button" data-menos="${n}" aria-label="${o}">−</button>
                <output aria-label="${c}">${e.cantidad}</output>
                <button type="button" data-mas="${n}" aria-label="${l}" ${e.cantidad >= 99 ? "disabled" : ""}>+</button>
              </span></td>
              <td class="r subtotal">${a(r * e.cantidad, e.moneda)}</td>
              <td class="r acciones"><button type="button" class="quitar" data-quitar="${n}" aria-label="${u}">${this.#g("Quitar")}</button></td>
            </tr>`;
		}).join("") : `<tr><td colspan="4" class="vacio">${this.#g("Tu carrito está vacío. Añade productos desde el catálogo.")}</td></tr>`, g = this.#P(), _ = c ? g.map((e) => {
			let t = this.#e.filter((t) => t.moneda === e).reduce((e, t) => e + t.cantidad, 0), n = this.#_(e), r = this.#y(t, "artículo", "artículos", "item", "items");
			return `<p class="total final" data-total-moneda="${e}"><small>${this.#i === "en" ? `${r} in ${n}` : `${r} en ${n}`}</small><b>${this.#i === "en" ? `Total to pay in ${n}:` : `Total a pagar en ${n}:`} <span data-total>${a(this.#N(e), e)}</span></b></p>`;
		}).join("") + (g.length > 1 ? `<p class="sub" data-separado>${this.#g("Cada moneda se paga por separado: sus importes no se suman entre sí.")}</p>` : "") : `<p class="total final"><small>${this.#g("0 artículos")}</small><b>${this.#g("Total a pagar")}: <span data-total>${a(0)}</span></b></p>`, v = this.#e.filter((e) => e.campana).reduce((e, t) => e + t.cantidad, 0), y = this.#l, b = !!(y && this.#f && this.#f.usuarioId === this.#b), x = this.#d, S = "";
		if (x && x.usuarioId === this.#b) {
			let e = this.#y(x.totalPedidos, "pedido", "pedidos", "order", "orders"), t = x.ultimoPedidoId ? this.#i === "en" ? `Latest recorded order: ${D(x.ultimoPedidoId)}.` : `Último pedido registrado: ${D(x.ultimoPedidoId)}.` : this.#g("No hay pedidos registrados."), n = b ? this.#p ? this.#g("El pedido recién confirmado ya aparece en Mis pedidos.") : this.#i === "en" ? `The newly confirmed order does not appear in My orders yet. ${t}` : `El pedido recién confirmado todavía no aparece en Mis pedidos. ${t}` : t;
			S = this.#i === "en" ? `Data updated My orders: ${e}. ${n}` : `Datos ha actualizado Mis pedidos: ${e}. ${n}`;
		} else b && (S = this.#g("Pedido confirmado. Esperando que Datos actualice Mis pedidos."));
		let C = y ? `<section class="resumen" aria-label="${this.#g("Último pedido confirmado")}">
          <h3>${this.#g("✅ Pedido confirmado")}</h3>
          <p><b>${D(y.pedidoId)}</b> · ${O(y.creadoEn, this.#i)} · ${D(d?.email || y.usuarioId)}</p>
          <ul>${y.detalle.map((e) => `<li>${e.cantidad} × ${D(this.#v(e.nombre))}${e.campana ? ` <b>(${D(e.etiqueta || e.campana)})</b>` : ""} — ${a(i(e.precio, e.moneda) * e.cantidad, e.moneda)}</li>`).join("")}</ul>
          ${this.#P(y.detalle).map((e) => `<p class="total final" data-pagado="${e}"><span>${this.#i === "en" ? `Total paid in ${this.#_(e)}` : `Total pagado en ${this.#_(e)}`}</span><b>${a(this.#N(e, y.detalle), e)}</b></p>`).join("")}
        </section>` : "", w = l ? this.#i === "en" ? `💳 Payment in progress: ${this.#y(l.totalLineas, "artículo", "artículos", "item", "items")} · ${a(n(l.totalImporte), l.moneda)}` : `💳 Pago en curso: ${this.#y(l.totalLineas, "artículo", "artículos", "item", "items")} · ${a(n(l.totalImporte), l.moneda)}` : "";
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

  .seleccion {
    display: flex; justify-content: space-between; align-items: center;
    gap: var(--ucjc-space, 0.75rem); flex-wrap: wrap;
    margin: 0 0 var(--ucjc-space, 0.75rem);
    padding: var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem);
    background: var(--ucjc-fog, #f3f6f4);
    border: 1px solid var(--ucjc-brand-bright, #146b7a);
    border-radius: var(--ucjc-radius, 6px);
  }
  .seleccion-info { display: flex; flex-direction: column; gap: 0.15rem; }
  .seleccion-info small { color: var(--ucjc-muted, #5a6a76); font-size: 0.85rem; }
  .seleccion-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; font-size: 0.9rem; }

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
        <h1>UCJC Compra${u ? ` <span class="contador" aria-label="${this.#y(u, "artículo en el carrito", "artículos en el carrito", "item in cart", "items in cart")}">${u}</span>` : ""}</h1>
        <span class="chip ${d ? "" : "sin"}" title="${d ? D(d.email) : ""}">${d ? `${this.#g("Sesión")}: ${D(d.nombre || d.email || d.id)}` : this.#g("Invitado")}</span>
      </header>
      ${f ? `<div class="campana" role="status" data-campana-activa="${D(f.codigo)}">🏷️ ${D(f.etiqueta)} ${this.#g("activo")} <small>${this.#g("Los productos que añadas ahora llevan el descuento de la campaña.")}</small></div>` : ""}
      <main><div class="contenido">
        <ol class="pasos" aria-label="${this.#g("Progreso de la compra")}">
          <li class="${c ? "hecho" : ""}">${this.#g("1. Carrito")}</li>
          <li class="${this.#u ? "hecho" : ""}">${this.#g("2. Pago")}</li>
          <li class="${o ? "" : "hecho"}">${this.#g("3. Confirmar")}</li>
        </ol>
        <h2>${this.#g("Carrito")}</h2>
        <p class="sub">${this.#g("Precios y moneda según el catálogo. Un mismo producto en otra moneda o en campaña aparece en una línea aparte.")}</p>
        ${m}
        <div class="box">
          <div class="lista"><table>
            <tr class="cabecera"><th>${this.#g("Producto")}</th><th class="r">${this.#g("Cantidad")}</th><th class="r">${this.#g("Precio")}</th><th><span hidden>${this.#g("Acciones")}</span></th></tr>
            ${h}
          </table></div>
          <div class="totales">
            ${v ? `<p class="total" data-en-campana><small>${this.#g("Artículos con descuento de campaña")}</small><span>${v}</span></p>` : ""}
            ${_}
          </div>
          ${l ? `<p class="pago" role="status" data-pago>${w}</p>` : ""}
          <div class="row">
            <button type="button" data-a="vaciar" ${c ? "" : "disabled"}>${this.#g("Vaciar")}</button>
            ${this.#u ? `<button type="button" data-a="volver">${this.#g("Volver al carrito")}</button>` : `<button type="button" data-a="pagar" class="main" ${c ? "" : "disabled aria-describedby=\"motivo\""}>${this.#g("Ir a pagar")}</button>`}
            <button type="button" data-a="ok" class="main" ${o ? "disabled aria-describedby=\"motivo\"" : ""}>${this.#g("Confirmar pedido")}</button>
          </div>
          ${o ? `<p id="motivo" class="motivo">${o}</p>` : ""}
          <p class="ok ${this.#s.tipo === "aviso" ? "aviso" : ""}" role="status">${D(this.#s.texto)}${this.#c ? ` <button type="button" class="enlace" data-a="deshacer">${this.#g("Deshacer")}</button>` : ""}</p>
        </div>
        ${C}
        ${S ? `<p class="sub" role="status" data-lista-pedidos>${S}</p>` : ""}
      </div></main>`, r && e.querySelector(r)?.focus();
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", R);
var z = {
	nombre: "compra",
	version: "0.4.16"
};
export { E as EMITIR_PEDIDO_V2, t as MONEDAS, z as default };
