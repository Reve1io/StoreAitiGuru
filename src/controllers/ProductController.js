Ext.define('MyApp.controller.ProductController', {
    extend: 'Ext.app.Controller',

    views: ['ProductGrid'],

    refs: [{
        ref: 'tabPanel',
        selector: 'mainpanel > tabpanel'
    }],

    init: function() {
        this.tabCounter = 1;
    },

    openProductTab: function() {
        var tabPanel = this.getTabPanel();
        var tabId = 'products-tab-' + this.tabCounter++;

        var productGrid = Ext.create('MyApp.view.ProductGrid', {
            title: 'Товары ' + (this.tabCounter - 1),
            closable: true,
            id: tabId
        });

        tabPanel.add(productGrid);
        tabPanel.setActiveTab(tabId);
    }
});