// =======================================================
// 🧩 DOM Ready — Handles Login Form
// =======================================================
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
      const role = document.getElementById("role").value;

      if (!username || !password || !role) {
        alert("Please fill all fields!");
        return;
      }

      // 🔒 Manual login verification
      if (!validateLogin(username, password, role)) {
        alert("Invalid username or password for the selected role!");
        return;
      }

      localStorage.setItem("username", username);
      localStorage.setItem("role", role);
      redirectToDashboard(role);
    });
  }

  // show logged-in username if exists
  const userName = document.getElementById("userName");
  if (userName) userName.textContent = localStorage.getItem("username") || "User";
});

// =======================================================
// 🔑 Manual Login Validation
// =======================================================
function validateLogin(username, password, role) {
  const validCredentials = {
    admin: { id: "admin123", password: "adminpass" },
    teacher: { id: "teacher123", password: "teacherpass" },
    student: { id: "student123", password: "studentpass" },
  };

  const creds = validCredentials[role];
  if (!creds) return false;

  return username === creds.id && password === creds.password;
}

// =======================================================
// 🧩 Demo Login (for testing)
// =======================================================
function demoLogin(role) {
  localStorage.setItem("username", role + "_demo");
  localStorage.setItem("role", role);
  redirectToDashboard(role);
}

// =======================================================
// 🌐 Redirect to Dashboard
// =======================================================
function redirectToDashboard(role) {
  if (role === "admin") window.location.href = "admin.html";
  else if (role === "teacher") window.location.href = "teacher.html";
  else if (role === "student") window.location.href = "student.html";
}

// =======================================================
// 🚪 Logout Function
// =======================================================
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

// =======================================================
// 🧭 Dynamic Page Loader for Each Role
// =======================================================
function loadPage(role, page) {
  const content = document.getElementById("content");
  if (!content) return;

  // ---------- 🧑‍💼 ADMIN ----------
  if (role === "admin") {
    if (page === "students")
      content.innerHTML = `
        <h1>Students</h1>
        <table class='data-table'>
          <tr><th>Name</th><th>Class</th><th>Achievements</th></tr>
          <tr><td>Emma</td><td>10</td><td>5</td></tr>
          <tr><td>David</td><td>9</td><td>3</td></tr>
        </table>`;
    else if (page === "achievements")
      content.innerHTML = `<h1>Achievements</h1><p>Manage student achievements here.</p>`;
    else if (page === "analytics")
      content.innerHTML = `<h1>Analytics</h1><p>Achievement trends and reports.</p>`;
    else if (page === "settings")
      content.innerHTML = `<h1>Settings</h1><p>Admin configuration options.</p>`;
    else
      content.innerHTML = `<h1>Admin Dashboard</h1><p>Welcome back, ${localStorage.getItem("username")}!</p>`;
  }

  // ---------- 👨‍🏫 TEACHER ----------
  if (role === "teacher") {
    if (page === "students")
      content.innerHTML = `
        <h1>My Students</h1>
        <table class='data-table'>
          <tr><th>Name</th><th>Class</th></tr>
          <tr><td>Alex</td><td>10A</td></tr>
          <tr><td>Sophia</td><td>10B</td></tr>
        </table>`;
    else if (page === "achievements")
      content.innerHTML = `<h1>Achievements</h1><p>Review student achievements.</p>`;
    else if (page === "analytics")
      content.innerHTML = `<h1>Analytics</h1><p>Track student performance.</p>`;
    else if (page === "settings")
      content.innerHTML = `<h1>Settings</h1><p>Teacher preferences and settings.</p>`;
    else
      content.innerHTML = `<h1>Teacher Dashboard</h1><p>Welcome, ${localStorage.getItem("username")}!</p>`;
  }

  // ---------- 🎓 STUDENT ----------
  if (role === "student") {
    if (page === "myachievements") {
      const achievements = [
        { title: "1st Prize in Coding Contest", year: "2023", desc: "Won 1st prize at National Level Coding Championship." },
        { title: "Sports Championship Runner-up", year: "2024", desc: "Secured 2nd place in Inter-school Football League." },
        { title: "State Topper", year: "2024", desc: "Recognized as State Topper in board exams." },
      ];

      let cards = achievements
        .map(
          (a) => `
          <div class="achievement-card ${a.title === "State Topper" ? "gold" : ""}">
            <h3>${a.title}</h3>
            <p><b>Year:</b> ${a.year}</p>
            <p>${a.desc}</p>
          </div>`
        )
        .join("");

      content.innerHTML = `
        <h1>My Achievements</h1>
        <div class="achievements-grid">${cards}</div>`;
    }

    else if (page === "settings") {
      content.innerHTML = `
        <h1>Settings</h1>
        <form id="studentSettingsForm" class="settings-form">
          <label>Name</label>
          <input type="text" id="studentNameInput" placeholder="Enter name" value="${localStorage.getItem("username") || ""}">
          <button type="submit" class="btn">Update</button>
        </form>`;

      const form = document.getElementById("studentSettingsForm");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const newName = document.getElementById("studentNameInput").value.trim();
        if (newName) {
          localStorage.setItem("username", newName);
          alert("Profile updated successfully!");
        }
      });
    }

    else {
      content.innerHTML = `
        <h1>Student Dashboard</h1>
        <p>Hello ${localStorage.getItem("username")}! Here’s your summary.</p>`;
    }
  }
}
