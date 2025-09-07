// script.js - SyE Importaciones Mejorado
// Ejemplo para agregar productos manualmente:
// {
//   nombre: "Set de anillos (15 unidades, dorados)",
//   descripcion: "Set de 15 anillos dorados, estilo moderno y combinable.",
//   precio: 80,
//   imagenes: ["SyE fotos/anillos 1.jpg", "SyE fotos/anillos 2.jpg"],
//   categoria: "accesorios"
// }

const productos = [
  {
    id: 1,
    nombre: "Set de reloj y pulseras para dama",
    descripcion: "Elegante set de reloj y pulseras, ideal para regalo o uso diario.",
    precio: 60,
    imagenes: ["./images/reloj negro.jpg", "./images/reloj rosa.jpg", "./images/reloj verde.jpg"],
    categoria: "accesorios"
  },
  {
    id: 2,
    nombre: "Set de anillos",
    descripcion: "Set de 15 anillos dorados, estilo moderno y combinable.",
    precio: 35,
    imagenes: ["./images/anillos 1.jpg", "./images/anillos 2.jpg", "./images/anillos 3.jpg"],
    categoria: "accesorios"
  },
  {
    id: 3,
    nombre: "Lámparas LED para escribir",
    descripcion: "Lámparas LED redondas y rectangulares, con luz cálida para tu espacio.",
    precio: 40,
    imagenes: ["./images/lampara led navidad.png", "./images/cintas navideñas.png"],
    categoria: "oficina"
  },
  {
    id: 4,
    nombre: "Cintas navideñas con luz LED cálida",
    descripcion: "Cintas decorativas con luz LED cálida, perfectas para Navidad. Disponible en 5m y 10m.",
    precio: null, // Usaremos dos precios en el modal
    precios: [
      { medida: "5m", precio: 35 },
      { medida: "10m", precio: 60 }
    ],
    imagenes: ["./images/cinta arbol.jpg", "./images/cinta propia.jpg", "./images/cinta regalos.jpg", "./images/foto cinta.jpg"],
    categoria: ["dormitorio", "oficina"]
  }
];

const cart = [];
function getImagePath(img) {
  if (/^(https?:)?\/\//.test(img)) return img;
  return img.replace(/\\/g, '/');
}

function renderProducts(categoria = null) {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = '';
  let productosFiltrados = categoria
    ? productos.filter(p =>
        Array.isArray(p.categoria)
          ? p.categoria.includes(categoria)
          : p.categoria === categoria
      )
    : productos;
  productosFiltrados.forEach(producto => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${getImagePath(producto.imagenes[0])}" alt="${producto.nombre}" class="product-img">
      <h3>${producto.nombre}</h3>
      <p class="product-desc">${producto.descripcion}</p>
      <p class="product-price">Bs ${producto.precio}</p>
      <button class="btn-add-cart">Agregar al carrito</button>
      <button class="btn-buy">Comprar por WhatsApp</button>
      <button class="btn-details">Ver más detalles</button>
    `;
    // Botón agregar al carrito
    card.querySelector('.btn-add-cart').onclick = function(ev) {
      ev.stopPropagation();
      addToCart(producto.id);
    };
    // Botón comprar
    card.querySelector('.btn-buy').onclick = function(ev) {
      ev.stopPropagation();
      window.open(`https://wa.me/59177793215?text=Hola!%20Quiero%20comprar%20${encodeURIComponent(producto.nombre)}%20de%20SyE%20Importaciones`);
    };
    // Botón ver más detalles
    card.querySelector('.btn-details').onclick = function(ev) {
      ev.stopPropagation();
      showProductDetails(producto.id, categoria ? true : false);
    };
    grid.appendChild(card);
  });
}

window.addEventListener('DOMContentLoaded', function() {
  renderProducts();
});

setTimeout(() => {
  const navDropdownLinks = document.querySelectorAll('.nav-dropdown-content a');
  navDropdownLinks.forEach(link => {
    link.onclick = function(e) {
      e.preventDefault();
      const categoria = this.getAttribute('href').replace('#categoria-', '');
      // Oculta todas las secciones excepto productos
      document.querySelectorAll('main > section').forEach(sec => {
        if (sec.id === 'productos') {
          sec.style.display = '';
        } else {
          sec.style.display = 'none';
        }
      });
      renderProducts(categoria);
      document.getElementById('productos').scrollIntoView({behavior: 'smooth'});
      window.location.hash = this.getAttribute('href');
    };
  });
  // Volver al inicio muestra todas las secciones
  const inicioBtn = document.querySelector('.nav-bar a[href="#inicio"]');
  if (inicioBtn) {
    inicioBtn.onclick = function(e) {
      e.preventDefault();
      document.querySelectorAll('main > section').forEach(sec => {
        sec.style.display = '';
      });
      renderProducts();
      document.getElementById('inicio').scrollIntoView({behavior: 'smooth'});
      window.location.hash = '#inicio';
    };
  }
}, 500);
// Modal de detalles de producto
function showProductDetails(productId, grande = false) {
  const producto = productos.find(p => p.id === productId);
  if (!producto) return;
  const modal = document.getElementById('product-modal');
  let caracteristicas = [];
  // Características específicas por producto
  if (producto.id === 1) {
    caracteristicas = [
      'Incluye: reloj + 5 pulseras',
      'Colores disponibles: negro, rosa, verde y beige',
      'Material: acero inoxidable',
      'Material de la correa de reloj: piel sintetica',
      'Presentación: caja de carton',
      'Estilo: elegante y moderno'
    ];
  } else if (producto.id === 2) {
    caracteristicas = [
      'Cantidad: 15 anillos',
      'Color: dorado',
      'Material: aleación',
      'Estilo: moderno, combinable',
      'Tallas variadas'
    ];
  } else if (producto.id === 3) {
    caracteristicas = [
      'Tipo: lámpara LED para escribir',
      'Modelos: redondo y rectangular',
      'Luz cálida',
      'Material: plástico ABS',
      'Incluye: 1 marcador, hoja acrílica, base USB',
      'Función: escribir y borrar fácilmente',
      'Retire la capa protectora para empezar a escribir'
    ];
  } else if (producto.id === 4) {
    caracteristicas = [
      'Luz LED cálida',
      'Disponible en dos medidas: 5m y 10m',
      'Precio 5m: Bs 35',
      'Precio 10m: Bs 60',
      'Colores de cinta: dorado',
      'Ideal para decoración navideña',
      'Material: tela y LED',
      'Funciona con pilas AA'
    ];
  }
  // Genera el contenido completo del modal
  let preciosHtml = '';
  if (producto.id === 4 && producto.precios) {
    preciosHtml = `<div style='margin-bottom:12px;'>
      <span style='font-size:1.1em;color:#a67c52;font-weight:bold;background:#f7f1e7;border-radius:12px;padding:8px 18px;margin-right:12px;'>5m: Bs 35</span>
      <span style='font-size:1.1em;color:#a67c52;font-weight:bold;background:#f7f1e7;border-radius:12px;padding:8px 18px;'>10m: Bs 60</span>
    </div>`;
  }
  modal.innerHTML = `
    <div class='product-modal-content product-modal-full' style='display:flex;flex-direction:column;justify-content:center;min-height:90vh;padding-top:40px;position:relative;'>
      <span class='product-modal-close' style='position:absolute;top:24px;right:32px;font-size:1.5em;cursor:pointer;'>&times;</span>
      <h2 id='product-modal-title' style='margin:0 0 24px 0;font-size:2em;text-align:center;'>${producto.nombre}</h2>
      <div style='display:flex;gap:40px;align-items:center;justify-content:center;'>
        <div style='min-width:260px;max-width:320px;display:flex;flex-direction:column;align-items:center;'>
          <div class='product-modal-slider'>
            <button class='slider-btn slider-prev'>&lt;</button>
            <div class='slider-images'></div>
            <button class='slider-btn slider-next'>&gt;</button>
          </div>
        </div>
        <div style='flex:1;max-width:520px;display:flex;flex-direction:column;align-items:flex-start;'>
          <p class='product-modal-desc' style='margin-bottom:16px;margin-top:8px;font-size:1.08em;'>${producto.descripcion}</p>
          ${preciosHtml}
          <div style='display:flex;align-items:flex-start;gap:24px;'>
            <div>
              <strong style='display:block;font-size:1.08em;margin-bottom:8px;'>Características:</strong>
              <ul class='product-modal-features' style='list-style:none;padding-left:0;text-align:left;'>
                ${caracteristicas.map(f => `<li style='margin:8px 0;font-size:1em;display:flex;align-items:center;background:#f7f1e7;border-radius:12px;padding:8px 18px;'><span style='color:#a67c52;font-size:1.2em;margin-right:10px;'>✓</span><span>${f}</span></li>`).join('')}
              </ul>
            </div>
            <span class='product-modal-price' style='font-size:1.2em;font-weight:bold;color:#a67c52;background:#f7f1e7;border-radius:16px;padding:18px 28px;display:inline-block;margin-top:32px;'>${producto.id === 4 ? '' : 'Bs ' + producto.precio}</span>
          </div>
        </div>
      </div>
      <div style='display:flex;justify-content:center;align-items:center;margin-top:32px;gap:18px;'>
        <button id='product-modal-buy' class='btn-add-cart' style='width:200px;'>
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 18c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm10 0c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm-12.83-2l1.72-7h13.22l1.72 7H5.17zM21 6H7.42l-1.1-2.21A1.003 1.003 0 0 0 5.42 3H2v2h2l3.6 7.59-1.35 2.44C5.16 15.53 5 16.26 5 17c0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.3.12-.47 0-.55-.45-1-1-1z"/></svg>
          Comprar por WhatsApp
        </button>
        <button id='product-modal-addcart' class='btn-add-cart' style='width:200px;'>
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 18c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm10 0c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm-12.83-2l1.72-7h13.22l1.72 7H5.17zM21 6H7.42l-1.1-2.21A1.003 1.003 0 0 0 5.42 3H2v2h2l3.6 7.59-1.35 2.44C5.16 15.53 5 16.26 5 17c0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.3.12-.47 0-.55-.45-1-1-1z"/></svg>
          Agregar al carrito
        </button>
        <button id='modal-back-home' class='btn-back-home' style='background:#e7cfa7;color:#6d4c2f;width:200px;'>Volver al inicio</button>
      </div>
    </div>
  `;
  // Botón volver al inicio
  const backHomeBtn = modal.querySelector('#modal-back-home');
  if (backHomeBtn) {
    backHomeBtn.onclick = function() {
      modal.style.display = 'none';
      document.body.style.overflow = '';
      stopAutoSlide();
      document.getElementById('inicio').scrollIntoView({behavior: 'smooth'});
    };
  }
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  // Slider
  let currentImg = 0;
  const images = producto.imagenes;
  const modalContent = modal.querySelector('.product-modal-content');
  const sliderImages = modalContent.querySelector('.slider-images');
  function renderSlider() {
    sliderImages.innerHTML = `<img src='${getImagePath(images[currentImg])}' alt='${producto.nombre}' class='product-img' style='${grande ? "width:260px;height:260px;max-width:100%;" : ""}'>`;
  }
  renderSlider();
  let autoSlideInterval;
  function startAutoSlide() {
    if (images.length > 1) {
      autoSlideInterval = setInterval(() => {
        currentImg = (currentImg + 1) % images.length;
        renderSlider();
      }, 2500);
    }
  }
  function stopAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
  }
  startAutoSlide();
  // Slider manual
  modalContent.querySelector('.slider-prev').onclick = function(e) {
    e.stopPropagation();
    currentImg = (currentImg - 1 + images.length) % images.length;
    renderSlider();
  };
  modalContent.querySelector('.slider-next').onclick = function(e) {
    e.stopPropagation();
    currentImg = (currentImg + 1) % images.length;
    renderSlider();
  };
  // Cerrar modal correctamente
  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
    stopAutoSlide();
  }
  modalContent.querySelector('.product-modal-close').onclick = closeModal;
  // Cerrar al hacer click fuera del contenido
  modal.onclick = function(e) {
    if (e.target === modal) closeModal();
  };
  // Botón de compra WhatsApp
  const productModalBuyBtn = modalContent.querySelector('#product-modal-buy');
  if (productModalBuyBtn) {
    productModalBuyBtn.onclick = function() {
      window.open(`https://wa.me/59177793215?text=Hola!%20Quiero%20comprar%20${encodeURIComponent(producto.nombre)}%20de%20SyE%20Importaciones`);
    };
  }
  // Botón agregar al carrito desde modal
  const productModalAddCartBtn = modalContent.querySelector('#product-modal-addcart');
  if (productModalAddCartBtn) {
    productModalAddCartBtn.onclick = function() {
      addToCart(producto.id);
      closeModal();
    };
  }
}

function addToCart(id) {
  const prod = productos.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ ...prod, qty: 1 });
  }
  updateCartBtn();
}

function updateCartBtn() {
  const btn = document.getElementById('cart-btn');
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  btn.innerHTML = `<img src='https://img.icons8.com/ios-filled/28/ffffff/shopping-cart.png' alt='Carrito' style='vertical-align:middle;'>${totalQty > 0 ? ' <span style="font-size:1rem;">(' + totalQty + ')</span>' : ''}`;
}

function showCart() {
const modal = document.getElementById('cart-modal');
modal.classList.add('active');
renderCartItems();
}

function hideCart() {
document.getElementById('cart-modal').classList.remove('active');
}

function renderCartItems() {
  const itemsDiv = document.getElementById('cart-items');
  itemsDiv.innerHTML = '';
  if (cart.length === 0) {
    itemsDiv.innerHTML = '<p>El carrito está vacío.</p>';
    document.getElementById('cart-total').innerText = '';
    return;
  }
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span>${item.nombre} x${item.qty}</span>
      <span>Bs ${item.precio * item.qty}</span>
      <button class="btn-remove-cart" onclick="removeFromCart(${item.id})">
        <img src='https://img.icons8.com/ios-filled/20/ffffff/delete-sign.png' alt='Eliminar' style='vertical-align:middle;'>
      </button>
    `;
    itemsDiv.appendChild(div);
  });
  const total = cart.reduce((sum, item) => sum + item.precio * item.qty, 0);
  document.getElementById('cart-total').innerText = `Total: Bs ${total}`;
}

function removeFromCart(id) {
const idx = cart.findIndex(i => i.id === id);
if (idx > -1) {
    cart.splice(idx, 1);
    renderCartItems();
    updateCartBtn();
}
}

function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, item) => sum + item.precio * item.qty, 0);
  const msg = encodeURIComponent(`¡Hola! Quiero comprar estos productos:\n${cart.map(i => i.nombre + ' x' + i.qty).join(', ')}\nTotal: Bs ${total}`);
  window.open(`https://wa.me/59177793215?text=${msg}`);
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartBtn();
  document.getElementById('cart-btn').onclick = showCart;
  document.getElementById('cart-close').onclick = hideCart;
  document.getElementById('cart-checkout').onclick = checkout;
  document.getElementById('whatsapp-btn').onclick = () => {
    window.open('https://wa.me/59177793215?text=¡Hola!%20Quiero%20consultar%20sobre%20productos%20SyE%20Importaciones');
  };
  // Buscador de productos
  const searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.onsubmit = function(e) {
      e.preventDefault();
      const val = document.getElementById('search-input').value.trim().toLowerCase();
      if (!val) return;
      const prod = productos.find(p => p.nombre.toLowerCase().includes(val));
      if (prod) {
        showProductDetails(prod.id, true);
      } else {
        alert('Producto no encontrado');
      }
    };
  }
});