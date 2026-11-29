/* ==========================================================
   Sabores de mi tierra - Interactividad (todas las páginas)
   Cada bloque se activa solo si el elemento existe en la página.
   ========================================================== */

// ---------- Datos de los platos (para el modal y el cotizador) ----------
const platos = {
    'fricase': { nombre: 'Fricasé Paceño', precio: 38, img: 'img/FricasePaceño.jpg', detalle: 'Sopa espesa de cerdo con ají amarillo, mote y chuño. Es el plato que los paceños piden para curar la resaca del domingo.', ingredientes: 'Cerdo, ají amarillo, mote, chuño, orégano, ají colorado' },
    'sajta': { nombre: 'Sajta de Pollo', precio: 35, img: 'img/SajtaDePollo.jpg', detalle: 'Presas de pollo bañadas en ají amarillo picante, servidas con chuño, papa y arroz. Un clásico del altiplano.', ingredientes: 'Pollo, ají amarillo, chuño, papa, arroz, cebolla verde' },
    'plato-paceno': { nombre: 'Plato Paceño', precio: 30, img: 'img/PlatoPaceño.jpg', detalle: 'Choclo, queso fresco, habas y papas cocidas con llajua. Sencillo, fresco y muy nuestro.', ingredientes: 'Choclo, queso de Achacachi, habas, papa, llajua' },
    'saltena': { nombre: 'Salteñas', precio: 9, img: 'img/Salteñas_de_Bolivia.jpg', detalle: 'Empanada jugosa de masa dulce con relleno de carne, papa y arvejas. Se come de mañana y con cuidado para que no se derrame el jugo.', ingredientes: 'Carne, papa, arvejas, huevo, aceituna, masa horneada' },
    'chairo': { nombre: 'Chairo Paceño', precio: 28, img: 'img/ChairoPaceño.jpg', detalle: 'Sopa tradicional de chuño, carne de cordero, verduras y chalona. Calienta el cuerpo en las noches frías de La Paz.', ingredientes: 'Chuño, carne de cordero, zanahoria, arveja, papa, perejil' },
    'anticuchos': { nombre: 'Anticuchos', precio: 25, img: 'img/Anticucho.jpg', detalle: 'Brochetas de corazón de res marinadas, acompañadas de papa y llajua. Típico de las noches paceñas.', ingredientes: 'Corazón de res, papa, llajua, ají colorado, comino' },
    'api-pastel': { nombre: 'Api con Pastel', precio: 15, img: 'img/ApiPastel.jpg', detalle: 'Bebida caliente de maíz morado con canela y clavo de olor, acompañada de un pastel frito con azúcar.', ingredientes: 'Maíz morado, canela, clavo de olor, limón, harina, queso' },
    'sopa-mani': { nombre: 'Sopa de Maní', precio: 26, img: 'img/sopa de mani.jpg', detalle: 'Sopa cremosa de maní con fideo, papa frita y trozos de carne.', ingredientes: 'Maní, carne, fideo, papa, arvejas, perejil' }
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const sinAcentos = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const params = new URLSearchParams(location.search);

// ---------- Menú móvil y scroll ----------
const menu = $('#menu-bars');
const navbar = $('.navbar');
menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
};
window.onscroll = () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
    $('#arriba').classList.toggle('visible', window.scrollY > 500);
};
$('#arriba').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// ---------- Tema claro / oscuro (se guarda entre páginas) ----------
const iconoTema = $('#tema-btn');
function aplicarTema(oscuro) {
    document.body.classList.toggle('dark', oscuro);
    iconoTema.className = oscuro ? 'fas fa-sun' : 'fas fa-moon';
}
let temaGuardado = false;
try { temaGuardado = localStorage.getItem('tema-sabores') === 'oscuro'; } catch (e) { }
aplicarTema(temaGuardado);
iconoTema.onclick = () => {
    const oscuro = !document.body.classList.contains('dark');
    aplicarTema(oscuro);
    try { localStorage.setItem('tema-sabores', oscuro ? 'oscuro' : 'claro'); } catch (e) { }
};

// ---------- Swipers (solo si existen en la página) ----------
if ($('.home-slider')) {
    new Swiper('.home-slider', {
        spaceBetween: 30,
        centeredSlides: true,
        autoplay: { delay: 7500, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        loop: true,
    });
}
if ($('.review-slider')) {
    new Swiper('.review-slider', {
        spaceBetween: 20,
        centeredSlides: true,
        autoplay: { delay: 7500, disableOnInteraction: false },
        loop: true,
        breakpoints: {
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        },
    });
}

// ---------- Buscador de la cabecera ----------
$('#search-icon').onclick = () => {
    $('#search-form').classList.toggle('active');
    $('#search-box').focus();
};
$('#close').onclick = () => $('#search-form').classList.remove('active');
// En el catálogo filtra en vivo; en otras páginas envía a catalogo.html?q=...
$('#search-form').addEventListener('submit', (e) => {
    if ($('#menu .box-container')) {
        e.preventDefault();
        $('#search-form').classList.remove('active');
        $('#buscador').value = $('#search-box').value;
        filtrarMenu();
        $('#menu').scrollIntoView({ behavior: 'smooth' });
    }
});

// ---------- Catálogo: filtro por categoría + búsqueda ----------
const cardsMenu = $$('#menu .box');
let categoriaActual = 'todos';
function filtrarMenu() {
    const texto = sinAcentos(($('#buscador') ? $('#buscador').value : '').trim());
    let visibles = 0;
    cardsMenu.forEach(card => {
        const okCat = categoriaActual === 'todos' || card.dataset.categoria === categoriaActual;
        const okTxt = sinAcentos(card.textContent).includes(texto);
        card.style.display = (okCat && okTxt) ? '' : 'none';
        if (okCat && okTxt) visibles++;
    });
    $('#sin-resultados').style.display = visibles ? 'none' : 'block';
}
if (cardsMenu.length) {
    $$('.filtros button').forEach(btn => {
        btn.onclick = () => {
            $$('.filtros button').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            categoriaActual = btn.dataset.filtro;
            filtrarMenu();
        };
    });
    $('#buscador').addEventListener('input', filtrarMenu);
    $('#search-box').addEventListener('input', () => { $('#buscador').value = $('#search-box').value; filtrarMenu(); });
    if (params.get('q')) { $('#buscador').value = params.get('q'); filtrarMenu(); }
}

// ---------- Favoritos (corazones, se guardan) ----------
let favoritos = [];
try { favoritos = JSON.parse(localStorage.getItem('favoritos-sabores') || '[]'); } catch (e) { }
$$('.fa-heart[data-plato]').forEach(h => {
    if (favoritos.includes(h.dataset.plato)) h.classList.add('liked');
    h.onclick = (e) => {
        e.preventDefault();
        const id = h.dataset.plato;
        const ya = favoritos.includes(id);
        favoritos = ya ? favoritos.filter(f => f !== id) : [...favoritos, id];
        $$(`.fa-heart[data-plato="${id}"]`).forEach(x => x.classList.toggle('liked', !ya));
        try { localStorage.setItem('favoritos-sabores', JSON.stringify(favoritos)); } catch (err) { }
    };
});

// ---------- Modales ----------
function cerrarModales() { $$('.modal-overlay').forEach(m => m.classList.remove('abierto')); }
$$('.modal-overlay').forEach(m => m.addEventListener('click', (e) => { if (e.target === m) cerrarModales(); }));
$$('.cerrar').forEach(c => c.onclick = cerrarModales);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarModales(); });

// Detalle del plato
function abrirModal(id) {
    const p = platos[id];
    if (!p || !$('#modal-plato')) return;
    $('#modal-img').src = p.img;
    $('#modal-img').alt = p.nombre;
    $('#modal-nombre').textContent = p.nombre;
    $('#modal-detalle').textContent = p.detalle;
    $('#modal-ingredientes').textContent = p.ingredientes;
    $('#modal-precio').textContent = 'Bs ' + p.precio;
    $('#modal-pedir').href = 'catalogo.html?plato=' + id + '#cotizador';
    $('#modal-pedir').onclick = (e) => {
        if ($('#cotizador')) { e.preventDefault(); cerrarModales(); agregarAlCotizador(id); }
    };
    $('#modal-plato').classList.add('abierto');
}
$$('[data-ver]').forEach(b => b.onclick = (e) => { e.preventDefault(); abrirModal(b.dataset.ver); });

// Foto ampliada de la galería
$$('.galeria .box').forEach(box => {
    box.onclick = () => {
        const pie = box.querySelector('span').textContent;
        $('#foto-grande').src = box.querySelector('img').src;
        $('#foto-grande').alt = pie;
        $('#foto-pie').textContent = pie;
        $('#modal-foto').classList.add('abierto');
    };
});

// ---------- Acordeón de preguntas frecuentes ----------
$$('.faq .item').forEach(item => {
    const btn = $('button', item);
    const resp = $('.respuesta', item);
    btn.onclick = () => {
        const abrir = !item.classList.contains('abierto');
        $$('.faq .item').forEach(i => { i.classList.remove('abierto'); $('.respuesta', i).style.maxHeight = null; });
        if (abrir) {
            item.classList.add('abierto');
            resp.style.maxHeight = resp.scrollHeight + 'px';
        }
        btn.setAttribute('aria-expanded', abrir);
    };
});

// ---------- Cotizador de pedido (catálogo) ----------
const selPlato = $('#pedido-plato');
function calcularTotal() {
    const opt = selPlato.options[selPlato.selectedIndex];
    const cant = Math.max(1, Math.min(50, parseInt($('#pedido-cantidad').value, 10) || 1));
    const recargo = parseFloat($('#pedido-servicio').value);
    if (!opt || !opt.dataset.precio) {
        $('#total-detalle').textContent = 'Elige un plato para calcular tu total.';
        $('#total-valor').textContent = 'Bs 0.00';
        return;
    }
    const subtotal = parseFloat(opt.dataset.precio) * cant;
    const total = subtotal * (1 + recargo);
    const nombre = opt.textContent.split(' - ')[0];
    const servicio = recargo ? 'delivery' : 'recojo en el local';
    $('#total-detalle').textContent = `${cant} x ${nombre} = Bs ${subtotal.toFixed(2)}` + (recargo ? ` + ${recargo * 100}% de delivery` : '');
    $('#total-valor').textContent = 'Bs ' + total.toFixed(2);
    const msg = `Hola, quiero pedir ${cant} x ${nombre} (${servicio}). Total: Bs ${total.toFixed(2)}`;
    $('#btn-wsp').href = 'https://wa.me/59170000000?text=' + encodeURIComponent(msg);
}
function agregarAlCotizador(id) {
    selPlato.value = id;
    calcularTotal();
    $('#cotizador').scrollIntoView({ behavior: 'smooth' });
}
if (selPlato) {
    ['#pedido-plato', '#pedido-cantidad', '#pedido-servicio'].forEach(s => $(s).addEventListener('input', calcularTotal));
    $$('[data-pedir]').forEach(b => b.onclick = (e) => { e.preventDefault(); agregarAlCotizador(b.dataset.pedir); });
    if (params.get('plato') && platos[params.get('plato')]) {
        selPlato.value = params.get('plato');
    }
    calcularTotal();
}

// ---------- Formulario de contacto con validación ----------
function mostrarAlerta(tipo, html) {
    const a = $('#alerta');
    a.className = tipo;
    a.innerHTML = html;
}
function validar(campo, regla, mensaje) {
    const ok = regla(campo.value.trim());
    campo.classList.toggle('valido', ok);
    campo.classList.toggle('invalido', !ok);
    campo.parentElement.querySelector('.error').textContent = ok ? '' : mensaje;
    return ok;
}
const formC = $('#form-contacto');
if (formC) {
    const reglas = [
        ['c-nombre', v => /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{3,}$/.test(v), 'Escribe tu nombre (mínimo 3 letras, sin números).'],
        ['c-correo', v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'Ingresa un correo válido.'],
        ['c-telefono', v => v === '' || /^[67]\d{7}$/.test(v), 'Debe tener 8 dígitos y empezar con 6 o 7.'],
        ['c-asunto', v => v !== '', 'Selecciona un asunto.'],
        ['c-mensaje', v => v.length >= 10, 'Escribe al menos 10 caracteres.'],
    ];
    reglas.forEach(([id, regla, msg]) => {
        const el = document.getElementById(id);
        el.addEventListener('blur', () => validar(el, regla, msg));
    });
    $('#c-mensaje').addEventListener('input', () => { $('#c-contador').textContent = $('#c-mensaje').value.length + '/300'; });

    formC.addEventListener('submit', (e) => {
        e.preventDefault();
        const ok = reglas.map(([id, regla, msg]) => validar(document.getElementById(id), regla, msg)).every(Boolean);
        $('#alerta').scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (!ok) {
            mostrarAlerta('mal', '⚠️ <strong>Revisa el formulario.</strong> Hay campos con errores marcados en rojo.');
            return;
        }
        const nombre = $('#c-nombre').value.trim().split(' ')[0];
        mostrarAlerta('ok', `✅ <strong>¡Gracias, ${nombre}!</strong> Recibimos tu mensaje y te responderemos pronto.`);
        formC.reset();
        $$('#form-contacto .valido, #form-contacto .invalido').forEach(c => c.classList.remove('valido', 'invalido'));
        $('#c-contador').textContent = '0/300';
    });
}

// ---------- Extras ----------
function animarContador(el) {
    const meta = parseInt(el.dataset.meta, 10);
    let n = 0;
    const paso = Math.max(1, Math.ceil(meta / 60));
    const t = setInterval(() => {
        n = Math.min(meta, n + paso);
        el.textContent = n + (el.dataset.sufijo || '');
        if (n >= meta) clearInterval(t);
    }, 25);
}
const obs = new IntersectionObserver((entradas) => {
    entradas.forEach(en => {
        if (en.isIntersecting) {
            en.target.classList.add('visible');
            if (en.target.dataset.meta) animarContador(en.target);
            obs.unobserve(en.target);
        }
    });
}, { threshold: 0.15 });
$$('.aparecer, [data-meta]').forEach(el => obs.observe(el));

// Año del footer y estado del local (Lun-Sáb 8-22, Dom 8-16)
$('#anio').textContent = new Date().getFullYear();
const ahora = new Date();
const cierre = ahora.getDay() === 0 ? 16 : 22;
const abierto = ahora.getHours() >= 8 && ahora.getHours() < cierre;
const estado = $('#estadoLocal');
estado.textContent = abierto ? '🟢 Abierto ahora' : '🔴 Cerrado ahora';
estado.classList.add(abierto ? 'abierto' : 'cerrado');
