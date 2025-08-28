Ext.define('MyApp.view.LoginForm', {
    extend: 'Ext.form.Panel',
    alias: 'widget.loginform',

    title: 'Вход в систему',
    frame: true,
    width: 400,
    bodyPadding: 20,
    defaultType: 'textfield',

    fieldDefaults: {
        labelWidth: 80,
        anchor: '100%',
        allowBlank: false
    },

    items: [{
        fieldLabel: 'Логин',
        name: 'username',
        emptyText: 'Введите логин',
        vtype: 'alphanum',
        minLength: 3,
        maxLength: 20
    }, {
        fieldLabel: 'Пароль',
        name: 'password',
        inputType: 'password',
        emptyText: 'Введите пароль',
        minLength: 6,
        maxLength: 20
    }],

    buttons: [{
        text: 'Войти',
        formBind: true, // Кнопка активна только при валидной форме
        handler: function() {
            var form = this.up('form');
            var values = form.getValues();

            // Вызываем контроллер для проверки авторизации
            Ext.getApplication().getController('AuthController').login(values);
        }
    }],

    initComponent: function() {
        var me = this;

        // Центрируем форму
        me.x = (Ext.getBody().getViewSize().width - me.width) / 2;
        me.y = (Ext.getBody().getViewSize().height - me.height) / 3;

        me.callParent();
    }
});