Ext.regApplication({
	name: 'TopTrumps',
	tabletStartupScreen: 'tablet_startup.png',
	phoneStartupScreen: 'phone_startup.png',
	icon: 'icon.png',
	glossOnIcon: false,
	defaultUrl: 'home',
	launch: function(profile) {
		this.viewport = new Viewport({});
		Ext.Router.draw(function(map) {
        	map.connect(
        		'home', {
        			controller: 'ViewController',
        			action: 'homeScreen'
        		}
        	);	
        });
	}
});