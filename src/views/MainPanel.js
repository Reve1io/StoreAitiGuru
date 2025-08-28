Ext.define('MyApp.view.MainPanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.mainpanel',

    requires: ['MyApp.view.ProductGrid'],

    layout: 'border',

    initComponent: function() {
        var me = this;

        me.items = [{
            region: 'north',
            xtype: 'toolbar',
            height: 50,
            items: [{
                text: 'Товары',
                iconCls: 'x-fa fa-cube',
                handler: function() {
                    Ext.getApplication().getController('ProductController').openProductTab();
                }
            }, '->', // Spring
                {
                    text: 'Выход',
                    action: 'logout',
                    iconCls: 'x-fa fa-sign-out',
                    margin: '0 10 0 0'
                }]
        }, {
            region: 'center',
            xtype: 'tabpanel',
            itemId: 'mainTabPanel',
            items: [{
                title: 'Главная',
                html: '<div style="padding:20px;text-align:center;">' +
                    '<h1>Добро пожаловать в систему управления товарами!</h1>' +
                    '<p>Для работы с товарами нажмите кнопку "Товары" в панели инструментов.</p>' +
                    '</div>',
                iconCls: 'x-fa fa-home'
            }]
        }];

        me.callParent();
    }
});