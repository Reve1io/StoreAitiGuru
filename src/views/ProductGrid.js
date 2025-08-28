Ext.define('MyApp.view.ProductGrid', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.productgrid',

    requires: [
        'Ext.grid.plugin.CellEditing',
        'Ext.form.field.Text',
        'Ext.form.field.Number',
        'Ext.form.field.Date'
    ],

    store: 'Products',

    columns: [{
        text: 'ID',
        dataIndex: 'id',
        width: 50
    }, {
        text: 'Название',
        dataIndex: 'name',
        flex: 2,
        editor: 'textfield'
    }, {
        text: 'Категория',
        dataIndex: 'category',
        flex: 1,
        editor: {
            xtype: 'combobox',
            store: ['Электроника', 'Аксессуары', 'Аудио', 'Офис', 'Другое'],
            allowBlank: false
        }
    }, {
        text: 'Цена',
        dataIndex: 'price',
        width: 100,
        renderer: function(value) {
            return Ext.util.Format.currency(value, '₽', 2);
        },
        editor: {
            xtype: 'numberfield',
            minValue: 0,
            decimalPrecision: 2
        }
    }, {
        text: 'На складе',
        dataIndex: 'stock',
        width: 80,
        editor: {
            xtype: 'numberfield',
            minValue: 0
        }
    }, {
        text: 'Описание',
        dataIndex: 'description',
        flex: 3,
        editor: 'textfield'
    }, {
        text: 'Дата добавления',
        dataIndex: 'created',
        width: 120,
        renderer: Ext.util.Format.dateRenderer('d.m.Y'),
        editor: {
            xtype: 'datefield',
            format: 'Y-m-d'
        }
    }],

    plugins: [{
        ptype: 'cellediting',
        clicksToEdit: 1
    }],

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [{
            text: 'Добавить',
            iconCls: 'x-fa fa-plus',
            handler: function() {
                var grid = this.up('grid');
                var store = grid.getStore();

                store.add({
                    name: 'Новый товар',
                    category: 'Другое',
                    price: 0,
                    stock: 0,
                    created: new Date()
                });

                grid.plugins[0].startEdit(store.getCount() - 1, 1);
            }
        }, {
            text: 'Удалить',
            iconCls: 'x-fa fa-trash',
            handler: function() {
                var grid = this.up('grid');
                var selection = grid.getSelectionModel().getSelection();

                if (selection.length > 0) {
                    Ext.Msg.confirm('Подтверждение', 'Удалить выбранные товары?', function(btn) {
                        if (btn === 'yes') {
                            grid.getStore().remove(selection);
                        }
                    });
                } else {
                    Ext.Msg.alert('Информация', 'Выберите товары для удаления');
                }
            }
        }, '->', {
            text: 'Обновить',
            iconCls: 'x-fa fa-refresh',
            handler: function() {
                this.up('grid').getStore().load();
            }
        }]
    }, {
        xtype: 'pagingtoolbar',
        dock: 'bottom',
        store: 'Products',
        displayInfo: true
    }],

    initComponent: function() {
        var me = this;

        me.callParent();

        // Контекстное меню
        me.on('itemcontextmenu', function(view, record, item, index, e) {
            e.stopEvent();

            Ext.create('Ext.menu.Menu', {
                items: [{
                    text: 'Редактировать',
                    iconCls: 'x-fa fa-edit',
                    handler: function() {
                        me.plugins[0].startEdit(record, 1);
                    }
                }, {
                    text: 'Удалить',
                    iconCls: 'x-fa fa-trash',
                    handler: function() {
                        me.getStore().remove(record);
                    }
                }]
            }).showAt(e.getXY());
        });
    }
});