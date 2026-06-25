var canvas = tt.createCanvas();
var ctx = canvas.getContext('2d');

canvas.width = tt.getSystemInfoSync().windowWidth;
canvas.height = tt.getSystemInfoSync().windowHeight;

window = {
    innerWidth: canvas.width,
    innerHeight: canvas.height,
    devicePixelRatio: tt.getSystemInfoSync().pixelRatio || 1,
    location: {
        href: 'https://game.bytedance.com/',
        protocol: 'https:',
        hostname: 'game.bytedance.com',
        port: '',
        pathname: '/',
        search: '',
        hash: ''
    },
    navigator: {
        userAgent: 'ByteDanceMicroGame',
        language: 'zh-CN',
        platform: 'ByteDance'
    },
    addEventListener: function() {},
    removeEventListener: function() {},
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    setInterval: setInterval,
    clearInterval: clearInterval,
    console: console,
    JSON: JSON,
    Math: Math,
    Date: Date,
    Array: Array,
    Object: Object,
    String: String,
    Number: Number,
    Boolean: Boolean,
    RegExp: RegExp,
    Error: Error,
    parseInt: parseInt,
    parseFloat: parseFloat,
    isNaN: isNaN,
    isFinite: isFinite,
    encodeURI: encodeURI,
    encodeURIComponent: encodeURIComponent,
    decodeURI: decodeURI,
    decodeURIComponent: decodeURIComponent,
    escape: escape,
    unescape: unescape,
    performance: {
        now: function() {
            return Date.now();
        }
    },
    AudioContext: function() {
        return {
            createGain: function() {
                return {
                    connect: function() {},
                    gain: { value: 1 }
                };
            },
            createBufferSource: function() {
                return {
                    connect: function() {},
                    start: function() {},
                    stop: function() {},
                    buffer: null,
                    loop: false,
                    onended: null
                };
            },
            decodeAudioData: function(data, callback, errback) {
                if (callback) callback();
            },
            destination: {},
            state: 'running'
        };
    },
    WebAudioContext: function() {
        return window.AudioContext();
    }
};

global.window = window;
global.document = {
    createElement: function(tag) {
        if (tag === 'canvas') {
            return tt.createCanvas();
        }
        if (tag === 'audio') {
            return {
                src: '',
                loop: false,
                volume: 1,
                paused: true,
                currentTime: 0,
                play: function() {
                    var self = this;
                    this.paused = false;
                    if (this._audio) {
                        this._audio.play();
                    }
                },
                pause: function() {
                    this.paused = true;
                    if (this._audio) {
                        this._audio.pause();
                    }
                },
                load: function() {
                    var self = this;
                    if (this.src) {
                        this._audio = tt.createInnerAudioContext();
                        this._audio.src = this.src;
                        this._audio.loop = this.loop;
                        this._audio.volume = this.volume;
                        this._audio.onEnded(function() {
                            self.paused = true;
                            if (self.onended) self.onended();
                        });
                        this._audio.onCanplay(function() {
                            if (self.oncanplay) self.oncanplay();
                        });
                        this._audio.onError(function(err) {
                            if (self.onerror) self.onerror(err);
                        });
                    }
                },
                addEventListener: function(event, callback) {
                    if (event === 'canplay') this.oncanplay = callback;
                    if (event === 'ended') this.onended = callback;
                    if (event === 'error') this.onerror = callback;
                    if (event === 'loadedmetadata') {
                        if (this.oncanplay) this.oncanplay();
                    }
                },
                removeEventListener: function() {}
            };
        }
        if (tag === 'img' || tag === 'image') {
            return {
                src: '',
                width: 0,
                height: 0,
                complete: false,
                onload: null,
                onerror: null,
                crossOrigin: ''
            };
        }
        if (tag === 'script') {
            return {
                src: '',
                async: false,
                onload: null,
                onerror: null,
                addEventListener: function(event, callback) {
                    if (event === 'load') this.onload = callback;
                    if (event === 'error') this.onerror = callback;
                },
                removeEventListener: function() {}
            };
        }
        return {
            style: {},
            appendChild: function() {},
            removeChild: function() {},
            addEventListener: function() {},
            removeEventListener: function() {},
            getContext: function() { return ctx; },
            width: canvas.width,
            height: canvas.height
        };
    },
    getElementById: function(id) {
        if (id === 'GameCanvas' || id === 'canvasDiv') {
            return canvas;
        }
        return {
            style: {
                display: '',
                width: '',
                height: '',
                visibility: '',
                backgroundImage: ''
            },
            innerHTML: '',
            appendChild: function() {},
            removeChild: function() {},
            addEventListener: function() {},
            removeEventListener: function() {},
            querySelector: function() { return null; },
            querySelectorAll: function() { return []; },
            getContext: function() { return ctx; },
            width: canvas.width,
            height: canvas.height,
            offsetWidth: canvas.width,
            offsetHeight: canvas.height,
            remove: function() {}
        };
    },
    getElementsByTagName: function(tag) {
        if (tag === 'body') {
            return [{
                appendChild: function() {},
                removeChild: function() {},
                style: {},
                clientWidth: canvas.width,
                clientHeight: canvas.height
            }];
        }
        return [];
    },
    getElementsByClassName: function() { return []; },
    querySelector: function() { return null; },
    querySelectorAll: function() { return []; },
    body: {
        appendChild: function() {},
        removeChild: function() {},
        style: {},
        clientWidth: canvas.width,
        clientHeight: canvas.height
    },
    createElementNS: function(ns, tag) {
        return this.createElement(tag);
    },
    readyState: 'complete',
    addEventListener: function() {},
    removeEventListener: function() {},
    defaultView: window
};

document.readyState = 'complete';

global.navigator = window.navigator;
global.location = window.location;
global.localStorage = {
    _data: {},
    getItem: function(key) {
        try {
            return tt.getStorageSync(key) || null;
        } catch (e) {
            return this._data[key] || null;
        }
    },
    setItem: function(key, value) {
        try {
            tt.setStorageSync(key, value);
        } catch (e) {
            this._data[key] = value;
        }
    },
    removeItem: function(key) {
        try {
            tt.removeStorageSync(key);
        } catch (e) {
            delete this._data[key];
        }
    },
    clear: function() {
        try {
            tt.clearStorageSync();
        } catch (e) {
            this._data = {};
        }
    }
};

global.sessionStorage = global.localStorage;

global.Image = function() {
    return document.createElement('img');
};

global.Audio = function() {
    return document.createElement('audio');
};

global.HTMLElement = function() {};
global.Element = function() {};
global.Node = function() {};
global.Event = function(type) {
    this.type = type;
    this.target = null;
    this.preventDefault = function() {};
    this.stopPropagation = function() {};
};

global.XMLHttpRequest = function() {
    this.readyState = 0;
    this.status = 0;
    this.statusText = '';
    this.responseText = '';
    this.response = null;
    this.responseType = '';
    this.onreadystatechange = null;
    this.onload = null;
    this.onerror = null;
    this.onprogress = null;
    this._headers = {};
};

global.XMLHttpRequest.prototype.open = function(method, url, async) {
    this._method = method;
    this._url = url;
    this._async = async !== false;
    this.readyState = 1;
    if (this.onreadystatechange) this.onreadystatechange();
};

global.XMLHttpRequest.prototype.setRequestHeader = function(header, value) {
    this._headers[header] = value;
};

global.XMLHttpRequest.prototype.send = function(data) {
    var self = this;
    var url = this._url;
    
    if (url && url.indexOf('http') !== 0 && url.indexOf('file') !== 0) {
        if (url[0] === '/') {
            url = url.substring(1);
        }
        tt.getFileSystemManager().readFile({
            filePath: url,
            encoding: this.responseType === 'arraybuffer' ? 'binary' : 'utf8',
            success: function(res) {
                self.readyState = 4;
                self.status = 200;
                self.statusText = 'OK';
                if (self.responseType === 'arraybuffer') {
                    self.response = res.data;
                } else {
                    self.responseText = res.data;
                    self.response = res.data;
                }
                if (self.onreadystatechange) self.onreadystatechange();
                if (self.onload) self.onload();
            },
            fail: function(err) {
                self.readyState = 4;
                self.status = 404;
                self.statusText = 'Not Found';
                if (self.onreadystatechange) self.onreadystatechange();
                if (self.onerror) self.onerror(err);
            }
        });
    } else {
        tt.request({
            url: url,
            method: self._method || 'GET',
            header: self._headers,
            data: data,
            responseType: self.responseType === 'arraybuffer' ? 'arraybuffer' : 'text',
            success: function(res) {
                self.readyState = 4;
                self.status = res.statusCode;
                self.statusText = 'OK';
                if (self.responseType === 'arraybuffer') {
                    self.response = res.data;
                } else {
                    self.responseText = res.data;
                    self.response = res.data;
                }
                if (self.onreadystatechange) self.onreadystatechange();
                if (self.onload) self.onload();
            },
            fail: function(err) {
                self.readyState = 4;
                self.status = 0;
                self.statusText = 'Error';
                if (self.onreadystatechange) self.onreadystatechange();
                if (self.onerror) self.onerror(err);
            }
        });
    }
};

global.XMLHttpRequest.prototype.abort = function() {};
global.XMLHttpRequest.prototype.getAllResponseHeaders = function() { return ''; };
global.XMLHttpRequest.prototype.getResponseHeader = function() { return null; };
global.XMLHttpRequest.prototype.overrideMimeType = function() {};

function _touchHandler(type, e) {
    if (!e || !e.touches) return;
    
    var event = {
        type: type,
        touches: e.touches.map(function(t) {
            return {
                clientX: t.clientX,
                clientY: t.clientY,
                pageX: t.clientX,
                pageY: t.clientY,
                identifier: t.identifier || 0,
                target: canvas
            };
        }),
        changedTouches: (e.changedTouches || e.touches).map(function(t) {
            return {
                clientX: t.clientX,
                clientY: t.clientY,
                pageX: t.clientX,
                pageY: t.clientY,
                identifier: t.identifier || 0,
                target: canvas
            };
        }),
        target: canvas,
        currentTarget: canvas,
        preventDefault: function() {},
        stopPropagation: function() {},
        timeStamp: Date.now()
    };
    
    if (canvas._touchListeners) {
        canvas._touchListeners.forEach(function(listener) {
            if (typeof listener === 'function') {
                listener(event);
            }
        });
    }
}

canvas._touchListeners = [];

var _addEventListener = canvas.addEventListener;
canvas.addEventListener = function(type, listener, useCapture) {
    if (type === 'touchstart' || type === 'touchmove' || type === 'touchend' || type === 'touchcancel') {
        if (canvas._touchListeners.indexOf(listener) === -1) {
            canvas._touchListeners.push(listener);
        }
    }
    if (_addEventListener) {
        _addEventListener.call(canvas, type, listener, useCapture);
    }
};

var _removeEventListener = canvas.removeEventListener;
canvas.removeEventListener = function(type, listener, useCapture) {
    if (type === 'touchstart' || type === 'touchmove' || type === 'touchend' || type === 'touchcancel') {
        var idx = canvas._touchListeners.indexOf(listener);
        if (idx !== -1) {
            canvas._touchListeners.splice(idx, 1);
        }
    }
    if (_removeEventListener) {
        _removeEventListener.call(canvas, type, listener, useCapture);
    }
};

tt.onTouchStart(function(e) {
    _touchHandler('touchstart', e);
});

tt.onTouchMove(function(e) {
    _touchHandler('touchmove', e);
});

tt.onTouchEnd(function(e) {
    _touchHandler('touchend', e);
});

tt.onTouchCancel(function(e) {
    _touchHandler('touchcancel', e);
});

canvas.dispatchEvent = function(event) {};

canvas.getBoundingClientRect = function() {
    return {
        left: 0,
        top: 0,
        width: canvas.width,
        height: canvas.height,
        right: canvas.width,
        bottom: canvas.height
    };
};

canvas.clientWidth = canvas.width;
canvas.clientHeight = canvas.height;

window.alert = function(msg) {
    console.log('alert:', msg);
};

window.confirm = function(msg) {
    console.log('confirm:', msg);
    return true;
};

window.prompt = function(msg, defaultValue) {
    return defaultValue || '';
};

window.scrollTo = function() {};
window.scrollBy = function() {};
window.scroll = function() {};

window.history = {
    length: 1,
    state: null,
    back: function() {},
    forward: function() {},
    go: function() {},
    pushState: function() {},
    replaceState: function() {}
};

window.screen = {
    width: canvas.width,
    height: canvas.height,
    availWidth: canvas.width,
    availHeight: canvas.height
};

global.URL = {
    createObjectURL: function() { return ''; },
    revokeObjectURL: function() {}
};

global.Blob = function() {};
global.File = function() {};
global.FileReader = function() {
    this.onload = null;
    this.onerror = null;
    this.onprogress = null;
    this.result = null;
    this.readyState = 0;
};
global.FileReader.prototype.readAsDataURL = function() {};
global.FileReader.prototype.readAsText = function() {};
global.FileReader.prototype.readAsArrayBuffer = function() {};
global.FileReader.prototype.abort = function() {};

function _addWindowResizeListener() {
    if (tt.onWindowResize) {
        tt.onWindowResize(function(res) {
            window.innerWidth = res.windowWidth;
            window.innerHeight = res.windowHeight;
            canvas.width = res.windowWidth;
            canvas.height = res.windowHeight;
            canvas.clientWidth = res.windowWidth;
            canvas.clientHeight = res.windowHeight;
        });
    }
}
_addWindowResizeListener();

console.log('TT adapter initialized, canvas size:', canvas.width, 'x', canvas.height);
