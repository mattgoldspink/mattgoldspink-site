Viewport = Ext.extend(Ext.Panel, {
	constructor: function(config) {
		this.home = new HomeScreen({});
		config = Ext.apply({
			fullscreen: true,
			cardSwitchAnimation: Ext.is.Android ? 'slide' : 'cube',
			layout: 'card',
			items: [
				this.home
			]
		}, config);
		Viewport.superclass.constructor.call(this, config);
		Ext.dispatch({
			controller: 'ViewController',
			action: 'registerViewport',
			viewport: this
		});
	},
	showHomeScreen: function(){
		this.setActiveItem(this.home);
	},
	showCardScreen: function(card, usersTurn) {
		if (!Ext.isDefined(this.card)) {
			this.card = new CardScreen({});
			this.add(this.card);
		}
		this.setActiveItem(this.card);
		this.card.setCard(card);
		if (usersTurn) {
			this.card.setUsersTurn();
		} else {
			this.card.setComputersTurn();		
		}
	},
	showWin: function(card){
		if (!Ext.isDefined(this.result)) {
			this.result = new ResultScreen({});
			this.add(this.result);
		}
		this.setActiveItem(this.result);
		this.result.setResult('won!', card);
	},
	showLose: function(card) {
		if (!Ext.isDefined(this.result)) {
			this.result = new ResultScreen({});
			this.add(this.result);
		}
		this.setActiveItem(this.result);
		this.result.setResult('lost!', card);
	},
	setComputerChose: function(option) {
		this.card.setComputerChose(option);
	}
});