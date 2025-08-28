Ext.define('MyApp.view.Viewport', {
    extend: 'Ext.container.Viewport',

    layout: 'fit',

    initComponent: function() {
        var me = this;

        me.items = [{
            xtype: 'container',
            itemId: 'mainContainer',
            layout: 'fit'
        }];

        me.callParent();

        // Показываем форму логина при запуске
        me.showLoginForm();
    },

    showLoginForm: function() {
        var container = this.down('#mainContainer');
        container.removeAll();
        container.add({
            xtype: 'loginform'
        });
    },

    showMainPanel: function() {
        var container = this.down('#mainContainer');
        container.removeAll();
        container.add({
            xtype: 'mainpanel'
        });
    }
});