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
}, n = (e) => Math.round(e * 100), r = (e) => e / 100, i = (e, r) => Math.floor(n(e) * t[r].tasa + 1e-9), a = (e, i) => r(i === "EUR" ? n(e) : Math.ceil((n(e) - 1e-9) / t[i].tasa)), o = (e, n = "EUR") => `${r(e).toFixed(2).replace(".", ",")} ${t[n].simbolo}`;
function s() {
	return `PED-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replaceAll("-", "")}-${(globalThis.crypto?.randomUUID?.() ?? Math.random().toString(16).slice(2)).replaceAll("-", "").slice(0, 6).toUpperCase()}`;
}
var c = (e) => String(e.productoId);
function l(e, { exigirMoneda: n = !1 } = {}) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let r = e.productoId == null ? "" : String(e.productoId).trim(), i = typeof e.nombre == "string" ? e.nombre.trim() : "", o = Number(e.precio), s = Number(e.cantidad);
	return !r || !i || !Number.isFinite(o) || o < 0 || !Number.isInteger(s) || s < 1 ? null : n ? typeof e.moneda != "string" || !(e.moneda in t) ? null : {
		productoId: r,
		nombre: i,
		precio: a(o, e.moneda),
		cantidad: s,
		monedaOrigen: e.moneda
	} : {
		productoId: r,
		nombre: i,
		precio: o,
		cantidad: s,
		monedaOrigen: "EUR"
	};
}
function u(e) {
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
function d(e) {
	let t = l(e);
	if (!t) return null;
	let n = typeof e.campana == "string" && e.campana ? e.campana : null, r = n && typeof e.etiqueta == "string" && e.etiqueta ? e.etiqueta : n;
	return {
		productoId: t.productoId,
		nombre: t.nombre,
		precio: t.precio,
		cantidad: Math.min(99, t.cantidad),
		campana: n,
		etiqueta: r
	};
}
function f(t = null) {
	return `${e}:${t != null && String(t).trim() !== "" ? String(t).trim() : "invitado"}`;
}
function p(e, t) {
	let n = [];
	for (let r of [...e, ...t]) {
		let e = n.find((e) => c(e) === c(r));
		e ? (e.cantidad = Math.min(99, e.cantidad + r.cantidad), e.precio = r.precio, e.nombre = r.nombre, e.campana = r.campana ?? null, e.etiqueta = r.etiqueta ?? null) : n.push({
			...r,
			cantidad: Math.min(99, r.cantidad)
		});
	}
	return n;
}
var m = {
	leer(t = null) {
		try {
			let n = f(t), r = localStorage.getItem(n);
			if (r == null && !t) {
				let t = localStorage.getItem(e);
				t != null && (r = t, localStorage.setItem(n, t), localStorage.removeItem(e));
			}
			let i = JSON.parse(r || "[]");
			return Array.isArray(i) ? p([], i.map(d).filter(Boolean)) : [];
		} catch {
			return [];
		}
	},
	escribir(e, t = null) {
		try {
			localStorage.setItem(f(t), JSON.stringify(e));
		} catch {}
	}
}, h = "ucjc:descubrimiento:anadir-al-carrito@1", g = "ucjc:descubrimiento:anadir-al-carrito@2", _ = "ucjc:descubrimiento:seleccion-cambiada@1", v = "ucjc:identidad:sesion-cambiada@1", y = "ucjc:identidad:preferencias-cambiadas@1", b = "ucjc:descubrimiento:campana-cambiada@1", x = "ucjc:descubrimiento:moneda-cambiada@1", S = "ucjc:compra:pedido-confirmado@2", C = "ucjc:compra:checkout-iniciado@1", w = "ucjc:compra:carrito-cambiado@1", T = "ucjc:compra:carrito-cambiado@2", E = "ucjc:datos:lista-pedidos-cambiada@1", D = "ucjc:datos:lista-pedidos-cambiada@2", O = "ucjc:interno:seguir-comprando", k = "ucjc:interno:volver-al-carrito", A = "ucjc:interno:producto-sin-descuento", j = !0, M = /* @__PURE__ */ new Set([
	"carga",
	"pedido",
	"logout",
	"login"
]), N = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), P = (e, t = "es") => new Date(e).toLocaleTimeString(t === "en" ? "en-GB" : "es-ES", {
	hour: "2-digit",
	minute: "2-digit"
}), F = {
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
	"Precios y moneda según el catálogo. Al cambiar de moneda, todo el carrito se reexpresa automáticamente.": "Prices and currency follow the catalog. Changing currency automatically converts the entire cart.",
	"Artículos con descuento de campaña": "Items with campaign discount",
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
}, I = {
	EUR: "euros",
	USD: "dollars",
	GBP: "pounds"
}, L = {
	"Camiseta Técnica UCJC": "UCJC performance T-shirt",
	"Sudadera con capucha": "Hoodie",
	"Mochila UCJC": "UCJC backpack",
	"Equipación oficial fútbol": "Official football kit",
	"Chaqueta cortavientos": "Windbreaker jacket",
	"Cuaderno A4": "A4 notebook",
	"Taza de graduación": "Graduation mug",
	"Llavero metálico": "Metal keyring"
};
function R(e) {
	return !e || typeof e != "object" || Array.isArray(e) || typeof e.idioma != "string" || !/^[a-z]{2}(?:-[A-Z]{2})?$/.test(e.idioma.trim()) || e.densidad !== "comoda" && e.densidad !== "compacta" || typeof e.momento != "string" || !Number.isFinite(Date.parse(e.momento)) ? null : {
		idioma: e.idioma.trim().toLowerCase().startsWith("en") ? "en" : "es",
		densidad: e.densidad
	};
}
function z(e, { version2: t = !1 } = {}) {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let n = t ? "causa|momento|revision|totalPedidos|ultimoPedidoId|usuarioId" : "momento|totalPedidos|ultimoPedidoId|usuarioId";
	if (Object.keys(e).sort().join("|") !== n) return !1;
	let r = e.usuarioId === null || typeof e.usuarioId == "string" && e.usuarioId.trim().length > 0, i = e.ultimoPedidoId === null || typeof e.ultimoPedidoId == "string" && e.ultimoPedidoId.trim().length > 0, a = typeof e.momento == "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(e.momento) && Number.isFinite(Date.parse(e.momento));
	return !(!r || !i || !a || !Number.isInteger(e.totalPedidos) || e.totalPedidos < 0 || e.totalPedidos === 0 && e.ultimoPedidoId !== null || e.totalPedidos > 0 && e.ultimoPedidoId === null || e.usuarioId === null && (e.totalPedidos !== 0 || e.ultimoPedidoId !== null) || t && (!M.has(e.causa) || !Number.isInteger(e.revision) || e.revision < 1));
}
var B = () => globalThis.window?.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function V(e, t) {
	let n = B();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
function H(e, t) {
	console.log("[evento ucjc]", e, t);
	let n = B();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var U = class extends HTMLElement {
	#e = m.leer(null);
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
	#f = /* @__PURE__ */ new Map();
	#p = null;
	#m = !1;
	#h = null;
	#g = null;
	#_ = [];
	#v(e) {
		return this.#i === "en" ? F[e] ?? e : e;
	}
	#y(e) {
		return this.#i === "en" ? I[e] ?? t[e].nombre : t[e].nombre;
	}
	#b(e) {
		return this.#i === "en" ? L[e] ?? e : e;
	}
	#x(e, t, n, r, i) {
		return this.#i === "en" ? `${e} ${e === 1 ? r : i}` : `${e} ${e === 1 ? t : n}`;
	}
	get #S() {
		return this.#t?.id ?? null;
	}
	#C(e) {
		return this.#r === "EUR" ? r(n(e)) : r(i(e, this.#r));
	}
	#w() {
		let e = (/* @__PURE__ */ new Date()).toISOString(), t = this.#B();
		H(w, {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			})),
			totalLineas: t,
			momento: e
		}), H(T, {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: this.#C(n),
				cantidad: r
			})),
			totalLineas: t,
			moneda: this.#r,
			momento: e
		});
	}
	#T(e, { ignorarSinDescuento: t = !1, sustituirAnterior: n = null } = {}) {
		let r = !t && this.#h === e.productoId;
		t || (this.#h = null);
		let i = this.#n && !r, a = {
			productoId: e.productoId,
			nombre: e.nombre,
			precio: e.precio,
			cantidad: e.cantidad,
			campana: i ? this.#n.codigo : null,
			etiqueta: i ? this.#n.etiqueta : null
		}, o = this.#e.find((e) => c(e) === c(a)), s = o ? o.cantidad : 0, l = n ?? s, u = Math.min(99, l + a.cantidad);
		o ? (o.cantidad = u, o.nombre = a.nombre, o.precio = a.precio, o.campana = a.campana, o.etiqueta = a.etiqueta) : this.#e.push({
			...a,
			cantidad: u
		}), this.#c = null, this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(k)));
		let d = u < l + a.cantidad, f = this.#b(a.nombre), p = d ? this.#i === "en" ? `Maximum 99 units of "${f}"` : `Máximo 99 unidades de «${f}»` : `${this.#i === "en" ? "Added" : "Añadido"}: ${f}${a.etiqueta ? ` (${a.etiqueta})` : ""}`;
		this.#Z(p, d ? "aviso" : "ok"), this.#w();
	}
	#E = (e) => {
		let t = l(e.detail);
		if (!t) {
			console.warn(`[compra] ${h} con datos que no cumplen el contrato; se ignora`, e.detail);
			return;
		}
		let n = this.#e.find((e) => c(e) === c(t));
		this.#g = {
			productoId: t.productoId,
			cantidadPrevia: n ? n.cantidad : 0,
			marcaTiempo: Date.now()
		}, this.#T(t);
	};
	#D = (e) => {
		let t = l(e.detail, { exigirMoneda: !0 });
		if (!t) {
			console.warn(`[compra] ${g} con datos que no cumplen el contrato; se ignora`, e.detail);
			return;
		}
		let n = null;
		this.#g && this.#g.productoId === t.productoId && Date.now() - this.#g.marcaTiempo < 100 && (n = this.#g.cantidadPrevia), this.#g = null, this.#T(t, { sustituirAnterior: n });
	};
	#O = (e) => {
		let t = u(e.detail);
		t.ok ? (this.#o = t.seleccion, this.#ee()) : console.warn(`[compra] ${_} con datos que no cumplen el contrato; se ignora`, e.detail);
	};
	#k = (e) => {
		let t = e.detail || {}, n = this.#S, r = t.autenticado === !0 && t.usuario && t.usuario.id != null ? t.usuario : null;
		this.#t = r ? {
			id: String(r.id),
			email: r.email ?? "",
			nombre: r.nombre ?? ""
		} : null;
		let i = this.#S;
		if (n !== i) {
			if (this.#s = {
				texto: "",
				tipo: "ok"
			}, this.#l = null, this.#d = null, this.#p = null, this.#m = !1, this.#c = null, !i && this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(k))), i) {
				let e = n === null ? this.#e : m.leer(null), t = m.leer(i);
				this.#e = p(t, e), e.length > 0 && m.escribir([], null), m.escribir(this.#e, i);
			} else n && m.escribir(this.#e, n), this.#e = m.leer(null);
			this.#w();
		}
		this.#ee();
	};
	#A = (e) => {
		let t = R(e.detail);
		t ? (this.#i = t.idioma, this.#a = t.densidad, this.lang = this.#i, this.setAttribute("data-densidad", this.#a), this.#ee()) : console.warn(`[compra] ${y} con datos que no cumplen el contrato; se ignora`, e.detail);
	};
	#j = (e) => {
		let t = e.detail || {};
		if (typeof t.activa != "boolean" || typeof t.codigo != "string" || !t.codigo) {
			console.warn(`[compra] ${b} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		let n = typeof t.etiqueta == "string" && t.etiqueta ? t.etiqueta : t.codigo, r = this.#n?.codigo ?? null;
		if (this.#n = t.activa ? {
			codigo: t.codigo,
			etiqueta: n
		} : null, r === (this.#n?.codigo ?? null)) {
			this.#ee();
			return;
		}
		let i = t.activa ? this.#i === "en" ? `${n} active: items added now include its discount.` : `${n} activado: lo que añadas ahora lleva su descuento.` : this.#i === "en" ? `${n} has ended.` : `${n} ha terminado.`;
		this.#Z(i);
	};
	#M = (e) => {
		let n = e.detail?.moneda;
		n in t ? n !== this.#r && (this.#r = n, this.#ee(), this.#w()) : console.warn(`[compra] ${x} con una moneda que no conocemos; se ignora`, e.detail);
	};
	#N(e) {
		if (e.usuarioId !== this.#S) return;
		this.#d = { ...e };
		let t = this.#p;
		this.#m = !!(t && t.usuarioId === e.usuarioId && e.ultimoPedidoId !== null && t.pedidoIds.has(e.ultimoPedidoId)), this.#ee();
	}
	#P = (e) => {
		let t = e.detail;
		z(t, { version2: !1 }) ? this.#N(t) : console.warn(`[compra] ${E} con datos que no cumplen el contrato; se ignora`, t);
	};
	#F = (e) => {
		let t = e.detail;
		if (!z(t, { version2: !0 })) {
			console.warn(`[compra] ${D} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		let n = t.usuarioId ?? "__null__", r = this.#f.get(n) ?? 0;
		t.revision <= r || (this.#f.set(n, t.revision), this.#N(t));
	};
	#I = () => {
		this.#u && (this.#u = !1, this.#Z(""));
	};
	#L = (e) => {
		this.#h = e.detail?.productoId ?? null;
	};
	connectedCallback() {
		B() || console.warn("[compra] sin campus: se usan los valores de reserva y window.dispatchEvent"), this.shadowRoot || (this.attachShadow({ mode: "open" }), this.shadowRoot.addEventListener("click", (e) => this.#Q(e))), this.lang = this.#i, this.setAttribute("data-densidad", this.#a), this.#_.forEach((e) => e()), window.addEventListener(O, this.#I), window.addEventListener(A, this.#L), this.#_ = [
			V(h, this.#E),
			V(g, this.#D),
			V(_, this.#O),
			V(v, this.#k),
			V(y, this.#A),
			V(b, this.#j),
			V(x, this.#M),
			V(E, this.#P),
			V(D, this.#F),
			() => window.removeEventListener(O, this.#I),
			() => window.removeEventListener(A, this.#L)
		], this.#ee(), this.#w();
	}
	disconnectedCallback() {
		this.#_.forEach((e) => e()), this.#_ = [];
	}
	#R(e = this.#e) {
		return e.reduce((e, t) => e + n(t.precio) * t.cantidad, 0);
	}
	#z(e, t = this.#e) {
		return t.reduce((t, n) => t + i(n.precio, e) * n.cantidad, 0);
	}
	#B() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#V() {
		return this.#e.length ? this.#S ? this.#u ? null : this.#v("Pulsa «Ir a pagar» para revisar el pago antes de confirmar.") : this.#v("Inicia sesión en Identidad para confirmar el pedido.") : this.#v("El carrito está vacío: añade un producto del catálogo para poder confirmar.");
	}
	#H() {
		let e = this.#r, t = e === "EUR" ? this.#R() : this.#z(e);
		return {
			totalLineas: this.#B(),
			totalImporte: r(t),
			moneda: e
		};
	}
	#U() {
		if (!this.#e.length) return;
		let { totalLineas: e, totalImporte: t, moneda: n } = this.#H();
		H(C, {
			totalLineas: e,
			totalImporte: t,
			moneda: n,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#u = !0, this.#c = null, this.#Z(this.#S ? this.#v("Pago iniciado: revisa el pedido y pulsa «Confirmar pedido».") : this.#v("Pago iniciado."));
	}
	#W() {
		this.#u = !1, window.dispatchEvent(new CustomEvent(k)), this.#Z("");
	}
	#G() {
		if (this.#V()) return;
		let e = this.#e.map((e) => ({ ...e })), t = (/* @__PURE__ */ new Date()).toISOString(), n = s(), i = this.#r, a = {
			pedidoId: n,
			usuarioId: this.#S,
			creadoEn: t,
			total: r(this.#R(e)),
			lineas: e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			}))
		};
		this.#e = [], this.#c = null, this.#u = !1, this.#l = {
			...a,
			moneda: i,
			detalle: e
		}, this.#p = {
			usuarioId: this.#S,
			pedidoIds: /* @__PURE__ */ new Set([n])
		}, this.#m = !1, H(S, this.#K({
			pedidoId: n,
			usuarioId: this.#S,
			creadoEn: t
		}, e, i));
		let c = o(this.#z(i, e), i), l = this.#i === "en" ? `Order ${n} confirmed (${c})` : `Pedido ${n} confirmado (${c})`;
		this.#Z(l), this.#w();
	}
	#K(e, t, a) {
		let o = [...new Set(t.map((e) => e.campana).filter(Boolean))], s = {
			pedidoId: e.pedidoId,
			usuarioId: e.usuarioId,
			creadoEn: e.creadoEn,
			moneda: a,
			total: r(a === "EUR" ? this.#R(t) : this.#z(a, t)),
			lineas: t.map(({ productoId: e, nombre: t, precio: o, cantidad: s }) => ({
				productoId: e,
				nombre: t,
				precio: r(a === "EUR" ? n(o) : i(o, a)),
				cantidad: s
			}))
		};
		return o.length === 1 && (s.campaña = o[0]), s;
	}
	#q(e, t) {
		let n = this.#e.find((t) => c(t) === e);
		if (!n) return;
		let r = this.#b(n.nombre);
		t > 0 && n.cantidad >= 99 ? this.#Z(this.#i === "en" ? `Maximum 99 units of "${r}"` : `Máximo 99 unidades de «${r}»`, "aviso") : (n.cantidad += t, this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(k))), n.cantidad < 1 ? (this.#e = this.#e.filter((e) => e !== n), this.#Z(`${this.#i === "en" ? "Removed" : "Quitado"}: ${r}`), this.#w()) : (this.#Z(""), this.#w()));
	}
	#J() {
		this.#e.length && (this.#c = this.#e.map((e) => ({ ...e })), this.#e = [], this.#u && (this.#u = !1, window.dispatchEvent(new CustomEvent(k))), this.#Z(this.#v("Carrito vaciado.")), this.#w());
	}
	#Y() {
		this.#c && (this.#e = this.#c, this.#c = null, this.#Z(this.#v("Carrito recuperado.")), this.#w());
	}
	#X() {
		!this.#o || this.#u || this.#T({
			productoId: this.#o.productoId,
			nombre: this.#o.nombre,
			precio: this.#o.precio,
			cantidad: 1
		}, { ignorarSinDescuento: !0 });
	}
	#Z(e, t = "ok") {
		this.#s = {
			texto: e,
			tipo: t
		}, m.escribir(this.#e, this.#S), this.#ee();
	}
	#Q(e) {
		let t = e.target.closest("button");
		t && !t.disabled && (t.dataset.a === "ok" ? this.#G() : t.dataset.a === "pagar" ? this.#U() : t.dataset.a === "volver" ? this.#W() : t.dataset.a === "vaciar" ? this.#J() : t.dataset.a === "deshacer" ? this.#Y() : t.dataset.a === "anadir-seleccion" ? this.#X() : t.dataset.mas ? this.#q(t.dataset.mas, 1) : t.dataset.menos ? this.#q(t.dataset.menos, -1) : t.dataset.quitar && this.#q(t.dataset.quitar, -Infinity));
	}
	#$(e) {
		let t = [];
		return e.campana && t.push(`<span class="etiqueta bf" data-campana="${N(e.campana)}">🏷️ ${N(e.etiqueta || e.campana)}</span>`), this.#r !== "EUR" && t.push(`<span class="etiqueta" data-moneda-linea="${this.#r}">${this.#r}</span>`), t.length ? `<span class="etiquetas">${t.join("")}</span>` : "";
	}
	#ee() {
		let e = this.shadowRoot;
		if (!e) return;
		let t = e.activeElement, r = t?.dataset ? Object.entries(t.dataset).map(([e, t]) => `[data-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}="${String(t).replace(/["\\]/g, "\\$&")}"]`).join("") : "", a = this.#V(), s = this.#e.length > 0, l = this.#u && s ? this.#H() : null, u = this.#B(), d = this.#t, f = this.#n, p = this.#o, m = this.#r, h = "";
		if (p) {
			let e = N(this.#b(p.nombre)), t = o(i(p.precio, m), m), n = this.#e.find((e) => c(e) === c(p))?.cantidad ?? 0, r = n >= 99;
			h = `<section class="seleccion" role="status" data-seleccion="${N(p.productoId)}">
        <div class="seleccion-info">
          <small>🔎 ${this.#v("Producto visto en catálogo")}</small>
          <div class="seleccion-meta">
            <strong>${e}</strong>
            <span>· ${t}</span>
            ${n > 0 ? `<span class="etiqueta">${this.#v("Ya en el carrito")} (${n})</span>` : ""}
          </div>
        </div>
        <button type="button" data-a="anadir-seleccion" ${this.#u || r ? "disabled" : ""}>${this.#v("Añadir al carrito")}</button>
      </section>`;
		}
		let g = s ? this.#e.map((e) => {
			let t = N(this.#b(e.nombre)), n = N(c(e)), r = i(e.precio, m), a = this.#i === "en" ? `Remove one unit of ${t}` : `Quitar una unidad de ${t}`, s = this.#i === "en" ? `Quantity of ${t}` : `Cantidad de ${t}`, l = this.#i === "en" ? `Add one unit of ${t}` : `Añadir una unidad de ${t}`, u = this.#i === "en" ? `Remove ${t} from cart` : `Quitar ${t} del carrito`;
			return `<tr data-linea="${n}">
              <td>${t}
                <span class="ud">${o(r, m)} / ${this.#v("ud.")}</span>
                ${this.#$(e)}
              </td>
              <td class="r"><span class="cant">
                <button type="button" data-menos="${n}" aria-label="${a}">−</button>
                <output aria-label="${s}">${e.cantidad}</output>
                <button type="button" data-mas="${n}" aria-label="${l}" ${e.cantidad >= 99 ? "disabled" : ""}>+</button>
              </span></td>
              <td class="r subtotal">${o(r * e.cantidad, m)}</td>
              <td class="r acciones"><button type="button" class="quitar" data-quitar="${n}" aria-label="${u}">${this.#v("Quitar")}</button></td>
            </tr>`;
		}).join("") : `<tr><td colspan="4" class="vacio">${this.#v("Tu carrito está vacío. Añade productos desde el catálogo.")}</td></tr>`, _ = this.#y(m), v = this.#x(u, "artículo", "artículos", "item", "items"), y = `<p class="total final" data-total-moneda="${m}"><small>${s ? this.#i === "en" ? `${v} in ${_}` : `${v} en ${_}` : this.#v("0 artículos")}</small><b>${s ? this.#i === "en" ? `Total to pay in ${_}:` : `Total a pagar en ${_}:` : `${this.#v("Total a pagar")}:`} <span data-total>${o(s ? this.#z(m) : 0, m)}</span></b></p>`, b = this.#e.filter((e) => e.campana).reduce((e, t) => e + t.cantidad, 0), x = this.#l, S = !!(x && this.#p && this.#p.usuarioId === this.#S), C = this.#d, w = "";
		if (C && C.usuarioId === this.#S) {
			let e = this.#x(C.totalPedidos, "pedido", "pedidos", "order", "orders"), t = C.ultimoPedidoId ? this.#i === "en" ? `Latest recorded order: ${N(C.ultimoPedidoId)}.` : `Último pedido registrado: ${N(C.ultimoPedidoId)}.` : this.#v("No hay pedidos registrados."), n = S ? this.#m ? this.#v("El pedido recién confirmado ya aparece en Mis pedidos.") : this.#i === "en" ? `The newly confirmed order does not appear in My orders yet. ${t}` : `El pedido recién confirmado todavía no aparece en Mis pedidos. ${t}` : t;
			w = this.#i === "en" ? `Data updated My orders: ${e}. ${n}` : `Datos ha actualizado Mis pedidos: ${e}. ${n}`;
		} else S && (w = this.#v("Pedido confirmado. Esperando que Datos actualice Mis pedidos."));
		let T = x ? `<section class="resumen" aria-label="${this.#v("Último pedido confirmado")}">
          <h3>${this.#v("✅ Pedido confirmado")}</h3>
          <p><b>${N(x.pedidoId)}</b> · ${P(x.creadoEn, this.#i)} · ${N(d?.email || x.usuarioId)}</p>
          <ul>${x.detalle.map((e) => `<li>${e.cantidad} × ${N(this.#b(e.nombre))}${e.campana ? ` <b>(${N(e.etiqueta || e.campana)})</b>` : ""} — ${o(i(e.precio, x.moneda) * e.cantidad, x.moneda)}</li>`).join("")}</ul>
          <p class="total final" data-pagado="${x.moneda}"><span>${this.#i === "en" ? `Total paid in ${this.#y(x.moneda)}` : `Total pagado en ${this.#y(x.moneda)}`}</span><b>${o(this.#z(x.moneda, x.detalle), x.moneda)}</b></p>
        </section>` : "", E = l ? this.#i === "en" ? `💳 Payment in progress: ${this.#x(l.totalLineas, "artículo", "artículos", "item", "items")} · ${o(n(l.totalImporte), l.moneda)}` : `💳 Pago en curso: ${this.#x(l.totalLineas, "artículo", "artículos", "item", "items")} · ${o(n(l.totalImporte), l.moneda)}` : "";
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
        <h1>UCJC Compra${u ? ` <span class="contador" aria-label="${this.#x(u, "artículo en el carrito", "artículos en el carrito", "item in cart", "items in cart")}">${u}</span>` : ""}</h1>
        <span class="chip ${d ? "" : "sin"}" title="${d ? N(d.email) : ""}">${d ? `${this.#v("Sesión")}: ${N(d.nombre || d.email || d.id)}` : this.#v("Invitado")}</span>
      </header>
      ${f ? `<div class="campana" role="status" data-campana-activa="${N(f.codigo)}">🏷️ ${N(f.etiqueta)} ${this.#v("activo")} <small>${this.#v("Los productos que añadas ahora llevan el descuento de la campaña.")}</small></div>` : ""}
      <main><div class="contenido">
        <ol class="pasos" aria-label="${this.#v("Progreso de la compra")}">
          <li class="${s ? "hecho" : ""}">${this.#v("1. Carrito")}</li>
          <li class="${this.#u ? "hecho" : ""}">${this.#v("2. Pago")}</li>
          <li class="${a ? "" : "hecho"}">${this.#v("3. Confirmar")}</li>
        </ol>
        <h2>${this.#v("Carrito")}</h2>
        <p class="sub">${this.#v("Precios y moneda según el catálogo. Al cambiar de moneda, todo el carrito se reexpresa automáticamente.")}</p>
        ${h}
        <div class="box">
          <div class="lista"><table>
            <tr class="cabecera"><th>${this.#v("Producto")}</th><th class="r">${this.#v("Cantidad")}</th><th class="r">${this.#v("Precio")}</th><th><span hidden>${this.#v("Acciones")}</span></th></tr>
            ${g}
          </table></div>
          <div class="totales">
            ${b ? `<p class="total" data-en-campana><small>${this.#v("Artículos con descuento de campaña")}</small><span>${b}</span></p>` : ""}
            ${y}
          </div>
          ${l ? `<p class="pago" role="status" data-pago>${E}</p>` : ""}
          <div class="row">
            <button type="button" data-a="vaciar" ${s ? "" : "disabled"}>${this.#v("Vaciar")}</button>
            ${this.#u ? `<button type="button" data-a="volver">${this.#v("Volver al carrito")}</button>` : `<button type="button" data-a="pagar" class="main" ${s ? "" : "disabled aria-describedby=\"motivo\""}>${this.#v("Ir a pagar")}</button>`}
            <button type="button" data-a="ok" class="main" ${a ? "disabled aria-describedby=\"motivo\"" : ""}>${this.#v("Confirmar pedido")}</button>
          </div>
          ${a ? `<p id="motivo" class="motivo">${a}</p>` : ""}
          <p class="ok ${this.#s.tipo === "aviso" ? "aviso" : ""}" role="status">${N(this.#s.texto)}${this.#c ? ` <button type="button" class="enlace" data-a="deshacer">${this.#v("Deshacer")}</button>` : ""}</p>
        </div>
        ${T}
        ${w ? `<p class="sub" role="status" data-lista-pedidos>${w}</p>` : ""}
      </div></main>`, r && e.querySelector(r)?.focus();
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", U);
var W = {
	nombre: "compra",
	version: "0.5.0"
};
export { j as EMITIR_PEDIDO_V2, t as MONEDAS, W as default };
