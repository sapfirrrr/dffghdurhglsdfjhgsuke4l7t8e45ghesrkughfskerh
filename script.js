// ---------- БУРГЕР-МЕНЮ ----------
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// ---------- ДАННЫЕ УСЛУГ ----------
const servicesData = [
    { id: 1, name: 'Первичная консультация', price: '1 000 ₽', category: 'diagnostics' },
    { id: 2, name: 'Диагностика (КТ / 3D-снимок)', price: '3 500 ₽', category: 'diagnostics' },
    { id: 3, name: 'Лечение кариеса (1 зуб)', price: '4 500 ₽', category: 'treatment' },
    { id: 4, name: 'Эндодонтия (лечение каналов)', price: '8 000 ₽', category: 'treatment' },
    { id: 5, name: 'Установка импланта', price: '45 000 ₽', category: 'implantation' },
    { id: 6, name: 'Имплантация «под ключ»', price: '85 000 ₽', category: 'implantation' },
    { id: 7, name: 'Коронка циркониевая', price: '35 000 ₽', category: 'prosthetics' },
    { id: 8, name: 'Виниры (1 зуб)', price: '25 000 ₽', category: 'prosthetics' },
    { id: 9, name: 'Детская профилактика', price: '2 500 ₽', category: 'children' },
    { id: 10, name: 'Удаление молочного зуба', price: '1 500 ₽', category: 'children' },
    { id: 11, name: 'Проф. гигиена (AirFlow)', price: '5 000 ₽', category: 'treatment' },
    { id: 12, name: 'Отбеливание Zoom', price: '18 000 ₽', category: 'treatment' },
];

// ---------- РЕНДЕР ТАБЛИЦЫ ----------
const tbody = document.getElementById('servicesList');

function renderServices(category = 'all') {
    const filtered = category === 'all'
        ? servicesData
        : servicesData.filter(item => item.category === category);

    tbody.innerHTML = filtered.map(item => `
        <tr>
            <td class="service-name">${item.name}</td>
            <td class="service-price">${item.price}</td>
            <td class="service-action">
                <button class="btn btn--primary btn--small book-btn" data-service="${item.name}">Записаться</button>
            </td>
        </tr>
    `).join('');

    // Вешаем обработчики на кнопки "Записаться" в таблице
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const serviceName = btn.dataset.service;
            openModal(serviceName);
        });
    });
}

// ---------- ФИЛЬТРАЦИЯ ----------
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');
        renderServices(btn.dataset.filter);
    });
});

// ---------- МОДАЛЬНОЕ ОКНО ----------
const modal = document.getElementById('appointmentModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const floatingBtn = document.getElementById('floatingBtn');
const modalService = document.getElementById('modalService');

function openModal(serviceName = '') {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (serviceName) {
        // Пытаемся найти соответствующий option
        const options = modalService.options;
        for (let opt of options) {
            if (opt.text.toLowerCase().includes(serviceName.toLowerCase().slice(0, 10))) {
                modalService.value = opt.value;
                break;
            }
        }
    }
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

modalOverlay.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);
floatingBtn.addEventListener('click', () => openModal());

// Закрытие по Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ---------- ФОРМА В МОДАЛКЕ ----------
const form = document.getElementById('appointmentForm');
const successBlock = document.getElementById('formSuccess');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('modalName').value.trim();
    const phone = document.getElementById('modalPhone').value.trim();

    if (!name || name.length < 2) {
        alert('Пожалуйста, введите ваше имя (минимум 2 символа).');
        return;
    }
    if (!phone || phone.length < 5) {
        alert('Пожалуйста, введите номер телефона.');
        return;
    }

    const formData = {
        name: name,
        phone: phone,
        service: document.getElementById('modalService').value,
        message: document.getElementById('modalMessage').value.trim()
    };

    console.log('✅ Заявка в ArtSmileClinic:', formData);

    form.reset();
    form.style.display = 'none';
    successBlock.classList.remove('hidden');

    // Автоматически закрыть через 3 секунды
    setTimeout(() => {
        closeModal();
        // Сброс формы для следующего раза
        setTimeout(() => {
            form.style.display = 'flex';
            successBlock.classList.add('hidden');
        }, 300);
    }, 2500);
});

// ---------- МАСКА ТЕЛЕФОНА ----------
const phoneInput = document.getElementById('modalPhone');
phoneInput.addEventListener('input', function() {
    let raw = this.value.replace(/\D/g, '');
    if (raw.length > 11) raw = raw.slice(0, 11);
    let formatted = '';
    if (raw.length > 0) {
        formatted = '+7';
        if (raw.length > 1) {
            formatted += ' (' + raw.slice(1, 4);
        }
        if (raw.length >= 5) {
            formatted += ') ' + raw.slice(4, 7);
        }
        if (raw.length >= 8) {
            formatted += '-' + raw.slice(7, 9);
        }
        if (raw.length >= 10) {
            formatted += '-' + raw.slice(9, 11);
        }
        this.value = formatted;
    }
});

// ---------- ИНИЦИАЛИЗАЦИЯ ----------
renderServices();

// Подсветка активной ссылки при скролле
const sections = ['services', 'promotions', 'doctors', 'contacts'];
const navLinks = document.querySelectorAll('.nav__link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 120) {
                current = id;
            }
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('nav__link--active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('nav__link--active');
        }
    });
});