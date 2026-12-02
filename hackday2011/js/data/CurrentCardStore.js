Ext.regModel('Stats', {
	fields: [
		'name',
		{name: 'value', type: 'int'}
	]
});

var currentCardStats = new Ext.data.Store({
    model: 'Stats',
    storeId: 'currentCardStats'
});	