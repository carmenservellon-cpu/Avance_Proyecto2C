const viewRoot = document.getElementById("viewRoot");
const backBtn = document.getElementById("backBtn");
const screenTag = document.getElementById("screenTag");

const routes = [
  "splash",
  "login",
  "register",
  "forgot",
  "home",
  "profile",
  "collections",
  "chatlist",
  "chatroom",
  "settings",
  "notifications",
  "createpost",
  "postview",
  "editpost"
];

let recipeDraft = {
  title: "",
  description: "",
  time: "",
  vegan: false,
  anonymous: true,
  ingredients: "",
  image: "img/horno.jpg"
};

let publishedRecipe = {
  title: "Pollo al horno",
  description: "Una receta deliciosa y casera para compartir en familia.",
  time: "45 min",
  vegan: false,
  ingredients: "Pasta, pollo, salsa, queso",
  image: "img/horno.jpg",
  author: "Juan Turcios",
  views: 0
};

function getRoute() {
  const raw = (location.hash || "#splash").replace("#", "").trim();
  return routes.includes(raw) ? raw : "splash";
}

function setTag(route) {
  const map = {
    splash: "SPLASH",
    login: "Login",
    register: "Registrarse",
    forgot: "Restaurar",
    home: "Home",
    profile: "Perfil",
    collections: "Colecciones",
    chatlist: "Chats",
    chatroom: "Chat",
    settings: "Configuración",
    notifications: "Notificaciones",
    createpost: "Crear",
    postview: "Publicación",
    editpost: "Editar"
  };

  screenTag.textContent = map[route] ?? route.toUpperCase();
}

function showBack(route) {
  const hiddenRoutes = ["login", "register", "forgot", "splash", "createpost", "postview", "editpost"];
  backBtn.style.display = hiddenRoutes.includes(route) ? "none" : "inline-flex";
}

backBtn.addEventListener("click", () => {
  const route = getRoute();

  if (route === "home") {
    location.hash = "#login";
  } else if (
    route === "profile" ||
    route === "collections" ||
    route === "chatlist" ||
    route === "settings" ||
    route === "notifications"
  ) {
    location.hash = "#home";
  } else if (route === "chatroom") {
    location.hash = "#chatlist";
  } else {
    location.hash = "#login";
  }
});

function logoSVG(size = 120) {
  return `
    <img
      src="img/Logo cookia naranja.png"
      alt="Cookia logo"
      style="width:${size}px; height:auto; display:block;"
    />
  `;
}

function googleIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8A6.3 6.3 0 1 1 12 5.7c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.6 3.2 14.5 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4 9.6-9.7 0-.6-.1-1-.2-1.5H12z"/>
    </svg>
  `;
}

function instaIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#C13584" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"/>
      <path fill="#fff" d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7A3 3 0 1 1 15 12a3 3 0 0 1-3 3z"/>
      <circle cx="17.5" cy="6.6" r="1.2" fill="#fff"/>
    </svg>
  `;
}

function fbIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#1877F2" d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.4.7-1.4 1.4v1.7H16l-.4 2.9h-2v7A10 10 0 0 0 22 12z"/>
    </svg>
  `;
}

function socialRow() {
  return `
    <div class="or">o</div>
    <div class="social">
      <button class="social-btn" type="button" aria-label="Google">${googleIcon()}</button>
      <button class="social-btn" type="button" aria-label="Instagram">${instaIcon()}</button>
      <button class="social-btn" type="button" aria-label="Facebook">${fbIcon()}</button>
    </div>
  `;
}

function notificationIconButton() {
  return `
    <button class="notif-top-btn" onclick="location.hash='#notifications'" aria-label="Notificaciones">
      <i class="bi bi-bell-fill"></i>
      <span class="notif-badge"></span>
    </button>
  `;
}

function renderSplash() {
  viewRoot.innerHTML = `
    <div class="splash-frame">
      <div class="center-col center-col--compact splash-content">
        <div class="splash-logo">
          ${logoSVG(200)}
        </div>
    </div>
  `;

  setTimeout(() => {
    if (getRoute() === "splash") {
      location.hash = "#login";
    }
  }, 1800);
}

function renderLogin() {
  viewRoot.innerHTML = `
    <div class="center-col auth-layout">
      <div class="auth-logo-wrap">
        ${logoSVG(72)}
      </div>

      <h1 class="title">Login</h1>

      <form class="form" id="loginForm">
        <input class="field" name="correo" placeholder="Correo" type="email" required />
        <input class="field" name="pass" placeholder="Contrasena" type="password" required />

        <div class="row-links">
          <a class="link" href="#register">Registrarse</a>
          <a class="link" href="#forgot">Olvidé mi contrasena</a>
        </div>

        <button class="btn btn-primary btn-block" type="submit">ENTRAR</button>

        ${socialRow()}

        <p class="note">*Botones sociales solo demo.</p>
      </form>
    </div>
  `;

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    location.hash = "#home";
  });

  viewRoot.querySelectorAll(".social-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      location.hash = "#home";
    });
  });
}

function renderRegister() {
  viewRoot.innerHTML = `
    <div class="center-col auth-layout">
      <div class="auth-logo-wrap">
        ${logoSVG(72)}
      </div>

      <h1 class="title">Registrarse</h1>

      <form class="form" id="registerForm">
        <input class="field" name="nombre" placeholder="Nombre" type="text" required />
        <input class="field" name="usuario" placeholder="Usuario" type="text" required />
        <input class="field" name="correo" placeholder="Correo" type="email" required />
        <input class="field" name="pass" placeholder="Contrasena" type="password" required />
        <input class="field" name="pass2" placeholder="Confirmar contrasena" type="password" required />

        <button class="btn btn-primary btn-block" type="submit">REGISTRARSE</button>

        ${socialRow()}

        <p class="note">Al enviar, vuelve a Login (demo).</p>
      </form>
    </div>
  `;

  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = e.target.pass.value;
    const pass2 = e.target.pass2.value;

    if (pass !== pass2) {
      alert("⚠️ Las contrasenas no coinciden.");
      return;
    }

    alert("Registro presionado (demo).");
    location.hash = "#login";
  });

  viewRoot.querySelectorAll(".social-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Registro social (demo).");
    });
  });
}

function renderForgot() {
  viewRoot.innerHTML = `
    <div class="center-col auth-layout">
      <div class="auth-logo-wrap">
        ${logoSVG(72)}
      </div>

      <h1 class="title title-sm">Restaurar<br/>contrasena</h1>

      <form class="form" id="forgotForm">
        <input class="field" name="correo" placeholder="Correo" type="email" required />

        <div class="code-group">
          <label class="code-group-label">Código de verificación</label>
          <div class="code-row" id="codeRow">
            <input class="code-input" type="text" maxlength="1" minlength="1" aria-label="code1" inputmode="numeric" />
            <input class="code-input" type="text" maxlength="1" minlength="1" aria-label="code2" inputmode="numeric" />
            <input class="code-input" type="text" maxlength="1" minlength="1" aria-label="code3" inputmode="numeric" />
            <input class="code-input" type="text" maxlength="1" minlength="1" aria-label="code4" inputmode="numeric" />
          </div>
        </div>

        <input class="field" name="pass" placeholder="Nueva contrasena" type="password" required />
        <input class="field" name="pass2" placeholder="Confirmar contrasena" type="password" required />

        <button class="btn btn-primary center-btn" type="submit">ACEPTAR</button>
      </form>
    </div>
  `;

  initCodeInputs();

  document.getElementById("forgotForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const pass = e.target.pass.value;
    const pass2 = e.target.pass2.value;
    const codeInputs = [...document.querySelectorAll(".code-input")];
    const code = codeInputs.map((input) => input.value.trim()).join("");

    if (code.length !== 4) {
      alert("Ingresa el código completo de 4 dígitos.");
      return;
    }

    if (pass !== pass2) {
      alert("Las contrasenas no coinciden.");
      return;
    }

    alert("Contrasena actualizada (demo).");
    location.hash = "#login";
  });
}

function renderHome() {
  viewRoot.innerHTML = `
    <div class="home-container">
      <div class="home-header">
        ${notificationIconButton()}

        <div class="header-logo">
          <img src="img/Logo cookia blanco.png" alt="Cookia logo" class="cookie-logo" />
        </div>

        <div class="header-text">
          <button class="header-item active" onclick="location.hash='#home'">Home</button>
          <button class="header-item" onclick="location.hash='#chatlist'">Chats</button>
        </div>
      </div>

      <div class="home-content">
        <div class="greeting">
          <h2>¡Buenas tardes, Juan!</h2>
        </div>

        <div class="search-box">
          <i class="bi bi-search"></i>
          <input type="text" placeholder="¿Que quieres cocinar?" />
        </div>

        <div class="categories-section">
          <h3>Categorías</h3>
          <div class="categories">
            <button class="category-btn active">Vegetariano</button>
            <button class="category-btn">Asiática</button>
            <button class="category-btn">Italiano</button>
            <button class="category-btn">Hindi</button>
            <button class="category-btn">Más</button>
          </div>
        </div>

        <div class="interest-section">
          <h3>Puede interesarte</h3>

          <div class="recipe-card">
            <div class="recipe-info">
              <div class="recipe-avatar">DL</div>
              <div class="recipe-text">
                <h4>Camarones fritos</h4>
                <p>Por: Daniel L</p>
              </div>
            </div>
            <div class="recipe-image">
              <img src="img/Camarones.jpg" alt="Camarones fritos" class="recipe-img" />
            </div>
          </div>

          <div class="recipe-card">
            <div class="recipe-info">
              <div class="recipe-avatar recipe-avatar--alt">A</div>
              <div class="recipe-text">
                <h4>Pollo frito</h4>
                <p>Por: Anonimo</p>
              </div>
            </div>
            <div class="recipe-image">
              <img src="img/Pollo.jpeg" alt="Pollo frito" class="recipe-img" />
            </div>
          </div>
        </div>
      </div>

      <button class="fab-btn" id="openCreatePostBtn">
        <i class="bi bi-plus"></i>
      </button>

      <nav class="bottom-nav">
        <button class="nav-item active" onclick="location.hash='#home'">
          <i class="bi bi-bookmark-fill"></i>
          <span>Recetas</span>
        </button>
        <button class="nav-item" onclick="location.hash='#collections'">
          <i class="bi bi-collection-fill"></i>
          <span>Colecciones</span>
        </button>
        <button class="nav-item" onclick="location.hash='#profile'">
          <i class="bi bi-person-circle"></i>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  `;

  const categoryBtns = viewRoot.querySelectorAll(".category-btn");
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      categoryBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
    });
  });

  const openCreatePostBtn = document.getElementById("openCreatePostBtn");
  if (openCreatePostBtn) {
    openCreatePostBtn.addEventListener("click", () => {
      location.hash = "#createpost";
    });
  }
}

function renderProfile() {
  viewRoot.innerHTML = `
    <div class="profile-container">
      <div class="profile-top-actions">
        ${notificationIconButton()}
      </div>

      <div class="profile-cover">
        <img src="img/Logo cookia naranja.png" alt="Portada de perfil" class="profile-cover-img" />
      </div>

      <div class="profile-content">
        <div class="profile-icon">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="35" r="15" fill="#FF8D41"/>
            <circle cx="50" cy="35" r="12" fill="none" stroke="#FF8D41" stroke-width="2"/>
            <circle cx="45" cy="32" r="1.5" fill="#FF8D41"/>
            <circle cx="55" cy="32" r="1.5" fill="#FF8D41"/>
            <path d="M 45 38 Q 50 40 55 38" stroke="#FF8D41" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            <ellipse cx="50" cy="60" rx="20" ry="25" fill="#FF8D41"/>
            <path d="M 35 60 Q 35 75 50 80 Q 65 75 65 60" fill="#FF8D41"/>
          </svg>
        </div>

        <div class="profile-user-image">
          <img src="img/Profile pic.png" alt="Foto de perfil" class="profile-pic" />
        </div>

        <div class="profile-info">
          <h2 class="profile-name">Andrea Lopez</h2>
          <p class="profile-username">@dreamlopez</p>
        </div>

        <div class="profile-bio">
          <p>Amante de la comida casera 🏡<br>Intentando comer mas saludable sin perder sabor.</p>
        </div>

        <div class="profile-stats">
          <div class="stat-item">
            <span class="stat-label">Tegucigalpa</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">24 años</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Delivery</span>
          </div>
        </div>

        <div class="saved-section">
          <div class="saved-card">
            <h3>6 recetas guardadas</h3>
            <p>2 colecciones</p>
          </div>

          <button class="saved-card saved-card--link" id="openMyPostCard">
            <h3>Mis recetas</h3>
            <p></p>
          </button>
        </div>

        <div class="profile-actions">
          <button class="action-btn" onclick="location.hash='#chatlist'">
            <i class="bi bi-chat-left-dots"></i>
            <span>Chats</span>
          </button>
          <button class="action-btn" onclick="location.hash='#settings'">
            <i class="bi bi-gear"></i>
            <span>Configuración</span>
          </button>
        </div>
      </div>

      <nav class="bottom-nav">
        <button class="nav-item" onclick="location.hash='#home'">
          <i class="bi bi-bookmark-fill"></i>
          <span>Recetas</span>
        </button>
        <button class="nav-item" onclick="location.hash='#collections'">
          <i class="bi bi-collection-fill"></i>
          <span>Colecciones</span>
        </button>
        <button class="nav-item active" onclick="location.hash='#profile'">
          <i class="bi bi-person-circle"></i>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  `;

  const openMyPostCard = document.getElementById("openMyPostCard");
  if (openMyPostCard) {
    openMyPostCard.addEventListener("click", () => {
      location.hash = "#postview";
    });
  }
}

function renderCollections() {
  viewRoot.innerHTML = `
    <div class="collections-container">
      <div class="collections-top-actions">
        ${notificationIconButton()}
      </div>

      <div class="collections-content">
        <div class="collections-icon-small">
          <img src="img/Logo cookia naranja.png" alt="Cookia logo" class="collections-logo" />
        </div>

        <div class="collections-header">
          <h1>¡Tus colecciones!</h1>
          <p>Recetas que guardaste para cocinar después</p>
        </div>

        <div class="search-box collections-search">
          <i class="bi bi-search"></i>
          <input type="text" placeholder="Buscar en tus colecciones" />
        </div>

        <div class="collections-section">
          <h2>Tus colecciones</h2>

          <div class="collections-grid">
            <div class="collection-card">
              <div class="collection-cover">
                <img src="img/Comida china.jpg" alt="Favoritos" class="collection-cover-img" />
              </div>
              <div class="collection-info">
                <div class="collection-header-info">
                  <span class="collection-star">⭐</span>
                  <h3>Favoritos</h3>
                </div>
                <p>12 recetas guardadas</p>
              </div>
            </div>

            <div class="collection-card">
              <div class="collection-cover">
                <img src="img/Langosta-tropical.jpg" alt="Mariscos" class="collection-cover-img" />
              </div>
              <div class="collection-info">
                <div class="collection-header-info">
                  <span class="collection-icon">🍤</span>
                  <h3>Mariscos</h3>
                </div>
                <p>5 recetas</p>
              </div>
            </div>

            <div class="collection-card">
              <div class="collection-cover">
                <img src="img/Pollo.jpeg" alt="Pollo" class="collection-cover-img" />
              </div>
              <div class="collection-info">
                <div class="collection-header-info">
                  <span class="collection-icon">🍗</span>
                  <h3>Pollo</h3>
                </div>
                <p>8 recetas</p>
              </div>
            </div>

            <div class="collection-card">
              <div class="collection-cover">
                <img src="img/saludable.jpg" alt="Saludables" class="collection-cover-img" />
              </div>
              <div class="collection-info">
                <div class="collection-header-info">
                  <span class="collection-icon">🥗</span>
                  <h3>Saludables</h3>
                </div>
                <p>6 recetas</p>
              </div>
            </div>
          </div>
        </div>

        <div class="recent-section">
          <h2>Recetas guardadas recientemente</h2>

          <div class="recent-list">
            <div class="recent-item">
              <div class="recent-image">
                <img src="img/camarones2.jpg" alt="Camarones al ajillo" class="recent-img" />
              </div>
              <div class="recent-info">
                <h4>Camarones al ajillo</h4>
                <p>Guardado hace 2 días</p>
              </div>
            </div>

            <div class="recent-item">
              <div class="recent-image">
                <img src="img/horno.jpg" alt="Pollo al horno" class="recent-img" />
              </div>
              <div class="recent-info">
                <h4>Pollo al horno</h4>
                <p>Guardado hace 5 días</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button class="fab-btn" onclick="alert('Crear nueva colección (demo)')">
        <i class="bi bi-plus"></i>
      </button>

      <nav class="bottom-nav">
        <button class="nav-item" onclick="location.hash='#home'">
          <i class="bi bi-bookmark-fill"></i>
          <span>Recetas</span>
        </button>
        <button class="nav-item active" onclick="location.hash='#collections'">
          <i class="bi bi-collection-fill"></i>
          <span>Colecciones</span>
        </button>
        <button class="nav-item" onclick="location.hash='#profile'">
          <i class="bi bi-person-circle"></i>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  `;
}

function renderChatList() {
  viewRoot.innerHTML = `
    <div class="chat-list-screen">
      <div class="chat-header">
        ${notificationIconButton()}
        <img src="img/Logo cookia blanco.png" class="chat-mini-logo" alt="Cookia logo">
        <h2>Chats</h2>
      </div>

      <div class="chats-scroll-area">
        <div class="chat-card chat-card--highlight" onclick="location.hash='#chatroom'">
          <div class="avatar-frame">
            <img src="img/Profile pic.png" alt="Marcio Casco">
          </div>
          <div class="chat-details">
            <div class="chat-row">
              <h4>Marcio Casco</h4>
              <span class="chat-time">10:45 am</span>
            </div>
            <p>¿Estas siguiendo la dieta?</p>
          </div>
          <div class="unread-dot"></div>
        </div>

        <div class="chat-card" onclick="location.hash='#chatroom'">
          <div class="avatar-frame">
            <img src="img/Profile pic.png" alt="Sara Ponce">
          </div>
          <div class="chat-details">
            <div class="chat-row">
              <h4>Sara Ponce</h4>
              <span class="chat-time">9:50 pm</span>
            </div>
            <p>Sabes la receta que publicaste...</p>
          </div>
        </div>

        <div class="chat-card" onclick="location.hash='#chatroom'">
          <div class="avatar-frame">
            <img src="img/Profile pic.png" alt="Lucía Torres">
          </div>
          <div class="chat-details">
            <div class="chat-row">
              <h4>Lucía Torres</h4>
              <span class="chat-time">Ayer</span>
            </div>
            <p>Gracias por la recomendación 😊</p>
          </div>
        </div>
      </div>

      <nav class="bottom-nav">
        <button class="nav-item" onclick="location.hash='#home'">
          <i class="bi bi-bookmark-fill"></i>
          <span>Recetas</span>
        </button>
        <button class="nav-item active" onclick="location.hash='#chatlist'">
          <i class="bi bi-chat-fill"></i>
          <span>Chats</span>
        </button>
        <button class="nav-item" onclick="location.hash='#profile'">
          <i class="bi bi-person-circle"></i>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  `;
}

function renderChatRoom() {
  viewRoot.innerHTML = `
    <div class="chatroom-container">
      <div class="chatroom-header">
        <img src="img/Profile pic.png" class="tiny-avatar" alt="Marcio Casco">
        <div>
          <h4 class="chatroom-title">Marcio Casco</h4>
          <span class="status-indicator">En línea</span>
        </div>
      </div>

      <div class="chat-messages" id="chatBox">
        <div class="bubble-received">¿Estas siguiendo la dieta?</div>
        <div class="bubble-sent">¡Hola! Sí, hoy hice la ensalada.</div>
      </div>

      <div class="chat-footer" id="footerInput">
        <div class="input-pill-container">
          <input type="text" id="typer" placeholder="Escribir..." autocomplete="off">
          <button class="btn-send" id="sendMsg" aria-label="Enviar mensaje">
            <i class="bi bi-send-fill"></i>
          </button>
        </div>
      </div>

      <div id="kbd" class="android-kb">
        <img src="https://i.imgur.com/GisL9lG.png" alt="Teclado">
      </div>
    </div>
  `;

  const input = document.getElementById("typer");
  const kb = document.getElementById("kbd");
  const footer = document.getElementById("footerInput");
  const box = document.getElementById("chatBox");

  input.addEventListener("focus", () => {
    kb.classList.add("active");
    footer.style.bottom = "260px";
    box.style.paddingBottom = "300px";

    setTimeout(() => {
      box.scrollTop = box.scrollHeight;
    }, 100);
  });

  input.addEventListener("blur", () => {
    setTimeout(() => {
      kb.classList.remove("active");
      footer.style.bottom = "0";
      box.style.paddingBottom = "20px";
    }, 150);
  });

  const handleSend = () => {
    if (input.value.trim() !== "") {
      const m = document.createElement("div");
      m.className = "bubble-sent";
      m.textContent = input.value;
      box.appendChild(m);
      input.value = "";
      box.scrollTop = box.scrollHeight;
    }
  };

  document.getElementById("sendMsg").onclick = handleSend;
  input.onkeypress = (e) => {
    if (e.key === "Enter") handleSend();
  };
}

function renderNotifications() {
  viewRoot.innerHTML = `
    <div class="notifications-screen">
      <div class="chat-header">
        <img src="img/Logo cookia blanco.png" class="chat-mini-logo" alt="Cookia logo">
        <h2>Notificaciones</h2>
      </div>

      <div class="notifications-scroll-area">
        <div class="notif-card notif-card--large">
          <i class="bi bi-bell-fill"></i>
          <div>
            <p><strong>CocinaFit</strong> publicó una nueva receta</p>
            <span class="notif-time">Hace 5 min</span>
          </div>
        </div>

        <div class="notif-card notif-card--large">
          <i class="bi bi-person-plus-fill"></i>
          <div>
            <p><strong>Silvia Rios</strong> comenzó a seguirte</p>
            <span class="notif-time">Hace 20 min</span>
          </div>
        </div>

        <div class="notif-card notif-card--large">
          <i class="bi bi-heart-fill"></i>
          <div>
            <p>A <strong>Andrea López</strong> le gustó tu receta</p>
            <span class="notif-time">Hace 1 hora</span>
          </div>
        </div>

        <div class="notif-card notif-card--large">
          <i class="bi bi-chat-left-text-fill"></i>
          <div>
            <p><strong>Marcio Casco</strong> respondió a tu mensaje</p>
            <span class="notif-time">Hace 2 horas</span>
          </div>
        </div>
      </div>

      <nav class="bottom-nav">
        <button class="nav-item" onclick="location.hash='#home'">
          <i class="bi bi-bookmark-fill"></i>
          <span>Recetas</span>
        </button>
        <button class="nav-item" onclick="location.hash='#chatlist'">
          <i class="bi bi-chat-fill"></i>
          <span>Chats</span>
        </button>
        <button class="nav-item" onclick="location.hash='#profile'">
          <i class="bi bi-person-circle"></i>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  `;
}

function renderSettings() {
  viewRoot.innerHTML = `
    <div class="settings-screen">
      <div class="chat-header">
        ${notificationIconButton()}
        <img src="img/Logo cookia blanco.png" class="chat-mini-logo" alt="Cookia logo">
        <h2 class="settings-title">Configuración</h2>
      </div>

      <div class="settings-card">
        <div class="settings-row">
          <span class="settings-label">Notificaciones</span>
          <label class="switch">
            <input type="checkbox" checked>
            <span class="slider"></span>
          </label>
        </div>

        <div class="settings-row">
          <span class="settings-label">Modo Oscuro</span>
          <label class="switch">
            <input type="checkbox" id="darkToggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="settings-row" onclick="alert('Idioma seleccionado: Español')">
          <div>
            <span class="settings-label">Idioma</span>
            <span class="settings-sublabel">Español</span>
          </div>
        </div>

        <div class="settings-row" onclick="alert('Sección de Privacidad')">
          <span class="settings-label">Privacidad</span>
        </div>

        <div class="settings-row" onclick="alert('Ajustes de Cuenta')">
          <span class="settings-label">Cuenta</span>
        </div>

        <div class="settings-row" onclick="alert('Cargando Ayuda...')">
          <span class="settings-label">Ayuda y Soporte</span>
        </div>

        <div class="settings-row" id="btnLogout">
          <span class="settings-label settings-label--danger">Cerrar Sesión</span>
        </div>
      </div>

      <div class="settings-footer-links">
        <a href="#" class="s-footer-link link-main">Terms of Service</a>
        <a href="#" class="s-footer-link link-muted">Privacy Policy</a>
      </div>

      <nav class="bottom-nav">
        <button class="nav-item" onclick="location.hash='#home'">
          <i class="bi bi-bookmark-fill"></i>
          <span>Recetas</span>
        </button>
        <button class="nav-item" onclick="location.hash='#chatlist'">
          <i class="bi bi-chat-fill"></i>
          <span>Chats</span>
        </button>
        <button class="nav-item active" onclick="location.hash='#profile'">
          <i class="bi bi-person-circle"></i>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  `;

  const btnLogout = document.getElementById("btnLogout");
  if (btnLogout) {
    btnLogout.onclick = () => {
      location.hash = "#login";
    };
  }

  const darkToggle = document.getElementById("darkToggle");
  if (darkToggle) {
    darkToggle.onchange = (e) => {
      console.log(e.target.checked ? "Modo oscuro activado" : "Modo oscuro desactivado");
    };
  }
}

function renderCreatePost() {
  viewRoot.innerHTML = `
    <div class="post-sheet post-sheet--enter">
      <div class="create-post-screen">
        <div class="create-post-header">
          <button class="post-icon-btn post-icon-btn--dark" id="closeCreatePost" aria-label="Cerrar">
            <i class="bi bi-x-lg"></i>
          </button>

          <div class="create-photo-block">
            <div class="create-photo-icon">
              <i class="bi bi-image"></i>
            </div>
            <span class="create-photo-plus">+</span>
            <h2 class="create-post-heading">Añade una foto de tu receta</h2>
          </div>
        </div>

        <div class="create-post-body">
          <div class="create-input-card create-input-card--single">
            <input id="recipeTitle" class="create-input" type="text" placeholder="Añade un título" value="${recipeDraft.title}">
            <i class="bi bi-pencil create-input-icon"></i>
          </div>

          <div class="create-input-card create-input-card--textarea">
            <textarea id="recipeDescription" class="create-textarea" placeholder="Añade una descripción">${recipeDraft.description}</textarea>
            <i class="bi bi-pencil create-input-icon create-input-icon--bottom"></i>
          </div>

          <div class="create-inline-row">
            <label class="create-inline-label">Tiempo de elaboración</label>
            <input id="recipeTime" class="create-time-input" type="text" value="${recipeDraft.time}">
          </div>

          <div class="create-inline-row">
            <label class="create-inline-label">¿Esta receta es apta para veganos?</label>
            <input id="recipeVegan" class="create-checkbox" type="checkbox" ${recipeDraft.vegan ? "checked" : ""}>
          </div>

          <div class="create-inline-row">
            <label class="create-inline-label">Hacer anónimo</label>
            <label class="create-switch">
              <input id="recipeAnonymous" type="checkbox" ${recipeDraft.anonymous ? "checked" : ""}>
              <span class="create-switch-slider"></span>
            </label>
          </div>

          <div class="create-input-card create-input-card--textarea create-input-card--ingredients">
            <textarea id="recipeIngredients" class="create-textarea create-textarea--ingredients" placeholder="Agregar ingredientes">${recipeDraft.ingredients}</textarea>
            <i class="bi bi-pencil create-input-icon create-input-icon--top"></i>
          </div>

          <div class="create-actions">
            <button class="create-action-btn create-action-btn--secondary" id="saveCreatePost">Guardar</button>
            <button class="create-action-btn create-action-btn--primary" id="publishCreatePost">Publicar</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const closeBtn = document.getElementById("closeCreatePost");
  const saveBtn = document.getElementById("saveCreatePost");
  const publishBtn = document.getElementById("publishCreatePost");

  closeBtn.addEventListener("click", () => {
    location.hash = "#home";
  });

  saveBtn.addEventListener("click", () => {
    saveRecipeDraftFromForm();
    location.hash = "#home";
  });

  publishBtn.addEventListener("click", () => {
    saveRecipeDraftFromForm();
    publishCurrentDraft();
    location.hash = "#postview";
  });
}

function renderPostView(showDeleteModal = false) {
  viewRoot.innerHTML = `
    <div class="post-view-screen">
      <div class="post-view-scroll-area">
        <div class="post-view-hero">
          <img src="${publishedRecipe.image}" alt="${publishedRecipe.title}" class="post-view-image">

       <button class="post-icon-btn post-view-back-circle" id="backFromPostView" aria-label="Volver">
  <i class="bi bi-chevron-left"></i>
</button>

          <div class="post-view-top-actions">
            <button class="post-icon-btn post-icon-btn--light" id="editPublishedPost" aria-label="Editar">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="post-icon-btn post-icon-btn--light" id="deletePublishedPost" aria-label="Borrar">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>

        <div class="post-view-content">
          <div class="post-view-stats-row">
            <div class="post-view-count">
              <i class="bi bi-eye"></i>
              <span>${publishedRecipe.views}</span>
            </div>

            <button class="post-stats-btn">
              <i class="bi bi-bar-chart-fill"></i>
              <span>Ver estadísticas</span>
            </button>
          </div>

          <hr class="post-view-divider">

          <h2 class="post-view-title">${publishedRecipe.title || "Sin título"}</h2>

          <div class="post-author-row">
            <div class="post-author-left">
              <div class="post-author-avatar">
                <i class="bi bi-person-circle"></i>
              </div>
              <span class="post-author-name">${publishedRecipe.anonymous ? "Juan Lopez" : publishedRecipe.author}</span>
            </div>

            <div class="post-author-actions">
              <button class="post-small-action"><i class="bi bi-share-fill"></i></button>
              <button class="post-small-action"><i class="bi bi-chat-left-text-fill"></i></button>
              <button class="post-small-action"><i class="bi bi-download"></i></button>
            </div>
          </div>
        </div>
      </div>

      <nav class="bottom-nav">
        <button class="nav-item" onclick="location.hash='#home'">
          <i class="bi bi-bookmark-fill"></i>
          <span>Recetas</span>
        </button>
        <button class="nav-item" onclick="location.hash='#collections'">
          <i class="bi bi-folder-fill"></i>
          <span>Colecciones</span>
        </button>
        <button class="nav-item active" onclick="location.hash='#profile'">
          <i class="bi bi-person-circle"></i>
          <span>Perfil</span>
        </button>
      </nav>

      ${
        showDeleteModal
          ? `
        <div class="delete-post-overlay">
          <div class="delete-post-modal">
            <h3>¿Borrar esta receta?</h3>
            <p>Esta acción no se puede deshacer. La eliminación puede tardar un tiempo.</p>
            <div class="delete-post-actions">
              <button id="cancelDeletePost" class="delete-post-btn delete-post-btn--cancel">Cancelar</button>
              <button id="confirmDeletePost" class="delete-post-btn delete-post-btn--delete">Borrar</button>
            </div>
          </div>
        </div>
      `
          : ""
      }
    </div>
  `;

  const backBtnPostView = document.getElementById("backFromPostView");
  const editBtn = document.getElementById("editPublishedPost");
  const deleteBtn = document.getElementById("deletePublishedPost");

  if (backBtnPostView) {
    backBtnPostView.addEventListener("click", () => {
      location.hash = "#profile";
    });
  }

  if (editBtn) {
    editBtn.addEventListener("click", () => {
      location.hash = "#editpost";
    });
  }

  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      renderPostView(true);
    });
  }

  const cancelDeletePost = document.getElementById("cancelDeletePost");
  const confirmDeletePost = document.getElementById("confirmDeletePost");

  if (cancelDeletePost) {
    cancelDeletePost.addEventListener("click", () => {
      renderPostView(false);
    });
  }

  if (confirmDeletePost) {
    confirmDeletePost.addEventListener("click", () => {
      resetRecipeDraft();
      location.hash = "#home";
    });
  }
}

function renderEditPost() {
  viewRoot.innerHTML = `
    <div class="post-sheet post-sheet--enter">
      <div class="edit-post-screen">
        <div class="edit-post-topbar">
          <button class="post-icon-btn post-icon-btn--dark" id="closeEditPost" aria-label="Cerrar edición">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <div class="edit-post-image-wrap">
          <img src="${publishedRecipe.image}" alt="${publishedRecipe.title}" class="edit-post-image">
          <div class="edit-post-spinner"></div>
        </div>

        <div class="edit-post-body">
          <div class="create-input-card create-input-card--single">
            <input id="editRecipeTitle" class="create-input" type="text" placeholder="Añade un título" value="${publishedRecipe.title}">
            <i class="bi bi-pencil create-input-icon"></i>
          </div>

          <div class="create-input-card create-input-card--textarea">
            <textarea id="editRecipeDescription" class="create-textarea" placeholder="Añade una descripción">${publishedRecipe.description}</textarea>
            <i class="bi bi-pencil create-input-icon create-input-icon--bottom"></i>
          </div>

          <div class="create-inline-row">
            <label class="create-inline-label">¿Esta receta es apta para veganos?</label>
            <input id="editRecipeVegan" class="create-checkbox" type="checkbox" ${publishedRecipe.vegan ? "checked" : ""}>
          </div>

          <div class="edit-post-actions">
            <button class="create-action-btn create-action-btn--secondary" id="saveEditedPost">Guardar</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const closeEditPost = document.getElementById("closeEditPost");
  const saveEditedPost = document.getElementById("saveEditedPost");

  if (closeEditPost) {
    closeEditPost.addEventListener("click", () => {
      location.hash = "#postview";
    });
  }

  if (saveEditedPost) {
    saveEditedPost.addEventListener("click", () => {
      publishedRecipe.title = document.getElementById("editRecipeTitle").value.trim() || "Sin título";
      publishedRecipe.description = document.getElementById("editRecipeDescription").value.trim();
      publishedRecipe.vegan = document.getElementById("editRecipeVegan").checked;
      location.hash = "#postview";
    });
  }
}

function saveRecipeDraftFromForm() {
  const title = document.getElementById("recipeTitle");
  const description = document.getElementById("recipeDescription");
  const time = document.getElementById("recipeTime");
  const vegan = document.getElementById("recipeVegan");
  const anonymous = document.getElementById("recipeAnonymous");
  const ingredients = document.getElementById("recipeIngredients");

  recipeDraft.title = title ? title.value.trim() : recipeDraft.title;
  recipeDraft.description = description ? description.value.trim() : recipeDraft.description;
  recipeDraft.time = time ? time.value.trim() : recipeDraft.time;
  recipeDraft.vegan = vegan ? vegan.checked : recipeDraft.vegan;
  recipeDraft.anonymous = anonymous ? anonymous.checked : recipeDraft.anonymous;
  recipeDraft.ingredients = ingredients ? ingredients.value.trim() : recipeDraft.ingredients;
}

function publishCurrentDraft() {
  publishedRecipe = {
    ...publishedRecipe,
    ...recipeDraft,
    title: recipeDraft.title || "Pollo al horno",
    author: "Juan Turcios",
    views: 0
  };
}

function resetRecipeDraft() {
  recipeDraft = {
    title: "",
    description: "",
    time: "",
    vegan: false,
    anonymous: true,
    ingredients: "",
    image: "img/horno.jpg"
  };
}

function render() {
  const route = getRoute();
  setTag(route);
  showBack(route);

  if (route === "splash") renderSplash();
  if (route === "login") renderLogin();
  if (route === "register") renderRegister();
  if (route === "forgot") renderForgot();
  if (route === "home") renderHome();
  if (route === "profile") renderProfile();
  if (route === "collections") renderCollections();
  if (route === "chatlist") renderChatList();
  if (route === "chatroom") renderChatRoom();
  if (route === "settings") renderSettings();
  if (route === "notifications") renderNotifications();
  if (route === "createpost") renderCreatePost();
  if (route === "postview") renderPostView(false);
  if (route === "editpost") renderEditPost();
}

function initCodeInputs() {
  const container = document.getElementById("codeRow");
  if (!container) return;

  container.addEventListener("keyup", (e) => {
    const target = e.target;
    if (!target.classList.contains("code-input")) return;

    const maxLength = parseInt(target.getAttribute("maxlength"), 10);
    const myLength = target.value.length;

    if (myLength >= maxLength) {
      let next = target.nextElementSibling;
      while (next) {
        if (next.tagName.toLowerCase() === "input") {
          next.focus();
          break;
        }
        next = next.nextElementSibling;
      }
    }
  });

  container.addEventListener("keydown", (e) => {
    const target = e.target;
    if (!target.classList.contains("code-input")) return;

    if (e.key === "Backspace" && target.value === "") {
      let prev = target.previousElementSibling;
      while (prev) {
        if (prev.tagName.toLowerCase() === "input") {
          prev.focus();
          break;
        }
        prev = prev.previousElementSibling;
      }
    }
  });

  container.addEventListener("input", (e) => {
    const target = e.target;
    if (!target.classList.contains("code-input")) return;

    target.value = target.value.replace(/[^0-9a-zA-Z]/g, "").slice(0, 1);
  });
}

function initPullToRefresh() {
  const routesWithPull = ["home", "collections", "profile", "chatlist", "notifications"];

  let startY = 0;
  let isDragging = false;
  let isPullActive = false;
  let activeScrollable = null;
  let activePull = null;

  function getScrollableByRoute() {
    const route = getRoute();

    if (route === "home") return document.querySelector(".home-content");
    if (route === "collections") return document.querySelector(".collections-content");
    if (route === "profile") return document.querySelector(".profile-content");
    if (route === "chatlist") return document.querySelector(".chats-scroll-area");
    if (route === "notifications") return document.querySelector(".notifications-scroll-area");

    return null;
  }

  function getHeaderByRoute() {
    const route = getRoute();

    if (route === "home") return document.querySelector(".home-header");
    if (route === "collections") return document.querySelector(".collections-header");
    if (route === "profile") return document.querySelector(".profile-cover");
    if (route === "chatlist") return document.querySelector(".chat-header");
    if (route === "notifications") return document.querySelector(".chat-header");

    return null;
  }

  function removeExistingPull() {
    const oldPull = document.querySelector(".pull-to-refresh");
    if (oldPull) oldPull.remove();
  }

  function resetPull() {
    if (activePull) {
      activePull.classList.remove("seen");
    }
    isPullActive = false;
    isDragging = false;
  }

  function refreshScreen() {
    if (!activePull) return;

    activePull.classList.remove("seen");
    isPullActive = false;

    setTimeout(() => {
      render();
      setTimeout(() => {
        createPullToRefresh();
      }, 0);
    }, 250);
  }

  function handlePullMove(currentY, event = null) {
    if (!activeScrollable || !activePull) return;

    const diff = currentY - startY;

    if (activeScrollable.scrollTop === 0 && diff > 70) {
      activePull.classList.add("seen");
      isPullActive = true;

      if (event) {
        event.preventDefault();
      }
    } else if (diff < 40) {
      activePull.classList.remove("seen");
      isPullActive = false;
    }
  }

  function bindTouchAndMouse(scrollable) {
    scrollable.addEventListener(
      "touchstart",
      (e) => {
        if (scrollable.scrollTop === 0) {
          startY = e.touches[0].clientY;
          isPullActive = false;
        }
      },
      { passive: true }
    );

    scrollable.addEventListener(
      "touchmove",
      (e) => {
        const currentY = e.touches[0].clientY;
        handlePullMove(currentY, e);
      },
      { passive: false }
    );

    scrollable.addEventListener("touchend", () => {
      if (isPullActive) {
        refreshScreen();
      } else {
        resetPull();
      }
    });

    scrollable.addEventListener("mousedown", (e) => {
      if (scrollable.scrollTop === 0) {
        isDragging = true;
        startY = e.clientY;
        isPullActive = false;
      }
    });

    scrollable.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      handlePullMove(e.clientY, e);
    });

    scrollable.addEventListener("mouseup", () => {
      if (isDragging && isPullActive) {
        refreshScreen();
      } else {
        resetPull();
      }
    });

    scrollable.addEventListener("mouseleave", () => {
      if (isDragging && isPullActive) {
        refreshScreen();
      } else {
        resetPull();
      }
    });
  }

  function createPullToRefresh() {
    removeExistingPull();

    const route = getRoute();
    if (!routesWithPull.includes(route)) return;

    const scrollable = getScrollableByRoute();
    const header = getHeaderByRoute();

    if (!scrollable || !header) return;

    const pull = document.createElement("section");
    pull.className = "pull-to-refresh";
    pull.innerHTML = `<div class="pull-spinner" role="status" aria-label="Cargando"></div>`;

    header.insertAdjacentElement("afterend", pull);

    activeScrollable = scrollable;
    activePull = pull;

    bindTouchAndMouse(activeScrollable);
  }

  createPullToRefresh();

  window.addEventListener("hashchange", () => {
    setTimeout(() => {
      createPullToRefresh();
    }, 0);
  });
}

window.addEventListener("hashchange", render);

window.addEventListener("load", () => {
  if (!location.hash) {
    location.hash = "#splash";
  }

  render();

  setTimeout(() => {
    initPullToRefresh();
  }, 0);
});