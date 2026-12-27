export function createCharts({PropTypes,React,clsx$1,commonjsGlobal,getDefaultExportFromCjs,reactExports}){
  var isArray_1, hasRequiredIsArray;
  function requireIsArray() {
    if (hasRequiredIsArray) return isArray_1;
    hasRequiredIsArray = 1;
    var i = Array.isArray;
    return isArray_1 = i, isArray_1;
  }
  var _freeGlobal, hasRequired_freeGlobal;
  function require_freeGlobal() {
    if (hasRequired_freeGlobal) return _freeGlobal;
    hasRequired_freeGlobal = 1;
    var i = typeof commonjsGlobal == "object" && commonjsGlobal && commonjsGlobal.Object === Object && commonjsGlobal;
    return _freeGlobal = i, _freeGlobal;
  }
  var _root, hasRequired_root;
  function require_root() {
    if (hasRequired_root) return _root;
    hasRequired_root = 1;
    var i = require_freeGlobal(), u = typeof self == "object" && self && self.Object === Object && self, d = i || u || Function("return this")();
    return _root = d, _root;
  }
  var _Symbol, hasRequired_Symbol;
  function require_Symbol() {
    if (hasRequired_Symbol) return _Symbol;
    hasRequired_Symbol = 1;
    var i = require_root(), u = i.Symbol;
    return _Symbol = u, _Symbol;
  }
  var _getRawTag, hasRequired_getRawTag;
  function require_getRawTag() {
    if (hasRequired_getRawTag) return _getRawTag;
    hasRequired_getRawTag = 1;
    var i = require_Symbol(), u = Object.prototype, d = u.hasOwnProperty, f = u.toString, p = i ? i.toStringTag : void 0;
    function m(h) {
      var g = d.call(h, p), v = h[p];
      try {
        h[p] = void 0;
        var A = true;
      } catch {
      }
      var b = f.call(h);
      return A && (g ? h[p] = v : delete h[p]), b;
    }
    return _getRawTag = m, _getRawTag;
  }
  var _objectToString, hasRequired_objectToString;
  function require_objectToString() {
    if (hasRequired_objectToString) return _objectToString;
    hasRequired_objectToString = 1;
    var i = Object.prototype, u = i.toString;
    function d(f) {
      return u.call(f);
    }
    return _objectToString = d, _objectToString;
  }
  var _baseGetTag, hasRequired_baseGetTag;
  function require_baseGetTag() {
    if (hasRequired_baseGetTag) return _baseGetTag;
    hasRequired_baseGetTag = 1;
    var i = require_Symbol(), u = require_getRawTag(), d = require_objectToString(), f = "[object Null]", p = "[object Undefined]", m = i ? i.toStringTag : void 0;
    function h(g) {
      return g == null ? g === void 0 ? p : f : m && m in Object(g) ? u(g) : d(g);
    }
    return _baseGetTag = h, _baseGetTag;
  }
  var isObjectLike_1, hasRequiredIsObjectLike;
  function requireIsObjectLike() {
    if (hasRequiredIsObjectLike) return isObjectLike_1;
    hasRequiredIsObjectLike = 1;
    function i(u) {
      return u != null && typeof u == "object";
    }
    return isObjectLike_1 = i, isObjectLike_1;
  }
  var isSymbol_1, hasRequiredIsSymbol;
  function requireIsSymbol() {
    if (hasRequiredIsSymbol) return isSymbol_1;
    hasRequiredIsSymbol = 1;
    var i = require_baseGetTag(), u = requireIsObjectLike(), d = "[object Symbol]";
    function f(p) {
      return typeof p == "symbol" || u(p) && i(p) == d;
    }
    return isSymbol_1 = f, isSymbol_1;
  }
  var _isKey, hasRequired_isKey;
  function require_isKey() {
    if (hasRequired_isKey) return _isKey;
    hasRequired_isKey = 1;
    var i = requireIsArray(), u = requireIsSymbol(), d = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, f = /^\w*$/;
    function p(m, h) {
      if (i(m)) return false;
      var g = typeof m;
      return g == "number" || g == "symbol" || g == "boolean" || m == null || u(m) ? true : f.test(m) || !d.test(m) || h != null && m in Object(h);
    }
    return _isKey = p, _isKey;
  }
  var isObject_1, hasRequiredIsObject;
  function requireIsObject() {
    if (hasRequiredIsObject) return isObject_1;
    hasRequiredIsObject = 1;
    function i(u) {
      var d = typeof u;
      return u != null && (d == "object" || d == "function");
    }
    return isObject_1 = i, isObject_1;
  }
  var isFunction_1, hasRequiredIsFunction;
  function requireIsFunction() {
    if (hasRequiredIsFunction) return isFunction_1;
    hasRequiredIsFunction = 1;
    var i = require_baseGetTag(), u = requireIsObject(), d = "[object AsyncFunction]", f = "[object Function]", p = "[object GeneratorFunction]", m = "[object Proxy]";
    function h(g) {
      if (!u(g)) return false;
      var v = i(g);
      return v == f || v == p || v == d || v == m;
    }
    return isFunction_1 = h, isFunction_1;
  }
  var _coreJsData, hasRequired_coreJsData;
  function require_coreJsData() {
    if (hasRequired_coreJsData) return _coreJsData;
    hasRequired_coreJsData = 1;
    var i = require_root(), u = i["__core-js_shared__"];
    return _coreJsData = u, _coreJsData;
  }
  var _isMasked, hasRequired_isMasked;
  function require_isMasked() {
    if (hasRequired_isMasked) return _isMasked;
    hasRequired_isMasked = 1;
    var i = require_coreJsData(), u = (function() {
      var f = /[^.]+$/.exec(i && i.keys && i.keys.IE_PROTO || "");
      return f ? "Symbol(src)_1." + f : "";
    })();
    function d(f) {
      return !!u && u in f;
    }
    return _isMasked = d, _isMasked;
  }
  var _toSource, hasRequired_toSource;
  function require_toSource() {
    if (hasRequired_toSource) return _toSource;
    hasRequired_toSource = 1;
    var i = Function.prototype, u = i.toString;
    function d(f) {
      if (f != null) {
        try {
          return u.call(f);
        } catch {
        }
        try {
          return f + "";
        } catch {
        }
      }
      return "";
    }
    return _toSource = d, _toSource;
  }
  var _baseIsNative, hasRequired_baseIsNative;
  function require_baseIsNative() {
    if (hasRequired_baseIsNative) return _baseIsNative;
    hasRequired_baseIsNative = 1;
    var i = requireIsFunction(), u = require_isMasked(), d = requireIsObject(), f = require_toSource(), p = /[\\^$.*+?()[\]{}|]/g, m = /^\[object .+?Constructor\]$/, h = Function.prototype, g = Object.prototype, v = h.toString, A = g.hasOwnProperty, b = RegExp("^" + v.call(A).replace(p, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    function E(j) {
      if (!d(j) || u(j)) return false;
      var w = i(j) ? b : m;
      return w.test(f(j));
    }
    return _baseIsNative = E, _baseIsNative;
  }
  var _getValue, hasRequired_getValue;
  function require_getValue() {
    if (hasRequired_getValue) return _getValue;
    hasRequired_getValue = 1;
    function i(u, d) {
      return u == null ? void 0 : u[d];
    }
    return _getValue = i, _getValue;
  }
  var _getNative, hasRequired_getNative;
  function require_getNative() {
    if (hasRequired_getNative) return _getNative;
    hasRequired_getNative = 1;
    var i = require_baseIsNative(), u = require_getValue();
    function d(f, p) {
      var m = u(f, p);
      return i(m) ? m : void 0;
    }
    return _getNative = d, _getNative;
  }
  var _nativeCreate, hasRequired_nativeCreate;
  function require_nativeCreate() {
    if (hasRequired_nativeCreate) return _nativeCreate;
    hasRequired_nativeCreate = 1;
    var i = require_getNative(), u = i(Object, "create");
    return _nativeCreate = u, _nativeCreate;
  }
  var _hashClear, hasRequired_hashClear;
  function require_hashClear() {
    if (hasRequired_hashClear) return _hashClear;
    hasRequired_hashClear = 1;
    var i = require_nativeCreate();
    function u() {
      this.__data__ = i ? i(null) : {}, this.size = 0;
    }
    return _hashClear = u, _hashClear;
  }
  var _hashDelete, hasRequired_hashDelete;
  function require_hashDelete() {
    if (hasRequired_hashDelete) return _hashDelete;
    hasRequired_hashDelete = 1;
    function i(u) {
      var d = this.has(u) && delete this.__data__[u];
      return this.size -= d ? 1 : 0, d;
    }
    return _hashDelete = i, _hashDelete;
  }
  var _hashGet, hasRequired_hashGet;
  function require_hashGet() {
    if (hasRequired_hashGet) return _hashGet;
    hasRequired_hashGet = 1;
    var i = require_nativeCreate(), u = "__lodash_hash_undefined__", d = Object.prototype, f = d.hasOwnProperty;
    function p(m) {
      var h = this.__data__;
      if (i) {
        var g = h[m];
        return g === u ? void 0 : g;
      }
      return f.call(h, m) ? h[m] : void 0;
    }
    return _hashGet = p, _hashGet;
  }
  var _hashHas, hasRequired_hashHas;
  function require_hashHas() {
    if (hasRequired_hashHas) return _hashHas;
    hasRequired_hashHas = 1;
    var i = require_nativeCreate(), u = Object.prototype, d = u.hasOwnProperty;
    function f(p) {
      var m = this.__data__;
      return i ? m[p] !== void 0 : d.call(m, p);
    }
    return _hashHas = f, _hashHas;
  }
  var _hashSet, hasRequired_hashSet;
  function require_hashSet() {
    if (hasRequired_hashSet) return _hashSet;
    hasRequired_hashSet = 1;
    var i = require_nativeCreate(), u = "__lodash_hash_undefined__";
    function d(f, p) {
      var m = this.__data__;
      return this.size += this.has(f) ? 0 : 1, m[f] = i && p === void 0 ? u : p, this;
    }
    return _hashSet = d, _hashSet;
  }
  var _Hash, hasRequired_Hash;
  function require_Hash() {
    if (hasRequired_Hash) return _Hash;
    hasRequired_Hash = 1;
    var i = require_hashClear(), u = require_hashDelete(), d = require_hashGet(), f = require_hashHas(), p = require_hashSet();
    function m(h) {
      var g = -1, v = h == null ? 0 : h.length;
      for (this.clear(); ++g < v; ) {
        var A = h[g];
        this.set(A[0], A[1]);
      }
    }
    return m.prototype.clear = i, m.prototype.delete = u, m.prototype.get = d, m.prototype.has = f, m.prototype.set = p, _Hash = m, _Hash;
  }
  var _listCacheClear, hasRequired_listCacheClear;
  function require_listCacheClear() {
    if (hasRequired_listCacheClear) return _listCacheClear;
    hasRequired_listCacheClear = 1;
    function i() {
      this.__data__ = [], this.size = 0;
    }
    return _listCacheClear = i, _listCacheClear;
  }
  var eq_1, hasRequiredEq;
  function requireEq() {
    if (hasRequiredEq) return eq_1;
    hasRequiredEq = 1;
    function i(u, d) {
      return u === d || u !== u && d !== d;
    }
    return eq_1 = i, eq_1;
  }
  var _assocIndexOf, hasRequired_assocIndexOf;
  function require_assocIndexOf() {
    if (hasRequired_assocIndexOf) return _assocIndexOf;
    hasRequired_assocIndexOf = 1;
    var i = requireEq();
    function u(d, f) {
      for (var p = d.length; p--; ) if (i(d[p][0], f)) return p;
      return -1;
    }
    return _assocIndexOf = u, _assocIndexOf;
  }
  var _listCacheDelete, hasRequired_listCacheDelete;
  function require_listCacheDelete() {
    if (hasRequired_listCacheDelete) return _listCacheDelete;
    hasRequired_listCacheDelete = 1;
    var i = require_assocIndexOf(), u = Array.prototype, d = u.splice;
    function f(p) {
      var m = this.__data__, h = i(m, p);
      if (h < 0) return false;
      var g = m.length - 1;
      return h == g ? m.pop() : d.call(m, h, 1), --this.size, true;
    }
    return _listCacheDelete = f, _listCacheDelete;
  }
  var _listCacheGet, hasRequired_listCacheGet;
  function require_listCacheGet() {
    if (hasRequired_listCacheGet) return _listCacheGet;
    hasRequired_listCacheGet = 1;
    var i = require_assocIndexOf();
    function u(d) {
      var f = this.__data__, p = i(f, d);
      return p < 0 ? void 0 : f[p][1];
    }
    return _listCacheGet = u, _listCacheGet;
  }
  var _listCacheHas, hasRequired_listCacheHas;
  function require_listCacheHas() {
    if (hasRequired_listCacheHas) return _listCacheHas;
    hasRequired_listCacheHas = 1;
    var i = require_assocIndexOf();
    function u(d) {
      return i(this.__data__, d) > -1;
    }
    return _listCacheHas = u, _listCacheHas;
  }
  var _listCacheSet, hasRequired_listCacheSet;
  function require_listCacheSet() {
    if (hasRequired_listCacheSet) return _listCacheSet;
    hasRequired_listCacheSet = 1;
    var i = require_assocIndexOf();
    function u(d, f) {
      var p = this.__data__, m = i(p, d);
      return m < 0 ? (++this.size, p.push([
        d,
        f
      ])) : p[m][1] = f, this;
    }
    return _listCacheSet = u, _listCacheSet;
  }
  var _ListCache, hasRequired_ListCache;
  function require_ListCache() {
    if (hasRequired_ListCache) return _ListCache;
    hasRequired_ListCache = 1;
    var i = require_listCacheClear(), u = require_listCacheDelete(), d = require_listCacheGet(), f = require_listCacheHas(), p = require_listCacheSet();
    function m(h) {
      var g = -1, v = h == null ? 0 : h.length;
      for (this.clear(); ++g < v; ) {
        var A = h[g];
        this.set(A[0], A[1]);
      }
    }
    return m.prototype.clear = i, m.prototype.delete = u, m.prototype.get = d, m.prototype.has = f, m.prototype.set = p, _ListCache = m, _ListCache;
  }
  var _Map, hasRequired_Map;
  function require_Map() {
    if (hasRequired_Map) return _Map;
    hasRequired_Map = 1;
    var i = require_getNative(), u = require_root(), d = i(u, "Map");
    return _Map = d, _Map;
  }
  var _mapCacheClear, hasRequired_mapCacheClear;
  function require_mapCacheClear() {
    if (hasRequired_mapCacheClear) return _mapCacheClear;
    hasRequired_mapCacheClear = 1;
    var i = require_Hash(), u = require_ListCache(), d = require_Map();
    function f() {
      this.size = 0, this.__data__ = {
        hash: new i(),
        map: new (d || u)(),
        string: new i()
      };
    }
    return _mapCacheClear = f, _mapCacheClear;
  }
  var _isKeyable, hasRequired_isKeyable;
  function require_isKeyable() {
    if (hasRequired_isKeyable) return _isKeyable;
    hasRequired_isKeyable = 1;
    function i(u) {
      var d = typeof u;
      return d == "string" || d == "number" || d == "symbol" || d == "boolean" ? u !== "__proto__" : u === null;
    }
    return _isKeyable = i, _isKeyable;
  }
  var _getMapData, hasRequired_getMapData;
  function require_getMapData() {
    if (hasRequired_getMapData) return _getMapData;
    hasRequired_getMapData = 1;
    var i = require_isKeyable();
    function u(d, f) {
      var p = d.__data__;
      return i(f) ? p[typeof f == "string" ? "string" : "hash"] : p.map;
    }
    return _getMapData = u, _getMapData;
  }
  var _mapCacheDelete, hasRequired_mapCacheDelete;
  function require_mapCacheDelete() {
    if (hasRequired_mapCacheDelete) return _mapCacheDelete;
    hasRequired_mapCacheDelete = 1;
    var i = require_getMapData();
    function u(d) {
      var f = i(this, d).delete(d);
      return this.size -= f ? 1 : 0, f;
    }
    return _mapCacheDelete = u, _mapCacheDelete;
  }
  var _mapCacheGet, hasRequired_mapCacheGet;
  function require_mapCacheGet() {
    if (hasRequired_mapCacheGet) return _mapCacheGet;
    hasRequired_mapCacheGet = 1;
    var i = require_getMapData();
    function u(d) {
      return i(this, d).get(d);
    }
    return _mapCacheGet = u, _mapCacheGet;
  }
  var _mapCacheHas, hasRequired_mapCacheHas;
  function require_mapCacheHas() {
    if (hasRequired_mapCacheHas) return _mapCacheHas;
    hasRequired_mapCacheHas = 1;
    var i = require_getMapData();
    function u(d) {
      return i(this, d).has(d);
    }
    return _mapCacheHas = u, _mapCacheHas;
  }
  var _mapCacheSet, hasRequired_mapCacheSet;
  function require_mapCacheSet() {
    if (hasRequired_mapCacheSet) return _mapCacheSet;
    hasRequired_mapCacheSet = 1;
    var i = require_getMapData();
    function u(d, f) {
      var p = i(this, d), m = p.size;
      return p.set(d, f), this.size += p.size == m ? 0 : 1, this;
    }
    return _mapCacheSet = u, _mapCacheSet;
  }
  var _MapCache, hasRequired_MapCache;
  function require_MapCache() {
    if (hasRequired_MapCache) return _MapCache;
    hasRequired_MapCache = 1;
    var i = require_mapCacheClear(), u = require_mapCacheDelete(), d = require_mapCacheGet(), f = require_mapCacheHas(), p = require_mapCacheSet();
    function m(h) {
      var g = -1, v = h == null ? 0 : h.length;
      for (this.clear(); ++g < v; ) {
        var A = h[g];
        this.set(A[0], A[1]);
      }
    }
    return m.prototype.clear = i, m.prototype.delete = u, m.prototype.get = d, m.prototype.has = f, m.prototype.set = p, _MapCache = m, _MapCache;
  }
  var memoize_1, hasRequiredMemoize;
  function requireMemoize() {
    if (hasRequiredMemoize) return memoize_1;
    hasRequiredMemoize = 1;
    var i = require_MapCache(), u = "Expected a function";
    function d(f, p) {
      if (typeof f != "function" || p != null && typeof p != "function") throw new TypeError(u);
      var m = function() {
        var h = arguments, g = p ? p.apply(this, h) : h[0], v = m.cache;
        if (v.has(g)) return v.get(g);
        var A = f.apply(this, h);
        return m.cache = v.set(g, A) || v, A;
      };
      return m.cache = new (d.Cache || i)(), m;
    }
    return d.Cache = i, memoize_1 = d, memoize_1;
  }
  var _memoizeCapped, hasRequired_memoizeCapped;
  function require_memoizeCapped() {
    if (hasRequired_memoizeCapped) return _memoizeCapped;
    hasRequired_memoizeCapped = 1;
    var i = requireMemoize(), u = 500;
    function d(f) {
      var p = i(f, function(h) {
        return m.size === u && m.clear(), h;
      }), m = p.cache;
      return p;
    }
    return _memoizeCapped = d, _memoizeCapped;
  }
  var _stringToPath, hasRequired_stringToPath;
  function require_stringToPath() {
    if (hasRequired_stringToPath) return _stringToPath;
    hasRequired_stringToPath = 1;
    var i = require_memoizeCapped(), u = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, d = /\\(\\)?/g, f = i(function(p) {
      var m = [];
      return p.charCodeAt(0) === 46 && m.push(""), p.replace(u, function(h, g, v, A) {
        m.push(v ? A.replace(d, "$1") : g || h);
      }), m;
    });
    return _stringToPath = f, _stringToPath;
  }
  var _arrayMap, hasRequired_arrayMap;
  function require_arrayMap() {
    if (hasRequired_arrayMap) return _arrayMap;
    hasRequired_arrayMap = 1;
    function i(u, d) {
      for (var f = -1, p = u == null ? 0 : u.length, m = Array(p); ++f < p; ) m[f] = d(u[f], f, u);
      return m;
    }
    return _arrayMap = i, _arrayMap;
  }
  var _baseToString, hasRequired_baseToString;
  function require_baseToString() {
    if (hasRequired_baseToString) return _baseToString;
    hasRequired_baseToString = 1;
    var i = require_Symbol(), u = require_arrayMap(), d = requireIsArray(), f = requireIsSymbol(), p = i ? i.prototype : void 0, m = p ? p.toString : void 0;
    function h(g) {
      if (typeof g == "string") return g;
      if (d(g)) return u(g, h) + "";
      if (f(g)) return m ? m.call(g) : "";
      var v = g + "";
      return v == "0" && 1 / g == -1 / 0 ? "-0" : v;
    }
    return _baseToString = h, _baseToString;
  }
  var toString_1, hasRequiredToString;
  function requireToString() {
    if (hasRequiredToString) return toString_1;
    hasRequiredToString = 1;
    var i = require_baseToString();
    function u(d) {
      return d == null ? "" : i(d);
    }
    return toString_1 = u, toString_1;
  }
  var _castPath, hasRequired_castPath;
  function require_castPath() {
    if (hasRequired_castPath) return _castPath;
    hasRequired_castPath = 1;
    var i = requireIsArray(), u = require_isKey(), d = require_stringToPath(), f = requireToString();
    function p(m, h) {
      return i(m) ? m : u(m, h) ? [
        m
      ] : d(f(m));
    }
    return _castPath = p, _castPath;
  }
  var _toKey, hasRequired_toKey;
  function require_toKey() {
    if (hasRequired_toKey) return _toKey;
    hasRequired_toKey = 1;
    var i = requireIsSymbol();
    function u(d) {
      if (typeof d == "string" || i(d)) return d;
      var f = d + "";
      return f == "0" && 1 / d == -1 / 0 ? "-0" : f;
    }
    return _toKey = u, _toKey;
  }
  var _baseGet, hasRequired_baseGet;
  function require_baseGet() {
    if (hasRequired_baseGet) return _baseGet;
    hasRequired_baseGet = 1;
    var i = require_castPath(), u = require_toKey();
    function d(f, p) {
      p = i(p, f);
      for (var m = 0, h = p.length; f != null && m < h; ) f = f[u(p[m++])];
      return m && m == h ? f : void 0;
    }
    return _baseGet = d, _baseGet;
  }
  var get_1, hasRequiredGet;
  function requireGet() {
    if (hasRequiredGet) return get_1;
    hasRequiredGet = 1;
    var i = require_baseGet();
    function u(d, f, p) {
      var m = d == null ? void 0 : i(d, f);
      return m === void 0 ? p : m;
    }
    return get_1 = u, get_1;
  }
  var getExports = requireGet();
  const get = getDefaultExportFromCjs(getExports);
  var isNil_1, hasRequiredIsNil;
  function requireIsNil() {
    if (hasRequiredIsNil) return isNil_1;
    hasRequiredIsNil = 1;
    function i(u) {
      return u == null;
    }
    return isNil_1 = i, isNil_1;
  }
  var isNilExports = requireIsNil();
  const isNil = getDefaultExportFromCjs(isNilExports);
  var isString_1, hasRequiredIsString;
  function requireIsString() {
    if (hasRequiredIsString) return isString_1;
    hasRequiredIsString = 1;
    var i = require_baseGetTag(), u = requireIsArray(), d = requireIsObjectLike(), f = "[object String]";
    function p(m) {
      return typeof m == "string" || !u(m) && d(m) && i(m) == f;
    }
    return isString_1 = p, isString_1;
  }
  var isStringExports = requireIsString();
  const isString$1 = getDefaultExportFromCjs(isStringExports);
  var isFunctionExports = requireIsFunction();
  const isFunction = getDefaultExportFromCjs(isFunctionExports);
  var isObjectExports = requireIsObject();
  const isObject = getDefaultExportFromCjs(isObjectExports);
  var reactIs = {
    exports: {}
  }, reactIs_production_min = {};
  var hasRequiredReactIs_production_min;
  function requireReactIs_production_min() {
    if (hasRequiredReactIs_production_min) return reactIs_production_min;
    hasRequiredReactIs_production_min = 1;
    var i = Symbol.for("react.element"), u = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), m = Symbol.for("react.provider"), h = Symbol.for("react.context"), g = Symbol.for("react.server_context"), v = Symbol.for("react.forward_ref"), A = Symbol.for("react.suspense"), b = Symbol.for("react.suspense_list"), E = Symbol.for("react.memo"), j = Symbol.for("react.lazy"), w = Symbol.for("react.offscreen"), S;
    S = Symbol.for("react.module.reference");
    function C(_) {
      if (typeof _ == "object" && _ !== null) {
        var R = _.$$typeof;
        switch (R) {
          case i:
            switch (_ = _.type, _) {
              case d:
              case p:
              case f:
              case A:
              case b:
                return _;
              default:
                switch (_ = _ && _.$$typeof, _) {
                  case g:
                  case h:
                  case v:
                  case j:
                  case E:
                  case m:
                    return _;
                  default:
                    return R;
                }
            }
          case u:
            return R;
        }
      }
    }
    return reactIs_production_min.ContextConsumer = h, reactIs_production_min.ContextProvider = m, reactIs_production_min.Element = i, reactIs_production_min.ForwardRef = v, reactIs_production_min.Fragment = d, reactIs_production_min.Lazy = j, reactIs_production_min.Memo = E, reactIs_production_min.Portal = u, reactIs_production_min.Profiler = p, reactIs_production_min.StrictMode = f, reactIs_production_min.Suspense = A, reactIs_production_min.SuspenseList = b, reactIs_production_min.isAsyncMode = function() {
      return false;
    }, reactIs_production_min.isConcurrentMode = function() {
      return false;
    }, reactIs_production_min.isContextConsumer = function(_) {
      return C(_) === h;
    }, reactIs_production_min.isContextProvider = function(_) {
      return C(_) === m;
    }, reactIs_production_min.isElement = function(_) {
      return typeof _ == "object" && _ !== null && _.$$typeof === i;
    }, reactIs_production_min.isForwardRef = function(_) {
      return C(_) === v;
    }, reactIs_production_min.isFragment = function(_) {
      return C(_) === d;
    }, reactIs_production_min.isLazy = function(_) {
      return C(_) === j;
    }, reactIs_production_min.isMemo = function(_) {
      return C(_) === E;
    }, reactIs_production_min.isPortal = function(_) {
      return C(_) === u;
    }, reactIs_production_min.isProfiler = function(_) {
      return C(_) === p;
    }, reactIs_production_min.isStrictMode = function(_) {
      return C(_) === f;
    }, reactIs_production_min.isSuspense = function(_) {
      return C(_) === A;
    }, reactIs_production_min.isSuspenseList = function(_) {
      return C(_) === b;
    }, reactIs_production_min.isValidElementType = function(_) {
      return typeof _ == "string" || typeof _ == "function" || _ === d || _ === p || _ === f || _ === A || _ === b || _ === w || typeof _ == "object" && _ !== null && (_.$$typeof === j || _.$$typeof === E || _.$$typeof === m || _.$$typeof === h || _.$$typeof === v || _.$$typeof === S || _.getModuleId !== void 0);
    }, reactIs_production_min.typeOf = C, reactIs_production_min;
  }
  var hasRequiredReactIs;
  function requireReactIs() {
    return hasRequiredReactIs || (hasRequiredReactIs = 1, reactIs.exports = requireReactIs_production_min()), reactIs.exports;
  }
  var reactIsExports = requireReactIs(), isNumber_1, hasRequiredIsNumber;
  function requireIsNumber() {
    if (hasRequiredIsNumber) return isNumber_1;
    hasRequiredIsNumber = 1;
    var i = require_baseGetTag(), u = requireIsObjectLike(), d = "[object Number]";
    function f(p) {
      return typeof p == "number" || u(p) && i(p) == d;
    }
    return isNumber_1 = f, isNumber_1;
  }
  var _isNaN, hasRequired_isNaN;
  function require_isNaN() {
    if (hasRequired_isNaN) return _isNaN;
    hasRequired_isNaN = 1;
    var i = requireIsNumber();
    function u(d) {
      return i(d) && d != +d;
    }
    return _isNaN = u, _isNaN;
  }
  var _isNaNExports = require_isNaN();
  const isNan = getDefaultExportFromCjs(_isNaNExports);
  var isNumberExports = requireIsNumber();
  const isNumber$1 = getDefaultExportFromCjs(isNumberExports);
  var mathSign = function i(u) {
    return u === 0 ? 0 : u > 0 ? 1 : -1;
  }, isPercent = function i(u) {
    return isString$1(u) && u.indexOf("%") === u.length - 1;
  }, isNumber = function i(u) {
    return isNumber$1(u) && !isNan(u);
  }, isNullish = function i(u) {
    return isNil(u);
  }, isNumOrStr = function i(u) {
    return isNumber(u) || isString$1(u);
  }, idCounter = 0, uniqueId = function i(u) {
    var d = ++idCounter;
    return "".concat(u || "").concat(d);
  }, getPercentValue = function i(u, d) {
    var f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, p = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
    if (!isNumber(u) && !isString$1(u)) return f;
    var m;
    if (isPercent(u)) {
      var h = u.indexOf("%");
      m = d * parseFloat(u.slice(0, h)) / 100;
    } else m = +u;
    return isNan(m) && (m = f), p && m > d && (m = d), m;
  }, getAnyElementOfObject = function i(u) {
    if (!u) return null;
    var d = Object.keys(u);
    return d && d.length ? u[d[0]] : null;
  }, hasDuplicate = function i(u) {
    if (!Array.isArray(u)) return false;
    for (var d = u.length, f = {}, p = 0; p < d; p++) if (!f[u[p]]) f[u[p]] = true;
    else return true;
    return false;
  }, interpolateNumber$2 = function i(u, d) {
    return isNumber(u) && isNumber(d) ? function(f) {
      return u + f * (d - u);
    } : function() {
      return d;
    };
  };
  function findEntryInArray(i, u, d) {
    return !i || !i.length ? null : i.find(function(f) {
      return f && (typeof u == "function" ? u(f) : get(f, u)) === d;
    });
  }
  var compareValues$1 = function i(u, d) {
    return isNumber(u) && isNumber(d) ? u - d : isString$1(u) && isString$1(d) ? u.localeCompare(d) : u instanceof Date && d instanceof Date ? u.getTime() - d.getTime() : String(u).localeCompare(String(d));
  };
  function shallowEqual(i, u) {
    for (var d in i) if ({}.hasOwnProperty.call(i, d) && (!{}.hasOwnProperty.call(u, d) || i[d] !== u[d])) return false;
    for (var f in u) if ({}.hasOwnProperty.call(u, f) && !{}.hasOwnProperty.call(i, f)) return false;
    return true;
  }
  function _typeof$I(i) {
    "@babel/helpers - typeof";
    return _typeof$I = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$I(i);
  }
  var SVGContainerPropKeys = [
    "viewBox",
    "children"
  ], SVGElementPropKeys = [
    "aria-activedescendant",
    "aria-atomic",
    "aria-autocomplete",
    "aria-busy",
    "aria-checked",
    "aria-colcount",
    "aria-colindex",
    "aria-colspan",
    "aria-controls",
    "aria-current",
    "aria-describedby",
    "aria-details",
    "aria-disabled",
    "aria-errormessage",
    "aria-expanded",
    "aria-flowto",
    "aria-haspopup",
    "aria-hidden",
    "aria-invalid",
    "aria-keyshortcuts",
    "aria-label",
    "aria-labelledby",
    "aria-level",
    "aria-live",
    "aria-modal",
    "aria-multiline",
    "aria-multiselectable",
    "aria-orientation",
    "aria-owns",
    "aria-placeholder",
    "aria-posinset",
    "aria-pressed",
    "aria-readonly",
    "aria-relevant",
    "aria-required",
    "aria-roledescription",
    "aria-rowcount",
    "aria-rowindex",
    "aria-rowspan",
    "aria-selected",
    "aria-setsize",
    "aria-sort",
    "aria-valuemax",
    "aria-valuemin",
    "aria-valuenow",
    "aria-valuetext",
    "className",
    "color",
    "height",
    "id",
    "lang",
    "max",
    "media",
    "method",
    "min",
    "name",
    "style",
    "target",
    "width",
    "role",
    "tabIndex",
    "accentHeight",
    "accumulate",
    "additive",
    "alignmentBaseline",
    "allowReorder",
    "alphabetic",
    "amplitude",
    "arabicForm",
    "ascent",
    "attributeName",
    "attributeType",
    "autoReverse",
    "azimuth",
    "baseFrequency",
    "baselineShift",
    "baseProfile",
    "bbox",
    "begin",
    "bias",
    "by",
    "calcMode",
    "capHeight",
    "clip",
    "clipPath",
    "clipPathUnits",
    "clipRule",
    "colorInterpolation",
    "colorInterpolationFilters",
    "colorProfile",
    "colorRendering",
    "contentScriptType",
    "contentStyleType",
    "cursor",
    "cx",
    "cy",
    "d",
    "decelerate",
    "descent",
    "diffuseConstant",
    "direction",
    "display",
    "divisor",
    "dominantBaseline",
    "dur",
    "dx",
    "dy",
    "edgeMode",
    "elevation",
    "enableBackground",
    "end",
    "exponent",
    "externalResourcesRequired",
    "fill",
    "fillOpacity",
    "fillRule",
    "filter",
    "filterRes",
    "filterUnits",
    "floodColor",
    "floodOpacity",
    "focusable",
    "fontFamily",
    "fontSize",
    "fontSizeAdjust",
    "fontStretch",
    "fontStyle",
    "fontVariant",
    "fontWeight",
    "format",
    "from",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyphName",
    "glyphOrientationHorizontal",
    "glyphOrientationVertical",
    "glyphRef",
    "gradientTransform",
    "gradientUnits",
    "hanging",
    "horizAdvX",
    "horizOriginX",
    "href",
    "ideographic",
    "imageRendering",
    "in2",
    "in",
    "intercept",
    "k1",
    "k2",
    "k3",
    "k4",
    "k",
    "kernelMatrix",
    "kernelUnitLength",
    "kerning",
    "keyPoints",
    "keySplines",
    "keyTimes",
    "lengthAdjust",
    "letterSpacing",
    "lightingColor",
    "limitingConeAngle",
    "local",
    "markerEnd",
    "markerHeight",
    "markerMid",
    "markerStart",
    "markerUnits",
    "markerWidth",
    "mask",
    "maskContentUnits",
    "maskUnits",
    "mathematical",
    "mode",
    "numOctaves",
    "offset",
    "opacity",
    "operator",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "overlinePosition",
    "overlineThickness",
    "paintOrder",
    "panose1",
    "pathLength",
    "patternContentUnits",
    "patternTransform",
    "patternUnits",
    "pointerEvents",
    "pointsAtX",
    "pointsAtY",
    "pointsAtZ",
    "preserveAlpha",
    "preserveAspectRatio",
    "primitiveUnits",
    "r",
    "radius",
    "refX",
    "refY",
    "renderingIntent",
    "repeatCount",
    "repeatDur",
    "requiredExtensions",
    "requiredFeatures",
    "restart",
    "result",
    "rotate",
    "rx",
    "ry",
    "seed",
    "shapeRendering",
    "slope",
    "spacing",
    "specularConstant",
    "specularExponent",
    "speed",
    "spreadMethod",
    "startOffset",
    "stdDeviation",
    "stemh",
    "stemv",
    "stitchTiles",
    "stopColor",
    "stopOpacity",
    "strikethroughPosition",
    "strikethroughThickness",
    "string",
    "stroke",
    "strokeDasharray",
    "strokeDashoffset",
    "strokeLinecap",
    "strokeLinejoin",
    "strokeMiterlimit",
    "strokeOpacity",
    "strokeWidth",
    "surfaceScale",
    "systemLanguage",
    "tableValues",
    "targetX",
    "targetY",
    "textAnchor",
    "textDecoration",
    "textLength",
    "textRendering",
    "to",
    "transform",
    "u1",
    "u2",
    "underlinePosition",
    "underlineThickness",
    "unicode",
    "unicodeBidi",
    "unicodeRange",
    "unitsPerEm",
    "vAlphabetic",
    "values",
    "vectorEffect",
    "version",
    "vertAdvY",
    "vertOriginX",
    "vertOriginY",
    "vHanging",
    "vIdeographic",
    "viewTarget",
    "visibility",
    "vMathematical",
    "widths",
    "wordSpacing",
    "writingMode",
    "x1",
    "x2",
    "x",
    "xChannelSelector",
    "xHeight",
    "xlinkActuate",
    "xlinkArcrole",
    "xlinkHref",
    "xlinkRole",
    "xlinkShow",
    "xlinkTitle",
    "xlinkType",
    "xmlBase",
    "xmlLang",
    "xmlns",
    "xmlnsXlink",
    "xmlSpace",
    "y1",
    "y2",
    "y",
    "yChannelSelector",
    "z",
    "zoomAndPan",
    "ref",
    "key",
    "angle"
  ], PolyElementKeys = [
    "points",
    "pathLength"
  ], FilteredElementKeyMap = {
    svg: SVGContainerPropKeys,
    polygon: PolyElementKeys,
    polyline: PolyElementKeys
  }, EventKeys = [
    "dangerouslySetInnerHTML",
    "onCopy",
    "onCopyCapture",
    "onCut",
    "onCutCapture",
    "onPaste",
    "onPasteCapture",
    "onCompositionEnd",
    "onCompositionEndCapture",
    "onCompositionStart",
    "onCompositionStartCapture",
    "onCompositionUpdate",
    "onCompositionUpdateCapture",
    "onFocus",
    "onFocusCapture",
    "onBlur",
    "onBlurCapture",
    "onChange",
    "onChangeCapture",
    "onBeforeInput",
    "onBeforeInputCapture",
    "onInput",
    "onInputCapture",
    "onReset",
    "onResetCapture",
    "onSubmit",
    "onSubmitCapture",
    "onInvalid",
    "onInvalidCapture",
    "onLoad",
    "onLoadCapture",
    "onError",
    "onErrorCapture",
    "onKeyDown",
    "onKeyDownCapture",
    "onKeyPress",
    "onKeyPressCapture",
    "onKeyUp",
    "onKeyUpCapture",
    "onAbort",
    "onAbortCapture",
    "onCanPlay",
    "onCanPlayCapture",
    "onCanPlayThrough",
    "onCanPlayThroughCapture",
    "onDurationChange",
    "onDurationChangeCapture",
    "onEmptied",
    "onEmptiedCapture",
    "onEncrypted",
    "onEncryptedCapture",
    "onEnded",
    "onEndedCapture",
    "onLoadedData",
    "onLoadedDataCapture",
    "onLoadedMetadata",
    "onLoadedMetadataCapture",
    "onLoadStart",
    "onLoadStartCapture",
    "onPause",
    "onPauseCapture",
    "onPlay",
    "onPlayCapture",
    "onPlaying",
    "onPlayingCapture",
    "onProgress",
    "onProgressCapture",
    "onRateChange",
    "onRateChangeCapture",
    "onSeeked",
    "onSeekedCapture",
    "onSeeking",
    "onSeekingCapture",
    "onStalled",
    "onStalledCapture",
    "onSuspend",
    "onSuspendCapture",
    "onTimeUpdate",
    "onTimeUpdateCapture",
    "onVolumeChange",
    "onVolumeChangeCapture",
    "onWaiting",
    "onWaitingCapture",
    "onAuxClick",
    "onAuxClickCapture",
    "onClick",
    "onClickCapture",
    "onContextMenu",
    "onContextMenuCapture",
    "onDoubleClick",
    "onDoubleClickCapture",
    "onDrag",
    "onDragCapture",
    "onDragEnd",
    "onDragEndCapture",
    "onDragEnter",
    "onDragEnterCapture",
    "onDragExit",
    "onDragExitCapture",
    "onDragLeave",
    "onDragLeaveCapture",
    "onDragOver",
    "onDragOverCapture",
    "onDragStart",
    "onDragStartCapture",
    "onDrop",
    "onDropCapture",
    "onMouseDown",
    "onMouseDownCapture",
    "onMouseEnter",
    "onMouseLeave",
    "onMouseMove",
    "onMouseMoveCapture",
    "onMouseOut",
    "onMouseOutCapture",
    "onMouseOver",
    "onMouseOverCapture",
    "onMouseUp",
    "onMouseUpCapture",
    "onSelect",
    "onSelectCapture",
    "onTouchCancel",
    "onTouchCancelCapture",
    "onTouchEnd",
    "onTouchEndCapture",
    "onTouchMove",
    "onTouchMoveCapture",
    "onTouchStart",
    "onTouchStartCapture",
    "onPointerDown",
    "onPointerDownCapture",
    "onPointerMove",
    "onPointerMoveCapture",
    "onPointerUp",
    "onPointerUpCapture",
    "onPointerCancel",
    "onPointerCancelCapture",
    "onPointerEnter",
    "onPointerEnterCapture",
    "onPointerLeave",
    "onPointerLeaveCapture",
    "onPointerOver",
    "onPointerOverCapture",
    "onPointerOut",
    "onPointerOutCapture",
    "onGotPointerCapture",
    "onGotPointerCaptureCapture",
    "onLostPointerCapture",
    "onLostPointerCaptureCapture",
    "onScroll",
    "onScrollCapture",
    "onWheel",
    "onWheelCapture",
    "onAnimationStart",
    "onAnimationStartCapture",
    "onAnimationEnd",
    "onAnimationEndCapture",
    "onAnimationIteration",
    "onAnimationIterationCapture",
    "onTransitionEnd",
    "onTransitionEndCapture"
  ], adaptEventHandlers = function i(u, d) {
    if (!u || typeof u == "function" || typeof u == "boolean") return null;
    var f = u;
    if (reactExports.isValidElement(u) && (f = u.props), !isObject(f)) return null;
    var p = {};
    return Object.keys(f).forEach(function(m) {
      EventKeys.includes(m) && (p[m] = d || function(h) {
        return f[m](f, h);
      });
    }), p;
  }, getEventHandlerOfChild = function i(u, d, f) {
    return function(p) {
      return u(d, f, p), null;
    };
  }, adaptEventsOfChild = function i(u, d, f) {
    if (!isObject(u) || _typeof$I(u) !== "object") return null;
    var p = null;
    return Object.keys(u).forEach(function(m) {
      var h = u[m];
      EventKeys.includes(m) && typeof h == "function" && (p || (p = {}), p[m] = getEventHandlerOfChild(h, d, f));
    }), p;
  }, _excluded$j = [
    "children"
  ], _excluded2$6 = [
    "children"
  ];
  function _objectWithoutProperties$h(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$i(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$i(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function _typeof$H(i) {
    "@babel/helpers - typeof";
    return _typeof$H = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$H(i);
  }
  var REACT_BROWSER_EVENT_MAP = {
    click: "onClick",
    mousedown: "onMouseDown",
    mouseup: "onMouseUp",
    mouseover: "onMouseOver",
    mousemove: "onMouseMove",
    mouseout: "onMouseOut",
    mouseenter: "onMouseEnter",
    mouseleave: "onMouseLeave",
    touchcancel: "onTouchCancel",
    touchend: "onTouchEnd",
    touchmove: "onTouchMove",
    touchstart: "onTouchStart",
    contextmenu: "onContextMenu",
    dblclick: "onDoubleClick"
  }, getDisplayName = function i(u) {
    return typeof u == "string" ? u : u ? u.displayName || u.name || "Component" : "";
  }, lastChildren = null, lastResult = null, toArray = function i(u) {
    if (u === lastChildren && Array.isArray(lastResult)) return lastResult;
    var d = [];
    return reactExports.Children.forEach(u, function(f) {
      isNil(f) || (reactIsExports.isFragment(f) ? d = d.concat(i(f.props.children)) : d.push(f));
    }), lastResult = d, lastChildren = u, d;
  };
  function findAllByType(i, u) {
    var d = [], f = [];
    return Array.isArray(u) ? f = u.map(function(p) {
      return getDisplayName(p);
    }) : f = [
      getDisplayName(u)
    ], toArray(i).forEach(function(p) {
      var m = get(p, "type.displayName") || get(p, "type.name");
      f.indexOf(m) !== -1 && d.push(p);
    }), d;
  }
  function findChildByType(i, u) {
    var d = findAllByType(i, u);
    return d && d[0];
  }
  var validateWidthHeight = function i(u) {
    if (!u || !u.props) return false;
    var d = u.props, f = d.width, p = d.height;
    return !(!isNumber(f) || f <= 0 || !isNumber(p) || p <= 0);
  }, SVG_TAGS = [
    "a",
    "altGlyph",
    "altGlyphDef",
    "altGlyphItem",
    "animate",
    "animateColor",
    "animateMotion",
    "animateTransform",
    "circle",
    "clipPath",
    "color-profile",
    "cursor",
    "defs",
    "desc",
    "ellipse",
    "feBlend",
    "feColormatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence",
    "filter",
    "font",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-url",
    "foreignObject",
    "g",
    "glyph",
    "glyphRef",
    "hkern",
    "image",
    "line",
    "lineGradient",
    "marker",
    "mask",
    "metadata",
    "missing-glyph",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "script",
    "set",
    "stop",
    "style",
    "svg",
    "switch",
    "symbol",
    "text",
    "textPath",
    "title",
    "tref",
    "tspan",
    "use",
    "view",
    "vkern"
  ], isSvgElement = function i(u) {
    return u && u.type && isString$1(u.type) && SVG_TAGS.indexOf(u.type) >= 0;
  }, hasClipDot = function i(u) {
    return u && _typeof$H(u) === "object" && "clipDot" in u;
  }, isValidSpreadableProp = function i(u, d, f, p) {
    var m, h = (m = FilteredElementKeyMap == null ? void 0 : FilteredElementKeyMap[p]) !== null && m !== void 0 ? m : [];
    return d.startsWith("data-") || !isFunction(u) && (p && h.includes(d) || SVGElementPropKeys.includes(d)) || f && EventKeys.includes(d);
  }, filterProps = function i(u, d, f) {
    if (!u || typeof u == "function" || typeof u == "boolean") return null;
    var p = u;
    if (reactExports.isValidElement(u) && (p = u.props), !isObject(p)) return null;
    var m = {};
    return Object.keys(p).forEach(function(h) {
      var g;
      isValidSpreadableProp((g = p) === null || g === void 0 ? void 0 : g[h], h, d, f) && (m[h] = p[h]);
    }), m;
  }, isChildrenEqual = function i(u, d) {
    if (u === d) return true;
    var f = reactExports.Children.count(u);
    if (f !== reactExports.Children.count(d)) return false;
    if (f === 0) return true;
    if (f === 1) return isSingleChildEqual(Array.isArray(u) ? u[0] : u, Array.isArray(d) ? d[0] : d);
    for (var p = 0; p < f; p++) {
      var m = u[p], h = d[p];
      if (Array.isArray(m) || Array.isArray(h)) {
        if (!i(m, h)) return false;
      } else if (!isSingleChildEqual(m, h)) return false;
    }
    return true;
  }, isSingleChildEqual = function i(u, d) {
    if (isNil(u) && isNil(d)) return true;
    if (!isNil(u) && !isNil(d)) {
      var f = u.props || {}, p = f.children, m = _objectWithoutProperties$h(f, _excluded$j), h = d.props || {}, g = h.children, v = _objectWithoutProperties$h(h, _excluded2$6);
      return p && g ? shallowEqual(m, v) && isChildrenEqual(p, g) : !p && !g ? shallowEqual(m, v) : false;
    }
    return false;
  }, renderByOrder = function i(u, d) {
    var f = [], p = {};
    return toArray(u).forEach(function(m, h) {
      if (isSvgElement(m)) f.push(m);
      else if (m) {
        var g = getDisplayName(m.type), v = d[g] || {}, A = v.handler, b = v.once;
        if (A && (!b || !p[g])) {
          var E = A(m, g, h);
          f.push(E), p[g] = true;
        }
      }
    }), f;
  }, getReactEventByType = function i(u) {
    var d = u && u.type;
    return d && REACT_BROWSER_EVENT_MAP[d] ? REACT_BROWSER_EVENT_MAP[d] : null;
  }, parseChildIndex = function i(u, d) {
    return toArray(d).indexOf(u);
  }, _excluded$i = [
    "children",
    "width",
    "height",
    "viewBox",
    "className",
    "style",
    "title",
    "desc"
  ];
  function _extends$r() {
    return _extends$r = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$r.apply(this, arguments);
  }
  function _objectWithoutProperties$g(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$h(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$h(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function Surface(i) {
    var u = i.children, d = i.width, f = i.height, p = i.viewBox, m = i.className, h = i.style, g = i.title, v = i.desc, A = _objectWithoutProperties$g(i, _excluded$i), b = p || {
      width: d,
      height: f,
      x: 0,
      y: 0
    }, E = clsx$1("recharts-surface", m);
    return React.createElement("svg", _extends$r({}, filterProps(A, true, "svg"), {
      className: E,
      width: d,
      height: f,
      style: h,
      viewBox: "".concat(b.x, " ").concat(b.y, " ").concat(b.width, " ").concat(b.height)
    }), React.createElement("title", null, g), React.createElement("desc", null, v), u);
  }
  var _excluded$h = [
    "children",
    "className"
  ];
  function _extends$q() {
    return _extends$q = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$q.apply(this, arguments);
  }
  function _objectWithoutProperties$f(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$g(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$g(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  var Layer = React.forwardRef(function(i, u) {
    var d = i.children, f = i.className, p = _objectWithoutProperties$f(i, _excluded$h), m = clsx$1("recharts-layer", f);
    return React.createElement("g", _extends$q({
      className: m
    }, filterProps(p, true), {
      ref: u
    }), d);
  }), warn = function i(u, d) {
    for (var f = arguments.length, p = new Array(f > 2 ? f - 2 : 0), m = 2; m < f; m++) p[m - 2] = arguments[m];
  }, _baseSlice, hasRequired_baseSlice;
  function require_baseSlice() {
    if (hasRequired_baseSlice) return _baseSlice;
    hasRequired_baseSlice = 1;
    function i(u, d, f) {
      var p = -1, m = u.length;
      d < 0 && (d = -d > m ? 0 : m + d), f = f > m ? m : f, f < 0 && (f += m), m = d > f ? 0 : f - d >>> 0, d >>>= 0;
      for (var h = Array(m); ++p < m; ) h[p] = u[p + d];
      return h;
    }
    return _baseSlice = i, _baseSlice;
  }
  var _castSlice, hasRequired_castSlice;
  function require_castSlice() {
    if (hasRequired_castSlice) return _castSlice;
    hasRequired_castSlice = 1;
    var i = require_baseSlice();
    function u(d, f, p) {
      var m = d.length;
      return p = p === void 0 ? m : p, !f && p >= m ? d : i(d, f, p);
    }
    return _castSlice = u, _castSlice;
  }
  var _hasUnicode, hasRequired_hasUnicode;
  function require_hasUnicode() {
    if (hasRequired_hasUnicode) return _hasUnicode;
    hasRequired_hasUnicode = 1;
    var i = "\\ud800-\\udfff", u = "\\u0300-\\u036f", d = "\\ufe20-\\ufe2f", f = "\\u20d0-\\u20ff", p = u + d + f, m = "\\ufe0e\\ufe0f", h = "\\u200d", g = RegExp("[" + h + i + p + m + "]");
    function v(A) {
      return g.test(A);
    }
    return _hasUnicode = v, _hasUnicode;
  }
  var _asciiToArray, hasRequired_asciiToArray;
  function require_asciiToArray() {
    if (hasRequired_asciiToArray) return _asciiToArray;
    hasRequired_asciiToArray = 1;
    function i(u) {
      return u.split("");
    }
    return _asciiToArray = i, _asciiToArray;
  }
  var _unicodeToArray, hasRequired_unicodeToArray;
  function require_unicodeToArray() {
    if (hasRequired_unicodeToArray) return _unicodeToArray;
    hasRequired_unicodeToArray = 1;
    var i = "\\ud800-\\udfff", u = "\\u0300-\\u036f", d = "\\ufe20-\\ufe2f", f = "\\u20d0-\\u20ff", p = u + d + f, m = "\\ufe0e\\ufe0f", h = "[" + i + "]", g = "[" + p + "]", v = "\\ud83c[\\udffb-\\udfff]", A = "(?:" + g + "|" + v + ")", b = "[^" + i + "]", E = "(?:\\ud83c[\\udde6-\\uddff]){2}", j = "[\\ud800-\\udbff][\\udc00-\\udfff]", w = "\\u200d", S = A + "?", C = "[" + m + "]?", _ = "(?:" + w + "(?:" + [
      b,
      E,
      j
    ].join("|") + ")" + C + S + ")*", R = C + S + _, M = "(?:" + [
      b + g + "?",
      g,
      E,
      j,
      h
    ].join("|") + ")", T = RegExp(v + "(?=" + v + ")|" + M + R, "g");
    function D(O) {
      return O.match(T) || [];
    }
    return _unicodeToArray = D, _unicodeToArray;
  }
  var _stringToArray, hasRequired_stringToArray;
  function require_stringToArray() {
    if (hasRequired_stringToArray) return _stringToArray;
    hasRequired_stringToArray = 1;
    var i = require_asciiToArray(), u = require_hasUnicode(), d = require_unicodeToArray();
    function f(p) {
      return u(p) ? d(p) : i(p);
    }
    return _stringToArray = f, _stringToArray;
  }
  var _createCaseFirst, hasRequired_createCaseFirst;
  function require_createCaseFirst() {
    if (hasRequired_createCaseFirst) return _createCaseFirst;
    hasRequired_createCaseFirst = 1;
    var i = require_castSlice(), u = require_hasUnicode(), d = require_stringToArray(), f = requireToString();
    function p(m) {
      return function(h) {
        h = f(h);
        var g = u(h) ? d(h) : void 0, v = g ? g[0] : h.charAt(0), A = g ? i(g, 1).join("") : h.slice(1);
        return v[m]() + A;
      };
    }
    return _createCaseFirst = p, _createCaseFirst;
  }
  var upperFirst_1, hasRequiredUpperFirst;
  function requireUpperFirst() {
    if (hasRequiredUpperFirst) return upperFirst_1;
    hasRequiredUpperFirst = 1;
    var i = require_createCaseFirst(), u = i("toUpperCase");
    return upperFirst_1 = u, upperFirst_1;
  }
  var upperFirstExports = requireUpperFirst();
  const upperFirst = getDefaultExportFromCjs(upperFirstExports);
  function constant$1(i) {
    return function() {
      return i;
    };
  }
  const cos = Math.cos, sin = Math.sin, sqrt$1 = Math.sqrt, pi$1 = Math.PI, tau$1 = 2 * pi$1, pi = Math.PI, tau = 2 * pi, epsilon = 1e-6, tauEpsilon = tau - epsilon;
  function append(i) {
    this._ += i[0];
    for (let u = 1, d = i.length; u < d; ++u) this._ += arguments[u] + i[u];
  }
  function appendRound(i) {
    let u = Math.floor(i);
    if (!(u >= 0)) throw new Error(`invalid digits: ${i}`);
    if (u > 15) return append;
    const d = 10 ** u;
    return function(f) {
      this._ += f[0];
      for (let p = 1, m = f.length; p < m; ++p) this._ += Math.round(arguments[p] * d) / d + f[p];
    };
  }
  class Path {
    constructor(u) {
      this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = u == null ? append : appendRound(u);
    }
    moveTo(u, d) {
      this._append`M${this._x0 = this._x1 = +u},${this._y0 = this._y1 = +d}`;
    }
    closePath() {
      this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
    }
    lineTo(u, d) {
      this._append`L${this._x1 = +u},${this._y1 = +d}`;
    }
    quadraticCurveTo(u, d, f, p) {
      this._append`Q${+u},${+d},${this._x1 = +f},${this._y1 = +p}`;
    }
    bezierCurveTo(u, d, f, p, m, h) {
      this._append`C${+u},${+d},${+f},${+p},${this._x1 = +m},${this._y1 = +h}`;
    }
    arcTo(u, d, f, p, m) {
      if (u = +u, d = +d, f = +f, p = +p, m = +m, m < 0) throw new Error(`negative radius: ${m}`);
      let h = this._x1, g = this._y1, v = f - u, A = p - d, b = h - u, E = g - d, j = b * b + E * E;
      if (this._x1 === null) this._append`M${this._x1 = u},${this._y1 = d}`;
      else if (j > epsilon) if (!(Math.abs(E * v - A * b) > epsilon) || !m) this._append`L${this._x1 = u},${this._y1 = d}`;
      else {
        let w = f - h, S = p - g, C = v * v + A * A, _ = w * w + S * S, R = Math.sqrt(C), M = Math.sqrt(j), T = m * Math.tan((pi - Math.acos((C + j - _) / (2 * R * M))) / 2), D = T / M, O = T / R;
        Math.abs(D - 1) > epsilon && this._append`L${u + D * b},${d + D * E}`, this._append`A${m},${m},0,0,${+(E * w > b * S)},${this._x1 = u + O * v},${this._y1 = d + O * A}`;
      }
    }
    arc(u, d, f, p, m, h) {
      if (u = +u, d = +d, f = +f, h = !!h, f < 0) throw new Error(`negative radius: ${f}`);
      let g = f * Math.cos(p), v = f * Math.sin(p), A = u + g, b = d + v, E = 1 ^ h, j = h ? p - m : m - p;
      this._x1 === null ? this._append`M${A},${b}` : (Math.abs(this._x1 - A) > epsilon || Math.abs(this._y1 - b) > epsilon) && this._append`L${A},${b}`, f && (j < 0 && (j = j % tau + tau), j > tauEpsilon ? this._append`A${f},${f},0,1,${E},${u - g},${d - v}A${f},${f},0,1,${E},${this._x1 = A},${this._y1 = b}` : j > epsilon && this._append`A${f},${f},0,${+(j >= pi)},${E},${this._x1 = u + f * Math.cos(m)},${this._y1 = d + f * Math.sin(m)}`);
    }
    rect(u, d, f, p) {
      this._append`M${this._x0 = this._x1 = +u},${this._y0 = this._y1 = +d}h${f = +f}v${+p}h${-f}Z`;
    }
    toString() {
      return this._;
    }
  }
  function withPath(i) {
    let u = 3;
    return i.digits = function(d) {
      if (!arguments.length) return u;
      if (d == null) u = null;
      else {
        const f = Math.floor(d);
        if (!(f >= 0)) throw new RangeError(`invalid digits: ${d}`);
        u = f;
      }
      return i;
    }, () => new Path(u);
  }
  function array(i) {
    return typeof i == "object" && "length" in i ? i : Array.from(i);
  }
  function Linear(i) {
    this._context = i;
  }
  Linear.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._point = 0;
    },
    lineEnd: function() {
      (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(i, u) {
      switch (i = +i, u = +u, this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(i, u) : this._context.moveTo(i, u);
          break;
        case 1:
          this._point = 2;
        default:
          this._context.lineTo(i, u);
          break;
      }
    }
  };
  function curveLinear(i) {
    return new Linear(i);
  }
  function x(i) {
    return i[0];
  }
  function y(i) {
    return i[1];
  }
  function shapeLine(i, u) {
    var d = constant$1(true), f = null, p = curveLinear, m = null, h = withPath(g);
    i = typeof i == "function" ? i : i === void 0 ? x : constant$1(i), u = typeof u == "function" ? u : u === void 0 ? y : constant$1(u);
    function g(v) {
      var A, b = (v = array(v)).length, E, j = false, w;
      for (f == null && (m = p(w = h())), A = 0; A <= b; ++A) !(A < b && d(E = v[A], A, v)) === j && ((j = !j) ? m.lineStart() : m.lineEnd()), j && m.point(+i(E, A, v), +u(E, A, v));
      if (w) return m = null, w + "" || null;
    }
    return g.x = function(v) {
      return arguments.length ? (i = typeof v == "function" ? v : constant$1(+v), g) : i;
    }, g.y = function(v) {
      return arguments.length ? (u = typeof v == "function" ? v : constant$1(+v), g) : u;
    }, g.defined = function(v) {
      return arguments.length ? (d = typeof v == "function" ? v : constant$1(!!v), g) : d;
    }, g.curve = function(v) {
      return arguments.length ? (p = v, f != null && (m = p(f)), g) : p;
    }, g.context = function(v) {
      return arguments.length ? (v == null ? f = m = null : m = p(f = v), g) : f;
    }, g;
  }
  function shapeArea(i, u, d) {
    var f = null, p = constant$1(true), m = null, h = curveLinear, g = null, v = withPath(A);
    i = typeof i == "function" ? i : i === void 0 ? x : constant$1(+i), u = typeof u == "function" ? u : constant$1(u === void 0 ? 0 : +u), d = typeof d == "function" ? d : d === void 0 ? y : constant$1(+d);
    function A(E) {
      var j, w, S, C = (E = array(E)).length, _, R = false, M, T = new Array(C), D = new Array(C);
      for (m == null && (g = h(M = v())), j = 0; j <= C; ++j) {
        if (!(j < C && p(_ = E[j], j, E)) === R) if (R = !R) w = j, g.areaStart(), g.lineStart();
        else {
          for (g.lineEnd(), g.lineStart(), S = j - 1; S >= w; --S) g.point(T[S], D[S]);
          g.lineEnd(), g.areaEnd();
        }
        R && (T[j] = +i(_, j, E), D[j] = +u(_, j, E), g.point(f ? +f(_, j, E) : T[j], d ? +d(_, j, E) : D[j]));
      }
      if (M) return g = null, M + "" || null;
    }
    function b() {
      return shapeLine().defined(p).curve(h).context(m);
    }
    return A.x = function(E) {
      return arguments.length ? (i = typeof E == "function" ? E : constant$1(+E), f = null, A) : i;
    }, A.x0 = function(E) {
      return arguments.length ? (i = typeof E == "function" ? E : constant$1(+E), A) : i;
    }, A.x1 = function(E) {
      return arguments.length ? (f = E == null ? null : typeof E == "function" ? E : constant$1(+E), A) : f;
    }, A.y = function(E) {
      return arguments.length ? (u = typeof E == "function" ? E : constant$1(+E), d = null, A) : u;
    }, A.y0 = function(E) {
      return arguments.length ? (u = typeof E == "function" ? E : constant$1(+E), A) : u;
    }, A.y1 = function(E) {
      return arguments.length ? (d = E == null ? null : typeof E == "function" ? E : constant$1(+E), A) : d;
    }, A.lineX0 = A.lineY0 = function() {
      return b().x(i).y(u);
    }, A.lineY1 = function() {
      return b().x(i).y(d);
    }, A.lineX1 = function() {
      return b().x(f).y(u);
    }, A.defined = function(E) {
      return arguments.length ? (p = typeof E == "function" ? E : constant$1(!!E), A) : p;
    }, A.curve = function(E) {
      return arguments.length ? (h = E, m != null && (g = h(m)), A) : h;
    }, A.context = function(E) {
      return arguments.length ? (E == null ? m = g = null : g = h(m = E), A) : m;
    }, A;
  }
  class Bump {
    constructor(u, d) {
      this._context = u, this._x = d;
    }
    areaStart() {
      this._line = 0;
    }
    areaEnd() {
      this._line = NaN;
    }
    lineStart() {
      this._point = 0;
    }
    lineEnd() {
      (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
    }
    point(u, d) {
      switch (u = +u, d = +d, this._point) {
        case 0: {
          this._point = 1, this._line ? this._context.lineTo(u, d) : this._context.moveTo(u, d);
          break;
        }
        case 1:
          this._point = 2;
        default: {
          this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + u) / 2, this._y0, this._x0, d, u, d) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + d) / 2, u, this._y0, u, d);
          break;
        }
      }
      this._x0 = u, this._y0 = d;
    }
  }
  function bumpX(i) {
    return new Bump(i, true);
  }
  function bumpY(i) {
    return new Bump(i, false);
  }
  const symbolCircle = {
    draw(i, u) {
      const d = sqrt$1(u / pi$1);
      i.moveTo(d, 0), i.arc(0, 0, d, 0, tau$1);
    }
  }, symbolCross = {
    draw(i, u) {
      const d = sqrt$1(u / 5) / 2;
      i.moveTo(-3 * d, -d), i.lineTo(-d, -d), i.lineTo(-d, -3 * d), i.lineTo(d, -3 * d), i.lineTo(d, -d), i.lineTo(3 * d, -d), i.lineTo(3 * d, d), i.lineTo(d, d), i.lineTo(d, 3 * d), i.lineTo(-d, 3 * d), i.lineTo(-d, d), i.lineTo(-3 * d, d), i.closePath();
    }
  }, tan30 = sqrt$1(1 / 3), tan30_2 = tan30 * 2, symbolDiamond = {
    draw(i, u) {
      const d = sqrt$1(u / tan30_2), f = d * tan30;
      i.moveTo(0, -d), i.lineTo(f, 0), i.lineTo(0, d), i.lineTo(-f, 0), i.closePath();
    }
  }, symbolSquare = {
    draw(i, u) {
      const d = sqrt$1(u), f = -d / 2;
      i.rect(f, f, d, d);
    }
  }, ka = 0.8908130915292852, kr = sin(pi$1 / 10) / sin(7 * pi$1 / 10), kx = sin(tau$1 / 10) * kr, ky = -cos(tau$1 / 10) * kr, symbolStar = {
    draw(i, u) {
      const d = sqrt$1(u * ka), f = kx * d, p = ky * d;
      i.moveTo(0, -d), i.lineTo(f, p);
      for (let m = 1; m < 5; ++m) {
        const h = tau$1 * m / 5, g = cos(h), v = sin(h);
        i.lineTo(v * d, -g * d), i.lineTo(g * f - v * p, v * f + g * p);
      }
      i.closePath();
    }
  }, sqrt3 = sqrt$1(3), symbolTriangle = {
    draw(i, u) {
      const d = -sqrt$1(u / (sqrt3 * 3));
      i.moveTo(0, d * 2), i.lineTo(-sqrt3 * d, -d), i.lineTo(sqrt3 * d, -d), i.closePath();
    }
  }, c = -0.5, s = sqrt$1(3) / 2, k = 1 / sqrt$1(12), a = (k / 2 + 1) * 3, symbolWye = {
    draw(i, u) {
      const d = sqrt$1(u / a), f = d / 2, p = d * k, m = f, h = d * k + d, g = -m, v = h;
      i.moveTo(f, p), i.lineTo(m, h), i.lineTo(g, v), i.lineTo(c * f - s * p, s * f + c * p), i.lineTo(c * m - s * h, s * m + c * h), i.lineTo(c * g - s * v, s * g + c * v), i.lineTo(c * f + s * p, c * p - s * f), i.lineTo(c * m + s * h, c * h - s * m), i.lineTo(c * g + s * v, c * v - s * g), i.closePath();
    }
  };
  function Symbol$1(i, u) {
    let d = null, f = withPath(p);
    i = typeof i == "function" ? i : constant$1(i || symbolCircle), u = typeof u == "function" ? u : constant$1(u === void 0 ? 64 : +u);
    function p() {
      let m;
      if (d || (d = m = f()), i.apply(this, arguments).draw(d, +u.apply(this, arguments)), m) return d = null, m + "" || null;
    }
    return p.type = function(m) {
      return arguments.length ? (i = typeof m == "function" ? m : constant$1(m), p) : i;
    }, p.size = function(m) {
      return arguments.length ? (u = typeof m == "function" ? m : constant$1(+m), p) : u;
    }, p.context = function(m) {
      return arguments.length ? (d = m ?? null, p) : d;
    }, p;
  }
  function noop() {
  }
  function point$2(i, u, d) {
    i._context.bezierCurveTo((2 * i._x0 + i._x1) / 3, (2 * i._y0 + i._y1) / 3, (i._x0 + 2 * i._x1) / 3, (i._y0 + 2 * i._y1) / 3, (i._x0 + 4 * i._x1 + u) / 6, (i._y0 + 4 * i._y1 + d) / 6);
  }
  function Basis(i) {
    this._context = i;
  }
  Basis.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 3:
          point$2(this, this._x1, this._y1);
        case 2:
          this._context.lineTo(this._x1, this._y1);
          break;
      }
      (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(i, u) {
      switch (i = +i, u = +u, this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(i, u) : this._context.moveTo(i, u);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
        default:
          point$2(this, i, u);
          break;
      }
      this._x0 = this._x1, this._x1 = i, this._y0 = this._y1, this._y1 = u;
    }
  };
  function curveBasis(i) {
    return new Basis(i);
  }
  function BasisClosed(i) {
    this._context = i;
  }
  BasisClosed.prototype = {
    areaStart: noop,
    areaEnd: noop,
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 1: {
          this._context.moveTo(this._x2, this._y2), this._context.closePath();
          break;
        }
        case 2: {
          this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
          break;
        }
        case 3: {
          this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
          break;
        }
      }
    },
    point: function(i, u) {
      switch (i = +i, u = +u, this._point) {
        case 0:
          this._point = 1, this._x2 = i, this._y2 = u;
          break;
        case 1:
          this._point = 2, this._x3 = i, this._y3 = u;
          break;
        case 2:
          this._point = 3, this._x4 = i, this._y4 = u, this._context.moveTo((this._x0 + 4 * this._x1 + i) / 6, (this._y0 + 4 * this._y1 + u) / 6);
          break;
        default:
          point$2(this, i, u);
          break;
      }
      this._x0 = this._x1, this._x1 = i, this._y0 = this._y1, this._y1 = u;
    }
  };
  function curveBasisClosed(i) {
    return new BasisClosed(i);
  }
  function BasisOpen(i) {
    this._context = i;
  }
  BasisOpen.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
    },
    lineEnd: function() {
      (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(i, u) {
      switch (i = +i, u = +u, this._point) {
        case 0:
          this._point = 1;
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          var d = (this._x0 + 4 * this._x1 + i) / 6, f = (this._y0 + 4 * this._y1 + u) / 6;
          this._line ? this._context.lineTo(d, f) : this._context.moveTo(d, f);
          break;
        case 3:
          this._point = 4;
        default:
          point$2(this, i, u);
          break;
      }
      this._x0 = this._x1, this._x1 = i, this._y0 = this._y1, this._y1 = u;
    }
  };
  function curveBasisOpen(i) {
    return new BasisOpen(i);
  }
  function LinearClosed(i) {
    this._context = i;
  }
  LinearClosed.prototype = {
    areaStart: noop,
    areaEnd: noop,
    lineStart: function() {
      this._point = 0;
    },
    lineEnd: function() {
      this._point && this._context.closePath();
    },
    point: function(i, u) {
      i = +i, u = +u, this._point ? this._context.lineTo(i, u) : (this._point = 1, this._context.moveTo(i, u));
    }
  };
  function curveLinearClosed(i) {
    return new LinearClosed(i);
  }
  function sign(i) {
    return i < 0 ? -1 : 1;
  }
  function slope3(i, u, d) {
    var f = i._x1 - i._x0, p = u - i._x1, m = (i._y1 - i._y0) / (f || p < 0 && -0), h = (d - i._y1) / (p || f < 0 && -0), g = (m * p + h * f) / (f + p);
    return (sign(m) + sign(h)) * Math.min(Math.abs(m), Math.abs(h), 0.5 * Math.abs(g)) || 0;
  }
  function slope2(i, u) {
    var d = i._x1 - i._x0;
    return d ? (3 * (i._y1 - i._y0) / d - u) / 2 : u;
  }
  function point$1(i, u, d) {
    var f = i._x0, p = i._y0, m = i._x1, h = i._y1, g = (m - f) / 3;
    i._context.bezierCurveTo(f + g, p + g * u, m - g, h - g * d, m, h);
  }
  function MonotoneX(i) {
    this._context = i;
  }
  MonotoneX.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 2:
          this._context.lineTo(this._x1, this._y1);
          break;
        case 3:
          point$1(this, this._t0, slope2(this, this._t0));
          break;
      }
      (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(i, u) {
      var d = NaN;
      if (i = +i, u = +u, !(i === this._x1 && u === this._y1)) {
        switch (this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(i, u) : this._context.moveTo(i, u);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, point$1(this, slope2(this, d = slope3(this, i, u)), d);
            break;
          default:
            point$1(this, this._t0, d = slope3(this, i, u));
            break;
        }
        this._x0 = this._x1, this._x1 = i, this._y0 = this._y1, this._y1 = u, this._t0 = d;
      }
    }
  };
  function MonotoneY(i) {
    this._context = new ReflectContext(i);
  }
  (MonotoneY.prototype = Object.create(MonotoneX.prototype)).point = function(i, u) {
    MonotoneX.prototype.point.call(this, u, i);
  };
  function ReflectContext(i) {
    this._context = i;
  }
  ReflectContext.prototype = {
    moveTo: function(i, u) {
      this._context.moveTo(u, i);
    },
    closePath: function() {
      this._context.closePath();
    },
    lineTo: function(i, u) {
      this._context.lineTo(u, i);
    },
    bezierCurveTo: function(i, u, d, f, p, m) {
      this._context.bezierCurveTo(u, i, f, d, m, p);
    }
  };
  function monotoneX(i) {
    return new MonotoneX(i);
  }
  function monotoneY(i) {
    return new MonotoneY(i);
  }
  function Natural(i) {
    this._context = i;
  }
  Natural.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x = [], this._y = [];
    },
    lineEnd: function() {
      var i = this._x, u = this._y, d = i.length;
      if (d) if (this._line ? this._context.lineTo(i[0], u[0]) : this._context.moveTo(i[0], u[0]), d === 2) this._context.lineTo(i[1], u[1]);
      else for (var f = controlPoints(i), p = controlPoints(u), m = 0, h = 1; h < d; ++m, ++h) this._context.bezierCurveTo(f[0][m], p[0][m], f[1][m], p[1][m], i[h], u[h]);
      (this._line || this._line !== 0 && d === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
    },
    point: function(i, u) {
      this._x.push(+i), this._y.push(+u);
    }
  };
  function controlPoints(i) {
    var u, d = i.length - 1, f, p = new Array(d), m = new Array(d), h = new Array(d);
    for (p[0] = 0, m[0] = 2, h[0] = i[0] + 2 * i[1], u = 1; u < d - 1; ++u) p[u] = 1, m[u] = 4, h[u] = 4 * i[u] + 2 * i[u + 1];
    for (p[d - 1] = 2, m[d - 1] = 7, h[d - 1] = 8 * i[d - 1] + i[d], u = 1; u < d; ++u) f = p[u] / m[u - 1], m[u] -= f, h[u] -= f * h[u - 1];
    for (p[d - 1] = h[d - 1] / m[d - 1], u = d - 2; u >= 0; --u) p[u] = (h[u] - p[u + 1]) / m[u];
    for (m[d - 1] = (i[d] + p[d - 1]) / 2, u = 0; u < d - 1; ++u) m[u] = 2 * i[u + 1] - p[u + 1];
    return [
      p,
      m
    ];
  }
  function curveNatural(i) {
    return new Natural(i);
  }
  function Step(i, u) {
    this._context = i, this._t = u;
  }
  Step.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x = this._y = NaN, this._point = 0;
    },
    lineEnd: function() {
      0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
    },
    point: function(i, u) {
      switch (i = +i, u = +u, this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(i, u) : this._context.moveTo(i, u);
          break;
        case 1:
          this._point = 2;
        default: {
          if (this._t <= 0) this._context.lineTo(this._x, u), this._context.lineTo(i, u);
          else {
            var d = this._x * (1 - this._t) + i * this._t;
            this._context.lineTo(d, this._y), this._context.lineTo(d, u);
          }
          break;
        }
      }
      this._x = i, this._y = u;
    }
  };
  function curveStep(i) {
    return new Step(i, 0.5);
  }
  function stepBefore(i) {
    return new Step(i, 0);
  }
  function stepAfter(i) {
    return new Step(i, 1);
  }
  function stackOffsetNone(i, u) {
    if ((h = i.length) > 1) for (var d = 1, f, p, m = i[u[0]], h, g = m.length; d < h; ++d) for (p = m, m = i[u[d]], f = 0; f < g; ++f) m[f][1] += m[f][0] = isNaN(p[f][1]) ? p[f][0] : p[f][1];
  }
  function stackOrderNone(i) {
    for (var u = i.length, d = new Array(u); --u >= 0; ) d[u] = u;
    return d;
  }
  function stackValue(i, u) {
    return i[u];
  }
  function stackSeries(i) {
    const u = [];
    return u.key = i, u;
  }
  function shapeStack() {
    var i = constant$1([]), u = stackOrderNone, d = stackOffsetNone, f = stackValue;
    function p(m) {
      var h = Array.from(i.apply(this, arguments), stackSeries), g, v = h.length, A = -1, b;
      for (const E of m) for (g = 0, ++A; g < v; ++g) (h[g][A] = [
        0,
        +f(E, h[g].key, A, m)
      ]).data = E;
      for (g = 0, b = array(u(h)); g < v; ++g) h[b[g]].index = g;
      return d(h, b), h;
    }
    return p.keys = function(m) {
      return arguments.length ? (i = typeof m == "function" ? m : constant$1(Array.from(m)), p) : i;
    }, p.value = function(m) {
      return arguments.length ? (f = typeof m == "function" ? m : constant$1(+m), p) : f;
    }, p.order = function(m) {
      return arguments.length ? (u = m == null ? stackOrderNone : typeof m == "function" ? m : constant$1(Array.from(m)), p) : u;
    }, p.offset = function(m) {
      return arguments.length ? (d = m ?? stackOffsetNone, p) : d;
    }, p;
  }
  function stackOffsetExpand(i, u) {
    if ((f = i.length) > 0) {
      for (var d, f, p = 0, m = i[0].length, h; p < m; ++p) {
        for (h = d = 0; d < f; ++d) h += i[d][p][1] || 0;
        if (h) for (d = 0; d < f; ++d) i[d][p][1] /= h;
      }
      stackOffsetNone(i, u);
    }
  }
  function stackOffsetSilhouette(i, u) {
    if ((p = i.length) > 0) {
      for (var d = 0, f = i[u[0]], p, m = f.length; d < m; ++d) {
        for (var h = 0, g = 0; h < p; ++h) g += i[h][d][1] || 0;
        f[d][1] += f[d][0] = -g / 2;
      }
      stackOffsetNone(i, u);
    }
  }
  function stackOffsetWiggle(i, u) {
    if (!(!((h = i.length) > 0) || !((m = (p = i[u[0]]).length) > 0))) {
      for (var d = 0, f = 1, p, m, h; f < m; ++f) {
        for (var g = 0, v = 0, A = 0; g < h; ++g) {
          for (var b = i[u[g]], E = b[f][1] || 0, j = b[f - 1][1] || 0, w = (E - j) / 2, S = 0; S < g; ++S) {
            var C = i[u[S]], _ = C[f][1] || 0, R = C[f - 1][1] || 0;
            w += _ - R;
          }
          v += E, A += w * E;
        }
        p[f - 1][1] += p[f - 1][0] = d, v && (d -= A / v);
      }
      p[f - 1][1] += p[f - 1][0] = d, stackOffsetNone(i, u);
    }
  }
  function _typeof$G(i) {
    "@babel/helpers - typeof";
    return _typeof$G = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$G(i);
  }
  var _excluded$g = [
    "type",
    "size",
    "sizeType"
  ];
  function _extends$p() {
    return _extends$p = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$p.apply(this, arguments);
  }
  function ownKeys$z(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$z(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$z(Object(d), true).forEach(function(f) {
        _defineProperty$F(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$z(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$F(i, u, d) {
    return u = _toPropertyKey$F(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$F(i) {
    var u = _toPrimitive$F(i, "string");
    return _typeof$G(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$F(i, u) {
    if (_typeof$G(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$G(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _objectWithoutProperties$e(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$f(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$f(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  var symbolFactories = {
    symbolCircle,
    symbolCross,
    symbolDiamond,
    symbolSquare,
    symbolStar,
    symbolTriangle,
    symbolWye
  }, RADIAN$1 = Math.PI / 180, getSymbolFactory = function i(u) {
    var d = "symbol".concat(upperFirst(u));
    return symbolFactories[d] || symbolCircle;
  }, calculateAreaSize = function i(u, d, f) {
    if (d === "area") return u;
    switch (f) {
      case "cross":
        return 5 * u * u / 9;
      case "diamond":
        return 0.5 * u * u / Math.sqrt(3);
      case "square":
        return u * u;
      case "star": {
        var p = 18 * RADIAN$1;
        return 1.25 * u * u * (Math.tan(p) - Math.tan(p * 2) * Math.pow(Math.tan(p), 2));
      }
      case "triangle":
        return Math.sqrt(3) * u * u / 4;
      case "wye":
        return (21 - 10 * Math.sqrt(3)) * u * u / 8;
      default:
        return Math.PI * u * u / 4;
    }
  }, registerSymbol = function i(u, d) {
    symbolFactories["symbol".concat(upperFirst(u))] = d;
  }, Symbols = function i(u) {
    var d = u.type, f = d === void 0 ? "circle" : d, p = u.size, m = p === void 0 ? 64 : p, h = u.sizeType, g = h === void 0 ? "area" : h, v = _objectWithoutProperties$e(u, _excluded$g), A = _objectSpread$z(_objectSpread$z({}, v), {}, {
      type: f,
      size: m,
      sizeType: g
    }), b = function() {
      var _ = getSymbolFactory(f), R = Symbol$1().type(_).size(calculateAreaSize(m, g, f));
      return R();
    }, E = A.className, j = A.cx, w = A.cy, S = filterProps(A, true);
    return j === +j && w === +w && m === +m ? React.createElement("path", _extends$p({}, S, {
      className: clsx$1("recharts-symbols", E),
      transform: "translate(".concat(j, ", ").concat(w, ")"),
      d: b()
    })) : null;
  };
  Symbols.registerSymbol = registerSymbol;
  function _typeof$F(i) {
    "@babel/helpers - typeof";
    return _typeof$F = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$F(i);
  }
  function _extends$o() {
    return _extends$o = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$o.apply(this, arguments);
  }
  function ownKeys$y(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$y(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$y(Object(d), true).forEach(function(f) {
        _defineProperty$E(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$y(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$i(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$i(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$E(f.key), f);
    }
  }
  function _createClass$i(i, u, d) {
    return u && _defineProperties$i(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$e(i, u, d) {
    return u = _getPrototypeOf$f(u), _possibleConstructorReturn$f(i, _isNativeReflectConstruct$f() ? Reflect.construct(u, d || [], _getPrototypeOf$f(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$f(i, u) {
    if (u && (_typeof$F(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$f(i);
  }
  function _assertThisInitialized$f(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$f() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$f = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$f(i) {
    return _getPrototypeOf$f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$f(i);
  }
  function _inherits$f(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$g(i, u);
  }
  function _setPrototypeOf$g(i, u) {
    return _setPrototypeOf$g = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$g(i, u);
  }
  function _defineProperty$E(i, u, d) {
    return u = _toPropertyKey$E(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$E(i) {
    var u = _toPrimitive$E(i, "string");
    return _typeof$F(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$E(i, u) {
    if (_typeof$F(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$F(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var SIZE = 32, DefaultLegendContent = (function(i) {
    function u() {
      return _classCallCheck$i(this, u), _callSuper$e(this, u, arguments);
    }
    return _inherits$f(u, i), _createClass$i(u, [
      {
        key: "renderIcon",
        value: function(f) {
          var p = this.props.inactiveColor, m = SIZE / 2, h = SIZE / 6, g = SIZE / 3, v = f.inactive ? p : f.color;
          if (f.type === "plainline") return React.createElement("line", {
            strokeWidth: 4,
            fill: "none",
            stroke: v,
            strokeDasharray: f.payload.strokeDasharray,
            x1: 0,
            y1: m,
            x2: SIZE,
            y2: m,
            className: "recharts-legend-icon"
          });
          if (f.type === "line") return React.createElement("path", {
            strokeWidth: 4,
            fill: "none",
            stroke: v,
            d: "M0,".concat(m, "h").concat(g, `
            A`).concat(h, ",").concat(h, ",0,1,1,").concat(2 * g, ",").concat(m, `
            H`).concat(SIZE, "M").concat(2 * g, ",").concat(m, `
            A`).concat(h, ",").concat(h, ",0,1,1,").concat(g, ",").concat(m),
            className: "recharts-legend-icon"
          });
          if (f.type === "rect") return React.createElement("path", {
            stroke: "none",
            fill: v,
            d: "M0,".concat(SIZE / 8, "h").concat(SIZE, "v").concat(SIZE * 3 / 4, "h").concat(-SIZE, "z"),
            className: "recharts-legend-icon"
          });
          if (React.isValidElement(f.legendIcon)) {
            var A = _objectSpread$y({}, f);
            return delete A.legendIcon, React.cloneElement(f.legendIcon, A);
          }
          return React.createElement(Symbols, {
            fill: v,
            cx: m,
            cy: m,
            size: SIZE,
            sizeType: "diameter",
            type: f.type
          });
        }
      },
      {
        key: "renderItems",
        value: function() {
          var f = this, p = this.props, m = p.payload, h = p.iconSize, g = p.layout, v = p.formatter, A = p.inactiveColor, b = {
            x: 0,
            y: 0,
            width: SIZE,
            height: SIZE
          }, E = {
            display: g === "horizontal" ? "inline-block" : "block",
            marginRight: 10
          }, j = {
            display: "inline-block",
            verticalAlign: "middle",
            marginRight: 4
          };
          return m.map(function(w, S) {
            var C = w.formatter || v, _ = clsx$1(_defineProperty$E(_defineProperty$E({
              "recharts-legend-item": true
            }, "legend-item-".concat(S), true), "inactive", w.inactive));
            if (w.type === "none") return null;
            var R = isFunction(w.value) ? null : w.value;
            warn(!isFunction(w.value), `The name property is also required when using a function for the dataKey of a chart's cartesian components. Ex: <Bar name="Name of my Data"/>`);
            var M = w.inactive ? A : w.color;
            return React.createElement("li", _extends$o({
              className: _,
              style: E,
              key: "legend-item-".concat(S)
            }, adaptEventsOfChild(f.props, w, S)), React.createElement(Surface, {
              width: h,
              height: h,
              viewBox: b,
              style: j
            }, f.renderIcon(w)), React.createElement("span", {
              className: "recharts-legend-item-text",
              style: {
                color: M
              }
            }, C ? C(R, w, S) : R));
          });
        }
      },
      {
        key: "render",
        value: function() {
          var f = this.props, p = f.payload, m = f.layout, h = f.align;
          if (!p || !p.length) return null;
          var g = {
            padding: 0,
            margin: 0,
            textAlign: m === "horizontal" ? h : "left"
          };
          return React.createElement("ul", {
            className: "recharts-default-legend",
            style: g
          }, this.renderItems());
        }
      }
    ]);
  })(reactExports.PureComponent);
  _defineProperty$E(DefaultLegendContent, "displayName", "Legend");
  _defineProperty$E(DefaultLegendContent, "defaultProps", {
    iconSize: 14,
    layout: "horizontal",
    align: "center",
    verticalAlign: "middle",
    inactiveColor: "#ccc"
  });
  var _stackClear, hasRequired_stackClear;
  function require_stackClear() {
    if (hasRequired_stackClear) return _stackClear;
    hasRequired_stackClear = 1;
    var i = require_ListCache();
    function u() {
      this.__data__ = new i(), this.size = 0;
    }
    return _stackClear = u, _stackClear;
  }
  var _stackDelete, hasRequired_stackDelete;
  function require_stackDelete() {
    if (hasRequired_stackDelete) return _stackDelete;
    hasRequired_stackDelete = 1;
    function i(u) {
      var d = this.__data__, f = d.delete(u);
      return this.size = d.size, f;
    }
    return _stackDelete = i, _stackDelete;
  }
  var _stackGet, hasRequired_stackGet;
  function require_stackGet() {
    if (hasRequired_stackGet) return _stackGet;
    hasRequired_stackGet = 1;
    function i(u) {
      return this.__data__.get(u);
    }
    return _stackGet = i, _stackGet;
  }
  var _stackHas, hasRequired_stackHas;
  function require_stackHas() {
    if (hasRequired_stackHas) return _stackHas;
    hasRequired_stackHas = 1;
    function i(u) {
      return this.__data__.has(u);
    }
    return _stackHas = i, _stackHas;
  }
  var _stackSet, hasRequired_stackSet;
  function require_stackSet() {
    if (hasRequired_stackSet) return _stackSet;
    hasRequired_stackSet = 1;
    var i = require_ListCache(), u = require_Map(), d = require_MapCache(), f = 200;
    function p(m, h) {
      var g = this.__data__;
      if (g instanceof i) {
        var v = g.__data__;
        if (!u || v.length < f - 1) return v.push([
          m,
          h
        ]), this.size = ++g.size, this;
        g = this.__data__ = new d(v);
      }
      return g.set(m, h), this.size = g.size, this;
    }
    return _stackSet = p, _stackSet;
  }
  var _Stack, hasRequired_Stack;
  function require_Stack() {
    if (hasRequired_Stack) return _Stack;
    hasRequired_Stack = 1;
    var i = require_ListCache(), u = require_stackClear(), d = require_stackDelete(), f = require_stackGet(), p = require_stackHas(), m = require_stackSet();
    function h(g) {
      var v = this.__data__ = new i(g);
      this.size = v.size;
    }
    return h.prototype.clear = u, h.prototype.delete = d, h.prototype.get = f, h.prototype.has = p, h.prototype.set = m, _Stack = h, _Stack;
  }
  var _setCacheAdd, hasRequired_setCacheAdd;
  function require_setCacheAdd() {
    if (hasRequired_setCacheAdd) return _setCacheAdd;
    hasRequired_setCacheAdd = 1;
    var i = "__lodash_hash_undefined__";
    function u(d) {
      return this.__data__.set(d, i), this;
    }
    return _setCacheAdd = u, _setCacheAdd;
  }
  var _setCacheHas, hasRequired_setCacheHas;
  function require_setCacheHas() {
    if (hasRequired_setCacheHas) return _setCacheHas;
    hasRequired_setCacheHas = 1;
    function i(u) {
      return this.__data__.has(u);
    }
    return _setCacheHas = i, _setCacheHas;
  }
  var _SetCache, hasRequired_SetCache;
  function require_SetCache() {
    if (hasRequired_SetCache) return _SetCache;
    hasRequired_SetCache = 1;
    var i = require_MapCache(), u = require_setCacheAdd(), d = require_setCacheHas();
    function f(p) {
      var m = -1, h = p == null ? 0 : p.length;
      for (this.__data__ = new i(); ++m < h; ) this.add(p[m]);
    }
    return f.prototype.add = f.prototype.push = u, f.prototype.has = d, _SetCache = f, _SetCache;
  }
  var _arraySome, hasRequired_arraySome;
  function require_arraySome() {
    if (hasRequired_arraySome) return _arraySome;
    hasRequired_arraySome = 1;
    function i(u, d) {
      for (var f = -1, p = u == null ? 0 : u.length; ++f < p; ) if (d(u[f], f, u)) return true;
      return false;
    }
    return _arraySome = i, _arraySome;
  }
  var _cacheHas, hasRequired_cacheHas;
  function require_cacheHas() {
    if (hasRequired_cacheHas) return _cacheHas;
    hasRequired_cacheHas = 1;
    function i(u, d) {
      return u.has(d);
    }
    return _cacheHas = i, _cacheHas;
  }
  var _equalArrays, hasRequired_equalArrays;
  function require_equalArrays() {
    if (hasRequired_equalArrays) return _equalArrays;
    hasRequired_equalArrays = 1;
    var i = require_SetCache(), u = require_arraySome(), d = require_cacheHas(), f = 1, p = 2;
    function m(h, g, v, A, b, E) {
      var j = v & f, w = h.length, S = g.length;
      if (w != S && !(j && S > w)) return false;
      var C = E.get(h), _ = E.get(g);
      if (C && _) return C == g && _ == h;
      var R = -1, M = true, T = v & p ? new i() : void 0;
      for (E.set(h, g), E.set(g, h); ++R < w; ) {
        var D = h[R], O = g[R];
        if (A) var q = j ? A(O, D, R, g, h, E) : A(D, O, R, h, g, E);
        if (q !== void 0) {
          if (q) continue;
          M = false;
          break;
        }
        if (T) {
          if (!u(g, function(Y, te) {
            if (!d(T, te) && (D === Y || b(D, Y, v, A, E))) return T.push(te);
          })) {
            M = false;
            break;
          }
        } else if (!(D === O || b(D, O, v, A, E))) {
          M = false;
          break;
        }
      }
      return E.delete(h), E.delete(g), M;
    }
    return _equalArrays = m, _equalArrays;
  }
  var _Uint8Array, hasRequired_Uint8Array;
  function require_Uint8Array() {
    if (hasRequired_Uint8Array) return _Uint8Array;
    hasRequired_Uint8Array = 1;
    var i = require_root(), u = i.Uint8Array;
    return _Uint8Array = u, _Uint8Array;
  }
  var _mapToArray, hasRequired_mapToArray;
  function require_mapToArray() {
    if (hasRequired_mapToArray) return _mapToArray;
    hasRequired_mapToArray = 1;
    function i(u) {
      var d = -1, f = Array(u.size);
      return u.forEach(function(p, m) {
        f[++d] = [
          m,
          p
        ];
      }), f;
    }
    return _mapToArray = i, _mapToArray;
  }
  var _setToArray, hasRequired_setToArray;
  function require_setToArray() {
    if (hasRequired_setToArray) return _setToArray;
    hasRequired_setToArray = 1;
    function i(u) {
      var d = -1, f = Array(u.size);
      return u.forEach(function(p) {
        f[++d] = p;
      }), f;
    }
    return _setToArray = i, _setToArray;
  }
  var _equalByTag, hasRequired_equalByTag;
  function require_equalByTag() {
    if (hasRequired_equalByTag) return _equalByTag;
    hasRequired_equalByTag = 1;
    var i = require_Symbol(), u = require_Uint8Array(), d = requireEq(), f = require_equalArrays(), p = require_mapToArray(), m = require_setToArray(), h = 1, g = 2, v = "[object Boolean]", A = "[object Date]", b = "[object Error]", E = "[object Map]", j = "[object Number]", w = "[object RegExp]", S = "[object Set]", C = "[object String]", _ = "[object Symbol]", R = "[object ArrayBuffer]", M = "[object DataView]", T = i ? i.prototype : void 0, D = T ? T.valueOf : void 0;
    function O(q, Y, te, ne, le, ce, fe) {
      switch (te) {
        case M:
          if (q.byteLength != Y.byteLength || q.byteOffset != Y.byteOffset) return false;
          q = q.buffer, Y = Y.buffer;
        case R:
          return !(q.byteLength != Y.byteLength || !ce(new u(q), new u(Y)));
        case v:
        case A:
        case j:
          return d(+q, +Y);
        case b:
          return q.name == Y.name && q.message == Y.message;
        case w:
        case C:
          return q == Y + "";
        case E:
          var ue = p;
        case S:
          var ge = ne & h;
          if (ue || (ue = m), q.size != Y.size && !ge) return false;
          var me = fe.get(q);
          if (me) return me == Y;
          ne |= g, fe.set(q, Y);
          var se = f(ue(q), ue(Y), ne, le, ce, fe);
          return fe.delete(q), se;
        case _:
          if (D) return D.call(q) == D.call(Y);
      }
      return false;
    }
    return _equalByTag = O, _equalByTag;
  }
  var _arrayPush, hasRequired_arrayPush;
  function require_arrayPush() {
    if (hasRequired_arrayPush) return _arrayPush;
    hasRequired_arrayPush = 1;
    function i(u, d) {
      for (var f = -1, p = d.length, m = u.length; ++f < p; ) u[m + f] = d[f];
      return u;
    }
    return _arrayPush = i, _arrayPush;
  }
  var _baseGetAllKeys, hasRequired_baseGetAllKeys;
  function require_baseGetAllKeys() {
    if (hasRequired_baseGetAllKeys) return _baseGetAllKeys;
    hasRequired_baseGetAllKeys = 1;
    var i = require_arrayPush(), u = requireIsArray();
    function d(f, p, m) {
      var h = p(f);
      return u(f) ? h : i(h, m(f));
    }
    return _baseGetAllKeys = d, _baseGetAllKeys;
  }
  var _arrayFilter, hasRequired_arrayFilter;
  function require_arrayFilter() {
    if (hasRequired_arrayFilter) return _arrayFilter;
    hasRequired_arrayFilter = 1;
    function i(u, d) {
      for (var f = -1, p = u == null ? 0 : u.length, m = 0, h = []; ++f < p; ) {
        var g = u[f];
        d(g, f, u) && (h[m++] = g);
      }
      return h;
    }
    return _arrayFilter = i, _arrayFilter;
  }
  var stubArray_1, hasRequiredStubArray;
  function requireStubArray() {
    if (hasRequiredStubArray) return stubArray_1;
    hasRequiredStubArray = 1;
    function i() {
      return [];
    }
    return stubArray_1 = i, stubArray_1;
  }
  var _getSymbols, hasRequired_getSymbols;
  function require_getSymbols() {
    if (hasRequired_getSymbols) return _getSymbols;
    hasRequired_getSymbols = 1;
    var i = require_arrayFilter(), u = requireStubArray(), d = Object.prototype, f = d.propertyIsEnumerable, p = Object.getOwnPropertySymbols, m = p ? function(h) {
      return h == null ? [] : (h = Object(h), i(p(h), function(g) {
        return f.call(h, g);
      }));
    } : u;
    return _getSymbols = m, _getSymbols;
  }
  var _baseTimes, hasRequired_baseTimes;
  function require_baseTimes() {
    if (hasRequired_baseTimes) return _baseTimes;
    hasRequired_baseTimes = 1;
    function i(u, d) {
      for (var f = -1, p = Array(u); ++f < u; ) p[f] = d(f);
      return p;
    }
    return _baseTimes = i, _baseTimes;
  }
  var _baseIsArguments, hasRequired_baseIsArguments;
  function require_baseIsArguments() {
    if (hasRequired_baseIsArguments) return _baseIsArguments;
    hasRequired_baseIsArguments = 1;
    var i = require_baseGetTag(), u = requireIsObjectLike(), d = "[object Arguments]";
    function f(p) {
      return u(p) && i(p) == d;
    }
    return _baseIsArguments = f, _baseIsArguments;
  }
  var isArguments_1, hasRequiredIsArguments;
  function requireIsArguments() {
    if (hasRequiredIsArguments) return isArguments_1;
    hasRequiredIsArguments = 1;
    var i = require_baseIsArguments(), u = requireIsObjectLike(), d = Object.prototype, f = d.hasOwnProperty, p = d.propertyIsEnumerable, m = i(/* @__PURE__ */ (function() {
      return arguments;
    })()) ? i : function(h) {
      return u(h) && f.call(h, "callee") && !p.call(h, "callee");
    };
    return isArguments_1 = m, isArguments_1;
  }
  var isBuffer = {
    exports: {}
  }, stubFalse_1, hasRequiredStubFalse;
  function requireStubFalse() {
    if (hasRequiredStubFalse) return stubFalse_1;
    hasRequiredStubFalse = 1;
    function i() {
      return false;
    }
    return stubFalse_1 = i, stubFalse_1;
  }
  isBuffer.exports;
  var hasRequiredIsBuffer;
  function requireIsBuffer() {
    return hasRequiredIsBuffer || (hasRequiredIsBuffer = 1, (function(i, u) {
      var d = require_root(), f = requireStubFalse(), p = u && !u.nodeType && u, m = p && true && i && !i.nodeType && i, h = m && m.exports === p, g = h ? d.Buffer : void 0, v = g ? g.isBuffer : void 0, A = v || f;
      i.exports = A;
    })(isBuffer, isBuffer.exports)), isBuffer.exports;
  }
  var _isIndex, hasRequired_isIndex;
  function require_isIndex() {
    if (hasRequired_isIndex) return _isIndex;
    hasRequired_isIndex = 1;
    var i = 9007199254740991, u = /^(?:0|[1-9]\d*)$/;
    function d(f, p) {
      var m = typeof f;
      return p = p ?? i, !!p && (m == "number" || m != "symbol" && u.test(f)) && f > -1 && f % 1 == 0 && f < p;
    }
    return _isIndex = d, _isIndex;
  }
  var isLength_1, hasRequiredIsLength;
  function requireIsLength() {
    if (hasRequiredIsLength) return isLength_1;
    hasRequiredIsLength = 1;
    var i = 9007199254740991;
    function u(d) {
      return typeof d == "number" && d > -1 && d % 1 == 0 && d <= i;
    }
    return isLength_1 = u, isLength_1;
  }
  var _baseIsTypedArray, hasRequired_baseIsTypedArray;
  function require_baseIsTypedArray() {
    if (hasRequired_baseIsTypedArray) return _baseIsTypedArray;
    hasRequired_baseIsTypedArray = 1;
    var i = require_baseGetTag(), u = requireIsLength(), d = requireIsObjectLike(), f = "[object Arguments]", p = "[object Array]", m = "[object Boolean]", h = "[object Date]", g = "[object Error]", v = "[object Function]", A = "[object Map]", b = "[object Number]", E = "[object Object]", j = "[object RegExp]", w = "[object Set]", S = "[object String]", C = "[object WeakMap]", _ = "[object ArrayBuffer]", R = "[object DataView]", M = "[object Float32Array]", T = "[object Float64Array]", D = "[object Int8Array]", O = "[object Int16Array]", q = "[object Int32Array]", Y = "[object Uint8Array]", te = "[object Uint8ClampedArray]", ne = "[object Uint16Array]", le = "[object Uint32Array]", ce = {};
    ce[M] = ce[T] = ce[D] = ce[O] = ce[q] = ce[Y] = ce[te] = ce[ne] = ce[le] = true, ce[f] = ce[p] = ce[_] = ce[m] = ce[R] = ce[h] = ce[g] = ce[v] = ce[A] = ce[b] = ce[E] = ce[j] = ce[w] = ce[S] = ce[C] = false;
    function fe(ue) {
      return d(ue) && u(ue.length) && !!ce[i(ue)];
    }
    return _baseIsTypedArray = fe, _baseIsTypedArray;
  }
  var _baseUnary, hasRequired_baseUnary;
  function require_baseUnary() {
    if (hasRequired_baseUnary) return _baseUnary;
    hasRequired_baseUnary = 1;
    function i(u) {
      return function(d) {
        return u(d);
      };
    }
    return _baseUnary = i, _baseUnary;
  }
  var _nodeUtil = {
    exports: {}
  };
  _nodeUtil.exports;
  var hasRequired_nodeUtil;
  function require_nodeUtil() {
    return hasRequired_nodeUtil || (hasRequired_nodeUtil = 1, (function(i, u) {
      var d = require_freeGlobal(), f = u && !u.nodeType && u, p = f && true && i && !i.nodeType && i, m = p && p.exports === f, h = m && d.process, g = (function() {
        try {
          var v = p && p.require && p.require("util").types;
          return v || h && h.binding && h.binding("util");
        } catch {
        }
      })();
      i.exports = g;
    })(_nodeUtil, _nodeUtil.exports)), _nodeUtil.exports;
  }
  var isTypedArray_1, hasRequiredIsTypedArray;
  function requireIsTypedArray() {
    if (hasRequiredIsTypedArray) return isTypedArray_1;
    hasRequiredIsTypedArray = 1;
    var i = require_baseIsTypedArray(), u = require_baseUnary(), d = require_nodeUtil(), f = d && d.isTypedArray, p = f ? u(f) : i;
    return isTypedArray_1 = p, isTypedArray_1;
  }
  var _arrayLikeKeys, hasRequired_arrayLikeKeys;
  function require_arrayLikeKeys() {
    if (hasRequired_arrayLikeKeys) return _arrayLikeKeys;
    hasRequired_arrayLikeKeys = 1;
    var i = require_baseTimes(), u = requireIsArguments(), d = requireIsArray(), f = requireIsBuffer(), p = require_isIndex(), m = requireIsTypedArray(), h = Object.prototype, g = h.hasOwnProperty;
    function v(A, b) {
      var E = d(A), j = !E && u(A), w = !E && !j && f(A), S = !E && !j && !w && m(A), C = E || j || w || S, _ = C ? i(A.length, String) : [], R = _.length;
      for (var M in A) (b || g.call(A, M)) && !(C && (M == "length" || w && (M == "offset" || M == "parent") || S && (M == "buffer" || M == "byteLength" || M == "byteOffset") || p(M, R))) && _.push(M);
      return _;
    }
    return _arrayLikeKeys = v, _arrayLikeKeys;
  }
  var _isPrototype, hasRequired_isPrototype;
  function require_isPrototype() {
    if (hasRequired_isPrototype) return _isPrototype;
    hasRequired_isPrototype = 1;
    var i = Object.prototype;
    function u(d) {
      var f = d && d.constructor, p = typeof f == "function" && f.prototype || i;
      return d === p;
    }
    return _isPrototype = u, _isPrototype;
  }
  var _overArg, hasRequired_overArg;
  function require_overArg() {
    if (hasRequired_overArg) return _overArg;
    hasRequired_overArg = 1;
    function i(u, d) {
      return function(f) {
        return u(d(f));
      };
    }
    return _overArg = i, _overArg;
  }
  var _nativeKeys, hasRequired_nativeKeys;
  function require_nativeKeys() {
    if (hasRequired_nativeKeys) return _nativeKeys;
    hasRequired_nativeKeys = 1;
    var i = require_overArg(), u = i(Object.keys, Object);
    return _nativeKeys = u, _nativeKeys;
  }
  var _baseKeys, hasRequired_baseKeys;
  function require_baseKeys() {
    if (hasRequired_baseKeys) return _baseKeys;
    hasRequired_baseKeys = 1;
    var i = require_isPrototype(), u = require_nativeKeys(), d = Object.prototype, f = d.hasOwnProperty;
    function p(m) {
      if (!i(m)) return u(m);
      var h = [];
      for (var g in Object(m)) f.call(m, g) && g != "constructor" && h.push(g);
      return h;
    }
    return _baseKeys = p, _baseKeys;
  }
  var isArrayLike_1, hasRequiredIsArrayLike;
  function requireIsArrayLike() {
    if (hasRequiredIsArrayLike) return isArrayLike_1;
    hasRequiredIsArrayLike = 1;
    var i = requireIsFunction(), u = requireIsLength();
    function d(f) {
      return f != null && u(f.length) && !i(f);
    }
    return isArrayLike_1 = d, isArrayLike_1;
  }
  var keys_1, hasRequiredKeys;
  function requireKeys() {
    if (hasRequiredKeys) return keys_1;
    hasRequiredKeys = 1;
    var i = require_arrayLikeKeys(), u = require_baseKeys(), d = requireIsArrayLike();
    function f(p) {
      return d(p) ? i(p) : u(p);
    }
    return keys_1 = f, keys_1;
  }
  var _getAllKeys, hasRequired_getAllKeys;
  function require_getAllKeys() {
    if (hasRequired_getAllKeys) return _getAllKeys;
    hasRequired_getAllKeys = 1;
    var i = require_baseGetAllKeys(), u = require_getSymbols(), d = requireKeys();
    function f(p) {
      return i(p, d, u);
    }
    return _getAllKeys = f, _getAllKeys;
  }
  var _equalObjects, hasRequired_equalObjects;
  function require_equalObjects() {
    if (hasRequired_equalObjects) return _equalObjects;
    hasRequired_equalObjects = 1;
    var i = require_getAllKeys(), u = 1, d = Object.prototype, f = d.hasOwnProperty;
    function p(m, h, g, v, A, b) {
      var E = g & u, j = i(m), w = j.length, S = i(h), C = S.length;
      if (w != C && !E) return false;
      for (var _ = w; _--; ) {
        var R = j[_];
        if (!(E ? R in h : f.call(h, R))) return false;
      }
      var M = b.get(m), T = b.get(h);
      if (M && T) return M == h && T == m;
      var D = true;
      b.set(m, h), b.set(h, m);
      for (var O = E; ++_ < w; ) {
        R = j[_];
        var q = m[R], Y = h[R];
        if (v) var te = E ? v(Y, q, R, h, m, b) : v(q, Y, R, m, h, b);
        if (!(te === void 0 ? q === Y || A(q, Y, g, v, b) : te)) {
          D = false;
          break;
        }
        O || (O = R == "constructor");
      }
      if (D && !O) {
        var ne = m.constructor, le = h.constructor;
        ne != le && "constructor" in m && "constructor" in h && !(typeof ne == "function" && ne instanceof ne && typeof le == "function" && le instanceof le) && (D = false);
      }
      return b.delete(m), b.delete(h), D;
    }
    return _equalObjects = p, _equalObjects;
  }
  var _DataView, hasRequired_DataView;
  function require_DataView() {
    if (hasRequired_DataView) return _DataView;
    hasRequired_DataView = 1;
    var i = require_getNative(), u = require_root(), d = i(u, "DataView");
    return _DataView = d, _DataView;
  }
  var _Promise, hasRequired_Promise;
  function require_Promise() {
    if (hasRequired_Promise) return _Promise;
    hasRequired_Promise = 1;
    var i = require_getNative(), u = require_root(), d = i(u, "Promise");
    return _Promise = d, _Promise;
  }
  var _Set, hasRequired_Set;
  function require_Set() {
    if (hasRequired_Set) return _Set;
    hasRequired_Set = 1;
    var i = require_getNative(), u = require_root(), d = i(u, "Set");
    return _Set = d, _Set;
  }
  var _WeakMap, hasRequired_WeakMap;
  function require_WeakMap() {
    if (hasRequired_WeakMap) return _WeakMap;
    hasRequired_WeakMap = 1;
    var i = require_getNative(), u = require_root(), d = i(u, "WeakMap");
    return _WeakMap = d, _WeakMap;
  }
  var _getTag, hasRequired_getTag;
  function require_getTag() {
    if (hasRequired_getTag) return _getTag;
    hasRequired_getTag = 1;
    var i = require_DataView(), u = require_Map(), d = require_Promise(), f = require_Set(), p = require_WeakMap(), m = require_baseGetTag(), h = require_toSource(), g = "[object Map]", v = "[object Object]", A = "[object Promise]", b = "[object Set]", E = "[object WeakMap]", j = "[object DataView]", w = h(i), S = h(u), C = h(d), _ = h(f), R = h(p), M = m;
    return (i && M(new i(new ArrayBuffer(1))) != j || u && M(new u()) != g || d && M(d.resolve()) != A || f && M(new f()) != b || p && M(new p()) != E) && (M = function(T) {
      var D = m(T), O = D == v ? T.constructor : void 0, q = O ? h(O) : "";
      if (q) switch (q) {
        case w:
          return j;
        case S:
          return g;
        case C:
          return A;
        case _:
          return b;
        case R:
          return E;
      }
      return D;
    }), _getTag = M, _getTag;
  }
  var _baseIsEqualDeep, hasRequired_baseIsEqualDeep;
  function require_baseIsEqualDeep() {
    if (hasRequired_baseIsEqualDeep) return _baseIsEqualDeep;
    hasRequired_baseIsEqualDeep = 1;
    var i = require_Stack(), u = require_equalArrays(), d = require_equalByTag(), f = require_equalObjects(), p = require_getTag(), m = requireIsArray(), h = requireIsBuffer(), g = requireIsTypedArray(), v = 1, A = "[object Arguments]", b = "[object Array]", E = "[object Object]", j = Object.prototype, w = j.hasOwnProperty;
    function S(C, _, R, M, T, D) {
      var O = m(C), q = m(_), Y = O ? b : p(C), te = q ? b : p(_);
      Y = Y == A ? E : Y, te = te == A ? E : te;
      var ne = Y == E, le = te == E, ce = Y == te;
      if (ce && h(C)) {
        if (!h(_)) return false;
        O = true, ne = false;
      }
      if (ce && !ne) return D || (D = new i()), O || g(C) ? u(C, _, R, M, T, D) : d(C, _, Y, R, M, T, D);
      if (!(R & v)) {
        var fe = ne && w.call(C, "__wrapped__"), ue = le && w.call(_, "__wrapped__");
        if (fe || ue) {
          var ge = fe ? C.value() : C, me = ue ? _.value() : _;
          return D || (D = new i()), T(ge, me, R, M, D);
        }
      }
      return ce ? (D || (D = new i()), f(C, _, R, M, T, D)) : false;
    }
    return _baseIsEqualDeep = S, _baseIsEqualDeep;
  }
  var _baseIsEqual, hasRequired_baseIsEqual;
  function require_baseIsEqual() {
    if (hasRequired_baseIsEqual) return _baseIsEqual;
    hasRequired_baseIsEqual = 1;
    var i = require_baseIsEqualDeep(), u = requireIsObjectLike();
    function d(f, p, m, h, g) {
      return f === p ? true : f == null || p == null || !u(f) && !u(p) ? f !== f && p !== p : i(f, p, m, h, d, g);
    }
    return _baseIsEqual = d, _baseIsEqual;
  }
  var _baseIsMatch, hasRequired_baseIsMatch;
  function require_baseIsMatch() {
    if (hasRequired_baseIsMatch) return _baseIsMatch;
    hasRequired_baseIsMatch = 1;
    var i = require_Stack(), u = require_baseIsEqual(), d = 1, f = 2;
    function p(m, h, g, v) {
      var A = g.length, b = A, E = !v;
      if (m == null) return !b;
      for (m = Object(m); A--; ) {
        var j = g[A];
        if (E && j[2] ? j[1] !== m[j[0]] : !(j[0] in m)) return false;
      }
      for (; ++A < b; ) {
        j = g[A];
        var w = j[0], S = m[w], C = j[1];
        if (E && j[2]) {
          if (S === void 0 && !(w in m)) return false;
        } else {
          var _ = new i();
          if (v) var R = v(S, C, w, m, h, _);
          if (!(R === void 0 ? u(C, S, d | f, v, _) : R)) return false;
        }
      }
      return true;
    }
    return _baseIsMatch = p, _baseIsMatch;
  }
  var _isStrictComparable, hasRequired_isStrictComparable;
  function require_isStrictComparable() {
    if (hasRequired_isStrictComparable) return _isStrictComparable;
    hasRequired_isStrictComparable = 1;
    var i = requireIsObject();
    function u(d) {
      return d === d && !i(d);
    }
    return _isStrictComparable = u, _isStrictComparable;
  }
  var _getMatchData, hasRequired_getMatchData;
  function require_getMatchData() {
    if (hasRequired_getMatchData) return _getMatchData;
    hasRequired_getMatchData = 1;
    var i = require_isStrictComparable(), u = requireKeys();
    function d(f) {
      for (var p = u(f), m = p.length; m--; ) {
        var h = p[m], g = f[h];
        p[m] = [
          h,
          g,
          i(g)
        ];
      }
      return p;
    }
    return _getMatchData = d, _getMatchData;
  }
  var _matchesStrictComparable, hasRequired_matchesStrictComparable;
  function require_matchesStrictComparable() {
    if (hasRequired_matchesStrictComparable) return _matchesStrictComparable;
    hasRequired_matchesStrictComparable = 1;
    function i(u, d) {
      return function(f) {
        return f == null ? false : f[u] === d && (d !== void 0 || u in Object(f));
      };
    }
    return _matchesStrictComparable = i, _matchesStrictComparable;
  }
  var _baseMatches, hasRequired_baseMatches;
  function require_baseMatches() {
    if (hasRequired_baseMatches) return _baseMatches;
    hasRequired_baseMatches = 1;
    var i = require_baseIsMatch(), u = require_getMatchData(), d = require_matchesStrictComparable();
    function f(p) {
      var m = u(p);
      return m.length == 1 && m[0][2] ? d(m[0][0], m[0][1]) : function(h) {
        return h === p || i(h, p, m);
      };
    }
    return _baseMatches = f, _baseMatches;
  }
  var _baseHasIn, hasRequired_baseHasIn;
  function require_baseHasIn() {
    if (hasRequired_baseHasIn) return _baseHasIn;
    hasRequired_baseHasIn = 1;
    function i(u, d) {
      return u != null && d in Object(u);
    }
    return _baseHasIn = i, _baseHasIn;
  }
  var _hasPath, hasRequired_hasPath;
  function require_hasPath() {
    if (hasRequired_hasPath) return _hasPath;
    hasRequired_hasPath = 1;
    var i = require_castPath(), u = requireIsArguments(), d = requireIsArray(), f = require_isIndex(), p = requireIsLength(), m = require_toKey();
    function h(g, v, A) {
      v = i(v, g);
      for (var b = -1, E = v.length, j = false; ++b < E; ) {
        var w = m(v[b]);
        if (!(j = g != null && A(g, w))) break;
        g = g[w];
      }
      return j || ++b != E ? j : (E = g == null ? 0 : g.length, !!E && p(E) && f(w, E) && (d(g) || u(g)));
    }
    return _hasPath = h, _hasPath;
  }
  var hasIn_1, hasRequiredHasIn;
  function requireHasIn() {
    if (hasRequiredHasIn) return hasIn_1;
    hasRequiredHasIn = 1;
    var i = require_baseHasIn(), u = require_hasPath();
    function d(f, p) {
      return f != null && u(f, p, i);
    }
    return hasIn_1 = d, hasIn_1;
  }
  var _baseMatchesProperty, hasRequired_baseMatchesProperty;
  function require_baseMatchesProperty() {
    if (hasRequired_baseMatchesProperty) return _baseMatchesProperty;
    hasRequired_baseMatchesProperty = 1;
    var i = require_baseIsEqual(), u = requireGet(), d = requireHasIn(), f = require_isKey(), p = require_isStrictComparable(), m = require_matchesStrictComparable(), h = require_toKey(), g = 1, v = 2;
    function A(b, E) {
      return f(b) && p(E) ? m(h(b), E) : function(j) {
        var w = u(j, b);
        return w === void 0 && w === E ? d(j, b) : i(E, w, g | v);
      };
    }
    return _baseMatchesProperty = A, _baseMatchesProperty;
  }
  var identity_1, hasRequiredIdentity;
  function requireIdentity() {
    if (hasRequiredIdentity) return identity_1;
    hasRequiredIdentity = 1;
    function i(u) {
      return u;
    }
    return identity_1 = i, identity_1;
  }
  var _baseProperty, hasRequired_baseProperty;
  function require_baseProperty() {
    if (hasRequired_baseProperty) return _baseProperty;
    hasRequired_baseProperty = 1;
    function i(u) {
      return function(d) {
        return d == null ? void 0 : d[u];
      };
    }
    return _baseProperty = i, _baseProperty;
  }
  var _basePropertyDeep, hasRequired_basePropertyDeep;
  function require_basePropertyDeep() {
    if (hasRequired_basePropertyDeep) return _basePropertyDeep;
    hasRequired_basePropertyDeep = 1;
    var i = require_baseGet();
    function u(d) {
      return function(f) {
        return i(f, d);
      };
    }
    return _basePropertyDeep = u, _basePropertyDeep;
  }
  var property_1, hasRequiredProperty;
  function requireProperty() {
    if (hasRequiredProperty) return property_1;
    hasRequiredProperty = 1;
    var i = require_baseProperty(), u = require_basePropertyDeep(), d = require_isKey(), f = require_toKey();
    function p(m) {
      return d(m) ? i(f(m)) : u(m);
    }
    return property_1 = p, property_1;
  }
  var _baseIteratee, hasRequired_baseIteratee;
  function require_baseIteratee() {
    if (hasRequired_baseIteratee) return _baseIteratee;
    hasRequired_baseIteratee = 1;
    var i = require_baseMatches(), u = require_baseMatchesProperty(), d = requireIdentity(), f = requireIsArray(), p = requireProperty();
    function m(h) {
      return typeof h == "function" ? h : h == null ? d : typeof h == "object" ? f(h) ? u(h[0], h[1]) : i(h) : p(h);
    }
    return _baseIteratee = m, _baseIteratee;
  }
  var _baseFindIndex, hasRequired_baseFindIndex;
  function require_baseFindIndex() {
    if (hasRequired_baseFindIndex) return _baseFindIndex;
    hasRequired_baseFindIndex = 1;
    function i(u, d, f, p) {
      for (var m = u.length, h = f + (p ? 1 : -1); p ? h-- : ++h < m; ) if (d(u[h], h, u)) return h;
      return -1;
    }
    return _baseFindIndex = i, _baseFindIndex;
  }
  var _baseIsNaN, hasRequired_baseIsNaN;
  function require_baseIsNaN() {
    if (hasRequired_baseIsNaN) return _baseIsNaN;
    hasRequired_baseIsNaN = 1;
    function i(u) {
      return u !== u;
    }
    return _baseIsNaN = i, _baseIsNaN;
  }
  var _strictIndexOf, hasRequired_strictIndexOf;
  function require_strictIndexOf() {
    if (hasRequired_strictIndexOf) return _strictIndexOf;
    hasRequired_strictIndexOf = 1;
    function i(u, d, f) {
      for (var p = f - 1, m = u.length; ++p < m; ) if (u[p] === d) return p;
      return -1;
    }
    return _strictIndexOf = i, _strictIndexOf;
  }
  var _baseIndexOf, hasRequired_baseIndexOf;
  function require_baseIndexOf() {
    if (hasRequired_baseIndexOf) return _baseIndexOf;
    hasRequired_baseIndexOf = 1;
    var i = require_baseFindIndex(), u = require_baseIsNaN(), d = require_strictIndexOf();
    function f(p, m, h) {
      return m === m ? d(p, m, h) : i(p, u, h);
    }
    return _baseIndexOf = f, _baseIndexOf;
  }
  var _arrayIncludes, hasRequired_arrayIncludes;
  function require_arrayIncludes() {
    if (hasRequired_arrayIncludes) return _arrayIncludes;
    hasRequired_arrayIncludes = 1;
    var i = require_baseIndexOf();
    function u(d, f) {
      var p = d == null ? 0 : d.length;
      return !!p && i(d, f, 0) > -1;
    }
    return _arrayIncludes = u, _arrayIncludes;
  }
  var _arrayIncludesWith, hasRequired_arrayIncludesWith;
  function require_arrayIncludesWith() {
    if (hasRequired_arrayIncludesWith) return _arrayIncludesWith;
    hasRequired_arrayIncludesWith = 1;
    function i(u, d, f) {
      for (var p = -1, m = u == null ? 0 : u.length; ++p < m; ) if (f(d, u[p])) return true;
      return false;
    }
    return _arrayIncludesWith = i, _arrayIncludesWith;
  }
  var noop_1, hasRequiredNoop;
  function requireNoop() {
    if (hasRequiredNoop) return noop_1;
    hasRequiredNoop = 1;
    function i() {
    }
    return noop_1 = i, noop_1;
  }
  var _createSet, hasRequired_createSet;
  function require_createSet() {
    if (hasRequired_createSet) return _createSet;
    hasRequired_createSet = 1;
    var i = require_Set(), u = requireNoop(), d = require_setToArray(), f = 1 / 0, p = i && 1 / d(new i([
      ,
      -0
    ]))[1] == f ? function(m) {
      return new i(m);
    } : u;
    return _createSet = p, _createSet;
  }
  var _baseUniq, hasRequired_baseUniq;
  function require_baseUniq() {
    if (hasRequired_baseUniq) return _baseUniq;
    hasRequired_baseUniq = 1;
    var i = require_SetCache(), u = require_arrayIncludes(), d = require_arrayIncludesWith(), f = require_cacheHas(), p = require_createSet(), m = require_setToArray(), h = 200;
    function g(v, A, b) {
      var E = -1, j = u, w = v.length, S = true, C = [], _ = C;
      if (b) S = false, j = d;
      else if (w >= h) {
        var R = A ? null : p(v);
        if (R) return m(R);
        S = false, j = f, _ = new i();
      } else _ = A ? [] : C;
      e: for (; ++E < w; ) {
        var M = v[E], T = A ? A(M) : M;
        if (M = b || M !== 0 ? M : 0, S && T === T) {
          for (var D = _.length; D--; ) if (_[D] === T) continue e;
          A && _.push(T), C.push(M);
        } else j(_, T, b) || (_ !== C && _.push(T), C.push(M));
      }
      return C;
    }
    return _baseUniq = g, _baseUniq;
  }
  var uniqBy_1, hasRequiredUniqBy;
  function requireUniqBy() {
    if (hasRequiredUniqBy) return uniqBy_1;
    hasRequiredUniqBy = 1;
    var i = require_baseIteratee(), u = require_baseUniq();
    function d(f, p) {
      return f && f.length ? u(f, i(p, 2)) : [];
    }
    return uniqBy_1 = d, uniqBy_1;
  }
  var uniqByExports = requireUniqBy();
  const uniqBy = getDefaultExportFromCjs(uniqByExports);
  function getUniqPayload(i, u, d) {
    return u === true ? uniqBy(i, d) : isFunction(u) ? uniqBy(i, u) : i;
  }
  function _typeof$E(i) {
    "@babel/helpers - typeof";
    return _typeof$E = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$E(i);
  }
  var _excluded$f = [
    "ref"
  ];
  function ownKeys$x(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$x(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$x(Object(d), true).forEach(function(f) {
        _defineProperty$D(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$x(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$h(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$h(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$D(f.key), f);
    }
  }
  function _createClass$h(i, u, d) {
    return u && _defineProperties$h(i.prototype, u), d && _defineProperties$h(i, d), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$d(i, u, d) {
    return u = _getPrototypeOf$e(u), _possibleConstructorReturn$e(i, _isNativeReflectConstruct$e() ? Reflect.construct(u, d || [], _getPrototypeOf$e(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$e(i, u) {
    if (u && (_typeof$E(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$e(i);
  }
  function _assertThisInitialized$e(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$e() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$e = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$e(i) {
    return _getPrototypeOf$e = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$e(i);
  }
  function _inherits$e(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$f(i, u);
  }
  function _setPrototypeOf$f(i, u) {
    return _setPrototypeOf$f = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$f(i, u);
  }
  function _defineProperty$D(i, u, d) {
    return u = _toPropertyKey$D(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$D(i) {
    var u = _toPrimitive$D(i, "string");
    return _typeof$E(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$D(i, u) {
    if (_typeof$E(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$E(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  function _objectWithoutProperties$d(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$e(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$e(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function defaultUniqBy$1(i) {
    return i.value;
  }
  function renderContent$1(i, u) {
    if (React.isValidElement(i)) return React.cloneElement(i, u);
    if (typeof i == "function") return React.createElement(i, u);
    u.ref;
    var d = _objectWithoutProperties$d(u, _excluded$f);
    return React.createElement(DefaultLegendContent, d);
  }
  var EPS$1 = 1, Legend = (function(i) {
    function u() {
      var d;
      _classCallCheck$h(this, u);
      for (var f = arguments.length, p = new Array(f), m = 0; m < f; m++) p[m] = arguments[m];
      return d = _callSuper$d(this, u, [].concat(p)), _defineProperty$D(d, "lastBoundingBox", {
        width: -1,
        height: -1
      }), d;
    }
    return _inherits$e(u, i), _createClass$h(u, [
      {
        key: "componentDidMount",
        value: function() {
          this.updateBBox();
        }
      },
      {
        key: "componentDidUpdate",
        value: function() {
          this.updateBBox();
        }
      },
      {
        key: "getBBox",
        value: function() {
          if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
            var f = this.wrapperNode.getBoundingClientRect();
            return f.height = this.wrapperNode.offsetHeight, f.width = this.wrapperNode.offsetWidth, f;
          }
          return null;
        }
      },
      {
        key: "updateBBox",
        value: function() {
          var f = this.props.onBBoxUpdate, p = this.getBBox();
          p ? (Math.abs(p.width - this.lastBoundingBox.width) > EPS$1 || Math.abs(p.height - this.lastBoundingBox.height) > EPS$1) && (this.lastBoundingBox.width = p.width, this.lastBoundingBox.height = p.height, f && f(p)) : (this.lastBoundingBox.width !== -1 || this.lastBoundingBox.height !== -1) && (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, f && f(null));
        }
      },
      {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? _objectSpread$x({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          };
        }
      },
      {
        key: "getDefaultPosition",
        value: function(f) {
          var p = this.props, m = p.layout, h = p.align, g = p.verticalAlign, v = p.margin, A = p.chartWidth, b = p.chartHeight, E, j;
          if (!f || (f.left === void 0 || f.left === null) && (f.right === void 0 || f.right === null)) if (h === "center" && m === "vertical") {
            var w = this.getBBoxSnapshot();
            E = {
              left: ((A || 0) - w.width) / 2
            };
          } else E = h === "right" ? {
            right: v && v.right || 0
          } : {
            left: v && v.left || 0
          };
          if (!f || (f.top === void 0 || f.top === null) && (f.bottom === void 0 || f.bottom === null)) if (g === "middle") {
            var S = this.getBBoxSnapshot();
            j = {
              top: ((b || 0) - S.height) / 2
            };
          } else j = g === "bottom" ? {
            bottom: v && v.bottom || 0
          } : {
            top: v && v.top || 0
          };
          return _objectSpread$x(_objectSpread$x({}, E), j);
        }
      },
      {
        key: "render",
        value: function() {
          var f = this, p = this.props, m = p.content, h = p.width, g = p.height, v = p.wrapperStyle, A = p.payloadUniqBy, b = p.payload, E = _objectSpread$x(_objectSpread$x({
            position: "absolute",
            width: h || "auto",
            height: g || "auto"
          }, this.getDefaultPosition(v)), v);
          return React.createElement("div", {
            className: "recharts-legend-wrapper",
            style: E,
            ref: function(w) {
              f.wrapperNode = w;
            }
          }, renderContent$1(m, _objectSpread$x(_objectSpread$x({}, this.props), {}, {
            payload: getUniqPayload(b, A, defaultUniqBy$1)
          })));
        }
      }
    ], [
      {
        key: "getWithHeight",
        value: function(f, p) {
          var m = _objectSpread$x(_objectSpread$x({}, this.defaultProps), f.props), h = m.layout;
          return h === "vertical" && isNumber(f.props.height) ? {
            height: f.props.height
          } : h === "horizontal" ? {
            width: f.props.width || p
          } : null;
        }
      }
    ]);
  })(reactExports.PureComponent);
  _defineProperty$D(Legend, "displayName", "Legend");
  _defineProperty$D(Legend, "defaultProps", {
    iconSize: 14,
    layout: "horizontal",
    align: "center",
    verticalAlign: "bottom"
  });
  var _isFlattenable, hasRequired_isFlattenable;
  function require_isFlattenable() {
    if (hasRequired_isFlattenable) return _isFlattenable;
    hasRequired_isFlattenable = 1;
    var i = require_Symbol(), u = requireIsArguments(), d = requireIsArray(), f = i ? i.isConcatSpreadable : void 0;
    function p(m) {
      return d(m) || u(m) || !!(f && m && m[f]);
    }
    return _isFlattenable = p, _isFlattenable;
  }
  var _baseFlatten, hasRequired_baseFlatten;
  function require_baseFlatten() {
    if (hasRequired_baseFlatten) return _baseFlatten;
    hasRequired_baseFlatten = 1;
    var i = require_arrayPush(), u = require_isFlattenable();
    function d(f, p, m, h, g) {
      var v = -1, A = f.length;
      for (m || (m = u), g || (g = []); ++v < A; ) {
        var b = f[v];
        p > 0 && m(b) ? p > 1 ? d(b, p - 1, m, h, g) : i(g, b) : h || (g[g.length] = b);
      }
      return g;
    }
    return _baseFlatten = d, _baseFlatten;
  }
  var _createBaseFor, hasRequired_createBaseFor;
  function require_createBaseFor() {
    if (hasRequired_createBaseFor) return _createBaseFor;
    hasRequired_createBaseFor = 1;
    function i(u) {
      return function(d, f, p) {
        for (var m = -1, h = Object(d), g = p(d), v = g.length; v--; ) {
          var A = g[u ? v : ++m];
          if (f(h[A], A, h) === false) break;
        }
        return d;
      };
    }
    return _createBaseFor = i, _createBaseFor;
  }
  var _baseFor, hasRequired_baseFor;
  function require_baseFor() {
    if (hasRequired_baseFor) return _baseFor;
    hasRequired_baseFor = 1;
    var i = require_createBaseFor(), u = i();
    return _baseFor = u, _baseFor;
  }
  var _baseForOwn, hasRequired_baseForOwn;
  function require_baseForOwn() {
    if (hasRequired_baseForOwn) return _baseForOwn;
    hasRequired_baseForOwn = 1;
    var i = require_baseFor(), u = requireKeys();
    function d(f, p) {
      return f && i(f, p, u);
    }
    return _baseForOwn = d, _baseForOwn;
  }
  var _createBaseEach, hasRequired_createBaseEach;
  function require_createBaseEach() {
    if (hasRequired_createBaseEach) return _createBaseEach;
    hasRequired_createBaseEach = 1;
    var i = requireIsArrayLike();
    function u(d, f) {
      return function(p, m) {
        if (p == null) return p;
        if (!i(p)) return d(p, m);
        for (var h = p.length, g = f ? h : -1, v = Object(p); (f ? g-- : ++g < h) && m(v[g], g, v) !== false; ) ;
        return p;
      };
    }
    return _createBaseEach = u, _createBaseEach;
  }
  var _baseEach, hasRequired_baseEach;
  function require_baseEach() {
    if (hasRequired_baseEach) return _baseEach;
    hasRequired_baseEach = 1;
    var i = require_baseForOwn(), u = require_createBaseEach(), d = u(i);
    return _baseEach = d, _baseEach;
  }
  var _baseMap, hasRequired_baseMap;
  function require_baseMap() {
    if (hasRequired_baseMap) return _baseMap;
    hasRequired_baseMap = 1;
    var i = require_baseEach(), u = requireIsArrayLike();
    function d(f, p) {
      var m = -1, h = u(f) ? Array(f.length) : [];
      return i(f, function(g, v, A) {
        h[++m] = p(g, v, A);
      }), h;
    }
    return _baseMap = d, _baseMap;
  }
  var _baseSortBy, hasRequired_baseSortBy;
  function require_baseSortBy() {
    if (hasRequired_baseSortBy) return _baseSortBy;
    hasRequired_baseSortBy = 1;
    function i(u, d) {
      var f = u.length;
      for (u.sort(d); f--; ) u[f] = u[f].value;
      return u;
    }
    return _baseSortBy = i, _baseSortBy;
  }
  var _compareAscending, hasRequired_compareAscending;
  function require_compareAscending() {
    if (hasRequired_compareAscending) return _compareAscending;
    hasRequired_compareAscending = 1;
    var i = requireIsSymbol();
    function u(d, f) {
      if (d !== f) {
        var p = d !== void 0, m = d === null, h = d === d, g = i(d), v = f !== void 0, A = f === null, b = f === f, E = i(f);
        if (!A && !E && !g && d > f || g && v && b && !A && !E || m && v && b || !p && b || !h) return 1;
        if (!m && !g && !E && d < f || E && p && h && !m && !g || A && p && h || !v && h || !b) return -1;
      }
      return 0;
    }
    return _compareAscending = u, _compareAscending;
  }
  var _compareMultiple, hasRequired_compareMultiple;
  function require_compareMultiple() {
    if (hasRequired_compareMultiple) return _compareMultiple;
    hasRequired_compareMultiple = 1;
    var i = require_compareAscending();
    function u(d, f, p) {
      for (var m = -1, h = d.criteria, g = f.criteria, v = h.length, A = p.length; ++m < v; ) {
        var b = i(h[m], g[m]);
        if (b) {
          if (m >= A) return b;
          var E = p[m];
          return b * (E == "desc" ? -1 : 1);
        }
      }
      return d.index - f.index;
    }
    return _compareMultiple = u, _compareMultiple;
  }
  var _baseOrderBy, hasRequired_baseOrderBy;
  function require_baseOrderBy() {
    if (hasRequired_baseOrderBy) return _baseOrderBy;
    hasRequired_baseOrderBy = 1;
    var i = require_arrayMap(), u = require_baseGet(), d = require_baseIteratee(), f = require_baseMap(), p = require_baseSortBy(), m = require_baseUnary(), h = require_compareMultiple(), g = requireIdentity(), v = requireIsArray();
    function A(b, E, j) {
      E.length ? E = i(E, function(C) {
        return v(C) ? function(_) {
          return u(_, C.length === 1 ? C[0] : C);
        } : C;
      }) : E = [
        g
      ];
      var w = -1;
      E = i(E, m(d));
      var S = f(b, function(C, _, R) {
        var M = i(E, function(T) {
          return T(C);
        });
        return {
          criteria: M,
          index: ++w,
          value: C
        };
      });
      return p(S, function(C, _) {
        return h(C, _, j);
      });
    }
    return _baseOrderBy = A, _baseOrderBy;
  }
  var _apply, hasRequired_apply;
  function require_apply() {
    if (hasRequired_apply) return _apply;
    hasRequired_apply = 1;
    function i(u, d, f) {
      switch (f.length) {
        case 0:
          return u.call(d);
        case 1:
          return u.call(d, f[0]);
        case 2:
          return u.call(d, f[0], f[1]);
        case 3:
          return u.call(d, f[0], f[1], f[2]);
      }
      return u.apply(d, f);
    }
    return _apply = i, _apply;
  }
  var _overRest, hasRequired_overRest;
  function require_overRest() {
    if (hasRequired_overRest) return _overRest;
    hasRequired_overRest = 1;
    var i = require_apply(), u = Math.max;
    function d(f, p, m) {
      return p = u(p === void 0 ? f.length - 1 : p, 0), function() {
        for (var h = arguments, g = -1, v = u(h.length - p, 0), A = Array(v); ++g < v; ) A[g] = h[p + g];
        g = -1;
        for (var b = Array(p + 1); ++g < p; ) b[g] = h[g];
        return b[p] = m(A), i(f, this, b);
      };
    }
    return _overRest = d, _overRest;
  }
  var constant_1, hasRequiredConstant;
  function requireConstant() {
    if (hasRequiredConstant) return constant_1;
    hasRequiredConstant = 1;
    function i(u) {
      return function() {
        return u;
      };
    }
    return constant_1 = i, constant_1;
  }
  var _defineProperty$C, hasRequired_defineProperty;
  function require_defineProperty() {
    if (hasRequired_defineProperty) return _defineProperty$C;
    hasRequired_defineProperty = 1;
    var i = require_getNative(), u = (function() {
      try {
        var d = i(Object, "defineProperty");
        return d({}, "", {}), d;
      } catch {
      }
    })();
    return _defineProperty$C = u, _defineProperty$C;
  }
  var _baseSetToString, hasRequired_baseSetToString;
  function require_baseSetToString() {
    if (hasRequired_baseSetToString) return _baseSetToString;
    hasRequired_baseSetToString = 1;
    var i = requireConstant(), u = require_defineProperty(), d = requireIdentity(), f = u ? function(p, m) {
      return u(p, "toString", {
        configurable: true,
        enumerable: false,
        value: i(m),
        writable: true
      });
    } : d;
    return _baseSetToString = f, _baseSetToString;
  }
  var _shortOut, hasRequired_shortOut;
  function require_shortOut() {
    if (hasRequired_shortOut) return _shortOut;
    hasRequired_shortOut = 1;
    var i = 800, u = 16, d = Date.now;
    function f(p) {
      var m = 0, h = 0;
      return function() {
        var g = d(), v = u - (g - h);
        if (h = g, v > 0) {
          if (++m >= i) return arguments[0];
        } else m = 0;
        return p.apply(void 0, arguments);
      };
    }
    return _shortOut = f, _shortOut;
  }
  var _setToString, hasRequired_setToString;
  function require_setToString() {
    if (hasRequired_setToString) return _setToString;
    hasRequired_setToString = 1;
    var i = require_baseSetToString(), u = require_shortOut(), d = u(i);
    return _setToString = d, _setToString;
  }
  var _baseRest, hasRequired_baseRest;
  function require_baseRest() {
    if (hasRequired_baseRest) return _baseRest;
    hasRequired_baseRest = 1;
    var i = requireIdentity(), u = require_overRest(), d = require_setToString();
    function f(p, m) {
      return d(u(p, m, i), p + "");
    }
    return _baseRest = f, _baseRest;
  }
  var _isIterateeCall, hasRequired_isIterateeCall;
  function require_isIterateeCall() {
    if (hasRequired_isIterateeCall) return _isIterateeCall;
    hasRequired_isIterateeCall = 1;
    var i = requireEq(), u = requireIsArrayLike(), d = require_isIndex(), f = requireIsObject();
    function p(m, h, g) {
      if (!f(g)) return false;
      var v = typeof h;
      return (v == "number" ? u(g) && d(h, g.length) : v == "string" && h in g) ? i(g[h], m) : false;
    }
    return _isIterateeCall = p, _isIterateeCall;
  }
  var sortBy_1, hasRequiredSortBy;
  function requireSortBy() {
    if (hasRequiredSortBy) return sortBy_1;
    hasRequiredSortBy = 1;
    var i = require_baseFlatten(), u = require_baseOrderBy(), d = require_baseRest(), f = require_isIterateeCall(), p = d(function(m, h) {
      if (m == null) return [];
      var g = h.length;
      return g > 1 && f(m, h[0], h[1]) ? h = [] : g > 2 && f(h[0], h[1], h[2]) && (h = [
        h[0]
      ]), u(m, i(h, 1), []);
    });
    return sortBy_1 = p, sortBy_1;
  }
  var sortByExports = requireSortBy();
  const sortBy = getDefaultExportFromCjs(sortByExports);
  function _typeof$D(i) {
    "@babel/helpers - typeof";
    return _typeof$D = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$D(i);
  }
  function _extends$n() {
    return _extends$n = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$n.apply(this, arguments);
  }
  function _slicedToArray$b(i, u) {
    return _arrayWithHoles$c(i) || _iterableToArrayLimit$b(i, u) || _unsupportedIterableToArray$j(i, u) || _nonIterableRest$c();
  }
  function _nonIterableRest$c() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$j(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$j(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$j(i, u);
    }
  }
  function _arrayLikeToArray$j(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$b(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$c(i) {
    if (Array.isArray(i)) return i;
  }
  function ownKeys$w(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$w(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$w(Object(d), true).forEach(function(f) {
        _defineProperty$B(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$w(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$B(i, u, d) {
    return u = _toPropertyKey$C(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$C(i) {
    var u = _toPrimitive$C(i, "string");
    return _typeof$D(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$C(i, u) {
    if (_typeof$D(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$D(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function defaultFormatter(i) {
    return Array.isArray(i) && isNumOrStr(i[0]) && isNumOrStr(i[1]) ? i.join(" ~ ") : i;
  }
  var DefaultTooltipContent = function i(u) {
    var d = u.separator, f = d === void 0 ? " : " : d, p = u.contentStyle, m = p === void 0 ? {} : p, h = u.itemStyle, g = h === void 0 ? {} : h, v = u.labelStyle, A = v === void 0 ? {} : v, b = u.payload, E = u.formatter, j = u.itemSorter, w = u.wrapperClassName, S = u.labelClassName, C = u.label, _ = u.labelFormatter, R = u.accessibilityLayer, M = R === void 0 ? false : R, T = function() {
      if (b && b.length) {
        var fe = {
          padding: 0,
          margin: 0
        }, ue = (j ? sortBy(b, j) : b).map(function(ge, me) {
          if (ge.type === "none") return null;
          var se = _objectSpread$w({
            display: "block",
            paddingTop: 4,
            paddingBottom: 4,
            color: ge.color || "#000"
          }, g), oe = ge.formatter || E || defaultFormatter, pe = ge.value, xe = ge.name, ie = pe, be = xe;
          if (oe && ie != null && be != null) {
            var Ae = oe(pe, xe, ge, me, b);
            if (Array.isArray(Ae)) {
              var ye = _slicedToArray$b(Ae, 2);
              ie = ye[0], be = ye[1];
            } else ie = Ae;
          }
          return React.createElement("li", {
            className: "recharts-tooltip-item",
            key: "tooltip-item-".concat(me),
            style: se
          }, isNumOrStr(be) ? React.createElement("span", {
            className: "recharts-tooltip-item-name"
          }, be) : null, isNumOrStr(be) ? React.createElement("span", {
            className: "recharts-tooltip-item-separator"
          }, f) : null, React.createElement("span", {
            className: "recharts-tooltip-item-value"
          }, ie), React.createElement("span", {
            className: "recharts-tooltip-item-unit"
          }, ge.unit || ""));
        });
        return React.createElement("ul", {
          className: "recharts-tooltip-item-list",
          style: fe
        }, ue);
      }
      return null;
    }, D = _objectSpread$w({
      margin: 0,
      padding: 10,
      backgroundColor: "#fff",
      border: "1px solid #ccc",
      whiteSpace: "nowrap"
    }, m), O = _objectSpread$w({
      margin: 0
    }, A), q = !isNil(C), Y = q ? C : "", te = clsx$1("recharts-default-tooltip", w), ne = clsx$1("recharts-tooltip-label", S);
    q && _ && b !== void 0 && b !== null && (Y = _(C, b));
    var le = M ? {
      role: "status",
      "aria-live": "assertive"
    } : {};
    return React.createElement("div", _extends$n({
      className: te,
      style: D
    }, le), React.createElement("p", {
      className: ne,
      style: O
    }, React.isValidElement(Y) ? Y : "".concat(Y)), T());
  };
  function _typeof$C(i) {
    "@babel/helpers - typeof";
    return _typeof$C = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$C(i);
  }
  function _defineProperty$A(i, u, d) {
    return u = _toPropertyKey$B(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$B(i) {
    var u = _toPrimitive$B(i, "string");
    return _typeof$C(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$B(i, u) {
    if (_typeof$C(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$C(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var CSS_CLASS_PREFIX = "recharts-tooltip-wrapper", TOOLTIP_HIDDEN = {
    visibility: "hidden"
  };
  function getTooltipCSSClassName(i) {
    var u = i.coordinate, d = i.translateX, f = i.translateY;
    return clsx$1(CSS_CLASS_PREFIX, _defineProperty$A(_defineProperty$A(_defineProperty$A(_defineProperty$A({}, "".concat(CSS_CLASS_PREFIX, "-right"), isNumber(d) && u && isNumber(u.x) && d >= u.x), "".concat(CSS_CLASS_PREFIX, "-left"), isNumber(d) && u && isNumber(u.x) && d < u.x), "".concat(CSS_CLASS_PREFIX, "-bottom"), isNumber(f) && u && isNumber(u.y) && f >= u.y), "".concat(CSS_CLASS_PREFIX, "-top"), isNumber(f) && u && isNumber(u.y) && f < u.y));
  }
  function getTooltipTranslateXY(i) {
    var u = i.allowEscapeViewBox, d = i.coordinate, f = i.key, p = i.offsetTopLeft, m = i.position, h = i.reverseDirection, g = i.tooltipDimension, v = i.viewBox, A = i.viewBoxDimension;
    if (m && isNumber(m[f])) return m[f];
    var b = d[f] - g - p, E = d[f] + p;
    if (u[f]) return h[f] ? b : E;
    if (h[f]) {
      var j = b, w = v[f];
      return j < w ? Math.max(E, v[f]) : Math.max(b, v[f]);
    }
    var S = E + g, C = v[f] + A;
    return S > C ? Math.max(b, v[f]) : Math.max(E, v[f]);
  }
  function getTransformStyle(i) {
    var u = i.translateX, d = i.translateY, f = i.useTranslate3d;
    return {
      transform: f ? "translate3d(".concat(u, "px, ").concat(d, "px, 0)") : "translate(".concat(u, "px, ").concat(d, "px)")
    };
  }
  function getTooltipTranslate(i) {
    var u = i.allowEscapeViewBox, d = i.coordinate, f = i.offsetTopLeft, p = i.position, m = i.reverseDirection, h = i.tooltipBox, g = i.useTranslate3d, v = i.viewBox, A, b, E;
    return h.height > 0 && h.width > 0 && d ? (b = getTooltipTranslateXY({
      allowEscapeViewBox: u,
      coordinate: d,
      key: "x",
      offsetTopLeft: f,
      position: p,
      reverseDirection: m,
      tooltipDimension: h.width,
      viewBox: v,
      viewBoxDimension: v.width
    }), E = getTooltipTranslateXY({
      allowEscapeViewBox: u,
      coordinate: d,
      key: "y",
      offsetTopLeft: f,
      position: p,
      reverseDirection: m,
      tooltipDimension: h.height,
      viewBox: v,
      viewBoxDimension: v.height
    }), A = getTransformStyle({
      translateX: b,
      translateY: E,
      useTranslate3d: g
    })) : A = TOOLTIP_HIDDEN, {
      cssProperties: A,
      cssClasses: getTooltipCSSClassName({
        translateX: b,
        translateY: E,
        coordinate: d
      })
    };
  }
  function _typeof$B(i) {
    "@babel/helpers - typeof";
    return _typeof$B = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$B(i);
  }
  function ownKeys$v(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$v(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$v(Object(d), true).forEach(function(f) {
        _defineProperty$z(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$v(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$g(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$g(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$A(f.key), f);
    }
  }
  function _createClass$g(i, u, d) {
    return u && _defineProperties$g(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$c(i, u, d) {
    return u = _getPrototypeOf$d(u), _possibleConstructorReturn$d(i, _isNativeReflectConstruct$d() ? Reflect.construct(u, d || [], _getPrototypeOf$d(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$d(i, u) {
    if (u && (_typeof$B(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$d(i);
  }
  function _assertThisInitialized$d(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$d() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$d = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$d(i) {
    return _getPrototypeOf$d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$d(i);
  }
  function _inherits$d(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$e(i, u);
  }
  function _setPrototypeOf$e(i, u) {
    return _setPrototypeOf$e = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$e(i, u);
  }
  function _defineProperty$z(i, u, d) {
    return u = _toPropertyKey$A(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$A(i) {
    var u = _toPrimitive$A(i, "string");
    return _typeof$B(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$A(i, u) {
    if (_typeof$B(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$B(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var EPSILON = 1, TooltipBoundingBox = (function(i) {
    function u() {
      var d;
      _classCallCheck$g(this, u);
      for (var f = arguments.length, p = new Array(f), m = 0; m < f; m++) p[m] = arguments[m];
      return d = _callSuper$c(this, u, [].concat(p)), _defineProperty$z(d, "state", {
        dismissed: false,
        dismissedAtCoordinate: {
          x: 0,
          y: 0
        },
        lastBoundingBox: {
          width: -1,
          height: -1
        }
      }), _defineProperty$z(d, "handleKeyDown", function(h) {
        if (h.key === "Escape") {
          var g, v, A, b;
          d.setState({
            dismissed: true,
            dismissedAtCoordinate: {
              x: (g = (v = d.props.coordinate) === null || v === void 0 ? void 0 : v.x) !== null && g !== void 0 ? g : 0,
              y: (A = (b = d.props.coordinate) === null || b === void 0 ? void 0 : b.y) !== null && A !== void 0 ? A : 0
            }
          });
        }
      }), d;
    }
    return _inherits$d(u, i), _createClass$g(u, [
      {
        key: "updateBBox",
        value: function() {
          if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
            var f = this.wrapperNode.getBoundingClientRect();
            (Math.abs(f.width - this.state.lastBoundingBox.width) > EPSILON || Math.abs(f.height - this.state.lastBoundingBox.height) > EPSILON) && this.setState({
              lastBoundingBox: {
                width: f.width,
                height: f.height
              }
            });
          } else (this.state.lastBoundingBox.width !== -1 || this.state.lastBoundingBox.height !== -1) && this.setState({
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          });
        }
      },
      {
        key: "componentDidMount",
        value: function() {
          document.addEventListener("keydown", this.handleKeyDown), this.updateBBox();
        }
      },
      {
        key: "componentWillUnmount",
        value: function() {
          document.removeEventListener("keydown", this.handleKeyDown);
        }
      },
      {
        key: "componentDidUpdate",
        value: function() {
          var f, p;
          this.props.active && this.updateBBox(), this.state.dismissed && (((f = this.props.coordinate) === null || f === void 0 ? void 0 : f.x) !== this.state.dismissedAtCoordinate.x || ((p = this.props.coordinate) === null || p === void 0 ? void 0 : p.y) !== this.state.dismissedAtCoordinate.y) && (this.state.dismissed = false);
        }
      },
      {
        key: "render",
        value: function() {
          var f = this, p = this.props, m = p.active, h = p.allowEscapeViewBox, g = p.animationDuration, v = p.animationEasing, A = p.children, b = p.coordinate, E = p.hasPayload, j = p.isAnimationActive, w = p.offset, S = p.position, C = p.reverseDirection, _ = p.useTranslate3d, R = p.viewBox, M = p.wrapperStyle, T = getTooltipTranslate({
            allowEscapeViewBox: h,
            coordinate: b,
            offsetTopLeft: w,
            position: S,
            reverseDirection: C,
            tooltipBox: this.state.lastBoundingBox,
            useTranslate3d: _,
            viewBox: R
          }), D = T.cssClasses, O = T.cssProperties, q = _objectSpread$v(_objectSpread$v({
            transition: j && m ? "transform ".concat(g, "ms ").concat(v) : void 0
          }, O), {}, {
            pointerEvents: "none",
            visibility: !this.state.dismissed && m && E ? "visible" : "hidden",
            position: "absolute",
            top: 0,
            left: 0
          }, M);
          return React.createElement("div", {
            tabIndex: -1,
            className: D,
            style: q,
            ref: function(te) {
              f.wrapperNode = te;
            }
          }, A);
        }
      }
    ]);
  })(reactExports.PureComponent), parseIsSsrByDefault = function i() {
    return !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout);
  }, Global = {
    isSsr: parseIsSsrByDefault()
  };
  function _typeof$A(i) {
    "@babel/helpers - typeof";
    return _typeof$A = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$A(i);
  }
  function ownKeys$u(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$u(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$u(Object(d), true).forEach(function(f) {
        _defineProperty$y(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$u(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$f(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$f(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$z(f.key), f);
    }
  }
  function _createClass$f(i, u, d) {
    return u && _defineProperties$f(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$b(i, u, d) {
    return u = _getPrototypeOf$c(u), _possibleConstructorReturn$c(i, _isNativeReflectConstruct$c() ? Reflect.construct(u, d || [], _getPrototypeOf$c(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$c(i, u) {
    if (u && (_typeof$A(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$c(i);
  }
  function _assertThisInitialized$c(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$c() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$c = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$c(i) {
    return _getPrototypeOf$c = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$c(i);
  }
  function _inherits$c(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$d(i, u);
  }
  function _setPrototypeOf$d(i, u) {
    return _setPrototypeOf$d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$d(i, u);
  }
  function _defineProperty$y(i, u, d) {
    return u = _toPropertyKey$z(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$z(i) {
    var u = _toPrimitive$z(i, "string");
    return _typeof$A(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$z(i, u) {
    if (_typeof$A(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$A(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  function defaultUniqBy(i) {
    return i.dataKey;
  }
  function renderContent(i, u) {
    return React.isValidElement(i) ? React.cloneElement(i, u) : typeof i == "function" ? React.createElement(i, u) : React.createElement(DefaultTooltipContent, u);
  }
  var Tooltip = (function(i) {
    function u() {
      return _classCallCheck$f(this, u), _callSuper$b(this, u, arguments);
    }
    return _inherits$c(u, i), _createClass$f(u, [
      {
        key: "render",
        value: function() {
          var f = this, p = this.props, m = p.active, h = p.allowEscapeViewBox, g = p.animationDuration, v = p.animationEasing, A = p.content, b = p.coordinate, E = p.filterNull, j = p.isAnimationActive, w = p.offset, S = p.payload, C = p.payloadUniqBy, _ = p.position, R = p.reverseDirection, M = p.useTranslate3d, T = p.viewBox, D = p.wrapperStyle, O = S ?? [];
          E && O.length && (O = getUniqPayload(S.filter(function(Y) {
            return Y.value != null && (Y.hide !== true || f.props.includeHidden);
          }), C, defaultUniqBy));
          var q = O.length > 0;
          return React.createElement(TooltipBoundingBox, {
            allowEscapeViewBox: h,
            animationDuration: g,
            animationEasing: v,
            isAnimationActive: j,
            active: m,
            coordinate: b,
            hasPayload: q,
            offset: w,
            position: _,
            reverseDirection: R,
            useTranslate3d: M,
            viewBox: T,
            wrapperStyle: D
          }, renderContent(A, _objectSpread$u(_objectSpread$u({}, this.props), {}, {
            payload: O
          })));
        }
      }
    ]);
  })(reactExports.PureComponent);
  _defineProperty$y(Tooltip, "displayName", "Tooltip");
  _defineProperty$y(Tooltip, "defaultProps", {
    accessibilityLayer: false,
    allowEscapeViewBox: {
      x: false,
      y: false
    },
    animationDuration: 400,
    animationEasing: "ease",
    contentStyle: {},
    coordinate: {
      x: 0,
      y: 0
    },
    cursor: true,
    cursorStyle: {},
    filterNull: true,
    isAnimationActive: !Global.isSsr,
    itemStyle: {},
    labelStyle: {},
    offset: 10,
    reverseDirection: {
      x: false,
      y: false
    },
    separator: " : ",
    trigger: "hover",
    useTranslate3d: false,
    viewBox: {
      x: 0,
      y: 0,
      height: 0,
      width: 0
    },
    wrapperStyle: {}
  });
  var now_1, hasRequiredNow;
  function requireNow() {
    if (hasRequiredNow) return now_1;
    hasRequiredNow = 1;
    var i = require_root(), u = function() {
      return i.Date.now();
    };
    return now_1 = u, now_1;
  }
  var _trimmedEndIndex, hasRequired_trimmedEndIndex;
  function require_trimmedEndIndex() {
    if (hasRequired_trimmedEndIndex) return _trimmedEndIndex;
    hasRequired_trimmedEndIndex = 1;
    var i = /\s/;
    function u(d) {
      for (var f = d.length; f-- && i.test(d.charAt(f)); ) ;
      return f;
    }
    return _trimmedEndIndex = u, _trimmedEndIndex;
  }
  var _baseTrim, hasRequired_baseTrim;
  function require_baseTrim() {
    if (hasRequired_baseTrim) return _baseTrim;
    hasRequired_baseTrim = 1;
    var i = require_trimmedEndIndex(), u = /^\s+/;
    function d(f) {
      return f && f.slice(0, i(f) + 1).replace(u, "");
    }
    return _baseTrim = d, _baseTrim;
  }
  var toNumber_1, hasRequiredToNumber;
  function requireToNumber() {
    if (hasRequiredToNumber) return toNumber_1;
    hasRequiredToNumber = 1;
    var i = require_baseTrim(), u = requireIsObject(), d = requireIsSymbol(), f = NaN, p = /^[-+]0x[0-9a-f]+$/i, m = /^0b[01]+$/i, h = /^0o[0-7]+$/i, g = parseInt;
    function v(A) {
      if (typeof A == "number") return A;
      if (d(A)) return f;
      if (u(A)) {
        var b = typeof A.valueOf == "function" ? A.valueOf() : A;
        A = u(b) ? b + "" : b;
      }
      if (typeof A != "string") return A === 0 ? A : +A;
      A = i(A);
      var E = m.test(A);
      return E || h.test(A) ? g(A.slice(2), E ? 2 : 8) : p.test(A) ? f : +A;
    }
    return toNumber_1 = v, toNumber_1;
  }
  var debounce_1, hasRequiredDebounce;
  function requireDebounce() {
    if (hasRequiredDebounce) return debounce_1;
    hasRequiredDebounce = 1;
    var i = requireIsObject(), u = requireNow(), d = requireToNumber(), f = "Expected a function", p = Math.max, m = Math.min;
    function h(g, v, A) {
      var b, E, j, w, S, C, _ = 0, R = false, M = false, T = true;
      if (typeof g != "function") throw new TypeError(f);
      v = d(v) || 0, i(A) && (R = !!A.leading, M = "maxWait" in A, j = M ? p(d(A.maxWait) || 0, v) : j, T = "trailing" in A ? !!A.trailing : T);
      function D(ue) {
        var ge = b, me = E;
        return b = E = void 0, _ = ue, w = g.apply(me, ge), w;
      }
      function O(ue) {
        return _ = ue, S = setTimeout(te, v), R ? D(ue) : w;
      }
      function q(ue) {
        var ge = ue - C, me = ue - _, se = v - ge;
        return M ? m(se, j - me) : se;
      }
      function Y(ue) {
        var ge = ue - C, me = ue - _;
        return C === void 0 || ge >= v || ge < 0 || M && me >= j;
      }
      function te() {
        var ue = u();
        if (Y(ue)) return ne(ue);
        S = setTimeout(te, q(ue));
      }
      function ne(ue) {
        return S = void 0, T && b ? D(ue) : (b = E = void 0, w);
      }
      function le() {
        S !== void 0 && clearTimeout(S), _ = 0, b = C = E = S = void 0;
      }
      function ce() {
        return S === void 0 ? w : ne(u());
      }
      function fe() {
        var ue = u(), ge = Y(ue);
        if (b = arguments, E = this, C = ue, ge) {
          if (S === void 0) return O(C);
          if (M) return clearTimeout(S), S = setTimeout(te, v), D(C);
        }
        return S === void 0 && (S = setTimeout(te, v)), w;
      }
      return fe.cancel = le, fe.flush = ce, fe;
    }
    return debounce_1 = h, debounce_1;
  }
  var throttle_1, hasRequiredThrottle;
  function requireThrottle() {
    if (hasRequiredThrottle) return throttle_1;
    hasRequiredThrottle = 1;
    var i = requireDebounce(), u = requireIsObject(), d = "Expected a function";
    function f(p, m, h) {
      var g = true, v = true;
      if (typeof p != "function") throw new TypeError(d);
      return u(h) && (g = "leading" in h ? !!h.leading : g, v = "trailing" in h ? !!h.trailing : v), i(p, m, {
        leading: g,
        maxWait: m,
        trailing: v
      });
    }
    return throttle_1 = f, throttle_1;
  }
  var throttleExports = requireThrottle();
  const throttle = getDefaultExportFromCjs(throttleExports);
  function _typeof$z(i) {
    "@babel/helpers - typeof";
    return _typeof$z = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$z(i);
  }
  function ownKeys$t(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$t(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$t(Object(d), true).forEach(function(f) {
        _defineProperty$x(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$t(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$x(i, u, d) {
    return u = _toPropertyKey$y(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$y(i) {
    var u = _toPrimitive$y(i, "string");
    return _typeof$z(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$y(i, u) {
    if (_typeof$z(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$z(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _slicedToArray$a(i, u) {
    return _arrayWithHoles$b(i) || _iterableToArrayLimit$a(i, u) || _unsupportedIterableToArray$i(i, u) || _nonIterableRest$b();
  }
  function _nonIterableRest$b() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$i(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$i(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$i(i, u);
    }
  }
  function _arrayLikeToArray$i(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$a(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$b(i) {
    if (Array.isArray(i)) return i;
  }
  var ResponsiveContainer = reactExports.forwardRef(function(i, u) {
    var d = i.aspect, f = i.initialDimension, p = f === void 0 ? {
      width: -1,
      height: -1
    } : f, m = i.width, h = m === void 0 ? "100%" : m, g = i.height, v = g === void 0 ? "100%" : g, A = i.minWidth, b = A === void 0 ? 0 : A, E = i.minHeight, j = i.maxHeight, w = i.children, S = i.debounce, C = S === void 0 ? 0 : S, _ = i.id, R = i.className, M = i.onResize, T = i.style, D = T === void 0 ? {} : T, O = reactExports.useRef(null), q = reactExports.useRef();
    q.current = M, reactExports.useImperativeHandle(u, function() {
      return Object.defineProperty(O.current, "current", {
        get: function() {
          return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), O.current;
        },
        configurable: true
      });
    });
    var Y = reactExports.useState({
      containerWidth: p.width,
      containerHeight: p.height
    }), te = _slicedToArray$a(Y, 2), ne = te[0], le = te[1], ce = reactExports.useCallback(function(ue, ge) {
      le(function(me) {
        var se = Math.round(ue), oe = Math.round(ge);
        return me.containerWidth === se && me.containerHeight === oe ? me : {
          containerWidth: se,
          containerHeight: oe
        };
      });
    }, []);
    reactExports.useEffect(function() {
      var ue = function(xe) {
        var ie, be = xe[0].contentRect, Ae = be.width, ye = be.height;
        ce(Ae, ye), (ie = q.current) === null || ie === void 0 || ie.call(q, Ae, ye);
      };
      C > 0 && (ue = throttle(ue, C, {
        trailing: true,
        leading: false
      }));
      var ge = new ResizeObserver(ue), me = O.current.getBoundingClientRect(), se = me.width, oe = me.height;
      return ce(se, oe), ge.observe(O.current), function() {
        ge.disconnect();
      };
    }, [
      ce,
      C
    ]);
    var fe = reactExports.useMemo(function() {
      var ue = ne.containerWidth, ge = ne.containerHeight;
      if (ue < 0 || ge < 0) return null;
      warn(isPercent(h) || isPercent(v), `The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`, h, v), warn(!d || d > 0, "The aspect(%s) must be greater than zero.", d);
      var me = isPercent(h) ? ue : h, se = isPercent(v) ? ge : v;
      d && d > 0 && (me ? se = me / d : se && (me = se * d), j && se > j && (se = j)), warn(me > 0 || se > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, me, se, h, v, b, E, d);
      var oe = !Array.isArray(w) && getDisplayName(w.type).endsWith("Chart");
      return React.Children.map(w, function(pe) {
        return React.isValidElement(pe) ? reactExports.cloneElement(pe, _objectSpread$t({
          width: me,
          height: se
        }, oe ? {
          style: _objectSpread$t({
            height: "100%",
            width: "100%",
            maxHeight: se,
            maxWidth: me
          }, pe.props.style)
        } : {})) : pe;
      });
    }, [
      d,
      w,
      v,
      j,
      E,
      b,
      ne,
      h
    ]);
    return React.createElement("div", {
      id: _ ? "".concat(_) : void 0,
      className: clsx$1("recharts-responsive-container", R),
      style: _objectSpread$t(_objectSpread$t({}, D), {}, {
        width: h,
        height: v,
        minWidth: b,
        minHeight: E,
        maxHeight: j
      }),
      ref: O
    }, fe);
  }), Cell = function i(u) {
    return null;
  };
  Cell.displayName = "Cell";
  function _typeof$y(i) {
    "@babel/helpers - typeof";
    return _typeof$y = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$y(i);
  }
  function ownKeys$s(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$s(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$s(Object(d), true).forEach(function(f) {
        _defineProperty$w(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$s(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$w(i, u, d) {
    return u = _toPropertyKey$x(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$x(i) {
    var u = _toPrimitive$x(i, "string");
    return _typeof$y(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$x(i, u) {
    if (_typeof$y(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$y(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var stringCache = {
    widthCache: {},
    cacheCount: 0
  }, MAX_CACHE_NUM = 2e3, SPAN_STYLE = {
    position: "absolute",
    top: "-20000px",
    left: 0,
    padding: 0,
    margin: 0,
    border: "none",
    whiteSpace: "pre"
  }, MEASUREMENT_SPAN_ID = "recharts_measurement_span";
  function removeInvalidKeys(i) {
    var u = _objectSpread$s({}, i);
    return Object.keys(u).forEach(function(d) {
      u[d] || delete u[d];
    }), u;
  }
  var getStringSize = function i(u) {
    var d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (u == null || Global.isSsr) return {
      width: 0,
      height: 0
    };
    var f = removeInvalidKeys(d), p = JSON.stringify({
      text: u,
      copyStyle: f
    });
    if (stringCache.widthCache[p]) return stringCache.widthCache[p];
    try {
      var m = document.getElementById(MEASUREMENT_SPAN_ID);
      m || (m = document.createElement("span"), m.setAttribute("id", MEASUREMENT_SPAN_ID), m.setAttribute("aria-hidden", "true"), document.body.appendChild(m));
      var h = _objectSpread$s(_objectSpread$s({}, SPAN_STYLE), f);
      Object.assign(m.style, h), m.textContent = "".concat(u);
      var g = m.getBoundingClientRect(), v = {
        width: g.width,
        height: g.height
      };
      return stringCache.widthCache[p] = v, ++stringCache.cacheCount > MAX_CACHE_NUM && (stringCache.cacheCount = 0, stringCache.widthCache = {}), v;
    } catch {
      return {
        width: 0,
        height: 0
      };
    }
  }, getOffset = function i(u) {
    return {
      top: u.top + window.scrollY - document.documentElement.clientTop,
      left: u.left + window.scrollX - document.documentElement.clientLeft
    };
  };
  function _typeof$x(i) {
    "@babel/helpers - typeof";
    return _typeof$x = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$x(i);
  }
  function _slicedToArray$9(i, u) {
    return _arrayWithHoles$a(i) || _iterableToArrayLimit$9(i, u) || _unsupportedIterableToArray$h(i, u) || _nonIterableRest$a();
  }
  function _nonIterableRest$a() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$h(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$h(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$h(i, u);
    }
  }
  function _arrayLikeToArray$h(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$9(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u === 0) {
          if (Object(d) !== d) return;
          v = false;
        } else for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$a(i) {
    if (Array.isArray(i)) return i;
  }
  function _classCallCheck$e(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$e(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$w(f.key), f);
    }
  }
  function _createClass$e(i, u, d) {
    return u && _defineProperties$e(i.prototype, u), d && _defineProperties$e(i, d), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _toPropertyKey$w(i) {
    var u = _toPrimitive$w(i, "string");
    return _typeof$x(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$w(i, u) {
    if (_typeof$x(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$x(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var MULTIPLY_OR_DIVIDE_REGEX = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, ADD_OR_SUBTRACT_REGEX = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, CSS_LENGTH_UNIT_REGEX = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, NUM_SPLIT_REGEX = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, CONVERSION_RATES = {
    cm: 96 / 2.54,
    mm: 96 / 25.4,
    pt: 96 / 72,
    pc: 96 / 6,
    in: 96,
    Q: 96 / (2.54 * 40),
    px: 1
  }, FIXED_CSS_LENGTH_UNITS = Object.keys(CONVERSION_RATES), STR_NAN = "NaN";
  function convertToPx(i, u) {
    return i * CONVERSION_RATES[u];
  }
  var DecimalCSS = (function() {
    function i(u, d) {
      _classCallCheck$e(this, i), this.num = u, this.unit = d, this.num = u, this.unit = d, Number.isNaN(u) && (this.unit = ""), d !== "" && !CSS_LENGTH_UNIT_REGEX.test(d) && (this.num = NaN, this.unit = ""), FIXED_CSS_LENGTH_UNITS.includes(d) && (this.num = convertToPx(u, d), this.unit = "px");
    }
    return _createClass$e(i, [
      {
        key: "add",
        value: function(d) {
          return this.unit !== d.unit ? new i(NaN, "") : new i(this.num + d.num, this.unit);
        }
      },
      {
        key: "subtract",
        value: function(d) {
          return this.unit !== d.unit ? new i(NaN, "") : new i(this.num - d.num, this.unit);
        }
      },
      {
        key: "multiply",
        value: function(d) {
          return this.unit !== "" && d.unit !== "" && this.unit !== d.unit ? new i(NaN, "") : new i(this.num * d.num, this.unit || d.unit);
        }
      },
      {
        key: "divide",
        value: function(d) {
          return this.unit !== "" && d.unit !== "" && this.unit !== d.unit ? new i(NaN, "") : new i(this.num / d.num, this.unit || d.unit);
        }
      },
      {
        key: "toString",
        value: function() {
          return "".concat(this.num).concat(this.unit);
        }
      },
      {
        key: "isNaN",
        value: function() {
          return Number.isNaN(this.num);
        }
      }
    ], [
      {
        key: "parse",
        value: function(d) {
          var f, p = (f = NUM_SPLIT_REGEX.exec(d)) !== null && f !== void 0 ? f : [], m = _slicedToArray$9(p, 3), h = m[1], g = m[2];
          return new i(parseFloat(h), g ?? "");
        }
      }
    ]);
  })();
  function calculateArithmetic(i) {
    if (i.includes(STR_NAN)) return STR_NAN;
    for (var u = i; u.includes("*") || u.includes("/"); ) {
      var d, f = (d = MULTIPLY_OR_DIVIDE_REGEX.exec(u)) !== null && d !== void 0 ? d : [], p = _slicedToArray$9(f, 4), m = p[1], h = p[2], g = p[3], v = DecimalCSS.parse(m ?? ""), A = DecimalCSS.parse(g ?? ""), b = h === "*" ? v.multiply(A) : v.divide(A);
      if (b.isNaN()) return STR_NAN;
      u = u.replace(MULTIPLY_OR_DIVIDE_REGEX, b.toString());
    }
    for (; u.includes("+") || /.-\d+(?:\.\d+)?/.test(u); ) {
      var E, j = (E = ADD_OR_SUBTRACT_REGEX.exec(u)) !== null && E !== void 0 ? E : [], w = _slicedToArray$9(j, 4), S = w[1], C = w[2], _ = w[3], R = DecimalCSS.parse(S ?? ""), M = DecimalCSS.parse(_ ?? ""), T = C === "+" ? R.add(M) : R.subtract(M);
      if (T.isNaN()) return STR_NAN;
      u = u.replace(ADD_OR_SUBTRACT_REGEX, T.toString());
    }
    return u;
  }
  var PARENTHESES_REGEX = /\(([^()]*)\)/;
  function calculateParentheses(i) {
    for (var u = i; u.includes("("); ) {
      var d = PARENTHESES_REGEX.exec(u), f = _slicedToArray$9(d, 2), p = f[1];
      u = u.replace(PARENTHESES_REGEX, calculateArithmetic(p));
    }
    return u;
  }
  function evaluateExpression(i) {
    var u = i.replace(/\s+/g, "");
    return u = calculateParentheses(u), u = calculateArithmetic(u), u;
  }
  function safeEvaluateExpression(i) {
    try {
      return evaluateExpression(i);
    } catch {
      return STR_NAN;
    }
  }
  function reduceCSSCalc(i) {
    var u = safeEvaluateExpression(i.slice(5, -1));
    return u === STR_NAN ? "" : u;
  }
  var _excluded$e = [
    "x",
    "y",
    "lineHeight",
    "capHeight",
    "scaleToFit",
    "textAnchor",
    "verticalAnchor",
    "fill"
  ], _excluded2$5 = [
    "dx",
    "dy",
    "angle",
    "className",
    "breakAll"
  ];
  function _extends$m() {
    return _extends$m = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$m.apply(this, arguments);
  }
  function _objectWithoutProperties$c(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$d(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$d(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function _slicedToArray$8(i, u) {
    return _arrayWithHoles$9(i) || _iterableToArrayLimit$8(i, u) || _unsupportedIterableToArray$g(i, u) || _nonIterableRest$9();
  }
  function _nonIterableRest$9() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$g(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$g(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$g(i, u);
    }
  }
  function _arrayLikeToArray$g(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$8(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u === 0) {
          if (Object(d) !== d) return;
          v = false;
        } else for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$9(i) {
    if (Array.isArray(i)) return i;
  }
  var BREAKING_SPACES = /[ \f\n\r\t\v\u2028\u2029]+/, calculateWordWidths = function i(u) {
    var d = u.children, f = u.breakAll, p = u.style;
    try {
      var m = [];
      isNil(d) || (f ? m = d.toString().split("") : m = d.toString().split(BREAKING_SPACES));
      var h = m.map(function(v) {
        return {
          word: v,
          width: getStringSize(v, p).width
        };
      }), g = f ? 0 : getStringSize("\xA0", p).width;
      return {
        wordsWithComputedWidth: h,
        spaceWidth: g
      };
    } catch {
      return null;
    }
  }, calculateWordsByLines = function i(u, d, f, p, m) {
    var h = u.maxLines, g = u.children, v = u.style, A = u.breakAll, b = isNumber(h), E = g, j = function() {
      var me = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
      return me.reduce(function(se, oe) {
        var pe = oe.word, xe = oe.width, ie = se[se.length - 1];
        if (ie && (p == null || m || ie.width + xe + f < Number(p))) ie.words.push(pe), ie.width += xe + f;
        else {
          var be = {
            words: [
              pe
            ],
            width: xe
          };
          se.push(be);
        }
        return se;
      }, []);
    }, w = j(d), S = function(me) {
      return me.reduce(function(se, oe) {
        return se.width > oe.width ? se : oe;
      });
    };
    if (!b) return w;
    for (var C = "\u2026", _ = function(me) {
      var se = E.slice(0, me), oe = calculateWordWidths({
        breakAll: A,
        style: v,
        children: se + C
      }).wordsWithComputedWidth, pe = j(oe), xe = pe.length > h || S(pe).width > Number(p);
      return [
        xe,
        pe
      ];
    }, R = 0, M = E.length - 1, T = 0, D; R <= M && T <= E.length - 1; ) {
      var O = Math.floor((R + M) / 2), q = O - 1, Y = _(q), te = _slicedToArray$8(Y, 2), ne = te[0], le = te[1], ce = _(O), fe = _slicedToArray$8(ce, 1), ue = fe[0];
      if (!ne && !ue && (R = O + 1), ne && ue && (M = O - 1), !ne && ue) {
        D = le;
        break;
      }
      T++;
    }
    return D || w;
  }, getWordsWithoutCalculate = function i(u) {
    var d = isNil(u) ? [] : u.toString().split(BREAKING_SPACES);
    return [
      {
        words: d
      }
    ];
  }, getWordsByLines = function i(u) {
    var d = u.width, f = u.scaleToFit, p = u.children, m = u.style, h = u.breakAll, g = u.maxLines;
    if ((d || f) && !Global.isSsr) {
      var v, A, b = calculateWordWidths({
        breakAll: h,
        children: p,
        style: m
      });
      if (b) {
        var E = b.wordsWithComputedWidth, j = b.spaceWidth;
        v = E, A = j;
      } else return getWordsWithoutCalculate(p);
      return calculateWordsByLines({
        breakAll: h,
        children: p,
        maxLines: g,
        style: m
      }, v, A, d, f);
    }
    return getWordsWithoutCalculate(p);
  }, DEFAULT_FILL = "#808080", Text$8 = function i(u) {
    var d = u.x, f = d === void 0 ? 0 : d, p = u.y, m = p === void 0 ? 0 : p, h = u.lineHeight, g = h === void 0 ? "1em" : h, v = u.capHeight, A = v === void 0 ? "0.71em" : v, b = u.scaleToFit, E = b === void 0 ? false : b, j = u.textAnchor, w = j === void 0 ? "start" : j, S = u.verticalAnchor, C = S === void 0 ? "end" : S, _ = u.fill, R = _ === void 0 ? DEFAULT_FILL : _, M = _objectWithoutProperties$c(u, _excluded$e), T = reactExports.useMemo(function() {
      return getWordsByLines({
        breakAll: M.breakAll,
        children: M.children,
        maxLines: M.maxLines,
        scaleToFit: E,
        style: M.style,
        width: M.width
      });
    }, [
      M.breakAll,
      M.children,
      M.maxLines,
      E,
      M.style,
      M.width
    ]), D = M.dx, O = M.dy, q = M.angle, Y = M.className, te = M.breakAll, ne = _objectWithoutProperties$c(M, _excluded2$5);
    if (!isNumOrStr(f) || !isNumOrStr(m)) return null;
    var le = f + (isNumber(D) ? D : 0), ce = m + (isNumber(O) ? O : 0), fe;
    switch (C) {
      case "start":
        fe = reduceCSSCalc("calc(".concat(A, ")"));
        break;
      case "middle":
        fe = reduceCSSCalc("calc(".concat((T.length - 1) / 2, " * -").concat(g, " + (").concat(A, " / 2))"));
        break;
      default:
        fe = reduceCSSCalc("calc(".concat(T.length - 1, " * -").concat(g, ")"));
        break;
    }
    var ue = [];
    if (E) {
      var ge = T[0].width, me = M.width;
      ue.push("scale(".concat((isNumber(me) ? me / ge : 1) / ge, ")"));
    }
    return q && ue.push("rotate(".concat(q, ", ").concat(le, ", ").concat(ce, ")")), ue.length && (ne.transform = ue.join(" ")), React.createElement("text", _extends$m({}, filterProps(ne, true), {
      x: le,
      y: ce,
      className: clsx$1("recharts-text", Y),
      textAnchor: w,
      fill: R.includes("url") ? DEFAULT_FILL : R
    }), T.map(function(se, oe) {
      var pe = se.words.join(te ? "" : " ");
      return React.createElement("tspan", {
        x: le,
        dy: oe === 0 ? fe : g,
        key: "".concat(pe, "-").concat(oe)
      }, pe);
    }));
  };
  function ascending(i, u) {
    return i == null || u == null ? NaN : i < u ? -1 : i > u ? 1 : i >= u ? 0 : NaN;
  }
  function descending(i, u) {
    return i == null || u == null ? NaN : u < i ? -1 : u > i ? 1 : u >= i ? 0 : NaN;
  }
  function bisector(i) {
    let u, d, f;
    i.length !== 2 ? (u = ascending, d = (g, v) => ascending(i(g), v), f = (g, v) => i(g) - v) : (u = i === ascending || i === descending ? i : zero$1, d = i, f = i);
    function p(g, v, A = 0, b = g.length) {
      if (A < b) {
        if (u(v, v) !== 0) return b;
        do {
          const E = A + b >>> 1;
          d(g[E], v) < 0 ? A = E + 1 : b = E;
        } while (A < b);
      }
      return A;
    }
    function m(g, v, A = 0, b = g.length) {
      if (A < b) {
        if (u(v, v) !== 0) return b;
        do {
          const E = A + b >>> 1;
          d(g[E], v) <= 0 ? A = E + 1 : b = E;
        } while (A < b);
      }
      return A;
    }
    function h(g, v, A = 0, b = g.length) {
      const E = p(g, v, A, b - 1);
      return E > A && f(g[E - 1], v) > -f(g[E], v) ? E - 1 : E;
    }
    return {
      left: p,
      center: h,
      right: m
    };
  }
  function zero$1() {
    return 0;
  }
  function number$2(i) {
    return i === null ? NaN : +i;
  }
  function* numbers(i, u) {
    for (let d of i) d != null && (d = +d) >= d && (yield d);
  }
  const ascendingBisect = bisector(ascending), bisectRight = ascendingBisect.right;
  bisector(number$2).center;
  class InternMap extends Map {
    constructor(u, d = keyof) {
      if (super(), Object.defineProperties(this, {
        _intern: {
          value: /* @__PURE__ */ new Map()
        },
        _key: {
          value: d
        }
      }), u != null) for (const [f, p] of u) this.set(f, p);
    }
    get(u) {
      return super.get(intern_get(this, u));
    }
    has(u) {
      return super.has(intern_get(this, u));
    }
    set(u, d) {
      return super.set(intern_set(this, u), d);
    }
    delete(u) {
      return super.delete(intern_delete(this, u));
    }
  }
  function intern_get({ _intern: i, _key: u }, d) {
    const f = u(d);
    return i.has(f) ? i.get(f) : d;
  }
  function intern_set({ _intern: i, _key: u }, d) {
    const f = u(d);
    return i.has(f) ? i.get(f) : (i.set(f, d), d);
  }
  function intern_delete({ _intern: i, _key: u }, d) {
    const f = u(d);
    return i.has(f) && (d = i.get(f), i.delete(f)), d;
  }
  function keyof(i) {
    return i !== null && typeof i == "object" ? i.valueOf() : i;
  }
  function compareDefined(i = ascending) {
    if (i === ascending) return ascendingDefined;
    if (typeof i != "function") throw new TypeError("compare is not a function");
    return (u, d) => {
      const f = i(u, d);
      return f || f === 0 ? f : (i(d, d) === 0) - (i(u, u) === 0);
    };
  }
  function ascendingDefined(i, u) {
    return (i == null || !(i >= i)) - (u == null || !(u >= u)) || (i < u ? -1 : i > u ? 1 : 0);
  }
  const e10 = Math.sqrt(50), e5 = Math.sqrt(10), e2 = Math.sqrt(2);
  function tickSpec(i, u, d) {
    const f = (u - i) / Math.max(0, d), p = Math.floor(Math.log10(f)), m = f / Math.pow(10, p), h = m >= e10 ? 10 : m >= e5 ? 5 : m >= e2 ? 2 : 1;
    let g, v, A;
    return p < 0 ? (A = Math.pow(10, -p) / h, g = Math.round(i * A), v = Math.round(u * A), g / A < i && ++g, v / A > u && --v, A = -A) : (A = Math.pow(10, p) * h, g = Math.round(i / A), v = Math.round(u / A), g * A < i && ++g, v * A > u && --v), v < g && 0.5 <= d && d < 2 ? tickSpec(i, u, d * 2) : [
      g,
      v,
      A
    ];
  }
  function ticks(i, u, d) {
    if (u = +u, i = +i, d = +d, !(d > 0)) return [];
    if (i === u) return [
      i
    ];
    const f = u < i, [p, m, h] = f ? tickSpec(u, i, d) : tickSpec(i, u, d);
    if (!(m >= p)) return [];
    const g = m - p + 1, v = new Array(g);
    if (f) if (h < 0) for (let A = 0; A < g; ++A) v[A] = (m - A) / -h;
    else for (let A = 0; A < g; ++A) v[A] = (m - A) * h;
    else if (h < 0) for (let A = 0; A < g; ++A) v[A] = (p + A) / -h;
    else for (let A = 0; A < g; ++A) v[A] = (p + A) * h;
    return v;
  }
  function tickIncrement(i, u, d) {
    return u = +u, i = +i, d = +d, tickSpec(i, u, d)[2];
  }
  function tickStep(i, u, d) {
    u = +u, i = +i, d = +d;
    const f = u < i, p = f ? tickIncrement(u, i, d) : tickIncrement(i, u, d);
    return (f ? -1 : 1) * (p < 0 ? 1 / -p : p);
  }
  function max$1(i, u) {
    let d;
    for (const f of i) f != null && (d < f || d === void 0 && f >= f) && (d = f);
    return d;
  }
  function min$1(i, u) {
    let d;
    for (const f of i) f != null && (d > f || d === void 0 && f >= f) && (d = f);
    return d;
  }
  function quickselect(i, u, d = 0, f = 1 / 0, p) {
    if (u = Math.floor(u), d = Math.floor(Math.max(0, d)), f = Math.floor(Math.min(i.length - 1, f)), !(d <= u && u <= f)) return i;
    for (p = p === void 0 ? ascendingDefined : compareDefined(p); f > d; ) {
      if (f - d > 600) {
        const v = f - d + 1, A = u - d + 1, b = Math.log(v), E = 0.5 * Math.exp(2 * b / 3), j = 0.5 * Math.sqrt(b * E * (v - E) / v) * (A - v / 2 < 0 ? -1 : 1), w = Math.max(d, Math.floor(u - A * E / v + j)), S = Math.min(f, Math.floor(u + (v - A) * E / v + j));
        quickselect(i, u, w, S, p);
      }
      const m = i[u];
      let h = d, g = f;
      for (swap(i, d, u), p(i[f], m) > 0 && swap(i, d, f); h < g; ) {
        for (swap(i, h, g), ++h, --g; p(i[h], m) < 0; ) ++h;
        for (; p(i[g], m) > 0; ) --g;
      }
      p(i[d], m) === 0 ? swap(i, d, g) : (++g, swap(i, g, f)), g <= u && (d = g + 1), u <= g && (f = g - 1);
    }
    return i;
  }
  function swap(i, u, d) {
    const f = i[u];
    i[u] = i[d], i[d] = f;
  }
  function quantile$1(i, u, d) {
    if (i = Float64Array.from(numbers(i)), !(!(f = i.length) || isNaN(u = +u))) {
      if (u <= 0 || f < 2) return min$1(i);
      if (u >= 1) return max$1(i);
      var f, p = (f - 1) * u, m = Math.floor(p), h = max$1(quickselect(i, m).subarray(0, m + 1)), g = min$1(i.subarray(m + 1));
      return h + (g - h) * (p - m);
    }
  }
  function quantileSorted(i, u, d = number$2) {
    if (!(!(f = i.length) || isNaN(u = +u))) {
      if (u <= 0 || f < 2) return +d(i[0], 0, i);
      if (u >= 1) return +d(i[f - 1], f - 1, i);
      var f, p = (f - 1) * u, m = Math.floor(p), h = +d(i[m], m, i), g = +d(i[m + 1], m + 1, i);
      return h + (g - h) * (p - m);
    }
  }
  function range$2(i, u, d) {
    i = +i, u = +u, d = (p = arguments.length) < 2 ? (u = i, i = 0, 1) : p < 3 ? 1 : +d;
    for (var f = -1, p = Math.max(0, Math.ceil((u - i) / d)) | 0, m = new Array(p); ++f < p; ) m[f] = i + f * d;
    return m;
  }
  function initRange(i, u) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(i);
        break;
      default:
        this.range(u).domain(i);
        break;
    }
    return this;
  }
  function initInterpolator(i, u) {
    switch (arguments.length) {
      case 0:
        break;
      case 1: {
        typeof i == "function" ? this.interpolator(i) : this.range(i);
        break;
      }
      default: {
        this.domain(i), typeof u == "function" ? this.interpolator(u) : this.range(u);
        break;
      }
    }
    return this;
  }
  const implicit = Symbol("implicit");
  function ordinal() {
    var i = new InternMap(), u = [], d = [], f = implicit;
    function p(m) {
      let h = i.get(m);
      if (h === void 0) {
        if (f !== implicit) return f;
        i.set(m, h = u.push(m) - 1);
      }
      return d[h % d.length];
    }
    return p.domain = function(m) {
      if (!arguments.length) return u.slice();
      u = [], i = new InternMap();
      for (const h of m) i.has(h) || i.set(h, u.push(h) - 1);
      return p;
    }, p.range = function(m) {
      return arguments.length ? (d = Array.from(m), p) : d.slice();
    }, p.unknown = function(m) {
      return arguments.length ? (f = m, p) : f;
    }, p.copy = function() {
      return ordinal(u, d).unknown(f);
    }, initRange.apply(p, arguments), p;
  }
  function band() {
    var i = ordinal().unknown(void 0), u = i.domain, d = i.range, f = 0, p = 1, m, h, g = false, v = 0, A = 0, b = 0.5;
    delete i.unknown;
    function E() {
      var j = u().length, w = p < f, S = w ? p : f, C = w ? f : p;
      m = (C - S) / Math.max(1, j - v + A * 2), g && (m = Math.floor(m)), S += (C - S - m * (j - v)) * b, h = m * (1 - v), g && (S = Math.round(S), h = Math.round(h));
      var _ = range$2(j).map(function(R) {
        return S + m * R;
      });
      return d(w ? _.reverse() : _);
    }
    return i.domain = function(j) {
      return arguments.length ? (u(j), E()) : u();
    }, i.range = function(j) {
      return arguments.length ? ([f, p] = j, f = +f, p = +p, E()) : [
        f,
        p
      ];
    }, i.rangeRound = function(j) {
      return [f, p] = j, f = +f, p = +p, g = true, E();
    }, i.bandwidth = function() {
      return h;
    }, i.step = function() {
      return m;
    }, i.round = function(j) {
      return arguments.length ? (g = !!j, E()) : g;
    }, i.padding = function(j) {
      return arguments.length ? (v = Math.min(1, A = +j), E()) : v;
    }, i.paddingInner = function(j) {
      return arguments.length ? (v = Math.min(1, j), E()) : v;
    }, i.paddingOuter = function(j) {
      return arguments.length ? (A = +j, E()) : A;
    }, i.align = function(j) {
      return arguments.length ? (b = Math.max(0, Math.min(1, j)), E()) : b;
    }, i.copy = function() {
      return band(u(), [
        f,
        p
      ]).round(g).paddingInner(v).paddingOuter(A).align(b);
    }, initRange.apply(E(), arguments);
  }
  function pointish(i) {
    var u = i.copy;
    return i.padding = i.paddingOuter, delete i.paddingInner, delete i.paddingOuter, i.copy = function() {
      return pointish(u());
    }, i;
  }
  function point() {
    return pointish(band.apply(null, arguments).paddingInner(1));
  }
  function define(i, u, d) {
    i.prototype = u.prototype = d, d.constructor = i;
  }
  function extend(i, u) {
    var d = Object.create(i.prototype);
    for (var f in u) d[f] = u[f];
    return d;
  }
  function Color() {
  }
  var darker = 0.7, brighter = 1 / darker, reI = "\\s*([+-]?\\d+)\\s*", reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", reHex = /^#([0-9a-f]{3,8})$/, reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`), reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`), reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`), reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`), reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`), reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`), named = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
  };
  define(Color, color, {
    copy(i) {
      return Object.assign(new this.constructor(), this, i);
    },
    displayable() {
      return this.rgb().displayable();
    },
    hex: color_formatHex,
    formatHex: color_formatHex,
    formatHex8: color_formatHex8,
    formatHsl: color_formatHsl,
    formatRgb: color_formatRgb,
    toString: color_formatRgb
  });
  function color_formatHex() {
    return this.rgb().formatHex();
  }
  function color_formatHex8() {
    return this.rgb().formatHex8();
  }
  function color_formatHsl() {
    return hslConvert(this).formatHsl();
  }
  function color_formatRgb() {
    return this.rgb().formatRgb();
  }
  function color(i) {
    var u, d;
    return i = (i + "").trim().toLowerCase(), (u = reHex.exec(i)) ? (d = u[1].length, u = parseInt(u[1], 16), d === 6 ? rgbn(u) : d === 3 ? new Rgb(u >> 8 & 15 | u >> 4 & 240, u >> 4 & 15 | u & 240, (u & 15) << 4 | u & 15, 1) : d === 8 ? rgba(u >> 24 & 255, u >> 16 & 255, u >> 8 & 255, (u & 255) / 255) : d === 4 ? rgba(u >> 12 & 15 | u >> 8 & 240, u >> 8 & 15 | u >> 4 & 240, u >> 4 & 15 | u & 240, ((u & 15) << 4 | u & 15) / 255) : null) : (u = reRgbInteger.exec(i)) ? new Rgb(u[1], u[2], u[3], 1) : (u = reRgbPercent.exec(i)) ? new Rgb(u[1] * 255 / 100, u[2] * 255 / 100, u[3] * 255 / 100, 1) : (u = reRgbaInteger.exec(i)) ? rgba(u[1], u[2], u[3], u[4]) : (u = reRgbaPercent.exec(i)) ? rgba(u[1] * 255 / 100, u[2] * 255 / 100, u[3] * 255 / 100, u[4]) : (u = reHslPercent.exec(i)) ? hsla(u[1], u[2] / 100, u[3] / 100, 1) : (u = reHslaPercent.exec(i)) ? hsla(u[1], u[2] / 100, u[3] / 100, u[4]) : named.hasOwnProperty(i) ? rgbn(named[i]) : i === "transparent" ? new Rgb(NaN, NaN, NaN, 0) : null;
  }
  function rgbn(i) {
    return new Rgb(i >> 16 & 255, i >> 8 & 255, i & 255, 1);
  }
  function rgba(i, u, d, f) {
    return f <= 0 && (i = u = d = NaN), new Rgb(i, u, d, f);
  }
  function rgbConvert(i) {
    return i instanceof Color || (i = color(i)), i ? (i = i.rgb(), new Rgb(i.r, i.g, i.b, i.opacity)) : new Rgb();
  }
  function rgb$1(i, u, d, f) {
    return arguments.length === 1 ? rgbConvert(i) : new Rgb(i, u, d, f ?? 1);
  }
  function Rgb(i, u, d, f) {
    this.r = +i, this.g = +u, this.b = +d, this.opacity = +f;
  }
  define(Rgb, rgb$1, extend(Color, {
    brighter(i) {
      return i = i == null ? brighter : Math.pow(brighter, i), new Rgb(this.r * i, this.g * i, this.b * i, this.opacity);
    },
    darker(i) {
      return i = i == null ? darker : Math.pow(darker, i), new Rgb(this.r * i, this.g * i, this.b * i, this.opacity);
    },
    rgb() {
      return this;
    },
    clamp() {
      return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
    },
    displayable() {
      return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
    },
    hex: rgb_formatHex,
    formatHex: rgb_formatHex,
    formatHex8: rgb_formatHex8,
    formatRgb: rgb_formatRgb,
    toString: rgb_formatRgb
  }));
  function rgb_formatHex() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
  }
  function rgb_formatHex8() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function rgb_formatRgb() {
    const i = clampa(this.opacity);
    return `${i === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${i === 1 ? ")" : `, ${i})`}`;
  }
  function clampa(i) {
    return isNaN(i) ? 1 : Math.max(0, Math.min(1, i));
  }
  function clampi(i) {
    return Math.max(0, Math.min(255, Math.round(i) || 0));
  }
  function hex(i) {
    return i = clampi(i), (i < 16 ? "0" : "") + i.toString(16);
  }
  function hsla(i, u, d, f) {
    return f <= 0 ? i = u = d = NaN : d <= 0 || d >= 1 ? i = u = NaN : u <= 0 && (i = NaN), new Hsl(i, u, d, f);
  }
  function hslConvert(i) {
    if (i instanceof Hsl) return new Hsl(i.h, i.s, i.l, i.opacity);
    if (i instanceof Color || (i = color(i)), !i) return new Hsl();
    if (i instanceof Hsl) return i;
    i = i.rgb();
    var u = i.r / 255, d = i.g / 255, f = i.b / 255, p = Math.min(u, d, f), m = Math.max(u, d, f), h = NaN, g = m - p, v = (m + p) / 2;
    return g ? (u === m ? h = (d - f) / g + (d < f) * 6 : d === m ? h = (f - u) / g + 2 : h = (u - d) / g + 4, g /= v < 0.5 ? m + p : 2 - m - p, h *= 60) : g = v > 0 && v < 1 ? 0 : h, new Hsl(h, g, v, i.opacity);
  }
  function hsl(i, u, d, f) {
    return arguments.length === 1 ? hslConvert(i) : new Hsl(i, u, d, f ?? 1);
  }
  function Hsl(i, u, d, f) {
    this.h = +i, this.s = +u, this.l = +d, this.opacity = +f;
  }
  define(Hsl, hsl, extend(Color, {
    brighter(i) {
      return i = i == null ? brighter : Math.pow(brighter, i), new Hsl(this.h, this.s, this.l * i, this.opacity);
    },
    darker(i) {
      return i = i == null ? darker : Math.pow(darker, i), new Hsl(this.h, this.s, this.l * i, this.opacity);
    },
    rgb() {
      var i = this.h % 360 + (this.h < 0) * 360, u = isNaN(i) || isNaN(this.s) ? 0 : this.s, d = this.l, f = d + (d < 0.5 ? d : 1 - d) * u, p = 2 * d - f;
      return new Rgb(hsl2rgb(i >= 240 ? i - 240 : i + 120, p, f), hsl2rgb(i, p, f), hsl2rgb(i < 120 ? i + 240 : i - 120, p, f), this.opacity);
    },
    clamp() {
      return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
    },
    displayable() {
      return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
    },
    formatHsl() {
      const i = clampa(this.opacity);
      return `${i === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${i === 1 ? ")" : `, ${i})`}`;
    }
  }));
  function clamph(i) {
    return i = (i || 0) % 360, i < 0 ? i + 360 : i;
  }
  function clampt(i) {
    return Math.max(0, Math.min(1, i || 0));
  }
  function hsl2rgb(i, u, d) {
    return (i < 60 ? u + (d - u) * i / 60 : i < 180 ? d : i < 240 ? u + (d - u) * (240 - i) / 60 : u) * 255;
  }
  const constant = (i) => () => i;
  function linear$1(i, u) {
    return function(d) {
      return i + d * u;
    };
  }
  function exponential(i, u, d) {
    return i = Math.pow(i, d), u = Math.pow(u, d) - i, d = 1 / d, function(f) {
      return Math.pow(i + f * u, d);
    };
  }
  function gamma(i) {
    return (i = +i) == 1 ? nogamma : function(u, d) {
      return d - u ? exponential(u, d, i) : constant(isNaN(u) ? d : u);
    };
  }
  function nogamma(i, u) {
    var d = u - i;
    return d ? linear$1(i, d) : constant(isNaN(i) ? u : i);
  }
  const rgb = (function i(u) {
    var d = gamma(u);
    function f(p, m) {
      var h = d((p = rgb$1(p)).r, (m = rgb$1(m)).r), g = d(p.g, m.g), v = d(p.b, m.b), A = nogamma(p.opacity, m.opacity);
      return function(b) {
        return p.r = h(b), p.g = g(b), p.b = v(b), p.opacity = A(b), p + "";
      };
    }
    return f.gamma = i, f;
  })(1);
  function numberArray(i, u) {
    u || (u = []);
    var d = i ? Math.min(u.length, i.length) : 0, f = u.slice(), p;
    return function(m) {
      for (p = 0; p < d; ++p) f[p] = i[p] * (1 - m) + u[p] * m;
      return f;
    };
  }
  function isNumberArray(i) {
    return ArrayBuffer.isView(i) && !(i instanceof DataView);
  }
  function genericArray(i, u) {
    var d = u ? u.length : 0, f = i ? Math.min(d, i.length) : 0, p = new Array(f), m = new Array(d), h;
    for (h = 0; h < f; ++h) p[h] = interpolate(i[h], u[h]);
    for (; h < d; ++h) m[h] = u[h];
    return function(g) {
      for (h = 0; h < f; ++h) m[h] = p[h](g);
      return m;
    };
  }
  function date$1(i, u) {
    var d = /* @__PURE__ */ new Date();
    return i = +i, u = +u, function(f) {
      return d.setTime(i * (1 - f) + u * f), d;
    };
  }
  function interpolateNumber$1(i, u) {
    return i = +i, u = +u, function(d) {
      return i * (1 - d) + u * d;
    };
  }
  function object(i, u) {
    var d = {}, f = {}, p;
    (i === null || typeof i != "object") && (i = {}), (u === null || typeof u != "object") && (u = {});
    for (p in u) p in i ? d[p] = interpolate(i[p], u[p]) : f[p] = u[p];
    return function(m) {
      for (p in d) f[p] = d[p](m);
      return f;
    };
  }
  var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, reB = new RegExp(reA.source, "g");
  function zero(i) {
    return function() {
      return i;
    };
  }
  function one(i) {
    return function(u) {
      return i(u) + "";
    };
  }
  function string(i, u) {
    var d = reA.lastIndex = reB.lastIndex = 0, f, p, m, h = -1, g = [], v = [];
    for (i = i + "", u = u + ""; (f = reA.exec(i)) && (p = reB.exec(u)); ) (m = p.index) > d && (m = u.slice(d, m), g[h] ? g[h] += m : g[++h] = m), (f = f[0]) === (p = p[0]) ? g[h] ? g[h] += p : g[++h] = p : (g[++h] = null, v.push({
      i: h,
      x: interpolateNumber$1(f, p)
    })), d = reB.lastIndex;
    return d < u.length && (m = u.slice(d), g[h] ? g[h] += m : g[++h] = m), g.length < 2 ? v[0] ? one(v[0].x) : zero(u) : (u = v.length, function(A) {
      for (var b = 0, E; b < u; ++b) g[(E = v[b]).i] = E.x(A);
      return g.join("");
    });
  }
  function interpolate(i, u) {
    var d = typeof u, f;
    return u == null || d === "boolean" ? constant(u) : (d === "number" ? interpolateNumber$1 : d === "string" ? (f = color(u)) ? (u = f, rgb) : string : u instanceof color ? rgb : u instanceof Date ? date$1 : isNumberArray(u) ? numberArray : Array.isArray(u) ? genericArray : typeof u.valueOf != "function" && typeof u.toString != "function" || isNaN(u) ? object : interpolateNumber$1)(i, u);
  }
  function interpolateRound(i, u) {
    return i = +i, u = +u, function(d) {
      return Math.round(i * (1 - d) + u * d);
    };
  }
  function piecewise(i, u) {
    u === void 0 && (u = i, i = interpolate);
    for (var d = 0, f = u.length - 1, p = u[0], m = new Array(f < 0 ? 0 : f); d < f; ) m[d] = i(p, p = u[++d]);
    return function(h) {
      var g = Math.max(0, Math.min(f - 1, Math.floor(h *= f)));
      return m[g](h - g);
    };
  }
  function constants(i) {
    return function() {
      return i;
    };
  }
  function number$1(i) {
    return +i;
  }
  var unit = [
    0,
    1
  ];
  function identity$4(i) {
    return i;
  }
  function normalize(i, u) {
    return (u -= i = +i) ? function(d) {
      return (d - i) / u;
    } : constants(isNaN(u) ? NaN : 0.5);
  }
  function clamper(i, u) {
    var d;
    return i > u && (d = i, i = u, u = d), function(f) {
      return Math.max(i, Math.min(u, f));
    };
  }
  function bimap(i, u, d) {
    var f = i[0], p = i[1], m = u[0], h = u[1];
    return p < f ? (f = normalize(p, f), m = d(h, m)) : (f = normalize(f, p), m = d(m, h)), function(g) {
      return m(f(g));
    };
  }
  function polymap(i, u, d) {
    var f = Math.min(i.length, u.length) - 1, p = new Array(f), m = new Array(f), h = -1;
    for (i[f] < i[0] && (i = i.slice().reverse(), u = u.slice().reverse()); ++h < f; ) p[h] = normalize(i[h], i[h + 1]), m[h] = d(u[h], u[h + 1]);
    return function(g) {
      var v = bisectRight(i, g, 1, f) - 1;
      return m[v](p[v](g));
    };
  }
  function copy$1(i, u) {
    return u.domain(i.domain()).range(i.range()).interpolate(i.interpolate()).clamp(i.clamp()).unknown(i.unknown());
  }
  function transformer$2() {
    var i = unit, u = unit, d = interpolate, f, p, m, h = identity$4, g, v, A;
    function b() {
      var j = Math.min(i.length, u.length);
      return h !== identity$4 && (h = clamper(i[0], i[j - 1])), g = j > 2 ? polymap : bimap, v = A = null, E;
    }
    function E(j) {
      return j == null || isNaN(j = +j) ? m : (v || (v = g(i.map(f), u, d)))(f(h(j)));
    }
    return E.invert = function(j) {
      return h(p((A || (A = g(u, i.map(f), interpolateNumber$1)))(j)));
    }, E.domain = function(j) {
      return arguments.length ? (i = Array.from(j, number$1), b()) : i.slice();
    }, E.range = function(j) {
      return arguments.length ? (u = Array.from(j), b()) : u.slice();
    }, E.rangeRound = function(j) {
      return u = Array.from(j), d = interpolateRound, b();
    }, E.clamp = function(j) {
      return arguments.length ? (h = j ? true : identity$4, b()) : h !== identity$4;
    }, E.interpolate = function(j) {
      return arguments.length ? (d = j, b()) : d;
    }, E.unknown = function(j) {
      return arguments.length ? (m = j, E) : m;
    }, function(j, w) {
      return f = j, p = w, b();
    };
  }
  function continuous() {
    return transformer$2()(identity$4, identity$4);
  }
  function formatDecimal(i) {
    return Math.abs(i = Math.round(i)) >= 1e21 ? i.toLocaleString("en").replace(/,/g, "") : i.toString(10);
  }
  function formatDecimalParts(i, u) {
    if ((d = (i = u ? i.toExponential(u - 1) : i.toExponential()).indexOf("e")) < 0) return null;
    var d, f = i.slice(0, d);
    return [
      f.length > 1 ? f[0] + f.slice(2) : f,
      +i.slice(d + 1)
    ];
  }
  function exponent(i) {
    return i = formatDecimalParts(Math.abs(i)), i ? i[1] : NaN;
  }
  function formatGroup(i, u) {
    return function(d, f) {
      for (var p = d.length, m = [], h = 0, g = i[0], v = 0; p > 0 && g > 0 && (v + g + 1 > f && (g = Math.max(1, f - v)), m.push(d.substring(p -= g, p + g)), !((v += g + 1) > f)); ) g = i[h = (h + 1) % i.length];
      return m.reverse().join(u);
    };
  }
  function formatNumerals(i) {
    return function(u) {
      return u.replace(/[0-9]/g, function(d) {
        return i[+d];
      });
    };
  }
  var re = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function formatSpecifier(i) {
    if (!(u = re.exec(i))) throw new Error("invalid format: " + i);
    var u;
    return new FormatSpecifier({
      fill: u[1],
      align: u[2],
      sign: u[3],
      symbol: u[4],
      zero: u[5],
      width: u[6],
      comma: u[7],
      precision: u[8] && u[8].slice(1),
      trim: u[9],
      type: u[10]
    });
  }
  formatSpecifier.prototype = FormatSpecifier.prototype;
  function FormatSpecifier(i) {
    this.fill = i.fill === void 0 ? " " : i.fill + "", this.align = i.align === void 0 ? ">" : i.align + "", this.sign = i.sign === void 0 ? "-" : i.sign + "", this.symbol = i.symbol === void 0 ? "" : i.symbol + "", this.zero = !!i.zero, this.width = i.width === void 0 ? void 0 : +i.width, this.comma = !!i.comma, this.precision = i.precision === void 0 ? void 0 : +i.precision, this.trim = !!i.trim, this.type = i.type === void 0 ? "" : i.type + "";
  }
  FormatSpecifier.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
  };
  function formatTrim(i) {
    e: for (var u = i.length, d = 1, f = -1, p; d < u; ++d) switch (i[d]) {
      case ".":
        f = p = d;
        break;
      case "0":
        f === 0 && (f = d), p = d;
        break;
      default:
        if (!+i[d]) break e;
        f > 0 && (f = 0);
        break;
    }
    return f > 0 ? i.slice(0, f) + i.slice(p + 1) : i;
  }
  var prefixExponent;
  function formatPrefixAuto(i, u) {
    var d = formatDecimalParts(i, u);
    if (!d) return i + "";
    var f = d[0], p = d[1], m = p - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(p / 3))) * 3) + 1, h = f.length;
    return m === h ? f : m > h ? f + new Array(m - h + 1).join("0") : m > 0 ? f.slice(0, m) + "." + f.slice(m) : "0." + new Array(1 - m).join("0") + formatDecimalParts(i, Math.max(0, u + m - 1))[0];
  }
  function formatRounded(i, u) {
    var d = formatDecimalParts(i, u);
    if (!d) return i + "";
    var f = d[0], p = d[1];
    return p < 0 ? "0." + new Array(-p).join("0") + f : f.length > p + 1 ? f.slice(0, p + 1) + "." + f.slice(p + 1) : f + new Array(p - f.length + 2).join("0");
  }
  const formatTypes = {
    "%": (i, u) => (i * 100).toFixed(u),
    b: (i) => Math.round(i).toString(2),
    c: (i) => i + "",
    d: formatDecimal,
    e: (i, u) => i.toExponential(u),
    f: (i, u) => i.toFixed(u),
    g: (i, u) => i.toPrecision(u),
    o: (i) => Math.round(i).toString(8),
    p: (i, u) => formatRounded(i * 100, u),
    r: formatRounded,
    s: formatPrefixAuto,
    X: (i) => Math.round(i).toString(16).toUpperCase(),
    x: (i) => Math.round(i).toString(16)
  };
  function identity$3(i) {
    return i;
  }
  var map$1 = Array.prototype.map, prefixes = [
    "y",
    "z",
    "a",
    "f",
    "p",
    "n",
    "\xB5",
    "m",
    "",
    "k",
    "M",
    "G",
    "T",
    "P",
    "E",
    "Z",
    "Y"
  ];
  function formatLocale$1(i) {
    var u = i.grouping === void 0 || i.thousands === void 0 ? identity$3 : formatGroup(map$1.call(i.grouping, Number), i.thousands + ""), d = i.currency === void 0 ? "" : i.currency[0] + "", f = i.currency === void 0 ? "" : i.currency[1] + "", p = i.decimal === void 0 ? "." : i.decimal + "", m = i.numerals === void 0 ? identity$3 : formatNumerals(map$1.call(i.numerals, String)), h = i.percent === void 0 ? "%" : i.percent + "", g = i.minus === void 0 ? "\u2212" : i.minus + "", v = i.nan === void 0 ? "NaN" : i.nan + "";
    function A(E) {
      E = formatSpecifier(E);
      var j = E.fill, w = E.align, S = E.sign, C = E.symbol, _ = E.zero, R = E.width, M = E.comma, T = E.precision, D = E.trim, O = E.type;
      O === "n" ? (M = true, O = "g") : formatTypes[O] || (T === void 0 && (T = 12), D = true, O = "g"), (_ || j === "0" && w === "=") && (_ = true, j = "0", w = "=");
      var q = C === "$" ? d : C === "#" && /[boxX]/.test(O) ? "0" + O.toLowerCase() : "", Y = C === "$" ? f : /[%p]/.test(O) ? h : "", te = formatTypes[O], ne = /[defgprs%]/.test(O);
      T = T === void 0 ? 6 : /[gprs]/.test(O) ? Math.max(1, Math.min(21, T)) : Math.max(0, Math.min(20, T));
      function le(ce) {
        var fe = q, ue = Y, ge, me, se;
        if (O === "c") ue = te(ce) + ue, ce = "";
        else {
          ce = +ce;
          var oe = ce < 0 || 1 / ce < 0;
          if (ce = isNaN(ce) ? v : te(Math.abs(ce), T), D && (ce = formatTrim(ce)), oe && +ce == 0 && S !== "+" && (oe = false), fe = (oe ? S === "(" ? S : g : S === "-" || S === "(" ? "" : S) + fe, ue = (O === "s" ? prefixes[8 + prefixExponent / 3] : "") + ue + (oe && S === "(" ? ")" : ""), ne) {
            for (ge = -1, me = ce.length; ++ge < me; ) if (se = ce.charCodeAt(ge), 48 > se || se > 57) {
              ue = (se === 46 ? p + ce.slice(ge + 1) : ce.slice(ge)) + ue, ce = ce.slice(0, ge);
              break;
            }
          }
        }
        M && !_ && (ce = u(ce, 1 / 0));
        var pe = fe.length + ce.length + ue.length, xe = pe < R ? new Array(R - pe + 1).join(j) : "";
        switch (M && _ && (ce = u(xe + ce, xe.length ? R - ue.length : 1 / 0), xe = ""), w) {
          case "<":
            ce = fe + ce + ue + xe;
            break;
          case "=":
            ce = fe + xe + ce + ue;
            break;
          case "^":
            ce = xe.slice(0, pe = xe.length >> 1) + fe + ce + ue + xe.slice(pe);
            break;
          default:
            ce = xe + fe + ce + ue;
            break;
        }
        return m(ce);
      }
      return le.toString = function() {
        return E + "";
      }, le;
    }
    function b(E, j) {
      var w = A((E = formatSpecifier(E), E.type = "f", E)), S = Math.max(-8, Math.min(8, Math.floor(exponent(j) / 3))) * 3, C = Math.pow(10, -S), _ = prefixes[8 + S / 3];
      return function(R) {
        return w(C * R) + _;
      };
    }
    return {
      format: A,
      formatPrefix: b
    };
  }
  var locale$1, format, formatPrefix;
  defaultLocale$1({
    thousands: ",",
    grouping: [
      3
    ],
    currency: [
      "$",
      ""
    ]
  });
  function defaultLocale$1(i) {
    return locale$1 = formatLocale$1(i), format = locale$1.format, formatPrefix = locale$1.formatPrefix, locale$1;
  }
  function precisionFixed(i) {
    return Math.max(0, -exponent(Math.abs(i)));
  }
  function precisionPrefix(i, u) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent(u) / 3))) * 3 - exponent(Math.abs(i)));
  }
  function precisionRound(i, u) {
    return i = Math.abs(i), u = Math.abs(u) - i, Math.max(0, exponent(u) - exponent(i)) + 1;
  }
  function tickFormat(i, u, d, f) {
    var p = tickStep(i, u, d), m;
    switch (f = formatSpecifier(f ?? ",f"), f.type) {
      case "s": {
        var h = Math.max(Math.abs(i), Math.abs(u));
        return f.precision == null && !isNaN(m = precisionPrefix(p, h)) && (f.precision = m), formatPrefix(f, h);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        f.precision == null && !isNaN(m = precisionRound(p, Math.max(Math.abs(i), Math.abs(u)))) && (f.precision = m - (f.type === "e"));
        break;
      }
      case "f":
      case "%": {
        f.precision == null && !isNaN(m = precisionFixed(p)) && (f.precision = m - (f.type === "%") * 2);
        break;
      }
    }
    return format(f);
  }
  function linearish(i) {
    var u = i.domain;
    return i.ticks = function(d) {
      var f = u();
      return ticks(f[0], f[f.length - 1], d ?? 10);
    }, i.tickFormat = function(d, f) {
      var p = u();
      return tickFormat(p[0], p[p.length - 1], d ?? 10, f);
    }, i.nice = function(d) {
      d == null && (d = 10);
      var f = u(), p = 0, m = f.length - 1, h = f[p], g = f[m], v, A, b = 10;
      for (g < h && (A = h, h = g, g = A, A = p, p = m, m = A); b-- > 0; ) {
        if (A = tickIncrement(h, g, d), A === v) return f[p] = h, f[m] = g, u(f);
        if (A > 0) h = Math.floor(h / A) * A, g = Math.ceil(g / A) * A;
        else if (A < 0) h = Math.ceil(h * A) / A, g = Math.floor(g * A) / A;
        else break;
        v = A;
      }
      return i;
    }, i;
  }
  function linear() {
    var i = continuous();
    return i.copy = function() {
      return copy$1(i, linear());
    }, initRange.apply(i, arguments), linearish(i);
  }
  function identity$2(i) {
    var u;
    function d(f) {
      return f == null || isNaN(f = +f) ? u : f;
    }
    return d.invert = d, d.domain = d.range = function(f) {
      return arguments.length ? (i = Array.from(f, number$1), d) : i.slice();
    }, d.unknown = function(f) {
      return arguments.length ? (u = f, d) : u;
    }, d.copy = function() {
      return identity$2(i).unknown(u);
    }, i = arguments.length ? Array.from(i, number$1) : [
      0,
      1
    ], linearish(d);
  }
  function nice(i, u) {
    i = i.slice();
    var d = 0, f = i.length - 1, p = i[d], m = i[f], h;
    return m < p && (h = d, d = f, f = h, h = p, p = m, m = h), i[d] = u.floor(p), i[f] = u.ceil(m), i;
  }
  function transformLog(i) {
    return Math.log(i);
  }
  function transformExp(i) {
    return Math.exp(i);
  }
  function transformLogn(i) {
    return -Math.log(-i);
  }
  function transformExpn(i) {
    return -Math.exp(-i);
  }
  function pow10(i) {
    return isFinite(i) ? +("1e" + i) : i < 0 ? 0 : i;
  }
  function powp(i) {
    return i === 10 ? pow10 : i === Math.E ? Math.exp : (u) => Math.pow(i, u);
  }
  function logp(i) {
    return i === Math.E ? Math.log : i === 10 && Math.log10 || i === 2 && Math.log2 || (i = Math.log(i), (u) => Math.log(u) / i);
  }
  function reflect(i) {
    return (u, d) => -i(-u, d);
  }
  function loggish(i) {
    const u = i(transformLog, transformExp), d = u.domain;
    let f = 10, p, m;
    function h() {
      return p = logp(f), m = powp(f), d()[0] < 0 ? (p = reflect(p), m = reflect(m), i(transformLogn, transformExpn)) : i(transformLog, transformExp), u;
    }
    return u.base = function(g) {
      return arguments.length ? (f = +g, h()) : f;
    }, u.domain = function(g) {
      return arguments.length ? (d(g), h()) : d();
    }, u.ticks = (g) => {
      const v = d();
      let A = v[0], b = v[v.length - 1];
      const E = b < A;
      E && ([A, b] = [
        b,
        A
      ]);
      let j = p(A), w = p(b), S, C;
      const _ = g == null ? 10 : +g;
      let R = [];
      if (!(f % 1) && w - j < _) {
        if (j = Math.floor(j), w = Math.ceil(w), A > 0) {
          for (; j <= w; ++j) for (S = 1; S < f; ++S) if (C = j < 0 ? S / m(-j) : S * m(j), !(C < A)) {
            if (C > b) break;
            R.push(C);
          }
        } else for (; j <= w; ++j) for (S = f - 1; S >= 1; --S) if (C = j > 0 ? S / m(-j) : S * m(j), !(C < A)) {
          if (C > b) break;
          R.push(C);
        }
        R.length * 2 < _ && (R = ticks(A, b, _));
      } else R = ticks(j, w, Math.min(w - j, _)).map(m);
      return E ? R.reverse() : R;
    }, u.tickFormat = (g, v) => {
      if (g == null && (g = 10), v == null && (v = f === 10 ? "s" : ","), typeof v != "function" && (!(f % 1) && (v = formatSpecifier(v)).precision == null && (v.trim = true), v = format(v)), g === 1 / 0) return v;
      const A = Math.max(1, f * g / u.ticks().length);
      return (b) => {
        let E = b / m(Math.round(p(b)));
        return E * f < f - 0.5 && (E *= f), E <= A ? v(b) : "";
      };
    }, u.nice = () => d(nice(d(), {
      floor: (g) => m(Math.floor(p(g))),
      ceil: (g) => m(Math.ceil(p(g)))
    })), u;
  }
  function log$1() {
    const i = loggish(transformer$2()).domain([
      1,
      10
    ]);
    return i.copy = () => copy$1(i, log$1()).base(i.base()), initRange.apply(i, arguments), i;
  }
  function transformSymlog(i) {
    return function(u) {
      return Math.sign(u) * Math.log1p(Math.abs(u / i));
    };
  }
  function transformSymexp(i) {
    return function(u) {
      return Math.sign(u) * Math.expm1(Math.abs(u)) * i;
    };
  }
  function symlogish(i) {
    var u = 1, d = i(transformSymlog(u), transformSymexp(u));
    return d.constant = function(f) {
      return arguments.length ? i(transformSymlog(u = +f), transformSymexp(u)) : u;
    }, linearish(d);
  }
  function symlog() {
    var i = symlogish(transformer$2());
    return i.copy = function() {
      return copy$1(i, symlog()).constant(i.constant());
    }, initRange.apply(i, arguments);
  }
  function transformPow(i) {
    return function(u) {
      return u < 0 ? -Math.pow(-u, i) : Math.pow(u, i);
    };
  }
  function transformSqrt(i) {
    return i < 0 ? -Math.sqrt(-i) : Math.sqrt(i);
  }
  function transformSquare(i) {
    return i < 0 ? -i * i : i * i;
  }
  function powish(i) {
    var u = i(identity$4, identity$4), d = 1;
    function f() {
      return d === 1 ? i(identity$4, identity$4) : d === 0.5 ? i(transformSqrt, transformSquare) : i(transformPow(d), transformPow(1 / d));
    }
    return u.exponent = function(p) {
      return arguments.length ? (d = +p, f()) : d;
    }, linearish(u);
  }
  function pow() {
    var i = powish(transformer$2());
    return i.copy = function() {
      return copy$1(i, pow()).exponent(i.exponent());
    }, initRange.apply(i, arguments), i;
  }
  function sqrt() {
    return pow.apply(null, arguments).exponent(0.5);
  }
  function square(i) {
    return Math.sign(i) * i * i;
  }
  function unsquare(i) {
    return Math.sign(i) * Math.sqrt(Math.abs(i));
  }
  function radial() {
    var i = continuous(), u = [
      0,
      1
    ], d = false, f;
    function p(m) {
      var h = unsquare(i(m));
      return isNaN(h) ? f : d ? Math.round(h) : h;
    }
    return p.invert = function(m) {
      return i.invert(square(m));
    }, p.domain = function(m) {
      return arguments.length ? (i.domain(m), p) : i.domain();
    }, p.range = function(m) {
      return arguments.length ? (i.range((u = Array.from(m, number$1)).map(square)), p) : u.slice();
    }, p.rangeRound = function(m) {
      return p.range(m).round(true);
    }, p.round = function(m) {
      return arguments.length ? (d = !!m, p) : d;
    }, p.clamp = function(m) {
      return arguments.length ? (i.clamp(m), p) : i.clamp();
    }, p.unknown = function(m) {
      return arguments.length ? (f = m, p) : f;
    }, p.copy = function() {
      return radial(i.domain(), u).round(d).clamp(i.clamp()).unknown(f);
    }, initRange.apply(p, arguments), linearish(p);
  }
  function quantile() {
    var i = [], u = [], d = [], f;
    function p() {
      var h = 0, g = Math.max(1, u.length);
      for (d = new Array(g - 1); ++h < g; ) d[h - 1] = quantileSorted(i, h / g);
      return m;
    }
    function m(h) {
      return h == null || isNaN(h = +h) ? f : u[bisectRight(d, h)];
    }
    return m.invertExtent = function(h) {
      var g = u.indexOf(h);
      return g < 0 ? [
        NaN,
        NaN
      ] : [
        g > 0 ? d[g - 1] : i[0],
        g < d.length ? d[g] : i[i.length - 1]
      ];
    }, m.domain = function(h) {
      if (!arguments.length) return i.slice();
      i = [];
      for (let g of h) g != null && !isNaN(g = +g) && i.push(g);
      return i.sort(ascending), p();
    }, m.range = function(h) {
      return arguments.length ? (u = Array.from(h), p()) : u.slice();
    }, m.unknown = function(h) {
      return arguments.length ? (f = h, m) : f;
    }, m.quantiles = function() {
      return d.slice();
    }, m.copy = function() {
      return quantile().domain(i).range(u).unknown(f);
    }, initRange.apply(m, arguments);
  }
  function quantize() {
    var i = 0, u = 1, d = 1, f = [
      0.5
    ], p = [
      0,
      1
    ], m;
    function h(v) {
      return v != null && v <= v ? p[bisectRight(f, v, 0, d)] : m;
    }
    function g() {
      var v = -1;
      for (f = new Array(d); ++v < d; ) f[v] = ((v + 1) * u - (v - d) * i) / (d + 1);
      return h;
    }
    return h.domain = function(v) {
      return arguments.length ? ([i, u] = v, i = +i, u = +u, g()) : [
        i,
        u
      ];
    }, h.range = function(v) {
      return arguments.length ? (d = (p = Array.from(v)).length - 1, g()) : p.slice();
    }, h.invertExtent = function(v) {
      var A = p.indexOf(v);
      return A < 0 ? [
        NaN,
        NaN
      ] : A < 1 ? [
        i,
        f[0]
      ] : A >= d ? [
        f[d - 1],
        u
      ] : [
        f[A - 1],
        f[A]
      ];
    }, h.unknown = function(v) {
      return arguments.length && (m = v), h;
    }, h.thresholds = function() {
      return f.slice();
    }, h.copy = function() {
      return quantize().domain([
        i,
        u
      ]).range(p).unknown(m);
    }, initRange.apply(linearish(h), arguments);
  }
  function threshold() {
    var i = [
      0.5
    ], u = [
      0,
      1
    ], d, f = 1;
    function p(m) {
      return m != null && m <= m ? u[bisectRight(i, m, 0, f)] : d;
    }
    return p.domain = function(m) {
      return arguments.length ? (i = Array.from(m), f = Math.min(i.length, u.length - 1), p) : i.slice();
    }, p.range = function(m) {
      return arguments.length ? (u = Array.from(m), f = Math.min(i.length, u.length - 1), p) : u.slice();
    }, p.invertExtent = function(m) {
      var h = u.indexOf(m);
      return [
        i[h - 1],
        i[h]
      ];
    }, p.unknown = function(m) {
      return arguments.length ? (d = m, p) : d;
    }, p.copy = function() {
      return threshold().domain(i).range(u).unknown(d);
    }, initRange.apply(p, arguments);
  }
  const t0 = /* @__PURE__ */ new Date(), t1 = /* @__PURE__ */ new Date();
  function timeInterval(i, u, d, f) {
    function p(m) {
      return i(m = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+m)), m;
    }
    return p.floor = (m) => (i(m = /* @__PURE__ */ new Date(+m)), m), p.ceil = (m) => (i(m = new Date(m - 1)), u(m, 1), i(m), m), p.round = (m) => {
      const h = p(m), g = p.ceil(m);
      return m - h < g - m ? h : g;
    }, p.offset = (m, h) => (u(m = /* @__PURE__ */ new Date(+m), h == null ? 1 : Math.floor(h)), m), p.range = (m, h, g) => {
      const v = [];
      if (m = p.ceil(m), g = g == null ? 1 : Math.floor(g), !(m < h) || !(g > 0)) return v;
      let A;
      do
        v.push(A = /* @__PURE__ */ new Date(+m)), u(m, g), i(m);
      while (A < m && m < h);
      return v;
    }, p.filter = (m) => timeInterval((h) => {
      if (h >= h) for (; i(h), !m(h); ) h.setTime(h - 1);
    }, (h, g) => {
      if (h >= h) if (g < 0) for (; ++g <= 0; ) for (; u(h, -1), !m(h); ) ;
      else for (; --g >= 0; ) for (; u(h, 1), !m(h); ) ;
    }), d && (p.count = (m, h) => (t0.setTime(+m), t1.setTime(+h), i(t0), i(t1), Math.floor(d(t0, t1))), p.every = (m) => (m = Math.floor(m), !isFinite(m) || !(m > 0) ? null : m > 1 ? p.filter(f ? (h) => f(h) % m === 0 : (h) => p.count(0, h) % m === 0) : p)), p;
  }
  const millisecond = timeInterval(() => {
  }, (i, u) => {
    i.setTime(+i + u);
  }, (i, u) => u - i);
  millisecond.every = (i) => (i = Math.floor(i), !isFinite(i) || !(i > 0) ? null : i > 1 ? timeInterval((u) => {
    u.setTime(Math.floor(u / i) * i);
  }, (u, d) => {
    u.setTime(+u + d * i);
  }, (u, d) => (d - u) / i) : millisecond);
  millisecond.range;
  const durationSecond = 1e3, durationMinute = durationSecond * 60, durationHour = durationMinute * 60, durationDay = durationHour * 24, durationWeek = durationDay * 7, durationMonth = durationDay * 30, durationYear = durationDay * 365, second = timeInterval((i) => {
    i.setTime(i - i.getMilliseconds());
  }, (i, u) => {
    i.setTime(+i + u * durationSecond);
  }, (i, u) => (u - i) / durationSecond, (i) => i.getUTCSeconds());
  second.range;
  const timeMinute = timeInterval((i) => {
    i.setTime(i - i.getMilliseconds() - i.getSeconds() * durationSecond);
  }, (i, u) => {
    i.setTime(+i + u * durationMinute);
  }, (i, u) => (u - i) / durationMinute, (i) => i.getMinutes());
  timeMinute.range;
  const utcMinute = timeInterval((i) => {
    i.setUTCSeconds(0, 0);
  }, (i, u) => {
    i.setTime(+i + u * durationMinute);
  }, (i, u) => (u - i) / durationMinute, (i) => i.getUTCMinutes());
  utcMinute.range;
  const timeHour = timeInterval((i) => {
    i.setTime(i - i.getMilliseconds() - i.getSeconds() * durationSecond - i.getMinutes() * durationMinute);
  }, (i, u) => {
    i.setTime(+i + u * durationHour);
  }, (i, u) => (u - i) / durationHour, (i) => i.getHours());
  timeHour.range;
  const utcHour = timeInterval((i) => {
    i.setUTCMinutes(0, 0, 0);
  }, (i, u) => {
    i.setTime(+i + u * durationHour);
  }, (i, u) => (u - i) / durationHour, (i) => i.getUTCHours());
  utcHour.range;
  const timeDay = timeInterval((i) => i.setHours(0, 0, 0, 0), (i, u) => i.setDate(i.getDate() + u), (i, u) => (u - i - (u.getTimezoneOffset() - i.getTimezoneOffset()) * durationMinute) / durationDay, (i) => i.getDate() - 1);
  timeDay.range;
  const utcDay = timeInterval((i) => {
    i.setUTCHours(0, 0, 0, 0);
  }, (i, u) => {
    i.setUTCDate(i.getUTCDate() + u);
  }, (i, u) => (u - i) / durationDay, (i) => i.getUTCDate() - 1);
  utcDay.range;
  const unixDay = timeInterval((i) => {
    i.setUTCHours(0, 0, 0, 0);
  }, (i, u) => {
    i.setUTCDate(i.getUTCDate() + u);
  }, (i, u) => (u - i) / durationDay, (i) => Math.floor(i / durationDay));
  unixDay.range;
  function timeWeekday(i) {
    return timeInterval((u) => {
      u.setDate(u.getDate() - (u.getDay() + 7 - i) % 7), u.setHours(0, 0, 0, 0);
    }, (u, d) => {
      u.setDate(u.getDate() + d * 7);
    }, (u, d) => (d - u - (d.getTimezoneOffset() - u.getTimezoneOffset()) * durationMinute) / durationWeek);
  }
  const timeSunday = timeWeekday(0), timeMonday = timeWeekday(1), timeTuesday = timeWeekday(2), timeWednesday = timeWeekday(3), timeThursday = timeWeekday(4), timeFriday = timeWeekday(5), timeSaturday = timeWeekday(6);
  timeSunday.range;
  timeMonday.range;
  timeTuesday.range;
  timeWednesday.range;
  timeThursday.range;
  timeFriday.range;
  timeSaturday.range;
  function utcWeekday(i) {
    return timeInterval((u) => {
      u.setUTCDate(u.getUTCDate() - (u.getUTCDay() + 7 - i) % 7), u.setUTCHours(0, 0, 0, 0);
    }, (u, d) => {
      u.setUTCDate(u.getUTCDate() + d * 7);
    }, (u, d) => (d - u) / durationWeek);
  }
  const utcSunday = utcWeekday(0), utcMonday = utcWeekday(1), utcTuesday = utcWeekday(2), utcWednesday = utcWeekday(3), utcThursday = utcWeekday(4), utcFriday = utcWeekday(5), utcSaturday = utcWeekday(6);
  utcSunday.range;
  utcMonday.range;
  utcTuesday.range;
  utcWednesday.range;
  utcThursday.range;
  utcFriday.range;
  utcSaturday.range;
  const timeMonth = timeInterval((i) => {
    i.setDate(1), i.setHours(0, 0, 0, 0);
  }, (i, u) => {
    i.setMonth(i.getMonth() + u);
  }, (i, u) => u.getMonth() - i.getMonth() + (u.getFullYear() - i.getFullYear()) * 12, (i) => i.getMonth());
  timeMonth.range;
  const utcMonth = timeInterval((i) => {
    i.setUTCDate(1), i.setUTCHours(0, 0, 0, 0);
  }, (i, u) => {
    i.setUTCMonth(i.getUTCMonth() + u);
  }, (i, u) => u.getUTCMonth() - i.getUTCMonth() + (u.getUTCFullYear() - i.getUTCFullYear()) * 12, (i) => i.getUTCMonth());
  utcMonth.range;
  const timeYear = timeInterval((i) => {
    i.setMonth(0, 1), i.setHours(0, 0, 0, 0);
  }, (i, u) => {
    i.setFullYear(i.getFullYear() + u);
  }, (i, u) => u.getFullYear() - i.getFullYear(), (i) => i.getFullYear());
  timeYear.every = (i) => !isFinite(i = Math.floor(i)) || !(i > 0) ? null : timeInterval((u) => {
    u.setFullYear(Math.floor(u.getFullYear() / i) * i), u.setMonth(0, 1), u.setHours(0, 0, 0, 0);
  }, (u, d) => {
    u.setFullYear(u.getFullYear() + d * i);
  });
  timeYear.range;
  const utcYear = timeInterval((i) => {
    i.setUTCMonth(0, 1), i.setUTCHours(0, 0, 0, 0);
  }, (i, u) => {
    i.setUTCFullYear(i.getUTCFullYear() + u);
  }, (i, u) => u.getUTCFullYear() - i.getUTCFullYear(), (i) => i.getUTCFullYear());
  utcYear.every = (i) => !isFinite(i = Math.floor(i)) || !(i > 0) ? null : timeInterval((u) => {
    u.setUTCFullYear(Math.floor(u.getUTCFullYear() / i) * i), u.setUTCMonth(0, 1), u.setUTCHours(0, 0, 0, 0);
  }, (u, d) => {
    u.setUTCFullYear(u.getUTCFullYear() + d * i);
  });
  utcYear.range;
  function ticker(i, u, d, f, p, m) {
    const h = [
      [
        second,
        1,
        durationSecond
      ],
      [
        second,
        5,
        5 * durationSecond
      ],
      [
        second,
        15,
        15 * durationSecond
      ],
      [
        second,
        30,
        30 * durationSecond
      ],
      [
        m,
        1,
        durationMinute
      ],
      [
        m,
        5,
        5 * durationMinute
      ],
      [
        m,
        15,
        15 * durationMinute
      ],
      [
        m,
        30,
        30 * durationMinute
      ],
      [
        p,
        1,
        durationHour
      ],
      [
        p,
        3,
        3 * durationHour
      ],
      [
        p,
        6,
        6 * durationHour
      ],
      [
        p,
        12,
        12 * durationHour
      ],
      [
        f,
        1,
        durationDay
      ],
      [
        f,
        2,
        2 * durationDay
      ],
      [
        d,
        1,
        durationWeek
      ],
      [
        u,
        1,
        durationMonth
      ],
      [
        u,
        3,
        3 * durationMonth
      ],
      [
        i,
        1,
        durationYear
      ]
    ];
    function g(A, b, E) {
      const j = b < A;
      j && ([A, b] = [
        b,
        A
      ]);
      const w = E && typeof E.range == "function" ? E : v(A, b, E), S = w ? w.range(A, +b + 1) : [];
      return j ? S.reverse() : S;
    }
    function v(A, b, E) {
      const j = Math.abs(b - A) / E, w = bisector(([, , _]) => _).right(h, j);
      if (w === h.length) return i.every(tickStep(A / durationYear, b / durationYear, E));
      if (w === 0) return millisecond.every(Math.max(tickStep(A, b, E), 1));
      const [S, C] = h[j / h[w - 1][2] < h[w][2] / j ? w - 1 : w];
      return S.every(C);
    }
    return [
      g,
      v
    ];
  }
  const [utcTicks, utcTickInterval] = ticker(utcYear, utcMonth, utcSunday, unixDay, utcHour, utcMinute), [timeTicks, timeTickInterval] = ticker(timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute);
  function localDate(i) {
    if (0 <= i.y && i.y < 100) {
      var u = new Date(-1, i.m, i.d, i.H, i.M, i.S, i.L);
      return u.setFullYear(i.y), u;
    }
    return new Date(i.y, i.m, i.d, i.H, i.M, i.S, i.L);
  }
  function utcDate(i) {
    if (0 <= i.y && i.y < 100) {
      var u = new Date(Date.UTC(-1, i.m, i.d, i.H, i.M, i.S, i.L));
      return u.setUTCFullYear(i.y), u;
    }
    return new Date(Date.UTC(i.y, i.m, i.d, i.H, i.M, i.S, i.L));
  }
  function newDate(i, u, d) {
    return {
      y: i,
      m: u,
      d,
      H: 0,
      M: 0,
      S: 0,
      L: 0
    };
  }
  function formatLocale(i) {
    var u = i.dateTime, d = i.date, f = i.time, p = i.periods, m = i.days, h = i.shortDays, g = i.months, v = i.shortMonths, A = formatRe(p), b = formatLookup(p), E = formatRe(m), j = formatLookup(m), w = formatRe(h), S = formatLookup(h), C = formatRe(g), _ = formatLookup(g), R = formatRe(v), M = formatLookup(v), T = {
      a: oe,
      A: pe,
      b: xe,
      B: ie,
      c: null,
      d: formatDayOfMonth,
      e: formatDayOfMonth,
      f: formatMicroseconds,
      g: formatYearISO,
      G: formatFullYearISO,
      H: formatHour24,
      I: formatHour12,
      j: formatDayOfYear,
      L: formatMilliseconds,
      m: formatMonthNumber,
      M: formatMinutes,
      p: be,
      q: Ae,
      Q: formatUnixTimestamp,
      s: formatUnixTimestampSeconds,
      S: formatSeconds,
      u: formatWeekdayNumberMonday,
      U: formatWeekNumberSunday,
      V: formatWeekNumberISO,
      w: formatWeekdayNumberSunday,
      W: formatWeekNumberMonday,
      x: null,
      X: null,
      y: formatYear,
      Y: formatFullYear,
      Z: formatZone,
      "%": formatLiteralPercent
    }, D = {
      a: ye,
      A: _e,
      b: we,
      B: ve,
      c: null,
      d: formatUTCDayOfMonth,
      e: formatUTCDayOfMonth,
      f: formatUTCMicroseconds,
      g: formatUTCYearISO,
      G: formatUTCFullYearISO,
      H: formatUTCHour24,
      I: formatUTCHour12,
      j: formatUTCDayOfYear,
      L: formatUTCMilliseconds,
      m: formatUTCMonthNumber,
      M: formatUTCMinutes,
      p: Se,
      q: Re,
      Q: formatUnixTimestamp,
      s: formatUnixTimestampSeconds,
      S: formatUTCSeconds,
      u: formatUTCWeekdayNumberMonday,
      U: formatUTCWeekNumberSunday,
      V: formatUTCWeekNumberISO,
      w: formatUTCWeekdayNumberSunday,
      W: formatUTCWeekNumberMonday,
      x: null,
      X: null,
      y: formatUTCYear,
      Y: formatUTCFullYear,
      Z: formatUTCZone,
      "%": formatLiteralPercent
    }, O = {
      a: le,
      A: ce,
      b: fe,
      B: ue,
      c: ge,
      d: parseDayOfMonth,
      e: parseDayOfMonth,
      f: parseMicroseconds,
      g: parseYear,
      G: parseFullYear,
      H: parseHour24,
      I: parseHour24,
      j: parseDayOfYear,
      L: parseMilliseconds,
      m: parseMonthNumber,
      M: parseMinutes,
      p: ne,
      q: parseQuarter,
      Q: parseUnixTimestamp,
      s: parseUnixTimestampSeconds,
      S: parseSeconds,
      u: parseWeekdayNumberMonday,
      U: parseWeekNumberSunday,
      V: parseWeekNumberISO,
      w: parseWeekdayNumberSunday,
      W: parseWeekNumberMonday,
      x: me,
      X: se,
      y: parseYear,
      Y: parseFullYear,
      Z: parseZone,
      "%": parseLiteralPercent
    };
    T.x = q(d, T), T.X = q(f, T), T.c = q(u, T), D.x = q(d, D), D.X = q(f, D), D.c = q(u, D);
    function q($e, Pe) {
      return function(Te) {
        var Ie = [], jt = -1, ut = 0, it = $e.length, Je, $t, kt;
        for (Te instanceof Date || (Te = /* @__PURE__ */ new Date(+Te)); ++jt < it; ) $e.charCodeAt(jt) === 37 && (Ie.push($e.slice(ut, jt)), ($t = pads[Je = $e.charAt(++jt)]) != null ? Je = $e.charAt(++jt) : $t = Je === "e" ? " " : "0", (kt = Pe[Je]) && (Je = kt(Te, $t)), Ie.push(Je), ut = jt + 1);
        return Ie.push($e.slice(ut, jt)), Ie.join("");
      };
    }
    function Y($e, Pe) {
      return function(Te) {
        var Ie = newDate(1900, void 0, 1), jt = te(Ie, $e, Te += "", 0), ut, it;
        if (jt != Te.length) return null;
        if ("Q" in Ie) return new Date(Ie.Q);
        if ("s" in Ie) return new Date(Ie.s * 1e3 + ("L" in Ie ? Ie.L : 0));
        if (Pe && !("Z" in Ie) && (Ie.Z = 0), "p" in Ie && (Ie.H = Ie.H % 12 + Ie.p * 12), Ie.m === void 0 && (Ie.m = "q" in Ie ? Ie.q : 0), "V" in Ie) {
          if (Ie.V < 1 || Ie.V > 53) return null;
          "w" in Ie || (Ie.w = 1), "Z" in Ie ? (ut = utcDate(newDate(Ie.y, 0, 1)), it = ut.getUTCDay(), ut = it > 4 || it === 0 ? utcMonday.ceil(ut) : utcMonday(ut), ut = utcDay.offset(ut, (Ie.V - 1) * 7), Ie.y = ut.getUTCFullYear(), Ie.m = ut.getUTCMonth(), Ie.d = ut.getUTCDate() + (Ie.w + 6) % 7) : (ut = localDate(newDate(Ie.y, 0, 1)), it = ut.getDay(), ut = it > 4 || it === 0 ? timeMonday.ceil(ut) : timeMonday(ut), ut = timeDay.offset(ut, (Ie.V - 1) * 7), Ie.y = ut.getFullYear(), Ie.m = ut.getMonth(), Ie.d = ut.getDate() + (Ie.w + 6) % 7);
        } else ("W" in Ie || "U" in Ie) && ("w" in Ie || (Ie.w = "u" in Ie ? Ie.u % 7 : "W" in Ie ? 1 : 0), it = "Z" in Ie ? utcDate(newDate(Ie.y, 0, 1)).getUTCDay() : localDate(newDate(Ie.y, 0, 1)).getDay(), Ie.m = 0, Ie.d = "W" in Ie ? (Ie.w + 6) % 7 + Ie.W * 7 - (it + 5) % 7 : Ie.w + Ie.U * 7 - (it + 6) % 7);
        return "Z" in Ie ? (Ie.H += Ie.Z / 100 | 0, Ie.M += Ie.Z % 100, utcDate(Ie)) : localDate(Ie);
      };
    }
    function te($e, Pe, Te, Ie) {
      for (var jt = 0, ut = Pe.length, it = Te.length, Je, $t; jt < ut; ) {
        if (Ie >= it) return -1;
        if (Je = Pe.charCodeAt(jt++), Je === 37) {
          if (Je = Pe.charAt(jt++), $t = O[Je in pads ? Pe.charAt(jt++) : Je], !$t || (Ie = $t($e, Te, Ie)) < 0) return -1;
        } else if (Je != Te.charCodeAt(Ie++)) return -1;
      }
      return Ie;
    }
    function ne($e, Pe, Te) {
      var Ie = A.exec(Pe.slice(Te));
      return Ie ? ($e.p = b.get(Ie[0].toLowerCase()), Te + Ie[0].length) : -1;
    }
    function le($e, Pe, Te) {
      var Ie = w.exec(Pe.slice(Te));
      return Ie ? ($e.w = S.get(Ie[0].toLowerCase()), Te + Ie[0].length) : -1;
    }
    function ce($e, Pe, Te) {
      var Ie = E.exec(Pe.slice(Te));
      return Ie ? ($e.w = j.get(Ie[0].toLowerCase()), Te + Ie[0].length) : -1;
    }
    function fe($e, Pe, Te) {
      var Ie = R.exec(Pe.slice(Te));
      return Ie ? ($e.m = M.get(Ie[0].toLowerCase()), Te + Ie[0].length) : -1;
    }
    function ue($e, Pe, Te) {
      var Ie = C.exec(Pe.slice(Te));
      return Ie ? ($e.m = _.get(Ie[0].toLowerCase()), Te + Ie[0].length) : -1;
    }
    function ge($e, Pe, Te) {
      return te($e, u, Pe, Te);
    }
    function me($e, Pe, Te) {
      return te($e, d, Pe, Te);
    }
    function se($e, Pe, Te) {
      return te($e, f, Pe, Te);
    }
    function oe($e) {
      return h[$e.getDay()];
    }
    function pe($e) {
      return m[$e.getDay()];
    }
    function xe($e) {
      return v[$e.getMonth()];
    }
    function ie($e) {
      return g[$e.getMonth()];
    }
    function be($e) {
      return p[+($e.getHours() >= 12)];
    }
    function Ae($e) {
      return 1 + ~~($e.getMonth() / 3);
    }
    function ye($e) {
      return h[$e.getUTCDay()];
    }
    function _e($e) {
      return m[$e.getUTCDay()];
    }
    function we($e) {
      return v[$e.getUTCMonth()];
    }
    function ve($e) {
      return g[$e.getUTCMonth()];
    }
    function Se($e) {
      return p[+($e.getUTCHours() >= 12)];
    }
    function Re($e) {
      return 1 + ~~($e.getUTCMonth() / 3);
    }
    return {
      format: function($e) {
        var Pe = q($e += "", T);
        return Pe.toString = function() {
          return $e;
        }, Pe;
      },
      parse: function($e) {
        var Pe = Y($e += "", false);
        return Pe.toString = function() {
          return $e;
        }, Pe;
      },
      utcFormat: function($e) {
        var Pe = q($e += "", D);
        return Pe.toString = function() {
          return $e;
        }, Pe;
      },
      utcParse: function($e) {
        var Pe = Y($e += "", true);
        return Pe.toString = function() {
          return $e;
        }, Pe;
      }
    };
  }
  var pads = {
    "-": "",
    _: " ",
    0: "0"
  }, numberRe = /^\s*\d+/, percentRe = /^%/, requoteRe = /[\\^$*+?|[\]().{}]/g;
  function pad(i, u, d) {
    var f = i < 0 ? "-" : "", p = (f ? -i : i) + "", m = p.length;
    return f + (m < d ? new Array(d - m + 1).join(u) + p : p);
  }
  function requote(i) {
    return i.replace(requoteRe, "\\$&");
  }
  function formatRe(i) {
    return new RegExp("^(?:" + i.map(requote).join("|") + ")", "i");
  }
  function formatLookup(i) {
    return new Map(i.map((u, d) => [
      u.toLowerCase(),
      d
    ]));
  }
  function parseWeekdayNumberSunday(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 1));
    return f ? (i.w = +f[0], d + f[0].length) : -1;
  }
  function parseWeekdayNumberMonday(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 1));
    return f ? (i.u = +f[0], d + f[0].length) : -1;
  }
  function parseWeekNumberSunday(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.U = +f[0], d + f[0].length) : -1;
  }
  function parseWeekNumberISO(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.V = +f[0], d + f[0].length) : -1;
  }
  function parseWeekNumberMonday(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.W = +f[0], d + f[0].length) : -1;
  }
  function parseFullYear(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 4));
    return f ? (i.y = +f[0], d + f[0].length) : -1;
  }
  function parseYear(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.y = +f[0] + (+f[0] > 68 ? 1900 : 2e3), d + f[0].length) : -1;
  }
  function parseZone(i, u, d) {
    var f = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(u.slice(d, d + 6));
    return f ? (i.Z = f[1] ? 0 : -(f[2] + (f[3] || "00")), d + f[0].length) : -1;
  }
  function parseQuarter(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 1));
    return f ? (i.q = f[0] * 3 - 3, d + f[0].length) : -1;
  }
  function parseMonthNumber(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.m = f[0] - 1, d + f[0].length) : -1;
  }
  function parseDayOfMonth(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.d = +f[0], d + f[0].length) : -1;
  }
  function parseDayOfYear(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 3));
    return f ? (i.m = 0, i.d = +f[0], d + f[0].length) : -1;
  }
  function parseHour24(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.H = +f[0], d + f[0].length) : -1;
  }
  function parseMinutes(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.M = +f[0], d + f[0].length) : -1;
  }
  function parseSeconds(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 2));
    return f ? (i.S = +f[0], d + f[0].length) : -1;
  }
  function parseMilliseconds(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 3));
    return f ? (i.L = +f[0], d + f[0].length) : -1;
  }
  function parseMicroseconds(i, u, d) {
    var f = numberRe.exec(u.slice(d, d + 6));
    return f ? (i.L = Math.floor(f[0] / 1e3), d + f[0].length) : -1;
  }
  function parseLiteralPercent(i, u, d) {
    var f = percentRe.exec(u.slice(d, d + 1));
    return f ? d + f[0].length : -1;
  }
  function parseUnixTimestamp(i, u, d) {
    var f = numberRe.exec(u.slice(d));
    return f ? (i.Q = +f[0], d + f[0].length) : -1;
  }
  function parseUnixTimestampSeconds(i, u, d) {
    var f = numberRe.exec(u.slice(d));
    return f ? (i.s = +f[0], d + f[0].length) : -1;
  }
  function formatDayOfMonth(i, u) {
    return pad(i.getDate(), u, 2);
  }
  function formatHour24(i, u) {
    return pad(i.getHours(), u, 2);
  }
  function formatHour12(i, u) {
    return pad(i.getHours() % 12 || 12, u, 2);
  }
  function formatDayOfYear(i, u) {
    return pad(1 + timeDay.count(timeYear(i), i), u, 3);
  }
  function formatMilliseconds(i, u) {
    return pad(i.getMilliseconds(), u, 3);
  }
  function formatMicroseconds(i, u) {
    return formatMilliseconds(i, u) + "000";
  }
  function formatMonthNumber(i, u) {
    return pad(i.getMonth() + 1, u, 2);
  }
  function formatMinutes(i, u) {
    return pad(i.getMinutes(), u, 2);
  }
  function formatSeconds(i, u) {
    return pad(i.getSeconds(), u, 2);
  }
  function formatWeekdayNumberMonday(i) {
    var u = i.getDay();
    return u === 0 ? 7 : u;
  }
  function formatWeekNumberSunday(i, u) {
    return pad(timeSunday.count(timeYear(i) - 1, i), u, 2);
  }
  function dISO(i) {
    var u = i.getDay();
    return u >= 4 || u === 0 ? timeThursday(i) : timeThursday.ceil(i);
  }
  function formatWeekNumberISO(i, u) {
    return i = dISO(i), pad(timeThursday.count(timeYear(i), i) + (timeYear(i).getDay() === 4), u, 2);
  }
  function formatWeekdayNumberSunday(i) {
    return i.getDay();
  }
  function formatWeekNumberMonday(i, u) {
    return pad(timeMonday.count(timeYear(i) - 1, i), u, 2);
  }
  function formatYear(i, u) {
    return pad(i.getFullYear() % 100, u, 2);
  }
  function formatYearISO(i, u) {
    return i = dISO(i), pad(i.getFullYear() % 100, u, 2);
  }
  function formatFullYear(i, u) {
    return pad(i.getFullYear() % 1e4, u, 4);
  }
  function formatFullYearISO(i, u) {
    var d = i.getDay();
    return i = d >= 4 || d === 0 ? timeThursday(i) : timeThursday.ceil(i), pad(i.getFullYear() % 1e4, u, 4);
  }
  function formatZone(i) {
    var u = i.getTimezoneOffset();
    return (u > 0 ? "-" : (u *= -1, "+")) + pad(u / 60 | 0, "0", 2) + pad(u % 60, "0", 2);
  }
  function formatUTCDayOfMonth(i, u) {
    return pad(i.getUTCDate(), u, 2);
  }
  function formatUTCHour24(i, u) {
    return pad(i.getUTCHours(), u, 2);
  }
  function formatUTCHour12(i, u) {
    return pad(i.getUTCHours() % 12 || 12, u, 2);
  }
  function formatUTCDayOfYear(i, u) {
    return pad(1 + utcDay.count(utcYear(i), i), u, 3);
  }
  function formatUTCMilliseconds(i, u) {
    return pad(i.getUTCMilliseconds(), u, 3);
  }
  function formatUTCMicroseconds(i, u) {
    return formatUTCMilliseconds(i, u) + "000";
  }
  function formatUTCMonthNumber(i, u) {
    return pad(i.getUTCMonth() + 1, u, 2);
  }
  function formatUTCMinutes(i, u) {
    return pad(i.getUTCMinutes(), u, 2);
  }
  function formatUTCSeconds(i, u) {
    return pad(i.getUTCSeconds(), u, 2);
  }
  function formatUTCWeekdayNumberMonday(i) {
    var u = i.getUTCDay();
    return u === 0 ? 7 : u;
  }
  function formatUTCWeekNumberSunday(i, u) {
    return pad(utcSunday.count(utcYear(i) - 1, i), u, 2);
  }
  function UTCdISO(i) {
    var u = i.getUTCDay();
    return u >= 4 || u === 0 ? utcThursday(i) : utcThursday.ceil(i);
  }
  function formatUTCWeekNumberISO(i, u) {
    return i = UTCdISO(i), pad(utcThursday.count(utcYear(i), i) + (utcYear(i).getUTCDay() === 4), u, 2);
  }
  function formatUTCWeekdayNumberSunday(i) {
    return i.getUTCDay();
  }
  function formatUTCWeekNumberMonday(i, u) {
    return pad(utcMonday.count(utcYear(i) - 1, i), u, 2);
  }
  function formatUTCYear(i, u) {
    return pad(i.getUTCFullYear() % 100, u, 2);
  }
  function formatUTCYearISO(i, u) {
    return i = UTCdISO(i), pad(i.getUTCFullYear() % 100, u, 2);
  }
  function formatUTCFullYear(i, u) {
    return pad(i.getUTCFullYear() % 1e4, u, 4);
  }
  function formatUTCFullYearISO(i, u) {
    var d = i.getUTCDay();
    return i = d >= 4 || d === 0 ? utcThursday(i) : utcThursday.ceil(i), pad(i.getUTCFullYear() % 1e4, u, 4);
  }
  function formatUTCZone() {
    return "+0000";
  }
  function formatLiteralPercent() {
    return "%";
  }
  function formatUnixTimestamp(i) {
    return +i;
  }
  function formatUnixTimestampSeconds(i) {
    return Math.floor(+i / 1e3);
  }
  var locale, timeFormat, utcFormat;
  defaultLocale({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: [
      "AM",
      "PM"
    ],
    days: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    shortDays: [
      "Sun",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat"
    ],
    months: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ],
    shortMonths: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ]
  });
  function defaultLocale(i) {
    return locale = formatLocale(i), timeFormat = locale.format, locale.parse, utcFormat = locale.utcFormat, locale.utcParse, locale;
  }
  function date(i) {
    return new Date(i);
  }
  function number(i) {
    return i instanceof Date ? +i : +/* @__PURE__ */ new Date(+i);
  }
  function calendar(i, u, d, f, p, m, h, g, v, A) {
    var b = continuous(), E = b.invert, j = b.domain, w = A(".%L"), S = A(":%S"), C = A("%I:%M"), _ = A("%I %p"), R = A("%a %d"), M = A("%b %d"), T = A("%B"), D = A("%Y");
    function O(q) {
      return (v(q) < q ? w : g(q) < q ? S : h(q) < q ? C : m(q) < q ? _ : f(q) < q ? p(q) < q ? R : M : d(q) < q ? T : D)(q);
    }
    return b.invert = function(q) {
      return new Date(E(q));
    }, b.domain = function(q) {
      return arguments.length ? j(Array.from(q, number)) : j().map(date);
    }, b.ticks = function(q) {
      var Y = j();
      return i(Y[0], Y[Y.length - 1], q ?? 10);
    }, b.tickFormat = function(q, Y) {
      return Y == null ? O : A(Y);
    }, b.nice = function(q) {
      var Y = j();
      return (!q || typeof q.range != "function") && (q = u(Y[0], Y[Y.length - 1], q ?? 10)), q ? j(nice(Y, q)) : b;
    }, b.copy = function() {
      return copy$1(b, calendar(i, u, d, f, p, m, h, g, v, A));
    }, b;
  }
  function time() {
    return initRange.apply(calendar(timeTicks, timeTickInterval, timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute, second, timeFormat).domain([
      new Date(2e3, 0, 1),
      new Date(2e3, 0, 2)
    ]), arguments);
  }
  function utcTime() {
    return initRange.apply(calendar(utcTicks, utcTickInterval, utcYear, utcMonth, utcSunday, utcDay, utcHour, utcMinute, second, utcFormat).domain([
      Date.UTC(2e3, 0, 1),
      Date.UTC(2e3, 0, 2)
    ]), arguments);
  }
  function transformer$1() {
    var i = 0, u = 1, d, f, p, m, h = identity$4, g = false, v;
    function A(E) {
      return E == null || isNaN(E = +E) ? v : h(p === 0 ? 0.5 : (E = (m(E) - d) * p, g ? Math.max(0, Math.min(1, E)) : E));
    }
    A.domain = function(E) {
      return arguments.length ? ([i, u] = E, d = m(i = +i), f = m(u = +u), p = d === f ? 0 : 1 / (f - d), A) : [
        i,
        u
      ];
    }, A.clamp = function(E) {
      return arguments.length ? (g = !!E, A) : g;
    }, A.interpolator = function(E) {
      return arguments.length ? (h = E, A) : h;
    };
    function b(E) {
      return function(j) {
        var w, S;
        return arguments.length ? ([w, S] = j, h = E(w, S), A) : [
          h(0),
          h(1)
        ];
      };
    }
    return A.range = b(interpolate), A.rangeRound = b(interpolateRound), A.unknown = function(E) {
      return arguments.length ? (v = E, A) : v;
    }, function(E) {
      return m = E, d = E(i), f = E(u), p = d === f ? 0 : 1 / (f - d), A;
    };
  }
  function copy(i, u) {
    return u.domain(i.domain()).interpolator(i.interpolator()).clamp(i.clamp()).unknown(i.unknown());
  }
  function sequential() {
    var i = linearish(transformer$1()(identity$4));
    return i.copy = function() {
      return copy(i, sequential());
    }, initInterpolator.apply(i, arguments);
  }
  function sequentialLog() {
    var i = loggish(transformer$1()).domain([
      1,
      10
    ]);
    return i.copy = function() {
      return copy(i, sequentialLog()).base(i.base());
    }, initInterpolator.apply(i, arguments);
  }
  function sequentialSymlog() {
    var i = symlogish(transformer$1());
    return i.copy = function() {
      return copy(i, sequentialSymlog()).constant(i.constant());
    }, initInterpolator.apply(i, arguments);
  }
  function sequentialPow() {
    var i = powish(transformer$1());
    return i.copy = function() {
      return copy(i, sequentialPow()).exponent(i.exponent());
    }, initInterpolator.apply(i, arguments);
  }
  function sequentialSqrt() {
    return sequentialPow.apply(null, arguments).exponent(0.5);
  }
  function sequentialQuantile() {
    var i = [], u = identity$4;
    function d(f) {
      if (f != null && !isNaN(f = +f)) return u((bisectRight(i, f, 1) - 1) / (i.length - 1));
    }
    return d.domain = function(f) {
      if (!arguments.length) return i.slice();
      i = [];
      for (let p of f) p != null && !isNaN(p = +p) && i.push(p);
      return i.sort(ascending), d;
    }, d.interpolator = function(f) {
      return arguments.length ? (u = f, d) : u;
    }, d.range = function() {
      return i.map((f, p) => u(p / (i.length - 1)));
    }, d.quantiles = function(f) {
      return Array.from({
        length: f + 1
      }, (p, m) => quantile$1(i, m / f));
    }, d.copy = function() {
      return sequentialQuantile(u).domain(i);
    }, initInterpolator.apply(d, arguments);
  }
  function transformer() {
    var i = 0, u = 0.5, d = 1, f = 1, p, m, h, g, v, A = identity$4, b, E = false, j;
    function w(C) {
      return isNaN(C = +C) ? j : (C = 0.5 + ((C = +b(C)) - m) * (f * C < f * m ? g : v), A(E ? Math.max(0, Math.min(1, C)) : C));
    }
    w.domain = function(C) {
      return arguments.length ? ([i, u, d] = C, p = b(i = +i), m = b(u = +u), h = b(d = +d), g = p === m ? 0 : 0.5 / (m - p), v = m === h ? 0 : 0.5 / (h - m), f = m < p ? -1 : 1, w) : [
        i,
        u,
        d
      ];
    }, w.clamp = function(C) {
      return arguments.length ? (E = !!C, w) : E;
    }, w.interpolator = function(C) {
      return arguments.length ? (A = C, w) : A;
    };
    function S(C) {
      return function(_) {
        var R, M, T;
        return arguments.length ? ([R, M, T] = _, A = piecewise(C, [
          R,
          M,
          T
        ]), w) : [
          A(0),
          A(0.5),
          A(1)
        ];
      };
    }
    return w.range = S(interpolate), w.rangeRound = S(interpolateRound), w.unknown = function(C) {
      return arguments.length ? (j = C, w) : j;
    }, function(C) {
      return b = C, p = C(i), m = C(u), h = C(d), g = p === m ? 0 : 0.5 / (m - p), v = m === h ? 0 : 0.5 / (h - m), f = m < p ? -1 : 1, w;
    };
  }
  function diverging() {
    var i = linearish(transformer()(identity$4));
    return i.copy = function() {
      return copy(i, diverging());
    }, initInterpolator.apply(i, arguments);
  }
  function divergingLog() {
    var i = loggish(transformer()).domain([
      0.1,
      1,
      10
    ]);
    return i.copy = function() {
      return copy(i, divergingLog()).base(i.base());
    }, initInterpolator.apply(i, arguments);
  }
  function divergingSymlog() {
    var i = symlogish(transformer());
    return i.copy = function() {
      return copy(i, divergingSymlog()).constant(i.constant());
    }, initInterpolator.apply(i, arguments);
  }
  function divergingPow() {
    var i = powish(transformer());
    return i.copy = function() {
      return copy(i, divergingPow()).exponent(i.exponent());
    }, initInterpolator.apply(i, arguments);
  }
  function divergingSqrt() {
    return divergingPow.apply(null, arguments).exponent(0.5);
  }
  const d3Scales = Object.freeze(Object.defineProperty({
    __proto__: null,
    scaleBand: band,
    scaleDiverging: diverging,
    scaleDivergingLog: divergingLog,
    scaleDivergingPow: divergingPow,
    scaleDivergingSqrt: divergingSqrt,
    scaleDivergingSymlog: divergingSymlog,
    scaleIdentity: identity$2,
    scaleImplicit: implicit,
    scaleLinear: linear,
    scaleLog: log$1,
    scaleOrdinal: ordinal,
    scalePoint: point,
    scalePow: pow,
    scaleQuantile: quantile,
    scaleQuantize: quantize,
    scaleRadial: radial,
    scaleSequential: sequential,
    scaleSequentialLog: sequentialLog,
    scaleSequentialPow: sequentialPow,
    scaleSequentialQuantile: sequentialQuantile,
    scaleSequentialSqrt: sequentialSqrt,
    scaleSequentialSymlog: sequentialSymlog,
    scaleSqrt: sqrt,
    scaleSymlog: symlog,
    scaleThreshold: threshold,
    scaleTime: time,
    scaleUtc: utcTime,
    tickFormat
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  var _baseExtremum, hasRequired_baseExtremum;
  function require_baseExtremum() {
    if (hasRequired_baseExtremum) return _baseExtremum;
    hasRequired_baseExtremum = 1;
    var i = requireIsSymbol();
    function u(d, f, p) {
      for (var m = -1, h = d.length; ++m < h; ) {
        var g = d[m], v = f(g);
        if (v != null && (A === void 0 ? v === v && !i(v) : p(v, A))) var A = v, b = g;
      }
      return b;
    }
    return _baseExtremum = u, _baseExtremum;
  }
  var _baseGt, hasRequired_baseGt;
  function require_baseGt() {
    if (hasRequired_baseGt) return _baseGt;
    hasRequired_baseGt = 1;
    function i(u, d) {
      return u > d;
    }
    return _baseGt = i, _baseGt;
  }
  var max_1, hasRequiredMax;
  function requireMax() {
    if (hasRequiredMax) return max_1;
    hasRequiredMax = 1;
    var i = require_baseExtremum(), u = require_baseGt(), d = requireIdentity();
    function f(p) {
      return p && p.length ? i(p, d, u) : void 0;
    }
    return max_1 = f, max_1;
  }
  var maxExports = requireMax();
  const max = getDefaultExportFromCjs(maxExports);
  var _baseLt, hasRequired_baseLt;
  function require_baseLt() {
    if (hasRequired_baseLt) return _baseLt;
    hasRequired_baseLt = 1;
    function i(u, d) {
      return u < d;
    }
    return _baseLt = i, _baseLt;
  }
  var min_1, hasRequiredMin;
  function requireMin() {
    if (hasRequiredMin) return min_1;
    hasRequiredMin = 1;
    var i = require_baseExtremum(), u = require_baseLt(), d = requireIdentity();
    function f(p) {
      return p && p.length ? i(p, d, u) : void 0;
    }
    return min_1 = f, min_1;
  }
  var minExports = requireMin();
  const min = getDefaultExportFromCjs(minExports);
  var map_1, hasRequiredMap;
  function requireMap() {
    if (hasRequiredMap) return map_1;
    hasRequiredMap = 1;
    var i = require_arrayMap(), u = require_baseIteratee(), d = require_baseMap(), f = requireIsArray();
    function p(m, h) {
      var g = f(m) ? i : d;
      return g(m, u(h, 3));
    }
    return map_1 = p, map_1;
  }
  var flatMap_1, hasRequiredFlatMap;
  function requireFlatMap() {
    if (hasRequiredFlatMap) return flatMap_1;
    hasRequiredFlatMap = 1;
    var i = require_baseFlatten(), u = requireMap();
    function d(f, p) {
      return i(u(f, p), 1);
    }
    return flatMap_1 = d, flatMap_1;
  }
  var flatMapExports = requireFlatMap();
  const flatMap = getDefaultExportFromCjs(flatMapExports);
  var isEqual_1, hasRequiredIsEqual;
  function requireIsEqual() {
    if (hasRequiredIsEqual) return isEqual_1;
    hasRequiredIsEqual = 1;
    var i = require_baseIsEqual();
    function u(d, f) {
      return i(d, f);
    }
    return isEqual_1 = u, isEqual_1;
  }
  var isEqualExports = requireIsEqual();
  const isEqual = getDefaultExportFromCjs(isEqualExports);
  var MAX_DIGITS = 1e9, defaults = {
    precision: 20,
    rounding: 4,
    toExpNeg: -7,
    toExpPos: 21,
    LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
  }, Decimal, external = true, decimalError = "[DecimalError] ", invalidArgument = decimalError + "Invalid argument: ", exponentOutOfRange = decimalError + "Exponent out of range: ", mathfloor = Math.floor, mathpow = Math.pow, isDecimal = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ONE, BASE = 1e7, LOG_BASE = 7, MAX_SAFE_INTEGER = 9007199254740991, MAX_E = mathfloor(MAX_SAFE_INTEGER / LOG_BASE), P = {};
  P.absoluteValue = P.abs = function() {
    var i = new this.constructor(this);
    return i.s && (i.s = 1), i;
  };
  P.comparedTo = P.cmp = function(i) {
    var u, d, f, p, m = this;
    if (i = new m.constructor(i), m.s !== i.s) return m.s || -i.s;
    if (m.e !== i.e) return m.e > i.e ^ m.s < 0 ? 1 : -1;
    for (f = m.d.length, p = i.d.length, u = 0, d = f < p ? f : p; u < d; ++u) if (m.d[u] !== i.d[u]) return m.d[u] > i.d[u] ^ m.s < 0 ? 1 : -1;
    return f === p ? 0 : f > p ^ m.s < 0 ? 1 : -1;
  };
  P.decimalPlaces = P.dp = function() {
    var i = this, u = i.d.length - 1, d = (u - i.e) * LOG_BASE;
    if (u = i.d[u], u) for (; u % 10 == 0; u /= 10) d--;
    return d < 0 ? 0 : d;
  };
  P.dividedBy = P.div = function(i) {
    return divide(this, new this.constructor(i));
  };
  P.dividedToIntegerBy = P.idiv = function(i) {
    var u = this, d = u.constructor;
    return round(divide(u, new d(i), 0, 1), d.precision);
  };
  P.equals = P.eq = function(i) {
    return !this.cmp(i);
  };
  P.exponent = function() {
    return getBase10Exponent(this);
  };
  P.greaterThan = P.gt = function(i) {
    return this.cmp(i) > 0;
  };
  P.greaterThanOrEqualTo = P.gte = function(i) {
    return this.cmp(i) >= 0;
  };
  P.isInteger = P.isint = function() {
    return this.e > this.d.length - 2;
  };
  P.isNegative = P.isneg = function() {
    return this.s < 0;
  };
  P.isPositive = P.ispos = function() {
    return this.s > 0;
  };
  P.isZero = function() {
    return this.s === 0;
  };
  P.lessThan = P.lt = function(i) {
    return this.cmp(i) < 0;
  };
  P.lessThanOrEqualTo = P.lte = function(i) {
    return this.cmp(i) < 1;
  };
  P.logarithm = P.log = function(i) {
    var u, d = this, f = d.constructor, p = f.precision, m = p + 5;
    if (i === void 0) i = new f(10);
    else if (i = new f(i), i.s < 1 || i.eq(ONE)) throw Error(decimalError + "NaN");
    if (d.s < 1) throw Error(decimalError + (d.s ? "NaN" : "-Infinity"));
    return d.eq(ONE) ? new f(0) : (external = false, u = divide(ln(d, m), ln(i, m), m), external = true, round(u, p));
  };
  P.minus = P.sub = function(i) {
    var u = this;
    return i = new u.constructor(i), u.s == i.s ? subtract(u, i) : add(u, (i.s = -i.s, i));
  };
  P.modulo = P.mod = function(i) {
    var u, d = this, f = d.constructor, p = f.precision;
    if (i = new f(i), !i.s) throw Error(decimalError + "NaN");
    return d.s ? (external = false, u = divide(d, i, 0, 1).times(i), external = true, d.minus(u)) : round(new f(d), p);
  };
  P.naturalExponential = P.exp = function() {
    return exp(this);
  };
  P.naturalLogarithm = P.ln = function() {
    return ln(this);
  };
  P.negated = P.neg = function() {
    var i = new this.constructor(this);
    return i.s = -i.s || 0, i;
  };
  P.plus = P.add = function(i) {
    var u = this;
    return i = new u.constructor(i), u.s == i.s ? add(u, i) : subtract(u, (i.s = -i.s, i));
  };
  P.precision = P.sd = function(i) {
    var u, d, f, p = this;
    if (i !== void 0 && i !== !!i && i !== 1 && i !== 0) throw Error(invalidArgument + i);
    if (u = getBase10Exponent(p) + 1, f = p.d.length - 1, d = f * LOG_BASE + 1, f = p.d[f], f) {
      for (; f % 10 == 0; f /= 10) d--;
      for (f = p.d[0]; f >= 10; f /= 10) d++;
    }
    return i && u > d ? u : d;
  };
  P.squareRoot = P.sqrt = function() {
    var i, u, d, f, p, m, h, g = this, v = g.constructor;
    if (g.s < 1) {
      if (!g.s) return new v(0);
      throw Error(decimalError + "NaN");
    }
    for (i = getBase10Exponent(g), external = false, p = Math.sqrt(+g), p == 0 || p == 1 / 0 ? (u = digitsToString(g.d), (u.length + i) % 2 == 0 && (u += "0"), p = Math.sqrt(u), i = mathfloor((i + 1) / 2) - (i < 0 || i % 2), p == 1 / 0 ? u = "5e" + i : (u = p.toExponential(), u = u.slice(0, u.indexOf("e") + 1) + i), f = new v(u)) : f = new v(p.toString()), d = v.precision, p = h = d + 3; ; ) if (m = f, f = m.plus(divide(g, m, h + 2)).times(0.5), digitsToString(m.d).slice(0, h) === (u = digitsToString(f.d)).slice(0, h)) {
      if (u = u.slice(h - 3, h + 1), p == h && u == "4999") {
        if (round(m, d + 1, 0), m.times(m).eq(g)) {
          f = m;
          break;
        }
      } else if (u != "9999") break;
      h += 4;
    }
    return external = true, round(f, d);
  };
  P.times = P.mul = function(i) {
    var u, d, f, p, m, h, g, v, A, b = this, E = b.constructor, j = b.d, w = (i = new E(i)).d;
    if (!b.s || !i.s) return new E(0);
    for (i.s *= b.s, d = b.e + i.e, v = j.length, A = w.length, v < A && (m = j, j = w, w = m, h = v, v = A, A = h), m = [], h = v + A, f = h; f--; ) m.push(0);
    for (f = A; --f >= 0; ) {
      for (u = 0, p = v + f; p > f; ) g = m[p] + w[f] * j[p - f - 1] + u, m[p--] = g % BASE | 0, u = g / BASE | 0;
      m[p] = (m[p] + u) % BASE | 0;
    }
    for (; !m[--h]; ) m.pop();
    return u ? ++d : m.shift(), i.d = m, i.e = d, external ? round(i, E.precision) : i;
  };
  P.toDecimalPlaces = P.todp = function(i, u) {
    var d = this, f = d.constructor;
    return d = new f(d), i === void 0 ? d : (checkInt32(i, 0, MAX_DIGITS), u === void 0 ? u = f.rounding : checkInt32(u, 0, 8), round(d, i + getBase10Exponent(d) + 1, u));
  };
  P.toExponential = function(i, u) {
    var d, f = this, p = f.constructor;
    return i === void 0 ? d = toString(f, true) : (checkInt32(i, 0, MAX_DIGITS), u === void 0 ? u = p.rounding : checkInt32(u, 0, 8), f = round(new p(f), i + 1, u), d = toString(f, true, i + 1)), d;
  };
  P.toFixed = function(i, u) {
    var d, f, p = this, m = p.constructor;
    return i === void 0 ? toString(p) : (checkInt32(i, 0, MAX_DIGITS), u === void 0 ? u = m.rounding : checkInt32(u, 0, 8), f = round(new m(p), i + getBase10Exponent(p) + 1, u), d = toString(f.abs(), false, i + getBase10Exponent(f) + 1), p.isneg() && !p.isZero() ? "-" + d : d);
  };
  P.toInteger = P.toint = function() {
    var i = this, u = i.constructor;
    return round(new u(i), getBase10Exponent(i) + 1, u.rounding);
  };
  P.toNumber = function() {
    return +this;
  };
  P.toPower = P.pow = function(i) {
    var u, d, f, p, m, h, g = this, v = g.constructor, A = 12, b = +(i = new v(i));
    if (!i.s) return new v(ONE);
    if (g = new v(g), !g.s) {
      if (i.s < 1) throw Error(decimalError + "Infinity");
      return g;
    }
    if (g.eq(ONE)) return g;
    if (f = v.precision, i.eq(ONE)) return round(g, f);
    if (u = i.e, d = i.d.length - 1, h = u >= d, m = g.s, h) {
      if ((d = b < 0 ? -b : b) <= MAX_SAFE_INTEGER) {
        for (p = new v(ONE), u = Math.ceil(f / LOG_BASE + 4), external = false; d % 2 && (p = p.times(g), truncate(p.d, u)), d = mathfloor(d / 2), d !== 0; ) g = g.times(g), truncate(g.d, u);
        return external = true, i.s < 0 ? new v(ONE).div(p) : round(p, f);
      }
    } else if (m < 0) throw Error(decimalError + "NaN");
    return m = m < 0 && i.d[Math.max(u, d)] & 1 ? -1 : 1, g.s = 1, external = false, p = i.times(ln(g, f + A)), external = true, p = exp(p), p.s = m, p;
  };
  P.toPrecision = function(i, u) {
    var d, f, p = this, m = p.constructor;
    return i === void 0 ? (d = getBase10Exponent(p), f = toString(p, d <= m.toExpNeg || d >= m.toExpPos)) : (checkInt32(i, 1, MAX_DIGITS), u === void 0 ? u = m.rounding : checkInt32(u, 0, 8), p = round(new m(p), i, u), d = getBase10Exponent(p), f = toString(p, i <= d || d <= m.toExpNeg, i)), f;
  };
  P.toSignificantDigits = P.tosd = function(i, u) {
    var d = this, f = d.constructor;
    return i === void 0 ? (i = f.precision, u = f.rounding) : (checkInt32(i, 1, MAX_DIGITS), u === void 0 ? u = f.rounding : checkInt32(u, 0, 8)), round(new f(d), i, u);
  };
  P.toString = P.valueOf = P.val = P.toJSON = P[Symbol.for("nodejs.util.inspect.custom")] = function() {
    var i = this, u = getBase10Exponent(i), d = i.constructor;
    return toString(i, u <= d.toExpNeg || u >= d.toExpPos);
  };
  function add(i, u) {
    var d, f, p, m, h, g, v, A, b = i.constructor, E = b.precision;
    if (!i.s || !u.s) return u.s || (u = new b(i)), external ? round(u, E) : u;
    if (v = i.d, A = u.d, h = i.e, p = u.e, v = v.slice(), m = h - p, m) {
      for (m < 0 ? (f = v, m = -m, g = A.length) : (f = A, p = h, g = v.length), h = Math.ceil(E / LOG_BASE), g = h > g ? h + 1 : g + 1, m > g && (m = g, f.length = 1), f.reverse(); m--; ) f.push(0);
      f.reverse();
    }
    for (g = v.length, m = A.length, g - m < 0 && (m = g, f = A, A = v, v = f), d = 0; m; ) d = (v[--m] = v[m] + A[m] + d) / BASE | 0, v[m] %= BASE;
    for (d && (v.unshift(d), ++p), g = v.length; v[--g] == 0; ) v.pop();
    return u.d = v, u.e = p, external ? round(u, E) : u;
  }
  function checkInt32(i, u, d) {
    if (i !== ~~i || i < u || i > d) throw Error(invalidArgument + i);
  }
  function digitsToString(i) {
    var u, d, f, p = i.length - 1, m = "", h = i[0];
    if (p > 0) {
      for (m += h, u = 1; u < p; u++) f = i[u] + "", d = LOG_BASE - f.length, d && (m += getZeroString(d)), m += f;
      h = i[u], f = h + "", d = LOG_BASE - f.length, d && (m += getZeroString(d));
    } else if (h === 0) return "0";
    for (; h % 10 === 0; ) h /= 10;
    return m + h;
  }
  var divide = /* @__PURE__ */ (function() {
    function i(f, p) {
      var m, h = 0, g = f.length;
      for (f = f.slice(); g--; ) m = f[g] * p + h, f[g] = m % BASE | 0, h = m / BASE | 0;
      return h && f.unshift(h), f;
    }
    function u(f, p, m, h) {
      var g, v;
      if (m != h) v = m > h ? 1 : -1;
      else for (g = v = 0; g < m; g++) if (f[g] != p[g]) {
        v = f[g] > p[g] ? 1 : -1;
        break;
      }
      return v;
    }
    function d(f, p, m) {
      for (var h = 0; m--; ) f[m] -= h, h = f[m] < p[m] ? 1 : 0, f[m] = h * BASE + f[m] - p[m];
      for (; !f[0] && f.length > 1; ) f.shift();
    }
    return function(f, p, m, h) {
      var g, v, A, b, E, j, w, S, C, _, R, M, T, D, O, q, Y, te, ne = f.constructor, le = f.s == p.s ? 1 : -1, ce = f.d, fe = p.d;
      if (!f.s) return new ne(f);
      if (!p.s) throw Error(decimalError + "Division by zero");
      for (v = f.e - p.e, Y = fe.length, O = ce.length, w = new ne(le), S = w.d = [], A = 0; fe[A] == (ce[A] || 0); ) ++A;
      if (fe[A] > (ce[A] || 0) && --v, m == null ? M = m = ne.precision : h ? M = m + (getBase10Exponent(f) - getBase10Exponent(p)) + 1 : M = m, M < 0) return new ne(0);
      if (M = M / LOG_BASE + 2 | 0, A = 0, Y == 1) for (b = 0, fe = fe[0], M++; (A < O || b) && M--; A++) T = b * BASE + (ce[A] || 0), S[A] = T / fe | 0, b = T % fe | 0;
      else {
        for (b = BASE / (fe[0] + 1) | 0, b > 1 && (fe = i(fe, b), ce = i(ce, b), Y = fe.length, O = ce.length), D = Y, C = ce.slice(0, Y), _ = C.length; _ < Y; ) C[_++] = 0;
        te = fe.slice(), te.unshift(0), q = fe[0], fe[1] >= BASE / 2 && ++q;
        do
          b = 0, g = u(fe, C, Y, _), g < 0 ? (R = C[0], Y != _ && (R = R * BASE + (C[1] || 0)), b = R / q | 0, b > 1 ? (b >= BASE && (b = BASE - 1), E = i(fe, b), j = E.length, _ = C.length, g = u(E, C, j, _), g == 1 && (b--, d(E, Y < j ? te : fe, j))) : (b == 0 && (g = b = 1), E = fe.slice()), j = E.length, j < _ && E.unshift(0), d(C, E, _), g == -1 && (_ = C.length, g = u(fe, C, Y, _), g < 1 && (b++, d(C, Y < _ ? te : fe, _))), _ = C.length) : g === 0 && (b++, C = [
            0
          ]), S[A++] = b, g && C[0] ? C[_++] = ce[D] || 0 : (C = [
            ce[D]
          ], _ = 1);
        while ((D++ < O || C[0] !== void 0) && M--);
      }
      return S[0] || S.shift(), w.e = v, round(w, h ? m + getBase10Exponent(w) + 1 : m);
    };
  })();
  function exp(i, u) {
    var d, f, p, m, h, g, v = 0, A = 0, b = i.constructor, E = b.precision;
    if (getBase10Exponent(i) > 16) throw Error(exponentOutOfRange + getBase10Exponent(i));
    if (!i.s) return new b(ONE);
    for (external = false, g = E, h = new b(0.03125); i.abs().gte(0.1); ) i = i.times(h), A += 5;
    for (f = Math.log(mathpow(2, A)) / Math.LN10 * 2 + 5 | 0, g += f, d = p = m = new b(ONE), b.precision = g; ; ) {
      if (p = round(p.times(i), g), d = d.times(++v), h = m.plus(divide(p, d, g)), digitsToString(h.d).slice(0, g) === digitsToString(m.d).slice(0, g)) {
        for (; A--; ) m = round(m.times(m), g);
        return b.precision = E, u == null ? (external = true, round(m, E)) : m;
      }
      m = h;
    }
  }
  function getBase10Exponent(i) {
    for (var u = i.e * LOG_BASE, d = i.d[0]; d >= 10; d /= 10) u++;
    return u;
  }
  function getLn10(i, u, d) {
    if (u > i.LN10.sd()) throw external = true, d && (i.precision = d), Error(decimalError + "LN10 precision limit exceeded");
    return round(new i(i.LN10), u);
  }
  function getZeroString(i) {
    for (var u = ""; i--; ) u += "0";
    return u;
  }
  function ln(i, u) {
    var d, f, p, m, h, g, v, A, b, E = 1, j = 10, w = i, S = w.d, C = w.constructor, _ = C.precision;
    if (w.s < 1) throw Error(decimalError + (w.s ? "NaN" : "-Infinity"));
    if (w.eq(ONE)) return new C(0);
    if (u == null ? (external = false, A = _) : A = u, w.eq(10)) return u == null && (external = true), getLn10(C, A);
    if (A += j, C.precision = A, d = digitsToString(S), f = d.charAt(0), m = getBase10Exponent(w), Math.abs(m) < 15e14) {
      for (; f < 7 && f != 1 || f == 1 && d.charAt(1) > 3; ) w = w.times(i), d = digitsToString(w.d), f = d.charAt(0), E++;
      m = getBase10Exponent(w), f > 1 ? (w = new C("0." + d), m++) : w = new C(f + "." + d.slice(1));
    } else return v = getLn10(C, A + 2, _).times(m + ""), w = ln(new C(f + "." + d.slice(1)), A - j).plus(v), C.precision = _, u == null ? (external = true, round(w, _)) : w;
    for (g = h = w = divide(w.minus(ONE), w.plus(ONE), A), b = round(w.times(w), A), p = 3; ; ) {
      if (h = round(h.times(b), A), v = g.plus(divide(h, new C(p), A)), digitsToString(v.d).slice(0, A) === digitsToString(g.d).slice(0, A)) return g = g.times(2), m !== 0 && (g = g.plus(getLn10(C, A + 2, _).times(m + ""))), g = divide(g, new C(E), A), C.precision = _, u == null ? (external = true, round(g, _)) : g;
      g = v, p += 2;
    }
  }
  function parseDecimal(i, u) {
    var d, f, p;
    for ((d = u.indexOf(".")) > -1 && (u = u.replace(".", "")), (f = u.search(/e/i)) > 0 ? (d < 0 && (d = f), d += +u.slice(f + 1), u = u.substring(0, f)) : d < 0 && (d = u.length), f = 0; u.charCodeAt(f) === 48; ) ++f;
    for (p = u.length; u.charCodeAt(p - 1) === 48; ) --p;
    if (u = u.slice(f, p), u) {
      if (p -= f, d = d - f - 1, i.e = mathfloor(d / LOG_BASE), i.d = [], f = (d + 1) % LOG_BASE, d < 0 && (f += LOG_BASE), f < p) {
        for (f && i.d.push(+u.slice(0, f)), p -= LOG_BASE; f < p; ) i.d.push(+u.slice(f, f += LOG_BASE));
        u = u.slice(f), f = LOG_BASE - u.length;
      } else f -= p;
      for (; f--; ) u += "0";
      if (i.d.push(+u), external && (i.e > MAX_E || i.e < -MAX_E)) throw Error(exponentOutOfRange + d);
    } else i.s = 0, i.e = 0, i.d = [
      0
    ];
    return i;
  }
  function round(i, u, d) {
    var f, p, m, h, g, v, A, b, E = i.d;
    for (h = 1, m = E[0]; m >= 10; m /= 10) h++;
    if (f = u - h, f < 0) f += LOG_BASE, p = u, A = E[b = 0];
    else {
      if (b = Math.ceil((f + 1) / LOG_BASE), m = E.length, b >= m) return i;
      for (A = m = E[b], h = 1; m >= 10; m /= 10) h++;
      f %= LOG_BASE, p = f - LOG_BASE + h;
    }
    if (d !== void 0 && (m = mathpow(10, h - p - 1), g = A / m % 10 | 0, v = u < 0 || E[b + 1] !== void 0 || A % m, v = d < 4 ? (g || v) && (d == 0 || d == (i.s < 0 ? 3 : 2)) : g > 5 || g == 5 && (d == 4 || v || d == 6 && (f > 0 ? p > 0 ? A / mathpow(10, h - p) : 0 : E[b - 1]) % 10 & 1 || d == (i.s < 0 ? 8 : 7))), u < 1 || !E[0]) return v ? (m = getBase10Exponent(i), E.length = 1, u = u - m - 1, E[0] = mathpow(10, (LOG_BASE - u % LOG_BASE) % LOG_BASE), i.e = mathfloor(-u / LOG_BASE) || 0) : (E.length = 1, E[0] = i.e = i.s = 0), i;
    if (f == 0 ? (E.length = b, m = 1, b--) : (E.length = b + 1, m = mathpow(10, LOG_BASE - f), E[b] = p > 0 ? (A / mathpow(10, h - p) % mathpow(10, p) | 0) * m : 0), v) for (; ; ) if (b == 0) {
      (E[0] += m) == BASE && (E[0] = 1, ++i.e);
      break;
    } else {
      if (E[b] += m, E[b] != BASE) break;
      E[b--] = 0, m = 1;
    }
    for (f = E.length; E[--f] === 0; ) E.pop();
    if (external && (i.e > MAX_E || i.e < -MAX_E)) throw Error(exponentOutOfRange + getBase10Exponent(i));
    return i;
  }
  function subtract(i, u) {
    var d, f, p, m, h, g, v, A, b, E, j = i.constructor, w = j.precision;
    if (!i.s || !u.s) return u.s ? u.s = -u.s : u = new j(i), external ? round(u, w) : u;
    if (v = i.d, E = u.d, f = u.e, A = i.e, v = v.slice(), h = A - f, h) {
      for (b = h < 0, b ? (d = v, h = -h, g = E.length) : (d = E, f = A, g = v.length), p = Math.max(Math.ceil(w / LOG_BASE), g) + 2, h > p && (h = p, d.length = 1), d.reverse(), p = h; p--; ) d.push(0);
      d.reverse();
    } else {
      for (p = v.length, g = E.length, b = p < g, b && (g = p), p = 0; p < g; p++) if (v[p] != E[p]) {
        b = v[p] < E[p];
        break;
      }
      h = 0;
    }
    for (b && (d = v, v = E, E = d, u.s = -u.s), g = v.length, p = E.length - g; p > 0; --p) v[g++] = 0;
    for (p = E.length; p > h; ) {
      if (v[--p] < E[p]) {
        for (m = p; m && v[--m] === 0; ) v[m] = BASE - 1;
        --v[m], v[p] += BASE;
      }
      v[p] -= E[p];
    }
    for (; v[--g] === 0; ) v.pop();
    for (; v[0] === 0; v.shift()) --f;
    return v[0] ? (u.d = v, u.e = f, external ? round(u, w) : u) : new j(0);
  }
  function toString(i, u, d) {
    var f, p = getBase10Exponent(i), m = digitsToString(i.d), h = m.length;
    return u ? (d && (f = d - h) > 0 ? m = m.charAt(0) + "." + m.slice(1) + getZeroString(f) : h > 1 && (m = m.charAt(0) + "." + m.slice(1)), m = m + (p < 0 ? "e" : "e+") + p) : p < 0 ? (m = "0." + getZeroString(-p - 1) + m, d && (f = d - h) > 0 && (m += getZeroString(f))) : p >= h ? (m += getZeroString(p + 1 - h), d && (f = d - p - 1) > 0 && (m = m + "." + getZeroString(f))) : ((f = p + 1) < h && (m = m.slice(0, f) + "." + m.slice(f)), d && (f = d - h) > 0 && (p + 1 === h && (m += "."), m += getZeroString(f))), i.s < 0 ? "-" + m : m;
  }
  function truncate(i, u) {
    if (i.length > u) return i.length = u, true;
  }
  function clone(i) {
    var u, d, f;
    function p(m) {
      var h = this;
      if (!(h instanceof p)) return new p(m);
      if (h.constructor = p, m instanceof p) {
        h.s = m.s, h.e = m.e, h.d = (m = m.d) ? m.slice() : m;
        return;
      }
      if (typeof m == "number") {
        if (m * 0 !== 0) throw Error(invalidArgument + m);
        if (m > 0) h.s = 1;
        else if (m < 0) m = -m, h.s = -1;
        else {
          h.s = 0, h.e = 0, h.d = [
            0
          ];
          return;
        }
        if (m === ~~m && m < 1e7) {
          h.e = 0, h.d = [
            m
          ];
          return;
        }
        return parseDecimal(h, m.toString());
      } else if (typeof m != "string") throw Error(invalidArgument + m);
      if (m.charCodeAt(0) === 45 ? (m = m.slice(1), h.s = -1) : h.s = 1, isDecimal.test(m)) parseDecimal(h, m);
      else throw Error(invalidArgument + m);
    }
    if (p.prototype = P, p.ROUND_UP = 0, p.ROUND_DOWN = 1, p.ROUND_CEIL = 2, p.ROUND_FLOOR = 3, p.ROUND_HALF_UP = 4, p.ROUND_HALF_DOWN = 5, p.ROUND_HALF_EVEN = 6, p.ROUND_HALF_CEIL = 7, p.ROUND_HALF_FLOOR = 8, p.clone = clone, p.config = p.set = config, i === void 0 && (i = {}), i) for (f = [
      "precision",
      "rounding",
      "toExpNeg",
      "toExpPos",
      "LN10"
    ], u = 0; u < f.length; ) i.hasOwnProperty(d = f[u++]) || (i[d] = this[d]);
    return p.config(i), p;
  }
  function config(i) {
    if (!i || typeof i != "object") throw Error(decimalError + "Object expected");
    var u, d, f, p = [
      "precision",
      1,
      MAX_DIGITS,
      "rounding",
      0,
      8,
      "toExpNeg",
      -1 / 0,
      0,
      "toExpPos",
      0,
      1 / 0
    ];
    for (u = 0; u < p.length; u += 3) if ((f = i[d = p[u]]) !== void 0) if (mathfloor(f) === f && f >= p[u + 1] && f <= p[u + 2]) this[d] = f;
    else throw Error(invalidArgument + d + ": " + f);
    if ((f = i[d = "LN10"]) !== void 0) if (f == Math.LN10) this[d] = new this(f);
    else throw Error(invalidArgument + d + ": " + f);
    return this;
  }
  var Decimal = clone(defaults);
  ONE = new Decimal(1);
  const Decimal$1 = Decimal;
  function _toConsumableArray$9(i) {
    return _arrayWithoutHoles$9(i) || _iterableToArray$a(i) || _unsupportedIterableToArray$f(i) || _nonIterableSpread$9();
  }
  function _nonIterableSpread$9() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$f(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$f(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$f(i, u);
    }
  }
  function _iterableToArray$a(i) {
    if (typeof Symbol < "u" && Symbol.iterator in Object(i)) return Array.from(i);
  }
  function _arrayWithoutHoles$9(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$f(i);
  }
  function _arrayLikeToArray$f(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  var identity$1 = function i(u) {
    return u;
  }, PLACE_HOLDER = {}, isPlaceHolder = function i(u) {
    return u === PLACE_HOLDER;
  }, curry0 = function i(u) {
    return function d() {
      return arguments.length === 0 || arguments.length === 1 && isPlaceHolder(arguments.length <= 0 ? void 0 : arguments[0]) ? d : u.apply(void 0, arguments);
    };
  }, curryN = function i(u, d) {
    return u === 1 ? d : curry0(function() {
      for (var f = arguments.length, p = new Array(f), m = 0; m < f; m++) p[m] = arguments[m];
      var h = p.filter(function(g) {
        return g !== PLACE_HOLDER;
      }).length;
      return h >= u ? d.apply(void 0, p) : i(u - h, curry0(function() {
        for (var g = arguments.length, v = new Array(g), A = 0; A < g; A++) v[A] = arguments[A];
        var b = p.map(function(E) {
          return isPlaceHolder(E) ? v.shift() : E;
        });
        return d.apply(void 0, _toConsumableArray$9(b).concat(v));
      }));
    });
  }, curry = function i(u) {
    return curryN(u.length, u);
  }, range$1 = function i(u, d) {
    for (var f = [], p = u; p < d; ++p) f[p - u] = p;
    return f;
  }, map = curry(function(i, u) {
    return Array.isArray(u) ? u.map(i) : Object.keys(u).map(function(d) {
      return u[d];
    }).map(i);
  }), compose = function i() {
    for (var u = arguments.length, d = new Array(u), f = 0; f < u; f++) d[f] = arguments[f];
    if (!d.length) return identity$1;
    var p = d.reverse(), m = p[0], h = p.slice(1);
    return function() {
      return h.reduce(function(g, v) {
        return v(g);
      }, m.apply(void 0, arguments));
    };
  }, reverse = function i(u) {
    return Array.isArray(u) ? u.reverse() : u.split("").reverse.join("");
  }, memoize$1 = function i(u) {
    var d = null, f = null;
    return function() {
      for (var p = arguments.length, m = new Array(p), h = 0; h < p; h++) m[h] = arguments[h];
      return d && m.every(function(g, v) {
        return g === d[v];
      }) || (d = m, f = u.apply(void 0, m)), f;
    };
  };
  function getDigitCount(i) {
    var u;
    return i === 0 ? u = 1 : u = Math.floor(new Decimal$1(i).abs().log(10).toNumber()) + 1, u;
  }
  function rangeStep(i, u, d) {
    for (var f = new Decimal$1(i), p = 0, m = []; f.lt(u) && p < 1e5; ) m.push(f.toNumber()), f = f.add(d), p++;
    return m;
  }
  var interpolateNumber = curry(function(i, u, d) {
    var f = +i, p = +u;
    return f + d * (p - f);
  }), uninterpolateNumber = curry(function(i, u, d) {
    var f = u - +i;
    return f = f || 1 / 0, (d - i) / f;
  }), uninterpolateTruncation = curry(function(i, u, d) {
    var f = u - +i;
    return f = f || 1 / 0, Math.max(0, Math.min(1, (d - i) / f));
  });
  const Arithmetic = {
    rangeStep,
    getDigitCount,
    interpolateNumber,
    uninterpolateNumber,
    uninterpolateTruncation
  };
  function _toConsumableArray$8(i) {
    return _arrayWithoutHoles$8(i) || _iterableToArray$9(i) || _unsupportedIterableToArray$e(i) || _nonIterableSpread$8();
  }
  function _nonIterableSpread$8() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _iterableToArray$9(i) {
    if (typeof Symbol < "u" && Symbol.iterator in Object(i)) return Array.from(i);
  }
  function _arrayWithoutHoles$8(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$e(i);
  }
  function _slicedToArray$7(i, u) {
    return _arrayWithHoles$8(i) || _iterableToArrayLimit$7(i, u) || _unsupportedIterableToArray$e(i, u) || _nonIterableRest$8();
  }
  function _nonIterableRest$8() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$e(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$e(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$e(i, u);
    }
  }
  function _arrayLikeToArray$e(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$7(i, u) {
    if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(i)))) {
      var d = [], f = true, p = false, m = void 0;
      try {
        for (var h = i[Symbol.iterator](), g; !(f = (g = h.next()).done) && (d.push(g.value), !(u && d.length === u)); f = true) ;
      } catch (v) {
        p = true, m = v;
      } finally {
        try {
          !f && h.return != null && h.return();
        } finally {
          if (p) throw m;
        }
      }
      return d;
    }
  }
  function _arrayWithHoles$8(i) {
    if (Array.isArray(i)) return i;
  }
  function getValidInterval(i) {
    var u = _slicedToArray$7(i, 2), d = u[0], f = u[1], p = d, m = f;
    return d > f && (p = f, m = d), [
      p,
      m
    ];
  }
  function getFormatStep(i, u, d) {
    if (i.lte(0)) return new Decimal$1(0);
    var f = Arithmetic.getDigitCount(i.toNumber()), p = new Decimal$1(10).pow(f), m = i.div(p), h = f !== 1 ? 0.05 : 0.1, g = new Decimal$1(Math.ceil(m.div(h).toNumber())).add(d).mul(h), v = g.mul(p);
    return u ? v : new Decimal$1(Math.ceil(v));
  }
  function getTickOfSingleValue(i, u, d) {
    var f = 1, p = new Decimal$1(i);
    if (!p.isint() && d) {
      var m = Math.abs(i);
      m < 1 ? (f = new Decimal$1(10).pow(Arithmetic.getDigitCount(i) - 1), p = new Decimal$1(Math.floor(p.div(f).toNumber())).mul(f)) : m > 1 && (p = new Decimal$1(Math.floor(i)));
    } else i === 0 ? p = new Decimal$1(Math.floor((u - 1) / 2)) : d || (p = new Decimal$1(Math.floor(i)));
    var h = Math.floor((u - 1) / 2), g = compose(map(function(v) {
      return p.add(new Decimal$1(v - h).mul(f)).toNumber();
    }), range$1);
    return g(0, u);
  }
  function calculateStep(i, u, d, f) {
    var p = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
    if (!Number.isFinite((u - i) / (d - 1))) return {
      step: new Decimal$1(0),
      tickMin: new Decimal$1(0),
      tickMax: new Decimal$1(0)
    };
    var m = getFormatStep(new Decimal$1(u).sub(i).div(d - 1), f, p), h;
    i <= 0 && u >= 0 ? h = new Decimal$1(0) : (h = new Decimal$1(i).add(u).div(2), h = h.sub(new Decimal$1(h).mod(m)));
    var g = Math.ceil(h.sub(i).div(m).toNumber()), v = Math.ceil(new Decimal$1(u).sub(h).div(m).toNumber()), A = g + v + 1;
    return A > d ? calculateStep(i, u, d, f, p + 1) : (A < d && (v = u > 0 ? v + (d - A) : v, g = u > 0 ? g : g + (d - A)), {
      step: m,
      tickMin: h.sub(new Decimal$1(g).mul(m)),
      tickMax: h.add(new Decimal$1(v).mul(m))
    });
  }
  function getNiceTickValuesFn(i) {
    var u = _slicedToArray$7(i, 2), d = u[0], f = u[1], p = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true, h = Math.max(p, 2), g = getValidInterval([
      d,
      f
    ]), v = _slicedToArray$7(g, 2), A = v[0], b = v[1];
    if (A === -1 / 0 || b === 1 / 0) {
      var E = b === 1 / 0 ? [
        A
      ].concat(_toConsumableArray$8(range$1(0, p - 1).map(function() {
        return 1 / 0;
      }))) : [].concat(_toConsumableArray$8(range$1(0, p - 1).map(function() {
        return -1 / 0;
      })), [
        b
      ]);
      return d > f ? reverse(E) : E;
    }
    if (A === b) return getTickOfSingleValue(A, p, m);
    var j = calculateStep(A, b, h, m), w = j.step, S = j.tickMin, C = j.tickMax, _ = Arithmetic.rangeStep(S, C.add(new Decimal$1(0.1).mul(w)), w);
    return d > f ? reverse(_) : _;
  }
  function getTickValuesFixedDomainFn(i, u) {
    var d = _slicedToArray$7(i, 2), f = d[0], p = d[1], m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true, h = getValidInterval([
      f,
      p
    ]), g = _slicedToArray$7(h, 2), v = g[0], A = g[1];
    if (v === -1 / 0 || A === 1 / 0) return [
      f,
      p
    ];
    if (v === A) return [
      v
    ];
    var b = Math.max(u, 2), E = getFormatStep(new Decimal$1(A).sub(v).div(b - 1), m, 0), j = [].concat(_toConsumableArray$8(Arithmetic.rangeStep(new Decimal$1(v), new Decimal$1(A).sub(new Decimal$1(0.99).mul(E)), E)), [
      A
    ]);
    return f > p ? reverse(j) : j;
  }
  var getNiceTickValues = memoize$1(getNiceTickValuesFn), getTickValuesFixedDomain = memoize$1(getTickValuesFixedDomainFn), prefix = "Invariant failed";
  function invariant(i, u) {
    throw new Error(prefix);
  }
  var _excluded$d = [
    "offset",
    "layout",
    "width",
    "dataKey",
    "data",
    "dataPointFormatter",
    "xAxis",
    "yAxis"
  ];
  function _typeof$w(i) {
    "@babel/helpers - typeof";
    return _typeof$w = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$w(i);
  }
  function _extends$l() {
    return _extends$l = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$l.apply(this, arguments);
  }
  function _slicedToArray$6(i, u) {
    return _arrayWithHoles$7(i) || _iterableToArrayLimit$6(i, u) || _unsupportedIterableToArray$d(i, u) || _nonIterableRest$7();
  }
  function _nonIterableRest$7() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$d(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$d(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$d(i, u);
    }
  }
  function _arrayLikeToArray$d(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$6(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$7(i) {
    if (Array.isArray(i)) return i;
  }
  function _objectWithoutProperties$b(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$c(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$c(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function _classCallCheck$d(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$d(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$v(f.key), f);
    }
  }
  function _createClass$d(i, u, d) {
    return u && _defineProperties$d(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$a(i, u, d) {
    return u = _getPrototypeOf$b(u), _possibleConstructorReturn$b(i, _isNativeReflectConstruct$b() ? Reflect.construct(u, d || [], _getPrototypeOf$b(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$b(i, u) {
    if (u && (_typeof$w(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$b(i);
  }
  function _assertThisInitialized$b(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$b() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$b = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$b(i) {
    return _getPrototypeOf$b = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$b(i);
  }
  function _inherits$b(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$c(i, u);
  }
  function _setPrototypeOf$c(i, u) {
    return _setPrototypeOf$c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$c(i, u);
  }
  function _defineProperty$v(i, u, d) {
    return u = _toPropertyKey$v(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$v(i) {
    var u = _toPrimitive$v(i, "string");
    return _typeof$w(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$v(i, u) {
    if (_typeof$w(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$w(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var ErrorBar = (function(i) {
    function u() {
      return _classCallCheck$d(this, u), _callSuper$a(this, u, arguments);
    }
    return _inherits$b(u, i), _createClass$d(u, [
      {
        key: "render",
        value: function() {
          var f = this.props, p = f.offset, m = f.layout, h = f.width, g = f.dataKey, v = f.data, A = f.dataPointFormatter, b = f.xAxis, E = f.yAxis, j = _objectWithoutProperties$b(f, _excluded$d), w = filterProps(j, false);
          this.props.direction === "x" && b.type !== "number" && invariant();
          var S = v.map(function(C) {
            var _ = A(C, g), R = _.x, M = _.y, T = _.value, D = _.errorVal;
            if (!D) return null;
            var O = [], q, Y;
            if (Array.isArray(D)) {
              var te = _slicedToArray$6(D, 2);
              q = te[0], Y = te[1];
            } else q = Y = D;
            if (m === "vertical") {
              var ne = b.scale, le = M + p, ce = le + h, fe = le - h, ue = ne(T - q), ge = ne(T + Y);
              O.push({
                x1: ge,
                y1: ce,
                x2: ge,
                y2: fe
              }), O.push({
                x1: ue,
                y1: le,
                x2: ge,
                y2: le
              }), O.push({
                x1: ue,
                y1: ce,
                x2: ue,
                y2: fe
              });
            } else if (m === "horizontal") {
              var me = E.scale, se = R + p, oe = se - h, pe = se + h, xe = me(T - q), ie = me(T + Y);
              O.push({
                x1: oe,
                y1: ie,
                x2: pe,
                y2: ie
              }), O.push({
                x1: se,
                y1: xe,
                x2: se,
                y2: ie
              }), O.push({
                x1: oe,
                y1: xe,
                x2: pe,
                y2: xe
              });
            }
            return React.createElement(Layer, _extends$l({
              className: "recharts-errorBar",
              key: "bar-".concat(O.map(function(be) {
                return "".concat(be.x1, "-").concat(be.x2, "-").concat(be.y1, "-").concat(be.y2);
              }))
            }, w), O.map(function(be) {
              return React.createElement("line", _extends$l({}, be, {
                key: "line-".concat(be.x1, "-").concat(be.x2, "-").concat(be.y1, "-").concat(be.y2)
              }));
            }));
          });
          return React.createElement(Layer, {
            className: "recharts-errorBars"
          }, S);
        }
      }
    ]);
  })(React.Component);
  _defineProperty$v(ErrorBar, "defaultProps", {
    stroke: "black",
    strokeWidth: 1.5,
    width: 5,
    offset: 0,
    layout: "horizontal"
  });
  _defineProperty$v(ErrorBar, "displayName", "ErrorBar");
  function _typeof$v(i) {
    "@babel/helpers - typeof";
    return _typeof$v = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$v(i);
  }
  function ownKeys$r(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$r(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$r(Object(d), true).forEach(function(f) {
        _defineProperty$u(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$r(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$u(i, u, d) {
    return u = _toPropertyKey$u(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$u(i) {
    var u = _toPrimitive$u(i, "string");
    return _typeof$v(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$u(i, u) {
    if (_typeof$v(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$v(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var getLegendProps = function i(u) {
    var d = u.children, f = u.formattedGraphicalItems, p = u.legendWidth, m = u.legendContent, h = findChildByType(d, Legend);
    if (!h) return null;
    var g = Legend.defaultProps, v = g !== void 0 ? _objectSpread$r(_objectSpread$r({}, g), h.props) : {}, A;
    return h.props && h.props.payload ? A = h.props && h.props.payload : m === "children" ? A = (f || []).reduce(function(b, E) {
      var j = E.item, w = E.props, S = w.sectors || w.data || [];
      return b.concat(S.map(function(C) {
        return {
          type: h.props.iconType || j.props.legendType,
          value: C.name,
          color: C.fill,
          payload: C
        };
      }));
    }, []) : A = (f || []).map(function(b) {
      var E = b.item, j = E.type.defaultProps, w = j !== void 0 ? _objectSpread$r(_objectSpread$r({}, j), E.props) : {}, S = w.dataKey, C = w.name, _ = w.legendType, R = w.hide;
      return {
        inactive: R,
        dataKey: S,
        type: v.iconType || _ || "square",
        color: getMainColorOfGraphicItem(E),
        value: C || S,
        payload: w
      };
    }), _objectSpread$r(_objectSpread$r(_objectSpread$r({}, v), Legend.getWithHeight(h, p)), {}, {
      payload: A,
      item: h
    });
  };
  function _typeof$u(i) {
    "@babel/helpers - typeof";
    return _typeof$u = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$u(i);
  }
  function _toConsumableArray$7(i) {
    return _arrayWithoutHoles$7(i) || _iterableToArray$8(i) || _unsupportedIterableToArray$c(i) || _nonIterableSpread$7();
  }
  function _nonIterableSpread$7() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$c(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$c(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$c(i, u);
    }
  }
  function _iterableToArray$8(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles$7(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$c(i);
  }
  function _arrayLikeToArray$c(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function ownKeys$q(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$q(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$q(Object(d), true).forEach(function(f) {
        _defineProperty$t(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$q(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$t(i, u, d) {
    return u = _toPropertyKey$t(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$t(i) {
    var u = _toPrimitive$t(i, "string");
    return _typeof$u(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$t(i, u) {
    if (_typeof$u(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$u(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function getValueByDataKey(i, u, d) {
    return isNil(i) || isNil(u) ? d : isNumOrStr(u) ? get(i, u, d) : isFunction(u) ? u(i) : d;
  }
  function getDomainOfDataByKey(i, u, d, f) {
    var p = flatMap(i, function(g) {
      return getValueByDataKey(g, u);
    });
    if (d === "number") {
      var m = p.filter(function(g) {
        return isNumber(g) || parseFloat(g);
      });
      return m.length ? [
        min(m),
        max(m)
      ] : [
        1 / 0,
        -1 / 0
      ];
    }
    var h = f ? p.filter(function(g) {
      return !isNil(g);
    }) : p;
    return h.map(function(g) {
      return isNumOrStr(g) || g instanceof Date ? g : "";
    });
  }
  var calculateActiveTickIndex = function i(u) {
    var d, f = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [], p = arguments.length > 2 ? arguments[2] : void 0, m = arguments.length > 3 ? arguments[3] : void 0, h = -1, g = (d = f == null ? void 0 : f.length) !== null && d !== void 0 ? d : 0;
    if (g <= 1) return 0;
    if (m && m.axisType === "angleAxis" && Math.abs(Math.abs(m.range[1] - m.range[0]) - 360) <= 1e-6) for (var v = m.range, A = 0; A < g; A++) {
      var b = A > 0 ? p[A - 1].coordinate : p[g - 1].coordinate, E = p[A].coordinate, j = A >= g - 1 ? p[0].coordinate : p[A + 1].coordinate, w = void 0;
      if (mathSign(E - b) !== mathSign(j - E)) {
        var S = [];
        if (mathSign(j - E) === mathSign(v[1] - v[0])) {
          w = j;
          var C = E + v[1] - v[0];
          S[0] = Math.min(C, (C + b) / 2), S[1] = Math.max(C, (C + b) / 2);
        } else {
          w = b;
          var _ = j + v[1] - v[0];
          S[0] = Math.min(E, (_ + E) / 2), S[1] = Math.max(E, (_ + E) / 2);
        }
        var R = [
          Math.min(E, (w + E) / 2),
          Math.max(E, (w + E) / 2)
        ];
        if (u > R[0] && u <= R[1] || u >= S[0] && u <= S[1]) {
          h = p[A].index;
          break;
        }
      } else {
        var M = Math.min(b, j), T = Math.max(b, j);
        if (u > (M + E) / 2 && u <= (T + E) / 2) {
          h = p[A].index;
          break;
        }
      }
    }
    else for (var D = 0; D < g; D++) if (D === 0 && u <= (f[D].coordinate + f[D + 1].coordinate) / 2 || D > 0 && D < g - 1 && u > (f[D].coordinate + f[D - 1].coordinate) / 2 && u <= (f[D].coordinate + f[D + 1].coordinate) / 2 || D === g - 1 && u > (f[D].coordinate + f[D - 1].coordinate) / 2) {
      h = f[D].index;
      break;
    }
    return h;
  }, getMainColorOfGraphicItem = function i(u) {
    var d, f = u, p = f.type.displayName, m = (d = u.type) !== null && d !== void 0 && d.defaultProps ? _objectSpread$q(_objectSpread$q({}, u.type.defaultProps), u.props) : u.props, h = m.stroke, g = m.fill, v;
    switch (p) {
      case "Line":
        v = h;
        break;
      case "Area":
      case "Radar":
        v = h && h !== "none" ? h : g;
        break;
      default:
        v = g;
        break;
    }
    return v;
  }, getBarSizeList = function i(u) {
    var d = u.barSize, f = u.totalSize, p = u.stackGroups, m = p === void 0 ? {} : p;
    if (!m) return {};
    for (var h = {}, g = Object.keys(m), v = 0, A = g.length; v < A; v++) for (var b = m[g[v]].stackGroups, E = Object.keys(b), j = 0, w = E.length; j < w; j++) {
      var S = b[E[j]], C = S.items, _ = S.cateAxisId, R = C.filter(function(Y) {
        return getDisplayName(Y.type).indexOf("Bar") >= 0;
      });
      if (R && R.length) {
        var M = R[0].type.defaultProps, T = M !== void 0 ? _objectSpread$q(_objectSpread$q({}, M), R[0].props) : R[0].props, D = T.barSize, O = T[_];
        h[O] || (h[O] = []);
        var q = isNil(D) ? d : D;
        h[O].push({
          item: R[0],
          stackList: R.slice(1),
          barSize: isNil(q) ? void 0 : getPercentValue(q, f, 0)
        });
      }
    }
    return h;
  }, getBarPosition = function i(u) {
    var d = u.barGap, f = u.barCategoryGap, p = u.bandSize, m = u.sizeList, h = m === void 0 ? [] : m, g = u.maxBarSize, v = h.length;
    if (v < 1) return null;
    var A = getPercentValue(d, p, 0, true), b, E = [];
    if (h[0].barSize === +h[0].barSize) {
      var j = false, w = p / v, S = h.reduce(function(D, O) {
        return D + O.barSize || 0;
      }, 0);
      S += (v - 1) * A, S >= p && (S -= (v - 1) * A, A = 0), S >= p && w > 0 && (j = true, w *= 0.9, S = v * w);
      var C = (p - S) / 2 >> 0, _ = {
        offset: C - A,
        size: 0
      };
      b = h.reduce(function(D, O) {
        var q = {
          item: O.item,
          position: {
            offset: _.offset + _.size + A,
            size: j ? w : O.barSize
          }
        }, Y = [].concat(_toConsumableArray$7(D), [
          q
        ]);
        return _ = Y[Y.length - 1].position, O.stackList && O.stackList.length && O.stackList.forEach(function(te) {
          Y.push({
            item: te,
            position: _
          });
        }), Y;
      }, E);
    } else {
      var R = getPercentValue(f, p, 0, true);
      p - 2 * R - (v - 1) * A <= 0 && (A = 0);
      var M = (p - 2 * R - (v - 1) * A) / v;
      M > 1 && (M >>= 0);
      var T = g === +g ? Math.min(M, g) : M;
      b = h.reduce(function(D, O, q) {
        var Y = [].concat(_toConsumableArray$7(D), [
          {
            item: O.item,
            position: {
              offset: R + (M + A) * q + (M - T) / 2,
              size: T
            }
          }
        ]);
        return O.stackList && O.stackList.length && O.stackList.forEach(function(te) {
          Y.push({
            item: te,
            position: Y[Y.length - 1].position
          });
        }), Y;
      }, E);
    }
    return b;
  }, appendOffsetOfLegend = function i(u, d, f, p) {
    var m = f.children, h = f.width, g = f.margin, v = h - (g.left || 0) - (g.right || 0), A = getLegendProps({
      children: m,
      legendWidth: v
    });
    if (A) {
      var b = p || {}, E = b.width, j = b.height, w = A.align, S = A.verticalAlign, C = A.layout;
      if ((C === "vertical" || C === "horizontal" && S === "middle") && w !== "center" && isNumber(u[w])) return _objectSpread$q(_objectSpread$q({}, u), {}, _defineProperty$t({}, w, u[w] + (E || 0)));
      if ((C === "horizontal" || C === "vertical" && w === "center") && S !== "middle" && isNumber(u[S])) return _objectSpread$q(_objectSpread$q({}, u), {}, _defineProperty$t({}, S, u[S] + (j || 0)));
    }
    return u;
  }, isErrorBarRelevantForAxis = function i(u, d, f) {
    return isNil(d) ? true : u === "horizontal" ? d === "yAxis" : u === "vertical" || f === "x" ? d === "xAxis" : f === "y" ? d === "yAxis" : true;
  }, getDomainOfErrorBars = function i(u, d, f, p, m) {
    var h = d.props.children, g = findAllByType(h, ErrorBar).filter(function(A) {
      return isErrorBarRelevantForAxis(p, m, A.props.direction);
    });
    if (g && g.length) {
      var v = g.map(function(A) {
        return A.props.dataKey;
      });
      return u.reduce(function(A, b) {
        var E = getValueByDataKey(b, f);
        if (isNil(E)) return A;
        var j = Array.isArray(E) ? [
          min(E),
          max(E)
        ] : [
          E,
          E
        ], w = v.reduce(function(S, C) {
          var _ = getValueByDataKey(b, C, 0), R = j[0] - Math.abs(Array.isArray(_) ? _[0] : _), M = j[1] + Math.abs(Array.isArray(_) ? _[1] : _);
          return [
            Math.min(R, S[0]),
            Math.max(M, S[1])
          ];
        }, [
          1 / 0,
          -1 / 0
        ]);
        return [
          Math.min(w[0], A[0]),
          Math.max(w[1], A[1])
        ];
      }, [
        1 / 0,
        -1 / 0
      ]);
    }
    return null;
  }, parseErrorBarsOfAxis = function i(u, d, f, p, m) {
    var h = d.map(function(g) {
      return getDomainOfErrorBars(u, g, f, m, p);
    }).filter(function(g) {
      return !isNil(g);
    });
    return h && h.length ? h.reduce(function(g, v) {
      return [
        Math.min(g[0], v[0]),
        Math.max(g[1], v[1])
      ];
    }, [
      1 / 0,
      -1 / 0
    ]) : null;
  }, getDomainOfItemsWithSameAxis = function i(u, d, f, p, m) {
    var h = d.map(function(v) {
      var A = v.props.dataKey;
      return f === "number" && A && getDomainOfErrorBars(u, v, A, p) || getDomainOfDataByKey(u, A, f, m);
    });
    if (f === "number") return h.reduce(function(v, A) {
      return [
        Math.min(v[0], A[0]),
        Math.max(v[1], A[1])
      ];
    }, [
      1 / 0,
      -1 / 0
    ]);
    var g = {};
    return h.reduce(function(v, A) {
      for (var b = 0, E = A.length; b < E; b++) g[A[b]] || (g[A[b]] = true, v.push(A[b]));
      return v;
    }, []);
  }, isCategoricalAxis = function i(u, d) {
    return u === "horizontal" && d === "xAxis" || u === "vertical" && d === "yAxis" || u === "centric" && d === "angleAxis" || u === "radial" && d === "radiusAxis";
  }, getCoordinatesOfGrid = function i(u, d, f, p) {
    if (p) return u.map(function(v) {
      return v.coordinate;
    });
    var m, h, g = u.map(function(v) {
      return v.coordinate === d && (m = true), v.coordinate === f && (h = true), v.coordinate;
    });
    return m || g.push(d), h || g.push(f), g;
  }, getTicksOfAxis = function i(u, d, f) {
    if (!u) return null;
    var p = u.scale, m = u.duplicateDomain, h = u.type, g = u.range, v = u.realScaleType === "scaleBand" ? p.bandwidth() / 2 : 2, A = (d || f) && h === "category" && p.bandwidth ? p.bandwidth() / v : 0;
    if (A = u.axisType === "angleAxis" && (g == null ? void 0 : g.length) >= 2 ? mathSign(g[0] - g[1]) * 2 * A : A, d && (u.ticks || u.niceTicks)) {
      var b = (u.ticks || u.niceTicks).map(function(E) {
        var j = m ? m.indexOf(E) : E;
        return {
          coordinate: p(j) + A,
          value: E,
          offset: A
        };
      });
      return b.filter(function(E) {
        return !isNan(E.coordinate);
      });
    }
    return u.isCategorical && u.categoricalDomain ? u.categoricalDomain.map(function(E, j) {
      return {
        coordinate: p(E) + A,
        value: E,
        index: j,
        offset: A
      };
    }) : p.ticks && !f ? p.ticks(u.tickCount).map(function(E) {
      return {
        coordinate: p(E) + A,
        value: E,
        offset: A
      };
    }) : p.domain().map(function(E, j) {
      return {
        coordinate: p(E) + A,
        value: m ? m[E] : E,
        index: j,
        offset: A
      };
    });
  }, handlerWeakMap = /* @__PURE__ */ new WeakMap(), combineEventHandlers = function i(u, d) {
    if (typeof d != "function") return u;
    handlerWeakMap.has(u) || handlerWeakMap.set(u, /* @__PURE__ */ new WeakMap());
    var f = handlerWeakMap.get(u);
    if (f.has(d)) return f.get(d);
    var p = function() {
      u.apply(void 0, arguments), d.apply(void 0, arguments);
    };
    return f.set(d, p), p;
  }, parseScale = function i(u, d, f) {
    var p = u.scale, m = u.type, h = u.layout, g = u.axisType;
    if (p === "auto") return h === "radial" && g === "radiusAxis" ? {
      scale: band(),
      realScaleType: "band"
    } : h === "radial" && g === "angleAxis" ? {
      scale: linear(),
      realScaleType: "linear"
    } : m === "category" && d && (d.indexOf("LineChart") >= 0 || d.indexOf("AreaChart") >= 0 || d.indexOf("ComposedChart") >= 0 && !f) ? {
      scale: point(),
      realScaleType: "point"
    } : m === "category" ? {
      scale: band(),
      realScaleType: "band"
    } : {
      scale: linear(),
      realScaleType: "linear"
    };
    if (isString$1(p)) {
      var v = "scale".concat(upperFirst(p));
      return {
        scale: (d3Scales[v] || point)(),
        realScaleType: d3Scales[v] ? v : "point"
      };
    }
    return isFunction(p) ? {
      scale: p
    } : {
      scale: point(),
      realScaleType: "point"
    };
  }, EPS = 1e-4, checkDomainOfScale = function i(u) {
    var d = u.domain();
    if (!(!d || d.length <= 2)) {
      var f = d.length, p = u.range(), m = Math.min(p[0], p[1]) - EPS, h = Math.max(p[0], p[1]) + EPS, g = u(d[0]), v = u(d[f - 1]);
      (g < m || g > h || v < m || v > h) && u.domain([
        d[0],
        d[f - 1]
      ]);
    }
  }, findPositionOfBar = function i(u, d) {
    if (!u) return null;
    for (var f = 0, p = u.length; f < p; f++) if (u[f].item === d) return u[f].position;
    return null;
  }, truncateByDomain = function i(u, d) {
    if (!d || d.length !== 2 || !isNumber(d[0]) || !isNumber(d[1])) return u;
    var f = Math.min(d[0], d[1]), p = Math.max(d[0], d[1]), m = [
      u[0],
      u[1]
    ];
    return (!isNumber(u[0]) || u[0] < f) && (m[0] = f), (!isNumber(u[1]) || u[1] > p) && (m[1] = p), m[0] > p && (m[0] = p), m[1] < f && (m[1] = f), m;
  }, offsetSign = function i(u) {
    var d = u.length;
    if (!(d <= 0)) for (var f = 0, p = u[0].length; f < p; ++f) for (var m = 0, h = 0, g = 0; g < d; ++g) {
      var v = isNan(u[g][f][1]) ? u[g][f][0] : u[g][f][1];
      v >= 0 ? (u[g][f][0] = m, u[g][f][1] = m + v, m = u[g][f][1]) : (u[g][f][0] = h, u[g][f][1] = h + v, h = u[g][f][1]);
    }
  }, offsetPositive = function i(u) {
    var d = u.length;
    if (!(d <= 0)) for (var f = 0, p = u[0].length; f < p; ++f) for (var m = 0, h = 0; h < d; ++h) {
      var g = isNan(u[h][f][1]) ? u[h][f][0] : u[h][f][1];
      g >= 0 ? (u[h][f][0] = m, u[h][f][1] = m + g, m = u[h][f][1]) : (u[h][f][0] = 0, u[h][f][1] = 0);
    }
  }, STACK_OFFSET_MAP = {
    sign: offsetSign,
    expand: stackOffsetExpand,
    none: stackOffsetNone,
    silhouette: stackOffsetSilhouette,
    wiggle: stackOffsetWiggle,
    positive: offsetPositive
  }, getStackedData = function i(u, d, f) {
    var p = d.map(function(g) {
      return g.props.dataKey;
    }), m = STACK_OFFSET_MAP[f], h = shapeStack().keys(p).value(function(g, v) {
      return +getValueByDataKey(g, v, 0);
    }).order(stackOrderNone).offset(m);
    return h(u);
  }, getStackGroupsByAxisId = function i(u, d, f, p, m, h) {
    if (!u) return null;
    var g = h ? d.reverse() : d, v = {}, A = g.reduce(function(E, j) {
      var w, S = (w = j.type) !== null && w !== void 0 && w.defaultProps ? _objectSpread$q(_objectSpread$q({}, j.type.defaultProps), j.props) : j.props, C = S.stackId, _ = S.hide;
      if (_) return E;
      var R = S[f], M = E[R] || {
        hasStack: false,
        stackGroups: {}
      };
      if (isNumOrStr(C)) {
        var T = M.stackGroups[C] || {
          numericAxisId: f,
          cateAxisId: p,
          items: []
        };
        T.items.push(j), M.hasStack = true, M.stackGroups[C] = T;
      } else M.stackGroups[uniqueId("_stackId_")] = {
        numericAxisId: f,
        cateAxisId: p,
        items: [
          j
        ]
      };
      return _objectSpread$q(_objectSpread$q({}, E), {}, _defineProperty$t({}, R, M));
    }, v), b = {};
    return Object.keys(A).reduce(function(E, j) {
      var w = A[j];
      if (w.hasStack) {
        var S = {};
        w.stackGroups = Object.keys(w.stackGroups).reduce(function(C, _) {
          var R = w.stackGroups[_];
          return _objectSpread$q(_objectSpread$q({}, C), {}, _defineProperty$t({}, _, {
            numericAxisId: f,
            cateAxisId: p,
            items: R.items,
            stackedData: getStackedData(u, R.items, m)
          }));
        }, S);
      }
      return _objectSpread$q(_objectSpread$q({}, E), {}, _defineProperty$t({}, j, w));
    }, b);
  }, getTicksOfScale = function i(u, d) {
    var f = d.realScaleType, p = d.type, m = d.tickCount, h = d.originalDomain, g = d.allowDecimals, v = f || d.scale;
    if (v !== "auto" && v !== "linear") return null;
    if (m && p === "number" && h && (h[0] === "auto" || h[1] === "auto")) {
      var A = u.domain();
      if (!A.length) return null;
      var b = getNiceTickValues(A, m, g);
      return u.domain([
        min(b),
        max(b)
      ]), {
        niceTicks: b
      };
    }
    if (m && p === "number") {
      var E = u.domain(), j = getTickValuesFixedDomain(E, m, g);
      return {
        niceTicks: j
      };
    }
    return null;
  };
  function getCateCoordinateOfLine(i) {
    var u = i.axis, d = i.ticks, f = i.bandSize, p = i.entry, m = i.index, h = i.dataKey;
    if (u.type === "category") {
      if (!u.allowDuplicatedCategory && u.dataKey && !isNil(p[u.dataKey])) {
        var g = findEntryInArray(d, "value", p[u.dataKey]);
        if (g) return g.coordinate + f / 2;
      }
      return d[m] ? d[m].coordinate + f / 2 : null;
    }
    var v = getValueByDataKey(p, isNil(h) ? u.dataKey : h);
    return isNil(v) ? null : u.scale(v);
  }
  var getCateCoordinateOfBar = function i(u) {
    var d = u.axis, f = u.ticks, p = u.offset, m = u.bandSize, h = u.entry, g = u.index;
    if (d.type === "category") return f[g] ? f[g].coordinate + p : null;
    var v = getValueByDataKey(h, d.dataKey, d.domain[g]);
    return isNil(v) ? null : d.scale(v) - m / 2 + p;
  }, getBaseValueOfBar = function i(u) {
    var d = u.numericAxis, f = d.scale.domain();
    if (d.type === "number") {
      var p = Math.min(f[0], f[1]), m = Math.max(f[0], f[1]);
      return p <= 0 && m >= 0 ? 0 : m < 0 ? m : p;
    }
    return f[0];
  }, getStackedDataOfItem = function i(u, d) {
    var f, p = (f = u.type) !== null && f !== void 0 && f.defaultProps ? _objectSpread$q(_objectSpread$q({}, u.type.defaultProps), u.props) : u.props, m = p.stackId;
    if (isNumOrStr(m)) {
      var h = d[m];
      if (h) {
        var g = h.items.indexOf(u);
        return g >= 0 ? h.stackedData[g] : null;
      }
    }
    return null;
  }, getDomainOfSingle = function i(u) {
    return u.reduce(function(d, f) {
      return [
        min(f.concat([
          d[0]
        ]).filter(isNumber)),
        max(f.concat([
          d[1]
        ]).filter(isNumber))
      ];
    }, [
      1 / 0,
      -1 / 0
    ]);
  }, getDomainOfStackGroups = function i(u, d, f) {
    return Object.keys(u).reduce(function(p, m) {
      var h = u[m], g = h.stackedData, v = g.reduce(function(A, b) {
        var E = getDomainOfSingle(b.slice(d, f + 1));
        return [
          Math.min(A[0], E[0]),
          Math.max(A[1], E[1])
        ];
      }, [
        1 / 0,
        -1 / 0
      ]);
      return [
        Math.min(v[0], p[0]),
        Math.max(v[1], p[1])
      ];
    }, [
      1 / 0,
      -1 / 0
    ]).map(function(p) {
      return p === 1 / 0 || p === -1 / 0 ? 0 : p;
    });
  }, MIN_VALUE_REG = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, MAX_VALUE_REG = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, parseSpecifiedDomain = function i(u, d, f) {
    if (isFunction(u)) return u(d, f);
    if (!Array.isArray(u)) return d;
    var p = [];
    if (isNumber(u[0])) p[0] = f ? u[0] : Math.min(u[0], d[0]);
    else if (MIN_VALUE_REG.test(u[0])) {
      var m = +MIN_VALUE_REG.exec(u[0])[1];
      p[0] = d[0] - m;
    } else isFunction(u[0]) ? p[0] = u[0](d[0]) : p[0] = d[0];
    if (isNumber(u[1])) p[1] = f ? u[1] : Math.max(u[1], d[1]);
    else if (MAX_VALUE_REG.test(u[1])) {
      var h = +MAX_VALUE_REG.exec(u[1])[1];
      p[1] = d[1] + h;
    } else isFunction(u[1]) ? p[1] = u[1](d[1]) : p[1] = d[1];
    return p;
  }, getBandSizeOfAxis = function i(u, d, f) {
    if (u && u.scale && u.scale.bandwidth) {
      var p = u.scale.bandwidth();
      if (!f || p > 0) return p;
    }
    if (u && d && d.length >= 2) {
      for (var m = sortBy(d, function(E) {
        return E.coordinate;
      }), h = 1 / 0, g = 1, v = m.length; g < v; g++) {
        var A = m[g], b = m[g - 1];
        h = Math.min((A.coordinate || 0) - (b.coordinate || 0), h);
      }
      return h === 1 / 0 ? 0 : h;
    }
    return f ? void 0 : 0;
  }, parseDomainOfCategoryAxis = function i(u, d, f) {
    return !u || !u.length || isEqual(u, get(f, "type.defaultProps.domain")) ? d : u;
  }, getTooltipItem = function i(u, d) {
    var f = u.type.defaultProps ? _objectSpread$q(_objectSpread$q({}, u.type.defaultProps), u.props) : u.props, p = f.dataKey, m = f.name, h = f.unit, g = f.formatter, v = f.tooltipType, A = f.chartType, b = f.hide;
    return _objectSpread$q(_objectSpread$q({}, filterProps(u, false)), {}, {
      dataKey: p,
      unit: h,
      formatter: g,
      name: m || p,
      color: getMainColorOfGraphicItem(u),
      value: getValueByDataKey(d, p),
      type: v,
      payload: d,
      chartType: A,
      hide: b
    });
  };
  function _typeof$t(i) {
    "@babel/helpers - typeof";
    return _typeof$t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$t(i);
  }
  function ownKeys$p(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$p(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$p(Object(d), true).forEach(function(f) {
        _defineProperty$s(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$p(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$s(i, u, d) {
    return u = _toPropertyKey$s(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$s(i) {
    var u = _toPrimitive$s(i, "string");
    return _typeof$t(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$s(i, u) {
    if (_typeof$t(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$t(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var RADIAN = Math.PI / 180, radianToDegree = function i(u) {
    return u * 180 / Math.PI;
  }, polarToCartesian = function i(u, d, f, p) {
    return {
      x: u + Math.cos(-RADIAN * p) * f,
      y: d + Math.sin(-RADIAN * p) * f
    };
  }, distanceBetweenPoints = function i(u, d) {
    var f = u.x, p = u.y, m = d.x, h = d.y;
    return Math.sqrt(Math.pow(f - m, 2) + Math.pow(p - h, 2));
  }, getAngleOfPoint = function i(u, d) {
    var f = u.x, p = u.y, m = d.cx, h = d.cy, g = distanceBetweenPoints({
      x: f,
      y: p
    }, {
      x: m,
      y: h
    });
    if (g <= 0) return {
      radius: g
    };
    var v = (f - m) / g, A = Math.acos(v);
    return p > h && (A = 2 * Math.PI - A), {
      radius: g,
      angle: radianToDegree(A),
      angleInRadian: A
    };
  }, formatAngleOfSector = function i(u) {
    var d = u.startAngle, f = u.endAngle, p = Math.floor(d / 360), m = Math.floor(f / 360), h = Math.min(p, m);
    return {
      startAngle: d - h * 360,
      endAngle: f - h * 360
    };
  }, reverseFormatAngleOfSetor = function i(u, d) {
    var f = d.startAngle, p = d.endAngle, m = Math.floor(f / 360), h = Math.floor(p / 360), g = Math.min(m, h);
    return u + g * 360;
  }, inRangeOfSector = function i(u, d) {
    var f = u.x, p = u.y, m = getAngleOfPoint({
      x: f,
      y: p
    }, d), h = m.radius, g = m.angle, v = d.innerRadius, A = d.outerRadius;
    if (h < v || h > A) return false;
    if (h === 0) return true;
    var b = formatAngleOfSector(d), E = b.startAngle, j = b.endAngle, w = g, S;
    if (E <= j) {
      for (; w > j; ) w -= 360;
      for (; w < E; ) w += 360;
      S = w >= E && w <= j;
    } else {
      for (; w > E; ) w -= 360;
      for (; w < j; ) w += 360;
      S = w >= j && w <= E;
    }
    return S ? _objectSpread$p(_objectSpread$p({}, d), {}, {
      radius: h,
      angle: reverseFormatAngleOfSetor(w, d)
    }) : null;
  };
  function _typeof$s(i) {
    "@babel/helpers - typeof";
    return _typeof$s = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$s(i);
  }
  var _excluded$c = [
    "offset"
  ];
  function _toConsumableArray$6(i) {
    return _arrayWithoutHoles$6(i) || _iterableToArray$7(i) || _unsupportedIterableToArray$b(i) || _nonIterableSpread$6();
  }
  function _nonIterableSpread$6() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$b(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$b(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$b(i, u);
    }
  }
  function _iterableToArray$7(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles$6(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$b(i);
  }
  function _arrayLikeToArray$b(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _objectWithoutProperties$a(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$b(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$b(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function ownKeys$o(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$o(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$o(Object(d), true).forEach(function(f) {
        _defineProperty$r(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$o(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$r(i, u, d) {
    return u = _toPropertyKey$r(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$r(i) {
    var u = _toPrimitive$r(i, "string");
    return _typeof$s(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$r(i, u) {
    if (_typeof$s(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$s(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _extends$k() {
    return _extends$k = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$k.apply(this, arguments);
  }
  var getLabel = function i(u) {
    var d = u.value, f = u.formatter, p = isNil(u.children) ? d : u.children;
    return isFunction(f) ? f(p) : p;
  }, getDeltaAngle$1 = function i(u, d) {
    var f = mathSign(d - u), p = Math.min(Math.abs(d - u), 360);
    return f * p;
  }, renderRadialLabel = function i(u, d, f) {
    var p = u.position, m = u.viewBox, h = u.offset, g = u.className, v = m, A = v.cx, b = v.cy, E = v.innerRadius, j = v.outerRadius, w = v.startAngle, S = v.endAngle, C = v.clockWise, _ = (E + j) / 2, R = getDeltaAngle$1(w, S), M = R >= 0 ? 1 : -1, T, D;
    p === "insideStart" ? (T = w + M * h, D = C) : p === "insideEnd" ? (T = S - M * h, D = !C) : p === "end" && (T = S + M * h, D = C), D = R <= 0 ? D : !D;
    var O = polarToCartesian(A, b, _, T), q = polarToCartesian(A, b, _, T + (D ? 1 : -1) * 359), Y = "M".concat(O.x, ",").concat(O.y, `
    A`).concat(_, ",").concat(_, ",0,1,").concat(D ? 0 : 1, `,
    `).concat(q.x, ",").concat(q.y), te = isNil(u.id) ? uniqueId("recharts-radial-line-") : u.id;
    return React.createElement("text", _extends$k({}, f, {
      dominantBaseline: "central",
      className: clsx$1("recharts-radial-bar-label", g)
    }), React.createElement("defs", null, React.createElement("path", {
      id: te,
      d: Y
    })), React.createElement("textPath", {
      xlinkHref: "#".concat(te)
    }, d));
  }, getAttrsOfPolarLabel = function i(u) {
    var d = u.viewBox, f = u.offset, p = u.position, m = d, h = m.cx, g = m.cy, v = m.innerRadius, A = m.outerRadius, b = m.startAngle, E = m.endAngle, j = (b + E) / 2;
    if (p === "outside") {
      var w = polarToCartesian(h, g, A + f, j), S = w.x, C = w.y;
      return {
        x: S,
        y: C,
        textAnchor: S >= h ? "start" : "end",
        verticalAnchor: "middle"
      };
    }
    if (p === "center") return {
      x: h,
      y: g,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
    if (p === "centerTop") return {
      x: h,
      y: g,
      textAnchor: "middle",
      verticalAnchor: "start"
    };
    if (p === "centerBottom") return {
      x: h,
      y: g,
      textAnchor: "middle",
      verticalAnchor: "end"
    };
    var _ = (v + A) / 2, R = polarToCartesian(h, g, _, j), M = R.x, T = R.y;
    return {
      x: M,
      y: T,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  }, getAttrsOfCartesianLabel = function i(u) {
    var d = u.viewBox, f = u.parentViewBox, p = u.offset, m = u.position, h = d, g = h.x, v = h.y, A = h.width, b = h.height, E = b >= 0 ? 1 : -1, j = E * p, w = E > 0 ? "end" : "start", S = E > 0 ? "start" : "end", C = A >= 0 ? 1 : -1, _ = C * p, R = C > 0 ? "end" : "start", M = C > 0 ? "start" : "end";
    if (m === "top") {
      var T = {
        x: g + A / 2,
        y: v - E * p,
        textAnchor: "middle",
        verticalAnchor: w
      };
      return _objectSpread$o(_objectSpread$o({}, T), f ? {
        height: Math.max(v - f.y, 0),
        width: A
      } : {});
    }
    if (m === "bottom") {
      var D = {
        x: g + A / 2,
        y: v + b + j,
        textAnchor: "middle",
        verticalAnchor: S
      };
      return _objectSpread$o(_objectSpread$o({}, D), f ? {
        height: Math.max(f.y + f.height - (v + b), 0),
        width: A
      } : {});
    }
    if (m === "left") {
      var O = {
        x: g - _,
        y: v + b / 2,
        textAnchor: R,
        verticalAnchor: "middle"
      };
      return _objectSpread$o(_objectSpread$o({}, O), f ? {
        width: Math.max(O.x - f.x, 0),
        height: b
      } : {});
    }
    if (m === "right") {
      var q = {
        x: g + A + _,
        y: v + b / 2,
        textAnchor: M,
        verticalAnchor: "middle"
      };
      return _objectSpread$o(_objectSpread$o({}, q), f ? {
        width: Math.max(f.x + f.width - q.x, 0),
        height: b
      } : {});
    }
    var Y = f ? {
      width: A,
      height: b
    } : {};
    return m === "insideLeft" ? _objectSpread$o({
      x: g + _,
      y: v + b / 2,
      textAnchor: M,
      verticalAnchor: "middle"
    }, Y) : m === "insideRight" ? _objectSpread$o({
      x: g + A - _,
      y: v + b / 2,
      textAnchor: R,
      verticalAnchor: "middle"
    }, Y) : m === "insideTop" ? _objectSpread$o({
      x: g + A / 2,
      y: v + j,
      textAnchor: "middle",
      verticalAnchor: S
    }, Y) : m === "insideBottom" ? _objectSpread$o({
      x: g + A / 2,
      y: v + b - j,
      textAnchor: "middle",
      verticalAnchor: w
    }, Y) : m === "insideTopLeft" ? _objectSpread$o({
      x: g + _,
      y: v + j,
      textAnchor: M,
      verticalAnchor: S
    }, Y) : m === "insideTopRight" ? _objectSpread$o({
      x: g + A - _,
      y: v + j,
      textAnchor: R,
      verticalAnchor: S
    }, Y) : m === "insideBottomLeft" ? _objectSpread$o({
      x: g + _,
      y: v + b - j,
      textAnchor: M,
      verticalAnchor: w
    }, Y) : m === "insideBottomRight" ? _objectSpread$o({
      x: g + A - _,
      y: v + b - j,
      textAnchor: R,
      verticalAnchor: w
    }, Y) : isObject(m) && (isNumber(m.x) || isPercent(m.x)) && (isNumber(m.y) || isPercent(m.y)) ? _objectSpread$o({
      x: g + getPercentValue(m.x, A),
      y: v + getPercentValue(m.y, b),
      textAnchor: "end",
      verticalAnchor: "end"
    }, Y) : _objectSpread$o({
      x: g + A / 2,
      y: v + b / 2,
      textAnchor: "middle",
      verticalAnchor: "middle"
    }, Y);
  }, isPolar = function i(u) {
    return "cx" in u && isNumber(u.cx);
  };
  function Label(i) {
    var u = i.offset, d = u === void 0 ? 5 : u, f = _objectWithoutProperties$a(i, _excluded$c), p = _objectSpread$o({
      offset: d
    }, f), m = p.viewBox, h = p.position, g = p.value, v = p.children, A = p.content, b = p.className, E = b === void 0 ? "" : b, j = p.textBreakAll;
    if (!m || isNil(g) && isNil(v) && !reactExports.isValidElement(A) && !isFunction(A)) return null;
    if (reactExports.isValidElement(A)) return reactExports.cloneElement(A, p);
    var w;
    if (isFunction(A)) {
      if (w = reactExports.createElement(A, p), reactExports.isValidElement(w)) return w;
    } else w = getLabel(p);
    var S = isPolar(m), C = filterProps(p, true);
    if (S && (h === "insideStart" || h === "insideEnd" || h === "end")) return renderRadialLabel(p, w, C);
    var _ = S ? getAttrsOfPolarLabel(p) : getAttrsOfCartesianLabel(p);
    return React.createElement(Text$8, _extends$k({
      className: clsx$1("recharts-label", E)
    }, C, _, {
      breakAll: j
    }), w);
  }
  Label.displayName = "Label";
  var parseViewBox = function i(u) {
    var d = u.cx, f = u.cy, p = u.angle, m = u.startAngle, h = u.endAngle, g = u.r, v = u.radius, A = u.innerRadius, b = u.outerRadius, E = u.x, j = u.y, w = u.top, S = u.left, C = u.width, _ = u.height, R = u.clockWise, M = u.labelViewBox;
    if (M) return M;
    if (isNumber(C) && isNumber(_)) {
      if (isNumber(E) && isNumber(j)) return {
        x: E,
        y: j,
        width: C,
        height: _
      };
      if (isNumber(w) && isNumber(S)) return {
        x: w,
        y: S,
        width: C,
        height: _
      };
    }
    return isNumber(E) && isNumber(j) ? {
      x: E,
      y: j,
      width: 0,
      height: 0
    } : isNumber(d) && isNumber(f) ? {
      cx: d,
      cy: f,
      startAngle: m || p || 0,
      endAngle: h || p || 0,
      innerRadius: A || 0,
      outerRadius: b || v || g || 0,
      clockWise: R
    } : u.viewBox ? u.viewBox : {};
  }, parseLabel = function i(u, d) {
    return u ? u === true ? React.createElement(Label, {
      key: "label-implicit",
      viewBox: d
    }) : isNumOrStr(u) ? React.createElement(Label, {
      key: "label-implicit",
      viewBox: d,
      value: u
    }) : reactExports.isValidElement(u) ? u.type === Label ? reactExports.cloneElement(u, {
      key: "label-implicit",
      viewBox: d
    }) : React.createElement(Label, {
      key: "label-implicit",
      content: u,
      viewBox: d
    }) : isFunction(u) ? React.createElement(Label, {
      key: "label-implicit",
      content: u,
      viewBox: d
    }) : isObject(u) ? React.createElement(Label, _extends$k({
      viewBox: d
    }, u, {
      key: "label-implicit"
    })) : null : null;
  }, renderCallByParent$1 = function i(u, d) {
    var f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true;
    if (!u || !u.children && f && !u.label) return null;
    var p = u.children, m = parseViewBox(u), h = findAllByType(p, Label).map(function(v, A) {
      return reactExports.cloneElement(v, {
        viewBox: d || m,
        key: "label-".concat(A)
      });
    });
    if (!f) return h;
    var g = parseLabel(u.label, d || m);
    return [
      g
    ].concat(_toConsumableArray$6(h));
  };
  Label.parseViewBox = parseViewBox;
  Label.renderCallByParent = renderCallByParent$1;
  var last_1, hasRequiredLast;
  function requireLast() {
    if (hasRequiredLast) return last_1;
    hasRequiredLast = 1;
    function i(u) {
      var d = u == null ? 0 : u.length;
      return d ? u[d - 1] : void 0;
    }
    return last_1 = i, last_1;
  }
  var lastExports = requireLast();
  const last = getDefaultExportFromCjs(lastExports);
  function _typeof$r(i) {
    "@babel/helpers - typeof";
    return _typeof$r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$r(i);
  }
  var _excluded$b = [
    "valueAccessor"
  ], _excluded2$4 = [
    "data",
    "dataKey",
    "clockWise",
    "id",
    "textBreakAll"
  ];
  function _toConsumableArray$5(i) {
    return _arrayWithoutHoles$5(i) || _iterableToArray$6(i) || _unsupportedIterableToArray$a(i) || _nonIterableSpread$5();
  }
  function _nonIterableSpread$5() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$a(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$a(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$a(i, u);
    }
  }
  function _iterableToArray$6(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles$5(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$a(i);
  }
  function _arrayLikeToArray$a(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _extends$j() {
    return _extends$j = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$j.apply(this, arguments);
  }
  function ownKeys$n(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$n(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$n(Object(d), true).forEach(function(f) {
        _defineProperty$q(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$n(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$q(i, u, d) {
    return u = _toPropertyKey$q(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$q(i) {
    var u = _toPrimitive$q(i, "string");
    return _typeof$r(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$q(i, u) {
    if (_typeof$r(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$r(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _objectWithoutProperties$9(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$a(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$a(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  var defaultAccessor = function i(u) {
    return Array.isArray(u.value) ? last(u.value) : u.value;
  };
  function LabelList(i) {
    var u = i.valueAccessor, d = u === void 0 ? defaultAccessor : u, f = _objectWithoutProperties$9(i, _excluded$b), p = f.data, m = f.dataKey, h = f.clockWise, g = f.id, v = f.textBreakAll, A = _objectWithoutProperties$9(f, _excluded2$4);
    return !p || !p.length ? null : React.createElement(Layer, {
      className: "recharts-label-list"
    }, p.map(function(b, E) {
      var j = isNil(m) ? d(b, E) : getValueByDataKey(b && b.payload, m), w = isNil(g) ? {} : {
        id: "".concat(g, "-").concat(E)
      };
      return React.createElement(Label, _extends$j({}, filterProps(b, true), A, w, {
        parentViewBox: b.parentViewBox,
        value: j,
        textBreakAll: v,
        viewBox: Label.parseViewBox(isNil(h) ? b : _objectSpread$n(_objectSpread$n({}, b), {}, {
          clockWise: h
        })),
        key: "label-".concat(E),
        index: E
      }));
    }));
  }
  LabelList.displayName = "LabelList";
  function parseLabelList(i, u) {
    return i ? i === true ? React.createElement(LabelList, {
      key: "labelList-implicit",
      data: u
    }) : React.isValidElement(i) || isFunction(i) ? React.createElement(LabelList, {
      key: "labelList-implicit",
      data: u,
      content: i
    }) : isObject(i) ? React.createElement(LabelList, _extends$j({
      data: u
    }, i, {
      key: "labelList-implicit"
    })) : null : null;
  }
  function renderCallByParent(i, u) {
    var d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true;
    if (!i || !i.children && d && !i.label) return null;
    var f = i.children, p = findAllByType(f, LabelList).map(function(h, g) {
      return reactExports.cloneElement(h, {
        data: u,
        key: "labelList-".concat(g)
      });
    });
    if (!d) return p;
    var m = parseLabelList(i.label, u);
    return [
      m
    ].concat(_toConsumableArray$5(p));
  }
  LabelList.renderCallByParent = renderCallByParent;
  function _typeof$q(i) {
    "@babel/helpers - typeof";
    return _typeof$q = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$q(i);
  }
  function _extends$i() {
    return _extends$i = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$i.apply(this, arguments);
  }
  function ownKeys$m(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$m(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$m(Object(d), true).forEach(function(f) {
        _defineProperty$p(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$m(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$p(i, u, d) {
    return u = _toPropertyKey$p(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$p(i) {
    var u = _toPrimitive$p(i, "string");
    return _typeof$q(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$p(i, u) {
    if (_typeof$q(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$q(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var getDeltaAngle = function i(u, d) {
    var f = mathSign(d - u), p = Math.min(Math.abs(d - u), 359.999);
    return f * p;
  }, getTangentCircle = function i(u) {
    var d = u.cx, f = u.cy, p = u.radius, m = u.angle, h = u.sign, g = u.isExternal, v = u.cornerRadius, A = u.cornerIsExternal, b = v * (g ? 1 : -1) + p, E = Math.asin(v / b) / RADIAN, j = A ? m : m + h * E, w = polarToCartesian(d, f, b, j), S = polarToCartesian(d, f, p, j), C = A ? m - h * E : m, _ = polarToCartesian(d, f, b * Math.cos(E * RADIAN), C);
    return {
      center: w,
      circleTangency: S,
      lineTangency: _,
      theta: E
    };
  }, getSectorPath = function i(u) {
    var d = u.cx, f = u.cy, p = u.innerRadius, m = u.outerRadius, h = u.startAngle, g = u.endAngle, v = getDeltaAngle(h, g), A = h + v, b = polarToCartesian(d, f, m, h), E = polarToCartesian(d, f, m, A), j = "M ".concat(b.x, ",").concat(b.y, `
    A `).concat(m, ",").concat(m, `,0,
    `).concat(+(Math.abs(v) > 180), ",").concat(+(h > A), `,
    `).concat(E.x, ",").concat(E.y, `
  `);
    if (p > 0) {
      var w = polarToCartesian(d, f, p, h), S = polarToCartesian(d, f, p, A);
      j += "L ".concat(S.x, ",").concat(S.y, `
            A `).concat(p, ",").concat(p, `,0,
            `).concat(+(Math.abs(v) > 180), ",").concat(+(h <= A), `,
            `).concat(w.x, ",").concat(w.y, " Z");
    } else j += "L ".concat(d, ",").concat(f, " Z");
    return j;
  }, getSectorWithCorner = function i(u) {
    var d = u.cx, f = u.cy, p = u.innerRadius, m = u.outerRadius, h = u.cornerRadius, g = u.forceCornerRadius, v = u.cornerIsExternal, A = u.startAngle, b = u.endAngle, E = mathSign(b - A), j = getTangentCircle({
      cx: d,
      cy: f,
      radius: m,
      angle: A,
      sign: E,
      cornerRadius: h,
      cornerIsExternal: v
    }), w = j.circleTangency, S = j.lineTangency, C = j.theta, _ = getTangentCircle({
      cx: d,
      cy: f,
      radius: m,
      angle: b,
      sign: -E,
      cornerRadius: h,
      cornerIsExternal: v
    }), R = _.circleTangency, M = _.lineTangency, T = _.theta, D = v ? Math.abs(A - b) : Math.abs(A - b) - C - T;
    if (D < 0) return g ? "M ".concat(S.x, ",").concat(S.y, `
        a`).concat(h, ",").concat(h, ",0,0,1,").concat(h * 2, `,0
        a`).concat(h, ",").concat(h, ",0,0,1,").concat(-h * 2, `,0
      `) : getSectorPath({
      cx: d,
      cy: f,
      innerRadius: p,
      outerRadius: m,
      startAngle: A,
      endAngle: b
    });
    var O = "M ".concat(S.x, ",").concat(S.y, `
    A`).concat(h, ",").concat(h, ",0,0,").concat(+(E < 0), ",").concat(w.x, ",").concat(w.y, `
    A`).concat(m, ",").concat(m, ",0,").concat(+(D > 180), ",").concat(+(E < 0), ",").concat(R.x, ",").concat(R.y, `
    A`).concat(h, ",").concat(h, ",0,0,").concat(+(E < 0), ",").concat(M.x, ",").concat(M.y, `
  `);
    if (p > 0) {
      var q = getTangentCircle({
        cx: d,
        cy: f,
        radius: p,
        angle: A,
        sign: E,
        isExternal: true,
        cornerRadius: h,
        cornerIsExternal: v
      }), Y = q.circleTangency, te = q.lineTangency, ne = q.theta, le = getTangentCircle({
        cx: d,
        cy: f,
        radius: p,
        angle: b,
        sign: -E,
        isExternal: true,
        cornerRadius: h,
        cornerIsExternal: v
      }), ce = le.circleTangency, fe = le.lineTangency, ue = le.theta, ge = v ? Math.abs(A - b) : Math.abs(A - b) - ne - ue;
      if (ge < 0 && h === 0) return "".concat(O, "L").concat(d, ",").concat(f, "Z");
      O += "L".concat(fe.x, ",").concat(fe.y, `
      A`).concat(h, ",").concat(h, ",0,0,").concat(+(E < 0), ",").concat(ce.x, ",").concat(ce.y, `
      A`).concat(p, ",").concat(p, ",0,").concat(+(ge > 180), ",").concat(+(E > 0), ",").concat(Y.x, ",").concat(Y.y, `
      A`).concat(h, ",").concat(h, ",0,0,").concat(+(E < 0), ",").concat(te.x, ",").concat(te.y, "Z");
    } else O += "L".concat(d, ",").concat(f, "Z");
    return O;
  }, defaultProps$3 = {
    cx: 0,
    cy: 0,
    innerRadius: 0,
    outerRadius: 0,
    startAngle: 0,
    endAngle: 0,
    cornerRadius: 0,
    forceCornerRadius: false,
    cornerIsExternal: false
  }, Sector = function i(u) {
    var d = _objectSpread$m(_objectSpread$m({}, defaultProps$3), u), f = d.cx, p = d.cy, m = d.innerRadius, h = d.outerRadius, g = d.cornerRadius, v = d.forceCornerRadius, A = d.cornerIsExternal, b = d.startAngle, E = d.endAngle, j = d.className;
    if (h < m || b === E) return null;
    var w = clsx$1("recharts-sector", j), S = h - m, C = getPercentValue(g, S, 0, true), _;
    return C > 0 && Math.abs(b - E) < 360 ? _ = getSectorWithCorner({
      cx: f,
      cy: p,
      innerRadius: m,
      outerRadius: h,
      cornerRadius: Math.min(C, S / 2),
      forceCornerRadius: v,
      cornerIsExternal: A,
      startAngle: b,
      endAngle: E
    }) : _ = getSectorPath({
      cx: f,
      cy: p,
      innerRadius: m,
      outerRadius: h,
      startAngle: b,
      endAngle: E
    }), React.createElement("path", _extends$i({}, filterProps(d, true), {
      className: w,
      d: _,
      role: "img"
    }));
  };
  function _typeof$p(i) {
    "@babel/helpers - typeof";
    return _typeof$p = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$p(i);
  }
  function _extends$h() {
    return _extends$h = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$h.apply(this, arguments);
  }
  function ownKeys$l(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$l(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$l(Object(d), true).forEach(function(f) {
        _defineProperty$o(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$l(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$o(i, u, d) {
    return u = _toPropertyKey$o(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$o(i) {
    var u = _toPrimitive$o(i, "string");
    return _typeof$p(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$o(i, u) {
    if (_typeof$p(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$p(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var CURVE_FACTORIES = {
    curveBasisClosed,
    curveBasisOpen,
    curveBasis,
    curveBumpX: bumpX,
    curveBumpY: bumpY,
    curveLinearClosed,
    curveLinear,
    curveMonotoneX: monotoneX,
    curveMonotoneY: monotoneY,
    curveNatural,
    curveStep,
    curveStepAfter: stepAfter,
    curveStepBefore: stepBefore
  }, defined = function i(u) {
    return u.x === +u.x && u.y === +u.y;
  }, getX = function i(u) {
    return u.x;
  }, getY = function i(u) {
    return u.y;
  }, getCurveFactory = function i(u, d) {
    if (isFunction(u)) return u;
    var f = "curve".concat(upperFirst(u));
    return (f === "curveMonotone" || f === "curveBump") && d ? CURVE_FACTORIES["".concat(f).concat(d === "vertical" ? "Y" : "X")] : CURVE_FACTORIES[f] || curveLinear;
  }, getPath$1 = function i(u) {
    var d = u.type, f = d === void 0 ? "linear" : d, p = u.points, m = p === void 0 ? [] : p, h = u.baseLine, g = u.layout, v = u.connectNulls, A = v === void 0 ? false : v, b = getCurveFactory(f, g), E = A ? m.filter(function(C) {
      return defined(C);
    }) : m, j;
    if (Array.isArray(h)) {
      var w = A ? h.filter(function(C) {
        return defined(C);
      }) : h, S = E.map(function(C, _) {
        return _objectSpread$l(_objectSpread$l({}, C), {}, {
          base: w[_]
        });
      });
      return g === "vertical" ? j = shapeArea().y(getY).x1(getX).x0(function(C) {
        return C.base.x;
      }) : j = shapeArea().x(getX).y1(getY).y0(function(C) {
        return C.base.y;
      }), j.defined(defined).curve(b), j(S);
    }
    return g === "vertical" && isNumber(h) ? j = shapeArea().y(getY).x1(getX).x0(h) : isNumber(h) ? j = shapeArea().x(getX).y1(getY).y0(h) : j = shapeLine().x(getX).y(getY), j.defined(defined).curve(b), j(E);
  }, Curve = function i(u) {
    var d = u.className, f = u.points, p = u.path, m = u.pathRef;
    if ((!f || !f.length) && !p) return null;
    var h = f && f.length ? getPath$1(u) : p;
    return reactExports.createElement("path", _extends$h({}, filterProps(u, false), adaptEventHandlers(u), {
      className: clsx$1("recharts-curve", d),
      d: h,
      ref: m
    }));
  }, getOwnPropertyNames = Object.getOwnPropertyNames, getOwnPropertySymbols = Object.getOwnPropertySymbols, hasOwnProperty = Object.prototype.hasOwnProperty;
  function combineComparators(i, u) {
    return function(f, p, m) {
      return i(f, p, m) && u(f, p, m);
    };
  }
  function createIsCircular(i) {
    return function(d, f, p) {
      if (!d || !f || typeof d != "object" || typeof f != "object") return i(d, f, p);
      var m = p.cache, h = m.get(d), g = m.get(f);
      if (h && g) return h === f && g === d;
      m.set(d, f), m.set(f, d);
      var v = i(d, f, p);
      return m.delete(d), m.delete(f), v;
    };
  }
  function getStrictProperties(i) {
    return getOwnPropertyNames(i).concat(getOwnPropertySymbols(i));
  }
  var hasOwn = Object.hasOwn || (function(i, u) {
    return hasOwnProperty.call(i, u);
  });
  function sameValueZeroEqual(i, u) {
    return i === u || !i && !u && i !== i && u !== u;
  }
  var PREACT_VNODE = "__v", PREACT_OWNER = "__o", REACT_OWNER = "_owner", getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor, keys = Object.keys;
  function areArraysEqual(i, u, d) {
    var f = i.length;
    if (u.length !== f) return false;
    for (; f-- > 0; ) if (!d.equals(i[f], u[f], f, f, i, u, d)) return false;
    return true;
  }
  function areDatesEqual(i, u) {
    return sameValueZeroEqual(i.getTime(), u.getTime());
  }
  function areErrorsEqual(i, u) {
    return i.name === u.name && i.message === u.message && i.cause === u.cause && i.stack === u.stack;
  }
  function areFunctionsEqual(i, u) {
    return i === u;
  }
  function areMapsEqual(i, u, d) {
    var f = i.size;
    if (f !== u.size) return false;
    if (!f) return true;
    for (var p = new Array(f), m = i.entries(), h, g, v = 0; (h = m.next()) && !h.done; ) {
      for (var A = u.entries(), b = false, E = 0; (g = A.next()) && !g.done; ) {
        if (p[E]) {
          E++;
          continue;
        }
        var j = h.value, w = g.value;
        if (d.equals(j[0], w[0], v, E, i, u, d) && d.equals(j[1], w[1], j[0], w[0], i, u, d)) {
          b = p[E] = true;
          break;
        }
        E++;
      }
      if (!b) return false;
      v++;
    }
    return true;
  }
  var areNumbersEqual = sameValueZeroEqual;
  function areObjectsEqual(i, u, d) {
    var f = keys(i), p = f.length;
    if (keys(u).length !== p) return false;
    for (; p-- > 0; ) if (!isPropertyEqual(i, u, d, f[p])) return false;
    return true;
  }
  function areObjectsEqualStrict(i, u, d) {
    var f = getStrictProperties(i), p = f.length;
    if (getStrictProperties(u).length !== p) return false;
    for (var m, h, g; p-- > 0; ) if (m = f[p], !isPropertyEqual(i, u, d, m) || (h = getOwnPropertyDescriptor(i, m), g = getOwnPropertyDescriptor(u, m), (h || g) && (!h || !g || h.configurable !== g.configurable || h.enumerable !== g.enumerable || h.writable !== g.writable))) return false;
    return true;
  }
  function arePrimitiveWrappersEqual(i, u) {
    return sameValueZeroEqual(i.valueOf(), u.valueOf());
  }
  function areRegExpsEqual(i, u) {
    return i.source === u.source && i.flags === u.flags;
  }
  function areSetsEqual(i, u, d) {
    var f = i.size;
    if (f !== u.size) return false;
    if (!f) return true;
    for (var p = new Array(f), m = i.values(), h, g; (h = m.next()) && !h.done; ) {
      for (var v = u.values(), A = false, b = 0; (g = v.next()) && !g.done; ) {
        if (!p[b] && d.equals(h.value, g.value, h.value, g.value, i, u, d)) {
          A = p[b] = true;
          break;
        }
        b++;
      }
      if (!A) return false;
    }
    return true;
  }
  function areTypedArraysEqual(i, u) {
    var d = i.length;
    if (u.length !== d) return false;
    for (; d-- > 0; ) if (i[d] !== u[d]) return false;
    return true;
  }
  function areUrlsEqual(i, u) {
    return i.hostname === u.hostname && i.pathname === u.pathname && i.protocol === u.protocol && i.port === u.port && i.hash === u.hash && i.username === u.username && i.password === u.password;
  }
  function isPropertyEqual(i, u, d, f) {
    return (f === REACT_OWNER || f === PREACT_OWNER || f === PREACT_VNODE) && (i.$$typeof || u.$$typeof) ? true : hasOwn(u, f) && d.equals(i[f], u[f], f, f, i, u, d);
  }
  var ARGUMENTS_TAG = "[object Arguments]", BOOLEAN_TAG = "[object Boolean]", DATE_TAG = "[object Date]", ERROR_TAG = "[object Error]", MAP_TAG = "[object Map]", NUMBER_TAG = "[object Number]", OBJECT_TAG = "[object Object]", REG_EXP_TAG = "[object RegExp]", SET_TAG = "[object Set]", STRING_TAG = "[object String]", URL_TAG = "[object URL]", isArray = Array.isArray, isTypedArray = typeof ArrayBuffer == "function" && ArrayBuffer.isView ? ArrayBuffer.isView : null, assign = Object.assign, getTag = Object.prototype.toString.call.bind(Object.prototype.toString);
  function createEqualityComparator(i) {
    var u = i.areArraysEqual, d = i.areDatesEqual, f = i.areErrorsEqual, p = i.areFunctionsEqual, m = i.areMapsEqual, h = i.areNumbersEqual, g = i.areObjectsEqual, v = i.arePrimitiveWrappersEqual, A = i.areRegExpsEqual, b = i.areSetsEqual, E = i.areTypedArraysEqual, j = i.areUrlsEqual;
    return function(S, C, _) {
      if (S === C) return true;
      if (S == null || C == null) return false;
      var R = typeof S;
      if (R !== typeof C) return false;
      if (R !== "object") return R === "number" ? h(S, C, _) : R === "function" ? p(S, C, _) : false;
      var M = S.constructor;
      if (M !== C.constructor) return false;
      if (M === Object) return g(S, C, _);
      if (isArray(S)) return u(S, C, _);
      if (isTypedArray != null && isTypedArray(S)) return E(S, C, _);
      if (M === Date) return d(S, C, _);
      if (M === RegExp) return A(S, C, _);
      if (M === Map) return m(S, C, _);
      if (M === Set) return b(S, C, _);
      var T = getTag(S);
      return T === DATE_TAG ? d(S, C, _) : T === REG_EXP_TAG ? A(S, C, _) : T === MAP_TAG ? m(S, C, _) : T === SET_TAG ? b(S, C, _) : T === OBJECT_TAG ? typeof S.then != "function" && typeof C.then != "function" && g(S, C, _) : T === URL_TAG ? j(S, C, _) : T === ERROR_TAG ? f(S, C, _) : T === ARGUMENTS_TAG ? g(S, C, _) : T === BOOLEAN_TAG || T === NUMBER_TAG || T === STRING_TAG ? v(S, C, _) : false;
    };
  }
  function createEqualityComparatorConfig(i) {
    var u = i.circular, d = i.createCustomConfig, f = i.strict, p = {
      areArraysEqual: f ? areObjectsEqualStrict : areArraysEqual,
      areDatesEqual,
      areErrorsEqual,
      areFunctionsEqual,
      areMapsEqual: f ? combineComparators(areMapsEqual, areObjectsEqualStrict) : areMapsEqual,
      areNumbersEqual,
      areObjectsEqual: f ? areObjectsEqualStrict : areObjectsEqual,
      arePrimitiveWrappersEqual,
      areRegExpsEqual,
      areSetsEqual: f ? combineComparators(areSetsEqual, areObjectsEqualStrict) : areSetsEqual,
      areTypedArraysEqual: f ? areObjectsEqualStrict : areTypedArraysEqual,
      areUrlsEqual
    };
    if (d && (p = assign({}, p, d(p))), u) {
      var m = createIsCircular(p.areArraysEqual), h = createIsCircular(p.areMapsEqual), g = createIsCircular(p.areObjectsEqual), v = createIsCircular(p.areSetsEqual);
      p = assign({}, p, {
        areArraysEqual: m,
        areMapsEqual: h,
        areObjectsEqual: g,
        areSetsEqual: v
      });
    }
    return p;
  }
  function createInternalEqualityComparator(i) {
    return function(u, d, f, p, m, h, g) {
      return i(u, d, g);
    };
  }
  function createIsEqual(i) {
    var u = i.circular, d = i.comparator, f = i.createState, p = i.equals, m = i.strict;
    if (f) return function(v, A) {
      var b = f(), E = b.cache, j = E === void 0 ? u ? /* @__PURE__ */ new WeakMap() : void 0 : E, w = b.meta;
      return d(v, A, {
        cache: j,
        equals: p,
        meta: w,
        strict: m
      });
    };
    if (u) return function(v, A) {
      return d(v, A, {
        cache: /* @__PURE__ */ new WeakMap(),
        equals: p,
        meta: void 0,
        strict: m
      });
    };
    var h = {
      cache: void 0,
      equals: p,
      meta: void 0,
      strict: m
    };
    return function(v, A) {
      return d(v, A, h);
    };
  }
  var deepEqual = createCustomEqual();
  createCustomEqual({
    strict: true
  });
  createCustomEqual({
    circular: true
  });
  createCustomEqual({
    circular: true,
    strict: true
  });
  createCustomEqual({
    createInternalComparator: function() {
      return sameValueZeroEqual;
    }
  });
  createCustomEqual({
    strict: true,
    createInternalComparator: function() {
      return sameValueZeroEqual;
    }
  });
  createCustomEqual({
    circular: true,
    createInternalComparator: function() {
      return sameValueZeroEqual;
    }
  });
  createCustomEqual({
    circular: true,
    createInternalComparator: function() {
      return sameValueZeroEqual;
    },
    strict: true
  });
  function createCustomEqual(i) {
    i === void 0 && (i = {});
    var u = i.circular, d = u === void 0 ? false : u, f = i.createInternalComparator, p = i.createState, m = i.strict, h = m === void 0 ? false : m, g = createEqualityComparatorConfig(i), v = createEqualityComparator(g), A = f ? f(v) : createInternalEqualityComparator(v);
    return createIsEqual({
      circular: d,
      comparator: v,
      createState: p,
      equals: A,
      strict: h
    });
  }
  function safeRequestAnimationFrame(i) {
    typeof requestAnimationFrame < "u" && requestAnimationFrame(i);
  }
  function setRafTimeout(i) {
    var u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, d = -1, f = function p(m) {
      d < 0 && (d = m), m - d > u ? (i(m), d = -1) : safeRequestAnimationFrame(p);
    };
    requestAnimationFrame(f);
  }
  function _typeof$o(i) {
    "@babel/helpers - typeof";
    return _typeof$o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$o(i);
  }
  function _toArray(i) {
    return _arrayWithHoles$6(i) || _iterableToArray$5(i) || _unsupportedIterableToArray$9(i) || _nonIterableRest$6();
  }
  function _nonIterableRest$6() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$9(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$9(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$9(i, u);
    }
  }
  function _arrayLikeToArray$9(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArray$5(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithHoles$6(i) {
    if (Array.isArray(i)) return i;
  }
  function createAnimateManager() {
    var i = {}, u = function() {
      return null;
    }, d = false, f = function p(m) {
      if (!d) {
        if (Array.isArray(m)) {
          if (!m.length) return;
          var h = m, g = _toArray(h), v = g[0], A = g.slice(1);
          if (typeof v == "number") {
            setRafTimeout(p.bind(null, A), v);
            return;
          }
          p(v), setRafTimeout(p.bind(null, A));
          return;
        }
        _typeof$o(m) === "object" && (i = m, u(i)), typeof m == "function" && m();
      }
    };
    return {
      stop: function() {
        d = true;
      },
      start: function(m) {
        d = false, f(m);
      },
      subscribe: function(m) {
        return u = m, function() {
          u = function() {
            return null;
          };
        };
      }
    };
  }
  function _typeof$n(i) {
    "@babel/helpers - typeof";
    return _typeof$n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$n(i);
  }
  function ownKeys$k(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$k(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$k(Object(d), true).forEach(function(f) {
        _defineProperty$n(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$k(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$n(i, u, d) {
    return u = _toPropertyKey$n(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$n(i) {
    var u = _toPrimitive$n(i, "string");
    return _typeof$n(u) === "symbol" ? u : String(u);
  }
  function _toPrimitive$n(i, u) {
    if (_typeof$n(i) !== "object" || i === null) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$n(f) !== "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var getIntersectionKeys = function i(u, d) {
    return [
      Object.keys(u),
      Object.keys(d)
    ].reduce(function(f, p) {
      return f.filter(function(m) {
        return p.includes(m);
      });
    });
  }, identity = function i(u) {
    return u;
  }, getDashCase = function i(u) {
    return u.replace(/([A-Z])/g, function(d) {
      return "-".concat(d.toLowerCase());
    });
  }, mapObject = function i(u, d) {
    return Object.keys(d).reduce(function(f, p) {
      return _objectSpread$k(_objectSpread$k({}, f), {}, _defineProperty$n({}, p, u(p, d[p])));
    }, {});
  }, getTransitionVal = function i(u, d, f) {
    return u.map(function(p) {
      return "".concat(getDashCase(p), " ").concat(d, "ms ").concat(f);
    }).join(",");
  };
  function _slicedToArray$5(i, u) {
    return _arrayWithHoles$5(i) || _iterableToArrayLimit$5(i, u) || _unsupportedIterableToArray$8(i, u) || _nonIterableRest$5();
  }
  function _nonIterableRest$5() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _iterableToArrayLimit$5(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$5(i) {
    if (Array.isArray(i)) return i;
  }
  function _toConsumableArray$4(i) {
    return _arrayWithoutHoles$4(i) || _iterableToArray$4(i) || _unsupportedIterableToArray$8(i) || _nonIterableSpread$4();
  }
  function _nonIterableSpread$4() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$8(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$8(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$8(i, u);
    }
  }
  function _iterableToArray$4(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles$4(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$8(i);
  }
  function _arrayLikeToArray$8(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  var ACCURACY = 1e-4, cubicBezierFactor = function i(u, d) {
    return [
      0,
      3 * u,
      3 * d - 6 * u,
      3 * u - 3 * d + 1
    ];
  }, multyTime = function i(u, d) {
    return u.map(function(f, p) {
      return f * Math.pow(d, p);
    }).reduce(function(f, p) {
      return f + p;
    });
  }, cubicBezier = function i(u, d) {
    return function(f) {
      var p = cubicBezierFactor(u, d);
      return multyTime(p, f);
    };
  }, derivativeCubicBezier = function i(u, d) {
    return function(f) {
      var p = cubicBezierFactor(u, d), m = [].concat(_toConsumableArray$4(p.map(function(h, g) {
        return h * g;
      }).slice(1)), [
        0
      ]);
      return multyTime(m, f);
    };
  }, configBezier = function i() {
    for (var u = arguments.length, d = new Array(u), f = 0; f < u; f++) d[f] = arguments[f];
    var p = d[0], m = d[1], h = d[2], g = d[3];
    if (d.length === 1) switch (d[0]) {
      case "linear":
        p = 0, m = 0, h = 1, g = 1;
        break;
      case "ease":
        p = 0.25, m = 0.1, h = 0.25, g = 1;
        break;
      case "ease-in":
        p = 0.42, m = 0, h = 1, g = 1;
        break;
      case "ease-out":
        p = 0.42, m = 0, h = 0.58, g = 1;
        break;
      case "ease-in-out":
        p = 0, m = 0, h = 0.58, g = 1;
        break;
      default: {
        var v = d[0].split("(");
        if (v[0] === "cubic-bezier" && v[1].split(")")[0].split(",").length === 4) {
          var A = v[1].split(")")[0].split(",").map(function(_) {
            return parseFloat(_);
          }), b = _slicedToArray$5(A, 4);
          p = b[0], m = b[1], h = b[2], g = b[3];
        }
      }
    }
    var E = cubicBezier(p, h), j = cubicBezier(m, g), w = derivativeCubicBezier(p, h), S = function(R) {
      return R > 1 ? 1 : R < 0 ? 0 : R;
    }, C = function(R) {
      for (var M = R > 1 ? 1 : R, T = M, D = 0; D < 8; ++D) {
        var O = E(T) - M, q = w(T);
        if (Math.abs(O - M) < ACCURACY || q < ACCURACY) return j(T);
        T = S(T - O / q);
      }
      return j(T);
    };
    return C.isStepper = false, C;
  }, configSpring = function i() {
    var u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, d = u.stiff, f = d === void 0 ? 100 : d, p = u.damping, m = p === void 0 ? 8 : p, h = u.dt, g = h === void 0 ? 17 : h, v = function(b, E, j) {
      var w = -(b - E) * f, S = j * m, C = j + (w - S) * g / 1e3, _ = j * g / 1e3 + b;
      return Math.abs(_ - E) < ACCURACY && Math.abs(C) < ACCURACY ? [
        E,
        0
      ] : [
        _,
        C
      ];
    };
    return v.isStepper = true, v.dt = g, v;
  }, configEasing = function i() {
    for (var u = arguments.length, d = new Array(u), f = 0; f < u; f++) d[f] = arguments[f];
    var p = d[0];
    if (typeof p == "string") switch (p) {
      case "ease":
      case "ease-in-out":
      case "ease-out":
      case "ease-in":
      case "linear":
        return configBezier(p);
      case "spring":
        return configSpring();
      default:
        if (p.split("(")[0] === "cubic-bezier") return configBezier(p);
    }
    return typeof p == "function" ? p : null;
  };
  function _typeof$m(i) {
    "@babel/helpers - typeof";
    return _typeof$m = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$m(i);
  }
  function _toConsumableArray$3(i) {
    return _arrayWithoutHoles$3(i) || _iterableToArray$3(i) || _unsupportedIterableToArray$7(i) || _nonIterableSpread$3();
  }
  function _nonIterableSpread$3() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _iterableToArray$3(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles$3(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$7(i);
  }
  function ownKeys$j(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$j(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$j(Object(d), true).forEach(function(f) {
        _defineProperty$m(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$j(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$m(i, u, d) {
    return u = _toPropertyKey$m(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$m(i) {
    var u = _toPrimitive$m(i, "string");
    return _typeof$m(u) === "symbol" ? u : String(u);
  }
  function _toPrimitive$m(i, u) {
    if (_typeof$m(i) !== "object" || i === null) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$m(f) !== "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _slicedToArray$4(i, u) {
    return _arrayWithHoles$4(i) || _iterableToArrayLimit$4(i, u) || _unsupportedIterableToArray$7(i, u) || _nonIterableRest$4();
  }
  function _nonIterableRest$4() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$7(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$7(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$7(i, u);
    }
  }
  function _arrayLikeToArray$7(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$4(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$4(i) {
    if (Array.isArray(i)) return i;
  }
  var alpha = function i(u, d, f) {
    return u + (d - u) * f;
  }, needContinue = function i(u) {
    var d = u.from, f = u.to;
    return d !== f;
  }, calStepperVals = function i(u, d, f) {
    var p = mapObject(function(m, h) {
      if (needContinue(h)) {
        var g = u(h.from, h.to, h.velocity), v = _slicedToArray$4(g, 2), A = v[0], b = v[1];
        return _objectSpread$j(_objectSpread$j({}, h), {}, {
          from: A,
          velocity: b
        });
      }
      return h;
    }, d);
    return f < 1 ? mapObject(function(m, h) {
      return needContinue(h) ? _objectSpread$j(_objectSpread$j({}, h), {}, {
        velocity: alpha(h.velocity, p[m].velocity, f),
        from: alpha(h.from, p[m].from, f)
      }) : h;
    }, d) : i(u, p, f - 1);
  };
  const configUpdate = (function(i, u, d, f, p) {
    var m = getIntersectionKeys(i, u), h = m.reduce(function(_, R) {
      return _objectSpread$j(_objectSpread$j({}, _), {}, _defineProperty$m({}, R, [
        i[R],
        u[R]
      ]));
    }, {}), g = m.reduce(function(_, R) {
      return _objectSpread$j(_objectSpread$j({}, _), {}, _defineProperty$m({}, R, {
        from: i[R],
        velocity: 0,
        to: u[R]
      }));
    }, {}), v = -1, A, b, E = function() {
      return null;
    }, j = function() {
      return mapObject(function(R, M) {
        return M.from;
      }, g);
    }, w = function() {
      return !Object.values(g).filter(needContinue).length;
    }, S = function(R) {
      A || (A = R);
      var M = R - A, T = M / d.dt;
      g = calStepperVals(d, g, T), p(_objectSpread$j(_objectSpread$j(_objectSpread$j({}, i), u), j())), A = R, w() || (v = requestAnimationFrame(E));
    }, C = function(R) {
      b || (b = R);
      var M = (R - b) / f, T = mapObject(function(O, q) {
        return alpha.apply(void 0, _toConsumableArray$3(q).concat([
          d(M)
        ]));
      }, h);
      if (p(_objectSpread$j(_objectSpread$j(_objectSpread$j({}, i), u), T)), M < 1) v = requestAnimationFrame(E);
      else {
        var D = mapObject(function(O, q) {
          return alpha.apply(void 0, _toConsumableArray$3(q).concat([
            d(1)
          ]));
        }, h);
        p(_objectSpread$j(_objectSpread$j(_objectSpread$j({}, i), u), D));
      }
    };
    return E = d.isStepper ? S : C, function() {
      return requestAnimationFrame(E), function() {
        cancelAnimationFrame(v);
      };
    };
  });
  function _typeof$l(i) {
    "@babel/helpers - typeof";
    return _typeof$l = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$l(i);
  }
  var _excluded$a = [
    "children",
    "begin",
    "duration",
    "attributeName",
    "easing",
    "isActive",
    "steps",
    "from",
    "to",
    "canBegin",
    "onAnimationEnd",
    "shouldReAnimate",
    "onAnimationReStart"
  ];
  function _objectWithoutProperties$8(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$9(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$9(i, u) {
    if (i == null) return {};
    var d = {}, f = Object.keys(i), p, m;
    for (m = 0; m < f.length; m++) p = f[m], !(u.indexOf(p) >= 0) && (d[p] = i[p]);
    return d;
  }
  function _toConsumableArray$2(i) {
    return _arrayWithoutHoles$2(i) || _iterableToArray$2(i) || _unsupportedIterableToArray$6(i) || _nonIterableSpread$2();
  }
  function _nonIterableSpread$2() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$6(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$6(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$6(i, u);
    }
  }
  function _iterableToArray$2(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles$2(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$6(i);
  }
  function _arrayLikeToArray$6(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function ownKeys$i(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$i(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$i(Object(d), true).forEach(function(f) {
        _defineProperty$l(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$i(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$l(i, u, d) {
    return u = _toPropertyKey$l(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _classCallCheck$c(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$c(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$l(f.key), f);
    }
  }
  function _createClass$c(i, u, d) {
    return u && _defineProperties$c(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _toPropertyKey$l(i) {
    var u = _toPrimitive$l(i, "string");
    return _typeof$l(u) === "symbol" ? u : String(u);
  }
  function _toPrimitive$l(i, u) {
    if (_typeof$l(i) !== "object" || i === null) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$l(f) !== "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _inherits$a(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$b(i, u);
  }
  function _setPrototypeOf$b(i, u) {
    return _setPrototypeOf$b = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$b(i, u);
  }
  function _createSuper(i) {
    var u = _isNativeReflectConstruct$a();
    return function() {
      var f = _getPrototypeOf$a(i), p;
      if (u) {
        var m = _getPrototypeOf$a(this).constructor;
        p = Reflect.construct(f, arguments, m);
      } else p = f.apply(this, arguments);
      return _possibleConstructorReturn$a(this, p);
    };
  }
  function _possibleConstructorReturn$a(i, u) {
    if (u && (_typeof$l(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$a(i);
  }
  function _assertThisInitialized$a(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$a() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return false;
    if (typeof Proxy == "function") return true;
    try {
      return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      })), true;
    } catch {
      return false;
    }
  }
  function _getPrototypeOf$a(i) {
    return _getPrototypeOf$a = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$a(i);
  }
  var Animate = (function(i) {
    _inherits$a(d, i);
    var u = _createSuper(d);
    function d(f, p) {
      var m;
      _classCallCheck$c(this, d), m = u.call(this, f, p);
      var h = m.props, g = h.isActive, v = h.attributeName, A = h.from, b = h.to, E = h.steps, j = h.children, w = h.duration;
      if (m.handleStyleChange = m.handleStyleChange.bind(_assertThisInitialized$a(m)), m.changeStyle = m.changeStyle.bind(_assertThisInitialized$a(m)), !g || w <= 0) return m.state = {
        style: {}
      }, typeof j == "function" && (m.state = {
        style: b
      }), _possibleConstructorReturn$a(m);
      if (E && E.length) m.state = {
        style: E[0].style
      };
      else if (A) {
        if (typeof j == "function") return m.state = {
          style: A
        }, _possibleConstructorReturn$a(m);
        m.state = {
          style: v ? _defineProperty$l({}, v, A) : A
        };
      } else m.state = {
        style: {}
      };
      return m;
    }
    return _createClass$c(d, [
      {
        key: "componentDidMount",
        value: function() {
          var p = this.props, m = p.isActive, h = p.canBegin;
          this.mounted = true, !(!m || !h) && this.runAnimation(this.props);
        }
      },
      {
        key: "componentDidUpdate",
        value: function(p) {
          var m = this.props, h = m.isActive, g = m.canBegin, v = m.attributeName, A = m.shouldReAnimate, b = m.to, E = m.from, j = this.state.style;
          if (g) {
            if (!h) {
              var w = {
                style: v ? _defineProperty$l({}, v, b) : b
              };
              this.state && j && (v && j[v] !== b || !v && j !== b) && this.setState(w);
              return;
            }
            if (!(deepEqual(p.to, b) && p.canBegin && p.isActive)) {
              var S = !p.canBegin || !p.isActive;
              this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
              var C = S || A ? E : p.to;
              if (this.state && j) {
                var _ = {
                  style: v ? _defineProperty$l({}, v, C) : C
                };
                (v && j[v] !== C || !v && j !== C) && this.setState(_);
              }
              this.runAnimation(_objectSpread$i(_objectSpread$i({}, this.props), {}, {
                from: C,
                begin: 0
              }));
            }
          }
        }
      },
      {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = false;
          var p = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), p && p();
        }
      },
      {
        key: "handleStyleChange",
        value: function(p) {
          this.changeStyle(p);
        }
      },
      {
        key: "changeStyle",
        value: function(p) {
          this.mounted && this.setState({
            style: p
          });
        }
      },
      {
        key: "runJSAnimation",
        value: function(p) {
          var m = this, h = p.from, g = p.to, v = p.duration, A = p.easing, b = p.begin, E = p.onAnimationEnd, j = p.onAnimationStart, w = configUpdate(h, g, configEasing(A), v, this.changeStyle), S = function() {
            m.stopJSAnimation = w();
          };
          this.manager.start([
            j,
            b,
            S,
            v,
            E
          ]);
        }
      },
      {
        key: "runStepAnimation",
        value: function(p) {
          var m = this, h = p.steps, g = p.begin, v = p.onAnimationStart, A = h[0], b = A.style, E = A.duration, j = E === void 0 ? 0 : E, w = function(C, _, R) {
            if (R === 0) return C;
            var M = _.duration, T = _.easing, D = T === void 0 ? "ease" : T, O = _.style, q = _.properties, Y = _.onAnimationEnd, te = R > 0 ? h[R - 1] : _, ne = q || Object.keys(O);
            if (typeof D == "function" || D === "spring") return [].concat(_toConsumableArray$2(C), [
              m.runJSAnimation.bind(m, {
                from: te.style,
                to: O,
                duration: M,
                easing: D
              }),
              M
            ]);
            var le = getTransitionVal(ne, M, D), ce = _objectSpread$i(_objectSpread$i(_objectSpread$i({}, te.style), O), {}, {
              transition: le
            });
            return [].concat(_toConsumableArray$2(C), [
              ce,
              M,
              Y
            ]).filter(identity);
          };
          return this.manager.start([
            v
          ].concat(_toConsumableArray$2(h.reduce(w, [
            b,
            Math.max(j, g)
          ])), [
            p.onAnimationEnd
          ]));
        }
      },
      {
        key: "runAnimation",
        value: function(p) {
          this.manager || (this.manager = createAnimateManager());
          var m = p.begin, h = p.duration, g = p.attributeName, v = p.to, A = p.easing, b = p.onAnimationStart, E = p.onAnimationEnd, j = p.steps, w = p.children, S = this.manager;
          if (this.unSubscribe = S.subscribe(this.handleStyleChange), typeof A == "function" || typeof w == "function" || A === "spring") {
            this.runJSAnimation(p);
            return;
          }
          if (j.length > 1) {
            this.runStepAnimation(p);
            return;
          }
          var C = g ? _defineProperty$l({}, g, v) : v, _ = getTransitionVal(Object.keys(C), h, A);
          S.start([
            b,
            m,
            _objectSpread$i(_objectSpread$i({}, C), {}, {
              transition: _
            }),
            h,
            E
          ]);
        }
      },
      {
        key: "render",
        value: function() {
          var p = this.props, m = p.children;
          p.begin;
          var h = p.duration;
          p.attributeName, p.easing;
          var g = p.isActive;
          p.steps, p.from, p.to, p.canBegin, p.onAnimationEnd, p.shouldReAnimate, p.onAnimationReStart;
          var v = _objectWithoutProperties$8(p, _excluded$a), A = reactExports.Children.count(m), b = this.state.style;
          if (typeof m == "function") return m(b);
          if (!g || A === 0 || h <= 0) return m;
          var E = function(w) {
            var S = w.props, C = S.style, _ = C === void 0 ? {} : C, R = S.className, M = reactExports.cloneElement(w, _objectSpread$i(_objectSpread$i({}, v), {}, {
              style: _objectSpread$i(_objectSpread$i({}, _), b),
              className: R
            }));
            return M;
          };
          return A === 1 ? E(reactExports.Children.only(m)) : React.createElement("div", null, reactExports.Children.map(m, function(j) {
            return E(j);
          }));
        }
      }
    ]), d;
  })(reactExports.PureComponent);
  Animate.displayName = "Animate";
  Animate.defaultProps = {
    begin: 0,
    duration: 1e3,
    from: "",
    to: "",
    attributeName: "",
    easing: "ease",
    isActive: true,
    canBegin: true,
    steps: [],
    onAnimationEnd: function i() {
    },
    onAnimationStart: function i() {
    }
  };
  Animate.propTypes = {
    from: PropTypes.oneOfType([
      PropTypes.object,
      PropTypes.string
    ]),
    to: PropTypes.oneOfType([
      PropTypes.object,
      PropTypes.string
    ]),
    attributeName: PropTypes.string,
    duration: PropTypes.number,
    begin: PropTypes.number,
    easing: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.func
    ]),
    steps: PropTypes.arrayOf(PropTypes.shape({
      duration: PropTypes.number.isRequired,
      style: PropTypes.object.isRequired,
      easing: PropTypes.oneOfType([
        PropTypes.oneOf([
          "ease",
          "ease-in",
          "ease-out",
          "ease-in-out",
          "linear"
        ]),
        PropTypes.func
      ]),
      properties: PropTypes.arrayOf("string"),
      onAnimationEnd: PropTypes.func
    })),
    children: PropTypes.oneOfType([
      PropTypes.node,
      PropTypes.func
    ]),
    isActive: PropTypes.bool,
    canBegin: PropTypes.bool,
    onAnimationEnd: PropTypes.func,
    shouldReAnimate: PropTypes.bool,
    onAnimationStart: PropTypes.func,
    onAnimationReStart: PropTypes.func
  };
  function _typeof$k(i) {
    "@babel/helpers - typeof";
    return _typeof$k = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$k(i);
  }
  function _extends$g() {
    return _extends$g = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$g.apply(this, arguments);
  }
  function _slicedToArray$3(i, u) {
    return _arrayWithHoles$3(i) || _iterableToArrayLimit$3(i, u) || _unsupportedIterableToArray$5(i, u) || _nonIterableRest$3();
  }
  function _nonIterableRest$3() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$5(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$5(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$5(i, u);
    }
  }
  function _arrayLikeToArray$5(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$3(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$3(i) {
    if (Array.isArray(i)) return i;
  }
  function ownKeys$h(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$h(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$h(Object(d), true).forEach(function(f) {
        _defineProperty$k(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$h(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$k(i, u, d) {
    return u = _toPropertyKey$k(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$k(i) {
    var u = _toPrimitive$k(i, "string");
    return _typeof$k(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$k(i, u) {
    if (_typeof$k(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$k(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var getRectanglePath = function i(u, d, f, p, m) {
    var h = Math.min(Math.abs(f) / 2, Math.abs(p) / 2), g = p >= 0 ? 1 : -1, v = f >= 0 ? 1 : -1, A = p >= 0 && f >= 0 || p < 0 && f < 0 ? 1 : 0, b;
    if (h > 0 && m instanceof Array) {
      for (var E = [
        0,
        0,
        0,
        0
      ], j = 0, w = 4; j < w; j++) E[j] = m[j] > h ? h : m[j];
      b = "M".concat(u, ",").concat(d + g * E[0]), E[0] > 0 && (b += "A ".concat(E[0], ",").concat(E[0], ",0,0,").concat(A, ",").concat(u + v * E[0], ",").concat(d)), b += "L ".concat(u + f - v * E[1], ",").concat(d), E[1] > 0 && (b += "A ".concat(E[1], ",").concat(E[1], ",0,0,").concat(A, `,
        `).concat(u + f, ",").concat(d + g * E[1])), b += "L ".concat(u + f, ",").concat(d + p - g * E[2]), E[2] > 0 && (b += "A ".concat(E[2], ",").concat(E[2], ",0,0,").concat(A, `,
        `).concat(u + f - v * E[2], ",").concat(d + p)), b += "L ".concat(u + v * E[3], ",").concat(d + p), E[3] > 0 && (b += "A ".concat(E[3], ",").concat(E[3], ",0,0,").concat(A, `,
        `).concat(u, ",").concat(d + p - g * E[3])), b += "Z";
    } else if (h > 0 && m === +m && m > 0) {
      var S = Math.min(h, m);
      b = "M ".concat(u, ",").concat(d + g * S, `
            A `).concat(S, ",").concat(S, ",0,0,").concat(A, ",").concat(u + v * S, ",").concat(d, `
            L `).concat(u + f - v * S, ",").concat(d, `
            A `).concat(S, ",").concat(S, ",0,0,").concat(A, ",").concat(u + f, ",").concat(d + g * S, `
            L `).concat(u + f, ",").concat(d + p - g * S, `
            A `).concat(S, ",").concat(S, ",0,0,").concat(A, ",").concat(u + f - v * S, ",").concat(d + p, `
            L `).concat(u + v * S, ",").concat(d + p, `
            A `).concat(S, ",").concat(S, ",0,0,").concat(A, ",").concat(u, ",").concat(d + p - g * S, " Z");
    } else b = "M ".concat(u, ",").concat(d, " h ").concat(f, " v ").concat(p, " h ").concat(-f, " Z");
    return b;
  }, isInRectangle = function i(u, d) {
    if (!u || !d) return false;
    var f = u.x, p = u.y, m = d.x, h = d.y, g = d.width, v = d.height;
    if (Math.abs(g) > 0 && Math.abs(v) > 0) {
      var A = Math.min(m, m + g), b = Math.max(m, m + g), E = Math.min(h, h + v), j = Math.max(h, h + v);
      return f >= A && f <= b && p >= E && p <= j;
    }
    return false;
  }, defaultProps$2 = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    radius: 0,
    isAnimationActive: false,
    isUpdateAnimationActive: false,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease"
  }, Rectangle = function i(u) {
    var d = _objectSpread$h(_objectSpread$h({}, defaultProps$2), u), f = reactExports.useRef(), p = reactExports.useState(-1), m = _slicedToArray$3(p, 2), h = m[0], g = m[1];
    reactExports.useEffect(function() {
      if (f.current && f.current.getTotalLength) try {
        var D = f.current.getTotalLength();
        D && g(D);
      } catch {
      }
    }, []);
    var v = d.x, A = d.y, b = d.width, E = d.height, j = d.radius, w = d.className, S = d.animationEasing, C = d.animationDuration, _ = d.animationBegin, R = d.isAnimationActive, M = d.isUpdateAnimationActive;
    if (v !== +v || A !== +A || b !== +b || E !== +E || b === 0 || E === 0) return null;
    var T = clsx$1("recharts-rectangle", w);
    return M ? React.createElement(Animate, {
      canBegin: h > 0,
      from: {
        width: b,
        height: E,
        x: v,
        y: A
      },
      to: {
        width: b,
        height: E,
        x: v,
        y: A
      },
      duration: C,
      animationEasing: S,
      isActive: M
    }, function(D) {
      var O = D.width, q = D.height, Y = D.x, te = D.y;
      return React.createElement(Animate, {
        canBegin: h > 0,
        from: "0px ".concat(h === -1 ? 1 : h, "px"),
        to: "".concat(h, "px 0px"),
        attributeName: "strokeDasharray",
        begin: _,
        duration: C,
        isActive: R,
        easing: S
      }, React.createElement("path", _extends$g({}, filterProps(d, true), {
        className: T,
        d: getRectanglePath(Y, te, O, q, j),
        ref: f
      })));
    }) : React.createElement("path", _extends$g({}, filterProps(d, true), {
      className: T,
      d: getRectanglePath(v, A, b, E, j)
    }));
  };
  function _extends$f() {
    return _extends$f = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$f.apply(this, arguments);
  }
  var Dot = function i(u) {
    var d = u.cx, f = u.cy, p = u.r, m = u.className, h = clsx$1("recharts-dot", m);
    return d === +d && f === +f && p === +p ? reactExports.createElement("circle", _extends$f({}, filterProps(u, false), adaptEventHandlers(u), {
      className: h,
      cx: d,
      cy: f,
      r: p
    })) : null;
  };
  function _typeof$j(i) {
    "@babel/helpers - typeof";
    return _typeof$j = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$j(i);
  }
  var _excluded$9 = [
    "x",
    "y",
    "top",
    "left",
    "width",
    "height",
    "className"
  ];
  function _extends$e() {
    return _extends$e = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$e.apply(this, arguments);
  }
  function ownKeys$g(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$g(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$g(Object(d), true).forEach(function(f) {
        _defineProperty$j(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$g(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$j(i, u, d) {
    return u = _toPropertyKey$j(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$j(i) {
    var u = _toPrimitive$j(i, "string");
    return _typeof$j(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$j(i, u) {
    if (_typeof$j(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$j(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _objectWithoutProperties$7(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$8(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$8(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  var getPath = function i(u, d, f, p, m, h) {
    return "M".concat(u, ",").concat(m, "v").concat(p, "M").concat(h, ",").concat(d, "h").concat(f);
  }, Cross = function i(u) {
    var d = u.x, f = d === void 0 ? 0 : d, p = u.y, m = p === void 0 ? 0 : p, h = u.top, g = h === void 0 ? 0 : h, v = u.left, A = v === void 0 ? 0 : v, b = u.width, E = b === void 0 ? 0 : b, j = u.height, w = j === void 0 ? 0 : j, S = u.className, C = _objectWithoutProperties$7(u, _excluded$9), _ = _objectSpread$g({
      x: f,
      y: m,
      top: g,
      left: A,
      width: E,
      height: w
    }, C);
    return !isNumber(f) || !isNumber(m) || !isNumber(E) || !isNumber(w) || !isNumber(g) || !isNumber(A) ? null : React.createElement("path", _extends$e({}, filterProps(_, true), {
      className: clsx$1("recharts-cross", S),
      d: getPath(f, m, E, w, g, A)
    }));
  }, _getPrototype, hasRequired_getPrototype;
  function require_getPrototype() {
    if (hasRequired_getPrototype) return _getPrototype;
    hasRequired_getPrototype = 1;
    var i = require_overArg(), u = i(Object.getPrototypeOf, Object);
    return _getPrototype = u, _getPrototype;
  }
  var isPlainObject_1, hasRequiredIsPlainObject;
  function requireIsPlainObject() {
    if (hasRequiredIsPlainObject) return isPlainObject_1;
    hasRequiredIsPlainObject = 1;
    var i = require_baseGetTag(), u = require_getPrototype(), d = requireIsObjectLike(), f = "[object Object]", p = Function.prototype, m = Object.prototype, h = p.toString, g = m.hasOwnProperty, v = h.call(Object);
    function A(b) {
      if (!d(b) || i(b) != f) return false;
      var E = u(b);
      if (E === null) return true;
      var j = g.call(E, "constructor") && E.constructor;
      return typeof j == "function" && j instanceof j && h.call(j) == v;
    }
    return isPlainObject_1 = A, isPlainObject_1;
  }
  var isPlainObjectExports = requireIsPlainObject();
  const isPlainObject = getDefaultExportFromCjs(isPlainObjectExports);
  var isBoolean_1, hasRequiredIsBoolean;
  function requireIsBoolean() {
    if (hasRequiredIsBoolean) return isBoolean_1;
    hasRequiredIsBoolean = 1;
    var i = require_baseGetTag(), u = requireIsObjectLike(), d = "[object Boolean]";
    function f(p) {
      return p === true || p === false || u(p) && i(p) == d;
    }
    return isBoolean_1 = f, isBoolean_1;
  }
  var isBooleanExports = requireIsBoolean();
  const isBoolean = getDefaultExportFromCjs(isBooleanExports);
  function _typeof$i(i) {
    "@babel/helpers - typeof";
    return _typeof$i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$i(i);
  }
  function _extends$d() {
    return _extends$d = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$d.apply(this, arguments);
  }
  function _slicedToArray$2(i, u) {
    return _arrayWithHoles$2(i) || _iterableToArrayLimit$2(i, u) || _unsupportedIterableToArray$4(i, u) || _nonIterableRest$2();
  }
  function _nonIterableRest$2() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$4(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$4(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$4(i, u);
    }
  }
  function _arrayLikeToArray$4(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$2(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$2(i) {
    if (Array.isArray(i)) return i;
  }
  function ownKeys$f(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$f(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$f(Object(d), true).forEach(function(f) {
        _defineProperty$i(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$f(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$i(i, u, d) {
    return u = _toPropertyKey$i(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$i(i) {
    var u = _toPrimitive$i(i, "string");
    return _typeof$i(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$i(i, u) {
    if (_typeof$i(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$i(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var getTrapezoidPath = function i(u, d, f, p, m) {
    var h = f - p, g;
    return g = "M ".concat(u, ",").concat(d), g += "L ".concat(u + f, ",").concat(d), g += "L ".concat(u + f - h / 2, ",").concat(d + m), g += "L ".concat(u + f - h / 2 - p, ",").concat(d + m), g += "L ".concat(u, ",").concat(d, " Z"), g;
  }, defaultProps$1 = {
    x: 0,
    y: 0,
    upperWidth: 0,
    lowerWidth: 0,
    height: 0,
    isUpdateAnimationActive: false,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease"
  }, Trapezoid = function i(u) {
    var d = _objectSpread$f(_objectSpread$f({}, defaultProps$1), u), f = reactExports.useRef(), p = reactExports.useState(-1), m = _slicedToArray$2(p, 2), h = m[0], g = m[1];
    reactExports.useEffect(function() {
      if (f.current && f.current.getTotalLength) try {
        var T = f.current.getTotalLength();
        T && g(T);
      } catch {
      }
    }, []);
    var v = d.x, A = d.y, b = d.upperWidth, E = d.lowerWidth, j = d.height, w = d.className, S = d.animationEasing, C = d.animationDuration, _ = d.animationBegin, R = d.isUpdateAnimationActive;
    if (v !== +v || A !== +A || b !== +b || E !== +E || j !== +j || b === 0 && E === 0 || j === 0) return null;
    var M = clsx$1("recharts-trapezoid", w);
    return R ? React.createElement(Animate, {
      canBegin: h > 0,
      from: {
        upperWidth: 0,
        lowerWidth: 0,
        height: j,
        x: v,
        y: A
      },
      to: {
        upperWidth: b,
        lowerWidth: E,
        height: j,
        x: v,
        y: A
      },
      duration: C,
      animationEasing: S,
      isActive: R
    }, function(T) {
      var D = T.upperWidth, O = T.lowerWidth, q = T.height, Y = T.x, te = T.y;
      return React.createElement(Animate, {
        canBegin: h > 0,
        from: "0px ".concat(h === -1 ? 1 : h, "px"),
        to: "".concat(h, "px 0px"),
        attributeName: "strokeDasharray",
        begin: _,
        duration: C,
        easing: S
      }, React.createElement("path", _extends$d({}, filterProps(d, true), {
        className: M,
        d: getTrapezoidPath(Y, te, D, O, q),
        ref: f
      })));
    }) : React.createElement("g", null, React.createElement("path", _extends$d({}, filterProps(d, true), {
      className: M,
      d: getTrapezoidPath(v, A, b, E, j)
    })));
  }, _excluded$8 = [
    "option",
    "shapeType",
    "propTransformer",
    "activeClassName",
    "isActive"
  ];
  function _typeof$h(i) {
    "@babel/helpers - typeof";
    return _typeof$h = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$h(i);
  }
  function _objectWithoutProperties$6(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$7(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$7(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function ownKeys$e(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$e(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$e(Object(d), true).forEach(function(f) {
        _defineProperty$h(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$e(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$h(i, u, d) {
    return u = _toPropertyKey$h(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$h(i) {
    var u = _toPrimitive$h(i, "string");
    return _typeof$h(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$h(i, u) {
    if (_typeof$h(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$h(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function defaultPropTransformer(i, u) {
    return _objectSpread$e(_objectSpread$e({}, u), i);
  }
  function isSymbolsProps(i, u) {
    return i === "symbols";
  }
  function ShapeSelector(i) {
    var u = i.shapeType, d = i.elementProps;
    switch (u) {
      case "rectangle":
        return React.createElement(Rectangle, d);
      case "trapezoid":
        return React.createElement(Trapezoid, d);
      case "sector":
        return React.createElement(Sector, d);
      case "symbols":
        if (isSymbolsProps(u)) return React.createElement(Symbols, d);
        break;
      default:
        return null;
    }
  }
  function getPropsFromShapeOption(i) {
    return reactExports.isValidElement(i) ? i.props : i;
  }
  function Shape(i) {
    var u = i.option, d = i.shapeType, f = i.propTransformer, p = f === void 0 ? defaultPropTransformer : f, m = i.activeClassName, h = m === void 0 ? "recharts-active-shape" : m, g = i.isActive, v = _objectWithoutProperties$6(i, _excluded$8), A;
    if (reactExports.isValidElement(u)) A = reactExports.cloneElement(u, _objectSpread$e(_objectSpread$e({}, v), getPropsFromShapeOption(u)));
    else if (isFunction(u)) A = u(v);
    else if (isPlainObject(u) && !isBoolean(u)) {
      var b = p(u, v);
      A = React.createElement(ShapeSelector, {
        shapeType: d,
        elementProps: b
      });
    } else {
      var E = v;
      A = React.createElement(ShapeSelector, {
        shapeType: d,
        elementProps: E
      });
    }
    return g ? React.createElement(Layer, {
      className: h
    }, A) : A;
  }
  function isFunnel(i, u) {
    return u != null && "trapezoids" in i.props;
  }
  function isPie(i, u) {
    return u != null && "sectors" in i.props;
  }
  function isScatter(i, u) {
    return u != null && "points" in i.props;
  }
  function compareFunnel(i, u) {
    var d, f, p = i.x === (u == null || (d = u.labelViewBox) === null || d === void 0 ? void 0 : d.x) || i.x === u.x, m = i.y === (u == null || (f = u.labelViewBox) === null || f === void 0 ? void 0 : f.y) || i.y === u.y;
    return p && m;
  }
  function comparePie(i, u) {
    var d = i.endAngle === u.endAngle, f = i.startAngle === u.startAngle;
    return d && f;
  }
  function compareScatter(i, u) {
    var d = i.x === u.x, f = i.y === u.y, p = i.z === u.z;
    return d && f && p;
  }
  function getComparisonFn(i, u) {
    var d;
    return isFunnel(i, u) ? d = compareFunnel : isPie(i, u) ? d = comparePie : isScatter(i, u) && (d = compareScatter), d;
  }
  function getShapeDataKey(i, u) {
    var d;
    return isFunnel(i, u) ? d = "trapezoids" : isPie(i, u) ? d = "sectors" : isScatter(i, u) && (d = "points"), d;
  }
  function getActiveShapeTooltipPayload(i, u) {
    if (isFunnel(i, u)) {
      var d;
      return (d = u.tooltipPayload) === null || d === void 0 || (d = d[0]) === null || d === void 0 || (d = d.payload) === null || d === void 0 ? void 0 : d.payload;
    }
    if (isPie(i, u)) {
      var f;
      return (f = u.tooltipPayload) === null || f === void 0 || (f = f[0]) === null || f === void 0 || (f = f.payload) === null || f === void 0 ? void 0 : f.payload;
    }
    return isScatter(i, u) ? u.payload : {};
  }
  function getActiveShapeIndexForTooltip(i) {
    var u = i.activeTooltipItem, d = i.graphicalItem, f = i.itemData, p = getShapeDataKey(d, u), m = getActiveShapeTooltipPayload(d, u), h = f.filter(function(v, A) {
      var b = isEqual(m, v), E = d.props[p].filter(function(S) {
        var C = getComparisonFn(d, u);
        return C(S, u);
      }), j = d.props[p].indexOf(E[E.length - 1]), w = A === j;
      return b && w;
    }), g = f.indexOf(h[h.length - 1]);
    return g;
  }
  var _baseRange, hasRequired_baseRange;
  function require_baseRange() {
    if (hasRequired_baseRange) return _baseRange;
    hasRequired_baseRange = 1;
    var i = Math.ceil, u = Math.max;
    function d(f, p, m, h) {
      for (var g = -1, v = u(i((p - f) / (m || 1)), 0), A = Array(v); v--; ) A[h ? v : ++g] = f, f += m;
      return A;
    }
    return _baseRange = d, _baseRange;
  }
  var toFinite_1, hasRequiredToFinite;
  function requireToFinite() {
    if (hasRequiredToFinite) return toFinite_1;
    hasRequiredToFinite = 1;
    var i = requireToNumber(), u = 1 / 0, d = 17976931348623157e292;
    function f(p) {
      if (!p) return p === 0 ? p : 0;
      if (p = i(p), p === u || p === -u) {
        var m = p < 0 ? -1 : 1;
        return m * d;
      }
      return p === p ? p : 0;
    }
    return toFinite_1 = f, toFinite_1;
  }
  var _createRange, hasRequired_createRange;
  function require_createRange() {
    if (hasRequired_createRange) return _createRange;
    hasRequired_createRange = 1;
    var i = require_baseRange(), u = require_isIterateeCall(), d = requireToFinite();
    function f(p) {
      return function(m, h, g) {
        return g && typeof g != "number" && u(m, h, g) && (h = g = void 0), m = d(m), h === void 0 ? (h = m, m = 0) : h = d(h), g = g === void 0 ? m < h ? 1 : -1 : d(g), i(m, h, g, p);
      };
    }
    return _createRange = f, _createRange;
  }
  var range_1, hasRequiredRange;
  function requireRange() {
    if (hasRequiredRange) return range_1;
    hasRequiredRange = 1;
    var i = require_createRange(), u = i();
    return range_1 = u, range_1;
  }
  var rangeExports = requireRange();
  const range = getDefaultExportFromCjs(rangeExports);
  function _typeof$g(i) {
    "@babel/helpers - typeof";
    return _typeof$g = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$g(i);
  }
  function ownKeys$d(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$d(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$d(Object(d), true).forEach(function(f) {
        _defineProperty$g(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$d(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$g(i, u, d) {
    return u = _toPropertyKey$g(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$g(i) {
    var u = _toPrimitive$g(i, "string");
    return _typeof$g(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$g(i, u) {
    if (_typeof$g(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$g(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var PREFIX_LIST = [
    "Webkit",
    "Moz",
    "O",
    "ms"
  ], generatePrefixStyle = function i(u, d) {
    var f = u.replace(/(\w)/, function(m) {
      return m.toUpperCase();
    }), p = PREFIX_LIST.reduce(function(m, h) {
      return _objectSpread$d(_objectSpread$d({}, m), {}, _defineProperty$g({}, h + f, d));
    }, {});
    return p[u] = d, p;
  };
  function _typeof$f(i) {
    "@babel/helpers - typeof";
    return _typeof$f = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$f(i);
  }
  function _extends$c() {
    return _extends$c = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$c.apply(this, arguments);
  }
  function ownKeys$c(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$c(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$c(Object(d), true).forEach(function(f) {
        _defineProperty$f(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$c(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$b(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$b(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$f(f.key), f);
    }
  }
  function _createClass$b(i, u, d) {
    return u && _defineProperties$b(i.prototype, u), d && _defineProperties$b(i, d), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$9(i, u, d) {
    return u = _getPrototypeOf$9(u), _possibleConstructorReturn$9(i, _isNativeReflectConstruct$9() ? Reflect.construct(u, d || [], _getPrototypeOf$9(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$9(i, u) {
    if (u && (_typeof$f(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$9(i);
  }
  function _assertThisInitialized$9(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$9() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$9 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$9(i) {
    return _getPrototypeOf$9 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$9(i);
  }
  function _inherits$9(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$a(i, u);
  }
  function _setPrototypeOf$a(i, u) {
    return _setPrototypeOf$a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$a(i, u);
  }
  function _defineProperty$f(i, u, d) {
    return u = _toPropertyKey$f(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$f(i) {
    var u = _toPrimitive$f(i, "string");
    return _typeof$f(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$f(i, u) {
    if (_typeof$f(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$f(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var createScale = function i(u) {
    var d = u.data, f = u.startIndex, p = u.endIndex, m = u.x, h = u.width, g = u.travellerWidth;
    if (!d || !d.length) return {};
    var v = d.length, A = point().domain(range(0, v)).range([
      m,
      m + h - g
    ]), b = A.domain().map(function(E) {
      return A(E);
    });
    return {
      isTextActive: false,
      isSlideMoving: false,
      isTravellerMoving: false,
      isTravellerFocused: false,
      startX: A(f),
      endX: A(p),
      scale: A,
      scaleValues: b
    };
  }, isTouch = function i(u) {
    return u.changedTouches && !!u.changedTouches.length;
  }, Brush = (function(i) {
    function u(d) {
      var f;
      return _classCallCheck$b(this, u), f = _callSuper$9(this, u, [
        d
      ]), _defineProperty$f(f, "handleDrag", function(p) {
        f.leaveTimer && (clearTimeout(f.leaveTimer), f.leaveTimer = null), f.state.isTravellerMoving ? f.handleTravellerMove(p) : f.state.isSlideMoving && f.handleSlideDrag(p);
      }), _defineProperty$f(f, "handleTouchMove", function(p) {
        p.changedTouches != null && p.changedTouches.length > 0 && f.handleDrag(p.changedTouches[0]);
      }), _defineProperty$f(f, "handleDragEnd", function() {
        f.setState({
          isTravellerMoving: false,
          isSlideMoving: false
        }, function() {
          var p = f.props, m = p.endIndex, h = p.onDragEnd, g = p.startIndex;
          h == null ? void 0 : h({
            endIndex: m,
            startIndex: g
          });
        }), f.detachDragEndListener();
      }), _defineProperty$f(f, "handleLeaveWrapper", function() {
        (f.state.isTravellerMoving || f.state.isSlideMoving) && (f.leaveTimer = window.setTimeout(f.handleDragEnd, f.props.leaveTimeOut));
      }), _defineProperty$f(f, "handleEnterSlideOrTraveller", function() {
        f.setState({
          isTextActive: true
        });
      }), _defineProperty$f(f, "handleLeaveSlideOrTraveller", function() {
        f.setState({
          isTextActive: false
        });
      }), _defineProperty$f(f, "handleSlideDragStart", function(p) {
        var m = isTouch(p) ? p.changedTouches[0] : p;
        f.setState({
          isTravellerMoving: false,
          isSlideMoving: true,
          slideMoveStartX: m.pageX
        }), f.attachDragEndListener();
      }), f.travellerDragStartHandlers = {
        startX: f.handleTravellerDragStart.bind(f, "startX"),
        endX: f.handleTravellerDragStart.bind(f, "endX")
      }, f.state = {}, f;
    }
    return _inherits$9(u, i), _createClass$b(u, [
      {
        key: "componentWillUnmount",
        value: function() {
          this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener();
        }
      },
      {
        key: "getIndex",
        value: function(f) {
          var p = f.startX, m = f.endX, h = this.state.scaleValues, g = this.props, v = g.gap, A = g.data, b = A.length - 1, E = Math.min(p, m), j = Math.max(p, m), w = u.getIndexInRange(h, E), S = u.getIndexInRange(h, j);
          return {
            startIndex: w - w % v,
            endIndex: S === b ? b : S - S % v
          };
        }
      },
      {
        key: "getTextOfTick",
        value: function(f) {
          var p = this.props, m = p.data, h = p.tickFormatter, g = p.dataKey, v = getValueByDataKey(m[f], g, f);
          return isFunction(h) ? h(v, f) : v;
        }
      },
      {
        key: "attachDragEndListener",
        value: function() {
          window.addEventListener("mouseup", this.handleDragEnd, true), window.addEventListener("touchend", this.handleDragEnd, true), window.addEventListener("mousemove", this.handleDrag, true);
        }
      },
      {
        key: "detachDragEndListener",
        value: function() {
          window.removeEventListener("mouseup", this.handleDragEnd, true), window.removeEventListener("touchend", this.handleDragEnd, true), window.removeEventListener("mousemove", this.handleDrag, true);
        }
      },
      {
        key: "handleSlideDrag",
        value: function(f) {
          var p = this.state, m = p.slideMoveStartX, h = p.startX, g = p.endX, v = this.props, A = v.x, b = v.width, E = v.travellerWidth, j = v.startIndex, w = v.endIndex, S = v.onChange, C = f.pageX - m;
          C > 0 ? C = Math.min(C, A + b - E - g, A + b - E - h) : C < 0 && (C = Math.max(C, A - h, A - g));
          var _ = this.getIndex({
            startX: h + C,
            endX: g + C
          });
          (_.startIndex !== j || _.endIndex !== w) && S && S(_), this.setState({
            startX: h + C,
            endX: g + C,
            slideMoveStartX: f.pageX
          });
        }
      },
      {
        key: "handleTravellerDragStart",
        value: function(f, p) {
          var m = isTouch(p) ? p.changedTouches[0] : p;
          this.setState({
            isSlideMoving: false,
            isTravellerMoving: true,
            movingTravellerId: f,
            brushMoveStartX: m.pageX
          }), this.attachDragEndListener();
        }
      },
      {
        key: "handleTravellerMove",
        value: function(f) {
          var p = this.state, m = p.brushMoveStartX, h = p.movingTravellerId, g = p.endX, v = p.startX, A = this.state[h], b = this.props, E = b.x, j = b.width, w = b.travellerWidth, S = b.onChange, C = b.gap, _ = b.data, R = {
            startX: this.state.startX,
            endX: this.state.endX
          }, M = f.pageX - m;
          M > 0 ? M = Math.min(M, E + j - w - A) : M < 0 && (M = Math.max(M, E - A)), R[h] = A + M;
          var T = this.getIndex(R), D = T.startIndex, O = T.endIndex, q = function() {
            var te = _.length - 1;
            return h === "startX" && (g > v ? D % C === 0 : O % C === 0) || g < v && O === te || h === "endX" && (g > v ? O % C === 0 : D % C === 0) || g > v && O === te;
          };
          this.setState(_defineProperty$f(_defineProperty$f({}, h, A + M), "brushMoveStartX", f.pageX), function() {
            S && q() && S(T);
          });
        }
      },
      {
        key: "handleTravellerMoveKeyboard",
        value: function(f, p) {
          var m = this, h = this.state, g = h.scaleValues, v = h.startX, A = h.endX, b = this.state[p], E = g.indexOf(b);
          if (E !== -1) {
            var j = E + f;
            if (!(j === -1 || j >= g.length)) {
              var w = g[j];
              p === "startX" && w >= A || p === "endX" && w <= v || this.setState(_defineProperty$f({}, p, w), function() {
                m.props.onChange(m.getIndex({
                  startX: m.state.startX,
                  endX: m.state.endX
                }));
              });
            }
          }
        }
      },
      {
        key: "renderBackground",
        value: function() {
          var f = this.props, p = f.x, m = f.y, h = f.width, g = f.height, v = f.fill, A = f.stroke;
          return React.createElement("rect", {
            stroke: A,
            fill: v,
            x: p,
            y: m,
            width: h,
            height: g
          });
        }
      },
      {
        key: "renderPanorama",
        value: function() {
          var f = this.props, p = f.x, m = f.y, h = f.width, g = f.height, v = f.data, A = f.children, b = f.padding, E = reactExports.Children.only(A);
          return E ? React.cloneElement(E, {
            x: p,
            y: m,
            width: h,
            height: g,
            margin: b,
            compact: true,
            data: v
          }) : null;
        }
      },
      {
        key: "renderTravellerLayer",
        value: function(f, p) {
          var m, h, g = this, v = this.props, A = v.y, b = v.travellerWidth, E = v.height, j = v.traveller, w = v.ariaLabel, S = v.data, C = v.startIndex, _ = v.endIndex, R = Math.max(f, this.props.x), M = _objectSpread$c(_objectSpread$c({}, filterProps(this.props, false)), {}, {
            x: R,
            y: A,
            width: b,
            height: E
          }), T = w || "Min value: ".concat((m = S[C]) === null || m === void 0 ? void 0 : m.name, ", Max value: ").concat((h = S[_]) === null || h === void 0 ? void 0 : h.name);
          return React.createElement(Layer, {
            tabIndex: 0,
            role: "slider",
            "aria-label": T,
            "aria-valuenow": f,
            className: "recharts-brush-traveller",
            onMouseEnter: this.handleEnterSlideOrTraveller,
            onMouseLeave: this.handleLeaveSlideOrTraveller,
            onMouseDown: this.travellerDragStartHandlers[p],
            onTouchStart: this.travellerDragStartHandlers[p],
            onKeyDown: function(O) {
              [
                "ArrowLeft",
                "ArrowRight"
              ].includes(O.key) && (O.preventDefault(), O.stopPropagation(), g.handleTravellerMoveKeyboard(O.key === "ArrowRight" ? 1 : -1, p));
            },
            onFocus: function() {
              g.setState({
                isTravellerFocused: true
              });
            },
            onBlur: function() {
              g.setState({
                isTravellerFocused: false
              });
            },
            style: {
              cursor: "col-resize"
            }
          }, u.renderTraveller(j, M));
        }
      },
      {
        key: "renderSlide",
        value: function(f, p) {
          var m = this.props, h = m.y, g = m.height, v = m.stroke, A = m.travellerWidth, b = Math.min(f, p) + A, E = Math.max(Math.abs(p - f) - A, 0);
          return React.createElement("rect", {
            className: "recharts-brush-slide",
            onMouseEnter: this.handleEnterSlideOrTraveller,
            onMouseLeave: this.handleLeaveSlideOrTraveller,
            onMouseDown: this.handleSlideDragStart,
            onTouchStart: this.handleSlideDragStart,
            style: {
              cursor: "move"
            },
            stroke: "none",
            fill: v,
            fillOpacity: 0.2,
            x: b,
            y: h,
            width: E,
            height: g
          });
        }
      },
      {
        key: "renderText",
        value: function() {
          var f = this.props, p = f.startIndex, m = f.endIndex, h = f.y, g = f.height, v = f.travellerWidth, A = f.stroke, b = this.state, E = b.startX, j = b.endX, w = 5, S = {
            pointerEvents: "none",
            fill: A
          };
          return React.createElement(Layer, {
            className: "recharts-brush-texts"
          }, React.createElement(Text$8, _extends$c({
            textAnchor: "end",
            verticalAnchor: "middle",
            x: Math.min(E, j) - w,
            y: h + g / 2
          }, S), this.getTextOfTick(p)), React.createElement(Text$8, _extends$c({
            textAnchor: "start",
            verticalAnchor: "middle",
            x: Math.max(E, j) + v + w,
            y: h + g / 2
          }, S), this.getTextOfTick(m)));
        }
      },
      {
        key: "render",
        value: function() {
          var f = this.props, p = f.data, m = f.className, h = f.children, g = f.x, v = f.y, A = f.width, b = f.height, E = f.alwaysShowText, j = this.state, w = j.startX, S = j.endX, C = j.isTextActive, _ = j.isSlideMoving, R = j.isTravellerMoving, M = j.isTravellerFocused;
          if (!p || !p.length || !isNumber(g) || !isNumber(v) || !isNumber(A) || !isNumber(b) || A <= 0 || b <= 0) return null;
          var T = clsx$1("recharts-brush", m), D = React.Children.count(h) === 1, O = generatePrefixStyle("userSelect", "none");
          return React.createElement(Layer, {
            className: T,
            onMouseLeave: this.handleLeaveWrapper,
            onTouchMove: this.handleTouchMove,
            style: O
          }, this.renderBackground(), D && this.renderPanorama(), this.renderSlide(w, S), this.renderTravellerLayer(w, "startX"), this.renderTravellerLayer(S, "endX"), (C || _ || R || M || E) && this.renderText());
        }
      }
    ], [
      {
        key: "renderDefaultTraveller",
        value: function(f) {
          var p = f.x, m = f.y, h = f.width, g = f.height, v = f.stroke, A = Math.floor(m + g / 2) - 1;
          return React.createElement(React.Fragment, null, React.createElement("rect", {
            x: p,
            y: m,
            width: h,
            height: g,
            fill: v,
            stroke: "none"
          }), React.createElement("line", {
            x1: p + 1,
            y1: A,
            x2: p + h - 1,
            y2: A,
            fill: "none",
            stroke: "#fff"
          }), React.createElement("line", {
            x1: p + 1,
            y1: A + 2,
            x2: p + h - 1,
            y2: A + 2,
            fill: "none",
            stroke: "#fff"
          }));
        }
      },
      {
        key: "renderTraveller",
        value: function(f, p) {
          var m;
          return React.isValidElement(f) ? m = React.cloneElement(f, p) : isFunction(f) ? m = f(p) : m = u.renderDefaultTraveller(p), m;
        }
      },
      {
        key: "getDerivedStateFromProps",
        value: function(f, p) {
          var m = f.data, h = f.width, g = f.x, v = f.travellerWidth, A = f.updateId, b = f.startIndex, E = f.endIndex;
          if (m !== p.prevData || A !== p.prevUpdateId) return _objectSpread$c({
            prevData: m,
            prevTravellerWidth: v,
            prevUpdateId: A,
            prevX: g,
            prevWidth: h
          }, m && m.length ? createScale({
            data: m,
            width: h,
            x: g,
            travellerWidth: v,
            startIndex: b,
            endIndex: E
          }) : {
            scale: null,
            scaleValues: null
          });
          if (p.scale && (h !== p.prevWidth || g !== p.prevX || v !== p.prevTravellerWidth)) {
            p.scale.range([
              g,
              g + h - v
            ]);
            var j = p.scale.domain().map(function(w) {
              return p.scale(w);
            });
            return {
              prevData: m,
              prevTravellerWidth: v,
              prevUpdateId: A,
              prevX: g,
              prevWidth: h,
              startX: p.scale(f.startIndex),
              endX: p.scale(f.endIndex),
              scaleValues: j
            };
          }
          return null;
        }
      },
      {
        key: "getIndexInRange",
        value: function(f, p) {
          for (var m = f.length, h = 0, g = m - 1; g - h > 1; ) {
            var v = Math.floor((h + g) / 2);
            f[v] > p ? g = v : h = v;
          }
          return p >= f[g] ? g : h;
        }
      }
    ]);
  })(reactExports.PureComponent);
  _defineProperty$f(Brush, "displayName", "Brush");
  _defineProperty$f(Brush, "defaultProps", {
    height: 40,
    travellerWidth: 5,
    gap: 1,
    fill: "#fff",
    stroke: "#666",
    padding: {
      top: 1,
      right: 1,
      bottom: 1,
      left: 1
    },
    leaveTimeOut: 1e3,
    alwaysShowText: false
  });
  var _baseSome, hasRequired_baseSome;
  function require_baseSome() {
    if (hasRequired_baseSome) return _baseSome;
    hasRequired_baseSome = 1;
    var i = require_baseEach();
    function u(d, f) {
      var p;
      return i(d, function(m, h, g) {
        return p = f(m, h, g), !p;
      }), !!p;
    }
    return _baseSome = u, _baseSome;
  }
  var some_1, hasRequiredSome;
  function requireSome() {
    if (hasRequiredSome) return some_1;
    hasRequiredSome = 1;
    var i = require_arraySome(), u = require_baseIteratee(), d = require_baseSome(), f = requireIsArray(), p = require_isIterateeCall();
    function m(h, g, v) {
      var A = f(h) ? i : d;
      return v && p(h, g, v) && (g = void 0), A(h, u(g, 3));
    }
    return some_1 = m, some_1;
  }
  var someExports = requireSome();
  const some = getDefaultExportFromCjs(someExports);
  var ifOverflowMatches = function i(u, d) {
    var f = u.alwaysShow, p = u.ifOverflow;
    return f && (p = "extendDomain"), p === d;
  }, _baseAssignValue, hasRequired_baseAssignValue;
  function require_baseAssignValue() {
    if (hasRequired_baseAssignValue) return _baseAssignValue;
    hasRequired_baseAssignValue = 1;
    var i = require_defineProperty();
    function u(d, f, p) {
      f == "__proto__" && i ? i(d, f, {
        configurable: true,
        enumerable: true,
        value: p,
        writable: true
      }) : d[f] = p;
    }
    return _baseAssignValue = u, _baseAssignValue;
  }
  var mapValues_1, hasRequiredMapValues;
  function requireMapValues() {
    if (hasRequiredMapValues) return mapValues_1;
    hasRequiredMapValues = 1;
    var i = require_baseAssignValue(), u = require_baseForOwn(), d = require_baseIteratee();
    function f(p, m) {
      var h = {};
      return m = d(m, 3), u(p, function(g, v, A) {
        i(h, v, m(g, v, A));
      }), h;
    }
    return mapValues_1 = f, mapValues_1;
  }
  var mapValuesExports = requireMapValues();
  const mapValues = getDefaultExportFromCjs(mapValuesExports);
  var _arrayEvery, hasRequired_arrayEvery;
  function require_arrayEvery() {
    if (hasRequired_arrayEvery) return _arrayEvery;
    hasRequired_arrayEvery = 1;
    function i(u, d) {
      for (var f = -1, p = u == null ? 0 : u.length; ++f < p; ) if (!d(u[f], f, u)) return false;
      return true;
    }
    return _arrayEvery = i, _arrayEvery;
  }
  var _baseEvery, hasRequired_baseEvery;
  function require_baseEvery() {
    if (hasRequired_baseEvery) return _baseEvery;
    hasRequired_baseEvery = 1;
    var i = require_baseEach();
    function u(d, f) {
      var p = true;
      return i(d, function(m, h, g) {
        return p = !!f(m, h, g), p;
      }), p;
    }
    return _baseEvery = u, _baseEvery;
  }
  var every_1, hasRequiredEvery;
  function requireEvery() {
    if (hasRequiredEvery) return every_1;
    hasRequiredEvery = 1;
    var i = require_arrayEvery(), u = require_baseEvery(), d = require_baseIteratee(), f = requireIsArray(), p = require_isIterateeCall();
    function m(h, g, v) {
      var A = f(h) ? i : u;
      return v && p(h, g, v) && (g = void 0), A(h, d(g, 3));
    }
    return every_1 = m, every_1;
  }
  var everyExports = requireEvery();
  const every = getDefaultExportFromCjs(everyExports);
  var _excluded$7 = [
    "x",
    "y"
  ];
  function _typeof$e(i) {
    "@babel/helpers - typeof";
    return _typeof$e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$e(i);
  }
  function _extends$b() {
    return _extends$b = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$b.apply(this, arguments);
  }
  function ownKeys$b(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$b(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$b(Object(d), true).forEach(function(f) {
        _defineProperty$e(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$b(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$e(i, u, d) {
    return u = _toPropertyKey$e(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$e(i) {
    var u = _toPrimitive$e(i, "string");
    return _typeof$e(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$e(i, u) {
    if (_typeof$e(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$e(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _objectWithoutProperties$5(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$6(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$6(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function typeguardBarRectangleProps(i, u) {
    var d = i.x, f = i.y, p = _objectWithoutProperties$5(i, _excluded$7), m = "".concat(d), h = parseInt(m, 10), g = "".concat(f), v = parseInt(g, 10), A = "".concat(u.height || p.height), b = parseInt(A, 10), E = "".concat(u.width || p.width), j = parseInt(E, 10);
    return _objectSpread$b(_objectSpread$b(_objectSpread$b(_objectSpread$b(_objectSpread$b({}, u), p), h ? {
      x: h
    } : {}), v ? {
      y: v
    } : {}), {}, {
      height: b,
      width: j,
      name: u.name,
      radius: u.radius
    });
  }
  function BarRectangle(i) {
    return React.createElement(Shape, _extends$b({
      shapeType: "rectangle",
      propTransformer: typeguardBarRectangleProps,
      activeClassName: "recharts-active-bar"
    }, i));
  }
  var minPointSizeCallback = function i(u) {
    var d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    return function(f, p) {
      if (typeof u == "number") return u;
      var m = isNumber(f) || isNullish(f);
      return m ? u(f, p) : (m || invariant(), d);
    };
  }, _excluded$6 = [
    "value",
    "background"
  ], _Bar;
  function _typeof$d(i) {
    "@babel/helpers - typeof";
    return _typeof$d = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$d(i);
  }
  function _objectWithoutProperties$4(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$5(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$5(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function _extends$a() {
    return _extends$a = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$a.apply(this, arguments);
  }
  function ownKeys$a(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$a(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$a(Object(d), true).forEach(function(f) {
        _defineProperty$d(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$a(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$a(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$a(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$d(f.key), f);
    }
  }
  function _createClass$a(i, u, d) {
    return u && _defineProperties$a(i.prototype, u), d && _defineProperties$a(i, d), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$8(i, u, d) {
    return u = _getPrototypeOf$8(u), _possibleConstructorReturn$8(i, _isNativeReflectConstruct$8() ? Reflect.construct(u, d || [], _getPrototypeOf$8(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$8(i, u) {
    if (u && (_typeof$d(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$8(i);
  }
  function _assertThisInitialized$8(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$8() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$8 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$8(i) {
    return _getPrototypeOf$8 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$8(i);
  }
  function _inherits$8(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$9(i, u);
  }
  function _setPrototypeOf$9(i, u) {
    return _setPrototypeOf$9 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$9(i, u);
  }
  function _defineProperty$d(i, u, d) {
    return u = _toPropertyKey$d(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$d(i) {
    var u = _toPrimitive$d(i, "string");
    return _typeof$d(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$d(i, u) {
    if (_typeof$d(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$d(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var Bar = (function(i) {
    function u() {
      var d;
      _classCallCheck$a(this, u);
      for (var f = arguments.length, p = new Array(f), m = 0; m < f; m++) p[m] = arguments[m];
      return d = _callSuper$8(this, u, [].concat(p)), _defineProperty$d(d, "state", {
        isAnimationFinished: false
      }), _defineProperty$d(d, "id", uniqueId("recharts-bar-")), _defineProperty$d(d, "handleAnimationEnd", function() {
        var h = d.props.onAnimationEnd;
        d.setState({
          isAnimationFinished: true
        }), h && h();
      }), _defineProperty$d(d, "handleAnimationStart", function() {
        var h = d.props.onAnimationStart;
        d.setState({
          isAnimationFinished: false
        }), h && h();
      }), d;
    }
    return _inherits$8(u, i), _createClass$a(u, [
      {
        key: "renderRectanglesStatically",
        value: function(f) {
          var p = this, m = this.props, h = m.shape, g = m.dataKey, v = m.activeIndex, A = m.activeBar, b = filterProps(this.props, false);
          return f && f.map(function(E, j) {
            var w = j === v, S = w ? A : h, C = _objectSpread$a(_objectSpread$a(_objectSpread$a({}, b), E), {}, {
              isActive: w,
              option: S,
              index: j,
              dataKey: g,
              onAnimationStart: p.handleAnimationStart,
              onAnimationEnd: p.handleAnimationEnd
            });
            return React.createElement(Layer, _extends$a({
              className: "recharts-bar-rectangle"
            }, adaptEventsOfChild(p.props, E, j), {
              key: "rectangle-".concat(E == null ? void 0 : E.x, "-").concat(E == null ? void 0 : E.y, "-").concat(E == null ? void 0 : E.value, "-").concat(j)
            }), React.createElement(BarRectangle, C));
          });
        }
      },
      {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var f = this, p = this.props, m = p.data, h = p.layout, g = p.isAnimationActive, v = p.animationBegin, A = p.animationDuration, b = p.animationEasing, E = p.animationId, j = this.state.prevData;
          return React.createElement(Animate, {
            begin: v,
            duration: A,
            isActive: g,
            easing: b,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(E),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, function(w) {
            var S = w.t, C = m.map(function(_, R) {
              var M = j && j[R];
              if (M) {
                var T = interpolateNumber$2(M.x, _.x), D = interpolateNumber$2(M.y, _.y), O = interpolateNumber$2(M.width, _.width), q = interpolateNumber$2(M.height, _.height);
                return _objectSpread$a(_objectSpread$a({}, _), {}, {
                  x: T(S),
                  y: D(S),
                  width: O(S),
                  height: q(S)
                });
              }
              if (h === "horizontal") {
                var Y = interpolateNumber$2(0, _.height), te = Y(S);
                return _objectSpread$a(_objectSpread$a({}, _), {}, {
                  y: _.y + _.height - te,
                  height: te
                });
              }
              var ne = interpolateNumber$2(0, _.width), le = ne(S);
              return _objectSpread$a(_objectSpread$a({}, _), {}, {
                width: le
              });
            });
            return React.createElement(Layer, null, f.renderRectanglesStatically(C));
          });
        }
      },
      {
        key: "renderRectangles",
        value: function() {
          var f = this.props, p = f.data, m = f.isAnimationActive, h = this.state.prevData;
          return m && p && p.length && (!h || !isEqual(h, p)) ? this.renderRectanglesWithAnimation() : this.renderRectanglesStatically(p);
        }
      },
      {
        key: "renderBackground",
        value: function() {
          var f = this, p = this.props, m = p.data, h = p.dataKey, g = p.activeIndex, v = filterProps(this.props.background, false);
          return m.map(function(A, b) {
            A.value;
            var E = A.background, j = _objectWithoutProperties$4(A, _excluded$6);
            if (!E) return null;
            var w = _objectSpread$a(_objectSpread$a(_objectSpread$a(_objectSpread$a(_objectSpread$a({}, j), {}, {
              fill: "#eee"
            }, E), v), adaptEventsOfChild(f.props, A, b)), {}, {
              onAnimationStart: f.handleAnimationStart,
              onAnimationEnd: f.handleAnimationEnd,
              dataKey: h,
              index: b,
              className: "recharts-bar-background-rectangle"
            });
            return React.createElement(BarRectangle, _extends$a({
              key: "background-bar-".concat(b),
              option: f.props.background,
              isActive: b === g
            }, w));
          });
        }
      },
      {
        key: "renderErrorBar",
        value: function(f, p) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var m = this.props, h = m.data, g = m.xAxis, v = m.yAxis, A = m.layout, b = m.children, E = findAllByType(b, ErrorBar);
          if (!E) return null;
          var j = A === "vertical" ? h[0].height / 2 : h[0].width / 2, w = function(_, R) {
            var M = Array.isArray(_.value) ? _.value[1] : _.value;
            return {
              x: _.x,
              y: _.y,
              value: M,
              errorVal: getValueByDataKey(_, R)
            };
          }, S = {
            clipPath: f ? "url(#clipPath-".concat(p, ")") : null
          };
          return React.createElement(Layer, S, E.map(function(C) {
            return React.cloneElement(C, {
              key: "error-bar-".concat(p, "-").concat(C.props.dataKey),
              data: h,
              xAxis: g,
              yAxis: v,
              layout: A,
              offset: j,
              dataPointFormatter: w
            });
          }));
        }
      },
      {
        key: "render",
        value: function() {
          var f = this.props, p = f.hide, m = f.data, h = f.className, g = f.xAxis, v = f.yAxis, A = f.left, b = f.top, E = f.width, j = f.height, w = f.isAnimationActive, S = f.background, C = f.id;
          if (p || !m || !m.length) return null;
          var _ = this.state.isAnimationFinished, R = clsx$1("recharts-bar", h), M = g && g.allowDataOverflow, T = v && v.allowDataOverflow, D = M || T, O = isNil(C) ? this.id : C;
          return React.createElement(Layer, {
            className: R
          }, M || T ? React.createElement("defs", null, React.createElement("clipPath", {
            id: "clipPath-".concat(O)
          }, React.createElement("rect", {
            x: M ? A : A - E / 2,
            y: T ? b : b - j / 2,
            width: M ? E : E * 2,
            height: T ? j : j * 2
          }))) : null, React.createElement(Layer, {
            className: "recharts-bar-rectangles",
            clipPath: D ? "url(#clipPath-".concat(O, ")") : null
          }, S ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(D, O), (!w || _) && LabelList.renderCallByParent(this.props, m));
        }
      }
    ], [
      {
        key: "getDerivedStateFromProps",
        value: function(f, p) {
          return f.animationId !== p.prevAnimationId ? {
            prevAnimationId: f.animationId,
            curData: f.data,
            prevData: p.curData
          } : f.data !== p.curData ? {
            curData: f.data
          } : null;
        }
      }
    ]);
  })(reactExports.PureComponent);
  _Bar = Bar;
  _defineProperty$d(Bar, "displayName", "Bar");
  _defineProperty$d(Bar, "defaultProps", {
    xAxisId: 0,
    yAxisId: 0,
    legendType: "rect",
    minPointSize: 0,
    hide: false,
    data: [],
    layout: "vertical",
    activeBar: false,
    isAnimationActive: !Global.isSsr,
    animationBegin: 0,
    animationDuration: 400,
    animationEasing: "ease"
  });
  _defineProperty$d(Bar, "getComposedData", function(i) {
    var u = i.props, d = i.item, f = i.barPosition, p = i.bandSize, m = i.xAxis, h = i.yAxis, g = i.xAxisTicks, v = i.yAxisTicks, A = i.stackedData, b = i.dataStartIndex, E = i.displayedData, j = i.offset, w = findPositionOfBar(f, d);
    if (!w) return null;
    var S = u.layout, C = d.type.defaultProps, _ = C !== void 0 ? _objectSpread$a(_objectSpread$a({}, C), d.props) : d.props, R = _.dataKey, M = _.children, T = _.minPointSize, D = S === "horizontal" ? h : m, O = A ? D.scale.domain() : null, q = getBaseValueOfBar({
      numericAxis: D
    }), Y = findAllByType(M, Cell), te = E.map(function(ne, le) {
      var ce, fe, ue, ge, me, se;
      A ? ce = truncateByDomain(A[b + le], O) : (ce = getValueByDataKey(ne, R), Array.isArray(ce) || (ce = [
        q,
        ce
      ]));
      var oe = minPointSizeCallback(T, _Bar.defaultProps.minPointSize)(ce[1], le);
      if (S === "horizontal") {
        var pe, xe = [
          h.scale(ce[0]),
          h.scale(ce[1])
        ], ie = xe[0], be = xe[1];
        fe = getCateCoordinateOfBar({
          axis: m,
          ticks: g,
          bandSize: p,
          offset: w.offset,
          entry: ne,
          index: le
        }), ue = (pe = be ?? ie) !== null && pe !== void 0 ? pe : void 0, ge = w.size;
        var Ae = ie - be;
        if (me = Number.isNaN(Ae) ? 0 : Ae, se = {
          x: fe,
          y: h.y,
          width: ge,
          height: h.height
        }, Math.abs(oe) > 0 && Math.abs(me) < Math.abs(oe)) {
          var ye = mathSign(me || oe) * (Math.abs(oe) - Math.abs(me));
          ue -= ye, me += ye;
        }
      } else {
        var _e = [
          m.scale(ce[0]),
          m.scale(ce[1])
        ], we = _e[0], ve = _e[1];
        if (fe = we, ue = getCateCoordinateOfBar({
          axis: h,
          ticks: v,
          bandSize: p,
          offset: w.offset,
          entry: ne,
          index: le
        }), ge = ve - we, me = w.size, se = {
          x: m.x,
          y: ue,
          width: m.width,
          height: me
        }, Math.abs(oe) > 0 && Math.abs(ge) < Math.abs(oe)) {
          var Se = mathSign(ge || oe) * (Math.abs(oe) - Math.abs(ge));
          ge += Se;
        }
      }
      return _objectSpread$a(_objectSpread$a(_objectSpread$a({}, ne), {}, {
        x: fe,
        y: ue,
        width: ge,
        height: me,
        value: A ? ce : ce[1],
        payload: ne,
        background: se
      }, Y && Y[le] && Y[le].props), {}, {
        tooltipPayload: [
          getTooltipItem(d, ne)
        ],
        tooltipPosition: {
          x: fe + ge / 2,
          y: ue + me / 2
        }
      });
    });
    return _objectSpread$a({
      data: te,
      layout: S
    }, j);
  });
  function _typeof$c(i) {
    "@babel/helpers - typeof";
    return _typeof$c = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$c(i);
  }
  function _classCallCheck$9(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$9(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$c(f.key), f);
    }
  }
  function _createClass$9(i, u, d) {
    return u && _defineProperties$9(i.prototype, u), d && _defineProperties$9(i, d), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function ownKeys$9(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$9(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$9(Object(d), true).forEach(function(f) {
        _defineProperty$c(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$9(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$c(i, u, d) {
    return u = _toPropertyKey$c(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$c(i) {
    var u = _toPrimitive$c(i, "string");
    return _typeof$c(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$c(i, u) {
    if (_typeof$c(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$c(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var formatAxisMap = function i(u, d, f, p, m) {
    var h = u.width, g = u.height, v = u.layout, A = u.children, b = Object.keys(d), E = {
      left: f.left,
      leftMirror: f.left,
      right: h - f.right,
      rightMirror: h - f.right,
      top: f.top,
      topMirror: f.top,
      bottom: g - f.bottom,
      bottomMirror: g - f.bottom
    }, j = !!findChildByType(A, Bar);
    return b.reduce(function(w, S) {
      var C = d[S], _ = C.orientation, R = C.domain, M = C.padding, T = M === void 0 ? {} : M, D = C.mirror, O = C.reversed, q = "".concat(_).concat(D ? "Mirror" : ""), Y, te, ne, le, ce;
      if (C.type === "number" && (C.padding === "gap" || C.padding === "no-gap")) {
        var fe = R[1] - R[0], ue = 1 / 0, ge = C.categoricalDomain.sort(compareValues$1);
        if (ge.forEach(function(_e, we) {
          we > 0 && (ue = Math.min((_e || 0) - (ge[we - 1] || 0), ue));
        }), Number.isFinite(ue)) {
          var me = ue / fe, se = C.layout === "vertical" ? f.height : f.width;
          if (C.padding === "gap" && (Y = me * se / 2), C.padding === "no-gap") {
            var oe = getPercentValue(u.barCategoryGap, me * se), pe = me * se / 2;
            Y = pe - oe - (pe - oe) / se * oe;
          }
        }
      }
      p === "xAxis" ? te = [
        f.left + (T.left || 0) + (Y || 0),
        f.left + f.width - (T.right || 0) - (Y || 0)
      ] : p === "yAxis" ? te = v === "horizontal" ? [
        f.top + f.height - (T.bottom || 0),
        f.top + (T.top || 0)
      ] : [
        f.top + (T.top || 0) + (Y || 0),
        f.top + f.height - (T.bottom || 0) - (Y || 0)
      ] : te = C.range, O && (te = [
        te[1],
        te[0]
      ]);
      var xe = parseScale(C, m, j), ie = xe.scale, be = xe.realScaleType;
      ie.domain(R).range(te), checkDomainOfScale(ie);
      var Ae = getTicksOfScale(ie, _objectSpread$9(_objectSpread$9({}, C), {}, {
        realScaleType: be
      }));
      p === "xAxis" ? (ce = _ === "top" && !D || _ === "bottom" && D, ne = f.left, le = E[q] - ce * C.height) : p === "yAxis" && (ce = _ === "left" && !D || _ === "right" && D, ne = E[q] - ce * C.width, le = f.top);
      var ye = _objectSpread$9(_objectSpread$9(_objectSpread$9({}, C), Ae), {}, {
        realScaleType: be,
        x: ne,
        y: le,
        scale: ie,
        width: p === "xAxis" ? f.width : C.width,
        height: p === "yAxis" ? f.height : C.height
      });
      return ye.bandSize = getBandSizeOfAxis(ye, Ae), !C.hide && p === "xAxis" ? E[q] += (ce ? -1 : 1) * ye.height : C.hide || (E[q] += (ce ? -1 : 1) * ye.width), _objectSpread$9(_objectSpread$9({}, w), {}, _defineProperty$c({}, S, ye));
    }, {});
  }, rectWithPoints = function i(u, d) {
    var f = u.x, p = u.y, m = d.x, h = d.y;
    return {
      x: Math.min(f, m),
      y: Math.min(p, h),
      width: Math.abs(m - f),
      height: Math.abs(h - p)
    };
  }, rectWithCoords = function i(u) {
    var d = u.x1, f = u.y1, p = u.x2, m = u.y2;
    return rectWithPoints({
      x: d,
      y: f
    }, {
      x: p,
      y: m
    });
  }, ScaleHelper = (function() {
    function i(u) {
      _classCallCheck$9(this, i), this.scale = u;
    }
    return _createClass$9(i, [
      {
        key: "domain",
        get: function() {
          return this.scale.domain;
        }
      },
      {
        key: "range",
        get: function() {
          return this.scale.range;
        }
      },
      {
        key: "rangeMin",
        get: function() {
          return this.range()[0];
        }
      },
      {
        key: "rangeMax",
        get: function() {
          return this.range()[1];
        }
      },
      {
        key: "bandwidth",
        get: function() {
          return this.scale.bandwidth;
        }
      },
      {
        key: "apply",
        value: function(d) {
          var f = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, p = f.bandAware, m = f.position;
          if (d !== void 0) {
            if (m) switch (m) {
              case "start":
                return this.scale(d);
              case "middle": {
                var h = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(d) + h;
              }
              case "end": {
                var g = this.bandwidth ? this.bandwidth() : 0;
                return this.scale(d) + g;
              }
              default:
                return this.scale(d);
            }
            if (p) {
              var v = this.bandwidth ? this.bandwidth() / 2 : 0;
              return this.scale(d) + v;
            }
            return this.scale(d);
          }
        }
      },
      {
        key: "isInRange",
        value: function(d) {
          var f = this.range(), p = f[0], m = f[f.length - 1];
          return p <= m ? d >= p && d <= m : d >= m && d <= p;
        }
      }
    ], [
      {
        key: "create",
        value: function(d) {
          return new i(d);
        }
      }
    ]);
  })();
  _defineProperty$c(ScaleHelper, "EPS", 1e-4);
  var createLabeledScales = function i(u) {
    var d = Object.keys(u).reduce(function(f, p) {
      return _objectSpread$9(_objectSpread$9({}, f), {}, _defineProperty$c({}, p, ScaleHelper.create(u[p])));
    }, {});
    return _objectSpread$9(_objectSpread$9({}, d), {}, {
      apply: function(p) {
        var m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, h = m.bandAware, g = m.position;
        return mapValues(p, function(v, A) {
          return d[A].apply(v, {
            bandAware: h,
            position: g
          });
        });
      },
      isInRange: function(p) {
        return every(p, function(m, h) {
          return d[h].isInRange(m);
        });
      }
    });
  };
  function normalizeAngle(i) {
    return (i % 180 + 180) % 180;
  }
  var getAngledRectangleWidth = function i(u) {
    var d = u.width, f = u.height, p = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, m = normalizeAngle(p), h = m * Math.PI / 180, g = Math.atan(f / d), v = h > g && h < Math.PI - g ? f / Math.sin(h) : d / Math.cos(h);
    return Math.abs(v);
  }, _createFind, hasRequired_createFind;
  function require_createFind() {
    if (hasRequired_createFind) return _createFind;
    hasRequired_createFind = 1;
    var i = require_baseIteratee(), u = requireIsArrayLike(), d = requireKeys();
    function f(p) {
      return function(m, h, g) {
        var v = Object(m);
        if (!u(m)) {
          var A = i(h, 3);
          m = d(m), h = function(E) {
            return A(v[E], E, v);
          };
        }
        var b = p(m, h, g);
        return b > -1 ? v[A ? m[b] : b] : void 0;
      };
    }
    return _createFind = f, _createFind;
  }
  var toInteger_1, hasRequiredToInteger;
  function requireToInteger() {
    if (hasRequiredToInteger) return toInteger_1;
    hasRequiredToInteger = 1;
    var i = requireToFinite();
    function u(d) {
      var f = i(d), p = f % 1;
      return f === f ? p ? f - p : f : 0;
    }
    return toInteger_1 = u, toInteger_1;
  }
  var findIndex_1, hasRequiredFindIndex;
  function requireFindIndex() {
    if (hasRequiredFindIndex) return findIndex_1;
    hasRequiredFindIndex = 1;
    var i = require_baseFindIndex(), u = require_baseIteratee(), d = requireToInteger(), f = Math.max;
    function p(m, h, g) {
      var v = m == null ? 0 : m.length;
      if (!v) return -1;
      var A = g == null ? 0 : d(g);
      return A < 0 && (A = f(v + A, 0)), i(m, u(h, 3), A);
    }
    return findIndex_1 = p, findIndex_1;
  }
  var find_1, hasRequiredFind;
  function requireFind() {
    if (hasRequiredFind) return find_1;
    hasRequiredFind = 1;
    var i = require_createFind(), u = requireFindIndex(), d = i(u);
    return find_1 = d, find_1;
  }
  var findExports = requireFind();
  const find = getDefaultExportFromCjs(findExports);
  var memoizeExports = requireMemoize();
  const memoize = getDefaultExportFromCjs(memoizeExports);
  var calculateViewBox = memoize(function(i) {
    return {
      x: i.left,
      y: i.top,
      width: i.width,
      height: i.height
    };
  }, function(i) {
    return [
      "l",
      i.left,
      "t",
      i.top,
      "w",
      i.width,
      "h",
      i.height
    ].join("");
  }), XAxisContext = reactExports.createContext(void 0), YAxisContext = reactExports.createContext(void 0), ViewBoxContext = reactExports.createContext(void 0), OffsetContext = reactExports.createContext({}), ClipPathIdContext = reactExports.createContext(void 0), ChartHeightContext = reactExports.createContext(0), ChartWidthContext = reactExports.createContext(0), ChartLayoutContextProvider = function i(u) {
    var d = u.state, f = d.xAxisMap, p = d.yAxisMap, m = d.offset, h = u.clipPathId, g = u.children, v = u.width, A = u.height, b = calculateViewBox(m);
    return React.createElement(XAxisContext.Provider, {
      value: f
    }, React.createElement(YAxisContext.Provider, {
      value: p
    }, React.createElement(OffsetContext.Provider, {
      value: m
    }, React.createElement(ViewBoxContext.Provider, {
      value: b
    }, React.createElement(ClipPathIdContext.Provider, {
      value: h
    }, React.createElement(ChartHeightContext.Provider, {
      value: A
    }, React.createElement(ChartWidthContext.Provider, {
      value: v
    }, g)))))));
  }, useClipPathId = function i() {
    return reactExports.useContext(ClipPathIdContext);
  }, useXAxisOrThrow = function i(u) {
    var d = reactExports.useContext(XAxisContext);
    d == null && invariant();
    var f = d[u];
    return f == null && invariant(), f;
  }, useArbitraryXAxis = function i() {
    var u = reactExports.useContext(XAxisContext);
    return getAnyElementOfObject(u);
  }, useYAxisWithFiniteDomainOrRandom = function i() {
    var u = reactExports.useContext(YAxisContext), d = find(u, function(f) {
      return every(f.domain, Number.isFinite);
    });
    return d || getAnyElementOfObject(u);
  }, useYAxisOrThrow = function i(u) {
    var d = reactExports.useContext(YAxisContext);
    d == null && invariant();
    var f = d[u];
    return f == null && invariant(), f;
  }, useViewBox = function i() {
    var u = reactExports.useContext(ViewBoxContext);
    return u;
  }, useOffset = function i() {
    return reactExports.useContext(OffsetContext);
  }, useChartWidth = function i() {
    return reactExports.useContext(ChartWidthContext);
  }, useChartHeight = function i() {
    return reactExports.useContext(ChartHeightContext);
  };
  function _typeof$b(i) {
    "@babel/helpers - typeof";
    return _typeof$b = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$b(i);
  }
  function _classCallCheck$8(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$8(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$b(f.key), f);
    }
  }
  function _createClass$8(i, u, d) {
    return u && _defineProperties$8(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$7(i, u, d) {
    return u = _getPrototypeOf$7(u), _possibleConstructorReturn$7(i, _isNativeReflectConstruct$7() ? Reflect.construct(u, d || [], _getPrototypeOf$7(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$7(i, u) {
    if (u && (_typeof$b(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$7(i);
  }
  function _assertThisInitialized$7(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$7() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$7 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$7(i) {
    return _getPrototypeOf$7 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$7(i);
  }
  function _inherits$7(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$8(i, u);
  }
  function _setPrototypeOf$8(i, u) {
    return _setPrototypeOf$8 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$8(i, u);
  }
  function ownKeys$8(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$8(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$8(Object(d), true).forEach(function(f) {
        _defineProperty$b(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$8(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$b(i, u, d) {
    return u = _toPropertyKey$b(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$b(i) {
    var u = _toPrimitive$b(i, "string");
    return _typeof$b(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$b(i, u) {
    if (_typeof$b(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$b(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  function _slicedToArray$1(i, u) {
    return _arrayWithHoles$1(i) || _iterableToArrayLimit$1(i, u) || _unsupportedIterableToArray$3(i, u) || _nonIterableRest$1();
  }
  function _nonIterableRest$1() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$3(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$3(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$3(i, u);
    }
  }
  function _arrayLikeToArray$3(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function _iterableToArrayLimit$1(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles$1(i) {
    if (Array.isArray(i)) return i;
  }
  function _extends$9() {
    return _extends$9 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$9.apply(this, arguments);
  }
  var renderLine = function i(u, d) {
    var f;
    return React.isValidElement(u) ? f = React.cloneElement(u, d) : isFunction(u) ? f = u(d) : f = React.createElement("line", _extends$9({}, d, {
      className: "recharts-reference-line-line"
    })), f;
  }, getEndPoints = function i(u, d, f, p, m, h, g, v, A) {
    var b = m.x, E = m.y, j = m.width, w = m.height;
    if (f) {
      var S = A.y, C = u.y.apply(S, {
        position: h
      });
      if (ifOverflowMatches(A, "discard") && !u.y.isInRange(C)) return null;
      var _ = [
        {
          x: b + j,
          y: C
        },
        {
          x: b,
          y: C
        }
      ];
      return v === "left" ? _.reverse() : _;
    }
    if (d) {
      var R = A.x, M = u.x.apply(R, {
        position: h
      });
      if (ifOverflowMatches(A, "discard") && !u.x.isInRange(M)) return null;
      var T = [
        {
          x: M,
          y: E + w
        },
        {
          x: M,
          y: E
        }
      ];
      return g === "top" ? T.reverse() : T;
    }
    if (p) {
      var D = A.segment, O = D.map(function(q) {
        return u.apply(q, {
          position: h
        });
      });
      return ifOverflowMatches(A, "discard") && some(O, function(q) {
        return !u.isInRange(q);
      }) ? null : O;
    }
    return null;
  };
  function ReferenceLineImpl(i) {
    var u = i.x, d = i.y, f = i.segment, p = i.xAxisId, m = i.yAxisId, h = i.shape, g = i.className, v = i.alwaysShow, A = useClipPathId(), b = useXAxisOrThrow(p), E = useYAxisOrThrow(m), j = useViewBox();
    if (!A || !j) return null;
    warn(v === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
    var w = createLabeledScales({
      x: b.scale,
      y: E.scale
    }), S = isNumOrStr(u), C = isNumOrStr(d), _ = f && f.length === 2, R = getEndPoints(w, S, C, _, j, i.position, b.orientation, E.orientation, i);
    if (!R) return null;
    var M = _slicedToArray$1(R, 2), T = M[0], D = T.x, O = T.y, q = M[1], Y = q.x, te = q.y, ne = ifOverflowMatches(i, "hidden") ? "url(#".concat(A, ")") : void 0, le = _objectSpread$8(_objectSpread$8({
      clipPath: ne
    }, filterProps(i, true)), {}, {
      x1: D,
      y1: O,
      x2: Y,
      y2: te
    });
    return React.createElement(Layer, {
      className: clsx$1("recharts-reference-line", g)
    }, renderLine(h, le), Label.renderCallByParent(i, rectWithCoords({
      x1: D,
      y1: O,
      x2: Y,
      y2: te
    })));
  }
  var ReferenceLine = (function(i) {
    function u() {
      return _classCallCheck$8(this, u), _callSuper$7(this, u, arguments);
    }
    return _inherits$7(u, i), _createClass$8(u, [
      {
        key: "render",
        value: function() {
          return React.createElement(ReferenceLineImpl, this.props);
        }
      }
    ]);
  })(React.Component);
  _defineProperty$b(ReferenceLine, "displayName", "ReferenceLine");
  _defineProperty$b(ReferenceLine, "defaultProps", {
    isFront: false,
    ifOverflow: "discard",
    xAxisId: 0,
    yAxisId: 0,
    fill: "none",
    stroke: "#ccc",
    fillOpacity: 1,
    strokeWidth: 1,
    position: "middle"
  });
  function _extends$8() {
    return _extends$8 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$8.apply(this, arguments);
  }
  function _typeof$a(i) {
    "@babel/helpers - typeof";
    return _typeof$a = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$a(i);
  }
  function ownKeys$7(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$7(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$7(Object(d), true).forEach(function(f) {
        _defineProperty$a(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$7(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$7(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$7(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$a(f.key), f);
    }
  }
  function _createClass$7(i, u, d) {
    return u && _defineProperties$7(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$6(i, u, d) {
    return u = _getPrototypeOf$6(u), _possibleConstructorReturn$6(i, _isNativeReflectConstruct$6() ? Reflect.construct(u, d || [], _getPrototypeOf$6(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$6(i, u) {
    if (u && (_typeof$a(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$6(i);
  }
  function _assertThisInitialized$6(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$6() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$6 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$6(i) {
    return _getPrototypeOf$6 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$6(i);
  }
  function _inherits$6(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$7(i, u);
  }
  function _setPrototypeOf$7(i, u) {
    return _setPrototypeOf$7 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$7(i, u);
  }
  function _defineProperty$a(i, u, d) {
    return u = _toPropertyKey$a(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$a(i) {
    var u = _toPrimitive$a(i, "string");
    return _typeof$a(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$a(i, u) {
    if (_typeof$a(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$a(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var getCoordinate = function i(u) {
    var d = u.x, f = u.y, p = u.xAxis, m = u.yAxis, h = createLabeledScales({
      x: p.scale,
      y: m.scale
    }), g = h.apply({
      x: d,
      y: f
    }, {
      bandAware: true
    });
    return ifOverflowMatches(u, "discard") && !h.isInRange(g) ? null : g;
  }, ReferenceDot = (function(i) {
    function u() {
      return _classCallCheck$7(this, u), _callSuper$6(this, u, arguments);
    }
    return _inherits$6(u, i), _createClass$7(u, [
      {
        key: "render",
        value: function() {
          var f = this.props, p = f.x, m = f.y, h = f.r, g = f.alwaysShow, v = f.clipPathId, A = isNumOrStr(p), b = isNumOrStr(m);
          if (warn(g === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !A || !b) return null;
          var E = getCoordinate(this.props);
          if (!E) return null;
          var j = E.x, w = E.y, S = this.props, C = S.shape, _ = S.className, R = ifOverflowMatches(this.props, "hidden") ? "url(#".concat(v, ")") : void 0, M = _objectSpread$7(_objectSpread$7({
            clipPath: R
          }, filterProps(this.props, true)), {}, {
            cx: j,
            cy: w
          });
          return React.createElement(Layer, {
            className: clsx$1("recharts-reference-dot", _)
          }, u.renderDot(C, M), Label.renderCallByParent(this.props, {
            x: j - h,
            y: w - h,
            width: 2 * h,
            height: 2 * h
          }));
        }
      }
    ]);
  })(React.Component);
  _defineProperty$a(ReferenceDot, "displayName", "ReferenceDot");
  _defineProperty$a(ReferenceDot, "defaultProps", {
    isFront: false,
    ifOverflow: "discard",
    xAxisId: 0,
    yAxisId: 0,
    r: 10,
    fill: "#fff",
    stroke: "#ccc",
    fillOpacity: 1,
    strokeWidth: 1
  });
  _defineProperty$a(ReferenceDot, "renderDot", function(i, u) {
    var d;
    return React.isValidElement(i) ? d = React.cloneElement(i, u) : isFunction(i) ? d = i(u) : d = React.createElement(Dot, _extends$8({}, u, {
      cx: u.cx,
      cy: u.cy,
      className: "recharts-reference-dot-dot"
    })), d;
  });
  function _extends$7() {
    return _extends$7 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$7.apply(this, arguments);
  }
  function _typeof$9(i) {
    "@babel/helpers - typeof";
    return _typeof$9 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$9(i);
  }
  function ownKeys$6(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$6(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$6(Object(d), true).forEach(function(f) {
        _defineProperty$9(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$6(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$6(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$6(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$9(f.key), f);
    }
  }
  function _createClass$6(i, u, d) {
    return u && _defineProperties$6(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$5(i, u, d) {
    return u = _getPrototypeOf$5(u), _possibleConstructorReturn$5(i, _isNativeReflectConstruct$5() ? Reflect.construct(u, d || [], _getPrototypeOf$5(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$5(i, u) {
    if (u && (_typeof$9(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$5(i);
  }
  function _assertThisInitialized$5(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$5() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$5 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$5(i) {
    return _getPrototypeOf$5 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$5(i);
  }
  function _inherits$5(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$6(i, u);
  }
  function _setPrototypeOf$6(i, u) {
    return _setPrototypeOf$6 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$6(i, u);
  }
  function _defineProperty$9(i, u, d) {
    return u = _toPropertyKey$9(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$9(i) {
    var u = _toPrimitive$9(i, "string");
    return _typeof$9(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$9(i, u) {
    if (_typeof$9(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$9(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var getRect = function i(u, d, f, p, m) {
    var h = m.x1, g = m.x2, v = m.y1, A = m.y2, b = m.xAxis, E = m.yAxis;
    if (!b || !E) return null;
    var j = createLabeledScales({
      x: b.scale,
      y: E.scale
    }), w = {
      x: u ? j.x.apply(h, {
        position: "start"
      }) : j.x.rangeMin,
      y: f ? j.y.apply(v, {
        position: "start"
      }) : j.y.rangeMin
    }, S = {
      x: d ? j.x.apply(g, {
        position: "end"
      }) : j.x.rangeMax,
      y: p ? j.y.apply(A, {
        position: "end"
      }) : j.y.rangeMax
    };
    return ifOverflowMatches(m, "discard") && (!j.isInRange(w) || !j.isInRange(S)) ? null : rectWithPoints(w, S);
  }, ReferenceArea = (function(i) {
    function u() {
      return _classCallCheck$6(this, u), _callSuper$5(this, u, arguments);
    }
    return _inherits$5(u, i), _createClass$6(u, [
      {
        key: "render",
        value: function() {
          var f = this.props, p = f.x1, m = f.x2, h = f.y1, g = f.y2, v = f.className, A = f.alwaysShow, b = f.clipPathId;
          warn(A === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var E = isNumOrStr(p), j = isNumOrStr(m), w = isNumOrStr(h), S = isNumOrStr(g), C = this.props.shape;
          if (!E && !j && !w && !S && !C) return null;
          var _ = getRect(E, j, w, S, this.props);
          if (!_ && !C) return null;
          var R = ifOverflowMatches(this.props, "hidden") ? "url(#".concat(b, ")") : void 0;
          return React.createElement(Layer, {
            className: clsx$1("recharts-reference-area", v)
          }, u.renderRect(C, _objectSpread$6(_objectSpread$6({
            clipPath: R
          }, filterProps(this.props, true)), _)), Label.renderCallByParent(this.props, _));
        }
      }
    ]);
  })(React.Component);
  _defineProperty$9(ReferenceArea, "displayName", "ReferenceArea");
  _defineProperty$9(ReferenceArea, "defaultProps", {
    isFront: false,
    ifOverflow: "discard",
    xAxisId: 0,
    yAxisId: 0,
    r: 10,
    fill: "#ccc",
    fillOpacity: 0.5,
    stroke: "none",
    strokeWidth: 1
  });
  _defineProperty$9(ReferenceArea, "renderRect", function(i, u) {
    var d;
    return React.isValidElement(i) ? d = React.cloneElement(i, u) : isFunction(i) ? d = i(u) : d = React.createElement(Rectangle, _extends$7({}, u, {
      className: "recharts-reference-area-rect"
    })), d;
  });
  function getEveryNthWithCondition(i, u, d) {
    if (u < 1) return [];
    if (u === 1 && d === void 0) return i;
    for (var f = [], p = 0; p < i.length; p += u) f.push(i[p]);
    return f;
  }
  function getAngledTickWidth(i, u, d) {
    var f = {
      width: i.width + u.width,
      height: i.height + u.height
    };
    return getAngledRectangleWidth(f, d);
  }
  function getTickBoundaries(i, u, d) {
    var f = d === "width", p = i.x, m = i.y, h = i.width, g = i.height;
    return u === 1 ? {
      start: f ? p : m,
      end: f ? p + h : m + g
    } : {
      start: f ? p + h : m + g,
      end: f ? p : m
    };
  }
  function isVisible(i, u, d, f, p) {
    if (i * u < i * f || i * u > i * p) return false;
    var m = d();
    return i * (u - i * m / 2 - f) >= 0 && i * (u + i * m / 2 - p) <= 0;
  }
  function getNumberIntervalTicks(i, u) {
    return getEveryNthWithCondition(i, u + 1);
  }
  function getEquidistantTicks(i, u, d, f, p) {
    for (var m = (f || []).slice(), h = u.start, g = u.end, v = 0, A = 1, b = h, E = function() {
      var S = f == null ? void 0 : f[v];
      if (S === void 0) return {
        v: getEveryNthWithCondition(f, A)
      };
      var C = v, _, R = function() {
        return _ === void 0 && (_ = d(S, C)), _;
      }, M = S.coordinate, T = v === 0 || isVisible(i, M, R, b, g);
      T || (v = 0, b = h, A += 1), T && (b = M + i * (R() / 2 + p), v += A);
    }, j; A <= m.length; ) if (j = E(), j) return j.v;
    return [];
  }
  function _typeof$8(i) {
    "@babel/helpers - typeof";
    return _typeof$8 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$8(i);
  }
  function ownKeys$5(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$5(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$5(Object(d), true).forEach(function(f) {
        _defineProperty$8(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$5(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$8(i, u, d) {
    return u = _toPropertyKey$8(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$8(i) {
    var u = _toPrimitive$8(i, "string");
    return _typeof$8(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$8(i, u) {
    if (_typeof$8(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$8(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function getTicksEnd(i, u, d, f, p) {
    for (var m = (f || []).slice(), h = m.length, g = u.start, v = u.end, A = function(j) {
      var w = m[j], S, C = function() {
        return S === void 0 && (S = d(w, j)), S;
      };
      if (j === h - 1) {
        var _ = i * (w.coordinate + i * C() / 2 - v);
        m[j] = w = _objectSpread$5(_objectSpread$5({}, w), {}, {
          tickCoord: _ > 0 ? w.coordinate - _ * i : w.coordinate
        });
      } else m[j] = w = _objectSpread$5(_objectSpread$5({}, w), {}, {
        tickCoord: w.coordinate
      });
      var R = isVisible(i, w.tickCoord, C, g, v);
      R && (v = w.tickCoord - i * (C() / 2 + p), m[j] = _objectSpread$5(_objectSpread$5({}, w), {}, {
        isShow: true
      }));
    }, b = h - 1; b >= 0; b--) A(b);
    return m;
  }
  function getTicksStart(i, u, d, f, p, m) {
    var h = (f || []).slice(), g = h.length, v = u.start, A = u.end;
    if (m) {
      var b = f[g - 1], E = d(b, g - 1), j = i * (b.coordinate + i * E / 2 - A);
      h[g - 1] = b = _objectSpread$5(_objectSpread$5({}, b), {}, {
        tickCoord: j > 0 ? b.coordinate - j * i : b.coordinate
      });
      var w = isVisible(i, b.tickCoord, function() {
        return E;
      }, v, A);
      w && (A = b.tickCoord - i * (E / 2 + p), h[g - 1] = _objectSpread$5(_objectSpread$5({}, b), {}, {
        isShow: true
      }));
    }
    for (var S = m ? g - 1 : g, C = function(M) {
      var T = h[M], D, O = function() {
        return D === void 0 && (D = d(T, M)), D;
      };
      if (M === 0) {
        var q = i * (T.coordinate - i * O() / 2 - v);
        h[M] = T = _objectSpread$5(_objectSpread$5({}, T), {}, {
          tickCoord: q < 0 ? T.coordinate - q * i : T.coordinate
        });
      } else h[M] = T = _objectSpread$5(_objectSpread$5({}, T), {}, {
        tickCoord: T.coordinate
      });
      var Y = isVisible(i, T.tickCoord, O, v, A);
      Y && (v = T.tickCoord + i * (O() / 2 + p), h[M] = _objectSpread$5(_objectSpread$5({}, T), {}, {
        isShow: true
      }));
    }, _ = 0; _ < S; _++) C(_);
    return h;
  }
  function getTicks(i, u, d) {
    var f = i.tick, p = i.ticks, m = i.viewBox, h = i.minTickGap, g = i.orientation, v = i.interval, A = i.tickFormatter, b = i.unit, E = i.angle;
    if (!p || !p.length || !f) return [];
    if (isNumber(v) || Global.isSsr) return getNumberIntervalTicks(p, typeof v == "number" && isNumber(v) ? v : 0);
    var j = [], w = g === "top" || g === "bottom" ? "width" : "height", S = b && w === "width" ? getStringSize(b, {
      fontSize: u,
      letterSpacing: d
    }) : {
      width: 0,
      height: 0
    }, C = function(T, D) {
      var O = isFunction(A) ? A(T.value, D) : T.value;
      return w === "width" ? getAngledTickWidth(getStringSize(O, {
        fontSize: u,
        letterSpacing: d
      }), S, E) : getStringSize(O, {
        fontSize: u,
        letterSpacing: d
      })[w];
    }, _ = p.length >= 2 ? mathSign(p[1].coordinate - p[0].coordinate) : 1, R = getTickBoundaries(m, _, w);
    return v === "equidistantPreserveStart" ? getEquidistantTicks(_, R, C, p, h) : (v === "preserveStart" || v === "preserveStartEnd" ? j = getTicksStart(_, R, C, p, h, v === "preserveStartEnd") : j = getTicksEnd(_, R, C, p, h), j.filter(function(M) {
      return M.isShow;
    }));
  }
  var _excluded$5 = [
    "viewBox"
  ], _excluded2$3 = [
    "viewBox"
  ], _excluded3 = [
    "ticks"
  ];
  function _typeof$7(i) {
    "@babel/helpers - typeof";
    return _typeof$7 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$7(i);
  }
  function _extends$6() {
    return _extends$6 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$6.apply(this, arguments);
  }
  function ownKeys$4(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$4(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$4(Object(d), true).forEach(function(f) {
        _defineProperty$7(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$4(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _objectWithoutProperties$3(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$4(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$4(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function _classCallCheck$5(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$5(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$7(f.key), f);
    }
  }
  function _createClass$5(i, u, d) {
    return u && _defineProperties$5(i.prototype, u), d && _defineProperties$5(i, d), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$4(i, u, d) {
    return u = _getPrototypeOf$4(u), _possibleConstructorReturn$4(i, _isNativeReflectConstruct$4() ? Reflect.construct(u, d || [], _getPrototypeOf$4(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$4(i, u) {
    if (u && (_typeof$7(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$4(i);
  }
  function _assertThisInitialized$4(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$4() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$4 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$4(i) {
    return _getPrototypeOf$4 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$4(i);
  }
  function _inherits$4(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$5(i, u);
  }
  function _setPrototypeOf$5(i, u) {
    return _setPrototypeOf$5 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$5(i, u);
  }
  function _defineProperty$7(i, u, d) {
    return u = _toPropertyKey$7(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$7(i) {
    var u = _toPrimitive$7(i, "string");
    return _typeof$7(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$7(i, u) {
    if (_typeof$7(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$7(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var CartesianAxis = (function(i) {
    function u(d) {
      var f;
      return _classCallCheck$5(this, u), f = _callSuper$4(this, u, [
        d
      ]), f.state = {
        fontSize: "",
        letterSpacing: ""
      }, f;
    }
    return _inherits$4(u, i), _createClass$5(u, [
      {
        key: "shouldComponentUpdate",
        value: function(f, p) {
          var m = f.viewBox, h = _objectWithoutProperties$3(f, _excluded$5), g = this.props, v = g.viewBox, A = _objectWithoutProperties$3(g, _excluded2$3);
          return !shallowEqual(m, v) || !shallowEqual(h, A) || !shallowEqual(p, this.state);
        }
      },
      {
        key: "componentDidMount",
        value: function() {
          var f = this.layerReference;
          if (f) {
            var p = f.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            p && this.setState({
              fontSize: window.getComputedStyle(p).fontSize,
              letterSpacing: window.getComputedStyle(p).letterSpacing
            });
          }
        }
      },
      {
        key: "getTickLineCoord",
        value: function(f) {
          var p = this.props, m = p.x, h = p.y, g = p.width, v = p.height, A = p.orientation, b = p.tickSize, E = p.mirror, j = p.tickMargin, w, S, C, _, R, M, T = E ? -1 : 1, D = f.tickSize || b, O = isNumber(f.tickCoord) ? f.tickCoord : f.coordinate;
          switch (A) {
            case "top":
              w = S = f.coordinate, _ = h + +!E * v, C = _ - T * D, M = C - T * j, R = O;
              break;
            case "left":
              C = _ = f.coordinate, S = m + +!E * g, w = S - T * D, R = w - T * j, M = O;
              break;
            case "right":
              C = _ = f.coordinate, S = m + +E * g, w = S + T * D, R = w + T * j, M = O;
              break;
            default:
              w = S = f.coordinate, _ = h + +E * v, C = _ + T * D, M = C + T * j, R = O;
              break;
          }
          return {
            line: {
              x1: w,
              y1: C,
              x2: S,
              y2: _
            },
            tick: {
              x: R,
              y: M
            }
          };
        }
      },
      {
        key: "getTickTextAnchor",
        value: function() {
          var f = this.props, p = f.orientation, m = f.mirror, h;
          switch (p) {
            case "left":
              h = m ? "start" : "end";
              break;
            case "right":
              h = m ? "end" : "start";
              break;
            default:
              h = "middle";
              break;
          }
          return h;
        }
      },
      {
        key: "getTickVerticalAnchor",
        value: function() {
          var f = this.props, p = f.orientation, m = f.mirror, h = "end";
          switch (p) {
            case "left":
            case "right":
              h = "middle";
              break;
            case "top":
              h = m ? "start" : "end";
              break;
            default:
              h = m ? "end" : "start";
              break;
          }
          return h;
        }
      },
      {
        key: "renderAxisLine",
        value: function() {
          var f = this.props, p = f.x, m = f.y, h = f.width, g = f.height, v = f.orientation, A = f.mirror, b = f.axisLine, E = _objectSpread$4(_objectSpread$4(_objectSpread$4({}, filterProps(this.props, false)), filterProps(b, false)), {}, {
            fill: "none"
          });
          if (v === "top" || v === "bottom") {
            var j = +(v === "top" && !A || v === "bottom" && A);
            E = _objectSpread$4(_objectSpread$4({}, E), {}, {
              x1: p,
              y1: m + j * g,
              x2: p + h,
              y2: m + j * g
            });
          } else {
            var w = +(v === "left" && !A || v === "right" && A);
            E = _objectSpread$4(_objectSpread$4({}, E), {}, {
              x1: p + w * h,
              y1: m,
              x2: p + w * h,
              y2: m + g
            });
          }
          return React.createElement("line", _extends$6({}, E, {
            className: clsx$1("recharts-cartesian-axis-line", get(b, "className"))
          }));
        }
      },
      {
        key: "renderTicks",
        value: function(f, p, m) {
          var h = this, g = this.props, v = g.tickLine, A = g.stroke, b = g.tick, E = g.tickFormatter, j = g.unit, w = getTicks(_objectSpread$4(_objectSpread$4({}, this.props), {}, {
            ticks: f
          }), p, m), S = this.getTickTextAnchor(), C = this.getTickVerticalAnchor(), _ = filterProps(this.props, false), R = filterProps(b, false), M = _objectSpread$4(_objectSpread$4({}, _), {}, {
            fill: "none"
          }, filterProps(v, false)), T = w.map(function(D, O) {
            var q = h.getTickLineCoord(D), Y = q.line, te = q.tick, ne = _objectSpread$4(_objectSpread$4(_objectSpread$4(_objectSpread$4({
              textAnchor: S,
              verticalAnchor: C
            }, _), {}, {
              stroke: "none",
              fill: A
            }, R), te), {}, {
              index: O,
              payload: D,
              visibleTicksCount: w.length,
              tickFormatter: E
            });
            return React.createElement(Layer, _extends$6({
              className: "recharts-cartesian-axis-tick",
              key: "tick-".concat(D.value, "-").concat(D.coordinate, "-").concat(D.tickCoord)
            }, adaptEventsOfChild(h.props, D, O)), v && React.createElement("line", _extends$6({}, M, Y, {
              className: clsx$1("recharts-cartesian-axis-tick-line", get(v, "className"))
            })), b && u.renderTickItem(b, ne, "".concat(isFunction(E) ? E(D.value, O) : D.value).concat(j || "")));
          });
          return React.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, T);
        }
      },
      {
        key: "render",
        value: function() {
          var f = this, p = this.props, m = p.axisLine, h = p.width, g = p.height, v = p.ticksGenerator, A = p.className, b = p.hide;
          if (b) return null;
          var E = this.props, j = E.ticks, w = _objectWithoutProperties$3(E, _excluded3), S = j;
          return isFunction(v) && (S = j && j.length > 0 ? v(this.props) : v(w)), h <= 0 || g <= 0 || !S || !S.length ? null : React.createElement(Layer, {
            className: clsx$1("recharts-cartesian-axis", A),
            ref: function(_) {
              f.layerReference = _;
            }
          }, m && this.renderAxisLine(), this.renderTicks(S, this.state.fontSize, this.state.letterSpacing), Label.renderCallByParent(this.props));
        }
      }
    ], [
      {
        key: "renderTickItem",
        value: function(f, p, m) {
          var h, g = clsx$1(p.className, "recharts-cartesian-axis-tick-value");
          return React.isValidElement(f) ? h = React.cloneElement(f, _objectSpread$4(_objectSpread$4({}, p), {}, {
            className: g
          })) : isFunction(f) ? h = f(_objectSpread$4(_objectSpread$4({}, p), {}, {
            className: g
          })) : h = React.createElement(Text$8, _extends$6({}, p, {
            className: "recharts-cartesian-axis-tick-value"
          }), m), h;
        }
      }
    ]);
  })(reactExports.Component);
  _defineProperty$7(CartesianAxis, "displayName", "CartesianAxis");
  _defineProperty$7(CartesianAxis, "defaultProps", {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    viewBox: {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    },
    orientation: "bottom",
    ticks: [],
    stroke: "#666",
    tickLine: true,
    axisLine: true,
    tick: true,
    mirror: false,
    minTickGap: 5,
    tickSize: 6,
    tickMargin: 2,
    interval: "preserveEnd"
  });
  var _excluded$4 = [
    "x1",
    "y1",
    "x2",
    "y2",
    "key"
  ], _excluded2$2 = [
    "offset"
  ];
  function _typeof$6(i) {
    "@babel/helpers - typeof";
    return _typeof$6 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$6(i);
  }
  function ownKeys$3(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$3(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$3(Object(d), true).forEach(function(f) {
        _defineProperty$6(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$3(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$6(i, u, d) {
    return u = _toPropertyKey$6(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$6(i) {
    var u = _toPrimitive$6(i, "string");
    return _typeof$6(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$6(i, u) {
    if (_typeof$6(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$6(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function _extends$5() {
    return _extends$5 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$5.apply(this, arguments);
  }
  function _objectWithoutProperties$2(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$3(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$3(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  var Background = function i(u) {
    var d = u.fill;
    if (!d || d === "none") return null;
    var f = u.fillOpacity, p = u.x, m = u.y, h = u.width, g = u.height, v = u.ry;
    return React.createElement("rect", {
      x: p,
      y: m,
      ry: v,
      width: h,
      height: g,
      stroke: "none",
      fill: d,
      fillOpacity: f,
      className: "recharts-cartesian-grid-bg"
    });
  };
  function renderLineItem(i, u) {
    var d;
    if (React.isValidElement(i)) d = React.cloneElement(i, u);
    else if (isFunction(i)) d = i(u);
    else {
      var f = u.x1, p = u.y1, m = u.x2, h = u.y2, g = u.key, v = _objectWithoutProperties$2(u, _excluded$4), A = filterProps(v, false);
      A.offset;
      var b = _objectWithoutProperties$2(A, _excluded2$2);
      d = React.createElement("line", _extends$5({}, b, {
        x1: f,
        y1: p,
        x2: m,
        y2: h,
        fill: "none",
        key: g
      }));
    }
    return d;
  }
  function HorizontalGridLines(i) {
    var u = i.x, d = i.width, f = i.horizontal, p = f === void 0 ? true : f, m = i.horizontalPoints;
    if (!p || !m || !m.length) return null;
    var h = m.map(function(g, v) {
      var A = _objectSpread$3(_objectSpread$3({}, i), {}, {
        x1: u,
        y1: g,
        x2: u + d,
        y2: g,
        key: "line-".concat(v),
        index: v
      });
      return renderLineItem(p, A);
    });
    return React.createElement("g", {
      className: "recharts-cartesian-grid-horizontal"
    }, h);
  }
  function VerticalGridLines(i) {
    var u = i.y, d = i.height, f = i.vertical, p = f === void 0 ? true : f, m = i.verticalPoints;
    if (!p || !m || !m.length) return null;
    var h = m.map(function(g, v) {
      var A = _objectSpread$3(_objectSpread$3({}, i), {}, {
        x1: g,
        y1: u,
        x2: g,
        y2: u + d,
        key: "line-".concat(v),
        index: v
      });
      return renderLineItem(p, A);
    });
    return React.createElement("g", {
      className: "recharts-cartesian-grid-vertical"
    }, h);
  }
  function HorizontalStripes(i) {
    var u = i.horizontalFill, d = i.fillOpacity, f = i.x, p = i.y, m = i.width, h = i.height, g = i.horizontalPoints, v = i.horizontal, A = v === void 0 ? true : v;
    if (!A || !u || !u.length) return null;
    var b = g.map(function(j) {
      return Math.round(j + p - p);
    }).sort(function(j, w) {
      return j - w;
    });
    p !== b[0] && b.unshift(0);
    var E = b.map(function(j, w) {
      var S = !b[w + 1], C = S ? p + h - j : b[w + 1] - j;
      if (C <= 0) return null;
      var _ = w % u.length;
      return React.createElement("rect", {
        key: "react-".concat(w),
        y: j,
        x: f,
        height: C,
        width: m,
        stroke: "none",
        fill: u[_],
        fillOpacity: d,
        className: "recharts-cartesian-grid-bg"
      });
    });
    return React.createElement("g", {
      className: "recharts-cartesian-gridstripes-horizontal"
    }, E);
  }
  function VerticalStripes(i) {
    var u = i.vertical, d = u === void 0 ? true : u, f = i.verticalFill, p = i.fillOpacity, m = i.x, h = i.y, g = i.width, v = i.height, A = i.verticalPoints;
    if (!d || !f || !f.length) return null;
    var b = A.map(function(j) {
      return Math.round(j + m - m);
    }).sort(function(j, w) {
      return j - w;
    });
    m !== b[0] && b.unshift(0);
    var E = b.map(function(j, w) {
      var S = !b[w + 1], C = S ? m + g - j : b[w + 1] - j;
      if (C <= 0) return null;
      var _ = w % f.length;
      return React.createElement("rect", {
        key: "react-".concat(w),
        x: j,
        y: h,
        width: C,
        height: v,
        stroke: "none",
        fill: f[_],
        fillOpacity: p,
        className: "recharts-cartesian-grid-bg"
      });
    });
    return React.createElement("g", {
      className: "recharts-cartesian-gridstripes-vertical"
    }, E);
  }
  var defaultVerticalCoordinatesGenerator = function i(u, d) {
    var f = u.xAxis, p = u.width, m = u.height, h = u.offset;
    return getCoordinatesOfGrid(getTicks(_objectSpread$3(_objectSpread$3(_objectSpread$3({}, CartesianAxis.defaultProps), f), {}, {
      ticks: getTicksOfAxis(f, true),
      viewBox: {
        x: 0,
        y: 0,
        width: p,
        height: m
      }
    })), h.left, h.left + h.width, d);
  }, defaultHorizontalCoordinatesGenerator = function i(u, d) {
    var f = u.yAxis, p = u.width, m = u.height, h = u.offset;
    return getCoordinatesOfGrid(getTicks(_objectSpread$3(_objectSpread$3(_objectSpread$3({}, CartesianAxis.defaultProps), f), {}, {
      ticks: getTicksOfAxis(f, true),
      viewBox: {
        x: 0,
        y: 0,
        width: p,
        height: m
      }
    })), h.top, h.top + h.height, d);
  }, defaultProps = {
    horizontal: true,
    vertical: true,
    stroke: "#ccc",
    fill: "none",
    verticalFill: [],
    horizontalFill: []
  };
  function CartesianGrid(i) {
    var u, d, f, p, m, h, g = useChartWidth(), v = useChartHeight(), A = useOffset(), b = _objectSpread$3(_objectSpread$3({}, i), {}, {
      stroke: (u = i.stroke) !== null && u !== void 0 ? u : defaultProps.stroke,
      fill: (d = i.fill) !== null && d !== void 0 ? d : defaultProps.fill,
      horizontal: (f = i.horizontal) !== null && f !== void 0 ? f : defaultProps.horizontal,
      horizontalFill: (p = i.horizontalFill) !== null && p !== void 0 ? p : defaultProps.horizontalFill,
      vertical: (m = i.vertical) !== null && m !== void 0 ? m : defaultProps.vertical,
      verticalFill: (h = i.verticalFill) !== null && h !== void 0 ? h : defaultProps.verticalFill,
      x: isNumber(i.x) ? i.x : A.left,
      y: isNumber(i.y) ? i.y : A.top,
      width: isNumber(i.width) ? i.width : A.width,
      height: isNumber(i.height) ? i.height : A.height
    }), E = b.x, j = b.y, w = b.width, S = b.height, C = b.syncWithTicks, _ = b.horizontalValues, R = b.verticalValues, M = useArbitraryXAxis(), T = useYAxisWithFiniteDomainOrRandom();
    if (!isNumber(w) || w <= 0 || !isNumber(S) || S <= 0 || !isNumber(E) || E !== +E || !isNumber(j) || j !== +j) return null;
    var D = b.verticalCoordinatesGenerator || defaultVerticalCoordinatesGenerator, O = b.horizontalCoordinatesGenerator || defaultHorizontalCoordinatesGenerator, q = b.horizontalPoints, Y = b.verticalPoints;
    if ((!q || !q.length) && isFunction(O)) {
      var te = _ && _.length, ne = O({
        yAxis: T ? _objectSpread$3(_objectSpread$3({}, T), {}, {
          ticks: te ? _ : T.ticks
        }) : void 0,
        width: g,
        height: v,
        offset: A
      }, te ? true : C);
      warn(Array.isArray(ne), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(_typeof$6(ne), "]")), Array.isArray(ne) && (q = ne);
    }
    if ((!Y || !Y.length) && isFunction(D)) {
      var le = R && R.length, ce = D({
        xAxis: M ? _objectSpread$3(_objectSpread$3({}, M), {}, {
          ticks: le ? R : M.ticks
        }) : void 0,
        width: g,
        height: v,
        offset: A
      }, le ? true : C);
      warn(Array.isArray(ce), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(_typeof$6(ce), "]")), Array.isArray(ce) && (Y = ce);
    }
    return React.createElement("g", {
      className: "recharts-cartesian-grid"
    }, React.createElement(Background, {
      fill: b.fill,
      fillOpacity: b.fillOpacity,
      x: b.x,
      y: b.y,
      width: b.width,
      height: b.height,
      ry: b.ry
    }), React.createElement(HorizontalGridLines, _extends$5({}, b, {
      offset: A,
      horizontalPoints: q,
      xAxis: M,
      yAxis: T
    })), React.createElement(VerticalGridLines, _extends$5({}, b, {
      offset: A,
      verticalPoints: Y,
      xAxis: M,
      yAxis: T
    })), React.createElement(HorizontalStripes, _extends$5({}, b, {
      horizontalPoints: q
    })), React.createElement(VerticalStripes, _extends$5({}, b, {
      verticalPoints: Y
    })));
  }
  CartesianGrid.displayName = "CartesianGrid";
  var _excluded$3 = [
    "layout",
    "type",
    "stroke",
    "connectNulls",
    "isRange",
    "ref"
  ], _excluded2$1 = [
    "key"
  ], _Area;
  function _typeof$5(i) {
    "@babel/helpers - typeof";
    return _typeof$5 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$5(i);
  }
  function _objectWithoutProperties$1(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$2(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$2(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function _extends$4() {
    return _extends$4 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$4.apply(this, arguments);
  }
  function ownKeys$2(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$2(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$2(Object(d), true).forEach(function(f) {
        _defineProperty$5(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$2(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _classCallCheck$4(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$4(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$5(f.key), f);
    }
  }
  function _createClass$4(i, u, d) {
    return u && _defineProperties$4(i.prototype, u), d && _defineProperties$4(i, d), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$3(i, u, d) {
    return u = _getPrototypeOf$3(u), _possibleConstructorReturn$3(i, _isNativeReflectConstruct$3() ? Reflect.construct(u, d || [], _getPrototypeOf$3(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$3(i, u) {
    if (u && (_typeof$5(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$3(i);
  }
  function _assertThisInitialized$3(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$3() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$3 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$3(i) {
    return _getPrototypeOf$3 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$3(i);
  }
  function _inherits$3(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$4(i, u);
  }
  function _setPrototypeOf$4(i, u) {
    return _setPrototypeOf$4 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$4(i, u);
  }
  function _defineProperty$5(i, u, d) {
    return u = _toPropertyKey$5(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$5(i) {
    var u = _toPrimitive$5(i, "string");
    return _typeof$5(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$5(i, u) {
    if (_typeof$5(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$5(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var Area = (function(i) {
    function u() {
      var d;
      _classCallCheck$4(this, u);
      for (var f = arguments.length, p = new Array(f), m = 0; m < f; m++) p[m] = arguments[m];
      return d = _callSuper$3(this, u, [].concat(p)), _defineProperty$5(d, "state", {
        isAnimationFinished: true
      }), _defineProperty$5(d, "id", uniqueId("recharts-area-")), _defineProperty$5(d, "handleAnimationEnd", function() {
        var h = d.props.onAnimationEnd;
        d.setState({
          isAnimationFinished: true
        }), isFunction(h) && h();
      }), _defineProperty$5(d, "handleAnimationStart", function() {
        var h = d.props.onAnimationStart;
        d.setState({
          isAnimationFinished: false
        }), isFunction(h) && h();
      }), d;
    }
    return _inherits$3(u, i), _createClass$4(u, [
      {
        key: "renderDots",
        value: function(f, p, m) {
          var h = this.props.isAnimationActive, g = this.state.isAnimationFinished;
          if (h && !g) return null;
          var v = this.props, A = v.dot, b = v.points, E = v.dataKey, j = filterProps(this.props, false), w = filterProps(A, true), S = b.map(function(_, R) {
            var M = _objectSpread$2(_objectSpread$2(_objectSpread$2({
              key: "dot-".concat(R),
              r: 3
            }, j), w), {}, {
              index: R,
              cx: _.x,
              cy: _.y,
              dataKey: E,
              value: _.value,
              payload: _.payload,
              points: b
            });
            return u.renderDotItem(A, M);
          }), C = {
            clipPath: f ? "url(#clipPath-".concat(p ? "" : "dots-").concat(m, ")") : null
          };
          return React.createElement(Layer, _extends$4({
            className: "recharts-area-dots"
          }, C), S);
        }
      },
      {
        key: "renderHorizontalRect",
        value: function(f) {
          var p = this.props, m = p.baseLine, h = p.points, g = p.strokeWidth, v = h[0].x, A = h[h.length - 1].x, b = f * Math.abs(v - A), E = max(h.map(function(j) {
            return j.y || 0;
          }));
          return isNumber(m) && typeof m == "number" ? E = Math.max(m, E) : m && Array.isArray(m) && m.length && (E = Math.max(max(m.map(function(j) {
            return j.y || 0;
          })), E)), isNumber(E) ? React.createElement("rect", {
            x: v < A ? v : v - b,
            y: 0,
            width: b,
            height: Math.floor(E + (g ? parseInt("".concat(g), 10) : 1))
          }) : null;
        }
      },
      {
        key: "renderVerticalRect",
        value: function(f) {
          var p = this.props, m = p.baseLine, h = p.points, g = p.strokeWidth, v = h[0].y, A = h[h.length - 1].y, b = f * Math.abs(v - A), E = max(h.map(function(j) {
            return j.x || 0;
          }));
          return isNumber(m) && typeof m == "number" ? E = Math.max(m, E) : m && Array.isArray(m) && m.length && (E = Math.max(max(m.map(function(j) {
            return j.x || 0;
          })), E)), isNumber(E) ? React.createElement("rect", {
            x: 0,
            y: v < A ? v : v - b,
            width: E + (g ? parseInt("".concat(g), 10) : 1),
            height: Math.floor(b)
          }) : null;
        }
      },
      {
        key: "renderClipRect",
        value: function(f) {
          var p = this.props.layout;
          return p === "vertical" ? this.renderVerticalRect(f) : this.renderHorizontalRect(f);
        }
      },
      {
        key: "renderAreaStatically",
        value: function(f, p, m, h) {
          var g = this.props, v = g.layout, A = g.type, b = g.stroke, E = g.connectNulls, j = g.isRange;
          g.ref;
          var w = _objectWithoutProperties$1(g, _excluded$3);
          return React.createElement(Layer, {
            clipPath: m ? "url(#clipPath-".concat(h, ")") : null
          }, React.createElement(Curve, _extends$4({}, filterProps(w, true), {
            points: f,
            connectNulls: E,
            type: A,
            baseLine: p,
            layout: v,
            stroke: "none",
            className: "recharts-area-area"
          })), b !== "none" && React.createElement(Curve, _extends$4({}, filterProps(this.props, false), {
            className: "recharts-area-curve",
            layout: v,
            type: A,
            connectNulls: E,
            fill: "none",
            points: f
          })), b !== "none" && j && React.createElement(Curve, _extends$4({}, filterProps(this.props, false), {
            className: "recharts-area-curve",
            layout: v,
            type: A,
            connectNulls: E,
            fill: "none",
            points: p
          })));
        }
      },
      {
        key: "renderAreaWithAnimation",
        value: function(f, p) {
          var m = this, h = this.props, g = h.points, v = h.baseLine, A = h.isAnimationActive, b = h.animationBegin, E = h.animationDuration, j = h.animationEasing, w = h.animationId, S = this.state, C = S.prevPoints, _ = S.prevBaseLine;
          return React.createElement(Animate, {
            begin: b,
            duration: E,
            isActive: A,
            easing: j,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(w),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, function(R) {
            var M = R.t;
            if (C) {
              var T = C.length / g.length, D = g.map(function(te, ne) {
                var le = Math.floor(ne * T);
                if (C[le]) {
                  var ce = C[le], fe = interpolateNumber$2(ce.x, te.x), ue = interpolateNumber$2(ce.y, te.y);
                  return _objectSpread$2(_objectSpread$2({}, te), {}, {
                    x: fe(M),
                    y: ue(M)
                  });
                }
                return te;
              }), O;
              if (isNumber(v) && typeof v == "number") {
                var q = interpolateNumber$2(_, v);
                O = q(M);
              } else if (isNil(v) || isNan(v)) {
                var Y = interpolateNumber$2(_, 0);
                O = Y(M);
              } else O = v.map(function(te, ne) {
                var le = Math.floor(ne * T);
                if (_[le]) {
                  var ce = _[le], fe = interpolateNumber$2(ce.x, te.x), ue = interpolateNumber$2(ce.y, te.y);
                  return _objectSpread$2(_objectSpread$2({}, te), {}, {
                    x: fe(M),
                    y: ue(M)
                  });
                }
                return te;
              });
              return m.renderAreaStatically(D, O, f, p);
            }
            return React.createElement(Layer, null, React.createElement("defs", null, React.createElement("clipPath", {
              id: "animationClipPath-".concat(p)
            }, m.renderClipRect(M))), React.createElement(Layer, {
              clipPath: "url(#animationClipPath-".concat(p, ")")
            }, m.renderAreaStatically(g, v, f, p)));
          });
        }
      },
      {
        key: "renderArea",
        value: function(f, p) {
          var m = this.props, h = m.points, g = m.baseLine, v = m.isAnimationActive, A = this.state, b = A.prevPoints, E = A.prevBaseLine, j = A.totalLength;
          return v && h && h.length && (!b && j > 0 || !isEqual(b, h) || !isEqual(E, g)) ? this.renderAreaWithAnimation(f, p) : this.renderAreaStatically(h, g, f, p);
        }
      },
      {
        key: "render",
        value: function() {
          var f, p = this.props, m = p.hide, h = p.dot, g = p.points, v = p.className, A = p.top, b = p.left, E = p.xAxis, j = p.yAxis, w = p.width, S = p.height, C = p.isAnimationActive, _ = p.id;
          if (m || !g || !g.length) return null;
          var R = this.state.isAnimationFinished, M = g.length === 1, T = clsx$1("recharts-area", v), D = E && E.allowDataOverflow, O = j && j.allowDataOverflow, q = D || O, Y = isNil(_) ? this.id : _, te = (f = filterProps(h, false)) !== null && f !== void 0 ? f : {
            r: 3,
            strokeWidth: 2
          }, ne = te.r, le = ne === void 0 ? 3 : ne, ce = te.strokeWidth, fe = ce === void 0 ? 2 : ce, ue = hasClipDot(h) ? h : {}, ge = ue.clipDot, me = ge === void 0 ? true : ge, se = le * 2 + fe;
          return React.createElement(Layer, {
            className: T
          }, D || O ? React.createElement("defs", null, React.createElement("clipPath", {
            id: "clipPath-".concat(Y)
          }, React.createElement("rect", {
            x: D ? b : b - w / 2,
            y: O ? A : A - S / 2,
            width: D ? w : w * 2,
            height: O ? S : S * 2
          })), !me && React.createElement("clipPath", {
            id: "clipPath-dots-".concat(Y)
          }, React.createElement("rect", {
            x: b - se / 2,
            y: A - se / 2,
            width: w + se,
            height: S + se
          }))) : null, M ? null : this.renderArea(q, Y), (h || M) && this.renderDots(q, me, Y), (!C || R) && LabelList.renderCallByParent(this.props, g));
        }
      }
    ], [
      {
        key: "getDerivedStateFromProps",
        value: function(f, p) {
          return f.animationId !== p.prevAnimationId ? {
            prevAnimationId: f.animationId,
            curPoints: f.points,
            curBaseLine: f.baseLine,
            prevPoints: p.curPoints,
            prevBaseLine: p.curBaseLine
          } : f.points !== p.curPoints || f.baseLine !== p.curBaseLine ? {
            curPoints: f.points,
            curBaseLine: f.baseLine
          } : null;
        }
      }
    ]);
  })(reactExports.PureComponent);
  _Area = Area;
  _defineProperty$5(Area, "displayName", "Area");
  _defineProperty$5(Area, "defaultProps", {
    stroke: "#3182bd",
    fill: "#3182bd",
    fillOpacity: 0.6,
    xAxisId: 0,
    yAxisId: 0,
    legendType: "line",
    connectNulls: false,
    points: [],
    dot: false,
    activeDot: true,
    hide: false,
    isAnimationActive: !Global.isSsr,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease"
  });
  _defineProperty$5(Area, "getBaseValue", function(i, u, d, f) {
    var p = i.layout, m = i.baseValue, h = u.props.baseValue, g = h ?? m;
    if (isNumber(g) && typeof g == "number") return g;
    var v = p === "horizontal" ? f : d, A = v.scale.domain();
    if (v.type === "number") {
      var b = Math.max(A[0], A[1]), E = Math.min(A[0], A[1]);
      return g === "dataMin" ? E : g === "dataMax" || b < 0 ? b : Math.max(Math.min(A[0], A[1]), 0);
    }
    return g === "dataMin" ? A[0] : g === "dataMax" ? A[1] : A[0];
  });
  _defineProperty$5(Area, "getComposedData", function(i) {
    var u = i.props, d = i.item, f = i.xAxis, p = i.yAxis, m = i.xAxisTicks, h = i.yAxisTicks, g = i.bandSize, v = i.dataKey, A = i.stackedData, b = i.dataStartIndex, E = i.displayedData, j = i.offset, w = u.layout, S = A && A.length, C = _Area.getBaseValue(u, d, f, p), _ = w === "horizontal", R = false, M = E.map(function(D, O) {
      var q;
      S ? q = A[b + O] : (q = getValueByDataKey(D, v), Array.isArray(q) ? R = true : q = [
        C,
        q
      ]);
      var Y = q[1] == null || S && getValueByDataKey(D, v) == null;
      return _ ? {
        x: getCateCoordinateOfLine({
          axis: f,
          ticks: m,
          bandSize: g,
          entry: D,
          index: O
        }),
        y: Y ? null : p.scale(q[1]),
        value: q,
        payload: D
      } : {
        x: Y ? null : f.scale(q[1]),
        y: getCateCoordinateOfLine({
          axis: p,
          ticks: h,
          bandSize: g,
          entry: D,
          index: O
        }),
        value: q,
        payload: D
      };
    }), T;
    return S || R ? T = M.map(function(D) {
      var O = Array.isArray(D.value) ? D.value[0] : null;
      return _ ? {
        x: D.x,
        y: O != null && D.y != null ? p.scale(O) : null
      } : {
        x: O != null ? f.scale(O) : null,
        y: D.y
      };
    }) : T = _ ? p.scale(C) : f.scale(C), _objectSpread$2({
      points: M,
      baseLine: T,
      layout: w,
      isRange: R
    }, j);
  });
  _defineProperty$5(Area, "renderDotItem", function(i, u) {
    var d;
    if (React.isValidElement(i)) d = React.cloneElement(i, u);
    else if (isFunction(i)) d = i(u);
    else {
      var f = clsx$1("recharts-area-dot", typeof i != "boolean" ? i.className : ""), p = u.key, m = _objectWithoutProperties$1(u, _excluded2$1);
      d = React.createElement(Dot, _extends$4({}, m, {
        key: p,
        className: f
      }));
    }
    return d;
  });
  function _typeof$4(i) {
    "@babel/helpers - typeof";
    return _typeof$4 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$4(i);
  }
  function _classCallCheck$3(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$3(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$4(f.key), f);
    }
  }
  function _createClass$3(i, u, d) {
    return u && _defineProperties$3(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$2(i, u, d) {
    return u = _getPrototypeOf$2(u), _possibleConstructorReturn$2(i, _isNativeReflectConstruct$2() ? Reflect.construct(u, d || [], _getPrototypeOf$2(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$2(i, u) {
    if (u && (_typeof$4(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$2(i);
  }
  function _assertThisInitialized$2(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$2() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$2 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$2(i) {
    return _getPrototypeOf$2 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$2(i);
  }
  function _inherits$2(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$3(i, u);
  }
  function _setPrototypeOf$3(i, u) {
    return _setPrototypeOf$3 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$3(i, u);
  }
  function _defineProperty$4(i, u, d) {
    return u = _toPropertyKey$4(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$4(i) {
    var u = _toPrimitive$4(i, "string");
    return _typeof$4(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$4(i, u) {
    if (_typeof$4(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$4(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  function _extends$3() {
    return _extends$3 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$3.apply(this, arguments);
  }
  function XAxisImpl(i) {
    var u = i.xAxisId, d = useChartWidth(), f = useChartHeight(), p = useXAxisOrThrow(u);
    return p == null ? null : reactExports.createElement(CartesianAxis, _extends$3({}, p, {
      className: clsx$1("recharts-".concat(p.axisType, " ").concat(p.axisType), p.className),
      viewBox: {
        x: 0,
        y: 0,
        width: d,
        height: f
      },
      ticksGenerator: function(h) {
        return getTicksOfAxis(h, true);
      }
    }));
  }
  var XAxis = (function(i) {
    function u() {
      return _classCallCheck$3(this, u), _callSuper$2(this, u, arguments);
    }
    return _inherits$2(u, i), _createClass$3(u, [
      {
        key: "render",
        value: function() {
          return reactExports.createElement(XAxisImpl, this.props);
        }
      }
    ]);
  })(reactExports.Component);
  _defineProperty$4(XAxis, "displayName", "XAxis");
  _defineProperty$4(XAxis, "defaultProps", {
    allowDecimals: true,
    hide: false,
    orientation: "bottom",
    width: 0,
    height: 30,
    mirror: false,
    xAxisId: 0,
    tickCount: 5,
    type: "category",
    padding: {
      left: 0,
      right: 0
    },
    allowDataOverflow: false,
    scale: "auto",
    reversed: false,
    allowDuplicatedCategory: true
  });
  function _typeof$3(i) {
    "@babel/helpers - typeof";
    return _typeof$3 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$3(i);
  }
  function _classCallCheck$2(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$2(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$3(f.key), f);
    }
  }
  function _createClass$2(i, u, d) {
    return u && _defineProperties$2(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper$1(i, u, d) {
    return u = _getPrototypeOf$1(u), _possibleConstructorReturn$1(i, _isNativeReflectConstruct$1() ? Reflect.construct(u, d || [], _getPrototypeOf$1(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn$1(i, u) {
    if (u && (_typeof$3(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized$1(i);
  }
  function _assertThisInitialized$1(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct$1() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct$1 = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf$1(i) {
    return _getPrototypeOf$1 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf$1(i);
  }
  function _inherits$1(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$2(i, u);
  }
  function _setPrototypeOf$2(i, u) {
    return _setPrototypeOf$2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$2(i, u);
  }
  function _defineProperty$3(i, u, d) {
    return u = _toPropertyKey$3(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$3(i) {
    var u = _toPrimitive$3(i, "string");
    return _typeof$3(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$3(i, u) {
    if (_typeof$3(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$3(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  function _extends$2() {
    return _extends$2 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$2.apply(this, arguments);
  }
  var YAxisImpl = function i(u) {
    var d = u.yAxisId, f = useChartWidth(), p = useChartHeight(), m = useYAxisOrThrow(d);
    return m == null ? null : reactExports.createElement(CartesianAxis, _extends$2({}, m, {
      className: clsx$1("recharts-".concat(m.axisType, " ").concat(m.axisType), m.className),
      viewBox: {
        x: 0,
        y: 0,
        width: f,
        height: p
      },
      ticksGenerator: function(g) {
        return getTicksOfAxis(g, true);
      }
    }));
  }, YAxis = (function(i) {
    function u() {
      return _classCallCheck$2(this, u), _callSuper$1(this, u, arguments);
    }
    return _inherits$1(u, i), _createClass$2(u, [
      {
        key: "render",
        value: function() {
          return reactExports.createElement(YAxisImpl, this.props);
        }
      }
    ]);
  })(reactExports.Component);
  _defineProperty$3(YAxis, "displayName", "YAxis");
  _defineProperty$3(YAxis, "defaultProps", {
    allowDuplicatedCategory: true,
    allowDecimals: true,
    hide: false,
    orientation: "left",
    width: 60,
    height: 0,
    mirror: false,
    yAxisId: 0,
    tickCount: 5,
    type: "number",
    padding: {
      top: 0,
      bottom: 0
    },
    allowDataOverflow: false,
    scale: "auto",
    reversed: false
  });
  function _toConsumableArray$1(i) {
    return _arrayWithoutHoles$1(i) || _iterableToArray$1(i) || _unsupportedIterableToArray$2(i) || _nonIterableSpread$1();
  }
  function _nonIterableSpread$1() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$2(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$2(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$2(i, u);
    }
  }
  function _iterableToArray$1(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles$1(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$2(i);
  }
  function _arrayLikeToArray$2(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  var detectReferenceElementsDomain = function i(u, d, f, p, m) {
    var h = findAllByType(u, ReferenceLine), g = findAllByType(u, ReferenceDot), v = [].concat(_toConsumableArray$1(h), _toConsumableArray$1(g)), A = findAllByType(u, ReferenceArea), b = "".concat(p, "Id"), E = p[0], j = d;
    if (v.length && (j = v.reduce(function(C, _) {
      if (_.props[b] === f && ifOverflowMatches(_.props, "extendDomain") && isNumber(_.props[E])) {
        var R = _.props[E];
        return [
          Math.min(C[0], R),
          Math.max(C[1], R)
        ];
      }
      return C;
    }, j)), A.length) {
      var w = "".concat(E, "1"), S = "".concat(E, "2");
      j = A.reduce(function(C, _) {
        if (_.props[b] === f && ifOverflowMatches(_.props, "extendDomain") && isNumber(_.props[w]) && isNumber(_.props[S])) {
          var R = _.props[w], M = _.props[S];
          return [
            Math.min(C[0], R, M),
            Math.max(C[1], R, M)
          ];
        }
        return C;
      }, j);
    }
    return m && m.length && (j = m.reduce(function(C, _) {
      return isNumber(_) ? [
        Math.min(C[0], _),
        Math.max(C[1], _)
      ] : C;
    }, j)), j;
  }, eventemitter3 = {
    exports: {}
  }, hasRequiredEventemitter3;
  function requireEventemitter3() {
    return hasRequiredEventemitter3 || (hasRequiredEventemitter3 = 1, (function(i) {
      var u = Object.prototype.hasOwnProperty, d = "~";
      function f() {
      }
      Object.create && (f.prototype = /* @__PURE__ */ Object.create(null), new f().__proto__ || (d = false));
      function p(v, A, b) {
        this.fn = v, this.context = A, this.once = b || false;
      }
      function m(v, A, b, E, j) {
        if (typeof b != "function") throw new TypeError("The listener must be a function");
        var w = new p(b, E || v, j), S = d ? d + A : A;
        return v._events[S] ? v._events[S].fn ? v._events[S] = [
          v._events[S],
          w
        ] : v._events[S].push(w) : (v._events[S] = w, v._eventsCount++), v;
      }
      function h(v, A) {
        --v._eventsCount === 0 ? v._events = new f() : delete v._events[A];
      }
      function g() {
        this._events = new f(), this._eventsCount = 0;
      }
      g.prototype.eventNames = function() {
        var A = [], b, E;
        if (this._eventsCount === 0) return A;
        for (E in b = this._events) u.call(b, E) && A.push(d ? E.slice(1) : E);
        return Object.getOwnPropertySymbols ? A.concat(Object.getOwnPropertySymbols(b)) : A;
      }, g.prototype.listeners = function(A) {
        var b = d ? d + A : A, E = this._events[b];
        if (!E) return [];
        if (E.fn) return [
          E.fn
        ];
        for (var j = 0, w = E.length, S = new Array(w); j < w; j++) S[j] = E[j].fn;
        return S;
      }, g.prototype.listenerCount = function(A) {
        var b = d ? d + A : A, E = this._events[b];
        return E ? E.fn ? 1 : E.length : 0;
      }, g.prototype.emit = function(A, b, E, j, w, S) {
        var C = d ? d + A : A;
        if (!this._events[C]) return false;
        var _ = this._events[C], R = arguments.length, M, T;
        if (_.fn) {
          switch (_.once && this.removeListener(A, _.fn, void 0, true), R) {
            case 1:
              return _.fn.call(_.context), true;
            case 2:
              return _.fn.call(_.context, b), true;
            case 3:
              return _.fn.call(_.context, b, E), true;
            case 4:
              return _.fn.call(_.context, b, E, j), true;
            case 5:
              return _.fn.call(_.context, b, E, j, w), true;
            case 6:
              return _.fn.call(_.context, b, E, j, w, S), true;
          }
          for (T = 1, M = new Array(R - 1); T < R; T++) M[T - 1] = arguments[T];
          _.fn.apply(_.context, M);
        } else {
          var D = _.length, O;
          for (T = 0; T < D; T++) switch (_[T].once && this.removeListener(A, _[T].fn, void 0, true), R) {
            case 1:
              _[T].fn.call(_[T].context);
              break;
            case 2:
              _[T].fn.call(_[T].context, b);
              break;
            case 3:
              _[T].fn.call(_[T].context, b, E);
              break;
            case 4:
              _[T].fn.call(_[T].context, b, E, j);
              break;
            default:
              if (!M) for (O = 1, M = new Array(R - 1); O < R; O++) M[O - 1] = arguments[O];
              _[T].fn.apply(_[T].context, M);
          }
        }
        return true;
      }, g.prototype.on = function(A, b, E) {
        return m(this, A, b, E, false);
      }, g.prototype.once = function(A, b, E) {
        return m(this, A, b, E, true);
      }, g.prototype.removeListener = function(A, b, E, j) {
        var w = d ? d + A : A;
        if (!this._events[w]) return this;
        if (!b) return h(this, w), this;
        var S = this._events[w];
        if (S.fn) S.fn === b && (!j || S.once) && (!E || S.context === E) && h(this, w);
        else {
          for (var C = 0, _ = [], R = S.length; C < R; C++) (S[C].fn !== b || j && !S[C].once || E && S[C].context !== E) && _.push(S[C]);
          _.length ? this._events[w] = _.length === 1 ? _[0] : _ : h(this, w);
        }
        return this;
      }, g.prototype.removeAllListeners = function(A) {
        var b;
        return A ? (b = d ? d + A : A, this._events[b] && h(this, b)) : (this._events = new f(), this._eventsCount = 0), this;
      }, g.prototype.off = g.prototype.removeListener, g.prototype.addListener = g.prototype.on, g.prefixed = d, g.EventEmitter = g, i.exports = g;
    })(eventemitter3)), eventemitter3.exports;
  }
  var eventemitter3Exports = requireEventemitter3();
  const EventEmitter = getDefaultExportFromCjs(eventemitter3Exports);
  var eventCenter = new EventEmitter(), SYNC_EVENT = "recharts.syncMouseEvents";
  function _typeof$2(i) {
    "@babel/helpers - typeof";
    return _typeof$2 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$2(i);
  }
  function _classCallCheck$1(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties$1(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey$2(f.key), f);
    }
  }
  function _createClass$1(i, u, d) {
    return u && _defineProperties$1(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _defineProperty$2(i, u, d) {
    return u = _toPropertyKey$2(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$2(i) {
    var u = _toPrimitive$2(i, "string");
    return _typeof$2(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$2(i, u) {
    if (_typeof$2(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$2(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(i);
  }
  var AccessibilityManager = (function() {
    function i() {
      _classCallCheck$1(this, i), _defineProperty$2(this, "activeIndex", 0), _defineProperty$2(this, "coordinateList", []), _defineProperty$2(this, "layout", "horizontal");
    }
    return _createClass$1(i, [
      {
        key: "setDetails",
        value: function(d) {
          var f, p = d.coordinateList, m = p === void 0 ? null : p, h = d.container, g = h === void 0 ? null : h, v = d.layout, A = v === void 0 ? null : v, b = d.offset, E = b === void 0 ? null : b, j = d.mouseHandlerCallback, w = j === void 0 ? null : j;
          this.coordinateList = (f = m ?? this.coordinateList) !== null && f !== void 0 ? f : [], this.container = g ?? this.container, this.layout = A ?? this.layout, this.offset = E ?? this.offset, this.mouseHandlerCallback = w ?? this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1);
        }
      },
      {
        key: "focus",
        value: function() {
          this.spoofMouse();
        }
      },
      {
        key: "keyboardEvent",
        value: function(d) {
          if (this.coordinateList.length !== 0) switch (d.key) {
            case "ArrowRight": {
              if (this.layout !== "horizontal") return;
              this.activeIndex = Math.min(this.activeIndex + 1, this.coordinateList.length - 1), this.spoofMouse();
              break;
            }
            case "ArrowLeft": {
              if (this.layout !== "horizontal") return;
              this.activeIndex = Math.max(this.activeIndex - 1, 0), this.spoofMouse();
              break;
            }
          }
        }
      },
      {
        key: "setIndex",
        value: function(d) {
          this.activeIndex = d;
        }
      },
      {
        key: "spoofMouse",
        value: function() {
          var d, f;
          if (this.layout === "horizontal" && this.coordinateList.length !== 0) {
            var p = this.container.getBoundingClientRect(), m = p.x, h = p.y, g = p.height, v = this.coordinateList[this.activeIndex].coordinate, A = ((d = window) === null || d === void 0 ? void 0 : d.scrollX) || 0, b = ((f = window) === null || f === void 0 ? void 0 : f.scrollY) || 0, E = m + v + A, j = h + this.offset.top + g / 2 + b;
            this.mouseHandlerCallback({
              pageX: E,
              pageY: j
            });
          }
        }
      }
    ]);
  })();
  function isDomainSpecifiedByUser(i, u, d) {
    if (d === "number" && u === true && Array.isArray(i)) {
      var f = i == null ? void 0 : i[0], p = i == null ? void 0 : i[1];
      if (f && p && isNumber(f) && isNumber(p)) return true;
    }
    return false;
  }
  function getCursorRectangle(i, u, d, f) {
    var p = f / 2;
    return {
      stroke: "none",
      fill: "#ccc",
      x: i === "horizontal" ? u.x - p : d.left + 0.5,
      y: i === "horizontal" ? d.top + 0.5 : u.y - p,
      width: i === "horizontal" ? f : d.width - 1,
      height: i === "horizontal" ? d.height - 1 : f
    };
  }
  function getRadialCursorPoints(i) {
    var u = i.cx, d = i.cy, f = i.radius, p = i.startAngle, m = i.endAngle, h = polarToCartesian(u, d, f, p), g = polarToCartesian(u, d, f, m);
    return {
      points: [
        h,
        g
      ],
      cx: u,
      cy: d,
      radius: f,
      startAngle: p,
      endAngle: m
    };
  }
  function getCursorPoints(i, u, d) {
    var f, p, m, h;
    if (i === "horizontal") f = u.x, m = f, p = d.top, h = d.top + d.height;
    else if (i === "vertical") p = u.y, h = p, f = d.left, m = d.left + d.width;
    else if (u.cx != null && u.cy != null) if (i === "centric") {
      var g = u.cx, v = u.cy, A = u.innerRadius, b = u.outerRadius, E = u.angle, j = polarToCartesian(g, v, A, E), w = polarToCartesian(g, v, b, E);
      f = j.x, p = j.y, m = w.x, h = w.y;
    } else return getRadialCursorPoints(u);
    return [
      {
        x: f,
        y: p
      },
      {
        x: m,
        y: h
      }
    ];
  }
  function _typeof$1(i) {
    "@babel/helpers - typeof";
    return _typeof$1 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof$1(i);
  }
  function ownKeys$1(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread$1(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys$1(Object(d), true).forEach(function(f) {
        _defineProperty$1(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys$1(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty$1(i, u, d) {
    return u = _toPropertyKey$1(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey$1(i) {
    var u = _toPrimitive$1(i, "string");
    return _typeof$1(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive$1(i, u) {
    if (_typeof$1(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof$1(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  function Cursor(i) {
    var u, d, f = i.element, p = i.tooltipEventType, m = i.isActive, h = i.activeCoordinate, g = i.activePayload, v = i.offset, A = i.activeTooltipIndex, b = i.tooltipAxisBandSize, E = i.layout, j = i.chartName, w = (u = f.props.cursor) !== null && u !== void 0 ? u : (d = f.type.defaultProps) === null || d === void 0 ? void 0 : d.cursor;
    if (!f || !w || !m || !h || j !== "ScatterChart" && p !== "axis") return null;
    var S, C = Curve;
    if (j === "ScatterChart") S = h, C = Cross;
    else if (j === "BarChart") S = getCursorRectangle(E, h, v, b), C = Rectangle;
    else if (E === "radial") {
      var _ = getRadialCursorPoints(h), R = _.cx, M = _.cy, T = _.radius, D = _.startAngle, O = _.endAngle;
      S = {
        cx: R,
        cy: M,
        startAngle: D,
        endAngle: O,
        innerRadius: T,
        outerRadius: T
      }, C = Sector;
    } else S = {
      points: getCursorPoints(E, h, v)
    }, C = Curve;
    var q = _objectSpread$1(_objectSpread$1(_objectSpread$1(_objectSpread$1({
      stroke: "#ccc",
      pointerEvents: "none"
    }, v), S), filterProps(w, false)), {}, {
      payload: g,
      payloadIndex: A,
      className: clsx$1("recharts-tooltip-cursor", w.className)
    });
    return reactExports.isValidElement(w) ? reactExports.cloneElement(w, q) : reactExports.createElement(C, q);
  }
  var _excluded$2 = [
    "item"
  ], _excluded2 = [
    "children",
    "className",
    "width",
    "height",
    "style",
    "compact",
    "title",
    "desc"
  ];
  function _typeof(i) {
    "@babel/helpers - typeof";
    return _typeof = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(u) {
      return typeof u;
    } : function(u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, _typeof(i);
  }
  function _extends$1() {
    return _extends$1 = Object.assign ? Object.assign.bind() : function(i) {
      for (var u = 1; u < arguments.length; u++) {
        var d = arguments[u];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (i[f] = d[f]);
      }
      return i;
    }, _extends$1.apply(this, arguments);
  }
  function _slicedToArray(i, u) {
    return _arrayWithHoles(i) || _iterableToArrayLimit(i, u) || _unsupportedIterableToArray$1(i, u) || _nonIterableRest();
  }
  function _nonIterableRest() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _iterableToArrayLimit(i, u) {
    var d = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
    if (d != null) {
      var f, p, m, h, g = [], v = true, A = false;
      try {
        if (m = (d = d.call(i)).next, u !== 0) for (; !(v = (f = m.call(d)).done) && (g.push(f.value), g.length !== u); v = true) ;
      } catch (b) {
        A = true, p = b;
      } finally {
        try {
          if (!v && d.return != null && (h = d.return(), Object(h) !== h)) return;
        } finally {
          if (A) throw p;
        }
      }
      return g;
    }
  }
  function _arrayWithHoles(i) {
    if (Array.isArray(i)) return i;
  }
  function _objectWithoutProperties(i, u) {
    if (i == null) return {};
    var d = _objectWithoutPropertiesLoose$1(i, u), f, p;
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(i);
      for (p = 0; p < m.length; p++) f = m[p], !(u.indexOf(f) >= 0) && Object.prototype.propertyIsEnumerable.call(i, f) && (d[f] = i[f]);
    }
    return d;
  }
  function _objectWithoutPropertiesLoose$1(i, u) {
    if (i == null) return {};
    var d = {};
    for (var f in i) if (Object.prototype.hasOwnProperty.call(i, f)) {
      if (u.indexOf(f) >= 0) continue;
      d[f] = i[f];
    }
    return d;
  }
  function _classCallCheck(i, u) {
    if (!(i instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties(i, u) {
    for (var d = 0; d < u.length; d++) {
      var f = u[d];
      f.enumerable = f.enumerable || false, f.configurable = true, "value" in f && (f.writable = true), Object.defineProperty(i, _toPropertyKey(f.key), f);
    }
  }
  function _createClass(i, u, d) {
    return u && _defineProperties(i.prototype, u), Object.defineProperty(i, "prototype", {
      writable: false
    }), i;
  }
  function _callSuper(i, u, d) {
    return u = _getPrototypeOf(u), _possibleConstructorReturn(i, _isNativeReflectConstruct() ? Reflect.construct(u, d || [], _getPrototypeOf(i).constructor) : u.apply(i, d));
  }
  function _possibleConstructorReturn(i, u) {
    if (u && (_typeof(u) === "object" || typeof u == "function")) return u;
    if (u !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(i);
  }
  function _assertThisInitialized(i) {
    if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return i;
  }
  function _isNativeReflectConstruct() {
    try {
      var i = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (_isNativeReflectConstruct = function() {
      return !!i;
    })();
  }
  function _getPrototypeOf(i) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(d) {
      return d.__proto__ || Object.getPrototypeOf(d);
    }, _getPrototypeOf(i);
  }
  function _inherits(i, u) {
    if (typeof u != "function" && u !== null) throw new TypeError("Super expression must either be null or a function");
    i.prototype = Object.create(u && u.prototype, {
      constructor: {
        value: i,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(i, "prototype", {
      writable: false
    }), u && _setPrototypeOf$1(i, u);
  }
  function _setPrototypeOf$1(i, u) {
    return _setPrototypeOf$1 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(f, p) {
      return f.__proto__ = p, f;
    }, _setPrototypeOf$1(i, u);
  }
  function _toConsumableArray(i) {
    return _arrayWithoutHoles(i) || _iterableToArray(i) || _unsupportedIterableToArray$1(i) || _nonIterableSpread();
  }
  function _nonIterableSpread() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function _unsupportedIterableToArray$1(i, u) {
    if (i) {
      if (typeof i == "string") return _arrayLikeToArray$1(i, u);
      var d = Object.prototype.toString.call(i).slice(8, -1);
      if (d === "Object" && i.constructor && (d = i.constructor.name), d === "Map" || d === "Set") return Array.from(i);
      if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return _arrayLikeToArray$1(i, u);
    }
  }
  function _iterableToArray(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  }
  function _arrayWithoutHoles(i) {
    if (Array.isArray(i)) return _arrayLikeToArray$1(i);
  }
  function _arrayLikeToArray$1(i, u) {
    (u == null || u > i.length) && (u = i.length);
    for (var d = 0, f = new Array(u); d < u; d++) f[d] = i[d];
    return f;
  }
  function ownKeys(i, u) {
    var d = Object.keys(i);
    if (Object.getOwnPropertySymbols) {
      var f = Object.getOwnPropertySymbols(i);
      u && (f = f.filter(function(p) {
        return Object.getOwnPropertyDescriptor(i, p).enumerable;
      })), d.push.apply(d, f);
    }
    return d;
  }
  function _objectSpread(i) {
    for (var u = 1; u < arguments.length; u++) {
      var d = arguments[u] != null ? arguments[u] : {};
      u % 2 ? ownKeys(Object(d), true).forEach(function(f) {
        _defineProperty(i, f, d[f]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(d)) : ownKeys(Object(d)).forEach(function(f) {
        Object.defineProperty(i, f, Object.getOwnPropertyDescriptor(d, f));
      });
    }
    return i;
  }
  function _defineProperty(i, u, d) {
    return u = _toPropertyKey(u), u in i ? Object.defineProperty(i, u, {
      value: d,
      enumerable: true,
      configurable: true,
      writable: true
    }) : i[u] = d, i;
  }
  function _toPropertyKey(i) {
    var u = _toPrimitive(i, "string");
    return _typeof(u) == "symbol" ? u : u + "";
  }
  function _toPrimitive(i, u) {
    if (_typeof(i) != "object" || !i) return i;
    var d = i[Symbol.toPrimitive];
    if (d !== void 0) {
      var f = d.call(i, u);
      if (_typeof(f) != "object") return f;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (u === "string" ? String : Number)(i);
  }
  var ORIENT_MAP = {
    xAxis: [
      "bottom",
      "top"
    ],
    yAxis: [
      "left",
      "right"
    ]
  }, FULL_WIDTH_AND_HEIGHT = {
    width: "100%",
    height: "100%"
  }, originCoordinate = {
    x: 0,
    y: 0
  };
  function renderAsIs(i) {
    return i;
  }
  var calculateTooltipPos = function i(u, d) {
    return d === "horizontal" ? u.x : d === "vertical" ? u.y : d === "centric" ? u.angle : u.radius;
  }, getActiveCoordinate = function i(u, d, f, p) {
    var m = d.find(function(b) {
      return b && b.index === f;
    });
    if (m) {
      if (u === "horizontal") return {
        x: m.coordinate,
        y: p.y
      };
      if (u === "vertical") return {
        x: p.x,
        y: m.coordinate
      };
      if (u === "centric") {
        var h = m.coordinate, g = p.radius;
        return _objectSpread(_objectSpread(_objectSpread({}, p), polarToCartesian(p.cx, p.cy, g, h)), {}, {
          angle: h,
          radius: g
        });
      }
      var v = m.coordinate, A = p.angle;
      return _objectSpread(_objectSpread(_objectSpread({}, p), polarToCartesian(p.cx, p.cy, v, A)), {}, {
        angle: A,
        radius: v
      });
    }
    return originCoordinate;
  }, getDisplayedData = function i(u, d) {
    var f = d.graphicalItems, p = d.dataStartIndex, m = d.dataEndIndex, h = (f ?? []).reduce(function(g, v) {
      var A = v.props.data;
      return A && A.length ? [].concat(_toConsumableArray(g), _toConsumableArray(A)) : g;
    }, []);
    return h.length > 0 ? h : u && u.length && isNumber(p) && isNumber(m) ? u.slice(p, m + 1) : [];
  };
  function getDefaultDomainByAxisType(i) {
    return i === "number" ? [
      0,
      "auto"
    ] : void 0;
  }
  var getTooltipContent = function i(u, d, f, p) {
    var m = u.graphicalItems, h = u.tooltipAxis, g = getDisplayedData(d, u);
    return f < 0 || !m || !m.length || f >= g.length ? null : m.reduce(function(v, A) {
      var b, E = (b = A.props.data) !== null && b !== void 0 ? b : d;
      E && u.dataStartIndex + u.dataEndIndex !== 0 && u.dataEndIndex - u.dataStartIndex >= f && (E = E.slice(u.dataStartIndex, u.dataEndIndex + 1));
      var j;
      if (h.dataKey && !h.allowDuplicatedCategory) {
        var w = E === void 0 ? g : E;
        j = findEntryInArray(w, h.dataKey, p);
      } else j = E && E[f] || g[f];
      return j ? [].concat(_toConsumableArray(v), [
        getTooltipItem(A, j)
      ]) : v;
    }, []);
  }, getTooltipData = function i(u, d, f, p) {
    var m = p || {
      x: u.chartX,
      y: u.chartY
    }, h = calculateTooltipPos(m, f), g = u.orderedTooltipTicks, v = u.tooltipAxis, A = u.tooltipTicks, b = calculateActiveTickIndex(h, g, A, v);
    if (b >= 0 && A) {
      var E = A[b] && A[b].value, j = getTooltipContent(u, d, b, E), w = getActiveCoordinate(f, g, b, m);
      return {
        activeTooltipIndex: b,
        activeLabel: E,
        activePayload: j,
        activeCoordinate: w
      };
    }
    return null;
  }, getAxisMapByAxes = function i(u, d) {
    var f = d.axes, p = d.graphicalItems, m = d.axisType, h = d.axisIdKey, g = d.stackGroups, v = d.dataStartIndex, A = d.dataEndIndex, b = u.layout, E = u.children, j = u.stackOffset, w = isCategoricalAxis(b, m);
    return f.reduce(function(S, C) {
      var _, R = C.type.defaultProps !== void 0 ? _objectSpread(_objectSpread({}, C.type.defaultProps), C.props) : C.props, M = R.type, T = R.dataKey, D = R.allowDataOverflow, O = R.allowDuplicatedCategory, q = R.scale, Y = R.ticks, te = R.includeHidden, ne = R[h];
      if (S[ne]) return S;
      var le = getDisplayedData(u.data, {
        graphicalItems: p.filter(function(Ae) {
          var ye, _e = h in Ae.props ? Ae.props[h] : (ye = Ae.type.defaultProps) === null || ye === void 0 ? void 0 : ye[h];
          return _e === ne;
        }),
        dataStartIndex: v,
        dataEndIndex: A
      }), ce = le.length, fe, ue, ge;
      isDomainSpecifiedByUser(R.domain, D, M) && (fe = parseSpecifiedDomain(R.domain, null, D), w && (M === "number" || q !== "auto") && (ge = getDomainOfDataByKey(le, T, "category")));
      var me = getDefaultDomainByAxisType(M);
      if (!fe || fe.length === 0) {
        var se, oe = (se = R.domain) !== null && se !== void 0 ? se : me;
        if (T) {
          if (fe = getDomainOfDataByKey(le, T, M), M === "category" && w) {
            var pe = hasDuplicate(fe);
            O && pe ? (ue = fe, fe = range(0, ce)) : O || (fe = parseDomainOfCategoryAxis(oe, fe, C).reduce(function(Ae, ye) {
              return Ae.indexOf(ye) >= 0 ? Ae : [].concat(_toConsumableArray(Ae), [
                ye
              ]);
            }, []));
          } else if (M === "category") O ? fe = fe.filter(function(Ae) {
            return Ae !== "" && !isNil(Ae);
          }) : fe = parseDomainOfCategoryAxis(oe, fe, C).reduce(function(Ae, ye) {
            return Ae.indexOf(ye) >= 0 || ye === "" || isNil(ye) ? Ae : [].concat(_toConsumableArray(Ae), [
              ye
            ]);
          }, []);
          else if (M === "number") {
            var xe = parseErrorBarsOfAxis(le, p.filter(function(Ae) {
              var ye, _e, we = h in Ae.props ? Ae.props[h] : (ye = Ae.type.defaultProps) === null || ye === void 0 ? void 0 : ye[h], ve = "hide" in Ae.props ? Ae.props.hide : (_e = Ae.type.defaultProps) === null || _e === void 0 ? void 0 : _e.hide;
              return we === ne && (te || !ve);
            }), T, m, b);
            xe && (fe = xe);
          }
          w && (M === "number" || q !== "auto") && (ge = getDomainOfDataByKey(le, T, "category"));
        } else w ? fe = range(0, ce) : g && g[ne] && g[ne].hasStack && M === "number" ? fe = j === "expand" ? [
          0,
          1
        ] : getDomainOfStackGroups(g[ne].stackGroups, v, A) : fe = getDomainOfItemsWithSameAxis(le, p.filter(function(Ae) {
          var ye = h in Ae.props ? Ae.props[h] : Ae.type.defaultProps[h], _e = "hide" in Ae.props ? Ae.props.hide : Ae.type.defaultProps.hide;
          return ye === ne && (te || !_e);
        }), M, b, true);
        if (M === "number") fe = detectReferenceElementsDomain(E, fe, ne, m, Y), oe && (fe = parseSpecifiedDomain(oe, fe, D));
        else if (M === "category" && oe) {
          var ie = oe, be = fe.every(function(Ae) {
            return ie.indexOf(Ae) >= 0;
          });
          be && (fe = ie);
        }
      }
      return _objectSpread(_objectSpread({}, S), {}, _defineProperty({}, ne, _objectSpread(_objectSpread({}, R), {}, {
        axisType: m,
        domain: fe,
        categoricalDomain: ge,
        duplicateDomain: ue,
        originalDomain: (_ = R.domain) !== null && _ !== void 0 ? _ : me,
        isCategorical: w,
        layout: b
      })));
    }, {});
  }, getAxisMapByItems = function i(u, d) {
    var f = d.graphicalItems, p = d.Axis, m = d.axisType, h = d.axisIdKey, g = d.stackGroups, v = d.dataStartIndex, A = d.dataEndIndex, b = u.layout, E = u.children, j = getDisplayedData(u.data, {
      graphicalItems: f,
      dataStartIndex: v,
      dataEndIndex: A
    }), w = j.length, S = isCategoricalAxis(b, m), C = -1;
    return f.reduce(function(_, R) {
      var M = R.type.defaultProps !== void 0 ? _objectSpread(_objectSpread({}, R.type.defaultProps), R.props) : R.props, T = M[h], D = getDefaultDomainByAxisType("number");
      if (!_[T]) {
        C++;
        var O;
        return S ? O = range(0, w) : g && g[T] && g[T].hasStack ? (O = getDomainOfStackGroups(g[T].stackGroups, v, A), O = detectReferenceElementsDomain(E, O, T, m)) : (O = parseSpecifiedDomain(D, getDomainOfItemsWithSameAxis(j, f.filter(function(q) {
          var Y, te, ne = h in q.props ? q.props[h] : (Y = q.type.defaultProps) === null || Y === void 0 ? void 0 : Y[h], le = "hide" in q.props ? q.props.hide : (te = q.type.defaultProps) === null || te === void 0 ? void 0 : te.hide;
          return ne === T && !le;
        }), "number", b), p.defaultProps.allowDataOverflow), O = detectReferenceElementsDomain(E, O, T, m)), _objectSpread(_objectSpread({}, _), {}, _defineProperty({}, T, _objectSpread(_objectSpread({
          axisType: m
        }, p.defaultProps), {}, {
          hide: true,
          orientation: get(ORIENT_MAP, "".concat(m, ".").concat(C % 2), null),
          domain: O,
          originalDomain: D,
          isCategorical: S,
          layout: b
        })));
      }
      return _;
    }, {});
  }, getAxisMap = function i(u, d) {
    var f = d.axisType, p = f === void 0 ? "xAxis" : f, m = d.AxisComp, h = d.graphicalItems, g = d.stackGroups, v = d.dataStartIndex, A = d.dataEndIndex, b = u.children, E = "".concat(p, "Id"), j = findAllByType(b, m), w = {};
    return j && j.length ? w = getAxisMapByAxes(u, {
      axes: j,
      graphicalItems: h,
      axisType: p,
      axisIdKey: E,
      stackGroups: g,
      dataStartIndex: v,
      dataEndIndex: A
    }) : h && h.length && (w = getAxisMapByItems(u, {
      Axis: m,
      graphicalItems: h,
      axisType: p,
      axisIdKey: E,
      stackGroups: g,
      dataStartIndex: v,
      dataEndIndex: A
    })), w;
  }, tooltipTicksGenerator = function i(u) {
    var d = getAnyElementOfObject(u), f = getTicksOfAxis(d, false, true);
    return {
      tooltipTicks: f,
      orderedTooltipTicks: sortBy(f, function(p) {
        return p.coordinate;
      }),
      tooltipAxis: d,
      tooltipAxisBandSize: getBandSizeOfAxis(d, f)
    };
  }, createDefaultState = function i(u) {
    var d = u.children, f = u.defaultShowTooltip, p = findChildByType(d, Brush), m = 0, h = 0;
    return u.data && u.data.length !== 0 && (h = u.data.length - 1), p && p.props && (p.props.startIndex >= 0 && (m = p.props.startIndex), p.props.endIndex >= 0 && (h = p.props.endIndex)), {
      chartX: 0,
      chartY: 0,
      dataStartIndex: m,
      dataEndIndex: h,
      activeTooltipIndex: -1,
      isTooltipActive: !!f
    };
  }, hasGraphicalBarItem = function i(u) {
    return !u || !u.length ? false : u.some(function(d) {
      var f = getDisplayName(d && d.type);
      return f && f.indexOf("Bar") >= 0;
    });
  }, getAxisNameByLayout = function i(u) {
    return u === "horizontal" ? {
      numericAxisName: "yAxis",
      cateAxisName: "xAxis"
    } : u === "vertical" ? {
      numericAxisName: "xAxis",
      cateAxisName: "yAxis"
    } : u === "centric" ? {
      numericAxisName: "radiusAxis",
      cateAxisName: "angleAxis"
    } : {
      numericAxisName: "angleAxis",
      cateAxisName: "radiusAxis"
    };
  }, calculateOffset = function i(u, d) {
    var f = u.props, p = u.graphicalItems, m = u.xAxisMap, h = m === void 0 ? {} : m, g = u.yAxisMap, v = g === void 0 ? {} : g, A = f.width, b = f.height, E = f.children, j = f.margin || {}, w = findChildByType(E, Brush), S = findChildByType(E, Legend), C = Object.keys(v).reduce(function(O, q) {
      var Y = v[q], te = Y.orientation;
      return !Y.mirror && !Y.hide ? _objectSpread(_objectSpread({}, O), {}, _defineProperty({}, te, O[te] + Y.width)) : O;
    }, {
      left: j.left || 0,
      right: j.right || 0
    }), _ = Object.keys(h).reduce(function(O, q) {
      var Y = h[q], te = Y.orientation;
      return !Y.mirror && !Y.hide ? _objectSpread(_objectSpread({}, O), {}, _defineProperty({}, te, get(O, "".concat(te)) + Y.height)) : O;
    }, {
      top: j.top || 0,
      bottom: j.bottom || 0
    }), R = _objectSpread(_objectSpread({}, _), C), M = R.bottom;
    w && (R.bottom += w.props.height || Brush.defaultProps.height), S && d && (R = appendOffsetOfLegend(R, p, f, d));
    var T = A - R.left - R.right, D = b - R.top - R.bottom;
    return _objectSpread(_objectSpread({
      brushBottom: M
    }, R), {}, {
      width: Math.max(T, 0),
      height: Math.max(D, 0)
    });
  }, getCartesianAxisSize = function i(u, d) {
    if (d === "xAxis") return u[d].width;
    if (d === "yAxis") return u[d].height;
  }, generateCategoricalChart = function i(u) {
    var d = u.chartName, f = u.GraphicalChild, p = u.defaultTooltipEventType, m = p === void 0 ? "axis" : p, h = u.validateTooltipEventTypes, g = h === void 0 ? [
      "axis"
    ] : h, v = u.axisComponents, A = u.legendContent, b = u.formatAxisMap, E = u.defaultProps, j = function(R, M) {
      var T = M.graphicalItems, D = M.stackGroups, O = M.offset, q = M.updateId, Y = M.dataStartIndex, te = M.dataEndIndex, ne = R.barSize, le = R.layout, ce = R.barGap, fe = R.barCategoryGap, ue = R.maxBarSize, ge = getAxisNameByLayout(le), me = ge.numericAxisName, se = ge.cateAxisName, oe = hasGraphicalBarItem(T), pe = [];
      return T.forEach(function(xe, ie) {
        var be = getDisplayedData(R.data, {
          graphicalItems: [
            xe
          ],
          dataStartIndex: Y,
          dataEndIndex: te
        }), Ae = xe.type.defaultProps !== void 0 ? _objectSpread(_objectSpread({}, xe.type.defaultProps), xe.props) : xe.props, ye = Ae.dataKey, _e = Ae.maxBarSize, we = Ae["".concat(me, "Id")], ve = Ae["".concat(se, "Id")], Se = {}, Re = v.reduce(function(Ht, wr) {
          var cr = M["".concat(wr.axisType, "Map")], _r = Ae["".concat(wr.axisType, "Id")];
          cr && cr[_r] || wr.axisType === "zAxis" || invariant();
          var lr = cr[_r];
          return _objectSpread(_objectSpread({}, Ht), {}, _defineProperty(_defineProperty({}, wr.axisType, lr), "".concat(wr.axisType, "Ticks"), getTicksOfAxis(lr)));
        }, Se), $e = Re[se], Pe = Re["".concat(se, "Ticks")], Te = D && D[we] && D[we].hasStack && getStackedDataOfItem(xe, D[we].stackGroups), Ie = getDisplayName(xe.type).indexOf("Bar") >= 0, jt = getBandSizeOfAxis($e, Pe), ut = [], it = oe && getBarSizeList({
          barSize: ne,
          stackGroups: D,
          totalSize: getCartesianAxisSize(Re, se)
        });
        if (Ie) {
          var Je, $t, kt = isNil(_e) ? ue : _e, sr = (Je = ($t = getBandSizeOfAxis($e, Pe, true)) !== null && $t !== void 0 ? $t : kt) !== null && Je !== void 0 ? Je : 0;
          ut = getBarPosition({
            barGap: ce,
            barCategoryGap: fe,
            bandSize: sr !== jt ? sr : jt,
            sizeList: it[ve],
            maxBarSize: kt
          }), sr !== jt && (ut = ut.map(function(Ht) {
            return _objectSpread(_objectSpread({}, Ht), {}, {
              position: _objectSpread(_objectSpread({}, Ht.position), {}, {
                offset: Ht.position.offset - sr / 2
              })
            });
          }));
        }
        var Cr = xe && xe.type && xe.type.getComposedData;
        Cr && pe.push({
          props: _objectSpread(_objectSpread({}, Cr(_objectSpread(_objectSpread({}, Re), {}, {
            displayedData: be,
            props: R,
            dataKey: ye,
            item: xe,
            bandSize: jt,
            barPosition: ut,
            offset: O,
            stackedData: Te,
            layout: le,
            dataStartIndex: Y,
            dataEndIndex: te
          }))), {}, _defineProperty(_defineProperty(_defineProperty({
            key: xe.key || "item-".concat(ie)
          }, me, Re[me]), se, Re[se]), "animationId", q)),
          childIndex: parseChildIndex(xe, R.children),
          item: xe
        });
      }), pe;
    }, w = function(R, M) {
      var T = R.props, D = R.dataStartIndex, O = R.dataEndIndex, q = R.updateId;
      if (!validateWidthHeight({
        props: T
      })) return null;
      var Y = T.children, te = T.layout, ne = T.stackOffset, le = T.data, ce = T.reverseStackOrder, fe = getAxisNameByLayout(te), ue = fe.numericAxisName, ge = fe.cateAxisName, me = findAllByType(Y, f), se = getStackGroupsByAxisId(le, me, "".concat(ue, "Id"), "".concat(ge, "Id"), ne, ce), oe = v.reduce(function(Ae, ye) {
        var _e = "".concat(ye.axisType, "Map");
        return _objectSpread(_objectSpread({}, Ae), {}, _defineProperty({}, _e, getAxisMap(T, _objectSpread(_objectSpread({}, ye), {}, {
          graphicalItems: me,
          stackGroups: ye.axisType === ue && se,
          dataStartIndex: D,
          dataEndIndex: O
        }))));
      }, {}), pe = calculateOffset(_objectSpread(_objectSpread({}, oe), {}, {
        props: T,
        graphicalItems: me
      }), M == null ? void 0 : M.legendBBox);
      Object.keys(oe).forEach(function(Ae) {
        oe[Ae] = b(T, oe[Ae], pe, Ae.replace("Map", ""), d);
      });
      var xe = oe["".concat(ge, "Map")], ie = tooltipTicksGenerator(xe), be = j(T, _objectSpread(_objectSpread({}, oe), {}, {
        dataStartIndex: D,
        dataEndIndex: O,
        updateId: q,
        graphicalItems: me,
        stackGroups: se,
        offset: pe
      }));
      return _objectSpread(_objectSpread({
        formattedGraphicalItems: be,
        graphicalItems: me,
        offset: pe,
        stackGroups: se
      }, ie), oe);
    }, S = (function(_) {
      function R(M) {
        var T, D, O;
        return _classCallCheck(this, R), O = _callSuper(this, R, [
          M
        ]), _defineProperty(O, "eventEmitterSymbol", Symbol("rechartsEventEmitter")), _defineProperty(O, "accessibilityManager", new AccessibilityManager()), _defineProperty(O, "handleLegendBBoxUpdate", function(q) {
          if (q) {
            var Y = O.state, te = Y.dataStartIndex, ne = Y.dataEndIndex, le = Y.updateId;
            O.setState(_objectSpread({
              legendBBox: q
            }, w({
              props: O.props,
              dataStartIndex: te,
              dataEndIndex: ne,
              updateId: le
            }, _objectSpread(_objectSpread({}, O.state), {}, {
              legendBBox: q
            }))));
          }
        }), _defineProperty(O, "handleReceiveSyncEvent", function(q, Y, te) {
          if (O.props.syncId === q) {
            if (te === O.eventEmitterSymbol && typeof O.props.syncMethod != "function") return;
            O.applySyncEvent(Y);
          }
        }), _defineProperty(O, "handleBrushChange", function(q) {
          var Y = q.startIndex, te = q.endIndex;
          if (Y !== O.state.dataStartIndex || te !== O.state.dataEndIndex) {
            var ne = O.state.updateId;
            O.setState(function() {
              return _objectSpread({
                dataStartIndex: Y,
                dataEndIndex: te
              }, w({
                props: O.props,
                dataStartIndex: Y,
                dataEndIndex: te,
                updateId: ne
              }, O.state));
            }), O.triggerSyncEvent({
              dataStartIndex: Y,
              dataEndIndex: te
            });
          }
        }), _defineProperty(O, "handleMouseEnter", function(q) {
          var Y = O.getMouseInfo(q);
          if (Y) {
            var te = _objectSpread(_objectSpread({}, Y), {}, {
              isTooltipActive: true
            });
            O.setState(te), O.triggerSyncEvent(te);
            var ne = O.props.onMouseEnter;
            isFunction(ne) && ne(te, q);
          }
        }), _defineProperty(O, "triggeredAfterMouseMove", function(q) {
          var Y = O.getMouseInfo(q), te = Y ? _objectSpread(_objectSpread({}, Y), {}, {
            isTooltipActive: true
          }) : {
            isTooltipActive: false
          };
          O.setState(te), O.triggerSyncEvent(te);
          var ne = O.props.onMouseMove;
          isFunction(ne) && ne(te, q);
        }), _defineProperty(O, "handleItemMouseEnter", function(q) {
          O.setState(function() {
            return {
              isTooltipActive: true,
              activeItem: q,
              activePayload: q.tooltipPayload,
              activeCoordinate: q.tooltipPosition || {
                x: q.cx,
                y: q.cy
              }
            };
          });
        }), _defineProperty(O, "handleItemMouseLeave", function() {
          O.setState(function() {
            return {
              isTooltipActive: false
            };
          });
        }), _defineProperty(O, "handleMouseMove", function(q) {
          q.persist(), O.throttleTriggeredAfterMouseMove(q);
        }), _defineProperty(O, "handleMouseLeave", function(q) {
          O.throttleTriggeredAfterMouseMove.cancel();
          var Y = {
            isTooltipActive: false
          };
          O.setState(Y), O.triggerSyncEvent(Y);
          var te = O.props.onMouseLeave;
          isFunction(te) && te(Y, q);
        }), _defineProperty(O, "handleOuterEvent", function(q) {
          var Y = getReactEventByType(q), te = get(O.props, "".concat(Y));
          if (Y && isFunction(te)) {
            var ne, le;
            /.*touch.*/i.test(Y) ? le = O.getMouseInfo(q.changedTouches[0]) : le = O.getMouseInfo(q), te((ne = le) !== null && ne !== void 0 ? ne : {}, q);
          }
        }), _defineProperty(O, "handleClick", function(q) {
          var Y = O.getMouseInfo(q);
          if (Y) {
            var te = _objectSpread(_objectSpread({}, Y), {}, {
              isTooltipActive: true
            });
            O.setState(te), O.triggerSyncEvent(te);
            var ne = O.props.onClick;
            isFunction(ne) && ne(te, q);
          }
        }), _defineProperty(O, "handleMouseDown", function(q) {
          var Y = O.props.onMouseDown;
          if (isFunction(Y)) {
            var te = O.getMouseInfo(q);
            Y(te, q);
          }
        }), _defineProperty(O, "handleMouseUp", function(q) {
          var Y = O.props.onMouseUp;
          if (isFunction(Y)) {
            var te = O.getMouseInfo(q);
            Y(te, q);
          }
        }), _defineProperty(O, "handleTouchMove", function(q) {
          q.changedTouches != null && q.changedTouches.length > 0 && O.throttleTriggeredAfterMouseMove(q.changedTouches[0]);
        }), _defineProperty(O, "handleTouchStart", function(q) {
          q.changedTouches != null && q.changedTouches.length > 0 && O.handleMouseDown(q.changedTouches[0]);
        }), _defineProperty(O, "handleTouchEnd", function(q) {
          q.changedTouches != null && q.changedTouches.length > 0 && O.handleMouseUp(q.changedTouches[0]);
        }), _defineProperty(O, "handleDoubleClick", function(q) {
          var Y = O.props.onDoubleClick;
          if (isFunction(Y)) {
            var te = O.getMouseInfo(q);
            Y(te, q);
          }
        }), _defineProperty(O, "handleContextMenu", function(q) {
          var Y = O.props.onContextMenu;
          if (isFunction(Y)) {
            var te = O.getMouseInfo(q);
            Y(te, q);
          }
        }), _defineProperty(O, "triggerSyncEvent", function(q) {
          O.props.syncId !== void 0 && eventCenter.emit(SYNC_EVENT, O.props.syncId, q, O.eventEmitterSymbol);
        }), _defineProperty(O, "applySyncEvent", function(q) {
          var Y = O.props, te = Y.layout, ne = Y.syncMethod, le = O.state.updateId, ce = q.dataStartIndex, fe = q.dataEndIndex;
          if (q.dataStartIndex !== void 0 || q.dataEndIndex !== void 0) O.setState(_objectSpread({
            dataStartIndex: ce,
            dataEndIndex: fe
          }, w({
            props: O.props,
            dataStartIndex: ce,
            dataEndIndex: fe,
            updateId: le
          }, O.state)));
          else if (q.activeTooltipIndex !== void 0) {
            var ue = q.chartX, ge = q.chartY, me = q.activeTooltipIndex, se = O.state, oe = se.offset, pe = se.tooltipTicks;
            if (!oe) return;
            if (typeof ne == "function") me = ne(pe, q);
            else if (ne === "value") {
              me = -1;
              for (var xe = 0; xe < pe.length; xe++) if (pe[xe].value === q.activeLabel) {
                me = xe;
                break;
              }
            }
            var ie = _objectSpread(_objectSpread({}, oe), {}, {
              x: oe.left,
              y: oe.top
            }), be = Math.min(ue, ie.x + ie.width), Ae = Math.min(ge, ie.y + ie.height), ye = pe[me] && pe[me].value, _e = getTooltipContent(O.state, O.props.data, me), we = pe[me] ? {
              x: te === "horizontal" ? pe[me].coordinate : be,
              y: te === "horizontal" ? Ae : pe[me].coordinate
            } : originCoordinate;
            O.setState(_objectSpread(_objectSpread({}, q), {}, {
              activeLabel: ye,
              activeCoordinate: we,
              activePayload: _e,
              activeTooltipIndex: me
            }));
          } else O.setState(q);
        }), _defineProperty(O, "renderCursor", function(q) {
          var Y, te = O.state, ne = te.isTooltipActive, le = te.activeCoordinate, ce = te.activePayload, fe = te.offset, ue = te.activeTooltipIndex, ge = te.tooltipAxisBandSize, me = O.getTooltipEventType(), se = (Y = q.props.active) !== null && Y !== void 0 ? Y : ne, oe = O.props.layout, pe = q.key || "_recharts-cursor";
          return React.createElement(Cursor, {
            key: pe,
            activeCoordinate: le,
            activePayload: ce,
            activeTooltipIndex: ue,
            chartName: d,
            element: q,
            isActive: se,
            layout: oe,
            offset: fe,
            tooltipAxisBandSize: ge,
            tooltipEventType: me
          });
        }), _defineProperty(O, "renderPolarAxis", function(q, Y, te) {
          var ne = get(q, "type.axisType"), le = get(O.state, "".concat(ne, "Map")), ce = q.type.defaultProps, fe = ce !== void 0 ? _objectSpread(_objectSpread({}, ce), q.props) : q.props, ue = le && le[fe["".concat(ne, "Id")]];
          return reactExports.cloneElement(q, _objectSpread(_objectSpread({}, ue), {}, {
            className: clsx$1(ne, ue.className),
            key: q.key || "".concat(Y, "-").concat(te),
            ticks: getTicksOfAxis(ue, true)
          }));
        }), _defineProperty(O, "renderPolarGrid", function(q) {
          var Y = q.props, te = Y.radialLines, ne = Y.polarAngles, le = Y.polarRadius, ce = O.state, fe = ce.radiusAxisMap, ue = ce.angleAxisMap, ge = getAnyElementOfObject(fe), me = getAnyElementOfObject(ue), se = me.cx, oe = me.cy, pe = me.innerRadius, xe = me.outerRadius;
          return reactExports.cloneElement(q, {
            polarAngles: Array.isArray(ne) ? ne : getTicksOfAxis(me, true).map(function(ie) {
              return ie.coordinate;
            }),
            polarRadius: Array.isArray(le) ? le : getTicksOfAxis(ge, true).map(function(ie) {
              return ie.coordinate;
            }),
            cx: se,
            cy: oe,
            innerRadius: pe,
            outerRadius: xe,
            key: q.key || "polar-grid",
            radialLines: te
          });
        }), _defineProperty(O, "renderLegend", function() {
          var q = O.state.formattedGraphicalItems, Y = O.props, te = Y.children, ne = Y.width, le = Y.height, ce = O.props.margin || {}, fe = ne - (ce.left || 0) - (ce.right || 0), ue = getLegendProps({
            children: te,
            formattedGraphicalItems: q,
            legendWidth: fe,
            legendContent: A
          });
          if (!ue) return null;
          var ge = ue.item, me = _objectWithoutProperties(ue, _excluded$2);
          return reactExports.cloneElement(ge, _objectSpread(_objectSpread({}, me), {}, {
            chartWidth: ne,
            chartHeight: le,
            margin: ce,
            onBBoxUpdate: O.handleLegendBBoxUpdate
          }));
        }), _defineProperty(O, "renderTooltip", function() {
          var q, Y = O.props, te = Y.children, ne = Y.accessibilityLayer, le = findChildByType(te, Tooltip);
          if (!le) return null;
          var ce = O.state, fe = ce.isTooltipActive, ue = ce.activeCoordinate, ge = ce.activePayload, me = ce.activeLabel, se = ce.offset, oe = (q = le.props.active) !== null && q !== void 0 ? q : fe;
          return reactExports.cloneElement(le, {
            viewBox: _objectSpread(_objectSpread({}, se), {}, {
              x: se.left,
              y: se.top
            }),
            active: oe,
            label: me,
            payload: oe ? ge : [],
            coordinate: ue,
            accessibilityLayer: ne
          });
        }), _defineProperty(O, "renderBrush", function(q) {
          var Y = O.props, te = Y.margin, ne = Y.data, le = O.state, ce = le.offset, fe = le.dataStartIndex, ue = le.dataEndIndex, ge = le.updateId;
          return reactExports.cloneElement(q, {
            key: q.key || "_recharts-brush",
            onChange: combineEventHandlers(O.handleBrushChange, q.props.onChange),
            data: ne,
            x: isNumber(q.props.x) ? q.props.x : ce.left,
            y: isNumber(q.props.y) ? q.props.y : ce.top + ce.height + ce.brushBottom - (te.bottom || 0),
            width: isNumber(q.props.width) ? q.props.width : ce.width,
            startIndex: fe,
            endIndex: ue,
            updateId: "brush-".concat(ge)
          });
        }), _defineProperty(O, "renderReferenceElement", function(q, Y, te) {
          if (!q) return null;
          var ne = O, le = ne.clipPathId, ce = O.state, fe = ce.xAxisMap, ue = ce.yAxisMap, ge = ce.offset, me = q.type.defaultProps || {}, se = q.props, oe = se.xAxisId, pe = oe === void 0 ? me.xAxisId : oe, xe = se.yAxisId, ie = xe === void 0 ? me.yAxisId : xe;
          return reactExports.cloneElement(q, {
            key: q.key || "".concat(Y, "-").concat(te),
            xAxis: fe[pe],
            yAxis: ue[ie],
            viewBox: {
              x: ge.left,
              y: ge.top,
              width: ge.width,
              height: ge.height
            },
            clipPathId: le
          });
        }), _defineProperty(O, "renderActivePoints", function(q) {
          var Y = q.item, te = q.activePoint, ne = q.basePoint, le = q.childIndex, ce = q.isRange, fe = [], ue = Y.props.key, ge = Y.item.type.defaultProps !== void 0 ? _objectSpread(_objectSpread({}, Y.item.type.defaultProps), Y.item.props) : Y.item.props, me = ge.activeDot, se = ge.dataKey, oe = _objectSpread(_objectSpread({
            index: le,
            dataKey: se,
            cx: te.x,
            cy: te.y,
            r: 4,
            fill: getMainColorOfGraphicItem(Y.item),
            strokeWidth: 2,
            stroke: "#fff",
            payload: te.payload,
            value: te.value
          }, filterProps(me, false)), adaptEventHandlers(me));
          return fe.push(R.renderActiveDot(me, oe, "".concat(ue, "-activePoint-").concat(le))), ne ? fe.push(R.renderActiveDot(me, _objectSpread(_objectSpread({}, oe), {}, {
            cx: ne.x,
            cy: ne.y
          }), "".concat(ue, "-basePoint-").concat(le))) : ce && fe.push(null), fe;
        }), _defineProperty(O, "renderGraphicChild", function(q, Y, te) {
          var ne = O.filterFormatItem(q, Y, te);
          if (!ne) return null;
          var le = O.getTooltipEventType(), ce = O.state, fe = ce.isTooltipActive, ue = ce.tooltipAxis, ge = ce.activeTooltipIndex, me = ce.activeLabel, se = O.props.children, oe = findChildByType(se, Tooltip), pe = ne.props, xe = pe.points, ie = pe.isRange, be = pe.baseLine, Ae = ne.item.type.defaultProps !== void 0 ? _objectSpread(_objectSpread({}, ne.item.type.defaultProps), ne.item.props) : ne.item.props, ye = Ae.activeDot, _e = Ae.hide, we = Ae.activeBar, ve = Ae.activeShape, Se = !!(!_e && fe && oe && (ye || we || ve)), Re = {};
          le !== "axis" && oe && oe.props.trigger === "click" ? Re = {
            onClick: combineEventHandlers(O.handleItemMouseEnter, q.props.onClick)
          } : le !== "axis" && (Re = {
            onMouseLeave: combineEventHandlers(O.handleItemMouseLeave, q.props.onMouseLeave),
            onMouseEnter: combineEventHandlers(O.handleItemMouseEnter, q.props.onMouseEnter)
          });
          var $e = reactExports.cloneElement(q, _objectSpread(_objectSpread({}, ne.props), Re));
          function Pe(wr) {
            return typeof ue.dataKey == "function" ? ue.dataKey(wr.payload) : null;
          }
          if (Se) if (ge >= 0) {
            var Te, Ie;
            if (ue.dataKey && !ue.allowDuplicatedCategory) {
              var jt = typeof ue.dataKey == "function" ? Pe : "payload.".concat(ue.dataKey.toString());
              Te = findEntryInArray(xe, jt, me), Ie = ie && be && findEntryInArray(be, jt, me);
            } else Te = xe == null ? void 0 : xe[ge], Ie = ie && be && be[ge];
            if (ve || we) {
              var ut = q.props.activeIndex !== void 0 ? q.props.activeIndex : ge;
              return [
                reactExports.cloneElement(q, _objectSpread(_objectSpread(_objectSpread({}, ne.props), Re), {}, {
                  activeIndex: ut
                })),
                null,
                null
              ];
            }
            if (!isNil(Te)) return [
              $e
            ].concat(_toConsumableArray(O.renderActivePoints({
              item: ne,
              activePoint: Te,
              basePoint: Ie,
              childIndex: ge,
              isRange: ie
            })));
          } else {
            var it, Je = (it = O.getItemByXY(O.state.activeCoordinate)) !== null && it !== void 0 ? it : {
              graphicalItem: $e
            }, $t = Je.graphicalItem, kt = $t.item, sr = kt === void 0 ? q : kt, Cr = $t.childIndex, Ht = _objectSpread(_objectSpread(_objectSpread({}, ne.props), Re), {}, {
              activeIndex: Cr
            });
            return [
              reactExports.cloneElement(sr, Ht),
              null,
              null
            ];
          }
          return ie ? [
            $e,
            null,
            null
          ] : [
            $e,
            null
          ];
        }), _defineProperty(O, "renderCustomized", function(q, Y, te) {
          return reactExports.cloneElement(q, _objectSpread(_objectSpread({
            key: "recharts-customized-".concat(te)
          }, O.props), O.state));
        }), _defineProperty(O, "renderMap", {
          CartesianGrid: {
            handler: renderAsIs,
            once: true
          },
          ReferenceArea: {
            handler: O.renderReferenceElement
          },
          ReferenceLine: {
            handler: renderAsIs
          },
          ReferenceDot: {
            handler: O.renderReferenceElement
          },
          XAxis: {
            handler: renderAsIs
          },
          YAxis: {
            handler: renderAsIs
          },
          Brush: {
            handler: O.renderBrush,
            once: true
          },
          Bar: {
            handler: O.renderGraphicChild
          },
          Line: {
            handler: O.renderGraphicChild
          },
          Area: {
            handler: O.renderGraphicChild
          },
          Radar: {
            handler: O.renderGraphicChild
          },
          RadialBar: {
            handler: O.renderGraphicChild
          },
          Scatter: {
            handler: O.renderGraphicChild
          },
          Pie: {
            handler: O.renderGraphicChild
          },
          Funnel: {
            handler: O.renderGraphicChild
          },
          Tooltip: {
            handler: O.renderCursor,
            once: true
          },
          PolarGrid: {
            handler: O.renderPolarGrid,
            once: true
          },
          PolarAngleAxis: {
            handler: O.renderPolarAxis
          },
          PolarRadiusAxis: {
            handler: O.renderPolarAxis
          },
          Customized: {
            handler: O.renderCustomized
          }
        }), O.clipPathId = "".concat((T = M.id) !== null && T !== void 0 ? T : uniqueId("recharts"), "-clip"), O.throttleTriggeredAfterMouseMove = throttle(O.triggeredAfterMouseMove, (D = M.throttleDelay) !== null && D !== void 0 ? D : 1e3 / 60), O.state = {}, O;
      }
      return _inherits(R, _), _createClass(R, [
        {
          key: "componentDidMount",
          value: function() {
            var T, D;
            this.addListener(), this.accessibilityManager.setDetails({
              container: this.container,
              offset: {
                left: (T = this.props.margin.left) !== null && T !== void 0 ? T : 0,
                top: (D = this.props.margin.top) !== null && D !== void 0 ? D : 0
              },
              coordinateList: this.state.tooltipTicks,
              mouseHandlerCallback: this.triggeredAfterMouseMove,
              layout: this.props.layout
            }), this.displayDefaultTooltip();
          }
        },
        {
          key: "displayDefaultTooltip",
          value: function() {
            var T = this.props, D = T.children, O = T.data, q = T.height, Y = T.layout, te = findChildByType(D, Tooltip);
            if (te) {
              var ne = te.props.defaultIndex;
              if (!(typeof ne != "number" || ne < 0 || ne > this.state.tooltipTicks.length - 1)) {
                var le = this.state.tooltipTicks[ne] && this.state.tooltipTicks[ne].value, ce = getTooltipContent(this.state, O, ne, le), fe = this.state.tooltipTicks[ne].coordinate, ue = (this.state.offset.top + q) / 2, ge = Y === "horizontal", me = ge ? {
                  x: fe,
                  y: ue
                } : {
                  y: fe,
                  x: ue
                }, se = this.state.formattedGraphicalItems.find(function(pe) {
                  var xe = pe.item;
                  return xe.type.name === "Scatter";
                });
                se && (me = _objectSpread(_objectSpread({}, me), se.props.points[ne].tooltipPosition), ce = se.props.points[ne].tooltipPayload);
                var oe = {
                  activeTooltipIndex: ne,
                  isTooltipActive: true,
                  activeLabel: le,
                  activePayload: ce,
                  activeCoordinate: me
                };
                this.setState(oe), this.renderCursor(te), this.accessibilityManager.setIndex(ne);
              }
            }
          }
        },
        {
          key: "getSnapshotBeforeUpdate",
          value: function(T, D) {
            if (!this.props.accessibilityLayer) return null;
            if (this.state.tooltipTicks !== D.tooltipTicks && this.accessibilityManager.setDetails({
              coordinateList: this.state.tooltipTicks
            }), this.props.layout !== T.layout && this.accessibilityManager.setDetails({
              layout: this.props.layout
            }), this.props.margin !== T.margin) {
              var O, q;
              this.accessibilityManager.setDetails({
                offset: {
                  left: (O = this.props.margin.left) !== null && O !== void 0 ? O : 0,
                  top: (q = this.props.margin.top) !== null && q !== void 0 ? q : 0
                }
              });
            }
            return null;
          }
        },
        {
          key: "componentDidUpdate",
          value: function(T) {
            isChildrenEqual([
              findChildByType(T.children, Tooltip)
            ], [
              findChildByType(this.props.children, Tooltip)
            ]) || this.displayDefaultTooltip();
          }
        },
        {
          key: "componentWillUnmount",
          value: function() {
            this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel();
          }
        },
        {
          key: "getTooltipEventType",
          value: function() {
            var T = findChildByType(this.props.children, Tooltip);
            if (T && typeof T.props.shared == "boolean") {
              var D = T.props.shared ? "axis" : "item";
              return g.indexOf(D) >= 0 ? D : m;
            }
            return m;
          }
        },
        {
          key: "getMouseInfo",
          value: function(T) {
            if (!this.container) return null;
            var D = this.container, O = D.getBoundingClientRect(), q = getOffset(O), Y = {
              chartX: Math.round(T.pageX - q.left),
              chartY: Math.round(T.pageY - q.top)
            }, te = O.width / D.offsetWidth || 1, ne = this.inRange(Y.chartX, Y.chartY, te);
            if (!ne) return null;
            var le = this.state, ce = le.xAxisMap, fe = le.yAxisMap, ue = this.getTooltipEventType(), ge = getTooltipData(this.state, this.props.data, this.props.layout, ne);
            if (ue !== "axis" && ce && fe) {
              var me = getAnyElementOfObject(ce).scale, se = getAnyElementOfObject(fe).scale, oe = me && me.invert ? me.invert(Y.chartX) : null, pe = se && se.invert ? se.invert(Y.chartY) : null;
              return _objectSpread(_objectSpread({}, Y), {}, {
                xValue: oe,
                yValue: pe
              }, ge);
            }
            return ge ? _objectSpread(_objectSpread({}, Y), ge) : null;
          }
        },
        {
          key: "inRange",
          value: function(T, D) {
            var O = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1, q = this.props.layout, Y = T / O, te = D / O;
            if (q === "horizontal" || q === "vertical") {
              var ne = this.state.offset, le = Y >= ne.left && Y <= ne.left + ne.width && te >= ne.top && te <= ne.top + ne.height;
              return le ? {
                x: Y,
                y: te
              } : null;
            }
            var ce = this.state, fe = ce.angleAxisMap, ue = ce.radiusAxisMap;
            if (fe && ue) {
              var ge = getAnyElementOfObject(fe);
              return inRangeOfSector({
                x: Y,
                y: te
              }, ge);
            }
            return null;
          }
        },
        {
          key: "parseEventsOfWrapper",
          value: function() {
            var T = this.props.children, D = this.getTooltipEventType(), O = findChildByType(T, Tooltip), q = {};
            O && D === "axis" && (O.props.trigger === "click" ? q = {
              onClick: this.handleClick
            } : q = {
              onMouseEnter: this.handleMouseEnter,
              onDoubleClick: this.handleDoubleClick,
              onMouseMove: this.handleMouseMove,
              onMouseLeave: this.handleMouseLeave,
              onTouchMove: this.handleTouchMove,
              onTouchStart: this.handleTouchStart,
              onTouchEnd: this.handleTouchEnd,
              onContextMenu: this.handleContextMenu
            });
            var Y = adaptEventHandlers(this.props, this.handleOuterEvent);
            return _objectSpread(_objectSpread({}, Y), q);
          }
        },
        {
          key: "addListener",
          value: function() {
            eventCenter.on(SYNC_EVENT, this.handleReceiveSyncEvent);
          }
        },
        {
          key: "removeListener",
          value: function() {
            eventCenter.removeListener(SYNC_EVENT, this.handleReceiveSyncEvent);
          }
        },
        {
          key: "filterFormatItem",
          value: function(T, D, O) {
            for (var q = this.state.formattedGraphicalItems, Y = 0, te = q.length; Y < te; Y++) {
              var ne = q[Y];
              if (ne.item === T || ne.props.key === T.key || D === getDisplayName(ne.item.type) && O === ne.childIndex) return ne;
            }
            return null;
          }
        },
        {
          key: "renderClipPath",
          value: function() {
            var T = this.clipPathId, D = this.state.offset, O = D.left, q = D.top, Y = D.height, te = D.width;
            return React.createElement("defs", null, React.createElement("clipPath", {
              id: T
            }, React.createElement("rect", {
              x: O,
              y: q,
              height: Y,
              width: te
            })));
          }
        },
        {
          key: "getXScales",
          value: function() {
            var T = this.state.xAxisMap;
            return T ? Object.entries(T).reduce(function(D, O) {
              var q = _slicedToArray(O, 2), Y = q[0], te = q[1];
              return _objectSpread(_objectSpread({}, D), {}, _defineProperty({}, Y, te.scale));
            }, {}) : null;
          }
        },
        {
          key: "getYScales",
          value: function() {
            var T = this.state.yAxisMap;
            return T ? Object.entries(T).reduce(function(D, O) {
              var q = _slicedToArray(O, 2), Y = q[0], te = q[1];
              return _objectSpread(_objectSpread({}, D), {}, _defineProperty({}, Y, te.scale));
            }, {}) : null;
          }
        },
        {
          key: "getXScaleByAxisId",
          value: function(T) {
            var D;
            return (D = this.state.xAxisMap) === null || D === void 0 || (D = D[T]) === null || D === void 0 ? void 0 : D.scale;
          }
        },
        {
          key: "getYScaleByAxisId",
          value: function(T) {
            var D;
            return (D = this.state.yAxisMap) === null || D === void 0 || (D = D[T]) === null || D === void 0 ? void 0 : D.scale;
          }
        },
        {
          key: "getItemByXY",
          value: function(T) {
            var D = this.state, O = D.formattedGraphicalItems, q = D.activeItem;
            if (O && O.length) for (var Y = 0, te = O.length; Y < te; Y++) {
              var ne = O[Y], le = ne.props, ce = ne.item, fe = ce.type.defaultProps !== void 0 ? _objectSpread(_objectSpread({}, ce.type.defaultProps), ce.props) : ce.props, ue = getDisplayName(ce.type);
              if (ue === "Bar") {
                var ge = (le.data || []).find(function(pe) {
                  return isInRectangle(T, pe);
                });
                if (ge) return {
                  graphicalItem: ne,
                  payload: ge
                };
              } else if (ue === "RadialBar") {
                var me = (le.data || []).find(function(pe) {
                  return inRangeOfSector(T, pe);
                });
                if (me) return {
                  graphicalItem: ne,
                  payload: me
                };
              } else if (isFunnel(ne, q) || isPie(ne, q) || isScatter(ne, q)) {
                var se = getActiveShapeIndexForTooltip({
                  graphicalItem: ne,
                  activeTooltipItem: q,
                  itemData: fe.data
                }), oe = fe.activeIndex === void 0 ? se : fe.activeIndex;
                return {
                  graphicalItem: _objectSpread(_objectSpread({}, ne), {}, {
                    childIndex: oe
                  }),
                  payload: isScatter(ne, q) ? fe.data[se] : ne.props.data[se]
                };
              }
            }
            return null;
          }
        },
        {
          key: "render",
          value: function() {
            var T = this;
            if (!validateWidthHeight(this)) return null;
            var D = this.props, O = D.children, q = D.className, Y = D.width, te = D.height, ne = D.style, le = D.compact, ce = D.title, fe = D.desc, ue = _objectWithoutProperties(D, _excluded2), ge = filterProps(ue, false);
            if (le) return React.createElement(ChartLayoutContextProvider, {
              state: this.state,
              width: this.props.width,
              height: this.props.height,
              clipPathId: this.clipPathId
            }, React.createElement(Surface, _extends$1({}, ge, {
              width: Y,
              height: te,
              title: ce,
              desc: fe
            }), this.renderClipPath(), renderByOrder(O, this.renderMap)));
            if (this.props.accessibilityLayer) {
              var me, se;
              ge.tabIndex = (me = this.props.tabIndex) !== null && me !== void 0 ? me : 0, ge.role = (se = this.props.role) !== null && se !== void 0 ? se : "application", ge.onKeyDown = function(pe) {
                T.accessibilityManager.keyboardEvent(pe);
              }, ge.onFocus = function() {
                T.accessibilityManager.focus();
              };
            }
            var oe = this.parseEventsOfWrapper();
            return React.createElement(ChartLayoutContextProvider, {
              state: this.state,
              width: this.props.width,
              height: this.props.height,
              clipPathId: this.clipPathId
            }, React.createElement("div", _extends$1({
              className: clsx$1("recharts-wrapper", q),
              style: _objectSpread({
                position: "relative",
                cursor: "default",
                width: Y,
                height: te
              }, ne)
            }, oe, {
              ref: function(xe) {
                T.container = xe;
              }
            }), React.createElement(Surface, _extends$1({}, ge, {
              width: Y,
              height: te,
              title: ce,
              desc: fe,
              style: FULL_WIDTH_AND_HEIGHT
            }), this.renderClipPath(), renderByOrder(O, this.renderMap)), this.renderLegend(), this.renderTooltip()));
          }
        }
      ]);
    })(reactExports.Component);
    _defineProperty(S, "displayName", d), _defineProperty(S, "defaultProps", _objectSpread({
      layout: "horizontal",
      stackOffset: "none",
      barCategoryGap: "10%",
      barGap: 4,
      margin: {
        top: 5,
        right: 5,
        bottom: 5,
        left: 5
      },
      reverseStackOrder: false,
      syncMethod: "index"
    }, E)), _defineProperty(S, "getDerivedStateFromProps", function(_, R) {
      var M = _.dataKey, T = _.data, D = _.children, O = _.width, q = _.height, Y = _.layout, te = _.stackOffset, ne = _.margin, le = R.dataStartIndex, ce = R.dataEndIndex;
      if (R.updateId === void 0) {
        var fe = createDefaultState(_);
        return _objectSpread(_objectSpread(_objectSpread({}, fe), {}, {
          updateId: 0
        }, w(_objectSpread(_objectSpread({
          props: _
        }, fe), {}, {
          updateId: 0
        }), R)), {}, {
          prevDataKey: M,
          prevData: T,
          prevWidth: O,
          prevHeight: q,
          prevLayout: Y,
          prevStackOffset: te,
          prevMargin: ne,
          prevChildren: D
        });
      }
      if (M !== R.prevDataKey || T !== R.prevData || O !== R.prevWidth || q !== R.prevHeight || Y !== R.prevLayout || te !== R.prevStackOffset || !shallowEqual(ne, R.prevMargin)) {
        var ue = createDefaultState(_), ge = {
          chartX: R.chartX,
          chartY: R.chartY,
          isTooltipActive: R.isTooltipActive
        }, me = _objectSpread(_objectSpread({}, getTooltipData(R, T, Y)), {}, {
          updateId: R.updateId + 1
        }), se = _objectSpread(_objectSpread(_objectSpread({}, ue), ge), me);
        return _objectSpread(_objectSpread(_objectSpread({}, se), w(_objectSpread({
          props: _
        }, se), R)), {}, {
          prevDataKey: M,
          prevData: T,
          prevWidth: O,
          prevHeight: q,
          prevLayout: Y,
          prevStackOffset: te,
          prevMargin: ne,
          prevChildren: D
        });
      }
      if (!isChildrenEqual(D, R.prevChildren)) {
        var oe, pe, xe, ie, be = findChildByType(D, Brush), Ae = be && (oe = (pe = be.props) === null || pe === void 0 ? void 0 : pe.startIndex) !== null && oe !== void 0 ? oe : le, ye = be && (xe = (ie = be.props) === null || ie === void 0 ? void 0 : ie.endIndex) !== null && xe !== void 0 ? xe : ce, _e = Ae !== le || ye !== ce, we = !isNil(T), ve = we && !_e ? R.updateId : R.updateId + 1;
        return _objectSpread(_objectSpread({
          updateId: ve
        }, w(_objectSpread(_objectSpread({
          props: _
        }, R), {}, {
          updateId: ve,
          dataStartIndex: Ae,
          dataEndIndex: ye
        }), R)), {}, {
          prevChildren: D,
          dataStartIndex: Ae,
          dataEndIndex: ye
        });
      }
      return null;
    }), _defineProperty(S, "renderActiveDot", function(_, R, M) {
      var T;
      return reactExports.isValidElement(_) ? T = reactExports.cloneElement(_, R) : isFunction(_) ? T = _(R) : T = React.createElement(Dot, R), React.createElement(Layer, {
        className: "recharts-active-dot",
        key: M
      }, T);
    });
    var C = reactExports.forwardRef(function(R, M) {
      return React.createElement(S, _extends$1({}, R, {
        ref: M
      }));
    });
    return C.displayName = S.displayName, C;
  }, BarChart = generateCategoricalChart({
    chartName: "BarChart",
    GraphicalChild: Bar,
    defaultTooltipEventType: "axis",
    validateTooltipEventTypes: [
      "axis",
      "item"
    ],
    axisComponents: [
      {
        axisType: "xAxis",
        AxisComp: XAxis
      },
      {
        axisType: "yAxis",
        AxisComp: YAxis
      }
    ],
    formatAxisMap
  }), AreaChart = generateCategoricalChart({
    chartName: "AreaChart",
    GraphicalChild: Area,
    axisComponents: [
      {
        axisType: "xAxis",
        AxisComp: XAxis
      },
      {
        axisType: "yAxis",
        AxisComp: YAxis
      }
    ],
    formatAxisMap
  });
  return {ResponsiveContainer,AreaChart,BarChart,Legend,Tooltip,CartesianGrid,Area,Bar,XAxis,YAxis,Cell};
}
