ResultScreen = Ext.extend(Ext.Panel, {
	constructor: function(config) {
		config = Ext.apply({
			cls: 'result',
			layout: {
				type: 'vbox',
				pack: 'center',
				align: 'center'
			},
			defaults: {
				flex: 1,
				xtype: 'panel'
			},
			dockedItems: [{
				dock: 'top',
				xtype: 'toolbar',
				titleTpl: new Ext.XTemplate('You have {result}'),
				itemId: 'top'
			},{
				dock: 'bottom',
				xtype: 'toolbar',
				itemId: 'bottom',
				items: [
					{xtype: 'spacer'},
					{xtype: 'spacer'},
					{
						xtype: 'button',
						text: 'Continue',
						handler: this.continueGame,
						scope: this,
						ui: 'decline',
						itemId: 'continue-btn'
					}
				]
			}],
			items: [new Ext.Panel({
				html: 	'<div class="lose"><div id="bowler"><img src="assets/bowler.png" width="245" height="250"></div>' +
						'<div id="win"><img src="assets/you-lose.png" width="300" height="300"></div> ' +
						'<div id="goody"><img src="assets/goody.png" width="186" height="149"></div></div>'+
						'<div class="win"><div id="bowler"><img src="assets/bowler.png" width="245" height="250"></div>' +
						'<div id="win"><img src="assets/you-win.png" width="300" height="300"></div>' +
						'<div id="bother"><img src="assets/bother.png" width="186" height="149"></div></div>'
			})]
		}, config);
		ResultScreen.superclass.constructor.call(this, config);
	},
	setResult : function(result, card) {
		this.top.setTitle(this.top.titleTpl.apply({
			result: result
		}));
		if (result === 'won!') {
			this.getEl().addCls('won');
			this.bottom.setTitle('You won ' + card.borough);
		} else {
			this.getEl().removeCls('won');
			this.bottom.setTitle('You lost to ' + card.borough);
		}
	},
	continueGame: function(){
		Ext.dispatch({
			controller: 'GameController',
			action: 'continueGame'
		});
	},
	initComponent: function(){
		ResultScreen.superclass.initComponent.call(this);
		this.top = this.getDockedComponent('top');
		this.bottom = this.getDockedComponent('bottom');
	}
});