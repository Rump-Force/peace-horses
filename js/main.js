new WOW({
	animateClass: 'animate__animated',
	// Если нужно — можно задать класс по умолчанию
}).init()

let resizeTimer
window.addEventListener('resize', () => {
	document.body.classList.add('stop-transitions')

	clearTimeout(resizeTimer)
	resizeTimer = setTimeout(() => {
		document.body.classList.remove('stop-transitions')
	}, 400) // удаляем класс через 400мс после остановки ресайза
})

const openButton = document.querySelector('.mobil__button')
const menuMobil = document.querySelector('.menu__items')
const closeBtn = document.querySelector('.mobil__menu-close')
const overlay = document.querySelector('.overlay')

function closeMenu() {
	menuMobil.classList.remove('active')
	overlay.classList.remove('overlay--active')
	document.body.style.overflow = '' // Возвращаем скролл
}

openButton.addEventListener('click', () => {
	menuMobil.classList.add('active')
	overlay.classList.add('overlay--active')
	document.body.style.overflow = 'hidden' // Запрещаем скролл
})

closeBtn.addEventListener('click', closeMenu)
overlay.addEventListener('click', closeMenu)

document.addEventListener('keydown', event => {
	if (event.key === 'Escape' && menuMobil.classList.contains('active')) {
		closeMenu()
	}
})

// Инициализация верхнего слайдера
const swiperTop = new Swiper('.swiper-top', {
	slidesPerView: 'auto', // Важно для разной ширины
	spaceBetween: 5,
	freeMode: true, // Свободная прокрутка
	grabCursor: true,
})

// Инициализация нижнего слайдера
const swiperBottom = new Swiper('.swiper-bottom', {
	slidesPerView: 'auto',
	spaceBetween: 5,
	freeMode: true,
	grabCursor: true,
})

// Связка контроллеров
swiperTop.controller.control = swiperBottom
swiperBottom.controller.control = swiperTop

Fancybox.bind("[data-fancybox='gallery']", {
	// Настройки интерфейса
	Toolbar: {
		display: {
			left: ['infobar'],
			middle: [],
			right: ['slideshow', 'fullscreen', 'thumbs', 'close'], // "close" — это ваш крестик
		},
	},

	// Поведение при клике на задний фон
	Click: {
		backdrop: 'close', // При клике на пустом месте галерея закроется
	},

	// Настройка анимации появления/исчезновения
	showClass: 'f-fadeIn',
	hideClass: 'f-fadeOut',
})

var horses = new Swiper('.horsesSwiper', {
	slidesPerView: 3,
	spaceBetween: 30,
	loop: true,
	navigation: {
		nextEl: '.horses__next',
		prevEl: '.horses__prev',
	},
	pagination: {
		el: '.horses-pagination',
		clickable: true,
	},
	breakpoints: {
		769: {
			slidesPerView: 3,
		},
		768: {
			slidesPerView: 2.8,
			spaceBetween: 20,
		},
		690: {
			slidesPerView: 2,
		},
		480: {
			slidesPerView: 2,
		},
		430: {
			slidesPerView: 1.3,
		},
		320: {
			slidesPerView: 1,
		},
		120: {
			slidesPerView: 1,
		},
	},
})

document.addEventListener('DOMContentLoaded', () => {
	const form = document.querySelector('.form')
	const nameInput = document.querySelector('#username')
	const phoneInput = document.querySelector('#phone')
	const checkbox = document.querySelector('#checkbox')

	form.addEventListener('submit', e => {
		let hasError = false

		// 1. Валидация Имени (Разрешаем буквы и пробелы)
		const nameRegExp = /^[a-zA-Zа-яА-ЯёЁ\s\-]+$/
		if (!nameRegExp.test(nameInput.value.trim()) || nameInput.value.trim().length < 2) {
			showError(nameInput)
			hasError = true
		} else {
			hideError(nameInput)
		}

		// 2. Валидация Телефона (Разрешаем цифры и спецсимволы + - ( ) )
		const phoneRegExp = /^[0-9+()-\s]+$/
		// Проверяем на формат И на то, что поле не пустое
		if (!phoneRegExp.test(phoneInput.value.trim()) || phoneInput.value.trim().length < 5) {
			showError(phoneInput)
			hasError = true
		} else {
			hideError(phoneInput)
		}

		// 3. Валидация Чекбокса
		const checkboxGroup = checkbox.closest('.input__checkbox')
		if (!checkbox.checked) {
			checkboxGroup.classList.add('error')
			hasError = true
		} else {
			checkboxGroup.classList.remove('error')
		}

		// Если есть хоть одна ошибка — не отправляем форму
		if (hasError) {
			e.preventDefault()
			console.log('Форма содержит ошибки, отправка отменена')
		} else {
			alert('Форма успешно отправлена!')
		}
	})

	// Функции для управления классами
	function showError(input) {
		const parent = input.closest('.input__group')
		if (parent) parent.classList.add('error')
	}

	function hideError(input) {
		const parent = input.closest('.input__group')
		if (parent) parent.classList.remove('error')
	}

	// Убираем красную подсветку при исправлении данных
	nameInput.addEventListener('input', () => hideError(nameInput))
	phoneInput.addEventListener('input', () => hideError(phoneInput))
	checkbox.addEventListener('change', () => {
		if (checkbox.checked) checkbox.closest('.input__checkbox').classList.remove('error')
	})
})

var clientsSwiper = new Swiper('.clientsSwiper', {
	slidesPerView: 2,
	spaceBetween: 30,
	loop: true,
	navigation: {
		nextEl: '.clients__next',
		prevEl: '.clients__prev',
	},
	pagination: {
		el: '.clients-pagination',
		clickable: true,
	},
	breakpoints: {
		1340: {
			spaceBetween: 30,
		},
		1240: {
			spaceBetween: 30,
		},
		1000: {
			spaceBetween: 20,
		},
		768: {
			slidesPerView: 2,
			spaceBetween: 20,
		},
		650: {
			slidesPerView: 1.3,
			spaceBetween: 20,
		},
		480: {
			slidesPerView: 1.2,
			spaceBetween: 20,
		},
		120: {
			slidesPerView: 1,
		},
	},
})

const popup = document.getElementById('popup')
const popupText = popup.querySelector('.popup__text')

document.querySelectorAll('.clients__button').forEach(btn => {
	btn.addEventListener('click', () => {
		popupText.textContent = btn.dataset.full
		popup.classList.add('active')
	})
})

popup.querySelector('.popup__close').addEventListener('click', () => {
	popup.classList.remove('active')
})

const openButtonModal = document.querySelectorAll('.ModOpen')
const modal = document.getElementById('popupSimp')
const closeModalBtn = document.getElementById('closePopup')
// overlay уже объявлен в другом месте, не объявляем заново!

// функция закрытия модалки
function closeModal() {
	modal.classList.remove('active_Modal')
	overlay.classList.remove('overlay--active')
}

// открыть
openButtonModal.forEach(button => {
	button.addEventListener('click', () => {
		modal.classList.add('active_Modal')
		overlay.classList.add('overlay--active')
	})
})

// закрыть по кнопке
closeModalBtn.addEventListener('click', closeModal)

// закрыть по клику на фон модалки
modal.addEventListener('click', e => {
	if (e.target === modal) {
		closeModal()
	}
})

// закрыть по клику на overlay
overlay.addEventListener('click', () => {
	if (modal.classList.contains('active_Modal')) {
		closeModal()
	}
})

// закрыть по Escape
document.addEventListener('keydown', event => {
	if (event.key === 'Escape' && modal.classList.contains('active_Modal')) {
		closeModal()
	}
})
