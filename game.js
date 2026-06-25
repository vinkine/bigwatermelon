require('./tt-adapter.js');
require('./tt-platform.js');
require('./tt-game-helper.js');
require('./src/settings.js');
require('./cocos2d-js-min.js');
require('./main.js');

tt.onShow(function() {
    console.log('Game onShow');
    if (typeof TTGameHelper !== 'undefined') {
    }
});

tt.onHide(function() {
    console.log('Game onHide');
    if (cc && cc.game) {
        cc.game.pause();
    }
});

tt.onError(function(err) {
    console.error('Game error:', err);
});

window.boot();
