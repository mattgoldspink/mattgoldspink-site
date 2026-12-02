CardScreen = Ext.extend(Ext.Panel, {
	constructor: function(config) {
		config = Ext.apply({
			fullscreen: true,
			cls: 'cardscreen',
			layout: {
				type: 'vbox',
				pack: 'center',
				align: 'stretch'
			},
			defaults: {
				flex: 1,
				xtype: 'panel'
			},
			dockedItems: [{
				dock: 'top',
				cls: 'statusbar',
				xtype: 'toolbar',
				titleTpl: new Ext.XTemplate('You have {cardCount} out of {totalCardCount} cards'),
				itemId: 'top'
			},{
				dock: 'bottom',
				xtype: 'toolbar',
				title: 'Your move pick a stat',
				itemId: 'bottom',
				items: [
					{xtype: 'spacer'},
					{xtype: 'spacer'},
					{
						xtype: 'button',
						text: 'Fight',
						handler: this.fight,
						scope: this,
						ui: 'decline',
						disabled: true,
						itemId: 'fight-btn'
					}
				]
			}],
			items: [{
				tpl: '<h1 class="borough">{borough}</h1><div class="img"><img src="assets/{[values.borough.toLowerCase().replace(/ /gi, "_")]}.png" width="240" /></div>',
				itemId: 'topPanel'
			}, {
				xtype: 'list',
				store: Ext.StoreMgr.lookup('currentCardStats'),
				itemTpl: '<div class="stat"><span class="name">{name}</span><span class="value">{value}</span></div>',
				itemId: 'stats',
				listeners: {
					selectionchange: this.handleStatPick,
					scope: this
				}
			}]
		}, config);
		CardScreen.superclass.constructor.call(this, config);
	},
	initComponent: function(){
		CardScreen.superclass.initComponent.call(this);
		this.topPanel = this.getComponent('topPanel');
		this.top = this.getDockedComponent('top');
		this.stats = this.getComponent('stats');
		this.bottomBar = this.getDockedComponent('bottom');
		this.fightButton = this.bottomBar.getComponent('fight-btn');
		this.cardStore = Ext.StoreMgr.lookup('offlineCardStore');
		this.userStore = Ext.StoreMgr.lookup('userStore');
	},
	setUsersTurn: function() {
		this.bottomBar.setTitle('Your move pick a stat');
		this.stats.enable();
		this.fightButton.show();
	},
	setComputersTurn: function() {
		this.bottomBar.setTitle('Computers move...');
		this.stats.disable();
		this.fightButton.hide();
	},
	setCard: function(card) {
		this.topPanel.update(card);
		this.top.setTitle(this.top.titleTpl.apply({
			totalCardCount: this.cardStore.getCount(),
			cardCount: this.userStore.getCount()
		}));
	},
	handleStatPick: function(selectionModel, records) {
		if (Ext.isDefined(records) && records.length === 1 && this.fightButton.isVisible()) {
			this.fightButton.enable();
			this.choice = records[0].data;
		} else {
			this.fightButton.disable();
		}
	},
	fight : function() {
		Ext.dispatch({
			controller: 'GameController',
			action: 'fight',
			choice: this.choice
		});
	},
	setComputerChose: function(choice) {
		this.stats.store.each(function(rec) {
			if (rec.get('name') === choice) {
				this.stats.select(rec, false, false);
				this.choice = rec.data;
				var y = Ext.get(this.stats.getNode(rec)).getTop();
				this.stats.scroller.setOffset({
					x: 0,
					y: -y
				}, true);
				var task = new Ext.util.DelayedTask(this.fight, this);
				task.delay(2000);
			}
		}, this);
	}
});