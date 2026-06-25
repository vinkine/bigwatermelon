var TTGameHelper = {
    _rewardedVideoAd: null,
    _bannerAd: null,
    _interstitialAd: null,
    _gameRecorder: null,
    _isRecording: false,
    _recordPath: '',

    init: function() {
        console.log('TTGameHelper init');
        this._initRewardedVideoAd();
        this._initBannerAd();
        this._initGameRecorder();
    },

    _initRewardedVideoAd: function() {
        if (typeof tt !== 'undefined' && tt.createRewardedVideoAd) {
            this._rewardedVideoAd = tt.createRewardedVideoAd({
                adUnitId: 'your_rewarded_video_ad_unit_id'
            });
            
            this._rewardedVideoAd.onLoad(function() {
                console.log('Rewarded video ad loaded');
            });
            
            this._rewardedVideoAd.onError(function(err) {
                console.error('Rewarded video ad error:', err);
            });
            
            this._rewardedVideoAd.onClose(function(res) {
                console.log('Rewarded video ad closed, isEnded:', res.isEnded);
                if (res.isEnded && TTGameHelper._onRewardSuccess) {
                    TTGameHelper._onRewardSuccess();
                } else if (TTGameHelper._onRewardFail) {
                    TTGameHelper._onRewardFail();
                }
            });
        }
    },

    showRewardedVideoAd: function(onSuccess, onFail) {
        this._onRewardSuccess = onSuccess;
        this._onRewardFail = onFail;
        
        if (this._rewardedVideoAd) {
            this._rewardedVideoAd.load().then(function() {
                return TTGameHelper._rewardedVideoAd.show();
            }).catch(function(err) {
                console.error('Failed to show rewarded video ad:', err);
                if (onFail) onFail(err);
            });
        } else {
            console.log('Rewarded video ad not available');
            if (onFail) onFail({ errMsg: 'ad not available' });
        }
    },

    _initBannerAd: function() {
        if (typeof tt !== 'undefined' && tt.createBannerAd) {
            var sysInfo = tt.getSystemInfoSync();
            var bannerWidth = 300;
            var bannerHeight = 100;
            
            this._bannerAd = tt.createBannerAd({
                adUnitId: 'your_banner_ad_unit_id',
                style: {
                    left: (sysInfo.windowWidth - bannerWidth) / 2,
                    top: sysInfo.windowHeight - bannerHeight - 10,
                    width: bannerWidth
                }
            });
            
            this._bannerAd.onLoad(function() {
                console.log('Banner ad loaded');
            });
            
            this._bannerAd.onError(function(err) {
                console.error('Banner ad error:', err);
            });
            
            this._bannerAd.onResize(function(res) {
                console.log('Banner ad resized:', res);
            });
        }
    },

    showBannerAd: function() {
        if (this._bannerAd) {
            this._bannerAd.show().catch(function(err) {
                console.error('Failed to show banner ad:', err);
            });
        }
    },

    hideBannerAd: function() {
        if (this._bannerAd) {
            this._bannerAd.hide();
        }
    },

    _initInterstitialAd: function() {
        if (typeof tt !== 'undefined' && tt.createInterstitialAd) {
            this._interstitialAd = tt.createInterstitialAd({
                adUnitId: 'your_interstitial_ad_unit_id'
            });
        }
    },

    showInterstitialAd: function() {
        if (this._interstitialAd) {
            this._interstitialAd.load().then(function() {
                return TTGameHelper._interstitialAd.show();
            }).catch(function(err) {
                console.error('Failed to show interstitial ad:', err);
            });
        }
    },

    _initGameRecorder: function() {
        if (typeof tt !== 'undefined' && tt.getGameRecorderManager) {
            this._gameRecorder = tt.getGameRecorderManager();
            
            this._gameRecorder.onStart(function() {
                console.log('Game recorder started');
                TTGameHelper._isRecording = true;
            });
            
            this._gameRecorder.onStop(function(res) {
                console.log('Game recorder stopped, video path:', res.videoPath);
                TTGameHelper._isRecording = false;
                TTGameHelper._recordPath = res.videoPath;
            });
            
            this._gameRecorder.onError(function(err) {
                console.error('Game recorder error:', err);
                TTGameHelper._isRecording = false;
            });
        }
    },

    startRecord: function(duration) {
        if (this._gameRecorder && !this._isRecording) {
            this._gameRecorder.start({
                duration: duration || 60
            });
        }
    },

    stopRecord: function() {
        if (this._gameRecorder && this._isRecording) {
            this._gameRecorder.stop();
        }
    },

    shareRecordVideo: function(title, success, fail) {
        if (typeof tt !== 'undefined' && tt.shareVideoMessage && this._recordPath) {
            tt.shareVideoMessage({
                videoPath: this._recordPath,
                title: title || '来玩合成大西瓜',
                success: function(res) {
                    console.log('Share video success:', res);
                    if (success) success(res);
                },
                fail: function(err) {
                    console.error('Share video fail:', err);
                    if (fail) fail(err);
                }
            });
        } else {
            console.log('Cannot share video');
            if (fail) fail({ errMsg: 'cannot share' });
        }
    },

    shareApp: function(title, imageUrl, query, success, fail) {
        if (typeof tt !== 'undefined' && tt.shareAppMessage) {
            tt.shareAppMessage({
                title: title || '合成大西瓜',
                imageUrl: imageUrl || '',
                query: query || '',
                success: function(res) {
                    console.log('Share app success:', res);
                    if (success) success(res);
                },
                fail: function(err) {
                    console.error('Share app fail:', err);
                    if (fail) fail(err);
                }
            });
        } else {
            console.log('Share app not available');
            if (fail) fail({ errMsg: 'not supported' });
        }
    },

    vibrateShort: function() {
        if (typeof tt !== 'undefined' && tt.vibrateShort) {
            tt.vibrateShort({});
        }
    },

    vibrateLong: function() {
        if (typeof tt !== 'undefined' && tt.vibrateLong) {
            tt.vibrateLong({});
        }
    },

    showToast: function(title, icon) {
        if (typeof tt !== 'undefined' && tt.showToast) {
            tt.showToast({
                title: title || '',
                icon: icon || 'none',
                duration: 2000
            });
        } else {
            console.log('Toast:', title);
        }
    },

    showModal: function(title, content, confirmText, cancelText, success) {
        if (typeof tt !== 'undefined' && tt.showModal) {
            tt.showModal({
                title: title || '',
                content: content || '',
                confirmText: confirmText || '确定',
                cancelText: cancelText || '取消',
                success: function(res) {
                    if (success) success(res.confirm);
                }
            });
        } else {
            var result = confirm(content);
            if (success) success(result);
        }
    },

    getSystemInfo: function() {
        if (typeof tt !== 'undefined' && tt.getSystemInfoSync) {
            return tt.getSystemInfoSync();
        }
        return {
            windowWidth: 375,
            windowHeight: 667,
            pixelRatio: 2
        };
    },

    isRecording: function() {
        return this._isRecording;
    },

    getRecordPath: function() {
        return this._recordPath;
    },

    setStorageSync: function(key, value) {
        if (typeof tt !== 'undefined' && tt.setStorageSync) {
            try {
                tt.setStorageSync(key, value);
            } catch (e) {
                console.error('setStorageSync error:', e);
            }
        }
    },

    getStorageSync: function(key) {
        if (typeof tt !== 'undefined' && tt.getStorageSync) {
            try {
                return tt.getStorageSync(key);
            } catch (e) {
                return '';
            }
        }
        return '';
    },

    navigateToMiniProgram: function(appId, path, extraData, success, fail) {
        if (typeof tt !== 'undefined' && tt.navigateToMiniProgram) {
            tt.navigateToMiniProgram({
                appId: appId,
                path: path,
                extraData: extraData || {},
                success: success,
                fail: fail
            });
        } else {
            console.log('navigateToMiniProgram not supported');
            if (fail) fail({ errMsg: 'not supported' });
        }
    }
};

window.TTGameHelper = TTGameHelper;

console.log('TTGameHelper loaded');
