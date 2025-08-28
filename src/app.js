if (typeof Ext !== 'undefined') {

    Ext.define('MyApp.model.Product', {
        extend: 'Ext.data.Model',

        fields: [
            { name: 'id', type: 'int' },
            { name: 'name', type: 'string' },
            { name: 'description', type: 'string' },
            { name: 'price', type: 'float' },
            { name: 'quantity', type: 'int' },
            { name: 'category', type: 'string' },
            { name: 'created', type: 'date', dateFormat: 'Y-m-d' }
        ],

        validators: {
            name: { type: 'length', min: 2 },
            price: { type: 'range', min: 0 },
            quantity: { type: 'range', min: 0 }
        }
    });

    Ext.define('MyApp.store.Products', {
        extend: 'Ext.data.Store',

        model: 'MyApp.model.Product',

        data: [
            { id: 1, name: 'Ноутбук HP EliteBook', description: 'Игровой ноутбук с процессором Intel i7', price: 45000.50, quantity: 15, category: 'Электроника', created: '2024-01-15' },
            { id: 2, name: 'Мышь Logitech MX Master', description: 'Беспроводная мышь для программистов', price: 2500.75, quantity: 0, category: 'Аксессуары', created: '2024-01-10' },
            { id: 3, name: 'Клавиатура Mechanical', description: 'Механическая клавиатура с RGB подсветкой', price: 3500.25, quantity: 75, category: 'Аксессуары', created: '2024-01-08' },
            { id: 4, name: 'Монитор Samsung 27"', description: '27-дюймовый игровой монитор 144Hz', price: 22000.00, quantity: 25, category: 'Электроника', created: '2024-01-05' },
            { id: 5, name: 'Наушники Sony WH-1000XM4', description: 'Беспроводные наушники с шумоподавлением', price: 18000.90, quantity: 8, category: 'Аудио', created: '2024-01-03' },
            { id: 6, name: 'Смартфон iPhone 15', description: 'Флагманский смартфон Apple', price: 89900.00, quantity: 0, category: 'Электроника', created: '2024-01-20' },
            { id: 7, name: 'Планшет iPad Air', description: 'Планшет для работы и творчества', price: 55000.00, quantity: 12, category: 'Электроника', created: '2024-01-18' },
            { id: 8, name: 'Внешний жесткий диск', description: 'Жесткий диск 2TB для хранения данных', price: 5000.00, quantity: 30, category: 'Комплектующие', created: '2024-01-12' }
        ],

        autoLoad: true,

        sorters: [{
            property: 'name',
            direction: 'ASC'
        }]
    });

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
            formBind: true,
            handler: function() {
                var form = this.up('form');
                onLoginButtonClick(form);
            }
        }]
    });

    Ext.define('MyApp.view.ProductFilters', {
        extend: 'Ext.form.Panel',
        alias: 'widget.productfilters',

        layout: {
            type: 'hbox',
            align: 'stretch'
        },
        padding: '10 10 5 10',
        border: false,

        items: [{
            xtype: 'numberfield',
            name: 'idFilter',
            fieldLabel: 'ID товара',
            labelWidth: 70,
            width: 200,
            emptyText: 'Введите ID',
            margin: '0 15 0 0',
            enableKeyEvents: true,
            listeners: {
                specialkey: function(field, e) {
                    if (e.getKey() === e.ENTER) {
                        applyFilters(field.up('productfilters'));
                    }
                }
            }
        }, {
            xtype: 'textfield',
            name: 'nameFilter',
            fieldLabel: 'Описание',
            labelWidth: 70,
            flex: 1,
            emptyText: 'Введите текст для поиска',
            enableKeyEvents: true,
            listeners: {
                specialkey: function(field, e) {
                    if (e.getKey() === e.ENTER) {
                        applyFilters(field.up('productfilters'));
                    }
                }
            }
        }, {
            xtype: 'button',
            text: 'Применить',
            margin: '0 0 0 15',
            handler: function() {
                applyFilters(this.up('productfilters'));
            }
        }, {
            xtype: 'button',
            text: 'Сбросить',
            margin: '0 0 0 10',
            handler: function() {
                resetFilters(this.up('productfilters'));
            }
        }]
    });

    Ext.define('MyApp.view.ProductGrid', {
        extend: 'Ext.grid.Panel',
        alias: 'widget.productgrid',

        store: Ext.create('MyApp.store.Products'),

        columns: [{
            text: 'ID',
            dataIndex: 'id',
            width: 60,
            sortable: true,
            align: 'center'
        }, {
            text: 'Имя',
            dataIndex: 'name',
            flex: 2,
            sortable: true,
            renderer: function(value, meta, record) {
                return '<b>' + value + '</b>';
            }
        }, {
            text: 'Описание',
            dataIndex: 'description',
            flex: 3,
            sortable: true
        }, {
            text: 'Цена',
            dataIndex: 'price',
            width: 100,
            sortable: true,
            align: 'right',
            renderer: function(value) {
                return Ext.util.Format.currency(value, '₽', 2);
            }
        }, {
            text: 'Кол-во',
            dataIndex: 'quantity',
            width: 80,
            sortable: true,
            align: 'center',
            renderer: function(value, meta, record) {
                if (value === 0) {
                    meta.style = 'background-color: #ffebee; color: #c62828; font-weight: bold;';
                    return '<span style="color: #c62828;">' + value + '</span>';
                } else if (value < 5) {
                    meta.style = 'background-color: #fff3e0; color: #ef6c00;';
                    return '<span style="color: #ef6c00;">' + value + '</span>';
                }
                return value;
            }
        }, {
            text: 'Категория',
            dataIndex: 'category',
            width: 120,
            sortable: true
        }, {
            text: 'Дата добавления',
            dataIndex: 'created',
            width: 120,
            sortable: true,
            renderer: Ext.util.Format.dateRenderer('d.m.Y')
        }],

        features: [{
            ftype: 'grouping',
            groupHeaderTpl: 'Категория: {name} ({rows.length} товар{[values.rows.length > 1 ? "а" : ""]})'
        }],

        viewConfig: {
            stripeRows: true,
            enableTextSelection: true,
            getRowClass: function(record) {
                if (record.get('quantity') === 0) {
                    return 'out-of-stock-row';
                } else if (record.get('quantity') < 5) {
                    return 'low-stock-row';
                }
                return '';
            }
        },

        dockedItems: [{
            xtype: 'toolbar',
            dock: 'top',
            items: [{
                text: 'Добавить',
                iconCls: 'x-fa fa-plus',
                handler: function() {
                    addNewProduct(this.up('grid'));
                }
            }, {
                text: 'Удалить',
                iconCls: 'x-fa fa-trash',
                handler: function() {
                    deleteSelectedProducts(this.up('grid'));
                }
            }, '->', {
                xtype: 'tbtext',
                itemId: 'productCountText',
                html: '<span style="color: #666;">Всего товаров: <b>0</b></span>'
            }]
        }, {
            xtype: 'productfilters',
            dock: 'top'
        }, {
            xtype: 'pagingtoolbar',
            dock: 'bottom',
            displayInfo: true,
            displayMsg: 'Показаны товары {0} - {1} из {2}',
            emptyMsg: 'Нет товаров для отображения'
        }],

        listeners: {
            cellclick: function(grid, td, cellIndex, record, tr, rowIndex, e) {
                // Исправлено: правильная проверка колонки
                var column = grid.headerCt.getHeaderAtIndex(cellIndex);
                if (column && column.dataIndex === 'name') {
                    var card = Ext.create('MyApp.view.ProductCard');
                    card.loadRecord(record);
                    card.show();
                }
            },
            afterrender: function(grid) {
                updateProductCount(grid);
                grid.getStore().on('load', function() {
                    updateProductCount(grid);
                });
            }
        }
    });

    Ext.define('MyApp.view.MainPanel', {
        extend: 'Ext.panel.Panel',
        alias: 'widget.mainpanel',

        layout: 'border',

        initComponent: function() {
            var me = this;
            me.tabCounter = 1;

            me.items = [{
                region: 'north',
                xtype: 'toolbar',
                height: 50,
                items: [{
                    text: 'Товары',
                    iconCls: 'x-fa fa-cube',
                    handler: function() {
                        openProductTab(this);
                    }
                }, '->', {
                    text: 'Выход',
                    iconCls: 'x-fa fa-sign-out',
                    margin: '0 10 0 0',
                    handler: function() {
                        onLogoutButtonClick();
                    }
                }]
            }, {
                region: 'center',
                xtype: 'tabpanel',
                itemId: 'mainTabPanel',
                items: [{
                    title: 'Главная',
                    html: '<div style="padding:20px;text-align:center;"><h1>Добро пожаловать!</h1><p>Используйте кнопку "Товары" для работы с товарами.</p></div>',
                    iconCls: 'x-fa fa-home'
                }]
            }];

            me.callParent();
        }
    });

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

    Ext.define('MyApp.view.ProductCard', {
        extend: 'Ext.window.Window',
        alias: 'widget.productcard',

        title: 'Карточка товара',
        modal: true,
        width: 400,
        layout: 'fit',
        resizable: false,

        config: {
            record: null
        },

        initComponent: function() {
            var me = this;

            me.items = [{
                xtype: 'form',
                bodyPadding: 15,
                defaults: {
                    anchor: '100%',
                    labelWidth: 100
                },
                items: [{
                    xtype: 'displayfield',
                    name: 'id',
                    fieldLabel: 'ID'
                }, {
                    xtype: 'displayfield',
                    name: 'name',
                    fieldLabel: 'Имя'
                }, {
                    xtype: 'displayfield',
                    name: 'description',
                    fieldLabel: 'Описание'
                }, {
                    xtype: 'numberfield',
                    name: 'price',
                    fieldLabel: 'Цена',
                    minValue: 0,
                    decimalPrecision: 2,
                    allowBlank: false
                }, {
                    xtype: 'numberfield',
                    name: 'quantity',
                    fieldLabel: 'Кол-во',
                    minValue: 0,
                    allowDecimals: false,
                    allowBlank: false
                }, {
                    xtype: 'displayfield',
                    name: 'category',
                    fieldLabel: 'Категория'
                }, {
                    xtype: 'displayfield',
                    name: 'created',
                    fieldLabel: 'Дата добавления',
                    renderer: Ext.util.Format.dateRenderer('d.m.Y')
                }]
            }];

            me.buttons = [{
                text: 'Сохранить',
                handler: function() {
                    var form = me.down('form');
                    if (form.isValid()) {
                        var values = form.getValues();
                        var record = me.getRecord();

                        var modified = false;
                        ['price', 'quantity'].forEach(function(field) {
                            if (record.get(field) != values[field]) {
                                modified = true;
                                record.set(field, values[field]);
                            }
                        });

                        if (modified) {
                            Ext.Msg.alert('Изменения', 'Данные были изменены и сохранены.');
                        }
                        me.close();
                    }
                }
            }, {
                text: 'Отмена',
                handler: function() {
                    me.close();
                }
            }];

            me.callParent();
        },

        loadRecord: function(record) {
            this.setRecord(record);
            this.down('form').loadRecord(record);
        }
    });


    function applyFilters(filterPanel) {
        var form = filterPanel.getForm();
        var values = form.getValues();
        var grid = filterPanel.up('grid');
        var store = grid.getStore();

        store.clearFilter(true);

        var filters = [];

        if (values.idFilter) {
            filters.push({
                id: 'idFilter',
                property: 'id',
                value: parseInt(values.idFilter),
                exactMatch: true
            });
        }

        if (values.nameFilter) {
            filters.push({
                id: 'nameFilter',
                property: 'description',
                value: values.nameFilter,
                anyMatch: true,
                caseSensitive: false
            });
        }

        if (filters.length > 0) {
            store.addFilter(filters);
        }
    }

    function resetFilters(filterPanel) {
        var form = filterPanel.getForm();
        form.reset();
        var grid = filterPanel.up('grid');
        grid.getStore().clearFilter();
    }

    function updateProductCount(grid) {
        var toolbar = grid.down('toolbar');
        var countText = toolbar.down('tbtext');
        if (countText) {
            countText.update('<span style="color: #666;">Всего товаров: <b>' +
                grid.getStore().getTotalCount() + '</b></span>');
        }
    }

    function addNewProduct(grid) {
        var store = grid.getStore();
        var newId = Math.max.apply(Math, store.collect('id')) + 1;

        store.add({
            id: newId,
            name: 'Новый товар',
            description: 'Описание нового товара',
            price: 0,
            quantity: 0,
            category: 'Другое',
            created: new Date()
        });
    }

    function deleteSelectedProducts(grid) {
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

    function onLoginButtonClick(form) {
        var values = form.getValues();

        if (values.username === 'admin' && values.password === 'padmin') {
            var viewport = Ext.ComponentQuery.query('viewport')[0];
            viewport.showMainPanel();
        } else {
            Ext.Msg.show({
                title: 'Ошибка',
                msg: 'Неверный логин или пароль',
                icon: Ext.Msg.ERROR,
                buttons: Ext.Msg.OK
            });
            form.down('field[name=password]').setValue('');
        }
    }

    function onLogoutButtonClick() {
        var viewport = Ext.ComponentQuery.query('viewport')[0];
        viewport.showLoginForm();

        Ext.Msg.show({
            title: 'Выход',
            msg: 'Вы успешно вышли из системы.',
            icon: Ext.Msg.INFO,
            buttons: Ext.Msg.OK
        });
    }

    function openProductTab(button) {
        var panel = button.up('mainpanel') || Ext.ComponentQuery.query('mainpanel')[0];
        if (!panel) return;

        var tabPanel = panel.down('tabpanel');
        var tabId = 'products-tab-' + panel.tabCounter++;

        var productGrid = Ext.create('MyApp.view.ProductGrid', {
            title: 'Товары ' + (panel.tabCounter - 1),
            closable: true,
            id: tabId
        });

        tabPanel.add(productGrid);
        tabPanel.setActiveTab(tabId);
    }

    Ext.util.CSS.createStyleSheet(`
        .out-of-stock-row .x-grid-cell {
            background-color: #ffebee !important;
        }
        .low-stock-row .x-grid-cell {
            background-color: #fff3e0 !important;
        }
        .x-grid-row-selected .out-of-stock-row .x-grid-cell,
        .x-grid-row-selected .low-stock-row .x-grid-cell {
            background-color: #bbdefb !important;
        }
    `);

    Ext.onReady(function() {
        console.log('Ext JS loaded, creating viewport...');
        Ext.create('MyApp.view.Viewport');
    });

} else {
    console.error('Ext JS not loaded!');
    document.body.innerHTML = '<div style="padding:20px;color:red;"><h2>Error: Ext JS not loaded</h2><p>Please check console for details.</p></div>';
}