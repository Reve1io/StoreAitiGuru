Ext.define('MyApp.store.Products', {
    extend: 'Ext.data.Store',

    model: 'MyApp.model.Product',

    data: [
        { id: 1, name: 'Ноутбук HP', category: 'Электроника', price: 45000, stock: 15, description: 'Игровой ноутбук', created: '2024-01-15' },
        { id: 2, name: 'Мышь Logitech', category: 'Аксессуары', price: 2500, stock: 100, description: 'Беспроводная мышь', created: '2024-01-10' },
        { id: 3, name: 'Клавиатура', category: 'Аксессуары', price: 3500, stock: 75, description: 'Механическая клавиатура', created: '2024-01-08' },
        { id: 4, name: 'Монитор Samsung', category: 'Электроника', price: 22000, stock: 25, description: '27-дюймовый монитор', created: '2024-01-05' },
        { id: 5, name: 'Наушники Sony', category: 'Аудио', price: 8000, stock: 50, description: 'Беспроводные наушники', created: '2024-01-03' }
    ],

    autoLoad: true,

    sorters: [{
        property: 'name',
        direction: 'ASC'
    }],

    filters: [{
        property: 'stock',
        value: 0,
        operator: '>'
    }]
});