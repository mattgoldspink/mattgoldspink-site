var statsFields = [{name: 'all recorded offences', mapping: 'stats["all-recorded-offences"]', type: 'int'},
		{name: 'burglary', mapping: 'stats["burglary"]', type: 'int'},
		{name: 'criminal damage', mapping: 'stats["criminal-damage"]', type: 'int'},
		{name: 'drugs', mapping: 'stats["drugs"]', type: 'int'},
		{name: 'fraud or forgery', mapping: 'stats["fraud-or-forgery"]', type: 'int'},
		{name: 'other notifiable offences', mapping: 'stats["other-notifiable-offences"]', type: 'int'},
		{name: 'robbery', mapping: 'stats["robbery"]', type: 'int'},
		{name: 'sexual offences', mapping: 'stats["sexual-offences"]', type: 'int'},
		{name: 'theft and handling', mapping: 'stats["theft-and-handling"]', type: 'int'}];

var actualFields = ['borough'];
Ext.each(statsFields, function(stat){
	actualFields.push(stat);
});
Ext.regModel('Card', {
	fields: actualFields
});

var onlineCardStore = new Ext.data.Store({
    model: 'Card',
    storeId: 'onlineCardStore',
    proxy: {
        type: 'ajax',
        url : 'data/card-deck.json',
        reader: {
            type: 'json',
            root: 'cards'
        }
    }
});	

var offlineCardStore = new Ext.data.Store({
    model: 'Card',
    storeId: 'offlineCardStore',
    proxy: {
        type: 'localstorage',
		id: 'cardStore'
    },
    sorters: [
    	new Ext.util.Sorter({
    		sorterFn: function(r1, r2) {
				return Math.round(Math.random())-0.5;
			}
    	})
    ]
});	

onlineCardStore.addListener('load', function () {
    console.log("I think we are online");
    offlineCardStore.proxy.clear();
    console.log('emptied' + offlineCardStore.getCount());
    this.each(function (record) {
        var card = offlineCardStore.add(record.data)[0];
        console.log('added' + offlineCardStore.getCount());
    });
    offlineCardStore.sync();
	console.log('synced' + offlineCardStore.getCount());
});

onlineCardStore.load();