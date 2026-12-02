HomeScreen = Ext.extend(Ext.Panel, {
constructor: function(config) {
    config = Ext.apply({
        fullscreen: true,
        cls: 'homescreen',
        layout: {
            type: 'vbox',
            pack: 'center',
            align: 'center'
        },
        defaults: {
            flex: 1,
            xtype: 'panel'
        },
        items: [{
        	itemId: 'logo-panel',
            html: '<div style="width: 220px"><img id="cockney" src="assets/cockney.png"/><img id="logo" src="assets/smackdown-logo.png" /><img id="posho" src="assets/bowler.png"/></div>',
            flex: 4
        },{
            defaults: {
                flex: 1,
                scope: this,
                xtype: 'button',
                ui: 'decline'
            },
            items: [{
                text: 'Play New Game',
                handler: this.playNewGame
            }]
        },/** {
            defaults: {
                flex: 1,
                scope: this,
                xtype: 'button',
                ui: 'decline'
            },
            items: [{
                text: 'Resume',
                enabled: false,
                handler: this.resumeGame
            }]
        } */
    ]
    }, config);
    HomeScreen.superclass.constructor.call(this, config);
},
playNewGame : function() {
    Ext.dispatch({
    	controller: 'GameController',
    	action: 'startGame'
    });
},
resumeGame: function() {
    alert('Resume!');
}
});