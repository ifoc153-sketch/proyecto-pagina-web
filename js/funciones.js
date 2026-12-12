/* ============================================================
   TecnoShop · funciones.js
   1. Datos: 5 categorías, 15 subcategorías y 50 productos originales (10 por categoría)
   2. Carrito con LocalStorage (agregar, eliminar, modificar cantidad)
   3. Menú vertical de categorías
   4. Banner con cambio automático
   5. Categorías con imagen, tarjetas y destacados
   6. Buscador, filtros y orden (productos.html)
   7. Formulario de compra y confirmación (contacto.html)
   8. Cuentas y roles simulados: admin / cliente (login.html, admin.html)
   ============================================================ */

const categorias=[
 {nombre:"Computadoras",icono:'<img src="assets/computadora.jpg" alt="">',img:"assets/computadora.jpg",subs:["Laptops","PC de Escritorio","Combos y Equipos Clásicos"]},
 {nombre:"Celulares",icono:'<img src="assets/Celulares.jpg" alt="">',img:"assets/Celulares.jpg",subs:["Samsung","iPhone","Otras Marcas"]},
 {nombre:"Audio",icono:'<img src="assets/Audio.jpg" alt="">',img:"assets/Audio.jpg",subs:["Audífonos Inalámbricos","Auriculares Diadema","Manos Libres y Headsets"]},
 {nombre:"Accesorios",icono:'<img src="assets/Accesorios.jpg" alt="">',img:"assets/Accesorios.jpg",subs:["Teclados y Mouse","Adaptadores y Hubs","Soportes y Micrófonos"]},
 {nombre:"Gaming",icono:'<img src="assets/Gaming.jpg" alt="">',img:"assets/Gaming.jpg",subs:["Controles","Setups Gamer","PC Gamer"]}
];
let productos=[
 {
  "id": 1,
  "nombre": "Laptop Gamer Neón RGB",
  "categoria": "Computadoras",
  "sub": "Laptops",
  "precio": 899.0,
  "desc": "Laptop de alto rendimiento con diseño futurista y teclado retroiluminado.",
  "img": "assets/computadoras/1.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 2,
  "nombre": "PC de Escritorio con Monitor y Teclado",
  "categoria": "Computadoras",
  "sub": "PC de Escritorio",
  "precio": 449.0,
  "desc": "Equipo completo con Windows 10, monitor, torre y teclado listo para usar.",
  "img": "assets/computadoras/2.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 3,
  "nombre": "Laptop Ultradelgada Plateada",
  "categoria": "Computadoras",
  "sub": "Laptops",
  "precio": 679.0,
  "desc": "Portátil liviana con pantalla nítida, ideal para estudiar y trabajar.",
  "img": "assets/computadoras/3.jpg",
  "badge": "Oferta"
 },
 {
  "id": 4,
  "nombre": "Laptop 2 en 1 con Windows 11",
  "categoria": "Computadoras",
  "sub": "Laptops",
  "precio": 749.0,
  "desc": "Diseño convertible con Windows 11 para productividad en cualquier lugar.",
  "img": "assets/computadoras/4.jpg",
  "badge": "Popular"
 },
 {
  "id": 5,
  "nombre": "Laptop Profesional Pantalla Vívida",
  "categoria": "Computadoras",
  "sub": "Laptops",
  "precio": 599.0,
  "desc": "Pantalla de colores intensos y teclado cómodo para uso diario.",
  "img": "assets/computadoras/5.jpg",
  "badge": "Premium"
 },
 {
  "id": 6,
  "nombre": "Combo PC de Escritorio + Laptop",
  "categoria": "Computadoras",
  "sub": "Combos y Equipos Clásicos",
  "precio": 829.0,
  "desc": "Combo para casa u oficina: equipo de escritorio con monitor y laptop.",
  "img": "assets/computadoras/6.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 7,
  "nombre": "PC Retro Clásica de Colección",
  "categoria": "Computadoras",
  "sub": "Combos y Equipos Clásicos",
  "precio": 299.0,
  "desc": "Computadora de estilo clásico, ideal para coleccionistas y decoración.",
  "img": "assets/computadoras/7.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 8,
  "nombre": "PC de Torre + Laptop Windows",
  "categoria": "Computadoras",
  "sub": "Combos y Equipos Clásicos",
  "precio": 779.0,
  "desc": "Torre con monitor, teclado, mouse y laptop con Windows incluida.",
  "img": "assets/computadoras/8.jpg",
  "badge": "Oferta"
 },
 {
  "id": 9,
  "nombre": "Laptop Compacta Windows",
  "categoria": "Computadoras",
  "sub": "Laptops",
  "precio": 529.0,
  "desc": "Laptop compacta y práctica para clases, tareas y navegación.",
  "img": "assets/computadoras/9.jpg",
  "badge": "Popular"
 },
 {
  "id": 10,
  "nombre": "PC de Escritorio con Monitor Plano",
  "categoria": "Computadoras",
  "sub": "PC de Escritorio",
  "precio": 489.0,
  "desc": "Monitor plano, teclado y mouse para oficina y estudio en casa.",
  "img": "assets/computadoras/10.jpg",
  "badge": "Premium"
 },
 {
  "id": 11,
  "nombre": "Samsung Galaxy S23+",
  "categoria": "Celulares",
  "sub": "Samsung",
  "precio": 849.0,
  "desc": "Cámara triple profesional y pantalla AMOLED de gran fluidez.",
  "img": "assets/celulares/1.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 12,
  "nombre": "Colección Smartphones Variados",
  "categoria": "Celulares",
  "sub": "Otras Marcas",
  "precio": 399.0,
  "desc": "Selección de smartphones de varias marcas con cámaras de alta resolución.",
  "img": "assets/celulares/2.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 13,
  "nombre": "Pack Smartphones Android",
  "categoria": "Celulares",
  "sub": "Otras Marcas",
  "precio": 229.0,
  "desc": "Smartphones Android de pantalla amplia y gran relación calidad-precio.",
  "img": "assets/celulares/3.jpg",
  "badge": "Oferta"
 },
 {
  "id": 14,
  "nombre": "Samsung Galaxy Plegables y Serie A",
  "categoria": "Celulares",
  "sub": "Samsung",
  "precio": 699.0,
  "desc": "Modelos plegables y de gama media con pantallas brillantes.",
  "img": "assets/celulares/4.jpg",
  "badge": "Popular"
 },
 {
  "id": 15,
  "nombre": "Motorola Razr Plegable",
  "categoria": "Celulares",
  "sub": "Otras Marcas",
  "precio": 749.0,
  "desc": "Smartphone plegable de diseño elegante, compacto y moderno.",
  "img": "assets/celulares/5.jpg",
  "badge": "Premium"
 },
 {
  "id": 16,
  "nombre": "iPhone Colección Evolución",
  "categoria": "Celulares",
  "sub": "iPhone",
  "precio": 999.0,
  "desc": "Conoce la evolución de la familia iPhone, desde los primeros modelos hasta los actuales.",
  "img": "assets/celulares/6.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 17,
  "nombre": "Smartphones Clásicos de Colección",
  "categoria": "Celulares",
  "sub": "Otras Marcas",
  "precio": 149.0,
  "desc": "Teléfonos inteligentes clásicos de varias marcas para coleccionistas.",
  "img": "assets/celulares/7.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 18,
  "nombre": "Samsung Galaxy Serie A en Caja",
  "categoria": "Celulares",
  "sub": "Samsung",
  "precio": 299.0,
  "desc": "Equipos nuevos en caja, listos para estrenar con garantía.",
  "img": "assets/celulares/8.jpg",
  "badge": "Oferta"
 },
 {
  "id": 19,
  "nombre": "iPhone Primeras Generaciones",
  "categoria": "Celulares",
  "sub": "iPhone",
  "precio": 449.0,
  "desc": "Modelos iPhone originales, un clásico de la telefonía móvil.",
  "img": "assets/celulares/9.jpg",
  "badge": "Popular"
 },
 {
  "id": 20,
  "nombre": "Samsung Galaxy A14 y A05",
  "categoria": "Celulares",
  "sub": "Samsung",
  "precio": 189.0,
  "desc": "Smartphones económicos en varios colores con batería de larga duración.",
  "img": "assets/celulares/10.jpg",
  "badge": "Premium"
 },
 {
  "id": 21,
  "nombre": "Audífonos TWS con Estuche Digital",
  "categoria": "Audio",
  "sub": "Audífonos Inalámbricos",
  "precio": 34.99,
  "desc": "Audífonos inalámbricos con estuche de carga y pantalla de batería.",
  "img": "assets/audio/1.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 22,
  "nombre": "Audífonos Bluetooth Diadema Negros",
  "categoria": "Audio",
  "sub": "Auriculares Diadema",
  "precio": 44.99,
  "desc": "Diadema acolchada plegable con sonido potente y conexión Bluetooth.",
  "img": "assets/audio/2.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 23,
  "nombre": "Audífonos Diadema con Luz LED",
  "categoria": "Audio",
  "sub": "Auriculares Diadema",
  "precio": 39.99,
  "desc": "Diseño llamativo con iluminación LED y cable de audio incluido.",
  "img": "assets/audio/3.jpg",
  "badge": "Oferta"
 },
 {
  "id": 24,
  "nombre": "Manos Libres Bluetooth con Estuche",
  "categoria": "Audio",
  "sub": "Manos Libres y Headsets",
  "precio": 29.99,
  "desc": "Manos libres de un solo oído con estuche de carga portátil.",
  "img": "assets/audio/4.jpg",
  "badge": "Popular"
 },
 {
  "id": 25,
  "nombre": "Audífonos de Conducción Ósea con Micrófono",
  "categoria": "Audio",
  "sub": "Manos Libres y Headsets",
  "precio": 59.99,
  "desc": "Cómodos, mantienen tus oídos libres y traen micrófono ajustable.",
  "img": "assets/audio/5.jpg",
  "badge": "Premium"
 },
 {
  "id": 26,
  "nombre": "Audífonos TWS Blancos con Estuche Táctil",
  "categoria": "Audio",
  "sub": "Audífonos Inalámbricos",
  "precio": 49.99,
  "desc": "Estuche con pantalla táctil y sonido nítido para todo el día.",
  "img": "assets/audio/6.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 27,
  "nombre": "Audífonos Abiertos con Gancho",
  "categoria": "Audio",
  "sub": "Audífonos Inalámbricos",
  "precio": 32.99,
  "desc": "Ajuste seguro con gancho, ideales para deporte y uso diario.",
  "img": "assets/audio/7.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 28,
  "nombre": "Audífonos TWS Gamer con Power Bank",
  "categoria": "Audio",
  "sub": "Audífonos Inalámbricos",
  "precio": 27.99,
  "desc": "Baja latencia para juegos y estuche que funciona como cargador.",
  "img": "assets/audio/8.jpg",
  "badge": "Oferta"
 },
 {
  "id": 29,
  "nombre": "Auriculares Gamer Inalámbricos RGB",
  "categoria": "Audio",
  "sub": "Auriculares Diadema",
  "precio": 79.99,
  "desc": "Sonido envolvente, micrófono y luces RGB para largas sesiones.",
  "img": "assets/audio/9.jpg",
  "badge": "Popular"
 },
 {
  "id": 30,
  "nombre": "Headset Inalámbrico para Oficina con Base",
  "categoria": "Audio",
  "sub": "Manos Libres y Headsets",
  "precio": 69.99,
  "desc": "Headset con micrófono, base de carga y adaptador USB para llamadas.",
  "img": "assets/audio/10.jpg",
  "badge": "Premium"
 },
 {
  "id": 31,
  "nombre": "Combo Teclados y Mouse Negros",
  "categoria": "Accesorios",
  "sub": "Teclados y Mouse",
  "precio": 44.99,
  "desc": "Variedad de teclados y mouse en negro para tu escritorio.",
  "img": "assets/accesorios/1.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 32,
  "nombre": "Soporte Magnético para Celular en Laptop",
  "categoria": "Accesorios",
  "sub": "Soportes y Micrófonos",
  "precio": 14.99,
  "desc": "Acopla tu celular junto a la pantalla de la laptop con imán seguro.",
  "img": "assets/accesorios/2.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 33,
  "nombre": "Kit de Accesorios y Componentes PC",
  "categoria": "Accesorios",
  "sub": "Adaptadores y Hubs",
  "precio": 24.99,
  "desc": "Todo lo básico para mantenimiento y mejora de tu computadora.",
  "img": "assets/accesorios/3.jpg",
  "badge": "Oferta"
 },
 {
  "id": 34,
  "nombre": "Pack Hub USB, Mouse y Adaptador Bluetooth",
  "categoria": "Accesorios",
  "sub": "Adaptadores y Hubs",
  "precio": 39.99,
  "desc": "Amplía tus puertos y conecta dispositivos sin cables.",
  "img": "assets/accesorios/4.jpg",
  "badge": "Popular"
 },
 {
  "id": 35,
  "nombre": "Soporte de Brazo Articulado para Monitor",
  "categoria": "Accesorios",
  "sub": "Soportes y Micrófonos",
  "precio": 49.99,
  "desc": "Ajusta altura y ángulo de tu monitor y libera espacio en el escritorio.",
  "img": "assets/accesorios/5.jpg",
  "badge": "Premium"
 },
 {
  "id": 36,
  "nombre": "Hub USB-C Multipuerto",
  "categoria": "Accesorios",
  "sub": "Adaptadores y Hubs",
  "precio": 34.99,
  "desc": "Adaptador con puertos USB y HDMI para tu laptop.",
  "img": "assets/accesorios/6.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 37,
  "nombre": "Mouse Inalámbrico Slim Blanco",
  "categoria": "Accesorios",
  "sub": "Teclados y Mouse",
  "precio": 12.99,
  "desc": "Mouse silencioso, delgado y portátil con conexión inalámbrica.",
  "img": "assets/accesorios/7.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 38,
  "nombre": "Base Plegable para Laptop",
  "categoria": "Accesorios",
  "sub": "Soportes y Micrófonos",
  "precio": 22.99,
  "desc": "Eleva tu laptop para trabajar con mejor postura y ventilación.",
  "img": "assets/accesorios/8.jpg",
  "badge": "Oferta"
 },
 {
  "id": 39,
  "nombre": "Teclado Mecánico RGB",
  "categoria": "Accesorios",
  "sub": "Teclados y Mouse",
  "precio": 69.99,
  "desc": "Teclas mecánicas de respuesta rápida con iluminación RGB.",
  "img": "assets/accesorios/9.jpg",
  "badge": "Popular"
 },
 {
  "id": 40,
  "nombre": "Micrófono Condensador USB con Brazo",
  "categoria": "Accesorios",
  "sub": "Soportes y Micrófonos",
  "precio": 54.99,
  "desc": "Kit con filtro antipop y brazo para clases, podcasts y grabaciones.",
  "img": "assets/accesorios/10.jpg",
  "badge": "Premium"
 },
 {
  "id": 41,
  "nombre": "Setup Gamer Neón con Volante",
  "categoria": "Gaming",
  "sub": "Setups Gamer",
  "precio": 599.0,
  "desc": "Estación de juego con monitor, volante y luces neón.",
  "img": "assets/gaming/1.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 42,
  "nombre": "Setup Gamer Completo Pro",
  "categoria": "Gaming",
  "sub": "Setups Gamer",
  "precio": 1299.0,
  "desc": "Estación con múltiples pantallas y accesorios para jugadores exigentes.",
  "img": "assets/gaming/2.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 43,
  "nombre": "Combo Gamer RGB: Teclado, Mouse y Control",
  "categoria": "Gaming",
  "sub": "Setups Gamer",
  "precio": 119.0,
  "desc": "Periféricos con iluminación RGB para una experiencia completa.",
  "img": "assets/gaming/3.jpg",
  "badge": "Oferta"
 },
 {
  "id": 44,
  "nombre": "Colección de Controles Retro y Modernos",
  "categoria": "Gaming",
  "sub": "Controles",
  "precio": 79.99,
  "desc": "Controles de distintas generaciones para revivir tus juegos favoritos.",
  "img": "assets/gaming/4.jpg",
  "badge": "Popular"
 },
 {
  "id": 45,
  "nombre": "Monitor Gamer Curvo con Control",
  "categoria": "Gaming",
  "sub": "Setups Gamer",
  "precio": 449.0,
  "desc": "Pantalla curva inmersiva con control incluido.",
  "img": "assets/gaming/5.jpg",
  "badge": "Premium"
 },
 {
  "id": 46,
  "nombre": "Estación Gamer Competitiva",
  "categoria": "Gaming",
  "sub": "Setups Gamer",
  "precio": 899.0,
  "desc": "Equipos y monitores pensados para torneos y partidas intensas.",
  "img": "assets/gaming/6.jpg",
  "badge": "Más vendido"
 },
 {
  "id": 47,
  "nombre": "PC Gamer Torre Cristal RGB",
  "categoria": "Gaming",
  "sub": "PC Gamer",
  "precio": 1199.0,
  "desc": "Torre con paneles de cristal y ventiladores RGB de alto flujo.",
  "img": "assets/gaming/7.jpg",
  "badge": "Nuevo"
 },
 {
  "id": 48,
  "nombre": "PC Gamer Torre Refrigerada",
  "categoria": "Gaming",
  "sub": "PC Gamer",
  "precio": 1349.0,
  "desc": "Diseño compacto con refrigeración avanzada para máximo rendimiento.",
  "img": "assets/gaming/8.jpg",
  "badge": "Oferta"
 },
 {
  "id": 49,
  "nombre": "Control Gamer Inalámbrico",
  "categoria": "Gaming",
  "sub": "Controles",
  "precio": 59.99,
  "desc": "Control ergonómico de respuesta rápida para consola y PC.",
  "img": "assets/gaming/9.jpg",
  "badge": "Popular"
 },
 {
  "id": 50,
  "nombre": "Control Gamer Pro Neón",
  "categoria": "Gaming",
  "sub": "Controles",
  "precio": 89.99,
  "desc": "Control de gama alta con diseño neón y gatillos precisos.",
  "img": "assets/gaming/10.jpg",
  "badge": "Premium"
 }
];
/* Ofertas: 8 productos con 20 % de descuento */
const IDS_OFERTA=[2,9,13,18,22,26,36,43], DESCUENTO=20;
productos.forEach(p=>{if(IDS_OFERTA.includes(p.id)){p.precioAnterior=p.precio;p.precio=Math.round(p.precio*(100-DESCUENTO))/100}});

/* Catálogo guardado: lo que se agrega o quita en admin.html se conserva en LocalStorage */
const CLAVE_CATALOGO="tecnoshop_catalogo";
const PRODUCTOS_BASE=JSON.parse(JSON.stringify(productos)); /* catálogo original, para "Restaurar" */
function guardarCatalogo(){try{localStorage.setItem(CLAVE_CATALOGO,JSON.stringify(productos));return true}catch(e){return false}}
try{const g=JSON.parse(localStorage.getItem(CLAVE_CATALOGO));if(Array.isArray(g))productos=g}catch(e){}

/* ---------- 1. Utilidades y carrito ---------- */
let carrito=JSON.parse(localStorage.getItem("tecnoshop_carrito")||"[]");
carrito=carrito.filter(i=>productos.some(p=>p.id===i.id)); /* quita del carrito lo que ya no existe */
const fmt=n=>"B/. "+n.toFixed(2);
const $=id=>document.getElementById(id);
function guardar(){localStorage.setItem("tecnoshop_carrito",JSON.stringify(carrito));actualizarContador()}
function actualizarContador(){const c=$("contadorCarrito");if(c)c.textContent=carrito.reduce((s,p)=>s+p.cantidad,0)}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function agregarCarrito(id){const p=productos.find(x=>x.id===id);const item=carrito.find(x=>x.id===id);item?item.cantidad++:carrito.push({id:p.id,nombre:p.nombre,precio:p.precio,img:p.img,cantidad:1});guardar();toast("✅ "+p.nombre+" agregado al carrito")}
function cambiarCantidad(id,d){const i=carrito.findIndex(x=>x.id===id);if(i<0)return;carrito[i].cantidad+=d;if(carrito[i].cantidad<1)carrito.splice(i,1);guardar();renderCarrito()}
function eliminarProducto(id){carrito=carrito.filter(x=>x.id!==id);guardar();renderCarrito();toast("Producto eliminado")}
function vaciarCarrito(){if(!carrito.length)return toast("El carrito ya está vacío");if(confirm("¿Desea vaciar el carrito?")){carrito=[];guardar();renderCarrito()}}
function total(){return carrito.reduce((s,p)=>s+p.precio*p.cantidad,0)}
function fijarCantidad(id,v){const i=carrito.findIndex(x=>x.id===id);if(i<0)return;let n=parseInt(v,10);if(isNaN(n)||n<1)n=1;if(n>99)n=99;carrito[i].cantidad=n;guardar();renderCarrito()}
function renderCarrito(){
  const c=$("carritoContenido");if(!c)return;
  c.innerHTML=carrito.length?"":'<div class="empty"><h4>Tu carrito está vacío</h4><p>Agrega productos desde la tienda.</p><a class="btn btn-primary" href="productos.html" style="margin-top:16px">Ir a la tienda</a></div>';
  carrito.forEach(p=>{
    const d=document.createElement("div");d.className="cart-item";
    d.innerHTML=`<img src="${p.img}" alt="${p.nombre}"><div><strong>${p.nombre}</strong><div style="color:var(--muted);font-size:13px">${fmt(p.precio)} c/u</div><div class="qty" style="margin-top:7px"><button type="button" aria-label="Quitar uno" onclick="cambiarCantidad(${p.id},-1)">−</button><input type="number" min="1" max="99" value="${p.cantidad}" aria-label="Cantidad" onchange="fijarCantidad(${p.id},this.value)"><button type="button" aria-label="Agregar uno" onclick="cambiarCantidad(${p.id},1)">+</button></div></div><div style="text-align:right"><div class="price" style="font-size:16px">${fmt(p.precio*p.cantidad)}</div><button class="chip" type="button" style="margin-top:8px" onclick="eliminarProducto(${p.id})">Eliminar</button></div>`;
    c.appendChild(d)});
  const t=$("totalCarrito");if(t)t.textContent=total().toFixed(2);
  const n=$("cantArticulos");if(n)n.textContent=carrito.reduce((s,p)=>s+p.cantidad,0);
  const b=$("btnFinalizar");if(b)b.classList.toggle("deshabilitado",!carrito.length)}
function irCheckout(e){if(!carrito.length){if(e)e.preventDefault();toast("Agregue productos antes de continuar")}}


/* ---------- 2. Menú vertical de categorías ---------- */
/* Se construye desde el arreglo "categorias" (productos.js).
   Cada categoría muestra un submenú (flyout) con sus 3 subcategorías. */
function renderMenuCategorias(){
  const ul=$("menuCategorias");if(!ul)return;
  const catActiva=new URLSearchParams(location.search).get("cat");
  ul.innerHTML=categorias.map(c=>`<li class="${c.nombre===catActiva?"activa":""}">
    <a href="productos.html?cat=${encodeURIComponent(c.nombre)}"><span class="ico">${c.icono}</span>${c.nombre}<span class="flecha">›</span></a>
    <div class="flyout"><h5>${c.nombre}</h5>${c.subs.map(s=>`<a href="productos.html?cat=${encodeURIComponent(c.nombre)}&sub=${encodeURIComponent(s)}">${s}</a>`).join("")}<a href="productos.html?cat=${encodeURIComponent(c.nombre)}" style="color:var(--azul);font-weight:700">Ver todo en ${c.nombre} →</a></div></li>`).join("");
  const side=$("sideBox"),btn=$("btnSide");
  if(btn)btn.addEventListener("click",()=>side.classList.toggle("abierto"))}

/* ---------- 3. Banner con cambio automático ---------- */
const INTERVALO=5000; /* milisegundos entre cada banner */
let slideActual=0,temporizador=null,slidesData=[];
function construirSlides(){
  const minPrecio=cat=>{const l=productos.filter(p=>p.categoria===cat).map(p=>p.precio);return l.length?Math.min(...l):0};
  const textos={
    "Computadoras":{tag:"Oferta de temporada",titulo:"Laptops y PC para estudiar, trabajar y crear",texto:"Equipos potentes con garantía y envío a todo Panamá."},
    "Celulares":{tag:"Lo más nuevo",titulo:"Smartphones de última generación",texto:"Cámaras increíbles, pantallas AMOLED y carga rápida."},
    "Audio":{tag:"Sonido premium",titulo:"Audífonos, parlantes y micrófonos",texto:"Siente cada detalle de tu música, clases y llamadas."},
    "Accesorios":{tag:"Equipa tu escritorio",titulo:"Teclados, mouse y memorias USB",texto:"Los periféricos que hacen tu día más productivo."},
    "Gaming":{tag:"Zona Gamer",titulo:"Sube de nivel tu setup gamer",texto:"Controles, mouse RGB y audífonos para ganar."}};
  slidesData=categorias.map(c=>({cat:c.nombre,img:c.img,desde:minPrecio(c.nombre),...textos[c.nombre]}))}
function renderSlider(){
  const cont=$("slider");if(!cont)return;
  construirSlides();
  cont.innerHTML=slidesData.map((s,i)=>`<div class="slide ${i===0?"activa":""}" style="background-image:url('${s.img}')" aria-hidden="${i!==0}">
    <div class="slide-txt"><span class="slide-tag">${s.tag}</span><h2>${s.titulo}</h2><p>${s.texto}</p><p class="desde">Desde <b>${fmt(s.desde)}</b></p>
    <a class="btn btn-primary" href="productos.html?cat=${encodeURIComponent(s.cat)}">Ver ${s.cat} →</a></div></div>`).join("")
  +`<button class="sl-btn sl-prev" aria-label="Banner anterior" onclick="moverSlide(-1)">‹</button>
    <button class="sl-btn sl-next" aria-label="Banner siguiente" onclick="moverSlide(1)">›</button>
    <div class="dots">${slidesData.map((s,i)=>`<button class="dot ${i===0?"activo":""}" aria-label="Ir al banner ${i+1}" onclick="irSlide(${i})"></button>`).join("")}</div>
    <div class="progreso" id="progreso"></div>`;
  cont.style.setProperty("--dur",INTERVALO+"ms");
  /* Pausa al pasar el mouse o al tocar; reanuda al salir */
  cont.addEventListener("mouseenter",pausarSlider);
  cont.addEventListener("mouseleave",iniciarSlider);
  cont.addEventListener("focusin",pausarSlider);
  cont.addEventListener("focusout",iniciarSlider);
  /* Deslizar con el dedo en celulares */
  let x0=null;
  cont.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});
  cont.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)moverSlide(dx<0?1:-1);x0=null});
  /* No gastar recursos si la pestaña está oculta */
  document.addEventListener("visibilitychange",()=>document.hidden?pausarSlider():iniciarSlider());
  iniciarSlider()}
function mostrarSlide(n){
  const slides=document.querySelectorAll(".slide"),dots=document.querySelectorAll(".dot");
  slideActual=(n+slides.length)%slides.length;
  slides.forEach((s,i)=>{s.classList.toggle("activa",i===slideActual);s.setAttribute("aria-hidden",i!==slideActual)});
  dots.forEach((d,i)=>d.classList.toggle("activo",i===slideActual));
  const pr=$("progreso");if(pr){pr.classList.remove("corre");void pr.offsetWidth;if(temporizador)pr.classList.add("corre")}}
function moverSlide(d){mostrarSlide(slideActual+d);reiniciarSlider()}
function irSlide(i){mostrarSlide(i);reiniciarSlider()}
function iniciarSlider(){
  if(temporizador)return;
  temporizador=setInterval(()=>mostrarSlide(slideActual+1),INTERVALO);
  const pr=$("progreso");if(pr){pr.classList.remove("corre");void pr.offsetWidth;pr.classList.add("corre")}}
function pausarSlider(){
  clearInterval(temporizador);temporizador=null;
  const pr=$("progreso");if(pr){pr.classList.remove("corre");pr.style.width="0"}}
function reiniciarSlider(){pausarSlider();iniciarSlider()}

/* ---------- 4. Las 15 categorías con imagen ---------- */
function renderTiles(){
  const c=$("tiles");if(!c)return;
  c.innerHTML=categorias.flatMap(cat=>cat.subs.map(sub=>{
    const prod=productos.find(p=>p.sub===sub)||{img:cat.img};
    const n=productos.filter(p=>p.sub===sub).length;
    return `<a class="tile" href="productos.html?cat=${encodeURIComponent(cat.nombre)}&sub=${encodeURIComponent(sub)}">
      <div class="tile-img"><img src="${prod.img}" alt="${sub}" loading="lazy" onerror="this.onerror=null;this.src='${cat.img}'"></div>
      <div class="tile-body"><h4>${sub}</h4><span>${cat.nombre} · ${n} producto${n===1?"":"s"}</span></div></a>`})).join("")}

/* ---------- 5. Tarjetas, destacados y tienda ---------- */
function tarjeta(p){
  const cat=categorias.find(c=>c.nombre===p.categoria);
  return `<article class="card"><div class="card-media"><span class="badge">${p.badge}</span><img src="${p.img}" alt="${p.nombre}" loading="lazy" onerror="this.onerror=null;this.src='${cat.img}'"></div>
  <div class="card-body"><span class="card-cat">${p.categoria} · ${p.sub}</span><h4>${p.nombre}</h4><p>${p.desc}</p><div class="price">${fmt(p.precio)} <small>IVA incluido</small></div><button class="add" onclick="agregarCarrito(${p.id})">Agregar al carrito</button></div></article>`}
function renderDestacados(){
  const c=$("destacados");if(!c)return;
  [1,4,11,14,21,29,39,49].map(id=>productos.find(x=>x.id===id)).filter(Boolean).forEach(p=>c.insertAdjacentHTML("beforeend",tarjeta(p)))}

/* Estado de filtros de la página de tienda (se lee de la URL) */
const params=new URLSearchParams(location.search);
let catActual=params.get("cat")||"Todos";
let subActual=params.get("sub")||"";
function setCategoria(c){catActual=c;subActual="";actualizarURL();renderProductos()}
function setSub(s){subActual=s;actualizarURL();renderProductos()}
function actualizarURL(){
  const p=new URLSearchParams();
  if(catActual!=="Todos")p.set("cat",catActual);
  if(subActual)p.set("sub",subActual);
  const q=($("buscador")||{}).value;if(q)p.set("q",q);
  history.replaceState(null,"",location.pathname+(p.toString()?"?"+p:""));
  renderMenuCategorias()}
function renderFiltros(){
  const f=$("filtros");if(!f)return;
  const cat=categorias.find(c=>c.nombre===catActual);
  const lista=cat?["Todo en "+catActual,...cat.subs]:["Todos",...categorias.map(c=>c.nombre)];
  f.innerHTML=lista.map((x,i)=>{
    const esTodo=i===0&&cat||x==="Todos";
    const activo=cat?(esTodo?!subActual:x===subActual):(x==="Todos"&&catActual==="Todos");
    const accion=cat?(esTodo?`setSub('')`:`setSub('${x}')`):(x==="Todos"?`setCategoria('Todos')`:`setCategoria('${x}')`);
    return `<button class="chip ${activo?"active":""}" onclick="${accion}">${x}</button>`}).join("")
  +(cat?`<button class="chip" onclick="setCategoria('Todos')">✕ Quitar filtro</button>`:"")}
function renderProductos(){
  const lista=$("listaProductos");if(!lista)return;
  const q=(($("buscador")||{}).value||"").toLowerCase().trim();
  const orden=($("orden")||{}).value||"defecto";
  renderFiltros();
  let res=productos.filter(p=>(catActual==="Todos"||p.categoria===catActual)&&(!subActual||p.sub===subActual)&&
    (p.nombre.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)||p.categoria.toLowerCase().includes(q)||p.sub.toLowerCase().includes(q)));
  if(orden==="menor")res=[...res].sort((a,b)=>a.precio-b.precio);
  if(orden==="mayor")res=[...res].sort((a,b)=>b.precio-a.precio);
  if(orden==="nombre")res=[...res].sort((a,b)=>a.nombre.localeCompare(b.nombre));
  const t=$("tituloTienda");if(t)t.textContent=subActual||(catActual==="Todos"?"Tienda TecnoShop":catActual);
  /* "alcance" = productos de la categoría/subcategoría elegida (sin contar el texto del buscador) */
  const alcance=productos.filter(p=>(catActual==="Todos"||p.categoria===catActual)&&(!subActual||p.sub===subActual));
  const pl=k=>k===1?"producto":"productos";
  const n=$("conteo");if(n)n.textContent=`Mostrando ${res.length} de ${alcance.length} ${pl(alcance.length)}`;
  const d=$("descTienda");if(d)d.textContent=catActual==="Todos"?`${productos.length} ${pl(productos.length)} en ${categorias.length} categorías.`:`${alcance.length} ${pl(alcance.length)} en ${subActual||catActual}.`;
  lista.innerHTML=res.length?"":'<div class="empty"><h4>No se encontraron productos</h4><p>Pruebe con otra búsqueda o categoría.</p></div>';
  res.forEach(p=>lista.insertAdjacentHTML("beforeend",tarjeta(p)))}

/* ---------- 6. Formulario de compra (contacto.html) y confirmación ---------- */
function renderResumenPedido(){
  const r=$("resumenPedido");if(!r)return;
  if(!carrito.length){r.innerHTML='<p>Tu carrito está vacío.</p><a class="btn btn-primary" href="productos.html">Ir a la tienda</a>';return}
  r.innerHTML=carrito.map(p=>`<div class="linea"><span>${p.cantidad} × ${p.nombre}</span><b>${fmt(p.precio*p.cantidad)}</b></div>`).join("")+`<div class="linea total"><span>Total a pagar</span><b>${fmt(total())}</b></div>`}
function iniciarFormularioCompra(){
  const f=$("formCompra");if(!f)return;
  renderResumenPedido();
  f.addEventListener("submit",e=>{
    e.preventDefault();
    if(!carrito.length)return toast("Su carrito está vacío: agregue productos primero");
    if(!confirm("¿Desea confirmar la compra por "+fmt(total())+"?"))return;
    const nombre=$("nombre").value.trim(),orden="TS-"+Date.now().toString().slice(-6);
    const detalle=carrito.map(p=>`<li>${p.cantidad} × ${p.nombre} — ${fmt(p.precio*p.cantidad)}</li>`).join("");
    const totalPagado=fmt(total());
    $("zonaCompra").innerHTML=`<div class="success"><div class="icon">✓</div><h3>¡Compra confirmada!</h3><p style="color:var(--muted);margin:12px 0">Gracias, <strong>${nombre}</strong>. Su orden <strong>${orden}</strong> fue registrada correctamente.</p><ul class="detalle-orden">${detalle}</ul><p class="price">Total: ${totalPagado}</p><p style="color:var(--muted);margin-top:10px">Enviaremos la confirmación a <strong>${$("correo").value.trim()}</strong>.</p><a class="btn btn-primary" style="margin-top:20px" href="productos.html">Seguir comprando</a></div>`;
    carrito=[];guardar();renderResumenPedido();window.scrollTo({top:0,behavior:"smooth"})})}

/* ---------- 7. Administrar productos (admin.html): agregar y quitar ---------- */
function dibujarAdmin(){
  const lista=$("admLista");if(!lista)return;
  const f=$("admFiltro").value;
  const items=productos.filter(p=>f==="Todos"||p.categoria===f);
  lista.innerHTML=items.map(p=>{
    const c=categorias.find(x=>x.nombre===p.categoria);
    return `<tr><td>${p.id}</td><td><img src="${p.img}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${c.img}'"></td><td>${p.nombre}</td><td>${p.categoria} · ${p.sub}</td><td>${fmt(p.precio)}</td><td><button type="button" class="btn btn-ghost btn-mini" onclick="quitarProducto(${p.id})">Eliminar</button></td></tr>`}).join("")
    ||'<tr><td colspan="6">No hay productos en esta categoría.</td></tr>';
  $("admTotal").textContent=productos.length+" producto(s) en el catálogo"}
function limpiarCarrito(){carrito=carrito.filter(i=>productos.some(p=>p.id===i.id));guardar()}
function quitarProducto(id){
  const p=productos.find(x=>x.id===id);
  if(!p||!confirm("¿Eliminar \""+p.nombre+"\" del catálogo?"))return;
  productos=productos.filter(x=>x.id!==id);
  guardarCatalogo();limpiarCarrito();dibujarAdmin();toast("Producto eliminado")}
function restaurarCatalogo(){
  if(!confirm("¿Volver al catálogo original? Se pierden los cambios hechos."))return;
  localStorage.removeItem(CLAVE_CATALOGO);
  productos=JSON.parse(JSON.stringify(PRODUCTOS_BASE));
  limpiarCarrito();dibujarAdmin();toast("Catálogo restaurado")}
function reducirImagen(archivo){ /* achica la foto para que quepa en LocalStorage */
  return new Promise(res=>{
    const lector=new FileReader();
    lector.onload=()=>{
      const im=new Image();
      im.onload=()=>{
        const k=Math.min(1,500/Math.max(im.width,im.height)),c=document.createElement("canvas");
        c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
        const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
        res(c.toDataURL("image/jpeg",0.8))};
      im.onerror=()=>res("");im.src=lector.result};
    lector.onerror=()=>res("");lector.readAsDataURL(archivo)})}
function iniciarAdmin(){
  const form=$("formProducto");if(!form)return;
  const limpio=t=>t.trim().replace(/[<>"&]/g,"");
  const opc=categorias.map(c=>`<option value="${c.nombre}">${c.nombre}</option>`).join("");
  $("admCategoria").innerHTML=opc;
  $("admFiltro").innerHTML='<option value="Todos">Todas las categorías</option>'+opc;
  const subs=()=>{const c=categorias.find(x=>x.nombre===$("admCategoria").value);$("admSub").innerHTML=c.subs.map(s=>`<option>${s}</option>`).join("")};
  $("admCategoria").onchange=subs;subs();
  $("admFiltro").onchange=dibujarAdmin;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const nombre=limpio($("admNombre").value),precio=parseFloat($("admPrecio").value);
    if(!nombre||!(precio>0))return toast("Escribe un nombre y un precio válido");
    const cat=categorias.find(c=>c.nombre===$("admCategoria").value),archivo=$("admImagen").files[0];
    const img=archivo?await reducirImagen(archivo):"";
    const id=productos.reduce((m,p)=>Math.max(m,p.id),0)+1;
    productos.push({id,nombre,categoria:cat.nombre,sub:$("admSub").value,precio:Math.round(precio*100)/100,
      desc:limpio($("admDesc").value)||"Producto nuevo de TecnoShop.",img:img||cat.img,badge:limpio($("admEtiqueta").value)||"Nuevo"});
    if(!guardarCatalogo()){productos.pop();return toast("No hay espacio: usa una imagen más pequeña o elimina productos")}
    form.reset();subs();dibujarAdmin();toast("✅ Producto agregado")});
  dibujarAdmin()}

/* ---------- 8. Cuentas y roles (simulado con LocalStorage, sin base de datos) ---------- */
/* Roles: "admin" (administra la tienda) y "cliente" (cuenta normal).
   Toda cuenta que se registra desde login.html nace como "cliente".
   La cuenta administradora inicial se define aquí; cámbiala si quieres otro correo o clave. */
const CLAVE_USUARIOS="tecnoshop_usuarios",CLAVE_SESION="tecnoshop_sesion";
const ADMIN_CORREO="admin@tecnoshop.com",ADMIN_CLAVE="Admin123";
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function hashClave(t){let h=5381;for(const c of t)h=((h<<5)+h+c.charCodeAt(0))>>>0;return "h"+h.toString(36)} /* simulado: NO es seguridad real */
function guardarUsuarios(u){try{localStorage.setItem(CLAVE_USUARIOS,JSON.stringify(u));return true}catch(e){return false}}
function leerUsuarios(){
  let u=null;try{u=JSON.parse(localStorage.getItem(CLAVE_USUARIOS))}catch(e){}
  if(!Array.isArray(u)||!u.length){u=[{nombre:"Administrador",correo:ADMIN_CORREO,clave:hashClave(ADMIN_CLAVE),rol:"admin"}];guardarUsuarios(u)}
  return u}
function usuarioActual(){let c=null;try{c=localStorage.getItem(CLAVE_SESION)}catch(e){}return c?(leerUsuarios().find(u=>u.correo===c)||null):null}
function esAdmin(){const u=usuarioActual();return !!u&&u.rol==="admin"}
function cerrarSesion(){try{localStorage.removeItem(CLAVE_SESION)}catch(e){}location.href="index.html"}
function registrarCuenta(nombre,correo,clave,clave2){
  nombre=nombre.trim().replace(/[<>]/g,"");correo=correo.trim().toLowerCase();
  if(nombre.length<2)return{ok:false,msg:"Escribe tu nombre completo."};
  if(!/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(correo))return{ok:false,msg:"Escribe un correo válido."};
  if(clave.length<6)return{ok:false,msg:"La contraseña debe tener al menos 6 caracteres."};
  if(clave!==clave2)return{ok:false,msg:"Las contraseñas no coinciden."};
  const u=leerUsuarios();
  if(u.some(x=>x.correo===correo))return{ok:false,msg:"Ya existe una cuenta con ese correo."};
  u.push({nombre,correo,clave:hashClave(clave),rol:"cliente"}); /* siempre cliente */
  if(!guardarUsuarios(u))return{ok:false,msg:"No se pudo guardar la cuenta en este navegador."};
  localStorage.setItem(CLAVE_SESION,correo);return{ok:true}}
function iniciarSesion(correo,clave){
  correo=correo.trim().toLowerCase();
  const u=leerUsuarios().find(x=>x.correo===correo&&x.clave===hashClave(clave));
  if(!u)return{ok:false,msg:"Correo o contraseña incorrectos."};
  localStorage.setItem(CLAVE_SESION,u.correo);return{ok:true}}

/* Menú: el enlace "Administrar" solo existe para el administrador; se muestra Ingresar o Salir */
function pintarMenuSesion(){
  const m=document.querySelector(".menu");if(!m)return;
  const u=usuarioActual();
  if(u&&u.rol==="admin")m.insertAdjacentHTML("beforeend",'<a href="admin.html" data-page="admin.html">Administrar</a>');
  m.insertAdjacentHTML("beforeend",u
    ?`<span class="sesion">Hola, ${esc(u.nombre.split(" ")[0])} <span class="rol-tag ${u.rol}">${u.rol==="admin"?"Admin":"Cliente"}</span> <a href="#" id="btnSalir">Salir</a></span>`
    :'<a class="sesion" href="login.html" data-page="login.html">Ingresar / Crear cuenta</a>');
  const b=$("btnSalir");if(b)b.addEventListener("click",e=>{e.preventDefault();cerrarSesion()})}

/* Acceso a admin.html: solo con rol admin (simulado en el navegador) */
function protegerAdmin(){
  const z=$("zonaAdmin");if(!z)return true;
  if(esAdmin()){z.hidden=false;return true}
  location.replace("login.html?next=admin.html&aviso="+(usuarioActual()?"permiso":"admin"));return false}

/* Página login.html: pestañas, ingreso y registro */
function iniciarLogin(){
  const fl=$("formLogin"),fr=$("formRegistro");if(!fl||!fr)return;
  const mostrar=(el,t)=>{el.textContent=t;el.hidden=!t};
  const aviso=params.get("aviso"),u=usuarioActual();
  if(aviso==="admin")mostrar($("avisoAuth"),"Debes iniciar sesión con una cuenta de administrador para entrar al panel.");
  if(aviso==="permiso")mostrar($("avisoAuth"),"Tu cuenta es de cliente y no tiene acceso al panel de administración.");
  if(u){const s=$("sesionActiva");s.hidden=false;s.innerHTML=`Sesión iniciada como <strong>${esc(u.nombre)}</strong> (${u.rol==="admin"?"administrador":"cliente"}). <a href="#" id="salirAqui">Cerrar sesión</a>`;$("salirAqui").addEventListener("click",e=>{e.preventDefault();cerrarSesion()})}
  document.querySelectorAll(".tab-auth").forEach(b=>b.addEventListener("click",()=>{
    document.querySelectorAll(".tab-auth").forEach(x=>x.classList.toggle("activa",x===b));
    fl.hidden=b.dataset.tab!=="formLogin";fr.hidden=b.dataset.tab!=="formRegistro"}));
  const destino=()=>{let n=params.get("next");if(!/^[a-z]+\.html$/.test(n||""))n=null;if(n==="admin.html"&&!esAdmin())n=null;location.href=n||(esAdmin()?"admin.html":"index.html")};
  fl.addEventListener("submit",e=>{e.preventDefault();
    const r=iniciarSesion($("loginCorreo").value,$("loginClave").value);
    r.ok?destino():mostrar($("errorLogin"),r.msg)});
  fr.addEventListener("submit",e=>{e.preventDefault();
    const r=registrarCuenta($("regNombre").value,$("regCorreo").value,$("regClave").value,$("regClave2").value);
    r.ok?destino():mostrar($("errorRegistro"),r.msg)})}

/* Panel admin: lista de cuentas, cambiar rol y eliminar */
function dibujarUsuarios(){
  const t=$("admUsuarios");if(!t)return;
  const yo=usuarioActual();
  t.innerHTML=leerUsuarios().map(u=>{
    const propio=yo&&u.correo===yo.correo;
    const acciones=propio?'<em style="color:var(--muted)">Tu cuenta</em>'
      :`<button type="button" class="btn btn-ghost btn-mini" data-accion="rol" data-correo="${esc(u.correo)}">${u.rol==="admin"?"Quitar admin":"Hacer admin"}</button> <button type="button" class="btn btn-ghost btn-mini" data-accion="borrar" data-correo="${esc(u.correo)}">Eliminar</button>`;
    return `<tr><td>${esc(u.nombre)}</td><td>${esc(u.correo)}</td><td><span class="rol-tag ${u.rol}">${u.rol==="admin"?"Admin":"Cliente"}</span></td><td>${acciones}</td></tr>`}).join("")}
function iniciarUsuariosAdmin(){
  const t=$("admUsuarios");if(!t)return;
  dibujarUsuarios();
  t.addEventListener("click",e=>{
    const b=e.target.closest("button[data-accion]");if(!b||!esAdmin())return;
    const yo=usuarioActual(),lista=leerUsuarios(),u=lista.find(x=>x.correo===b.dataset.correo);
    if(!u||u.correo===yo.correo)return;
    if(b.dataset.accion==="rol"){
      u.rol=u.rol==="admin"?"cliente":"admin";guardarUsuarios(lista);toast("Rol de "+u.nombre+": "+u.rol)}
    else if(confirm("¿Eliminar la cuenta de "+u.nombre+"?")){
      guardarUsuarios(lista.filter(x=>x.correo!==u.correo));toast("Cuenta eliminada")}
    dibujarUsuarios()})}

/* contacto.html: si hay sesión, rellena nombre y correo */
function prellenarCompra(){
  const u=usuarioActual();if(!u||!$("formCompra"))return;
  if(!$("nombre").value)$("nombre").value=u.nombre;
  if(!$("correo").value)$("correo").value=u.correo}

document.addEventListener("DOMContentLoaded",()=>{
  if(!protegerAdmin())return;
  pintarMenuSesion();
  actualizarContador();
  renderMenuCategorias();
  renderSlider();
  renderTiles();
  renderDestacados();
  /* Buscador del encabezado: en la tienda filtra en vivo; en otras páginas envía a productos.html?q= */
  const b=$("buscador"),fb=$("formBuscar");
  if(b&&$("listaProductos")){b.value=params.get("q")||"";b.addEventListener("input",()=>{actualizarURL();renderProductos()});fb.addEventListener("submit",e=>e.preventDefault())}
  renderProductos();
  renderCarrito();
  iniciarFormularioCompra();
  iniciarAdmin();
  iniciarUsuariosAdmin();
  iniciarLogin();
  prellenarCompra();
  const page=location.pathname.split("/").pop()||"index.html";
  document.querySelectorAll(".menu a").forEach(a=>a.classList.toggle("active",a.dataset.page===page));
});
