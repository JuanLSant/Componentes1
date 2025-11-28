// script.js
document.addEventListener("DOMContentLoaded", () => {
  const containerWrapper = document.getElementById("containers");

  const titulosContenedores = [
    "Card",
    "Carousel",
    "Vertical Carousel",
    "Diagonal Carousel",
    "3D Carousel",
    "Card swap",
    "Bento Grid",
    "Masonry Grid",
    "Modal",
    "Pecera"
  ];

  const contenidos = [
    // Contenedor 1  https://i.pinimg.com/736x/7f/08/6c/7f086c61f5a7cf6f0c71f8f15c0a54dc.jpg
    { 
      izquierda: `<div class="card">
        <img src="carta.jpg" alt="hover" >
    </div>`,
      slides: [
        "Este componente sirve para mostrar imágenes en nuestra página web, pero en un formato estilo carta. En específico, tiene una animación que la hace parecer una carta Pokémon.",
        `Crea una tarjeta de estilo carta de juego (como una carta de Magic o Pokémon) con un efecto holográfico realista solo con HTML y CSS puro.
        Quiero que:
        ✨ La carta tenga una imagen de fondo (usa como ejemplo src="carta.jpg")
        ✨ Tenga un efecto de brillo holográfico que se mueva lentamente todo el tiempo (como si fuera foil o refractaria)
        ✨ Que el brillo sea un gradiente lineal que se desplace y cambie de intensidad con una animación infinita
        ✨ Que la carta se incline y gire suavemente en 3D siguiendo una animación @keyframes (rotateX, rotateY y un poco rotateZ)
        ✨ Al hacer hover la animación se detenga y aparezca un brillo más fuerte y centrado
        ✨ Usa pseudo-elementos ::before y/o ::after para el efecto de brillo
        ✨ Usa dos colores personalizados en variables CSS (--color1 y --color2) para el gradiente holográfico (ejemplo rosa claro y azul claro)
        ✨ La carta debe tener sombras suaves con esos mismos colores en las esquinas
        ✨ Todo debe ser responsive (usa vw para el tamaño)`,
        `<a href="https://onecompiler.com/html/445y3wnp9" class="link-button">Ver Código</a>`
      ]
    },

    // Contenedor 2
    {
      izquierda: `<div class="carousel_C">
    <div class="carousel-inner_C">
      <div class="carousel-item_C">
        <img src="https://i.pinimg.com/736x/c1/79/89/c17989c850d1695faa4de32a48d74b62.jpg">
      </div>
      <div class="carousel-item_C">
        <img src="https://i.pinimg.com/736x/fd/93/27/fd93270ff4d14f5a46d1281e118f9a94.jpg">
      </div>
      <div class="carousel-item_C">
        <img src="https://i.pinimg.com/1200x/b4/a8/69/b4a8695d4caf7abc5a6dcd7e344cb007.jpg">
      </div>
      <div class="carousel-item_C">
        <img src="https://i.pinimg.com/1200x/a3/0f/45/a30f4550bccfc8ee805e1730a4839336.jpg">
      </div>
      <div class="carousel-item_C">
        <img src="https://i.pinimg.com/736x/b0/42/73/b0427360d84025dca9f0a995611874db.jpg">
      </div>
    </div>
  </div>`,
      slides: [
        "Componente que muestra varias imágenes o contenidos una tras otra en el mismo espacio. En este caso de manera horizontal. ",
        `créame un carrusel moderno y minimalista, ✨usando HTML y CSS , que sea para 5 imágenes, ✨que se mueva en automático y que no se vean los botones, ✨de preferencia que solo se vea 1 imagen a la vez, ✨las imágenes que estén redondeadas`,
        `<a href="https://onecompiler.com/html/445ydcc73" class="link-button">Ver Código</a>`
      ]
    },

    // Contenedor 3
    {
      izquierda: `<div class="carouselV_C">
    <div class="carousel-innerV_C">
      <div class="carousel-itemV_C">
        <img src="https://i.pinimg.com/736x/f4/a8/c7/f4a8c70ddd212745250597f5bedc098c.jpg">
      </div>
      <div class="carousel-itemV_C">
        <img src="https://i.pinimg.com/736x/db/7a/da/db7adae46e8f1afa00bdbd371d5f9e88.jpg">
      </div>
      <div class="carousel-itemV_C">
        <img src="https://i.pinimg.com/736x/0a/bd/79/0abd79380ec65bbd6e8df8e9b77b5b89.jpg">
      </div>
      <div class="carousel-itemV_C">
        <img src="https://i.pinimg.com/1200x/9d/a1/d3/9da1d3774a40d70f3a1d2aef2e007a5c.jpg">
      </div>
      <div class="carousel-itemV_C">
        <img src="https://i.pinimg.com/1200x/b1/9b/9e/b19b9e152dd9b1324f10c769a42cd10a.jpg">
      </div>
    </div>
  </div>`,
      slides: [
        "Componente que muestra varias imágenes o contenidos una tras otra en el mismo espacio. En este caso de manera Vertical.",
        `Créame un carrusel moderno y minimalista en vertical, ✨usando HTML y CSS , que sea para 5 imágenes, ✨que se mueva en automático y que no se vean los botones, ✨que se vean todas las imagen a la vez pero enfocando solo 1 a la vez, ✨las imágenes que estén redondeadas`,
        `<a href="https://onecompiler.com/html/445ygb8wf" class="link-button">Ver Código</a>`
      ]
    },

    // Contenedor 4
    {
      izquierda: `<h2>Hero Section Futurista</h2><p>Con partículas y scroll parallax</p>`,
      slides: [
        "Hero con título animado, fondo de partículas y efecto parallax.",
        "Prompt: 'Hero section cyberpunk con partículas flotantes y scroll parallax'",
        `<a href="#" class="link-button">Ver Código</a>`
      ]
    },

    // Contenedor 5
    {
      izquierda: `<h2>Hero Section Futurista</h2><p>Con partículas y scroll parallax</p>`,
      slides: [
        "Hero con título animado, fondo de partículas y efecto parallax.",
        "Prompt: 'Hero section cyberpunk con partículas flotantes y scroll parallax'",
        `<a href="#" class="link-button">Ver Código</a>`
      ]
    },

    // Contenedor 6
    {
      izquierda: `<div class="card-swap_swp">
    <div class="card_swp active_swp">
      <img src="https://i.pinimg.com/736x/7a/b6/18/7ab618ad0b8c0cf675c130e2bddbb068.jpg">
    </div>
    <div class="card_swp">
      <img src="https://i.pinimg.com/1200x/cd/50/08/cd50086a83f02f29e8406b8ad96acff1.jpg">
    </div>
    <div class="card_swp">
      <img src="https://i.pinimg.com/1200x/33/df/77/33df77261adadc494091fae3a3165c93.jpg">
    </div>
    <div class="card_swp">
      <img src="https://i.pinimg.com/1200x/41/4f/fc/414ffc1b535ec7187c330702a81ccbb9.jpg">
    </div>
    <div class="card_swp">
      <img src="https://i.pinimg.com/1200x/74/30/40/743040d028e566cf9326afa6da41a0ee.jpg">
    </div>
  </div>`,
      slides: [
        "Sirve para mostrar una sola imagen a la vez imitando el barajear cartas.",
        `generame usando html, css y js un efecto de card swap para 5 imagenes, ✨que sea minimalista moderno y con esquinas redondeadas, ✨con un efecto de cambio de carta sutil pero bonito, ✨ que sea para imagenes en vertical`,
        `<a href="https://onecompiler.com/html/445ygz2a2" class="link-button">Ver Código</a>`
      ]
    },
    // Contenedor 7
    {
      izquierda: `<div class="bento-container">
    <div class="bento-item item1">
      <img src="https://i.pinimg.com/1200x/32/0b/e7/320be7c3345aa17490affa6d446a9141.jpg">
      <div class="overlay">Alpes al amanecer</div>
    </div>

    <div class="bento-item item2">
      <img src="https://i.pinimg.com/1200x/77/cb/04/77cb041d7e3be04271e0fa9605070983.jpg">
      <div class="overlay">Bosque en niebla</div>
    </div>

    <div class="bento-item item3">
      <img src="https://i.pinimg.com/736x/cf/6f/0c/cf6f0c41f0c05c8d44dc67d649ce2bc3.jpg">
      <div class="overlay">Reflejo perfecto</div>
    </div>

    <div class="bento-item item4">
      <img src="https://i.pinimg.com/736x/8a/fd/d8/8afdd88e6bc2e9eabd9a4f639d463c31.jpg">
      <div class="overlay">Paraíso tropical</div>
    </div>

    <div class="bento-item item5">
      <img src="https://i.pinimg.com/1200x/75/e9/6e/75e96ec3b4372a0e85a9803a92841580.jpg">
      <div class="overlay">Atardecer dorado</div>
    </div>

    <div class="bento-item item6">
      <img src="https://i.pinimg.com/1200x/2c/df/6e/2cdf6e1f8b2737e9badceaaae1fb04a8.jpg">
      <div class="overlay">Auroras boreales</div>
    </div>
  </div>`,
      slides: [
        "cuadrícula asimétrica tipo “caja bento” (rectángulos de distintos tamaños y proporciones).Sirve para mostrar contenido variado (imágenes, textos, tarjetas, estadísticas) de forma visualmente atractiva, moderna y organizada, sin filas/columnas rígidas. Muy usado en landing pages y dashboards actuales.",
        `Crea una captura de pantalla completa de una página web moderna con un bento grid de fotos, estilo portfolio creativo 2025, fondo negro oscuro #0f0f0f, título grande centrado con texto degradado multicolor arcoíris (rosa-naranja-amarillo-cyan-magenta), tipografía bold sans-serif.

El bento grid de 4 columnas en desktop con estas proporciones exactas:
✨ Primer bloque grande 2×2 columnas
✨ Segundo bloque horizontal 2×1
✨ Tercer bloque vertical 1×2 al lado del primero
✨ Cuarto bloque pequeño 1×1
✨ Quinto bloque grande 2×2
✨ Sexto bloque muy ancho 3×1
✨ Séptimo bloque vertical 1×2

✨ Cada celda es una foto rectangular con bordes redondeados 20px, sombra suave negra, leve efecto hover levantándose y zoom sutil en la imagen, overlay degradado negro en la parte inferior con título blanco en cada foto.

✨ Estilo visual muy limpio, minimalista, elegante, dark mode, mucho espacio negativo, gap de 20px entre celdas, diseño asimétrico tipo bento japonés pero moderno y premium.

✨ Vista completa de la página desde arriba hasta abajo, sin scroll visible, iluminación cinematográfica, ultra detallado, 8k, --ar 16:9 --stylize 250 --v 6`,
        `<a href="https://onecompiler.com/html/445y4pu4u" class="link-button">Ver Código</a>`
      ]
    },
    // Contenedor 8
    {
      izquierda: `<div class="masonry-grid">
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/0f/17/03/0f17032860be835a15a0eea0bea510b5.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/3b/0d/f0/3b0df01a9cb1608ff4b3a11101902525.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/86/8d/7a/868d7a816b5bb476705ca6152fc8ff37.jpg" >
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/4f/3c/92/4f3c92ac72c9f09c5b30f3a8ee07ccf7.jpg" >
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/d6/b4/36/d6b4362dac5c6a6e6df05da268f5b628.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/fe/12/5a/fe125a2ec334727bad790b84862916ae.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/e9/6e/3f/e96e3f8ab18d642c40ba262c70cc0d5b.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/93/36/d7/9336d74cd1d588a7c98347c2e2b423d0.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/f0/c4/f3/f0c4f38a7e45b0dfb7ce506d5c7c28d9.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/736x/cd/0f/db/cd0fdbe73fdb2c125c26c3de57197ffa.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/1200x/17/12/78/17127888a24d0b85aeca738ec6d3bff9.jpg" >
      
    </div>
    <div class="masonry-item">
      <img src="https://i.pinimg.com/1200x/c7/1a/42/c71a42a867f168d46ef5a609ed0f7882.jpg" >
      
    </div>
  </div>`,
      slides: [
        "Una cuadrícula donde las tarjetas se colocan como ladrillos, una encima de otra en columnas verticales, ocupando el espacio vacío de arriba sin dejar huecos (como en Pinterest)",
        `Crea un componente masonry grid ✨estilo pinterest ✨que muestre 10 imagenes y ✨ocupe el 100% de ancho de la pantalla y el 100% de alto`,
        `<a href="https://onecompiler.com/html/445ya644f" class="link-button">Ver Código</a>`
      ]
    },
    // Contenedor 9
    {
      izquierda: `<!-- Botón que abre el modal -->
  <button class="open-modal-btn">Abrir Modal</button>

  <!-- Modal -->
  <div class="modal" id="imageModal">
    <span class="close-btn" id="closeBtn">×</span>
    
    <div class="modal-title">Galería con Scroll Vertical</div>

    <div class="modal-content">
      <img class="modal-img" src="https://cdnb.artstation.com/p/assets/images/images/063/353/841/large/occassionally-human-main1080.jpg?1685358807">
      <img class="modal-img" src="https://cdna.artstation.com/p/assets/images/images/008/528/822/large/sylvain-sarrailh-minecraftmusical.jpg?1513333979">
      <img class="modal-img" src="https://cdnb.artstation.com/p/assets/images/images/045/612/719/large/kcjones-i-always-come-back.jpg?1643133443">
      <img class="modal-img" src="https://cdna.artstation.com/p/assets/images/images/010/658/582/large/olivier-bisson-smash-poster.jpg?1525549010">
      <img class="modal-img" src="https://cdna.artstation.com/p/assets/images/images/050/268/452/large/pro100ker-thumb-final-withsignature.jpg?1654466010">
      <img class="modal-img" src="https://cdnb.artstation.com/p/assets/images/images/005/708/643/4k/jorge-gonzalez-dino-chase-full1.jpg?1493177197">
      <img class="modal-img" src="https://cdna.artstation.com/p/assets/images/images/090/085/838/large/jiunn-kuo-huntrix-2.jpg?1752840535">
    </div>
  </div>`,
      slides: [
        "Ventana emergente que aparece encima del contenido y bloquea la interacción con la página hasta que se cierre. Sirve para enfocar la atención del usuario",
        `Crea una captura de pantalla completa y realista de una página web moderna y elegante con las siguientes características exactas:

✨ Fondo degradado vibrante de azul violeta a morado intenso (estilo gradient 135deg, colores #667eea a #764ba2)
✨ En el centro exacto de la pantalla, un botón grande, moderno y translúcido con borde blanco grueso, texto blanco "Abrir Galería Vertical", esquinas muy redondeadas (border-radius 50px), efecto glassmorphism con backdrop-blur, sombra suave, flotando sobre el fondo degradado
✨ Cuando se hace clic en el botón, aparece un modal fullscreen oscuro (fondo negro con 95% de opacidad)
✨ El modal tiene scroll vertical activado y muestra una galería vertical de 10 fotografías grandes de paisajes naturales impresionantes (playas, montañas, amaneceres, bosques, océanos)
✨ Cada imagen tiene bordes redondeados (20px), sombra profunda, y un leve efecto hover de escala
✨ En la parte superior derecha del modal hay una "X" grande blanca para cerrar
✨ Título centrado en blanco que dice "Galería con Scroll Vertical" con sombra de texto
✨ Diseño limpio, minimalista, premium, muy estético, estilo 2025, alta calidad, iluminación cinematográfica, render ultra realista como si fuera una captura real de navegador en pantalla completa, sin bordes de ventana visibles, 4K`,
        `<a href="https://onecompiler.com/html/445yaez56" class="link-button">Ver Código</a>`
      ]
    },
    // Contenedor 10
    {
      izquierda: ` <button class="open-modal-btn">Play Game - Pecera Interactiva</button>

    <!-- Modal de la Pecera -->
    <div class="modal-pecera" id="peceraModal">
      <span class="close-btn" id="closePeceraBtn">×</span>
      
      <div class="modal-title"></div>
      
      <div class="ui">
        <h1>Pecera</h1>
        <p class="hint">Toca / haz click en un pez para pescarlo · Click en el agua para burbujas</p>
      </div>

      <div id="tank" class="tank" tabindex="0"></div>
    </div>`,
      slides: [
        "Juego interactivo de pesca hecho con:  HTML , CSS Y JS",
        `Genera una pecera interactiva en HTML + CSS + JS puro (sin frameworks) con:
✨ Fondo azul profundo y efecto cristal
✨ Plantas que se balancean
✨ 6-8 peces emoji que nadan en ambas direcciones, cambian de altura y tamaño aleatoriamente
✨ Al click en un pez: aparecen burbujas + baja un anzuelo desde arriba + lo pesca y lo saca de la pantalla
✨ Al click en el agua: salen burbujas desde ese punto
✨ Burbujas realistas que suben, se encogen y se desvanecen
✨ Todo responsive y con título + hint
Haz que quede lo más bonito y pulido posible.`,
        `<a href="https://onecompiler.com/html/445ssnvfb" class="link-button">Ver Código</a>`
      ]
    },
  ];

  const slideClasses = ['component', 'prompt', 'C_html', 'C_css', 'C_js'];
  const displayNames = ['component', 'prompt', 'Code', 'css', 'js'];

  contenidos.forEach((data, index) => {
    const containerNum = index + 1;

    if (containerNum === 4 || containerNum === 5) {
    return; 
  }

    const titulo = titulosContenedores[index] || `Componente ${containerNum}`;

    
    const tituloDiv = document.createElement("div");
    tituloDiv.className = "contenedor-titulo_T";
    tituloDiv.innerHTML = `<h1 class="texto-reveal_T">${titulo}</h1>`;

    
    const container = document.createElement("div");
    container.className = "container";
    container.id = `container-${containerNum}`;

    container.innerHTML = `
      <div class="vertical-top">
        <nav class="breadcrumbs">
          <span class="breadcrumb-number">1</span>
          <span class="breadcrumb-name">${displayNames[0]}</span>
        </nav>
      </div>

      <div class="vertical-bottom">
        <div class="bottom-left carta">
          <div class="user-content">${data.izquierda}</div>
        </div>

        <div class="bottom-right">
          <div class="carousel">
            <div class="carousel-buttons">
              <button class="prevBtn">&lt;</button>
              <button class="nextBtn">&gt;</button>
            </div>
            <div class="carousel-inner">
              ${data.slides.map((texto, i) => `
                <div class="carousel-item ${slideClasses[i]}">
                  <div class="slide-content">${texto}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    containerWrapper.appendChild(tituloDiv);
    containerWrapper.appendChild(container);

    
       if (containerNum === 6) {  
  initializeswap(container);
}
    if (containerNum === 9) {
      initializeModal(container);
    }
    if (containerNum === 10) {  
  initializePecera(container);
}
initCarousel(container);
  });


  
  function initCarousel(container) {
    const inner = container.querySelector(".carousel-inner");
    const prev = container.querySelector(".prevBtn");
    const next = container.querySelector(".nextBtn");
    const num = container.querySelector(".breadcrumb-number");
    const name = container.querySelector(".breadcrumb-name");
    const items = container.querySelectorAll(".carousel-item");

    let index = 0;

    const update = () => {
      inner.style.transform = `translateX(-${index * 20}%)`;
      num.textContent = index + 1;

      const className = items[index].classList[1];
      const display = className.startsWith("C_") ? className.slice(2) : className;
      name.textContent = display;
    };

    prev.addEventListener("click", () => {
      index = (index - 1 + items.length) % items.length;
      update();
    });

    next.addEventListener("click", () => {
      index = (index + 1) % items.length;
      update();
    });

    update();
  }

  
  function initializeModal(container) {
    const modal = container.querySelector('#imageModal');
    const openBtn = container.querySelector('.open-modal-btn');
    const closeBtn = container.querySelector('#closeBtn');

    if (!modal || !openBtn || !closeBtn) {
      console.error("Error: No se encontraron los elementos del modal en el contenedor 9");
      return;
    }

    
    openBtn.addEventListener('click', () => {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });

    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }
  function initializeswap(container){
    const cards = document.querySelectorAll('.card_swp');
    let current = 0;
    let interval = null;

    function nextCard() {
      cards[current].classList.remove('active_swp');
      current = (current + 1) % cards.length;
      cards[current].classList.add('active_swp');
    }

    function startAuto() {
      interval = setInterval(nextCard, 3800);
    }

    function stopAuto() {
      clearInterval(interval);
    }

    
    startAuto();

    
    document.querySelector('.card-swap_swp').addEventListener('mouseenter', stopAuto);
    document.querySelector('.card-swap_swp').addEventListener('mouseleave', startAuto);
  }

 function initializePecera(container) {
  const modal = container.querySelector('#peceraModal');
  const openBtn = container.querySelector('.open-modal-btn');
  const closeBtn = container.querySelector('#closePeceraBtn');
  const tank = container.querySelector('#tank');

  if (!modal || !openBtn || !closeBtn || !tank) {
    console.error("Error: Elementos de la pecera no encontrados");
    return;
  }


  openBtn.addEventListener('click', () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

 
    setTimeout(() => {
      startPeceraGame(tank);  
    }, 300); 
  });

  
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    tank.innerHTML = '';
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}


function startPeceraGame(TANK) {
  const FISH_COUNT = 6;
  const FISH_EMOJIS = ['🐠','🐟','🐡','🐬','🐳','🦈'];

  
  for (let i = 0; i < 5; i++) {
    const p = document.createElement('div');
    p.className = 'plant';
    p.style.left = (30 + i * 130 + Math.random() * 40) + 'px';
    p.style.height = (60 + Math.random() * 60) + 'px';
    p.style.animationDelay = (Math.random() * 2) + 's';
    TANK.appendChild(p);
  }

  
  function makeHook() {
    const h = document.createElement('div');
    h.className = 'hook';
    const line = document.createElement('div');
    line.className = 'line';
    const head = document.createElement('div');
    head.className = 'head';
    h.appendChild(line);
    h.appendChild(head);
    h.style.top = '-160px';
    return h;
  }

  function delay(ms) { return new Promise(res => setTimeout(res, ms)); }

  function animateTop(el, toPx, duration = 600) {
    return new Promise(res => {
      el.style.transition = `top ${duration}ms cubic-bezier(.2,.8,.2,1)`;
      void el.offsetWidth;
      el.style.top = toPx;
      const handler = (e) => {
        if (e.propertyName === 'top') {
          el.removeEventListener('transitionend', handler);
          res();
        }
      };
      el.addEventListener('transitionend', handler);
      setTimeout(res, duration + 60);
    });
  }

  
  async function fishCaught(fish) {
    if (fish._caught) return;
    fish._caught = true;

    const rectF = fish.getBoundingClientRect();
    const tankRect = TANK.getBoundingClientRect();
    spawnBubbles(rectF.left + rectF.width/2 - tankRect.left, rectF.top + rectF.height/2 - tankRect.top, 6);

    fish.style.animationPlayState = 'paused';
    fish.style.pointerEvents = 'none';

    const fishRect = fish.getBoundingClientRect();
    const cx = fishRect.left + fishRect.width/2 - tankRect.left;
    const targetY = fishRect.top + fishRect.height/2 - tankRect.top + 6;

    const hook = makeHook();
    const hookWidth = 28;
    hook.style.left = (cx - hookWidth/2) + 'px';
    TANK.appendChild(hook);

    await delay(80);
    await animateTop(hook, targetY + 'px', 520);

    const fishLeftAbs = fishRect.left - tankRect.left;
    const fishTopAbs = fishRect.top - tankRect.top;
    fish.style.position = 'absolute';
    fish.style.left = fishLeftAbs + 'px';
    fish.style.top = fishTopAbs + 'px';

    await delay(160);

    const pullDuration = 900;
    const finalHookTop = -120;
    animateTop(hook, finalHookTop + 'px', pullDuration);

    const finalFishTop = - (fishRect.height + 40);
    const finalFishLeft = cx - fishRect.width/2;
    fish.style.transition = `top ${pullDuration}ms cubic-bezier(.2,.8,.2,1), left ${pullDuration}ms, transform 300ms`;
    fish.style.left = finalFishLeft + 'px';
    fish.style.top = finalFishTop + 'px';
    fish.style.transform = 'rotate(-8deg)';

    await delay(pullDuration + 80);
    fish.remove();
    hook.remove();
  }

  
  function spawnFish(i) {
    const fish = document.createElement('div');
    fish.className = 'fish';
    fish.textContent = FISH_EMOJIS[i % FISH_EMOJIS.length];

    const top = 8 + Math.random() * (TANK.clientHeight - 80);
    fish.style.top = top + 'px';

    const scale = 0.8 + Math.random() * 0.9;
    fish.style.fontSize = Math.round(28 * scale) + 'px';

    const dir = Math.random() < 0.5 ? 'R' : 'L';
    const dur = 6 + Math.random() * 8;
    const delayAnim = Math.random() * -dur;

    if (dir === 'R') {
      fish.style.left = '-15%';
      fish.style.animation = `swimR ${dur}s linear ${delayAnim}s infinite, bob 0.9s ease-in-out ${Math.random()*0.8}s infinite`;
    } else {
      fish.style.left = '115%';
      fish.style.transform = 'scaleX(-1)';
      fish.style.animation = `swimL ${dur}s linear ${delayAnim}s infinite, bob 0.9s ease-in-out ${Math.random()*0.8}s infinite`;
    }

    fish.addEventListener('animationiteration', () => {
      if (fish._caught) return;
      const newTop = 8 + Math.random() * (TANK.clientHeight - 80);
      fish.style.top = newTop + 'px';
    });

    fish.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      fishCaught(fish);
    });

    TANK.appendChild(fish);
  }

  
  function spawnBubbles(x, y, count = 6) {
    for (let i = 0; i < count; i++) {
      const b = document.createElement('div');
      const sizeClass = Math.random() < 0.6 ? 'medium' : (Math.random() < 0.5 ? 'small' : 'large');
      b.className = 'bubble ' + sizeClass;
      const jitterX = (Math.random() - 0.5) * 36;
      b.style.left = (x + jitterX) + 'px';
      b.style.top = (y + (Math.random() * 8 - 6)) + 'px';
      const d = 1.2 + Math.random() * 1.6;
      b.style.setProperty('--dur', d + 's');
      const drift = (Math.random() - 0.5) * 60;
      TANK.appendChild(b);

      const anim = b.animate([
        { transform: 'translateY(0) translateX(0)', opacity: 1 },
        { transform: `translateY(-${120 + Math.random()*140}px) translateX(${drift}px)`, opacity: 0 }
      ], {
        duration: d * 1000,
        easing: 'cubic-bezier(.2,.8,.2,1)'
      });
      anim.onfinish = () => b.remove();
    }
  }

  
  for (let i = 0; i < FISH_COUNT; i++) spawnFish(i);

  
  TANK.addEventListener('pointerdown', (ev) => {
    if (ev.target.closest('.fish')) return;
    const rect = TANK.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    spawnBubbles(x, y, 8);
  });
}

  const elementos = document.querySelectorAll('.texto-reveal_T');

  const opciones = {
    threshold: 0.6,
    rootMargin: "0px 0px -80px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible_T');
      } else {
        entry.target.classList.remove('visible_T');
      }
    });
  }, opciones);

  elementos.forEach(el => observer.observe(el));
});