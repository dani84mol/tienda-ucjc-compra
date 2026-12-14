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
}, p = "ucjc:descubrimiento:anadir-al-carrito@1", m = "ucjc:identidad:sesion-cambiada@1", h = "ucjc:identidad:preferencias-cambiadas@1", g = "ucjc:descubrimiento:campana-cambiada@1", _ = "ucjc:descubrimiento:moneda-cambiada@1", v = "ucjc:compra:pedido-confirmado@2", y = "ucjc:compra:checkout-iniciado@1", b = "ucjc:compra:carrito-cambiado@1", x = "ucjc:datos:lista-pedidos-cambiada@1", S = "ucjc:interno:seguir-comprando", C = "ucjc:interno:volver-al-carrito", w = "ucjc:interno:producto-sin-descuento", T = !0, E = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), D = (e, t = "es") => new Date(e).toLocaleTimeString(t === "en" ? "en-GB" : "es-ES", {
	hour: "2-digit",
	minute: "2-digit"
}), O = {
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
	"El pedido recién confirmado ya aparece en Mis pedidos.": "The newly confirmed order already appears in My orders."
}, k = {
	EUR: "euros",
	USD: "dollars",
	GBP: "pounds"
}, A = {
	"Camiseta Técnica UCJC": "UCJC performance T-shirt",
	"Sudadera con capucha": "Hoodie",
	"Mochila UCJC": "UCJC backpack",
	"Equipación oficial fútbol": "Official football kit",
	"Chaqueta cortavientos": "Windbreaker jacket",
	"Cuaderno A4": "A4 notebook",
	"Taza de graduación": "Graduation mug",
	"Llavero metálico": "Metal keyring"
};
function j(e) {
	return !e || typeof e != "object" || Array.isArray(e) || typeof e.idioma != "string" || !/^[a-z]{2}(?:-[A-Z]{2})?$/.test(e.idioma.trim()) || e.densidad !== "comoda" && e.densidad !== "compacta" || typeof e.momento != "string" || !Number.isFinite(Date.parse(e.momento)) ? null : {
		idioma: e.idioma.trim().toLowerCase().startsWith("en") ? "en" : "es",
		densidad: e.densidad
	};
}
function M(e) {
	if (!e || typeof e != "object" || Array.isArray(e) || Object.keys(e).sort().join("|") !== "momento|totalPedidos|ultimoPedidoId|usuarioId") return !1;
	let t = e.usuarioId === null || typeof e.usuarioId == "string" && e.usuarioId.trim().length > 0, n = e.ultimoPedidoId === null || typeof e.ultimoPedidoId == "string" && e.ultimoPedidoId.trim().length > 0, r = typeof e.momento == "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(e.momento) && Number.isFinite(Date.parse(e.momento));
	return !(!t || !n || !r || !Number.isInteger(e.totalPedidos) || e.totalPedidos < 0 || e.totalPedidos === 0 && e.ultimoPedidoId !== null || e.totalPedidos > 0 && e.ultimoPedidoId === null || e.usuarioId === null && (e.totalPedidos !== 0 || e.ultimoPedidoId !== null));
}
var N = () => globalThis.window?.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function P(e, t) {
	let n = N();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
function F(e, t) {
	console.log("[evento ucjc]", e, t);
	let n = N();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var I = class extends HTMLElement {
	#e = f.leer(null);
	#t = null;
	#n = null;
	#r = "EUR";
	#i = "es";
	#a = "comoda";
	#o = {
		texto: "",
		tipo: "ok"
	};
	#s = null;
	#c = null;
	#l = !1;
	#u = null;
	#d = null;
	#f = !1;
	#p = null;
	#m = [];
	#h(e) {
		return this.#i === "en" ? O[e] ?? e : e;
	}
	#g(e) {
		return this.#i === "en" ? k[e] ?? t[e].nombre : t[e].nombre;
	}
	#_(e) {
		return this.#i === "en" ? A[e] ?? e : e;
	}
	#v(e, t, n, r, i) {
		return this.#i === "en" ? `${e} ${e === 1 ? r : i}` : `${e} ${e === 1 ? t : n}`;
	}
	get #y() {
		return this.#t?.id ?? null;
	}
	#b() {
		F(b, {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			})),
			totalLineas: this.#M(),
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	#x = (e) => {
		let t = c(e.detail);
		if (!t) {
			console.warn(`[compra] ${p} con datos que no cumplen el contrato; se ignora`, e.detail);
			return;
		}
		let n = this.#p === t.productoId;
		this.#p = null;
		let r = this.#n && !n, i = {
			...t,
			moneda: this.#r,
			campana: r ? this.#n.codigo : null,
			etiqueta: r ? this.#n.etiqueta : null
		}, a = this.#e.find((e) => s(e) === s(i)), o = a ? a.cantidad : 0, l = Math.min(99, o + i.cantidad);
		a ? a.cantidad = l : this.#e.push({
			...i,
			cantidad: l
		}), this.#s = null, this.#l && (this.#l = !1, window.dispatchEvent(new CustomEvent(C)));
		let u = l < o + i.cantidad, d = this.#_(i.nombre), f = u ? this.#i === "en" ? `Maximum 99 units of "${d}"` : `Máximo 99 unidades de «${d}»` : `${this.#i === "en" ? "Added" : "Añadido"}: ${d}${i.etiqueta ? ` (${i.etiqueta})` : ""}`;
		this.#H(f, u ? "aviso" : "ok"), this.#b();
	};
	#S = (e) => {
		let t = e.detail || {}, n = this.#y, r = t.autenticado === !0 && t.usuario && t.usuario.id != null ? t.usuario : null;
		this.#t = r ? {
			id: String(r.id),
			email: r.email ?? "",
			nombre: r.nombre ?? ""
		} : null;
		let i = this.#y;
		if (n !== i) {
			if (this.#o = {
				texto: "",
				tipo: "ok"
			}, this.#c = null, this.#u = null, this.#d = null, this.#f = !1, this.#s = null, !i && this.#l && (this.#l = !1, window.dispatchEvent(new CustomEvent(C))), i) {
				let e = n === null ? this.#e : f.leer(null), t = f.leer(i);
				this.#e = d(t, e), e.length > 0 && f.escribir([], null), f.escribir(this.#e, i);
			} else n && f.escribir(this.#e, n), this.#e = f.leer(null);
			this.#b();
		}
		this.#G();
	};
	#C = (e) => {
		let t = j(e.detail);
		t ? (this.#i = t.idioma, this.#a = t.densidad, this.lang = this.#i, this.setAttribute("data-densidad", this.#a), this.#G()) : console.warn(`[compra] ${h} con datos que no cumplen el contrato; se ignora`, e.detail);
	};
	#w = (e) => {
		let t = e.detail || {};
		if (typeof t.activa != "boolean" || typeof t.codigo != "string" || !t.codigo) {
			console.warn(`[compra] ${g} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		let n = typeof t.etiqueta == "string" && t.etiqueta ? t.etiqueta : t.codigo, r = this.#n?.codigo ?? null;
		if (this.#n = t.activa ? {
			codigo: t.codigo,
			etiqueta: n
		} : null, r === (this.#n?.codigo ?? null)) {
			this.#G();
			return;
		}
		let i = t.activa ? this.#i === "en" ? `${n} active: items added now include its discount.` : `${n} activado: lo que añadas ahora lleva su descuento.` : this.#i === "en" ? `${n} has ended.` : `${n} ha terminado.`;
		this.#H(i);
	};
	#T = (e) => {
		let n = e.detail?.moneda;
		n in t ? n !== this.#r && (this.#r = n, this.#G()) : console.warn(`[compra] ${_} con una moneda que no conocemos; se ignora`, e.detail);
	};
	#E = (e) => {
		let t = e.detail;
		if (!M(t)) {
			console.warn(`[compra] ${x} con datos que no cumplen el contrato; se ignora`, t);
			return;
		}
		if (t.usuarioId !== this.#y) return;
		this.#u = { ...t };
		let n = this.#d;
		this.#f = !!(n && n.usuarioId === t.usuarioId && t.ultimoPedidoId !== null && n.pedidoIds.has(t.ultimoPedidoId)), this.#G();
	};
	#D = () => {
		this.#l && (this.#l = !1, this.#H(""));
	};
	#O = (e) => {
		this.#p = e.detail?.productoId ?? null;
	};
	connectedCallback() {
		N() || console.warn("[compra] sin campus: se usan los valores de reserva y window.dispatchEvent"), this.shadowRoot || (this.attachShadow({ mode: "open" }), this.shadowRoot.addEventListener("click", (e) => this.#U(e))), this.lang = this.#i, this.setAttribute("data-densidad", this.#a), this.#m.forEach((e) => e()), window.addEventListener(S, this.#D), window.addEventListener(w, this.#O), this.#m = [
			P(p, this.#x),
			P(m, this.#S),
			P(h, this.#C),
			P(g, this.#w),
			P(_, this.#T),
			P(x, this.#E),
			() => window.removeEventListener(S, this.#D),
			() => window.removeEventListener(w, this.#O)
		], this.#G(), this.#b();
	}
	disconnectedCallback() {
		this.#m.forEach((e) => e()), this.#m = [];
	}
	#k(e = this.#e) {
		return e.reduce((e, t) => e + n(t.precio) * t.cantidad, 0);
	}
	#A(e, t = this.#e) {
		return t.filter((t) => t.moneda === e).reduce((t, n) => t + i(n.precio, e) * n.cantidad, 0);
	}
	#j(e = this.#e) {
		return Object.keys(t).filter((t) => e.some((e) => e.moneda === t));
	}
	#M() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#N() {
		return this.#e.length ? this.#y ? this.#l ? null : this.#h("Pulsa «Ir a pagar» para revisar el pago antes de confirmar.") : this.#h("Inicia sesión en Identidad para confirmar el pedido.") : this.#h("El carrito está vacío: añade un producto del catálogo para poder confirmar.");
	}
	#P() {
		let e = this.#j(), t = e.length === 1 ? e[0] : "EUR", n = e.length === 1 && t !== "EUR" ? this.#A(t) : this.#k();
		return {
			totalLineas: this.#M(),
			totalImporte: r(n),
			moneda: t
		};
	}
	#F() {
		if (!this.#e.length) return;
		let { totalLineas: e, totalImporte: t, moneda: n } = this.#P();
		F(y, {
			totalLineas: e,
			totalImporte: t,
			moneda: n,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#l = !0, this.#s = null, this.#H(this.#y ? this.#h("Pago iniciado: revisa el pedido y pulsa «Confirmar pedido».") : this.#h("Pago iniciado."));
	}
	#I() {
		this.#l = !1, window.dispatchEvent(new CustomEvent(C)), this.#H("");
	}
	#L() {
		if (this.#N()) return;
		let e = this.#e.map((e) => ({ ...e })), t = (/* @__PURE__ */ new Date()).toISOString(), n = o(), i = {
			pedidoId: n,
			usuarioId: this.#y,
			creadoEn: t,
			total: r(this.#k(e)),
			lineas: e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			}))
		};
		this.#e = [], this.#s = null, this.#l = !1, this.#c = {
			...i,
			detalle: e
		};
		let s = this.#j(e), c = s.map((e) => s.length === 1 ? n : `${n}-${e}`);
		this.#d = {
			usuarioId: this.#y,
			pedidoIds: new Set(c)
		}, this.#f = !1, s.forEach((r) => {
			let i = e.filter((e) => e.moneda === r), a = s.length === 1 ? n : `${n}-${r}`;
			F(v, this.#R({
				pedidoId: a,
				usuarioId: this.#y,
				creadoEn: t
			}, i, r));
		});
		let l = this.#j(e).map((t) => a(this.#A(t, e), t)).join(" · "), u = this.#i === "en" ? `Order ${n} confirmed (${l})` : `Pedido ${n} confirmado (${l})`;
		this.#H(u), this.#b();
	}
	#R(e, t, n) {
		let a = [...new Set(t.map((e) => e.campana).filter(Boolean))], o = {
			pedidoId: e.pedidoId,
			usuarioId: e.usuarioId,
			creadoEn: e.creadoEn,
			moneda: n,
			total: r(n === "EUR" ? this.#k(t) : this.#A(n, t)),
			lineas: t.map(({ productoId: e, nombre: t, precio: a, cantidad: o }) => ({
				productoId: e,
				nombre: t,
				precio: n === "EUR" ? a : r(i(a, n)),
				cantidad: o
			}))
		};
		return a.length === 1 && (o.campaña = a[0]), o;
	}
	#z(e, t) {
		let n = this.#e.find((t) => s(t) === e);
		if (!n) return;
		let r = this.#_(n.nombre);
		t > 0 && n.cantidad >= 99 ? this.#H(this.#i === "en" ? `Maximum 99 units of "${r}"` : `Máximo 99 unidades de «${r}»`, "aviso") : (n.cantidad += t, this.#l && (this.#l = !1, window.dispatchEvent(new CustomEvent(C))), n.cantidad < 1 ? (this.#e = this.#e.filter((e) => e !== n), this.#H(`${this.#i === "en" ? "Removed" : "Quitado"}: ${r}`), this.#b()) : (this.#H(""), this.#b()));
	}
	#B() {
		this.#e.length && (this.#s = this.#e.map((e) => ({ ...e })), this.#e = [], this.#l && (this.#l = !1, window.dispatchEvent(new CustomEvent(C))), this.#H(this.#h("Carrito vaciado.")), this.#b());
	}
	#V() {
		this.#s && (this.#e = this.#s, this.#s = null, this.#H(this.#h("Carrito recuperado.")), this.#b());
	}
	#H(e, t = "ok") {
		this.#o = {
			texto: e,
			tipo: t
		}, f.escribir(this.#e, this.#y), this.#G();
	}
	#U(e) {
		let t = e.target.closest("button");
		t && !t.disabled && (t.dataset.a === "ok" ? this.#L() : t.dataset.a === "pagar" ? this.#F() : t.dataset.a === "volver" ? this.#I() : t.dataset.a === "vaciar" ? this.#B() : t.dataset.a === "deshacer" ? this.#V() : t.dataset.mas ? this.#z(t.dataset.mas, 1) : t.dataset.menos ? this.#z(t.dataset.menos, -1) : t.dataset.quitar && this.#z(t.dataset.quitar, -Infinity));
	}
	#W(e) {
		let t = [];
		return e.campana && t.push(`<span class="etiqueta bf" data-campana="${E(e.campana)}">🏷️ ${E(e.etiqueta || e.campana)}</span>`), e.moneda !== "EUR" && t.push(`<span class="etiqueta" data-moneda-linea="${e.moneda}">${e.moneda}</span>`), t.length ? `<span class="etiquetas">${t.join("")}</span>` : "";
	}
	#G() {
		let e = this.shadowRoot;
		if (!e) return;
		let t = e.activeElement, r = t?.dataset ? Object.entries(t.dataset).map(([e, t]) => `[data-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}="${String(t).replace(/["\\]/g, "\\$&")}"]`).join("") : "", o = this.#N(), c = this.#e.length > 0, l = this.#l && c ? this.#P() : null, u = this.#M(), d = this.#t, f = this.#n, p = c ? this.#e.map((e) => {
			let t = E(this.#_(e.nombre)), n = E(s(e)), r = i(e.precio, e.moneda), o = this.#i === "en" ? `Remove one unit of ${t}` : `Quitar una unidad de ${t}`, c = this.#i === "en" ? `Quantity of ${t}` : `Cantidad de ${t}`, l = this.#i === "en" ? `Add one unit of ${t}` : `Añadir una unidad de ${t}`, u = this.#i === "en" ? `Remove ${t} from cart` : `Quitar ${t} del carrito`;
			return `<tr data-linea="${n}">
              <td>${t}
                <span class="ud">${a(r, e.moneda)} / ${this.#h("ud.")}</span>
                ${this.#W(e)}
              </td>
              <td class="r"><span class="cant">
                <button type="button" data-menos="${n}" aria-label="${o}">−</button>
                <output aria-label="${c}">${e.cantidad}</output>
                <button type="button" data-mas="${n}" aria-label="${l}" ${e.cantidad >= 99 ? "disabled" : ""}>+</button>
              </span></td>
              <td class="r subtotal">${a(r * e.cantidad, e.moneda)}</td>
              <td class="r acciones"><button type="button" class="quitar" data-quitar="${n}" aria-label="${u}">${this.#h("Quitar")}</button></td>
            </tr>`;
		}).join("") : `<tr><td colspan="4" class="vacio">${this.#h("Tu carrito está vacío. Añade productos desde el catálogo.")}</td></tr>`, m = this.#j(), h = c ? m.map((e) => {
			let t = this.#e.filter((t) => t.moneda === e).reduce((e, t) => e + t.cantidad, 0), n = this.#g(e), r = this.#v(t, "artículo", "artículos", "item", "items");
			return `<p class="total final" data-total-moneda="${e}"><small>${this.#i === "en" ? `${r} in ${n}` : `${r} en ${n}`}</small><b>${this.#i === "en" ? `Total to pay in ${n}:` : `Total a pagar en ${n}:`} <span data-total>${a(this.#A(e), e)}</span></b></p>`;
		}).join("") + (m.length > 1 ? `<p class="sub" data-separado>${this.#h("Cada moneda se paga por separado: sus importes no se suman entre sí.")}</p>` : "") : `<p class="total final"><small>${this.#h("0 artículos")}</small><b>${this.#h("Total a pagar")}: <span data-total>${a(0)}</span></b></p>`, g = this.#e.filter((e) => e.campana).reduce((e, t) => e + t.cantidad, 0), _ = this.#c, v = !!(_ && this.#d && this.#d.usuarioId === this.#y), y = this.#u, b = "";
		if (y && y.usuarioId === this.#y) {
			let e = this.#v(y.totalPedidos, "pedido", "pedidos", "order", "orders"), t = y.ultimoPedidoId ? this.#i === "en" ? `Latest recorded order: ${E(y.ultimoPedidoId)}.` : `Último pedido registrado: ${E(y.ultimoPedidoId)}.` : this.#h("No hay pedidos registrados."), n = v ? this.#f ? this.#h("El pedido recién confirmado ya aparece en Mis pedidos.") : this.#i === "en" ? `The newly confirmed order does not appear in My orders yet. ${t}` : `El pedido recién confirmado todavía no aparece en Mis pedidos. ${t}` : t;
			b = this.#i === "en" ? `Data updated My orders: ${e}. ${n}` : `Datos ha actualizado Mis pedidos: ${e}. ${n}`;
		} else v && (b = this.#h("Pedido confirmado. Esperando que Datos actualice Mis pedidos."));
		let x = _ ? `<section class="resumen" aria-label="${this.#h("Último pedido confirmado")}">
          <h3>${this.#h("✅ Pedido confirmado")}</h3>
          <p><b>${E(_.pedidoId)}</b> · ${D(_.creadoEn, this.#i)} · ${E(d?.email || _.usuarioId)}</p>
          <ul>${_.detalle.map((e) => `<li>${e.cantidad} × ${E(this.#_(e.nombre))}${e.campana ? ` <b>(${E(e.etiqueta || e.campana)})</b>` : ""} — ${a(i(e.precio, e.moneda) * e.cantidad, e.moneda)}</li>`).join("")}</ul>
          ${this.#j(_.detalle).map((e) => `<p class="total final" data-pagado="${e}"><span>${this.#i === "en" ? `Total paid in ${this.#g(e)}` : `Total pagado en ${this.#g(e)}`}</span><b>${a(this.#A(e, _.detalle), e)}</b></p>`).join("")}
        </section>` : "", S = l ? this.#i === "en" ? `💳 Payment in progress: ${this.#v(l.totalLineas, "artículo", "artículos", "item", "items")} · ${a(n(l.totalImporte), l.moneda)}` : `💳 Pago en curso: ${this.#v(l.totalLineas, "artículo", "artículos", "item", "items")} · ${a(n(l.totalImporte), l.moneda)}` : "";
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
        <h1>UCJC Compra${u ? ` <span class="contador" aria-label="${this.#v(u, "artículo en el carrito", "artículos en el carrito", "item in cart", "items in cart")}">${u}</span>` : ""}</h1>
        <span class="chip ${d ? "" : "sin"}" title="${d ? E(d.email) : ""}">${d ? `${this.#h("Sesión")}: ${E(d.nombre || d.email || d.id)}` : this.#h("Invitado")}</span>
      </header>
      ${f ? `<div class="campana" role="status" data-campana-activa="${E(f.codigo)}">🏷️ ${E(f.etiqueta)} ${this.#h("activo")} <small>${this.#h("Los productos que añadas ahora llevan el descuento de la campaña.")}</small></div>` : ""}
      <main><div class="contenido">
        <ol class="pasos" aria-label="${this.#h("Progreso de la compra")}">
          <li class="${c ? "hecho" : ""}">${this.#h("1. Carrito")}</li>
          <li class="${this.#l ? "hecho" : ""}">${this.#h("2. Pago")}</li>
          <li class="${o ? "" : "hecho"}">${this.#h("3. Confirmar")}</li>
        </ol>
        <h2>${this.#h("Carrito")}</h2>
        <p class="sub">${this.#h("Precios y moneda según el catálogo. Un mismo producto en otra moneda o en campaña aparece en una línea aparte.")}</p>
        <div class="box">
          <div class="lista"><table>
            <tr class="cabecera"><th>${this.#h("Producto")}</th><th class="r">${this.#h("Cantidad")}</th><th class="r">${this.#h("Precio")}</th><th><span hidden>${this.#h("Acciones")}</span></th></tr>
            ${p}
          </table></div>
          <div class="totales">
            ${g ? `<p class="total" data-en-campana><small>${this.#h("Artículos con descuento de campaña")}</small><span>${g}</span></p>` : ""}
            ${h}
          </div>
          ${l ? `<p class="pago" role="status" data-pago>${S}</p>` : ""}
          <div class="row">
            <button type="button" data-a="vaciar" ${c ? "" : "disabled"}>${this.#h("Vaciar")}</button>
            ${this.#l ? `<button type="button" data-a="volver">${this.#h("Volver al carrito")}</button>` : `<button type="button" data-a="pagar" class="main" ${c ? "" : "disabled aria-describedby=\"motivo\""}>${this.#h("Ir a pagar")}</button>`}
            <button type="button" data-a="ok" class="main" ${o ? "disabled aria-describedby=\"motivo\"" : ""}>${this.#h("Confirmar pedido")}</button>
          </div>
          ${o ? `<p id="motivo" class="motivo">${o}</p>` : ""}
          <p class="ok ${this.#o.tipo === "aviso" ? "aviso" : ""}" role="status">${E(this.#o.texto)}${this.#s ? ` <button type="button" class="enlace" data-a="deshacer">${this.#h("Deshacer")}</button>` : ""}</p>
        </div>
        ${x}
        ${b ? `<p class="sub" role="status" data-lista-pedidos>${b}</p>` : ""}
      </div></main>`, r && e.querySelector(r)?.focus();
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", I);
var L = {
	nombre: "compra",
	version: "0.4.16"
};
export { T as EMITIR_PEDIDO_V2, t as MONEDAS, L as default };
