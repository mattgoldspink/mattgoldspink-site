Ext.regController('GameController', {
	cardStore: Ext.StoreMgr.lookup('offlineCardStore'),
	startGame: function(options) {
		// shuffle cards and split between pc and user
		this.shuffleAndSplitCards();
		
		// User goes first so show user card screen
		Ext.dispatch({
			controller: 'ViewController',
			action: 'showCard',
			card: this.userStore.first().data,
			usersTurn: true
		});
	},
	getCardStore: function(){
		if (!Ext.isDefined(this.cardStore)) {
			this.cardStore = Ext.StoreMgr.lookup('offlineCardStore');
		}
		return this.cardStore;
	},
	shuffleAndSplitCards: function(){
		this.setupStoresIfNeeded();
		this.getCardStore().sort();
		var toggle = true;
    	this.cardStore.each(function(card) {
    		toggle = !toggle;
    		card = card.copy();
			Ext.data.Model.id(card);
    		toggle ? this.userStore.add(card) : this.computerStore.add(card);
    	}, this);
	},
	setupStoresIfNeeded: function() {
		if (!Ext.isDefined(this.userStore)) {
			this.userStore = new Ext.data.Store({
				model: 'Card',
				storeId: 'userStore',
				proxy: {
					type: 'memory'
				}
			});
		}
		this.userStore.proxy.clear();
		if (!Ext.isDefined(this.computerStore)) {
			this.computerStore = new Ext.data.Store({
				model: 'Card',
				storeId: 'computerStore',
				proxy: {
					type: 'memory'
				}
			});
		}
		this.userStore.proxy.clear();
	},
	fight: function(options) {
		var choice = options.choice;
		// get the computers current card
		var computerCard = this.computerStore.first();
		//compare the values
		if (computerCard.get(choice.name) > choice.value) {
			// computer win - show lose screen
			this.gameStatus = 'lose';
			Ext.dispatch({
				controller: 'ViewController',
				action: 'showLose',
				card: computerCard.data
			});
		} else if (computerCard.get(choice.name) <= choice.value) {
			// user win - show win screen
			this.gameStatus = 'win';
			Ext.dispatch({
				controller: 'ViewController',
				action: 'showWin',
				card: computerCard.data
			});
		}
	},
	continueGame: function() {
		var computerCard = this.computerStore.first();
		var userCard = this.userStore.first();
		this.computerStore.remove(computerCard);
		this.userStore.remove(userCard);
		if (this.gameStatus === 'win') {
			// add computer card to this deck
			this.userStore.insert(this.userStore.getCount(), [computerCard, userCard]);
			Ext.dispatch({
				controller: 'ViewController',
				action: 'showCard',
				card: this.userStore.first().data,
				usersTurn: true
			});
		} else {
			// add user card to computer deck
			this.computerStore.insert(this.computerStore.getCount(), [userCard, computerCard]);
			Ext.dispatch({
				controller: 'ViewController',
				action: 'showCard',
				card: this.userStore.first().data,
				usersTurn: false
			});
			this.computersMove();
		}
	},
	computersMove: function() {
		var task = new Ext.util.DelayedTask(this.doComputersMove, this);
		task.delay(2000);
	},
	doComputersMove: function() {
		var computerCard = this.computerStore.first();
		var sorted = [];
		// add all to array
		Ext.each(statsFields, function(stat) {
			var value = computerCard.get(stat.name);
			sorted.push({
			    value: value,
			    name: stat.name
			});
		});
		// now sort in descending value
		sorted.sort(this.sortCardsInAsc);
		// now pick a random one in the top 4
		var name = sorted[Math.floor(Math.random()*5)].name;
		Ext.dispatch({
			controller: 'ViewController',
			action: 'computerChose',
			option : name
		});
	},
	sortCardsInAsc: function(a, b) {
		return b - a;
	}
});