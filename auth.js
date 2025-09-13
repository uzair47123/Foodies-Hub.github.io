document.addEventListener('DOMContentLoaded', () => {
  const USER_KEY = 'pd_user';
  const MODAL_FLAG = 'pd_modalShown';

  const getUser = () => JSON.parse(localStorage.getItem(USER_KEY) || 'null');

  // Navbar update
  function updateNav() {
    const nav = document.getElementById('navAuth');
    const user = getUser();
    if (!nav) return;
    if (user) {
      nav.innerHTML = `
        <div class="user-badge">${user.name[0].toUpperCase()}</div>
        <span class="text-white">${user.name}</span>
        <a href="#" id="logoutBtn" class="btn btn-sm btn-outline-light ms-2">Logout</a>
      `;
      document.getElementById('logoutBtn').onclick = () => {
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem(MODAL_FLAG);
        location.reload();
      };
    }
  }

  // Modal show on first visit
  function maybeShowModal() {
    if (getUser()) return;
    if (localStorage.getItem(MODAL_FLAG)) return;
    const modalEl = document.getElementById('signupModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
      localStorage.setItem(MODAL_FLAG, '1');
    }
  }

  // Form submit
  const form = document.getElementById('signupForm');
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById('suName').value;
      const email = document.getElementById('suEmail').value;
      const password = document.getElementById('suPassword').value;
      if (!name || !email || !password) return alert("Fill all fields!");
      localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
      bootstrap.Modal.getInstance(document.getElementById('signupModal')).hide();
      updateNav();
    };
  }

  // Skip button
  const skip = document.getElementById('skipSignup');
  if (skip) skip.onclick = () => {
    localStorage.setItem(MODAL_FLAG, '1');
    bootstrap.Modal.getInstance(document.getElementById('signupModal')).hide();
  };

  updateNav();
  maybeShowModal();
});
