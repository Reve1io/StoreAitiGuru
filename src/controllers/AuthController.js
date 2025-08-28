Ext.define('MyApp.controller.AuthController', {
    extend: 'Ext.app.Controller',

    views: ['LoginForm', 'MainPanel'],

    refs: [{
        ref: 'viewport',
        selector: 'viewport'
    }],

    init: function() {
        this.control({
            'loginform button[text=Войти]': {
                click: this.onLogin
            },
            'mainpanel button[action=logout]': {
                click: this.onLogout
            }
        });
    },

    onLogin: function(button) {
        var form = button.up('form');
        var values = form.getValues();

        this.login(values);
    },

    login: function(credentials) {
        var me = this;

        // Проверка логина и пароля
        if (credentials.username === 'admin' && credentials.password === 'padmin') {
            // Успешная авторизация
            me.showMainPanel();
        } else {
            // Неверные credentials
            Ext.Msg.show({
                title: 'Ошибка авторизации',
                msg: 'Неверный логин или пароль. Попробуйте снова.',
                icon: Ext.Msg.ERROR,
                buttons: Ext.Msg.OK
            });

            // Очищаем поле пароля
            var form = me.getViewport().down('loginform');
            if (form) {
                form.down('field[name=password]').setValue('');
            }
        }
    },

    showMainPanel: function() {
        var viewport = this.getViewport();
        viewport.showMainPanel();
    },

    onLogout: function() {
        var viewport = this.getViewport();
        viewport.showLoginForm();

        // Очищаем форму логина
        var loginForm = viewport.down('loginform');
        if (loginForm) {
            loginForm.getForm().reset();
        }

        Ext.Msg.show({
            title: 'Выход',
            msg: 'Вы успешно вышли из системы.',
            icon: Ext.Msg.INFO,
            buttons: Ext.Msg.OK
        });
    }
});