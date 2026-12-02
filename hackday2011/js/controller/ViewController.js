Ext.regController('ViewController', {
	viewport: undefined,
	currentCardStats: Ext.StoreMgr.lookup('currentCardStats'),
	registerViewport: function(options) {
		this.viewport = options.viewport;
	},
	homeScreen: function(options) {
		this.viewport.showHomeScreen();
	},
	showCard: function(options) {
		var recs = [], card = options.card;
		Ext.each(statsFields, function(stat) {
			recs.push(Ext.ModelMgr.create({
				name : stat.name,
				value: card[stat.name]
			}, 'Stats'));
		});
		currentCardStats.loadRecords(recs, false);
		this.viewport.showCardScreen(card, options.usersTurn);
	},
	showLose: function(options) {
		this.viewport.showLose(options.card);
	},
	showWin: function(options) {
		this.viewport.showWin(options.card);
	},
	computerChose: function(options) {
		this.viewport.setComputerChose(options.option);
	}
});