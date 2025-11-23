console.log('=== THEME.JS ЗАГРУЖЕН ===');

// Объект для управления темой приложения
const ThemeManager = {
    DARK_MODE_KEY: 'darkMode',
    DARK_MODE_CLASS: 'dark-mode',

    init() {
        console.log('1. ThemeManager.init() вызван');
        
        // Применяем сохраненную тему при загрузке страницы
        this.applyThemeFromStorage();
        
        // Добавляем стили для тёмного режима в документ
        this.injectDarkModeStyles();
        
        // Подключаем обработчик для кнопки переключения темы
        this.attachToggleButton();
        
        console.log('2. Инициализация завершена');
    },

    applyThemeFromStorage() {
        const isDarkMode = localStorage.getItem(this.DARK_MODE_KEY) === 'true';
        console.log('3. Тема из localStorage:', isDarkMode);
        
        if (isDarkMode) {
            document.body.classList.add(this.DARK_MODE_CLASS);
            console.log('4. Добавлен класс dark-mode');
        }
    },

    injectDarkModeStyles() {
        console.log('5. injectDarkModeStyles вызван');
        
        if (document.getElementById('theme-manager-styles')) {
            console.log('6. Стили уже добавлены');
            return;
        }

        const styleElement = document.createElement('style');
        styleElement.id = 'theme-manager-styles';
        
        styleElement.textContent = `
            body.dark-mode {
                background-color: #0a1929 !important;
                color: #e5e5e5 !important;
            }
            body.dark-mode header {
                background-color: #061220 !important;
            }
            body.dark-mode footer {
                background-color: #061220 !important;
            }
            body.dark-mode .bg-white {
                background-color: #1e3a5c !important;
            }
            body.dark-mode [style*="color: #092D68"] {
                color: #e5e5e5 !important;
            }
        `;
        
        document.head.appendChild(styleElement);
        console.log('7. Стили добавлены в head');
    },
    attachToggleButton() {
        const toggleButton = document.getElementById('darkModeToggle');
        if (toggleButton) {
            toggleButton.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Клик по кнопке темы!');
                this.toggleTheme();
            });
            this.updateToggleIcon(); // ← ИСПРАВЛЕНО
        }
    },

    toggleTheme() {
        console.log('12. toggleTheme вызван');
        document.body.classList.toggle(this.DARK_MODE_CLASS);
        
        const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
        console.log('13. Тёмный режим:', isDarkMode);
        
        localStorage.setItem(this.DARK_MODE_KEY, isDarkMode);
        this.updateToggleIcon();
        
        console.log('14. Тема переключена, сохранена в localStorage');
    },

    updateToggleIcon() {
        const toggleButton = document.getElementById('darkModeToggle');
        if (toggleButton) {
            const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
            const icon = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            toggleButton.innerHTML = icon;
            console.log('15. Иконка обновлена:', isDarkMode ? 'солнце' : 'луна');
        }
    }
};

// Инициализируем ThemeManager при загрузке DOM
console.log('=== ДОБАВЛЯЕМ EVENT LISTENER ===');
document.addEventListener('DOMContentLoaded', () => {
    console.log('=== DOMContentLoaded СРАБОТАЛ ===');
    ThemeManager.init();
});

console.log('=== THEME.JS ВЫПОЛНЕН ===');