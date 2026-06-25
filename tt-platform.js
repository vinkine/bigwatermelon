var TTPlatform = {
    _isTT: typeof tt !== 'undefined',

    isTTPlatform: function() {
        return this._isTT;
    },

    showToast: function(title, icon, duration) {
        if (this._isTT && tt.showToast) {
            tt.showToast({
                title: title || '',
                icon: icon || 'none',
                duration: duration || 2000
            });
        } else {
            console.log('Toast:', title);
        }
    },

    showModal: function(title, content, confirmText, cancelText, success, fail) {
        if (this._isTT && tt.showModal) {
            tt.showModal({
                title: title || '',
                content: content || '',
                confirmText: confirmText || '确定',
                cancelText: cancelText || '取消',
                success: function(res) {
                    if (success) success(res.confirm);
                },
                fail: function(err) {
                    if (fail) fail(err);
                }
            });
        } else {
            var result = confirm(content);
            if (success) success(result);
        }
    },

    shareAppMessage: function(title, imageUrl, query, success, fail) {
        if (this._isTT && tt.shareAppMessage) {
            tt.shareAppMessage({
                title: title || '合成大西瓜',
                imageUrl: imageUrl || '',
                query: query || '',
                success: function(res) {
                    if (success) success(res);
                },
                fail: function(err) {
                    if (fail) fail(err);
                }
            });
        } else {
            console.log('Share:', title);
            if (success) success();
        }
    },

    navigateToMiniProgram: function(appId, path, extraData, envVersion, success, fail) {
        if (this._isTT && tt.navigateToMiniProgram) {
            tt.navigateToMiniProgram({
                appId: appId || '',
                path: path || '',
                extraData: extraData || {},
                envVersion: envVersion || 'release',
                success: function(res) {
                    if (success) success(res);
                },
                fail: function(err) {
                    if (fail) fail(err);
                }
            });
        } else {
            console.log('Navigate to mini program:', appId, path);
            if (fail) fail({ errMsg: 'not supported' });
        }
    },

    createRewardedVideoAd: function(adUnitId) {
        if (this._isTT && tt.createRewardedVideoAd) {
            var videoAd = tt.createRewardedVideoAd({
                adUnitId: adUnitId
            });
            return videoAd;
        }
        return {
            load: function() { return Promise.resolve(); },
            show: function() { return Promise.resolve(); },
            onLoad: function() {},
            onError: function() {},
            onClose: function() {}
        };
    },

    createInterstitialAd: function(adUnitId) {
        if (this._isTT && tt.createInterstitialAd) {
            var interstitialAd = tt.createInterstitialAd({
                adUnitId: adUnitId
            });
            return interstitialAd;
        }
        return {
            load: function() { return Promise.resolve(); },
            show: function() { return Promise.resolve(); },
            onLoad: function() {},
            onError: function() {},
            onClose: function() {}
        };
    },

    createBannerAd: function(adUnitId, style) {
        if (this._isTT && tt.createBannerAd) {
            var bannerAd = tt.createBannerAd({
                adUnitId: adUnitId,
                style: style || {}
            });
            return bannerAd;
        }
        return {
            show: function() {},
            hide: function() {},
            destroy: function() {},
            onLoad: function() {},
            onError: function() {},
            onResize: function() {}
        };
    },

    getSystemInfoSync: function() {
        if (this._isTT && tt.getSystemInfoSync) {
            return tt.getSystemInfoSync();
        }
        return {
            windowWidth: 375,
            windowHeight: 667,
            pixelRatio: 2,
            platform: 'devtools'
        };
    },

    vibrateShort: function() {
        if (this._isTT && tt.vibrateShort) {
            tt.vibrateShort({});
        }
    },

    vibrateLong: function() {
        if (this._isTT && tt.vibrateLong) {
            tt.vibrateLong({});
        }
    },

    getLaunchOptionsSync: function() {
        if (this._isTT && tt.getLaunchOptionsSync) {
            return tt.getLaunchOptionsSync();
        }
        return { query: {}, scene: 0 };
    },

    onShow: function(callback) {
        if (this._isTT && tt.onShow) {
            tt.onShow(callback);
        }
    },

    onHide: function(callback) {
        if (this._isTT && tt.onHide) {
            tt.onHide(callback);
        }
    },

    getStorageSync: function(key) {
        if (this._isTT && tt.getStorageSync) {
            try {
                return tt.getStorageSync(key);
            } catch (e) {
                return '';
            }
        }
        return '';
    },

    setStorageSync: function(key, value) {
        if (this._isTT && tt.setStorageSync) {
            try {
                tt.setStorageSync(key, value);
            } catch (e) {
                console.error('setStorageSync error:', e);
            }
        }
    },

    removeStorageSync: function(key) {
        if (this._isTT && tt.removeStorageSync) {
            try {
                tt.removeStorageSync(key);
            } catch (e) {
                console.error('removeStorageSync error:', e);
            }
        }
    },

    login: function(success, fail) {
        if (this._isTT && tt.login) {
            tt.login({
                success: function(res) {
                    if (success) success(res);
                },
                fail: function(err) {
                    if (fail) fail(err);
                }
            });
        } else {
            if (success) success({ code: 'mock_code' });
        }
    },

    getUserInfo: function(success, fail) {
        if (this._isTT && tt.getUserInfo) {
            tt.getUserInfo({
                success: function(res) {
                    if (success) success(res);
                },
                fail: function(err) {
                    if (fail) fail(err);
                }
            });
        } else {
            if (success) success({
                userInfo: {
                    nickName: '玩家',
                    avatarUrl: '',
                    gender: 0
                }
            });
        }
    },

    createGameRecorder: function() {
        if (this._isTT && tt.getGameRecorderManager) {
            return tt.getGameRecorderManager();
        }
        return {
            start: function() {},
            stop: function() {},
            onStart: function() {},
            onStop: function() {},
            onError: function() {},
            pause: function() {},
            resume: function() {}
        };
    },

    shareVideoMessage: function(videoPath, success, fail) {
        if (this._isTT && tt.shareVideoMessage) {
            tt.shareVideoMessage({
                videoPath: videoPath,
                success: function(res) {
                    if (success) success(res);
                },
                fail: function(err) {
                    if (fail) fail(err);
                }
            });
        } else {
            console.log('Share video:', videoPath);
            if (success) success();
        }
    },

    openCustomerServiceConversation: function(success, fail) {
        if (this._isTT && tt.openCustomerServiceConversation) {
            tt.openCustomerServiceConversation({
                success: function(res) {
                    if (success) success(res);
                },
                fail: function(err) {
                    if (fail) fail(err);
                }
            });
        } else {
            console.log('Open customer service');
            if (fail) fail({ errMsg: 'not supported' });
        }
    }
};

window.TTPlatform = TTPlatform;

if (typeof cc !== 'undefined' && cc.sys) {
    cc.sys.localStorage = {
        getItem: function(key) {
            return TTPlatform.getStorageSync(key);
        },
        setItem: function(key, value) {
            TTPlatform.setStorageSync(key, value);
        },
        removeItem: function(key) {
            TTPlatform.removeStorageSync(key);
        },
        clear: function() {
            if (typeof tt !== 'undefined' && tt.clearStorageSync) {
                try {
                    tt.clearStorageSync();
                } catch (e) {}
            }
        }
    };
}

console.log('TT Platform adapter loaded');
