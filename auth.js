(function () {
  var USERS_KEY = "spicegarden_users";
  var SESSION_KEY = "spicegarden_session";
  var DEFAULT_ADMIN = {
    username: "admin",
    password: "Admin@123",
    email: "admin@spicegarden.com",
    role: "Admin"
  };

  function loadUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function loadSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function saveSession(session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function getUsers() {
    var users = loadUsers();
    var hasAdmin = users.some(function (user) {
      return user.username === DEFAULT_ADMIN.username;
    });

    if (!hasAdmin) {
      users.unshift(DEFAULT_ADMIN);
      saveUsers(users);
    }

    return users;
  }

  function findUser(username) {
    return getUsers().find(function (user) {
      return user.username.toLowerCase() === username.toLowerCase();
    }) || null;
  }

  function getAuthTarget(role) {
    return role === "Admin" ? "AdminDashboard.html" : "CustomerProfile.html";
  }

  function updateNavbar() {
    var session = loadSession();
    var navMenu = document.getElementById("navMenu");
    if (!navMenu) return;

    var signInLink = navMenu.querySelector('a[href="Login.html"]');
    var signUpLink = navMenu.querySelector('a[href="Register.html"]');
    var divider = navMenu.querySelector(".nav-menu-divider");
    var profileLabel = session && session.role === "Admin" ? "Admin Dashboard" : "My Profile";
    var profileHref = session ? getAuthTarget(session.role) : "Login.html";

    if (!session) {
      if (signInLink) signInLink.style.display = "";
      if (signUpLink) signUpLink.style.display = "";
      if (divider) divider.style.display = "";
      return;
    }

    if (signInLink) signInLink.style.display = "none";
    if (signUpLink) signUpLink.style.display = "none";
    if (divider) divider.style.display = "none";

    if (!navMenu.querySelector('a[data-auth-link="profile"]')) {
      var profileLink = document.createElement("a");
      profileLink.href = profileHref;
      profileLink.textContent = profileLabel;
      profileLink.setAttribute("data-auth-link", "profile");
      profileLink.className = "nav-auth-link nav-auth-primary";
      if (session.role === "Admin") {
        profileLink.classList.remove("nav-auth-primary");
        profileLink.classList.add("nav-auth-secondary");
      }
      navMenu.appendChild(profileLink);
    }

    if (!navMenu.querySelector('a[data-auth-link="logout"]')) {
      var logoutLink = document.createElement("a");
      logoutLink.href = "#";
      logoutLink.textContent = "Logout";
      logoutLink.setAttribute("data-auth-link", "logout");
      logoutLink.className = "nav-auth-link nav-auth-secondary";
      logoutLink.addEventListener("click", function (e) {
        e.preventDefault();
        clearSession();
        window.location.href = "Login.html";
      });
      navMenu.appendChild(logoutLink);
    }
  }

  function setMessage(el, type, text) {
    if (!el) return;
    el.style.display = "block";
    el.className = "status-message " + type;
    el.textContent = text;
  }

  function bootstrapLogin() {
    var form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      var username = document.getElementById("txtUsername").value.trim();
      var password = document.getElementById("txtPassword").value;
      var msg = document.getElementById("loginMessage");
      var user = findUser(username);

      if (!user || user.password !== password) {
        setMessage(msg, "error", "Invalid username or password.");
        return;
      }

      saveSession({
        username: user.username,
        email: user.email,
        role: user.role
      });

      setMessage(msg, "success", "Login successful. Redirecting...");
      window.setTimeout(function () {
        window.location.href = getAuthTarget(user.role);
      }, 600);
    }, true);
  }

  function bootstrapRegister() {
    var form = document.getElementById("registerForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      var username = document.getElementById("txtRegUsername").value.trim();
      var email = document.getElementById("txtRegEmail").value.trim();
      var password = document.getElementById("txtRegPassword").value;
      var confirmPassword = document.getElementById("txtRegConfirmPassword").value;
      var msg = document.getElementById("registerMessage");
      var users = getUsers();

      if (password !== confirmPassword) {
        setMessage(msg, "error", "Passwords do not match.");
        return;
      }

      if (users.some(function (user) { return user.username.toLowerCase() === username.toLowerCase(); })) {
        setMessage(msg, "error", "That username is already taken.");
        return;
      }

      if (users.some(function (user) { return user.email.toLowerCase() === email.toLowerCase(); })) {
        setMessage(msg, "error", "That email is already registered.");
        return;
      }

      users.push({
        username: username,
        email: email,
        password: password,
        role: "Customer"
      });

      saveUsers(users);
      saveSession({
        username: username,
        email: email,
        role: "Customer"
      });

      setMessage(msg, "success", "Account created successfully. Redirecting...");
      window.setTimeout(function () {
        window.location.href = "CustomerProfile.html";
      }, 600);
    }, true);
  }

  function bootstrapProfile() {
    var session = loadSession();

    if (!session) {
      window.location.href = "Login.html";
      return;
    }

    var profileUsername = document.getElementById("profileUsername");
    var profileEmail = document.getElementById("profileEmail");
    var profileRole = document.getElementById("profileRole");
    var statName = document.getElementById("statName");
    var statRole = document.getElementById("statRole");
    var statReservations = document.getElementById("statReservations");

    if (profileUsername) profileUsername.textContent = session.username;
    if (profileEmail) profileEmail.textContent = session.email;
    if (profileRole) profileRole.textContent = session.role;
    if (statName) statName.textContent = session.username;
    if (statRole) statRole.textContent = session.role;
    if (statReservations) statReservations.textContent = session.role === "Admin" ? "3" : "0";

    document.addEventListener("click", function (e) {
      if (e.target && e.target.id === "logoutLink") {
        e.preventDefault();
        clearSession();
        window.location.href = "Login.html";
      }
    });
  }

  function bootstrapAdmin() {
    var session = loadSession();
    if (!session) {
      window.location.href = "Login.html";
      return;
    }

    if (session.role !== "Admin") {
      window.location.href = "CustomerProfile.html";
      return;
    }

    var table = document.getElementById("adminReservationCards");
    var pendingCount = document.getElementById("adminPendingCount");
    var approvedCount = document.getElementById("adminApprovedCount");
    var cancelledCount = document.getElementById("adminCancelledCount");
    var reservations = [
      {
        name: "Sara Ahmed",
        date: "15 May 2026",
        time: "6:30 PM",
        guests: 2,
        phone: "0412 345 678",
        email: "sara@example.com",
        status: "Pending",
        note: "Window seat preferred.",
        action: "Approve"
      },
      {
        name: "Liam Chen",
        date: "16 May 2026",
        time: "7:00 PM",
        guests: 4,
        phone: "0422 555 777",
        email: "liam@example.com",
        status: "Approved",
        note: "One guest is gluten free.",
        action: "Review"
      },
      {
        name: "Priya Nair",
        date: "17 May 2026",
        time: "8:00 PM",
        guests: 6,
        phone: "0401 884 992",
        email: "priya@example.com",
        status: "Pending",
        note: "Birthday dinner, please arrange a quiet table.",
        action: "Approve"
      }
    ];

    if (pendingCount) pendingCount.textContent = "2";
    if (approvedCount) approvedCount.textContent = "1";
    if (cancelledCount) cancelledCount.textContent = "0";

    if (table) {
      table.innerHTML = reservations.map(function (reservation) {
        return '' +
          '<div class="reservation-card">' +
            '<h3>' + reservation.name + '</h3>' +
            '<div class="reservation-meta">' +
              '<span class="reservation-chip">' + reservation.status + '</span>' +
              '<span><i class="fas fa-calendar-day"></i> ' + reservation.date + '</span>' +
              '<span><i class="fas fa-clock"></i> ' + reservation.time + '</span>' +
              '<span><i class="fas fa-users"></i> ' + reservation.guests + ' guests</span>' +
            '</div>' +
            '<p class="muted-note"><strong>Contact:</strong> ' + reservation.phone + ' | ' + reservation.email + '</p>' +
            '<p class="muted-note"><strong>Notes:</strong> ' + reservation.note + '</p>' +
            '<div class="profile-actions">' +
              '<a href="#" class="profile-btn primary"><i class="fas fa-circle-check"></i> ' + reservation.action + '</a>' +
              '<a href="#" class="profile-btn secondary"><i class="fas fa-xmark"></i> Decline</a>' +
            '</div>' +
          '</div>';
      }).join("");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateNavbar();
    bootstrapLogin();
    bootstrapRegister();
    if (document.body && document.body.querySelector(".profile-summary")) {
      bootstrapProfile();
    }
    if (document.body && document.body.querySelector(".admin-dashboard")) {
      bootstrapAdmin();
    }
  });

  window.SpiceGardenAuth = {
    getSession: loadSession,
    clearSession: clearSession,
    updateNavbar: updateNavbar
  };
})();

