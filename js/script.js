
        // Elementos del menú
        const menuBtn = document.getElementById('menuBtn');
        const navMenu = document.getElementById('navMenu');

        // Elementos del Modal
        const loginModal = document.getElementById('loginModal');
        const openLogin = document.getElementById('openLogin');
        const closeModal = document.getElementById('closeModal');
        const loginForm = document.getElementById('loginForm');

        // Lógica del menú móvil
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuBtn.classList.toggle('bi-list');
            menuBtn.classList.toggle('bi-x-lg');
        });

        function closeMenu() {
            navMenu.classList.remove('active');
            menuBtn.classList.add('bi-list');
            menuBtn.classList.remove('bi-x-lg');
        }

        // Lógica del Modal
        openLogin.addEventListener('click', () => {
            loginModal.classList.add('active');
            closeMenu(); // Cierra el menú móvil si está abierto
        });

        closeModal.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });

        // Cerrar modal al hacer clic fuera de la caja
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });

        // Simulación de envío de formulario
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const box = document.createElement('div');
            box.style.cssText = "position:fixed; top:20px; right:20px; background:aquamarine; color:#000; padding:15px; border-radius:5px; z-index:3000;";
            box.innerText = "Simulando inicio de sesión...";
            document.body.appendChild(box);
            
            setTimeout(() => {
                box.remove();
                loginModal.classList.remove('active');
            }, 2000);
        });