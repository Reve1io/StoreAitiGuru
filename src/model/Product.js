Ext.define('MyApp.model.Product', {
    extend: 'Ext.data.Model',

    fields: [
        { name: 'id', type: 'int' },
        { name: 'name', type: 'string' },
        { name: 'category', type: 'string' },
        { name: 'price', type: 'float' },
        { name: 'stock', type: 'int' },
        { name: 'description', type: 'string' },
        { name: 'created', type: 'date', dateFormat: 'Y-m-d' }
    ],

    validators: {
        name: { type: 'length', min: 2 },
        price: { type: 'range', min: 0 },
        stock: { type: 'range', min: 0 }
    }
});