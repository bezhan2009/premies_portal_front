var XLSX = {};
  XLSX.version = "0.18.5";
  var current_ansi = 1252, VALID_ANSI = [
    874,
    932,
    936,
    949,
    950,
    1250,
    1251,
    1252,
    1253,
    1254,
    1255,
    1256,
    1257,
    1258,
    1e4
  ], CS2CP = {
    0: 1252,
    1: 65001,
    2: 65001,
    77: 1e4,
    128: 932,
    129: 949,
    130: 1361,
    134: 936,
    136: 950,
    161: 1253,
    162: 1254,
    163: 1258,
    177: 1255,
    178: 1256,
    186: 1257,
    204: 1251,
    222: 874,
    238: 1250,
    255: 1252,
    69: 6969
  }, set_ansi = function(i) {
    VALID_ANSI.indexOf(i) != -1 && (current_ansi = CS2CP[0] = i);
  };
  function reset_ansi() {
    set_ansi(1252);
  }
  var set_cp = function(i) {
    set_ansi(i);
  };
  function reset_cp() {
    set_cp(1200), reset_ansi();
  }
  function char_codes(i) {
    for (var u = [], d = 0, f = i.length; d < f; ++d) u[d] = i.charCodeAt(d);
    return u;
  }
  function utf16leread(i) {
    for (var u = [], d = 0; d < i.length >> 1; ++d) u[d] = String.fromCharCode(i.charCodeAt(2 * d) + (i.charCodeAt(2 * d + 1) << 8));
    return u.join("");
  }
  function utf16beread(i) {
    for (var u = [], d = 0; d < i.length >> 1; ++d) u[d] = String.fromCharCode(i.charCodeAt(2 * d + 1) + (i.charCodeAt(2 * d) << 8));
    return u.join("");
  }
  var debom = function(i) {
    var u = i.charCodeAt(0), d = i.charCodeAt(1);
    return u == 255 && d == 254 ? utf16leread(i.slice(2)) : u == 254 && d == 255 ? utf16beread(i.slice(2)) : u == 65279 ? i.slice(1) : i;
  }, _getchar = function(u) {
    return String.fromCharCode(u);
  }, _getansi = function(u) {
    return String.fromCharCode(u);
  }, $cptable, Base64_map = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  function Base64_encode(i) {
    for (var u = "", d = 0, f = 0, p = 0, m = 0, h = 0, g = 0, v = 0, A = 0; A < i.length; ) d = i.charCodeAt(A++), m = d >> 2, f = i.charCodeAt(A++), h = (d & 3) << 4 | f >> 4, p = i.charCodeAt(A++), g = (f & 15) << 2 | p >> 6, v = p & 63, isNaN(f) ? g = v = 64 : isNaN(p) && (v = 64), u += Base64_map.charAt(m) + Base64_map.charAt(h) + Base64_map.charAt(g) + Base64_map.charAt(v);
    return u;
  }
  function Base64_decode(i) {
    var u = "", d = 0, f = 0, p = 0, m = 0, h = 0, g = 0, v = 0;
    i = i.replace(/[^\w\+\/\=]/g, "");
    for (var A = 0; A < i.length; ) m = Base64_map.indexOf(i.charAt(A++)), h = Base64_map.indexOf(i.charAt(A++)), d = m << 2 | h >> 4, u += String.fromCharCode(d), g = Base64_map.indexOf(i.charAt(A++)), f = (h & 15) << 4 | g >> 2, g !== 64 && (u += String.fromCharCode(f)), v = Base64_map.indexOf(i.charAt(A++)), p = (g & 3) << 6 | v, v !== 64 && (u += String.fromCharCode(p));
    return u;
  }
  var has_buf = (function() {
    return typeof Buffer < "u" && typeof process < "u" && typeof process.versions < "u" && !!process.versions.node;
  })(), Buffer_from = (function() {
    if (typeof Buffer < "u") {
      var i = !Buffer.from;
      if (!i) try {
        Buffer.from("foo", "utf8");
      } catch {
        i = true;
      }
      return i ? function(u, d) {
        return d ? new Buffer(u, d) : new Buffer(u);
      } : Buffer.from.bind(Buffer);
    }
    return function() {
    };
  })();
  function new_raw_buf(i) {
    return has_buf ? Buffer.alloc ? Buffer.alloc(i) : new Buffer(i) : typeof Uint8Array < "u" ? new Uint8Array(i) : new Array(i);
  }
  function new_unsafe_buf(i) {
    return has_buf ? Buffer.allocUnsafe ? Buffer.allocUnsafe(i) : new Buffer(i) : typeof Uint8Array < "u" ? new Uint8Array(i) : new Array(i);
  }
  var s2a = function(u) {
    return has_buf ? Buffer_from(u, "binary") : u.split("").map(function(d) {
      return d.charCodeAt(0) & 255;
    });
  };
  function s2ab(i) {
    if (typeof ArrayBuffer > "u") return s2a(i);
    for (var u = new ArrayBuffer(i.length), d = new Uint8Array(u), f = 0; f != i.length; ++f) d[f] = i.charCodeAt(f) & 255;
    return u;
  }
  function a2s(i) {
    if (Array.isArray(i)) return i.map(function(f) {
      return String.fromCharCode(f);
    }).join("");
    for (var u = [], d = 0; d < i.length; ++d) u[d] = String.fromCharCode(i[d]);
    return u.join("");
  }
  function a2u(i) {
    if (typeof Uint8Array > "u") throw new Error("Unsupported");
    return new Uint8Array(i);
  }
  function ab2a(i) {
    if (typeof ArrayBuffer > "u") throw new Error("Unsupported");
    if (i instanceof ArrayBuffer) return ab2a(new Uint8Array(i));
    for (var u = new Array(i.length), d = 0; d < i.length; ++d) u[d] = i[d];
    return u;
  }
  var bconcat = has_buf ? function(i) {
    return Buffer.concat(i.map(function(u) {
      return Buffer.isBuffer(u) ? u : Buffer_from(u);
    }));
  } : function(i) {
    if (typeof Uint8Array < "u") {
      var u = 0, d = 0;
      for (u = 0; u < i.length; ++u) d += i[u].length;
      var f = new Uint8Array(d), p = 0;
      for (u = 0, d = 0; u < i.length; d += p, ++u) if (p = i[u].length, i[u] instanceof Uint8Array) f.set(i[u], d);
      else {
        if (typeof i[u] == "string") throw "wtf";
        f.set(new Uint8Array(i[u]), d);
      }
      return f;
    }
    return [].concat.apply([], i.map(function(m) {
      return Array.isArray(m) ? m : [].slice.call(m);
    }));
  };
  function utf8decode(i) {
    for (var u = [], d = 0, f = i.length + 250, p = new_raw_buf(i.length + 255), m = 0; m < i.length; ++m) {
      var h = i.charCodeAt(m);
      if (h < 128) p[d++] = h;
      else if (h < 2048) p[d++] = 192 | h >> 6 & 31, p[d++] = 128 | h & 63;
      else if (h >= 55296 && h < 57344) {
        h = (h & 1023) + 64;
        var g = i.charCodeAt(++m) & 1023;
        p[d++] = 240 | h >> 8 & 7, p[d++] = 128 | h >> 2 & 63, p[d++] = 128 | g >> 6 & 15 | (h & 3) << 4, p[d++] = 128 | g & 63;
      } else p[d++] = 224 | h >> 12 & 15, p[d++] = 128 | h >> 6 & 63, p[d++] = 128 | h & 63;
      d > f && (u.push(p.slice(0, d)), d = 0, p = new_raw_buf(65535), f = 65530);
    }
    return u.push(p.slice(0, d)), bconcat(u);
  }
  var chr0 = /\u0000/g, chr1 = /[\u0001-\u0006]/g;
  function _strrev(i) {
    for (var u = "", d = i.length - 1; d >= 0; ) u += i.charAt(d--);
    return u;
  }
  function pad0(i, u) {
    var d = "" + i;
    return d.length >= u ? d : fill("0", u - d.length) + d;
  }
  function pad_(i, u) {
    var d = "" + i;
    return d.length >= u ? d : fill(" ", u - d.length) + d;
  }
  function rpad_(i, u) {
    var d = "" + i;
    return d.length >= u ? d : d + fill(" ", u - d.length);
  }
  function pad0r1(i, u) {
    var d = "" + Math.round(i);
    return d.length >= u ? d : fill("0", u - d.length) + d;
  }
  function pad0r2(i, u) {
    var d = "" + i;
    return d.length >= u ? d : fill("0", u - d.length) + d;
  }
  var p2_32 = Math.pow(2, 32);
  function pad0r(i, u) {
    if (i > p2_32 || i < -p2_32) return pad0r1(i, u);
    var d = Math.round(i);
    return pad0r2(d, u);
  }
  function SSF_isgeneral(i, u) {
    return u = u || 0, i.length >= 7 + u && (i.charCodeAt(u) | 32) === 103 && (i.charCodeAt(u + 1) | 32) === 101 && (i.charCodeAt(u + 2) | 32) === 110 && (i.charCodeAt(u + 3) | 32) === 101 && (i.charCodeAt(u + 4) | 32) === 114 && (i.charCodeAt(u + 5) | 32) === 97 && (i.charCodeAt(u + 6) | 32) === 108;
  }
  var days = [
    [
      "Sun",
      "Sunday"
    ],
    [
      "Mon",
      "Monday"
    ],
    [
      "Tue",
      "Tuesday"
    ],
    [
      "Wed",
      "Wednesday"
    ],
    [
      "Thu",
      "Thursday"
    ],
    [
      "Fri",
      "Friday"
    ],
    [
      "Sat",
      "Saturday"
    ]
  ], months = [
    [
      "J",
      "Jan",
      "January"
    ],
    [
      "F",
      "Feb",
      "February"
    ],
    [
      "M",
      "Mar",
      "March"
    ],
    [
      "A",
      "Apr",
      "April"
    ],
    [
      "M",
      "May",
      "May"
    ],
    [
      "J",
      "Jun",
      "June"
    ],
    [
      "J",
      "Jul",
      "July"
    ],
    [
      "A",
      "Aug",
      "August"
    ],
    [
      "S",
      "Sep",
      "September"
    ],
    [
      "O",
      "Oct",
      "October"
    ],
    [
      "N",
      "Nov",
      "November"
    ],
    [
      "D",
      "Dec",
      "December"
    ]
  ];
  function SSF_init_table(i) {
    return i || (i = {}), i[0] = "General", i[1] = "0", i[2] = "0.00", i[3] = "#,##0", i[4] = "#,##0.00", i[9] = "0%", i[10] = "0.00%", i[11] = "0.00E+00", i[12] = "# ?/?", i[13] = "# ??/??", i[14] = "m/d/yy", i[15] = "d-mmm-yy", i[16] = "d-mmm", i[17] = "mmm-yy", i[18] = "h:mm AM/PM", i[19] = "h:mm:ss AM/PM", i[20] = "h:mm", i[21] = "h:mm:ss", i[22] = "m/d/yy h:mm", i[37] = "#,##0 ;(#,##0)", i[38] = "#,##0 ;[Red](#,##0)", i[39] = "#,##0.00;(#,##0.00)", i[40] = "#,##0.00;[Red](#,##0.00)", i[45] = "mm:ss", i[46] = "[h]:mm:ss", i[47] = "mmss.0", i[48] = "##0.0E+0", i[49] = "@", i[56] = '"\u4E0A\u5348/\u4E0B\u5348 "hh"\u6642"mm"\u5206"ss"\u79D2 "', i;
  }
  var table_fmt = {
    0: "General",
    1: "0",
    2: "0.00",
    3: "#,##0",
    4: "#,##0.00",
    9: "0%",
    10: "0.00%",
    11: "0.00E+00",
    12: "# ?/?",
    13: "# ??/??",
    14: "m/d/yy",
    15: "d-mmm-yy",
    16: "d-mmm",
    17: "mmm-yy",
    18: "h:mm AM/PM",
    19: "h:mm:ss AM/PM",
    20: "h:mm",
    21: "h:mm:ss",
    22: "m/d/yy h:mm",
    37: "#,##0 ;(#,##0)",
    38: "#,##0 ;[Red](#,##0)",
    39: "#,##0.00;(#,##0.00)",
    40: "#,##0.00;[Red](#,##0.00)",
    45: "mm:ss",
    46: "[h]:mm:ss",
    47: "mmss.0",
    48: "##0.0E+0",
    49: "@",
    56: '"\u4E0A\u5348/\u4E0B\u5348 "hh"\u6642"mm"\u5206"ss"\u79D2 "'
  }, SSF_default_map = {
    5: 37,
    6: 38,
    7: 39,
    8: 40,
    23: 0,
    24: 0,
    25: 0,
    26: 0,
    27: 14,
    28: 14,
    29: 14,
    30: 14,
    31: 14,
    50: 14,
    51: 14,
    52: 14,
    53: 14,
    54: 14,
    55: 14,
    56: 14,
    57: 14,
    58: 14,
    59: 1,
    60: 2,
    61: 3,
    62: 4,
    67: 9,
    68: 10,
    69: 12,
    70: 13,
    71: 14,
    72: 14,
    73: 15,
    74: 16,
    75: 17,
    76: 20,
    77: 21,
    78: 22,
    79: 45,
    80: 46,
    81: 47,
    82: 0
  }, SSF_default_str = {
    5: '"$"#,##0_);\\("$"#,##0\\)',
    63: '"$"#,##0_);\\("$"#,##0\\)',
    6: '"$"#,##0_);[Red]\\("$"#,##0\\)',
    64: '"$"#,##0_);[Red]\\("$"#,##0\\)',
    7: '"$"#,##0.00_);\\("$"#,##0.00\\)',
    65: '"$"#,##0.00_);\\("$"#,##0.00\\)',
    8: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    66: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    41: '_(* #,##0_);_(* \\(#,##0\\);_(* "-"_);_(@_)',
    42: '_("$"* #,##0_);_("$"* \\(#,##0\\);_("$"* "-"_);_(@_)',
    43: '_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',
    44: '_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)'
  };
  function SSF_frac(i, u, d) {
    for (var f = i < 0 ? -1 : 1, p = i * f, m = 0, h = 1, g = 0, v = 1, A = 0, b = 0, E = Math.floor(p); A < u && (E = Math.floor(p), g = E * h + m, b = E * A + v, !(p - E < 5e-8)); ) p = 1 / (p - E), m = h, h = g, v = A, A = b;
    if (b > u && (A > u ? (b = v, g = m) : (b = A, g = h)), !d) return [
      0,
      f * g,
      b
    ];
    var j = Math.floor(f * g / b);
    return [
      j,
      f * g - j * b,
      b
    ];
  }
  function SSF_parse_date_code(i, u, d) {
    if (i > 2958465 || i < 0) return null;
    var f = i | 0, p = Math.floor(86400 * (i - f)), m = 0, h = [], g = {
      D: f,
      T: p,
      u: 86400 * (i - f) - p,
      y: 0,
      m: 0,
      d: 0,
      H: 0,
      M: 0,
      S: 0,
      q: 0
    };
    if (Math.abs(g.u) < 1e-6 && (g.u = 0), u && u.date1904 && (f += 1462), g.u > 0.9999 && (g.u = 0, ++p == 86400 && (g.T = p = 0, ++f, ++g.D)), f === 60) h = d ? [
      1317,
      10,
      29
    ] : [
      1900,
      2,
      29
    ], m = 3;
    else if (f === 0) h = d ? [
      1317,
      8,
      29
    ] : [
      1900,
      1,
      0
    ], m = 6;
    else {
      f > 60 && --f;
      var v = new Date(1900, 0, 1);
      v.setDate(v.getDate() + f - 1), h = [
        v.getFullYear(),
        v.getMonth() + 1,
        v.getDate()
      ], m = v.getDay(), f < 60 && (m = (m + 6) % 7), d && (m = SSF_fix_hijri(v, h));
    }
    return g.y = h[0], g.m = h[1], g.d = h[2], g.S = p % 60, p = Math.floor(p / 60), g.M = p % 60, p = Math.floor(p / 60), g.H = p, g.q = m, g;
  }
  var SSFbasedate = new Date(1899, 11, 31, 0, 0, 0), SSFdnthresh = SSFbasedate.getTime(), SSFbase1904 = new Date(1900, 2, 1, 0, 0, 0);
  function datenum_local(i, u) {
    var d = i.getTime();
    return u ? d -= 1461 * 24 * 60 * 60 * 1e3 : i >= SSFbase1904 && (d += 1440 * 60 * 1e3), (d - (SSFdnthresh + (i.getTimezoneOffset() - SSFbasedate.getTimezoneOffset()) * 6e4)) / (1440 * 60 * 1e3);
  }
  function SSF_strip_decimal(i) {
    return i.indexOf(".") == -1 ? i : i.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
  }
  function SSF_normalize_exp(i) {
    return i.indexOf("E") == -1 ? i : i.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2");
  }
  function SSF_small_exp(i) {
    var u = i < 0 ? 12 : 11, d = SSF_strip_decimal(i.toFixed(12));
    return d.length <= u || (d = i.toPrecision(10), d.length <= u) ? d : i.toExponential(5);
  }
  function SSF_large_exp(i) {
    var u = SSF_strip_decimal(i.toFixed(11));
    return u.length > (i < 0 ? 12 : 11) || u === "0" || u === "-0" ? i.toPrecision(6) : u;
  }
  function SSF_general_num(i) {
    var u = Math.floor(Math.log(Math.abs(i)) * Math.LOG10E), d;
    return u >= -4 && u <= -1 ? d = i.toPrecision(10 + u) : Math.abs(u) <= 9 ? d = SSF_small_exp(i) : u === 10 ? d = i.toFixed(10).substr(0, 12) : d = SSF_large_exp(i), SSF_strip_decimal(SSF_normalize_exp(d.toUpperCase()));
  }
  function SSF_general(i, u) {
    switch (typeof i) {
      case "string":
        return i;
      case "boolean":
        return i ? "TRUE" : "FALSE";
      case "number":
        return (i | 0) === i ? i.toString(10) : SSF_general_num(i);
      case "undefined":
        return "";
      case "object":
        if (i == null) return "";
        if (i instanceof Date) return SSF_format(14, datenum_local(i, u && u.date1904), u);
    }
    throw new Error("unsupported value in General format: " + i);
  }
  function SSF_fix_hijri(i, u) {
    u[0] -= 581;
    var d = i.getDay();
    return i < 60 && (d = (d + 6) % 7), d;
  }
  function SSF_write_date(i, u, d, f) {
    var p = "", m = 0, h = 0, g = d.y, v, A = 0;
    switch (i) {
      case 98:
        g = d.y + 543;
      case 121:
        switch (u.length) {
          case 1:
          case 2:
            v = g % 100, A = 2;
            break;
          default:
            v = g % 1e4, A = 4;
            break;
        }
        break;
      case 109:
        switch (u.length) {
          case 1:
          case 2:
            v = d.m, A = u.length;
            break;
          case 3:
            return months[d.m - 1][1];
          case 5:
            return months[d.m - 1][0];
          default:
            return months[d.m - 1][2];
        }
        break;
      case 100:
        switch (u.length) {
          case 1:
          case 2:
            v = d.d, A = u.length;
            break;
          case 3:
            return days[d.q][0];
          default:
            return days[d.q][1];
        }
        break;
      case 104:
        switch (u.length) {
          case 1:
          case 2:
            v = 1 + (d.H + 11) % 12, A = u.length;
            break;
          default:
            throw "bad hour format: " + u;
        }
        break;
      case 72:
        switch (u.length) {
          case 1:
          case 2:
            v = d.H, A = u.length;
            break;
          default:
            throw "bad hour format: " + u;
        }
        break;
      case 77:
        switch (u.length) {
          case 1:
          case 2:
            v = d.M, A = u.length;
            break;
          default:
            throw "bad minute format: " + u;
        }
        break;
      case 115:
        if (u != "s" && u != "ss" && u != ".0" && u != ".00" && u != ".000") throw "bad second format: " + u;
        return d.u === 0 && (u == "s" || u == "ss") ? pad0(d.S, u.length) : (f >= 2 ? h = f === 3 ? 1e3 : 100 : h = f === 1 ? 10 : 1, m = Math.round(h * (d.S + d.u)), m >= 60 * h && (m = 0), u === "s" ? m === 0 ? "0" : "" + m / h : (p = pad0(m, 2 + f), u === "ss" ? p.substr(0, 2) : "." + p.substr(2, u.length - 1)));
      case 90:
        switch (u) {
          case "[h]":
          case "[hh]":
            v = d.D * 24 + d.H;
            break;
          case "[m]":
          case "[mm]":
            v = (d.D * 24 + d.H) * 60 + d.M;
            break;
          case "[s]":
          case "[ss]":
            v = ((d.D * 24 + d.H) * 60 + d.M) * 60 + Math.round(d.S + d.u);
            break;
          default:
            throw "bad abstime format: " + u;
        }
        A = u.length === 3 ? 1 : 2;
        break;
      case 101:
        v = g, A = 1;
        break;
    }
    var b = A > 0 ? pad0(v, A) : "";
    return b;
  }
  function commaify(i) {
    var u = 3;
    if (i.length <= u) return i;
    for (var d = i.length % u, f = i.substr(0, d); d != i.length; d += u) f += (f.length > 0 ? "," : "") + i.substr(d, u);
    return f;
  }
  var pct1 = /%/g;
  function write_num_pct(i, u, d) {
    var f = u.replace(pct1, ""), p = u.length - f.length;
    return write_num(i, f, d * Math.pow(10, 2 * p)) + fill("%", p);
  }
  function write_num_cm(i, u, d) {
    for (var f = u.length - 1; u.charCodeAt(f - 1) === 44; ) --f;
    return write_num(i, u.substr(0, f), d / Math.pow(10, 3 * (u.length - f)));
  }
  function write_num_exp(i, u) {
    var d, f = i.indexOf("E") - i.indexOf(".") - 1;
    if (i.match(/^#+0.0E\+0$/)) {
      if (u == 0) return "0.0E+0";
      if (u < 0) return "-" + write_num_exp(i, -u);
      var p = i.indexOf(".");
      p === -1 && (p = i.indexOf("E"));
      var m = Math.floor(Math.log(u) * Math.LOG10E) % p;
      if (m < 0 && (m += p), d = (u / Math.pow(10, m)).toPrecision(f + 1 + (p + m) % p), d.indexOf("e") === -1) {
        var h = Math.floor(Math.log(u) * Math.LOG10E);
        for (d.indexOf(".") === -1 ? d = d.charAt(0) + "." + d.substr(1) + "E+" + (h - d.length + m) : d += "E+" + (h - m); d.substr(0, 2) === "0."; ) d = d.charAt(0) + d.substr(2, p) + "." + d.substr(2 + p), d = d.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
        d = d.replace(/\+-/, "-");
      }
      d = d.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(g, v, A, b) {
        return v + A + b.substr(0, (p + m) % p) + "." + b.substr(m) + "E";
      });
    } else d = u.toExponential(f);
    return i.match(/E\+00$/) && d.match(/e[+-]\d$/) && (d = d.substr(0, d.length - 1) + "0" + d.charAt(d.length - 1)), i.match(/E\-/) && d.match(/e\+/) && (d = d.replace(/e\+/, "e")), d.replace("e", "E");
  }
  var frac1 = /# (\?+)( ?)\/( ?)(\d+)/;
  function write_num_f1(i, u, d) {
    var f = parseInt(i[4], 10), p = Math.round(u * f), m = Math.floor(p / f), h = p - m * f, g = f;
    return d + (m === 0 ? "" : "" + m) + " " + (h === 0 ? fill(" ", i[1].length + 1 + i[4].length) : pad_(h, i[1].length) + i[2] + "/" + i[3] + pad0(g, i[4].length));
  }
  function write_num_f2(i, u, d) {
    return d + (u === 0 ? "" : "" + u) + fill(" ", i[1].length + 2 + i[4].length);
  }
  var dec1 = /^#*0*\.([0#]+)/, closeparen = /\).*[0#]/, phone = /\(###\) ###\\?-####/;
  function hashq(i) {
    for (var u = "", d, f = 0; f != i.length; ++f) switch (d = i.charCodeAt(f)) {
      case 35:
        break;
      case 63:
        u += " ";
        break;
      case 48:
        u += "0";
        break;
      default:
        u += String.fromCharCode(d);
    }
    return u;
  }
  function rnd(i, u) {
    var d = Math.pow(10, u);
    return "" + Math.round(i * d) / d;
  }
  function dec(i, u) {
    var d = i - Math.floor(i), f = Math.pow(10, u);
    return u < ("" + Math.round(d * f)).length ? 0 : Math.round(d * f);
  }
  function carry(i, u) {
    return u < ("" + Math.round((i - Math.floor(i)) * Math.pow(10, u))).length ? 1 : 0;
  }
  function flr(i) {
    return i < 2147483647 && i > -2147483648 ? "" + (i >= 0 ? i | 0 : i - 1 | 0) : "" + Math.floor(i);
  }
  function write_num_flt(i, u, d) {
    if (i.charCodeAt(0) === 40 && !u.match(closeparen)) {
      var f = u.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
      return d >= 0 ? write_num_flt("n", f, d) : "(" + write_num_flt("n", f, -d) + ")";
    }
    if (u.charCodeAt(u.length - 1) === 44) return write_num_cm(i, u, d);
    if (u.indexOf("%") !== -1) return write_num_pct(i, u, d);
    if (u.indexOf("E") !== -1) return write_num_exp(u, d);
    if (u.charCodeAt(0) === 36) return "$" + write_num_flt(i, u.substr(u.charAt(1) == " " ? 2 : 1), d);
    var p, m, h, g, v = Math.abs(d), A = d < 0 ? "-" : "";
    if (u.match(/^00+$/)) return A + pad0r(v, u.length);
    if (u.match(/^[#?]+$/)) return p = pad0r(d, 0), p === "0" && (p = ""), p.length > u.length ? p : hashq(u.substr(0, u.length - p.length)) + p;
    if (m = u.match(frac1)) return write_num_f1(m, v, A);
    if (u.match(/^#+0+$/)) return A + pad0r(v, u.length - u.indexOf("0"));
    if (m = u.match(dec1)) return p = rnd(d, m[1].length).replace(/^([^\.]+)$/, "$1." + hashq(m[1])).replace(/\.$/, "." + hashq(m[1])).replace(/\.(\d*)$/, function(S, C) {
      return "." + C + fill("0", hashq(m[1]).length - C.length);
    }), u.indexOf("0.") !== -1 ? p : p.replace(/^0\./, ".");
    if (u = u.replace(/^#+([0.])/, "$1"), m = u.match(/^(0*)\.(#*)$/)) return A + rnd(v, m[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, m[1].length ? "0." : ".");
    if (m = u.match(/^#{1,3},##0(\.?)$/)) return A + commaify(pad0r(v, 0));
    if (m = u.match(/^#,##0\.([#0]*0)$/)) return d < 0 ? "-" + write_num_flt(i, u, -d) : commaify("" + (Math.floor(d) + carry(d, m[1].length))) + "." + pad0(dec(d, m[1].length), m[1].length);
    if (m = u.match(/^#,#*,#0/)) return write_num_flt(i, u.replace(/^#,#*,/, ""), d);
    if (m = u.match(/^([0#]+)(\\?-([0#]+))+$/)) return p = _strrev(write_num_flt(i, u.replace(/[\\-]/g, ""), d)), h = 0, _strrev(_strrev(u.replace(/\\/g, "")).replace(/[0#]/g, function(S) {
      return h < p.length ? p.charAt(h++) : S === "0" ? "0" : "";
    }));
    if (u.match(phone)) return p = write_num_flt(i, "##########", d), "(" + p.substr(0, 3) + ") " + p.substr(3, 3) + "-" + p.substr(6);
    var b = "";
    if (m = u.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)) return h = Math.min(m[4].length, 7), g = SSF_frac(v, Math.pow(10, h) - 1, false), p = "" + A, b = write_num("n", m[1], g[1]), b.charAt(b.length - 1) == " " && (b = b.substr(0, b.length - 1) + "0"), p += b + m[2] + "/" + m[3], b = rpad_(g[2], h), b.length < m[4].length && (b = hashq(m[4].substr(m[4].length - b.length)) + b), p += b, p;
    if (m = u.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)) return h = Math.min(Math.max(m[1].length, m[4].length), 7), g = SSF_frac(v, Math.pow(10, h) - 1, true), A + (g[0] || (g[1] ? "" : "0")) + " " + (g[1] ? pad_(g[1], h) + m[2] + "/" + m[3] + rpad_(g[2], h) : fill(" ", 2 * h + 1 + m[2].length + m[3].length));
    if (m = u.match(/^[#0?]+$/)) return p = pad0r(d, 0), u.length <= p.length ? p : hashq(u.substr(0, u.length - p.length)) + p;
    if (m = u.match(/^([#0?]+)\.([#0]+)$/)) {
      p = "" + d.toFixed(Math.min(m[2].length, 10)).replace(/([^0])0+$/, "$1"), h = p.indexOf(".");
      var E = u.indexOf(".") - h, j = u.length - p.length - E;
      return hashq(u.substr(0, E) + p + u.substr(u.length - j));
    }
    if (m = u.match(/^00,000\.([#0]*0)$/)) return h = dec(d, m[1].length), d < 0 ? "-" + write_num_flt(i, u, -d) : commaify(flr(d)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(S) {
      return "00," + (S.length < 3 ? pad0(0, 3 - S.length) : "") + S;
    }) + "." + pad0(h, m[1].length);
    switch (u) {
      case "###,##0.00":
        return write_num_flt(i, "#,##0.00", d);
      case "###,###":
      case "##,###":
      case "#,###":
        var w = commaify(pad0r(v, 0));
        return w !== "0" ? A + w : "";
      case "###,###.00":
        return write_num_flt(i, "###,##0.00", d).replace(/^0\./, ".");
      case "#,###.00":
        return write_num_flt(i, "#,##0.00", d).replace(/^0\./, ".");
    }
    throw new Error("unsupported format |" + u + "|");
  }
  function write_num_cm2(i, u, d) {
    for (var f = u.length - 1; u.charCodeAt(f - 1) === 44; ) --f;
    return write_num(i, u.substr(0, f), d / Math.pow(10, 3 * (u.length - f)));
  }
  function write_num_pct2(i, u, d) {
    var f = u.replace(pct1, ""), p = u.length - f.length;
    return write_num(i, f, d * Math.pow(10, 2 * p)) + fill("%", p);
  }
  function write_num_exp2(i, u) {
    var d, f = i.indexOf("E") - i.indexOf(".") - 1;
    if (i.match(/^#+0.0E\+0$/)) {
      if (u == 0) return "0.0E+0";
      if (u < 0) return "-" + write_num_exp2(i, -u);
      var p = i.indexOf(".");
      p === -1 && (p = i.indexOf("E"));
      var m = Math.floor(Math.log(u) * Math.LOG10E) % p;
      if (m < 0 && (m += p), d = (u / Math.pow(10, m)).toPrecision(f + 1 + (p + m) % p), !d.match(/[Ee]/)) {
        var h = Math.floor(Math.log(u) * Math.LOG10E);
        d.indexOf(".") === -1 ? d = d.charAt(0) + "." + d.substr(1) + "E+" + (h - d.length + m) : d += "E+" + (h - m), d = d.replace(/\+-/, "-");
      }
      d = d.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(g, v, A, b) {
        return v + A + b.substr(0, (p + m) % p) + "." + b.substr(m) + "E";
      });
    } else d = u.toExponential(f);
    return i.match(/E\+00$/) && d.match(/e[+-]\d$/) && (d = d.substr(0, d.length - 1) + "0" + d.charAt(d.length - 1)), i.match(/E\-/) && d.match(/e\+/) && (d = d.replace(/e\+/, "e")), d.replace("e", "E");
  }
  function write_num_int(i, u, d) {
    if (i.charCodeAt(0) === 40 && !u.match(closeparen)) {
      var f = u.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
      return d >= 0 ? write_num_int("n", f, d) : "(" + write_num_int("n", f, -d) + ")";
    }
    if (u.charCodeAt(u.length - 1) === 44) return write_num_cm2(i, u, d);
    if (u.indexOf("%") !== -1) return write_num_pct2(i, u, d);
    if (u.indexOf("E") !== -1) return write_num_exp2(u, d);
    if (u.charCodeAt(0) === 36) return "$" + write_num_int(i, u.substr(u.charAt(1) == " " ? 2 : 1), d);
    var p, m, h, g, v = Math.abs(d), A = d < 0 ? "-" : "";
    if (u.match(/^00+$/)) return A + pad0(v, u.length);
    if (u.match(/^[#?]+$/)) return p = "" + d, d === 0 && (p = ""), p.length > u.length ? p : hashq(u.substr(0, u.length - p.length)) + p;
    if (m = u.match(frac1)) return write_num_f2(m, v, A);
    if (u.match(/^#+0+$/)) return A + pad0(v, u.length - u.indexOf("0"));
    if (m = u.match(dec1)) return p = ("" + d).replace(/^([^\.]+)$/, "$1." + hashq(m[1])).replace(/\.$/, "." + hashq(m[1])), p = p.replace(/\.(\d*)$/, function(S, C) {
      return "." + C + fill("0", hashq(m[1]).length - C.length);
    }), u.indexOf("0.") !== -1 ? p : p.replace(/^0\./, ".");
    if (u = u.replace(/^#+([0.])/, "$1"), m = u.match(/^(0*)\.(#*)$/)) return A + ("" + v).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, m[1].length ? "0." : ".");
    if (m = u.match(/^#{1,3},##0(\.?)$/)) return A + commaify("" + v);
    if (m = u.match(/^#,##0\.([#0]*0)$/)) return d < 0 ? "-" + write_num_int(i, u, -d) : commaify("" + d) + "." + fill("0", m[1].length);
    if (m = u.match(/^#,#*,#0/)) return write_num_int(i, u.replace(/^#,#*,/, ""), d);
    if (m = u.match(/^([0#]+)(\\?-([0#]+))+$/)) return p = _strrev(write_num_int(i, u.replace(/[\\-]/g, ""), d)), h = 0, _strrev(_strrev(u.replace(/\\/g, "")).replace(/[0#]/g, function(S) {
      return h < p.length ? p.charAt(h++) : S === "0" ? "0" : "";
    }));
    if (u.match(phone)) return p = write_num_int(i, "##########", d), "(" + p.substr(0, 3) + ") " + p.substr(3, 3) + "-" + p.substr(6);
    var b = "";
    if (m = u.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)) return h = Math.min(m[4].length, 7), g = SSF_frac(v, Math.pow(10, h) - 1, false), p = "" + A, b = write_num("n", m[1], g[1]), b.charAt(b.length - 1) == " " && (b = b.substr(0, b.length - 1) + "0"), p += b + m[2] + "/" + m[3], b = rpad_(g[2], h), b.length < m[4].length && (b = hashq(m[4].substr(m[4].length - b.length)) + b), p += b, p;
    if (m = u.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)) return h = Math.min(Math.max(m[1].length, m[4].length), 7), g = SSF_frac(v, Math.pow(10, h) - 1, true), A + (g[0] || (g[1] ? "" : "0")) + " " + (g[1] ? pad_(g[1], h) + m[2] + "/" + m[3] + rpad_(g[2], h) : fill(" ", 2 * h + 1 + m[2].length + m[3].length));
    if (m = u.match(/^[#0?]+$/)) return p = "" + d, u.length <= p.length ? p : hashq(u.substr(0, u.length - p.length)) + p;
    if (m = u.match(/^([#0]+)\.([#0]+)$/)) {
      p = "" + d.toFixed(Math.min(m[2].length, 10)).replace(/([^0])0+$/, "$1"), h = p.indexOf(".");
      var E = u.indexOf(".") - h, j = u.length - p.length - E;
      return hashq(u.substr(0, E) + p + u.substr(u.length - j));
    }
    if (m = u.match(/^00,000\.([#0]*0)$/)) return d < 0 ? "-" + write_num_int(i, u, -d) : commaify("" + d).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(S) {
      return "00," + (S.length < 3 ? pad0(0, 3 - S.length) : "") + S;
    }) + "." + pad0(0, m[1].length);
    switch (u) {
      case "###,###":
      case "##,###":
      case "#,###":
        var w = commaify("" + v);
        return w !== "0" ? A + w : "";
      default:
        if (u.match(/\.[0#?]*$/)) return write_num_int(i, u.slice(0, u.lastIndexOf(".")), d) + hashq(u.slice(u.lastIndexOf(".")));
    }
    throw new Error("unsupported format |" + u + "|");
  }
  function write_num(i, u, d) {
    return (d | 0) === d ? write_num_int(i, u, d) : write_num_flt(i, u, d);
  }
  function SSF_split_fmt(i) {
    for (var u = [], d = false, f = 0, p = 0; f < i.length; ++f) switch (i.charCodeAt(f)) {
      case 34:
        d = !d;
        break;
      case 95:
      case 42:
      case 92:
        ++f;
        break;
      case 59:
        u[u.length] = i.substr(p, f - p), p = f + 1;
    }
    if (u[u.length] = i.substr(p), d === true) throw new Error("Format |" + i + "| unterminated string ");
    return u;
  }
  var SSF_abstime = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
  function fmt_is_date(i) {
    for (var u = 0, d = "", f = ""; u < i.length; ) switch (d = i.charAt(u)) {
      case "G":
        SSF_isgeneral(i, u) && (u += 6), u++;
        break;
      case '"':
        for (; i.charCodeAt(++u) !== 34 && u < i.length; ) ;
        ++u;
        break;
      case "\\":
        u += 2;
        break;
      case "_":
        u += 2;
        break;
      case "@":
        ++u;
        break;
      case "B":
      case "b":
        if (i.charAt(u + 1) === "1" || i.charAt(u + 1) === "2") return true;
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        return true;
      case "A":
      case "a":
      case "\u4E0A":
        if (i.substr(u, 3).toUpperCase() === "A/P" || i.substr(u, 5).toUpperCase() === "AM/PM" || i.substr(u, 5).toUpperCase() === "\u4E0A\u5348/\u4E0B\u5348") return true;
        ++u;
        break;
      case "[":
        for (f = d; i.charAt(u++) !== "]" && u < i.length; ) f += i.charAt(u);
        if (f.match(SSF_abstime)) return true;
        break;
      case ".":
      case "0":
      case "#":
        for (; u < i.length && ("0#?.,E+-%".indexOf(d = i.charAt(++u)) > -1 || d == "\\" && i.charAt(u + 1) == "-" && "0#".indexOf(i.charAt(u + 2)) > -1); ) ;
        break;
      case "?":
        for (; i.charAt(++u) === d; ) ;
        break;
      case "*":
        ++u, (i.charAt(u) == " " || i.charAt(u) == "*") && ++u;
        break;
      case "(":
      case ")":
        ++u;
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        for (; u < i.length && "0123456789".indexOf(i.charAt(++u)) > -1; ) ;
        break;
      case " ":
        ++u;
        break;
      default:
        ++u;
        break;
    }
    return false;
  }
  function eval_fmt(i, u, d, f) {
    for (var p = [], m = "", h = 0, g = "", v = "t", A, b, E, j = "H"; h < i.length; ) switch (g = i.charAt(h)) {
      case "G":
        if (!SSF_isgeneral(i, h)) throw new Error("unrecognized character " + g + " in " + i);
        p[p.length] = {
          t: "G",
          v: "General"
        }, h += 7;
        break;
      case '"':
        for (m = ""; (E = i.charCodeAt(++h)) !== 34 && h < i.length; ) m += String.fromCharCode(E);
        p[p.length] = {
          t: "t",
          v: m
        }, ++h;
        break;
      case "\\":
        var w = i.charAt(++h), S = w === "(" || w === ")" ? w : "t";
        p[p.length] = {
          t: S,
          v: w
        }, ++h;
        break;
      case "_":
        p[p.length] = {
          t: "t",
          v: " "
        }, h += 2;
        break;
      case "@":
        p[p.length] = {
          t: "T",
          v: u
        }, ++h;
        break;
      case "B":
      case "b":
        if (i.charAt(h + 1) === "1" || i.charAt(h + 1) === "2") {
          if (A == null && (A = SSF_parse_date_code(u, d, i.charAt(h + 1) === "2"), A == null)) return "";
          p[p.length] = {
            t: "X",
            v: i.substr(h, 2)
          }, v = g, h += 2;
          break;
        }
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
        g = g.toLowerCase();
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        if (u < 0 || A == null && (A = SSF_parse_date_code(u, d), A == null)) return "";
        for (m = g; ++h < i.length && i.charAt(h).toLowerCase() === g; ) m += g;
        g === "m" && v.toLowerCase() === "h" && (g = "M"), g === "h" && (g = j), p[p.length] = {
          t: g,
          v: m
        }, v = g;
        break;
      case "A":
      case "a":
      case "\u4E0A":
        var C = {
          t: g,
          v: g
        };
        if (A == null && (A = SSF_parse_date_code(u, d)), i.substr(h, 3).toUpperCase() === "A/P" ? (A != null && (C.v = A.H >= 12 ? "P" : "A"), C.t = "T", j = "h", h += 3) : i.substr(h, 5).toUpperCase() === "AM/PM" ? (A != null && (C.v = A.H >= 12 ? "PM" : "AM"), C.t = "T", h += 5, j = "h") : i.substr(h, 5).toUpperCase() === "\u4E0A\u5348/\u4E0B\u5348" ? (A != null && (C.v = A.H >= 12 ? "\u4E0B\u5348" : "\u4E0A\u5348"), C.t = "T", h += 5, j = "h") : (C.t = "t", ++h), A == null && C.t === "T") return "";
        p[p.length] = C, v = g;
        break;
      case "[":
        for (m = g; i.charAt(h++) !== "]" && h < i.length; ) m += i.charAt(h);
        if (m.slice(-1) !== "]") throw 'unterminated "[" block: |' + m + "|";
        if (m.match(SSF_abstime)) {
          if (A == null && (A = SSF_parse_date_code(u, d), A == null)) return "";
          p[p.length] = {
            t: "Z",
            v: m.toLowerCase()
          }, v = m.charAt(1);
        } else m.indexOf("$") > -1 && (m = (m.match(/\$([^-\[\]]*)/) || [])[1] || "$", fmt_is_date(i) || (p[p.length] = {
          t: "t",
          v: m
        }));
        break;
      case ".":
        if (A != null) {
          for (m = g; ++h < i.length && (g = i.charAt(h)) === "0"; ) m += g;
          p[p.length] = {
            t: "s",
            v: m
          };
          break;
        }
      case "0":
      case "#":
        for (m = g; ++h < i.length && "0#?.,E+-%".indexOf(g = i.charAt(h)) > -1; ) m += g;
        p[p.length] = {
          t: "n",
          v: m
        };
        break;
      case "?":
        for (m = g; i.charAt(++h) === g; ) m += g;
        p[p.length] = {
          t: g,
          v: m
        }, v = g;
        break;
      case "*":
        ++h, (i.charAt(h) == " " || i.charAt(h) == "*") && ++h;
        break;
      case "(":
      case ")":
        p[p.length] = {
          t: f === 1 ? "t" : g,
          v: g
        }, ++h;
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        for (m = g; h < i.length && "0123456789".indexOf(i.charAt(++h)) > -1; ) m += i.charAt(h);
        p[p.length] = {
          t: "D",
          v: m
        };
        break;
      case " ":
        p[p.length] = {
          t: g,
          v: g
        }, ++h;
        break;
      case "$":
        p[p.length] = {
          t: "t",
          v: "$"
        }, ++h;
        break;
      default:
        if (",$-+/():!^&'~{}<>=\u20ACacfijklopqrtuvwxzP".indexOf(g) === -1) throw new Error("unrecognized character " + g + " in " + i);
        p[p.length] = {
          t: "t",
          v: g
        }, ++h;
        break;
    }
    var _ = 0, R = 0, D;
    for (h = p.length - 1, v = "t"; h >= 0; --h) switch (p[h].t) {
      case "h":
      case "H":
        p[h].t = j, v = "h", _ < 1 && (_ = 1);
        break;
      case "s":
        (D = p[h].v.match(/\.0+$/)) && (R = Math.max(R, D[0].length - 1)), _ < 3 && (_ = 3);
      case "d":
      case "y":
      case "M":
      case "e":
        v = p[h].t;
        break;
      case "m":
        v === "s" && (p[h].t = "M", _ < 2 && (_ = 2));
        break;
      case "X":
        break;
      case "Z":
        _ < 1 && p[h].v.match(/[Hh]/) && (_ = 1), _ < 2 && p[h].v.match(/[Mm]/) && (_ = 2), _ < 3 && p[h].v.match(/[Ss]/) && (_ = 3);
    }
    switch (_) {
      case 0:
        break;
      case 1:
        A.u >= 0.5 && (A.u = 0, ++A.S), A.S >= 60 && (A.S = 0, ++A.M), A.M >= 60 && (A.M = 0, ++A.H);
        break;
      case 2:
        A.u >= 0.5 && (A.u = 0, ++A.S), A.S >= 60 && (A.S = 0, ++A.M);
        break;
    }
    var T = "", O;
    for (h = 0; h < p.length; ++h) switch (p[h].t) {
      case "t":
      case "T":
      case " ":
      case "D":
        break;
      case "X":
        p[h].v = "", p[h].t = ";";
        break;
      case "d":
      case "m":
      case "y":
      case "h":
      case "H":
      case "M":
      case "s":
      case "e":
      case "b":
      case "Z":
        p[h].v = SSF_write_date(p[h].t.charCodeAt(0), p[h].v, A, R), p[h].t = "t";
        break;
      case "n":
      case "?":
        for (O = h + 1; p[O] != null && ((g = p[O].t) === "?" || g === "D" || (g === " " || g === "t") && p[O + 1] != null && (p[O + 1].t === "?" || p[O + 1].t === "t" && p[O + 1].v === "/") || p[h].t === "(" && (g === " " || g === "n" || g === ")") || g === "t" && (p[O].v === "/" || p[O].v === " " && p[O + 1] != null && p[O + 1].t == "?")); ) p[h].v += p[O].v, p[O] = {
          v: "",
          t: ";"
        }, ++O;
        T += p[h].v, h = O - 1;
        break;
      case "G":
        p[h].t = "t", p[h].v = SSF_general(u, d);
        break;
    }
    var M = "", H, Y;
    if (T.length > 0) {
      T.charCodeAt(0) == 40 ? (H = u < 0 && T.charCodeAt(0) === 45 ? -u : u, Y = write_num("n", T, H)) : (H = u < 0 && f > 1 ? -u : u, Y = write_num("n", T, H), H < 0 && p[0] && p[0].t == "t" && (Y = Y.substr(1), p[0].v = "-" + p[0].v)), O = Y.length - 1;
      var ee = p.length;
      for (h = 0; h < p.length; ++h) if (p[h] != null && p[h].t != "t" && p[h].v.indexOf(".") > -1) {
        ee = h;
        break;
      }
      var ne = p.length;
      if (ee === p.length && Y.indexOf("E") === -1) {
        for (h = p.length - 1; h >= 0; --h) p[h] == null || "n?".indexOf(p[h].t) === -1 || (O >= p[h].v.length - 1 ? (O -= p[h].v.length, p[h].v = Y.substr(O + 1, p[h].v.length)) : O < 0 ? p[h].v = "" : (p[h].v = Y.substr(0, O + 1), O = -1), p[h].t = "t", ne = h);
        O >= 0 && ne < p.length && (p[ne].v = Y.substr(0, O + 1) + p[ne].v);
      } else if (ee !== p.length && Y.indexOf("E") === -1) {
        for (O = Y.indexOf(".") - 1, h = ee; h >= 0; --h) if (!(p[h] == null || "n?".indexOf(p[h].t) === -1)) {
          for (b = p[h].v.indexOf(".") > -1 && h === ee ? p[h].v.indexOf(".") - 1 : p[h].v.length - 1, M = p[h].v.substr(b + 1); b >= 0; --b) O >= 0 && (p[h].v.charAt(b) === "0" || p[h].v.charAt(b) === "#") && (M = Y.charAt(O--) + M);
          p[h].v = M, p[h].t = "t", ne = h;
        }
        for (O >= 0 && ne < p.length && (p[ne].v = Y.substr(0, O + 1) + p[ne].v), O = Y.indexOf(".") + 1, h = ee; h < p.length; ++h) if (!(p[h] == null || "n?(".indexOf(p[h].t) === -1 && h !== ee)) {
          for (b = p[h].v.indexOf(".") > -1 && h === ee ? p[h].v.indexOf(".") + 1 : 0, M = p[h].v.substr(0, b); b < p[h].v.length; ++b) O < Y.length && (M += Y.charAt(O++));
          p[h].v = M, p[h].t = "t", ne = h;
        }
      }
    }
    for (h = 0; h < p.length; ++h) p[h] != null && "n?".indexOf(p[h].t) > -1 && (H = f > 1 && u < 0 && h > 0 && p[h - 1].v === "-" ? -u : u, p[h].v = write_num(p[h].t, p[h].v, H), p[h].t = "t");
    var ie = "";
    for (h = 0; h !== p.length; ++h) p[h] != null && (ie += p[h].v);
    return ie;
  }
  var cfregex2 = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
  function chkcond(i, u) {
    if (u == null) return false;
    var d = parseFloat(u[2]);
    switch (u[1]) {
      case "=":
        if (i == d) return true;
        break;
      case ">":
        if (i > d) return true;
        break;
      case "<":
        if (i < d) return true;
        break;
      case "<>":
        if (i != d) return true;
        break;
      case ">=":
        if (i >= d) return true;
        break;
      case "<=":
        if (i <= d) return true;
        break;
    }
    return false;
  }
  function choose_fmt(i, u) {
    var d = SSF_split_fmt(i), f = d.length, p = d[f - 1].indexOf("@");
    if (f < 4 && p > -1 && --f, d.length > 4) throw new Error("cannot find right format for |" + d.join("|") + "|");
    if (typeof u != "number") return [
      4,
      d.length === 4 || p > -1 ? d[d.length - 1] : "@"
    ];
    switch (d.length) {
      case 1:
        d = p > -1 ? [
          "General",
          "General",
          "General",
          d[0]
        ] : [
          d[0],
          d[0],
          d[0],
          "@"
        ];
        break;
      case 2:
        d = p > -1 ? [
          d[0],
          d[0],
          d[0],
          d[1]
        ] : [
          d[0],
          d[1],
          d[0],
          "@"
        ];
        break;
      case 3:
        d = p > -1 ? [
          d[0],
          d[1],
          d[0],
          d[2]
        ] : [
          d[0],
          d[1],
          d[2],
          "@"
        ];
        break;
    }
    var m = u > 0 ? d[0] : u < 0 ? d[1] : d[2];
    if (d[0].indexOf("[") === -1 && d[1].indexOf("[") === -1) return [
      f,
      m
    ];
    if (d[0].match(/\[[=<>]/) != null || d[1].match(/\[[=<>]/) != null) {
      var h = d[0].match(cfregex2), g = d[1].match(cfregex2);
      return chkcond(u, h) ? [
        f,
        d[0]
      ] : chkcond(u, g) ? [
        f,
        d[1]
      ] : [
        f,
        d[h != null && g != null ? 2 : 1]
      ];
    }
    return [
      f,
      m
    ];
  }
  function SSF_format(i, u, d) {
    d == null && (d = {});
    var f = "";
    switch (typeof i) {
      case "string":
        i == "m/d/yy" && d.dateNF ? f = d.dateNF : f = i;
        break;
      case "number":
        i == 14 && d.dateNF ? f = d.dateNF : f = (d.table != null ? d.table : table_fmt)[i], f == null && (f = d.table && d.table[SSF_default_map[i]] || table_fmt[SSF_default_map[i]]), f == null && (f = SSF_default_str[i] || "General");
        break;
    }
    if (SSF_isgeneral(f, 0)) return SSF_general(u, d);
    u instanceof Date && (u = datenum_local(u, d.date1904));
    var p = choose_fmt(f, u);
    if (SSF_isgeneral(p[1])) return SSF_general(u, d);
    if (u === true) u = "TRUE";
    else if (u === false) u = "FALSE";
    else if (u === "" || u == null) return "";
    return eval_fmt(p[1], u, d, p[0]);
  }
  function SSF_load(i, u) {
    if (typeof u != "number") {
      u = +u || -1;
      for (var d = 0; d < 392; ++d) {
        if (table_fmt[d] == null) {
          u < 0 && (u = d);
          continue;
        }
        if (table_fmt[d] == i) {
          u = d;
          break;
        }
      }
      u < 0 && (u = 391);
    }
    return table_fmt[u] = i, u;
  }
  function SSF_load_table(i) {
    for (var u = 0; u != 392; ++u) i[u] !== void 0 && SSF_load(i[u], u);
  }
  function make_ssf() {
    table_fmt = SSF_init_table();
  }
  var SSF = {
    format: SSF_format,
    load: SSF_load,
    _table: table_fmt,
    load_table: SSF_load_table,
    parse_date_code: SSF_parse_date_code,
    is_date: fmt_is_date,
    get_table: function() {
      return SSF._table = table_fmt;
    }
  }, SSFImplicit = {
    5: '"$"#,##0_);\\("$"#,##0\\)',
    6: '"$"#,##0_);[Red]\\("$"#,##0\\)',
    7: '"$"#,##0.00_);\\("$"#,##0.00\\)',
    8: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    23: "General",
    24: "General",
    25: "General",
    26: "General",
    27: "m/d/yy",
    28: "m/d/yy",
    29: "m/d/yy",
    30: "m/d/yy",
    31: "m/d/yy",
    32: "h:mm:ss",
    33: "h:mm:ss",
    34: "h:mm:ss",
    35: "h:mm:ss",
    36: "m/d/yy",
    41: '_(* #,##0_);_(* (#,##0);_(* "-"_);_(@_)',
    42: '_("$"* #,##0_);_("$"* (#,##0);_("$"* "-"_);_(@_)',
    43: '_(* #,##0.00_);_(* (#,##0.00);_(* "-"??_);_(@_)',
    44: '_("$"* #,##0.00_);_("$"* (#,##0.00);_("$"* "-"??_);_(@_)',
    50: "m/d/yy",
    51: "m/d/yy",
    52: "m/d/yy",
    53: "m/d/yy",
    54: "m/d/yy",
    55: "m/d/yy",
    56: "m/d/yy",
    57: "m/d/yy",
    58: "m/d/yy",
    59: "0",
    60: "0.00",
    61: "#,##0",
    62: "#,##0.00",
    63: '"$"#,##0_);\\("$"#,##0\\)',
    64: '"$"#,##0_);[Red]\\("$"#,##0\\)',
    65: '"$"#,##0.00_);\\("$"#,##0.00\\)',
    66: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    67: "0%",
    68: "0.00%",
    69: "# ?/?",
    70: "# ??/??",
    71: "m/d/yy",
    72: "m/d/yy",
    73: "d-mmm-yy",
    74: "d-mmm",
    75: "mmm-yy",
    76: "h:mm",
    77: "h:mm:ss",
    78: "m/d/yy h:mm",
    79: "mm:ss",
    80: "[h]:mm:ss",
    81: "mmss.0"
  }, dateNFregex = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
  function dateNF_regex(i) {
    var u = typeof i == "number" ? table_fmt[i] : i;
    return u = u.replace(dateNFregex, "(\\d+)"), new RegExp("^" + u + "$");
  }
  function dateNF_fix(i, u, d) {
    var f = -1, p = -1, m = -1, h = -1, g = -1, v = -1;
    (u.match(dateNFregex) || []).forEach(function(E, j) {
      var w = parseInt(d[j + 1], 10);
      switch (E.toLowerCase().charAt(0)) {
        case "y":
          f = w;
          break;
        case "d":
          m = w;
          break;
        case "h":
          h = w;
          break;
        case "s":
          v = w;
          break;
        case "m":
          h >= 0 ? g = w : p = w;
          break;
      }
    }), v >= 0 && g == -1 && p >= 0 && (g = p, p = -1);
    var A = ("" + (f >= 0 ? f : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (p >= 1 ? p : 1)).slice(-2) + "-" + ("00" + (m >= 1 ? m : 1)).slice(-2);
    A.length == 7 && (A = "0" + A), A.length == 8 && (A = "20" + A);
    var b = ("00" + (h >= 0 ? h : 0)).slice(-2) + ":" + ("00" + (g >= 0 ? g : 0)).slice(-2) + ":" + ("00" + (v >= 0 ? v : 0)).slice(-2);
    return h == -1 && g == -1 && v == -1 ? A : f == -1 && p == -1 && m == -1 ? b : A + "T" + b;
  }
  var CRC32 = (function() {
    var i = {};
    i.version = "1.2.0";
    function u() {
      for (var Y = 0, ee = new Array(256), ne = 0; ne != 256; ++ne) Y = ne, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, Y = Y & 1 ? -306674912 ^ Y >>> 1 : Y >>> 1, ee[ne] = Y;
      return typeof Int32Array < "u" ? new Int32Array(ee) : ee;
    }
    var d = u();
    function f(Y) {
      var ee = 0, ne = 0, ie = 0, se = typeof Int32Array < "u" ? new Int32Array(4096) : new Array(4096);
      for (ie = 0; ie != 256; ++ie) se[ie] = Y[ie];
      for (ie = 0; ie != 256; ++ie) for (ne = Y[ie], ee = 256 + ie; ee < 4096; ee += 256) ne = se[ee] = ne >>> 8 ^ Y[ne & 255];
      var fe = [];
      for (ie = 1; ie != 16; ++ie) fe[ie - 1] = typeof Int32Array < "u" ? se.subarray(ie * 256, ie * 256 + 256) : se.slice(ie * 256, ie * 256 + 256);
      return fe;
    }
    var p = f(d), m = p[0], h = p[1], g = p[2], v = p[3], A = p[4], b = p[5], E = p[6], j = p[7], w = p[8], S = p[9], C = p[10], _ = p[11], R = p[12], D = p[13], T = p[14];
    function O(Y, ee) {
      for (var ne = ee ^ -1, ie = 0, se = Y.length; ie < se; ) ne = ne >>> 8 ^ d[(ne ^ Y.charCodeAt(ie++)) & 255];
      return ~ne;
    }
    function M(Y, ee) {
      for (var ne = ee ^ -1, ie = Y.length - 15, se = 0; se < ie; ) ne = T[Y[se++] ^ ne & 255] ^ D[Y[se++] ^ ne >> 8 & 255] ^ R[Y[se++] ^ ne >> 16 & 255] ^ _[Y[se++] ^ ne >>> 24] ^ C[Y[se++]] ^ S[Y[se++]] ^ w[Y[se++]] ^ j[Y[se++]] ^ E[Y[se++]] ^ b[Y[se++]] ^ A[Y[se++]] ^ v[Y[se++]] ^ g[Y[se++]] ^ h[Y[se++]] ^ m[Y[se++]] ^ d[Y[se++]];
      for (ie += 15; se < ie; ) ne = ne >>> 8 ^ d[(ne ^ Y[se++]) & 255];
      return ~ne;
    }
    function H(Y, ee) {
      for (var ne = ee ^ -1, ie = 0, se = Y.length, fe = 0, de = 0; ie < se; ) fe = Y.charCodeAt(ie++), fe < 128 ? ne = ne >>> 8 ^ d[(ne ^ fe) & 255] : fe < 2048 ? (ne = ne >>> 8 ^ d[(ne ^ (192 | fe >> 6 & 31)) & 255], ne = ne >>> 8 ^ d[(ne ^ (128 | fe & 63)) & 255]) : fe >= 55296 && fe < 57344 ? (fe = (fe & 1023) + 64, de = Y.charCodeAt(ie++) & 1023, ne = ne >>> 8 ^ d[(ne ^ (240 | fe >> 8 & 7)) & 255], ne = ne >>> 8 ^ d[(ne ^ (128 | fe >> 2 & 63)) & 255], ne = ne >>> 8 ^ d[(ne ^ (128 | de >> 6 & 15 | (fe & 3) << 4)) & 255], ne = ne >>> 8 ^ d[(ne ^ (128 | de & 63)) & 255]) : (ne = ne >>> 8 ^ d[(ne ^ (224 | fe >> 12 & 15)) & 255], ne = ne >>> 8 ^ d[(ne ^ (128 | fe >> 6 & 63)) & 255], ne = ne >>> 8 ^ d[(ne ^ (128 | fe & 63)) & 255]);
      return ~ne;
    }
    return i.table = d, i.bstr = O, i.buf = M, i.str = H, i;
  })(), CFB = (function() {
    var u = {};
    u.version = "1.2.1";
    function d(lr, Nr) {
      for (var Yt = lr.split("/"), ar = Nr.split("/"), Rr = 0, Mr = 0, Cn = Math.min(Yt.length, ar.length); Rr < Cn; ++Rr) {
        if (Mr = Yt[Rr].length - ar[Rr].length) return Mr;
        if (Yt[Rr] != ar[Rr]) return Yt[Rr] < ar[Rr] ? -1 : 1;
      }
      return Yt.length - ar.length;
    }
    function f(lr) {
      if (lr.charAt(lr.length - 1) == "/") return lr.slice(0, -1).indexOf("/") === -1 ? lr : f(lr.slice(0, -1));
      var Nr = lr.lastIndexOf("/");
      return Nr === -1 ? lr : lr.slice(0, Nr + 1);
    }
    function p(lr) {
      if (lr.charAt(lr.length - 1) == "/") return p(lr.slice(0, -1));
      var Nr = lr.lastIndexOf("/");
      return Nr === -1 ? lr : lr.slice(Nr + 1);
    }
    function m(lr, Nr) {
      typeof Nr == "string" && (Nr = new Date(Nr));
      var Yt = Nr.getHours();
      Yt = Yt << 6 | Nr.getMinutes(), Yt = Yt << 5 | Nr.getSeconds() >>> 1, lr.write_shift(2, Yt);
      var ar = Nr.getFullYear() - 1980;
      ar = ar << 4 | Nr.getMonth() + 1, ar = ar << 5 | Nr.getDate(), lr.write_shift(2, ar);
    }
    function h(lr) {
      var Nr = lr.read_shift(2) & 65535, Yt = lr.read_shift(2) & 65535, ar = /* @__PURE__ */ new Date(), Rr = Yt & 31;
      Yt >>>= 5;
      var Mr = Yt & 15;
      Yt >>>= 4, ar.setMilliseconds(0), ar.setFullYear(Yt + 1980), ar.setMonth(Mr - 1), ar.setDate(Rr);
      var Cn = Nr & 31;
      Nr >>>= 5;
      var Rn = Nr & 63;
      return Nr >>>= 6, ar.setHours(Nr), ar.setMinutes(Rn), ar.setSeconds(Cn << 1), ar;
    }
    function g(lr) {
      prep_blob(lr, 0);
      for (var Nr = {}, Yt = 0; lr.l <= lr.length - 4; ) {
        var ar = lr.read_shift(2), Rr = lr.read_shift(2), Mr = lr.l + Rr, Cn = {};
        switch (ar) {
          case 21589:
            Yt = lr.read_shift(1), Yt & 1 && (Cn.mtime = lr.read_shift(4)), Rr > 5 && (Yt & 2 && (Cn.atime = lr.read_shift(4)), Yt & 4 && (Cn.ctime = lr.read_shift(4))), Cn.mtime && (Cn.mt = new Date(Cn.mtime * 1e3));
            break;
        }
        lr.l = Mr, Nr[ar] = Cn;
      }
      return Nr;
    }
    var v;
    function A() {
      return v || (v = {});
    }
    function b(lr, Nr) {
      if (lr[0] == 80 && lr[1] == 75) return Gn(lr, Nr);
      if ((lr[0] | 32) == 109 && (lr[1] | 32) == 105) return Ca(lr, Nr);
      if (lr.length < 512) throw new Error("CFB file size " + lr.length + " < 512");
      var Yt = 3, ar = 512, Rr = 0, Mr = 0, Cn = 0, Rn = 0, jr = 0, dr = [], Hr = lr.slice(0, 512);
      prep_blob(Hr, 0);
      var sr = E(Hr);
      switch (Yt = sr[0], Yt) {
        case 3:
          ar = 512;
          break;
        case 4:
          ar = 4096;
          break;
        case 0:
          if (sr[1] == 0) return Gn(lr, Nr);
        default:
          throw new Error("Major Version: Expected 3 or 4 saw " + Yt);
      }
      ar !== 512 && (Hr = lr.slice(0, ar), prep_blob(Hr, 28));
      var Zr = lr.slice(0, ar);
      j(Hr, Yt);
      var fn = Hr.read_shift(4, "i");
      if (Yt === 3 && fn !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + fn);
      Hr.l += 4, Cn = Hr.read_shift(4, "i"), Hr.l += 4, Hr.chk("00100000", "Mini Stream Cutoff Size: "), Rn = Hr.read_shift(4, "i"), Rr = Hr.read_shift(4, "i"), jr = Hr.read_shift(4, "i"), Mr = Hr.read_shift(4, "i");
      for (var tr = -1, fr = 0; fr < 109 && (tr = Hr.read_shift(4, "i"), !(tr < 0)); ++fr) dr[fr] = tr;
      var tn = w(lr, ar);
      _(jr, Mr, tn, ar, dr);
      var pn = D(tn, Cn, dr, ar);
      pn[Cn].name = "!Directory", Rr > 0 && Rn !== de && (pn[Rn].name = "!MiniFAT"), pn[dr[0]].name = "!FAT", pn.fat_addrs = dr, pn.ssz = ar;
      var zr = {}, wn = [], ea = [], fa = [];
      T(Cn, pn, tn, wn, Rr, zr, ea, Rn), S(ea, fa, wn), wn.shift();
      var Pa = {
        FileIndex: ea,
        FullPaths: fa
      };
      return Nr && Nr.raw && (Pa.raw = {
        header: Zr,
        sectors: tn
      }), Pa;
    }
    function E(lr) {
      if (lr[lr.l] == 80 && lr[lr.l + 1] == 75) return [
        0,
        0
      ];
      lr.chk(he, "Header Signature: "), lr.l += 16;
      var Nr = lr.read_shift(2, "u");
      return [
        lr.read_shift(2, "u"),
        Nr
      ];
    }
    function j(lr, Nr) {
      var Yt = 9;
      switch (lr.l += 2, Yt = lr.read_shift(2)) {
        case 9:
          if (Nr != 3) throw new Error("Sector Shift: Expected 9 saw " + Yt);
          break;
        case 12:
          if (Nr != 4) throw new Error("Sector Shift: Expected 12 saw " + Yt);
          break;
        default:
          throw new Error("Sector Shift: Expected 9 or 12 saw " + Yt);
      }
      lr.chk("0600", "Mini Sector Shift: "), lr.chk("000000000000", "Reserved: ");
    }
    function w(lr, Nr) {
      for (var Yt = Math.ceil(lr.length / Nr) - 1, ar = [], Rr = 1; Rr < Yt; ++Rr) ar[Rr - 1] = lr.slice(Rr * Nr, (Rr + 1) * Nr);
      return ar[Yt - 1] = lr.slice(Yt * Nr), ar;
    }
    function S(lr, Nr, Yt) {
      for (var ar = 0, Rr = 0, Mr = 0, Cn = 0, Rn = 0, jr = Yt.length, dr = [], Hr = []; ar < jr; ++ar) dr[ar] = Hr[ar] = ar, Nr[ar] = Yt[ar];
      for (; Rn < Hr.length; ++Rn) ar = Hr[Rn], Rr = lr[ar].L, Mr = lr[ar].R, Cn = lr[ar].C, dr[ar] === ar && (Rr !== -1 && dr[Rr] !== Rr && (dr[ar] = dr[Rr]), Mr !== -1 && dr[Mr] !== Mr && (dr[ar] = dr[Mr])), Cn !== -1 && (dr[Cn] = ar), Rr !== -1 && ar != dr[ar] && (dr[Rr] = dr[ar], Hr.lastIndexOf(Rr) < Rn && Hr.push(Rr)), Mr !== -1 && ar != dr[ar] && (dr[Mr] = dr[ar], Hr.lastIndexOf(Mr) < Rn && Hr.push(Mr));
      for (ar = 1; ar < jr; ++ar) dr[ar] === ar && (Mr !== -1 && dr[Mr] !== Mr ? dr[ar] = dr[Mr] : Rr !== -1 && dr[Rr] !== Rr && (dr[ar] = dr[Rr]));
      for (ar = 1; ar < jr; ++ar) if (lr[ar].type !== 0) {
        if (Rn = ar, Rn != dr[Rn]) do
          Rn = dr[Rn], Nr[ar] = Nr[Rn] + "/" + Nr[ar];
        while (Rn !== 0 && dr[Rn] !== -1 && Rn != dr[Rn]);
        dr[ar] = -1;
      }
      for (Nr[0] += "/", ar = 1; ar < jr; ++ar) lr[ar].type !== 2 && (Nr[ar] += "/");
    }
    function C(lr, Nr, Yt) {
      for (var ar = lr.start, Rr = lr.size, Mr = [], Cn = ar; Yt && Rr > 0 && Cn >= 0; ) Mr.push(Nr.slice(Cn * fe, Cn * fe + fe)), Rr -= fe, Cn = __readInt32LE(Yt, Cn * 4);
      return Mr.length === 0 ? new_buf(0) : bconcat(Mr).slice(0, lr.size);
    }
    function _(lr, Nr, Yt, ar, Rr) {
      var Mr = de;
      if (lr === de) {
        if (Nr !== 0) throw new Error("DIFAT chain shorter than expected");
      } else if (lr !== -1) {
        var Cn = Yt[lr], Rn = (ar >>> 2) - 1;
        if (!Cn) return;
        for (var jr = 0; jr < Rn && (Mr = __readInt32LE(Cn, jr * 4)) !== de; ++jr) Rr.push(Mr);
        _(__readInt32LE(Cn, ar - 4), Nr - 1, Yt, ar, Rr);
      }
    }
    function R(lr, Nr, Yt, ar, Rr) {
      var Mr = [], Cn = [];
      Rr || (Rr = []);
      var Rn = ar - 1, jr = 0, dr = 0;
      for (jr = Nr; jr >= 0; ) {
        Rr[jr] = true, Mr[Mr.length] = jr, Cn.push(lr[jr]);
        var Hr = Yt[Math.floor(jr * 4 / ar)];
        if (dr = jr * 4 & Rn, ar < 4 + dr) throw new Error("FAT boundary crossed: " + jr + " 4 " + ar);
        if (!lr[Hr]) break;
        jr = __readInt32LE(lr[Hr], dr);
      }
      return {
        nodes: Mr,
        data: __toBuffer([
          Cn
        ])
      };
    }
    function D(lr, Nr, Yt, ar) {
      var Rr = lr.length, Mr = [], Cn = [], Rn = [], jr = [], dr = ar - 1, Hr = 0, sr = 0, Zr = 0, fn = 0;
      for (Hr = 0; Hr < Rr; ++Hr) if (Rn = [], Zr = Hr + Nr, Zr >= Rr && (Zr -= Rr), !Cn[Zr]) {
        jr = [];
        var tr = [];
        for (sr = Zr; sr >= 0; ) {
          tr[sr] = true, Cn[sr] = true, Rn[Rn.length] = sr, jr.push(lr[sr]);
          var fr = Yt[Math.floor(sr * 4 / ar)];
          if (fn = sr * 4 & dr, ar < 4 + fn) throw new Error("FAT boundary crossed: " + sr + " 4 " + ar);
          if (!lr[fr] || (sr = __readInt32LE(lr[fr], fn), tr[sr])) break;
        }
        Mr[Zr] = {
          nodes: Rn,
          data: __toBuffer([
            jr
          ])
        };
      }
      return Mr;
    }
    function T(lr, Nr, Yt, ar, Rr, Mr, Cn, Rn) {
      for (var jr = 0, dr = ar.length ? 2 : 0, Hr = Nr[lr].data, sr = 0, Zr = 0, fn; sr < Hr.length; sr += 128) {
        var tr = Hr.slice(sr, sr + 128);
        prep_blob(tr, 64), Zr = tr.read_shift(2), fn = __utf16le(tr, 0, Zr - dr), ar.push(fn);
        var fr = {
          name: fn,
          type: tr.read_shift(1),
          color: tr.read_shift(1),
          L: tr.read_shift(4, "i"),
          R: tr.read_shift(4, "i"),
          C: tr.read_shift(4, "i"),
          clsid: tr.read_shift(16),
          state: tr.read_shift(4, "i"),
          start: 0,
          size: 0
        }, tn = tr.read_shift(2) + tr.read_shift(2) + tr.read_shift(2) + tr.read_shift(2);
        tn !== 0 && (fr.ct = O(tr, tr.l - 8));
        var pn = tr.read_shift(2) + tr.read_shift(2) + tr.read_shift(2) + tr.read_shift(2);
        pn !== 0 && (fr.mt = O(tr, tr.l - 8)), fr.start = tr.read_shift(4, "i"), fr.size = tr.read_shift(4, "i"), fr.size < 0 && fr.start < 0 && (fr.size = fr.type = 0, fr.start = de, fr.name = ""), fr.type === 5 ? (jr = fr.start, Rr > 0 && jr !== de && (Nr[jr].name = "!StreamData")) : fr.size >= 4096 ? (fr.storage = "fat", Nr[fr.start] === void 0 && (Nr[fr.start] = R(Yt, fr.start, Nr.fat_addrs, Nr.ssz)), Nr[fr.start].name = fr.name, fr.content = Nr[fr.start].data.slice(0, fr.size)) : (fr.storage = "minifat", fr.size < 0 ? fr.size = 0 : jr !== de && fr.start !== de && Nr[jr] && (fr.content = C(fr, Nr[jr].data, (Nr[Rn] || {}).data))), fr.content && prep_blob(fr.content, 0), Mr[fn] = fr, Cn.push(fr);
      }
    }
    function O(lr, Nr) {
      return new Date((__readUInt32LE(lr, Nr + 4) / 1e7 * Math.pow(2, 32) + __readUInt32LE(lr, Nr) / 1e7 - 11644473600) * 1e3);
    }
    function M(lr, Nr) {
      return A(), b(v.readFileSync(lr), Nr);
    }
    function H(lr, Nr) {
      var Yt = Nr && Nr.type;
      switch (Yt || has_buf && Buffer.isBuffer(lr) && (Yt = "buffer"), Yt || "base64") {
        case "file":
          return M(lr, Nr);
        case "base64":
          return b(s2a(Base64_decode(lr)), Nr);
        case "binary":
          return b(s2a(lr), Nr);
      }
      return b(lr, Nr);
    }
    function Y(lr, Nr) {
      var Yt = Nr || {}, ar = Yt.root || "Root Entry";
      if (lr.FullPaths || (lr.FullPaths = []), lr.FileIndex || (lr.FileIndex = []), lr.FullPaths.length !== lr.FileIndex.length) throw new Error("inconsistent CFB structure");
      lr.FullPaths.length === 0 && (lr.FullPaths[0] = ar + "/", lr.FileIndex[0] = {
        name: ar,
        type: 5
      }), Yt.CLSID && (lr.FileIndex[0].clsid = Yt.CLSID), ee(lr);
    }
    function ee(lr) {
      var Nr = "Sh33tJ5";
      if (!CFB.find(lr, "/" + Nr)) {
        var Yt = new_buf(4);
        Yt[0] = 55, Yt[1] = Yt[3] = 50, Yt[2] = 54, lr.FileIndex.push({
          name: Nr,
          type: 2,
          content: Yt,
          size: 4,
          L: 69,
          R: 69,
          C: 69
        }), lr.FullPaths.push(lr.FullPaths[0] + Nr), ne(lr);
      }
    }
    function ne(lr, Nr) {
      Y(lr);
      for (var Yt = false, ar = false, Rr = lr.FullPaths.length - 1; Rr >= 0; --Rr) {
        var Mr = lr.FileIndex[Rr];
        switch (Mr.type) {
          case 0:
            ar ? Yt = true : (lr.FileIndex.pop(), lr.FullPaths.pop());
            break;
          case 1:
          case 2:
          case 5:
            ar = true, isNaN(Mr.R * Mr.L * Mr.C) && (Yt = true), Mr.R > -1 && Mr.L > -1 && Mr.R == Mr.L && (Yt = true);
            break;
          default:
            Yt = true;
            break;
        }
      }
      if (!(!Yt && !Nr)) {
        var Cn = new Date(1987, 1, 19), Rn = 0, jr = Object.create ? /* @__PURE__ */ Object.create(null) : {}, dr = [];
        for (Rr = 0; Rr < lr.FullPaths.length; ++Rr) jr[lr.FullPaths[Rr]] = true, lr.FileIndex[Rr].type !== 0 && dr.push([
          lr.FullPaths[Rr],
          lr.FileIndex[Rr]
        ]);
        for (Rr = 0; Rr < dr.length; ++Rr) {
          var Hr = f(dr[Rr][0]);
          ar = jr[Hr], ar || (dr.push([
            Hr,
            {
              name: p(Hr).replace("/", ""),
              type: 1,
              clsid: ce,
              ct: Cn,
              mt: Cn,
              content: null
            }
          ]), jr[Hr] = true);
        }
        for (dr.sort(function(fn, tr) {
          return d(fn[0], tr[0]);
        }), lr.FullPaths = [], lr.FileIndex = [], Rr = 0; Rr < dr.length; ++Rr) lr.FullPaths[Rr] = dr[Rr][0], lr.FileIndex[Rr] = dr[Rr][1];
        for (Rr = 0; Rr < dr.length; ++Rr) {
          var sr = lr.FileIndex[Rr], Zr = lr.FullPaths[Rr];
          if (sr.name = p(Zr).replace("/", ""), sr.L = sr.R = sr.C = -(sr.color = 1), sr.size = sr.content ? sr.content.length : 0, sr.start = 0, sr.clsid = sr.clsid || ce, Rr === 0) sr.C = dr.length > 1 ? 1 : -1, sr.size = 0, sr.type = 5;
          else if (Zr.slice(-1) == "/") {
            for (Rn = Rr + 1; Rn < dr.length && f(lr.FullPaths[Rn]) != Zr; ++Rn) ;
            for (sr.C = Rn >= dr.length ? -1 : Rn, Rn = Rr + 1; Rn < dr.length && f(lr.FullPaths[Rn]) != f(Zr); ++Rn) ;
            sr.R = Rn >= dr.length ? -1 : Rn, sr.type = 1;
          } else f(lr.FullPaths[Rr + 1] || "") == f(Zr) && (sr.R = Rr + 1), sr.type = 2;
        }
      }
    }
    function ie(lr, Nr) {
      var Yt = Nr || {};
      if (Yt.fileType == "mad") return wa(lr, Yt);
      switch (ne(lr), Yt.fileType) {
        case "zip":
          return bn(lr, Yt);
      }
      var ar = (function(fn) {
        for (var tr = 0, fr = 0, tn = 0; tn < fn.FileIndex.length; ++tn) {
          var pn = fn.FileIndex[tn];
          if (pn.content) {
            var zr = pn.content.length;
            zr > 0 && (zr < 4096 ? tr += zr + 63 >> 6 : fr += zr + 511 >> 9);
          }
        }
        for (var wn = fn.FullPaths.length + 3 >> 2, ea = tr + 7 >> 3, fa = tr + 127 >> 7, Pa = ea + fr + wn + fa, ns = Pa + 127 >> 7, ts = ns <= 109 ? 0 : Math.ceil((ns - 109) / 127); Pa + ns + ts + 127 >> 7 > ns; ) ts = ++ns <= 109 ? 0 : Math.ceil((ns - 109) / 127);
        var ls = [
          1,
          ts,
          ns,
          fa,
          wn,
          fr,
          tr,
          0
        ];
        return fn.FileIndex[0].size = tr << 6, ls[7] = (fn.FileIndex[0].start = ls[0] + ls[1] + ls[2] + ls[3] + ls[4] + ls[5]) + (ls[6] + 7 >> 3), ls;
      })(lr), Rr = new_buf(ar[7] << 9), Mr = 0, Cn = 0;
      {
        for (Mr = 0; Mr < 8; ++Mr) Rr.write_shift(1, Ae[Mr]);
        for (Mr = 0; Mr < 8; ++Mr) Rr.write_shift(2, 0);
        for (Rr.write_shift(2, 62), Rr.write_shift(2, 3), Rr.write_shift(2, 65534), Rr.write_shift(2, 9), Rr.write_shift(2, 6), Mr = 0; Mr < 3; ++Mr) Rr.write_shift(2, 0);
        for (Rr.write_shift(4, 0), Rr.write_shift(4, ar[2]), Rr.write_shift(4, ar[0] + ar[1] + ar[2] + ar[3] - 1), Rr.write_shift(4, 0), Rr.write_shift(4, 4096), Rr.write_shift(4, ar[3] ? ar[0] + ar[1] + ar[2] - 1 : de), Rr.write_shift(4, ar[3]), Rr.write_shift(-4, ar[1] ? ar[0] - 1 : de), Rr.write_shift(4, ar[1]), Mr = 0; Mr < 109; ++Mr) Rr.write_shift(-4, Mr < ar[2] ? ar[1] + Mr : -1);
      }
      if (ar[1]) for (Cn = 0; Cn < ar[1]; ++Cn) {
        for (; Mr < 236 + Cn * 127; ++Mr) Rr.write_shift(-4, Mr < ar[2] ? ar[1] + Mr : -1);
        Rr.write_shift(-4, Cn === ar[1] - 1 ? de : Cn + 1);
      }
      var Rn = function(fn) {
        for (Cn += fn; Mr < Cn - 1; ++Mr) Rr.write_shift(-4, Mr + 1);
        fn && (++Mr, Rr.write_shift(-4, de));
      };
      for (Cn = Mr = 0, Cn += ar[1]; Mr < Cn; ++Mr) Rr.write_shift(-4, oe.DIFSECT);
      for (Cn += ar[2]; Mr < Cn; ++Mr) Rr.write_shift(-4, oe.FATSECT);
      Rn(ar[3]), Rn(ar[4]);
      for (var jr = 0, dr = 0, Hr = lr.FileIndex[0]; jr < lr.FileIndex.length; ++jr) Hr = lr.FileIndex[jr], Hr.content && (dr = Hr.content.length, !(dr < 4096) && (Hr.start = Cn, Rn(dr + 511 >> 9)));
      for (Rn(ar[6] + 7 >> 3); Rr.l & 511; ) Rr.write_shift(-4, oe.ENDOFCHAIN);
      for (Cn = Mr = 0, jr = 0; jr < lr.FileIndex.length; ++jr) Hr = lr.FileIndex[jr], Hr.content && (dr = Hr.content.length, !(!dr || dr >= 4096) && (Hr.start = Cn, Rn(dr + 63 >> 6)));
      for (; Rr.l & 511; ) Rr.write_shift(-4, oe.ENDOFCHAIN);
      for (Mr = 0; Mr < ar[4] << 2; ++Mr) {
        var sr = lr.FullPaths[Mr];
        if (!sr || sr.length === 0) {
          for (jr = 0; jr < 17; ++jr) Rr.write_shift(4, 0);
          for (jr = 0; jr < 3; ++jr) Rr.write_shift(4, -1);
          for (jr = 0; jr < 12; ++jr) Rr.write_shift(4, 0);
          continue;
        }
        Hr = lr.FileIndex[Mr], Mr === 0 && (Hr.start = Hr.size ? Hr.start - 1 : de);
        var Zr = Mr === 0 && Yt.root || Hr.name;
        if (dr = 2 * (Zr.length + 1), Rr.write_shift(64, Zr, "utf16le"), Rr.write_shift(2, dr), Rr.write_shift(1, Hr.type), Rr.write_shift(1, Hr.color), Rr.write_shift(-4, Hr.L), Rr.write_shift(-4, Hr.R), Rr.write_shift(-4, Hr.C), Hr.clsid) Rr.write_shift(16, Hr.clsid, "hex");
        else for (jr = 0; jr < 4; ++jr) Rr.write_shift(4, 0);
        Rr.write_shift(4, Hr.state || 0), Rr.write_shift(4, 0), Rr.write_shift(4, 0), Rr.write_shift(4, 0), Rr.write_shift(4, 0), Rr.write_shift(4, Hr.start), Rr.write_shift(4, Hr.size), Rr.write_shift(4, 0);
      }
      for (Mr = 1; Mr < lr.FileIndex.length; ++Mr) if (Hr = lr.FileIndex[Mr], Hr.size >= 4096) if (Rr.l = Hr.start + 1 << 9, has_buf && Buffer.isBuffer(Hr.content)) Hr.content.copy(Rr, Rr.l, 0, Hr.size), Rr.l += Hr.size + 511 & -512;
      else {
        for (jr = 0; jr < Hr.size; ++jr) Rr.write_shift(1, Hr.content[jr]);
        for (; jr & 511; ++jr) Rr.write_shift(1, 0);
      }
      for (Mr = 1; Mr < lr.FileIndex.length; ++Mr) if (Hr = lr.FileIndex[Mr], Hr.size > 0 && Hr.size < 4096) if (has_buf && Buffer.isBuffer(Hr.content)) Hr.content.copy(Rr, Rr.l, 0, Hr.size), Rr.l += Hr.size + 63 & -64;
      else {
        for (jr = 0; jr < Hr.size; ++jr) Rr.write_shift(1, Hr.content[jr]);
        for (; jr & 63; ++jr) Rr.write_shift(1, 0);
      }
      if (has_buf) Rr.l = Rr.length;
      else for (; Rr.l < Rr.length; ) Rr.write_shift(1, 0);
      return Rr;
    }
    function se(lr, Nr) {
      var Yt = lr.FullPaths.map(function(jr) {
        return jr.toUpperCase();
      }), ar = Yt.map(function(jr) {
        var dr = jr.split("/");
        return dr[dr.length - (jr.slice(-1) == "/" ? 2 : 1)];
      }), Rr = false;
      Nr.charCodeAt(0) === 47 ? (Rr = true, Nr = Yt[0].slice(0, -1) + Nr) : Rr = Nr.indexOf("/") !== -1;
      var Mr = Nr.toUpperCase(), Cn = Rr === true ? Yt.indexOf(Mr) : ar.indexOf(Mr);
      if (Cn !== -1) return lr.FileIndex[Cn];
      var Rn = !Mr.match(chr1);
      for (Mr = Mr.replace(chr0, ""), Rn && (Mr = Mr.replace(chr1, "!")), Cn = 0; Cn < Yt.length; ++Cn) if ((Rn ? Yt[Cn].replace(chr1, "!") : Yt[Cn]).replace(chr0, "") == Mr || (Rn ? ar[Cn].replace(chr1, "!") : ar[Cn]).replace(chr0, "") == Mr) return lr.FileIndex[Cn];
      return null;
    }
    var fe = 64, de = -2, he = "d0cf11e0a1b11ae1", Ae = [
      208,
      207,
      17,
      224,
      161,
      177,
      26,
      225
    ], ce = "00000000000000000000000000000000", oe = {
      MAXREGSECT: -6,
      DIFSECT: -4,
      FATSECT: -3,
      ENDOFCHAIN: de,
      FREESECT: -1,
      HEADER_SIGNATURE: he,
      HEADER_MINOR_VERSION: "3e00",
      MAXREGSID: -6,
      NOSTREAM: -1,
      HEADER_CLSID: ce,
      EntryTypes: [
        "unknown",
        "storage",
        "stream",
        "lockbytes",
        "property",
        "root"
      ]
    };
    function pe(lr, Nr, Yt) {
      A();
      var ar = ie(lr, Yt);
      v.writeFileSync(Nr, ar);
    }
    function ue(lr) {
      for (var Nr = new Array(lr.length), Yt = 0; Yt < lr.length; ++Yt) Nr[Yt] = String.fromCharCode(lr[Yt]);
      return Nr.join("");
    }
    function le(lr, Nr) {
      var Yt = ie(lr, Nr);
      switch (Nr && Nr.type || "buffer") {
        case "file":
          return A(), v.writeFileSync(Nr.filename, Yt), Yt;
        case "binary":
          return typeof Yt == "string" ? Yt : ue(Yt);
        case "base64":
          return Base64_encode(typeof Yt == "string" ? Yt : ue(Yt));
        case "buffer":
          if (has_buf) return Buffer.isBuffer(Yt) ? Yt : Buffer_from(Yt);
        case "array":
          return typeof Yt == "string" ? s2a(Yt) : Yt;
      }
      return Yt;
    }
    var ve;
    function ge(lr) {
      try {
        var Nr = lr.InflateRaw, Yt = new Nr();
        if (Yt._processChunk(new Uint8Array([
          3,
          0
        ]), Yt._finishFlushFlag), Yt.bytesRead) ve = lr;
        else throw new Error("zlib does not expose bytesRead");
      } catch (ar) {
        console.error("cannot use native zlib: " + (ar.message || ar));
      }
    }
    function be(lr, Nr) {
      if (!ve) return rn(lr, Nr);
      var Yt = ve.InflateRaw, ar = new Yt(), Rr = ar._processChunk(lr.slice(lr.l), ar._finishFlushFlag);
      return lr.l += ar.bytesRead, Rr;
    }
    function Ee(lr) {
      return ve ? ve.deflateRawSync(lr) : Tr(lr);
    }
    var _e = [
      16,
      17,
      18,
      0,
      8,
      7,
      9,
      6,
      10,
      5,
      11,
      4,
      12,
      3,
      13,
      2,
      14,
      1,
      15
    ], xe = [
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      15,
      17,
      19,
      23,
      27,
      31,
      35,
      43,
      51,
      59,
      67,
      83,
      99,
      115,
      131,
      163,
      195,
      227,
      258
    ], Se = [
      1,
      2,
      3,
      4,
      5,
      7,
      9,
      13,
      17,
      25,
      33,
      49,
      65,
      97,
      129,
      193,
      257,
      385,
      513,
      769,
      1025,
      1537,
      2049,
      3073,
      4097,
      6145,
      8193,
      12289,
      16385,
      24577
    ];
    function je(lr) {
      var Nr = (lr << 1 | lr << 11) & 139536 | (lr << 5 | lr << 15) & 558144;
      return (Nr >> 16 | Nr >> 8 | Nr) & 255;
    }
    for (var Te = typeof Uint8Array < "u", Ie = Te ? new Uint8Array(256) : [], ke = 0; ke < 256; ++ke) Ie[ke] = je(ke);
    function $e(lr, Nr) {
      var Yt = Ie[lr & 255];
      return Nr <= 8 ? Yt >>> 8 - Nr : (Yt = Yt << 8 | Ie[lr >> 8 & 255], Nr <= 16 ? Yt >>> 16 - Nr : (Yt = Yt << 8 | Ie[lr >> 16 & 255], Yt >>> 24 - Nr));
    }
    function ct(lr, Nr) {
      var Yt = Nr & 7, ar = Nr >>> 3;
      return (lr[ar] | (Yt <= 6 ? 0 : lr[ar + 1] << 8)) >>> Yt & 3;
    }
    function jt(lr, Nr) {
      var Yt = Nr & 7, ar = Nr >>> 3;
      return (lr[ar] | (Yt <= 5 ? 0 : lr[ar + 1] << 8)) >>> Yt & 7;
    }
    function St(lr, Nr) {
      var Yt = Nr & 7, ar = Nr >>> 3;
      return (lr[ar] | (Yt <= 4 ? 0 : lr[ar + 1] << 8)) >>> Yt & 15;
    }
    function it(lr, Nr) {
      var Yt = Nr & 7, ar = Nr >>> 3;
      return (lr[ar] | (Yt <= 3 ? 0 : lr[ar + 1] << 8)) >>> Yt & 31;
    }
    function Ft(lr, Nr) {
      var Yt = Nr & 7, ar = Nr >>> 3;
      return (lr[ar] | (Yt <= 1 ? 0 : lr[ar + 1] << 8)) >>> Yt & 127;
    }
    function kt(lr, Nr, Yt) {
      var ar = Nr & 7, Rr = Nr >>> 3, Mr = (1 << Yt) - 1, Cn = lr[Rr] >>> ar;
      return Yt < 8 - ar || (Cn |= lr[Rr + 1] << 8 - ar, Yt < 16 - ar) || (Cn |= lr[Rr + 2] << 16 - ar, Yt < 24 - ar) || (Cn |= lr[Rr + 3] << 24 - ar), Cn & Mr;
    }
    function pr(lr, Nr, Yt) {
      var ar = Nr & 7, Rr = Nr >>> 3;
      return ar <= 5 ? lr[Rr] |= (Yt & 7) << ar : (lr[Rr] |= Yt << ar & 255, lr[Rr + 1] = (Yt & 7) >> 8 - ar), Nr + 3;
    }
    function Ir(lr, Nr, Yt) {
      var ar = Nr & 7, Rr = Nr >>> 3;
      return Yt = (Yt & 1) << ar, lr[Rr] |= Yt, Nr + 1;
    }
    function vr(lr, Nr, Yt) {
      var ar = Nr & 7, Rr = Nr >>> 3;
      return Yt <<= ar, lr[Rr] |= Yt & 255, Yt >>>= 8, lr[Rr + 1] = Yt, Nr + 8;
    }
    function zt(lr, Nr, Yt) {
      var ar = Nr & 7, Rr = Nr >>> 3;
      return Yt <<= ar, lr[Rr] |= Yt & 255, Yt >>>= 8, lr[Rr + 1] = Yt & 255, lr[Rr + 2] = Yt >>> 8, Nr + 16;
    }
    function or(lr, Nr) {
      var Yt = lr.length, ar = 2 * Yt > Nr ? 2 * Yt : Nr + 5, Rr = 0;
      if (Yt >= Nr) return lr;
      if (has_buf) {
        var Mr = new_unsafe_buf(ar);
        if (lr.copy) lr.copy(Mr);
        else for (; Rr < lr.length; ++Rr) Mr[Rr] = lr[Rr];
        return Mr;
      } else if (Te) {
        var Cn = new Uint8Array(ar);
        if (Cn.set) Cn.set(lr);
        else for (; Rr < Yt; ++Rr) Cn[Rr] = lr[Rr];
        return Cn;
      }
      return lr.length = ar, lr;
    }
    function _r(lr) {
      for (var Nr = new Array(lr), Yt = 0; Yt < lr; ++Yt) Nr[Yt] = 0;
      return Nr;
    }
    function $t(lr, Nr, Yt) {
      var ar = 1, Rr = 0, Mr = 0, Cn = 0, Rn = 0, jr = lr.length, dr = Te ? new Uint16Array(32) : _r(32);
      for (Mr = 0; Mr < 32; ++Mr) dr[Mr] = 0;
      for (Mr = jr; Mr < Yt; ++Mr) lr[Mr] = 0;
      jr = lr.length;
      var Hr = Te ? new Uint16Array(jr) : _r(jr);
      for (Mr = 0; Mr < jr; ++Mr) dr[Rr = lr[Mr]]++, ar < Rr && (ar = Rr), Hr[Mr] = 0;
      for (dr[0] = 0, Mr = 1; Mr <= ar; ++Mr) dr[Mr + 16] = Rn = Rn + dr[Mr - 1] << 1;
      for (Mr = 0; Mr < jr; ++Mr) Rn = lr[Mr], Rn != 0 && (Hr[Mr] = dr[Rn + 16]++);
      var sr = 0;
      for (Mr = 0; Mr < jr; ++Mr) if (sr = lr[Mr], sr != 0) for (Rn = $e(Hr[Mr], ar) >> ar - sr, Cn = (1 << ar + 4 - sr) - 1; Cn >= 0; --Cn) Nr[Rn | Cn << sr] = sr & 15 | Mr << 4;
      return ar;
    }
    var ir = Te ? new Uint16Array(512) : _r(512), Pr = Te ? new Uint16Array(32) : _r(32);
    if (!Te) {
      for (var rr = 0; rr < 512; ++rr) ir[rr] = 0;
      for (rr = 0; rr < 32; ++rr) Pr[rr] = 0;
    }
    (function() {
      for (var lr = [], Nr = 0; Nr < 32; Nr++) lr.push(5);
      $t(lr, Pr, 32);
      var Yt = [];
      for (Nr = 0; Nr <= 143; Nr++) Yt.push(8);
      for (; Nr <= 255; Nr++) Yt.push(9);
      for (; Nr <= 279; Nr++) Yt.push(7);
      for (; Nr <= 287; Nr++) Yt.push(8);
      $t(Yt, ir, 288);
    })();
    var wr = (function() {
      for (var Nr = Te ? new Uint8Array(32768) : [], Yt = 0, ar = 0; Yt < Se.length - 1; ++Yt) for (; ar < Se[Yt + 1]; ++ar) Nr[ar] = Yt;
      for (; ar < 32768; ++ar) Nr[ar] = 29;
      var Rr = Te ? new Uint8Array(259) : [];
      for (Yt = 0, ar = 0; Yt < xe.length - 1; ++Yt) for (; ar < xe[Yt + 1]; ++ar) Rr[ar] = Yt;
      function Mr(Rn, jr) {
        for (var dr = 0; dr < Rn.length; ) {
          var Hr = Math.min(65535, Rn.length - dr), sr = dr + Hr == Rn.length;
          for (jr.write_shift(1, +sr), jr.write_shift(2, Hr), jr.write_shift(2, ~Hr & 65535); Hr-- > 0; ) jr[jr.l++] = Rn[dr++];
        }
        return jr.l;
      }
      function Cn(Rn, jr) {
        for (var dr = 0, Hr = 0, sr = Te ? new Uint16Array(32768) : []; Hr < Rn.length; ) {
          var Zr = Math.min(65535, Rn.length - Hr);
          if (Zr < 10) {
            for (dr = pr(jr, dr, +(Hr + Zr == Rn.length)), dr & 7 && (dr += 8 - (dr & 7)), jr.l = dr / 8 | 0, jr.write_shift(2, Zr), jr.write_shift(2, ~Zr & 65535); Zr-- > 0; ) jr[jr.l++] = Rn[Hr++];
            dr = jr.l * 8;
            continue;
          }
          dr = pr(jr, dr, +(Hr + Zr == Rn.length) + 2);
          for (var fn = 0; Zr-- > 0; ) {
            var tr = Rn[Hr];
            fn = (fn << 5 ^ tr) & 32767;
            var fr = -1, tn = 0;
            if ((fr = sr[fn]) && (fr |= Hr & -32768, fr > Hr && (fr -= 32768), fr < Hr)) for (; Rn[fr + tn] == Rn[Hr + tn] && tn < 250; ) ++tn;
            if (tn > 2) {
              tr = Rr[tn], tr <= 22 ? dr = vr(jr, dr, Ie[tr + 1] >> 1) - 1 : (vr(jr, dr, 3), dr += 5, vr(jr, dr, Ie[tr - 23] >> 5), dr += 3);
              var pn = tr < 8 ? 0 : tr - 4 >> 2;
              pn > 0 && (zt(jr, dr, tn - xe[tr]), dr += pn), tr = Nr[Hr - fr], dr = vr(jr, dr, Ie[tr] >> 3), dr -= 3;
              var zr = tr < 4 ? 0 : tr - 2 >> 1;
              zr > 0 && (zt(jr, dr, Hr - fr - Se[tr]), dr += zr);
              for (var wn = 0; wn < tn; ++wn) sr[fn] = Hr & 32767, fn = (fn << 5 ^ Rn[Hr]) & 32767, ++Hr;
              Zr -= tn - 1;
            } else tr <= 143 ? tr = tr + 48 : dr = Ir(jr, dr, 1), dr = vr(jr, dr, Ie[tr]), sr[fn] = Hr & 32767, ++Hr;
          }
          dr = vr(jr, dr, 0) - 1;
        }
        return jr.l = (dr + 7) / 8 | 0, jr.l;
      }
      return function(jr, dr) {
        return jr.length < 8 ? Mr(jr, dr) : Cn(jr, dr);
      };
    })();
    function Tr(lr) {
      var Nr = new_buf(50 + Math.floor(lr.length * 1.1)), Yt = wr(lr, Nr);
      return Nr.slice(0, Yt);
    }
    var cr = Te ? new Uint16Array(32768) : _r(32768), xr = Te ? new Uint16Array(32768) : _r(32768), Ur = Te ? new Uint16Array(128) : _r(128), er = 1, mr = 1;
    function nr(lr, Nr) {
      var Yt = it(lr, Nr) + 257;
      Nr += 5;
      var ar = it(lr, Nr) + 1;
      Nr += 5;
      var Rr = St(lr, Nr) + 4;
      Nr += 4;
      for (var Mr = 0, Cn = Te ? new Uint8Array(19) : _r(19), Rn = [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ], jr = 1, dr = Te ? new Uint8Array(8) : _r(8), Hr = Te ? new Uint8Array(8) : _r(8), sr = Cn.length, Zr = 0; Zr < Rr; ++Zr) Cn[_e[Zr]] = Mr = jt(lr, Nr), jr < Mr && (jr = Mr), dr[Mr]++, Nr += 3;
      var fn = 0;
      for (dr[0] = 0, Zr = 1; Zr <= jr; ++Zr) Hr[Zr] = fn = fn + dr[Zr - 1] << 1;
      for (Zr = 0; Zr < sr; ++Zr) (fn = Cn[Zr]) != 0 && (Rn[Zr] = Hr[fn]++);
      var tr = 0;
      for (Zr = 0; Zr < sr; ++Zr) if (tr = Cn[Zr], tr != 0) {
        fn = Ie[Rn[Zr]] >> 8 - tr;
        for (var fr = (1 << 7 - tr) - 1; fr >= 0; --fr) Ur[fn | fr << tr] = tr & 7 | Zr << 3;
      }
      var tn = [];
      for (jr = 1; tn.length < Yt + ar; ) switch (fn = Ur[Ft(lr, Nr)], Nr += fn & 7, fn >>>= 3) {
        case 16:
          for (Mr = 3 + ct(lr, Nr), Nr += 2, fn = tn[tn.length - 1]; Mr-- > 0; ) tn.push(fn);
          break;
        case 17:
          for (Mr = 3 + jt(lr, Nr), Nr += 3; Mr-- > 0; ) tn.push(0);
          break;
        case 18:
          for (Mr = 11 + Ft(lr, Nr), Nr += 7; Mr-- > 0; ) tn.push(0);
          break;
        default:
          tn.push(fn), jr < fn && (jr = fn);
          break;
      }
      var pn = tn.slice(0, Yt), zr = tn.slice(Yt);
      for (Zr = Yt; Zr < 286; ++Zr) pn[Zr] = 0;
      for (Zr = ar; Zr < 30; ++Zr) zr[Zr] = 0;
      return er = $t(pn, cr, 286), mr = $t(zr, xr, 30), Nr;
    }
    function yr(lr, Nr) {
      if (lr[0] == 3 && !(lr[1] & 3)) return [
        new_raw_buf(Nr),
        2
      ];
      for (var Yt = 0, ar = 0, Rr = new_unsafe_buf(Nr || 1 << 18), Mr = 0, Cn = Rr.length >>> 0, Rn = 0, jr = 0; (ar & 1) == 0; ) {
        if (ar = jt(lr, Yt), Yt += 3, ar >>> 1) ar >> 1 == 1 ? (Rn = 9, jr = 5) : (Yt = nr(lr, Yt), Rn = er, jr = mr);
        else {
          Yt & 7 && (Yt += 8 - (Yt & 7));
          var dr = lr[Yt >>> 3] | lr[(Yt >>> 3) + 1] << 8;
          if (Yt += 32, dr > 0) for (!Nr && Cn < Mr + dr && (Rr = or(Rr, Mr + dr), Cn = Rr.length); dr-- > 0; ) Rr[Mr++] = lr[Yt >>> 3], Yt += 8;
          continue;
        }
        for (; ; ) {
          !Nr && Cn < Mr + 32767 && (Rr = or(Rr, Mr + 32767), Cn = Rr.length);
          var Hr = kt(lr, Yt, Rn), sr = ar >>> 1 == 1 ? ir[Hr] : cr[Hr];
          if (Yt += sr & 15, sr >>>= 4, (sr >>> 8 & 255) === 0) Rr[Mr++] = sr;
          else {
            if (sr == 256) break;
            sr -= 257;
            var Zr = sr < 8 ? 0 : sr - 4 >> 2;
            Zr > 5 && (Zr = 0);
            var fn = Mr + xe[sr];
            Zr > 0 && (fn += kt(lr, Yt, Zr), Yt += Zr), Hr = kt(lr, Yt, jr), sr = ar >>> 1 == 1 ? Pr[Hr] : xr[Hr], Yt += sr & 15, sr >>>= 4;
            var tr = sr < 4 ? 0 : sr - 2 >> 1, fr = Se[sr];
            for (tr > 0 && (fr += kt(lr, Yt, tr), Yt += tr), !Nr && Cn < fn && (Rr = or(Rr, fn + 100), Cn = Rr.length); Mr < fn; ) Rr[Mr] = Rr[Mr - fr], ++Mr;
          }
        }
      }
      return Nr ? [
        Rr,
        Yt + 7 >>> 3
      ] : [
        Rr.slice(0, Mr),
        Yt + 7 >>> 3
      ];
    }
    function rn(lr, Nr) {
      var Yt = lr.slice(lr.l || 0), ar = yr(Yt, Nr);
      return lr.l += ar[1], ar[0];
    }
    function mn(lr, Nr) {
      if (lr) typeof console < "u" && console.error(Nr);
      else throw new Error(Nr);
    }
    function Gn(lr, Nr) {
      var Yt = lr;
      prep_blob(Yt, 0);
      var ar = [], Rr = [], Mr = {
        FileIndex: ar,
        FullPaths: Rr
      };
      Y(Mr, {
        root: Nr.root
      });
      for (var Cn = Yt.length - 4; (Yt[Cn] != 80 || Yt[Cn + 1] != 75 || Yt[Cn + 2] != 5 || Yt[Cn + 3] != 6) && Cn >= 0; ) --Cn;
      Yt.l = Cn + 4, Yt.l += 4;
      var Rn = Yt.read_shift(2);
      Yt.l += 6;
      var jr = Yt.read_shift(4);
      for (Yt.l = jr, Cn = 0; Cn < Rn; ++Cn) {
        Yt.l += 20;
        var dr = Yt.read_shift(4), Hr = Yt.read_shift(4), sr = Yt.read_shift(2), Zr = Yt.read_shift(2), fn = Yt.read_shift(2);
        Yt.l += 8;
        var tr = Yt.read_shift(4), fr = g(Yt.slice(Yt.l + sr, Yt.l + sr + Zr));
        Yt.l += sr + Zr + fn;
        var tn = Yt.l;
        Yt.l = tr + 4, Qn(Yt, dr, Hr, Mr, fr), Yt.l = tn;
      }
      return Mr;
    }
    function Qn(lr, Nr, Yt, ar, Rr) {
      lr.l += 2;
      var Mr = lr.read_shift(2), Cn = lr.read_shift(2), Rn = h(lr);
      if (Mr & 8257) throw new Error("Unsupported ZIP encryption");
      for (var jr = lr.read_shift(4), dr = lr.read_shift(4), Hr = lr.read_shift(4), sr = lr.read_shift(2), Zr = lr.read_shift(2), fn = "", tr = 0; tr < sr; ++tr) fn += String.fromCharCode(lr[lr.l++]);
      if (Zr) {
        var fr = g(lr.slice(lr.l, lr.l + Zr));
        (fr[21589] || {}).mt && (Rn = fr[21589].mt), ((Rr || {})[21589] || {}).mt && (Rn = Rr[21589].mt);
      }
      lr.l += Zr;
      var tn = lr.slice(lr.l, lr.l + dr);
      switch (Cn) {
        case 8:
          tn = be(lr, Hr);
          break;
        case 0:
          break;
        default:
          throw new Error("Unsupported ZIP Compression method " + Cn);
      }
      var pn = false;
      Mr & 8 && (jr = lr.read_shift(4), jr == 134695760 && (jr = lr.read_shift(4), pn = true), dr = lr.read_shift(4), Hr = lr.read_shift(4)), dr != Nr && mn(pn, "Bad compressed size: " + Nr + " != " + dr), Hr != Yt && mn(pn, "Bad uncompressed size: " + Yt + " != " + Hr), Sr(ar, fn, tn, {
        unsafe: true,
        mt: Rn
      });
    }
    function bn(lr, Nr) {
      var Yt = Nr || {}, ar = [], Rr = [], Mr = new_buf(1), Cn = Yt.compression ? 8 : 0, Rn = 0, jr = 0, dr = 0, Hr = 0, sr = 0, Zr = lr.FullPaths[0], fn = Zr, tr = lr.FileIndex[0], fr = [], tn = 0;
      for (jr = 1; jr < lr.FullPaths.length; ++jr) if (fn = lr.FullPaths[jr].slice(Zr.length), tr = lr.FileIndex[jr], !(!tr.size || !tr.content || fn == "Sh33tJ5")) {
        var pn = Hr, zr = new_buf(fn.length);
        for (dr = 0; dr < fn.length; ++dr) zr.write_shift(1, fn.charCodeAt(dr) & 127);
        zr = zr.slice(0, zr.l), fr[sr] = CRC32.buf(tr.content, 0);
        var wn = tr.content;
        Cn == 8 && (wn = Ee(wn)), Mr = new_buf(30), Mr.write_shift(4, 67324752), Mr.write_shift(2, 20), Mr.write_shift(2, Rn), Mr.write_shift(2, Cn), tr.mt ? m(Mr, tr.mt) : Mr.write_shift(4, 0), Mr.write_shift(-4, fr[sr]), Mr.write_shift(4, wn.length), Mr.write_shift(4, tr.content.length), Mr.write_shift(2, zr.length), Mr.write_shift(2, 0), Hr += Mr.length, ar.push(Mr), Hr += zr.length, ar.push(zr), Hr += wn.length, ar.push(wn), Mr = new_buf(46), Mr.write_shift(4, 33639248), Mr.write_shift(2, 0), Mr.write_shift(2, 20), Mr.write_shift(2, Rn), Mr.write_shift(2, Cn), Mr.write_shift(4, 0), Mr.write_shift(-4, fr[sr]), Mr.write_shift(4, wn.length), Mr.write_shift(4, tr.content.length), Mr.write_shift(2, zr.length), Mr.write_shift(2, 0), Mr.write_shift(2, 0), Mr.write_shift(2, 0), Mr.write_shift(2, 0), Mr.write_shift(4, 0), Mr.write_shift(4, pn), tn += Mr.l, Rr.push(Mr), tn += zr.length, Rr.push(zr), ++sr;
      }
      return Mr = new_buf(22), Mr.write_shift(4, 101010256), Mr.write_shift(2, 0), Mr.write_shift(2, 0), Mr.write_shift(2, sr), Mr.write_shift(2, sr), Mr.write_shift(4, tn), Mr.write_shift(4, Hr), Mr.write_shift(2, 0), bconcat([
        bconcat(ar),
        bconcat(Rr),
        Mr
      ]);
    }
    var ta = {
      htm: "text/html",
      xml: "text/xml",
      gif: "image/gif",
      jpg: "image/jpeg",
      png: "image/png",
      mso: "application/x-mso",
      thmx: "application/vnd.ms-officetheme",
      sh33tj5: "application/octet-stream"
    };
    function ia(lr, Nr) {
      if (lr.ctype) return lr.ctype;
      var Yt = lr.name || "", ar = Yt.match(/\.([^\.]+)$/);
      return ar && ta[ar[1]] || Nr && (ar = (Yt = Nr).match(/[\.\\]([^\.\\])+$/), ar && ta[ar[1]]) ? ta[ar[1]] : "application/octet-stream";
    }
    function la(lr) {
      for (var Nr = Base64_encode(lr), Yt = [], ar = 0; ar < Nr.length; ar += 76) Yt.push(Nr.slice(ar, ar + 76));
      return Yt.join(`\r
`) + `\r
`;
    }
    function oa(lr) {
      var Nr = lr.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(dr) {
        var Hr = dr.charCodeAt(0).toString(16).toUpperCase();
        return "=" + (Hr.length == 1 ? "0" + Hr : Hr);
      });
      Nr = Nr.replace(/ $/mg, "=20").replace(/\t$/mg, "=09"), Nr.charAt(0) == `
` && (Nr = "=0D" + Nr.slice(1)), Nr = Nr.replace(/\r(?!\n)/mg, "=0D").replace(/\n\n/mg, `
=0A`).replace(/([^\r\n])\n/mg, "$1=0A");
      for (var Yt = [], ar = Nr.split(`\r
`), Rr = 0; Rr < ar.length; ++Rr) {
        var Mr = ar[Rr];
        if (Mr.length == 0) {
          Yt.push("");
          continue;
        }
        for (var Cn = 0; Cn < Mr.length; ) {
          var Rn = 76, jr = Mr.slice(Cn, Cn + Rn);
          jr.charAt(Rn - 1) == "=" ? Rn-- : jr.charAt(Rn - 2) == "=" ? Rn -= 2 : jr.charAt(Rn - 3) == "=" && (Rn -= 3), jr = Mr.slice(Cn, Cn + Rn), Cn += Rn, Cn < Mr.length && (jr += "="), Yt.push(jr);
        }
      }
      return Yt.join(`\r
`);
    }
    function Ja(lr) {
      for (var Nr = [], Yt = 0; Yt < lr.length; ++Yt) {
        for (var ar = lr[Yt]; Yt <= lr.length && ar.charAt(ar.length - 1) == "="; ) ar = ar.slice(0, ar.length - 1) + lr[++Yt];
        Nr.push(ar);
      }
      for (var Rr = 0; Rr < Nr.length; ++Rr) Nr[Rr] = Nr[Rr].replace(/[=][0-9A-Fa-f]{2}/g, function(Mr) {
        return String.fromCharCode(parseInt(Mr.slice(1), 16));
      });
      return s2a(Nr.join(`\r
`));
    }
    function Va(lr, Nr, Yt) {
      for (var ar = "", Rr = "", Mr = "", Cn, Rn = 0; Rn < 10; ++Rn) {
        var jr = Nr[Rn];
        if (!jr || jr.match(/^\s*$/)) break;
        var dr = jr.match(/^(.*?):\s*([^\s].*)$/);
        if (dr) switch (dr[1].toLowerCase()) {
          case "content-location":
            ar = dr[2].trim();
            break;
          case "content-type":
            Mr = dr[2].trim();
            break;
          case "content-transfer-encoding":
            Rr = dr[2].trim();
            break;
        }
      }
      switch (++Rn, Rr.toLowerCase()) {
        case "base64":
          Cn = s2a(Base64_decode(Nr.slice(Rn).join("")));
          break;
        case "quoted-printable":
          Cn = Ja(Nr.slice(Rn));
          break;
        default:
          throw new Error("Unsupported Content-Transfer-Encoding " + Rr);
      }
      var Hr = Sr(lr, ar.slice(Yt.length), Cn, {
        unsafe: true
      });
      Mr && (Hr.ctype = Mr);
    }
    function Ca(lr, Nr) {
      if (ue(lr.slice(0, 13)).toLowerCase() != "mime-version:") throw new Error("Unsupported MAD header");
      var Yt = Nr && Nr.root || "", ar = (has_buf && Buffer.isBuffer(lr) ? lr.toString("binary") : ue(lr)).split(`\r
`), Rr = 0, Mr = "";
      for (Rr = 0; Rr < ar.length; ++Rr) if (Mr = ar[Rr], !!/^Content-Location:/i.test(Mr) && (Mr = Mr.slice(Mr.indexOf("file")), Yt || (Yt = Mr.slice(0, Mr.lastIndexOf("/") + 1)), Mr.slice(0, Yt.length) != Yt)) for (; Yt.length > 0 && (Yt = Yt.slice(0, Yt.length - 1), Yt = Yt.slice(0, Yt.lastIndexOf("/") + 1), Mr.slice(0, Yt.length) != Yt); ) ;
      var Cn = (ar[1] || "").match(/boundary="(.*?)"/);
      if (!Cn) throw new Error("MAD cannot find boundary");
      var Rn = "--" + (Cn[1] || ""), jr = [], dr = [], Hr = {
        FileIndex: jr,
        FullPaths: dr
      };
      Y(Hr);
      var sr, Zr = 0;
      for (Rr = 0; Rr < ar.length; ++Rr) {
        var fn = ar[Rr];
        fn !== Rn && fn !== Rn + "--" || (Zr++ && Va(Hr, ar.slice(sr, Rr), Yt), sr = Rr);
      }
      return Hr;
    }
    function wa(lr, Nr) {
      var Yt = Nr || {}, ar = Yt.boundary || "SheetJS";
      ar = "------=" + ar;
      for (var Rr = [
        "MIME-Version: 1.0",
        'Content-Type: multipart/related; boundary="' + ar.slice(2) + '"',
        "",
        "",
        ""
      ], Mr = lr.FullPaths[0], Cn = Mr, Rn = lr.FileIndex[0], jr = 1; jr < lr.FullPaths.length; ++jr) if (Cn = lr.FullPaths[jr].slice(Mr.length), Rn = lr.FileIndex[jr], !(!Rn.size || !Rn.content || Cn == "Sh33tJ5")) {
        Cn = Cn.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(tn) {
          return "_x" + tn.charCodeAt(0).toString(16) + "_";
        }).replace(/[\u0080-\uFFFF]/g, function(tn) {
          return "_u" + tn.charCodeAt(0).toString(16) + "_";
        });
        for (var dr = Rn.content, Hr = has_buf && Buffer.isBuffer(dr) ? dr.toString("binary") : ue(dr), sr = 0, Zr = Math.min(1024, Hr.length), fn = 0, tr = 0; tr <= Zr; ++tr) (fn = Hr.charCodeAt(tr)) >= 32 && fn < 128 && ++sr;
        var fr = sr >= Zr * 4 / 5;
        Rr.push(ar), Rr.push("Content-Location: " + (Yt.root || "file:///C:/SheetJS/") + Cn), Rr.push("Content-Transfer-Encoding: " + (fr ? "quoted-printable" : "base64")), Rr.push("Content-Type: " + ia(Rn, Cn)), Rr.push(""), Rr.push(fr ? oa(Hr) : la(Hr));
      }
      return Rr.push(ar + `--\r
`), Rr.join(`\r
`);
    }
    function Xe(lr) {
      var Nr = {};
      return Y(Nr, lr), Nr;
    }
    function Sr(lr, Nr, Yt, ar) {
      var Rr = ar && ar.unsafe;
      Rr || Y(lr);
      var Mr = !Rr && CFB.find(lr, Nr);
      if (!Mr) {
        var Cn = lr.FullPaths[0];
        Nr.slice(0, Cn.length) == Cn ? Cn = Nr : (Cn.slice(-1) != "/" && (Cn += "/"), Cn = (Cn + Nr).replace("//", "/")), Mr = {
          name: p(Nr),
          type: 2
        }, lr.FileIndex.push(Mr), lr.FullPaths.push(Cn), Rr || CFB.utils.cfb_gc(lr);
      }
      return Mr.content = Yt, Mr.size = Yt ? Yt.length : 0, ar && (ar.CLSID && (Mr.clsid = ar.CLSID), ar.mt && (Mr.mt = ar.mt), ar.ct && (Mr.ct = ar.ct)), Mr;
    }
    function Yr(lr, Nr) {
      Y(lr);
      var Yt = CFB.find(lr, Nr);
      if (Yt) {
        for (var ar = 0; ar < lr.FileIndex.length; ++ar) if (lr.FileIndex[ar] == Yt) return lr.FileIndex.splice(ar, 1), lr.FullPaths.splice(ar, 1), true;
      }
      return false;
    }
    function Fr(lr, Nr, Yt) {
      Y(lr);
      var ar = CFB.find(lr, Nr);
      if (ar) {
        for (var Rr = 0; Rr < lr.FileIndex.length; ++Rr) if (lr.FileIndex[Rr] == ar) return lr.FileIndex[Rr].name = p(Yt), lr.FullPaths[Rr] = Yt, true;
      }
      return false;
    }
    function xn(lr) {
      ne(lr, true);
    }
    return u.find = se, u.read = H, u.parse = b, u.write = le, u.writeFile = pe, u.utils = {
      cfb_new: Xe,
      cfb_add: Sr,
      cfb_del: Yr,
      cfb_mov: Fr,
      cfb_gc: xn,
      ReadShift,
      CheckField,
      prep_blob,
      bconcat,
      use_zlib: ge,
      _deflateRaw: Tr,
      _inflateRaw: rn,
      consts: oe
    }, u;
  })();
  function blobify(i) {
    return typeof i == "string" ? s2ab(i) : Array.isArray(i) ? a2u(i) : i;
  }
  function write_dl(i, u, d) {
    if (typeof Deno < "u") {
      if (d && typeof u == "string") switch (d) {
        case "utf8":
          u = new TextEncoder(d).encode(u);
          break;
        case "binary":
          u = s2ab(u);
          break;
        default:
          throw new Error("Unsupported encoding " + d);
      }
      return Deno.writeFileSync(i, u);
    }
    var f = d == "utf8" ? utf8write(u) : u;
    if (typeof IE_SaveFile < "u") return IE_SaveFile(f, i);
    if (typeof Blob < "u") {
      var p = new Blob([
        blobify(f)
      ], {
        type: "application/octet-stream"
      });
      if (typeof navigator < "u" && navigator.msSaveBlob) return navigator.msSaveBlob(p, i);
      if (typeof saveAs < "u") return saveAs(p, i);
      if (typeof URL < "u" && typeof document < "u" && document.createElement && URL.createObjectURL) {
        var m = URL.createObjectURL(p);
        if (typeof chrome == "object" && typeof (chrome.downloads || {}).download == "function") return URL.revokeObjectURL && typeof setTimeout < "u" && setTimeout(function() {
          URL.revokeObjectURL(m);
        }, 6e4), chrome.downloads.download({
          url: m,
          filename: i,
          saveAs: true
        });
        var h = document.createElement("a");
        if (h.download != null) return h.download = i, h.href = m, document.body.appendChild(h), h.click(), document.body.removeChild(h), URL.revokeObjectURL && typeof setTimeout < "u" && setTimeout(function() {
          URL.revokeObjectURL(m);
        }, 6e4), m;
      }
    }
    if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
      var g = File(i);
      return g.open("w"), g.encoding = "binary", Array.isArray(u) && (u = a2s(u)), g.write(u), g.close(), u;
    } catch (v) {
      if (!v.message || !v.message.match(/onstruct/)) throw v;
    }
    throw new Error("cannot save file " + i);
  }
  function read_binary(i) {
    if (typeof Deno < "u") return Deno.readFileSync(i);
    if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
      var u = File(i);
      u.open("r"), u.encoding = "binary";
      var d = u.read();
      return u.close(), d;
    } catch (f) {
      if (!f.message || !f.message.match(/onstruct/)) throw f;
    }
    throw new Error("Cannot access file " + i);
  }
  function keys$1(i) {
    for (var u = Object.keys(i), d = [], f = 0; f < u.length; ++f) Object.prototype.hasOwnProperty.call(i, u[f]) && d.push(u[f]);
    return d;
  }
  function evert_key(i, u) {
    for (var d = [], f = keys$1(i), p = 0; p !== f.length; ++p) d[i[f[p]][u]] == null && (d[i[f[p]][u]] = f[p]);
    return d;
  }
  function evert(i) {
    for (var u = [], d = keys$1(i), f = 0; f !== d.length; ++f) u[i[d[f]]] = d[f];
    return u;
  }
  function evert_num(i) {
    for (var u = [], d = keys$1(i), f = 0; f !== d.length; ++f) u[i[d[f]]] = parseInt(d[f], 10);
    return u;
  }
  function evert_arr(i) {
    for (var u = [], d = keys$1(i), f = 0; f !== d.length; ++f) u[i[d[f]]] == null && (u[i[d[f]]] = []), u[i[d[f]]].push(d[f]);
    return u;
  }
  var basedate = new Date(1899, 11, 30, 0, 0, 0);
  function datenum(i, u) {
    var d = i.getTime(), f = basedate.getTime() + (i.getTimezoneOffset() - basedate.getTimezoneOffset()) * 6e4;
    return (d - f) / (1440 * 60 * 1e3);
  }
  var refdate = /* @__PURE__ */ new Date(), dnthresh = basedate.getTime() + (refdate.getTimezoneOffset() - basedate.getTimezoneOffset()) * 6e4, refoffset = refdate.getTimezoneOffset();
  function numdate(i) {
    var u = /* @__PURE__ */ new Date();
    return u.setTime(i * 24 * 60 * 60 * 1e3 + dnthresh), u.getTimezoneOffset() !== refoffset && u.setTime(u.getTime() + (u.getTimezoneOffset() - refoffset) * 6e4), u;
  }
  function parse_isodur(i) {
    var u = 0, d = 0, f = false, p = i.match(/P([0-9\.]+Y)?([0-9\.]+M)?([0-9\.]+D)?T([0-9\.]+H)?([0-9\.]+M)?([0-9\.]+S)?/);
    if (!p) throw new Error("|" + i + "| is not an ISO8601 Duration");
    for (var m = 1; m != p.length; ++m) if (p[m]) {
      switch (d = 1, m > 3 && (f = true), p[m].slice(p[m].length - 1)) {
        case "Y":
          throw new Error("Unsupported ISO Duration Field: " + p[m].slice(p[m].length - 1));
        case "D":
          d *= 24;
        case "H":
          d *= 60;
        case "M":
          if (f) d *= 60;
          else throw new Error("Unsupported ISO Duration Field: M");
      }
      u += d * parseInt(p[m], 10);
    }
    return u;
  }
  var good_pd_date_1 = /* @__PURE__ */ new Date("2017-02-19T19:06:09.000Z"), good_pd_date = isNaN(good_pd_date_1.getFullYear()) ? /* @__PURE__ */ new Date("2/19/17") : good_pd_date_1, good_pd = good_pd_date.getFullYear() == 2017;
  function parseDate(i, u) {
    var d = new Date(i);
    if (good_pd) return u > 0 ? d.setTime(d.getTime() + d.getTimezoneOffset() * 60 * 1e3) : u < 0 && d.setTime(d.getTime() - d.getTimezoneOffset() * 60 * 1e3), d;
    if (i instanceof Date) return i;
    if (good_pd_date.getFullYear() == 1917 && !isNaN(d.getFullYear())) {
      var f = d.getFullYear();
      return i.indexOf("" + f) > -1 || d.setFullYear(d.getFullYear() + 100), d;
    }
    var p = i.match(/\d+/g) || [
      "2017",
      "2",
      "19",
      "0",
      "0",
      "0"
    ], m = new Date(+p[0], +p[1] - 1, +p[2], +p[3] || 0, +p[4] || 0, +p[5] || 0);
    return i.indexOf("Z") > -1 && (m = new Date(m.getTime() - m.getTimezoneOffset() * 60 * 1e3)), m;
  }
  function cc2str(i, u) {
    if (has_buf && Buffer.isBuffer(i)) {
      if (u) {
        if (i[0] == 255 && i[1] == 254) return utf8write(i.slice(2).toString("utf16le"));
        if (i[1] == 254 && i[2] == 255) return utf8write(utf16beread(i.slice(2).toString("binary")));
      }
      return i.toString("binary");
    }
    if (typeof TextDecoder < "u") try {
      if (u) {
        if (i[0] == 255 && i[1] == 254) return utf8write(new TextDecoder("utf-16le").decode(i.slice(2)));
        if (i[0] == 254 && i[1] == 255) return utf8write(new TextDecoder("utf-16be").decode(i.slice(2)));
      }
      var d = {
        "\u20AC": "\x80",
        "\u201A": "\x82",
        \u0192: "\x83",
        "\u201E": "\x84",
        "\u2026": "\x85",
        "\u2020": "\x86",
        "\u2021": "\x87",
        "\u02C6": "\x88",
        "\u2030": "\x89",
        \u0160: "\x8A",
        "\u2039": "\x8B",
        \u0152: "\x8C",
        \u017D: "\x8E",
        "\u2018": "\x91",
        "\u2019": "\x92",
        "\u201C": "\x93",
        "\u201D": "\x94",
        "\u2022": "\x95",
        "\u2013": "\x96",
        "\u2014": "\x97",
        "\u02DC": "\x98",
        "\u2122": "\x99",
        \u0161: "\x9A",
        "\u203A": "\x9B",
        \u0153: "\x9C",
        \u017E: "\x9E",
        \u0178: "\x9F"
      };
      return Array.isArray(i) && (i = new Uint8Array(i)), new TextDecoder("latin1").decode(i).replace(/[€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, function(m) {
        return d[m] || m;
      });
    } catch {
    }
    for (var f = [], p = 0; p != i.length; ++p) f.push(String.fromCharCode(i[p]));
    return f.join("");
  }
  function dup(i) {
    if (typeof JSON < "u" && !Array.isArray(i)) return JSON.parse(JSON.stringify(i));
    if (typeof i != "object" || i == null) return i;
    if (i instanceof Date) return new Date(i.getTime());
    var u = {};
    for (var d in i) Object.prototype.hasOwnProperty.call(i, d) && (u[d] = dup(i[d]));
    return u;
  }
  function fill(i, u) {
    for (var d = ""; d.length < u; ) d += i;
    return d;
  }
  function fuzzynum(i) {
    var u = Number(i);
    if (!isNaN(u)) return isFinite(u) ? u : NaN;
    if (!/\d/.test(i)) return u;
    var d = 1, f = i.replace(/([\d]),([\d])/g, "$1$2").replace(/[$]/g, "").replace(/[%]/g, function() {
      return d *= 100, "";
    });
    return !isNaN(u = Number(f)) || (f = f.replace(/[(](.*)[)]/, function(p, m) {
      return d = -d, m;
    }), !isNaN(u = Number(f))) ? u / d : u;
  }
  var lower_months = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december"
  ];
  function fuzzydate(i) {
    var u = new Date(i), d = /* @__PURE__ */ new Date(NaN), f = u.getYear(), p = u.getMonth(), m = u.getDate();
    if (isNaN(m)) return d;
    var h = i.toLowerCase();
    if (h.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
      if (h = h.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, ""), h.length > 3 && lower_months.indexOf(h) == -1) return d;
    } else if (h.match(/[a-z]/)) return d;
    return f < 0 || f > 8099 ? d : (p > 0 || m > 1) && f != 101 ? u : i.match(/[^-0-9:,\/\\]/) ? d : u;
  }
  var split_regex = (function() {
    var i = "abacaba".split(/(:?b)/i).length == 5;
    return function(d, f, p) {
      if (i || typeof f == "string") return d.split(f);
      for (var m = d.split(f), h = [
        m[0]
      ], g = 1; g < m.length; ++g) h.push(p), h.push(m[g]);
      return h;
    };
  })();
  function getdatastr(i) {
    return i ? i.content && i.type ? cc2str(i.content, true) : i.data ? debom(i.data) : i.asNodeBuffer && has_buf ? debom(i.asNodeBuffer().toString("binary")) : i.asBinary ? debom(i.asBinary()) : i._data && i._data.getContent ? debom(cc2str(Array.prototype.slice.call(i._data.getContent(), 0))) : null : null;
  }
  function getdatabin(i) {
    if (!i) return null;
    if (i.data) return char_codes(i.data);
    if (i.asNodeBuffer && has_buf) return i.asNodeBuffer();
    if (i._data && i._data.getContent) {
      var u = i._data.getContent();
      return typeof u == "string" ? char_codes(u) : Array.prototype.slice.call(u);
    }
    return i.content && i.type ? i.content : null;
  }
  function getdata(i) {
    return i && i.name.slice(-4) === ".bin" ? getdatabin(i) : getdatastr(i);
  }
  function safegetzipfile(i, u) {
    for (var d = i.FullPaths || keys$1(i.files), f = u.toLowerCase().replace(/[\/]/g, "\\"), p = f.replace(/\\/g, "/"), m = 0; m < d.length; ++m) {
      var h = d[m].replace(/^Root Entry[\/]/, "").toLowerCase();
      if (f == h || p == h) return i.files ? i.files[d[m]] : i.FileIndex[m];
    }
    return null;
  }
  function getzipfile(i, u) {
    var d = safegetzipfile(i, u);
    if (d == null) throw new Error("Cannot find file " + u + " in zip");
    return d;
  }
  function getzipdata(i, u, d) {
    if (!d) return getdata(getzipfile(i, u));
    if (!u) return null;
    try {
      return getzipdata(i, u);
    } catch {
      return null;
    }
  }
  function getzipstr(i, u, d) {
    if (!d) return getdatastr(getzipfile(i, u));
    if (!u) return null;
    try {
      return getzipstr(i, u);
    } catch {
      return null;
    }
  }
  function getzipbin(i, u, d) {
    return getdatabin(getzipfile(i, u));
  }
  function zipentries(i) {
    for (var u = i.FullPaths || keys$1(i.files), d = [], f = 0; f < u.length; ++f) u[f].slice(-1) != "/" && d.push(u[f].replace(/^Root Entry[\/]/, ""));
    return d.sort();
  }
  function zip_add_file(i, u, d) {
    if (i.FullPaths) {
      if (typeof d == "string") {
        var f;
        return has_buf ? f = Buffer_from(d) : f = utf8decode(d), CFB.utils.cfb_add(i, u, f);
      }
      CFB.utils.cfb_add(i, u, d);
    } else i.file(u, d);
  }
  function zip_new() {
    return CFB.utils.cfb_new();
  }
  function zip_read(i, u) {
    switch (u.type) {
      case "base64":
        return CFB.read(i, {
          type: "base64"
        });
      case "binary":
        return CFB.read(i, {
          type: "binary"
        });
      case "buffer":
      case "array":
        return CFB.read(i, {
          type: "buffer"
        });
    }
    throw new Error("Unrecognized type " + u.type);
  }
  function resolve_path(i, u) {
    if (i.charAt(0) == "/") return i.slice(1);
    var d = u.split("/");
    u.slice(-1) != "/" && d.pop();
    for (var f = i.split("/"); f.length !== 0; ) {
      var p = f.shift();
      p === ".." ? d.pop() : p !== "." && d.push(p);
    }
    return d.join("/");
  }
  var XML_HEADER = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r
`, attregexg = /([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, tagregex1 = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'">\s=]+))*\s*[\/\?]?>/mg, tagregex2 = /<[^>]*>/g, tagregex = XML_HEADER.match(tagregex1) ? tagregex1 : tagregex2, nsregex = /<\w*:/, nsregex2 = /<(\/?)\w+:/;
  function parsexmltag(i, u, d) {
    for (var f = {}, p = 0, m = 0; p !== i.length && !((m = i.charCodeAt(p)) === 32 || m === 10 || m === 13); ++p) ;
    if (u || (f[0] = i.slice(0, p)), p === i.length) return f;
    var h = i.match(attregexg), g = 0, v = "", A = 0, b = "", E = "", j = 1;
    if (h) for (A = 0; A != h.length; ++A) {
      for (E = h[A], m = 0; m != E.length && E.charCodeAt(m) !== 61; ++m) ;
      for (b = E.slice(0, m).trim(); E.charCodeAt(m + 1) == 32; ) ++m;
      for (j = (p = E.charCodeAt(m + 1)) == 34 || p == 39 ? 1 : 0, v = E.slice(m + 1 + j, E.length - j), g = 0; g != b.length && b.charCodeAt(g) !== 58; ++g) ;
      if (g === b.length) b.indexOf("_") > 0 && (b = b.slice(0, b.indexOf("_"))), f[b] = v, f[b.toLowerCase()] = v;
      else {
        var w = (g === 5 && b.slice(0, 5) === "xmlns" ? "xmlns" : "") + b.slice(g + 1);
        if (f[w] && b.slice(g - 3, g) == "ext") continue;
        f[w] = v, f[w.toLowerCase()] = v;
      }
    }
    return f;
  }
  function strip_ns(i) {
    return i.replace(nsregex2, "<$1");
  }
  var encodings = {
    "&quot;": '"',
    "&apos;": "'",
    "&gt;": ">",
    "&lt;": "<",
    "&amp;": "&"
  }, rencoding = evert(encodings), unescapexml = /* @__PURE__ */ (function() {
    var i = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/ig, u = /_x([\da-fA-F]{4})_/ig;
    return function d(f) {
      var p = f + "", m = p.indexOf("<![CDATA[");
      if (m == -1) return p.replace(i, function(g, v) {
        return encodings[g] || String.fromCharCode(parseInt(v, g.indexOf("x") > -1 ? 16 : 10)) || g;
      }).replace(u, function(g, v) {
        return String.fromCharCode(parseInt(v, 16));
      });
      var h = p.indexOf("]]>");
      return d(p.slice(0, m)) + p.slice(m + 9, h) + d(p.slice(h + 3));
    };
  })(), decregex = /[&<>'"]/g, charegex = /[\u0000-\u0008\u000b-\u001f]/g;
  function escapexml(i) {
    var u = i + "";
    return u.replace(decregex, function(d) {
      return rencoding[d];
    }).replace(charegex, function(d) {
      return "_x" + ("000" + d.charCodeAt(0).toString(16)).slice(-4) + "_";
    });
  }
  function escapexmltag(i) {
    return escapexml(i).replace(/ /g, "_x0020_");
  }
  var htmlcharegex = /[\u0000-\u001f]/g;
  function escapehtml(i) {
    var u = i + "";
    return u.replace(decregex, function(d) {
      return rencoding[d];
    }).replace(/\n/g, "<br/>").replace(htmlcharegex, function(d) {
      return "&#x" + ("000" + d.charCodeAt(0).toString(16)).slice(-4) + ";";
    });
  }
  function escapexlml(i) {
    var u = i + "";
    return u.replace(decregex, function(d) {
      return rencoding[d];
    }).replace(htmlcharegex, function(d) {
      return "&#x" + d.charCodeAt(0).toString(16).toUpperCase() + ";";
    });
  }
  var xlml_fixstr = /* @__PURE__ */ (function() {
    var i = /&#(\d+);/g;
    function u(d, f) {
      return String.fromCharCode(parseInt(f, 10));
    }
    return function(f) {
      return f.replace(i, u);
    };
  })();
  function xlml_unfixstr(i) {
    return i.replace(/(\r\n|[\r\n])/g, "&#10;");
  }
  function parsexmlbool(i) {
    switch (i) {
      case 1:
      case true:
      case "1":
      case "true":
      case "TRUE":
        return true;
      default:
        return false;
    }
  }
  function utf8reada(i) {
    for (var u = "", d = 0, f = 0, p = 0, m = 0, h = 0, g = 0; d < i.length; ) {
      if (f = i.charCodeAt(d++), f < 128) {
        u += String.fromCharCode(f);
        continue;
      }
      if (p = i.charCodeAt(d++), f > 191 && f < 224) {
        h = (f & 31) << 6, h |= p & 63, u += String.fromCharCode(h);
        continue;
      }
      if (m = i.charCodeAt(d++), f < 240) {
        u += String.fromCharCode((f & 15) << 12 | (p & 63) << 6 | m & 63);
        continue;
      }
      h = i.charCodeAt(d++), g = ((f & 7) << 18 | (p & 63) << 12 | (m & 63) << 6 | h & 63) - 65536, u += String.fromCharCode(55296 + (g >>> 10 & 1023)), u += String.fromCharCode(56320 + (g & 1023));
    }
    return u;
  }
  function utf8readb(i) {
    var u = new_raw_buf(2 * i.length), d, f, p = 1, m = 0, h = 0, g;
    for (f = 0; f < i.length; f += p) p = 1, (g = i.charCodeAt(f)) < 128 ? d = g : g < 224 ? (d = (g & 31) * 64 + (i.charCodeAt(f + 1) & 63), p = 2) : g < 240 ? (d = (g & 15) * 4096 + (i.charCodeAt(f + 1) & 63) * 64 + (i.charCodeAt(f + 2) & 63), p = 3) : (p = 4, d = (g & 7) * 262144 + (i.charCodeAt(f + 1) & 63) * 4096 + (i.charCodeAt(f + 2) & 63) * 64 + (i.charCodeAt(f + 3) & 63), d -= 65536, h = 55296 + (d >>> 10 & 1023), d = 56320 + (d & 1023)), h !== 0 && (u[m++] = h & 255, u[m++] = h >>> 8, h = 0), u[m++] = d % 256, u[m++] = d >>> 8;
    return u.slice(0, m).toString("ucs2");
  }
  function utf8readc(i) {
    return Buffer_from(i, "binary").toString("utf8");
  }
  var utf8corpus = "foo bar baz\xE2\x98\x83\xF0\x9F\x8D\xA3", utf8read = has_buf && (utf8readc(utf8corpus) == utf8reada(utf8corpus) && utf8readc || utf8readb(utf8corpus) == utf8reada(utf8corpus) && utf8readb) || utf8reada, utf8write = has_buf ? function(i) {
    return Buffer_from(i, "utf8").toString("binary");
  } : function(i) {
    for (var u = [], d = 0, f = 0, p = 0; d < i.length; ) switch (f = i.charCodeAt(d++), true) {
      case f < 128:
        u.push(String.fromCharCode(f));
        break;
      case f < 2048:
        u.push(String.fromCharCode(192 + (f >> 6))), u.push(String.fromCharCode(128 + (f & 63)));
        break;
      case (f >= 55296 && f < 57344):
        f -= 55296, p = i.charCodeAt(d++) - 56320 + (f << 10), u.push(String.fromCharCode(240 + (p >> 18 & 7))), u.push(String.fromCharCode(144 + (p >> 12 & 63))), u.push(String.fromCharCode(128 + (p >> 6 & 63))), u.push(String.fromCharCode(128 + (p & 63)));
        break;
      default:
        u.push(String.fromCharCode(224 + (f >> 12))), u.push(String.fromCharCode(128 + (f >> 6 & 63))), u.push(String.fromCharCode(128 + (f & 63)));
    }
    return u.join("");
  }, matchtag = /* @__PURE__ */ (function() {
    var i = {};
    return function(d, f) {
      var p = d + "|" + (f || "");
      return i[p] ? i[p] : i[p] = new RegExp("<(?:\\w+:)?" + d + '(?: xml:space="preserve")?(?:[^>]*)>([\\s\\S]*?)</(?:\\w+:)?' + d + ">", f || "");
    };
  })(), htmldecode = (function() {
    var i = [
      [
        "nbsp",
        " "
      ],
      [
        "middot",
        "\xB7"
      ],
      [
        "quot",
        '"'
      ],
      [
        "apos",
        "'"
      ],
      [
        "gt",
        ">"
      ],
      [
        "lt",
        "<"
      ],
      [
        "amp",
        "&"
      ]
    ].map(function(u) {
      return [
        new RegExp("&" + u[0] + ";", "ig"),
        u[1]
      ];
    });
    return function(d) {
      for (var f = d.replace(/^[\t\n\r ]+/, "").replace(/[\t\n\r ]+$/, "").replace(/>\s+/g, ">").replace(/\s+</g, "<").replace(/[\t\n\r ]+/g, " ").replace(/<\s*[bB][rR]\s*\/?>/g, `
`).replace(/<[^>]*>/g, ""), p = 0; p < i.length; ++p) f = f.replace(i[p][0], i[p][1]);
      return f;
    };
  })(), vtregex = /* @__PURE__ */ (function() {
    var i = {};
    return function(d) {
      return i[d] !== void 0 ? i[d] : i[d] = new RegExp("<(?:vt:)?" + d + ">([\\s\\S]*?)</(?:vt:)?" + d + ">", "g");
    };
  })(), vtvregex = /<\/?(?:vt:)?variant>/g, vtmregex = /<(?:vt:)([^>]*)>([\s\S]*)</;
  function parseVector(i, u) {
    var d = parsexmltag(i), f = i.match(vtregex(d.baseType)) || [], p = [];
    if (f.length != d.size) {
      if (u.WTF) throw new Error("unexpected vector length " + f.length + " != " + d.size);
      return p;
    }
    return f.forEach(function(m) {
      var h = m.replace(vtvregex, "").match(vtmregex);
      h && p.push({
        v: utf8read(h[2]),
        t: h[1]
      });
    }), p;
  }
  var wtregex = /(^\s|\s$|\n)/;
  function writetag(i, u) {
    return "<" + i + (u.match(wtregex) ? ' xml:space="preserve"' : "") + ">" + u + "</" + i + ">";
  }
  function wxt_helper(i) {
    return keys$1(i).map(function(u) {
      return " " + u + '="' + i[u] + '"';
    }).join("");
  }
  function writextag(i, u, d) {
    return "<" + i + (d != null ? wxt_helper(d) : "") + (u != null ? (u.match(wtregex) ? ' xml:space="preserve"' : "") + ">" + u + "</" + i : "/") + ">";
  }
  function write_w3cdtf(i, u) {
    try {
      return i.toISOString().replace(/\.\d*/, "");
    } catch (d) {
      if (u) throw d;
    }
    return "";
  }
  function write_vt(i, u) {
    switch (typeof i) {
      case "string":
        var d = writextag("vt:lpwstr", escapexml(i));
        return d = d.replace(/&quot;/g, "_x0022_"), d;
      case "number":
        return writextag((i | 0) == i ? "vt:i4" : "vt:r8", escapexml(String(i)));
      case "boolean":
        return writextag("vt:bool", i ? "true" : "false");
    }
    if (i instanceof Date) return writextag("vt:filetime", write_w3cdtf(i));
    throw new Error("Unable to serialize " + i);
  }
  function xlml_normalize(i) {
    if (has_buf && Buffer.isBuffer(i)) return i.toString("utf8");
    if (typeof i == "string") return i;
    if (typeof Uint8Array < "u" && i instanceof Uint8Array) return utf8read(a2s(ab2a(i)));
    throw new Error("Bad input format: expected Buffer or string");
  }
  var xlmlregex = /<(\/?)([^\s?><!\/:]*:|)([^\s?<>:\/]+)(?:[\s?:\/][^>]*)?>/mg, XMLNS = {
    CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
    CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
    EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
    CT: "http://schemas.openxmlformats.org/package/2006/content-types",
    RELS: "http://schemas.openxmlformats.org/package/2006/relationships",
    TCMNT: "http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments",
    dc: "http://purl.org/dc/elements/1.1/",
    dcterms: "http://purl.org/dc/terms/",
    dcmitype: "http://purl.org/dc/dcmitype/",
    r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes",
    xsi: "http://www.w3.org/2001/XMLSchema-instance",
    xsd: "http://www.w3.org/2001/XMLSchema"
  }, XMLNS_main = [
    "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
    "http://purl.oclc.org/ooxml/spreadsheetml/main",
    "http://schemas.microsoft.com/office/excel/2006/main",
    "http://schemas.microsoft.com/office/excel/2006/2"
  ], XLMLNS = {
    o: "urn:schemas-microsoft-com:office:office",
    x: "urn:schemas-microsoft-com:office:excel",
    ss: "urn:schemas-microsoft-com:office:spreadsheet",
    dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
    mv: "http://macVmlSchemaUri",
    v: "urn:schemas-microsoft-com:vml",
    html: "http://www.w3.org/TR/REC-html40"
  };
  function read_double_le(i, u) {
    for (var d = 1 - 2 * (i[u + 7] >>> 7), f = ((i[u + 7] & 127) << 4) + (i[u + 6] >>> 4 & 15), p = i[u + 6] & 15, m = 5; m >= 0; --m) p = p * 256 + i[u + m];
    return f == 2047 ? p == 0 ? d * (1 / 0) : NaN : (f == 0 ? f = -1022 : (f -= 1023, p += Math.pow(2, 52)), d * Math.pow(2, f - 52) * p);
  }
  function write_double_le(i, u, d) {
    var f = (u < 0 || 1 / u == -1 / 0 ? 1 : 0) << 7, p = 0, m = 0, h = f ? -u : u;
    isFinite(h) ? h == 0 ? p = m = 0 : (p = Math.floor(Math.log(h) / Math.LN2), m = h * Math.pow(2, 52 - p), p <= -1023 && (!isFinite(m) || m < Math.pow(2, 52)) ? p = -1022 : (m -= Math.pow(2, 52), p += 1023)) : (p = 2047, m = isNaN(u) ? 26985 : 0);
    for (var g = 0; g <= 5; ++g, m /= 256) i[d + g] = m & 255;
    i[d + 6] = (p & 15) << 4 | m & 15, i[d + 7] = p >> 4 | f;
  }
  var ___toBuffer = function(i) {
    for (var u = [], d = 10240, f = 0; f < i[0].length; ++f) if (i[0][f]) for (var p = 0, m = i[0][f].length; p < m; p += d) u.push.apply(u, i[0][f].slice(p, p + d));
    return u;
  }, __toBuffer = has_buf ? function(i) {
    return i[0].length > 0 && Buffer.isBuffer(i[0][0]) ? Buffer.concat(i[0].map(function(u) {
      return Buffer.isBuffer(u) ? u : Buffer_from(u);
    })) : ___toBuffer(i);
  } : ___toBuffer, ___utf16le = function(i, u, d) {
    for (var f = [], p = u; p < d; p += 2) f.push(String.fromCharCode(__readUInt16LE(i, p)));
    return f.join("").replace(chr0, "");
  }, __utf16le = has_buf ? function(i, u, d) {
    return Buffer.isBuffer(i) ? i.toString("utf16le", u, d).replace(chr0, "") : ___utf16le(i, u, d);
  } : ___utf16le, ___hexlify = function(i, u, d) {
    for (var f = [], p = u; p < u + d; ++p) f.push(("0" + i[p].toString(16)).slice(-2));
    return f.join("");
  }, __hexlify = has_buf ? function(i, u, d) {
    return Buffer.isBuffer(i) ? i.toString("hex", u, u + d) : ___hexlify(i, u, d);
  } : ___hexlify, ___utf8 = function(i, u, d) {
    for (var f = [], p = u; p < d; p++) f.push(String.fromCharCode(__readUInt8(i, p)));
    return f.join("");
  }, __utf8 = has_buf ? function(u, d, f) {
    return Buffer.isBuffer(u) ? u.toString("utf8", d, f) : ___utf8(u, d, f);
  } : ___utf8, ___lpstr = function(i, u) {
    var d = __readUInt32LE(i, u);
    return d > 0 ? __utf8(i, u + 4, u + 4 + d - 1) : "";
  }, __lpstr = ___lpstr, ___cpstr = function(i, u) {
    var d = __readUInt32LE(i, u);
    return d > 0 ? __utf8(i, u + 4, u + 4 + d - 1) : "";
  }, __cpstr = ___cpstr, ___lpwstr = function(i, u) {
    var d = 2 * __readUInt32LE(i, u);
    return d > 0 ? __utf8(i, u + 4, u + 4 + d - 1) : "";
  }, __lpwstr = ___lpwstr, ___lpp4 = function(u, d) {
    var f = __readUInt32LE(u, d);
    return f > 0 ? __utf16le(u, d + 4, d + 4 + f) : "";
  }, __lpp4 = ___lpp4, ___8lpp4 = function(i, u) {
    var d = __readUInt32LE(i, u);
    return d > 0 ? __utf8(i, u + 4, u + 4 + d) : "";
  }, __8lpp4 = ___8lpp4, ___double = function(i, u) {
    return read_double_le(i, u);
  }, __double = ___double, is_buf = function(u) {
    return Array.isArray(u) || typeof Uint8Array < "u" && u instanceof Uint8Array;
  };
  has_buf && (__lpstr = function(u, d) {
    if (!Buffer.isBuffer(u)) return ___lpstr(u, d);
    var f = u.readUInt32LE(d);
    return f > 0 ? u.toString("utf8", d + 4, d + 4 + f - 1) : "";
  }, __cpstr = function(u, d) {
    if (!Buffer.isBuffer(u)) return ___cpstr(u, d);
    var f = u.readUInt32LE(d);
    return f > 0 ? u.toString("utf8", d + 4, d + 4 + f - 1) : "";
  }, __lpwstr = function(u, d) {
    if (!Buffer.isBuffer(u)) return ___lpwstr(u, d);
    var f = 2 * u.readUInt32LE(d);
    return u.toString("utf16le", d + 4, d + 4 + f - 1);
  }, __lpp4 = function(u, d) {
    if (!Buffer.isBuffer(u)) return ___lpp4(u, d);
    var f = u.readUInt32LE(d);
    return u.toString("utf16le", d + 4, d + 4 + f);
  }, __8lpp4 = function(u, d) {
    if (!Buffer.isBuffer(u)) return ___8lpp4(u, d);
    var f = u.readUInt32LE(d);
    return u.toString("utf8", d + 4, d + 4 + f);
  }, __double = function(u, d) {
    return Buffer.isBuffer(u) ? u.readDoubleLE(d) : ___double(u, d);
  }, is_buf = function(u) {
    return Buffer.isBuffer(u) || Array.isArray(u) || typeof Uint8Array < "u" && u instanceof Uint8Array;
  });
  var __readUInt8 = function(i, u) {
    return i[u];
  }, __readUInt16LE = function(i, u) {
    return i[u + 1] * 256 + i[u];
  }, __readInt16LE = function(i, u) {
    var d = i[u + 1] * 256 + i[u];
    return d < 32768 ? d : (65535 - d + 1) * -1;
  }, __readUInt32LE = function(i, u) {
    return i[u + 3] * (1 << 24) + (i[u + 2] << 16) + (i[u + 1] << 8) + i[u];
  }, __readInt32LE = function(i, u) {
    return i[u + 3] << 24 | i[u + 2] << 16 | i[u + 1] << 8 | i[u];
  }, __readInt32BE = function(i, u) {
    return i[u] << 24 | i[u + 1] << 16 | i[u + 2] << 8 | i[u + 3];
  };
  function ReadShift(i, u) {
    var d = "", f, p, m = [], h, g, v, A;
    switch (u) {
      case "dbcs":
        if (A = this.l, has_buf && Buffer.isBuffer(this)) d = this.slice(this.l, this.l + 2 * i).toString("utf16le");
        else for (v = 0; v < i; ++v) d += String.fromCharCode(__readUInt16LE(this, A)), A += 2;
        i *= 2;
        break;
      case "utf8":
        d = __utf8(this, this.l, this.l + i);
        break;
      case "utf16le":
        i *= 2, d = __utf16le(this, this.l, this.l + i);
        break;
      case "wstr":
        return ReadShift.call(this, i, "dbcs");
      case "lpstr-ansi":
        d = __lpstr(this, this.l), i = 4 + __readUInt32LE(this, this.l);
        break;
      case "lpstr-cp":
        d = __cpstr(this, this.l), i = 4 + __readUInt32LE(this, this.l);
        break;
      case "lpwstr":
        d = __lpwstr(this, this.l), i = 4 + 2 * __readUInt32LE(this, this.l);
        break;
      case "lpp4":
        i = 4 + __readUInt32LE(this, this.l), d = __lpp4(this, this.l), i & 2 && (i += 2);
        break;
      case "8lpp4":
        i = 4 + __readUInt32LE(this, this.l), d = __8lpp4(this, this.l), i & 3 && (i += 4 - (i & 3));
        break;
      case "cstr":
        for (i = 0, d = ""; (h = __readUInt8(this, this.l + i++)) !== 0; ) m.push(_getchar(h));
        d = m.join("");
        break;
      case "_wstr":
        for (i = 0, d = ""; (h = __readUInt16LE(this, this.l + i)) !== 0; ) m.push(_getchar(h)), i += 2;
        i += 2, d = m.join("");
        break;
      case "dbcs-cont":
        for (d = "", A = this.l, v = 0; v < i; ++v) {
          if (this.lens && this.lens.indexOf(A) !== -1) return h = __readUInt8(this, A), this.l = A + 1, g = ReadShift.call(this, i - v, h ? "dbcs-cont" : "sbcs-cont"), m.join("") + g;
          m.push(_getchar(__readUInt16LE(this, A))), A += 2;
        }
        d = m.join(""), i *= 2;
        break;
      case "cpstr":
      case "sbcs-cont":
        for (d = "", A = this.l, v = 0; v != i; ++v) {
          if (this.lens && this.lens.indexOf(A) !== -1) return h = __readUInt8(this, A), this.l = A + 1, g = ReadShift.call(this, i - v, h ? "dbcs-cont" : "sbcs-cont"), m.join("") + g;
          m.push(_getchar(__readUInt8(this, A))), A += 1;
        }
        d = m.join("");
        break;
      default:
        switch (i) {
          case 1:
            return f = __readUInt8(this, this.l), this.l++, f;
          case 2:
            return f = (u === "i" ? __readInt16LE : __readUInt16LE)(this, this.l), this.l += 2, f;
          case 4:
          case -4:
            return u === "i" || (this[this.l + 3] & 128) === 0 ? (f = (i > 0 ? __readInt32LE : __readInt32BE)(this, this.l), this.l += 4, f) : (p = __readUInt32LE(this, this.l), this.l += 4, p);
          case 8:
          case -8:
            if (u === "f") return i == 8 ? p = __double(this, this.l) : p = __double([
              this[this.l + 7],
              this[this.l + 6],
              this[this.l + 5],
              this[this.l + 4],
              this[this.l + 3],
              this[this.l + 2],
              this[this.l + 1],
              this[this.l + 0]
            ], 0), this.l += 8, p;
            i = 8;
          case 16:
            d = __hexlify(this, this.l, i);
            break;
        }
    }
    return this.l += i, d;
  }
  var __writeUInt32LE = function(i, u, d) {
    i[d] = u & 255, i[d + 1] = u >>> 8 & 255, i[d + 2] = u >>> 16 & 255, i[d + 3] = u >>> 24 & 255;
  }, __writeInt32LE = function(i, u, d) {
    i[d] = u & 255, i[d + 1] = u >> 8 & 255, i[d + 2] = u >> 16 & 255, i[d + 3] = u >> 24 & 255;
  }, __writeUInt16LE = function(i, u, d) {
    i[d] = u & 255, i[d + 1] = u >>> 8 & 255;
  };
  function WriteShift(i, u, d) {
    var f = 0, p = 0;
    if (d === "dbcs") {
      for (p = 0; p != u.length; ++p) __writeUInt16LE(this, u.charCodeAt(p), this.l + 2 * p);
      f = 2 * u.length;
    } else if (d === "sbcs") {
      for (u = u.replace(/[^\x00-\x7F]/g, "_"), p = 0; p != u.length; ++p) this[this.l + p] = u.charCodeAt(p) & 255;
      f = u.length;
    } else if (d === "hex") {
      for (; p < i; ++p) this[this.l++] = parseInt(u.slice(2 * p, 2 * p + 2), 16) || 0;
      return this;
    } else if (d === "utf16le") {
      var m = Math.min(this.l + i, this.length);
      for (p = 0; p < Math.min(u.length, i); ++p) {
        var h = u.charCodeAt(p);
        this[this.l++] = h & 255, this[this.l++] = h >> 8;
      }
      for (; this.l < m; ) this[this.l++] = 0;
      return this;
    } else switch (i) {
      case 1:
        f = 1, this[this.l] = u & 255;
        break;
      case 2:
        f = 2, this[this.l] = u & 255, u >>>= 8, this[this.l + 1] = u & 255;
        break;
      case 3:
        f = 3, this[this.l] = u & 255, u >>>= 8, this[this.l + 1] = u & 255, u >>>= 8, this[this.l + 2] = u & 255;
        break;
      case 4:
        f = 4, __writeUInt32LE(this, u, this.l);
        break;
      case 8:
        if (f = 8, d === "f") {
          write_double_le(this, u, this.l);
          break;
        }
      case 16:
        break;
      case -4:
        f = 4, __writeInt32LE(this, u, this.l);
        break;
    }
    return this.l += f, this;
  }
  function CheckField(i, u) {
    var d = __hexlify(this, this.l, i.length >> 1);
    if (d !== i) throw new Error(u + "Expected " + i + " saw " + d);
    this.l += i.length >> 1;
  }
  function prep_blob(i, u) {
    i.l = u, i.read_shift = ReadShift, i.chk = CheckField, i.write_shift = WriteShift;
  }
  function parsenoop(i, u) {
    i.l += u;
  }
  function new_buf(i) {
    var u = new_raw_buf(i);
    return prep_blob(u, 0), u;
  }
  function recordhopper(i, u, d) {
    if (i) {
      var f, p, m;
      prep_blob(i, i.l || 0);
      for (var h = i.length, g = 0, v = 0; i.l < h; ) {
        g = i.read_shift(1), g & 128 && (g = (g & 127) + ((i.read_shift(1) & 127) << 7));
        var A = XLSBRecordEnum[g] || XLSBRecordEnum[65535];
        for (f = i.read_shift(1), m = f & 127, p = 1; p < 4 && f & 128; ++p) m += ((f = i.read_shift(1)) & 127) << 7 * p;
        v = i.l + m;
        var b = A.f && A.f(i, m, d);
        if (i.l = v, u(b, A, g)) return;
      }
    }
  }
  function buf_array() {
    var i = [], u = has_buf ? 256 : 2048, d = function(A) {
      var b = new_buf(A);
      return prep_blob(b, 0), b;
    }, f = d(u), p = function() {
      f && (f.length > f.l && (f = f.slice(0, f.l), f.l = f.length), f.length > 0 && i.push(f), f = null);
    }, m = function(A) {
      return f && A < f.length - f.l ? f : (p(), f = d(Math.max(A + 1, u)));
    }, h = function() {
      return p(), bconcat(i);
    }, g = function(A) {
      p(), f = A, f.l == null && (f.l = f.length), m(u);
    };
    return {
      next: m,
      push: g,
      end: h,
      _bufs: i
    };
  }
  function write_record(i, u, d, f) {
    var p = +u, m;
    if (!isNaN(p)) {
      f || (f = XLSBRecordEnum[p].p || (d || []).length || 0), m = 1 + (p >= 128 ? 1 : 0) + 1, f >= 128 && ++m, f >= 16384 && ++m, f >= 2097152 && ++m;
      var h = i.next(m);
      p <= 127 ? h.write_shift(1, p) : (h.write_shift(1, (p & 127) + 128), h.write_shift(1, p >> 7));
      for (var g = 0; g != 4; ++g) if (f >= 128) h.write_shift(1, (f & 127) + 128), f >>= 7;
      else {
        h.write_shift(1, f);
        break;
      }
      f > 0 && is_buf(d) && i.push(d);
    }
  }
  function shift_cell_xls(i, u, d) {
    var f = dup(i);
    if (u.s ? (f.cRel && (f.c += u.s.c), f.rRel && (f.r += u.s.r)) : (f.cRel && (f.c += u.c), f.rRel && (f.r += u.r)), !d || d.biff < 12) {
      for (; f.c >= 256; ) f.c -= 256;
      for (; f.r >= 65536; ) f.r -= 65536;
    }
    return f;
  }
  function shift_range_xls(i, u, d) {
    var f = dup(i);
    return f.s = shift_cell_xls(f.s, u.s, d), f.e = shift_cell_xls(f.e, u.s, d), f;
  }
  function encode_cell_xls(i, u) {
    if (i.cRel && i.c < 0) for (i = dup(i); i.c < 0; ) i.c += u > 8 ? 16384 : 256;
    if (i.rRel && i.r < 0) for (i = dup(i); i.r < 0; ) i.r += u > 8 ? 1048576 : u > 5 ? 65536 : 16384;
    var d = encode_cell(i);
    return !i.cRel && i.cRel != null && (d = fix_col(d)), !i.rRel && i.rRel != null && (d = fix_row(d)), d;
  }
  function encode_range_xls(i, u) {
    return i.s.r == 0 && !i.s.rRel && i.e.r == (u.biff >= 12 ? 1048575 : u.biff >= 8 ? 65536 : 16384) && !i.e.rRel ? (i.s.cRel ? "" : "$") + encode_col(i.s.c) + ":" + (i.e.cRel ? "" : "$") + encode_col(i.e.c) : i.s.c == 0 && !i.s.cRel && i.e.c == (u.biff >= 12 ? 16383 : 255) && !i.e.cRel ? (i.s.rRel ? "" : "$") + encode_row(i.s.r) + ":" + (i.e.rRel ? "" : "$") + encode_row(i.e.r) : encode_cell_xls(i.s, u.biff) + ":" + encode_cell_xls(i.e, u.biff);
  }
  function decode_row(i) {
    return parseInt(unfix_row(i), 10) - 1;
  }
  function encode_row(i) {
    return "" + (i + 1);
  }
  function fix_row(i) {
    return i.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
  }
  function unfix_row(i) {
    return i.replace(/\$(\d+)$/, "$1");
  }
  function decode_col(i) {
    for (var u = unfix_col(i), d = 0, f = 0; f !== u.length; ++f) d = 26 * d + u.charCodeAt(f) - 64;
    return d - 1;
  }
  function encode_col(i) {
    if (i < 0) throw new Error("invalid column " + i);
    var u = "";
    for (++i; i; i = Math.floor((i - 1) / 26)) u = String.fromCharCode((i - 1) % 26 + 65) + u;
    return u;
  }
  function fix_col(i) {
    return i.replace(/^([A-Z])/, "$$$1");
  }
  function unfix_col(i) {
    return i.replace(/^\$([A-Z])/, "$1");
  }
  function split_cell(i) {
    return i.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
  }
  function decode_cell(i) {
    for (var u = 0, d = 0, f = 0; f < i.length; ++f) {
      var p = i.charCodeAt(f);
      p >= 48 && p <= 57 ? u = 10 * u + (p - 48) : p >= 65 && p <= 90 && (d = 26 * d + (p - 64));
    }
    return {
      c: d - 1,
      r: u - 1
    };
  }
  function encode_cell(i) {
    for (var u = i.c + 1, d = ""; u; u = (u - 1) / 26 | 0) d = String.fromCharCode((u - 1) % 26 + 65) + d;
    return d + (i.r + 1);
  }
  function decode_range(i) {
    var u = i.indexOf(":");
    return u == -1 ? {
      s: decode_cell(i),
      e: decode_cell(i)
    } : {
      s: decode_cell(i.slice(0, u)),
      e: decode_cell(i.slice(u + 1))
    };
  }
  function encode_range(i, u) {
    return typeof u > "u" || typeof u == "number" ? encode_range(i.s, i.e) : (typeof i != "string" && (i = encode_cell(i)), typeof u != "string" && (u = encode_cell(u)), i == u ? i : i + ":" + u);
  }
  function safe_decode_range(i) {
    var u = {
      s: {
        c: 0,
        r: 0
      },
      e: {
        c: 0,
        r: 0
      }
    }, d = 0, f = 0, p = 0, m = i.length;
    for (d = 0; f < m && !((p = i.charCodeAt(f) - 64) < 1 || p > 26); ++f) d = 26 * d + p;
    for (u.s.c = --d, d = 0; f < m && !((p = i.charCodeAt(f) - 48) < 0 || p > 9); ++f) d = 10 * d + p;
    if (u.s.r = --d, f === m || p != 10) return u.e.c = u.s.c, u.e.r = u.s.r, u;
    for (++f, d = 0; f != m && !((p = i.charCodeAt(f) - 64) < 1 || p > 26); ++f) d = 26 * d + p;
    for (u.e.c = --d, d = 0; f != m && !((p = i.charCodeAt(f) - 48) < 0 || p > 9); ++f) d = 10 * d + p;
    return u.e.r = --d, u;
  }
  function safe_format_cell(i, u) {
    var d = i.t == "d" && u instanceof Date;
    if (i.z != null) try {
      return i.w = SSF_format(i.z, d ? datenum(u) : u);
    } catch {
    }
    try {
      return i.w = SSF_format((i.XF || {}).numFmtId || (d ? 14 : 0), d ? datenum(u) : u);
    } catch {
      return "" + u;
    }
  }
  function format_cell(i, u, d) {
    return i == null || i.t == null || i.t == "z" ? "" : i.w !== void 0 ? i.w : (i.t == "d" && !i.z && d && d.dateNF && (i.z = d.dateNF), i.t == "e" ? BErr[i.v] || i.v : u == null ? safe_format_cell(i, i.v) : safe_format_cell(i, u));
  }
  function sheet_to_workbook(i, u) {
    var d = u && u.sheet ? u.sheet : "Sheet1", f = {};
    return f[d] = i, {
      SheetNames: [
        d
      ],
      Sheets: f
    };
  }
  function sheet_add_aoa(i, u, d) {
    var f = d || {}, p = i ? Array.isArray(i) : f.dense, m = i || (p ? [] : {}), h = 0, g = 0;
    if (m && f.origin != null) {
      if (typeof f.origin == "number") h = f.origin;
      else {
        var v = typeof f.origin == "string" ? decode_cell(f.origin) : f.origin;
        h = v.r, g = v.c;
      }
      m["!ref"] || (m["!ref"] = "A1:A1");
    }
    var A = {
      s: {
        c: 1e7,
        r: 1e7
      },
      e: {
        c: 0,
        r: 0
      }
    };
    if (m["!ref"]) {
      var b = safe_decode_range(m["!ref"]);
      A.s.c = b.s.c, A.s.r = b.s.r, A.e.c = Math.max(A.e.c, b.e.c), A.e.r = Math.max(A.e.r, b.e.r), h == -1 && (A.e.r = h = b.e.r + 1);
    }
    for (var E = 0; E != u.length; ++E) if (u[E]) {
      if (!Array.isArray(u[E])) throw new Error("aoa_to_sheet expects an array of arrays");
      for (var j = 0; j != u[E].length; ++j) if (!(typeof u[E][j] > "u")) {
        var w = {
          v: u[E][j]
        }, S = h + E, C = g + j;
        if (A.s.r > S && (A.s.r = S), A.s.c > C && (A.s.c = C), A.e.r < S && (A.e.r = S), A.e.c < C && (A.e.c = C), u[E][j] && typeof u[E][j] == "object" && !Array.isArray(u[E][j]) && !(u[E][j] instanceof Date)) w = u[E][j];
        else if (Array.isArray(w.v) && (w.f = u[E][j][1], w.v = w.v[0]), w.v === null) if (w.f) w.t = "n";
        else if (f.nullError) w.t = "e", w.v = 0;
        else if (f.sheetStubs) w.t = "z";
        else continue;
        else typeof w.v == "number" ? w.t = "n" : typeof w.v == "boolean" ? w.t = "b" : w.v instanceof Date ? (w.z = f.dateNF || table_fmt[14], f.cellDates ? (w.t = "d", w.w = SSF_format(w.z, datenum(w.v))) : (w.t = "n", w.v = datenum(w.v), w.w = SSF_format(w.z, w.v))) : w.t = "s";
        if (p) m[S] || (m[S] = []), m[S][C] && m[S][C].z && (w.z = m[S][C].z), m[S][C] = w;
        else {
          var _ = encode_cell({
            c: C,
            r: S
          });
          m[_] && m[_].z && (w.z = m[_].z), m[_] = w;
        }
      }
    }
    return A.s.c < 1e7 && (m["!ref"] = encode_range(A)), m;
  }
  function aoa_to_sheet(i, u) {
    return sheet_add_aoa(null, i, u);
  }
  function parse_Int32LE(i) {
    return i.read_shift(4, "i");
  }
  function write_UInt32LE(i, u) {
    return u || (u = new_buf(4)), u.write_shift(4, i), u;
  }
  function parse_XLWideString(i) {
    var u = i.read_shift(4);
    return u === 0 ? "" : i.read_shift(u, "dbcs");
  }
  function write_XLWideString(i, u) {
    var d = false;
    return u == null && (d = true, u = new_buf(4 + 2 * i.length)), u.write_shift(4, i.length), i.length > 0 && u.write_shift(0, i, "dbcs"), d ? u.slice(0, u.l) : u;
  }
  function parse_StrRun(i) {
    return {
      ich: i.read_shift(2),
      ifnt: i.read_shift(2)
    };
  }
  function write_StrRun(i, u) {
    return u || (u = new_buf(4)), u.write_shift(2, 0), u.write_shift(2, 0), u;
  }
  function parse_RichStr(i, u) {
    var d = i.l, f = i.read_shift(1), p = parse_XLWideString(i), m = [], h = {
      t: p,
      h: p
    };
    if ((f & 1) !== 0) {
      for (var g = i.read_shift(4), v = 0; v != g; ++v) m.push(parse_StrRun(i));
      h.r = m;
    } else h.r = [
      {
        ich: 0,
        ifnt: 0
      }
    ];
    return i.l = d + u, h;
  }
  function write_RichStr(i, u) {
    var d = false;
    return u == null && (d = true, u = new_buf(15 + 4 * i.t.length)), u.write_shift(1, 0), write_XLWideString(i.t, u), d ? u.slice(0, u.l) : u;
  }
  var parse_BrtCommentText = parse_RichStr;
  function write_BrtCommentText(i, u) {
    var d = false;
    return u == null && (d = true, u = new_buf(23 + 4 * i.t.length)), u.write_shift(1, 1), write_XLWideString(i.t, u), u.write_shift(4, 1), write_StrRun({}, u), d ? u.slice(0, u.l) : u;
  }
  function parse_XLSBCell(i) {
    var u = i.read_shift(4), d = i.read_shift(2);
    return d += i.read_shift(1) << 16, i.l++, {
      c: u,
      iStyleRef: d
    };
  }
  function write_XLSBCell(i, u) {
    return u == null && (u = new_buf(8)), u.write_shift(-4, i.c), u.write_shift(3, i.iStyleRef || i.s), u.write_shift(1, 0), u;
  }
  function parse_XLSBShortCell(i) {
    var u = i.read_shift(2);
    return u += i.read_shift(1) << 16, i.l++, {
      c: -1,
      iStyleRef: u
    };
  }
  function write_XLSBShortCell(i, u) {
    return u == null && (u = new_buf(4)), u.write_shift(3, i.iStyleRef || i.s), u.write_shift(1, 0), u;
  }
  var parse_XLSBCodeName = parse_XLWideString, write_XLSBCodeName = write_XLWideString;
  function parse_XLNullableWideString(i) {
    var u = i.read_shift(4);
    return u === 0 || u === 4294967295 ? "" : i.read_shift(u, "dbcs");
  }
  function write_XLNullableWideString(i, u) {
    var d = false;
    return u == null && (d = true, u = new_buf(127)), u.write_shift(4, i.length > 0 ? i.length : 4294967295), i.length > 0 && u.write_shift(0, i, "dbcs"), d ? u.slice(0, u.l) : u;
  }
  var parse_XLNameWideString = parse_XLWideString, parse_RelID = parse_XLNullableWideString, write_RelID = write_XLNullableWideString;
  function parse_RkNumber(i) {
    var u = i.slice(i.l, i.l + 4), d = u[0] & 1, f = u[0] & 2;
    i.l += 4;
    var p = f === 0 ? __double([
      0,
      0,
      0,
      0,
      u[0] & 252,
      u[1],
      u[2],
      u[3]
    ], 0) : __readInt32LE(u, 0) >> 2;
    return d ? p / 100 : p;
  }
  function write_RkNumber(i, u) {
    u == null && (u = new_buf(4));
    var d = 0, f = 0, p = i * 100;
    if (i == (i | 0) && i >= -536870912 && i < 1 << 29 ? f = 1 : p == (p | 0) && p >= -536870912 && p < 1 << 29 && (f = 1, d = 1), f) u.write_shift(-4, ((d ? p : i) << 2) + (d + 2));
    else throw new Error("unsupported RkNumber " + i);
  }
  function parse_RfX(i) {
    var u = {
      s: {},
      e: {}
    };
    return u.s.r = i.read_shift(4), u.e.r = i.read_shift(4), u.s.c = i.read_shift(4), u.e.c = i.read_shift(4), u;
  }
  function write_RfX(i, u) {
    return u || (u = new_buf(16)), u.write_shift(4, i.s.r), u.write_shift(4, i.e.r), u.write_shift(4, i.s.c), u.write_shift(4, i.e.c), u;
  }
  var parse_UncheckedRfX = parse_RfX, write_UncheckedRfX = write_RfX;
  function parse_Xnum(i) {
    if (i.length - i.l < 8) throw "XLS Xnum Buffer underflow";
    return i.read_shift(8, "f");
  }
  function write_Xnum(i, u) {
    return (u || new_buf(8)).write_shift(8, i, "f");
  }
  function parse_BrtColor(i) {
    var u = {}, d = i.read_shift(1), f = d >>> 1, p = i.read_shift(1), m = i.read_shift(2, "i"), h = i.read_shift(1), g = i.read_shift(1), v = i.read_shift(1);
    switch (i.l++, f) {
      case 0:
        u.auto = 1;
        break;
      case 1:
        u.index = p;
        var A = XLSIcv[p];
        A && (u.rgb = rgb2Hex(A));
        break;
      case 2:
        u.rgb = rgb2Hex([
          h,
          g,
          v
        ]);
        break;
      case 3:
        u.theme = p;
        break;
    }
    return m != 0 && (u.tint = m > 0 ? m / 32767 : m / 32768), u;
  }
  function write_BrtColor(i, u) {
    if (u || (u = new_buf(8)), !i || i.auto) return u.write_shift(4, 0), u.write_shift(4, 0), u;
    i.index != null ? (u.write_shift(1, 2), u.write_shift(1, i.index)) : i.theme != null ? (u.write_shift(1, 6), u.write_shift(1, i.theme)) : (u.write_shift(1, 5), u.write_shift(1, 0));
    var d = i.tint || 0;
    if (d > 0 ? d *= 32767 : d < 0 && (d *= 32768), u.write_shift(2, d), !i.rgb || i.theme != null) u.write_shift(2, 0), u.write_shift(1, 0), u.write_shift(1, 0);
    else {
      var f = i.rgb || "FFFFFF";
      typeof f == "number" && (f = ("000000" + f.toString(16)).slice(-6)), u.write_shift(1, parseInt(f.slice(0, 2), 16)), u.write_shift(1, parseInt(f.slice(2, 4), 16)), u.write_shift(1, parseInt(f.slice(4, 6), 16)), u.write_shift(1, 255);
    }
    return u;
  }
  function parse_FontFlags(i) {
    var u = i.read_shift(1);
    i.l++;
    var d = {
      fBold: u & 1,
      fItalic: u & 2,
      fUnderline: u & 4,
      fStrikeout: u & 8,
      fOutline: u & 16,
      fShadow: u & 32,
      fCondense: u & 64,
      fExtend: u & 128
    };
    return d;
  }
  function write_FontFlags(i, u) {
    u || (u = new_buf(2));
    var d = (i.italic ? 2 : 0) | (i.strike ? 8 : 0) | (i.outline ? 16 : 0) | (i.shadow ? 32 : 0) | (i.condense ? 64 : 0) | (i.extend ? 128 : 0);
    return u.write_shift(1, d), u.write_shift(1, 0), u;
  }
  function parse_ClipboardFormatOrString(i, u) {
    var d = {
      2: "BITMAP",
      3: "METAFILEPICT",
      8: "DIB",
      14: "ENHMETAFILE"
    }, f = i.read_shift(4);
    switch (f) {
      case 0:
        return "";
      case 4294967295:
      case 4294967294:
        return d[i.read_shift(4)] || "";
    }
    if (f > 400) throw new Error("Unsupported Clipboard: " + f.toString(16));
    return i.l -= 4, i.read_shift(0, u == 1 ? "lpstr" : "lpwstr");
  }
  function parse_ClipboardFormatOrAnsiString(i) {
    return parse_ClipboardFormatOrString(i, 1);
  }
  function parse_ClipboardFormatOrUnicodeString(i) {
    return parse_ClipboardFormatOrString(i, 2);
  }
  var VT_I2 = 2, VT_I4 = 3, VT_BOOL = 11, VT_VARIANT = 12, VT_UI4 = 19, VT_FILETIME = 64, VT_BLOB = 65, VT_CF = 71, VT_VECTOR_VARIANT = 4108, VT_VECTOR_LPSTR = 4126, VT_STRING = 80, VT_USTR = 81, VT_CUSTOM = [
    VT_STRING,
    VT_USTR
  ], DocSummaryPIDDSI = {
    1: {
      n: "CodePage",
      t: VT_I2
    },
    2: {
      n: "Category",
      t: VT_STRING
    },
    3: {
      n: "PresentationFormat",
      t: VT_STRING
    },
    4: {
      n: "ByteCount",
      t: VT_I4
    },
    5: {
      n: "LineCount",
      t: VT_I4
    },
    6: {
      n: "ParagraphCount",
      t: VT_I4
    },
    7: {
      n: "SlideCount",
      t: VT_I4
    },
    8: {
      n: "NoteCount",
      t: VT_I4
    },
    9: {
      n: "HiddenCount",
      t: VT_I4
    },
    10: {
      n: "MultimediaClipCount",
      t: VT_I4
    },
    11: {
      n: "ScaleCrop",
      t: VT_BOOL
    },
    12: {
      n: "HeadingPairs",
      t: VT_VECTOR_VARIANT
    },
    13: {
      n: "TitlesOfParts",
      t: VT_VECTOR_LPSTR
    },
    14: {
      n: "Manager",
      t: VT_STRING
    },
    15: {
      n: "Company",
      t: VT_STRING
    },
    16: {
      n: "LinksUpToDate",
      t: VT_BOOL
    },
    17: {
      n: "CharacterCount",
      t: VT_I4
    },
    19: {
      n: "SharedDoc",
      t: VT_BOOL
    },
    22: {
      n: "HyperlinksChanged",
      t: VT_BOOL
    },
    23: {
      n: "AppVersion",
      t: VT_I4,
      p: "version"
    },
    24: {
      n: "DigSig",
      t: VT_BLOB
    },
    26: {
      n: "ContentType",
      t: VT_STRING
    },
    27: {
      n: "ContentStatus",
      t: VT_STRING
    },
    28: {
      n: "Language",
      t: VT_STRING
    },
    29: {
      n: "Version",
      t: VT_STRING
    },
    255: {},
    2147483648: {
      n: "Locale",
      t: VT_UI4
    },
    2147483651: {
      n: "Behavior",
      t: VT_UI4
    },
    1919054434: {}
  }, SummaryPIDSI = {
    1: {
      n: "CodePage",
      t: VT_I2
    },
    2: {
      n: "Title",
      t: VT_STRING
    },
    3: {
      n: "Subject",
      t: VT_STRING
    },
    4: {
      n: "Author",
      t: VT_STRING
    },
    5: {
      n: "Keywords",
      t: VT_STRING
    },
    6: {
      n: "Comments",
      t: VT_STRING
    },
    7: {
      n: "Template",
      t: VT_STRING
    },
    8: {
      n: "LastAuthor",
      t: VT_STRING
    },
    9: {
      n: "RevNumber",
      t: VT_STRING
    },
    10: {
      n: "EditTime",
      t: VT_FILETIME
    },
    11: {
      n: "LastPrinted",
      t: VT_FILETIME
    },
    12: {
      n: "CreatedDate",
      t: VT_FILETIME
    },
    13: {
      n: "ModifiedDate",
      t: VT_FILETIME
    },
    14: {
      n: "PageCount",
      t: VT_I4
    },
    15: {
      n: "WordCount",
      t: VT_I4
    },
    16: {
      n: "CharCount",
      t: VT_I4
    },
    17: {
      n: "Thumbnail",
      t: VT_CF
    },
    18: {
      n: "Application",
      t: VT_STRING
    },
    19: {
      n: "DocSecurity",
      t: VT_I4
    },
    255: {},
    2147483648: {
      n: "Locale",
      t: VT_UI4
    },
    2147483651: {
      n: "Behavior",
      t: VT_UI4
    },
    1919054434: {}
  }, CountryEnum = {
    1: "US",
    2: "CA",
    3: "",
    7: "RU",
    20: "EG",
    30: "GR",
    31: "NL",
    32: "BE",
    33: "FR",
    34: "ES",
    36: "HU",
    39: "IT",
    41: "CH",
    43: "AT",
    44: "GB",
    45: "DK",
    46: "SE",
    47: "NO",
    48: "PL",
    49: "DE",
    52: "MX",
    55: "BR",
    61: "AU",
    64: "NZ",
    66: "TH",
    81: "JP",
    82: "KR",
    84: "VN",
    86: "CN",
    90: "TR",
    105: "JS",
    213: "DZ",
    216: "MA",
    218: "LY",
    351: "PT",
    354: "IS",
    358: "FI",
    420: "CZ",
    886: "TW",
    961: "LB",
    962: "JO",
    963: "SY",
    964: "IQ",
    965: "KW",
    966: "SA",
    971: "AE",
    972: "IL",
    974: "QA",
    981: "IR",
    65535: "US"
  }, XLSFillPattern = [
    null,
    "solid",
    "mediumGray",
    "darkGray",
    "lightGray",
    "darkHorizontal",
    "darkVertical",
    "darkDown",
    "darkUp",
    "darkGrid",
    "darkTrellis",
    "lightHorizontal",
    "lightVertical",
    "lightDown",
    "lightUp",
    "lightGrid",
    "lightTrellis",
    "gray125",
    "gray0625"
  ];
  function rgbify(i) {
    return i.map(function(u) {
      return [
        u >> 16 & 255,
        u >> 8 & 255,
        u & 255
      ];
    });
  }
  var _XLSIcv = rgbify([
    0,
    16777215,
    16711680,
    65280,
    255,
    16776960,
    16711935,
    65535,
    0,
    16777215,
    16711680,
    65280,
    255,
    16776960,
    16711935,
    65535,
    8388608,
    32768,
    128,
    8421376,
    8388736,
    32896,
    12632256,
    8421504,
    10066431,
    10040166,
    16777164,
    13434879,
    6684774,
    16744576,
    26316,
    13421823,
    128,
    16711935,
    16776960,
    65535,
    8388736,
    8388608,
    32896,
    255,
    52479,
    13434879,
    13434828,
    16777113,
    10079487,
    16751052,
    13408767,
    16764057,
    3368703,
    3394764,
    10079232,
    16763904,
    16750848,
    16737792,
    6710937,
    9868950,
    13158,
    3381606,
    13056,
    3355392,
    10040064,
    10040166,
    3355545,
    3355443,
    16777215,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ]), XLSIcv = dup(_XLSIcv), BErr = {
    0: "#NULL!",
    7: "#DIV/0!",
    15: "#VALUE!",
    23: "#REF!",
    29: "#NAME?",
    36: "#NUM!",
    42: "#N/A",
    43: "#GETTING_DATA",
    255: "#WTF?"
  }, RBErr = {
    "#NULL!": 0,
    "#DIV/0!": 7,
    "#VALUE!": 15,
    "#REF!": 23,
    "#NAME?": 29,
    "#NUM!": 36,
    "#N/A": 42,
    "#GETTING_DATA": 43,
    "#WTF?": 255
  }, ct2type = {
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": "workbooks",
    "application/vnd.ms-excel.sheet.macroEnabled.main+xml": "workbooks",
    "application/vnd.ms-excel.sheet.binary.macroEnabled.main": "workbooks",
    "application/vnd.ms-excel.addin.macroEnabled.main+xml": "workbooks",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": "workbooks",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": "sheets",
    "application/vnd.ms-excel.worksheet": "sheets",
    "application/vnd.ms-excel.binIndexWs": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": "charts",
    "application/vnd.ms-excel.chartsheet": "charts",
    "application/vnd.ms-excel.macrosheet+xml": "macros",
    "application/vnd.ms-excel.macrosheet": "macros",
    "application/vnd.ms-excel.intlmacrosheet": "TODO",
    "application/vnd.ms-excel.binIndexMs": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": "dialogs",
    "application/vnd.ms-excel.dialogsheet": "dialogs",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml": "strs",
    "application/vnd.ms-excel.sharedStrings": "strs",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": "styles",
    "application/vnd.ms-excel.styles": "styles",
    "application/vnd.openxmlformats-package.core-properties+xml": "coreprops",
    "application/vnd.openxmlformats-officedocument.custom-properties+xml": "custprops",
    "application/vnd.openxmlformats-officedocument.extended-properties+xml": "extprops",
    "application/vnd.openxmlformats-officedocument.customXmlProperties+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.customProperty": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": "comments",
    "application/vnd.ms-excel.comments": "comments",
    "application/vnd.ms-excel.threadedcomments+xml": "threadedcomments",
    "application/vnd.ms-excel.person+xml": "people",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml": "metadata",
    "application/vnd.ms-excel.sheetMetadata": "metadata",
    "application/vnd.ms-excel.pivotTable": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.chart+xml": "TODO",
    "application/vnd.ms-office.chartcolorstyle+xml": "TODO",
    "application/vnd.ms-office.chartstyle+xml": "TODO",
    "application/vnd.ms-office.chartex+xml": "TODO",
    "application/vnd.ms-excel.calcChain": "calcchains",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml": "calcchains",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings": "TODO",
    "application/vnd.ms-office.activeX": "TODO",
    "application/vnd.ms-office.activeX+xml": "TODO",
    "application/vnd.ms-excel.attachedToolbars": "TODO",
    "application/vnd.ms-excel.connections": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": "TODO",
    "application/vnd.ms-excel.externalLink": "links",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml": "links",
    "application/vnd.ms-excel.pivotCacheDefinition": "TODO",
    "application/vnd.ms-excel.pivotCacheRecords": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml": "TODO",
    "application/vnd.ms-excel.queryTable": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.queryTable+xml": "TODO",
    "application/vnd.ms-excel.userNames": "TODO",
    "application/vnd.ms-excel.revisionHeaders": "TODO",
    "application/vnd.ms-excel.revisionLog": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionHeaders+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionLog+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.userNames+xml": "TODO",
    "application/vnd.ms-excel.tableSingleCells": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.tableSingleCells+xml": "TODO",
    "application/vnd.ms-excel.slicer": "TODO",
    "application/vnd.ms-excel.slicerCache": "TODO",
    "application/vnd.ms-excel.slicer+xml": "TODO",
    "application/vnd.ms-excel.slicerCache+xml": "TODO",
    "application/vnd.ms-excel.wsSortMap": "TODO",
    "application/vnd.ms-excel.table": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.theme+xml": "themes",
    "application/vnd.openxmlformats-officedocument.themeOverride+xml": "TODO",
    "application/vnd.ms-excel.Timeline+xml": "TODO",
    "application/vnd.ms-excel.TimelineCache+xml": "TODO",
    "application/vnd.ms-office.vbaProject": "vba",
    "application/vnd.ms-office.vbaProjectSignature": "TODO",
    "application/vnd.ms-office.volatileDependencies": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.volatileDependencies+xml": "TODO",
    "application/vnd.ms-excel.controlproperties+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.model+data": "TODO",
    "application/vnd.ms-excel.Survey+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.drawing+xml": "drawings",
    "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramColors+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramStyle+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.vmlDrawing": "TODO",
    "application/vnd.openxmlformats-package.relationships+xml": "rels",
    "application/vnd.openxmlformats-officedocument.oleObject": "TODO",
    "image/png": "TODO",
    sheet: "js"
  }, CT_LIST = {
    workbooks: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml",
      xlsm: "application/vnd.ms-excel.sheet.macroEnabled.main+xml",
      xlsb: "application/vnd.ms-excel.sheet.binary.macroEnabled.main",
      xlam: "application/vnd.ms-excel.addin.macroEnabled.main+xml",
      xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml"
    },
    strs: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml",
      xlsb: "application/vnd.ms-excel.sharedStrings"
    },
    comments: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",
      xlsb: "application/vnd.ms-excel.comments"
    },
    sheets: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",
      xlsb: "application/vnd.ms-excel.worksheet"
    },
    charts: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml",
      xlsb: "application/vnd.ms-excel.chartsheet"
    },
    dialogs: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml",
      xlsb: "application/vnd.ms-excel.dialogsheet"
    },
    macros: {
      xlsx: "application/vnd.ms-excel.macrosheet+xml",
      xlsb: "application/vnd.ms-excel.macrosheet"
    },
    metadata: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml",
      xlsb: "application/vnd.ms-excel.sheetMetadata"
    },
    styles: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml",
      xlsb: "application/vnd.ms-excel.styles"
    }
  };
  function new_ct() {
    return {
      workbooks: [],
      sheets: [],
      charts: [],
      dialogs: [],
      macros: [],
      rels: [],
      strs: [],
      comments: [],
      threadedcomments: [],
      links: [],
      coreprops: [],
      extprops: [],
      custprops: [],
      themes: [],
      styles: [],
      calcchains: [],
      vba: [],
      drawings: [],
      metadata: [],
      people: [],
      TODO: [],
      xmlns: ""
    };
  }
  function parse_ct(i) {
    var u = new_ct();
    if (!i || !i.match) return u;
    var d = {};
    if ((i.match(tagregex) || []).forEach(function(f) {
      var p = parsexmltag(f);
      switch (p[0].replace(nsregex, "<")) {
        case "<?xml":
          break;
        case "<Types":
          u.xmlns = p["xmlns" + (p[0].match(/<(\w+):/) || [
            "",
            ""
          ])[1]];
          break;
        case "<Default":
          d[p.Extension] = p.ContentType;
          break;
        case "<Override":
          u[ct2type[p.ContentType]] !== void 0 && u[ct2type[p.ContentType]].push(p.PartName);
          break;
      }
    }), u.xmlns !== XMLNS.CT) throw new Error("Unknown Namespace: " + u.xmlns);
    return u.calcchain = u.calcchains.length > 0 ? u.calcchains[0] : "", u.sst = u.strs.length > 0 ? u.strs[0] : "", u.style = u.styles.length > 0 ? u.styles[0] : "", u.defaults = d, delete u.calcchains, u;
  }
  function write_ct(i, u) {
    var d = evert_arr(ct2type), f = [], p;
    f[f.length] = XML_HEADER, f[f.length] = writextag("Types", null, {
      xmlns: XMLNS.CT,
      "xmlns:xsd": XMLNS.xsd,
      "xmlns:xsi": XMLNS.xsi
    }), f = f.concat([
      [
        "xml",
        "application/xml"
      ],
      [
        "bin",
        "application/vnd.ms-excel.sheet.binary.macroEnabled.main"
      ],
      [
        "vml",
        "application/vnd.openxmlformats-officedocument.vmlDrawing"
      ],
      [
        "data",
        "application/vnd.openxmlformats-officedocument.model+data"
      ],
      [
        "bmp",
        "image/bmp"
      ],
      [
        "png",
        "image/png"
      ],
      [
        "gif",
        "image/gif"
      ],
      [
        "emf",
        "image/x-emf"
      ],
      [
        "wmf",
        "image/x-wmf"
      ],
      [
        "jpg",
        "image/jpeg"
      ],
      [
        "jpeg",
        "image/jpeg"
      ],
      [
        "tif",
        "image/tiff"
      ],
      [
        "tiff",
        "image/tiff"
      ],
      [
        "pdf",
        "application/pdf"
      ],
      [
        "rels",
        "application/vnd.openxmlformats-package.relationships+xml"
      ]
    ].map(function(v) {
      return writextag("Default", null, {
        Extension: v[0],
        ContentType: v[1]
      });
    }));
    var m = function(v) {
      i[v] && i[v].length > 0 && (p = i[v][0], f[f.length] = writextag("Override", null, {
        PartName: (p[0] == "/" ? "" : "/") + p,
        ContentType: CT_LIST[v][u.bookType] || CT_LIST[v].xlsx
      }));
    }, h = function(v) {
      (i[v] || []).forEach(function(A) {
        f[f.length] = writextag("Override", null, {
          PartName: (A[0] == "/" ? "" : "/") + A,
          ContentType: CT_LIST[v][u.bookType] || CT_LIST[v].xlsx
        });
      });
    }, g = function(v) {
      (i[v] || []).forEach(function(A) {
        f[f.length] = writextag("Override", null, {
          PartName: (A[0] == "/" ? "" : "/") + A,
          ContentType: d[v][0]
        });
      });
    };
    return m("workbooks"), h("sheets"), h("charts"), g("themes"), [
      "strs",
      "styles"
    ].forEach(m), [
      "coreprops",
      "extprops",
      "custprops"
    ].forEach(g), g("vba"), g("comments"), g("threadedcomments"), g("drawings"), h("metadata"), g("people"), f.length > 2 && (f[f.length] = "</Types>", f[1] = f[1].replace("/>", ">")), f.join("");
  }
  var RELS = {
    WB: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
    SHEET: "http://sheetjs.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
    HLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
    VML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
    XPATH: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLinkPath",
    XMISS: "http://schemas.microsoft.com/office/2006/relationships/xlExternalLinkPath/xlPathMissing",
    XLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLink",
    CXML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml",
    CXMLP: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps",
    CMNT: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
    CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
    EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",
    CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",
    SST: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",
    STY: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",
    THEME: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",
    CHART: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart",
    CHARTEX: "http://schemas.microsoft.com/office/2014/relationships/chartEx",
    CS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chartsheet",
    WS: [
      "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet",
      "http://purl.oclc.org/ooxml/officeDocument/relationships/worksheet"
    ],
    DS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/dialogsheet",
    MS: "http://schemas.microsoft.com/office/2006/relationships/xlMacrosheet",
    IMG: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
    DRAW: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",
    XLMETA: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata",
    TCMNT: "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment",
    PEOPLE: "http://schemas.microsoft.com/office/2017/10/relationships/person",
    VBA: "http://schemas.microsoft.com/office/2006/relationships/vbaProject"
  };
  function get_rels_path(i) {
    var u = i.lastIndexOf("/");
    return i.slice(0, u + 1) + "_rels/" + i.slice(u + 1) + ".rels";
  }
  function parse_rels(i, u) {
    var d = {
      "!id": {}
    };
    if (!i) return d;
    u.charAt(0) !== "/" && (u = "/" + u);
    var f = {};
    return (i.match(tagregex) || []).forEach(function(p) {
      var m = parsexmltag(p);
      if (m[0] === "<Relationship") {
        var h = {};
        h.Type = m.Type, h.Target = m.Target, h.Id = m.Id, m.TargetMode && (h.TargetMode = m.TargetMode);
        var g = m.TargetMode === "External" ? m.Target : resolve_path(m.Target, u);
        d[g] = h, f[m.Id] = h;
      }
    }), d["!id"] = f, d;
  }
  function write_rels(i) {
    var u = [
      XML_HEADER,
      writextag("Relationships", null, {
        xmlns: XMLNS.RELS
      })
    ];
    return keys$1(i["!id"]).forEach(function(d) {
      u[u.length] = writextag("Relationship", null, i["!id"][d]);
    }), u.length > 2 && (u[u.length] = "</Relationships>", u[1] = u[1].replace("/>", ">")), u.join("");
  }
  function add_rels(i, u, d, f, p, m) {
    if (p || (p = {}), i["!id"] || (i["!id"] = {}), i["!idx"] || (i["!idx"] = 1), u < 0) for (u = i["!idx"]; i["!id"]["rId" + u]; ++u) ;
    if (i["!idx"] = u + 1, p.Id = "rId" + u, p.Type = f, p.Target = d, [
      RELS.HLINK,
      RELS.XPATH,
      RELS.XMISS
    ].indexOf(p.Type) > -1 && (p.TargetMode = "External"), i["!id"][p.Id]) throw new Error("Cannot rewrite rId " + u);
    return i["!id"][p.Id] = p, i[("/" + p.Target).replace("//", "/")] = p, u;
  }
  var CT_ODS = "application/vnd.oasis.opendocument.spreadsheet";
  function parse_manifest(i, u) {
    for (var d = xlml_normalize(i), f, p; f = xlmlregex.exec(d); ) switch (f[3]) {
      case "manifest":
        break;
      case "file-entry":
        if (p = parsexmltag(f[0], false), p.path == "/" && p.type !== CT_ODS) throw new Error("This OpenDocument is not a spreadsheet");
        break;
      case "encryption-data":
      case "algorithm":
      case "start-key-generation":
      case "key-derivation":
        throw new Error("Unsupported ODS Encryption");
      default:
        if (u && u.WTF) throw f;
    }
  }
  function write_manifest(i) {
    var u = [
      XML_HEADER
    ];
    u.push(`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
`), u.push(`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
`);
    for (var d = 0; d < i.length; ++d) u.push('  <manifest:file-entry manifest:full-path="' + i[d][0] + '" manifest:media-type="' + i[d][1] + `"/>
`);
    return u.push("</manifest:manifest>"), u.join("");
  }
  function write_rdf_type(i, u, d) {
    return [
      '  <rdf:Description rdf:about="' + i + `">
`,
      '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' + (d || "odf") + "#" + u + `"/>
`,
      `  </rdf:Description>
`
    ].join("");
  }
  function write_rdf_has(i, u) {
    return [
      '  <rdf:Description rdf:about="' + i + `">
`,
      '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' + u + `"/>
`,
      `  </rdf:Description>
`
    ].join("");
  }
  function write_rdf(i) {
    var u = [
      XML_HEADER
    ];
    u.push(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
`);
    for (var d = 0; d != i.length; ++d) u.push(write_rdf_type(i[d][0], i[d][1])), u.push(write_rdf_has("", i[d][0]));
    return u.push(write_rdf_type("", "Document", "pkg")), u.push("</rdf:RDF>"), u.join("");
  }
  function write_meta_ods() {
    return '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' + XLSX.version + "</meta:generator></office:meta></office:document-meta>";
  }
  var CORE_PROPS = [
    [
      "cp:category",
      "Category"
    ],
    [
      "cp:contentStatus",
      "ContentStatus"
    ],
    [
      "cp:keywords",
      "Keywords"
    ],
    [
      "cp:lastModifiedBy",
      "LastAuthor"
    ],
    [
      "cp:lastPrinted",
      "LastPrinted"
    ],
    [
      "cp:revision",
      "RevNumber"
    ],
    [
      "cp:version",
      "Version"
    ],
    [
      "dc:creator",
      "Author"
    ],
    [
      "dc:description",
      "Comments"
    ],
    [
      "dc:identifier",
      "Identifier"
    ],
    [
      "dc:language",
      "Language"
    ],
    [
      "dc:subject",
      "Subject"
    ],
    [
      "dc:title",
      "Title"
    ],
    [
      "dcterms:created",
      "CreatedDate",
      "date"
    ],
    [
      "dcterms:modified",
      "ModifiedDate",
      "date"
    ]
  ], CORE_PROPS_REGEX = (function() {
    for (var i = new Array(CORE_PROPS.length), u = 0; u < CORE_PROPS.length; ++u) {
      var d = CORE_PROPS[u], f = "(?:" + d[0].slice(0, d[0].indexOf(":")) + ":)" + d[0].slice(d[0].indexOf(":") + 1);
      i[u] = new RegExp("<" + f + "[^>]*>([\\s\\S]*?)</" + f + ">");
    }
    return i;
  })();
  function parse_core_props(i) {
    var u = {};
    i = utf8read(i);
    for (var d = 0; d < CORE_PROPS.length; ++d) {
      var f = CORE_PROPS[d], p = i.match(CORE_PROPS_REGEX[d]);
      p != null && p.length > 0 && (u[f[1]] = unescapexml(p[1])), f[2] === "date" && u[f[1]] && (u[f[1]] = parseDate(u[f[1]]));
    }
    return u;
  }
  function cp_doit(i, u, d, f, p) {
    p[i] != null || u == null || u === "" || (p[i] = u, u = escapexml(u), f[f.length] = d ? writextag(i, u, d) : writetag(i, u));
  }
  function write_core_props(i, u) {
    var d = u || {}, f = [
      XML_HEADER,
      writextag("cp:coreProperties", null, {
        "xmlns:cp": XMLNS.CORE_PROPS,
        "xmlns:dc": XMLNS.dc,
        "xmlns:dcterms": XMLNS.dcterms,
        "xmlns:dcmitype": XMLNS.dcmitype,
        "xmlns:xsi": XMLNS.xsi
      })
    ], p = {};
    if (!i && !d.Props) return f.join("");
    i && (i.CreatedDate != null && cp_doit("dcterms:created", typeof i.CreatedDate == "string" ? i.CreatedDate : write_w3cdtf(i.CreatedDate, d.WTF), {
      "xsi:type": "dcterms:W3CDTF"
    }, f, p), i.ModifiedDate != null && cp_doit("dcterms:modified", typeof i.ModifiedDate == "string" ? i.ModifiedDate : write_w3cdtf(i.ModifiedDate, d.WTF), {
      "xsi:type": "dcterms:W3CDTF"
    }, f, p));
    for (var m = 0; m != CORE_PROPS.length; ++m) {
      var h = CORE_PROPS[m], g = d.Props && d.Props[h[1]] != null ? d.Props[h[1]] : i ? i[h[1]] : null;
      g === true ? g = "1" : g === false ? g = "0" : typeof g == "number" && (g = String(g)), g != null && cp_doit(h[0], g, null, f, p);
    }
    return f.length > 2 && (f[f.length] = "</cp:coreProperties>", f[1] = f[1].replace("/>", ">")), f.join("");
  }
  var EXT_PROPS = [
    [
      "Application",
      "Application",
      "string"
    ],
    [
      "AppVersion",
      "AppVersion",
      "string"
    ],
    [
      "Company",
      "Company",
      "string"
    ],
    [
      "DocSecurity",
      "DocSecurity",
      "string"
    ],
    [
      "Manager",
      "Manager",
      "string"
    ],
    [
      "HyperlinksChanged",
      "HyperlinksChanged",
      "bool"
    ],
    [
      "SharedDoc",
      "SharedDoc",
      "bool"
    ],
    [
      "LinksUpToDate",
      "LinksUpToDate",
      "bool"
    ],
    [
      "ScaleCrop",
      "ScaleCrop",
      "bool"
    ],
    [
      "HeadingPairs",
      "HeadingPairs",
      "raw"
    ],
    [
      "TitlesOfParts",
      "TitlesOfParts",
      "raw"
    ]
  ], PseudoPropsPairs = [
    "Worksheets",
    "SheetNames",
    "NamedRanges",
    "DefinedNames",
    "Chartsheets",
    "ChartNames"
  ];
  function load_props_pairs(i, u, d, f) {
    var p = [];
    if (typeof i == "string") p = parseVector(i, f);
    else for (var m = 0; m < i.length; ++m) p = p.concat(i[m].map(function(b) {
      return {
        v: b
      };
    }));
    var h = typeof u == "string" ? parseVector(u, f).map(function(b) {
      return b.v;
    }) : u, g = 0, v = 0;
    if (h.length > 0) for (var A = 0; A !== p.length; A += 2) {
      switch (v = +p[A + 1].v, p[A].v) {
        case "Worksheets":
        case "\u5DE5\u4F5C\u8868":
        case "\u041B\u0438\u0441\u0442\u044B":
        case "\u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0639\u0645\u0644":
        case "\u30EF\u30FC\u30AF\u30B7\u30FC\u30C8":
        case "\u05D2\u05DC\u05D9\u05D5\u05E0\u05D5\u05EA \u05E2\u05D1\u05D5\u05D3\u05D4":
        case "Arbeitsbl\xE4tter":
        case "\xC7al\u0131\u015Fma Sayfalar\u0131":
        case "Feuilles de calcul":
        case "Fogli di lavoro":
        case "Folhas de c\xE1lculo":
        case "Planilhas":
        case "Regneark":
        case "Hojas de c\xE1lculo":
        case "Werkbladen":
          d.Worksheets = v, d.SheetNames = h.slice(g, g + v);
          break;
        case "Named Ranges":
        case "Rangos con nombre":
        case "\u540D\u524D\u4ED8\u304D\u4E00\u89A7":
        case "Benannte Bereiche":
        case "Navngivne omr\xE5der":
          d.NamedRanges = v, d.DefinedNames = h.slice(g, g + v);
          break;
        case "Charts":
        case "Diagramme":
          d.Chartsheets = v, d.ChartNames = h.slice(g, g + v);
          break;
      }
      g += v;
    }
  }
  function parse_ext_props(i, u, d) {
    var f = {};
    return u || (u = {}), i = utf8read(i), EXT_PROPS.forEach(function(p) {
      var m = (i.match(matchtag(p[0])) || [])[1];
      switch (p[2]) {
        case "string":
          m && (u[p[1]] = unescapexml(m));
          break;
        case "bool":
          u[p[1]] = m === "true";
          break;
        case "raw":
          var h = i.match(new RegExp("<" + p[0] + "[^>]*>([\\s\\S]*?)</" + p[0] + ">"));
          h && h.length > 0 && (f[p[1]] = h[1]);
          break;
      }
    }), f.HeadingPairs && f.TitlesOfParts && load_props_pairs(f.HeadingPairs, f.TitlesOfParts, u, d), u;
  }
  function write_ext_props(i) {
    var u = [], d = writextag;
    return i || (i = {}), i.Application = "SheetJS", u[u.length] = XML_HEADER, u[u.length] = writextag("Properties", null, {
      xmlns: XMLNS.EXT_PROPS,
      "xmlns:vt": XMLNS.vt
    }), EXT_PROPS.forEach(function(f) {
      if (i[f[1]] !== void 0) {
        var p;
        switch (f[2]) {
          case "string":
            p = escapexml(String(i[f[1]]));
            break;
          case "bool":
            p = i[f[1]] ? "true" : "false";
            break;
        }
        p !== void 0 && (u[u.length] = d(f[0], p));
      }
    }), u[u.length] = d("HeadingPairs", d("vt:vector", d("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") + d("vt:variant", d("vt:i4", String(i.Worksheets))), {
      size: 2,
      baseType: "variant"
    })), u[u.length] = d("TitlesOfParts", d("vt:vector", i.SheetNames.map(function(f) {
      return "<vt:lpstr>" + escapexml(f) + "</vt:lpstr>";
    }).join(""), {
      size: i.Worksheets,
      baseType: "lpstr"
    })), u.length > 2 && (u[u.length] = "</Properties>", u[1] = u[1].replace("/>", ">")), u.join("");
  }
  var custregex = /<[^>]+>[^<]*/g;
  function parse_cust_props(i, u) {
    var d = {}, f = "", p = i.match(custregex);
    if (p) for (var m = 0; m != p.length; ++m) {
      var h = p[m], g = parsexmltag(h);
      switch (g[0]) {
        case "<?xml":
          break;
        case "<Properties":
          break;
        case "<property":
          f = unescapexml(g.name);
          break;
        case "</property>":
          f = null;
          break;
        default:
          if (h.indexOf("<vt:") === 0) {
            var v = h.split(">"), A = v[0].slice(4), b = v[1];
            switch (A) {
              case "lpstr":
              case "bstr":
              case "lpwstr":
                d[f] = unescapexml(b);
                break;
              case "bool":
                d[f] = parsexmlbool(b);
                break;
              case "i1":
              case "i2":
              case "i4":
              case "i8":
              case "int":
              case "uint":
                d[f] = parseInt(b, 10);
                break;
              case "r4":
              case "r8":
              case "decimal":
                d[f] = parseFloat(b);
                break;
              case "filetime":
              case "date":
                d[f] = parseDate(b);
                break;
              case "cy":
              case "error":
                d[f] = unescapexml(b);
                break;
              default:
                if (A.slice(-1) == "/") break;
                u.WTF && typeof console < "u" && console.warn("Unexpected", h, A, v);
            }
          } else if (h.slice(0, 2) !== "</") {
            if (u.WTF) throw new Error(h);
          }
      }
    }
    return d;
  }
  function write_cust_props(i) {
    var u = [
      XML_HEADER,
      writextag("Properties", null, {
        xmlns: XMLNS.CUST_PROPS,
        "xmlns:vt": XMLNS.vt
      })
    ];
    if (!i) return u.join("");
    var d = 1;
    return keys$1(i).forEach(function(p) {
      ++d, u[u.length] = writextag("property", write_vt(i[p]), {
        fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
        pid: d,
        name: escapexml(p)
      });
    }), u.length > 2 && (u[u.length] = "</Properties>", u[1] = u[1].replace("/>", ">")), u.join("");
  }
  var XLMLDocPropsMap = {
    Title: "Title",
    Subject: "Subject",
    Author: "Author",
    Keywords: "Keywords",
    Comments: "Description",
    LastAuthor: "LastAuthor",
    RevNumber: "Revision",
    Application: "AppName",
    LastPrinted: "LastPrinted",
    CreatedDate: "Created",
    ModifiedDate: "LastSaved",
    Category: "Category",
    Manager: "Manager",
    Company: "Company",
    AppVersion: "Version",
    ContentStatus: "ContentStatus",
    Identifier: "Identifier",
    Language: "Language"
  }, evert_XLMLDPM;
  function xlml_set_prop(i, u, d) {
    evert_XLMLDPM || (evert_XLMLDPM = evert(XLMLDocPropsMap)), u = evert_XLMLDPM[u] || u, i[u] = d;
  }
  function xlml_write_docprops(i, u) {
    var d = [];
    return keys$1(XLMLDocPropsMap).map(function(f) {
      for (var p = 0; p < CORE_PROPS.length; ++p) if (CORE_PROPS[p][1] == f) return CORE_PROPS[p];
      for (p = 0; p < EXT_PROPS.length; ++p) if (EXT_PROPS[p][1] == f) return EXT_PROPS[p];
      throw f;
    }).forEach(function(f) {
      if (i[f[1]] != null) {
        var p = u && u.Props && u.Props[f[1]] != null ? u.Props[f[1]] : i[f[1]];
        switch (f[2]) {
          case "date":
            p = new Date(p).toISOString().replace(/\.\d*Z/, "Z");
            break;
        }
        typeof p == "number" ? p = String(p) : p === true || p === false ? p = p ? "1" : "0" : p instanceof Date && (p = new Date(p).toISOString().replace(/\.\d*Z/, "")), d.push(writetag(XLMLDocPropsMap[f[1]] || f[1], p));
      }
    }), writextag("DocumentProperties", d.join(""), {
      xmlns: XLMLNS.o
    });
  }
  function xlml_write_custprops(i, u) {
    var d = [
      "Worksheets",
      "SheetNames"
    ], f = "CustomDocumentProperties", p = [];
    return i && keys$1(i).forEach(function(m) {
      if (Object.prototype.hasOwnProperty.call(i, m)) {
        for (var h = 0; h < CORE_PROPS.length; ++h) if (m == CORE_PROPS[h][1]) return;
        for (h = 0; h < EXT_PROPS.length; ++h) if (m == EXT_PROPS[h][1]) return;
        for (h = 0; h < d.length; ++h) if (m == d[h]) return;
        var g = i[m], v = "string";
        typeof g == "number" ? (v = "float", g = String(g)) : g === true || g === false ? (v = "boolean", g = g ? "1" : "0") : g = String(g), p.push(writextag(escapexmltag(m), g, {
          "dt:dt": v
        }));
      }
    }), u && keys$1(u).forEach(function(m) {
      if (Object.prototype.hasOwnProperty.call(u, m) && !(i && Object.prototype.hasOwnProperty.call(i, m))) {
        var h = u[m], g = "string";
        typeof h == "number" ? (g = "float", h = String(h)) : h === true || h === false ? (g = "boolean", h = h ? "1" : "0") : h instanceof Date ? (g = "dateTime.tz", h = h.toISOString()) : h = String(h), p.push(writextag(escapexmltag(m), h, {
          "dt:dt": g
        }));
      }
    }), "<" + f + ' xmlns="' + XLMLNS.o + '">' + p.join("") + "</" + f + ">";
  }
  function parse_FILETIME(i) {
    var u = i.read_shift(4), d = i.read_shift(4);
    return new Date((d / 1e7 * Math.pow(2, 32) + u / 1e7 - 11644473600) * 1e3).toISOString().replace(/\.000/, "");
  }
  function write_FILETIME(i) {
    var u = typeof i == "string" ? new Date(Date.parse(i)) : i, d = u.getTime() / 1e3 + 11644473600, f = d % Math.pow(2, 32), p = (d - f) / Math.pow(2, 32);
    f *= 1e7, p *= 1e7;
    var m = f / Math.pow(2, 32) | 0;
    m > 0 && (f = f % Math.pow(2, 32), p += m);
    var h = new_buf(8);
    return h.write_shift(4, f), h.write_shift(4, p), h;
  }
  function parse_lpstr(i, u, d) {
    var f = i.l, p = i.read_shift(0, "lpstr-cp");
    if (d) for (; i.l - f & 3; ) ++i.l;
    return p;
  }
  function parse_lpwstr(i, u, d) {
    var f = i.read_shift(0, "lpwstr");
    return f;
  }
  function parse_VtStringBase(i, u, d) {
    return u === 31 ? parse_lpwstr(i) : parse_lpstr(i, u, d);
  }
  function parse_VtString(i, u, d) {
    return parse_VtStringBase(i, u, d === false ? 0 : 4);
  }
  function parse_VtUnalignedString(i, u) {
    if (!u) throw new Error("VtUnalignedString must have positive length");
    return parse_VtStringBase(i, u, 0);
  }
  function parse_VtVecLpwstrValue(i) {
    for (var u = i.read_shift(4), d = [], f = 0; f != u; ++f) {
      var p = i.l;
      d[f] = i.read_shift(0, "lpwstr").replace(chr0, ""), i.l - p & 2 && (i.l += 2);
    }
    return d;
  }
  function parse_VtVecUnalignedLpstrValue(i) {
    for (var u = i.read_shift(4), d = [], f = 0; f != u; ++f) d[f] = i.read_shift(0, "lpstr-cp").replace(chr0, "");
    return d;
  }
  function parse_VtHeadingPair(i) {
    var u = i.l, d = parse_TypedPropertyValue(i, VT_USTR);
    i[i.l] == 0 && i[i.l + 1] == 0 && i.l - u & 2 && (i.l += 2);
    var f = parse_TypedPropertyValue(i, VT_I4);
    return [
      d,
      f
    ];
  }
  function parse_VtVecHeadingPairValue(i) {
    for (var u = i.read_shift(4), d = [], f = 0; f < u / 2; ++f) d.push(parse_VtHeadingPair(i));
    return d;
  }
  function parse_dictionary(i, u) {
    for (var d = i.read_shift(4), f = {}, p = 0; p != d; ++p) {
      var m = i.read_shift(4), h = i.read_shift(4);
      f[m] = i.read_shift(h, u === 1200 ? "utf16le" : "utf8").replace(chr0, "").replace(chr1, "!"), u === 1200 && h % 2 && (i.l += 2);
    }
    return i.l & 3 && (i.l = i.l >> 3 << 2), f;
  }
  function parse_BLOB(i) {
    var u = i.read_shift(4), d = i.slice(i.l, i.l + u);
    return i.l += u, (u & 3) > 0 && (i.l += 4 - (u & 3) & 3), d;
  }
  function parse_ClipboardData(i) {
    var u = {};
    return u.Size = i.read_shift(4), i.l += u.Size + 3 - (u.Size - 1) % 4, u;
  }
  function parse_TypedPropertyValue(i, u, d) {
    var f = i.read_shift(2), p, m = d || {};
    if (i.l += 2, u !== VT_VARIANT && f !== u && VT_CUSTOM.indexOf(u) === -1 && !((u & 65534) == 4126 && (f & 65534) == 4126)) throw new Error("Expected type " + u + " saw " + f);
    switch (u === VT_VARIANT ? f : u) {
      case 2:
        return p = i.read_shift(2, "i"), m.raw || (i.l += 2), p;
      case 3:
        return p = i.read_shift(4, "i"), p;
      case 11:
        return i.read_shift(4) !== 0;
      case 19:
        return p = i.read_shift(4), p;
      case 30:
        return parse_lpstr(i, f, 4).replace(chr0, "");
      case 31:
        return parse_lpwstr(i);
      case 64:
        return parse_FILETIME(i);
      case 65:
        return parse_BLOB(i);
      case 71:
        return parse_ClipboardData(i);
      case 80:
        return parse_VtString(i, f, !m.raw).replace(chr0, "");
      case 81:
        return parse_VtUnalignedString(i, f).replace(chr0, "");
      case 4108:
        return parse_VtVecHeadingPairValue(i);
      case 4126:
      case 4127:
        return f == 4127 ? parse_VtVecLpwstrValue(i) : parse_VtVecUnalignedLpstrValue(i);
      default:
        throw new Error("TypedPropertyValue unrecognized type " + u + " " + f);
    }
  }
  function write_TypedPropertyValue(i, u) {
    var d = new_buf(4), f = new_buf(4);
    switch (d.write_shift(4, i == 80 ? 31 : i), i) {
      case 3:
        f.write_shift(-4, u);
        break;
      case 5:
        f = new_buf(8), f.write_shift(8, u, "f");
        break;
      case 11:
        f.write_shift(4, u ? 1 : 0);
        break;
      case 64:
        f = write_FILETIME(u);
        break;
      case 31:
      case 80:
        for (f = new_buf(4 + 2 * (u.length + 1) + (u.length % 2 ? 0 : 2)), f.write_shift(4, u.length + 1), f.write_shift(0, u, "dbcs"); f.l != f.length; ) f.write_shift(1, 0);
        break;
      default:
        throw new Error("TypedPropertyValue unrecognized type " + i + " " + u);
    }
    return bconcat([
      d,
      f
    ]);
  }
  function parse_PropertySet(i, u) {
    var d = i.l, f = i.read_shift(4), p = i.read_shift(4), m = [], h = 0, g = 0, v = -1, A = {};
    for (h = 0; h != p; ++h) {
      var b = i.read_shift(4), E = i.read_shift(4);
      m[h] = [
        b,
        E + d
      ];
    }
    m.sort(function(D, T) {
      return D[1] - T[1];
    });
    var j = {};
    for (h = 0; h != p; ++h) {
      if (i.l !== m[h][1]) {
        var w = true;
        if (h > 0 && u) switch (u[m[h - 1][0]].t) {
          case 2:
            i.l + 2 === m[h][1] && (i.l += 2, w = false);
            break;
          case 80:
            i.l <= m[h][1] && (i.l = m[h][1], w = false);
            break;
          case 4108:
            i.l <= m[h][1] && (i.l = m[h][1], w = false);
            break;
        }
        if ((!u || h == 0) && i.l <= m[h][1] && (w = false, i.l = m[h][1]), w) throw new Error("Read Error: Expected address " + m[h][1] + " at " + i.l + " :" + h);
      }
      if (u) {
        var S = u[m[h][0]];
        if (j[S.n] = parse_TypedPropertyValue(i, S.t, {
          raw: true
        }), S.p === "version" && (j[S.n] = String(j[S.n] >> 16) + "." + ("0000" + String(j[S.n] & 65535)).slice(-4)), S.n == "CodePage") switch (j[S.n]) {
          case 0:
            j[S.n] = 1252;
          case 874:
          case 932:
          case 936:
          case 949:
          case 950:
          case 1250:
          case 1251:
          case 1253:
          case 1254:
          case 1255:
          case 1256:
          case 1257:
          case 1258:
          case 1e4:
          case 1200:
          case 1201:
          case 1252:
          case 65e3:
          case -536:
          case 65001:
          case -535:
            set_cp(g = j[S.n] >>> 0 & 65535);
            break;
          default:
            throw new Error("Unsupported CodePage: " + j[S.n]);
        }
      } else if (m[h][0] === 1) {
        if (g = j.CodePage = parse_TypedPropertyValue(i, VT_I2), set_cp(g), v !== -1) {
          var C = i.l;
          i.l = m[v][1], A = parse_dictionary(i, g), i.l = C;
        }
      } else if (m[h][0] === 0) {
        if (g === 0) {
          v = h, i.l = m[h + 1][1];
          continue;
        }
        A = parse_dictionary(i, g);
      } else {
        var _ = A[m[h][0]], R;
        switch (i[i.l]) {
          case 65:
            i.l += 4, R = parse_BLOB(i);
            break;
          case 30:
            i.l += 4, R = parse_VtString(i, i[i.l - 4]).replace(/\u0000+$/, "");
            break;
          case 31:
            i.l += 4, R = parse_VtString(i, i[i.l - 4]).replace(/\u0000+$/, "");
            break;
          case 3:
            i.l += 4, R = i.read_shift(4, "i");
            break;
          case 19:
            i.l += 4, R = i.read_shift(4);
            break;
          case 5:
            i.l += 4, R = i.read_shift(8, "f");
            break;
          case 11:
            i.l += 4, R = parsebool(i, 4);
            break;
          case 64:
            i.l += 4, R = parseDate(parse_FILETIME(i));
            break;
          default:
            throw new Error("unparsed value: " + i[i.l]);
        }
        j[_] = R;
      }
    }
    return i.l = d + f, j;
  }
  var XLSPSSkip = [
    "CodePage",
    "Thumbnail",
    "_PID_LINKBASE",
    "_PID_HLINKS",
    "SystemIdentifier",
    "FMTID"
  ];
  function guess_property_type(i) {
    switch (typeof i) {
      case "boolean":
        return 11;
      case "number":
        return (i | 0) == i ? 3 : 5;
      case "string":
        return 31;
      case "object":
        if (i instanceof Date) return 64;
        break;
    }
    return -1;
  }
  function write_PropertySet(i, u, d) {
    var f = new_buf(8), p = [], m = [], h = 8, g = 0, v = new_buf(8), A = new_buf(8);
    if (v.write_shift(4, 2), v.write_shift(4, 1200), A.write_shift(4, 1), m.push(v), p.push(A), h += 8 + v.length, !u) {
      A = new_buf(8), A.write_shift(4, 0), p.unshift(A);
      var b = [
        new_buf(4)
      ];
      for (b[0].write_shift(4, i.length), g = 0; g < i.length; ++g) {
        var E = i[g][0];
        for (v = new_buf(8 + 2 * (E.length + 1) + (E.length % 2 ? 0 : 2)), v.write_shift(4, g + 2), v.write_shift(4, E.length + 1), v.write_shift(0, E, "dbcs"); v.l != v.length; ) v.write_shift(1, 0);
        b.push(v);
      }
      v = bconcat(b), m.unshift(v), h += 8 + v.length;
    }
    for (g = 0; g < i.length; ++g) if (!(u && !u[i[g][0]]) && !(XLSPSSkip.indexOf(i[g][0]) > -1 || PseudoPropsPairs.indexOf(i[g][0]) > -1) && i[g][1] != null) {
      var j = i[g][1], w = 0;
      if (u) {
        w = +u[i[g][0]];
        var S = d[w];
        if (S.p == "version" && typeof j == "string") {
          var C = j.split(".");
          j = (+C[0] << 16) + (+C[1] || 0);
        }
        v = write_TypedPropertyValue(S.t, j);
      } else {
        var _ = guess_property_type(j);
        _ == -1 && (_ = 31, j = String(j)), v = write_TypedPropertyValue(_, j);
      }
      m.push(v), A = new_buf(8), A.write_shift(4, u ? w : 2 + g), p.push(A), h += 8 + v.length;
    }
    var R = 8 * (m.length + 1);
    for (g = 0; g < m.length; ++g) p[g].write_shift(4, R), R += m[g].length;
    return f.write_shift(4, h), f.write_shift(4, m.length), bconcat([
      f
    ].concat(p).concat(m));
  }
  function parse_PropertySetStream(i, u, d) {
    var f = i.content;
    if (!f) return {};
    prep_blob(f, 0);
    var p, m, h, g, v = 0;
    f.chk("feff", "Byte Order: "), f.read_shift(2);
    var A = f.read_shift(4), b = f.read_shift(16);
    if (b !== CFB.utils.consts.HEADER_CLSID && b !== d) throw new Error("Bad PropertySet CLSID " + b);
    if (p = f.read_shift(4), p !== 1 && p !== 2) throw new Error("Unrecognized #Sets: " + p);
    if (m = f.read_shift(16), g = f.read_shift(4), p === 1 && g !== f.l) throw new Error("Length mismatch: " + g + " !== " + f.l);
    p === 2 && (h = f.read_shift(16), v = f.read_shift(4));
    var E = parse_PropertySet(f, u), j = {
      SystemIdentifier: A
    };
    for (var w in E) j[w] = E[w];
    if (j.FMTID = m, p === 1) return j;
    if (v - f.l == 2 && (f.l += 2), f.l !== v) throw new Error("Length mismatch 2: " + f.l + " !== " + v);
    var S;
    try {
      S = parse_PropertySet(f, null);
    } catch {
    }
    for (w in S) j[w] = S[w];
    return j.FMTID = [
      m,
      h
    ], j;
  }
  function write_PropertySetStream(i, u, d, f, p, m) {
    var h = new_buf(p ? 68 : 48), g = [
      h
    ];
    h.write_shift(2, 65534), h.write_shift(2, 0), h.write_shift(4, 842412599), h.write_shift(16, CFB.utils.consts.HEADER_CLSID, "hex"), h.write_shift(4, p ? 2 : 1), h.write_shift(16, u, "hex"), h.write_shift(4, p ? 68 : 48);
    var v = write_PropertySet(i, d, f);
    if (g.push(v), p) {
      var A = write_PropertySet(p, null, null);
      h.write_shift(16, m, "hex"), h.write_shift(4, 68 + v.length), g.push(A);
    }
    return bconcat(g);
  }
  function parsenoop2(i, u) {
    return i.read_shift(u), null;
  }
  function writezeroes(i, u) {
    u || (u = new_buf(i));
    for (var d = 0; d < i; ++d) u.write_shift(1, 0);
    return u;
  }
  function parslurp(i, u, d) {
    for (var f = [], p = i.l + u; i.l < p; ) f.push(d(i, p - i.l));
    if (p !== i.l) throw new Error("Slurp error");
    return f;
  }
  function parsebool(i, u) {
    return i.read_shift(u) === 1;
  }
  function writebool(i, u) {
    return u || (u = new_buf(2)), u.write_shift(2, +!!i), u;
  }
  function parseuint16(i) {
    return i.read_shift(2, "u");
  }
  function writeuint16(i, u) {
    return u || (u = new_buf(2)), u.write_shift(2, i), u;
  }
  function parseuint16a(i, u) {
    return parslurp(i, u, parseuint16);
  }
  function parse_Bes(i) {
    var u = i.read_shift(1), d = i.read_shift(1);
    return d === 1 ? u : u === 1;
  }
  function write_Bes(i, u, d) {
    return d || (d = new_buf(2)), d.write_shift(1, u == "e" ? +i : +!!i), d.write_shift(1, u == "e" ? 1 : 0), d;
  }
  function parse_ShortXLUnicodeString(i, u, d) {
    var f = i.read_shift(d && d.biff >= 12 ? 2 : 1), p = "sbcs-cont";
    if (d && d.biff >= 8, !d || d.biff == 8) {
      var m = i.read_shift(1);
      m && (p = "dbcs-cont");
    } else d.biff == 12 && (p = "wstr");
    d.biff >= 2 && d.biff <= 5 && (p = "cpstr");
    var h = f ? i.read_shift(f, p) : "";
    return h;
  }
  function parse_XLUnicodeRichExtendedString(i) {
    var u = i.read_shift(2), d = i.read_shift(1), f = d & 4, p = d & 8, m = 1 + (d & 1), h = 0, g, v = {};
    p && (h = i.read_shift(2)), f && (g = i.read_shift(4));
    var A = m == 2 ? "dbcs-cont" : "sbcs-cont", b = u === 0 ? "" : i.read_shift(u, A);
    return p && (i.l += 4 * h), f && (i.l += g), v.t = b, p || (v.raw = "<t>" + v.t + "</t>", v.r = v.t), v;
  }
  function write_XLUnicodeRichExtendedString(i) {
    var u = i.t || "", d = new_buf(3);
    d.write_shift(2, u.length), d.write_shift(1, 1);
    var f = new_buf(2 * u.length);
    f.write_shift(2 * u.length, u, "utf16le");
    var p = [
      d,
      f
    ];
    return bconcat(p);
  }
  function parse_XLUnicodeStringNoCch(i, u, d) {
    var f;
    if (d) {
      if (d.biff >= 2 && d.biff <= 5) return i.read_shift(u, "cpstr");
      if (d.biff >= 12) return i.read_shift(u, "dbcs-cont");
    }
    var p = i.read_shift(1);
    return p === 0 ? f = i.read_shift(u, "sbcs-cont") : f = i.read_shift(u, "dbcs-cont"), f;
  }
  function parse_XLUnicodeString(i, u, d) {
    var f = i.read_shift(d && d.biff == 2 ? 1 : 2);
    return f === 0 ? (i.l++, "") : parse_XLUnicodeStringNoCch(i, f, d);
  }
  function parse_XLUnicodeString2(i, u, d) {
    if (d.biff > 5) return parse_XLUnicodeString(i, u, d);
    var f = i.read_shift(1);
    return f === 0 ? (i.l++, "") : i.read_shift(f, d.biff <= 4 || !i.lens ? "cpstr" : "sbcs-cont");
  }
  function write_XLUnicodeString(i, u, d) {
    return d || (d = new_buf(3 + 2 * i.length)), d.write_shift(2, i.length), d.write_shift(1, 1), d.write_shift(31, i, "utf16le"), d;
  }
  function parse_ControlInfo(i) {
    var u = i.read_shift(1);
    i.l++;
    var d = i.read_shift(2);
    return i.l += 2, [
      u,
      d
    ];
  }
  function parse_URLMoniker(i) {
    var u = i.read_shift(4), d = i.l, f = false;
    u > 24 && (i.l += u - 24, i.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (f = true), i.l = d);
    var p = i.read_shift((f ? u - 24 : u) >> 1, "utf16le").replace(chr0, "");
    return f && (i.l += 24), p;
  }
  function parse_FileMoniker(i) {
    for (var u = i.read_shift(2), d = ""; u-- > 0; ) d += "../";
    var f = i.read_shift(0, "lpstr-ansi");
    if (i.l += 2, i.read_shift(2) != 57005) throw new Error("Bad FileMoniker");
    var p = i.read_shift(4);
    if (p === 0) return d + f.replace(/\\/g, "/");
    var m = i.read_shift(4);
    if (i.read_shift(2) != 3) throw new Error("Bad FileMoniker");
    var h = i.read_shift(m >> 1, "utf16le").replace(chr0, "");
    return d + h;
  }
  function parse_HyperlinkMoniker(i, u) {
    var d = i.read_shift(16);
    switch (d) {
      case "e0c9ea79f9bace118c8200aa004ba90b":
        return parse_URLMoniker(i);
      case "0303000000000000c000000000000046":
        return parse_FileMoniker(i);
      default:
        throw new Error("Unsupported Moniker " + d);
    }
  }
  function parse_HyperlinkString(i) {
    var u = i.read_shift(4), d = u > 0 ? i.read_shift(u, "utf16le").replace(chr0, "") : "";
    return d;
  }
  function write_HyperlinkString(i, u) {
    u || (u = new_buf(6 + i.length * 2)), u.write_shift(4, 1 + i.length);
    for (var d = 0; d < i.length; ++d) u.write_shift(2, i.charCodeAt(d));
    return u.write_shift(2, 0), u;
  }
  function parse_Hyperlink(i, u) {
    var d = i.l + u, f = i.read_shift(4);
    if (f !== 2) throw new Error("Unrecognized streamVersion: " + f);
    var p = i.read_shift(2);
    i.l += 2;
    var m, h, g, v, A = "", b, E;
    p & 16 && (m = parse_HyperlinkString(i, d - i.l)), p & 128 && (h = parse_HyperlinkString(i, d - i.l)), (p & 257) === 257 && (g = parse_HyperlinkString(i, d - i.l)), (p & 257) === 1 && (v = parse_HyperlinkMoniker(i, d - i.l)), p & 8 && (A = parse_HyperlinkString(i, d - i.l)), p & 32 && (b = i.read_shift(16)), p & 64 && (E = parse_FILETIME(i)), i.l = d;
    var j = h || g || v || "";
    j && A && (j += "#" + A), j || (j = "#" + A), p & 2 && j.charAt(0) == "/" && j.charAt(1) != "/" && (j = "file://" + j);
    var w = {
      Target: j
    };
    return b && (w.guid = b), E && (w.time = E), m && (w.Tooltip = m), w;
  }
  function write_Hyperlink(i) {
    var u = new_buf(512), d = 0, f = i.Target;
    f.slice(0, 7) == "file://" && (f = f.slice(7));
    var p = f.indexOf("#"), m = p > -1 ? 31 : 23;
    switch (f.charAt(0)) {
      case "#":
        m = 28;
        break;
      case ".":
        m &= -3;
        break;
    }
    u.write_shift(4, 2), u.write_shift(4, m);
    var h = [
      8,
      6815827,
      6619237,
      4849780,
      83
    ];
    for (d = 0; d < h.length; ++d) u.write_shift(4, h[d]);
    if (m == 28) f = f.slice(1), write_HyperlinkString(f, u);
    else if (m & 2) {
      for (h = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), d = 0; d < h.length; ++d) u.write_shift(1, parseInt(h[d], 16));
      var g = p > -1 ? f.slice(0, p) : f;
      for (u.write_shift(4, 2 * (g.length + 1)), d = 0; d < g.length; ++d) u.write_shift(2, g.charCodeAt(d));
      u.write_shift(2, 0), m & 8 && write_HyperlinkString(p > -1 ? f.slice(p + 1) : "", u);
    } else {
      for (h = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), d = 0; d < h.length; ++d) u.write_shift(1, parseInt(h[d], 16));
      for (var v = 0; f.slice(v * 3, v * 3 + 3) == "../" || f.slice(v * 3, v * 3 + 3) == "..\\"; ) ++v;
      for (u.write_shift(2, v), u.write_shift(4, f.length - 3 * v + 1), d = 0; d < f.length - 3 * v; ++d) u.write_shift(1, f.charCodeAt(d + 3 * v) & 255);
      for (u.write_shift(1, 0), u.write_shift(2, 65535), u.write_shift(2, 57005), d = 0; d < 6; ++d) u.write_shift(4, 0);
    }
    return u.slice(0, u.l);
  }
  function parse_LongRGBA(i) {
    var u = i.read_shift(1), d = i.read_shift(1), f = i.read_shift(1), p = i.read_shift(1);
    return [
      u,
      d,
      f,
      p
    ];
  }
  function parse_LongRGB(i, u) {
    var d = parse_LongRGBA(i);
    return d[3] = 0, d;
  }
  function parse_XLSCell(i) {
    var u = i.read_shift(2), d = i.read_shift(2), f = i.read_shift(2);
    return {
      r: u,
      c: d,
      ixfe: f
    };
  }
  function write_XLSCell(i, u, d, f) {
    return f || (f = new_buf(6)), f.write_shift(2, i), f.write_shift(2, u), f.write_shift(2, d || 0), f;
  }
  function parse_frtHeader(i) {
    var u = i.read_shift(2), d = i.read_shift(2);
    return i.l += 8, {
      type: u,
      flags: d
    };
  }
  function parse_OptXLUnicodeString(i, u, d) {
    return u === 0 ? "" : parse_XLUnicodeString2(i, u, d);
  }
  function parse_XTI(i, u, d) {
    var f = d.biff > 8 ? 4 : 2, p = i.read_shift(f), m = i.read_shift(f, "i"), h = i.read_shift(f, "i");
    return [
      p,
      m,
      h
    ];
  }
  function parse_RkRec(i) {
    var u = i.read_shift(2), d = parse_RkNumber(i);
    return [
      u,
      d
    ];
  }
  function parse_AddinUdf(i, u, d) {
    i.l += 4, u -= 4;
    var f = i.l + u, p = parse_ShortXLUnicodeString(i, u, d), m = i.read_shift(2);
    if (f -= i.l, m !== f) throw new Error("Malformed AddinUdf: padding = " + f + " != " + m);
    return i.l += m, p;
  }
  function parse_Ref8U(i) {
    var u = i.read_shift(2), d = i.read_shift(2), f = i.read_shift(2), p = i.read_shift(2);
    return {
      s: {
        c: f,
        r: u
      },
      e: {
        c: p,
        r: d
      }
    };
  }
  function write_Ref8U(i, u) {
    return u || (u = new_buf(8)), u.write_shift(2, i.s.r), u.write_shift(2, i.e.r), u.write_shift(2, i.s.c), u.write_shift(2, i.e.c), u;
  }
  function parse_RefU(i) {
    var u = i.read_shift(2), d = i.read_shift(2), f = i.read_shift(1), p = i.read_shift(1);
    return {
      s: {
        c: f,
        r: u
      },
      e: {
        c: p,
        r: d
      }
    };
  }
  var parse_Ref = parse_RefU;
  function parse_FtCmo(i) {
    i.l += 4;
    var u = i.read_shift(2), d = i.read_shift(2), f = i.read_shift(2);
    return i.l += 12, [
      d,
      u,
      f
    ];
  }
  function parse_FtNts(i) {
    var u = {};
    return i.l += 4, i.l += 16, u.fSharedNote = i.read_shift(2), i.l += 4, u;
  }
  function parse_FtCf(i) {
    var u = {};
    return i.l += 4, i.cf = i.read_shift(2), u;
  }
  function parse_FtSkip(i) {
    i.l += 2, i.l += i.read_shift(2);
  }
  var FtTab = {
    0: parse_FtSkip,
    4: parse_FtSkip,
    5: parse_FtSkip,
    6: parse_FtSkip,
    7: parse_FtCf,
    8: parse_FtSkip,
    9: parse_FtSkip,
    10: parse_FtSkip,
    11: parse_FtSkip,
    12: parse_FtSkip,
    13: parse_FtNts,
    14: parse_FtSkip,
    15: parse_FtSkip,
    16: parse_FtSkip,
    17: parse_FtSkip,
    18: parse_FtSkip,
    19: parse_FtSkip,
    20: parse_FtSkip,
    21: parse_FtCmo
  };
  function parse_FtArray(i, u) {
    for (var d = i.l + u, f = []; i.l < d; ) {
      var p = i.read_shift(2);
      i.l -= 2;
      try {
        f.push(FtTab[p](i, d - i.l));
      } catch {
        return i.l = d, f;
      }
    }
    return i.l != d && (i.l = d), f;
  }
  function parse_BOF(i, u) {
    var d = {
      BIFFVer: 0,
      dt: 0
    };
    switch (d.BIFFVer = i.read_shift(2), u -= 2, u >= 2 && (d.dt = i.read_shift(2), i.l -= 2), d.BIFFVer) {
      case 1536:
      case 1280:
      case 1024:
      case 768:
      case 512:
      case 2:
      case 7:
        break;
      default:
        if (u > 6) throw new Error("Unexpected BIFF Ver " + d.BIFFVer);
    }
    return i.read_shift(u), d;
  }
  function write_BOF(i, u, d) {
    var f = 1536, p = 16;
    switch (d.bookType) {
      case "biff8":
        break;
      case "biff5":
        f = 1280, p = 8;
        break;
      case "biff4":
        f = 4, p = 6;
        break;
      case "biff3":
        f = 3, p = 6;
        break;
      case "biff2":
        f = 2, p = 4;
        break;
      case "xla":
        break;
      default:
        throw new Error("unsupported BIFF version");
    }
    var m = new_buf(p);
    return m.write_shift(2, f), m.write_shift(2, u), p > 4 && m.write_shift(2, 29282), p > 6 && m.write_shift(2, 1997), p > 8 && (m.write_shift(2, 49161), m.write_shift(2, 1), m.write_shift(2, 1798), m.write_shift(2, 0)), m;
  }
  function parse_InterfaceHdr(i, u) {
    return u === 0 || i.read_shift(2), 1200;
  }
  function parse_WriteAccess(i, u, d) {
    if (d.enc) return i.l += u, "";
    var f = i.l, p = parse_XLUnicodeString2(i, 0, d);
    return i.read_shift(u + f - i.l), p;
  }
  function write_WriteAccess(i, u) {
    var d = !u || u.biff == 8, f = new_buf(d ? 112 : 54);
    for (f.write_shift(u.biff == 8 ? 2 : 1, 7), d && f.write_shift(1, 0), f.write_shift(4, 859007059), f.write_shift(4, 5458548 | (d ? 0 : 536870912)); f.l < f.length; ) f.write_shift(1, d ? 0 : 32);
    return f;
  }
  function parse_WsBool(i, u, d) {
    var f = d && d.biff == 8 || u == 2 ? i.read_shift(2) : (i.l += u, 0);
    return {
      fDialog: f & 16,
      fBelow: f & 64,
      fRight: f & 128
    };
  }
  function parse_BoundSheet8(i, u, d) {
    var f = i.read_shift(4), p = i.read_shift(1) & 3, m = i.read_shift(1);
    switch (m) {
      case 0:
        m = "Worksheet";
        break;
      case 1:
        m = "Macrosheet";
        break;
      case 2:
        m = "Chartsheet";
        break;
      case 6:
        m = "VBAModule";
        break;
    }
    var h = parse_ShortXLUnicodeString(i, 0, d);
    return h.length === 0 && (h = "Sheet1"), {
      pos: f,
      hs: p,
      dt: m,
      name: h
    };
  }
  function write_BoundSheet8(i, u) {
    var d = !u || u.biff >= 8 ? 2 : 1, f = new_buf(8 + d * i.name.length);
    f.write_shift(4, i.pos), f.write_shift(1, i.hs || 0), f.write_shift(1, i.dt), f.write_shift(1, i.name.length), u.biff >= 8 && f.write_shift(1, 1), f.write_shift(d * i.name.length, i.name, u.biff < 8 ? "sbcs" : "utf16le");
    var p = f.slice(0, f.l);
    return p.l = f.l, p;
  }
  function parse_SST(i, u) {
    for (var d = i.l + u, f = i.read_shift(4), p = i.read_shift(4), m = [], h = 0; h != p && i.l < d; ++h) m.push(parse_XLUnicodeRichExtendedString(i));
    return m.Count = f, m.Unique = p, m;
  }
  function write_SST(i, u) {
    var d = new_buf(8);
    d.write_shift(4, i.Count), d.write_shift(4, i.Unique);
    for (var f = [], p = 0; p < i.length; ++p) f[p] = write_XLUnicodeRichExtendedString(i[p]);
    var m = bconcat([
      d
    ].concat(f));
    return m.parts = [
      d.length
    ].concat(f.map(function(h) {
      return h.length;
    })), m;
  }
  function parse_ExtSST(i, u) {
    var d = {};
    return d.dsst = i.read_shift(2), i.l += u - 2, d;
  }
  function parse_Row(i) {
    var u = {};
    u.r = i.read_shift(2), u.c = i.read_shift(2), u.cnt = i.read_shift(2) - u.c;
    var d = i.read_shift(2);
    i.l += 4;
    var f = i.read_shift(1);
    return i.l += 3, f & 7 && (u.level = f & 7), f & 32 && (u.hidden = true), f & 64 && (u.hpt = d / 20), u;
  }
  function parse_ForceFullCalculation(i) {
    var u = parse_frtHeader(i);
    if (u.type != 2211) throw new Error("Invalid Future Record " + u.type);
    var d = i.read_shift(4);
    return d !== 0;
  }
  function parse_RecalcId(i) {
    return i.read_shift(2), i.read_shift(4);
  }
  function parse_DefaultRowHeight(i, u, d) {
    var f = 0;
    d && d.biff == 2 || (f = i.read_shift(2));
    var p = i.read_shift(2);
    d && d.biff == 2 && (f = 1 - (p >> 15), p &= 32767);
    var m = {
      Unsynced: f & 1,
      DyZero: (f & 2) >> 1,
      ExAsc: (f & 4) >> 2,
      ExDsc: (f & 8) >> 3
    };
    return [
      m,
      p
    ];
  }
  function parse_Window1(i) {
    var u = i.read_shift(2), d = i.read_shift(2), f = i.read_shift(2), p = i.read_shift(2), m = i.read_shift(2), h = i.read_shift(2), g = i.read_shift(2), v = i.read_shift(2), A = i.read_shift(2);
    return {
      Pos: [
        u,
        d
      ],
      Dim: [
        f,
        p
      ],
      Flags: m,
      CurTab: h,
      FirstTab: g,
      Selected: v,
      TabRatio: A
    };
  }
  function write_Window1() {
    var i = new_buf(18);
    return i.write_shift(2, 0), i.write_shift(2, 0), i.write_shift(2, 29280), i.write_shift(2, 17600), i.write_shift(2, 56), i.write_shift(2, 0), i.write_shift(2, 0), i.write_shift(2, 1), i.write_shift(2, 500), i;
  }
  function parse_Window2(i, u, d) {
    if (d && d.biff >= 2 && d.biff < 5) return {};
    var f = i.read_shift(2);
    return {
      RTL: f & 64
    };
  }
  function write_Window2(i) {
    var u = new_buf(18), d = 1718;
    return i && i.RTL && (d |= 64), u.write_shift(2, d), u.write_shift(4, 0), u.write_shift(4, 64), u.write_shift(4, 0), u.write_shift(4, 0), u;
  }
  function parse_Pane() {
  }
  function parse_Font(i, u, d) {
    var f = {
      dyHeight: i.read_shift(2),
      fl: i.read_shift(2)
    };
    switch (d && d.biff || 8) {
      case 2:
        break;
      case 3:
      case 4:
        i.l += 2;
        break;
      default:
        i.l += 10;
        break;
    }
    return f.name = parse_ShortXLUnicodeString(i, 0, d), f;
  }
  function write_Font(i, u) {
    var d = i.name || "Arial", f = u && u.biff == 5, p = f ? 15 + d.length : 16 + 2 * d.length, m = new_buf(p);
    return m.write_shift(2, i.sz * 20), m.write_shift(4, 0), m.write_shift(2, 400), m.write_shift(4, 0), m.write_shift(2, 0), m.write_shift(1, d.length), f || m.write_shift(1, 1), m.write_shift((f ? 1 : 2) * d.length, d, f ? "sbcs" : "utf16le"), m;
  }
  function parse_LabelSst(i) {
    var u = parse_XLSCell(i);
    return u.isst = i.read_shift(4), u;
  }
  function write_LabelSst(i, u, d, f) {
    var p = new_buf(10);
    return write_XLSCell(i, u, f, p), p.write_shift(4, d), p;
  }
  function parse_Label(i, u, d) {
    d.biffguess && d.biff == 2 && (d.biff = 5);
    var f = i.l + u, p = parse_XLSCell(i);
    d.biff == 2 && i.l++;
    var m = parse_XLUnicodeString(i, f - i.l, d);
    return p.val = m, p;
  }
  function write_Label(i, u, d, f, p) {
    var m = !p || p.biff == 8, h = new_buf(8 + +m + (1 + m) * d.length);
    return write_XLSCell(i, u, f, h), h.write_shift(2, d.length), m && h.write_shift(1, 1), h.write_shift((1 + m) * d.length, d, m ? "utf16le" : "sbcs"), h;
  }
  function parse_Format(i, u, d) {
    var f = i.read_shift(2), p = parse_XLUnicodeString2(i, 0, d);
    return [
      f,
      p
    ];
  }
  function write_Format(i, u, d, f) {
    var p = d && d.biff == 5;
    f || (f = new_buf(p ? 3 + u.length : 5 + 2 * u.length)), f.write_shift(2, i), f.write_shift(p ? 1 : 2, u.length), p || f.write_shift(1, 1), f.write_shift((p ? 1 : 2) * u.length, u, p ? "sbcs" : "utf16le");
    var m = f.length > f.l ? f.slice(0, f.l) : f;
    return m.l == null && (m.l = m.length), m;
  }
  var parse_BIFF2Format = parse_XLUnicodeString2;
  function parse_Dimensions(i, u, d) {
    var f = i.l + u, p = d.biff == 8 || !d.biff ? 4 : 2, m = i.read_shift(p), h = i.read_shift(p), g = i.read_shift(2), v = i.read_shift(2);
    return i.l = f, {
      s: {
        r: m,
        c: g
      },
      e: {
        r: h,
        c: v
      }
    };
  }
  function write_Dimensions(i, u) {
    var d = u.biff == 8 || !u.biff ? 4 : 2, f = new_buf(2 * d + 6);
    return f.write_shift(d, i.s.r), f.write_shift(d, i.e.r + 1), f.write_shift(2, i.s.c), f.write_shift(2, i.e.c + 1), f.write_shift(2, 0), f;
  }
  function parse_RK(i) {
    var u = i.read_shift(2), d = i.read_shift(2), f = parse_RkRec(i);
    return {
      r: u,
      c: d,
      ixfe: f[0],
      rknum: f[1]
    };
  }
  function parse_MulRk(i, u) {
    for (var d = i.l + u - 2, f = i.read_shift(2), p = i.read_shift(2), m = []; i.l < d; ) m.push(parse_RkRec(i));
    if (i.l !== d) throw new Error("MulRK read error");
    var h = i.read_shift(2);
    if (m.length != h - p + 1) throw new Error("MulRK length mismatch");
    return {
      r: f,
      c: p,
      C: h,
      rkrec: m
    };
  }
  function parse_MulBlank(i, u) {
    for (var d = i.l + u - 2, f = i.read_shift(2), p = i.read_shift(2), m = []; i.l < d; ) m.push(i.read_shift(2));
    if (i.l !== d) throw new Error("MulBlank read error");
    var h = i.read_shift(2);
    if (m.length != h - p + 1) throw new Error("MulBlank length mismatch");
    return {
      r: f,
      c: p,
      C: h,
      ixfe: m
    };
  }
  function parse_CellStyleXF(i, u, d, f) {
    var p = {}, m = i.read_shift(4), h = i.read_shift(4), g = i.read_shift(4), v = i.read_shift(2);
    return p.patternType = XLSFillPattern[g >> 26], f.cellStyles && (p.alc = m & 7, p.fWrap = m >> 3 & 1, p.alcV = m >> 4 & 7, p.fJustLast = m >> 7 & 1, p.trot = m >> 8 & 255, p.cIndent = m >> 16 & 15, p.fShrinkToFit = m >> 20 & 1, p.iReadOrder = m >> 22 & 2, p.fAtrNum = m >> 26 & 1, p.fAtrFnt = m >> 27 & 1, p.fAtrAlc = m >> 28 & 1, p.fAtrBdr = m >> 29 & 1, p.fAtrPat = m >> 30 & 1, p.fAtrProt = m >> 31 & 1, p.dgLeft = h & 15, p.dgRight = h >> 4 & 15, p.dgTop = h >> 8 & 15, p.dgBottom = h >> 12 & 15, p.icvLeft = h >> 16 & 127, p.icvRight = h >> 23 & 127, p.grbitDiag = h >> 30 & 3, p.icvTop = g & 127, p.icvBottom = g >> 7 & 127, p.icvDiag = g >> 14 & 127, p.dgDiag = g >> 21 & 15, p.icvFore = v & 127, p.icvBack = v >> 7 & 127, p.fsxButton = v >> 14 & 1), p;
  }
  function parse_XF(i, u, d) {
    var f = {};
    return f.ifnt = i.read_shift(2), f.numFmtId = i.read_shift(2), f.flags = i.read_shift(2), f.fStyle = f.flags >> 2 & 1, u -= 6, f.data = parse_CellStyleXF(i, u, f.fStyle, d), f;
  }
  function write_XF(i, u, d, f) {
    var p = d && d.biff == 5;
    f || (f = new_buf(p ? 16 : 20)), f.write_shift(2, 0), i.style ? (f.write_shift(2, i.numFmtId || 0), f.write_shift(2, 65524)) : (f.write_shift(2, i.numFmtId || 0), f.write_shift(2, u << 4));
    var m = 0;
    return i.numFmtId > 0 && p && (m |= 1024), f.write_shift(4, m), f.write_shift(4, 0), p || f.write_shift(4, 0), f.write_shift(2, 0), f;
  }
  function parse_Guts(i) {
    i.l += 4;
    var u = [
      i.read_shift(2),
      i.read_shift(2)
    ];
    if (u[0] !== 0 && u[0]--, u[1] !== 0 && u[1]--, u[0] > 7 || u[1] > 7) throw new Error("Bad Gutters: " + u.join("|"));
    return u;
  }
  function write_Guts(i) {
    var u = new_buf(8);
    return u.write_shift(4, 0), u.write_shift(2, 0), u.write_shift(2, 0), u;
  }
  function parse_BoolErr(i, u, d) {
    var f = parse_XLSCell(i);
    (d.biff == 2 || u == 9) && ++i.l;
    var p = parse_Bes(i);
    return f.val = p, f.t = p === true || p === false ? "b" : "e", f;
  }
  function write_BoolErr(i, u, d, f, p, m) {
    var h = new_buf(8);
    return write_XLSCell(i, u, f, h), write_Bes(d, m, h), h;
  }
  function parse_Number(i, u, d) {
    d.biffguess && d.biff == 2 && (d.biff = 5);
    var f = parse_XLSCell(i), p = parse_Xnum(i);
    return f.val = p, f;
  }
  function write_Number(i, u, d, f) {
    var p = new_buf(14);
    return write_XLSCell(i, u, f, p), write_Xnum(d, p), p;
  }
  var parse_XLHeaderFooter = parse_OptXLUnicodeString;
  function parse_SupBook(i, u, d) {
    var f = i.l + u, p = i.read_shift(2), m = i.read_shift(2);
    if (d.sbcch = m, m == 1025 || m == 14849) return [
      m,
      p
    ];
    if (m < 1 || m > 255) throw new Error("Unexpected SupBook type: " + m);
    for (var h = parse_XLUnicodeStringNoCch(i, m), g = []; f > i.l; ) g.push(parse_XLUnicodeString(i));
    return [
      m,
      p,
      h,
      g
    ];
  }
  function parse_ExternName(i, u, d) {
    var f = i.read_shift(2), p, m = {
      fBuiltIn: f & 1,
      fWantAdvise: f >>> 1 & 1,
      fWantPict: f >>> 2 & 1,
      fOle: f >>> 3 & 1,
      fOleLink: f >>> 4 & 1,
      cf: f >>> 5 & 1023,
      fIcon: f >>> 15 & 1
    };
    return d.sbcch === 14849 && (p = parse_AddinUdf(i, u - 2, d)), m.body = p || i.read_shift(u - 2), typeof p == "string" && (m.Name = p), m;
  }
  var XLSLblBuiltIn = [
    "_xlnm.Consolidate_Area",
    "_xlnm.Auto_Open",
    "_xlnm.Auto_Close",
    "_xlnm.Extract",
    "_xlnm.Database",
    "_xlnm.Criteria",
    "_xlnm.Print_Area",
    "_xlnm.Print_Titles",
    "_xlnm.Recorder",
    "_xlnm.Data_Form",
    "_xlnm.Auto_Activate",
    "_xlnm.Auto_Deactivate",
    "_xlnm.Sheet_Title",
    "_xlnm._FilterDatabase"
  ];
  function parse_Lbl(i, u, d) {
    var f = i.l + u, p = i.read_shift(2), m = i.read_shift(1), h = i.read_shift(1), g = i.read_shift(d && d.biff == 2 ? 1 : 2), v = 0;
    (!d || d.biff >= 5) && (d.biff != 5 && (i.l += 2), v = i.read_shift(2), d.biff == 5 && (i.l += 2), i.l += 4);
    var A = parse_XLUnicodeStringNoCch(i, h, d);
    p & 32 && (A = XLSLblBuiltIn[A.charCodeAt(0)]);
    var b = f - i.l;
    d && d.biff == 2 && --b;
    var E = f == i.l || g === 0 || !(b > 0) ? [] : parse_NameParsedFormula(i, b, d, g);
    return {
      chKey: m,
      Name: A,
      itab: v,
      rgce: E
    };
  }
  function parse_ExternSheet(i, u, d) {
    if (d.biff < 8) return parse_BIFF5ExternSheet(i, u, d);
    for (var f = [], p = i.l + u, m = i.read_shift(d.biff > 8 ? 4 : 2); m-- !== 0; ) f.push(parse_XTI(i, d.biff > 8 ? 12 : 6, d));
    if (i.l != p) throw new Error("Bad ExternSheet: " + i.l + " != " + p);
    return f;
  }
  function parse_BIFF5ExternSheet(i, u, d) {
    i[i.l + 1] == 3 && i[i.l]++;
    var f = parse_ShortXLUnicodeString(i, u, d);
    return f.charCodeAt(0) == 3 ? f.slice(1) : f;
  }
  function parse_NameCmt(i, u, d) {
    if (d.biff < 8) {
      i.l += u;
      return;
    }
    var f = i.read_shift(2), p = i.read_shift(2), m = parse_XLUnicodeStringNoCch(i, f, d), h = parse_XLUnicodeStringNoCch(i, p, d);
    return [
      m,
      h
    ];
  }
  function parse_ShrFmla(i, u, d) {
    var f = parse_RefU(i);
    i.l++;
    var p = i.read_shift(1);
    return u -= 8, [
      parse_SharedParsedFormula(i, u, d),
      p,
      f
    ];
  }
  function parse_Array(i, u, d) {
    var f = parse_Ref(i);
    switch (d.biff) {
      case 2:
        i.l++, u -= 7;
        break;
      case 3:
      case 4:
        i.l += 2, u -= 8;
        break;
      default:
        i.l += 6, u -= 12;
    }
    return [
      f,
      parse_ArrayParsedFormula(i, u, d)
    ];
  }
  function parse_MTRSettings(i) {
    var u = i.read_shift(4) !== 0, d = i.read_shift(4) !== 0, f = i.read_shift(4);
    return [
      u,
      d,
      f
    ];
  }
  function parse_NoteSh(i, u, d) {
    if (!(d.biff < 8)) {
      var f = i.read_shift(2), p = i.read_shift(2), m = i.read_shift(2), h = i.read_shift(2), g = parse_XLUnicodeString2(i, 0, d);
      return d.biff < 8 && i.read_shift(1), [
        {
          r: f,
          c: p
        },
        g,
        h,
        m
      ];
    }
  }
  function parse_Note(i, u, d) {
    return parse_NoteSh(i, u, d);
  }
  function parse_MergeCells(i, u) {
    for (var d = [], f = i.read_shift(2); f--; ) d.push(parse_Ref8U(i));
    return d;
  }
  function write_MergeCells(i) {
    var u = new_buf(2 + i.length * 8);
    u.write_shift(2, i.length);
    for (var d = 0; d < i.length; ++d) write_Ref8U(i[d], u);
    return u;
  }
  function parse_Obj(i, u, d) {
    if (d && d.biff < 8) return parse_BIFF5Obj(i, u, d);
    var f = parse_FtCmo(i), p = parse_FtArray(i, u - 22, f[1]);
    return {
      cmo: f,
      ft: p
    };
  }
  var parse_BIFF5OT = {
    8: function(i, u) {
      var d = i.l + u;
      i.l += 10;
      var f = i.read_shift(2);
      i.l += 4, i.l += 2, i.l += 2, i.l += 2, i.l += 4;
      var p = i.read_shift(1);
      return i.l += p, i.l = d, {
        fmt: f
      };
    }
  };
  function parse_BIFF5Obj(i, u, d) {
    i.l += 4;
    var f = i.read_shift(2), p = i.read_shift(2), m = i.read_shift(2);
    i.l += 2, i.l += 2, i.l += 2, i.l += 2, i.l += 2, i.l += 2, i.l += 2, i.l += 2, i.l += 2, i.l += 6, u -= 36;
    var h = [];
    return h.push((parse_BIFF5OT[f] || parsenoop)(i, u, d)), {
      cmo: [
        p,
        f,
        m
      ],
      ft: h
    };
  }
  function parse_TxO(i, u, d) {
    var f = i.l, p = "";
    try {
      i.l += 4;
      var m = (d.lastobj || {
        cmo: [
          0,
          0
        ]
      }).cmo[1], h;
      [
        0,
        5,
        7,
        11,
        12,
        14
      ].indexOf(m) == -1 ? i.l += 6 : h = parse_ControlInfo(i, 6, d);
      var g = i.read_shift(2);
      i.read_shift(2), parseuint16(i, 2);
      var v = i.read_shift(2);
      i.l += v;
      for (var A = 1; A < i.lens.length - 1; ++A) {
        if (i.l - f != i.lens[A]) throw new Error("TxO: bad continue record");
        var b = i[i.l], E = parse_XLUnicodeStringNoCch(i, i.lens[A + 1] - i.lens[A] - 1);
        if (p += E, p.length >= (b ? g : 2 * g)) break;
      }
      if (p.length !== g && p.length !== g * 2) throw new Error("cchText: " + g + " != " + p.length);
      return i.l = f + u, {
        t: p
      };
    } catch {
      return i.l = f + u, {
        t: p
      };
    }
  }
  function parse_HLink(i, u) {
    var d = parse_Ref8U(i);
    i.l += 16;
    var f = parse_Hyperlink(i, u - 24);
    return [
      d,
      f
    ];
  }
  function write_HLink(i) {
    var u = new_buf(24), d = decode_cell(i[0]);
    u.write_shift(2, d.r), u.write_shift(2, d.r), u.write_shift(2, d.c), u.write_shift(2, d.c);
    for (var f = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), p = 0; p < 16; ++p) u.write_shift(1, parseInt(f[p], 16));
    return bconcat([
      u,
      write_Hyperlink(i[1])
    ]);
  }
  function parse_HLinkTooltip(i, u) {
    i.read_shift(2);
    var d = parse_Ref8U(i), f = i.read_shift((u - 10) / 2, "dbcs-cont");
    return f = f.replace(chr0, ""), [
      d,
      f
    ];
  }
  function write_HLinkTooltip(i) {
    var u = i[1].Tooltip, d = new_buf(10 + 2 * (u.length + 1));
    d.write_shift(2, 2048);
    var f = decode_cell(i[0]);
    d.write_shift(2, f.r), d.write_shift(2, f.r), d.write_shift(2, f.c), d.write_shift(2, f.c);
    for (var p = 0; p < u.length; ++p) d.write_shift(2, u.charCodeAt(p));
    return d.write_shift(2, 0), d;
  }
  function parse_Country(i) {
    var u = [
      0,
      0
    ], d;
    return d = i.read_shift(2), u[0] = CountryEnum[d] || d, d = i.read_shift(2), u[1] = CountryEnum[d] || d, u;
  }
  function write_Country(i) {
    return i || (i = new_buf(4)), i.write_shift(2, 1), i.write_shift(2, 1), i;
  }
  function parse_ClrtClient(i) {
    for (var u = i.read_shift(2), d = []; u-- > 0; ) d.push(parse_LongRGB(i));
    return d;
  }
  function parse_Palette(i) {
    for (var u = i.read_shift(2), d = []; u-- > 0; ) d.push(parse_LongRGB(i));
    return d;
  }
  function parse_XFCRC(i) {
    i.l += 2;
    var u = {
      cxfs: 0,
      crc: 0
    };
    return u.cxfs = i.read_shift(2), u.crc = i.read_shift(4), u;
  }
  function parse_ColInfo(i, u, d) {
    if (!d.cellStyles) return parsenoop(i, u);
    var f = d && d.biff >= 12 ? 4 : 2, p = i.read_shift(f), m = i.read_shift(f), h = i.read_shift(f), g = i.read_shift(f), v = i.read_shift(2);
    f == 2 && (i.l += 2);
    var A = {
      s: p,
      e: m,
      w: h,
      ixfe: g,
      flags: v
    };
    return (d.biff >= 5 || !d.biff) && (A.level = v >> 8 & 7), A;
  }
  function write_ColInfo(i, u) {
    var d = new_buf(12);
    d.write_shift(2, u), d.write_shift(2, u), d.write_shift(2, i.width * 256), d.write_shift(2, 0);
    var f = 0;
    return i.hidden && (f |= 1), d.write_shift(1, f), f = i.level || 0, d.write_shift(1, f), d.write_shift(2, 0), d;
  }
  function parse_Setup(i, u) {
    var d = {};
    return u < 32 || (i.l += 16, d.header = parse_Xnum(i), d.footer = parse_Xnum(i), i.l += 2), d;
  }
  function parse_ShtProps(i, u, d) {
    var f = {
      area: false
    };
    if (d.biff != 5) return i.l += u, f;
    var p = i.read_shift(1);
    return i.l += 3, p & 16 && (f.area = true), f;
  }
  function write_RRTabId(i) {
    for (var u = new_buf(2 * i), d = 0; d < i; ++d) u.write_shift(2, d + 1);
    return u;
  }
  var parse_Blank = parse_XLSCell, parse_Scl = parseuint16a, parse_String = parse_XLUnicodeString;
  function parse_ImData(i) {
    var u = i.read_shift(2), d = i.read_shift(2), f = i.read_shift(4), p = {
      fmt: u,
      env: d,
      len: f,
      data: i.slice(i.l, i.l + f)
    };
    return i.l += f, p;
  }
  function parse_BIFF2STR(i, u, d) {
    d.biffguess && d.biff == 5 && (d.biff = 2);
    var f = parse_XLSCell(i);
    ++i.l;
    var p = parse_XLUnicodeString2(i, u - 7, d);
    return f.t = "str", f.val = p, f;
  }
  function parse_BIFF2NUM(i) {
    var u = parse_XLSCell(i);
    ++i.l;
    var d = parse_Xnum(i);
    return u.t = "n", u.val = d, u;
  }
  function write_BIFF2NUM(i, u, d) {
    var f = new_buf(15);
    return write_BIFF2Cell(f, i, u), f.write_shift(8, d, "f"), f;
  }
  function parse_BIFF2INT(i) {
    var u = parse_XLSCell(i);
    ++i.l;
    var d = i.read_shift(2);
    return u.t = "n", u.val = d, u;
  }
  function write_BIFF2INT(i, u, d) {
    var f = new_buf(9);
    return write_BIFF2Cell(f, i, u), f.write_shift(2, d), f;
  }
  function parse_BIFF2STRING(i) {
    var u = i.read_shift(1);
    return u === 0 ? (i.l++, "") : i.read_shift(u, "sbcs-cont");
  }
  function parse_BIFF2FONTXTRA(i, u) {
    i.l += 6, i.l += 2, i.l += 1, i.l += 3, i.l += 1, i.l += u - 13;
  }
  function parse_RString(i, u, d) {
    var f = i.l + u, p = parse_XLSCell(i), m = i.read_shift(2), h = parse_XLUnicodeStringNoCch(i, m, d);
    return i.l = f, p.t = "str", p.val = h, p;
  }
  var DBF_SUPPORTED_VERSIONS = [
    2,
    3,
    48,
    49,
    131,
    139,
    140,
    245
  ], DBF = (function() {
    var i = {
      1: 437,
      2: 850,
      3: 1252,
      4: 1e4,
      100: 852,
      101: 866,
      102: 865,
      103: 861,
      104: 895,
      105: 620,
      106: 737,
      107: 857,
      120: 950,
      121: 949,
      122: 936,
      123: 932,
      124: 874,
      125: 1255,
      126: 1256,
      150: 10007,
      151: 10029,
      152: 10006,
      200: 1250,
      201: 1251,
      202: 1254,
      203: 1253,
      0: 20127,
      8: 865,
      9: 437,
      10: 850,
      11: 437,
      13: 437,
      14: 850,
      15: 437,
      16: 850,
      17: 437,
      18: 850,
      19: 932,
      20: 850,
      21: 437,
      22: 850,
      23: 865,
      24: 437,
      25: 437,
      26: 850,
      27: 437,
      28: 863,
      29: 850,
      31: 852,
      34: 852,
      35: 852,
      36: 860,
      37: 850,
      38: 866,
      55: 850,
      64: 852,
      77: 936,
      78: 949,
      79: 950,
      80: 874,
      87: 1252,
      88: 1252,
      89: 1252,
      108: 863,
      134: 737,
      135: 852,
      136: 857,
      204: 1257,
      255: 16969
    }, u = evert({
      1: 437,
      2: 850,
      3: 1252,
      4: 1e4,
      100: 852,
      101: 866,
      102: 865,
      103: 861,
      104: 895,
      105: 620,
      106: 737,
      107: 857,
      120: 950,
      121: 949,
      122: 936,
      123: 932,
      124: 874,
      125: 1255,
      126: 1256,
      150: 10007,
      151: 10029,
      152: 10006,
      200: 1250,
      201: 1251,
      202: 1254,
      203: 1253,
      0: 20127
    });
    function d(g, v) {
      var A = [], b = new_raw_buf(1);
      switch (v.type) {
        case "base64":
          b = s2a(Base64_decode(g));
          break;
        case "binary":
          b = s2a(g);
          break;
        case "buffer":
        case "array":
          b = g;
          break;
      }
      prep_blob(b, 0);
      var E = b.read_shift(1), j = !!(E & 136), w = false, S = false;
      switch (E) {
        case 2:
          break;
        case 3:
          break;
        case 48:
          w = true, j = true;
          break;
        case 49:
          w = true, j = true;
          break;
        case 131:
          break;
        case 139:
          break;
        case 140:
          S = true;
          break;
        case 245:
          break;
        default:
          throw new Error("DBF Unsupported Version: " + E.toString(16));
      }
      var C = 0, _ = 521;
      E == 2 && (C = b.read_shift(2)), b.l += 3, E != 2 && (C = b.read_shift(4)), C > 1048576 && (C = 1e6), E != 2 && (_ = b.read_shift(2));
      var R = b.read_shift(2), D = v.codepage || 1252;
      E != 2 && (b.l += 16, b.read_shift(1), b[b.l] !== 0 && (D = i[b[b.l]]), b.l += 1, b.l += 2), S && (b.l += 36);
      for (var T = [], O = {}, M = Math.min(b.length, E == 2 ? 521 : _ - 10 - (w ? 264 : 0)), H = S ? 32 : 11; b.l < M && b[b.l] != 13; ) switch (O = {}, O.name = $cptable.utils.decode(D, b.slice(b.l, b.l + H)).replace(/[\u0000\r\n].*$/g, ""), b.l += H, O.type = String.fromCharCode(b.read_shift(1)), E != 2 && !S && (O.offset = b.read_shift(4)), O.len = b.read_shift(1), E == 2 && (O.offset = b.read_shift(2)), O.dec = b.read_shift(1), O.name.length && T.push(O), E != 2 && (b.l += S ? 13 : 14), O.type) {
        case "B":
          (!w || O.len != 8) && v.WTF && console.log("Skipping " + O.name + ":" + O.type);
          break;
        case "G":
        case "P":
          v.WTF && console.log("Skipping " + O.name + ":" + O.type);
          break;
        case "+":
        case "0":
        case "@":
        case "C":
        case "D":
        case "F":
        case "I":
        case "L":
        case "M":
        case "N":
        case "O":
        case "T":
        case "Y":
          break;
        default:
          throw new Error("Unknown Field Type: " + O.type);
      }
      if (b[b.l] !== 13 && (b.l = _ - 1), b.read_shift(1) !== 13) throw new Error("DBF Terminator not found " + b.l + " " + b[b.l]);
      b.l = _;
      var Y = 0, ee = 0;
      for (A[0] = [], ee = 0; ee != T.length; ++ee) A[0][ee] = T[ee].name;
      for (; C-- > 0; ) {
        if (b[b.l] === 42) {
          b.l += R;
          continue;
        }
        for (++b.l, A[++Y] = [], ee = 0, ee = 0; ee != T.length; ++ee) {
          var ne = b.slice(b.l, b.l + T[ee].len);
          b.l += T[ee].len, prep_blob(ne, 0);
          var ie = $cptable.utils.decode(D, ne);
          switch (T[ee].type) {
            case "C":
              ie.trim().length && (A[Y][ee] = ie.replace(/\s+$/, ""));
              break;
            case "D":
              ie.length === 8 ? A[Y][ee] = new Date(+ie.slice(0, 4), +ie.slice(4, 6) - 1, +ie.slice(6, 8)) : A[Y][ee] = ie;
              break;
            case "F":
              A[Y][ee] = parseFloat(ie.trim());
              break;
            case "+":
            case "I":
              A[Y][ee] = S ? ne.read_shift(-4, "i") ^ 2147483648 : ne.read_shift(4, "i");
              break;
            case "L":
              switch (ie.trim().toUpperCase()) {
                case "Y":
                case "T":
                  A[Y][ee] = true;
                  break;
                case "N":
                case "F":
                  A[Y][ee] = false;
                  break;
                case "":
                case "?":
                  break;
                default:
                  throw new Error("DBF Unrecognized L:|" + ie + "|");
              }
              break;
            case "M":
              if (!j) throw new Error("DBF Unexpected MEMO for type " + E.toString(16));
              A[Y][ee] = "##MEMO##" + (S ? parseInt(ie.trim(), 10) : ne.read_shift(4));
              break;
            case "N":
              ie = ie.replace(/\u0000/g, "").trim(), ie && ie != "." && (A[Y][ee] = +ie || 0);
              break;
            case "@":
              A[Y][ee] = new Date(ne.read_shift(-8, "f") - 621356832e5);
              break;
            case "T":
              A[Y][ee] = new Date((ne.read_shift(4) - 2440588) * 864e5 + ne.read_shift(4));
              break;
            case "Y":
              A[Y][ee] = ne.read_shift(4, "i") / 1e4 + ne.read_shift(4, "i") / 1e4 * Math.pow(2, 32);
              break;
            case "O":
              A[Y][ee] = -ne.read_shift(-8, "f");
              break;
            case "B":
              if (w && T[ee].len == 8) {
                A[Y][ee] = ne.read_shift(8, "f");
                break;
              }
            case "G":
            case "P":
              ne.l += T[ee].len;
              break;
            case "0":
              if (T[ee].name === "_NullFlags") break;
            default:
              throw new Error("DBF Unsupported data type " + T[ee].type);
          }
        }
      }
      if (E != 2 && b.l < b.length && b[b.l++] != 26) throw new Error("DBF EOF Marker missing " + (b.l - 1) + " of " + b.length + " " + b[b.l - 1].toString(16));
      return v && v.sheetRows && (A = A.slice(0, v.sheetRows)), v.DBF = T, A;
    }
    function f(g, v) {
      var A = v || {};
      A.dateNF || (A.dateNF = "yyyymmdd");
      var b = aoa_to_sheet(d(g, A), A);
      return b["!cols"] = A.DBF.map(function(E) {
        return {
          wch: E.len,
          DBF: E
        };
      }), delete A.DBF, b;
    }
    function p(g, v) {
      try {
        return sheet_to_workbook(f(g, v), v);
      } catch (A) {
        if (v && v.WTF) throw A;
      }
      return {
        SheetNames: [],
        Sheets: {}
      };
    }
    var m = {
      B: 8,
      C: 250,
      L: 1,
      D: 8,
      "?": 0,
      "": 0
    };
    function h(g, v) {
      var A = v || {};
      if (+A.codepage >= 0 && set_cp(+A.codepage), A.type == "string") throw new Error("Cannot write DBF to JS string");
      var b = buf_array(), E = sheet_to_json(g, {
        header: 1,
        raw: true,
        cellDates: true
      }), j = E[0], w = E.slice(1), S = g["!cols"] || [], C = 0, _ = 0, R = 0, D = 1;
      for (C = 0; C < j.length; ++C) {
        if (((S[C] || {}).DBF || {}).name) {
          j[C] = S[C].DBF.name, ++R;
          continue;
        }
        if (j[C] != null) {
          if (++R, typeof j[C] == "number" && (j[C] = j[C].toString(10)), typeof j[C] != "string") throw new Error("DBF Invalid column name " + j[C] + " |" + typeof j[C] + "|");
          if (j.indexOf(j[C]) !== C) {
            for (_ = 0; _ < 1024; ++_) if (j.indexOf(j[C] + "_" + _) == -1) {
              j[C] += "_" + _;
              break;
            }
          }
        }
      }
      var T = safe_decode_range(g["!ref"]), O = [], M = [], H = [];
      for (C = 0; C <= T.e.c - T.s.c; ++C) {
        var Y = "", ee = "", ne = 0, ie = [];
        for (_ = 0; _ < w.length; ++_) w[_][C] != null && ie.push(w[_][C]);
        if (ie.length == 0 || j[C] == null) {
          O[C] = "?";
          continue;
        }
        for (_ = 0; _ < ie.length; ++_) {
          switch (typeof ie[_]) {
            case "number":
              ee = "B";
              break;
            case "string":
              ee = "C";
              break;
            case "boolean":
              ee = "L";
              break;
            case "object":
              ee = ie[_] instanceof Date ? "D" : "C";
              break;
            default:
              ee = "C";
          }
          ne = Math.max(ne, String(ie[_]).length), Y = Y && Y != ee ? "C" : ee;
        }
        ne > 250 && (ne = 250), ee = ((S[C] || {}).DBF || {}).type, ee == "C" && S[C].DBF.len > ne && (ne = S[C].DBF.len), Y == "B" && ee == "N" && (Y = "N", H[C] = S[C].DBF.dec, ne = S[C].DBF.len), M[C] = Y == "C" || ee == "N" ? ne : m[Y] || 0, D += M[C], O[C] = Y;
      }
      var se = b.next(32);
      for (se.write_shift(4, 318902576), se.write_shift(4, w.length), se.write_shift(2, 296 + 32 * R), se.write_shift(2, D), C = 0; C < 4; ++C) se.write_shift(4, 0);
      for (se.write_shift(4, 0 | (+u[current_ansi] || 3) << 8), C = 0, _ = 0; C < j.length; ++C) if (j[C] != null) {
        var fe = b.next(32), de = (j[C].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
        fe.write_shift(1, de, "sbcs"), fe.write_shift(1, O[C] == "?" ? "C" : O[C], "sbcs"), fe.write_shift(4, _), fe.write_shift(1, M[C] || m[O[C]] || 0), fe.write_shift(1, H[C] || 0), fe.write_shift(1, 2), fe.write_shift(4, 0), fe.write_shift(1, 0), fe.write_shift(4, 0), fe.write_shift(4, 0), _ += M[C] || m[O[C]] || 0;
      }
      var he = b.next(264);
      for (he.write_shift(4, 13), C = 0; C < 65; ++C) he.write_shift(4, 0);
      for (C = 0; C < w.length; ++C) {
        var Ae = b.next(D);
        for (Ae.write_shift(1, 0), _ = 0; _ < j.length; ++_) if (j[_] != null) switch (O[_]) {
          case "L":
            Ae.write_shift(1, w[C][_] == null ? 63 : w[C][_] ? 84 : 70);
            break;
          case "B":
            Ae.write_shift(8, w[C][_] || 0, "f");
            break;
          case "N":
            var ce = "0";
            for (typeof w[C][_] == "number" && (ce = w[C][_].toFixed(H[_] || 0)), R = 0; R < M[_] - ce.length; ++R) Ae.write_shift(1, 32);
            Ae.write_shift(1, ce, "sbcs");
            break;
          case "D":
            w[C][_] ? (Ae.write_shift(4, ("0000" + w[C][_].getFullYear()).slice(-4), "sbcs"), Ae.write_shift(2, ("00" + (w[C][_].getMonth() + 1)).slice(-2), "sbcs"), Ae.write_shift(2, ("00" + w[C][_].getDate()).slice(-2), "sbcs")) : Ae.write_shift(8, "00000000", "sbcs");
            break;
          case "C":
            var oe = String(w[C][_] != null ? w[C][_] : "").slice(0, M[_]);
            for (Ae.write_shift(1, oe, "sbcs"), R = 0; R < M[_] - oe.length; ++R) Ae.write_shift(1, 32);
            break;
        }
      }
      return b.next(1).write_shift(1, 26), b.end();
    }
    return {
      to_workbook: p,
      to_sheet: f,
      from_sheet: h
    };
  })(), SYLK = (function() {
    var i = {
      AA: "\xC0",
      BA: "\xC1",
      CA: "\xC2",
      DA: 195,
      HA: "\xC4",
      JA: 197,
      AE: "\xC8",
      BE: "\xC9",
      CE: "\xCA",
      HE: "\xCB",
      AI: "\xCC",
      BI: "\xCD",
      CI: "\xCE",
      HI: "\xCF",
      AO: "\xD2",
      BO: "\xD3",
      CO: "\xD4",
      DO: 213,
      HO: "\xD6",
      AU: "\xD9",
      BU: "\xDA",
      CU: "\xDB",
      HU: "\xDC",
      Aa: "\xE0",
      Ba: "\xE1",
      Ca: "\xE2",
      Da: 227,
      Ha: "\xE4",
      Ja: 229,
      Ae: "\xE8",
      Be: "\xE9",
      Ce: "\xEA",
      He: "\xEB",
      Ai: "\xEC",
      Bi: "\xED",
      Ci: "\xEE",
      Hi: "\xEF",
      Ao: "\xF2",
      Bo: "\xF3",
      Co: "\xF4",
      Do: 245,
      Ho: "\xF6",
      Au: "\xF9",
      Bu: "\xFA",
      Cu: "\xFB",
      Hu: "\xFC",
      KC: "\xC7",
      Kc: "\xE7",
      q: "\xE6",
      z: "\u0153",
      a: "\xC6",
      j: "\u0152",
      DN: 209,
      Dn: 241,
      Hy: 255,
      S: 169,
      c: 170,
      R: 174,
      "B ": 180,
      0: 176,
      1: 177,
      2: 178,
      3: 179,
      5: 181,
      6: 182,
      7: 183,
      Q: 185,
      k: 186,
      b: 208,
      i: 216,
      l: 222,
      s: 240,
      y: 248,
      "!": 161,
      '"': 162,
      "#": 163,
      "(": 164,
      "%": 165,
      "'": 167,
      "H ": 168,
      "+": 171,
      ";": 187,
      "<": 188,
      "=": 189,
      ">": 190,
      "?": 191,
      "{": 223
    }, u = new RegExp("\x1BN(" + keys$1(i).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm"), d = function(j, w) {
      var S = i[w];
      return typeof S == "number" ? _getansi(S) : S;
    }, f = function(j, w, S) {
      var C = w.charCodeAt(0) - 32 << 4 | S.charCodeAt(0) - 48;
      return C == 59 ? j : _getansi(C);
    };
    i["|"] = 254;
    function p(j, w) {
      switch (w.type) {
        case "base64":
          return m(Base64_decode(j), w);
        case "binary":
          return m(j, w);
        case "buffer":
          return m(has_buf && Buffer.isBuffer(j) ? j.toString("binary") : a2s(j), w);
        case "array":
          return m(cc2str(j), w);
      }
      throw new Error("Unrecognized type " + w.type);
    }
    function m(j, w) {
      var S = j.split(/[\n\r]+/), C = -1, _ = -1, R = 0, D = 0, T = [], O = [], M = null, H = {}, Y = [], ee = [], ne = [], ie = 0, se;
      for (+w.codepage >= 0 && set_cp(+w.codepage); R !== S.length; ++R) {
        ie = 0;
        var fe = S[R].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, f).replace(u, d), de = fe.replace(/;;/g, "\0").split(";").map(function(_e) {
          return _e.replace(/\u0000/g, ";");
        }), he = de[0], Ae;
        if (fe.length > 0) switch (he) {
          case "ID":
            break;
          case "E":
            break;
          case "B":
            break;
          case "O":
            break;
          case "W":
            break;
          case "P":
            de[1].charAt(0) == "P" && O.push(fe.slice(3).replace(/;;/g, ";"));
            break;
          case "C":
            var ce = false, oe = false, pe = false, ue = false, le = -1, ve = -1;
            for (D = 1; D < de.length; ++D) switch (de[D].charAt(0)) {
              case "A":
                break;
              case "X":
                _ = parseInt(de[D].slice(1)) - 1, oe = true;
                break;
              case "Y":
                for (C = parseInt(de[D].slice(1)) - 1, oe || (_ = 0), se = T.length; se <= C; ++se) T[se] = [];
                break;
              case "K":
                Ae = de[D].slice(1), Ae.charAt(0) === '"' ? Ae = Ae.slice(1, Ae.length - 1) : Ae === "TRUE" ? Ae = true : Ae === "FALSE" ? Ae = false : isNaN(fuzzynum(Ae)) ? isNaN(fuzzydate(Ae).getDate()) || (Ae = parseDate(Ae)) : (Ae = fuzzynum(Ae), M !== null && fmt_is_date(M) && (Ae = numdate(Ae))), ce = true;
                break;
              case "E":
                ue = true;
                var ge = rc_to_a1(de[D].slice(1), {
                  r: C,
                  c: _
                });
                T[C][_] = [
                  T[C][_],
                  ge
                ];
                break;
              case "S":
                pe = true, T[C][_] = [
                  T[C][_],
                  "S5S"
                ];
                break;
              case "G":
                break;
              case "R":
                le = parseInt(de[D].slice(1)) - 1;
                break;
              case "C":
                ve = parseInt(de[D].slice(1)) - 1;
                break;
              default:
                if (w && w.WTF) throw new Error("SYLK bad record " + fe);
            }
            if (ce && (T[C][_] && T[C][_].length == 2 ? T[C][_][0] = Ae : T[C][_] = Ae, M = null), pe) {
              if (ue) throw new Error("SYLK shared formula cannot have own formula");
              var be = le > -1 && T[le][ve];
              if (!be || !be[1]) throw new Error("SYLK shared formula cannot find base");
              T[C][_][1] = shift_formula_str(be[1], {
                r: C - le,
                c: _ - ve
              });
            }
            break;
          case "F":
            var Ee = 0;
            for (D = 1; D < de.length; ++D) switch (de[D].charAt(0)) {
              case "X":
                _ = parseInt(de[D].slice(1)) - 1, ++Ee;
                break;
              case "Y":
                for (C = parseInt(de[D].slice(1)) - 1, se = T.length; se <= C; ++se) T[se] = [];
                break;
              case "M":
                ie = parseInt(de[D].slice(1)) / 20;
                break;
              case "F":
                break;
              case "G":
                break;
              case "P":
                M = O[parseInt(de[D].slice(1))];
                break;
              case "S":
                break;
              case "D":
                break;
              case "N":
                break;
              case "W":
                for (ne = de[D].slice(1).split(" "), se = parseInt(ne[0], 10); se <= parseInt(ne[1], 10); ++se) ie = parseInt(ne[2], 10), ee[se - 1] = ie === 0 ? {
                  hidden: true
                } : {
                  wch: ie
                }, process_col(ee[se - 1]);
                break;
              case "C":
                _ = parseInt(de[D].slice(1)) - 1, ee[_] || (ee[_] = {});
                break;
              case "R":
                C = parseInt(de[D].slice(1)) - 1, Y[C] || (Y[C] = {}), ie > 0 ? (Y[C].hpt = ie, Y[C].hpx = pt2px(ie)) : ie === 0 && (Y[C].hidden = true);
                break;
              default:
                if (w && w.WTF) throw new Error("SYLK bad record " + fe);
            }
            Ee < 1 && (M = null);
            break;
          default:
            if (w && w.WTF) throw new Error("SYLK bad record " + fe);
        }
      }
      return Y.length > 0 && (H["!rows"] = Y), ee.length > 0 && (H["!cols"] = ee), w && w.sheetRows && (T = T.slice(0, w.sheetRows)), [
        T,
        H
      ];
    }
    function h(j, w) {
      var S = p(j, w), C = S[0], _ = S[1], R = aoa_to_sheet(C, w);
      return keys$1(_).forEach(function(D) {
        R[D] = _[D];
      }), R;
    }
    function g(j, w) {
      return sheet_to_workbook(h(j, w), w);
    }
    function v(j, w, S, C) {
      var _ = "C;Y" + (S + 1) + ";X" + (C + 1) + ";K";
      switch (j.t) {
        case "n":
          _ += j.v || 0, j.f && !j.F && (_ += ";E" + a1_to_rc(j.f, {
            r: S,
            c: C
          }));
          break;
        case "b":
          _ += j.v ? "TRUE" : "FALSE";
          break;
        case "e":
          _ += j.w || j.v;
          break;
        case "d":
          _ += '"' + (j.w || j.v) + '"';
          break;
        case "s":
          _ += '"' + j.v.replace(/"/g, "").replace(/;/g, ";;") + '"';
          break;
      }
      return _;
    }
    function A(j, w) {
      w.forEach(function(S, C) {
        var _ = "F;W" + (C + 1) + " " + (C + 1) + " ";
        S.hidden ? _ += "0" : (typeof S.width == "number" && !S.wpx && (S.wpx = width2px(S.width)), typeof S.wpx == "number" && !S.wch && (S.wch = px2char(S.wpx)), typeof S.wch == "number" && (_ += Math.round(S.wch))), _.charAt(_.length - 1) != " " && j.push(_);
      });
    }
    function b(j, w) {
      w.forEach(function(S, C) {
        var _ = "F;";
        S.hidden ? _ += "M0;" : S.hpt ? _ += "M" + 20 * S.hpt + ";" : S.hpx && (_ += "M" + 20 * px2pt(S.hpx) + ";"), _.length > 2 && j.push(_ + "R" + (C + 1));
      });
    }
    function E(j, w) {
      var S = [
        "ID;PWXL;N;E"
      ], C = [], _ = safe_decode_range(j["!ref"]), R, D = Array.isArray(j), T = `\r
`;
      S.push("P;PGeneral"), S.push("F;P0;DG0G8;M255"), j["!cols"] && A(S, j["!cols"]), j["!rows"] && b(S, j["!rows"]), S.push("B;Y" + (_.e.r - _.s.r + 1) + ";X" + (_.e.c - _.s.c + 1) + ";D" + [
        _.s.c,
        _.s.r,
        _.e.c,
        _.e.r
      ].join(" "));
      for (var O = _.s.r; O <= _.e.r; ++O) for (var M = _.s.c; M <= _.e.c; ++M) {
        var H = encode_cell({
          r: O,
          c: M
        });
        R = D ? (j[O] || [])[M] : j[H], !(!R || R.v == null && (!R.f || R.F)) && C.push(v(R, j, O, M));
      }
      return S.join(T) + T + C.join(T) + T + "E" + T;
    }
    return {
      to_workbook: g,
      to_sheet: h,
      from_sheet: E
    };
  })(), DIF = /* @__PURE__ */ (function() {
    function i(m, h) {
      switch (h.type) {
        case "base64":
          return u(Base64_decode(m), h);
        case "binary":
          return u(m, h);
        case "buffer":
          return u(has_buf && Buffer.isBuffer(m) ? m.toString("binary") : a2s(m), h);
        case "array":
          return u(cc2str(m), h);
      }
      throw new Error("Unrecognized type " + h.type);
    }
    function u(m, h) {
      for (var g = m.split(`
`), v = -1, A = -1, b = 0, E = []; b !== g.length; ++b) {
        if (g[b].trim() === "BOT") {
          E[++v] = [], A = 0;
          continue;
        }
        if (!(v < 0)) {
          var j = g[b].trim().split(","), w = j[0], S = j[1];
          ++b;
          for (var C = g[b] || ""; (C.match(/["]/g) || []).length & 1 && b < g.length - 1; ) C += `
` + g[++b];
          switch (C = C.trim(), +w) {
            case -1:
              if (C === "BOT") {
                E[++v] = [], A = 0;
                continue;
              } else if (C !== "EOD") throw new Error("Unrecognized DIF special command " + C);
              break;
            case 0:
              C === "TRUE" ? E[v][A] = true : C === "FALSE" ? E[v][A] = false : isNaN(fuzzynum(S)) ? isNaN(fuzzydate(S).getDate()) ? E[v][A] = S : E[v][A] = parseDate(S) : E[v][A] = fuzzynum(S), ++A;
              break;
            case 1:
              C = C.slice(1, C.length - 1), C = C.replace(/""/g, '"'), C && C.match(/^=".*"$/) && (C = C.slice(2, -1)), E[v][A++] = C !== "" ? C : null;
              break;
          }
          if (C === "EOD") break;
        }
      }
      return h && h.sheetRows && (E = E.slice(0, h.sheetRows)), E;
    }
    function d(m, h) {
      return aoa_to_sheet(i(m, h), h);
    }
    function f(m, h) {
      return sheet_to_workbook(d(m, h), h);
    }
    var p = /* @__PURE__ */ (function() {
      var m = function(v, A, b, E, j) {
        v.push(A), v.push(b + "," + E), v.push('"' + j.replace(/"/g, '""') + '"');
      }, h = function(v, A, b, E) {
        v.push(A + "," + b), v.push(A == 1 ? '"' + E.replace(/"/g, '""') + '"' : E);
      };
      return function(v) {
        var A = [], b = safe_decode_range(v["!ref"]), E, j = Array.isArray(v);
        m(A, "TABLE", 0, 1, "sheetjs"), m(A, "VECTORS", 0, b.e.r - b.s.r + 1, ""), m(A, "TUPLES", 0, b.e.c - b.s.c + 1, ""), m(A, "DATA", 0, 0, "");
        for (var w = b.s.r; w <= b.e.r; ++w) {
          h(A, -1, 0, "BOT");
          for (var S = b.s.c; S <= b.e.c; ++S) {
            var C = encode_cell({
              r: w,
              c: S
            });
            if (E = j ? (v[w] || [])[S] : v[C], !E) {
              h(A, 1, 0, "");
              continue;
            }
            switch (E.t) {
              case "n":
                var _ = E.w;
                !_ && E.v != null && (_ = E.v), _ == null ? E.f && !E.F ? h(A, 1, 0, "=" + E.f) : h(A, 1, 0, "") : h(A, 0, _, "V");
                break;
              case "b":
                h(A, 0, E.v ? 1 : 0, E.v ? "TRUE" : "FALSE");
                break;
              case "s":
                h(A, 1, 0, isNaN(E.v) ? E.v : '="' + E.v + '"');
                break;
              case "d":
                E.w || (E.w = SSF_format(E.z || table_fmt[14], datenum(parseDate(E.v)))), h(A, 0, E.w, "V");
                break;
              default:
                h(A, 1, 0, "");
            }
          }
        }
        h(A, -1, 0, "EOD");
        var R = `\r
`, D = A.join(R);
        return D;
      };
    })();
    return {
      to_workbook: f,
      to_sheet: d,
      from_sheet: p
    };
  })(), ETH = (function() {
    function i(E) {
      return E.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, `
`);
    }
    function u(E) {
      return E.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
    }
    function d(E, j) {
      for (var w = E.split(`
`), S = -1, C = -1, _ = 0, R = []; _ !== w.length; ++_) {
        var D = w[_].trim().split(":");
        if (D[0] === "cell") {
          var T = decode_cell(D[1]);
          if (R.length <= T.r) for (S = R.length; S <= T.r; ++S) R[S] || (R[S] = []);
          switch (S = T.r, C = T.c, D[2]) {
            case "t":
              R[S][C] = i(D[3]);
              break;
            case "v":
              R[S][C] = +D[3];
              break;
            case "vtf":
              var O = D[D.length - 1];
            case "vtc":
              switch (D[3]) {
                case "nl":
                  R[S][C] = !!+D[4];
                  break;
                default:
                  R[S][C] = +D[4];
                  break;
              }
              D[2] == "vtf" && (R[S][C] = [
                R[S][C],
                O
              ]);
          }
        }
      }
      return j && j.sheetRows && (R = R.slice(0, j.sheetRows)), R;
    }
    function f(E, j) {
      return aoa_to_sheet(d(E, j), j);
    }
    function p(E, j) {
      return sheet_to_workbook(f(E, j), j);
    }
    var m = [
      "socialcalc:version:1.5",
      "MIME-Version: 1.0",
      "Content-Type: multipart/mixed; boundary=SocialCalcSpreadsheetControlSave"
    ].join(`
`), h = [
      "--SocialCalcSpreadsheetControlSave",
      "Content-type: text/plain; charset=UTF-8"
    ].join(`
`) + `
`, g = [
      "# SocialCalc Spreadsheet Control Save",
      "part:sheet"
    ].join(`
`), v = "--SocialCalcSpreadsheetControlSave--";
    function A(E) {
      if (!E || !E["!ref"]) return "";
      for (var j = [], w = [], S, C = "", _ = decode_range(E["!ref"]), R = Array.isArray(E), D = _.s.r; D <= _.e.r; ++D) for (var T = _.s.c; T <= _.e.c; ++T) if (C = encode_cell({
        r: D,
        c: T
      }), S = R ? (E[D] || [])[T] : E[C], !(!S || S.v == null || S.t === "z")) {
        switch (w = [
          "cell",
          C,
          "t"
        ], S.t) {
          case "s":
          case "str":
            w.push(u(S.v));
            break;
          case "n":
            S.f ? (w[2] = "vtf", w[3] = "n", w[4] = S.v, w[5] = u(S.f)) : (w[2] = "v", w[3] = S.v);
            break;
          case "b":
            w[2] = "vt" + (S.f ? "f" : "c"), w[3] = "nl", w[4] = S.v ? "1" : "0", w[5] = u(S.f || (S.v ? "TRUE" : "FALSE"));
            break;
          case "d":
            var O = datenum(parseDate(S.v));
            w[2] = "vtc", w[3] = "nd", w[4] = "" + O, w[5] = S.w || SSF_format(S.z || table_fmt[14], O);
            break;
          case "e":
            continue;
        }
        j.push(w.join(":"));
      }
      return j.push("sheet:c:" + (_.e.c - _.s.c + 1) + ":r:" + (_.e.r - _.s.r + 1) + ":tvf:1"), j.push("valueformat:1:text-wiki"), j.join(`
`);
    }
    function b(E) {
      return [
        m,
        h,
        g,
        h,
        A(E),
        v
      ].join(`
`);
    }
    return {
      to_workbook: p,
      to_sheet: f,
      from_sheet: b
    };
  })(), PRN = /* @__PURE__ */ (function() {
    function i(b, E, j, w, S) {
      S.raw ? E[j][w] = b : b === "" || (b === "TRUE" ? E[j][w] = true : b === "FALSE" ? E[j][w] = false : isNaN(fuzzynum(b)) ? isNaN(fuzzydate(b).getDate()) ? E[j][w] = b : E[j][w] = parseDate(b) : E[j][w] = fuzzynum(b));
    }
    function u(b, E) {
      var j = E || {}, w = [];
      if (!b || b.length === 0) return w;
      for (var S = b.split(/[\r\n]/), C = S.length - 1; C >= 0 && S[C].length === 0; ) --C;
      for (var _ = 10, R = 0, D = 0; D <= C; ++D) R = S[D].indexOf(" "), R == -1 ? R = S[D].length : R++, _ = Math.max(_, R);
      for (D = 0; D <= C; ++D) {
        w[D] = [];
        var T = 0;
        for (i(S[D].slice(0, _).trim(), w, D, T, j), T = 1; T <= (S[D].length - _) / 10 + 1; ++T) i(S[D].slice(_ + (T - 1) * 10, _ + T * 10).trim(), w, D, T, j);
      }
      return j.sheetRows && (w = w.slice(0, j.sheetRows)), w;
    }
    var d = {
      44: ",",
      9: "	",
      59: ";",
      124: "|"
    }, f = {
      44: 3,
      9: 2,
      59: 1,
      124: 0
    };
    function p(b) {
      for (var E = {}, j = false, w = 0, S = 0; w < b.length; ++w) (S = b.charCodeAt(w)) == 34 ? j = !j : !j && S in d && (E[S] = (E[S] || 0) + 1);
      S = [];
      for (w in E) Object.prototype.hasOwnProperty.call(E, w) && S.push([
        E[w],
        w
      ]);
      if (!S.length) {
        E = f;
        for (w in E) Object.prototype.hasOwnProperty.call(E, w) && S.push([
          E[w],
          w
        ]);
      }
      return S.sort(function(C, _) {
        return C[0] - _[0] || f[C[1]] - f[_[1]];
      }), d[S.pop()[1]] || 44;
    }
    function m(b, E) {
      var j = E || {}, w = "", S = j.dense ? [] : {}, C = {
        s: {
          c: 0,
          r: 0
        },
        e: {
          c: 0,
          r: 0
        }
      };
      b.slice(0, 4) == "sep=" ? b.charCodeAt(5) == 13 && b.charCodeAt(6) == 10 ? (w = b.charAt(4), b = b.slice(7)) : b.charCodeAt(5) == 13 || b.charCodeAt(5) == 10 ? (w = b.charAt(4), b = b.slice(6)) : w = p(b.slice(0, 1024)) : j && j.FS ? w = j.FS : w = p(b.slice(0, 1024));
      var _ = 0, R = 0, D = 0, T = 0, O = 0, M = w.charCodeAt(0), H = false, Y = 0, ee = b.charCodeAt(0);
      b = b.replace(/\r\n/mg, `
`);
      var ne = j.dateNF != null ? dateNF_regex(j.dateNF) : null;
      function ie() {
        var se = b.slice(T, O), fe = {};
        if (se.charAt(0) == '"' && se.charAt(se.length - 1) == '"' && (se = se.slice(1, -1).replace(/""/g, '"')), se.length === 0) fe.t = "z";
        else if (j.raw) fe.t = "s", fe.v = se;
        else if (se.trim().length === 0) fe.t = "s", fe.v = se;
        else if (se.charCodeAt(0) == 61) se.charCodeAt(1) == 34 && se.charCodeAt(se.length - 1) == 34 ? (fe.t = "s", fe.v = se.slice(2, -1).replace(/""/g, '"')) : fuzzyfmla(se) ? (fe.t = "n", fe.f = se.slice(1)) : (fe.t = "s", fe.v = se);
        else if (se == "TRUE") fe.t = "b", fe.v = true;
        else if (se == "FALSE") fe.t = "b", fe.v = false;
        else if (!isNaN(D = fuzzynum(se))) fe.t = "n", j.cellText !== false && (fe.w = se), fe.v = D;
        else if (!isNaN(fuzzydate(se).getDate()) || ne && se.match(ne)) {
          fe.z = j.dateNF || table_fmt[14];
          var de = 0;
          ne && se.match(ne) && (se = dateNF_fix(se, j.dateNF, se.match(ne) || []), de = 1), j.cellDates ? (fe.t = "d", fe.v = parseDate(se, de)) : (fe.t = "n", fe.v = datenum(parseDate(se, de))), j.cellText !== false && (fe.w = SSF_format(fe.z, fe.v instanceof Date ? datenum(fe.v) : fe.v)), j.cellNF || delete fe.z;
        } else fe.t = "s", fe.v = se;
        if (fe.t == "z" || (j.dense ? (S[_] || (S[_] = []), S[_][R] = fe) : S[encode_cell({
          c: R,
          r: _
        })] = fe), T = O + 1, ee = b.charCodeAt(T), C.e.c < R && (C.e.c = R), C.e.r < _ && (C.e.r = _), Y == M) ++R;
        else if (R = 0, ++_, j.sheetRows && j.sheetRows <= _) return true;
      }
      e: for (; O < b.length; ++O) switch (Y = b.charCodeAt(O)) {
        case 34:
          ee === 34 && (H = !H);
          break;
        case M:
        case 10:
        case 13:
          if (!H && ie()) break e;
          break;
      }
      return O - T > 0 && ie(), S["!ref"] = encode_range(C), S;
    }
    function h(b, E) {
      return !(E && E.PRN) || E.FS || b.slice(0, 4) == "sep=" || b.indexOf("	") >= 0 || b.indexOf(",") >= 0 || b.indexOf(";") >= 0 ? m(b, E) : aoa_to_sheet(u(b, E), E);
    }
    function g(b, E) {
      var j = "", w = E.type == "string" ? [
        0,
        0,
        0,
        0
      ] : firstbyte(b, E);
      switch (E.type) {
        case "base64":
          j = Base64_decode(b);
          break;
        case "binary":
          j = b;
          break;
        case "buffer":
          E.codepage == 65001 ? j = b.toString("utf8") : E.codepage && typeof $cptable < "u" || (j = has_buf && Buffer.isBuffer(b) ? b.toString("binary") : a2s(b));
          break;
        case "array":
          j = cc2str(b);
          break;
        case "string":
          j = b;
          break;
        default:
          throw new Error("Unrecognized type " + E.type);
      }
      return w[0] == 239 && w[1] == 187 && w[2] == 191 ? j = utf8read(j.slice(3)) : E.type != "string" && E.type != "buffer" && E.codepage == 65001 ? j = utf8read(j) : E.type == "binary" && typeof $cptable < "u", j.slice(0, 19) == "socialcalc:version:" ? ETH.to_sheet(E.type == "string" ? j : utf8read(j), E) : h(j, E);
    }
    function v(b, E) {
      return sheet_to_workbook(g(b, E), E);
    }
    function A(b) {
      for (var E = [], j = safe_decode_range(b["!ref"]), w, S = Array.isArray(b), C = j.s.r; C <= j.e.r; ++C) {
        for (var _ = [], R = j.s.c; R <= j.e.c; ++R) {
          var D = encode_cell({
            r: C,
            c: R
          });
          if (w = S ? (b[C] || [])[R] : b[D], !w || w.v == null) {
            _.push("          ");
            continue;
          }
          for (var T = (w.w || (format_cell(w), w.w) || "").slice(0, 10); T.length < 10; ) T += " ";
          _.push(T + (R === 0 ? " " : ""));
        }
        E.push(_.join(""));
      }
      return E.join(`
`);
    }
    return {
      to_workbook: v,
      to_sheet: g,
      from_sheet: A
    };
  })();
  function read_wb_ID(i, u) {
    var d = u || {}, f = !!d.WTF;
    d.WTF = true;
    try {
      var p = SYLK.to_workbook(i, d);
      return d.WTF = f, p;
    } catch (m) {
      if (d.WTF = f, !m.message.match(/SYLK bad record ID/) && f) throw m;
      return PRN.to_workbook(i, u);
    }
  }
  var WK_ = /* @__PURE__ */ (function() {
    function i(ge, be, Ee) {
      if (ge) {
        prep_blob(ge, ge.l || 0);
        for (var _e = Ee.Enum || le; ge.l < ge.length; ) {
          var xe = ge.read_shift(2), Se = _e[xe] || _e[65535], je = ge.read_shift(2), Te = ge.l + je, Ie = Se.f && Se.f(ge, je, Ee);
          if (ge.l = Te, be(Ie, Se, xe)) return;
        }
      }
    }
    function u(ge, be) {
      switch (be.type) {
        case "base64":
          return d(s2a(Base64_decode(ge)), be);
        case "binary":
          return d(s2a(ge), be);
        case "buffer":
        case "array":
          return d(ge, be);
      }
      throw "Unsupported type " + be.type;
    }
    function d(ge, be) {
      if (!ge) return ge;
      var Ee = be || {}, _e = Ee.dense ? [] : {}, xe = "Sheet1", Se = "", je = 0, Te = {}, Ie = [], ke = [], $e = {
        s: {
          r: 0,
          c: 0
        },
        e: {
          r: 0,
          c: 0
        }
      }, ct = Ee.sheetRows || 0;
      if (ge[2] == 0 && (ge[3] == 8 || ge[3] == 9) && ge.length >= 16 && ge[14] == 5 && ge[15] === 108) throw new Error("Unsupported Works 3 for Mac file");
      if (ge[2] == 2) Ee.Enum = le, i(ge, function(Ft, kt, pr) {
        switch (pr) {
          case 0:
            Ee.vers = Ft, Ft >= 4096 && (Ee.qpro = true);
            break;
          case 6:
            $e = Ft;
            break;
          case 204:
            Ft && (Se = Ft);
            break;
          case 222:
            Se = Ft;
            break;
          case 15:
          case 51:
            Ee.qpro || (Ft[1].v = Ft[1].v.slice(1));
          case 13:
          case 14:
          case 16:
            pr == 14 && (Ft[2] & 112) == 112 && (Ft[2] & 15) > 1 && (Ft[2] & 15) < 15 && (Ft[1].z = Ee.dateNF || table_fmt[14], Ee.cellDates && (Ft[1].t = "d", Ft[1].v = numdate(Ft[1].v))), Ee.qpro && Ft[3] > je && (_e["!ref"] = encode_range($e), Te[xe] = _e, Ie.push(xe), _e = Ee.dense ? [] : {}, $e = {
              s: {
                r: 0,
                c: 0
              },
              e: {
                r: 0,
                c: 0
              }
            }, je = Ft[3], xe = Se || "Sheet" + (je + 1), Se = "");
            var Ir = Ee.dense ? (_e[Ft[0].r] || [])[Ft[0].c] : _e[encode_cell(Ft[0])];
            if (Ir) {
              Ir.t = Ft[1].t, Ir.v = Ft[1].v, Ft[1].z != null && (Ir.z = Ft[1].z), Ft[1].f != null && (Ir.f = Ft[1].f);
              break;
            }
            Ee.dense ? (_e[Ft[0].r] || (_e[Ft[0].r] = []), _e[Ft[0].r][Ft[0].c] = Ft[1]) : _e[encode_cell(Ft[0])] = Ft[1];
            break;
        }
      }, Ee);
      else if (ge[2] == 26 || ge[2] == 14) Ee.Enum = ve, ge[2] == 14 && (Ee.qpro = true, ge.l = 0), i(ge, function(Ft, kt, pr) {
        switch (pr) {
          case 204:
            xe = Ft;
            break;
          case 22:
            Ft[1].v = Ft[1].v.slice(1);
          case 23:
          case 24:
          case 25:
          case 37:
          case 39:
          case 40:
            if (Ft[3] > je && (_e["!ref"] = encode_range($e), Te[xe] = _e, Ie.push(xe), _e = Ee.dense ? [] : {}, $e = {
              s: {
                r: 0,
                c: 0
              },
              e: {
                r: 0,
                c: 0
              }
            }, je = Ft[3], xe = "Sheet" + (je + 1)), ct > 0 && Ft[0].r >= ct) break;
            Ee.dense ? (_e[Ft[0].r] || (_e[Ft[0].r] = []), _e[Ft[0].r][Ft[0].c] = Ft[1]) : _e[encode_cell(Ft[0])] = Ft[1], $e.e.c < Ft[0].c && ($e.e.c = Ft[0].c), $e.e.r < Ft[0].r && ($e.e.r = Ft[0].r);
            break;
          case 27:
            Ft[14e3] && (ke[Ft[14e3][0]] = Ft[14e3][1]);
            break;
          case 1537:
            ke[Ft[0]] = Ft[1], Ft[0] == je && (xe = Ft[1]);
            break;
        }
      }, Ee);
      else throw new Error("Unrecognized LOTUS BOF " + ge[2]);
      if (_e["!ref"] = encode_range($e), Te[Se || xe] = _e, Ie.push(Se || xe), !ke.length) return {
        SheetNames: Ie,
        Sheets: Te
      };
      for (var jt = {}, St = [], it = 0; it < ke.length; ++it) Te[Ie[it]] ? (St.push(ke[it] || Ie[it]), jt[ke[it]] = Te[ke[it]] || Te[Ie[it]]) : (St.push(ke[it]), jt[ke[it]] = {
        "!ref": "A1"
      });
      return {
        SheetNames: St,
        Sheets: jt
      };
    }
    function f(ge, be) {
      var Ee = be || {};
      if (+Ee.codepage >= 0 && set_cp(+Ee.codepage), Ee.type == "string") throw new Error("Cannot write WK1 to JS string");
      var _e = buf_array(), xe = safe_decode_range(ge["!ref"]), Se = Array.isArray(ge), je = [];
      write_biff_rec(_e, 0, m(1030)), write_biff_rec(_e, 6, v(xe));
      for (var Te = Math.min(xe.e.r, 8191), Ie = xe.s.r; Ie <= Te; ++Ie) for (var ke = encode_row(Ie), $e = xe.s.c; $e <= xe.e.c; ++$e) {
        Ie === xe.s.r && (je[$e] = encode_col($e));
        var ct = je[$e] + ke, jt = Se ? (ge[Ie] || [])[$e] : ge[ct];
        if (!(!jt || jt.t == "z")) if (jt.t == "n") (jt.v | 0) == jt.v && jt.v >= -32768 && jt.v <= 32767 ? write_biff_rec(_e, 13, w(Ie, $e, jt.v)) : write_biff_rec(_e, 14, C(Ie, $e, jt.v));
        else {
          var St = format_cell(jt);
          write_biff_rec(_e, 15, E(Ie, $e, St.slice(0, 239)));
        }
      }
      return write_biff_rec(_e, 1), _e.end();
    }
    function p(ge, be) {
      var Ee = be || {};
      if (+Ee.codepage >= 0 && set_cp(+Ee.codepage), Ee.type == "string") throw new Error("Cannot write WK3 to JS string");
      var _e = buf_array();
      write_biff_rec(_e, 0, h(ge));
      for (var xe = 0, Se = 0; xe < ge.SheetNames.length; ++xe) (ge.Sheets[ge.SheetNames[xe]] || {})["!ref"] && write_biff_rec(_e, 27, ue(ge.SheetNames[xe], Se++));
      var je = 0;
      for (xe = 0; xe < ge.SheetNames.length; ++xe) {
        var Te = ge.Sheets[ge.SheetNames[xe]];
        if (!(!Te || !Te["!ref"])) {
          for (var Ie = safe_decode_range(Te["!ref"]), ke = Array.isArray(Te), $e = [], ct = Math.min(Ie.e.r, 8191), jt = Ie.s.r; jt <= ct; ++jt) for (var St = encode_row(jt), it = Ie.s.c; it <= Ie.e.c; ++it) {
            jt === Ie.s.r && ($e[it] = encode_col(it));
            var Ft = $e[it] + St, kt = ke ? (Te[jt] || [])[it] : Te[Ft];
            if (!(!kt || kt.t == "z")) if (kt.t == "n") write_biff_rec(_e, 23, ie(jt, it, je, kt.v));
            else {
              var pr = format_cell(kt);
              write_biff_rec(_e, 22, Y(jt, it, je, pr.slice(0, 239)));
            }
          }
          ++je;
        }
      }
      return write_biff_rec(_e, 1), _e.end();
    }
    function m(ge) {
      var be = new_buf(2);
      return be.write_shift(2, ge), be;
    }
    function h(ge) {
      var be = new_buf(26);
      be.write_shift(2, 4096), be.write_shift(2, 4), be.write_shift(4, 0);
      for (var Ee = 0, _e = 0, xe = 0, Se = 0; Se < ge.SheetNames.length; ++Se) {
        var je = ge.SheetNames[Se], Te = ge.Sheets[je];
        if (!(!Te || !Te["!ref"])) {
          ++xe;
          var Ie = decode_range(Te["!ref"]);
          Ee < Ie.e.r && (Ee = Ie.e.r), _e < Ie.e.c && (_e = Ie.e.c);
        }
      }
      return Ee > 8191 && (Ee = 8191), be.write_shift(2, Ee), be.write_shift(1, xe), be.write_shift(1, _e), be.write_shift(2, 0), be.write_shift(2, 0), be.write_shift(1, 1), be.write_shift(1, 2), be.write_shift(4, 0), be.write_shift(4, 0), be;
    }
    function g(ge, be, Ee) {
      var _e = {
        s: {
          c: 0,
          r: 0
        },
        e: {
          c: 0,
          r: 0
        }
      };
      return be == 8 && Ee.qpro ? (_e.s.c = ge.read_shift(1), ge.l++, _e.s.r = ge.read_shift(2), _e.e.c = ge.read_shift(1), ge.l++, _e.e.r = ge.read_shift(2), _e) : (_e.s.c = ge.read_shift(2), _e.s.r = ge.read_shift(2), be == 12 && Ee.qpro && (ge.l += 2), _e.e.c = ge.read_shift(2), _e.e.r = ge.read_shift(2), be == 12 && Ee.qpro && (ge.l += 2), _e.s.c == 65535 && (_e.s.c = _e.e.c = _e.s.r = _e.e.r = 0), _e);
    }
    function v(ge) {
      var be = new_buf(8);
      return be.write_shift(2, ge.s.c), be.write_shift(2, ge.s.r), be.write_shift(2, ge.e.c), be.write_shift(2, ge.e.r), be;
    }
    function A(ge, be, Ee) {
      var _e = [
        {
          c: 0,
          r: 0
        },
        {
          t: "n",
          v: 0
        },
        0,
        0
      ];
      return Ee.qpro && Ee.vers != 20768 ? (_e[0].c = ge.read_shift(1), _e[3] = ge.read_shift(1), _e[0].r = ge.read_shift(2), ge.l += 2) : (_e[2] = ge.read_shift(1), _e[0].c = ge.read_shift(2), _e[0].r = ge.read_shift(2)), _e;
    }
    function b(ge, be, Ee) {
      var _e = ge.l + be, xe = A(ge, be, Ee);
      if (xe[1].t = "s", Ee.vers == 20768) {
        ge.l++;
        var Se = ge.read_shift(1);
        return xe[1].v = ge.read_shift(Se, "utf8"), xe;
      }
      return Ee.qpro && ge.l++, xe[1].v = ge.read_shift(_e - ge.l, "cstr"), xe;
    }
    function E(ge, be, Ee) {
      var _e = new_buf(7 + Ee.length);
      _e.write_shift(1, 255), _e.write_shift(2, be), _e.write_shift(2, ge), _e.write_shift(1, 39);
      for (var xe = 0; xe < _e.length; ++xe) {
        var Se = Ee.charCodeAt(xe);
        _e.write_shift(1, Se >= 128 ? 95 : Se);
      }
      return _e.write_shift(1, 0), _e;
    }
    function j(ge, be, Ee) {
      var _e = A(ge, be, Ee);
      return _e[1].v = ge.read_shift(2, "i"), _e;
    }
    function w(ge, be, Ee) {
      var _e = new_buf(7);
      return _e.write_shift(1, 255), _e.write_shift(2, be), _e.write_shift(2, ge), _e.write_shift(2, Ee, "i"), _e;
    }
    function S(ge, be, Ee) {
      var _e = A(ge, be, Ee);
      return _e[1].v = ge.read_shift(8, "f"), _e;
    }
    function C(ge, be, Ee) {
      var _e = new_buf(13);
      return _e.write_shift(1, 255), _e.write_shift(2, be), _e.write_shift(2, ge), _e.write_shift(8, Ee, "f"), _e;
    }
    function _(ge, be, Ee) {
      var _e = ge.l + be, xe = A(ge, be, Ee);
      if (xe[1].v = ge.read_shift(8, "f"), Ee.qpro) ge.l = _e;
      else {
        var Se = ge.read_shift(2);
        O(ge.slice(ge.l, ge.l + Se), xe), ge.l += Se;
      }
      return xe;
    }
    function R(ge, be, Ee) {
      var _e = be & 32768;
      return be &= -32769, be = (_e ? ge : 0) + (be >= 8192 ? be - 16384 : be), (_e ? "" : "$") + (Ee ? encode_col(be) : encode_row(be));
    }
    var D = {
      51: [
        "FALSE",
        0
      ],
      52: [
        "TRUE",
        0
      ],
      70: [
        "LEN",
        1
      ],
      80: [
        "SUM",
        69
      ],
      81: [
        "AVERAGEA",
        69
      ],
      82: [
        "COUNTA",
        69
      ],
      83: [
        "MINA",
        69
      ],
      84: [
        "MAXA",
        69
      ],
      111: [
        "T",
        1
      ]
    }, T = [
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "+",
      "-",
      "*",
      "/",
      "^",
      "=",
      "<>",
      "<=",
      ">=",
      "<",
      ">",
      "",
      "",
      "",
      "",
      "&",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
    ];
    function O(ge, be) {
      prep_blob(ge, 0);
      for (var Ee = [], _e = 0, xe = "", Se = "", je = "", Te = ""; ge.l < ge.length; ) {
        var Ie = ge[ge.l++];
        switch (Ie) {
          case 0:
            Ee.push(ge.read_shift(8, "f"));
            break;
          case 1:
            Se = R(be[0].c, ge.read_shift(2), true), xe = R(be[0].r, ge.read_shift(2), false), Ee.push(Se + xe);
            break;
          case 2:
            {
              var ke = R(be[0].c, ge.read_shift(2), true), $e = R(be[0].r, ge.read_shift(2), false);
              Se = R(be[0].c, ge.read_shift(2), true), xe = R(be[0].r, ge.read_shift(2), false), Ee.push(ke + $e + ":" + Se + xe);
            }
            break;
          case 3:
            if (ge.l < ge.length) {
              console.error("WK1 premature formula end");
              return;
            }
            break;
          case 4:
            Ee.push("(" + Ee.pop() + ")");
            break;
          case 5:
            Ee.push(ge.read_shift(2));
            break;
          case 6:
            {
              for (var ct = ""; Ie = ge[ge.l++]; ) ct += String.fromCharCode(Ie);
              Ee.push('"' + ct.replace(/"/g, '""') + '"');
            }
            break;
          case 8:
            Ee.push("-" + Ee.pop());
            break;
          case 23:
            Ee.push("+" + Ee.pop());
            break;
          case 22:
            Ee.push("NOT(" + Ee.pop() + ")");
            break;
          case 20:
          case 21:
            Te = Ee.pop(), je = Ee.pop(), Ee.push([
              "AND",
              "OR"
            ][Ie - 20] + "(" + je + "," + Te + ")");
            break;
          default:
            if (Ie < 32 && T[Ie]) Te = Ee.pop(), je = Ee.pop(), Ee.push(je + T[Ie] + Te);
            else if (D[Ie]) {
              if (_e = D[Ie][1], _e == 69 && (_e = ge[ge.l++]), _e > Ee.length) {
                console.error("WK1 bad formula parse 0x" + Ie.toString(16) + ":|" + Ee.join("|") + "|");
                return;
              }
              var jt = Ee.slice(-_e);
              Ee.length -= _e, Ee.push(D[Ie][0] + "(" + jt.join(",") + ")");
            } else return Ie <= 7 ? console.error("WK1 invalid opcode " + Ie.toString(16)) : Ie <= 24 ? console.error("WK1 unsupported op " + Ie.toString(16)) : Ie <= 30 ? console.error("WK1 invalid opcode " + Ie.toString(16)) : Ie <= 115 ? console.error("WK1 unsupported function opcode " + Ie.toString(16)) : console.error("WK1 unrecognized opcode " + Ie.toString(16));
        }
      }
      Ee.length == 1 ? be[1].f = "" + Ee[0] : console.error("WK1 bad formula parse |" + Ee.join("|") + "|");
    }
    function M(ge) {
      var be = [
        {
          c: 0,
          r: 0
        },
        {
          t: "n",
          v: 0
        },
        0
      ];
      return be[0].r = ge.read_shift(2), be[3] = ge[ge.l++], be[0].c = ge[ge.l++], be;
    }
    function H(ge, be) {
      var Ee = M(ge);
      return Ee[1].t = "s", Ee[1].v = ge.read_shift(be - 4, "cstr"), Ee;
    }
    function Y(ge, be, Ee, _e) {
      var xe = new_buf(6 + _e.length);
      xe.write_shift(2, ge), xe.write_shift(1, Ee), xe.write_shift(1, be), xe.write_shift(1, 39);
      for (var Se = 0; Se < _e.length; ++Se) {
        var je = _e.charCodeAt(Se);
        xe.write_shift(1, je >= 128 ? 95 : je);
      }
      return xe.write_shift(1, 0), xe;
    }
    function ee(ge, be) {
      var Ee = M(ge);
      Ee[1].v = ge.read_shift(2);
      var _e = Ee[1].v >> 1;
      if (Ee[1].v & 1) switch (_e & 7) {
        case 0:
          _e = (_e >> 3) * 5e3;
          break;
        case 1:
          _e = (_e >> 3) * 500;
          break;
        case 2:
          _e = (_e >> 3) / 20;
          break;
        case 3:
          _e = (_e >> 3) / 200;
          break;
        case 4:
          _e = (_e >> 3) / 2e3;
          break;
        case 5:
          _e = (_e >> 3) / 2e4;
          break;
        case 6:
          _e = (_e >> 3) / 16;
          break;
        case 7:
          _e = (_e >> 3) / 64;
          break;
      }
      return Ee[1].v = _e, Ee;
    }
    function ne(ge, be) {
      var Ee = M(ge), _e = ge.read_shift(4), xe = ge.read_shift(4), Se = ge.read_shift(2);
      if (Se == 65535) return _e === 0 && xe === 3221225472 ? (Ee[1].t = "e", Ee[1].v = 15) : _e === 0 && xe === 3489660928 ? (Ee[1].t = "e", Ee[1].v = 42) : Ee[1].v = 0, Ee;
      var je = Se & 32768;
      return Se = (Se & 32767) - 16446, Ee[1].v = (1 - je * 2) * (xe * Math.pow(2, Se + 32) + _e * Math.pow(2, Se)), Ee;
    }
    function ie(ge, be, Ee, _e) {
      var xe = new_buf(14);
      if (xe.write_shift(2, ge), xe.write_shift(1, Ee), xe.write_shift(1, be), _e == 0) return xe.write_shift(4, 0), xe.write_shift(4, 0), xe.write_shift(2, 65535), xe;
      var Se = 0, je = 0, Te = 0, Ie = 0;
      return _e < 0 && (Se = 1, _e = -_e), je = Math.log2(_e) | 0, _e /= Math.pow(2, je - 31), Ie = _e >>> 0, (Ie & 2147483648) == 0 && (_e /= 2, ++je, Ie = _e >>> 0), _e -= Ie, Ie |= 2147483648, Ie >>>= 0, _e *= Math.pow(2, 32), Te = _e >>> 0, xe.write_shift(4, Te), xe.write_shift(4, Ie), je += 16383 + (Se ? 32768 : 0), xe.write_shift(2, je), xe;
    }
    function se(ge, be) {
      var Ee = ne(ge);
      return ge.l += be - 14, Ee;
    }
    function fe(ge, be) {
      var Ee = M(ge), _e = ge.read_shift(4);
      return Ee[1].v = _e >> 6, Ee;
    }
    function de(ge, be) {
      var Ee = M(ge), _e = ge.read_shift(8, "f");
      return Ee[1].v = _e, Ee;
    }
    function he(ge, be) {
      var Ee = de(ge);
      return ge.l += be - 10, Ee;
    }
    function Ae(ge, be) {
      return ge[ge.l + be - 1] == 0 ? ge.read_shift(be, "cstr") : "";
    }
    function ce(ge, be) {
      var Ee = ge[ge.l++];
      Ee > be - 1 && (Ee = be - 1);
      for (var _e = ""; _e.length < Ee; ) _e += String.fromCharCode(ge[ge.l++]);
      return _e;
    }
    function oe(ge, be, Ee) {
      if (!(!Ee.qpro || be < 21)) {
        var _e = ge.read_shift(1);
        ge.l += 17, ge.l += 1, ge.l += 2;
        var xe = ge.read_shift(be - 21, "cstr");
        return [
          _e,
          xe
        ];
      }
    }
    function pe(ge, be) {
      for (var Ee = {}, _e = ge.l + be; ge.l < _e; ) {
        var xe = ge.read_shift(2);
        if (xe == 14e3) {
          for (Ee[xe] = [
            0,
            ""
          ], Ee[xe][0] = ge.read_shift(2); ge[ge.l]; ) Ee[xe][1] += String.fromCharCode(ge[ge.l]), ge.l++;
          ge.l++;
        }
      }
      return Ee;
    }
    function ue(ge, be) {
      var Ee = new_buf(5 + ge.length);
      Ee.write_shift(2, 14e3), Ee.write_shift(2, be);
      for (var _e = 0; _e < ge.length; ++_e) {
        var xe = ge.charCodeAt(_e);
        Ee[Ee.l++] = xe > 127 ? 95 : xe;
      }
      return Ee[Ee.l++] = 0, Ee;
    }
    var le = {
      0: {
        n: "BOF",
        f: parseuint16
      },
      1: {
        n: "EOF"
      },
      2: {
        n: "CALCMODE"
      },
      3: {
        n: "CALCORDER"
      },
      4: {
        n: "SPLIT"
      },
      5: {
        n: "SYNC"
      },
      6: {
        n: "RANGE",
        f: g
      },
      7: {
        n: "WINDOW1"
      },
      8: {
        n: "COLW1"
      },
      9: {
        n: "WINTWO"
      },
      10: {
        n: "COLW2"
      },
      11: {
        n: "NAME"
      },
      12: {
        n: "BLANK"
      },
      13: {
        n: "INTEGER",
        f: j
      },
      14: {
        n: "NUMBER",
        f: S
      },
      15: {
        n: "LABEL",
        f: b
      },
      16: {
        n: "FORMULA",
        f: _
      },
      24: {
        n: "TABLE"
      },
      25: {
        n: "ORANGE"
      },
      26: {
        n: "PRANGE"
      },
      27: {
        n: "SRANGE"
      },
      28: {
        n: "FRANGE"
      },
      29: {
        n: "KRANGE1"
      },
      32: {
        n: "HRANGE"
      },
      35: {
        n: "KRANGE2"
      },
      36: {
        n: "PROTEC"
      },
      37: {
        n: "FOOTER"
      },
      38: {
        n: "HEADER"
      },
      39: {
        n: "SETUP"
      },
      40: {
        n: "MARGINS"
      },
      41: {
        n: "LABELFMT"
      },
      42: {
        n: "TITLES"
      },
      43: {
        n: "SHEETJS"
      },
      45: {
        n: "GRAPH"
      },
      46: {
        n: "NGRAPH"
      },
      47: {
        n: "CALCCOUNT"
      },
      48: {
        n: "UNFORMATTED"
      },
      49: {
        n: "CURSORW12"
      },
      50: {
        n: "WINDOW"
      },
      51: {
        n: "STRING",
        f: b
      },
      55: {
        n: "PASSWORD"
      },
      56: {
        n: "LOCKED"
      },
      60: {
        n: "QUERY"
      },
      61: {
        n: "QUERYNAME"
      },
      62: {
        n: "PRINT"
      },
      63: {
        n: "PRINTNAME"
      },
      64: {
        n: "GRAPH2"
      },
      65: {
        n: "GRAPHNAME"
      },
      66: {
        n: "ZOOM"
      },
      67: {
        n: "SYMSPLIT"
      },
      68: {
        n: "NSROWS"
      },
      69: {
        n: "NSCOLS"
      },
      70: {
        n: "RULER"
      },
      71: {
        n: "NNAME"
      },
      72: {
        n: "ACOMM"
      },
      73: {
        n: "AMACRO"
      },
      74: {
        n: "PARSE"
      },
      102: {
        n: "PRANGES??"
      },
      103: {
        n: "RRANGES??"
      },
      104: {
        n: "FNAME??"
      },
      105: {
        n: "MRANGES??"
      },
      204: {
        n: "SHEETNAMECS",
        f: Ae
      },
      222: {
        n: "SHEETNAMELP",
        f: ce
      },
      65535: {
        n: ""
      }
    }, ve = {
      0: {
        n: "BOF"
      },
      1: {
        n: "EOF"
      },
      2: {
        n: "PASSWORD"
      },
      3: {
        n: "CALCSET"
      },
      4: {
        n: "WINDOWSET"
      },
      5: {
        n: "SHEETCELLPTR"
      },
      6: {
        n: "SHEETLAYOUT"
      },
      7: {
        n: "COLUMNWIDTH"
      },
      8: {
        n: "HIDDENCOLUMN"
      },
      9: {
        n: "USERRANGE"
      },
      10: {
        n: "SYSTEMRANGE"
      },
      11: {
        n: "ZEROFORCE"
      },
      12: {
        n: "SORTKEYDIR"
      },
      13: {
        n: "FILESEAL"
      },
      14: {
        n: "DATAFILLNUMS"
      },
      15: {
        n: "PRINTMAIN"
      },
      16: {
        n: "PRINTSTRING"
      },
      17: {
        n: "GRAPHMAIN"
      },
      18: {
        n: "GRAPHSTRING"
      },
      19: {
        n: "??"
      },
      20: {
        n: "ERRCELL"
      },
      21: {
        n: "NACELL"
      },
      22: {
        n: "LABEL16",
        f: H
      },
      23: {
        n: "NUMBER17",
        f: ne
      },
      24: {
        n: "NUMBER18",
        f: ee
      },
      25: {
        n: "FORMULA19",
        f: se
      },
      26: {
        n: "FORMULA1A"
      },
      27: {
        n: "XFORMAT",
        f: pe
      },
      28: {
        n: "DTLABELMISC"
      },
      29: {
        n: "DTLABELCELL"
      },
      30: {
        n: "GRAPHWINDOW"
      },
      31: {
        n: "CPA"
      },
      32: {
        n: "LPLAUTO"
      },
      33: {
        n: "QUERY"
      },
      34: {
        n: "HIDDENSHEET"
      },
      35: {
        n: "??"
      },
      37: {
        n: "NUMBER25",
        f: fe
      },
      38: {
        n: "??"
      },
      39: {
        n: "NUMBER27",
        f: de
      },
      40: {
        n: "FORMULA28",
        f: he
      },
      142: {
        n: "??"
      },
      147: {
        n: "??"
      },
      150: {
        n: "??"
      },
      151: {
        n: "??"
      },
      152: {
        n: "??"
      },
      153: {
        n: "??"
      },
      154: {
        n: "??"
      },
      155: {
        n: "??"
      },
      156: {
        n: "??"
      },
      163: {
        n: "??"
      },
      174: {
        n: "??"
      },
      175: {
        n: "??"
      },
      176: {
        n: "??"
      },
      177: {
        n: "??"
      },
      184: {
        n: "??"
      },
      185: {
        n: "??"
      },
      186: {
        n: "??"
      },
      187: {
        n: "??"
      },
      188: {
        n: "??"
      },
      195: {
        n: "??"
      },
      201: {
        n: "??"
      },
      204: {
        n: "SHEETNAMECS",
        f: Ae
      },
      205: {
        n: "??"
      },
      206: {
        n: "??"
      },
      207: {
        n: "??"
      },
      208: {
        n: "??"
      },
      256: {
        n: "??"
      },
      259: {
        n: "??"
      },
      260: {
        n: "??"
      },
      261: {
        n: "??"
      },
      262: {
        n: "??"
      },
      263: {
        n: "??"
      },
      265: {
        n: "??"
      },
      266: {
        n: "??"
      },
      267: {
        n: "??"
      },
      268: {
        n: "??"
      },
      270: {
        n: "??"
      },
      271: {
        n: "??"
      },
      384: {
        n: "??"
      },
      389: {
        n: "??"
      },
      390: {
        n: "??"
      },
      393: {
        n: "??"
      },
      396: {
        n: "??"
      },
      512: {
        n: "??"
      },
      514: {
        n: "??"
      },
      513: {
        n: "??"
      },
      516: {
        n: "??"
      },
      517: {
        n: "??"
      },
      640: {
        n: "??"
      },
      641: {
        n: "??"
      },
      642: {
        n: "??"
      },
      643: {
        n: "??"
      },
      644: {
        n: "??"
      },
      645: {
        n: "??"
      },
      646: {
        n: "??"
      },
      647: {
        n: "??"
      },
      648: {
        n: "??"
      },
      658: {
        n: "??"
      },
      659: {
        n: "??"
      },
      660: {
        n: "??"
      },
      661: {
        n: "??"
      },
      662: {
        n: "??"
      },
      665: {
        n: "??"
      },
      666: {
        n: "??"
      },
      768: {
        n: "??"
      },
      772: {
        n: "??"
      },
      1537: {
        n: "SHEETINFOQP",
        f: oe
      },
      1600: {
        n: "??"
      },
      1602: {
        n: "??"
      },
      1793: {
        n: "??"
      },
      1794: {
        n: "??"
      },
      1795: {
        n: "??"
      },
      1796: {
        n: "??"
      },
      1920: {
        n: "??"
      },
      2048: {
        n: "??"
      },
      2049: {
        n: "??"
      },
      2052: {
        n: "??"
      },
      2688: {
        n: "??"
      },
      10998: {
        n: "??"
      },
      12849: {
        n: "??"
      },
      28233: {
        n: "??"
      },
      28484: {
        n: "??"
      },
      65535: {
        n: ""
      }
    };
    return {
      sheet_to_wk1: f,
      book_to_wk3: p,
      to_workbook: u
    };
  })();
  function parse_rpr(i) {
    var u = {}, d = i.match(tagregex), f = 0, p = false;
    if (d) for (; f != d.length; ++f) {
      var m = parsexmltag(d[f]);
      switch (m[0].replace(/\w*:/g, "")) {
        case "<condense":
          break;
        case "<extend":
          break;
        case "<shadow":
          if (!m.val) break;
        case "<shadow>":
        case "<shadow/>":
          u.shadow = 1;
          break;
        case "</shadow>":
          break;
        case "<charset":
          if (m.val == "1") break;
          u.cp = CS2CP[parseInt(m.val, 10)];
          break;
        case "<outline":
          if (!m.val) break;
        case "<outline>":
        case "<outline/>":
          u.outline = 1;
          break;
        case "</outline>":
          break;
        case "<rFont":
          u.name = m.val;
          break;
        case "<sz":
          u.sz = m.val;
          break;
        case "<strike":
          if (!m.val) break;
        case "<strike>":
        case "<strike/>":
          u.strike = 1;
          break;
        case "</strike>":
          break;
        case "<u":
          if (!m.val) break;
          switch (m.val) {
            case "double":
              u.uval = "double";
              break;
            case "singleAccounting":
              u.uval = "single-accounting";
              break;
            case "doubleAccounting":
              u.uval = "double-accounting";
              break;
          }
        case "<u>":
        case "<u/>":
          u.u = 1;
          break;
        case "</u>":
          break;
        case "<b":
          if (m.val == "0") break;
        case "<b>":
        case "<b/>":
          u.b = 1;
          break;
        case "</b>":
          break;
        case "<i":
          if (m.val == "0") break;
        case "<i>":
        case "<i/>":
          u.i = 1;
          break;
        case "</i>":
          break;
        case "<color":
          m.rgb && (u.color = m.rgb.slice(2, 8));
          break;
        case "<color>":
        case "<color/>":
        case "</color>":
          break;
        case "<family":
          u.family = m.val;
          break;
        case "<family>":
        case "<family/>":
        case "</family>":
          break;
        case "<vertAlign":
          u.valign = m.val;
          break;
        case "<vertAlign>":
        case "<vertAlign/>":
        case "</vertAlign>":
          break;
        case "<scheme":
          break;
        case "<scheme>":
        case "<scheme/>":
        case "</scheme>":
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
          break;
        case "<ext":
          p = true;
          break;
        case "</ext>":
          p = false;
          break;
        default:
          if (m[0].charCodeAt(1) !== 47 && !p) throw new Error("Unrecognized rich format " + m[0]);
      }
    }
    return u;
  }
  var parse_rs = (function() {
    var i = matchtag("t"), u = matchtag("rPr");
    function d(m) {
      var h = m.match(i);
      if (!h) return {
        t: "s",
        v: ""
      };
      var g = {
        t: "s",
        v: unescapexml(h[1])
      }, v = m.match(u);
      return v && (g.s = parse_rpr(v[1])), g;
    }
    var f = /<(?:\w+:)?r>/g, p = /<\/(?:\w+:)?r>/;
    return function(h) {
      return h.replace(f, "").split(p).map(d).filter(function(g) {
        return g.v;
      });
    };
  })(), rs_to_html = /* @__PURE__ */ (function() {
    var u = /(\r\n|\n)/g;
    function d(p, m, h) {
      var g = [];
      p.u && g.push("text-decoration: underline;"), p.uval && g.push("text-underline-style:" + p.uval + ";"), p.sz && g.push("font-size:" + p.sz + "pt;"), p.outline && g.push("text-effect: outline;"), p.shadow && g.push("text-shadow: auto;"), m.push('<span style="' + g.join("") + '">'), p.b && (m.push("<b>"), h.push("</b>")), p.i && (m.push("<i>"), h.push("</i>")), p.strike && (m.push("<s>"), h.push("</s>"));
      var v = p.valign || "";
      return v == "superscript" || v == "super" ? v = "sup" : v == "subscript" && (v = "sub"), v != "" && (m.push("<" + v + ">"), h.push("</" + v + ">")), h.push("</span>"), p;
    }
    function f(p) {
      var m = [
        [],
        p.v,
        []
      ];
      return p.v ? (p.s && d(p.s, m[0], m[2]), m[0].join("") + m[1].replace(u, "<br/>") + m[2].join("")) : "";
    }
    return function(m) {
      return m.map(f).join("");
    };
  })(), sitregex = /<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g, sirregex = /<(?:\w+:)?r>/, sirphregex = /<(?:\w+:)?rPh.*?>([\s\S]*?)<\/(?:\w+:)?rPh>/g;
  function parse_si(i, u) {
    var d = u ? u.cellHTML : true, f = {};
    return i ? (i.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (f.t = unescapexml(utf8read(i.slice(i.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || "")), f.r = utf8read(i), d && (f.h = escapehtml(f.t))) : i.match(sirregex) && (f.r = utf8read(i), f.t = unescapexml(utf8read((i.replace(sirphregex, "").match(sitregex) || []).join("").replace(tagregex, ""))), d && (f.h = rs_to_html(parse_rs(f.r)))), f) : {
      t: ""
    };
  }
  var sstr0 = /<(?:\w+:)?sst([^>]*)>([\s\S]*)<\/(?:\w+:)?sst>/, sstr1 = /<(?:\w+:)?(?:si|sstItem)>/g, sstr2 = /<\/(?:\w+:)?(?:si|sstItem)>/;
  function parse_sst_xml(i, u) {
    var d = [], f = "";
    if (!i) return d;
    var p = i.match(sstr0);
    if (p) {
      f = p[2].replace(sstr1, "").split(sstr2);
      for (var m = 0; m != f.length; ++m) {
        var h = parse_si(f[m].trim(), u);
        h != null && (d[d.length] = h);
      }
      p = parsexmltag(p[1]), d.Count = p.count, d.Unique = p.uniqueCount;
    }
    return d;
  }
  var straywsregex = /^\s|\s$|[\t\n\r]/;
  function write_sst_xml(i, u) {
    if (!u.bookSST) return "";
    var d = [
      XML_HEADER
    ];
    d[d.length] = writextag("sst", null, {
      xmlns: XMLNS_main[0],
      count: i.Count,
      uniqueCount: i.Unique
    });
    for (var f = 0; f != i.length; ++f) if (i[f] != null) {
      var p = i[f], m = "<si>";
      p.r ? m += p.r : (m += "<t", p.t || (p.t = ""), p.t.match(straywsregex) && (m += ' xml:space="preserve"'), m += ">" + escapexml(p.t) + "</t>"), m += "</si>", d[d.length] = m;
    }
    return d.length > 2 && (d[d.length] = "</sst>", d[1] = d[1].replace("/>", ">")), d.join("");
  }
  function parse_BrtBeginSst(i) {
    return [
      i.read_shift(4),
      i.read_shift(4)
    ];
  }
  function parse_sst_bin(i, u) {
    var d = [], f = false;
    return recordhopper(i, function(m, h, g) {
      switch (g) {
        case 159:
          d.Count = m[0], d.Unique = m[1];
          break;
        case 19:
          d.push(m);
          break;
        case 160:
          return true;
        case 35:
          f = true;
          break;
        case 36:
          f = false;
          break;
        default:
          if (h.T, !f || u.WTF) throw new Error("Unexpected record 0x" + g.toString(16));
      }
    }), d;
  }
  function write_BrtBeginSst(i, u) {
    return u || (u = new_buf(8)), u.write_shift(4, i.Count), u.write_shift(4, i.Unique), u;
  }
  var write_BrtSSTItem = write_RichStr;
  function write_sst_bin(i) {
    var u = buf_array();
    write_record(u, 159, write_BrtBeginSst(i));
    for (var d = 0; d < i.length; ++d) write_record(u, 19, write_BrtSSTItem(i[d]));
    return write_record(u, 160), u.end();
  }
  function _JS2ANSI(i) {
    for (var u = [], d = i.split(""), f = 0; f < d.length; ++f) u[f] = d[f].charCodeAt(0);
    return u;
  }
  function parse_CRYPTOVersion(i, u) {
    var d = {};
    return d.Major = i.read_shift(2), d.Minor = i.read_shift(2), u >= 4 && (i.l += u - 4), d;
  }
  function parse_DataSpaceVersionInfo(i) {
    var u = {};
    return u.id = i.read_shift(0, "lpp4"), u.R = parse_CRYPTOVersion(i, 4), u.U = parse_CRYPTOVersion(i, 4), u.W = parse_CRYPTOVersion(i, 4), u;
  }
  function parse_DataSpaceMapEntry(i) {
    for (var u = i.read_shift(4), d = i.l + u - 4, f = {}, p = i.read_shift(4), m = []; p-- > 0; ) m.push({
      t: i.read_shift(4),
      v: i.read_shift(0, "lpp4")
    });
    if (f.name = i.read_shift(0, "lpp4"), f.comps = m, i.l != d) throw new Error("Bad DataSpaceMapEntry: " + i.l + " != " + d);
    return f;
  }
  function parse_DataSpaceMap(i) {
    var u = [];
    i.l += 4;
    for (var d = i.read_shift(4); d-- > 0; ) u.push(parse_DataSpaceMapEntry(i));
    return u;
  }
  function parse_DataSpaceDefinition(i) {
    var u = [];
    i.l += 4;
    for (var d = i.read_shift(4); d-- > 0; ) u.push(i.read_shift(0, "lpp4"));
    return u;
  }
  function parse_TransformInfoHeader(i) {
    var u = {};
    return i.read_shift(4), i.l += 4, u.id = i.read_shift(0, "lpp4"), u.name = i.read_shift(0, "lpp4"), u.R = parse_CRYPTOVersion(i, 4), u.U = parse_CRYPTOVersion(i, 4), u.W = parse_CRYPTOVersion(i, 4), u;
  }
  function parse_Primary(i) {
    var u = parse_TransformInfoHeader(i);
    if (u.ename = i.read_shift(0, "8lpp4"), u.blksz = i.read_shift(4), u.cmode = i.read_shift(4), i.read_shift(4) != 4) throw new Error("Bad !Primary record");
    return u;
  }
  function parse_EncryptionHeader(i, u) {
    var d = i.l + u, f = {};
    f.Flags = i.read_shift(4) & 63, i.l += 4, f.AlgID = i.read_shift(4);
    var p = false;
    switch (f.AlgID) {
      case 26126:
      case 26127:
      case 26128:
        p = f.Flags == 36;
        break;
      case 26625:
        p = f.Flags == 4;
        break;
      case 0:
        p = f.Flags == 16 || f.Flags == 4 || f.Flags == 36;
        break;
      default:
        throw "Unrecognized encryption algorithm: " + f.AlgID;
    }
    if (!p) throw new Error("Encryption Flags/AlgID mismatch");
    return f.AlgIDHash = i.read_shift(4), f.KeySize = i.read_shift(4), f.ProviderType = i.read_shift(4), i.l += 8, f.CSPName = i.read_shift(d - i.l >> 1, "utf16le"), i.l = d, f;
  }
  function parse_EncryptionVerifier(i, u) {
    var d = {}, f = i.l + u;
    return i.l += 4, d.Salt = i.slice(i.l, i.l + 16), i.l += 16, d.Verifier = i.slice(i.l, i.l + 16), i.l += 16, i.read_shift(4), d.VerifierHash = i.slice(i.l, f), i.l = f, d;
  }
  function parse_EncryptionInfo(i) {
    var u = parse_CRYPTOVersion(i);
    switch (u.Minor) {
      case 2:
        return [
          u.Minor,
          parse_EncInfoStd(i)
        ];
      case 3:
        return [
          u.Minor,
          parse_EncInfoExt()
        ];
      case 4:
        return [
          u.Minor,
          parse_EncInfoAgl(i)
        ];
    }
    throw new Error("ECMA-376 Encrypted file unrecognized Version: " + u.Minor);
  }
  function parse_EncInfoStd(i) {
    var u = i.read_shift(4);
    if ((u & 63) != 36) throw new Error("EncryptionInfo mismatch");
    var d = i.read_shift(4), f = parse_EncryptionHeader(i, d), p = parse_EncryptionVerifier(i, i.length - i.l);
    return {
      t: "Std",
      h: f,
      v: p
    };
  }
  function parse_EncInfoExt() {
    throw new Error("File is password-protected: ECMA-376 Extensible");
  }
  function parse_EncInfoAgl(i) {
    var u = [
      "saltSize",
      "blockSize",
      "keyBits",
      "hashSize",
      "cipherAlgorithm",
      "cipherChaining",
      "hashAlgorithm",
      "saltValue"
    ];
    i.l += 4;
    var d = i.read_shift(i.length - i.l, "utf8"), f = {};
    return d.replace(tagregex, function(m) {
      var h = parsexmltag(m);
      switch (strip_ns(h[0])) {
        case "<?xml":
          break;
        case "<encryption":
        case "</encryption>":
          break;
        case "<keyData":
          u.forEach(function(g) {
            f[g] = h[g];
          });
          break;
        case "<dataIntegrity":
          f.encryptedHmacKey = h.encryptedHmacKey, f.encryptedHmacValue = h.encryptedHmacValue;
          break;
        case "<keyEncryptors>":
        case "<keyEncryptors":
          f.encs = [];
          break;
        case "</keyEncryptors>":
          break;
        case "<keyEncryptor":
          f.uri = h.uri;
          break;
        case "</keyEncryptor>":
          break;
        case "<encryptedKey":
          f.encs.push(h);
          break;
        default:
          throw h[0];
      }
    }), f;
  }
  function parse_RC4CryptoHeader(i, u) {
    var d = {}, f = d.EncryptionVersionInfo = parse_CRYPTOVersion(i, 4);
    if (u -= 4, f.Minor != 2) throw new Error("unrecognized minor version code: " + f.Minor);
    if (f.Major > 4 || f.Major < 2) throw new Error("unrecognized major version code: " + f.Major);
    d.Flags = i.read_shift(4), u -= 4;
    var p = i.read_shift(4);
    return u -= 4, d.EncryptionHeader = parse_EncryptionHeader(i, p), u -= p, d.EncryptionVerifier = parse_EncryptionVerifier(i, u), d;
  }
  function parse_RC4Header(i) {
    var u = {}, d = u.EncryptionVersionInfo = parse_CRYPTOVersion(i, 4);
    if (d.Major != 1 || d.Minor != 1) throw "unrecognized version code " + d.Major + " : " + d.Minor;
    return u.Salt = i.read_shift(16), u.EncryptedVerifier = i.read_shift(16), u.EncryptedVerifierHash = i.read_shift(16), u;
  }
  function crypto_CreatePasswordVerifier_Method1(i) {
    var u = 0, d, f = _JS2ANSI(i), p = f.length + 1, m, h, g, v, A;
    for (d = new_raw_buf(p), d[0] = f.length, m = 1; m != p; ++m) d[m] = f[m - 1];
    for (m = p - 1; m >= 0; --m) h = d[m], g = (u & 16384) === 0 ? 0 : 1, v = u << 1 & 32767, A = g | v, u = A ^ h;
    return u ^ 52811;
  }
  var crypto_CreateXorArray_Method1 = /* @__PURE__ */ (function() {
    var i = [
      187,
      255,
      255,
      186,
      255,
      255,
      185,
      128,
      0,
      190,
      15,
      0,
      191,
      15,
      0
    ], u = [
      57840,
      7439,
      52380,
      33984,
      4364,
      3600,
      61902,
      12606,
      6258,
      57657,
      54287,
      34041,
      10252,
      43370,
      20163
    ], d = [
      44796,
      19929,
      39858,
      10053,
      20106,
      40212,
      10761,
      31585,
      63170,
      64933,
      60267,
      50935,
      40399,
      11199,
      17763,
      35526,
      1453,
      2906,
      5812,
      11624,
      23248,
      885,
      1770,
      3540,
      7080,
      14160,
      28320,
      56640,
      55369,
      41139,
      20807,
      41614,
      21821,
      43642,
      17621,
      28485,
      56970,
      44341,
      19019,
      38038,
      14605,
      29210,
      60195,
      50791,
      40175,
      10751,
      21502,
      43004,
      24537,
      18387,
      36774,
      3949,
      7898,
      15796,
      31592,
      63184,
      47201,
      24803,
      49606,
      37805,
      14203,
      28406,
      56812,
      17824,
      35648,
      1697,
      3394,
      6788,
      13576,
      27152,
      43601,
      17539,
      35078,
      557,
      1114,
      2228,
      4456,
      30388,
      60776,
      51953,
      34243,
      7079,
      14158,
      28316,
      14128,
      28256,
      56512,
      43425,
      17251,
      34502,
      7597,
      13105,
      26210,
      52420,
      35241,
      883,
      1766,
      3532,
      4129,
      8258,
      16516,
      33032,
      4657,
      9314,
      18628
    ], f = function(h) {
      return (h / 2 | h * 128) & 255;
    }, p = function(h, g) {
      return f(h ^ g);
    }, m = function(h) {
      for (var g = u[h.length - 1], v = 104, A = h.length - 1; A >= 0; --A) for (var b = h[A], E = 0; E != 7; ++E) b & 64 && (g ^= d[v]), b *= 2, --v;
      return g;
    };
    return function(h) {
      for (var g = _JS2ANSI(h), v = m(g), A = g.length, b = new_raw_buf(16), E = 0; E != 16; ++E) b[E] = 0;
      var j, w, S;
      for ((A & 1) === 1 && (j = v >> 8, b[A] = p(i[0], j), --A, j = v & 255, w = g[g.length - 1], b[A] = p(w, j)); A > 0; ) --A, j = v >> 8, b[A] = p(g[A], j), --A, j = v & 255, b[A] = p(g[A], j);
      for (A = 15, S = 15 - g.length; S > 0; ) j = v >> 8, b[A] = p(i[S], j), --A, --S, j = v & 255, b[A] = p(g[A], j), --A, --S;
      return b;
    };
  })(), crypto_DecryptData_Method1 = function(i, u, d, f, p) {
    p || (p = u), f || (f = crypto_CreateXorArray_Method1(i));
    var m, h;
    for (m = 0; m != u.length; ++m) h = u[m], h ^= f[d], h = (h >> 5 | h << 3) & 255, p[m] = h, ++d;
    return [
      p,
      d,
      f
    ];
  }, crypto_MakeXorDecryptor = function(i) {
    var u = 0, d = crypto_CreateXorArray_Method1(i);
    return function(f) {
      var p = crypto_DecryptData_Method1("", f, u, d);
      return u = p[1], p[0];
    };
  };
  function parse_XORObfuscation(i, u, d, f) {
    var p = {
      key: parseuint16(i),
      verificationBytes: parseuint16(i)
    };
    return d.password && (p.verifier = crypto_CreatePasswordVerifier_Method1(d.password)), f.valid = p.verificationBytes === p.verifier, f.valid && (f.insitu = crypto_MakeXorDecryptor(d.password)), p;
  }
  function parse_FilePassHeader(i, u, d) {
    var f = d || {};
    return f.Info = i.read_shift(2), i.l -= 2, f.Info === 1 ? f.Data = parse_RC4Header(i) : f.Data = parse_RC4CryptoHeader(i, u), f;
  }
  function parse_FilePass(i, u, d) {
    var f = {
      Type: d.biff >= 8 ? i.read_shift(2) : 0
    };
    return f.Type ? parse_FilePassHeader(i, u - 2, f) : parse_XORObfuscation(i, d.biff >= 8 ? u : u - 2, d, f), f;
  }
  var RTF = /* @__PURE__ */ (function() {
    function i(p, m) {
      switch (m.type) {
        case "base64":
          return u(Base64_decode(p), m);
        case "binary":
          return u(p, m);
        case "buffer":
          return u(has_buf && Buffer.isBuffer(p) ? p.toString("binary") : a2s(p), m);
        case "array":
          return u(cc2str(p), m);
      }
      throw new Error("Unrecognized type " + m.type);
    }
    function u(p, m) {
      var h = m || {}, g = h.dense ? [] : {}, v = p.match(/\\trowd.*?\\row\b/g);
      if (!v.length) throw new Error("RTF missing table");
      var A = {
        s: {
          c: 0,
          r: 0
        },
        e: {
          c: 0,
          r: v.length - 1
        }
      };
      return v.forEach(function(b, E) {
        Array.isArray(g) && (g[E] = []);
        for (var j = /\\\w+\b/g, w = 0, S, C = -1; S = j.exec(b); ) {
          switch (S[0]) {
            case "\\cell":
              var _ = b.slice(w, j.lastIndex - S[0].length);
              if (_[0] == " " && (_ = _.slice(1)), ++C, _.length) {
                var R = {
                  v: _,
                  t: "s"
                };
                Array.isArray(g) ? g[E][C] = R : g[encode_cell({
                  r: E,
                  c: C
                })] = R;
              }
              break;
          }
          w = j.lastIndex;
        }
        C > A.e.c && (A.e.c = C);
      }), g["!ref"] = encode_range(A), g;
    }
    function d(p, m) {
      return sheet_to_workbook(i(p, m), m);
    }
    function f(p) {
      for (var m = [
        "{\\rtf1\\ansi"
      ], h = safe_decode_range(p["!ref"]), g, v = Array.isArray(p), A = h.s.r; A <= h.e.r; ++A) {
        m.push("\\trowd\\trautofit1");
        for (var b = h.s.c; b <= h.e.c; ++b) m.push("\\cellx" + (b + 1));
        for (m.push("\\pard\\intbl"), b = h.s.c; b <= h.e.c; ++b) {
          var E = encode_cell({
            r: A,
            c: b
          });
          g = v ? (p[A] || [])[b] : p[E], !(!g || g.v == null && (!g.f || g.F)) && (m.push(" " + (g.w || (format_cell(g), g.w))), m.push("\\cell"));
        }
        m.push("\\pard\\intbl\\row");
      }
      return m.join("") + "}";
    }
    return {
      to_workbook: d,
      to_sheet: i,
      from_sheet: f
    };
  })();
  function hex2RGB(i) {
    var u = i.slice(i[0] === "#" ? 1 : 0).slice(0, 6);
    return [
      parseInt(u.slice(0, 2), 16),
      parseInt(u.slice(2, 4), 16),
      parseInt(u.slice(4, 6), 16)
    ];
  }
  function rgb2Hex(i) {
    for (var u = 0, d = 1; u != 3; ++u) d = d * 256 + (i[u] > 255 ? 255 : i[u] < 0 ? 0 : i[u]);
    return d.toString(16).toUpperCase().slice(1);
  }
  function rgb2HSL(i) {
    var u = i[0] / 255, d = i[1] / 255, f = i[2] / 255, p = Math.max(u, d, f), m = Math.min(u, d, f), h = p - m;
    if (h === 0) return [
      0,
      0,
      u
    ];
    var g = 0, v = 0, A = p + m;
    switch (v = h / (A > 1 ? 2 - A : A), p) {
      case u:
        g = ((d - f) / h + 6) % 6;
        break;
      case d:
        g = (f - u) / h + 2;
        break;
      case f:
        g = (u - d) / h + 4;
        break;
    }
    return [
      g / 6,
      v,
      A / 2
    ];
  }
  function hsl2RGB(i) {
    var u = i[0], d = i[1], f = i[2], p = d * 2 * (f < 0.5 ? f : 1 - f), m = f - p / 2, h = [
      m,
      m,
      m
    ], g = 6 * u, v;
    if (d !== 0) switch (g | 0) {
      case 0:
      case 6:
        v = p * g, h[0] += p, h[1] += v;
        break;
      case 1:
        v = p * (2 - g), h[0] += v, h[1] += p;
        break;
      case 2:
        v = p * (g - 2), h[1] += p, h[2] += v;
        break;
      case 3:
        v = p * (4 - g), h[1] += v, h[2] += p;
        break;
      case 4:
        v = p * (g - 4), h[2] += p, h[0] += v;
        break;
      case 5:
        v = p * (6 - g), h[2] += v, h[0] += p;
        break;
    }
    for (var A = 0; A != 3; ++A) h[A] = Math.round(h[A] * 255);
    return h;
  }
  function rgb_tint(i, u) {
    if (u === 0) return i;
    var d = rgb2HSL(hex2RGB(i));
    return u < 0 ? d[2] = d[2] * (1 + u) : d[2] = 1 - (1 - d[2]) * (1 - u), rgb2Hex(hsl2RGB(d));
  }
  var DEF_MDW = 6, MAX_MDW = 15, MIN_MDW = 1, MDW = DEF_MDW;
  function width2px(i) {
    return Math.floor((i + Math.round(128 / MDW) / 256) * MDW);
  }
  function px2char(i) {
    return Math.floor((i - 5) / MDW * 100 + 0.5) / 100;
  }
  function char2width(i) {
    return Math.round((i * MDW + 5) / MDW * 256) / 256;
  }
  function cycle_width(i) {
    return char2width(px2char(width2px(i)));
  }
  function find_mdw_colw(i) {
    var u = Math.abs(i - cycle_width(i)), d = MDW;
    if (u > 5e-3) for (MDW = MIN_MDW; MDW < MAX_MDW; ++MDW) Math.abs(i - cycle_width(i)) <= u && (u = Math.abs(i - cycle_width(i)), d = MDW);
    MDW = d;
  }
  function process_col(i) {
    i.width ? (i.wpx = width2px(i.width), i.wch = px2char(i.wpx), i.MDW = MDW) : i.wpx ? (i.wch = px2char(i.wpx), i.width = char2width(i.wch), i.MDW = MDW) : typeof i.wch == "number" && (i.width = char2width(i.wch), i.wpx = width2px(i.width), i.MDW = MDW), i.customWidth && delete i.customWidth;
  }
  var DEF_PPI = 96, PPI = DEF_PPI;
  function px2pt(i) {
    return i * 96 / PPI;
  }
  function pt2px(i) {
    return i * PPI / 96;
  }
  var XLMLPatternTypeMap = {
    None: "none",
    Solid: "solid",
    Gray50: "mediumGray",
    Gray75: "darkGray",
    Gray25: "lightGray",
    HorzStripe: "darkHorizontal",
    VertStripe: "darkVertical",
    ReverseDiagStripe: "darkDown",
    DiagStripe: "darkUp",
    DiagCross: "darkGrid",
    ThickDiagCross: "darkTrellis",
    ThinHorzStripe: "lightHorizontal",
    ThinVertStripe: "lightVertical",
    ThinReverseDiagStripe: "lightDown",
    ThinHorzCross: "lightGrid"
  };
  function parse_borders(i, u, d, f) {
    u.Borders = [];
    var p = {}, m = false;
    (i[0].match(tagregex) || []).forEach(function(h) {
      var g = parsexmltag(h);
      switch (strip_ns(g[0])) {
        case "<borders":
        case "<borders>":
        case "</borders>":
          break;
        case "<border":
        case "<border>":
        case "<border/>":
          p = {}, g.diagonalUp && (p.diagonalUp = parsexmlbool(g.diagonalUp)), g.diagonalDown && (p.diagonalDown = parsexmlbool(g.diagonalDown)), u.Borders.push(p);
          break;
        case "</border>":
          break;
        case "<left/>":
          break;
        case "<left":
        case "<left>":
          break;
        case "</left>":
          break;
        case "<right/>":
          break;
        case "<right":
        case "<right>":
          break;
        case "</right>":
          break;
        case "<top/>":
          break;
        case "<top":
        case "<top>":
          break;
        case "</top>":
          break;
        case "<bottom/>":
          break;
        case "<bottom":
        case "<bottom>":
          break;
        case "</bottom>":
          break;
        case "<diagonal":
        case "<diagonal>":
        case "<diagonal/>":
          break;
        case "</diagonal>":
          break;
        case "<horizontal":
        case "<horizontal>":
        case "<horizontal/>":
          break;
        case "</horizontal>":
          break;
        case "<vertical":
        case "<vertical>":
        case "<vertical/>":
          break;
        case "</vertical>":
          break;
        case "<start":
        case "<start>":
        case "<start/>":
          break;
        case "</start>":
          break;
        case "<end":
        case "<end>":
        case "<end/>":
          break;
        case "</end>":
          break;
        case "<color":
        case "<color>":
          break;
        case "<color/>":
        case "</color>":
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
          break;
        case "<ext":
          m = true;
          break;
        case "</ext>":
          m = false;
          break;
        default:
          if (f && f.WTF && !m) throw new Error("unrecognized " + g[0] + " in borders");
      }
    });
  }
  function parse_fills(i, u, d, f) {
    u.Fills = [];
    var p = {}, m = false;
    (i[0].match(tagregex) || []).forEach(function(h) {
      var g = parsexmltag(h);
      switch (strip_ns(g[0])) {
        case "<fills":
        case "<fills>":
        case "</fills>":
          break;
        case "<fill>":
        case "<fill":
        case "<fill/>":
          p = {}, u.Fills.push(p);
          break;
        case "</fill>":
          break;
        case "<gradientFill>":
          break;
        case "<gradientFill":
        case "</gradientFill>":
          u.Fills.push(p), p = {};
          break;
        case "<patternFill":
        case "<patternFill>":
          g.patternType && (p.patternType = g.patternType);
          break;
        case "<patternFill/>":
        case "</patternFill>":
          break;
        case "<bgColor":
          p.bgColor || (p.bgColor = {}), g.indexed && (p.bgColor.indexed = parseInt(g.indexed, 10)), g.theme && (p.bgColor.theme = parseInt(g.theme, 10)), g.tint && (p.bgColor.tint = parseFloat(g.tint)), g.rgb && (p.bgColor.rgb = g.rgb.slice(-6));
          break;
        case "<bgColor/>":
        case "</bgColor>":
          break;
        case "<fgColor":
          p.fgColor || (p.fgColor = {}), g.theme && (p.fgColor.theme = parseInt(g.theme, 10)), g.tint && (p.fgColor.tint = parseFloat(g.tint)), g.rgb != null && (p.fgColor.rgb = g.rgb.slice(-6));
          break;
        case "<fgColor/>":
        case "</fgColor>":
          break;
        case "<stop":
        case "<stop/>":
          break;
        case "</stop>":
          break;
        case "<color":
        case "<color/>":
          break;
        case "</color>":
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
          break;
        case "<ext":
          m = true;
          break;
        case "</ext>":
          m = false;
          break;
        default:
          if (f && f.WTF && !m) throw new Error("unrecognized " + g[0] + " in fills");
      }
    });
  }
  function parse_fonts(i, u, d, f) {
    u.Fonts = [];
    var p = {}, m = false;
    (i[0].match(tagregex) || []).forEach(function(h) {
      var g = parsexmltag(h);
      switch (strip_ns(g[0])) {
        case "<fonts":
        case "<fonts>":
        case "</fonts>":
          break;
        case "<font":
        case "<font>":
          break;
        case "</font>":
        case "<font/>":
          u.Fonts.push(p), p = {};
          break;
        case "<name":
          g.val && (p.name = utf8read(g.val));
          break;
        case "<name/>":
        case "</name>":
          break;
        case "<b":
          p.bold = g.val ? parsexmlbool(g.val) : 1;
          break;
        case "<b/>":
          p.bold = 1;
          break;
        case "<i":
          p.italic = g.val ? parsexmlbool(g.val) : 1;
          break;
        case "<i/>":
          p.italic = 1;
          break;
        case "<u":
          switch (g.val) {
            case "none":
              p.underline = 0;
              break;
            case "single":
              p.underline = 1;
              break;
            case "double":
              p.underline = 2;
              break;
            case "singleAccounting":
              p.underline = 33;
              break;
            case "doubleAccounting":
              p.underline = 34;
              break;
          }
          break;
        case "<u/>":
          p.underline = 1;
          break;
        case "<strike":
          p.strike = g.val ? parsexmlbool(g.val) : 1;
          break;
        case "<strike/>":
          p.strike = 1;
          break;
        case "<outline":
          p.outline = g.val ? parsexmlbool(g.val) : 1;
          break;
        case "<outline/>":
          p.outline = 1;
          break;
        case "<shadow":
          p.shadow = g.val ? parsexmlbool(g.val) : 1;
          break;
        case "<shadow/>":
          p.shadow = 1;
          break;
        case "<condense":
          p.condense = g.val ? parsexmlbool(g.val) : 1;
          break;
        case "<condense/>":
          p.condense = 1;
          break;
        case "<extend":
          p.extend = g.val ? parsexmlbool(g.val) : 1;
          break;
        case "<extend/>":
          p.extend = 1;
          break;
        case "<sz":
          g.val && (p.sz = +g.val);
          break;
        case "<sz/>":
        case "</sz>":
          break;
        case "<vertAlign":
          g.val && (p.vertAlign = g.val);
          break;
        case "<vertAlign/>":
        case "</vertAlign>":
          break;
        case "<family":
          g.val && (p.family = parseInt(g.val, 10));
          break;
        case "<family/>":
        case "</family>":
          break;
        case "<scheme":
          g.val && (p.scheme = g.val);
          break;
        case "<scheme/>":
        case "</scheme>":
          break;
        case "<charset":
          if (g.val == "1") break;
          g.codepage = CS2CP[parseInt(g.val, 10)];
          break;
        case "<color":
          if (p.color || (p.color = {}), g.auto && (p.color.auto = parsexmlbool(g.auto)), g.rgb) p.color.rgb = g.rgb.slice(-6);
          else if (g.indexed) {
            p.color.index = parseInt(g.indexed, 10);
            var v = XLSIcv[p.color.index];
            p.color.index == 81 && (v = XLSIcv[1]), v || (v = XLSIcv[1]), p.color.rgb = v[0].toString(16) + v[1].toString(16) + v[2].toString(16);
          } else g.theme && (p.color.theme = parseInt(g.theme, 10), g.tint && (p.color.tint = parseFloat(g.tint)), g.theme && d.themeElements && d.themeElements.clrScheme && (p.color.rgb = rgb_tint(d.themeElements.clrScheme[p.color.theme].rgb, p.color.tint || 0)));
          break;
        case "<color/>":
        case "</color>":
          break;
        case "<AlternateContent":
          m = true;
          break;
        case "</AlternateContent>":
          m = false;
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
          break;
        case "<ext":
          m = true;
          break;
        case "</ext>":
          m = false;
          break;
        default:
          if (f && f.WTF && !m) throw new Error("unrecognized " + g[0] + " in fonts");
      }
    });
  }
  function parse_numFmts(i, u, d) {
    u.NumberFmt = [];
    for (var f = keys$1(table_fmt), p = 0; p < f.length; ++p) u.NumberFmt[f[p]] = table_fmt[f[p]];
    var m = i[0].match(tagregex);
    if (m) for (p = 0; p < m.length; ++p) {
      var h = parsexmltag(m[p]);
      switch (strip_ns(h[0])) {
        case "<numFmts":
        case "</numFmts>":
        case "<numFmts/>":
        case "<numFmts>":
          break;
        case "<numFmt":
          {
            var g = unescapexml(utf8read(h.formatCode)), v = parseInt(h.numFmtId, 10);
            if (u.NumberFmt[v] = g, v > 0) {
              if (v > 392) {
                for (v = 392; v > 60 && u.NumberFmt[v] != null; --v) ;
                u.NumberFmt[v] = g;
              }
              SSF_load(g, v);
            }
          }
          break;
        case "</numFmt>":
          break;
        default:
          if (d.WTF) throw new Error("unrecognized " + h[0] + " in numFmts");
      }
    }
  }
  function write_numFmts(i) {
    var u = [
      "<numFmts>"
    ];
    return [
      [
        5,
        8
      ],
      [
        23,
        26
      ],
      [
        41,
        44
      ],
      [
        50,
        392
      ]
    ].forEach(function(d) {
      for (var f = d[0]; f <= d[1]; ++f) i[f] != null && (u[u.length] = writextag("numFmt", null, {
        numFmtId: f,
        formatCode: escapexml(i[f])
      }));
    }), u.length === 1 ? "" : (u[u.length] = "</numFmts>", u[0] = writextag("numFmts", null, {
      count: u.length - 2
    }).replace("/>", ">"), u.join(""));
  }
  var cellXF_uint = [
    "numFmtId",
    "fillId",
    "fontId",
    "borderId",
    "xfId"
  ], cellXF_bool = [
    "applyAlignment",
    "applyBorder",
    "applyFill",
    "applyFont",
    "applyNumberFormat",
    "applyProtection",
    "pivotButton",
    "quotePrefix"
  ];
  function parse_cellXfs(i, u, d) {
    u.CellXf = [];
    var f, p = false;
    (i[0].match(tagregex) || []).forEach(function(m) {
      var h = parsexmltag(m), g = 0;
      switch (strip_ns(h[0])) {
        case "<cellXfs":
        case "<cellXfs>":
        case "<cellXfs/>":
        case "</cellXfs>":
          break;
        case "<xf":
        case "<xf/>":
          for (f = h, delete f[0], g = 0; g < cellXF_uint.length; ++g) f[cellXF_uint[g]] && (f[cellXF_uint[g]] = parseInt(f[cellXF_uint[g]], 10));
          for (g = 0; g < cellXF_bool.length; ++g) f[cellXF_bool[g]] && (f[cellXF_bool[g]] = parsexmlbool(f[cellXF_bool[g]]));
          if (u.NumberFmt && f.numFmtId > 392) {
            for (g = 392; g > 60; --g) if (u.NumberFmt[f.numFmtId] == u.NumberFmt[g]) {
              f.numFmtId = g;
              break;
            }
          }
          u.CellXf.push(f);
          break;
        case "</xf>":
          break;
        case "<alignment":
        case "<alignment/>":
          var v = {};
          h.vertical && (v.vertical = h.vertical), h.horizontal && (v.horizontal = h.horizontal), h.textRotation != null && (v.textRotation = h.textRotation), h.indent && (v.indent = h.indent), h.wrapText && (v.wrapText = parsexmlbool(h.wrapText)), f.alignment = v;
          break;
        case "</alignment>":
          break;
        case "<protection":
          break;
        case "</protection>":
        case "<protection/>":
          break;
        case "<AlternateContent":
          p = true;
          break;
        case "</AlternateContent>":
          p = false;
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
          break;
        case "<ext":
          p = true;
          break;
        case "</ext>":
          p = false;
          break;
        default:
          if (d && d.WTF && !p) throw new Error("unrecognized " + h[0] + " in cellXfs");
      }
    });
  }
  function write_cellXfs(i) {
    var u = [];
    return u[u.length] = writextag("cellXfs", null), i.forEach(function(d) {
      u[u.length] = writextag("xf", null, d);
    }), u[u.length] = "</cellXfs>", u.length === 2 ? "" : (u[0] = writextag("cellXfs", null, {
      count: u.length - 2
    }).replace("/>", ">"), u.join(""));
  }
  var parse_sty_xml = /* @__PURE__ */ (function() {
    var u = /<(?:\w+:)?numFmts([^>]*)>[\S\s]*?<\/(?:\w+:)?numFmts>/, d = /<(?:\w+:)?cellXfs([^>]*)>[\S\s]*?<\/(?:\w+:)?cellXfs>/, f = /<(?:\w+:)?fills([^>]*)>[\S\s]*?<\/(?:\w+:)?fills>/, p = /<(?:\w+:)?fonts([^>]*)>[\S\s]*?<\/(?:\w+:)?fonts>/, m = /<(?:\w+:)?borders([^>]*)>[\S\s]*?<\/(?:\w+:)?borders>/;
    return function(g, v, A) {
      var b = {};
      if (!g) return b;
      g = g.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
      var E;
      return (E = g.match(u)) && parse_numFmts(E, b, A), (E = g.match(p)) && parse_fonts(E, b, v, A), (E = g.match(f)) && parse_fills(E, b, v, A), (E = g.match(m)) && parse_borders(E, b, v, A), (E = g.match(d)) && parse_cellXfs(E, b, A), b;
    };
  })();
  function write_sty_xml(i, u) {
    var d = [
      XML_HEADER,
      writextag("styleSheet", null, {
        xmlns: XMLNS_main[0],
        "xmlns:vt": XMLNS.vt
      })
    ], f;
    return i.SSF && (f = write_numFmts(i.SSF)) != null && (d[d.length] = f), d[d.length] = '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>', d[d.length] = '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>', d[d.length] = '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>', d[d.length] = '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>', (f = write_cellXfs(u.cellXfs)) && (d[d.length] = f), d[d.length] = '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>', d[d.length] = '<dxfs count="0"/>', d[d.length] = '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>', d.length > 2 && (d[d.length] = "</styleSheet>", d[1] = d[1].replace("/>", ">")), d.join("");
  }
  function parse_BrtFmt(i, u) {
    var d = i.read_shift(2), f = parse_XLWideString(i);
    return [
      d,
      f
    ];
  }
  function write_BrtFmt(i, u, d) {
    d || (d = new_buf(6 + 4 * u.length)), d.write_shift(2, i), write_XLWideString(u, d);
    var f = d.length > d.l ? d.slice(0, d.l) : d;
    return d.l == null && (d.l = d.length), f;
  }
  function parse_BrtFont(i, u, d) {
    var f = {};
    f.sz = i.read_shift(2) / 20;
    var p = parse_FontFlags(i);
    p.fItalic && (f.italic = 1), p.fCondense && (f.condense = 1), p.fExtend && (f.extend = 1), p.fShadow && (f.shadow = 1), p.fOutline && (f.outline = 1), p.fStrikeout && (f.strike = 1);
    var m = i.read_shift(2);
    switch (m === 700 && (f.bold = 1), i.read_shift(2)) {
      case 1:
        f.vertAlign = "superscript";
        break;
      case 2:
        f.vertAlign = "subscript";
        break;
    }
    var h = i.read_shift(1);
    h != 0 && (f.underline = h);
    var g = i.read_shift(1);
    g > 0 && (f.family = g);
    var v = i.read_shift(1);
    switch (v > 0 && (f.charset = v), i.l++, f.color = parse_BrtColor(i), i.read_shift(1)) {
      case 1:
        f.scheme = "major";
        break;
      case 2:
        f.scheme = "minor";
        break;
    }
    return f.name = parse_XLWideString(i), f;
  }
  function write_BrtFont(i, u) {
    u || (u = new_buf(153)), u.write_shift(2, i.sz * 20), write_FontFlags(i, u), u.write_shift(2, i.bold ? 700 : 400);
    var d = 0;
    i.vertAlign == "superscript" ? d = 1 : i.vertAlign == "subscript" && (d = 2), u.write_shift(2, d), u.write_shift(1, i.underline || 0), u.write_shift(1, i.family || 0), u.write_shift(1, i.charset || 0), u.write_shift(1, 0), write_BrtColor(i.color, u);
    var f = 0;
    return f = 2, u.write_shift(1, f), write_XLWideString(i.name, u), u.length > u.l ? u.slice(0, u.l) : u;
  }
  var XLSBFillPTNames = [
    "none",
    "solid",
    "mediumGray",
    "darkGray",
    "lightGray",
    "darkHorizontal",
    "darkVertical",
    "darkDown",
    "darkUp",
    "darkGrid",
    "darkTrellis",
    "lightHorizontal",
    "lightVertical",
    "lightDown",
    "lightUp",
    "lightGrid",
    "lightTrellis",
    "gray125",
    "gray0625"
  ], rev_XLSBFillPTNames, parse_BrtFill = parsenoop;
  function write_BrtFill(i, u) {
    u || (u = new_buf(84)), rev_XLSBFillPTNames || (rev_XLSBFillPTNames = evert(XLSBFillPTNames));
    var d = rev_XLSBFillPTNames[i.patternType];
    d == null && (d = 40), u.write_shift(4, d);
    var f = 0;
    if (d != 40) for (write_BrtColor({
      auto: 1
    }, u), write_BrtColor({
      auto: 1
    }, u); f < 12; ++f) u.write_shift(4, 0);
    else {
      for (; f < 4; ++f) u.write_shift(4, 0);
      for (; f < 12; ++f) u.write_shift(4, 0);
    }
    return u.length > u.l ? u.slice(0, u.l) : u;
  }
  function parse_BrtXF(i, u) {
    var d = i.l + u, f = i.read_shift(2), p = i.read_shift(2);
    return i.l = d, {
      ixfe: f,
      numFmtId: p
    };
  }
  function write_BrtXF(i, u, d) {
    d || (d = new_buf(16)), d.write_shift(2, u || 0), d.write_shift(2, i.numFmtId || 0), d.write_shift(2, 0), d.write_shift(2, 0), d.write_shift(2, 0), d.write_shift(1, 0), d.write_shift(1, 0);
    var f = 0;
    return d.write_shift(1, f), d.write_shift(1, 0), d.write_shift(1, 0), d.write_shift(1, 0), d;
  }
  function write_Blxf(i, u) {
    return u || (u = new_buf(10)), u.write_shift(1, 0), u.write_shift(1, 0), u.write_shift(4, 0), u.write_shift(4, 0), u;
  }
  var parse_BrtBorder = parsenoop;
  function write_BrtBorder(i, u) {
    return u || (u = new_buf(51)), u.write_shift(1, 0), write_Blxf(null, u), write_Blxf(null, u), write_Blxf(null, u), write_Blxf(null, u), write_Blxf(null, u), u.length > u.l ? u.slice(0, u.l) : u;
  }
  function write_BrtStyle(i, u) {
    return u || (u = new_buf(52)), u.write_shift(4, i.xfId), u.write_shift(2, 1), u.write_shift(1, 0), u.write_shift(1, 0), write_XLNullableWideString(i.name || "", u), u.length > u.l ? u.slice(0, u.l) : u;
  }
  function write_BrtBeginTableStyles(i, u, d) {
    var f = new_buf(2052);
    return f.write_shift(4, i), write_XLNullableWideString(u, f), write_XLNullableWideString(d, f), f.length > f.l ? f.slice(0, f.l) : f;
  }
  function parse_sty_bin(i, u, d) {
    var f = {};
    f.NumberFmt = [];
    for (var p in table_fmt) f.NumberFmt[p] = table_fmt[p];
    f.CellXf = [], f.Fonts = [];
    var m = [], h = false;
    return recordhopper(i, function(v, A, b) {
      switch (b) {
        case 44:
          f.NumberFmt[v[0]] = v[1], SSF_load(v[1], v[0]);
          break;
        case 43:
          f.Fonts.push(v), v.color.theme != null && u && u.themeElements && u.themeElements.clrScheme && (v.color.rgb = rgb_tint(u.themeElements.clrScheme[v.color.theme].rgb, v.color.tint || 0));
          break;
        case 1025:
          break;
        case 45:
          break;
        case 46:
          break;
        case 47:
          m[m.length - 1] == 617 && f.CellXf.push(v);
          break;
        case 48:
        case 507:
        case 572:
        case 475:
          break;
        case 1171:
        case 2102:
        case 1130:
        case 512:
        case 2095:
        case 3072:
          break;
        case 35:
          h = true;
          break;
        case 36:
          h = false;
          break;
        case 37:
          m.push(b), h = true;
          break;
        case 38:
          m.pop(), h = false;
          break;
        default:
          if (A.T > 0) m.push(b);
          else if (A.T < 0) m.pop();
          else if (!h || d.WTF && m[m.length - 1] != 37) throw new Error("Unexpected record 0x" + b.toString(16));
      }
    }), f;
  }
  function write_FMTS_bin(i, u) {
    if (u) {
      var d = 0;
      [
        [
          5,
          8
        ],
        [
          23,
          26
        ],
        [
          41,
          44
        ],
        [
          50,
          392
        ]
      ].forEach(function(f) {
        for (var p = f[0]; p <= f[1]; ++p) u[p] != null && ++d;
      }), d != 0 && (write_record(i, 615, write_UInt32LE(d)), [
        [
          5,
          8
        ],
        [
          23,
          26
        ],
        [
          41,
          44
        ],
        [
          50,
          392
        ]
      ].forEach(function(f) {
        for (var p = f[0]; p <= f[1]; ++p) u[p] != null && write_record(i, 44, write_BrtFmt(p, u[p]));
      }), write_record(i, 616));
    }
  }
  function write_FONTS_bin(i) {
    var u = 1;
    write_record(i, 611, write_UInt32LE(u)), write_record(i, 43, write_BrtFont({
      sz: 12,
      color: {
        theme: 1
      },
      name: "Calibri",
      family: 2
    })), write_record(i, 612);
  }
  function write_FILLS_bin(i) {
    var u = 2;
    write_record(i, 603, write_UInt32LE(u)), write_record(i, 45, write_BrtFill({
      patternType: "none"
    })), write_record(i, 45, write_BrtFill({
      patternType: "gray125"
    })), write_record(i, 604);
  }
  function write_BORDERS_bin(i) {
    var u = 1;
    write_record(i, 613, write_UInt32LE(u)), write_record(i, 46, write_BrtBorder()), write_record(i, 614);
  }
  function write_CELLSTYLEXFS_bin(i) {
    var u = 1;
    write_record(i, 626, write_UInt32LE(u)), write_record(i, 47, write_BrtXF({
      numFmtId: 0
    }, 65535)), write_record(i, 627);
  }
  function write_CELLXFS_bin(i, u) {
    write_record(i, 617, write_UInt32LE(u.length)), u.forEach(function(d) {
      write_record(i, 47, write_BrtXF(d, 0));
    }), write_record(i, 618);
  }
  function write_STYLES_bin(i) {
    var u = 1;
    write_record(i, 619, write_UInt32LE(u)), write_record(i, 48, write_BrtStyle({
      xfId: 0,
      name: "Normal"
    })), write_record(i, 620);
  }
  function write_DXFS_bin(i) {
    var u = 0;
    write_record(i, 505, write_UInt32LE(u)), write_record(i, 506);
  }
  function write_TABLESTYLES_bin(i) {
    var u = 0;
    write_record(i, 508, write_BrtBeginTableStyles(u, "TableStyleMedium9", "PivotStyleMedium4")), write_record(i, 509);
  }
  function write_sty_bin(i, u) {
    var d = buf_array();
    return write_record(d, 278), write_FMTS_bin(d, i.SSF), write_FONTS_bin(d), write_FILLS_bin(d), write_BORDERS_bin(d), write_CELLSTYLEXFS_bin(d), write_CELLXFS_bin(d, u.cellXfs), write_STYLES_bin(d), write_DXFS_bin(d), write_TABLESTYLES_bin(d), write_record(d, 279), d.end();
  }
  var XLSXThemeClrScheme = [
    "</a:lt1>",
    "</a:dk1>",
    "</a:lt2>",
    "</a:dk2>",
    "</a:accent1>",
    "</a:accent2>",
    "</a:accent3>",
    "</a:accent4>",
    "</a:accent5>",
    "</a:accent6>",
    "</a:hlink>",
    "</a:folHlink>"
  ];
  function parse_clrScheme(i, u, d) {
    u.themeElements.clrScheme = [];
    var f = {};
    (i[0].match(tagregex) || []).forEach(function(p) {
      var m = parsexmltag(p);
      switch (m[0]) {
        case "<a:clrScheme":
        case "</a:clrScheme>":
          break;
        case "<a:srgbClr":
          f.rgb = m.val;
          break;
        case "<a:sysClr":
          f.rgb = m.lastClr;
          break;
        case "<a:dk1>":
        case "</a:dk1>":
        case "<a:lt1>":
        case "</a:lt1>":
        case "<a:dk2>":
        case "</a:dk2>":
        case "<a:lt2>":
        case "</a:lt2>":
        case "<a:accent1>":
        case "</a:accent1>":
        case "<a:accent2>":
        case "</a:accent2>":
        case "<a:accent3>":
        case "</a:accent3>":
        case "<a:accent4>":
        case "</a:accent4>":
        case "<a:accent5>":
        case "</a:accent5>":
        case "<a:accent6>":
        case "</a:accent6>":
        case "<a:hlink>":
        case "</a:hlink>":
        case "<a:folHlink>":
        case "</a:folHlink>":
          m[0].charAt(1) === "/" ? (u.themeElements.clrScheme[XLSXThemeClrScheme.indexOf(m[0])] = f, f = {}) : f.name = m[0].slice(3, m[0].length - 1);
          break;
        default:
          if (d && d.WTF) throw new Error("Unrecognized " + m[0] + " in clrScheme");
      }
    });
  }
  function parse_fontScheme() {
  }
  function parse_fmtScheme() {
  }
  var clrsregex = /<a:clrScheme([^>]*)>[\s\S]*<\/a:clrScheme>/, fntsregex = /<a:fontScheme([^>]*)>[\s\S]*<\/a:fontScheme>/, fmtsregex = /<a:fmtScheme([^>]*)>[\s\S]*<\/a:fmtScheme>/;
  function parse_themeElements(i, u, d) {
    u.themeElements = {};
    var f;
    [
      [
        "clrScheme",
        clrsregex,
        parse_clrScheme
      ],
      [
        "fontScheme",
        fntsregex,
        parse_fontScheme
      ],
      [
        "fmtScheme",
        fmtsregex,
        parse_fmtScheme
      ]
    ].forEach(function(p) {
      if (!(f = i.match(p[1]))) throw new Error(p[0] + " not found in themeElements");
      p[2](f, u, d);
    });
  }
  var themeltregex = /<a:themeElements([^>]*)>[\s\S]*<\/a:themeElements>/;
  function parse_theme_xml(i, u) {
    (!i || i.length === 0) && (i = write_theme());
    var d, f = {};
    if (!(d = i.match(themeltregex))) throw new Error("themeElements not found in theme");
    return parse_themeElements(d[0], f, u), f.raw = i, f;
  }
  function write_theme(i, u) {
    if (u && u.themeXLSX) return u.themeXLSX;
    if (i && typeof i.raw == "string") return i.raw;
    var d = [
      XML_HEADER
    ];
    return d[d.length] = '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">', d[d.length] = "<a:themeElements>", d[d.length] = '<a:clrScheme name="Office">', d[d.length] = '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>', d[d.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>', d[d.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>', d[d.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>', d[d.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>', d[d.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>', d[d.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>', d[d.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>', d[d.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>', d[d.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>', d[d.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>', d[d.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>', d[d.length] = "</a:clrScheme>", d[d.length] = '<a:fontScheme name="Office">', d[d.length] = "<a:majorFont>", d[d.length] = '<a:latin typeface="Cambria"/>', d[d.length] = '<a:ea typeface=""/>', d[d.length] = '<a:cs typeface=""/>', d[d.length] = '<a:font script="Jpan" typeface="\uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF"/>', d[d.length] = '<a:font script="Hang" typeface="\uB9D1\uC740 \uACE0\uB515"/>', d[d.length] = '<a:font script="Hans" typeface="\u5B8B\u4F53"/>', d[d.length] = '<a:font script="Hant" typeface="\u65B0\u7D30\u660E\u9AD4"/>', d[d.length] = '<a:font script="Arab" typeface="Times New Roman"/>', d[d.length] = '<a:font script="Hebr" typeface="Times New Roman"/>', d[d.length] = '<a:font script="Thai" typeface="Tahoma"/>', d[d.length] = '<a:font script="Ethi" typeface="Nyala"/>', d[d.length] = '<a:font script="Beng" typeface="Vrinda"/>', d[d.length] = '<a:font script="Gujr" typeface="Shruti"/>', d[d.length] = '<a:font script="Khmr" typeface="MoolBoran"/>', d[d.length] = '<a:font script="Knda" typeface="Tunga"/>', d[d.length] = '<a:font script="Guru" typeface="Raavi"/>', d[d.length] = '<a:font script="Cans" typeface="Euphemia"/>', d[d.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', d[d.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', d[d.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', d[d.length] = '<a:font script="Thaa" typeface="MV Boli"/>', d[d.length] = '<a:font script="Deva" typeface="Mangal"/>', d[d.length] = '<a:font script="Telu" typeface="Gautami"/>', d[d.length] = '<a:font script="Taml" typeface="Latha"/>', d[d.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', d[d.length] = '<a:font script="Orya" typeface="Kalinga"/>', d[d.length] = '<a:font script="Mlym" typeface="Kartika"/>', d[d.length] = '<a:font script="Laoo" typeface="DokChampa"/>', d[d.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', d[d.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', d[d.length] = '<a:font script="Viet" typeface="Times New Roman"/>', d[d.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', d[d.length] = '<a:font script="Geor" typeface="Sylfaen"/>', d[d.length] = "</a:majorFont>", d[d.length] = "<a:minorFont>", d[d.length] = '<a:latin typeface="Calibri"/>', d[d.length] = '<a:ea typeface=""/>', d[d.length] = '<a:cs typeface=""/>', d[d.length] = '<a:font script="Jpan" typeface="\uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF"/>', d[d.length] = '<a:font script="Hang" typeface="\uB9D1\uC740 \uACE0\uB515"/>', d[d.length] = '<a:font script="Hans" typeface="\u5B8B\u4F53"/>', d[d.length] = '<a:font script="Hant" typeface="\u65B0\u7D30\u660E\u9AD4"/>', d[d.length] = '<a:font script="Arab" typeface="Arial"/>', d[d.length] = '<a:font script="Hebr" typeface="Arial"/>', d[d.length] = '<a:font script="Thai" typeface="Tahoma"/>', d[d.length] = '<a:font script="Ethi" typeface="Nyala"/>', d[d.length] = '<a:font script="Beng" typeface="Vrinda"/>', d[d.length] = '<a:font script="Gujr" typeface="Shruti"/>', d[d.length] = '<a:font script="Khmr" typeface="DaunPenh"/>', d[d.length] = '<a:font script="Knda" typeface="Tunga"/>', d[d.length] = '<a:font script="Guru" typeface="Raavi"/>', d[d.length] = '<a:font script="Cans" typeface="Euphemia"/>', d[d.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', d[d.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', d[d.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', d[d.length] = '<a:font script="Thaa" typeface="MV Boli"/>', d[d.length] = '<a:font script="Deva" typeface="Mangal"/>', d[d.length] = '<a:font script="Telu" typeface="Gautami"/>', d[d.length] = '<a:font script="Taml" typeface="Latha"/>', d[d.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', d[d.length] = '<a:font script="Orya" typeface="Kalinga"/>', d[d.length] = '<a:font script="Mlym" typeface="Kartika"/>', d[d.length] = '<a:font script="Laoo" typeface="DokChampa"/>', d[d.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', d[d.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', d[d.length] = '<a:font script="Viet" typeface="Arial"/>', d[d.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', d[d.length] = '<a:font script="Geor" typeface="Sylfaen"/>', d[d.length] = "</a:minorFont>", d[d.length] = "</a:fontScheme>", d[d.length] = '<a:fmtScheme name="Office">', d[d.length] = "<a:fillStyleLst>", d[d.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', d[d.length] = '<a:gradFill rotWithShape="1">', d[d.length] = "<a:gsLst>", d[d.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', d[d.length] = '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', d[d.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', d[d.length] = "</a:gsLst>", d[d.length] = '<a:lin ang="16200000" scaled="1"/>', d[d.length] = "</a:gradFill>", d[d.length] = '<a:gradFill rotWithShape="1">', d[d.length] = "<a:gsLst>", d[d.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>', d[d.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', d[d.length] = "</a:gsLst>", d[d.length] = '<a:lin ang="16200000" scaled="0"/>', d[d.length] = "</a:gradFill>", d[d.length] = "</a:fillStyleLst>", d[d.length] = "<a:lnStyleLst>", d[d.length] = '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>', d[d.length] = '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', d[d.length] = '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', d[d.length] = "</a:lnStyleLst>", d[d.length] = "<a:effectStyleLst>", d[d.length] = "<a:effectStyle>", d[d.length] = "<a:effectLst>", d[d.length] = '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>', d[d.length] = "</a:effectLst>", d[d.length] = "</a:effectStyle>", d[d.length] = "<a:effectStyle>", d[d.length] = "<a:effectLst>", d[d.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', d[d.length] = "</a:effectLst>", d[d.length] = "</a:effectStyle>", d[d.length] = "<a:effectStyle>", d[d.length] = "<a:effectLst>", d[d.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', d[d.length] = "</a:effectLst>", d[d.length] = '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>', d[d.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>', d[d.length] = "</a:effectStyle>", d[d.length] = "</a:effectStyleLst>", d[d.length] = "<a:bgFillStyleLst>", d[d.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', d[d.length] = '<a:gradFill rotWithShape="1">', d[d.length] = "<a:gsLst>", d[d.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', d[d.length] = '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', d[d.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>', d[d.length] = "</a:gsLst>", d[d.length] = '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>', d[d.length] = "</a:gradFill>", d[d.length] = '<a:gradFill rotWithShape="1">', d[d.length] = "<a:gsLst>", d[d.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', d[d.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>', d[d.length] = "</a:gsLst>", d[d.length] = '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>', d[d.length] = "</a:gradFill>", d[d.length] = "</a:bgFillStyleLst>", d[d.length] = "</a:fmtScheme>", d[d.length] = "</a:themeElements>", d[d.length] = "<a:objectDefaults>", d[d.length] = "<a:spDef>", d[d.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>', d[d.length] = "</a:spDef>", d[d.length] = "<a:lnDef>", d[d.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>', d[d.length] = "</a:lnDef>", d[d.length] = "</a:objectDefaults>", d[d.length] = "<a:extraClrSchemeLst/>", d[d.length] = "</a:theme>", d.join("");
  }
  function parse_Theme(i, u, d) {
    var f = i.l + u, p = i.read_shift(4);
    if (p !== 124226) {
      if (!d.cellStyles) {
        i.l = f;
        return;
      }
      var m = i.slice(i.l);
      i.l = f;
      var h;
      try {
        h = zip_read(m, {
          type: "array"
        });
      } catch {
        return;
      }
      var g = getzipstr(h, "theme/theme/theme1.xml", true);
      if (g) return parse_theme_xml(g, d);
    }
  }
  function parse_ColorTheme(i) {
    return i.read_shift(4);
  }
  function parse_FullColorExt(i) {
    var u = {};
    switch (u.xclrType = i.read_shift(2), u.nTintShade = i.read_shift(2), u.xclrType) {
      case 0:
        i.l += 4;
        break;
      case 1:
        u.xclrValue = parse_IcvXF(i, 4);
        break;
      case 2:
        u.xclrValue = parse_LongRGBA(i);
        break;
      case 3:
        u.xclrValue = parse_ColorTheme(i);
        break;
      case 4:
        i.l += 4;
        break;
    }
    return i.l += 8, u;
  }
  function parse_IcvXF(i, u) {
    return parsenoop(i, u);
  }
  function parse_XFExtGradient(i, u) {
    return parsenoop(i, u);
  }
  function parse_ExtProp(i) {
    var u = i.read_shift(2), d = i.read_shift(2) - 4, f = [
      u
    ];
    switch (u) {
      case 4:
      case 5:
      case 7:
      case 8:
      case 9:
      case 10:
      case 11:
      case 13:
        f[1] = parse_FullColorExt(i);
        break;
      case 6:
        f[1] = parse_XFExtGradient(i, d);
        break;
      case 14:
      case 15:
        f[1] = i.read_shift(d === 1 ? 1 : 2);
        break;
      default:
        throw new Error("Unrecognized ExtProp type: " + u + " " + d);
    }
    return f;
  }
  function parse_XFExt(i, u) {
    var d = i.l + u;
    i.l += 2;
    var f = i.read_shift(2);
    i.l += 2;
    for (var p = i.read_shift(2), m = []; p-- > 0; ) m.push(parse_ExtProp(i, d - i.l));
    return {
      ixfe: f,
      ext: m
    };
  }
  function update_xfext(i, u) {
    u.forEach(function(d) {
      d[0];
    });
  }
  function parse_BrtMdtinfo(i, u) {
    return {
      flags: i.read_shift(4),
      version: i.read_shift(4),
      name: parse_XLWideString(i)
    };
  }
  function write_BrtMdtinfo(i) {
    var u = new_buf(12 + 2 * i.name.length);
    return u.write_shift(4, i.flags), u.write_shift(4, i.version), write_XLWideString(i.name, u), u.slice(0, u.l);
  }
  function parse_BrtMdb(i) {
    for (var u = [], d = i.read_shift(4); d-- > 0; ) u.push([
      i.read_shift(4),
      i.read_shift(4)
    ]);
    return u;
  }
  function write_BrtMdb(i) {
    var u = new_buf(4 + 8 * i.length);
    u.write_shift(4, i.length);
    for (var d = 0; d < i.length; ++d) u.write_shift(4, i[d][0]), u.write_shift(4, i[d][1]);
    return u;
  }
  function write_BrtBeginEsfmd(i, u) {
    var d = new_buf(8 + 2 * u.length);
    return d.write_shift(4, i), write_XLWideString(u, d), d.slice(0, d.l);
  }
  function parse_BrtBeginEsmdb(i) {
    return i.l += 4, i.read_shift(4) != 0;
  }
  function write_BrtBeginEsmdb(i, u) {
    var d = new_buf(8);
    return d.write_shift(4, i), d.write_shift(4, 1), d;
  }
  function parse_xlmeta_bin(i, u, d) {
    var f = {
      Types: [],
      Cell: [],
      Value: []
    }, p = d || {}, m = [], h = false, g = 2;
    return recordhopper(i, function(v, A, b) {
      switch (b) {
        case 335:
          f.Types.push({
            name: v.name
          });
          break;
        case 51:
          v.forEach(function(E) {
            g == 1 ? f.Cell.push({
              type: f.Types[E[0] - 1].name,
              index: E[1]
            }) : g == 0 && f.Value.push({
              type: f.Types[E[0] - 1].name,
              index: E[1]
            });
          });
          break;
        case 337:
          g = v ? 1 : 0;
          break;
        case 338:
          g = 2;
          break;
        case 35:
          m.push(b), h = true;
          break;
        case 36:
          m.pop(), h = false;
          break;
        default:
          if (!A.T) {
            if (!h || p.WTF && m[m.length - 1] != 35) throw new Error("Unexpected record 0x" + b.toString(16));
          }
      }
    }), f;
  }
  function write_xlmeta_bin() {
    var i = buf_array();
    return write_record(i, 332), write_record(i, 334, write_UInt32LE(1)), write_record(i, 335, write_BrtMdtinfo({
      name: "XLDAPR",
      version: 12e4,
      flags: 3496657072
    })), write_record(i, 336), write_record(i, 339, write_BrtBeginEsfmd(1, "XLDAPR")), write_record(i, 52), write_record(i, 35, write_UInt32LE(514)), write_record(i, 4096, write_UInt32LE(0)), write_record(i, 4097, writeuint16(1)), write_record(i, 36), write_record(i, 53), write_record(i, 340), write_record(i, 337, write_BrtBeginEsmdb(1)), write_record(i, 51, write_BrtMdb([
      [
        1,
        0
      ]
    ])), write_record(i, 338), write_record(i, 333), i.end();
  }
  function parse_xlmeta_xml(i, u, d) {
    var f = {
      Types: [],
      Cell: [],
      Value: []
    };
    if (!i) return f;
    var p = false, m = 2, h;
    return i.replace(tagregex, function(g) {
      var v = parsexmltag(g);
      switch (strip_ns(v[0])) {
        case "<?xml":
          break;
        case "<metadata":
        case "</metadata>":
          break;
        case "<metadataTypes":
        case "</metadataTypes>":
          break;
        case "<metadataType":
          f.Types.push({
            name: v.name
          });
          break;
        case "</metadataType>":
          break;
        case "<futureMetadata":
          for (var A = 0; A < f.Types.length; ++A) f.Types[A].name == v.name && (h = f.Types[A]);
          break;
        case "</futureMetadata>":
          break;
        case "<bk>":
          break;
        case "</bk>":
          break;
        case "<rc":
          m == 1 ? f.Cell.push({
            type: f.Types[v.t - 1].name,
            index: +v.v
          }) : m == 0 && f.Value.push({
            type: f.Types[v.t - 1].name,
            index: +v.v
          });
          break;
        case "</rc>":
          break;
        case "<cellMetadata":
          m = 1;
          break;
        case "</cellMetadata>":
          m = 2;
          break;
        case "<valueMetadata":
          m = 0;
          break;
        case "</valueMetadata>":
          m = 2;
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
        case "<extLst/>":
          break;
        case "<ext":
          p = true;
          break;
        case "</ext>":
          p = false;
          break;
        case "<rvb":
          if (!h) break;
          h.offsets || (h.offsets = []), h.offsets.push(+v.i);
          break;
        default:
          if (!p && d.WTF) throw new Error("unrecognized " + v[0] + " in metadata");
      }
      return g;
    }), f;
  }
  function write_xlmeta_xml() {
    var i = [
      XML_HEADER
    ];
    return i.push(`<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xlrd="http://schemas.microsoft.com/office/spreadsheetml/2017/richdata" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray">
  <metadataTypes count="1">
    <metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/>
  </metadataTypes>
  <futureMetadata name="XLDAPR" count="1">
    <bk>
      <extLst>
        <ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}">
          <xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/>
        </ext>
      </extLst>
    </bk>
  </futureMetadata>
  <cellMetadata count="1">
    <bk>
      <rc t="1" v="0"/>
    </bk>
  </cellMetadata>
</metadata>`), i.join("");
  }
  function parse_cc_xml(i) {
    var u = [];
    if (!i) return u;
    var d = 1;
    return (i.match(tagregex) || []).forEach(function(f) {
      var p = parsexmltag(f);
      switch (p[0]) {
        case "<?xml":
          break;
        case "<calcChain":
        case "<calcChain>":
        case "</calcChain>":
          break;
        case "<c":
          delete p[0], p.i ? d = p.i : p.i = d, u.push(p);
          break;
      }
    }), u;
  }
  function parse_BrtCalcChainItem$(i) {
    var u = {};
    u.i = i.read_shift(4);
    var d = {};
    d.r = i.read_shift(4), d.c = i.read_shift(4), u.r = encode_cell(d);
    var f = i.read_shift(1);
    return f & 2 && (u.l = "1"), f & 8 && (u.a = "1"), u;
  }
  function parse_cc_bin(i, u, d) {
    var f = [];
    return recordhopper(i, function(m, h, g) {
      switch (g) {
        case 63:
          f.push(m);
          break;
        default:
          if (!h.T) throw new Error("Unexpected record 0x" + g.toString(16));
      }
    }), f;
  }
  function parse_xlink_xml() {
  }
  function parse_xlink_bin(i, u, d, f) {
    if (!i) return i;
    var p = f || {}, m = false;
    recordhopper(i, function(g, v, A) {
      switch (A) {
        case 359:
        case 363:
        case 364:
        case 366:
        case 367:
        case 368:
        case 369:
        case 370:
        case 371:
        case 472:
        case 577:
        case 578:
        case 579:
        case 580:
        case 581:
        case 582:
        case 583:
        case 584:
        case 585:
        case 586:
        case 587:
          break;
        case 35:
          m = true;
          break;
        case 36:
          m = false;
          break;
        default:
          if (!v.T) {
            if (!m || p.WTF) throw new Error("Unexpected record 0x" + A.toString(16));
          }
      }
    }, p);
  }
  function parse_drawing(i, u) {
    if (!i) return "??";
    var d = (i.match(/<c:chart [^>]*r:id="([^"]*)"/) || [
      "",
      ""
    ])[1];
    return u["!id"][d].Target;
  }
  var _shapeid = 1024;
  function write_comments_vml(i, u) {
    for (var d = [
      21600,
      21600
    ], f = [
      "m0,0l0",
      d[1],
      d[0],
      d[1],
      d[0],
      "0xe"
    ].join(","), p = [
      writextag("xml", null, {
        "xmlns:v": XLMLNS.v,
        "xmlns:o": XLMLNS.o,
        "xmlns:x": XLMLNS.x,
        "xmlns:mv": XLMLNS.mv
      }).replace(/\/>/, ">"),
      writextag("o:shapelayout", writextag("o:idmap", null, {
        "v:ext": "edit",
        data: i
      }), {
        "v:ext": "edit"
      }),
      writextag("v:shapetype", [
        writextag("v:stroke", null, {
          joinstyle: "miter"
        }),
        writextag("v:path", null, {
          gradientshapeok: "t",
          "o:connecttype": "rect"
        })
      ].join(""), {
        id: "_x0000_t202",
        "o:spt": 202,
        coordsize: d.join(","),
        path: f
      })
    ]; _shapeid < i * 1e3; ) _shapeid += 1e3;
    return u.forEach(function(m) {
      var h = decode_cell(m[0]), g = {
        color2: "#BEFF82",
        type: "gradient"
      };
      g.type == "gradient" && (g.angle = "-180");
      var v = g.type == "gradient" ? writextag("o:fill", null, {
        type: "gradientUnscaled",
        "v:ext": "view"
      }) : null, A = writextag("v:fill", v, g), b = {
        on: "t",
        obscured: "t"
      };
      ++_shapeid, p = p.concat([
        "<v:shape" + wxt_helper({
          id: "_x0000_s" + _shapeid,
          type: "#_x0000_t202",
          style: "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" + (m[1].hidden ? ";visibility:hidden" : ""),
          fillcolor: "#ECFAD4",
          strokecolor: "#edeaa1"
        }) + ">",
        A,
        writextag("v:shadow", null, b),
        writextag("v:path", null, {
          "o:connecttype": "none"
        }),
        '<v:textbox><div style="text-align:left"></div></v:textbox>',
        '<x:ClientData ObjectType="Note">',
        "<x:MoveWithCells/>",
        "<x:SizeWithCells/>",
        writetag("x:Anchor", [
          h.c + 1,
          0,
          h.r + 1,
          0,
          h.c + 3,
          20,
          h.r + 5,
          20
        ].join(",")),
        writetag("x:AutoFill", "False"),
        writetag("x:Row", String(h.r)),
        writetag("x:Column", String(h.c)),
        m[1].hidden ? "" : "<x:Visible/>",
        "</x:ClientData>",
        "</v:shape>"
      ]);
    }), p.push("</xml>"), p.join("");
  }
  function sheet_insert_comments(i, u, d, f) {
    var p = Array.isArray(i), m;
    u.forEach(function(h) {
      var g = decode_cell(h.ref);
      if (p ? (i[g.r] || (i[g.r] = []), m = i[g.r][g.c]) : m = i[h.ref], !m) {
        m = {
          t: "z"
        }, p ? i[g.r][g.c] = m : i[h.ref] = m;
        var v = safe_decode_range(i["!ref"] || "BDWGO1000001:A1");
        v.s.r > g.r && (v.s.r = g.r), v.e.r < g.r && (v.e.r = g.r), v.s.c > g.c && (v.s.c = g.c), v.e.c < g.c && (v.e.c = g.c);
        var A = encode_range(v);
        A !== i["!ref"] && (i["!ref"] = A);
      }
      m.c || (m.c = []);
      var b = {
        a: h.author,
        t: h.t,
        r: h.r,
        T: d
      };
      h.h && (b.h = h.h);
      for (var E = m.c.length - 1; E >= 0; --E) {
        if (!d && m.c[E].T) return;
        d && !m.c[E].T && m.c.splice(E, 1);
      }
      if (d && f) {
        for (E = 0; E < f.length; ++E) if (b.a == f[E].id) {
          b.a = f[E].name || b.a;
          break;
        }
      }
      m.c.push(b);
    });
  }
  function parse_comments_xml(i, u) {
    if (i.match(/<(?:\w+:)?comments *\/>/)) return [];
    var d = [], f = [], p = i.match(/<(?:\w+:)?authors>([\s\S]*)<\/(?:\w+:)?authors>/);
    p && p[1] && p[1].split(/<\/\w*:?author>/).forEach(function(h) {
      if (!(h === "" || h.trim() === "")) {
        var g = h.match(/<(?:\w+:)?author[^>]*>(.*)/);
        g && d.push(g[1]);
      }
    });
    var m = i.match(/<(?:\w+:)?commentList>([\s\S]*)<\/(?:\w+:)?commentList>/);
    return m && m[1] && m[1].split(/<\/\w*:?comment>/).forEach(function(h) {
      if (!(h === "" || h.trim() === "")) {
        var g = h.match(/<(?:\w+:)?comment[^>]*>/);
        if (g) {
          var v = parsexmltag(g[0]), A = {
            author: v.authorId && d[v.authorId] || "sheetjsghost",
            ref: v.ref,
            guid: v.guid
          }, b = decode_cell(v.ref);
          if (!(u.sheetRows && u.sheetRows <= b.r)) {
            var E = h.match(/<(?:\w+:)?text>([\s\S]*)<\/(?:\w+:)?text>/), j = !!E && !!E[1] && parse_si(E[1]) || {
              r: "",
              t: "",
              h: ""
            };
            A.r = j.r, j.r == "<t></t>" && (j.t = j.h = ""), A.t = (j.t || "").replace(/\r\n/g, `
`).replace(/\r/g, `
`), u.cellHTML && (A.h = j.h), f.push(A);
          }
        }
      }
    }), f;
  }
  function write_comments_xml(i) {
    var u = [
      XML_HEADER,
      writextag("comments", null, {
        xmlns: XMLNS_main[0]
      })
    ], d = [];
    return u.push("<authors>"), i.forEach(function(f) {
      f[1].forEach(function(p) {
        var m = escapexml(p.a);
        d.indexOf(m) == -1 && (d.push(m), u.push("<author>" + m + "</author>")), p.T && p.ID && d.indexOf("tc=" + p.ID) == -1 && (d.push("tc=" + p.ID), u.push("<author>tc=" + p.ID + "</author>"));
      });
    }), d.length == 0 && (d.push("SheetJ5"), u.push("<author>SheetJ5</author>")), u.push("</authors>"), u.push("<commentList>"), i.forEach(function(f) {
      var p = 0, m = [];
      if (f[1][0] && f[1][0].T && f[1][0].ID ? p = d.indexOf("tc=" + f[1][0].ID) : f[1].forEach(function(v) {
        v.a && (p = d.indexOf(escapexml(v.a))), m.push(v.t || "");
      }), u.push('<comment ref="' + f[0] + '" authorId="' + p + '"><text>'), m.length <= 1) u.push(writetag("t", escapexml(m[0] || "")));
      else {
        for (var h = `Comment:
    ` + m[0] + `
`, g = 1; g < m.length; ++g) h += `Reply:
    ` + m[g] + `
`;
        u.push(writetag("t", escapexml(h)));
      }
      u.push("</text></comment>");
    }), u.push("</commentList>"), u.length > 2 && (u[u.length] = "</comments>", u[1] = u[1].replace("/>", ">")), u.join("");
  }
  function parse_tcmnt_xml(i, u) {
    var d = [], f = false, p = {}, m = 0;
    return i.replace(tagregex, function(g, v) {
      var A = parsexmltag(g);
      switch (strip_ns(A[0])) {
        case "<?xml":
          break;
        case "<ThreadedComments":
          break;
        case "</ThreadedComments>":
          break;
        case "<threadedComment":
          p = {
            author: A.personId,
            guid: A.id,
            ref: A.ref,
            T: 1
          };
          break;
        case "</threadedComment>":
          p.t != null && d.push(p);
          break;
        case "<text>":
        case "<text":
          m = v + g.length;
          break;
        case "</text>":
          p.t = i.slice(m, v).replace(/\r\n/g, `
`).replace(/\r/g, `
`);
          break;
        case "<mentions":
        case "<mentions>":
          f = true;
          break;
        case "</mentions>":
          f = false;
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
        case "<extLst/>":
          break;
        case "<ext":
          f = true;
          break;
        case "</ext>":
          f = false;
          break;
        default:
          if (!f && u.WTF) throw new Error("unrecognized " + A[0] + " in threaded comments");
      }
      return g;
    }), d;
  }
  function write_tcmnt_xml(i, u, d) {
    var f = [
      XML_HEADER,
      writextag("ThreadedComments", null, {
        xmlns: XMLNS.TCMNT
      }).replace(/[\/]>/, ">")
    ];
    return i.forEach(function(p) {
      var m = "";
      (p[1] || []).forEach(function(h, g) {
        if (!h.T) {
          delete h.ID;
          return;
        }
        h.a && u.indexOf(h.a) == -1 && u.push(h.a);
        var v = {
          ref: p[0],
          id: "{54EE7951-7262-4200-6969-" + ("000000000000" + d.tcid++).slice(-12) + "}"
        };
        g == 0 ? m = v.id : v.parentId = m, h.ID = v.id, h.a && (v.personId = "{54EE7950-7262-4200-6969-" + ("000000000000" + u.indexOf(h.a)).slice(-12) + "}"), f.push(writextag("threadedComment", writetag("text", h.t || ""), v));
      });
    }), f.push("</ThreadedComments>"), f.join("");
  }
  function parse_people_xml(i, u) {
    var d = [], f = false;
    return i.replace(tagregex, function(m) {
      var h = parsexmltag(m);
      switch (strip_ns(h[0])) {
        case "<?xml":
          break;
        case "<personList":
          break;
        case "</personList>":
          break;
        case "<person":
          d.push({
            name: h.displayname,
            id: h.id
          });
          break;
        case "</person>":
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
        case "<extLst/>":
          break;
        case "<ext":
          f = true;
          break;
        case "</ext>":
          f = false;
          break;
        default:
          if (!f && u.WTF) throw new Error("unrecognized " + h[0] + " in threaded comments");
      }
      return m;
    }), d;
  }
  function write_people_xml(i) {
    var u = [
      XML_HEADER,
      writextag("personList", null, {
        xmlns: XMLNS.TCMNT,
        "xmlns:x": XMLNS_main[0]
      }).replace(/[\/]>/, ">")
    ];
    return i.forEach(function(d, f) {
      u.push(writextag("person", null, {
        displayName: d,
        id: "{54EE7950-7262-4200-6969-" + ("000000000000" + f).slice(-12) + "}",
        userId: d,
        providerId: "None"
      }));
    }), u.push("</personList>"), u.join("");
  }
  function parse_BrtBeginComment(i) {
    var u = {};
    u.iauthor = i.read_shift(4);
    var d = parse_UncheckedRfX(i);
    return u.rfx = d.s, u.ref = encode_cell(d.s), i.l += 16, u;
  }
  function write_BrtBeginComment(i, u) {
    return u == null && (u = new_buf(36)), u.write_shift(4, i[1].iauthor), write_UncheckedRfX(i[0], u), u.write_shift(4, 0), u.write_shift(4, 0), u.write_shift(4, 0), u.write_shift(4, 0), u;
  }
  var parse_BrtCommentAuthor = parse_XLWideString;
  function write_BrtCommentAuthor(i) {
    return write_XLWideString(i.slice(0, 54));
  }
  function parse_comments_bin(i, u) {
    var d = [], f = [], p = {}, m = false;
    return recordhopper(i, function(g, v, A) {
      switch (A) {
        case 632:
          f.push(g);
          break;
        case 635:
          p = g;
          break;
        case 637:
          p.t = g.t, p.h = g.h, p.r = g.r;
          break;
        case 636:
          if (p.author = f[p.iauthor], delete p.iauthor, u.sheetRows && p.rfx && u.sheetRows <= p.rfx.r) break;
          p.t || (p.t = ""), delete p.rfx, d.push(p);
          break;
        case 3072:
          break;
        case 35:
          m = true;
          break;
        case 36:
          m = false;
          break;
        case 37:
          break;
        case 38:
          break;
        default:
          if (!v.T) {
            if (!m || u.WTF) throw new Error("Unexpected record 0x" + A.toString(16));
          }
      }
    }), d;
  }
  function write_comments_bin(i) {
    var u = buf_array(), d = [];
    return write_record(u, 628), write_record(u, 630), i.forEach(function(f) {
      f[1].forEach(function(p) {
        d.indexOf(p.a) > -1 || (d.push(p.a.slice(0, 54)), write_record(u, 632, write_BrtCommentAuthor(p.a)));
      });
    }), write_record(u, 631), write_record(u, 633), i.forEach(function(f) {
      f[1].forEach(function(p) {
        p.iauthor = d.indexOf(p.a);
        var m = {
          s: decode_cell(f[0]),
          e: decode_cell(f[0])
        };
        write_record(u, 635, write_BrtBeginComment([
          m,
          p
        ])), p.t && p.t.length > 0 && write_record(u, 637, write_BrtCommentText(p)), write_record(u, 636), delete p.iauthor;
      });
    }), write_record(u, 634), write_record(u, 629), u.end();
  }
  var CT_VBA = "application/vnd.ms-office.vbaProject";
  function make_vba_xls(i) {
    var u = CFB.utils.cfb_new({
      root: "R"
    });
    return i.FullPaths.forEach(function(d, f) {
      if (!(d.slice(-1) === "/" || !d.match(/_VBA_PROJECT_CUR/))) {
        var p = d.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
        CFB.utils.cfb_add(u, p, i.FileIndex[f].content);
      }
    }), CFB.write(u);
  }
  function fill_vba_xls(i, u) {
    u.FullPaths.forEach(function(d, f) {
      if (f != 0) {
        var p = d.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
        p.slice(-1) !== "/" && CFB.utils.cfb_add(i, p, u.FileIndex[f].content);
      }
    });
  }
  var VBAFMTS = [
    "xlsb",
    "xlsm",
    "xlam",
    "biff8",
    "xla"
  ];
  function parse_ds_bin() {
    return {
      "!type": "dialog"
    };
  }
  function parse_ds_xml() {
    return {
      "!type": "dialog"
    };
  }
  function parse_ms_bin() {
    return {
      "!type": "macro"
    };
  }
  function parse_ms_xml() {
    return {
      "!type": "macro"
    };
  }
  var rc_to_a1 = /* @__PURE__ */ (function() {
    var i = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, u = {
      r: 0,
      c: 0
    };
    function d(f, p, m, h) {
      var g = false, v = false;
      m.length == 0 ? v = true : m.charAt(0) == "[" && (v = true, m = m.slice(1, -1)), h.length == 0 ? g = true : h.charAt(0) == "[" && (g = true, h = h.slice(1, -1));
      var A = m.length > 0 ? parseInt(m, 10) | 0 : 0, b = h.length > 0 ? parseInt(h, 10) | 0 : 0;
      return g ? b += u.c : --b, v ? A += u.r : --A, p + (g ? "" : "$") + encode_col(b) + (v ? "" : "$") + encode_row(A);
    }
    return function(p, m) {
      return u = m, p.replace(i, d);
    };
  })(), crefregex = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g, a1_to_rc = /* @__PURE__ */ (function() {
    return function(u, d) {
      return u.replace(crefregex, function(f, p, m, h, g, v) {
        var A = decode_col(h) - (m ? 0 : d.c), b = decode_row(v) - (g ? 0 : d.r), E = b == 0 ? "" : g ? b + 1 : "[" + b + "]", j = A == 0 ? "" : m ? A + 1 : "[" + A + "]";
        return p + "R" + E + "C" + j;
      });
    };
  })();
  function shift_formula_str(i, u) {
    return i.replace(crefregex, function(d, f, p, m, h, g) {
      return f + (p == "$" ? p + m : encode_col(decode_col(m) + u.c)) + (h == "$" ? h + g : encode_row(decode_row(g) + u.r));
    });
  }
  function shift_formula_xlsx(i, u, d) {
    var f = decode_range(u), p = f.s, m = decode_cell(d), h = {
      r: m.r - p.r,
      c: m.c - p.c
    };
    return shift_formula_str(i, h);
  }
  function fuzzyfmla(i) {
    return i.length != 1;
  }
  function _xlfn(i) {
    return i.replace(/_xlfn\./g, "");
  }
  function parseread1(i) {
    i.l += 1;
  }
  function parse_ColRelU(i, u) {
    var d = i.read_shift(2);
    return [
      d & 16383,
      d >> 14 & 1,
      d >> 15 & 1
    ];
  }
  function parse_RgceArea(i, u, d) {
    var f = 2;
    if (d) {
      if (d.biff >= 2 && d.biff <= 5) return parse_RgceArea_BIFF2(i);
      d.biff == 12 && (f = 4);
    }
    var p = i.read_shift(f), m = i.read_shift(f), h = parse_ColRelU(i), g = parse_ColRelU(i);
    return {
      s: {
        r: p,
        c: h[0],
        cRel: h[1],
        rRel: h[2]
      },
      e: {
        r: m,
        c: g[0],
        cRel: g[1],
        rRel: g[2]
      }
    };
  }
  function parse_RgceArea_BIFF2(i) {
    var u = parse_ColRelU(i), d = parse_ColRelU(i), f = i.read_shift(1), p = i.read_shift(1);
    return {
      s: {
        r: u[0],
        c: f,
        cRel: u[1],
        rRel: u[2]
      },
      e: {
        r: d[0],
        c: p,
        cRel: d[1],
        rRel: d[2]
      }
    };
  }
  function parse_RgceAreaRel(i, u, d) {
    if (d.biff < 8) return parse_RgceArea_BIFF2(i);
    var f = i.read_shift(d.biff == 12 ? 4 : 2), p = i.read_shift(d.biff == 12 ? 4 : 2), m = parse_ColRelU(i), h = parse_ColRelU(i);
    return {
      s: {
        r: f,
        c: m[0],
        cRel: m[1],
        rRel: m[2]
      },
      e: {
        r: p,
        c: h[0],
        cRel: h[1],
        rRel: h[2]
      }
    };
  }
  function parse_RgceLoc(i, u, d) {
    if (d && d.biff >= 2 && d.biff <= 5) return parse_RgceLoc_BIFF2(i);
    var f = i.read_shift(d && d.biff == 12 ? 4 : 2), p = parse_ColRelU(i);
    return {
      r: f,
      c: p[0],
      cRel: p[1],
      rRel: p[2]
    };
  }
  function parse_RgceLoc_BIFF2(i) {
    var u = parse_ColRelU(i), d = i.read_shift(1);
    return {
      r: u[0],
      c: d,
      cRel: u[1],
      rRel: u[2]
    };
  }
  function parse_RgceElfLoc(i) {
    var u = i.read_shift(2), d = i.read_shift(2);
    return {
      r: u,
      c: d & 255,
      fQuoted: !!(d & 16384),
      cRel: d >> 15,
      rRel: d >> 15
    };
  }
  function parse_RgceLocRel(i, u, d) {
    var f = d && d.biff ? d.biff : 8;
    if (f >= 2 && f <= 5) return parse_RgceLocRel_BIFF2(i);
    var p = i.read_shift(f >= 12 ? 4 : 2), m = i.read_shift(2), h = (m & 16384) >> 14, g = (m & 32768) >> 15;
    if (m &= 16383, g == 1) for (; p > 524287; ) p -= 1048576;
    if (h == 1) for (; m > 8191; ) m = m - 16384;
    return {
      r: p,
      c: m,
      cRel: h,
      rRel: g
    };
  }
  function parse_RgceLocRel_BIFF2(i) {
    var u = i.read_shift(2), d = i.read_shift(1), f = (u & 32768) >> 15, p = (u & 16384) >> 14;
    return u &= 16383, f == 1 && u >= 8192 && (u = u - 16384), p == 1 && d >= 128 && (d = d - 256), {
      r: u,
      c: d,
      cRel: p,
      rRel: f
    };
  }
  function parse_PtgArea(i, u, d) {
    var f = (i[i.l++] & 96) >> 5, p = parse_RgceArea(i, d.biff >= 2 && d.biff <= 5 ? 6 : 8, d);
    return [
      f,
      p
    ];
  }
  function parse_PtgArea3d(i, u, d) {
    var f = (i[i.l++] & 96) >> 5, p = i.read_shift(2, "i"), m = 8;
    if (d) switch (d.biff) {
      case 5:
        i.l += 12, m = 6;
        break;
      case 12:
        m = 12;
        break;
    }
    var h = parse_RgceArea(i, m, d);
    return [
      f,
      p,
      h
    ];
  }
  function parse_PtgAreaErr(i, u, d) {
    var f = (i[i.l++] & 96) >> 5;
    return i.l += d && d.biff > 8 ? 12 : d.biff < 8 ? 6 : 8, [
      f
    ];
  }
  function parse_PtgAreaErr3d(i, u, d) {
    var f = (i[i.l++] & 96) >> 5, p = i.read_shift(2), m = 8;
    if (d) switch (d.biff) {
      case 5:
        i.l += 12, m = 6;
        break;
      case 12:
        m = 12;
        break;
    }
    return i.l += m, [
      f,
      p
    ];
  }
  function parse_PtgAreaN(i, u, d) {
    var f = (i[i.l++] & 96) >> 5, p = parse_RgceAreaRel(i, u - 1, d);
    return [
      f,
      p
    ];
  }
  function parse_PtgArray(i, u, d) {
    var f = (i[i.l++] & 96) >> 5;
    return i.l += d.biff == 2 ? 6 : d.biff == 12 ? 14 : 7, [
      f
    ];
  }
  function parse_PtgAttrBaxcel(i) {
    var u = i[i.l + 1] & 1, d = 1;
    return i.l += 4, [
      u,
      d
    ];
  }
  function parse_PtgAttrChoose(i, u, d) {
    i.l += 2;
    for (var f = i.read_shift(d && d.biff == 2 ? 1 : 2), p = [], m = 0; m <= f; ++m) p.push(i.read_shift(d && d.biff == 2 ? 1 : 2));
    return p;
  }
  function parse_PtgAttrGoto(i, u, d) {
    var f = i[i.l + 1] & 255 ? 1 : 0;
    return i.l += 2, [
      f,
      i.read_shift(d && d.biff == 2 ? 1 : 2)
    ];
  }
  function parse_PtgAttrIf(i, u, d) {
    var f = i[i.l + 1] & 255 ? 1 : 0;
    return i.l += 2, [
      f,
      i.read_shift(d && d.biff == 2 ? 1 : 2)
    ];
  }
  function parse_PtgAttrIfError(i) {
    var u = i[i.l + 1] & 255 ? 1 : 0;
    return i.l += 2, [
      u,
      i.read_shift(2)
    ];
  }
  function parse_PtgAttrSemi(i, u, d) {
    var f = i[i.l + 1] & 255 ? 1 : 0;
    return i.l += d && d.biff == 2 ? 3 : 4, [
      f
    ];
  }
  function parse_PtgAttrSpaceType(i) {
    var u = i.read_shift(1), d = i.read_shift(1);
    return [
      u,
      d
    ];
  }
  function parse_PtgAttrSpace(i) {
    return i.read_shift(2), parse_PtgAttrSpaceType(i);
  }
  function parse_PtgAttrSpaceSemi(i) {
    return i.read_shift(2), parse_PtgAttrSpaceType(i);
  }
  function parse_PtgRef(i, u, d) {
    var f = (i[i.l] & 96) >> 5;
    i.l += 1;
    var p = parse_RgceLoc(i, 0, d);
    return [
      f,
      p
    ];
  }
  function parse_PtgRefN(i, u, d) {
    var f = (i[i.l] & 96) >> 5;
    i.l += 1;
    var p = parse_RgceLocRel(i, 0, d);
    return [
      f,
      p
    ];
  }
  function parse_PtgRef3d(i, u, d) {
    var f = (i[i.l] & 96) >> 5;
    i.l += 1;
    var p = i.read_shift(2);
    d && d.biff == 5 && (i.l += 12);
    var m = parse_RgceLoc(i, 0, d);
    return [
      f,
      p,
      m
    ];
  }
  function parse_PtgFunc(i, u, d) {
    var f = (i[i.l] & 96) >> 5;
    i.l += 1;
    var p = i.read_shift(d && d.biff <= 3 ? 1 : 2);
    return [
      FtabArgc[p],
      Ftab[p],
      f
    ];
  }
  function parse_PtgFuncVar(i, u, d) {
    var f = i[i.l++], p = i.read_shift(1), m = d && d.biff <= 3 ? [
      f == 88 ? -1 : 0,
      i.read_shift(1)
    ] : parsetab(i);
    return [
      p,
      (m[0] === 0 ? Ftab : Cetab)[m[1]]
    ];
  }
  function parsetab(i) {
    return [
      i[i.l + 1] >> 7,
      i.read_shift(2) & 32767
    ];
  }
  function parse_PtgAttrSum(i, u, d) {
    i.l += d && d.biff == 2 ? 3 : 4;
  }
  function parse_PtgExp(i, u, d) {
    if (i.l++, d && d.biff == 12) return [
      i.read_shift(4, "i"),
      0
    ];
    var f = i.read_shift(2), p = i.read_shift(d && d.biff == 2 ? 1 : 2);
    return [
      f,
      p
    ];
  }
  function parse_PtgErr(i) {
    return i.l++, BErr[i.read_shift(1)];
  }
  function parse_PtgInt(i) {
    return i.l++, i.read_shift(2);
  }
  function parse_PtgBool(i) {
    return i.l++, i.read_shift(1) !== 0;
  }
  function parse_PtgNum(i) {
    return i.l++, parse_Xnum(i);
  }
  function parse_PtgStr(i, u, d) {
    return i.l++, parse_ShortXLUnicodeString(i, u - 1, d);
  }
  function parse_SerAr(i, u) {
    var d = [
      i.read_shift(1)
    ];
    if (u == 12) switch (d[0]) {
      case 2:
        d[0] = 4;
        break;
      case 4:
        d[0] = 16;
        break;
      case 0:
        d[0] = 1;
        break;
      case 1:
        d[0] = 2;
        break;
    }
    switch (d[0]) {
      case 4:
        d[1] = parsebool(i, 1) ? "TRUE" : "FALSE", u != 12 && (i.l += 7);
        break;
      case 37:
      case 16:
        d[1] = BErr[i[i.l]], i.l += u == 12 ? 4 : 8;
        break;
      case 0:
        i.l += 8;
        break;
      case 1:
        d[1] = parse_Xnum(i);
        break;
      case 2:
        d[1] = parse_XLUnicodeString2(i, 0, {
          biff: u > 0 && u < 8 ? 2 : u
        });
        break;
      default:
        throw new Error("Bad SerAr: " + d[0]);
    }
    return d;
  }
  function parse_PtgExtraMem(i, u, d) {
    for (var f = i.read_shift(d.biff == 12 ? 4 : 2), p = [], m = 0; m != f; ++m) p.push((d.biff == 12 ? parse_UncheckedRfX : parse_Ref8U)(i));
    return p;
  }
  function parse_PtgExtraArray(i, u, d) {
    var f = 0, p = 0;
    d.biff == 12 ? (f = i.read_shift(4), p = i.read_shift(4)) : (p = 1 + i.read_shift(1), f = 1 + i.read_shift(2)), d.biff >= 2 && d.biff < 8 && (--f, --p == 0 && (p = 256));
    for (var m = 0, h = []; m != f && (h[m] = []); ++m) for (var g = 0; g != p; ++g) h[m][g] = parse_SerAr(i, d.biff);
    return h;
  }
  function parse_PtgName(i, u, d) {
    var f = i.read_shift(1) >>> 5 & 3, p = !d || d.biff >= 8 ? 4 : 2, m = i.read_shift(p);
    switch (d.biff) {
      case 2:
        i.l += 5;
        break;
      case 3:
      case 4:
        i.l += 8;
        break;
      case 5:
        i.l += 12;
        break;
    }
    return [
      f,
      0,
      m
    ];
  }
  function parse_PtgNameX(i, u, d) {
    if (d.biff == 5) return parse_PtgNameX_BIFF5(i);
    var f = i.read_shift(1) >>> 5 & 3, p = i.read_shift(2), m = i.read_shift(4);
    return [
      f,
      p,
      m
    ];
  }
  function parse_PtgNameX_BIFF5(i) {
    var u = i.read_shift(1) >>> 5 & 3, d = i.read_shift(2, "i");
    i.l += 8;
    var f = i.read_shift(2);
    return i.l += 12, [
      u,
      d,
      f
    ];
  }
  function parse_PtgMemArea(i, u, d) {
    var f = i.read_shift(1) >>> 5 & 3;
    i.l += d && d.biff == 2 ? 3 : 4;
    var p = i.read_shift(d && d.biff == 2 ? 1 : 2);
    return [
      f,
      p
    ];
  }
  function parse_PtgMemFunc(i, u, d) {
    var f = i.read_shift(1) >>> 5 & 3, p = i.read_shift(d && d.biff == 2 ? 1 : 2);
    return [
      f,
      p
    ];
  }
  function parse_PtgRefErr(i, u, d) {
    var f = i.read_shift(1) >>> 5 & 3;
    return i.l += 4, d.biff < 8 && i.l--, d.biff == 12 && (i.l += 2), [
      f
    ];
  }
  function parse_PtgRefErr3d(i, u, d) {
    var f = (i[i.l++] & 96) >> 5, p = i.read_shift(2), m = 4;
    if (d) switch (d.biff) {
      case 5:
        m = 15;
        break;
      case 12:
        m = 6;
        break;
    }
    return i.l += m, [
      f,
      p
    ];
  }
  var parse_PtgMemErr = parsenoop, parse_PtgMemNoMem = parsenoop, parse_PtgTbl = parsenoop;
  function parse_PtgElfLoc(i, u, d) {
    return i.l += 2, [
      parse_RgceElfLoc(i)
    ];
  }
  function parse_PtgElfNoop(i) {
    return i.l += 6, [];
  }
  var parse_PtgElfCol = parse_PtgElfLoc, parse_PtgElfColS = parse_PtgElfNoop, parse_PtgElfColSV = parse_PtgElfNoop, parse_PtgElfColV = parse_PtgElfLoc;
  function parse_PtgElfLel(i) {
    return i.l += 2, [
      parseuint16(i),
      i.read_shift(2) & 1
    ];
  }
  var parse_PtgElfRadical = parse_PtgElfLoc, parse_PtgElfRadicalLel = parse_PtgElfLel, parse_PtgElfRadicalS = parse_PtgElfNoop, parse_PtgElfRw = parse_PtgElfLoc, parse_PtgElfRwV = parse_PtgElfLoc, PtgListRT = [
    "Data",
    "All",
    "Headers",
    "??",
    "?Data2",
    "??",
    "?DataHeaders",
    "??",
    "Totals",
    "??",
    "??",
    "??",
    "?DataTotals",
    "??",
    "??",
    "??",
    "?Current"
  ];
  function parse_PtgList(i) {
    i.l += 2;
    var u = i.read_shift(2), d = i.read_shift(2), f = i.read_shift(4), p = i.read_shift(2), m = i.read_shift(2), h = PtgListRT[d >> 2 & 31];
    return {
      ixti: u,
      coltype: d & 3,
      rt: h,
      idx: f,
      c: p,
      C: m
    };
  }
  function parse_PtgSxName(i) {
    return i.l += 2, [
      i.read_shift(4)
    ];
  }
  function parse_PtgSheet(i, u, d) {
    return i.l += 5, i.l += 2, i.l += d.biff == 2 ? 1 : 4, [
      "PTGSHEET"
    ];
  }
  function parse_PtgEndSheet(i, u, d) {
    return i.l += d.biff == 2 ? 4 : 5, [
      "PTGENDSHEET"
    ];
  }
  function parse_PtgMemAreaN(i) {
    var u = i.read_shift(1) >>> 5 & 3, d = i.read_shift(2);
    return [
      u,
      d
    ];
  }
  function parse_PtgMemNoMemN(i) {
    var u = i.read_shift(1) >>> 5 & 3, d = i.read_shift(2);
    return [
      u,
      d
    ];
  }
  function parse_PtgAttrNoop(i) {
    return i.l += 4, [
      0,
      0
    ];
  }
  var PtgTypes = {
    1: {
      n: "PtgExp",
      f: parse_PtgExp
    },
    2: {
      n: "PtgTbl",
      f: parse_PtgTbl
    },
    3: {
      n: "PtgAdd",
      f: parseread1
    },
    4: {
      n: "PtgSub",
      f: parseread1
    },
    5: {
      n: "PtgMul",
      f: parseread1
    },
    6: {
      n: "PtgDiv",
      f: parseread1
    },
    7: {
      n: "PtgPower",
      f: parseread1
    },
    8: {
      n: "PtgConcat",
      f: parseread1
    },
    9: {
      n: "PtgLt",
      f: parseread1
    },
    10: {
      n: "PtgLe",
      f: parseread1
    },
    11: {
      n: "PtgEq",
      f: parseread1
    },
    12: {
      n: "PtgGe",
      f: parseread1
    },
    13: {
      n: "PtgGt",
      f: parseread1
    },
    14: {
      n: "PtgNe",
      f: parseread1
    },
    15: {
      n: "PtgIsect",
      f: parseread1
    },
    16: {
      n: "PtgUnion",
      f: parseread1
    },
    17: {
      n: "PtgRange",
      f: parseread1
    },
    18: {
      n: "PtgUplus",
      f: parseread1
    },
    19: {
      n: "PtgUminus",
      f: parseread1
    },
    20: {
      n: "PtgPercent",
      f: parseread1
    },
    21: {
      n: "PtgParen",
      f: parseread1
    },
    22: {
      n: "PtgMissArg",
      f: parseread1
    },
    23: {
      n: "PtgStr",
      f: parse_PtgStr
    },
    26: {
      n: "PtgSheet",
      f: parse_PtgSheet
    },
    27: {
      n: "PtgEndSheet",
      f: parse_PtgEndSheet
    },
    28: {
      n: "PtgErr",
      f: parse_PtgErr
    },
    29: {
      n: "PtgBool",
      f: parse_PtgBool
    },
    30: {
      n: "PtgInt",
      f: parse_PtgInt
    },
    31: {
      n: "PtgNum",
      f: parse_PtgNum
    },
    32: {
      n: "PtgArray",
      f: parse_PtgArray
    },
    33: {
      n: "PtgFunc",
      f: parse_PtgFunc
    },
    34: {
      n: "PtgFuncVar",
      f: parse_PtgFuncVar
    },
    35: {
      n: "PtgName",
      f: parse_PtgName
    },
    36: {
      n: "PtgRef",
      f: parse_PtgRef
    },
    37: {
      n: "PtgArea",
      f: parse_PtgArea
    },
    38: {
      n: "PtgMemArea",
      f: parse_PtgMemArea
    },
    39: {
      n: "PtgMemErr",
      f: parse_PtgMemErr
    },
    40: {
      n: "PtgMemNoMem",
      f: parse_PtgMemNoMem
    },
    41: {
      n: "PtgMemFunc",
      f: parse_PtgMemFunc
    },
    42: {
      n: "PtgRefErr",
      f: parse_PtgRefErr
    },
    43: {
      n: "PtgAreaErr",
      f: parse_PtgAreaErr
    },
    44: {
      n: "PtgRefN",
      f: parse_PtgRefN
    },
    45: {
      n: "PtgAreaN",
      f: parse_PtgAreaN
    },
    46: {
      n: "PtgMemAreaN",
      f: parse_PtgMemAreaN
    },
    47: {
      n: "PtgMemNoMemN",
      f: parse_PtgMemNoMemN
    },
    57: {
      n: "PtgNameX",
      f: parse_PtgNameX
    },
    58: {
      n: "PtgRef3d",
      f: parse_PtgRef3d
    },
    59: {
      n: "PtgArea3d",
      f: parse_PtgArea3d
    },
    60: {
      n: "PtgRefErr3d",
      f: parse_PtgRefErr3d
    },
    61: {
      n: "PtgAreaErr3d",
      f: parse_PtgAreaErr3d
    },
    255: {}
  }, PtgDupes = {
    64: 32,
    96: 32,
    65: 33,
    97: 33,
    66: 34,
    98: 34,
    67: 35,
    99: 35,
    68: 36,
    100: 36,
    69: 37,
    101: 37,
    70: 38,
    102: 38,
    71: 39,
    103: 39,
    72: 40,
    104: 40,
    73: 41,
    105: 41,
    74: 42,
    106: 42,
    75: 43,
    107: 43,
    76: 44,
    108: 44,
    77: 45,
    109: 45,
    78: 46,
    110: 46,
    79: 47,
    111: 47,
    88: 34,
    120: 34,
    89: 57,
    121: 57,
    90: 58,
    122: 58,
    91: 59,
    123: 59,
    92: 60,
    124: 60,
    93: 61,
    125: 61
  }, Ptg18 = {
    1: {
      n: "PtgElfLel",
      f: parse_PtgElfLel
    },
    2: {
      n: "PtgElfRw",
      f: parse_PtgElfRw
    },
    3: {
      n: "PtgElfCol",
      f: parse_PtgElfCol
    },
    6: {
      n: "PtgElfRwV",
      f: parse_PtgElfRwV
    },
    7: {
      n: "PtgElfColV",
      f: parse_PtgElfColV
    },
    10: {
      n: "PtgElfRadical",
      f: parse_PtgElfRadical
    },
    11: {
      n: "PtgElfRadicalS",
      f: parse_PtgElfRadicalS
    },
    13: {
      n: "PtgElfColS",
      f: parse_PtgElfColS
    },
    15: {
      n: "PtgElfColSV",
      f: parse_PtgElfColSV
    },
    16: {
      n: "PtgElfRadicalLel",
      f: parse_PtgElfRadicalLel
    },
    25: {
      n: "PtgList",
      f: parse_PtgList
    },
    29: {
      n: "PtgSxName",
      f: parse_PtgSxName
    },
    255: {}
  }, Ptg19 = {
    0: {
      n: "PtgAttrNoop",
      f: parse_PtgAttrNoop
    },
    1: {
      n: "PtgAttrSemi",
      f: parse_PtgAttrSemi
    },
    2: {
      n: "PtgAttrIf",
      f: parse_PtgAttrIf
    },
    4: {
      n: "PtgAttrChoose",
      f: parse_PtgAttrChoose
    },
    8: {
      n: "PtgAttrGoto",
      f: parse_PtgAttrGoto
    },
    16: {
      n: "PtgAttrSum",
      f: parse_PtgAttrSum
    },
    32: {
      n: "PtgAttrBaxcel",
      f: parse_PtgAttrBaxcel
    },
    33: {
      n: "PtgAttrBaxcel",
      f: parse_PtgAttrBaxcel
    },
    64: {
      n: "PtgAttrSpace",
      f: parse_PtgAttrSpace
    },
    65: {
      n: "PtgAttrSpaceSemi",
      f: parse_PtgAttrSpaceSemi
    },
    128: {
      n: "PtgAttrIfError",
      f: parse_PtgAttrIfError
    },
    255: {}
  };
  function parse_RgbExtra(i, u, d, f) {
    if (f.biff < 8) return parsenoop(i, u);
    for (var p = i.l + u, m = [], h = 0; h !== d.length; ++h) switch (d[h][0]) {
      case "PtgArray":
        d[h][1] = parse_PtgExtraArray(i, 0, f), m.push(d[h][1]);
        break;
      case "PtgMemArea":
        d[h][2] = parse_PtgExtraMem(i, d[h][1], f), m.push(d[h][2]);
        break;
      case "PtgExp":
        f && f.biff == 12 && (d[h][1][1] = i.read_shift(4), m.push(d[h][1]));
        break;
      case "PtgList":
      case "PtgElfRadicalS":
      case "PtgElfColS":
      case "PtgElfColSV":
        throw "Unsupported " + d[h][0];
    }
    return u = p - i.l, u !== 0 && m.push(parsenoop(i, u)), m;
  }
  function parse_Rgce(i, u, d) {
    for (var f = i.l + u, p, m, h = []; f != i.l; ) u = f - i.l, m = i[i.l], p = PtgTypes[m] || PtgTypes[PtgDupes[m]], (m === 24 || m === 25) && (p = (m === 24 ? Ptg18 : Ptg19)[i[i.l + 1]]), !p || !p.f ? parsenoop(i, u) : h.push([
      p.n,
      p.f(i, u, d)
    ]);
    return h;
  }
  function stringify_array(i) {
    for (var u = [], d = 0; d < i.length; ++d) {
      for (var f = i[d], p = [], m = 0; m < f.length; ++m) {
        var h = f[m];
        if (h) switch (h[0]) {
          case 2:
            p.push('"' + h[1].replace(/"/g, '""') + '"');
            break;
          default:
            p.push(h[1]);
        }
        else p.push("");
      }
      u.push(p.join(","));
    }
    return u.join(";");
  }
  var PtgBinOp = {
    PtgAdd: "+",
    PtgConcat: "&",
    PtgDiv: "/",
    PtgEq: "=",
    PtgGe: ">=",
    PtgGt: ">",
    PtgLe: "<=",
    PtgLt: "<",
    PtgMul: "*",
    PtgNe: "<>",
    PtgPower: "^",
    PtgSub: "-"
  };
  function formula_quote_sheet_name(i, u) {
    if (!i && !(u && u.biff <= 5 && u.biff >= 2)) throw new Error("empty sheet name");
    return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(i) ? "'" + i + "'" : i;
  }
  function get_ixti_raw(i, u, d) {
    if (!i) return "SH33TJSERR0";
    if (d.biff > 8 && (!i.XTI || !i.XTI[u])) return i.SheetNames[u];
    if (!i.XTI) return "SH33TJSERR6";
    var f = i.XTI[u];
    if (d.biff < 8) return u > 1e4 && (u -= 65536), u < 0 && (u = -u), u == 0 ? "" : i.XTI[u - 1];
    if (!f) return "SH33TJSERR1";
    var p = "";
    if (d.biff > 8) switch (i[f[0]][0]) {
      case 357:
        return p = f[1] == -1 ? "#REF" : i.SheetNames[f[1]], f[1] == f[2] ? p : p + ":" + i.SheetNames[f[2]];
      case 358:
        return d.SID != null ? i.SheetNames[d.SID] : "SH33TJSSAME" + i[f[0]][0];
      case 355:
      default:
        return "SH33TJSSRC" + i[f[0]][0];
    }
    switch (i[f[0]][0][0]) {
      case 1025:
        return p = f[1] == -1 ? "#REF" : i.SheetNames[f[1]] || "SH33TJSERR3", f[1] == f[2] ? p : p + ":" + i.SheetNames[f[2]];
      case 14849:
        return i[f[0]].slice(1).map(function(m) {
          return m.Name;
        }).join(";;");
      default:
        return i[f[0]][0][3] ? (p = f[1] == -1 ? "#REF" : i[f[0]][0][3][f[1]] || "SH33TJSERR4", f[1] == f[2] ? p : p + ":" + i[f[0]][0][3][f[2]]) : "SH33TJSERR2";
    }
  }
  function get_ixti(i, u, d) {
    var f = get_ixti_raw(i, u, d);
    return f == "#REF" ? f : formula_quote_sheet_name(f, d);
  }
  function stringify_formula(i, u, d, f, p) {
    var m = p && p.biff || 8, h = {
      s: {
        c: 0,
        r: 0
      }
    }, g = [], v, A, b, E = 0, j = 0, w, S = "";
    if (!i[0] || !i[0][0]) return "";
    for (var C = -1, _ = "", R = 0, D = i[0].length; R < D; ++R) {
      var T = i[0][R];
      switch (T[0]) {
        case "PtgUminus":
          g.push("-" + g.pop());
          break;
        case "PtgUplus":
          g.push("+" + g.pop());
          break;
        case "PtgPercent":
          g.push(g.pop() + "%");
          break;
        case "PtgAdd":
        case "PtgConcat":
        case "PtgDiv":
        case "PtgEq":
        case "PtgGe":
        case "PtgGt":
        case "PtgLe":
        case "PtgLt":
        case "PtgMul":
        case "PtgNe":
        case "PtgPower":
        case "PtgSub":
          if (v = g.pop(), A = g.pop(), C >= 0) {
            switch (i[0][C][1][0]) {
              case 0:
                _ = fill(" ", i[0][C][1][1]);
                break;
              case 1:
                _ = fill("\r", i[0][C][1][1]);
                break;
              default:
                if (_ = "", p.WTF) throw new Error("Unexpected PtgAttrSpaceType " + i[0][C][1][0]);
            }
            A = A + _, C = -1;
          }
          g.push(A + PtgBinOp[T[0]] + v);
          break;
        case "PtgIsect":
          v = g.pop(), A = g.pop(), g.push(A + " " + v);
          break;
        case "PtgUnion":
          v = g.pop(), A = g.pop(), g.push(A + "," + v);
          break;
        case "PtgRange":
          v = g.pop(), A = g.pop(), g.push(A + ":" + v);
          break;
        case "PtgAttrChoose":
          break;
        case "PtgAttrGoto":
          break;
        case "PtgAttrIf":
          break;
        case "PtgAttrIfError":
          break;
        case "PtgRef":
          b = shift_cell_xls(T[1][1], h, p), g.push(encode_cell_xls(b, m));
          break;
        case "PtgRefN":
          b = d ? shift_cell_xls(T[1][1], d, p) : T[1][1], g.push(encode_cell_xls(b, m));
          break;
        case "PtgRef3d":
          E = T[1][1], b = shift_cell_xls(T[1][2], h, p), S = get_ixti(f, E, p), g.push(S + "!" + encode_cell_xls(b, m));
          break;
        case "PtgFunc":
        case "PtgFuncVar":
          var O = T[1][0], M = T[1][1];
          O || (O = 0), O &= 127;
          var H = O == 0 ? [] : g.slice(-O);
          g.length -= O, M === "User" && (M = H.shift()), g.push(M + "(" + H.join(",") + ")");
          break;
        case "PtgBool":
          g.push(T[1] ? "TRUE" : "FALSE");
          break;
        case "PtgInt":
          g.push(T[1]);
          break;
        case "PtgNum":
          g.push(String(T[1]));
          break;
        case "PtgStr":
          g.push('"' + T[1].replace(/"/g, '""') + '"');
          break;
        case "PtgErr":
          g.push(T[1]);
          break;
        case "PtgAreaN":
          w = shift_range_xls(T[1][1], d ? {
            s: d
          } : h, p), g.push(encode_range_xls(w, p));
          break;
        case "PtgArea":
          w = shift_range_xls(T[1][1], h, p), g.push(encode_range_xls(w, p));
          break;
        case "PtgArea3d":
          E = T[1][1], w = T[1][2], S = get_ixti(f, E, p), g.push(S + "!" + encode_range_xls(w, p));
          break;
        case "PtgAttrSum":
          g.push("SUM(" + g.pop() + ")");
          break;
        case "PtgAttrBaxcel":
        case "PtgAttrSemi":
          break;
        case "PtgName":
          j = T[1][2];
          var Y = (f.names || [])[j - 1] || (f[0] || [])[j], ee = Y ? Y.Name : "SH33TJSNAME" + String(j);
          ee && ee.slice(0, 6) == "_xlfn." && !p.xlfn && (ee = ee.slice(6)), g.push(ee);
          break;
        case "PtgNameX":
          var ne = T[1][1];
          j = T[1][2];
          var ie;
          if (p.biff <= 5) ne < 0 && (ne = -ne), f[ne] && (ie = f[ne][j]);
          else {
            var se = "";
            if (((f[ne] || [])[0] || [])[0] == 14849 || (((f[ne] || [])[0] || [])[0] == 1025 ? f[ne][j] && f[ne][j].itab > 0 && (se = f.SheetNames[f[ne][j].itab - 1] + "!") : se = f.SheetNames[j - 1] + "!"), f[ne] && f[ne][j]) se += f[ne][j].Name;
            else if (f[0] && f[0][j]) se += f[0][j].Name;
            else {
              var fe = (get_ixti_raw(f, ne, p) || "").split(";;");
              fe[j - 1] ? se = fe[j - 1] : se += "SH33TJSERRX";
            }
            g.push(se);
            break;
          }
          ie || (ie = {
            Name: "SH33TJSERRY"
          }), g.push(ie.Name);
          break;
        case "PtgParen":
          var de = "(", he = ")";
          if (C >= 0) {
            switch (_ = "", i[0][C][1][0]) {
              case 2:
                de = fill(" ", i[0][C][1][1]) + de;
                break;
              case 3:
                de = fill("\r", i[0][C][1][1]) + de;
                break;
              case 4:
                he = fill(" ", i[0][C][1][1]) + he;
                break;
              case 5:
                he = fill("\r", i[0][C][1][1]) + he;
                break;
              default:
                if (p.WTF) throw new Error("Unexpected PtgAttrSpaceType " + i[0][C][1][0]);
            }
            C = -1;
          }
          g.push(de + g.pop() + he);
          break;
        case "PtgRefErr":
          g.push("#REF!");
          break;
        case "PtgRefErr3d":
          g.push("#REF!");
          break;
        case "PtgExp":
          b = {
            c: T[1][1],
            r: T[1][0]
          };
          var Ae = {
            c: d.c,
            r: d.r
          };
          if (f.sharedf[encode_cell(b)]) {
            var ce = f.sharedf[encode_cell(b)];
            g.push(stringify_formula(ce, h, Ae, f, p));
          } else {
            var oe = false;
            for (v = 0; v != f.arrayf.length; ++v) if (A = f.arrayf[v], !(b.c < A[0].s.c || b.c > A[0].e.c) && !(b.r < A[0].s.r || b.r > A[0].e.r)) {
              g.push(stringify_formula(A[1], h, Ae, f, p)), oe = true;
              break;
            }
            oe || g.push(T[1]);
          }
          break;
        case "PtgArray":
          g.push("{" + stringify_array(T[1]) + "}");
          break;
        case "PtgMemArea":
          break;
        case "PtgAttrSpace":
        case "PtgAttrSpaceSemi":
          C = R;
          break;
        case "PtgTbl":
          break;
        case "PtgMemErr":
          break;
        case "PtgMissArg":
          g.push("");
          break;
        case "PtgAreaErr":
          g.push("#REF!");
          break;
        case "PtgAreaErr3d":
          g.push("#REF!");
          break;
        case "PtgList":
          g.push("Table" + T[1].idx + "[#" + T[1].rt + "]");
          break;
        case "PtgMemAreaN":
        case "PtgMemNoMemN":
        case "PtgAttrNoop":
        case "PtgSheet":
        case "PtgEndSheet":
          break;
        case "PtgMemFunc":
          break;
        case "PtgMemNoMem":
          break;
        case "PtgElfCol":
        case "PtgElfColS":
        case "PtgElfColSV":
        case "PtgElfColV":
        case "PtgElfLel":
        case "PtgElfRadical":
        case "PtgElfRadicalLel":
        case "PtgElfRadicalS":
        case "PtgElfRw":
        case "PtgElfRwV":
          throw new Error("Unsupported ELFs");
        case "PtgSxName":
          throw new Error("Unrecognized Formula Token: " + String(T));
        default:
          throw new Error("Unrecognized Formula Token: " + String(T));
      }
      var pe = [
        "PtgAttrSpace",
        "PtgAttrSpaceSemi",
        "PtgAttrGoto"
      ];
      if (p.biff != 3 && C >= 0 && pe.indexOf(i[0][R][0]) == -1) {
        T = i[0][C];
        var ue = true;
        switch (T[1][0]) {
          case 4:
            ue = false;
          case 0:
            _ = fill(" ", T[1][1]);
            break;
          case 5:
            ue = false;
          case 1:
            _ = fill("\r", T[1][1]);
            break;
          default:
            if (_ = "", p.WTF) throw new Error("Unexpected PtgAttrSpaceType " + T[1][0]);
        }
        g.push((ue ? _ : "") + g.pop() + (ue ? "" : _)), C = -1;
      }
    }
    if (g.length > 1 && p.WTF) throw new Error("bad formula stack");
    return g[0];
  }
  function parse_ArrayParsedFormula(i, u, d) {
    var f = i.l + u, p = d.biff == 2 ? 1 : 2, m, h = i.read_shift(p);
    if (h == 65535) return [
      [],
      parsenoop(i, u - 2)
    ];
    var g = parse_Rgce(i, h, d);
    return u !== h + p && (m = parse_RgbExtra(i, u - h - p, g, d)), i.l = f, [
      g,
      m
    ];
  }
  function parse_XLSCellParsedFormula(i, u, d) {
    var f = i.l + u, p = d.biff == 2 ? 1 : 2, m, h = i.read_shift(p);
    if (h == 65535) return [
      [],
      parsenoop(i, u - 2)
    ];
    var g = parse_Rgce(i, h, d);
    return u !== h + p && (m = parse_RgbExtra(i, u - h - p, g, d)), i.l = f, [
      g,
      m
    ];
  }
  function parse_NameParsedFormula(i, u, d, f) {
    var p = i.l + u, m = parse_Rgce(i, f, d), h;
    return p !== i.l && (h = parse_RgbExtra(i, p - i.l, m, d)), [
      m,
      h
    ];
  }
  function parse_SharedParsedFormula(i, u, d) {
    var f = i.l + u, p, m = i.read_shift(2), h = parse_Rgce(i, m, d);
    return m == 65535 ? [
      [],
      parsenoop(i, u - 2)
    ] : (u !== m + 2 && (p = parse_RgbExtra(i, f - m - 2, h, d)), [
      h,
      p
    ]);
  }
  function parse_FormulaValue(i) {
    var u;
    if (__readUInt16LE(i, i.l + 6) !== 65535) return [
      parse_Xnum(i),
      "n"
    ];
    switch (i[i.l]) {
      case 0:
        return i.l += 8, [
          "String",
          "s"
        ];
      case 1:
        return u = i[i.l + 2] === 1, i.l += 8, [
          u,
          "b"
        ];
      case 2:
        return u = i[i.l + 2], i.l += 8, [
          u,
          "e"
        ];
      case 3:
        return i.l += 8, [
          "",
          "s"
        ];
    }
    return [];
  }
  function write_FormulaValue(i) {
    if (i == null) {
      var u = new_buf(8);
      return u.write_shift(1, 3), u.write_shift(1, 0), u.write_shift(2, 0), u.write_shift(2, 0), u.write_shift(2, 65535), u;
    } else if (typeof i == "number") return write_Xnum(i);
    return write_Xnum(0);
  }
  function parse_Formula(i, u, d) {
    var f = i.l + u, p = parse_XLSCell(i);
    d.biff == 2 && ++i.l;
    var m = parse_FormulaValue(i), h = i.read_shift(1);
    d.biff != 2 && (i.read_shift(1), d.biff >= 5 && i.read_shift(4));
    var g = parse_XLSCellParsedFormula(i, f - i.l, d);
    return {
      cell: p,
      val: m[0],
      formula: g,
      shared: h >> 3 & 1,
      tt: m[1]
    };
  }
  function write_Formula(i, u, d, f, p) {
    var m = write_XLSCell(u, d, p), h = write_FormulaValue(i.v), g = new_buf(6), v = 33;
    g.write_shift(2, v), g.write_shift(4, 0);
    for (var A = new_buf(i.bf.length), b = 0; b < i.bf.length; ++b) A[b] = i.bf[b];
    var E = bconcat([
      m,
      h,
      g,
      A
    ]);
    return E;
  }
  function parse_XLSBParsedFormula(i, u, d) {
    var f = i.read_shift(4), p = parse_Rgce(i, f, d), m = i.read_shift(4), h = m > 0 ? parse_RgbExtra(i, m, p, d) : null;
    return [
      p,
      h
    ];
  }
  var parse_XLSBArrayParsedFormula = parse_XLSBParsedFormula, parse_XLSBCellParsedFormula = parse_XLSBParsedFormula, parse_XLSBNameParsedFormula = parse_XLSBParsedFormula, parse_XLSBSharedParsedFormula = parse_XLSBParsedFormula, Cetab = {
    0: "BEEP",
    1: "OPEN",
    2: "OPEN.LINKS",
    3: "CLOSE.ALL",
    4: "SAVE",
    5: "SAVE.AS",
    6: "FILE.DELETE",
    7: "PAGE.SETUP",
    8: "PRINT",
    9: "PRINTER.SETUP",
    10: "QUIT",
    11: "NEW.WINDOW",
    12: "ARRANGE.ALL",
    13: "WINDOW.SIZE",
    14: "WINDOW.MOVE",
    15: "FULL",
    16: "CLOSE",
    17: "RUN",
    22: "SET.PRINT.AREA",
    23: "SET.PRINT.TITLES",
    24: "SET.PAGE.BREAK",
    25: "REMOVE.PAGE.BREAK",
    26: "FONT",
    27: "DISPLAY",
    28: "PROTECT.DOCUMENT",
    29: "PRECISION",
    30: "A1.R1C1",
    31: "CALCULATE.NOW",
    32: "CALCULATION",
    34: "DATA.FIND",
    35: "EXTRACT",
    36: "DATA.DELETE",
    37: "SET.DATABASE",
    38: "SET.CRITERIA",
    39: "SORT",
    40: "DATA.SERIES",
    41: "TABLE",
    42: "FORMAT.NUMBER",
    43: "ALIGNMENT",
    44: "STYLE",
    45: "BORDER",
    46: "CELL.PROTECTION",
    47: "COLUMN.WIDTH",
    48: "UNDO",
    49: "CUT",
    50: "COPY",
    51: "PASTE",
    52: "CLEAR",
    53: "PASTE.SPECIAL",
    54: "EDIT.DELETE",
    55: "INSERT",
    56: "FILL.RIGHT",
    57: "FILL.DOWN",
    61: "DEFINE.NAME",
    62: "CREATE.NAMES",
    63: "FORMULA.GOTO",
    64: "FORMULA.FIND",
    65: "SELECT.LAST.CELL",
    66: "SHOW.ACTIVE.CELL",
    67: "GALLERY.AREA",
    68: "GALLERY.BAR",
    69: "GALLERY.COLUMN",
    70: "GALLERY.LINE",
    71: "GALLERY.PIE",
    72: "GALLERY.SCATTER",
    73: "COMBINATION",
    74: "PREFERRED",
    75: "ADD.OVERLAY",
    76: "GRIDLINES",
    77: "SET.PREFERRED",
    78: "AXES",
    79: "LEGEND",
    80: "ATTACH.TEXT",
    81: "ADD.ARROW",
    82: "SELECT.CHART",
    83: "SELECT.PLOT.AREA",
    84: "PATTERNS",
    85: "MAIN.CHART",
    86: "OVERLAY",
    87: "SCALE",
    88: "FORMAT.LEGEND",
    89: "FORMAT.TEXT",
    90: "EDIT.REPEAT",
    91: "PARSE",
    92: "JUSTIFY",
    93: "HIDE",
    94: "UNHIDE",
    95: "WORKSPACE",
    96: "FORMULA",
    97: "FORMULA.FILL",
    98: "FORMULA.ARRAY",
    99: "DATA.FIND.NEXT",
    100: "DATA.FIND.PREV",
    101: "FORMULA.FIND.NEXT",
    102: "FORMULA.FIND.PREV",
    103: "ACTIVATE",
    104: "ACTIVATE.NEXT",
    105: "ACTIVATE.PREV",
    106: "UNLOCKED.NEXT",
    107: "UNLOCKED.PREV",
    108: "COPY.PICTURE",
    109: "SELECT",
    110: "DELETE.NAME",
    111: "DELETE.FORMAT",
    112: "VLINE",
    113: "HLINE",
    114: "VPAGE",
    115: "HPAGE",
    116: "VSCROLL",
    117: "HSCROLL",
    118: "ALERT",
    119: "NEW",
    120: "CANCEL.COPY",
    121: "SHOW.CLIPBOARD",
    122: "MESSAGE",
    124: "PASTE.LINK",
    125: "APP.ACTIVATE",
    126: "DELETE.ARROW",
    127: "ROW.HEIGHT",
    128: "FORMAT.MOVE",
    129: "FORMAT.SIZE",
    130: "FORMULA.REPLACE",
    131: "SEND.KEYS",
    132: "SELECT.SPECIAL",
    133: "APPLY.NAMES",
    134: "REPLACE.FONT",
    135: "FREEZE.PANES",
    136: "SHOW.INFO",
    137: "SPLIT",
    138: "ON.WINDOW",
    139: "ON.DATA",
    140: "DISABLE.INPUT",
    142: "OUTLINE",
    143: "LIST.NAMES",
    144: "FILE.CLOSE",
    145: "SAVE.WORKBOOK",
    146: "DATA.FORM",
    147: "COPY.CHART",
    148: "ON.TIME",
    149: "WAIT",
    150: "FORMAT.FONT",
    151: "FILL.UP",
    152: "FILL.LEFT",
    153: "DELETE.OVERLAY",
    155: "SHORT.MENUS",
    159: "SET.UPDATE.STATUS",
    161: "COLOR.PALETTE",
    162: "DELETE.STYLE",
    163: "WINDOW.RESTORE",
    164: "WINDOW.MAXIMIZE",
    166: "CHANGE.LINK",
    167: "CALCULATE.DOCUMENT",
    168: "ON.KEY",
    169: "APP.RESTORE",
    170: "APP.MOVE",
    171: "APP.SIZE",
    172: "APP.MINIMIZE",
    173: "APP.MAXIMIZE",
    174: "BRING.TO.FRONT",
    175: "SEND.TO.BACK",
    185: "MAIN.CHART.TYPE",
    186: "OVERLAY.CHART.TYPE",
    187: "SELECT.END",
    188: "OPEN.MAIL",
    189: "SEND.MAIL",
    190: "STANDARD.FONT",
    191: "CONSOLIDATE",
    192: "SORT.SPECIAL",
    193: "GALLERY.3D.AREA",
    194: "GALLERY.3D.COLUMN",
    195: "GALLERY.3D.LINE",
    196: "GALLERY.3D.PIE",
    197: "VIEW.3D",
    198: "GOAL.SEEK",
    199: "WORKGROUP",
    200: "FILL.GROUP",
    201: "UPDATE.LINK",
    202: "PROMOTE",
    203: "DEMOTE",
    204: "SHOW.DETAIL",
    206: "UNGROUP",
    207: "OBJECT.PROPERTIES",
    208: "SAVE.NEW.OBJECT",
    209: "SHARE",
    210: "SHARE.NAME",
    211: "DUPLICATE",
    212: "APPLY.STYLE",
    213: "ASSIGN.TO.OBJECT",
    214: "OBJECT.PROTECTION",
    215: "HIDE.OBJECT",
    216: "SET.EXTRACT",
    217: "CREATE.PUBLISHER",
    218: "SUBSCRIBE.TO",
    219: "ATTRIBUTES",
    220: "SHOW.TOOLBAR",
    222: "PRINT.PREVIEW",
    223: "EDIT.COLOR",
    224: "SHOW.LEVELS",
    225: "FORMAT.MAIN",
    226: "FORMAT.OVERLAY",
    227: "ON.RECALC",
    228: "EDIT.SERIES",
    229: "DEFINE.STYLE",
    240: "LINE.PRINT",
    243: "ENTER.DATA",
    249: "GALLERY.RADAR",
    250: "MERGE.STYLES",
    251: "EDITION.OPTIONS",
    252: "PASTE.PICTURE",
    253: "PASTE.PICTURE.LINK",
    254: "SPELLING",
    256: "ZOOM",
    259: "INSERT.OBJECT",
    260: "WINDOW.MINIMIZE",
    265: "SOUND.NOTE",
    266: "SOUND.PLAY",
    267: "FORMAT.SHAPE",
    268: "EXTEND.POLYGON",
    269: "FORMAT.AUTO",
    272: "GALLERY.3D.BAR",
    273: "GALLERY.3D.SURFACE",
    274: "FILL.AUTO",
    276: "CUSTOMIZE.TOOLBAR",
    277: "ADD.TOOL",
    278: "EDIT.OBJECT",
    279: "ON.DOUBLECLICK",
    280: "ON.ENTRY",
    281: "WORKBOOK.ADD",
    282: "WORKBOOK.MOVE",
    283: "WORKBOOK.COPY",
    284: "WORKBOOK.OPTIONS",
    285: "SAVE.WORKSPACE",
    288: "CHART.WIZARD",
    289: "DELETE.TOOL",
    290: "MOVE.TOOL",
    291: "WORKBOOK.SELECT",
    292: "WORKBOOK.ACTIVATE",
    293: "ASSIGN.TO.TOOL",
    295: "COPY.TOOL",
    296: "RESET.TOOL",
    297: "CONSTRAIN.NUMERIC",
    298: "PASTE.TOOL",
    302: "WORKBOOK.NEW",
    305: "SCENARIO.CELLS",
    306: "SCENARIO.DELETE",
    307: "SCENARIO.ADD",
    308: "SCENARIO.EDIT",
    309: "SCENARIO.SHOW",
    310: "SCENARIO.SHOW.NEXT",
    311: "SCENARIO.SUMMARY",
    312: "PIVOT.TABLE.WIZARD",
    313: "PIVOT.FIELD.PROPERTIES",
    314: "PIVOT.FIELD",
    315: "PIVOT.ITEM",
    316: "PIVOT.ADD.FIELDS",
    318: "OPTIONS.CALCULATION",
    319: "OPTIONS.EDIT",
    320: "OPTIONS.VIEW",
    321: "ADDIN.MANAGER",
    322: "MENU.EDITOR",
    323: "ATTACH.TOOLBARS",
    324: "VBAActivate",
    325: "OPTIONS.CHART",
    328: "VBA.INSERT.FILE",
    330: "VBA.PROCEDURE.DEFINITION",
    336: "ROUTING.SLIP",
    338: "ROUTE.DOCUMENT",
    339: "MAIL.LOGON",
    342: "INSERT.PICTURE",
    343: "EDIT.TOOL",
    344: "GALLERY.DOUGHNUT",
    350: "CHART.TREND",
    352: "PIVOT.ITEM.PROPERTIES",
    354: "WORKBOOK.INSERT",
    355: "OPTIONS.TRANSITION",
    356: "OPTIONS.GENERAL",
    370: "FILTER.ADVANCED",
    373: "MAIL.ADD.MAILER",
    374: "MAIL.DELETE.MAILER",
    375: "MAIL.REPLY",
    376: "MAIL.REPLY.ALL",
    377: "MAIL.FORWARD",
    378: "MAIL.NEXT.LETTER",
    379: "DATA.LABEL",
    380: "INSERT.TITLE",
    381: "FONT.PROPERTIES",
    382: "MACRO.OPTIONS",
    383: "WORKBOOK.HIDE",
    384: "WORKBOOK.UNHIDE",
    385: "WORKBOOK.DELETE",
    386: "WORKBOOK.NAME",
    388: "GALLERY.CUSTOM",
    390: "ADD.CHART.AUTOFORMAT",
    391: "DELETE.CHART.AUTOFORMAT",
    392: "CHART.ADD.DATA",
    393: "AUTO.OUTLINE",
    394: "TAB.ORDER",
    395: "SHOW.DIALOG",
    396: "SELECT.ALL",
    397: "UNGROUP.SHEETS",
    398: "SUBTOTAL.CREATE",
    399: "SUBTOTAL.REMOVE",
    400: "RENAME.OBJECT",
    412: "WORKBOOK.SCROLL",
    413: "WORKBOOK.NEXT",
    414: "WORKBOOK.PREV",
    415: "WORKBOOK.TAB.SPLIT",
    416: "FULL.SCREEN",
    417: "WORKBOOK.PROTECT",
    420: "SCROLLBAR.PROPERTIES",
    421: "PIVOT.SHOW.PAGES",
    422: "TEXT.TO.COLUMNS",
    423: "FORMAT.CHARTTYPE",
    424: "LINK.FORMAT",
    425: "TRACER.DISPLAY",
    430: "TRACER.NAVIGATE",
    431: "TRACER.CLEAR",
    432: "TRACER.ERROR",
    433: "PIVOT.FIELD.GROUP",
    434: "PIVOT.FIELD.UNGROUP",
    435: "CHECKBOX.PROPERTIES",
    436: "LABEL.PROPERTIES",
    437: "LISTBOX.PROPERTIES",
    438: "EDITBOX.PROPERTIES",
    439: "PIVOT.REFRESH",
    440: "LINK.COMBO",
    441: "OPEN.TEXT",
    442: "HIDE.DIALOG",
    443: "SET.DIALOG.FOCUS",
    444: "ENABLE.OBJECT",
    445: "PUSHBUTTON.PROPERTIES",
    446: "SET.DIALOG.DEFAULT",
    447: "FILTER",
    448: "FILTER.SHOW.ALL",
    449: "CLEAR.OUTLINE",
    450: "FUNCTION.WIZARD",
    451: "ADD.LIST.ITEM",
    452: "SET.LIST.ITEM",
    453: "REMOVE.LIST.ITEM",
    454: "SELECT.LIST.ITEM",
    455: "SET.CONTROL.VALUE",
    456: "SAVE.COPY.AS",
    458: "OPTIONS.LISTS.ADD",
    459: "OPTIONS.LISTS.DELETE",
    460: "SERIES.AXES",
    461: "SERIES.X",
    462: "SERIES.Y",
    463: "ERRORBAR.X",
    464: "ERRORBAR.Y",
    465: "FORMAT.CHART",
    466: "SERIES.ORDER",
    467: "MAIL.LOGOFF",
    468: "CLEAR.ROUTING.SLIP",
    469: "APP.ACTIVATE.MICROSOFT",
    470: "MAIL.EDIT.MAILER",
    471: "ON.SHEET",
    472: "STANDARD.WIDTH",
    473: "SCENARIO.MERGE",
    474: "SUMMARY.INFO",
    475: "FIND.FILE",
    476: "ACTIVE.CELL.FONT",
    477: "ENABLE.TIPWIZARD",
    478: "VBA.MAKE.ADDIN",
    480: "INSERTDATATABLE",
    481: "WORKGROUP.OPTIONS",
    482: "MAIL.SEND.MAILER",
    485: "AUTOCORRECT",
    489: "POST.DOCUMENT",
    491: "PICKLIST",
    493: "VIEW.SHOW",
    494: "VIEW.DEFINE",
    495: "VIEW.DELETE",
    509: "SHEET.BACKGROUND",
    510: "INSERT.MAP.OBJECT",
    511: "OPTIONS.MENONO",
    517: "MSOCHECKS",
    518: "NORMAL",
    519: "LAYOUT",
    520: "RM.PRINT.AREA",
    521: "CLEAR.PRINT.AREA",
    522: "ADD.PRINT.AREA",
    523: "MOVE.BRK",
    545: "HIDECURR.NOTE",
    546: "HIDEALL.NOTES",
    547: "DELETE.NOTE",
    548: "TRAVERSE.NOTES",
    549: "ACTIVATE.NOTES",
    620: "PROTECT.REVISIONS",
    621: "UNPROTECT.REVISIONS",
    647: "OPTIONS.ME",
    653: "WEB.PUBLISH",
    667: "NEWWEBQUERY",
    673: "PIVOT.TABLE.CHART",
    753: "OPTIONS.SAVE",
    755: "OPTIONS.SPELL",
    808: "HIDEALL.INKANNOTS"
  }, Ftab = {
    0: "COUNT",
    1: "IF",
    2: "ISNA",
    3: "ISERROR",
    4: "SUM",
    5: "AVERAGE",
    6: "MIN",
    7: "MAX",
    8: "ROW",
    9: "COLUMN",
    10: "NA",
    11: "NPV",
    12: "STDEV",
    13: "DOLLAR",
    14: "FIXED",
    15: "SIN",
    16: "COS",
    17: "TAN",
    18: "ATAN",
    19: "PI",
    20: "SQRT",
    21: "EXP",
    22: "LN",
    23: "LOG10",
    24: "ABS",
    25: "INT",
    26: "SIGN",
    27: "ROUND",
    28: "LOOKUP",
    29: "INDEX",
    30: "REPT",
    31: "MID",
    32: "LEN",
    33: "VALUE",
    34: "TRUE",
    35: "FALSE",
    36: "AND",
    37: "OR",
    38: "NOT",
    39: "MOD",
    40: "DCOUNT",
    41: "DSUM",
    42: "DAVERAGE",
    43: "DMIN",
    44: "DMAX",
    45: "DSTDEV",
    46: "VAR",
    47: "DVAR",
    48: "TEXT",
    49: "LINEST",
    50: "TREND",
    51: "LOGEST",
    52: "GROWTH",
    53: "GOTO",
    54: "HALT",
    55: "RETURN",
    56: "PV",
    57: "FV",
    58: "NPER",
    59: "PMT",
    60: "RATE",
    61: "MIRR",
    62: "IRR",
    63: "RAND",
    64: "MATCH",
    65: "DATE",
    66: "TIME",
    67: "DAY",
    68: "MONTH",
    69: "YEAR",
    70: "WEEKDAY",
    71: "HOUR",
    72: "MINUTE",
    73: "SECOND",
    74: "NOW",
    75: "AREAS",
    76: "ROWS",
    77: "COLUMNS",
    78: "OFFSET",
    79: "ABSREF",
    80: "RELREF",
    81: "ARGUMENT",
    82: "SEARCH",
    83: "TRANSPOSE",
    84: "ERROR",
    85: "STEP",
    86: "TYPE",
    87: "ECHO",
    88: "SET.NAME",
    89: "CALLER",
    90: "DEREF",
    91: "WINDOWS",
    92: "SERIES",
    93: "DOCUMENTS",
    94: "ACTIVE.CELL",
    95: "SELECTION",
    96: "RESULT",
    97: "ATAN2",
    98: "ASIN",
    99: "ACOS",
    100: "CHOOSE",
    101: "HLOOKUP",
    102: "VLOOKUP",
    103: "LINKS",
    104: "INPUT",
    105: "ISREF",
    106: "GET.FORMULA",
    107: "GET.NAME",
    108: "SET.VALUE",
    109: "LOG",
    110: "EXEC",
    111: "CHAR",
    112: "LOWER",
    113: "UPPER",
    114: "PROPER",
    115: "LEFT",
    116: "RIGHT",
    117: "EXACT",
    118: "TRIM",
    119: "REPLACE",
    120: "SUBSTITUTE",
    121: "CODE",
    122: "NAMES",
    123: "DIRECTORY",
    124: "FIND",
    125: "CELL",
    126: "ISERR",
    127: "ISTEXT",
    128: "ISNUMBER",
    129: "ISBLANK",
    130: "T",
    131: "N",
    132: "FOPEN",
    133: "FCLOSE",
    134: "FSIZE",
    135: "FREADLN",
    136: "FREAD",
    137: "FWRITELN",
    138: "FWRITE",
    139: "FPOS",
    140: "DATEVALUE",
    141: "TIMEVALUE",
    142: "SLN",
    143: "SYD",
    144: "DDB",
    145: "GET.DEF",
    146: "REFTEXT",
    147: "TEXTREF",
    148: "INDIRECT",
    149: "REGISTER",
    150: "CALL",
    151: "ADD.BAR",
    152: "ADD.MENU",
    153: "ADD.COMMAND",
    154: "ENABLE.COMMAND",
    155: "CHECK.COMMAND",
    156: "RENAME.COMMAND",
    157: "SHOW.BAR",
    158: "DELETE.MENU",
    159: "DELETE.COMMAND",
    160: "GET.CHART.ITEM",
    161: "DIALOG.BOX",
    162: "CLEAN",
    163: "MDETERM",
    164: "MINVERSE",
    165: "MMULT",
    166: "FILES",
    167: "IPMT",
    168: "PPMT",
    169: "COUNTA",
    170: "CANCEL.KEY",
    171: "FOR",
    172: "WHILE",
    173: "BREAK",
    174: "NEXT",
    175: "INITIATE",
    176: "REQUEST",
    177: "POKE",
    178: "EXECUTE",
    179: "TERMINATE",
    180: "RESTART",
    181: "HELP",
    182: "GET.BAR",
    183: "PRODUCT",
    184: "FACT",
    185: "GET.CELL",
    186: "GET.WORKSPACE",
    187: "GET.WINDOW",
    188: "GET.DOCUMENT",
    189: "DPRODUCT",
    190: "ISNONTEXT",
    191: "GET.NOTE",
    192: "NOTE",
    193: "STDEVP",
    194: "VARP",
    195: "DSTDEVP",
    196: "DVARP",
    197: "TRUNC",
    198: "ISLOGICAL",
    199: "DCOUNTA",
    200: "DELETE.BAR",
    201: "UNREGISTER",
    204: "USDOLLAR",
    205: "FINDB",
    206: "SEARCHB",
    207: "REPLACEB",
    208: "LEFTB",
    209: "RIGHTB",
    210: "MIDB",
    211: "LENB",
    212: "ROUNDUP",
    213: "ROUNDDOWN",
    214: "ASC",
    215: "DBCS",
    216: "RANK",
    219: "ADDRESS",
    220: "DAYS360",
    221: "TODAY",
    222: "VDB",
    223: "ELSE",
    224: "ELSE.IF",
    225: "END.IF",
    226: "FOR.CELL",
    227: "MEDIAN",
    228: "SUMPRODUCT",
    229: "SINH",
    230: "COSH",
    231: "TANH",
    232: "ASINH",
    233: "ACOSH",
    234: "ATANH",
    235: "DGET",
    236: "CREATE.OBJECT",
    237: "VOLATILE",
    238: "LAST.ERROR",
    239: "CUSTOM.UNDO",
    240: "CUSTOM.REPEAT",
    241: "FORMULA.CONVERT",
    242: "GET.LINK.INFO",
    243: "TEXT.BOX",
    244: "INFO",
    245: "GROUP",
    246: "GET.OBJECT",
    247: "DB",
    248: "PAUSE",
    251: "RESUME",
    252: "FREQUENCY",
    253: "ADD.TOOLBAR",
    254: "DELETE.TOOLBAR",
    255: "User",
    256: "RESET.TOOLBAR",
    257: "EVALUATE",
    258: "GET.TOOLBAR",
    259: "GET.TOOL",
    260: "SPELLING.CHECK",
    261: "ERROR.TYPE",
    262: "APP.TITLE",
    263: "WINDOW.TITLE",
    264: "SAVE.TOOLBAR",
    265: "ENABLE.TOOL",
    266: "PRESS.TOOL",
    267: "REGISTER.ID",
    268: "GET.WORKBOOK",
    269: "AVEDEV",
    270: "BETADIST",
    271: "GAMMALN",
    272: "BETAINV",
    273: "BINOMDIST",
    274: "CHIDIST",
    275: "CHIINV",
    276: "COMBIN",
    277: "CONFIDENCE",
    278: "CRITBINOM",
    279: "EVEN",
    280: "EXPONDIST",
    281: "FDIST",
    282: "FINV",
    283: "FISHER",
    284: "FISHERINV",
    285: "FLOOR",
    286: "GAMMADIST",
    287: "GAMMAINV",
    288: "CEILING",
    289: "HYPGEOMDIST",
    290: "LOGNORMDIST",
    291: "LOGINV",
    292: "NEGBINOMDIST",
    293: "NORMDIST",
    294: "NORMSDIST",
    295: "NORMINV",
    296: "NORMSINV",
    297: "STANDARDIZE",
    298: "ODD",
    299: "PERMUT",
    300: "POISSON",
    301: "TDIST",
    302: "WEIBULL",
    303: "SUMXMY2",
    304: "SUMX2MY2",
    305: "SUMX2PY2",
    306: "CHITEST",
    307: "CORREL",
    308: "COVAR",
    309: "FORECAST",
    310: "FTEST",
    311: "INTERCEPT",
    312: "PEARSON",
    313: "RSQ",
    314: "STEYX",
    315: "SLOPE",
    316: "TTEST",
    317: "PROB",
    318: "DEVSQ",
    319: "GEOMEAN",
    320: "HARMEAN",
    321: "SUMSQ",
    322: "KURT",
    323: "SKEW",
    324: "ZTEST",
    325: "LARGE",
    326: "SMALL",
    327: "QUARTILE",
    328: "PERCENTILE",
    329: "PERCENTRANK",
    330: "MODE",
    331: "TRIMMEAN",
    332: "TINV",
    334: "MOVIE.COMMAND",
    335: "GET.MOVIE",
    336: "CONCATENATE",
    337: "POWER",
    338: "PIVOT.ADD.DATA",
    339: "GET.PIVOT.TABLE",
    340: "GET.PIVOT.FIELD",
    341: "GET.PIVOT.ITEM",
    342: "RADIANS",
    343: "DEGREES",
    344: "SUBTOTAL",
    345: "SUMIF",
    346: "COUNTIF",
    347: "COUNTBLANK",
    348: "SCENARIO.GET",
    349: "OPTIONS.LISTS.GET",
    350: "ISPMT",
    351: "DATEDIF",
    352: "DATESTRING",
    353: "NUMBERSTRING",
    354: "ROMAN",
    355: "OPEN.DIALOG",
    356: "SAVE.DIALOG",
    357: "VIEW.GET",
    358: "GETPIVOTDATA",
    359: "HYPERLINK",
    360: "PHONETIC",
    361: "AVERAGEA",
    362: "MAXA",
    363: "MINA",
    364: "STDEVPA",
    365: "VARPA",
    366: "STDEVA",
    367: "VARA",
    368: "BAHTTEXT",
    369: "THAIDAYOFWEEK",
    370: "THAIDIGIT",
    371: "THAIMONTHOFYEAR",
    372: "THAINUMSOUND",
    373: "THAINUMSTRING",
    374: "THAISTRINGLENGTH",
    375: "ISTHAIDIGIT",
    376: "ROUNDBAHTDOWN",
    377: "ROUNDBAHTUP",
    378: "THAIYEAR",
    379: "RTD",
    380: "CUBEVALUE",
    381: "CUBEMEMBER",
    382: "CUBEMEMBERPROPERTY",
    383: "CUBERANKEDMEMBER",
    384: "HEX2BIN",
    385: "HEX2DEC",
    386: "HEX2OCT",
    387: "DEC2BIN",
    388: "DEC2HEX",
    389: "DEC2OCT",
    390: "OCT2BIN",
    391: "OCT2HEX",
    392: "OCT2DEC",
    393: "BIN2DEC",
    394: "BIN2OCT",
    395: "BIN2HEX",
    396: "IMSUB",
    397: "IMDIV",
    398: "IMPOWER",
    399: "IMABS",
    400: "IMSQRT",
    401: "IMLN",
    402: "IMLOG2",
    403: "IMLOG10",
    404: "IMSIN",
    405: "IMCOS",
    406: "IMEXP",
    407: "IMARGUMENT",
    408: "IMCONJUGATE",
    409: "IMAGINARY",
    410: "IMREAL",
    411: "COMPLEX",
    412: "IMSUM",
    413: "IMPRODUCT",
    414: "SERIESSUM",
    415: "FACTDOUBLE",
    416: "SQRTPI",
    417: "QUOTIENT",
    418: "DELTA",
    419: "GESTEP",
    420: "ISEVEN",
    421: "ISODD",
    422: "MROUND",
    423: "ERF",
    424: "ERFC",
    425: "BESSELJ",
    426: "BESSELK",
    427: "BESSELY",
    428: "BESSELI",
    429: "XIRR",
    430: "XNPV",
    431: "PRICEMAT",
    432: "YIELDMAT",
    433: "INTRATE",
    434: "RECEIVED",
    435: "DISC",
    436: "PRICEDISC",
    437: "YIELDDISC",
    438: "TBILLEQ",
    439: "TBILLPRICE",
    440: "TBILLYIELD",
    441: "PRICE",
    442: "YIELD",
    443: "DOLLARDE",
    444: "DOLLARFR",
    445: "NOMINAL",
    446: "EFFECT",
    447: "CUMPRINC",
    448: "CUMIPMT",
    449: "EDATE",
    450: "EOMONTH",
    451: "YEARFRAC",
    452: "COUPDAYBS",
    453: "COUPDAYS",
    454: "COUPDAYSNC",
    455: "COUPNCD",
    456: "COUPNUM",
    457: "COUPPCD",
    458: "DURATION",
    459: "MDURATION",
    460: "ODDLPRICE",
    461: "ODDLYIELD",
    462: "ODDFPRICE",
    463: "ODDFYIELD",
    464: "RANDBETWEEN",
    465: "WEEKNUM",
    466: "AMORDEGRC",
    467: "AMORLINC",
    468: "CONVERT",
    724: "SHEETJS",
    469: "ACCRINT",
    470: "ACCRINTM",
    471: "WORKDAY",
    472: "NETWORKDAYS",
    473: "GCD",
    474: "MULTINOMIAL",
    475: "LCM",
    476: "FVSCHEDULE",
    477: "CUBEKPIMEMBER",
    478: "CUBESET",
    479: "CUBESETCOUNT",
    480: "IFERROR",
    481: "COUNTIFS",
    482: "SUMIFS",
    483: "AVERAGEIF",
    484: "AVERAGEIFS"
  }, FtabArgc = {
    2: 1,
    3: 1,
    10: 0,
    15: 1,
    16: 1,
    17: 1,
    18: 1,
    19: 0,
    20: 1,
    21: 1,
    22: 1,
    23: 1,
    24: 1,
    25: 1,
    26: 1,
    27: 2,
    30: 2,
    31: 3,
    32: 1,
    33: 1,
    34: 0,
    35: 0,
    38: 1,
    39: 2,
    40: 3,
    41: 3,
    42: 3,
    43: 3,
    44: 3,
    45: 3,
    47: 3,
    48: 2,
    53: 1,
    61: 3,
    63: 0,
    65: 3,
    66: 3,
    67: 1,
    68: 1,
    69: 1,
    70: 1,
    71: 1,
    72: 1,
    73: 1,
    74: 0,
    75: 1,
    76: 1,
    77: 1,
    79: 2,
    80: 2,
    83: 1,
    85: 0,
    86: 1,
    89: 0,
    90: 1,
    94: 0,
    95: 0,
    97: 2,
    98: 1,
    99: 1,
    101: 3,
    102: 3,
    105: 1,
    106: 1,
    108: 2,
    111: 1,
    112: 1,
    113: 1,
    114: 1,
    117: 2,
    118: 1,
    119: 4,
    121: 1,
    126: 1,
    127: 1,
    128: 1,
    129: 1,
    130: 1,
    131: 1,
    133: 1,
    134: 1,
    135: 1,
    136: 2,
    137: 2,
    138: 2,
    140: 1,
    141: 1,
    142: 3,
    143: 4,
    144: 4,
    161: 1,
    162: 1,
    163: 1,
    164: 1,
    165: 2,
    172: 1,
    175: 2,
    176: 2,
    177: 3,
    178: 2,
    179: 1,
    184: 1,
    186: 1,
    189: 3,
    190: 1,
    195: 3,
    196: 3,
    197: 1,
    198: 1,
    199: 3,
    201: 1,
    207: 4,
    210: 3,
    211: 1,
    212: 2,
    213: 2,
    214: 1,
    215: 1,
    225: 0,
    229: 1,
    230: 1,
    231: 1,
    232: 1,
    233: 1,
    234: 1,
    235: 3,
    244: 1,
    247: 4,
    252: 2,
    257: 1,
    261: 1,
    271: 1,
    273: 4,
    274: 2,
    275: 2,
    276: 2,
    277: 3,
    278: 3,
    279: 1,
    280: 3,
    281: 3,
    282: 3,
    283: 1,
    284: 1,
    285: 2,
    286: 4,
    287: 3,
    288: 2,
    289: 4,
    290: 3,
    291: 3,
    292: 3,
    293: 4,
    294: 1,
    295: 3,
    296: 1,
    297: 3,
    298: 1,
    299: 2,
    300: 3,
    301: 3,
    302: 4,
    303: 2,
    304: 2,
    305: 2,
    306: 2,
    307: 2,
    308: 2,
    309: 3,
    310: 2,
    311: 2,
    312: 2,
    313: 2,
    314: 2,
    315: 2,
    316: 4,
    325: 2,
    326: 2,
    327: 2,
    328: 2,
    331: 2,
    332: 2,
    337: 2,
    342: 1,
    343: 1,
    346: 2,
    347: 1,
    350: 4,
    351: 3,
    352: 1,
    353: 2,
    360: 1,
    368: 1,
    369: 1,
    370: 1,
    371: 1,
    372: 1,
    373: 1,
    374: 1,
    375: 1,
    376: 1,
    377: 1,
    378: 1,
    382: 3,
    385: 1,
    392: 1,
    393: 1,
    396: 2,
    397: 2,
    398: 2,
    399: 1,
    400: 1,
    401: 1,
    402: 1,
    403: 1,
    404: 1,
    405: 1,
    406: 1,
    407: 1,
    408: 1,
    409: 1,
    410: 1,
    414: 4,
    415: 1,
    416: 1,
    417: 2,
    420: 1,
    421: 1,
    422: 2,
    424: 1,
    425: 2,
    426: 2,
    427: 2,
    428: 2,
    430: 3,
    438: 3,
    439: 3,
    440: 3,
    443: 2,
    444: 2,
    445: 2,
    446: 2,
    447: 6,
    448: 6,
    449: 2,
    450: 2,
    464: 2,
    468: 3,
    476: 2,
    479: 1,
    480: 2,
    65535: 0
  };
  function ods_to_csf_formula(i) {
    return i.slice(0, 3) == "of:" && (i = i.slice(3)), i.charCodeAt(0) == 61 && (i = i.slice(1), i.charCodeAt(0) == 61 && (i = i.slice(1))), i = i.replace(/COM\.MICROSOFT\./g, ""), i = i.replace(/\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g, function(u, d) {
      return d.replace(/\./g, "");
    }), i = i.replace(/\[.(#[A-Z]*[?!])\]/g, "$1"), i.replace(/[;~]/g, ",").replace(/\|/g, ";");
  }
  function csf_to_ods_formula(i) {
    var u = "of:=" + i.replace(crefregex, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
    return u.replace(/;/g, "|").replace(/,/g, ";");
  }
  function ods_to_csf_3D(i) {
    var u = i.split(":"), d = u[0].split(".")[0];
    return [
      d,
      u[0].split(".")[1] + (u.length > 1 ? ":" + (u[1].split(".")[1] || u[1].split(".")[0]) : "")
    ];
  }
  function csf_to_ods_3D(i) {
    return i.replace(/\./, "!");
  }
  var strs = {}, _ssfopts = {}, browser_has_Map = typeof Map < "u";
  function get_sst_id(i, u, d) {
    var f = 0, p = i.length;
    if (d) {
      if (browser_has_Map ? d.has(u) : Object.prototype.hasOwnProperty.call(d, u)) {
        for (var m = browser_has_Map ? d.get(u) : d[u]; f < m.length; ++f) if (i[m[f]].t === u) return i.Count++, m[f];
      }
    } else for (; f < p; ++f) if (i[f].t === u) return i.Count++, f;
    return i[p] = {
      t: u
    }, i.Count++, i.Unique++, d && (browser_has_Map ? (d.has(u) || d.set(u, []), d.get(u).push(p)) : (Object.prototype.hasOwnProperty.call(d, u) || (d[u] = []), d[u].push(p))), p;
  }
  function col_obj_w(i, u) {
    var d = {
      min: i + 1,
      max: i + 1
    }, f = -1;
    return u.MDW && (MDW = u.MDW), u.width != null ? d.customWidth = 1 : u.wpx != null ? f = px2char(u.wpx) : u.wch != null && (f = u.wch), f > -1 ? (d.width = char2width(f), d.customWidth = 1) : u.width != null && (d.width = u.width), u.hidden && (d.hidden = true), u.level != null && (d.outlineLevel = d.level = u.level), d;
  }
  function default_margins(i, u) {
    if (i) {
      var d = [
        0.7,
        0.7,
        0.75,
        0.75,
        0.3,
        0.3
      ];
      u == "xlml" && (d = [
        1,
        1,
        1,
        1,
        0.5,
        0.5
      ]), i.left == null && (i.left = d[0]), i.right == null && (i.right = d[1]), i.top == null && (i.top = d[2]), i.bottom == null && (i.bottom = d[3]), i.header == null && (i.header = d[4]), i.footer == null && (i.footer = d[5]);
    }
  }
  function get_cell_style(i, u, d) {
    var f = d.revssf[u.z != null ? u.z : "General"], p = 60, m = i.length;
    if (f == null && d.ssf) {
      for (; p < 392; ++p) if (d.ssf[p] == null) {
        SSF_load(u.z, p), d.ssf[p] = u.z, d.revssf[u.z] = f = p;
        break;
      }
    }
    for (p = 0; p != m; ++p) if (i[p].numFmtId === f) return p;
    return i[m] = {
      numFmtId: f,
      fontId: 0,
      fillId: 0,
      borderId: 0,
      xfId: 0,
      applyNumberFormat: 1
    }, m;
  }
  function safe_format(i, u, d, f, p, m) {
    try {
      f.cellNF && (i.z = table_fmt[u]);
    } catch (g) {
      if (f.WTF) throw g;
    }
    if (!(i.t === "z" && !f.cellStyles)) {
      if (i.t === "d" && typeof i.v == "string" && (i.v = parseDate(i.v)), (!f || f.cellText !== false) && i.t !== "z") try {
        if (table_fmt[u] == null && SSF_load(SSFImplicit[u] || "General", u), i.t === "e") i.w = i.w || BErr[i.v];
        else if (u === 0) if (i.t === "n") (i.v | 0) === i.v ? i.w = i.v.toString(10) : i.w = SSF_general_num(i.v);
        else if (i.t === "d") {
          var h = datenum(i.v);
          (h | 0) === h ? i.w = h.toString(10) : i.w = SSF_general_num(h);
        } else {
          if (i.v === void 0) return "";
          i.w = SSF_general(i.v, _ssfopts);
        }
        else i.t === "d" ? i.w = SSF_format(u, datenum(i.v), _ssfopts) : i.w = SSF_format(u, i.v, _ssfopts);
      } catch (g) {
        if (f.WTF) throw g;
      }
      if (f.cellStyles && d != null) try {
        i.s = m.Fills[d], i.s.fgColor && i.s.fgColor.theme && !i.s.fgColor.rgb && (i.s.fgColor.rgb = rgb_tint(p.themeElements.clrScheme[i.s.fgColor.theme].rgb, i.s.fgColor.tint || 0), f.WTF && (i.s.fgColor.raw_rgb = p.themeElements.clrScheme[i.s.fgColor.theme].rgb)), i.s.bgColor && i.s.bgColor.theme && (i.s.bgColor.rgb = rgb_tint(p.themeElements.clrScheme[i.s.bgColor.theme].rgb, i.s.bgColor.tint || 0), f.WTF && (i.s.bgColor.raw_rgb = p.themeElements.clrScheme[i.s.bgColor.theme].rgb));
      } catch (g) {
        if (f.WTF && m.Fills) throw g;
      }
    }
  }
  function check_ws(i, u, d) {
    if (i && i["!ref"]) {
      var f = safe_decode_range(i["!ref"]);
      if (f.e.c < f.s.c || f.e.r < f.s.r) throw new Error("Bad range (" + d + "): " + i["!ref"]);
    }
  }
  function parse_ws_xml_dim(i, u) {
    var d = safe_decode_range(u);
    d.s.r <= d.e.r && d.s.c <= d.e.c && d.s.r >= 0 && d.s.c >= 0 && (i["!ref"] = encode_range(d));
  }
  var mergecregex = /<(?:\w:)?mergeCell ref="[A-Z0-9:]+"\s*[\/]?>/g, sheetdataregex = /<(?:\w+:)?sheetData[^>]*>([\s\S]*)<\/(?:\w+:)?sheetData>/, hlinkregex = /<(?:\w:)?hyperlink [^>]*>/mg, dimregex = /"(\w*:\w*)"/, colregex = /<(?:\w:)?col\b[^>]*[\/]?>/g, afregex = /<(?:\w:)?autoFilter[^>]*([\/]|>([\s\S]*)<\/(?:\w:)?autoFilter)>/g, marginregex = /<(?:\w:)?pageMargins[^>]*\/>/g, sheetprregex = /<(?:\w:)?sheetPr\b(?:[^>a-z][^>]*)?\/>/, sheetprregex2 = /<(?:\w:)?sheetPr[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetPr)>/, svsregex = /<(?:\w:)?sheetViews[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetViews)>/;
  function parse_ws_xml(i, u, d, f, p, m, h) {
    if (!i) return i;
    f || (f = {
      "!id": {}
    });
    var g = u.dense ? [] : {}, v = {
      s: {
        r: 2e6,
        c: 2e6
      },
      e: {
        r: 0,
        c: 0
      }
    }, A = "", b = "", E = i.match(sheetdataregex);
    E ? (A = i.slice(0, E.index), b = i.slice(E.index + E[0].length)) : A = b = i;
    var j = A.match(sheetprregex);
    j ? parse_ws_xml_sheetpr(j[0], g, p, d) : (j = A.match(sheetprregex2)) && parse_ws_xml_sheetpr2(j[0], j[1] || "", g, p, d);
    var w = (A.match(/<(?:\w*:)?dimension/) || {
      index: -1
    }).index;
    if (w > 0) {
      var S = A.slice(w, w + 50).match(dimregex);
      S && parse_ws_xml_dim(g, S[1]);
    }
    var C = A.match(svsregex);
    C && C[1] && parse_ws_xml_sheetviews(C[1], p);
    var _ = [];
    if (u.cellStyles) {
      var R = A.match(colregex);
      R && parse_ws_xml_cols(_, R);
    }
    E && parse_ws_xml_data(E[1], g, u, v, m, h);
    var D = b.match(afregex);
    D && (g["!autofilter"] = parse_ws_xml_autofilter(D[0]));
    var T = [], O = b.match(mergecregex);
    if (O) for (w = 0; w != O.length; ++w) T[w] = safe_decode_range(O[w].slice(O[w].indexOf('"') + 1));
    var M = b.match(hlinkregex);
    M && parse_ws_xml_hlinks(g, M, f);
    var H = b.match(marginregex);
    if (H && (g["!margins"] = parse_ws_xml_margins(parsexmltag(H[0]))), !g["!ref"] && v.e.c >= v.s.c && v.e.r >= v.s.r && (g["!ref"] = encode_range(v)), u.sheetRows > 0 && g["!ref"]) {
      var Y = safe_decode_range(g["!ref"]);
      u.sheetRows <= +Y.e.r && (Y.e.r = u.sheetRows - 1, Y.e.r > v.e.r && (Y.e.r = v.e.r), Y.e.r < Y.s.r && (Y.s.r = Y.e.r), Y.e.c > v.e.c && (Y.e.c = v.e.c), Y.e.c < Y.s.c && (Y.s.c = Y.e.c), g["!fullref"] = g["!ref"], g["!ref"] = encode_range(Y));
    }
    return _.length > 0 && (g["!cols"] = _), T.length > 0 && (g["!merges"] = T), g;
  }
  function write_ws_xml_merges(i) {
    if (i.length === 0) return "";
    for (var u = '<mergeCells count="' + i.length + '">', d = 0; d != i.length; ++d) u += '<mergeCell ref="' + encode_range(i[d]) + '"/>';
    return u + "</mergeCells>";
  }
  function parse_ws_xml_sheetpr(i, u, d, f) {
    var p = parsexmltag(i);
    d.Sheets[f] || (d.Sheets[f] = {}), p.codeName && (d.Sheets[f].CodeName = unescapexml(utf8read(p.codeName)));
  }
  function parse_ws_xml_sheetpr2(i, u, d, f, p) {
    parse_ws_xml_sheetpr(i.slice(0, i.indexOf(">")), d, f, p);
  }
  function write_ws_xml_sheetpr(i, u, d, f, p) {
    var m = false, h = {}, g = null;
    if (f.bookType !== "xlsx" && u.vbaraw) {
      var v = u.SheetNames[d];
      try {
        u.Workbook && (v = u.Workbook.Sheets[d].CodeName || v);
      } catch {
      }
      m = true, h.codeName = utf8write(escapexml(v));
    }
    if (i && i["!outline"]) {
      var A = {
        summaryBelow: 1,
        summaryRight: 1
      };
      i["!outline"].above && (A.summaryBelow = 0), i["!outline"].left && (A.summaryRight = 0), g = (g || "") + writextag("outlinePr", null, A);
    }
    !m && !g || (p[p.length] = writextag("sheetPr", g, h));
  }
  var sheetprot_deffalse = [
    "objects",
    "scenarios",
    "selectLockedCells",
    "selectUnlockedCells"
  ], sheetprot_deftrue = [
    "formatColumns",
    "formatRows",
    "formatCells",
    "insertColumns",
    "insertRows",
    "insertHyperlinks",
    "deleteColumns",
    "deleteRows",
    "sort",
    "autoFilter",
    "pivotTables"
  ];
  function write_ws_xml_protection(i) {
    var u = {
      sheet: 1
    };
    return sheetprot_deffalse.forEach(function(d) {
      i[d] != null && i[d] && (u[d] = "1");
    }), sheetprot_deftrue.forEach(function(d) {
      i[d] != null && !i[d] && (u[d] = "0");
    }), i.password && (u.password = crypto_CreatePasswordVerifier_Method1(i.password).toString(16).toUpperCase()), writextag("sheetProtection", null, u);
  }
  function parse_ws_xml_hlinks(i, u, d) {
    for (var f = Array.isArray(i), p = 0; p != u.length; ++p) {
      var m = parsexmltag(utf8read(u[p]), true);
      if (!m.ref) return;
      var h = ((d || {})["!id"] || [])[m.id];
      h ? (m.Target = h.Target, m.location && (m.Target += "#" + unescapexml(m.location))) : (m.Target = "#" + unescapexml(m.location), h = {
        Target: m.Target,
        TargetMode: "Internal"
      }), m.Rel = h, m.tooltip && (m.Tooltip = m.tooltip, delete m.tooltip);
      for (var g = safe_decode_range(m.ref), v = g.s.r; v <= g.e.r; ++v) for (var A = g.s.c; A <= g.e.c; ++A) {
        var b = encode_cell({
          c: A,
          r: v
        });
        f ? (i[v] || (i[v] = []), i[v][A] || (i[v][A] = {
          t: "z",
          v: void 0
        }), i[v][A].l = m) : (i[b] || (i[b] = {
          t: "z",
          v: void 0
        }), i[b].l = m);
      }
    }
  }
  function parse_ws_xml_margins(i) {
    var u = {};
    return [
      "left",
      "right",
      "top",
      "bottom",
      "header",
      "footer"
    ].forEach(function(d) {
      i[d] && (u[d] = parseFloat(i[d]));
    }), u;
  }
  function write_ws_xml_margins(i) {
    return default_margins(i), writextag("pageMargins", null, i);
  }
  function parse_ws_xml_cols(i, u) {
    for (var d = false, f = 0; f != u.length; ++f) {
      var p = parsexmltag(u[f], true);
      p.hidden && (p.hidden = parsexmlbool(p.hidden));
      var m = parseInt(p.min, 10) - 1, h = parseInt(p.max, 10) - 1;
      for (p.outlineLevel && (p.level = +p.outlineLevel || 0), delete p.min, delete p.max, p.width = +p.width, !d && p.width && (d = true, find_mdw_colw(p.width)), process_col(p); m <= h; ) i[m++] = dup(p);
    }
  }
  function write_ws_xml_cols(i, u) {
    for (var d = [
      "<cols>"
    ], f, p = 0; p != u.length; ++p) (f = u[p]) && (d[d.length] = writextag("col", null, col_obj_w(p, f)));
    return d[d.length] = "</cols>", d.join("");
  }
  function parse_ws_xml_autofilter(i) {
    var u = {
      ref: (i.match(/ref="([^"]*)"/) || [])[1]
    };
    return u;
  }
  function write_ws_xml_autofilter(i, u, d, f) {
    var p = typeof i.ref == "string" ? i.ref : encode_range(i.ref);
    d.Workbook || (d.Workbook = {
      Sheets: []
    }), d.Workbook.Names || (d.Workbook.Names = []);
    var m = d.Workbook.Names, h = decode_range(p);
    h.s.r == h.e.r && (h.e.r = decode_range(u["!ref"]).e.r, p = encode_range(h));
    for (var g = 0; g < m.length; ++g) {
      var v = m[g];
      if (v.Name == "_xlnm._FilterDatabase" && v.Sheet == f) {
        v.Ref = "'" + d.SheetNames[f] + "'!" + p;
        break;
      }
    }
    return g == m.length && m.push({
      Name: "_xlnm._FilterDatabase",
      Sheet: f,
      Ref: "'" + d.SheetNames[f] + "'!" + p
    }), writextag("autoFilter", null, {
      ref: p
    });
  }
  var sviewregex = /<(?:\w:)?sheetView(?:[^>a-z][^>]*)?\/?>/;
  function parse_ws_xml_sheetviews(i, u) {
    u.Views || (u.Views = [
      {}
    ]), (i.match(sviewregex) || []).forEach(function(d, f) {
      var p = parsexmltag(d);
      u.Views[f] || (u.Views[f] = {}), +p.zoomScale && (u.Views[f].zoom = +p.zoomScale), parsexmlbool(p.rightToLeft) && (u.Views[f].RTL = true);
    });
  }
  function write_ws_xml_sheetviews(i, u, d, f) {
    var p = {
      workbookViewId: "0"
    };
    return (((f || {}).Workbook || {}).Views || [])[0] && (p.rightToLeft = f.Workbook.Views[0].RTL ? "1" : "0"), writextag("sheetViews", writextag("sheetView", null, p), {});
  }
  function write_ws_xml_cell(i, u, d, f) {
    if (i.c && d["!comments"].push([
      u,
      i.c
    ]), i.v === void 0 && typeof i.f != "string" || i.t === "z" && !i.f) return "";
    var p = "", m = i.t, h = i.v;
    if (i.t !== "z") switch (i.t) {
      case "b":
        p = i.v ? "1" : "0";
        break;
      case "n":
        p = "" + i.v;
        break;
      case "e":
        p = BErr[i.v];
        break;
      case "d":
        f && f.cellDates ? p = parseDate(i.v, -1).toISOString() : (i = dup(i), i.t = "n", p = "" + (i.v = datenum(parseDate(i.v)))), typeof i.z > "u" && (i.z = table_fmt[14]);
        break;
      default:
        p = i.v;
        break;
    }
    var g = writetag("v", escapexml(p)), v = {
      r: u
    }, A = get_cell_style(f.cellXfs, i, f);
    switch (A !== 0 && (v.s = A), i.t) {
      case "n":
        break;
      case "d":
        v.t = "d";
        break;
      case "b":
        v.t = "b";
        break;
      case "e":
        v.t = "e";
        break;
      case "z":
        break;
      default:
        if (i.v == null) {
          delete i.t;
          break;
        }
        if (i.v.length > 32767) throw new Error("Text length must not exceed 32767 characters");
        if (f && f.bookSST) {
          g = writetag("v", "" + get_sst_id(f.Strings, i.v, f.revStrings)), v.t = "s";
          break;
        }
        v.t = "str";
        break;
    }
    if (i.t != m && (i.t = m, i.v = h), typeof i.f == "string" && i.f) {
      var b = i.F && i.F.slice(0, u.length) == u ? {
        t: "array",
        ref: i.F
      } : null;
      g = writextag("f", escapexml(i.f), b) + (i.v != null ? g : "");
    }
    return i.l && d["!links"].push([
      u,
      i.l
    ]), i.D && (v.cm = 1), writextag("c", g, v);
  }
  var parse_ws_xml_data = (function() {
    var i = /<(?:\w+:)?c[ \/>]/, u = /<\/(?:\w+:)?row>/, d = /r=["']([^"']*)["']/, f = /<(?:\w+:)?is>([\S\s]*?)<\/(?:\w+:)?is>/, p = /ref=["']([^"']*)["']/, m = matchtag("v"), h = matchtag("f");
    return function(v, A, b, E, j, w) {
      for (var S = 0, C = "", _ = [], R = [], D = 0, T = 0, O = 0, M = "", H, Y, ee = 0, ne = 0, ie, se, fe = 0, de = 0, he = Array.isArray(w.CellXf), Ae, ce = [], oe = [], pe = Array.isArray(A), ue = [], le = {}, ve = false, ge = !!b.sheetStubs, be = v.split(u), Ee = 0, _e = be.length; Ee != _e; ++Ee) {
        C = be[Ee].trim();
        var xe = C.length;
        if (xe !== 0) {
          var Se = 0;
          e: for (S = 0; S < xe; ++S) switch (C[S]) {
            case ">":
              if (C[S - 1] != "/") {
                ++S;
                break e;
              }
              if (b && b.cellStyles) {
                if (Y = parsexmltag(C.slice(Se, S), true), ee = Y.r != null ? parseInt(Y.r, 10) : ee + 1, ne = -1, b.sheetRows && b.sheetRows < ee) continue;
                le = {}, ve = false, Y.ht && (ve = true, le.hpt = parseFloat(Y.ht), le.hpx = pt2px(le.hpt)), Y.hidden == "1" && (ve = true, le.hidden = true), Y.outlineLevel != null && (ve = true, le.level = +Y.outlineLevel), ve && (ue[ee - 1] = le);
              }
              break;
            case "<":
              Se = S;
              break;
          }
          if (Se >= S) break;
          if (Y = parsexmltag(C.slice(Se, S), true), ee = Y.r != null ? parseInt(Y.r, 10) : ee + 1, ne = -1, !(b.sheetRows && b.sheetRows < ee)) {
            E.s.r > ee - 1 && (E.s.r = ee - 1), E.e.r < ee - 1 && (E.e.r = ee - 1), b && b.cellStyles && (le = {}, ve = false, Y.ht && (ve = true, le.hpt = parseFloat(Y.ht), le.hpx = pt2px(le.hpt)), Y.hidden == "1" && (ve = true, le.hidden = true), Y.outlineLevel != null && (ve = true, le.level = +Y.outlineLevel), ve && (ue[ee - 1] = le)), _ = C.slice(S).split(i);
            for (var je = 0; je != _.length && _[je].trim().charAt(0) == "<"; ++je) ;
            for (_ = _.slice(je), S = 0; S != _.length; ++S) if (C = _[S].trim(), C.length !== 0) {
              if (R = C.match(d), D = S, T = 0, O = 0, C = "<c " + (C.slice(0, 1) == "<" ? ">" : "") + C, R != null && R.length === 2) {
                for (D = 0, M = R[1], T = 0; T != M.length && !((O = M.charCodeAt(T) - 64) < 1 || O > 26); ++T) D = 26 * D + O;
                --D, ne = D;
              } else ++ne;
              for (T = 0; T != C.length && C.charCodeAt(T) !== 62; ++T) ;
              if (++T, Y = parsexmltag(C.slice(0, T), true), Y.r || (Y.r = encode_cell({
                r: ee - 1,
                c: ne
              })), M = C.slice(T), H = {
                t: ""
              }, (R = M.match(m)) != null && R[1] !== "" && (H.v = unescapexml(R[1])), b.cellFormula) {
                if ((R = M.match(h)) != null && R[1] !== "") {
                  if (H.f = unescapexml(utf8read(R[1])).replace(/\r\n/g, `
`), b.xlfn || (H.f = _xlfn(H.f)), R[0].indexOf('t="array"') > -1) H.F = (M.match(p) || [])[1], H.F.indexOf(":") > -1 && ce.push([
                    safe_decode_range(H.F),
                    H.F
                  ]);
                  else if (R[0].indexOf('t="shared"') > -1) {
                    se = parsexmltag(R[0]);
                    var Te = unescapexml(utf8read(R[1]));
                    b.xlfn || (Te = _xlfn(Te)), oe[parseInt(se.si, 10)] = [
                      se,
                      Te,
                      Y.r
                    ];
                  }
                } else (R = M.match(/<f[^>]*\/>/)) && (se = parsexmltag(R[0]), oe[se.si] && (H.f = shift_formula_xlsx(oe[se.si][1], oe[se.si][2], Y.r)));
                var Ie = decode_cell(Y.r);
                for (T = 0; T < ce.length; ++T) Ie.r >= ce[T][0].s.r && Ie.r <= ce[T][0].e.r && Ie.c >= ce[T][0].s.c && Ie.c <= ce[T][0].e.c && (H.F = ce[T][1]);
              }
              if (Y.t == null && H.v === void 0) if (H.f || H.F) H.v = 0, H.t = "n";
              else if (ge) H.t = "z";
              else continue;
              else H.t = Y.t || "n";
              switch (E.s.c > ne && (E.s.c = ne), E.e.c < ne && (E.e.c = ne), H.t) {
                case "n":
                  if (H.v == "" || H.v == null) {
                    if (!ge) continue;
                    H.t = "z";
                  } else H.v = parseFloat(H.v);
                  break;
                case "s":
                  if (typeof H.v > "u") {
                    if (!ge) continue;
                    H.t = "z";
                  } else ie = strs[parseInt(H.v, 10)], H.v = ie.t, H.r = ie.r, b.cellHTML && (H.h = ie.h);
                  break;
                case "str":
                  H.t = "s", H.v = H.v != null ? utf8read(H.v) : "", b.cellHTML && (H.h = escapehtml(H.v));
                  break;
                case "inlineStr":
                  R = M.match(f), H.t = "s", R != null && (ie = parse_si(R[1])) ? (H.v = ie.t, b.cellHTML && (H.h = ie.h)) : H.v = "";
                  break;
                case "b":
                  H.v = parsexmlbool(H.v);
                  break;
                case "d":
                  b.cellDates ? H.v = parseDate(H.v, 1) : (H.v = datenum(parseDate(H.v, 1)), H.t = "n");
                  break;
                case "e":
                  (!b || b.cellText !== false) && (H.w = H.v), H.v = RBErr[H.v];
                  break;
              }
              if (fe = de = 0, Ae = null, he && Y.s !== void 0 && (Ae = w.CellXf[Y.s], Ae != null && (Ae.numFmtId != null && (fe = Ae.numFmtId), b.cellStyles && Ae.fillId != null && (de = Ae.fillId))), safe_format(H, fe, de, b, j, w), b.cellDates && he && H.t == "n" && fmt_is_date(table_fmt[fe]) && (H.t = "d", H.v = numdate(H.v)), Y.cm && b.xlmeta) {
                var ke = (b.xlmeta.Cell || [])[+Y.cm - 1];
                ke && ke.type == "XLDAPR" && (H.D = true);
              }
              if (pe) {
                var $e = decode_cell(Y.r);
                A[$e.r] || (A[$e.r] = []), A[$e.r][$e.c] = H;
              } else A[Y.r] = H;
            }
          }
        }
      }
      ue.length > 0 && (A["!rows"] = ue);
    };
  })();
  function write_ws_xml_data(i, u, d, f) {
    var p = [], m = [], h = safe_decode_range(i["!ref"]), g = "", v, A = "", b = [], E = 0, j = 0, w = i["!rows"], S = Array.isArray(i), C = {
      r: A
    }, _, R = -1;
    for (j = h.s.c; j <= h.e.c; ++j) b[j] = encode_col(j);
    for (E = h.s.r; E <= h.e.r; ++E) {
      for (m = [], A = encode_row(E), j = h.s.c; j <= h.e.c; ++j) {
        v = b[j] + A;
        var D = S ? (i[E] || [])[j] : i[v];
        D !== void 0 && (g = write_ws_xml_cell(D, v, i, u)) != null && m.push(g);
      }
      (m.length > 0 || w && w[E]) && (C = {
        r: A
      }, w && w[E] && (_ = w[E], _.hidden && (C.hidden = 1), R = -1, _.hpx ? R = px2pt(_.hpx) : _.hpt && (R = _.hpt), R > -1 && (C.ht = R, C.customHeight = 1), _.level && (C.outlineLevel = _.level)), p[p.length] = writextag("row", m.join(""), C));
    }
    if (w) for (; E < w.length; ++E) w && w[E] && (C = {
      r: E + 1
    }, _ = w[E], _.hidden && (C.hidden = 1), R = -1, _.hpx ? R = px2pt(_.hpx) : _.hpt && (R = _.hpt), R > -1 && (C.ht = R, C.customHeight = 1), _.level && (C.outlineLevel = _.level), p[p.length] = writextag("row", "", C));
    return p.join("");
  }
  function write_ws_xml(i, u, d, f) {
    var p = [
      XML_HEADER,
      writextag("worksheet", null, {
        xmlns: XMLNS_main[0],
        "xmlns:r": XMLNS.r
      })
    ], m = d.SheetNames[i], h = 0, g = "", v = d.Sheets[m];
    v == null && (v = {});
    var A = v["!ref"] || "A1", b = safe_decode_range(A);
    if (b.e.c > 16383 || b.e.r > 1048575) {
      if (u.WTF) throw new Error("Range " + A + " exceeds format limit A1:XFD1048576");
      b.e.c = Math.min(b.e.c, 16383), b.e.r = Math.min(b.e.c, 1048575), A = encode_range(b);
    }
    f || (f = {}), v["!comments"] = [];
    var E = [];
    write_ws_xml_sheetpr(v, d, i, u, p), p[p.length] = writextag("dimension", null, {
      ref: A
    }), p[p.length] = write_ws_xml_sheetviews(v, u, i, d), u.sheetFormat && (p[p.length] = writextag("sheetFormatPr", null, {
      defaultRowHeight: u.sheetFormat.defaultRowHeight || "16",
      baseColWidth: u.sheetFormat.baseColWidth || "10",
      outlineLevelRow: u.sheetFormat.outlineLevelRow || "7"
    })), v["!cols"] != null && v["!cols"].length > 0 && (p[p.length] = write_ws_xml_cols(v, v["!cols"])), p[h = p.length] = "<sheetData/>", v["!links"] = [], v["!ref"] != null && (g = write_ws_xml_data(v, u), g.length > 0 && (p[p.length] = g)), p.length > h + 1 && (p[p.length] = "</sheetData>", p[h] = p[h].replace("/>", ">")), v["!protect"] && (p[p.length] = write_ws_xml_protection(v["!protect"])), v["!autofilter"] != null && (p[p.length] = write_ws_xml_autofilter(v["!autofilter"], v, d, i)), v["!merges"] != null && v["!merges"].length > 0 && (p[p.length] = write_ws_xml_merges(v["!merges"]));
    var j = -1, w, S = -1;
    return v["!links"].length > 0 && (p[p.length] = "<hyperlinks>", v["!links"].forEach(function(C) {
      C[1].Target && (w = {
        ref: C[0]
      }, C[1].Target.charAt(0) != "#" && (S = add_rels(f, -1, escapexml(C[1].Target).replace(/#.*$/, ""), RELS.HLINK), w["r:id"] = "rId" + S), (j = C[1].Target.indexOf("#")) > -1 && (w.location = escapexml(C[1].Target.slice(j + 1))), C[1].Tooltip && (w.tooltip = escapexml(C[1].Tooltip)), p[p.length] = writextag("hyperlink", null, w));
    }), p[p.length] = "</hyperlinks>"), delete v["!links"], v["!margins"] != null && (p[p.length] = write_ws_xml_margins(v["!margins"])), (!u || u.ignoreEC || u.ignoreEC == null) && (p[p.length] = writetag("ignoredErrors", writextag("ignoredError", null, {
      numberStoredAsText: 1,
      sqref: A
    }))), E.length > 0 && (S = add_rels(f, -1, "../drawings/drawing" + (i + 1) + ".xml", RELS.DRAW), p[p.length] = writextag("drawing", null, {
      "r:id": "rId" + S
    }), v["!drawing"] = E), v["!comments"].length > 0 && (S = add_rels(f, -1, "../drawings/vmlDrawing" + (i + 1) + ".vml", RELS.VML), p[p.length] = writextag("legacyDrawing", null, {
      "r:id": "rId" + S
    }), v["!legacy"] = S), p.length > 1 && (p[p.length] = "</worksheet>", p[1] = p[1].replace("/>", ">")), p.join("");
  }
  function parse_BrtRowHdr(i, u) {
    var d = {}, f = i.l + u;
    d.r = i.read_shift(4), i.l += 4;
    var p = i.read_shift(2);
    i.l += 1;
    var m = i.read_shift(1);
    return i.l = f, m & 7 && (d.level = m & 7), m & 16 && (d.hidden = true), m & 32 && (d.hpt = p / 20), d;
  }
  function write_BrtRowHdr(i, u, d) {
    var f = new_buf(145), p = (d["!rows"] || [])[i] || {};
    f.write_shift(4, i), f.write_shift(4, 0);
    var m = 320;
    p.hpx ? m = px2pt(p.hpx) * 20 : p.hpt && (m = p.hpt * 20), f.write_shift(2, m), f.write_shift(1, 0);
    var h = 0;
    p.level && (h |= p.level), p.hidden && (h |= 16), (p.hpx || p.hpt) && (h |= 32), f.write_shift(1, h), f.write_shift(1, 0);
    var g = 0, v = f.l;
    f.l += 4;
    for (var A = {
      r: i,
      c: 0
    }, b = 0; b < 16; ++b) if (!(u.s.c > b + 1 << 10 || u.e.c < b << 10)) {
      for (var E = -1, j = -1, w = b << 10; w < b + 1 << 10; ++w) {
        A.c = w;
        var S = Array.isArray(d) ? (d[A.r] || [])[A.c] : d[encode_cell(A)];
        S && (E < 0 && (E = w), j = w);
      }
      E < 0 || (++g, f.write_shift(4, E), f.write_shift(4, j));
    }
    var C = f.l;
    return f.l = v, f.write_shift(4, g), f.l = C, f.length > f.l ? f.slice(0, f.l) : f;
  }
  function write_row_header(i, u, d, f) {
    var p = write_BrtRowHdr(f, d, u);
    (p.length > 17 || (u["!rows"] || [])[f]) && write_record(i, 0, p);
  }
  var parse_BrtWsDim = parse_UncheckedRfX, write_BrtWsDim = write_UncheckedRfX;
  function parse_BrtWsFmtInfo() {
  }
  function parse_BrtWsProp(i, u) {
    var d = {}, f = i[i.l];
    return ++i.l, d.above = !(f & 64), d.left = !(f & 128), i.l += 18, d.name = parse_XLSBCodeName(i), d;
  }
  function write_BrtWsProp(i, u, d) {
    d == null && (d = new_buf(84 + 4 * i.length));
    var f = 192;
    u && (u.above && (f &= -65), u.left && (f &= -129)), d.write_shift(1, f);
    for (var p = 1; p < 3; ++p) d.write_shift(1, 0);
    return write_BrtColor({
      auto: 1
    }, d), d.write_shift(-4, -1), d.write_shift(-4, -1), write_XLSBCodeName(i, d), d.slice(0, d.l);
  }
  function parse_BrtCellBlank(i) {
    var u = parse_XLSBCell(i);
    return [
      u
    ];
  }
  function write_BrtCellBlank(i, u, d) {
    return d == null && (d = new_buf(8)), write_XLSBCell(u, d);
  }
  function parse_BrtShortBlank(i) {
    var u = parse_XLSBShortCell(i);
    return [
      u
    ];
  }
  function write_BrtShortBlank(i, u, d) {
    return d == null && (d = new_buf(4)), write_XLSBShortCell(u, d);
  }
  function parse_BrtCellBool(i) {
    var u = parse_XLSBCell(i), d = i.read_shift(1);
    return [
      u,
      d,
      "b"
    ];
  }
  function write_BrtCellBool(i, u, d) {
    return d == null && (d = new_buf(9)), write_XLSBCell(u, d), d.write_shift(1, i.v ? 1 : 0), d;
  }
  function parse_BrtShortBool(i) {
    var u = parse_XLSBShortCell(i), d = i.read_shift(1);
    return [
      u,
      d,
      "b"
    ];
  }
  function write_BrtShortBool(i, u, d) {
    return d == null && (d = new_buf(5)), write_XLSBShortCell(u, d), d.write_shift(1, i.v ? 1 : 0), d;
  }
  function parse_BrtCellError(i) {
    var u = parse_XLSBCell(i), d = i.read_shift(1);
    return [
      u,
      d,
      "e"
    ];
  }
  function write_BrtCellError(i, u, d) {
    return d == null && (d = new_buf(9)), write_XLSBCell(u, d), d.write_shift(1, i.v), d;
  }
  function parse_BrtShortError(i) {
    var u = parse_XLSBShortCell(i), d = i.read_shift(1);
    return [
      u,
      d,
      "e"
    ];
  }
  function write_BrtShortError(i, u, d) {
    return d == null && (d = new_buf(8)), write_XLSBShortCell(u, d), d.write_shift(1, i.v), d.write_shift(2, 0), d.write_shift(1, 0), d;
  }
  function parse_BrtCellIsst(i) {
    var u = parse_XLSBCell(i), d = i.read_shift(4);
    return [
      u,
      d,
      "s"
    ];
  }
  function write_BrtCellIsst(i, u, d) {
    return d == null && (d = new_buf(12)), write_XLSBCell(u, d), d.write_shift(4, u.v), d;
  }
  function parse_BrtShortIsst(i) {
    var u = parse_XLSBShortCell(i), d = i.read_shift(4);
    return [
      u,
      d,
      "s"
    ];
  }
  function write_BrtShortIsst(i, u, d) {
    return d == null && (d = new_buf(8)), write_XLSBShortCell(u, d), d.write_shift(4, u.v), d;
  }
  function parse_BrtCellReal(i) {
    var u = parse_XLSBCell(i), d = parse_Xnum(i);
    return [
      u,
      d,
      "n"
    ];
  }
  function write_BrtCellReal(i, u, d) {
    return d == null && (d = new_buf(16)), write_XLSBCell(u, d), write_Xnum(i.v, d), d;
  }
  function parse_BrtShortReal(i) {
    var u = parse_XLSBShortCell(i), d = parse_Xnum(i);
    return [
      u,
      d,
      "n"
    ];
  }
  function write_BrtShortReal(i, u, d) {
    return d == null && (d = new_buf(12)), write_XLSBShortCell(u, d), write_Xnum(i.v, d), d;
  }
  function parse_BrtCellRk(i) {
    var u = parse_XLSBCell(i), d = parse_RkNumber(i);
    return [
      u,
      d,
      "n"
    ];
  }
  function write_BrtCellRk(i, u, d) {
    return d == null && (d = new_buf(12)), write_XLSBCell(u, d), write_RkNumber(i.v, d), d;
  }
  function parse_BrtShortRk(i) {
    var u = parse_XLSBShortCell(i), d = parse_RkNumber(i);
    return [
      u,
      d,
      "n"
    ];
  }
  function write_BrtShortRk(i, u, d) {
    return d == null && (d = new_buf(8)), write_XLSBShortCell(u, d), write_RkNumber(i.v, d), d;
  }
  function parse_BrtCellRString(i) {
    var u = parse_XLSBCell(i), d = parse_RichStr(i);
    return [
      u,
      d,
      "is"
    ];
  }
  function parse_BrtCellSt(i) {
    var u = parse_XLSBCell(i), d = parse_XLWideString(i);
    return [
      u,
      d,
      "str"
    ];
  }
  function write_BrtCellSt(i, u, d) {
    return d == null && (d = new_buf(12 + 4 * i.v.length)), write_XLSBCell(u, d), write_XLWideString(i.v, d), d.length > d.l ? d.slice(0, d.l) : d;
  }
  function parse_BrtShortSt(i) {
    var u = parse_XLSBShortCell(i), d = parse_XLWideString(i);
    return [
      u,
      d,
      "str"
    ];
  }
  function write_BrtShortSt(i, u, d) {
    return d == null && (d = new_buf(8 + 4 * i.v.length)), write_XLSBShortCell(u, d), write_XLWideString(i.v, d), d.length > d.l ? d.slice(0, d.l) : d;
  }
  function parse_BrtFmlaBool(i, u, d) {
    var f = i.l + u, p = parse_XLSBCell(i);
    p.r = d["!row"];
    var m = i.read_shift(1), h = [
      p,
      m,
      "b"
    ];
    if (d.cellFormula) {
      i.l += 2;
      var g = parse_XLSBCellParsedFormula(i, f - i.l, d);
      h[3] = stringify_formula(g, null, p, d.supbooks, d);
    } else i.l = f;
    return h;
  }
  function parse_BrtFmlaError(i, u, d) {
    var f = i.l + u, p = parse_XLSBCell(i);
    p.r = d["!row"];
    var m = i.read_shift(1), h = [
      p,
      m,
      "e"
    ];
    if (d.cellFormula) {
      i.l += 2;
      var g = parse_XLSBCellParsedFormula(i, f - i.l, d);
      h[3] = stringify_formula(g, null, p, d.supbooks, d);
    } else i.l = f;
    return h;
  }
  function parse_BrtFmlaNum(i, u, d) {
    var f = i.l + u, p = parse_XLSBCell(i);
    p.r = d["!row"];
    var m = parse_Xnum(i), h = [
      p,
      m,
      "n"
    ];
    if (d.cellFormula) {
      i.l += 2;
      var g = parse_XLSBCellParsedFormula(i, f - i.l, d);
      h[3] = stringify_formula(g, null, p, d.supbooks, d);
    } else i.l = f;
    return h;
  }
  function parse_BrtFmlaString(i, u, d) {
    var f = i.l + u, p = parse_XLSBCell(i);
    p.r = d["!row"];
    var m = parse_XLWideString(i), h = [
      p,
      m,
      "str"
    ];
    if (d.cellFormula) {
      i.l += 2;
      var g = parse_XLSBCellParsedFormula(i, f - i.l, d);
      h[3] = stringify_formula(g, null, p, d.supbooks, d);
    } else i.l = f;
    return h;
  }
  var parse_BrtMergeCell = parse_UncheckedRfX, write_BrtMergeCell = write_UncheckedRfX;
  function write_BrtBeginMergeCells(i, u) {
    return u == null && (u = new_buf(4)), u.write_shift(4, i), u;
  }
  function parse_BrtHLink(i, u) {
    var d = i.l + u, f = parse_UncheckedRfX(i), p = parse_XLNullableWideString(i), m = parse_XLWideString(i), h = parse_XLWideString(i), g = parse_XLWideString(i);
    i.l = d;
    var v = {
      rfx: f,
      relId: p,
      loc: m,
      display: g
    };
    return h && (v.Tooltip = h), v;
  }
  function write_BrtHLink(i, u) {
    var d = new_buf(50 + 4 * (i[1].Target.length + (i[1].Tooltip || "").length));
    write_UncheckedRfX({
      s: decode_cell(i[0]),
      e: decode_cell(i[0])
    }, d), write_RelID("rId" + u, d);
    var f = i[1].Target.indexOf("#"), p = f == -1 ? "" : i[1].Target.slice(f + 1);
    return write_XLWideString(p || "", d), write_XLWideString(i[1].Tooltip || "", d), write_XLWideString("", d), d.slice(0, d.l);
  }
  function parse_BrtPane() {
  }
  function parse_BrtArrFmla(i, u, d) {
    var f = i.l + u, p = parse_RfX(i), m = i.read_shift(1), h = [
      p
    ];
    if (h[2] = m, d.cellFormula) {
      var g = parse_XLSBArrayParsedFormula(i, f - i.l, d);
      h[1] = g;
    } else i.l = f;
    return h;
  }
  function parse_BrtShrFmla(i, u, d) {
    var f = i.l + u, p = parse_UncheckedRfX(i), m = [
      p
    ];
    if (d.cellFormula) {
      var h = parse_XLSBSharedParsedFormula(i, f - i.l, d);
      m[1] = h, i.l = f;
    } else i.l = f;
    return m;
  }
  function write_BrtColInfo(i, u, d) {
    d == null && (d = new_buf(18));
    var f = col_obj_w(i, u);
    d.write_shift(-4, i), d.write_shift(-4, i), d.write_shift(4, (f.width || 10) * 256), d.write_shift(4, 0);
    var p = 0;
    return u.hidden && (p |= 1), typeof f.width == "number" && (p |= 2), u.level && (p |= u.level << 8), d.write_shift(2, p), d;
  }
  var BrtMarginKeys = [
    "left",
    "right",
    "top",
    "bottom",
    "header",
    "footer"
  ];
  function parse_BrtMargins(i) {
    var u = {};
    return BrtMarginKeys.forEach(function(d) {
      u[d] = parse_Xnum(i);
    }), u;
  }
  function write_BrtMargins(i, u) {
    return u == null && (u = new_buf(48)), default_margins(i), BrtMarginKeys.forEach(function(d) {
      write_Xnum(i[d], u);
    }), u;
  }
  function parse_BrtBeginWsView(i) {
    var u = i.read_shift(2);
    return i.l += 28, {
      RTL: u & 32
    };
  }
  function write_BrtBeginWsView(i, u, d) {
    d == null && (d = new_buf(30));
    var f = 924;
    return (((u || {}).Views || [])[0] || {}).RTL && (f |= 32), d.write_shift(2, f), d.write_shift(4, 0), d.write_shift(4, 0), d.write_shift(4, 0), d.write_shift(1, 0), d.write_shift(1, 0), d.write_shift(2, 0), d.write_shift(2, 100), d.write_shift(2, 0), d.write_shift(2, 0), d.write_shift(2, 0), d.write_shift(4, 0), d;
  }
  function write_BrtCellIgnoreEC(i) {
    var u = new_buf(24);
    return u.write_shift(4, 4), u.write_shift(4, 1), write_UncheckedRfX(i, u), u;
  }
  function write_BrtSheetProtection(i, u) {
    return u == null && (u = new_buf(66)), u.write_shift(2, i.password ? crypto_CreatePasswordVerifier_Method1(i.password) : 0), u.write_shift(4, 1), [
      [
        "objects",
        false
      ],
      [
        "scenarios",
        false
      ],
      [
        "formatCells",
        true
      ],
      [
        "formatColumns",
        true
      ],
      [
        "formatRows",
        true
      ],
      [
        "insertColumns",
        true
      ],
      [
        "insertRows",
        true
      ],
      [
        "insertHyperlinks",
        true
      ],
      [
        "deleteColumns",
        true
      ],
      [
        "deleteRows",
        true
      ],
      [
        "selectLockedCells",
        false
      ],
      [
        "sort",
        true
      ],
      [
        "autoFilter",
        true
      ],
      [
        "pivotTables",
        true
      ],
      [
        "selectUnlockedCells",
        false
      ]
    ].forEach(function(d) {
      d[1] ? u.write_shift(4, i[d[0]] != null && !i[d[0]] ? 1 : 0) : u.write_shift(4, i[d[0]] != null && i[d[0]] ? 0 : 1);
    }), u;
  }
  function parse_BrtDVal() {
  }
  function parse_BrtDVal14() {
  }
  function parse_ws_bin(i, u, d, f, p, m, h) {
    if (!i) return i;
    var g = u || {};
    f || (f = {
      "!id": {}
    });
    var v = g.dense ? [] : {}, A, b = {
      s: {
        r: 2e6,
        c: 2e6
      },
      e: {
        r: 0,
        c: 0
      }
    }, E = false, j = false, w, S, C, _, R, D, T, O, M, H = [];
    g.biff = 12, g["!row"] = 0;
    var Y = 0, ee = false, ne = [], ie = {}, se = g.supbooks || p.supbooks || [
      []
    ];
    if (se.sharedf = ie, se.arrayf = ne, se.SheetNames = p.SheetNames || p.Sheets.map(function(pe) {
      return pe.name;
    }), !g.supbooks && (g.supbooks = se, p.Names)) for (var fe = 0; fe < p.Names.length; ++fe) se[0][fe + 1] = p.Names[fe];
    var de = [], he = [], Ae = false;
    XLSBRecordEnum[16] = {
      n: "BrtShortReal",
      f: parse_BrtShortReal
    };
    var ce;
    if (recordhopper(i, function(ue, le, ve) {
      if (!j) switch (ve) {
        case 148:
          A = ue;
          break;
        case 0:
          w = ue, g.sheetRows && g.sheetRows <= w.r && (j = true), O = encode_row(_ = w.r), g["!row"] = w.r, (ue.hidden || ue.hpt || ue.level != null) && (ue.hpt && (ue.hpx = pt2px(ue.hpt)), he[ue.r] = ue);
          break;
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
        case 7:
        case 8:
        case 9:
        case 10:
        case 11:
        case 13:
        case 14:
        case 15:
        case 16:
        case 17:
        case 18:
        case 62:
          switch (S = {
            t: ue[2]
          }, ue[2]) {
            case "n":
              S.v = ue[1];
              break;
            case "s":
              T = strs[ue[1]], S.v = T.t, S.r = T.r;
              break;
            case "b":
              S.v = !!ue[1];
              break;
            case "e":
              S.v = ue[1], g.cellText !== false && (S.w = BErr[S.v]);
              break;
            case "str":
              S.t = "s", S.v = ue[1];
              break;
            case "is":
              S.t = "s", S.v = ue[1].t;
              break;
          }
          if ((C = h.CellXf[ue[0].iStyleRef]) && safe_format(S, C.numFmtId, null, g, m, h), R = ue[0].c == -1 ? R + 1 : ue[0].c, g.dense ? (v[_] || (v[_] = []), v[_][R] = S) : v[encode_col(R) + O] = S, g.cellFormula) {
            for (ee = false, Y = 0; Y < ne.length; ++Y) {
              var ge = ne[Y];
              w.r >= ge[0].s.r && w.r <= ge[0].e.r && R >= ge[0].s.c && R <= ge[0].e.c && (S.F = encode_range(ge[0]), ee = true);
            }
            !ee && ue.length > 3 && (S.f = ue[3]);
          }
          if (b.s.r > w.r && (b.s.r = w.r), b.s.c > R && (b.s.c = R), b.e.r < w.r && (b.e.r = w.r), b.e.c < R && (b.e.c = R), g.cellDates && C && S.t == "n" && fmt_is_date(table_fmt[C.numFmtId])) {
            var be = SSF_parse_date_code(S.v);
            be && (S.t = "d", S.v = new Date(be.y, be.m - 1, be.d, be.H, be.M, be.S, be.u));
          }
          ce && (ce.type == "XLDAPR" && (S.D = true), ce = void 0);
          break;
        case 1:
        case 12:
          if (!g.sheetStubs || E) break;
          S = {
            t: "z",
            v: void 0
          }, R = ue[0].c == -1 ? R + 1 : ue[0].c, g.dense ? (v[_] || (v[_] = []), v[_][R] = S) : v[encode_col(R) + O] = S, b.s.r > w.r && (b.s.r = w.r), b.s.c > R && (b.s.c = R), b.e.r < w.r && (b.e.r = w.r), b.e.c < R && (b.e.c = R), ce && (ce.type == "XLDAPR" && (S.D = true), ce = void 0);
          break;
        case 176:
          H.push(ue);
          break;
        case 49:
          ce = ((g.xlmeta || {}).Cell || [])[ue - 1];
          break;
        case 494:
          var Ee = f["!id"][ue.relId];
          for (Ee ? (ue.Target = Ee.Target, ue.loc && (ue.Target += "#" + ue.loc), ue.Rel = Ee) : ue.relId == "" && (ue.Target = "#" + ue.loc), _ = ue.rfx.s.r; _ <= ue.rfx.e.r; ++_) for (R = ue.rfx.s.c; R <= ue.rfx.e.c; ++R) g.dense ? (v[_] || (v[_] = []), v[_][R] || (v[_][R] = {
            t: "z",
            v: void 0
          }), v[_][R].l = ue) : (D = encode_cell({
            c: R,
            r: _
          }), v[D] || (v[D] = {
            t: "z",
            v: void 0
          }), v[D].l = ue);
          break;
        case 426:
          if (!g.cellFormula) break;
          ne.push(ue), M = g.dense ? v[_][R] : v[encode_col(R) + O], M.f = stringify_formula(ue[1], b, {
            r: w.r,
            c: R
          }, se, g), M.F = encode_range(ue[0]);
          break;
        case 427:
          if (!g.cellFormula) break;
          ie[encode_cell(ue[0].s)] = ue[1], M = g.dense ? v[_][R] : v[encode_col(R) + O], M.f = stringify_formula(ue[1], b, {
            r: w.r,
            c: R
          }, se, g);
          break;
        case 60:
          if (!g.cellStyles) break;
          for (; ue.e >= ue.s; ) de[ue.e--] = {
            width: ue.w / 256,
            hidden: !!(ue.flags & 1),
            level: ue.level
          }, Ae || (Ae = true, find_mdw_colw(ue.w / 256)), process_col(de[ue.e + 1]);
          break;
        case 161:
          v["!autofilter"] = {
            ref: encode_range(ue)
          };
          break;
        case 476:
          v["!margins"] = ue;
          break;
        case 147:
          p.Sheets[d] || (p.Sheets[d] = {}), ue.name && (p.Sheets[d].CodeName = ue.name), (ue.above || ue.left) && (v["!outline"] = {
            above: ue.above,
            left: ue.left
          });
          break;
        case 137:
          p.Views || (p.Views = [
            {}
          ]), p.Views[0] || (p.Views[0] = {}), ue.RTL && (p.Views[0].RTL = true);
          break;
        case 485:
          break;
        case 64:
        case 1053:
          break;
        case 151:
          break;
        case 152:
        case 175:
        case 644:
        case 625:
        case 562:
        case 396:
        case 1112:
        case 1146:
        case 471:
        case 1050:
        case 649:
        case 1105:
        case 589:
        case 607:
        case 564:
        case 1055:
        case 168:
        case 174:
        case 1180:
        case 499:
        case 507:
        case 550:
        case 171:
        case 167:
        case 1177:
        case 169:
        case 1181:
        case 551:
        case 552:
        case 661:
        case 639:
        case 478:
        case 537:
        case 477:
        case 536:
        case 1103:
        case 680:
        case 1104:
        case 1024:
        case 663:
        case 535:
        case 678:
        case 504:
        case 1043:
        case 428:
        case 170:
        case 3072:
        case 50:
        case 2070:
        case 1045:
          break;
        case 35:
          E = true;
          break;
        case 36:
          E = false;
          break;
        case 37:
          E = true;
          break;
        case 38:
          E = false;
          break;
        default:
          if (!le.T) {
            if (!E || g.WTF) throw new Error("Unexpected record 0x" + ve.toString(16));
          }
      }
    }, g), delete g.supbooks, delete g["!row"], !v["!ref"] && (b.s.r < 2e6 || A && (A.e.r > 0 || A.e.c > 0 || A.s.r > 0 || A.s.c > 0)) && (v["!ref"] = encode_range(A || b)), g.sheetRows && v["!ref"]) {
      var oe = safe_decode_range(v["!ref"]);
      g.sheetRows <= +oe.e.r && (oe.e.r = g.sheetRows - 1, oe.e.r > b.e.r && (oe.e.r = b.e.r), oe.e.r < oe.s.r && (oe.s.r = oe.e.r), oe.e.c > b.e.c && (oe.e.c = b.e.c), oe.e.c < oe.s.c && (oe.s.c = oe.e.c), v["!fullref"] = v["!ref"], v["!ref"] = encode_range(oe));
    }
    return H.length > 0 && (v["!merges"] = H), de.length > 0 && (v["!cols"] = de), he.length > 0 && (v["!rows"] = he), v;
  }
  function write_ws_bin_cell(i, u, d, f, p, m, h) {
    if (u.v === void 0) return false;
    var g = "";
    switch (u.t) {
      case "b":
        g = u.v ? "1" : "0";
        break;
      case "d":
        u = dup(u), u.z = u.z || table_fmt[14], u.v = datenum(parseDate(u.v)), u.t = "n";
        break;
      case "n":
      case "e":
        g = "" + u.v;
        break;
      default:
        g = u.v;
        break;
    }
    var v = {
      r: d,
      c: f
    };
    switch (v.s = get_cell_style(p.cellXfs, u, p), u.l && m["!links"].push([
      encode_cell(v),
      u.l
    ]), u.c && m["!comments"].push([
      encode_cell(v),
      u.c
    ]), u.t) {
      case "s":
      case "str":
        return p.bookSST ? (g = get_sst_id(p.Strings, u.v, p.revStrings), v.t = "s", v.v = g, h ? write_record(i, 18, write_BrtShortIsst(u, v)) : write_record(i, 7, write_BrtCellIsst(u, v))) : (v.t = "str", h ? write_record(i, 17, write_BrtShortSt(u, v)) : write_record(i, 6, write_BrtCellSt(u, v))), true;
      case "n":
        return u.v == (u.v | 0) && u.v > -1e3 && u.v < 1e3 ? h ? write_record(i, 13, write_BrtShortRk(u, v)) : write_record(i, 2, write_BrtCellRk(u, v)) : h ? write_record(i, 16, write_BrtShortReal(u, v)) : write_record(i, 5, write_BrtCellReal(u, v)), true;
      case "b":
        return v.t = "b", h ? write_record(i, 15, write_BrtShortBool(u, v)) : write_record(i, 4, write_BrtCellBool(u, v)), true;
      case "e":
        return v.t = "e", h ? write_record(i, 14, write_BrtShortError(u, v)) : write_record(i, 3, write_BrtCellError(u, v)), true;
    }
    return h ? write_record(i, 12, write_BrtShortBlank(u, v)) : write_record(i, 1, write_BrtCellBlank(u, v)), true;
  }
  function write_CELLTABLE(i, u, d, f) {
    var p = safe_decode_range(u["!ref"] || "A1"), m, h = "", g = [];
    write_record(i, 145);
    var v = Array.isArray(u), A = p.e.r;
    u["!rows"] && (A = Math.max(p.e.r, u["!rows"].length - 1));
    for (var b = p.s.r; b <= A; ++b) {
      h = encode_row(b), write_row_header(i, u, p, b);
      var E = false;
      if (b <= p.e.r) for (var j = p.s.c; j <= p.e.c; ++j) {
        b === p.s.r && (g[j] = encode_col(j)), m = g[j] + h;
        var w = v ? (u[b] || [])[j] : u[m];
        if (!w) {
          E = false;
          continue;
        }
        E = write_ws_bin_cell(i, w, b, j, f, u, E);
      }
    }
    write_record(i, 146);
  }
  function write_MERGECELLS(i, u) {
    !u || !u["!merges"] || (write_record(i, 177, write_BrtBeginMergeCells(u["!merges"].length)), u["!merges"].forEach(function(d) {
      write_record(i, 176, write_BrtMergeCell(d));
    }), write_record(i, 178));
  }
  function write_COLINFOS(i, u) {
    !u || !u["!cols"] || (write_record(i, 390), u["!cols"].forEach(function(d, f) {
      d && write_record(i, 60, write_BrtColInfo(f, d));
    }), write_record(i, 391));
  }
  function write_IGNOREECS(i, u) {
    !u || !u["!ref"] || (write_record(i, 648), write_record(i, 649, write_BrtCellIgnoreEC(safe_decode_range(u["!ref"]))), write_record(i, 650));
  }
  function write_HLINKS(i, u, d) {
    u["!links"].forEach(function(f) {
      if (f[1].Target) {
        var p = add_rels(d, -1, f[1].Target.replace(/#.*$/, ""), RELS.HLINK);
        write_record(i, 494, write_BrtHLink(f, p));
      }
    }), delete u["!links"];
  }
  function write_LEGACYDRAWING(i, u, d, f) {
    if (u["!comments"].length > 0) {
      var p = add_rels(f, -1, "../drawings/vmlDrawing" + (d + 1) + ".vml", RELS.VML);
      write_record(i, 551, write_RelID("rId" + p)), u["!legacy"] = p;
    }
  }
  function write_AUTOFILTER(i, u, d, f) {
    if (u["!autofilter"]) {
      var p = u["!autofilter"], m = typeof p.ref == "string" ? p.ref : encode_range(p.ref);
      d.Workbook || (d.Workbook = {
        Sheets: []
      }), d.Workbook.Names || (d.Workbook.Names = []);
      var h = d.Workbook.Names, g = decode_range(m);
      g.s.r == g.e.r && (g.e.r = decode_range(u["!ref"]).e.r, m = encode_range(g));
      for (var v = 0; v < h.length; ++v) {
        var A = h[v];
        if (A.Name == "_xlnm._FilterDatabase" && A.Sheet == f) {
          A.Ref = "'" + d.SheetNames[f] + "'!" + m;
          break;
        }
      }
      v == h.length && h.push({
        Name: "_xlnm._FilterDatabase",
        Sheet: f,
        Ref: "'" + d.SheetNames[f] + "'!" + m
      }), write_record(i, 161, write_UncheckedRfX(safe_decode_range(m))), write_record(i, 162);
    }
  }
  function write_WSVIEWS2(i, u, d) {
    write_record(i, 133), write_record(i, 137, write_BrtBeginWsView(u, d)), write_record(i, 138), write_record(i, 134);
  }
  function write_SHEETPROTECT(i, u) {
    u["!protect"] && write_record(i, 535, write_BrtSheetProtection(u["!protect"]));
  }
  function write_ws_bin(i, u, d, f) {
    var p = buf_array(), m = d.SheetNames[i], h = d.Sheets[m] || {}, g = m;
    try {
      d && d.Workbook && (g = d.Workbook.Sheets[i].CodeName || g);
    } catch {
    }
    var v = safe_decode_range(h["!ref"] || "A1");
    if (v.e.c > 16383 || v.e.r > 1048575) {
      if (u.WTF) throw new Error("Range " + (h["!ref"] || "A1") + " exceeds format limit A1:XFD1048576");
      v.e.c = Math.min(v.e.c, 16383), v.e.r = Math.min(v.e.c, 1048575);
    }
    return h["!links"] = [], h["!comments"] = [], write_record(p, 129), (d.vbaraw || h["!outline"]) && write_record(p, 147, write_BrtWsProp(g, h["!outline"])), write_record(p, 148, write_BrtWsDim(v)), write_WSVIEWS2(p, h, d.Workbook), write_COLINFOS(p, h), write_CELLTABLE(p, h, i, u), write_SHEETPROTECT(p, h), write_AUTOFILTER(p, h, d, i), write_MERGECELLS(p, h), write_HLINKS(p, h, f), h["!margins"] && write_record(p, 476, write_BrtMargins(h["!margins"])), (!u || u.ignoreEC || u.ignoreEC == null) && write_IGNOREECS(p, h), write_LEGACYDRAWING(p, h, i, f), write_record(p, 130), p.end();
  }
  function parse_Cache(i) {
    var u = [], d = i.match(/^<c:numCache>/), f;
    (i.match(/<c:pt idx="(\d*)">(.*?)<\/c:pt>/mg) || []).forEach(function(m) {
      var h = m.match(/<c:pt idx="(\d*?)"><c:v>(.*)<\/c:v><\/c:pt>/);
      h && (u[+h[1]] = d ? +h[2] : h[2]);
    });
    var p = unescapexml((i.match(/<c:formatCode>([\s\S]*?)<\/c:formatCode>/) || [
      "",
      "General"
    ])[1]);
    return (i.match(/<c:f>(.*?)<\/c:f>/mg) || []).forEach(function(m) {
      f = m.replace(/<.*?>/g, "");
    }), [
      u,
      p,
      f
    ];
  }
  function parse_chart(i, u, d, f, p, m) {
    var h = m || {
      "!type": "chart"
    };
    if (!i) return m;
    var g = 0, v = 0, A = "A", b = {
      s: {
        r: 2e6,
        c: 2e6
      },
      e: {
        r: 0,
        c: 0
      }
    };
    return (i.match(/<c:numCache>[\s\S]*?<\/c:numCache>/gm) || []).forEach(function(E) {
      var j = parse_Cache(E);
      b.s.r = b.s.c = 0, b.e.c = g, A = encode_col(g), j[0].forEach(function(w, S) {
        h[A + encode_row(S)] = {
          t: "n",
          v: w,
          z: j[1]
        }, v = S;
      }), b.e.r < v && (b.e.r = v), ++g;
    }), g > 0 && (h["!ref"] = encode_range(b)), h;
  }
  function parse_cs_xml(i, u, d, f, p) {
    if (!i) return i;
    f || (f = {
      "!id": {}
    });
    var m = {
      "!type": "chart",
      "!drawel": null,
      "!rel": ""
    }, h, g = i.match(sheetprregex);
    return g && parse_ws_xml_sheetpr(g[0], m, p, d), (h = i.match(/drawing r:id="(.*?)"/)) && (m["!rel"] = h[1]), f["!id"][m["!rel"]] && (m["!drawel"] = f["!id"][m["!rel"]]), m;
  }
  function parse_BrtCsProp(i, u) {
    i.l += 10;
    var d = parse_XLWideString(i);
    return {
      name: d
    };
  }
  function parse_cs_bin(i, u, d, f, p) {
    if (!i) return i;
    f || (f = {
      "!id": {}
    });
    var m = {
      "!type": "chart",
      "!drawel": null,
      "!rel": ""
    }, h = false;
    return recordhopper(i, function(v, A, b) {
      switch (b) {
        case 550:
          m["!rel"] = v;
          break;
        case 651:
          p.Sheets[d] || (p.Sheets[d] = {}), v.name && (p.Sheets[d].CodeName = v.name);
          break;
        case 562:
        case 652:
        case 669:
        case 679:
        case 551:
        case 552:
        case 476:
        case 3072:
          break;
        case 35:
          h = true;
          break;
        case 36:
          h = false;
          break;
        case 37:
          break;
        case 38:
          break;
        default:
          if (!(A.T > 0)) {
            if (!(A.T < 0)) {
              if (!h || u.WTF) throw new Error("Unexpected record 0x" + b.toString(16));
            }
          }
      }
    }, u), f["!id"][m["!rel"]] && (m["!drawel"] = f["!id"][m["!rel"]]), m;
  }
  var WBPropsDef = [
    [
      "allowRefreshQuery",
      false,
      "bool"
    ],
    [
      "autoCompressPictures",
      true,
      "bool"
    ],
    [
      "backupFile",
      false,
      "bool"
    ],
    [
      "checkCompatibility",
      false,
      "bool"
    ],
    [
      "CodeName",
      ""
    ],
    [
      "date1904",
      false,
      "bool"
    ],
    [
      "defaultThemeVersion",
      0,
      "int"
    ],
    [
      "filterPrivacy",
      false,
      "bool"
    ],
    [
      "hidePivotFieldList",
      false,
      "bool"
    ],
    [
      "promptedSolutions",
      false,
      "bool"
    ],
    [
      "publishItems",
      false,
      "bool"
    ],
    [
      "refreshAllConnections",
      false,
      "bool"
    ],
    [
      "saveExternalLinkValues",
      true,
      "bool"
    ],
    [
      "showBorderUnselectedTables",
      true,
      "bool"
    ],
    [
      "showInkAnnotation",
      true,
      "bool"
    ],
    [
      "showObjects",
      "all"
    ],
    [
      "showPivotChartFilter",
      false,
      "bool"
    ],
    [
      "updateLinks",
      "userSet"
    ]
  ], WBViewDef = [
    [
      "activeTab",
      0,
      "int"
    ],
    [
      "autoFilterDateGrouping",
      true,
      "bool"
    ],
    [
      "firstSheet",
      0,
      "int"
    ],
    [
      "minimized",
      false,
      "bool"
    ],
    [
      "showHorizontalScroll",
      true,
      "bool"
    ],
    [
      "showSheetTabs",
      true,
      "bool"
    ],
    [
      "showVerticalScroll",
      true,
      "bool"
    ],
    [
      "tabRatio",
      600,
      "int"
    ],
    [
      "visibility",
      "visible"
    ]
  ], SheetDef = [], CalcPrDef = [
    [
      "calcCompleted",
      "true"
    ],
    [
      "calcMode",
      "auto"
    ],
    [
      "calcOnSave",
      "true"
    ],
    [
      "concurrentCalc",
      "true"
    ],
    [
      "fullCalcOnLoad",
      "false"
    ],
    [
      "fullPrecision",
      "true"
    ],
    [
      "iterate",
      "false"
    ],
    [
      "iterateCount",
      "100"
    ],
    [
      "iterateDelta",
      "0.001"
    ],
    [
      "refMode",
      "A1"
    ]
  ];
  function push_defaults_array(i, u) {
    for (var d = 0; d != i.length; ++d) for (var f = i[d], p = 0; p != u.length; ++p) {
      var m = u[p];
      if (f[m[0]] == null) f[m[0]] = m[1];
      else switch (m[2]) {
        case "bool":
          typeof f[m[0]] == "string" && (f[m[0]] = parsexmlbool(f[m[0]]));
          break;
        case "int":
          typeof f[m[0]] == "string" && (f[m[0]] = parseInt(f[m[0]], 10));
          break;
      }
    }
  }
  function push_defaults(i, u) {
    for (var d = 0; d != u.length; ++d) {
      var f = u[d];
      if (i[f[0]] == null) i[f[0]] = f[1];
      else switch (f[2]) {
        case "bool":
          typeof i[f[0]] == "string" && (i[f[0]] = parsexmlbool(i[f[0]]));
          break;
        case "int":
          typeof i[f[0]] == "string" && (i[f[0]] = parseInt(i[f[0]], 10));
          break;
      }
    }
  }
  function parse_wb_defaults(i) {
    push_defaults(i.WBProps, WBPropsDef), push_defaults(i.CalcPr, CalcPrDef), push_defaults_array(i.WBView, WBViewDef), push_defaults_array(i.Sheets, SheetDef), _ssfopts.date1904 = parsexmlbool(i.WBProps.date1904);
  }
  function safe1904(i) {
    return !i.Workbook || !i.Workbook.WBProps ? "false" : parsexmlbool(i.Workbook.WBProps.date1904) ? "true" : "false";
  }
  var badchars = "][*?/\\".split("");
  function check_ws_name(i, u) {
    if (i.length > 31) throw new Error("Sheet names cannot exceed 31 chars");
    var d = true;
    return badchars.forEach(function(f) {
      if (i.indexOf(f) != -1) throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
    }), d;
  }
  function check_wb_names(i, u, d) {
    i.forEach(function(f, p) {
      check_ws_name(f);
      for (var m = 0; m < p; ++m) if (f == i[m]) throw new Error("Duplicate Sheet Name: " + f);
      if (d) {
        var h = u && u[p] && u[p].CodeName || f;
        if (h.charCodeAt(0) == 95 && h.length > 22) throw new Error("Bad Code Name: Worksheet" + h);
      }
    });
  }
  function check_wb(i) {
    if (!i || !i.SheetNames || !i.Sheets) throw new Error("Invalid Workbook");
    if (!i.SheetNames.length) throw new Error("Workbook is empty");
    var u = i.Workbook && i.Workbook.Sheets || [];
    check_wb_names(i.SheetNames, u, !!i.vbaraw);
    for (var d = 0; d < i.SheetNames.length; ++d) check_ws(i.Sheets[i.SheetNames[d]], i.SheetNames[d], d);
  }
  var wbnsregex = /<\w+:workbook/;
  function parse_wb_xml(i, u) {
    if (!i) throw new Error("Could not find file");
    var d = {
      AppVersion: {},
      WBProps: {},
      WBView: [],
      Sheets: [],
      CalcPr: {},
      Names: [],
      xmlns: ""
    }, f = false, p = "xmlns", m = {}, h = 0;
    if (i.replace(tagregex, function(v, A) {
      var b = parsexmltag(v);
      switch (strip_ns(b[0])) {
        case "<?xml":
          break;
        case "<workbook":
          v.match(wbnsregex) && (p = "xmlns" + v.match(/<(\w+):/)[1]), d.xmlns = b[p];
          break;
        case "</workbook>":
          break;
        case "<fileVersion":
          delete b[0], d.AppVersion = b;
          break;
        case "<fileVersion/>":
        case "</fileVersion>":
          break;
        case "<fileSharing":
          break;
        case "<fileSharing/>":
          break;
        case "<workbookPr":
        case "<workbookPr/>":
          WBPropsDef.forEach(function(E) {
            if (b[E[0]] != null) switch (E[2]) {
              case "bool":
                d.WBProps[E[0]] = parsexmlbool(b[E[0]]);
                break;
              case "int":
                d.WBProps[E[0]] = parseInt(b[E[0]], 10);
                break;
              default:
                d.WBProps[E[0]] = b[E[0]];
            }
          }), b.codeName && (d.WBProps.CodeName = utf8read(b.codeName));
          break;
        case "</workbookPr>":
          break;
        case "<workbookProtection":
          break;
        case "<workbookProtection/>":
          break;
        case "<bookViews":
        case "<bookViews>":
        case "</bookViews>":
          break;
        case "<workbookView":
        case "<workbookView/>":
          delete b[0], d.WBView.push(b);
          break;
        case "</workbookView>":
          break;
        case "<sheets":
        case "<sheets>":
        case "</sheets>":
          break;
        case "<sheet":
          switch (b.state) {
            case "hidden":
              b.Hidden = 1;
              break;
            case "veryHidden":
              b.Hidden = 2;
              break;
            default:
              b.Hidden = 0;
          }
          delete b.state, b.name = unescapexml(utf8read(b.name)), delete b[0], d.Sheets.push(b);
          break;
        case "</sheet>":
          break;
        case "<functionGroups":
        case "<functionGroups/>":
          break;
        case "<functionGroup":
          break;
        case "<externalReferences":
        case "</externalReferences>":
        case "<externalReferences>":
          break;
        case "<externalReference":
          break;
        case "<definedNames/>":
          break;
        case "<definedNames>":
        case "<definedNames":
          f = true;
          break;
        case "</definedNames>":
          f = false;
          break;
        case "<definedName":
          m = {}, m.Name = utf8read(b.name), b.comment && (m.Comment = b.comment), b.localSheetId && (m.Sheet = +b.localSheetId), parsexmlbool(b.hidden || "0") && (m.Hidden = true), h = A + v.length;
          break;
        case "</definedName>":
          m.Ref = unescapexml(utf8read(i.slice(h, A))), d.Names.push(m);
          break;
        case "<definedName/>":
          break;
        case "<calcPr":
          delete b[0], d.CalcPr = b;
          break;
        case "<calcPr/>":
          delete b[0], d.CalcPr = b;
          break;
        case "</calcPr>":
          break;
        case "<oleSize":
          break;
        case "<customWorkbookViews>":
        case "</customWorkbookViews>":
        case "<customWorkbookViews":
          break;
        case "<customWorkbookView":
        case "</customWorkbookView>":
          break;
        case "<pivotCaches>":
        case "</pivotCaches>":
        case "<pivotCaches":
          break;
        case "<pivotCache":
          break;
        case "<smartTagPr":
        case "<smartTagPr/>":
          break;
        case "<smartTagTypes":
        case "<smartTagTypes>":
        case "</smartTagTypes>":
          break;
        case "<smartTagType":
          break;
        case "<webPublishing":
        case "<webPublishing/>":
          break;
        case "<fileRecoveryPr":
        case "<fileRecoveryPr/>":
          break;
        case "<webPublishObjects>":
        case "<webPublishObjects":
        case "</webPublishObjects>":
          break;
        case "<webPublishObject":
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
        case "<extLst/>":
          break;
        case "<ext":
          f = true;
          break;
        case "</ext>":
          f = false;
          break;
        case "<ArchID":
          break;
        case "<AlternateContent":
        case "<AlternateContent>":
          f = true;
          break;
        case "</AlternateContent>":
          f = false;
          break;
        case "<revisionPtr":
          break;
        default:
          if (!f && u.WTF) throw new Error("unrecognized " + b[0] + " in workbook");
      }
      return v;
    }), XMLNS_main.indexOf(d.xmlns) === -1) throw new Error("Unknown Namespace: " + d.xmlns);
    return parse_wb_defaults(d), d;
  }
  function write_wb_xml(i) {
    var u = [
      XML_HEADER
    ];
    u[u.length] = writextag("workbook", null, {
      xmlns: XMLNS_main[0],
      "xmlns:r": XMLNS.r
    });
    var d = i.Workbook && (i.Workbook.Names || []).length > 0, f = {
      codeName: "ThisWorkbook"
    };
    i.Workbook && i.Workbook.WBProps && (WBPropsDef.forEach(function(g) {
      i.Workbook.WBProps[g[0]] != null && i.Workbook.WBProps[g[0]] != g[1] && (f[g[0]] = i.Workbook.WBProps[g[0]]);
    }), i.Workbook.WBProps.CodeName && (f.codeName = i.Workbook.WBProps.CodeName, delete f.CodeName)), u[u.length] = writextag("workbookPr", null, f);
    var p = i.Workbook && i.Workbook.Sheets || [], m = 0;
    if (p && p[0] && p[0].Hidden) {
      for (u[u.length] = "<bookViews>", m = 0; m != i.SheetNames.length && !(!p[m] || !p[m].Hidden); ++m) ;
      m == i.SheetNames.length && (m = 0), u[u.length] = '<workbookView firstSheet="' + m + '" activeTab="' + m + '"/>', u[u.length] = "</bookViews>";
    }
    for (u[u.length] = "<sheets>", m = 0; m != i.SheetNames.length; ++m) {
      var h = {
        name: escapexml(i.SheetNames[m].slice(0, 31))
      };
      if (h.sheetId = "" + (m + 1), h["r:id"] = "rId" + (m + 1), p[m]) switch (p[m].Hidden) {
        case 1:
          h.state = "hidden";
          break;
        case 2:
          h.state = "veryHidden";
          break;
      }
      u[u.length] = writextag("sheet", null, h);
    }
    return u[u.length] = "</sheets>", d && (u[u.length] = "<definedNames>", i.Workbook && i.Workbook.Names && i.Workbook.Names.forEach(function(g) {
      var v = {
        name: g.Name
      };
      g.Comment && (v.comment = g.Comment), g.Sheet != null && (v.localSheetId = "" + g.Sheet), g.Hidden && (v.hidden = "1"), g.Ref && (u[u.length] = writextag("definedName", escapexml(g.Ref), v));
    }), u[u.length] = "</definedNames>"), u.length > 2 && (u[u.length] = "</workbook>", u[1] = u[1].replace("/>", ">")), u.join("");
  }
  function parse_BrtBundleSh(i, u) {
    var d = {};
    return d.Hidden = i.read_shift(4), d.iTabID = i.read_shift(4), d.strRelID = parse_RelID(i), d.name = parse_XLWideString(i), d;
  }
  function write_BrtBundleSh(i, u) {
    return u || (u = new_buf(127)), u.write_shift(4, i.Hidden), u.write_shift(4, i.iTabID), write_RelID(i.strRelID, u), write_XLWideString(i.name.slice(0, 31), u), u.length > u.l ? u.slice(0, u.l) : u;
  }
  function parse_BrtWbProp(i, u) {
    var d = {}, f = i.read_shift(4);
    d.defaultThemeVersion = i.read_shift(4);
    var p = u > 8 ? parse_XLWideString(i) : "";
    return p.length > 0 && (d.CodeName = p), d.autoCompressPictures = !!(f & 65536), d.backupFile = !!(f & 64), d.checkCompatibility = !!(f & 4096), d.date1904 = !!(f & 1), d.filterPrivacy = !!(f & 8), d.hidePivotFieldList = !!(f & 1024), d.promptedSolutions = !!(f & 16), d.publishItems = !!(f & 2048), d.refreshAllConnections = !!(f & 262144), d.saveExternalLinkValues = !!(f & 128), d.showBorderUnselectedTables = !!(f & 4), d.showInkAnnotation = !!(f & 32), d.showObjects = [
      "all",
      "placeholders",
      "none"
    ][f >> 13 & 3], d.showPivotChartFilter = !!(f & 32768), d.updateLinks = [
      "userSet",
      "never",
      "always"
    ][f >> 8 & 3], d;
  }
  function write_BrtWbProp(i, u) {
    u || (u = new_buf(72));
    var d = 0;
    return i && i.filterPrivacy && (d |= 8), u.write_shift(4, d), u.write_shift(4, 0), write_XLSBCodeName(i && i.CodeName || "ThisWorkbook", u), u.slice(0, u.l);
  }
  function parse_BrtFRTArchID$(i, u) {
    var d = {};
    return i.read_shift(4), d.ArchID = i.read_shift(4), i.l += u - 8, d;
  }
  function parse_BrtName(i, u, d) {
    var f = i.l + u;
    i.l += 4, i.l += 1;
    var p = i.read_shift(4), m = parse_XLNameWideString(i), h = parse_XLSBNameParsedFormula(i, 0, d), g = parse_XLNullableWideString(i);
    i.l = f;
    var v = {
      Name: m,
      Ptg: h
    };
    return p < 268435455 && (v.Sheet = p), g && (v.Comment = g), v;
  }
  function parse_wb_bin(i, u) {
    var d = {
      AppVersion: {},
      WBProps: {},
      WBView: [],
      Sheets: [],
      CalcPr: {},
      xmlns: ""
    }, f = [], p = false;
    u || (u = {}), u.biff = 12;
    var m = [], h = [
      []
    ];
    return h.SheetNames = [], h.XTI = [], XLSBRecordEnum[16] = {
      n: "BrtFRTArchID$",
      f: parse_BrtFRTArchID$
    }, recordhopper(i, function(v, A, b) {
      switch (b) {
        case 156:
          h.SheetNames.push(v.name), d.Sheets.push(v);
          break;
        case 153:
          d.WBProps = v;
          break;
        case 39:
          v.Sheet != null && (u.SID = v.Sheet), v.Ref = stringify_formula(v.Ptg, null, null, h, u), delete u.SID, delete v.Ptg, m.push(v);
          break;
        case 1036:
          break;
        case 357:
        case 358:
        case 355:
        case 667:
          h[0].length ? h.push([
            b,
            v
          ]) : h[0] = [
            b,
            v
          ], h[h.length - 1].XTI = [];
          break;
        case 362:
          h.length === 0 && (h[0] = [], h[0].XTI = []), h[h.length - 1].XTI = h[h.length - 1].XTI.concat(v), h.XTI = h.XTI.concat(v);
          break;
        case 361:
          break;
        case 2071:
        case 158:
        case 143:
        case 664:
        case 353:
          break;
        case 3072:
        case 3073:
        case 534:
        case 677:
        case 157:
        case 610:
        case 2050:
        case 155:
        case 548:
        case 676:
        case 128:
        case 665:
        case 2128:
        case 2125:
        case 549:
        case 2053:
        case 596:
        case 2076:
        case 2075:
        case 2082:
        case 397:
        case 154:
        case 1117:
        case 553:
        case 2091:
          break;
        case 35:
          f.push(b), p = true;
          break;
        case 36:
          f.pop(), p = false;
          break;
        case 37:
          f.push(b), p = true;
          break;
        case 38:
          f.pop(), p = false;
          break;
        case 16:
          break;
        default:
          if (!A.T) {
            if (!p || u.WTF && f[f.length - 1] != 37 && f[f.length - 1] != 35) throw new Error("Unexpected record 0x" + b.toString(16));
          }
      }
    }, u), parse_wb_defaults(d), d.Names = m, d.supbooks = h, d;
  }
  function write_BUNDLESHS(i, u) {
    write_record(i, 143);
    for (var d = 0; d != u.SheetNames.length; ++d) {
      var f = u.Workbook && u.Workbook.Sheets && u.Workbook.Sheets[d] && u.Workbook.Sheets[d].Hidden || 0, p = {
        Hidden: f,
        iTabID: d + 1,
        strRelID: "rId" + (d + 1),
        name: u.SheetNames[d]
      };
      write_record(i, 156, write_BrtBundleSh(p));
    }
    write_record(i, 144);
  }
  function write_BrtFileVersion(i, u) {
    u || (u = new_buf(127));
    for (var d = 0; d != 4; ++d) u.write_shift(4, 0);
    return write_XLWideString("SheetJS", u), write_XLWideString(XLSX.version, u), write_XLWideString(XLSX.version, u), write_XLWideString("7262", u), u.length > u.l ? u.slice(0, u.l) : u;
  }
  function write_BrtBookView(i, u) {
    u || (u = new_buf(29)), u.write_shift(-4, 0), u.write_shift(-4, 460), u.write_shift(4, 28800), u.write_shift(4, 17600), u.write_shift(4, 500), u.write_shift(4, i), u.write_shift(4, i);
    var d = 120;
    return u.write_shift(1, d), u.length > u.l ? u.slice(0, u.l) : u;
  }
  function write_BOOKVIEWS(i, u) {
    if (!(!u.Workbook || !u.Workbook.Sheets)) {
      for (var d = u.Workbook.Sheets, f = 0, p = -1, m = -1; f < d.length; ++f) !d[f] || !d[f].Hidden && p == -1 ? p = f : d[f].Hidden == 1 && m == -1 && (m = f);
      m > p || (write_record(i, 135), write_record(i, 158, write_BrtBookView(p)), write_record(i, 136));
    }
  }
  function write_wb_bin(i, u) {
    var d = buf_array();
    return write_record(d, 131), write_record(d, 128, write_BrtFileVersion()), write_record(d, 153, write_BrtWbProp(i.Workbook && i.Workbook.WBProps || null)), write_BOOKVIEWS(d, i), write_BUNDLESHS(d, i), write_record(d, 132), d.end();
  }
  function parse_wb(i, u, d) {
    return u.slice(-4) === ".bin" ? parse_wb_bin(i, d) : parse_wb_xml(i, d);
  }
  function parse_ws(i, u, d, f, p, m, h, g) {
    return u.slice(-4) === ".bin" ? parse_ws_bin(i, f, d, p, m, h, g) : parse_ws_xml(i, f, d, p, m, h, g);
  }
  function parse_cs(i, u, d, f, p, m, h, g) {
    return u.slice(-4) === ".bin" ? parse_cs_bin(i, f, d, p, m) : parse_cs_xml(i, f, d, p, m);
  }
  function parse_ms(i, u, d, f, p, m, h, g) {
    return u.slice(-4) === ".bin" ? parse_ms_bin() : parse_ms_xml();
  }
  function parse_ds(i, u, d, f, p, m, h, g) {
    return u.slice(-4) === ".bin" ? parse_ds_bin() : parse_ds_xml();
  }
  function parse_sty(i, u, d, f) {
    return u.slice(-4) === ".bin" ? parse_sty_bin(i, d, f) : parse_sty_xml(i, d, f);
  }
  function parse_theme(i, u, d) {
    return parse_theme_xml(i, d);
  }
  function parse_sst(i, u, d) {
    return u.slice(-4) === ".bin" ? parse_sst_bin(i, d) : parse_sst_xml(i, d);
  }
  function parse_cmnt(i, u, d) {
    return u.slice(-4) === ".bin" ? parse_comments_bin(i, d) : parse_comments_xml(i, d);
  }
  function parse_cc(i, u, d) {
    return u.slice(-4) === ".bin" ? parse_cc_bin(i) : parse_cc_xml(i);
  }
  function parse_xlink(i, u, d, f) {
    return d.slice(-4) === ".bin" ? parse_xlink_bin(i, u, d, f) : void 0;
  }
  function parse_xlmeta(i, u, d) {
    return u.slice(-4) === ".bin" ? parse_xlmeta_bin(i, u, d) : parse_xlmeta_xml(i, u, d);
  }
  function write_wb(i, u, d) {
    return (u.slice(-4) === ".bin" ? write_wb_bin : write_wb_xml)(i);
  }
  function write_ws(i, u, d, f, p) {
    return (u.slice(-4) === ".bin" ? write_ws_bin : write_ws_xml)(i, d, f, p);
  }
  function write_sty(i, u, d) {
    return (u.slice(-4) === ".bin" ? write_sty_bin : write_sty_xml)(i, d);
  }
  function write_sst(i, u, d) {
    return (u.slice(-4) === ".bin" ? write_sst_bin : write_sst_xml)(i, d);
  }
  function write_cmnt(i, u, d) {
    return (u.slice(-4) === ".bin" ? write_comments_bin : write_comments_xml)(i);
  }
  function write_xlmeta(i) {
    return (i.slice(-4) === ".bin" ? write_xlmeta_bin : write_xlmeta_xml)();
  }
  var attregexg2 = /([\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, attregex2 = /([\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
  function xlml_parsexmltag(i, u) {
    var d = i.split(/\s+/), f = [];
    if (f[0] = d[0], d.length === 1) return f;
    var p = i.match(attregexg2), m, h, g, v;
    if (p) for (v = 0; v != p.length; ++v) m = p[v].match(attregex2), (h = m[1].indexOf(":")) === -1 ? f[m[1]] = m[2].slice(1, m[2].length - 1) : (m[1].slice(0, 6) === "xmlns:" ? g = "xmlns" + m[1].slice(6) : g = m[1].slice(h + 1), f[g] = m[2].slice(1, m[2].length - 1));
    return f;
  }
  function xlml_parsexmltagobj(i) {
    var u = i.split(/\s+/), d = {};
    if (u.length === 1) return d;
    var f = i.match(attregexg2), p, m, h, g;
    if (f) for (g = 0; g != f.length; ++g) p = f[g].match(attregex2), (m = p[1].indexOf(":")) === -1 ? d[p[1]] = p[2].slice(1, p[2].length - 1) : (p[1].slice(0, 6) === "xmlns:" ? h = "xmlns" + p[1].slice(6) : h = p[1].slice(m + 1), d[h] = p[2].slice(1, p[2].length - 1));
    return d;
  }
  var XLMLFormatMap;
  function xlml_format(i, u) {
    var d = XLMLFormatMap[i] || unescapexml(i);
    return d === "General" ? SSF_general(u) : SSF_format(d, u);
  }
  function xlml_set_custprop(i, u, d, f) {
    var p = f;
    switch ((d[0].match(/dt:dt="([\w.]+)"/) || [
      "",
      ""
    ])[1]) {
      case "boolean":
        p = parsexmlbool(f);
        break;
      case "i2":
      case "int":
        p = parseInt(f, 10);
        break;
      case "r4":
      case "float":
        p = parseFloat(f);
        break;
      case "date":
      case "dateTime.tz":
        p = parseDate(f);
        break;
      case "i8":
      case "string":
      case "fixed":
      case "uuid":
      case "bin.base64":
        break;
      default:
        throw new Error("bad custprop:" + d[0]);
    }
    i[unescapexml(u)] = p;
  }
  function safe_format_xlml(i, u, d) {
    if (i.t !== "z") {
      if (!d || d.cellText !== false) try {
        i.t === "e" ? i.w = i.w || BErr[i.v] : u === "General" ? i.t === "n" ? (i.v | 0) === i.v ? i.w = i.v.toString(10) : i.w = SSF_general_num(i.v) : i.w = SSF_general(i.v) : i.w = xlml_format(u || "General", i.v);
      } catch (m) {
        if (d.WTF) throw m;
      }
      try {
        var f = XLMLFormatMap[u] || u || "General";
        if (d.cellNF && (i.z = f), d.cellDates && i.t == "n" && fmt_is_date(f)) {
          var p = SSF_parse_date_code(i.v);
          p && (i.t = "d", i.v = new Date(p.y, p.m - 1, p.d, p.H, p.M, p.S, p.u));
        }
      } catch (m) {
        if (d.WTF) throw m;
      }
    }
  }
  function process_style_xlml(i, u, d) {
    if (d.cellStyles && u.Interior) {
      var f = u.Interior;
      f.Pattern && (f.patternType = XLMLPatternTypeMap[f.Pattern] || f.Pattern);
    }
    i[u.ID] = u;
  }
  function parse_xlml_data(i, u, d, f, p, m, h, g, v, A) {
    var b = "General", E = f.StyleID, j = {};
    A = A || {};
    var w = [], S = 0;
    for (E === void 0 && g && (E = g.StyleID), E === void 0 && h && (E = h.StyleID); m[E] !== void 0 && (m[E].nf && (b = m[E].nf), m[E].Interior && w.push(m[E].Interior), !!m[E].Parent); ) E = m[E].Parent;
    switch (d.Type) {
      case "Boolean":
        f.t = "b", f.v = parsexmlbool(i);
        break;
      case "String":
        f.t = "s", f.r = xlml_fixstr(unescapexml(i)), f.v = i.indexOf("<") > -1 ? unescapexml(u || i).replace(/<.*?>/g, "") : f.r;
        break;
      case "DateTime":
        i.slice(-1) != "Z" && (i += "Z"), f.v = (parseDate(i) - new Date(Date.UTC(1899, 11, 30))) / (1440 * 60 * 1e3), f.v !== f.v ? f.v = unescapexml(i) : f.v < 60 && (f.v = f.v - 1), (!b || b == "General") && (b = "yyyy-mm-dd");
      case "Number":
        f.v === void 0 && (f.v = +i), f.t || (f.t = "n");
        break;
      case "Error":
        f.t = "e", f.v = RBErr[i], A.cellText !== false && (f.w = i);
        break;
      default:
        i == "" && u == "" ? f.t = "z" : (f.t = "s", f.v = xlml_fixstr(u || i));
        break;
    }
    if (safe_format_xlml(f, b, A), A.cellFormula !== false) if (f.Formula) {
      var C = unescapexml(f.Formula);
      C.charCodeAt(0) == 61 && (C = C.slice(1)), f.f = rc_to_a1(C, p), delete f.Formula, f.ArrayRange == "RC" ? f.F = rc_to_a1("RC:RC", p) : f.ArrayRange && (f.F = rc_to_a1(f.ArrayRange, p), v.push([
        safe_decode_range(f.F),
        f.F
      ]));
    } else for (S = 0; S < v.length; ++S) p.r >= v[S][0].s.r && p.r <= v[S][0].e.r && p.c >= v[S][0].s.c && p.c <= v[S][0].e.c && (f.F = v[S][1]);
    A.cellStyles && (w.forEach(function(_) {
      !j.patternType && _.patternType && (j.patternType = _.patternType);
    }), f.s = j), f.StyleID !== void 0 && (f.ixfe = f.StyleID);
  }
  function xlml_clean_comment(i) {
    i.t = i.v || "", i.t = i.t.replace(/\r\n/g, `
`).replace(/\r/g, `
`), i.v = i.w = i.ixfe = void 0;
  }
  function parse_xlml_xml(i, u) {
    var d = u || {};
    make_ssf();
    var f = debom(xlml_normalize(i));
    (d.type == "binary" || d.type == "array" || d.type == "base64") && (f = utf8read(f));
    var p = f.slice(0, 1024).toLowerCase(), m = false;
    if (p = p.replace(/".*?"/g, ""), (p.indexOf(">") & 1023) > Math.min(p.indexOf(",") & 1023, p.indexOf(";") & 1023)) {
      var h = dup(d);
      return h.type = "string", PRN.to_workbook(f, h);
    }
    if (p.indexOf("<?xml") == -1 && [
      "html",
      "table",
      "head",
      "meta",
      "script",
      "style",
      "div"
    ].forEach(function(kt) {
      p.indexOf("<" + kt) >= 0 && (m = true);
    }), m) return html_to_workbook(f, d);
    XLMLFormatMap = {
      "General Number": "General",
      "General Date": table_fmt[22],
      "Long Date": "dddd, mmmm dd, yyyy",
      "Medium Date": table_fmt[15],
      "Short Date": table_fmt[14],
      "Long Time": table_fmt[19],
      "Medium Time": table_fmt[18],
      "Short Time": table_fmt[20],
      Currency: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
      Fixed: table_fmt[2],
      Standard: table_fmt[4],
      Percent: table_fmt[10],
      Scientific: table_fmt[11],
      "Yes/No": '"Yes";"Yes";"No";@',
      "True/False": '"True";"True";"False";@',
      "On/Off": '"Yes";"Yes";"No";@'
    };
    var g, v = [], A, b = {}, E = [], j = d.dense ? [] : {}, w = "", S = {}, C = {}, _ = xlml_parsexmltag('<Data ss:Type="String">'), R = 0, D = 0, T = 0, O = {
      s: {
        r: 2e6,
        c: 2e6
      },
      e: {
        r: 0,
        c: 0
      }
    }, M = {}, H = {}, Y = "", ee = 0, ne = [], ie = {}, se = {}, fe = 0, de = [], he = [], Ae = {}, ce = [], oe, pe = false, ue = [], le = [], ve = {}, ge = 0, be = 0, Ee = {
      Sheets: [],
      WBProps: {
        date1904: false
      }
    }, _e = {};
    xlmlregex.lastIndex = 0, f = f.replace(/<!--([\s\S]*?)-->/mg, "");
    for (var xe = ""; g = xlmlregex.exec(f); ) switch (g[3] = (xe = g[3]).toLowerCase()) {
      case "data":
        if (xe == "data") {
          if (g[1] === "/") {
            if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
          } else g[0].charAt(g[0].length - 2) !== "/" && v.push([
            g[3],
            true
          ]);
          break;
        }
        if (v[v.length - 1][1]) break;
        g[1] === "/" ? parse_xlml_data(f.slice(R, g.index), Y, _, v[v.length - 1][0] == "comment" ? Ae : S, {
          c: D,
          r: T
        }, M, ce[D], C, ue, d) : (Y = "", _ = xlml_parsexmltag(g[0]), R = g.index + g[0].length);
        break;
      case "cell":
        if (g[1] === "/") if (he.length > 0 && (S.c = he), (!d.sheetRows || d.sheetRows > T) && S.v !== void 0 && (d.dense ? (j[T] || (j[T] = []), j[T][D] = S) : j[encode_col(D) + encode_row(T)] = S), S.HRef && (S.l = {
          Target: unescapexml(S.HRef)
        }, S.HRefScreenTip && (S.l.Tooltip = S.HRefScreenTip), delete S.HRef, delete S.HRefScreenTip), (S.MergeAcross || S.MergeDown) && (ge = D + (parseInt(S.MergeAcross, 10) | 0), be = T + (parseInt(S.MergeDown, 10) | 0), ne.push({
          s: {
            c: D,
            r: T
          },
          e: {
            c: ge,
            r: be
          }
        })), !d.sheetStubs) S.MergeAcross ? D = ge + 1 : ++D;
        else if (S.MergeAcross || S.MergeDown) {
          for (var Se = D; Se <= ge; ++Se) for (var je = T; je <= be; ++je) (Se > D || je > T) && (d.dense ? (j[je] || (j[je] = []), j[je][Se] = {
            t: "z"
          }) : j[encode_col(Se) + encode_row(je)] = {
            t: "z"
          });
          D = ge + 1;
        } else ++D;
        else S = xlml_parsexmltagobj(g[0]), S.Index && (D = +S.Index - 1), D < O.s.c && (O.s.c = D), D > O.e.c && (O.e.c = D), g[0].slice(-2) === "/>" && ++D, he = [];
        break;
      case "row":
        g[1] === "/" || g[0].slice(-2) === "/>" ? (T < O.s.r && (O.s.r = T), T > O.e.r && (O.e.r = T), g[0].slice(-2) === "/>" && (C = xlml_parsexmltag(g[0]), C.Index && (T = +C.Index - 1)), D = 0, ++T) : (C = xlml_parsexmltag(g[0]), C.Index && (T = +C.Index - 1), ve = {}, (C.AutoFitHeight == "0" || C.Height) && (ve.hpx = parseInt(C.Height, 10), ve.hpt = px2pt(ve.hpx), le[T] = ve), C.Hidden == "1" && (ve.hidden = true, le[T] = ve));
        break;
      case "worksheet":
        if (g[1] === "/") {
          if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
          E.push(w), O.s.r <= O.e.r && O.s.c <= O.e.c && (j["!ref"] = encode_range(O), d.sheetRows && d.sheetRows <= O.e.r && (j["!fullref"] = j["!ref"], O.e.r = d.sheetRows - 1, j["!ref"] = encode_range(O))), ne.length && (j["!merges"] = ne), ce.length > 0 && (j["!cols"] = ce), le.length > 0 && (j["!rows"] = le), b[w] = j;
        } else O = {
          s: {
            r: 2e6,
            c: 2e6
          },
          e: {
            r: 0,
            c: 0
          }
        }, T = D = 0, v.push([
          g[3],
          false
        ]), A = xlml_parsexmltag(g[0]), w = unescapexml(A.Name), j = d.dense ? [] : {}, ne = [], ue = [], le = [], _e = {
          name: w,
          Hidden: 0
        }, Ee.Sheets.push(_e);
        break;
      case "table":
        if (g[1] === "/") {
          if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
        } else {
          if (g[0].slice(-2) == "/>") break;
          v.push([
            g[3],
            false
          ]), ce = [], pe = false;
        }
        break;
      case "style":
        g[1] === "/" ? process_style_xlml(M, H, d) : H = xlml_parsexmltag(g[0]);
        break;
      case "numberformat":
        H.nf = unescapexml(xlml_parsexmltag(g[0]).Format || "General"), XLMLFormatMap[H.nf] && (H.nf = XLMLFormatMap[H.nf]);
        for (var Te = 0; Te != 392 && table_fmt[Te] != H.nf; ++Te) ;
        if (Te == 392) {
          for (Te = 57; Te != 392; ++Te) if (table_fmt[Te] == null) {
            SSF_load(H.nf, Te);
            break;
          }
        }
        break;
      case "column":
        if (v[v.length - 1][0] !== "table") break;
        if (oe = xlml_parsexmltag(g[0]), oe.Hidden && (oe.hidden = true, delete oe.Hidden), oe.Width && (oe.wpx = parseInt(oe.Width, 10)), !pe && oe.wpx > 10) {
          pe = true, MDW = DEF_MDW;
          for (var Ie = 0; Ie < ce.length; ++Ie) ce[Ie] && process_col(ce[Ie]);
        }
        pe && process_col(oe), ce[oe.Index - 1 || ce.length] = oe;
        for (var ke = 0; ke < +oe.Span; ++ke) ce[ce.length] = dup(oe);
        break;
      case "namedrange":
        if (g[1] === "/") break;
        Ee.Names || (Ee.Names = []);
        var $e = parsexmltag(g[0]), ct = {
          Name: $e.Name,
          Ref: rc_to_a1($e.RefersTo.slice(1), {
            r: 0,
            c: 0
          })
        };
        Ee.Sheets.length > 0 && (ct.Sheet = Ee.Sheets.length - 1), Ee.Names.push(ct);
        break;
      case "namedcell":
        break;
      case "b":
        break;
      case "i":
        break;
      case "u":
        break;
      case "s":
        break;
      case "em":
        break;
      case "h2":
        break;
      case "h3":
        break;
      case "sub":
        break;
      case "sup":
        break;
      case "span":
        break;
      case "alignment":
        break;
      case "borders":
        break;
      case "border":
        break;
      case "font":
        if (g[0].slice(-2) === "/>") break;
        g[1] === "/" ? Y += f.slice(ee, g.index) : ee = g.index + g[0].length;
        break;
      case "interior":
        if (!d.cellStyles) break;
        H.Interior = xlml_parsexmltag(g[0]);
        break;
      case "protection":
        break;
      case "author":
      case "title":
      case "description":
      case "created":
      case "keywords":
      case "subject":
      case "category":
      case "company":
      case "lastauthor":
      case "lastsaved":
      case "lastprinted":
      case "version":
      case "revision":
      case "totaltime":
      case "hyperlinkbase":
      case "manager":
      case "contentstatus":
      case "identifier":
      case "language":
      case "appname":
        if (g[0].slice(-2) === "/>") break;
        g[1] === "/" ? xlml_set_prop(ie, xe, f.slice(fe, g.index)) : fe = g.index + g[0].length;
        break;
      case "paragraphs":
        break;
      case "styles":
      case "workbook":
        if (g[1] === "/") {
          if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
        } else v.push([
          g[3],
          false
        ]);
        break;
      case "comment":
        if (g[1] === "/") {
          if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
          xlml_clean_comment(Ae), he.push(Ae);
        } else v.push([
          g[3],
          false
        ]), A = xlml_parsexmltag(g[0]), Ae = {
          a: A.Author
        };
        break;
      case "autofilter":
        if (g[1] === "/") {
          if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
        } else if (g[0].charAt(g[0].length - 2) !== "/") {
          var jt = xlml_parsexmltag(g[0]);
          j["!autofilter"] = {
            ref: rc_to_a1(jt.Range).replace(/\$/g, "")
          }, v.push([
            g[3],
            true
          ]);
        }
        break;
      case "name":
        break;
      case "datavalidation":
        if (g[1] === "/") {
          if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
        } else g[0].charAt(g[0].length - 2) !== "/" && v.push([
          g[3],
          true
        ]);
        break;
      case "pixelsperinch":
        break;
      case "componentoptions":
      case "documentproperties":
      case "customdocumentproperties":
      case "officedocumentsettings":
      case "pivottable":
      case "pivotcache":
      case "names":
      case "mapinfo":
      case "pagebreaks":
      case "querytable":
      case "sorting":
      case "schema":
      case "conditionalformatting":
      case "smarttagtype":
      case "smarttags":
      case "excelworkbook":
      case "workbookoptions":
      case "worksheetoptions":
        if (g[1] === "/") {
          if ((A = v.pop())[0] !== g[3]) throw new Error("Bad state: " + A.join("|"));
        } else g[0].charAt(g[0].length - 2) !== "/" && v.push([
          g[3],
          true
        ]);
        break;
      case "null":
        break;
      default:
        if (v.length == 0 && g[3] == "document" || v.length == 0 && g[3] == "uof") return parse_fods(f, d);
        var St = true;
        switch (v[v.length - 1][0]) {
          case "officedocumentsettings":
            switch (g[3]) {
              case "allowpng":
                break;
              case "removepersonalinformation":
                break;
              case "downloadcomponents":
                break;
              case "locationofcomponents":
                break;
              case "colors":
                break;
              case "color":
                break;
              case "index":
                break;
              case "rgb":
                break;
              case "targetscreensize":
                break;
              case "readonlyrecommended":
                break;
              default:
                St = false;
            }
            break;
          case "componentoptions":
            switch (g[3]) {
              case "toolbar":
                break;
              case "hideofficelogo":
                break;
              case "spreadsheetautofit":
                break;
              case "label":
                break;
              case "caption":
                break;
              case "maxheight":
                break;
              case "maxwidth":
                break;
              case "nextsheetnumber":
                break;
              default:
                St = false;
            }
            break;
          case "excelworkbook":
            switch (g[3]) {
              case "date1904":
                Ee.WBProps.date1904 = true;
                break;
              case "windowheight":
                break;
              case "windowwidth":
                break;
              case "windowtopx":
                break;
              case "windowtopy":
                break;
              case "tabratio":
                break;
              case "protectstructure":
                break;
              case "protectwindow":
                break;
              case "protectwindows":
                break;
              case "activesheet":
                break;
              case "displayinknotes":
                break;
              case "firstvisiblesheet":
                break;
              case "supbook":
                break;
              case "sheetname":
                break;
              case "sheetindex":
                break;
              case "sheetindexfirst":
                break;
              case "sheetindexlast":
                break;
              case "dll":
                break;
              case "acceptlabelsinformulas":
                break;
              case "donotsavelinkvalues":
                break;
              case "iteration":
                break;
              case "maxiterations":
                break;
              case "maxchange":
                break;
              case "path":
                break;
              case "xct":
                break;
              case "count":
                break;
              case "selectedsheets":
                break;
              case "calculation":
                break;
              case "uncalced":
                break;
              case "startupprompt":
                break;
              case "crn":
                break;
              case "externname":
                break;
              case "formula":
                break;
              case "colfirst":
                break;
              case "collast":
                break;
              case "wantadvise":
                break;
              case "boolean":
                break;
              case "error":
                break;
              case "text":
                break;
              case "ole":
                break;
              case "noautorecover":
                break;
              case "publishobjects":
                break;
              case "donotcalculatebeforesave":
                break;
              case "number":
                break;
              case "refmoder1c1":
                break;
              case "embedsavesmarttags":
                break;
              default:
                St = false;
            }
            break;
          case "workbookoptions":
            switch (g[3]) {
              case "owcversion":
                break;
              case "height":
                break;
              case "width":
                break;
              default:
                St = false;
            }
            break;
          case "worksheetoptions":
            switch (g[3]) {
              case "visible":
                if (g[0].slice(-2) !== "/>") if (g[1] === "/") switch (f.slice(fe, g.index)) {
                  case "SheetHidden":
                    _e.Hidden = 1;
                    break;
                  case "SheetVeryHidden":
                    _e.Hidden = 2;
                    break;
                }
                else fe = g.index + g[0].length;
                break;
              case "header":
                j["!margins"] || default_margins(j["!margins"] = {}, "xlml"), isNaN(+parsexmltag(g[0]).Margin) || (j["!margins"].header = +parsexmltag(g[0]).Margin);
                break;
              case "footer":
                j["!margins"] || default_margins(j["!margins"] = {}, "xlml"), isNaN(+parsexmltag(g[0]).Margin) || (j["!margins"].footer = +parsexmltag(g[0]).Margin);
                break;
              case "pagemargins":
                var it = parsexmltag(g[0]);
                j["!margins"] || default_margins(j["!margins"] = {}, "xlml"), isNaN(+it.Top) || (j["!margins"].top = +it.Top), isNaN(+it.Left) || (j["!margins"].left = +it.Left), isNaN(+it.Right) || (j["!margins"].right = +it.Right), isNaN(+it.Bottom) || (j["!margins"].bottom = +it.Bottom);
                break;
              case "displayrighttoleft":
                Ee.Views || (Ee.Views = []), Ee.Views[0] || (Ee.Views[0] = {}), Ee.Views[0].RTL = true;
                break;
              case "freezepanes":
                break;
              case "frozennosplit":
                break;
              case "splithorizontal":
              case "splitvertical":
                break;
              case "donotdisplaygridlines":
                break;
              case "activerow":
                break;
              case "activecol":
                break;
              case "toprowbottompane":
                break;
              case "leftcolumnrightpane":
                break;
              case "unsynced":
                break;
              case "print":
                break;
              case "printerrors":
                break;
              case "panes":
                break;
              case "scale":
                break;
              case "pane":
                break;
              case "number":
                break;
              case "layout":
                break;
              case "pagesetup":
                break;
              case "selected":
                break;
              case "protectobjects":
                break;
              case "enableselection":
                break;
              case "protectscenarios":
                break;
              case "validprinterinfo":
                break;
              case "horizontalresolution":
                break;
              case "verticalresolution":
                break;
              case "numberofcopies":
                break;
              case "activepane":
                break;
              case "toprowvisible":
                break;
              case "leftcolumnvisible":
                break;
              case "fittopage":
                break;
              case "rangeselection":
                break;
              case "papersizeindex":
                break;
              case "pagelayoutzoom":
                break;
              case "pagebreakzoom":
                break;
              case "filteron":
                break;
              case "fitwidth":
                break;
              case "fitheight":
                break;
              case "commentslayout":
                break;
              case "zoom":
                break;
              case "lefttoright":
                break;
              case "gridlines":
                break;
              case "allowsort":
                break;
              case "allowfilter":
                break;
              case "allowinsertrows":
                break;
              case "allowdeleterows":
                break;
              case "allowinsertcols":
                break;
              case "allowdeletecols":
                break;
              case "allowinserthyperlinks":
                break;
              case "allowformatcells":
                break;
              case "allowsizecols":
                break;
              case "allowsizerows":
                break;
              case "nosummaryrowsbelowdetail":
                j["!outline"] || (j["!outline"] = {}), j["!outline"].above = true;
                break;
              case "tabcolorindex":
                break;
              case "donotdisplayheadings":
                break;
              case "showpagelayoutzoom":
                break;
              case "nosummarycolumnsrightdetail":
                j["!outline"] || (j["!outline"] = {}), j["!outline"].left = true;
                break;
              case "blackandwhite":
                break;
              case "donotdisplayzeros":
                break;
              case "displaypagebreak":
                break;
              case "rowcolheadings":
                break;
              case "donotdisplayoutline":
                break;
              case "noorientation":
                break;
              case "allowusepivottables":
                break;
              case "zeroheight":
                break;
              case "viewablerange":
                break;
              case "selection":
                break;
              case "protectcontents":
                break;
              default:
                St = false;
            }
            break;
          case "pivottable":
          case "pivotcache":
            switch (g[3]) {
              case "immediateitemsondrop":
                break;
              case "showpagemultipleitemlabel":
                break;
              case "compactrowindent":
                break;
              case "location":
                break;
              case "pivotfield":
                break;
              case "orientation":
                break;
              case "layoutform":
                break;
              case "layoutsubtotallocation":
                break;
              case "layoutcompactrow":
                break;
              case "position":
                break;
              case "pivotitem":
                break;
              case "datatype":
                break;
              case "datafield":
                break;
              case "sourcename":
                break;
              case "parentfield":
                break;
              case "ptlineitems":
                break;
              case "ptlineitem":
                break;
              case "countofsameitems":
                break;
              case "item":
                break;
              case "itemtype":
                break;
              case "ptsource":
                break;
              case "cacheindex":
                break;
              case "consolidationreference":
                break;
              case "filename":
                break;
              case "reference":
                break;
              case "nocolumngrand":
                break;
              case "norowgrand":
                break;
              case "blanklineafteritems":
                break;
              case "hidden":
                break;
              case "subtotal":
                break;
              case "basefield":
                break;
              case "mapchilditems":
                break;
              case "function":
                break;
              case "refreshonfileopen":
                break;
              case "printsettitles":
                break;
              case "mergelabels":
                break;
              case "defaultversion":
                break;
              case "refreshname":
                break;
              case "refreshdate":
                break;
              case "refreshdatecopy":
                break;
              case "versionlastrefresh":
                break;
              case "versionlastupdate":
                break;
              case "versionupdateablemin":
                break;
              case "versionrefreshablemin":
                break;
              case "calculation":
                break;
              default:
                St = false;
            }
            break;
          case "pagebreaks":
            switch (g[3]) {
              case "colbreaks":
                break;
              case "colbreak":
                break;
              case "rowbreaks":
                break;
              case "rowbreak":
                break;
              case "colstart":
                break;
              case "colend":
                break;
              case "rowend":
                break;
              default:
                St = false;
            }
            break;
          case "autofilter":
            switch (g[3]) {
              case "autofiltercolumn":
                break;
              case "autofiltercondition":
                break;
              case "autofilterand":
                break;
              case "autofilteror":
                break;
              default:
                St = false;
            }
            break;
          case "querytable":
            switch (g[3]) {
              case "id":
                break;
              case "autoformatfont":
                break;
              case "autoformatpattern":
                break;
              case "querysource":
                break;
              case "querytype":
                break;
              case "enableredirections":
                break;
              case "refreshedinxl9":
                break;
              case "urlstring":
                break;
              case "htmltables":
                break;
              case "connection":
                break;
              case "commandtext":
                break;
              case "refreshinfo":
                break;
              case "notitles":
                break;
              case "nextid":
                break;
              case "columninfo":
                break;
              case "overwritecells":
                break;
              case "donotpromptforfile":
                break;
              case "textwizardsettings":
                break;
              case "source":
                break;
              case "number":
                break;
              case "decimal":
                break;
              case "thousandseparator":
                break;
              case "trailingminusnumbers":
                break;
              case "formatsettings":
                break;
              case "fieldtype":
                break;
              case "delimiters":
                break;
              case "tab":
                break;
              case "comma":
                break;
              case "autoformatname":
                break;
              case "versionlastedit":
                break;
              case "versionlastrefresh":
                break;
              default:
                St = false;
            }
            break;
          case "datavalidation":
            switch (g[3]) {
              case "range":
                break;
              case "type":
                break;
              case "min":
                break;
              case "max":
                break;
              case "sort":
                break;
              case "descending":
                break;
              case "order":
                break;
              case "casesensitive":
                break;
              case "value":
                break;
              case "errorstyle":
                break;
              case "errormessage":
                break;
              case "errortitle":
                break;
              case "inputmessage":
                break;
              case "inputtitle":
                break;
              case "combohide":
                break;
              case "inputhide":
                break;
              case "condition":
                break;
              case "qualifier":
                break;
              case "useblank":
                break;
              case "value1":
                break;
              case "value2":
                break;
              case "format":
                break;
              case "cellrangelist":
                break;
              default:
                St = false;
            }
            break;
          case "sorting":
          case "conditionalformatting":
            switch (g[3]) {
              case "range":
                break;
              case "type":
                break;
              case "min":
                break;
              case "max":
                break;
              case "sort":
                break;
              case "descending":
                break;
              case "order":
                break;
              case "casesensitive":
                break;
              case "value":
                break;
              case "errorstyle":
                break;
              case "errormessage":
                break;
              case "errortitle":
                break;
              case "cellrangelist":
                break;
              case "inputmessage":
                break;
              case "inputtitle":
                break;
              case "combohide":
                break;
              case "inputhide":
                break;
              case "condition":
                break;
              case "qualifier":
                break;
              case "useblank":
                break;
              case "value1":
                break;
              case "value2":
                break;
              case "format":
                break;
              default:
                St = false;
            }
            break;
          case "mapinfo":
          case "schema":
          case "data":
            switch (g[3]) {
              case "map":
                break;
              case "entry":
                break;
              case "range":
                break;
              case "xpath":
                break;
              case "field":
                break;
              case "xsdtype":
                break;
              case "filteron":
                break;
              case "aggregate":
                break;
              case "elementtype":
                break;
              case "attributetype":
                break;
              case "schema":
              case "element":
              case "complextype":
              case "datatype":
              case "all":
              case "attribute":
              case "extends":
                break;
              case "row":
                break;
              default:
                St = false;
            }
            break;
          case "smarttags":
            break;
          default:
            St = false;
            break;
        }
        if (St || g[3].match(/!\[CDATA/)) break;
        if (!v[v.length - 1][1]) throw "Unrecognized tag: " + g[3] + "|" + v.join("|");
        if (v[v.length - 1][0] === "customdocumentproperties") {
          if (g[0].slice(-2) === "/>") break;
          g[1] === "/" ? xlml_set_custprop(se, xe, de, f.slice(fe, g.index)) : (de = g, fe = g.index + g[0].length);
          break;
        }
        if (d.WTF) throw "Unrecognized tag: " + g[3] + "|" + v.join("|");
    }
    var Ft = {};
    return !d.bookSheets && !d.bookProps && (Ft.Sheets = b), Ft.SheetNames = E, Ft.Workbook = Ee, Ft.SSF = dup(table_fmt), Ft.Props = ie, Ft.Custprops = se, Ft;
  }
  function parse_xlml(i, u) {
    switch (fix_read_opts(u = u || {}), u.type || "base64") {
      case "base64":
        return parse_xlml_xml(Base64_decode(i), u);
      case "binary":
      case "buffer":
      case "file":
        return parse_xlml_xml(i, u);
      case "array":
        return parse_xlml_xml(a2s(i), u);
    }
  }
  function write_props_xlml(i, u) {
    var d = [];
    return i.Props && d.push(xlml_write_docprops(i.Props, u)), i.Custprops && d.push(xlml_write_custprops(i.Props, i.Custprops)), d.join("");
  }
  function write_wb_xlml() {
    return "";
  }
  function write_sty_xlml(i, u) {
    var d = [
      '<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'
    ];
    return u.cellXfs.forEach(function(f, p) {
      var m = [];
      m.push(writextag("NumberFormat", null, {
        "ss:Format": escapexml(table_fmt[f.numFmtId])
      }));
      var h = {
        "ss:ID": "s" + (21 + p)
      };
      d.push(writextag("Style", m.join(""), h));
    }), writextag("Styles", d.join(""));
  }
  function write_name_xlml(i) {
    return writextag("NamedRange", null, {
      "ss:Name": i.Name,
      "ss:RefersTo": "=" + a1_to_rc(i.Ref, {
        r: 0,
        c: 0
      })
    });
  }
  function write_names_xlml(i) {
    if (!((i || {}).Workbook || {}).Names) return "";
    for (var u = i.Workbook.Names, d = [], f = 0; f < u.length; ++f) {
      var p = u[f];
      p.Sheet == null && (p.Name.match(/^_xlfn\./) || d.push(write_name_xlml(p)));
    }
    return writextag("Names", d.join(""));
  }
  function write_ws_xlml_names(i, u, d, f) {
    if (!i || !((f || {}).Workbook || {}).Names) return "";
    for (var p = f.Workbook.Names, m = [], h = 0; h < p.length; ++h) {
      var g = p[h];
      g.Sheet == d && (g.Name.match(/^_xlfn\./) || m.push(write_name_xlml(g)));
    }
    return m.join("");
  }
  function write_ws_xlml_wsopts(i, u, d, f) {
    if (!i) return "";
    var p = [];
    if (i["!margins"] && (p.push("<PageSetup>"), i["!margins"].header && p.push(writextag("Header", null, {
      "x:Margin": i["!margins"].header
    })), i["!margins"].footer && p.push(writextag("Footer", null, {
      "x:Margin": i["!margins"].footer
    })), p.push(writextag("PageMargins", null, {
      "x:Bottom": i["!margins"].bottom || "0.75",
      "x:Left": i["!margins"].left || "0.7",
      "x:Right": i["!margins"].right || "0.7",
      "x:Top": i["!margins"].top || "0.75"
    })), p.push("</PageSetup>")), f && f.Workbook && f.Workbook.Sheets && f.Workbook.Sheets[d]) if (f.Workbook.Sheets[d].Hidden) p.push(writextag("Visible", f.Workbook.Sheets[d].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden", {}));
    else {
      for (var m = 0; m < d && !(f.Workbook.Sheets[m] && !f.Workbook.Sheets[m].Hidden); ++m) ;
      m == d && p.push("<Selected/>");
    }
    return ((((f || {}).Workbook || {}).Views || [])[0] || {}).RTL && p.push("<DisplayRightToLeft/>"), i["!protect"] && (p.push(writetag("ProtectContents", "True")), i["!protect"].objects && p.push(writetag("ProtectObjects", "True")), i["!protect"].scenarios && p.push(writetag("ProtectScenarios", "True")), i["!protect"].selectLockedCells != null && !i["!protect"].selectLockedCells ? p.push(writetag("EnableSelection", "NoSelection")) : i["!protect"].selectUnlockedCells != null && !i["!protect"].selectUnlockedCells && p.push(writetag("EnableSelection", "UnlockedCells")), [
      [
        "formatCells",
        "AllowFormatCells"
      ],
      [
        "formatColumns",
        "AllowSizeCols"
      ],
      [
        "formatRows",
        "AllowSizeRows"
      ],
      [
        "insertColumns",
        "AllowInsertCols"
      ],
      [
        "insertRows",
        "AllowInsertRows"
      ],
      [
        "insertHyperlinks",
        "AllowInsertHyperlinks"
      ],
      [
        "deleteColumns",
        "AllowDeleteCols"
      ],
      [
        "deleteRows",
        "AllowDeleteRows"
      ],
      [
        "sort",
        "AllowSort"
      ],
      [
        "autoFilter",
        "AllowFilter"
      ],
      [
        "pivotTables",
        "AllowUsePivotTables"
      ]
    ].forEach(function(h) {
      i["!protect"][h[0]] && p.push("<" + h[1] + "/>");
    })), p.length == 0 ? "" : writextag("WorksheetOptions", p.join(""), {
      xmlns: XLMLNS.x
    });
  }
  function write_ws_xlml_comment(i) {
    return i.map(function(u) {
      var d = xlml_unfixstr(u.t || ""), f = writextag("ss:Data", d, {
        xmlns: "http://www.w3.org/TR/REC-html40"
      });
      return writextag("Comment", f, {
        "ss:Author": u.a
      });
    }).join("");
  }
  function write_ws_xlml_cell(i, u, d, f, p, m, h) {
    if (!i || i.v == null && i.f == null) return "";
    var g = {};
    if (i.f && (g["ss:Formula"] = "=" + escapexml(a1_to_rc(i.f, h))), i.F && i.F.slice(0, u.length) == u) {
      var v = decode_cell(i.F.slice(u.length + 1));
      g["ss:ArrayRange"] = "RC:R" + (v.r == h.r ? "" : "[" + (v.r - h.r) + "]") + "C" + (v.c == h.c ? "" : "[" + (v.c - h.c) + "]");
    }
    if (i.l && i.l.Target && (g["ss:HRef"] = escapexml(i.l.Target), i.l.Tooltip && (g["x:HRefScreenTip"] = escapexml(i.l.Tooltip))), d["!merges"]) for (var A = d["!merges"], b = 0; b != A.length; ++b) A[b].s.c != h.c || A[b].s.r != h.r || (A[b].e.c > A[b].s.c && (g["ss:MergeAcross"] = A[b].e.c - A[b].s.c), A[b].e.r > A[b].s.r && (g["ss:MergeDown"] = A[b].e.r - A[b].s.r));
    var E = "", j = "";
    switch (i.t) {
      case "z":
        if (!f.sheetStubs) return "";
        break;
      case "n":
        E = "Number", j = String(i.v);
        break;
      case "b":
        E = "Boolean", j = i.v ? "1" : "0";
        break;
      case "e":
        E = "Error", j = BErr[i.v];
        break;
      case "d":
        E = "DateTime", j = new Date(i.v).toISOString(), i.z == null && (i.z = i.z || table_fmt[14]);
        break;
      case "s":
        E = "String", j = escapexlml(i.v || "");
        break;
    }
    var w = get_cell_style(f.cellXfs, i, f);
    g["ss:StyleID"] = "s" + (21 + w), g["ss:Index"] = h.c + 1;
    var S = i.v != null ? j : "", C = i.t == "z" ? "" : '<Data ss:Type="' + E + '">' + S + "</Data>";
    return (i.c || []).length > 0 && (C += write_ws_xlml_comment(i.c)), writextag("Cell", C, g);
  }
  function write_ws_xlml_row(i, u) {
    var d = '<Row ss:Index="' + (i + 1) + '"';
    return u && (u.hpt && !u.hpx && (u.hpx = pt2px(u.hpt)), u.hpx && (d += ' ss:AutoFitHeight="0" ss:Height="' + u.hpx + '"'), u.hidden && (d += ' ss:Hidden="1"')), d + ">";
  }
  function write_ws_xlml_table(i, u, d, f) {
    if (!i["!ref"]) return "";
    var p = safe_decode_range(i["!ref"]), m = i["!merges"] || [], h = 0, g = [];
    i["!cols"] && i["!cols"].forEach(function(_, R) {
      process_col(_);
      var D = !!_.width, T = col_obj_w(R, _), O = {
        "ss:Index": R + 1
      };
      D && (O["ss:Width"] = width2px(T.width)), _.hidden && (O["ss:Hidden"] = "1"), g.push(writextag("Column", null, O));
    });
    for (var v = Array.isArray(i), A = p.s.r; A <= p.e.r; ++A) {
      for (var b = [
        write_ws_xlml_row(A, (i["!rows"] || [])[A])
      ], E = p.s.c; E <= p.e.c; ++E) {
        var j = false;
        for (h = 0; h != m.length; ++h) if (!(m[h].s.c > E) && !(m[h].s.r > A) && !(m[h].e.c < E) && !(m[h].e.r < A)) {
          (m[h].s.c != E || m[h].s.r != A) && (j = true);
          break;
        }
        if (!j) {
          var w = {
            r: A,
            c: E
          }, S = encode_cell(w), C = v ? (i[A] || [])[E] : i[S];
          b.push(write_ws_xlml_cell(C, S, i, u, d, f, w));
        }
      }
      b.push("</Row>"), b.length > 2 && g.push(b.join(""));
    }
    return g.join("");
  }
  function write_ws_xlml(i, u, d) {
    var f = [], p = d.SheetNames[i], m = d.Sheets[p], h = m ? write_ws_xlml_names(m, u, i, d) : "";
    return h.length > 0 && f.push("<Names>" + h + "</Names>"), h = m ? write_ws_xlml_table(m, u, i, d) : "", h.length > 0 && f.push("<Table>" + h + "</Table>"), f.push(write_ws_xlml_wsopts(m, u, i, d)), f.join("");
  }
  function write_xlml(i, u) {
    u || (u = {}), i.SSF || (i.SSF = dup(table_fmt)), i.SSF && (make_ssf(), SSF_load_table(i.SSF), u.revssf = evert_num(i.SSF), u.revssf[i.SSF[65535]] = 0, u.ssf = i.SSF, u.cellXfs = [], get_cell_style(u.cellXfs, {}, {
      revssf: {
        General: 0
      }
    }));
    var d = [];
    d.push(write_props_xlml(i, u)), d.push(write_wb_xlml()), d.push(""), d.push("");
    for (var f = 0; f < i.SheetNames.length; ++f) d.push(writextag("Worksheet", write_ws_xlml(f, u, i), {
      "ss:Name": escapexml(i.SheetNames[f])
    }));
    return d[2] = write_sty_xlml(i, u), d[3] = write_names_xlml(i), XML_HEADER + writextag("Workbook", d.join(""), {
      xmlns: XLMLNS.ss,
      "xmlns:o": XLMLNS.o,
      "xmlns:x": XLMLNS.x,
      "xmlns:ss": XLMLNS.ss,
      "xmlns:dt": XLMLNS.dt,
      "xmlns:html": XLMLNS.html
    });
  }
  function parse_compobj(i) {
    var u = {}, d = i.content;
    if (d.l = 28, u.AnsiUserType = d.read_shift(0, "lpstr-ansi"), u.AnsiClipboardFormat = parse_ClipboardFormatOrAnsiString(d), d.length - d.l <= 4) return u;
    var f = d.read_shift(4);
    if (f == 0 || f > 40 || (d.l -= 4, u.Reserved1 = d.read_shift(0, "lpstr-ansi"), d.length - d.l <= 4) || (f = d.read_shift(4), f !== 1907505652) || (u.UnicodeClipboardFormat = parse_ClipboardFormatOrUnicodeString(d), f = d.read_shift(4), f == 0 || f > 40)) return u;
    d.l -= 4, u.Reserved2 = d.read_shift(0, "lpwstr");
  }
  var CONTINUE_RT = [
    60,
    1084,
    2066,
    2165,
    2175
  ];
  function slurp(i, u, d, f, p) {
    var m = f, h = [], g = d.slice(d.l, d.l + m);
    if (p && p.enc && p.enc.insitu && g.length > 0) switch (i) {
      case 9:
      case 521:
      case 1033:
      case 2057:
      case 47:
      case 405:
      case 225:
      case 406:
      case 312:
      case 404:
      case 10:
        break;
      case 133:
        break;
      default:
        p.enc.insitu(g);
    }
    h.push(g), d.l += m;
    for (var v = __readUInt16LE(d, d.l), A = XLSRecordEnum[v], b = 0; A != null && CONTINUE_RT.indexOf(v) > -1; ) m = __readUInt16LE(d, d.l + 2), b = d.l + 4, v == 2066 ? b += 4 : (v == 2165 || v == 2175) && (b += 12), g = d.slice(b, d.l + 4 + m), h.push(g), d.l += 4 + m, A = XLSRecordEnum[v = __readUInt16LE(d, d.l)];
    var E = bconcat(h);
    prep_blob(E, 0);
    var j = 0;
    E.lens = [];
    for (var w = 0; w < h.length; ++w) E.lens.push(j), j += h[w].length;
    if (E.length < f) throw "XLS Record 0x" + i.toString(16) + " Truncated: " + E.length + " < " + f;
    return u.f(E, E.length, p);
  }
  function safe_format_xf(i, u, d) {
    if (i.t !== "z" && i.XF) {
      var f = 0;
      try {
        f = i.z || i.XF.numFmtId || 0, u.cellNF && (i.z = table_fmt[f]);
      } catch (m) {
        if (u.WTF) throw m;
      }
      if (!u || u.cellText !== false) try {
        i.t === "e" ? i.w = i.w || BErr[i.v] : f === 0 || f == "General" ? i.t === "n" ? (i.v | 0) === i.v ? i.w = i.v.toString(10) : i.w = SSF_general_num(i.v) : i.w = SSF_general(i.v) : i.w = SSF_format(f, i.v, {
          date1904: !!d,
          dateNF: u && u.dateNF
        });
      } catch (m) {
        if (u.WTF) throw m;
      }
      if (u.cellDates && f && i.t == "n" && fmt_is_date(table_fmt[f] || String(f))) {
        var p = SSF_parse_date_code(i.v);
        p && (i.t = "d", i.v = new Date(p.y, p.m - 1, p.d, p.H, p.M, p.S, p.u));
      }
    }
  }
  function make_cell(i, u, d) {
    return {
      v: i,
      ixfe: u,
      t: d
    };
  }
  function parse_workbook(i, u) {
    var d = {
      opts: {}
    }, f = {}, p = u.dense ? [] : {}, m = {}, h = {}, g = null, v = [], A = "", b = {}, E, j = "", w, S, C, _, R = {}, D = [], T, O, M = [], H = [], Y = {
      Sheets: [],
      WBProps: {
        date1904: false
      },
      Views: [
        {}
      ]
    }, ee = {}, ne = function(Tr) {
      return Tr < 8 ? XLSIcv[Tr] : Tr < 64 && H[Tr - 8] || XLSIcv[Tr];
    }, ie = function(Tr, cr, xr) {
      var Ur = cr.XF.data;
      if (!(!Ur || !Ur.patternType || !xr || !xr.cellStyles)) {
        cr.s = {}, cr.s.patternType = Ur.patternType;
        var er;
        (er = rgb2Hex(ne(Ur.icvFore))) && (cr.s.fgColor = {
          rgb: er
        }), (er = rgb2Hex(ne(Ur.icvBack))) && (cr.s.bgColor = {
          rgb: er
        });
      }
    }, se = function(Tr, cr, xr) {
      if (!(ve > 1) && !(xr.sheetRows && Tr.r >= xr.sheetRows)) {
        if (xr.cellStyles && cr.XF && cr.XF.data && ie(Tr, cr, xr), delete cr.ixfe, delete cr.XF, E = Tr, j = encode_cell(Tr), (!h || !h.s || !h.e) && (h = {
          s: {
            r: 0,
            c: 0
          },
          e: {
            r: 0,
            c: 0
          }
        }), Tr.r < h.s.r && (h.s.r = Tr.r), Tr.c < h.s.c && (h.s.c = Tr.c), Tr.r + 1 > h.e.r && (h.e.r = Tr.r + 1), Tr.c + 1 > h.e.c && (h.e.c = Tr.c + 1), xr.cellFormula && cr.f) {
          for (var Ur = 0; Ur < D.length; ++Ur) if (!(D[Ur][0].s.c > Tr.c || D[Ur][0].s.r > Tr.r) && !(D[Ur][0].e.c < Tr.c || D[Ur][0].e.r < Tr.r)) {
            cr.F = encode_range(D[Ur][0]), (D[Ur][0].s.c != Tr.c || D[Ur][0].s.r != Tr.r) && delete cr.f, cr.f && (cr.f = "" + stringify_formula(D[Ur][1], h, Tr, ue, fe));
            break;
          }
        }
        xr.dense ? (p[Tr.r] || (p[Tr.r] = []), p[Tr.r][Tr.c] = cr) : p[j] = cr;
      }
    }, fe = {
      enc: false,
      sbcch: 0,
      snames: [],
      sharedf: R,
      arrayf: D,
      rrtabid: [],
      lastuser: "",
      biff: 8,
      codepage: 0,
      winlocked: 0,
      cellStyles: !!u && !!u.cellStyles,
      WTF: !!u && !!u.wtf
    };
    u.password && (fe.password = u.password);
    var de, he = [], Ae = [], ce = [], oe = [], pe = false, ue = [];
    ue.SheetNames = fe.snames, ue.sharedf = fe.sharedf, ue.arrayf = fe.arrayf, ue.names = [], ue.XTI = [];
    var le = 0, ve = 0, ge = 0, be = [], Ee = [], _e;
    fe.codepage = 1200, set_cp(1200);
    for (var xe = false; i.l < i.length - 1; ) {
      var Se = i.l, je = i.read_shift(2);
      if (je === 0 && le === 10) break;
      var Te = i.l === i.length ? 0 : i.read_shift(2), Ie = XLSRecordEnum[je];
      if (Ie && Ie.f) {
        if (u.bookSheets && le === 133 && je !== 133) break;
        if (le = je, Ie.r === 2 || Ie.r == 12) {
          var ke = i.read_shift(2);
          if (Te -= 2, !fe.enc && ke !== je && ((ke & 255) << 8 | ke >> 8) !== je) throw new Error("rt mismatch: " + ke + "!=" + je);
          Ie.r == 12 && (i.l += 10, Te -= 10);
        }
        var $e = {};
        if (je === 10 ? $e = Ie.f(i, Te, fe) : $e = slurp(je, Ie, i, Te, fe), ve == 0 && [
          9,
          521,
          1033,
          2057
        ].indexOf(le) === -1) continue;
        switch (je) {
          case 34:
            d.opts.Date1904 = Y.WBProps.date1904 = $e;
            break;
          case 134:
            d.opts.WriteProtect = true;
            break;
          case 47:
            if (fe.enc || (i.l = 0), fe.enc = $e, !u.password) throw new Error("File is password-protected");
            if ($e.valid == null) throw new Error("Encryption scheme unsupported");
            if (!$e.valid) throw new Error("Password is incorrect");
            break;
          case 92:
            fe.lastuser = $e;
            break;
          case 66:
            var ct = Number($e);
            switch (ct) {
              case 21010:
                ct = 1200;
                break;
              case 32768:
                ct = 1e4;
                break;
              case 32769:
                ct = 1252;
                break;
            }
            set_cp(fe.codepage = ct), xe = true;
            break;
          case 317:
            fe.rrtabid = $e;
            break;
          case 25:
            fe.winlocked = $e;
            break;
          case 439:
            d.opts.RefreshAll = $e;
            break;
          case 12:
            d.opts.CalcCount = $e;
            break;
          case 16:
            d.opts.CalcDelta = $e;
            break;
          case 17:
            d.opts.CalcIter = $e;
            break;
          case 13:
            d.opts.CalcMode = $e;
            break;
          case 14:
            d.opts.CalcPrecision = $e;
            break;
          case 95:
            d.opts.CalcSaveRecalc = $e;
            break;
          case 15:
            fe.CalcRefMode = $e;
            break;
          case 2211:
            d.opts.FullCalc = $e;
            break;
          case 129:
            $e.fDialog && (p["!type"] = "dialog"), $e.fBelow || ((p["!outline"] || (p["!outline"] = {})).above = true), $e.fRight || ((p["!outline"] || (p["!outline"] = {})).left = true);
            break;
          case 224:
            M.push($e);
            break;
          case 430:
            ue.push([
              $e
            ]), ue[ue.length - 1].XTI = [];
            break;
          case 35:
          case 547:
            ue[ue.length - 1].push($e);
            break;
          case 24:
          case 536:
            _e = {
              Name: $e.Name,
              Ref: stringify_formula($e.rgce, h, null, ue, fe)
            }, $e.itab > 0 && (_e.Sheet = $e.itab - 1), ue.names.push(_e), ue[0] || (ue[0] = [], ue[0].XTI = []), ue[ue.length - 1].push($e), $e.Name == "_xlnm._FilterDatabase" && $e.itab > 0 && $e.rgce && $e.rgce[0] && $e.rgce[0][0] && $e.rgce[0][0][0] == "PtgArea3d" && (Ee[$e.itab - 1] = {
              ref: encode_range($e.rgce[0][0][1][2])
            });
            break;
          case 22:
            fe.ExternCount = $e;
            break;
          case 23:
            ue.length == 0 && (ue[0] = [], ue[0].XTI = []), ue[ue.length - 1].XTI = ue[ue.length - 1].XTI.concat($e), ue.XTI = ue.XTI.concat($e);
            break;
          case 2196:
            if (fe.biff < 8) break;
            _e != null && (_e.Comment = $e[1]);
            break;
          case 18:
            p["!protect"] = $e;
            break;
          case 19:
            $e !== 0 && fe.WTF && console.error("Password verifier: " + $e);
            break;
          case 133:
            m[$e.pos] = $e, fe.snames.push($e.name);
            break;
          case 10:
            {
              if (--ve) break;
              if (h.e) {
                if (h.e.r > 0 && h.e.c > 0) {
                  if (h.e.r--, h.e.c--, p["!ref"] = encode_range(h), u.sheetRows && u.sheetRows <= h.e.r) {
                    var jt = h.e.r;
                    h.e.r = u.sheetRows - 1, p["!fullref"] = p["!ref"], p["!ref"] = encode_range(h), h.e.r = jt;
                  }
                  h.e.r++, h.e.c++;
                }
                he.length > 0 && (p["!merges"] = he), Ae.length > 0 && (p["!objects"] = Ae), ce.length > 0 && (p["!cols"] = ce), oe.length > 0 && (p["!rows"] = oe), Y.Sheets.push(ee);
              }
              A === "" ? b = p : f[A] = p, p = u.dense ? [] : {};
            }
            break;
          case 9:
          case 521:
          case 1033:
          case 2057:
            {
              if (fe.biff === 8 && (fe.biff = {
                9: 2,
                521: 3,
                1033: 4
              }[je] || {
                512: 2,
                768: 3,
                1024: 4,
                1280: 5,
                1536: 8,
                2: 2,
                7: 2
              }[$e.BIFFVer] || 8), fe.biffguess = $e.BIFFVer == 0, $e.BIFFVer == 0 && $e.dt == 4096 && (fe.biff = 5, xe = true, set_cp(fe.codepage = 28591)), fe.biff == 8 && $e.BIFFVer == 0 && $e.dt == 16 && (fe.biff = 2), ve++) break;
              if (p = u.dense ? [] : {}, fe.biff < 8 && !xe && (xe = true, set_cp(fe.codepage = u.codepage || 1252)), fe.biff < 5 || $e.BIFFVer == 0 && $e.dt == 4096) {
                A === "" && (A = "Sheet1"), h = {
                  s: {
                    r: 0,
                    c: 0
                  },
                  e: {
                    r: 0,
                    c: 0
                  }
                };
                var St = {
                  pos: i.l - Te,
                  name: A
                };
                m[St.pos] = St, fe.snames.push(A);
              } else A = (m[Se] || {
                name: ""
              }).name;
              $e.dt == 32 && (p["!type"] = "chart"), $e.dt == 64 && (p["!type"] = "macro"), he = [], Ae = [], fe.arrayf = D = [], ce = [], oe = [], pe = false, ee = {
                Hidden: (m[Se] || {
                  hs: 0
                }).hs,
                name: A
              };
            }
            break;
          case 515:
          case 3:
          case 2:
            p["!type"] == "chart" && (u.dense ? (p[$e.r] || [])[$e.c] : p[encode_cell({
              c: $e.c,
              r: $e.r
            })]) && ++$e.c, T = {
              ixfe: $e.ixfe,
              XF: M[$e.ixfe] || {},
              v: $e.val,
              t: "n"
            }, ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
              c: $e.c,
              r: $e.r
            }, T, u);
            break;
          case 5:
          case 517:
            T = {
              ixfe: $e.ixfe,
              XF: M[$e.ixfe],
              v: $e.val,
              t: $e.t
            }, ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
              c: $e.c,
              r: $e.r
            }, T, u);
            break;
          case 638:
            T = {
              ixfe: $e.ixfe,
              XF: M[$e.ixfe],
              v: $e.rknum,
              t: "n"
            }, ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
              c: $e.c,
              r: $e.r
            }, T, u);
            break;
          case 189:
            for (var it = $e.c; it <= $e.C; ++it) {
              var Ft = $e.rkrec[it - $e.c][0];
              T = {
                ixfe: Ft,
                XF: M[Ft],
                v: $e.rkrec[it - $e.c][1],
                t: "n"
              }, ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
                c: it,
                r: $e.r
              }, T, u);
            }
            break;
          case 6:
          case 518:
          case 1030:
            {
              if ($e.val == "String") {
                g = $e;
                break;
              }
              if (T = make_cell($e.val, $e.cell.ixfe, $e.tt), T.XF = M[T.ixfe], u.cellFormula) {
                var kt = $e.formula;
                if (kt && kt[0] && kt[0][0] && kt[0][0][0] == "PtgExp") {
                  var pr = kt[0][0][1][0], Ir = kt[0][0][1][1], vr = encode_cell({
                    r: pr,
                    c: Ir
                  });
                  R[vr] ? T.f = "" + stringify_formula($e.formula, h, $e.cell, ue, fe) : T.F = ((u.dense ? (p[pr] || [])[Ir] : p[vr]) || {}).F;
                } else T.f = "" + stringify_formula($e.formula, h, $e.cell, ue, fe);
              }
              ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se($e.cell, T, u), g = $e;
            }
            break;
          case 7:
          case 519:
            if (g) g.val = $e, T = make_cell($e, g.cell.ixfe, "s"), T.XF = M[T.ixfe], u.cellFormula && (T.f = "" + stringify_formula(g.formula, h, g.cell, ue, fe)), ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se(g.cell, T, u), g = null;
            else throw new Error("String record expects Formula");
            break;
          case 33:
          case 545:
            {
              D.push($e);
              var zt = encode_cell($e[0].s);
              if (w = u.dense ? (p[$e[0].s.r] || [])[$e[0].s.c] : p[zt], u.cellFormula && w) {
                if (!g || !zt || !w) break;
                w.f = "" + stringify_formula($e[1], h, $e[0], ue, fe), w.F = encode_range($e[0]);
              }
            }
            break;
          case 1212:
            {
              if (!u.cellFormula) break;
              if (j) {
                if (!g) break;
                R[encode_cell(g.cell)] = $e[0], w = u.dense ? (p[g.cell.r] || [])[g.cell.c] : p[encode_cell(g.cell)], (w || {}).f = "" + stringify_formula($e[0], h, E, ue, fe);
              }
            }
            break;
          case 253:
            T = make_cell(v[$e.isst].t, $e.ixfe, "s"), v[$e.isst].h && (T.h = v[$e.isst].h), T.XF = M[T.ixfe], ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
              c: $e.c,
              r: $e.r
            }, T, u);
            break;
          case 513:
            u.sheetStubs && (T = {
              ixfe: $e.ixfe,
              XF: M[$e.ixfe],
              t: "z"
            }, ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
              c: $e.c,
              r: $e.r
            }, T, u));
            break;
          case 190:
            if (u.sheetStubs) for (var or = $e.c; or <= $e.C; ++or) {
              var _r = $e.ixfe[or - $e.c];
              T = {
                ixfe: _r,
                XF: M[_r],
                t: "z"
              }, ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
                c: or,
                r: $e.r
              }, T, u);
            }
            break;
          case 214:
          case 516:
          case 4:
            T = make_cell($e.val, $e.ixfe, "s"), T.XF = M[T.ixfe], ge > 0 && (T.z = be[T.ixfe >> 8 & 63]), safe_format_xf(T, u, d.opts.Date1904), se({
              c: $e.c,
              r: $e.r
            }, T, u);
            break;
          case 0:
          case 512:
            ve === 1 && (h = $e);
            break;
          case 252:
            v = $e;
            break;
          case 1054:
            if (fe.biff == 4) {
              be[ge++] = $e[1];
              for (var $t = 0; $t < ge + 163 && table_fmt[$t] != $e[1]; ++$t) ;
              $t >= 163 && SSF_load($e[1], ge + 163);
            } else SSF_load($e[1], $e[0]);
            break;
          case 30:
            {
              be[ge++] = $e;
              for (var ir = 0; ir < ge + 163 && table_fmt[ir] != $e; ++ir) ;
              ir >= 163 && SSF_load($e, ge + 163);
            }
            break;
          case 229:
            he = he.concat($e);
            break;
          case 93:
            Ae[$e.cmo[0]] = fe.lastobj = $e;
            break;
          case 438:
            fe.lastobj.TxO = $e;
            break;
          case 127:
            fe.lastobj.ImData = $e;
            break;
          case 440:
            for (_ = $e[0].s.r; _ <= $e[0].e.r; ++_) for (C = $e[0].s.c; C <= $e[0].e.c; ++C) w = u.dense ? (p[_] || [])[C] : p[encode_cell({
              c: C,
              r: _
            })], w && (w.l = $e[1]);
            break;
          case 2048:
            for (_ = $e[0].s.r; _ <= $e[0].e.r; ++_) for (C = $e[0].s.c; C <= $e[0].e.c; ++C) w = u.dense ? (p[_] || [])[C] : p[encode_cell({
              c: C,
              r: _
            })], w && w.l && (w.l.Tooltip = $e[1]);
            break;
          case 28:
            {
              if (fe.biff <= 5 && fe.biff >= 2) break;
              w = u.dense ? (p[$e[0].r] || [])[$e[0].c] : p[encode_cell($e[0])];
              var Pr = Ae[$e[2]];
              w || (u.dense ? (p[$e[0].r] || (p[$e[0].r] = []), w = p[$e[0].r][$e[0].c] = {
                t: "z"
              }) : w = p[encode_cell($e[0])] = {
                t: "z"
              }, h.e.r = Math.max(h.e.r, $e[0].r), h.s.r = Math.min(h.s.r, $e[0].r), h.e.c = Math.max(h.e.c, $e[0].c), h.s.c = Math.min(h.s.c, $e[0].c)), w.c || (w.c = []), S = {
                a: $e[1],
                t: Pr.TxO.t
              }, w.c.push(S);
            }
            break;
          case 2173:
            update_xfext(M[$e.ixfe], $e.ext);
            break;
          case 125:
            {
              if (!fe.cellStyles) break;
              for (; $e.e >= $e.s; ) ce[$e.e--] = {
                width: $e.w / 256,
                level: $e.level || 0,
                hidden: !!($e.flags & 1)
              }, pe || (pe = true, find_mdw_colw($e.w / 256)), process_col(ce[$e.e + 1]);
            }
            break;
          case 520:
            {
              var rr = {};
              $e.level != null && (oe[$e.r] = rr, rr.level = $e.level), $e.hidden && (oe[$e.r] = rr, rr.hidden = true), $e.hpt && (oe[$e.r] = rr, rr.hpt = $e.hpt, rr.hpx = pt2px($e.hpt));
            }
            break;
          case 38:
          case 39:
          case 40:
          case 41:
            p["!margins"] || default_margins(p["!margins"] = {}), p["!margins"][{
              38: "left",
              39: "right",
              40: "top",
              41: "bottom"
            }[je]] = $e;
            break;
          case 161:
            p["!margins"] || default_margins(p["!margins"] = {}), p["!margins"].header = $e.header, p["!margins"].footer = $e.footer;
            break;
          case 574:
            $e.RTL && (Y.Views[0].RTL = true);
            break;
          case 146:
            H = $e;
            break;
          case 2198:
            de = $e;
            break;
          case 140:
            O = $e;
            break;
          case 442:
            A ? ee.CodeName = $e || ee.name : Y.WBProps.CodeName = $e || "ThisWorkbook";
            break;
        }
      } else Ie || console.error("Missing Info for XLS Record 0x" + je.toString(16)), i.l += Te;
    }
    return d.SheetNames = keys$1(m).sort(function(wr, Tr) {
      return Number(wr) - Number(Tr);
    }).map(function(wr) {
      return m[wr].name;
    }), u.bookSheets || (d.Sheets = f), !d.SheetNames.length && b["!ref"] ? (d.SheetNames.push("Sheet1"), d.Sheets && (d.Sheets.Sheet1 = b)) : d.Preamble = b, d.Sheets && Ee.forEach(function(wr, Tr) {
      d.Sheets[d.SheetNames[Tr]]["!autofilter"] = wr;
    }), d.Strings = v, d.SSF = dup(table_fmt), fe.enc && (d.Encryption = fe.enc), de && (d.Themes = de), d.Metadata = {}, O !== void 0 && (d.Metadata.Country = O), ue.names.length > 0 && (Y.Names = ue.names), d.Workbook = Y, d;
  }
  var PSCLSID = {
    SI: "e0859ff2f94f6810ab9108002b27b3d9",
    DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
    UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
  };
  function parse_xls_props(i, u, d) {
    var f = CFB.find(i, "/!DocumentSummaryInformation");
    if (f && f.size > 0) try {
      var p = parse_PropertySetStream(f, DocSummaryPIDDSI, PSCLSID.DSI);
      for (var m in p) u[m] = p[m];
    } catch (A) {
      if (d.WTF) throw A;
    }
    var h = CFB.find(i, "/!SummaryInformation");
    if (h && h.size > 0) try {
      var g = parse_PropertySetStream(h, SummaryPIDSI, PSCLSID.SI);
      for (var v in g) u[v] == null && (u[v] = g[v]);
    } catch (A) {
      if (d.WTF) throw A;
    }
    u.HeadingPairs && u.TitlesOfParts && (load_props_pairs(u.HeadingPairs, u.TitlesOfParts, u, d), delete u.HeadingPairs, delete u.TitlesOfParts);
  }
  function write_xls_props(i, u) {
    var d = [], f = [], p = [], m = 0, h, g = evert_key(DocSummaryPIDDSI, "n"), v = evert_key(SummaryPIDSI, "n");
    if (i.Props) for (h = keys$1(i.Props), m = 0; m < h.length; ++m) (Object.prototype.hasOwnProperty.call(g, h[m]) ? d : Object.prototype.hasOwnProperty.call(v, h[m]) ? f : p).push([
      h[m],
      i.Props[h[m]]
    ]);
    if (i.Custprops) for (h = keys$1(i.Custprops), m = 0; m < h.length; ++m) Object.prototype.hasOwnProperty.call(i.Props || {}, h[m]) || (Object.prototype.hasOwnProperty.call(g, h[m]) ? d : Object.prototype.hasOwnProperty.call(v, h[m]) ? f : p).push([
      h[m],
      i.Custprops[h[m]]
    ]);
    var A = [];
    for (m = 0; m < p.length; ++m) XLSPSSkip.indexOf(p[m][0]) > -1 || PseudoPropsPairs.indexOf(p[m][0]) > -1 || p[m][1] != null && A.push(p[m]);
    f.length && CFB.utils.cfb_add(u, "/SummaryInformation", write_PropertySetStream(f, PSCLSID.SI, v, SummaryPIDSI)), (d.length || A.length) && CFB.utils.cfb_add(u, "/DocumentSummaryInformation", write_PropertySetStream(d, PSCLSID.DSI, g, DocSummaryPIDDSI, A.length ? A : null, PSCLSID.UDI));
  }
  function parse_xlscfb(i, u) {
    u || (u = {}), fix_read_opts(u), reset_cp(), u.codepage && set_ansi(u.codepage);
    var d, f;
    if (i.FullPaths) {
      if (CFB.find(i, "/encryption")) throw new Error("File is password-protected");
      d = CFB.find(i, "!CompObj"), f = CFB.find(i, "/Workbook") || CFB.find(i, "/Book");
    } else {
      switch (u.type) {
        case "base64":
          i = s2a(Base64_decode(i));
          break;
        case "binary":
          i = s2a(i);
          break;
        case "buffer":
          break;
        case "array":
          Array.isArray(i) || (i = Array.prototype.slice.call(i));
          break;
      }
      prep_blob(i, 0), f = {
        content: i
      };
    }
    var p, m;
    if (d && parse_compobj(d), u.bookProps && !u.bookSheets) p = {};
    else {
      var h = has_buf ? "buffer" : "array";
      if (f && f.content) p = parse_workbook(f.content, u);
      else if ((m = CFB.find(i, "PerfectOffice_MAIN")) && m.content) p = WK_.to_workbook(m.content, (u.type = h, u));
      else if ((m = CFB.find(i, "NativeContent_MAIN")) && m.content) p = WK_.to_workbook(m.content, (u.type = h, u));
      else throw (m = CFB.find(i, "MN0")) && m.content ? new Error("Unsupported Works 4 for Mac file") : new Error("Cannot find Workbook stream");
      u.bookVBA && i.FullPaths && CFB.find(i, "/_VBA_PROJECT_CUR/VBA/dir") && (p.vbaraw = make_vba_xls(i));
    }
    var g = {};
    return i.FullPaths && parse_xls_props(i, g, u), p.Props = p.Custprops = g, u.bookFiles && (p.cfb = i), p;
  }
  function write_xlscfb(i, u) {
    var d = u || {}, f = CFB.utils.cfb_new({
      root: "R"
    }), p = "/Workbook";
    switch (d.bookType || "xls") {
      case "xls":
        d.bookType = "biff8";
      case "xla":
        d.bookType || (d.bookType = "xla");
      case "biff8":
        p = "/Workbook", d.biff = 8;
        break;
      case "biff5":
        p = "/Book", d.biff = 5;
        break;
      default:
        throw new Error("invalid type " + d.bookType + " for XLS CFB");
    }
    return CFB.utils.cfb_add(f, p, write_biff_buf(i, d)), d.biff == 8 && (i.Props || i.Custprops) && write_xls_props(i, f), d.biff == 8 && i.vbaraw && fill_vba_xls(f, CFB.read(i.vbaraw, {
      type: typeof i.vbaraw == "string" ? "binary" : "buffer"
    })), f;
  }
  var XLSBRecordEnum = {
    0: {
      f: parse_BrtRowHdr
    },
    1: {
      f: parse_BrtCellBlank
    },
    2: {
      f: parse_BrtCellRk
    },
    3: {
      f: parse_BrtCellError
    },
    4: {
      f: parse_BrtCellBool
    },
    5: {
      f: parse_BrtCellReal
    },
    6: {
      f: parse_BrtCellSt
    },
    7: {
      f: parse_BrtCellIsst
    },
    8: {
      f: parse_BrtFmlaString
    },
    9: {
      f: parse_BrtFmlaNum
    },
    10: {
      f: parse_BrtFmlaBool
    },
    11: {
      f: parse_BrtFmlaError
    },
    12: {
      f: parse_BrtShortBlank
    },
    13: {
      f: parse_BrtShortRk
    },
    14: {
      f: parse_BrtShortError
    },
    15: {
      f: parse_BrtShortBool
    },
    16: {
      f: parse_BrtShortReal
    },
    17: {
      f: parse_BrtShortSt
    },
    18: {
      f: parse_BrtShortIsst
    },
    19: {
      f: parse_RichStr
    },
    20: {},
    21: {},
    22: {},
    23: {},
    24: {},
    25: {},
    26: {},
    27: {},
    28: {},
    29: {},
    30: {},
    31: {},
    32: {},
    33: {},
    34: {},
    35: {
      T: 1
    },
    36: {
      T: -1
    },
    37: {
      T: 1
    },
    38: {
      T: -1
    },
    39: {
      f: parse_BrtName
    },
    40: {},
    42: {},
    43: {
      f: parse_BrtFont
    },
    44: {
      f: parse_BrtFmt
    },
    45: {
      f: parse_BrtFill
    },
    46: {
      f: parse_BrtBorder
    },
    47: {
      f: parse_BrtXF
    },
    48: {},
    49: {
      f: parse_Int32LE
    },
    50: {},
    51: {
      f: parse_BrtMdb
    },
    52: {
      T: 1
    },
    53: {
      T: -1
    },
    54: {
      T: 1
    },
    55: {
      T: -1
    },
    56: {
      T: 1
    },
    57: {
      T: -1
    },
    58: {},
    59: {},
    60: {
      f: parse_ColInfo
    },
    62: {
      f: parse_BrtCellRString
    },
    63: {
      f: parse_BrtCalcChainItem$
    },
    64: {
      f: parse_BrtDVal
    },
    65: {},
    66: {},
    67: {},
    68: {},
    69: {},
    70: {},
    128: {},
    129: {
      T: 1
    },
    130: {
      T: -1
    },
    131: {
      T: 1,
      f: parsenoop,
      p: 0
    },
    132: {
      T: -1
    },
    133: {
      T: 1
    },
    134: {
      T: -1
    },
    135: {
      T: 1
    },
    136: {
      T: -1
    },
    137: {
      T: 1,
      f: parse_BrtBeginWsView
    },
    138: {
      T: -1
    },
    139: {
      T: 1
    },
    140: {
      T: -1
    },
    141: {
      T: 1
    },
    142: {
      T: -1
    },
    143: {
      T: 1
    },
    144: {
      T: -1
    },
    145: {
      T: 1
    },
    146: {
      T: -1
    },
    147: {
      f: parse_BrtWsProp
    },
    148: {
      f: parse_BrtWsDim,
      p: 16
    },
    151: {
      f: parse_BrtPane
    },
    152: {},
    153: {
      f: parse_BrtWbProp
    },
    154: {},
    155: {},
    156: {
      f: parse_BrtBundleSh
    },
    157: {},
    158: {},
    159: {
      T: 1,
      f: parse_BrtBeginSst
    },
    160: {
      T: -1
    },
    161: {
      T: 1,
      f: parse_UncheckedRfX
    },
    162: {
      T: -1
    },
    163: {
      T: 1
    },
    164: {
      T: -1
    },
    165: {
      T: 1
    },
    166: {
      T: -1
    },
    167: {},
    168: {},
    169: {},
    170: {},
    171: {},
    172: {
      T: 1
    },
    173: {
      T: -1
    },
    174: {},
    175: {},
    176: {
      f: parse_BrtMergeCell
    },
    177: {
      T: 1
    },
    178: {
      T: -1
    },
    179: {
      T: 1
    },
    180: {
      T: -1
    },
    181: {
      T: 1
    },
    182: {
      T: -1
    },
    183: {
      T: 1
    },
    184: {
      T: -1
    },
    185: {
      T: 1
    },
    186: {
      T: -1
    },
    187: {
      T: 1
    },
    188: {
      T: -1
    },
    189: {
      T: 1
    },
    190: {
      T: -1
    },
    191: {
      T: 1
    },
    192: {
      T: -1
    },
    193: {
      T: 1
    },
    194: {
      T: -1
    },
    195: {
      T: 1
    },
    196: {
      T: -1
    },
    197: {
      T: 1
    },
    198: {
      T: -1
    },
    199: {
      T: 1
    },
    200: {
      T: -1
    },
    201: {
      T: 1
    },
    202: {
      T: -1
    },
    203: {
      T: 1
    },
    204: {
      T: -1
    },
    205: {
      T: 1
    },
    206: {
      T: -1
    },
    207: {
      T: 1
    },
    208: {
      T: -1
    },
    209: {
      T: 1
    },
    210: {
      T: -1
    },
    211: {
      T: 1
    },
    212: {
      T: -1
    },
    213: {
      T: 1
    },
    214: {
      T: -1
    },
    215: {
      T: 1
    },
    216: {
      T: -1
    },
    217: {
      T: 1
    },
    218: {
      T: -1
    },
    219: {
      T: 1
    },
    220: {
      T: -1
    },
    221: {
      T: 1
    },
    222: {
      T: -1
    },
    223: {
      T: 1
    },
    224: {
      T: -1
    },
    225: {
      T: 1
    },
    226: {
      T: -1
    },
    227: {
      T: 1
    },
    228: {
      T: -1
    },
    229: {
      T: 1
    },
    230: {
      T: -1
    },
    231: {
      T: 1
    },
    232: {
      T: -1
    },
    233: {
      T: 1
    },
    234: {
      T: -1
    },
    235: {
      T: 1
    },
    236: {
      T: -1
    },
    237: {
      T: 1
    },
    238: {
      T: -1
    },
    239: {
      T: 1
    },
    240: {
      T: -1
    },
    241: {
      T: 1
    },
    242: {
      T: -1
    },
    243: {
      T: 1
    },
    244: {
      T: -1
    },
    245: {
      T: 1
    },
    246: {
      T: -1
    },
    247: {
      T: 1
    },
    248: {
      T: -1
    },
    249: {
      T: 1
    },
    250: {
      T: -1
    },
    251: {
      T: 1
    },
    252: {
      T: -1
    },
    253: {
      T: 1
    },
    254: {
      T: -1
    },
    255: {
      T: 1
    },
    256: {
      T: -1
    },
    257: {
      T: 1
    },
    258: {
      T: -1
    },
    259: {
      T: 1
    },
    260: {
      T: -1
    },
    261: {
      T: 1
    },
    262: {
      T: -1
    },
    263: {
      T: 1
    },
    264: {
      T: -1
    },
    265: {
      T: 1
    },
    266: {
      T: -1
    },
    267: {
      T: 1
    },
    268: {
      T: -1
    },
    269: {
      T: 1
    },
    270: {
      T: -1
    },
    271: {
      T: 1
    },
    272: {
      T: -1
    },
    273: {
      T: 1
    },
    274: {
      T: -1
    },
    275: {
      T: 1
    },
    276: {
      T: -1
    },
    277: {},
    278: {
      T: 1
    },
    279: {
      T: -1
    },
    280: {
      T: 1
    },
    281: {
      T: -1
    },
    282: {
      T: 1
    },
    283: {
      T: 1
    },
    284: {
      T: -1
    },
    285: {
      T: 1
    },
    286: {
      T: -1
    },
    287: {
      T: 1
    },
    288: {
      T: -1
    },
    289: {
      T: 1
    },
    290: {
      T: -1
    },
    291: {
      T: 1
    },
    292: {
      T: -1
    },
    293: {
      T: 1
    },
    294: {
      T: -1
    },
    295: {
      T: 1
    },
    296: {
      T: -1
    },
    297: {
      T: 1
    },
    298: {
      T: -1
    },
    299: {
      T: 1
    },
    300: {
      T: -1
    },
    301: {
      T: 1
    },
    302: {
      T: -1
    },
    303: {
      T: 1
    },
    304: {
      T: -1
    },
    305: {
      T: 1
    },
    306: {
      T: -1
    },
    307: {
      T: 1
    },
    308: {
      T: -1
    },
    309: {
      T: 1
    },
    310: {
      T: -1
    },
    311: {
      T: 1
    },
    312: {
      T: -1
    },
    313: {
      T: -1
    },
    314: {
      T: 1
    },
    315: {
      T: -1
    },
    316: {
      T: 1
    },
    317: {
      T: -1
    },
    318: {
      T: 1
    },
    319: {
      T: -1
    },
    320: {
      T: 1
    },
    321: {
      T: -1
    },
    322: {
      T: 1
    },
    323: {
      T: -1
    },
    324: {
      T: 1
    },
    325: {
      T: -1
    },
    326: {
      T: 1
    },
    327: {
      T: -1
    },
    328: {
      T: 1
    },
    329: {
      T: -1
    },
    330: {
      T: 1
    },
    331: {
      T: -1
    },
    332: {
      T: 1
    },
    333: {
      T: -1
    },
    334: {
      T: 1
    },
    335: {
      f: parse_BrtMdtinfo
    },
    336: {
      T: -1
    },
    337: {
      f: parse_BrtBeginEsmdb,
      T: 1
    },
    338: {
      T: -1
    },
    339: {
      T: 1
    },
    340: {
      T: -1
    },
    341: {
      T: 1
    },
    342: {
      T: -1
    },
    343: {
      T: 1
    },
    344: {
      T: -1
    },
    345: {
      T: 1
    },
    346: {
      T: -1
    },
    347: {
      T: 1
    },
    348: {
      T: -1
    },
    349: {
      T: 1
    },
    350: {
      T: -1
    },
    351: {},
    352: {},
    353: {
      T: 1
    },
    354: {
      T: -1
    },
    355: {
      f: parse_RelID
    },
    357: {},
    358: {},
    359: {},
    360: {
      T: 1
    },
    361: {},
    362: {
      f: parse_ExternSheet
    },
    363: {},
    364: {},
    366: {},
    367: {},
    368: {},
    369: {},
    370: {},
    371: {},
    372: {
      T: 1
    },
    373: {
      T: -1
    },
    374: {
      T: 1
    },
    375: {
      T: -1
    },
    376: {
      T: 1
    },
    377: {
      T: -1
    },
    378: {
      T: 1
    },
    379: {
      T: -1
    },
    380: {
      T: 1
    },
    381: {
      T: -1
    },
    382: {
      T: 1
    },
    383: {
      T: -1
    },
    384: {
      T: 1
    },
    385: {
      T: -1
    },
    386: {
      T: 1
    },
    387: {
      T: -1
    },
    388: {
      T: 1
    },
    389: {
      T: -1
    },
    390: {
      T: 1
    },
    391: {
      T: -1
    },
    392: {
      T: 1
    },
    393: {
      T: -1
    },
    394: {
      T: 1
    },
    395: {
      T: -1
    },
    396: {},
    397: {},
    398: {},
    399: {},
    400: {},
    401: {
      T: 1
    },
    403: {},
    404: {},
    405: {},
    406: {},
    407: {},
    408: {},
    409: {},
    410: {},
    411: {},
    412: {},
    413: {},
    414: {},
    415: {},
    416: {},
    417: {},
    418: {},
    419: {},
    420: {},
    421: {},
    422: {
      T: 1
    },
    423: {
      T: 1
    },
    424: {
      T: -1
    },
    425: {
      T: -1
    },
    426: {
      f: parse_BrtArrFmla
    },
    427: {
      f: parse_BrtShrFmla
    },
    428: {},
    429: {
      T: 1
    },
    430: {
      T: -1
    },
    431: {
      T: 1
    },
    432: {
      T: -1
    },
    433: {
      T: 1
    },
    434: {
      T: -1
    },
    435: {
      T: 1
    },
    436: {
      T: -1
    },
    437: {
      T: 1
    },
    438: {
      T: -1
    },
    439: {
      T: 1
    },
    440: {
      T: -1
    },
    441: {
      T: 1
    },
    442: {
      T: -1
    },
    443: {
      T: 1
    },
    444: {
      T: -1
    },
    445: {
      T: 1
    },
    446: {
      T: -1
    },
    447: {
      T: 1
    },
    448: {
      T: -1
    },
    449: {
      T: 1
    },
    450: {
      T: -1
    },
    451: {
      T: 1
    },
    452: {
      T: -1
    },
    453: {
      T: 1
    },
    454: {
      T: -1
    },
    455: {
      T: 1
    },
    456: {
      T: -1
    },
    457: {
      T: 1
    },
    458: {
      T: -1
    },
    459: {
      T: 1
    },
    460: {
      T: -1
    },
    461: {
      T: 1
    },
    462: {
      T: -1
    },
    463: {
      T: 1
    },
    464: {
      T: -1
    },
    465: {
      T: 1
    },
    466: {
      T: -1
    },
    467: {
      T: 1
    },
    468: {
      T: -1
    },
    469: {
      T: 1
    },
    470: {
      T: -1
    },
    471: {},
    472: {},
    473: {
      T: 1
    },
    474: {
      T: -1
    },
    475: {},
    476: {
      f: parse_BrtMargins
    },
    477: {},
    478: {},
    479: {
      T: 1
    },
    480: {
      T: -1
    },
    481: {
      T: 1
    },
    482: {
      T: -1
    },
    483: {
      T: 1
    },
    484: {
      T: -1
    },
    485: {
      f: parse_BrtWsFmtInfo
    },
    486: {
      T: 1
    },
    487: {
      T: -1
    },
    488: {
      T: 1
    },
    489: {
      T: -1
    },
    490: {
      T: 1
    },
    491: {
      T: -1
    },
    492: {
      T: 1
    },
    493: {
      T: -1
    },
    494: {
      f: parse_BrtHLink
    },
    495: {
      T: 1
    },
    496: {
      T: -1
    },
    497: {
      T: 1
    },
    498: {
      T: -1
    },
    499: {},
    500: {
      T: 1
    },
    501: {
      T: -1
    },
    502: {
      T: 1
    },
    503: {
      T: -1
    },
    504: {},
    505: {
      T: 1
    },
    506: {
      T: -1
    },
    507: {},
    508: {
      T: 1
    },
    509: {
      T: -1
    },
    510: {
      T: 1
    },
    511: {
      T: -1
    },
    512: {},
    513: {},
    514: {
      T: 1
    },
    515: {
      T: -1
    },
    516: {
      T: 1
    },
    517: {
      T: -1
    },
    518: {
      T: 1
    },
    519: {
      T: -1
    },
    520: {
      T: 1
    },
    521: {
      T: -1
    },
    522: {},
    523: {},
    524: {},
    525: {},
    526: {},
    527: {},
    528: {
      T: 1
    },
    529: {
      T: -1
    },
    530: {
      T: 1
    },
    531: {
      T: -1
    },
    532: {
      T: 1
    },
    533: {
      T: -1
    },
    534: {},
    535: {},
    536: {},
    537: {},
    538: {
      T: 1
    },
    539: {
      T: -1
    },
    540: {
      T: 1
    },
    541: {
      T: -1
    },
    542: {
      T: 1
    },
    548: {},
    549: {},
    550: {
      f: parse_RelID
    },
    551: {},
    552: {},
    553: {},
    554: {
      T: 1
    },
    555: {
      T: -1
    },
    556: {
      T: 1
    },
    557: {
      T: -1
    },
    558: {
      T: 1
    },
    559: {
      T: -1
    },
    560: {
      T: 1
    },
    561: {
      T: -1
    },
    562: {},
    564: {},
    565: {
      T: 1
    },
    566: {
      T: -1
    },
    569: {
      T: 1
    },
    570: {
      T: -1
    },
    572: {},
    573: {
      T: 1
    },
    574: {
      T: -1
    },
    577: {},
    578: {},
    579: {},
    580: {},
    581: {},
    582: {},
    583: {},
    584: {},
    585: {},
    586: {},
    587: {},
    588: {
      T: -1
    },
    589: {},
    590: {
      T: 1
    },
    591: {
      T: -1
    },
    592: {
      T: 1
    },
    593: {
      T: -1
    },
    594: {
      T: 1
    },
    595: {
      T: -1
    },
    596: {},
    597: {
      T: 1
    },
    598: {
      T: -1
    },
    599: {
      T: 1
    },
    600: {
      T: -1
    },
    601: {
      T: 1
    },
    602: {
      T: -1
    },
    603: {
      T: 1
    },
    604: {
      T: -1
    },
    605: {
      T: 1
    },
    606: {
      T: -1
    },
    607: {},
    608: {
      T: 1
    },
    609: {
      T: -1
    },
    610: {},
    611: {
      T: 1
    },
    612: {
      T: -1
    },
    613: {
      T: 1
    },
    614: {
      T: -1
    },
    615: {
      T: 1
    },
    616: {
      T: -1
    },
    617: {
      T: 1
    },
    618: {
      T: -1
    },
    619: {
      T: 1
    },
    620: {
      T: -1
    },
    625: {},
    626: {
      T: 1
    },
    627: {
      T: -1
    },
    628: {
      T: 1
    },
    629: {
      T: -1
    },
    630: {
      T: 1
    },
    631: {
      T: -1
    },
    632: {
      f: parse_BrtCommentAuthor
    },
    633: {
      T: 1
    },
    634: {
      T: -1
    },
    635: {
      T: 1,
      f: parse_BrtBeginComment
    },
    636: {
      T: -1
    },
    637: {
      f: parse_BrtCommentText
    },
    638: {
      T: 1
    },
    639: {},
    640: {
      T: -1
    },
    641: {
      T: 1
    },
    642: {
      T: -1
    },
    643: {
      T: 1
    },
    644: {},
    645: {
      T: -1
    },
    646: {
      T: 1
    },
    648: {
      T: 1
    },
    649: {},
    650: {
      T: -1
    },
    651: {
      f: parse_BrtCsProp
    },
    652: {},
    653: {
      T: 1
    },
    654: {
      T: -1
    },
    655: {
      T: 1
    },
    656: {
      T: -1
    },
    657: {
      T: 1
    },
    658: {
      T: -1
    },
    659: {},
    660: {
      T: 1
    },
    661: {},
    662: {
      T: -1
    },
    663: {},
    664: {
      T: 1
    },
    665: {},
    666: {
      T: -1
    },
    667: {},
    668: {},
    669: {},
    671: {
      T: 1
    },
    672: {
      T: -1
    },
    673: {
      T: 1
    },
    674: {
      T: -1
    },
    675: {},
    676: {},
    677: {},
    678: {},
    679: {},
    680: {},
    681: {},
    1024: {},
    1025: {},
    1026: {
      T: 1
    },
    1027: {
      T: -1
    },
    1028: {
      T: 1
    },
    1029: {
      T: -1
    },
    1030: {},
    1031: {
      T: 1
    },
    1032: {
      T: -1
    },
    1033: {
      T: 1
    },
    1034: {
      T: -1
    },
    1035: {},
    1036: {},
    1037: {},
    1038: {
      T: 1
    },
    1039: {
      T: -1
    },
    1040: {},
    1041: {
      T: 1
    },
    1042: {
      T: -1
    },
    1043: {},
    1044: {},
    1045: {},
    1046: {
      T: 1
    },
    1047: {
      T: -1
    },
    1048: {
      T: 1
    },
    1049: {
      T: -1
    },
    1050: {},
    1051: {
      T: 1
    },
    1052: {
      T: 1
    },
    1053: {
      f: parse_BrtDVal14
    },
    1054: {
      T: 1
    },
    1055: {},
    1056: {
      T: 1
    },
    1057: {
      T: -1
    },
    1058: {
      T: 1
    },
    1059: {
      T: -1
    },
    1061: {},
    1062: {
      T: 1
    },
    1063: {
      T: -1
    },
    1064: {
      T: 1
    },
    1065: {
      T: -1
    },
    1066: {
      T: 1
    },
    1067: {
      T: -1
    },
    1068: {
      T: 1
    },
    1069: {
      T: -1
    },
    1070: {
      T: 1
    },
    1071: {
      T: -1
    },
    1072: {
      T: 1
    },
    1073: {
      T: -1
    },
    1075: {
      T: 1
    },
    1076: {
      T: -1
    },
    1077: {
      T: 1
    },
    1078: {
      T: -1
    },
    1079: {
      T: 1
    },
    1080: {
      T: -1
    },
    1081: {
      T: 1
    },
    1082: {
      T: -1
    },
    1083: {
      T: 1
    },
    1084: {
      T: -1
    },
    1085: {},
    1086: {
      T: 1
    },
    1087: {
      T: -1
    },
    1088: {
      T: 1
    },
    1089: {
      T: -1
    },
    1090: {
      T: 1
    },
    1091: {
      T: -1
    },
    1092: {
      T: 1
    },
    1093: {
      T: -1
    },
    1094: {
      T: 1
    },
    1095: {
      T: -1
    },
    1096: {},
    1097: {
      T: 1
    },
    1098: {},
    1099: {
      T: -1
    },
    1100: {
      T: 1
    },
    1101: {
      T: -1
    },
    1102: {},
    1103: {},
    1104: {},
    1105: {},
    1111: {},
    1112: {},
    1113: {
      T: 1
    },
    1114: {
      T: -1
    },
    1115: {
      T: 1
    },
    1116: {
      T: -1
    },
    1117: {},
    1118: {
      T: 1
    },
    1119: {
      T: -1
    },
    1120: {
      T: 1
    },
    1121: {
      T: -1
    },
    1122: {
      T: 1
    },
    1123: {
      T: -1
    },
    1124: {
      T: 1
    },
    1125: {
      T: -1
    },
    1126: {},
    1128: {
      T: 1
    },
    1129: {
      T: -1
    },
    1130: {},
    1131: {
      T: 1
    },
    1132: {
      T: -1
    },
    1133: {
      T: 1
    },
    1134: {
      T: -1
    },
    1135: {
      T: 1
    },
    1136: {
      T: -1
    },
    1137: {
      T: 1
    },
    1138: {
      T: -1
    },
    1139: {
      T: 1
    },
    1140: {
      T: -1
    },
    1141: {},
    1142: {
      T: 1
    },
    1143: {
      T: -1
    },
    1144: {
      T: 1
    },
    1145: {
      T: -1
    },
    1146: {},
    1147: {
      T: 1
    },
    1148: {
      T: -1
    },
    1149: {
      T: 1
    },
    1150: {
      T: -1
    },
    1152: {
      T: 1
    },
    1153: {
      T: -1
    },
    1154: {
      T: -1
    },
    1155: {
      T: -1
    },
    1156: {
      T: -1
    },
    1157: {
      T: 1
    },
    1158: {
      T: -1
    },
    1159: {
      T: 1
    },
    1160: {
      T: -1
    },
    1161: {
      T: 1
    },
    1162: {
      T: -1
    },
    1163: {
      T: 1
    },
    1164: {
      T: -1
    },
    1165: {
      T: 1
    },
    1166: {
      T: -1
    },
    1167: {
      T: 1
    },
    1168: {
      T: -1
    },
    1169: {
      T: 1
    },
    1170: {
      T: -1
    },
    1171: {},
    1172: {
      T: 1
    },
    1173: {
      T: -1
    },
    1177: {},
    1178: {
      T: 1
    },
    1180: {},
    1181: {},
    1182: {},
    2048: {
      T: 1
    },
    2049: {
      T: -1
    },
    2050: {},
    2051: {
      T: 1
    },
    2052: {
      T: -1
    },
    2053: {},
    2054: {},
    2055: {
      T: 1
    },
    2056: {
      T: -1
    },
    2057: {
      T: 1
    },
    2058: {
      T: -1
    },
    2060: {},
    2067: {},
    2068: {
      T: 1
    },
    2069: {
      T: -1
    },
    2070: {},
    2071: {},
    2072: {
      T: 1
    },
    2073: {
      T: -1
    },
    2075: {},
    2076: {},
    2077: {
      T: 1
    },
    2078: {
      T: -1
    },
    2079: {},
    2080: {
      T: 1
    },
    2081: {
      T: -1
    },
    2082: {},
    2083: {
      T: 1
    },
    2084: {
      T: -1
    },
    2085: {
      T: 1
    },
    2086: {
      T: -1
    },
    2087: {
      T: 1
    },
    2088: {
      T: -1
    },
    2089: {
      T: 1
    },
    2090: {
      T: -1
    },
    2091: {},
    2092: {},
    2093: {
      T: 1
    },
    2094: {
      T: -1
    },
    2095: {},
    2096: {
      T: 1
    },
    2097: {
      T: -1
    },
    2098: {
      T: 1
    },
    2099: {
      T: -1
    },
    2100: {
      T: 1
    },
    2101: {
      T: -1
    },
    2102: {},
    2103: {
      T: 1
    },
    2104: {
      T: -1
    },
    2105: {},
    2106: {
      T: 1
    },
    2107: {
      T: -1
    },
    2108: {},
    2109: {
      T: 1
    },
    2110: {
      T: -1
    },
    2111: {
      T: 1
    },
    2112: {
      T: -1
    },
    2113: {
      T: 1
    },
    2114: {
      T: -1
    },
    2115: {},
    2116: {},
    2117: {},
    2118: {
      T: 1
    },
    2119: {
      T: -1
    },
    2120: {},
    2121: {
      T: 1
    },
    2122: {
      T: -1
    },
    2123: {
      T: 1
    },
    2124: {
      T: -1
    },
    2125: {},
    2126: {
      T: 1
    },
    2127: {
      T: -1
    },
    2128: {},
    2129: {
      T: 1
    },
    2130: {
      T: -1
    },
    2131: {
      T: 1
    },
    2132: {
      T: -1
    },
    2133: {
      T: 1
    },
    2134: {},
    2135: {},
    2136: {},
    2137: {
      T: 1
    },
    2138: {
      T: -1
    },
    2139: {
      T: 1
    },
    2140: {
      T: -1
    },
    2141: {},
    3072: {},
    3073: {},
    4096: {
      T: 1
    },
    4097: {
      T: -1
    },
    5002: {
      T: 1
    },
    5003: {
      T: -1
    },
    5081: {
      T: 1
    },
    5082: {
      T: -1
    },
    5083: {},
    5084: {
      T: 1
    },
    5085: {
      T: -1
    },
    5086: {
      T: 1
    },
    5087: {
      T: -1
    },
    5088: {},
    5089: {},
    5090: {},
    5092: {
      T: 1
    },
    5093: {
      T: -1
    },
    5094: {},
    5095: {
      T: 1
    },
    5096: {
      T: -1
    },
    5097: {},
    5099: {},
    65535: {
      n: ""
    }
  }, XLSRecordEnum = {
    6: {
      f: parse_Formula
    },
    10: {
      f: parsenoop2
    },
    12: {
      f: parseuint16
    },
    13: {
      f: parseuint16
    },
    14: {
      f: parsebool
    },
    15: {
      f: parsebool
    },
    16: {
      f: parse_Xnum
    },
    17: {
      f: parsebool
    },
    18: {
      f: parsebool
    },
    19: {
      f: parseuint16
    },
    20: {
      f: parse_XLHeaderFooter
    },
    21: {
      f: parse_XLHeaderFooter
    },
    23: {
      f: parse_ExternSheet
    },
    24: {
      f: parse_Lbl
    },
    25: {
      f: parsebool
    },
    26: {},
    27: {},
    28: {
      f: parse_Note
    },
    29: {},
    34: {
      f: parsebool
    },
    35: {
      f: parse_ExternName
    },
    38: {
      f: parse_Xnum
    },
    39: {
      f: parse_Xnum
    },
    40: {
      f: parse_Xnum
    },
    41: {
      f: parse_Xnum
    },
    42: {
      f: parsebool
    },
    43: {
      f: parsebool
    },
    47: {
      f: parse_FilePass
    },
    49: {
      f: parse_Font
    },
    51: {
      f: parseuint16
    },
    60: {},
    61: {
      f: parse_Window1
    },
    64: {
      f: parsebool
    },
    65: {
      f: parse_Pane
    },
    66: {
      f: parseuint16
    },
    77: {},
    80: {},
    81: {},
    82: {},
    85: {
      f: parseuint16
    },
    89: {},
    90: {},
    91: {},
    92: {
      f: parse_WriteAccess
    },
    93: {
      f: parse_Obj
    },
    94: {},
    95: {
      f: parsebool
    },
    96: {},
    97: {},
    99: {
      f: parsebool
    },
    125: {
      f: parse_ColInfo
    },
    128: {
      f: parse_Guts
    },
    129: {
      f: parse_WsBool
    },
    130: {
      f: parseuint16
    },
    131: {
      f: parsebool
    },
    132: {
      f: parsebool
    },
    133: {
      f: parse_BoundSheet8
    },
    134: {},
    140: {
      f: parse_Country
    },
    141: {
      f: parseuint16
    },
    144: {},
    146: {
      f: parse_Palette
    },
    151: {},
    152: {},
    153: {},
    154: {},
    155: {},
    156: {
      f: parseuint16
    },
    157: {},
    158: {},
    160: {
      f: parse_Scl
    },
    161: {
      f: parse_Setup
    },
    174: {},
    175: {},
    176: {},
    177: {},
    178: {},
    180: {},
    181: {},
    182: {},
    184: {},
    185: {},
    189: {
      f: parse_MulRk
    },
    190: {
      f: parse_MulBlank
    },
    193: {
      f: parsenoop2
    },
    197: {},
    198: {},
    199: {},
    200: {},
    201: {},
    202: {
      f: parsebool
    },
    203: {},
    204: {},
    205: {},
    206: {},
    207: {},
    208: {},
    209: {},
    210: {},
    211: {},
    213: {},
    215: {},
    216: {},
    217: {},
    218: {
      f: parseuint16
    },
    220: {},
    221: {
      f: parsebool
    },
    222: {},
    224: {
      f: parse_XF
    },
    225: {
      f: parse_InterfaceHdr
    },
    226: {
      f: parsenoop2
    },
    227: {},
    229: {
      f: parse_MergeCells
    },
    233: {},
    235: {},
    236: {},
    237: {},
    239: {},
    240: {},
    241: {},
    242: {},
    244: {},
    245: {},
    246: {},
    247: {},
    248: {},
    249: {},
    251: {},
    252: {
      f: parse_SST
    },
    253: {
      f: parse_LabelSst
    },
    255: {
      f: parse_ExtSST
    },
    256: {},
    259: {},
    290: {},
    311: {},
    312: {},
    315: {},
    317: {
      f: parseuint16a
    },
    318: {},
    319: {},
    320: {},
    330: {},
    331: {},
    333: {},
    334: {},
    335: {},
    336: {},
    337: {},
    338: {},
    339: {},
    340: {},
    351: {},
    352: {
      f: parsebool
    },
    353: {
      f: parsenoop2
    },
    401: {},
    402: {},
    403: {},
    404: {},
    405: {},
    406: {},
    407: {},
    408: {},
    425: {},
    426: {},
    427: {},
    428: {},
    429: {},
    430: {
      f: parse_SupBook
    },
    431: {
      f: parsebool
    },
    432: {},
    433: {},
    434: {},
    437: {},
    438: {
      f: parse_TxO
    },
    439: {
      f: parsebool
    },
    440: {
      f: parse_HLink
    },
    441: {},
    442: {
      f: parse_XLUnicodeString
    },
    443: {},
    444: {
      f: parseuint16
    },
    445: {},
    446: {},
    448: {
      f: parsenoop2
    },
    449: {
      f: parse_RecalcId,
      r: 2
    },
    450: {
      f: parsenoop2
    },
    512: {
      f: parse_Dimensions
    },
    513: {
      f: parse_Blank
    },
    515: {
      f: parse_Number
    },
    516: {
      f: parse_Label
    },
    517: {
      f: parse_BoolErr
    },
    519: {
      f: parse_String
    },
    520: {
      f: parse_Row
    },
    523: {},
    545: {
      f: parse_Array
    },
    549: {
      f: parse_DefaultRowHeight
    },
    566: {},
    574: {
      f: parse_Window2
    },
    638: {
      f: parse_RK
    },
    659: {},
    1048: {},
    1054: {
      f: parse_Format
    },
    1084: {},
    1212: {
      f: parse_ShrFmla
    },
    2048: {
      f: parse_HLinkTooltip
    },
    2049: {},
    2050: {},
    2051: {},
    2052: {},
    2053: {},
    2054: {},
    2055: {},
    2056: {},
    2057: {
      f: parse_BOF
    },
    2058: {},
    2059: {},
    2060: {},
    2061: {},
    2062: {},
    2063: {},
    2064: {},
    2066: {},
    2067: {},
    2128: {},
    2129: {},
    2130: {},
    2131: {},
    2132: {},
    2133: {},
    2134: {},
    2135: {},
    2136: {},
    2137: {},
    2138: {},
    2146: {},
    2147: {
      r: 12
    },
    2148: {},
    2149: {},
    2150: {},
    2151: {
      f: parsenoop2
    },
    2152: {},
    2154: {},
    2155: {},
    2156: {},
    2161: {},
    2162: {},
    2164: {},
    2165: {},
    2166: {},
    2167: {},
    2168: {},
    2169: {},
    2170: {},
    2171: {},
    2172: {
      f: parse_XFCRC,
      r: 12
    },
    2173: {
      f: parse_XFExt,
      r: 12
    },
    2174: {},
    2175: {},
    2180: {},
    2181: {},
    2182: {},
    2183: {},
    2184: {},
    2185: {},
    2186: {},
    2187: {},
    2188: {
      f: parsebool,
      r: 12
    },
    2189: {},
    2190: {
      r: 12
    },
    2191: {},
    2192: {},
    2194: {},
    2195: {},
    2196: {
      f: parse_NameCmt,
      r: 12
    },
    2197: {},
    2198: {
      f: parse_Theme,
      r: 12
    },
    2199: {},
    2200: {},
    2201: {},
    2202: {
      f: parse_MTRSettings,
      r: 12
    },
    2203: {
      f: parsenoop2
    },
    2204: {},
    2205: {},
    2206: {},
    2207: {},
    2211: {
      f: parse_ForceFullCalculation
    },
    2212: {},
    2213: {},
    2214: {},
    2215: {},
    4097: {},
    4098: {},
    4099: {},
    4102: {},
    4103: {},
    4105: {},
    4106: {},
    4107: {},
    4108: {},
    4109: {},
    4116: {},
    4117: {},
    4118: {},
    4119: {},
    4120: {},
    4121: {},
    4122: {},
    4123: {},
    4124: {},
    4125: {},
    4126: {},
    4127: {},
    4128: {},
    4129: {},
    4130: {},
    4132: {},
    4133: {},
    4134: {
      f: parseuint16
    },
    4135: {},
    4146: {},
    4147: {},
    4148: {},
    4149: {},
    4154: {},
    4156: {},
    4157: {},
    4158: {},
    4159: {},
    4160: {},
    4161: {},
    4163: {},
    4164: {
      f: parse_ShtProps
    },
    4165: {},
    4166: {},
    4168: {},
    4170: {},
    4171: {},
    4174: {},
    4175: {},
    4176: {},
    4177: {},
    4187: {},
    4188: {
      f: parse_ClrtClient
    },
    4189: {},
    4191: {},
    4192: {},
    4193: {},
    4194: {},
    4195: {},
    4196: {},
    4197: {},
    4198: {},
    4199: {},
    4200: {},
    0: {
      f: parse_Dimensions
    },
    1: {},
    2: {
      f: parse_BIFF2INT
    },
    3: {
      f: parse_BIFF2NUM
    },
    4: {
      f: parse_BIFF2STR
    },
    5: {
      f: parse_BoolErr
    },
    7: {
      f: parse_BIFF2STRING
    },
    8: {},
    9: {
      f: parse_BOF
    },
    11: {},
    22: {
      f: parseuint16
    },
    30: {
      f: parse_BIFF2Format
    },
    31: {},
    32: {},
    33: {
      f: parse_Array
    },
    36: {},
    37: {
      f: parse_DefaultRowHeight
    },
    50: {
      f: parse_BIFF2FONTXTRA
    },
    62: {},
    52: {},
    67: {},
    68: {
      f: parseuint16
    },
    69: {},
    86: {},
    126: {},
    127: {
      f: parse_ImData
    },
    135: {},
    136: {},
    137: {},
    145: {},
    148: {},
    149: {},
    150: {},
    169: {},
    171: {},
    188: {},
    191: {},
    192: {},
    194: {},
    195: {},
    214: {
      f: parse_RString
    },
    223: {},
    234: {},
    354: {},
    421: {},
    518: {
      f: parse_Formula
    },
    521: {
      f: parse_BOF
    },
    536: {
      f: parse_Lbl
    },
    547: {
      f: parse_ExternName
    },
    561: {},
    579: {},
    1030: {
      f: parse_Formula
    },
    1033: {
      f: parse_BOF
    },
    1091: {},
    2157: {},
    2163: {},
    2177: {},
    2240: {},
    2241: {},
    2242: {},
    2243: {},
    2244: {},
    2245: {},
    2246: {},
    2247: {},
    2248: {},
    2249: {},
    2250: {},
    2251: {},
    2262: {
      r: 12
    },
    29282: {}
  };
  function write_biff_rec(i, u, d, f) {
    var p = u;
    if (!isNaN(p)) {
      var m = f || (d || []).length || 0, h = i.next(4);
      h.write_shift(2, p), h.write_shift(2, m), m > 0 && is_buf(d) && i.push(d);
    }
  }
  function write_biff_continue(i, u, d, f) {
    var p = (d || []).length || 0;
    if (p <= 8224) return write_biff_rec(i, u, d, p);
    var m = u;
    if (!isNaN(m)) {
      for (var h = d.parts || [], g = 0, v = 0, A = 0; A + (h[g] || 8224) <= 8224; ) A += h[g] || 8224, g++;
      var b = i.next(4);
      for (b.write_shift(2, m), b.write_shift(2, A), i.push(d.slice(v, v + A)), v += A; v < p; ) {
        for (b = i.next(4), b.write_shift(2, 60), A = 0; A + (h[g] || 8224) <= 8224; ) A += h[g] || 8224, g++;
        b.write_shift(2, A), i.push(d.slice(v, v + A)), v += A;
      }
    }
  }
  function write_BIFF2Cell(i, u, d) {
    return i || (i = new_buf(7)), i.write_shift(2, u), i.write_shift(2, d), i.write_shift(2, 0), i.write_shift(1, 0), i;
  }
  function write_BIFF2BERR(i, u, d, f) {
    var p = new_buf(9);
    return write_BIFF2Cell(p, i, u), write_Bes(d, f || "b", p), p;
  }
  function write_BIFF2LABEL(i, u, d) {
    var f = new_buf(8 + 2 * d.length);
    return write_BIFF2Cell(f, i, u), f.write_shift(1, d.length), f.write_shift(d.length, d, "sbcs"), f.l < f.length ? f.slice(0, f.l) : f;
  }
  function write_ws_biff2_cell(i, u, d, f) {
    if (u.v != null) switch (u.t) {
      case "d":
      case "n":
        var p = u.t == "d" ? datenum(parseDate(u.v)) : u.v;
        p == (p | 0) && p >= 0 && p < 65536 ? write_biff_rec(i, 2, write_BIFF2INT(d, f, p)) : write_biff_rec(i, 3, write_BIFF2NUM(d, f, p));
        return;
      case "b":
      case "e":
        write_biff_rec(i, 5, write_BIFF2BERR(d, f, u.v, u.t));
        return;
      case "s":
      case "str":
        write_biff_rec(i, 4, write_BIFF2LABEL(d, f, (u.v || "").slice(0, 255)));
        return;
    }
    write_biff_rec(i, 1, write_BIFF2Cell(null, d, f));
  }
  function write_ws_biff2(i, u, d, f) {
    var p = Array.isArray(u), m = safe_decode_range(u["!ref"] || "A1"), h, g = "", v = [];
    if (m.e.c > 255 || m.e.r > 16383) {
      if (f.WTF) throw new Error("Range " + (u["!ref"] || "A1") + " exceeds format limit A1:IV16384");
      m.e.c = Math.min(m.e.c, 255), m.e.r = Math.min(m.e.c, 16383), h = encode_range(m);
    }
    for (var A = m.s.r; A <= m.e.r; ++A) {
      g = encode_row(A);
      for (var b = m.s.c; b <= m.e.c; ++b) {
        A === m.s.r && (v[b] = encode_col(b)), h = v[b] + g;
        var E = p ? (u[A] || [])[b] : u[h];
        E && write_ws_biff2_cell(i, E, A, b);
      }
    }
  }
  function write_biff2_buf(i, u) {
    for (var d = u || {}, f = buf_array(), p = 0, m = 0; m < i.SheetNames.length; ++m) i.SheetNames[m] == d.sheet && (p = m);
    if (p == 0 && d.sheet && i.SheetNames[0] != d.sheet) throw new Error("Sheet not found: " + d.sheet);
    return write_biff_rec(f, d.biff == 4 ? 1033 : d.biff == 3 ? 521 : 9, write_BOF(i, 16, d)), write_ws_biff2(f, i.Sheets[i.SheetNames[p]], p, d), write_biff_rec(f, 10), f.end();
  }
  function write_FONTS_biff8(i, u, d) {
    write_biff_rec(i, 49, write_Font({
      sz: 12,
      name: "Arial"
    }, d));
  }
  function write_FMTS_biff8(i, u, d) {
    u && [
      [
        5,
        8
      ],
      [
        23,
        26
      ],
      [
        41,
        44
      ],
      [
        50,
        392
      ]
    ].forEach(function(f) {
      for (var p = f[0]; p <= f[1]; ++p) u[p] != null && write_biff_rec(i, 1054, write_Format(p, u[p], d));
    });
  }
  function write_FEAT(i, u) {
    var d = new_buf(19);
    d.write_shift(4, 2151), d.write_shift(4, 0), d.write_shift(4, 0), d.write_shift(2, 3), d.write_shift(1, 1), d.write_shift(4, 0), write_biff_rec(i, 2151, d), d = new_buf(39), d.write_shift(4, 2152), d.write_shift(4, 0), d.write_shift(4, 0), d.write_shift(2, 3), d.write_shift(1, 0), d.write_shift(4, 0), d.write_shift(2, 1), d.write_shift(4, 4), d.write_shift(2, 0), write_Ref8U(safe_decode_range(u["!ref"] || "A1"), d), d.write_shift(4, 4), write_biff_rec(i, 2152, d);
  }
  function write_CELLXFS_biff8(i, u) {
    for (var d = 0; d < 16; ++d) write_biff_rec(i, 224, write_XF({
      numFmtId: 0,
      style: true
    }, 0, u));
    u.cellXfs.forEach(function(f) {
      write_biff_rec(i, 224, write_XF(f, 0, u));
    });
  }
  function write_ws_biff8_hlinks(i, u) {
    for (var d = 0; d < u["!links"].length; ++d) {
      var f = u["!links"][d];
      write_biff_rec(i, 440, write_HLink(f)), f[1].Tooltip && write_biff_rec(i, 2048, write_HLinkTooltip(f));
    }
    delete u["!links"];
  }
  function write_ws_cols_biff8(i, u) {
    if (u) {
      var d = 0;
      u.forEach(function(f, p) {
        ++d <= 256 && f && write_biff_rec(i, 125, write_ColInfo(col_obj_w(p, f), p));
      });
    }
  }
  function write_ws_biff8_cell(i, u, d, f, p) {
    var m = 16 + get_cell_style(p.cellXfs, u, p);
    if (u.v == null && !u.bf) {
      write_biff_rec(i, 513, write_XLSCell(d, f, m));
      return;
    }
    if (u.bf) write_biff_rec(i, 6, write_Formula(u, d, f, p, m));
    else switch (u.t) {
      case "d":
      case "n":
        var h = u.t == "d" ? datenum(parseDate(u.v)) : u.v;
        write_biff_rec(i, 515, write_Number(d, f, h, m));
        break;
      case "b":
      case "e":
        write_biff_rec(i, 517, write_BoolErr(d, f, u.v, m, p, u.t));
        break;
      case "s":
      case "str":
        if (p.bookSST) {
          var g = get_sst_id(p.Strings, u.v, p.revStrings);
          write_biff_rec(i, 253, write_LabelSst(d, f, g, m));
        } else write_biff_rec(i, 516, write_Label(d, f, (u.v || "").slice(0, 255), m, p));
        break;
      default:
        write_biff_rec(i, 513, write_XLSCell(d, f, m));
    }
  }
  function write_ws_biff8(i, u, d) {
    var f = buf_array(), p = d.SheetNames[i], m = d.Sheets[p] || {}, h = (d || {}).Workbook || {}, g = (h.Sheets || [])[i] || {}, v = Array.isArray(m), A = u.biff == 8, b, E = "", j = [], w = safe_decode_range(m["!ref"] || "A1"), S = A ? 65536 : 16384;
    if (w.e.c > 255 || w.e.r >= S) {
      if (u.WTF) throw new Error("Range " + (m["!ref"] || "A1") + " exceeds format limit A1:IV16384");
      w.e.c = Math.min(w.e.c, 255), w.e.r = Math.min(w.e.c, S - 1);
    }
    write_biff_rec(f, 2057, write_BOF(d, 16, u)), write_biff_rec(f, 13, writeuint16(1)), write_biff_rec(f, 12, writeuint16(100)), write_biff_rec(f, 15, writebool(true)), write_biff_rec(f, 17, writebool(false)), write_biff_rec(f, 16, write_Xnum(1e-3)), write_biff_rec(f, 95, writebool(true)), write_biff_rec(f, 42, writebool(false)), write_biff_rec(f, 43, writebool(false)), write_biff_rec(f, 130, writeuint16(1)), write_biff_rec(f, 128, write_Guts()), write_biff_rec(f, 131, writebool(false)), write_biff_rec(f, 132, writebool(false)), A && write_ws_cols_biff8(f, m["!cols"]), write_biff_rec(f, 512, write_Dimensions(w, u)), A && (m["!links"] = []);
    for (var C = w.s.r; C <= w.e.r; ++C) {
      E = encode_row(C);
      for (var _ = w.s.c; _ <= w.e.c; ++_) {
        C === w.s.r && (j[_] = encode_col(_)), b = j[_] + E;
        var R = v ? (m[C] || [])[_] : m[b];
        R && (write_ws_biff8_cell(f, R, C, _, u), A && R.l && m["!links"].push([
          b,
          R.l
        ]));
      }
    }
    var D = g.CodeName || g.name || p;
    return A && write_biff_rec(f, 574, write_Window2((h.Views || [])[0])), A && (m["!merges"] || []).length && write_biff_rec(f, 229, write_MergeCells(m["!merges"])), A && write_ws_biff8_hlinks(f, m), write_biff_rec(f, 442, write_XLUnicodeString(D)), A && write_FEAT(f, m), write_biff_rec(f, 10), f.end();
  }
  function write_biff8_global(i, u, d) {
    var f = buf_array(), p = (i || {}).Workbook || {}, m = p.Sheets || [], h = p.WBProps || {}, g = d.biff == 8, v = d.biff == 5;
    if (write_biff_rec(f, 2057, write_BOF(i, 5, d)), d.bookType == "xla" && write_biff_rec(f, 135), write_biff_rec(f, 225, g ? writeuint16(1200) : null), write_biff_rec(f, 193, writezeroes(2)), v && write_biff_rec(f, 191), v && write_biff_rec(f, 192), write_biff_rec(f, 226), write_biff_rec(f, 92, write_WriteAccess("SheetJS", d)), write_biff_rec(f, 66, writeuint16(g ? 1200 : 1252)), g && write_biff_rec(f, 353, writeuint16(0)), g && write_biff_rec(f, 448), write_biff_rec(f, 317, write_RRTabId(i.SheetNames.length)), g && i.vbaraw && write_biff_rec(f, 211), g && i.vbaraw) {
      var A = h.CodeName || "ThisWorkbook";
      write_biff_rec(f, 442, write_XLUnicodeString(A));
    }
    write_biff_rec(f, 156, writeuint16(17)), write_biff_rec(f, 25, writebool(false)), write_biff_rec(f, 18, writebool(false)), write_biff_rec(f, 19, writeuint16(0)), g && write_biff_rec(f, 431, writebool(false)), g && write_biff_rec(f, 444, writeuint16(0)), write_biff_rec(f, 61, write_Window1()), write_biff_rec(f, 64, writebool(false)), write_biff_rec(f, 141, writeuint16(0)), write_biff_rec(f, 34, writebool(safe1904(i) == "true")), write_biff_rec(f, 14, writebool(true)), g && write_biff_rec(f, 439, writebool(false)), write_biff_rec(f, 218, writeuint16(0)), write_FONTS_biff8(f, i, d), write_FMTS_biff8(f, i.SSF, d), write_CELLXFS_biff8(f, d), g && write_biff_rec(f, 352, writebool(false));
    var b = f.end(), E = buf_array();
    g && write_biff_rec(E, 140, write_Country()), g && d.Strings && write_biff_continue(E, 252, write_SST(d.Strings)), write_biff_rec(E, 10);
    var j = E.end(), w = buf_array(), S = 0, C = 0;
    for (C = 0; C < i.SheetNames.length; ++C) S += (g ? 12 : 11) + (g ? 2 : 1) * i.SheetNames[C].length;
    var _ = b.length + S + j.length;
    for (C = 0; C < i.SheetNames.length; ++C) {
      var R = m[C] || {};
      write_biff_rec(w, 133, write_BoundSheet8({
        pos: _,
        hs: R.Hidden || 0,
        dt: 0,
        name: i.SheetNames[C]
      }, d)), _ += u[C].length;
    }
    var D = w.end();
    if (S != D.length) throw new Error("BS8 " + S + " != " + D.length);
    var T = [];
    return b.length && T.push(b), D.length && T.push(D), j.length && T.push(j), bconcat(T);
  }
  function write_biff8_buf(i, u) {
    var d = u || {}, f = [];
    i && !i.SSF && (i.SSF = dup(table_fmt)), i && i.SSF && (make_ssf(), SSF_load_table(i.SSF), d.revssf = evert_num(i.SSF), d.revssf[i.SSF[65535]] = 0, d.ssf = i.SSF), d.Strings = [], d.Strings.Count = 0, d.Strings.Unique = 0, fix_write_opts(d), d.cellXfs = [], get_cell_style(d.cellXfs, {}, {
      revssf: {
        General: 0
      }
    }), i.Props || (i.Props = {});
    for (var p = 0; p < i.SheetNames.length; ++p) f[f.length] = write_ws_biff8(p, d, i);
    return f.unshift(write_biff8_global(i, f, d)), bconcat(f);
  }
  function write_biff_buf(i, u) {
    for (var d = 0; d <= i.SheetNames.length; ++d) {
      var f = i.Sheets[i.SheetNames[d]];
      if (!(!f || !f["!ref"])) {
        var p = decode_range(f["!ref"]);
        p.e.c > 255 && typeof console < "u" && console.error && console.error("Worksheet '" + i.SheetNames[d] + "' extends beyond column IV (255).  Data may be lost.");
      }
    }
    var m = u || {};
    switch (m.biff || 2) {
      case 8:
      case 5:
        return write_biff8_buf(i, u);
      case 4:
      case 3:
      case 2:
        return write_biff2_buf(i, u);
    }
    throw new Error("invalid type " + m.bookType + " for BIFF");
  }
  function html_to_sheet(i, u) {
    var d = u || {}, f = d.dense ? [] : {};
    i = i.replace(/<!--.*?-->/g, "");
    var p = i.match(/<table/i);
    if (!p) throw new Error("Invalid HTML: could not find <table>");
    var m = i.match(/<\/table/i), h = p.index, g = m && m.index || i.length, v = split_regex(i.slice(h, g), /(:?<tr[^>]*>)/i, "<tr>"), A = -1, b = 0, E = 0, j = 0, w = {
      s: {
        r: 1e7,
        c: 1e7
      },
      e: {
        r: 0,
        c: 0
      }
    }, S = [];
    for (h = 0; h < v.length; ++h) {
      var C = v[h].trim(), _ = C.slice(0, 3).toLowerCase();
      if (_ == "<tr") {
        if (++A, d.sheetRows && d.sheetRows <= A) {
          --A;
          break;
        }
        b = 0;
        continue;
      }
      if (!(_ != "<td" && _ != "<th")) {
        var R = C.split(/<\/t[dh]>/i);
        for (g = 0; g < R.length; ++g) {
          var D = R[g].trim();
          if (D.match(/<t[dh]/i)) {
            for (var T = D, O = 0; T.charAt(0) == "<" && (O = T.indexOf(">")) > -1; ) T = T.slice(O + 1);
            for (var M = 0; M < S.length; ++M) {
              var H = S[M];
              H.s.c == b && H.s.r < A && A <= H.e.r && (b = H.e.c + 1, M = -1);
            }
            var Y = parsexmltag(D.slice(0, D.indexOf(">")));
            j = Y.colspan ? +Y.colspan : 1, ((E = +Y.rowspan) > 1 || j > 1) && S.push({
              s: {
                r: A,
                c: b
              },
              e: {
                r: A + (E || 1) - 1,
                c: b + j - 1
              }
            });
            var ee = Y.t || Y["data-t"] || "";
            if (!T.length) {
              b += j;
              continue;
            }
            if (T = htmldecode(T), w.s.r > A && (w.s.r = A), w.e.r < A && (w.e.r = A), w.s.c > b && (w.s.c = b), w.e.c < b && (w.e.c = b), !T.length) {
              b += j;
              continue;
            }
            var ne = {
              t: "s",
              v: T
            };
            d.raw || !T.trim().length || ee == "s" || (T === "TRUE" ? ne = {
              t: "b",
              v: true
            } : T === "FALSE" ? ne = {
              t: "b",
              v: false
            } : isNaN(fuzzynum(T)) ? isNaN(fuzzydate(T).getDate()) || (ne = {
              t: "d",
              v: parseDate(T)
            }, d.cellDates || (ne = {
              t: "n",
              v: datenum(ne.v)
            }), ne.z = d.dateNF || table_fmt[14]) : ne = {
              t: "n",
              v: fuzzynum(T)
            }), d.dense ? (f[A] || (f[A] = []), f[A][b] = ne) : f[encode_cell({
              r: A,
              c: b
            })] = ne, b += j;
          }
        }
      }
    }
    return f["!ref"] = encode_range(w), S.length && (f["!merges"] = S), f;
  }
  function make_html_row(i, u, d, f) {
    for (var p = i["!merges"] || [], m = [], h = u.s.c; h <= u.e.c; ++h) {
      for (var g = 0, v = 0, A = 0; A < p.length; ++A) if (!(p[A].s.r > d || p[A].s.c > h) && !(p[A].e.r < d || p[A].e.c < h)) {
        if (p[A].s.r < d || p[A].s.c < h) {
          g = -1;
          break;
        }
        g = p[A].e.r - p[A].s.r + 1, v = p[A].e.c - p[A].s.c + 1;
        break;
      }
      if (!(g < 0)) {
        var b = encode_cell({
          r: d,
          c: h
        }), E = f.dense ? (i[d] || [])[h] : i[b], j = E && E.v != null && (E.h || escapehtml(E.w || (format_cell(E), E.w) || "")) || "", w = {};
        g > 1 && (w.rowspan = g), v > 1 && (w.colspan = v), f.editable ? j = '<span contenteditable="true">' + j + "</span>" : E && (w["data-t"] = E && E.t || "z", E.v != null && (w["data-v"] = E.v), E.z != null && (w["data-z"] = E.z), E.l && (E.l.Target || "#").charAt(0) != "#" && (j = '<a href="' + E.l.Target + '">' + j + "</a>")), w.id = (f.id || "sjs") + "-" + b, m.push(writextag("td", j, w));
      }
    }
    var S = "<tr>";
    return S + m.join("") + "</tr>";
  }
  var HTML_BEGIN = '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>', HTML_END = "</body></html>";
  function html_to_workbook(i, u) {
    var d = i.match(/<table[\s\S]*?>[\s\S]*?<\/table>/gi);
    if (!d || d.length == 0) throw new Error("Invalid HTML: could not find <table>");
    if (d.length == 1) return sheet_to_workbook(html_to_sheet(d[0], u), u);
    var f = book_new();
    return d.forEach(function(p, m) {
      book_append_sheet(f, html_to_sheet(p, u), "Sheet" + (m + 1));
    }), f;
  }
  function make_html_preamble(i, u, d) {
    var f = [];
    return f.join("") + "<table" + (d && d.id ? ' id="' + d.id + '"' : "") + ">";
  }
  function sheet_to_html(i, u) {
    var d = u || {}, f = d.header != null ? d.header : HTML_BEGIN, p = d.footer != null ? d.footer : HTML_END, m = [
      f
    ], h = decode_range(i["!ref"]);
    d.dense = Array.isArray(i), m.push(make_html_preamble(i, h, d));
    for (var g = h.s.r; g <= h.e.r; ++g) m.push(make_html_row(i, h, g, d));
    return m.push("</table>" + p), m.join("");
  }
  function sheet_add_dom(i, u, d) {
    var f = d || {}, p = 0, m = 0;
    if (f.origin != null) if (typeof f.origin == "number") p = f.origin;
    else {
      var h = typeof f.origin == "string" ? decode_cell(f.origin) : f.origin;
      p = h.r, m = h.c;
    }
    var g = u.getElementsByTagName("tr"), v = Math.min(f.sheetRows || 1e7, g.length), A = {
      s: {
        r: 0,
        c: 0
      },
      e: {
        r: p,
        c: m
      }
    };
    if (i["!ref"]) {
      var b = decode_range(i["!ref"]);
      A.s.r = Math.min(A.s.r, b.s.r), A.s.c = Math.min(A.s.c, b.s.c), A.e.r = Math.max(A.e.r, b.e.r), A.e.c = Math.max(A.e.c, b.e.c), p == -1 && (A.e.r = p = b.e.r + 1);
    }
    var E = [], j = 0, w = i["!rows"] || (i["!rows"] = []), S = 0, C = 0, _ = 0, R = 0, D = 0, T = 0;
    for (i["!cols"] || (i["!cols"] = []); S < g.length && C < v; ++S) {
      var O = g[S];
      if (is_dom_element_hidden(O)) {
        if (f.display) continue;
        w[C] = {
          hidden: true
        };
      }
      var M = O.children;
      for (_ = R = 0; _ < M.length; ++_) {
        var H = M[_];
        if (!(f.display && is_dom_element_hidden(H))) {
          var Y = H.hasAttribute("data-v") ? H.getAttribute("data-v") : H.hasAttribute("v") ? H.getAttribute("v") : htmldecode(H.innerHTML), ee = H.getAttribute("data-z") || H.getAttribute("z");
          for (j = 0; j < E.length; ++j) {
            var ne = E[j];
            ne.s.c == R + m && ne.s.r < C + p && C + p <= ne.e.r && (R = ne.e.c + 1 - m, j = -1);
          }
          T = +H.getAttribute("colspan") || 1, ((D = +H.getAttribute("rowspan") || 1) > 1 || T > 1) && E.push({
            s: {
              r: C + p,
              c: R + m
            },
            e: {
              r: C + p + (D || 1) - 1,
              c: R + m + (T || 1) - 1
            }
          });
          var ie = {
            t: "s",
            v: Y
          }, se = H.getAttribute("data-t") || H.getAttribute("t") || "";
          Y != null && (Y.length == 0 ? ie.t = se || "z" : f.raw || Y.trim().length == 0 || se == "s" || (Y === "TRUE" ? ie = {
            t: "b",
            v: true
          } : Y === "FALSE" ? ie = {
            t: "b",
            v: false
          } : isNaN(fuzzynum(Y)) ? isNaN(fuzzydate(Y).getDate()) || (ie = {
            t: "d",
            v: parseDate(Y)
          }, f.cellDates || (ie = {
            t: "n",
            v: datenum(ie.v)
          }), ie.z = f.dateNF || table_fmt[14]) : ie = {
            t: "n",
            v: fuzzynum(Y)
          })), ie.z === void 0 && ee != null && (ie.z = ee);
          var fe = "", de = H.getElementsByTagName("A");
          if (de && de.length) for (var he = 0; he < de.length && !(de[he].hasAttribute("href") && (fe = de[he].getAttribute("href"), fe.charAt(0) != "#")); ++he) ;
          fe && fe.charAt(0) != "#" && (ie.l = {
            Target: fe
          }), f.dense ? (i[C + p] || (i[C + p] = []), i[C + p][R + m] = ie) : i[encode_cell({
            c: R + m,
            r: C + p
          })] = ie, A.e.c < R + m && (A.e.c = R + m), R += T;
        }
      }
      ++C;
    }
    return E.length && (i["!merges"] = (i["!merges"] || []).concat(E)), A.e.r = Math.max(A.e.r, C - 1 + p), i["!ref"] = encode_range(A), C >= v && (i["!fullref"] = encode_range((A.e.r = g.length - S + C - 1 + p, A))), i;
  }
  function parse_dom_table(i, u) {
    var d = u || {}, f = d.dense ? [] : {};
    return sheet_add_dom(f, i, u);
  }
  function table_to_book(i, u) {
    return sheet_to_workbook(parse_dom_table(i, u), u);
  }
  function is_dom_element_hidden(i) {
    var u = "", d = get_get_computed_style_function(i);
    return d && (u = d(i).getPropertyValue("display")), u || (u = i.style && i.style.display), u === "none";
  }
  function get_get_computed_style_function(i) {
    return i.ownerDocument.defaultView && typeof i.ownerDocument.defaultView.getComputedStyle == "function" ? i.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
  }
  function parse_text_p(i) {
    var u = i.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\/>/g, " ").replace(/<text:s text:c="(\d+)"\/>/g, function(f, p) {
      return Array(parseInt(p, 10) + 1).join(" ");
    }).replace(/<text:tab[^>]*\/>/g, "	").replace(/<text:line-break\/>/g, `
`), d = unescapexml(u.replace(/<[^>]*>/g, ""));
    return [
      d
    ];
  }
  var number_formats_ods = {
    day: [
      "d",
      "dd"
    ],
    month: [
      "m",
      "mm"
    ],
    year: [
      "y",
      "yy"
    ],
    hours: [
      "h",
      "hh"
    ],
    minutes: [
      "m",
      "mm"
    ],
    seconds: [
      "s",
      "ss"
    ],
    "am-pm": [
      "A/P",
      "AM/PM"
    ],
    "day-of-week": [
      "ddd",
      "dddd"
    ],
    era: [
      "e",
      "ee"
    ],
    quarter: [
      "\\Qm",
      'm\\"th quarter"'
    ]
  };
  function parse_content_xml(i, u) {
    var d = u || {}, f = xlml_normalize(i), p = [], m, h, g = {
      name: ""
    }, v = "", A = 0, b, E, j = {}, w = [], S = d.dense ? [] : {}, C, _, R = {
      value: ""
    }, D = "", T = 0, O = [], M = -1, H = -1, Y = {
      s: {
        r: 1e6,
        c: 1e7
      },
      e: {
        r: 0,
        c: 0
      }
    }, ee = 0, ne = {}, ie = [], se = {}, fe = 0, de = 0, he = [], Ae = 1, ce = 1, oe = [], pe = {
      Names: []
    }, ue = {}, le = [
      "",
      ""
    ], ve = [], ge = {}, be = "", Ee = 0, _e = false, xe = false, Se = 0;
    for (xlmlregex.lastIndex = 0, f = f.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, ""); C = xlmlregex.exec(f); ) switch (C[3] = C[3].replace(/_.*$/, "")) {
      case "table":
      case "\u5DE5\u4F5C\u8868":
        C[1] === "/" ? (Y.e.c >= Y.s.c && Y.e.r >= Y.s.r ? S["!ref"] = encode_range(Y) : S["!ref"] = "A1:A1", d.sheetRows > 0 && d.sheetRows <= Y.e.r && (S["!fullref"] = S["!ref"], Y.e.r = d.sheetRows - 1, S["!ref"] = encode_range(Y)), ie.length && (S["!merges"] = ie), he.length && (S["!rows"] = he), b.name = b.\u540D\u79F0 || b.name, typeof JSON < "u" && JSON.stringify(b), w.push(b.name), j[b.name] = S, xe = false) : C[0].charAt(C[0].length - 2) !== "/" && (b = parsexmltag(C[0], false), M = H = -1, Y.s.r = Y.s.c = 1e7, Y.e.r = Y.e.c = 0, S = d.dense ? [] : {}, ie = [], he = [], xe = true);
        break;
      case "table-row-group":
        C[1] === "/" ? --ee : ++ee;
        break;
      case "table-row":
      case "\u884C":
        if (C[1] === "/") {
          M += Ae, Ae = 1;
          break;
        }
        if (E = parsexmltag(C[0], false), E.\u884C\u53F7 ? M = E.\u884C\u53F7 - 1 : M == -1 && (M = 0), Ae = +E["number-rows-repeated"] || 1, Ae < 10) for (Se = 0; Se < Ae; ++Se) ee > 0 && (he[M + Se] = {
          level: ee
        });
        H = -1;
        break;
      case "covered-table-cell":
        C[1] !== "/" && ++H, d.sheetStubs && (d.dense ? (S[M] || (S[M] = []), S[M][H] = {
          t: "z"
        }) : S[encode_cell({
          r: M,
          c: H
        })] = {
          t: "z"
        }), D = "", O = [];
        break;
      case "table-cell":
      case "\u6570\u636E":
        if (C[0].charAt(C[0].length - 2) === "/") ++H, R = parsexmltag(C[0], false), ce = parseInt(R["number-columns-repeated"] || "1", 10), _ = {
          t: "z",
          v: null
        }, R.formula && d.cellFormula != false && (_.f = ods_to_csf_formula(unescapexml(R.formula))), (R.\u6570\u636E\u7C7B\u578B || R["value-type"]) == "string" && (_.t = "s", _.v = unescapexml(R["string-value"] || ""), d.dense ? (S[M] || (S[M] = []), S[M][H] = _) : S[encode_cell({
          r: M,
          c: H
        })] = _), H += ce - 1;
        else if (C[1] !== "/") {
          ++H, D = "", T = 0, O = [], ce = 1;
          var je = Ae ? M + Ae - 1 : M;
          if (H > Y.e.c && (Y.e.c = H), H < Y.s.c && (Y.s.c = H), M < Y.s.r && (Y.s.r = M), je > Y.e.r && (Y.e.r = je), R = parsexmltag(C[0], false), ve = [], ge = {}, _ = {
            t: R.\u6570\u636E\u7C7B\u578B || R["value-type"],
            v: null
          }, d.cellFormula) if (R.formula && (R.formula = unescapexml(R.formula)), R["number-matrix-columns-spanned"] && R["number-matrix-rows-spanned"] && (fe = parseInt(R["number-matrix-rows-spanned"], 10) || 0, de = parseInt(R["number-matrix-columns-spanned"], 10) || 0, se = {
            s: {
              r: M,
              c: H
            },
            e: {
              r: M + fe - 1,
              c: H + de - 1
            }
          }, _.F = encode_range(se), oe.push([
            se,
            _.F
          ])), R.formula) _.f = ods_to_csf_formula(R.formula);
          else for (Se = 0; Se < oe.length; ++Se) M >= oe[Se][0].s.r && M <= oe[Se][0].e.r && H >= oe[Se][0].s.c && H <= oe[Se][0].e.c && (_.F = oe[Se][1]);
          switch ((R["number-columns-spanned"] || R["number-rows-spanned"]) && (fe = parseInt(R["number-rows-spanned"], 10) || 0, de = parseInt(R["number-columns-spanned"], 10) || 0, se = {
            s: {
              r: M,
              c: H
            },
            e: {
              r: M + fe - 1,
              c: H + de - 1
            }
          }, ie.push(se)), R["number-columns-repeated"] && (ce = parseInt(R["number-columns-repeated"], 10)), _.t) {
            case "boolean":
              _.t = "b", _.v = parsexmlbool(R["boolean-value"]);
              break;
            case "float":
              _.t = "n", _.v = parseFloat(R.value);
              break;
            case "percentage":
              _.t = "n", _.v = parseFloat(R.value);
              break;
            case "currency":
              _.t = "n", _.v = parseFloat(R.value);
              break;
            case "date":
              _.t = "d", _.v = parseDate(R["date-value"]), d.cellDates || (_.t = "n", _.v = datenum(_.v)), _.z = "m/d/yy";
              break;
            case "time":
              _.t = "n", _.v = parse_isodur(R["time-value"]) / 86400, d.cellDates && (_.t = "d", _.v = numdate(_.v)), _.z = "HH:MM:SS";
              break;
            case "number":
              _.t = "n", _.v = parseFloat(R.\u6570\u636E\u6570\u503C);
              break;
            default:
              if (_.t === "string" || _.t === "text" || !_.t) _.t = "s", R["string-value"] != null && (D = unescapexml(R["string-value"]), O = []);
              else throw new Error("Unsupported value type " + _.t);
          }
        } else {
          if (_e = false, _.t === "s" && (_.v = D || "", O.length && (_.R = O), _e = T == 0), ue.Target && (_.l = ue), ve.length > 0 && (_.c = ve, ve = []), D && d.cellText !== false && (_.w = D), _e && (_.t = "z", delete _.v), (!_e || d.sheetStubs) && !(d.sheetRows && d.sheetRows <= M)) for (var Te = 0; Te < Ae; ++Te) {
            if (ce = parseInt(R["number-columns-repeated"] || "1", 10), d.dense) for (S[M + Te] || (S[M + Te] = []), S[M + Te][H] = Te == 0 ? _ : dup(_); --ce > 0; ) S[M + Te][H + ce] = dup(_);
            else for (S[encode_cell({
              r: M + Te,
              c: H
            })] = _; --ce > 0; ) S[encode_cell({
              r: M + Te,
              c: H + ce
            })] = dup(_);
            Y.e.c <= H && (Y.e.c = H);
          }
          ce = parseInt(R["number-columns-repeated"] || "1", 10), H += ce - 1, ce = 0, _ = {}, D = "", O = [];
        }
        ue = {};
        break;
      case "document":
      case "document-content":
      case "\u7535\u5B50\u8868\u683C\u6587\u6863":
      case "spreadsheet":
      case "\u4E3B\u4F53":
      case "scripts":
      case "styles":
      case "font-face-decls":
      case "master-styles":
        if (C[1] === "/") {
          if ((m = p.pop())[0] !== C[3]) throw "Bad state: " + m;
        } else C[0].charAt(C[0].length - 2) !== "/" && p.push([
          C[3],
          true
        ]);
        break;
      case "annotation":
        if (C[1] === "/") {
          if ((m = p.pop())[0] !== C[3]) throw "Bad state: " + m;
          ge.t = D, O.length && (ge.R = O), ge.a = be, ve.push(ge);
        } else C[0].charAt(C[0].length - 2) !== "/" && p.push([
          C[3],
          false
        ]);
        be = "", Ee = 0, D = "", T = 0, O = [];
        break;
      case "creator":
        C[1] === "/" ? be = f.slice(Ee, C.index) : Ee = C.index + C[0].length;
        break;
      case "meta":
      case "\u5143\u6570\u636E":
      case "settings":
      case "config-item-set":
      case "config-item-map-indexed":
      case "config-item-map-entry":
      case "config-item-map-named":
      case "shapes":
      case "frame":
      case "text-box":
      case "image":
      case "data-pilot-tables":
      case "list-style":
      case "form":
      case "dde-links":
      case "event-listeners":
      case "chart":
        if (C[1] === "/") {
          if ((m = p.pop())[0] !== C[3]) throw "Bad state: " + m;
        } else C[0].charAt(C[0].length - 2) !== "/" && p.push([
          C[3],
          false
        ]);
        D = "", T = 0, O = [];
        break;
      case "scientific-number":
        break;
      case "currency-symbol":
        break;
      case "currency-style":
        break;
      case "number-style":
      case "percentage-style":
      case "date-style":
      case "time-style":
        if (C[1] === "/") {
          if (ne[g.name] = v, (m = p.pop())[0] !== C[3]) throw "Bad state: " + m;
        } else C[0].charAt(C[0].length - 2) !== "/" && (v = "", g = parsexmltag(C[0], false), p.push([
          C[3],
          true
        ]));
        break;
      case "script":
        break;
      case "libraries":
        break;
      case "automatic-styles":
        break;
      case "default-style":
      case "page-layout":
        break;
      case "style":
        break;
      case "map":
        break;
      case "font-face":
        break;
      case "paragraph-properties":
        break;
      case "table-properties":
        break;
      case "table-column-properties":
        break;
      case "table-row-properties":
        break;
      case "table-cell-properties":
        break;
      case "number":
        switch (p[p.length - 1][0]) {
          case "time-style":
          case "date-style":
            h = parsexmltag(C[0], false), v += number_formats_ods[C[3]][h.style === "long" ? 1 : 0];
            break;
        }
        break;
      case "fraction":
        break;
      case "day":
      case "month":
      case "year":
      case "era":
      case "day-of-week":
      case "week-of-year":
      case "quarter":
      case "hours":
      case "minutes":
      case "seconds":
      case "am-pm":
        switch (p[p.length - 1][0]) {
          case "time-style":
          case "date-style":
            h = parsexmltag(C[0], false), v += number_formats_ods[C[3]][h.style === "long" ? 1 : 0];
            break;
        }
        break;
      case "boolean-style":
        break;
      case "boolean":
        break;
      case "text-style":
        break;
      case "text":
        if (C[0].slice(-2) === "/>") break;
        if (C[1] === "/") switch (p[p.length - 1][0]) {
          case "number-style":
          case "date-style":
          case "time-style":
            v += f.slice(A, C.index);
            break;
        }
        else A = C.index + C[0].length;
        break;
      case "named-range":
        h = parsexmltag(C[0], false), le = ods_to_csf_3D(h["cell-range-address"]);
        var Ie = {
          Name: h.name,
          Ref: le[0] + "!" + le[1]
        };
        xe && (Ie.Sheet = w.length), pe.Names.push(Ie);
        break;
      case "text-content":
        break;
      case "text-properties":
        break;
      case "embedded-text":
        break;
      case "body":
      case "\u7535\u5B50\u8868\u683C":
        break;
      case "forms":
        break;
      case "table-column":
        break;
      case "table-header-rows":
        break;
      case "table-rows":
        break;
      case "table-column-group":
        break;
      case "table-header-columns":
        break;
      case "table-columns":
        break;
      case "null-date":
        break;
      case "graphic-properties":
        break;
      case "calculation-settings":
        break;
      case "named-expressions":
        break;
      case "label-range":
        break;
      case "label-ranges":
        break;
      case "named-expression":
        break;
      case "sort":
        break;
      case "sort-by":
        break;
      case "sort-groups":
        break;
      case "tab":
        break;
      case "line-break":
        break;
      case "span":
        break;
      case "p":
      case "\u6587\u672C\u4E32":
        if ([
          "master-styles"
        ].indexOf(p[p.length - 1][0]) > -1) break;
        if (C[1] === "/" && (!R || !R["string-value"])) {
          var ke = parse_text_p(f.slice(T, C.index));
          D = (D.length > 0 ? D + `
` : "") + ke[0];
        } else parsexmltag(C[0], false), T = C.index + C[0].length;
        break;
      case "s":
        break;
      case "database-range":
        if (C[1] === "/") break;
        try {
          le = ods_to_csf_3D(parsexmltag(C[0])["target-range-address"]), j[le[0]]["!autofilter"] = {
            ref: le[1]
          };
        } catch {
        }
        break;
      case "date":
        break;
      case "object":
        break;
      case "title":
      case "\u6807\u9898":
        break;
      case "desc":
        break;
      case "binary-data":
        break;
      case "table-source":
        break;
      case "scenario":
        break;
      case "iteration":
        break;
      case "content-validations":
        break;
      case "content-validation":
        break;
      case "help-message":
        break;
      case "error-message":
        break;
      case "database-ranges":
        break;
      case "filter":
        break;
      case "filter-and":
        break;
      case "filter-or":
        break;
      case "filter-condition":
        break;
      case "list-level-style-bullet":
        break;
      case "list-level-style-number":
        break;
      case "list-level-properties":
        break;
      case "sender-firstname":
      case "sender-lastname":
      case "sender-initials":
      case "sender-title":
      case "sender-position":
      case "sender-email":
      case "sender-phone-private":
      case "sender-fax":
      case "sender-company":
      case "sender-phone-work":
      case "sender-street":
      case "sender-city":
      case "sender-postal-code":
      case "sender-country":
      case "sender-state-or-province":
      case "author-name":
      case "author-initials":
      case "chapter":
      case "file-name":
      case "template-name":
      case "sheet-name":
        break;
      case "event-listener":
        break;
      case "initial-creator":
      case "creation-date":
      case "print-date":
      case "generator":
      case "document-statistic":
      case "user-defined":
      case "editing-duration":
      case "editing-cycles":
        break;
      case "config-item":
        break;
      case "page-number":
        break;
      case "page-count":
        break;
      case "time":
        break;
      case "cell-range-source":
        break;
      case "detective":
        break;
      case "operation":
        break;
      case "highlighted-range":
        break;
      case "data-pilot-table":
      case "source-cell-range":
      case "source-service":
      case "data-pilot-field":
      case "data-pilot-level":
      case "data-pilot-subtotals":
      case "data-pilot-subtotal":
      case "data-pilot-members":
      case "data-pilot-member":
      case "data-pilot-display-info":
      case "data-pilot-sort-info":
      case "data-pilot-layout-info":
      case "data-pilot-field-reference":
      case "data-pilot-groups":
      case "data-pilot-group":
      case "data-pilot-group-member":
        break;
      case "rect":
        break;
      case "dde-connection-decls":
      case "dde-connection-decl":
      case "dde-link":
      case "dde-source":
        break;
      case "properties":
        break;
      case "property":
        break;
      case "a":
        if (C[1] !== "/") {
          if (ue = parsexmltag(C[0], false), !ue.href) break;
          ue.Target = unescapexml(ue.href), delete ue.href, ue.Target.charAt(0) == "#" && ue.Target.indexOf(".") > -1 ? (le = ods_to_csf_3D(ue.Target.slice(1)), ue.Target = "#" + le[0] + "!" + le[1]) : ue.Target.match(/^\.\.[\\\/]/) && (ue.Target = ue.Target.slice(3));
        }
        break;
      case "table-protection":
        break;
      case "data-pilot-grand-total":
        break;
      case "office-document-common-attrs":
        break;
      default:
        switch (C[2]) {
          case "dc:":
          case "calcext:":
          case "loext:":
          case "ooo:":
          case "chartooo:":
          case "draw:":
          case "style:":
          case "chart:":
          case "form:":
          case "uof:":
          case "\u8868:":
          case "\u5B57:":
            break;
          default:
            if (d.WTF) throw new Error(C);
        }
    }
    var $e = {
      Sheets: j,
      SheetNames: w,
      Workbook: pe
    };
    return d.bookSheets && delete $e.Sheets, $e;
  }
  function parse_ods(i, u) {
    u = u || {}, safegetzipfile(i, "META-INF/manifest.xml") && parse_manifest(getzipdata(i, "META-INF/manifest.xml"), u);
    var d = getzipstr(i, "content.xml");
    if (!d) throw new Error("Missing content.xml in ODS / UOF file");
    var f = parse_content_xml(utf8read(d), u);
    return safegetzipfile(i, "meta.xml") && (f.Props = parse_core_props(getzipdata(i, "meta.xml"))), f;
  }
  function parse_fods(i, u) {
    return parse_content_xml(i, u);
  }
  var write_styles_ods = (function() {
    var i = [
      "<office:master-styles>",
      '<style:master-page style:name="mp1" style:page-layout-name="mp1">',
      "<style:header/>",
      '<style:header-left style:display="false"/>',
      "<style:footer/>",
      '<style:footer-left style:display="false"/>',
      "</style:master-page>",
      "</office:master-styles>"
    ].join(""), u = "<office:document-styles " + wxt_helper({
      "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
      "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
      "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
      "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
      "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
      "xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
      "xmlns:xlink": "http://www.w3.org/1999/xlink",
      "xmlns:dc": "http://purl.org/dc/elements/1.1/",
      "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
      "xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
      "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
      "office:version": "1.2"
    }) + ">" + i + "</office:document-styles>";
    return function() {
      return XML_HEADER + u;
    };
  })(), write_content_ods = /* @__PURE__ */ (function() {
    var i = function(m) {
      return escapexml(m).replace(/  +/g, function(h) {
        return '<text:s text:c="' + h.length + '"/>';
      }).replace(/\t/g, "<text:tab/>").replace(/\n/g, "</text:p><text:p>").replace(/^ /, "<text:s/>").replace(/ $/, "<text:s/>");
    }, u = `          <table:table-cell />
`, d = `          <table:covered-table-cell/>
`, f = function(m, h, g) {
      var v = [];
      v.push('      <table:table table:name="' + escapexml(h.SheetNames[g]) + `" table:style-name="ta1">
`);
      var A = 0, b = 0, E = decode_range(m["!ref"] || "A1"), j = m["!merges"] || [], w = 0, S = Array.isArray(m);
      if (m["!cols"]) for (b = 0; b <= E.e.c; ++b) v.push("        <table:table-column" + (m["!cols"][b] ? ' table:style-name="co' + m["!cols"][b].ods + '"' : "") + `></table:table-column>
`);
      var C = "", _ = m["!rows"] || [];
      for (A = 0; A < E.s.r; ++A) C = _[A] ? ' table:style-name="ro' + _[A].ods + '"' : "", v.push("        <table:table-row" + C + `></table:table-row>
`);
      for (; A <= E.e.r; ++A) {
        for (C = _[A] ? ' table:style-name="ro' + _[A].ods + '"' : "", v.push("        <table:table-row" + C + `>
`), b = 0; b < E.s.c; ++b) v.push(u);
        for (; b <= E.e.c; ++b) {
          var R = false, D = {}, T = "";
          for (w = 0; w != j.length; ++w) if (!(j[w].s.c > b) && !(j[w].s.r > A) && !(j[w].e.c < b) && !(j[w].e.r < A)) {
            (j[w].s.c != b || j[w].s.r != A) && (R = true), D["table:number-columns-spanned"] = j[w].e.c - j[w].s.c + 1, D["table:number-rows-spanned"] = j[w].e.r - j[w].s.r + 1;
            break;
          }
          if (R) {
            v.push(d);
            continue;
          }
          var O = encode_cell({
            r: A,
            c: b
          }), M = S ? (m[A] || [])[b] : m[O];
          if (M && M.f && (D["table:formula"] = escapexml(csf_to_ods_formula(M.f)), M.F && M.F.slice(0, O.length) == O)) {
            var H = decode_range(M.F);
            D["table:number-matrix-columns-spanned"] = H.e.c - H.s.c + 1, D["table:number-matrix-rows-spanned"] = H.e.r - H.s.r + 1;
          }
          if (!M) {
            v.push(u);
            continue;
          }
          switch (M.t) {
            case "b":
              T = M.v ? "TRUE" : "FALSE", D["office:value-type"] = "boolean", D["office:boolean-value"] = M.v ? "true" : "false";
              break;
            case "n":
              T = M.w || String(M.v || 0), D["office:value-type"] = "float", D["office:value"] = M.v || 0;
              break;
            case "s":
            case "str":
              T = M.v == null ? "" : M.v, D["office:value-type"] = "string";
              break;
            case "d":
              T = M.w || parseDate(M.v).toISOString(), D["office:value-type"] = "date", D["office:date-value"] = parseDate(M.v).toISOString(), D["table:style-name"] = "ce1";
              break;
            default:
              v.push(u);
              continue;
          }
          var Y = i(T);
          if (M.l && M.l.Target) {
            var ee = M.l.Target;
            ee = ee.charAt(0) == "#" ? "#" + csf_to_ods_3D(ee.slice(1)) : ee, ee.charAt(0) != "#" && !ee.match(/^\w+:/) && (ee = "../" + ee), Y = writextag("text:a", Y, {
              "xlink:href": ee.replace(/&/g, "&amp;")
            });
          }
          v.push("          " + writextag("table:table-cell", writextag("text:p", Y, {}), D) + `
`);
        }
        v.push(`        </table:table-row>
`);
      }
      return v.push(`      </table:table>
`), v.join("");
    }, p = function(m, h) {
      m.push(` <office:automatic-styles>
`), m.push(`  <number:date-style style:name="N37" number:automatic-order="true">
`), m.push(`   <number:month number:style="long"/>
`), m.push(`   <number:text>/</number:text>
`), m.push(`   <number:day number:style="long"/>
`), m.push(`   <number:text>/</number:text>
`), m.push(`   <number:year/>
`), m.push(`  </number:date-style>
`);
      var g = 0;
      h.SheetNames.map(function(A) {
        return h.Sheets[A];
      }).forEach(function(A) {
        if (A && A["!cols"]) {
          for (var b = 0; b < A["!cols"].length; ++b) if (A["!cols"][b]) {
            var E = A["!cols"][b];
            if (E.width == null && E.wpx == null && E.wch == null) continue;
            process_col(E), E.ods = g;
            var j = A["!cols"][b].wpx + "px";
            m.push('  <style:style style:name="co' + g + `" style:family="table-column">
`), m.push('   <style:table-column-properties fo:break-before="auto" style:column-width="' + j + `"/>
`), m.push(`  </style:style>
`), ++g;
          }
        }
      });
      var v = 0;
      h.SheetNames.map(function(A) {
        return h.Sheets[A];
      }).forEach(function(A) {
        if (A && A["!rows"]) {
          for (var b = 0; b < A["!rows"].length; ++b) if (A["!rows"][b]) {
            A["!rows"][b].ods = v;
            var E = A["!rows"][b].hpx + "px";
            m.push('  <style:style style:name="ro' + v + `" style:family="table-row">
`), m.push('   <style:table-row-properties fo:break-before="auto" style:row-height="' + E + `"/>
`), m.push(`  </style:style>
`), ++v;
          }
        }
      }), m.push(`  <style:style style:name="ta1" style:family="table" style:master-page-name="mp1">
`), m.push(`   <style:table-properties table:display="true" style:writing-mode="lr-tb"/>
`), m.push(`  </style:style>
`), m.push(`  <style:style style:name="ce1" style:family="table-cell" style:parent-style-name="Default" style:data-style-name="N37"/>
`), m.push(` </office:automatic-styles>
`);
    };
    return function(h, g) {
      var v = [
        XML_HEADER
      ], A = wxt_helper({
        "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
        "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
        "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
        "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
        "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
        "xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
        "xmlns:xlink": "http://www.w3.org/1999/xlink",
        "xmlns:dc": "http://purl.org/dc/elements/1.1/",
        "xmlns:meta": "urn:oasis:names:tc:opendocument:xmlns:meta:1.0",
        "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
        "xmlns:presentation": "urn:oasis:names:tc:opendocument:xmlns:presentation:1.0",
        "xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
        "xmlns:chart": "urn:oasis:names:tc:opendocument:xmlns:chart:1.0",
        "xmlns:dr3d": "urn:oasis:names:tc:opendocument:xmlns:dr3d:1.0",
        "xmlns:math": "http://www.w3.org/1998/Math/MathML",
        "xmlns:form": "urn:oasis:names:tc:opendocument:xmlns:form:1.0",
        "xmlns:script": "urn:oasis:names:tc:opendocument:xmlns:script:1.0",
        "xmlns:ooo": "http://openoffice.org/2004/office",
        "xmlns:ooow": "http://openoffice.org/2004/writer",
        "xmlns:oooc": "http://openoffice.org/2004/calc",
        "xmlns:dom": "http://www.w3.org/2001/xml-events",
        "xmlns:xforms": "http://www.w3.org/2002/xforms",
        "xmlns:xsd": "http://www.w3.org/2001/XMLSchema",
        "xmlns:xsi": "http://www.w3.org/2001/XMLSchema-instance",
        "xmlns:sheet": "urn:oasis:names:tc:opendocument:sh33tjs:1.0",
        "xmlns:rpt": "http://openoffice.org/2005/report",
        "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
        "xmlns:xhtml": "http://www.w3.org/1999/xhtml",
        "xmlns:grddl": "http://www.w3.org/2003/g/data-view#",
        "xmlns:tableooo": "http://openoffice.org/2009/table",
        "xmlns:drawooo": "http://openoffice.org/2010/draw",
        "xmlns:calcext": "urn:org:documentfoundation:names:experimental:calc:xmlns:calcext:1.0",
        "xmlns:loext": "urn:org:documentfoundation:names:experimental:office:xmlns:loext:1.0",
        "xmlns:field": "urn:openoffice:names:experimental:ooo-ms-interop:xmlns:field:1.0",
        "xmlns:formx": "urn:openoffice:names:experimental:ooxml-odf-interop:xmlns:form:1.0",
        "xmlns:css3t": "http://www.w3.org/TR/css3-text/",
        "office:version": "1.2"
      }), b = wxt_helper({
        "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
        "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet"
      });
      g.bookType == "fods" ? (v.push("<office:document" + A + b + `>
`), v.push(write_meta_ods().replace(/office:document-meta/g, "office:meta"))) : v.push("<office:document-content" + A + `>
`), p(v, h), v.push(`  <office:body>
`), v.push(`    <office:spreadsheet>
`);
      for (var E = 0; E != h.SheetNames.length; ++E) v.push(f(h.Sheets[h.SheetNames[E]], h, E));
      return v.push(`    </office:spreadsheet>
`), v.push(`  </office:body>
`), g.bookType == "fods" ? v.push("</office:document>") : v.push("</office:document-content>"), v.join("");
    };
  })();
  function write_ods(i, u) {
    if (u.bookType == "fods") return write_content_ods(i, u);
    var d = zip_new(), f = "", p = [], m = [];
    return f = "mimetype", zip_add_file(d, f, "application/vnd.oasis.opendocument.spreadsheet"), f = "content.xml", zip_add_file(d, f, write_content_ods(i, u)), p.push([
      f,
      "text/xml"
    ]), m.push([
      f,
      "ContentFile"
    ]), f = "styles.xml", zip_add_file(d, f, write_styles_ods(i, u)), p.push([
      f,
      "text/xml"
    ]), m.push([
      f,
      "StylesFile"
    ]), f = "meta.xml", zip_add_file(d, f, XML_HEADER + write_meta_ods()), p.push([
      f,
      "text/xml"
    ]), m.push([
      f,
      "MetadataFile"
    ]), f = "manifest.rdf", zip_add_file(d, f, write_rdf(m)), p.push([
      f,
      "application/rdf+xml"
    ]), f = "META-INF/manifest.xml", zip_add_file(d, f, write_manifest(p)), d;
  }
  function u8_to_dataview(i) {
    return new DataView(i.buffer, i.byteOffset, i.byteLength);
  }
  function u8str(i) {
    return typeof TextDecoder < "u" ? new TextDecoder().decode(i) : utf8read(a2s(i));
  }
  function stru8(i) {
    return typeof TextEncoder < "u" ? new TextEncoder().encode(i) : s2a(utf8write(i));
  }
  function u8contains(i, u) {
    e: for (var d = 0; d <= i.length - u.length; ++d) {
      for (var f = 0; f < u.length; ++f) if (i[d + f] != u[f]) continue e;
      return true;
    }
    return false;
  }
  function u8concat(i) {
    var u = i.reduce(function(p, m) {
      return p + m.length;
    }, 0), d = new Uint8Array(u), f = 0;
    return i.forEach(function(p) {
      d.set(p, f), f += p.length;
    }), d;
  }
  function popcnt(i) {
    return i -= i >> 1 & 1431655765, i = (i & 858993459) + (i >> 2 & 858993459), (i + (i >> 4) & 252645135) * 16843009 >>> 24;
  }
  function readDecimal128LE(i, u) {
    for (var d = (i[u + 15] & 127) << 7 | i[u + 14] >> 1, f = i[u + 14] & 1, p = u + 13; p >= u; --p) f = f * 256 + i[p];
    return (i[u + 15] & 128 ? -f : f) * Math.pow(10, d - 6176);
  }
  function writeDecimal128LE(i, u, d) {
    var f = Math.floor(d == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(d))) + 6176 - 20, p = d / Math.pow(10, f - 6176);
    i[u + 15] |= f >> 7, i[u + 14] |= (f & 127) << 1;
    for (var m = 0; p >= 1; ++m, p /= 256) i[u + m] = p & 255;
    i[u + 15] |= d >= 0 ? 0 : 128;
  }
  function parse_varint49(i, u) {
    var d = u ? u[0] : 0, f = i[d] & 127;
    e: if (i[d++] >= 128 && (f |= (i[d] & 127) << 7, i[d++] < 128 || (f |= (i[d] & 127) << 14, i[d++] < 128) || (f |= (i[d] & 127) << 21, i[d++] < 128) || (f += (i[d] & 127) * Math.pow(2, 28), ++d, i[d++] < 128) || (f += (i[d] & 127) * Math.pow(2, 35), ++d, i[d++] < 128) || (f += (i[d] & 127) * Math.pow(2, 42), ++d, i[d++] < 128))) break e;
    return u && (u[0] = d), f;
  }
  function write_varint49(i) {
    var u = new Uint8Array(7);
    u[0] = i & 127;
    var d = 1;
    e: if (i > 127) {
      if (u[d - 1] |= 128, u[d] = i >> 7 & 127, ++d, i <= 16383 || (u[d - 1] |= 128, u[d] = i >> 14 & 127, ++d, i <= 2097151) || (u[d - 1] |= 128, u[d] = i >> 21 & 127, ++d, i <= 268435455) || (u[d - 1] |= 128, u[d] = i / 256 >>> 21 & 127, ++d, i <= 34359738367) || (u[d - 1] |= 128, u[d] = i / 65536 >>> 21 & 127, ++d, i <= 4398046511103)) break e;
      u[d - 1] |= 128, u[d] = i / 16777216 >>> 21 & 127, ++d;
    }
    return u.slice(0, d);
  }
  function varint_to_i32(i) {
    var u = 0, d = i[u] & 127;
    e: if (i[u++] >= 128) {
      if (d |= (i[u] & 127) << 7, i[u++] < 128 || (d |= (i[u] & 127) << 14, i[u++] < 128) || (d |= (i[u] & 127) << 21, i[u++] < 128)) break e;
      d |= (i[u] & 127) << 28;
    }
    return d;
  }
  function parse_shallow(i) {
    for (var u = [], d = [
      0
    ]; d[0] < i.length; ) {
      var f = d[0], p = parse_varint49(i, d), m = p & 7;
      p = Math.floor(p / 8);
      var h = 0, g;
      if (p == 0) break;
      switch (m) {
        case 0:
          {
            for (var v = d[0]; i[d[0]++] >= 128; ) ;
            g = i.slice(v, d[0]);
          }
          break;
        case 5:
          h = 4, g = i.slice(d[0], d[0] + h), d[0] += h;
          break;
        case 1:
          h = 8, g = i.slice(d[0], d[0] + h), d[0] += h;
          break;
        case 2:
          h = parse_varint49(i, d), g = i.slice(d[0], d[0] + h), d[0] += h;
          break;
        case 3:
        case 4:
        default:
          throw new Error("PB Type ".concat(m, " for Field ").concat(p, " at offset ").concat(f));
      }
      var A = {
        data: g,
        type: m
      };
      u[p] == null ? u[p] = [
        A
      ] : u[p].push(A);
    }
    return u;
  }
  function write_shallow(i) {
    var u = [];
    return i.forEach(function(d, f) {
      d.forEach(function(p) {
        p.data && (u.push(write_varint49(f * 8 + p.type)), p.type == 2 && u.push(write_varint49(p.data.length)), u.push(p.data));
      });
    }), u8concat(u);
  }
  function mappa(i, u) {
    return (i == null ? void 0 : i.map(function(d) {
      return u(d.data);
    })) || [];
  }
  function parse_iwa_file(i) {
    for (var u, d = [], f = [
      0
    ]; f[0] < i.length; ) {
      var p = parse_varint49(i, f), m = parse_shallow(i.slice(f[0], f[0] + p));
      f[0] += p;
      var h = {
        id: varint_to_i32(m[1][0].data),
        messages: []
      };
      m[2].forEach(function(g) {
        var v = parse_shallow(g.data), A = varint_to_i32(v[3][0].data);
        h.messages.push({
          meta: v,
          data: i.slice(f[0], f[0] + A)
        }), f[0] += A;
      }), (u = m[3]) != null && u[0] && (h.merge = varint_to_i32(m[3][0].data) >>> 0 > 0), d.push(h);
    }
    return d;
  }
  function write_iwa_file(i) {
    var u = [];
    return i.forEach(function(d) {
      var f = [];
      f[1] = [
        {
          data: write_varint49(d.id),
          type: 0
        }
      ], f[2] = [], d.merge != null && (f[3] = [
        {
          data: write_varint49(+!!d.merge),
          type: 0
        }
      ]);
      var p = [];
      d.messages.forEach(function(h) {
        p.push(h.data), h.meta[3] = [
          {
            type: 0,
            data: write_varint49(h.data.length)
          }
        ], f[2].push({
          data: write_shallow(h.meta),
          type: 2
        });
      });
      var m = write_shallow(f);
      u.push(write_varint49(m.length)), u.push(m), p.forEach(function(h) {
        return u.push(h);
      });
    }), u8concat(u);
  }
  function parse_snappy_chunk(i, u) {
    if (i != 0) throw new Error("Unexpected Snappy chunk type ".concat(i));
    for (var d = [
      0
    ], f = parse_varint49(u, d), p = []; d[0] < u.length; ) {
      var m = u[d[0]] & 3;
      if (m == 0) {
        var h = u[d[0]++] >> 2;
        if (h < 60) ++h;
        else {
          var g = h - 59;
          h = u[d[0]], g > 1 && (h |= u[d[0] + 1] << 8), g > 2 && (h |= u[d[0] + 2] << 16), g > 3 && (h |= u[d[0] + 3] << 24), h >>>= 0, h++, d[0] += g;
        }
        p.push(u.slice(d[0], d[0] + h)), d[0] += h;
        continue;
      } else {
        var v = 0, A = 0;
        if (m == 1 ? (A = (u[d[0]] >> 2 & 7) + 4, v = (u[d[0]++] & 224) << 3, v |= u[d[0]++]) : (A = (u[d[0]++] >> 2) + 1, m == 2 ? (v = u[d[0]] | u[d[0] + 1] << 8, d[0] += 2) : (v = (u[d[0]] | u[d[0] + 1] << 8 | u[d[0] + 2] << 16 | u[d[0] + 3] << 24) >>> 0, d[0] += 4)), p = [
          u8concat(p)
        ], v == 0) throw new Error("Invalid offset 0");
        if (v > p[0].length) throw new Error("Invalid offset beyond length");
        if (A >= v) for (p.push(p[0].slice(-v)), A -= v; A >= p[p.length - 1].length; ) p.push(p[p.length - 1]), A -= p[p.length - 1].length;
        p.push(p[0].slice(-v, -v + A));
      }
    }
    var b = u8concat(p);
    if (b.length != f) throw new Error("Unexpected length: ".concat(b.length, " != ").concat(f));
    return b;
  }
  function decompress_iwa_file(i) {
    for (var u = [], d = 0; d < i.length; ) {
      var f = i[d++], p = i[d] | i[d + 1] << 8 | i[d + 2] << 16;
      d += 3, u.push(parse_snappy_chunk(f, i.slice(d, d + p))), d += p;
    }
    if (d !== i.length) throw new Error("data is not a valid framed stream!");
    return u8concat(u);
  }
  function compress_iwa_file(i) {
    for (var u = [], d = 0; d < i.length; ) {
      var f = Math.min(i.length - d, 268435455), p = new Uint8Array(4);
      u.push(p);
      var m = write_varint49(f), h = m.length;
      u.push(m), f <= 60 ? (h++, u.push(new Uint8Array([
        f - 1 << 2
      ]))) : f <= 256 ? (h += 2, u.push(new Uint8Array([
        240,
        f - 1 & 255
      ]))) : f <= 65536 ? (h += 3, u.push(new Uint8Array([
        244,
        f - 1 & 255,
        f - 1 >> 8 & 255
      ]))) : f <= 16777216 ? (h += 4, u.push(new Uint8Array([
        248,
        f - 1 & 255,
        f - 1 >> 8 & 255,
        f - 1 >> 16 & 255
      ]))) : f <= 4294967296 && (h += 5, u.push(new Uint8Array([
        252,
        f - 1 & 255,
        f - 1 >> 8 & 255,
        f - 1 >> 16 & 255,
        f - 1 >>> 24 & 255
      ]))), u.push(i.slice(d, d + f)), h += f, p[0] = 0, p[1] = h & 255, p[2] = h >> 8 & 255, p[3] = h >> 16 & 255, d += f;
    }
    return u8concat(u);
  }
  function parse_old_storage(i, u, d, f) {
    var p = u8_to_dataview(i), m = p.getUint32(4, true), h = (f > 1 ? 12 : 8) + popcnt(m & (f > 1 ? 3470 : 398)) * 4, g = -1, v = -1, A = NaN, b = new Date(2001, 0, 1);
    m & 512 && (g = p.getUint32(h, true), h += 4), h += popcnt(m & (f > 1 ? 12288 : 4096)) * 4, m & 16 && (v = p.getUint32(h, true), h += 4), m & 32 && (A = p.getFloat64(h, true), h += 8), m & 64 && (b.setTime(b.getTime() + p.getFloat64(h, true) * 1e3), h += 8);
    var E;
    switch (i[2]) {
      case 0:
        break;
      case 2:
        E = {
          t: "n",
          v: A
        };
        break;
      case 3:
        E = {
          t: "s",
          v: u[v]
        };
        break;
      case 5:
        E = {
          t: "d",
          v: b
        };
        break;
      case 6:
        E = {
          t: "b",
          v: A > 0
        };
        break;
      case 7:
        E = {
          t: "n",
          v: A / 86400
        };
        break;
      case 8:
        E = {
          t: "e",
          v: 0
        };
        break;
      case 9:
        if (g > -1) E = {
          t: "s",
          v: d[g]
        };
        else if (v > -1) E = {
          t: "s",
          v: u[v]
        };
        else if (!isNaN(A)) E = {
          t: "n",
          v: A
        };
        else throw new Error("Unsupported cell type ".concat(i.slice(0, 4)));
        break;
      default:
        throw new Error("Unsupported cell type ".concat(i.slice(0, 4)));
    }
    return E;
  }
  function parse_new_storage(i, u, d) {
    var f = u8_to_dataview(i), p = f.getUint32(8, true), m = 12, h = -1, g = -1, v = NaN, A = NaN, b = new Date(2001, 0, 1);
    p & 1 && (v = readDecimal128LE(i, m), m += 16), p & 2 && (A = f.getFloat64(m, true), m += 8), p & 4 && (b.setTime(b.getTime() + f.getFloat64(m, true) * 1e3), m += 8), p & 8 && (g = f.getUint32(m, true), m += 4), p & 16 && (h = f.getUint32(m, true), m += 4);
    var E;
    switch (i[1]) {
      case 0:
        break;
      case 2:
        E = {
          t: "n",
          v
        };
        break;
      case 3:
        E = {
          t: "s",
          v: u[g]
        };
        break;
      case 5:
        E = {
          t: "d",
          v: b
        };
        break;
      case 6:
        E = {
          t: "b",
          v: A > 0
        };
        break;
      case 7:
        E = {
          t: "n",
          v: A / 86400
        };
        break;
      case 8:
        E = {
          t: "e",
          v: 0
        };
        break;
      case 9:
        if (h > -1) E = {
          t: "s",
          v: d[h]
        };
        else throw new Error("Unsupported cell type ".concat(i[1], " : ").concat(p & 31, " : ").concat(i.slice(0, 4)));
        break;
      case 10:
        E = {
          t: "n",
          v
        };
        break;
      default:
        throw new Error("Unsupported cell type ".concat(i[1], " : ").concat(p & 31, " : ").concat(i.slice(0, 4)));
    }
    return E;
  }
  function write_new_storage(i, u) {
    var d = new Uint8Array(32), f = u8_to_dataview(d), p = 12, m = 0;
    switch (d[0] = 5, i.t) {
      case "n":
        d[1] = 2, writeDecimal128LE(d, p, i.v), m |= 1, p += 16;
        break;
      case "b":
        d[1] = 6, f.setFloat64(p, i.v ? 1 : 0, true), m |= 2, p += 8;
        break;
      case "s":
        if (u.indexOf(i.v) == -1) throw new Error("Value ".concat(i.v, " missing from SST!"));
        d[1] = 3, f.setUint32(p, u.indexOf(i.v), true), m |= 8, p += 4;
        break;
      default:
        throw "unsupported cell type " + i.t;
    }
    return f.setUint32(8, m, true), d.slice(0, p);
  }
  function write_old_storage(i, u) {
    var d = new Uint8Array(32), f = u8_to_dataview(d), p = 12, m = 0;
    switch (d[0] = 3, i.t) {
      case "n":
        d[2] = 2, f.setFloat64(p, i.v, true), m |= 32, p += 8;
        break;
      case "b":
        d[2] = 6, f.setFloat64(p, i.v ? 1 : 0, true), m |= 32, p += 8;
        break;
      case "s":
        if (u.indexOf(i.v) == -1) throw new Error("Value ".concat(i.v, " missing from SST!"));
        d[2] = 3, f.setUint32(p, u.indexOf(i.v), true), m |= 16, p += 4;
        break;
      default:
        throw "unsupported cell type " + i.t;
    }
    return f.setUint32(4, m, true), d.slice(0, p);
  }
  function parse_cell_storage(i, u, d) {
    switch (i[0]) {
      case 0:
      case 1:
      case 2:
      case 3:
        return parse_old_storage(i, u, d, i[0]);
      case 5:
        return parse_new_storage(i, u, d);
      default:
        throw new Error("Unsupported payload version ".concat(i[0]));
    }
  }
  function parse_TSP_Reference(i) {
    var u = parse_shallow(i);
    return parse_varint49(u[1][0].data);
  }
  function parse_TST_TableDataList(i, u) {
    var d = parse_shallow(u.data), f = varint_to_i32(d[1][0].data), p = d[3], m = [];
    return (p || []).forEach(function(h) {
      var g = parse_shallow(h.data), v = varint_to_i32(g[1][0].data) >>> 0;
      switch (f) {
        case 1:
          m[v] = u8str(g[3][0].data);
          break;
        case 8:
          {
            var A = i[parse_TSP_Reference(g[9][0].data)][0], b = parse_shallow(A.data), E = i[parse_TSP_Reference(b[1][0].data)][0], j = varint_to_i32(E.meta[1][0].data);
            if (j != 2001) throw new Error("2000 unexpected reference to ".concat(j));
            var w = parse_shallow(E.data);
            m[v] = w[3].map(function(S) {
              return u8str(S.data);
            }).join("");
          }
          break;
      }
    }), m;
  }
  function parse_TST_TileRowInfo(i, u) {
    var d, f, p, m, h, g, v, A, b, E, j, w, S, C, _ = parse_shallow(i), R = varint_to_i32(_[1][0].data) >>> 0, D = varint_to_i32(_[2][0].data) >>> 0, T = ((f = (d = _[8]) == null ? void 0 : d[0]) == null ? void 0 : f.data) && varint_to_i32(_[8][0].data) > 0 || false, O, M;
    if ((m = (p = _[7]) == null ? void 0 : p[0]) != null && m.data && u != 0) O = (g = (h = _[7]) == null ? void 0 : h[0]) == null ? void 0 : g.data, M = (A = (v = _[6]) == null ? void 0 : v[0]) == null ? void 0 : A.data;
    else if ((E = (b = _[4]) == null ? void 0 : b[0]) != null && E.data && u != 1) O = (w = (j = _[4]) == null ? void 0 : j[0]) == null ? void 0 : w.data, M = (C = (S = _[3]) == null ? void 0 : S[0]) == null ? void 0 : C.data;
    else throw "NUMBERS Tile missing ".concat(u, " cell storage");
    for (var H = T ? 4 : 1, Y = u8_to_dataview(O), ee = [], ne = 0; ne < O.length / 2; ++ne) {
      var ie = Y.getUint16(ne * 2, true);
      ie < 65535 && ee.push([
        ne,
        ie
      ]);
    }
    if (ee.length != D) throw "Expected ".concat(D, " cells, found ").concat(ee.length);
    var se = [];
    for (ne = 0; ne < ee.length - 1; ++ne) se[ee[ne][0]] = M.subarray(ee[ne][1] * H, ee[ne + 1][1] * H);
    return ee.length >= 1 && (se[ee[ee.length - 1][0]] = M.subarray(ee[ee.length - 1][1] * H)), {
      R,
      cells: se
    };
  }
  function parse_TST_Tile(i, u) {
    var d, f = parse_shallow(u.data), p = (d = f == null ? void 0 : f[7]) != null && d[0] ? varint_to_i32(f[7][0].data) >>> 0 > 0 ? 1 : 0 : -1, m = mappa(f[5], function(h) {
      return parse_TST_TileRowInfo(h, p);
    });
    return {
      nrows: varint_to_i32(f[4][0].data) >>> 0,
      data: m.reduce(function(h, g) {
        return h[g.R] || (h[g.R] = []), g.cells.forEach(function(v, A) {
          if (h[g.R][A]) throw new Error("Duplicate cell r=".concat(g.R, " c=").concat(A));
          h[g.R][A] = v;
        }), h;
      }, [])
    };
  }
  function parse_TST_TableModelArchive(i, u, d) {
    var f, p = parse_shallow(u.data), m = {
      s: {
        r: 0,
        c: 0
      },
      e: {
        r: 0,
        c: 0
      }
    };
    if (m.e.r = (varint_to_i32(p[6][0].data) >>> 0) - 1, m.e.r < 0) throw new Error("Invalid row varint ".concat(p[6][0].data));
    if (m.e.c = (varint_to_i32(p[7][0].data) >>> 0) - 1, m.e.c < 0) throw new Error("Invalid col varint ".concat(p[7][0].data));
    d["!ref"] = encode_range(m);
    var h = parse_shallow(p[4][0].data), g = parse_TST_TableDataList(i, i[parse_TSP_Reference(h[4][0].data)][0]), v = (f = h[17]) != null && f[0] ? parse_TST_TableDataList(i, i[parse_TSP_Reference(h[17][0].data)][0]) : [], A = parse_shallow(h[3][0].data), b = 0;
    A[1].forEach(function(E) {
      var j = parse_shallow(E.data), w = i[parse_TSP_Reference(j[2][0].data)][0], S = varint_to_i32(w.meta[1][0].data);
      if (S != 6002) throw new Error("6001 unexpected reference to ".concat(S));
      var C = parse_TST_Tile(i, w);
      C.data.forEach(function(_, R) {
        _.forEach(function(D, T) {
          var O = encode_cell({
            r: b + R,
            c: T
          }), M = parse_cell_storage(D, g, v);
          M && (d[O] = M);
        });
      }), b += C.nrows;
    });
  }
  function parse_TST_TableInfoArchive(i, u) {
    var d = parse_shallow(u.data), f = {
      "!ref": "A1"
    }, p = i[parse_TSP_Reference(d[2][0].data)], m = varint_to_i32(p[0].meta[1][0].data);
    if (m != 6001) throw new Error("6000 unexpected reference to ".concat(m));
    return parse_TST_TableModelArchive(i, p[0], f), f;
  }
  function parse_TN_SheetArchive(i, u) {
    var d, f = parse_shallow(u.data), p = {
      name: (d = f[1]) != null && d[0] ? u8str(f[1][0].data) : "",
      sheets: []
    }, m = mappa(f[2], parse_TSP_Reference);
    return m.forEach(function(h) {
      i[h].forEach(function(g) {
        var v = varint_to_i32(g.meta[1][0].data);
        v == 6e3 && p.sheets.push(parse_TST_TableInfoArchive(i, g));
      });
    }), p;
  }
  function parse_TN_DocumentArchive(i, u) {
    var d = book_new(), f = parse_shallow(u.data), p = mappa(f[1], parse_TSP_Reference);
    if (p.forEach(function(m) {
      i[m].forEach(function(h) {
        var g = varint_to_i32(h.meta[1][0].data);
        if (g == 2) {
          var v = parse_TN_SheetArchive(i, h);
          v.sheets.forEach(function(A, b) {
            book_append_sheet(d, A, b == 0 ? v.name : v.name + "_" + b, true);
          });
        }
      });
    }), d.SheetNames.length == 0) throw new Error("Empty NUMBERS file");
    return d;
  }
  function parse_numbers_iwa(i) {
    var u, d, f, p, m = {}, h = [];
    if (i.FullPaths.forEach(function(v) {
      if (v.match(/\.iwpv2/)) throw new Error("Unsupported password protection");
    }), i.FileIndex.forEach(function(v) {
      if (v.name.match(/\.iwa$/)) {
        var A;
        try {
          A = decompress_iwa_file(v.content);
        } catch (E) {
          return console.log("?? " + v.content.length + " " + (E.message || E));
        }
        var b;
        try {
          b = parse_iwa_file(A);
        } catch (E) {
          return console.log("## " + (E.message || E));
        }
        b.forEach(function(E) {
          m[E.id] = E.messages, h.push(E.id);
        });
      }
    }), !h.length) throw new Error("File has no messages");
    var g = ((p = (f = (d = (u = m == null ? void 0 : m[1]) == null ? void 0 : u[0]) == null ? void 0 : d.meta) == null ? void 0 : f[1]) == null ? void 0 : p[0].data) && varint_to_i32(m[1][0].meta[1][0].data) == 1 && m[1][0];
    if (g || h.forEach(function(v) {
      m[v].forEach(function(A) {
        var b = varint_to_i32(A.meta[1][0].data) >>> 0;
        if (b == 1) if (!g) g = A;
        else throw new Error("Document has multiple roots");
      });
    }), !g) throw new Error("Cannot find Document root");
    return parse_TN_DocumentArchive(m, g);
  }
  function write_tile_row(i, u, d) {
    var f, p, m, h;
    if (!((f = i[6]) != null && f[0]) || !((p = i[7]) != null && p[0])) throw "Mutation only works on post-BNC storages!";
    var g = ((h = (m = i[8]) == null ? void 0 : m[0]) == null ? void 0 : h.data) && varint_to_i32(i[8][0].data) > 0 || false;
    if (g) throw "Math only works with normal offsets";
    for (var v = 0, A = u8_to_dataview(i[7][0].data), b = 0, E = [], j = u8_to_dataview(i[4][0].data), w = 0, S = [], C = 0; C < u.length; ++C) {
      if (u[C] == null) {
        A.setUint16(C * 2, 65535, true), j.setUint16(C * 2, 65535);
        continue;
      }
      A.setUint16(C * 2, b, true), j.setUint16(C * 2, w, true);
      var _, R;
      switch (typeof u[C]) {
        case "string":
          _ = write_new_storage({
            t: "s",
            v: u[C]
          }, d), R = write_old_storage({
            t: "s",
            v: u[C]
          }, d);
          break;
        case "number":
          _ = write_new_storage({
            t: "n",
            v: u[C]
          }, d), R = write_old_storage({
            t: "n",
            v: u[C]
          }, d);
          break;
        case "boolean":
          _ = write_new_storage({
            t: "b",
            v: u[C]
          }, d), R = write_old_storage({
            t: "b",
            v: u[C]
          }, d);
          break;
        default:
          throw new Error("Unsupported value " + u[C]);
      }
      E.push(_), b += _.length, S.push(R), w += R.length, ++v;
    }
    for (i[2][0].data = write_varint49(v); C < i[7][0].data.length / 2; ++C) A.setUint16(C * 2, 65535, true), j.setUint16(C * 2, 65535, true);
    return i[6][0].data = u8concat(E), i[3][0].data = u8concat(S), v;
  }
  function write_numbers_iwa(i, u) {
    if (!u || !u.numbers) throw new Error("Must pass a `numbers` option -- check the README");
    var d = i.Sheets[i.SheetNames[0]];
    i.SheetNames.length > 1 && console.error("The Numbers writer currently writes only the first table");
    var f = decode_range(d["!ref"]);
    f.s.r = f.s.c = 0;
    var p = false;
    f.e.c > 9 && (p = true, f.e.c = 9), f.e.r > 49 && (p = true, f.e.r = 49), p && console.error("The Numbers writer is currently limited to ".concat(encode_range(f)));
    var m = sheet_to_json(d, {
      range: f,
      header: 1
    }), h = [
      "~Sh33tJ5~"
    ];
    m.forEach(function(be) {
      return be.forEach(function(Ee) {
        typeof Ee == "string" && h.push(Ee);
      });
    });
    var g = {}, v = [], A = CFB.read(u.numbers, {
      type: "base64"
    });
    A.FileIndex.map(function(be, Ee) {
      return [
        be,
        A.FullPaths[Ee]
      ];
    }).forEach(function(be) {
      var Ee = be[0], _e = be[1];
      if (Ee.type == 2 && Ee.name.match(/\.iwa/)) {
        var xe = Ee.content, Se = decompress_iwa_file(xe), je = parse_iwa_file(Se);
        je.forEach(function(Te) {
          v.push(Te.id), g[Te.id] = {
            deps: [],
            location: _e,
            type: varint_to_i32(Te.messages[0].meta[1][0].data)
          };
        });
      }
    }), v.sort(function(be, Ee) {
      return be - Ee;
    });
    var b = v.filter(function(be) {
      return be > 1;
    }).map(function(be) {
      return [
        be,
        write_varint49(be)
      ];
    });
    A.FileIndex.map(function(be, Ee) {
      return [
        be,
        A.FullPaths[Ee]
      ];
    }).forEach(function(be) {
      var Ee = be[0];
      if (be[1], !!Ee.name.match(/\.iwa/)) {
        var _e = parse_iwa_file(decompress_iwa_file(Ee.content));
        _e.forEach(function(xe) {
          xe.messages.forEach(function(Se) {
            b.forEach(function(je) {
              xe.messages.some(function(Te) {
                return varint_to_i32(Te.meta[1][0].data) != 11006 && u8contains(Te.data, je[1]);
              }) && g[je[0]].deps.push(xe.id);
            });
          });
        });
      }
    });
    for (var E = CFB.find(A, g[1].location), j = parse_iwa_file(decompress_iwa_file(E.content)), w, S = 0; S < j.length; ++S) {
      var C = j[S];
      C.id == 1 && (w = C);
    }
    var _ = parse_TSP_Reference(parse_shallow(w.messages[0].data)[1][0].data);
    for (E = CFB.find(A, g[_].location), j = parse_iwa_file(decompress_iwa_file(E.content)), S = 0; S < j.length; ++S) C = j[S], C.id == _ && (w = C);
    for (_ = parse_TSP_Reference(parse_shallow(w.messages[0].data)[2][0].data), E = CFB.find(A, g[_].location), j = parse_iwa_file(decompress_iwa_file(E.content)), S = 0; S < j.length; ++S) C = j[S], C.id == _ && (w = C);
    for (_ = parse_TSP_Reference(parse_shallow(w.messages[0].data)[2][0].data), E = CFB.find(A, g[_].location), j = parse_iwa_file(decompress_iwa_file(E.content)), S = 0; S < j.length; ++S) C = j[S], C.id == _ && (w = C);
    var R = parse_shallow(w.messages[0].data);
    {
      R[6][0].data = write_varint49(f.e.r + 1), R[7][0].data = write_varint49(f.e.c + 1);
      var D = parse_TSP_Reference(R[46][0].data), T = CFB.find(A, g[D].location), O = parse_iwa_file(decompress_iwa_file(T.content));
      {
        for (var M = 0; M < O.length && O[M].id != D; ++M) ;
        if (O[M].id != D) throw "Bad ColumnRowUIDMapArchive";
        var H = parse_shallow(O[M].messages[0].data);
        H[1] = [], H[2] = [], H[3] = [];
        for (var Y = 0; Y <= f.e.c; ++Y) {
          var ee = [];
          ee[1] = ee[2] = [
            {
              type: 0,
              data: write_varint49(Y + 420690)
            }
          ], H[1].push({
            type: 2,
            data: write_shallow(ee)
          }), H[2].push({
            type: 0,
            data: write_varint49(Y)
          }), H[3].push({
            type: 0,
            data: write_varint49(Y)
          });
        }
        H[4] = [], H[5] = [], H[6] = [];
        for (var ne = 0; ne <= f.e.r; ++ne) ee = [], ee[1] = ee[2] = [
          {
            type: 0,
            data: write_varint49(ne + 726270)
          }
        ], H[4].push({
          type: 2,
          data: write_shallow(ee)
        }), H[5].push({
          type: 0,
          data: write_varint49(ne)
        }), H[6].push({
          type: 0,
          data: write_varint49(ne)
        });
        O[M].messages[0].data = write_shallow(H);
      }
      T.content = compress_iwa_file(write_iwa_file(O)), T.size = T.content.length, delete R[46];
      var ie = parse_shallow(R[4][0].data);
      {
        ie[7][0].data = write_varint49(f.e.r + 1);
        var se = parse_shallow(ie[1][0].data), fe = parse_TSP_Reference(se[2][0].data);
        T = CFB.find(A, g[fe].location), O = parse_iwa_file(decompress_iwa_file(T.content));
        {
          if (O[0].id != fe) throw "Bad HeaderStorageBucket";
          var de = parse_shallow(O[0].messages[0].data);
          for (ne = 0; ne < m.length; ++ne) {
            var he = parse_shallow(de[2][0].data);
            he[1][0].data = write_varint49(ne), he[4][0].data = write_varint49(m[ne].length), de[2][ne] = {
              type: de[2][0].type,
              data: write_shallow(he)
            };
          }
          O[0].messages[0].data = write_shallow(de);
        }
        T.content = compress_iwa_file(write_iwa_file(O)), T.size = T.content.length;
        var Ae = parse_TSP_Reference(ie[2][0].data);
        T = CFB.find(A, g[Ae].location), O = parse_iwa_file(decompress_iwa_file(T.content));
        {
          if (O[0].id != Ae) throw "Bad HeaderStorageBucket";
          for (de = parse_shallow(O[0].messages[0].data), Y = 0; Y <= f.e.c; ++Y) he = parse_shallow(de[2][0].data), he[1][0].data = write_varint49(Y), he[4][0].data = write_varint49(f.e.r + 1), de[2][Y] = {
            type: de[2][0].type,
            data: write_shallow(he)
          };
          O[0].messages[0].data = write_shallow(de);
        }
        T.content = compress_iwa_file(write_iwa_file(O)), T.size = T.content.length;
        var ce = parse_TSP_Reference(ie[4][0].data);
        (function() {
          for (var be = CFB.find(A, g[ce].location), Ee = parse_iwa_file(decompress_iwa_file(be.content)), _e, xe = 0; xe < Ee.length; ++xe) {
            var Se = Ee[xe];
            Se.id == ce && (_e = Se);
          }
          var je = parse_shallow(_e.messages[0].data);
          {
            je[3] = [];
            var Te = [];
            h.forEach(function($e, ct) {
              Te[1] = [
                {
                  type: 0,
                  data: write_varint49(ct)
                }
              ], Te[2] = [
                {
                  type: 0,
                  data: write_varint49(1)
                }
              ], Te[3] = [
                {
                  type: 2,
                  data: stru8($e)
                }
              ], je[3].push({
                type: 2,
                data: write_shallow(Te)
              });
            });
          }
          _e.messages[0].data = write_shallow(je);
          var Ie = write_iwa_file(Ee), ke = compress_iwa_file(Ie);
          be.content = ke, be.size = be.content.length;
        })();
        var oe = parse_shallow(ie[3][0].data);
        {
          var pe = oe[1][0];
          delete oe[2];
          var ue = parse_shallow(pe.data);
          {
            var le = parse_TSP_Reference(ue[2][0].data);
            (function() {
              for (var be = CFB.find(A, g[le].location), Ee = parse_iwa_file(decompress_iwa_file(be.content)), _e, xe = 0; xe < Ee.length; ++xe) {
                var Se = Ee[xe];
                Se.id == le && (_e = Se);
              }
              var je = parse_shallow(_e.messages[0].data);
              {
                delete je[6], delete oe[7];
                var Te = new Uint8Array(je[5][0].data);
                je[5] = [];
                for (var Ie = 0, ke = 0; ke <= f.e.r; ++ke) {
                  var $e = parse_shallow(Te);
                  Ie += write_tile_row($e, m[ke], h), $e[1][0].data = write_varint49(ke), je[5].push({
                    data: write_shallow($e),
                    type: 2
                  });
                }
                je[1] = [
                  {
                    type: 0,
                    data: write_varint49(f.e.c + 1)
                  }
                ], je[2] = [
                  {
                    type: 0,
                    data: write_varint49(f.e.r + 1)
                  }
                ], je[3] = [
                  {
                    type: 0,
                    data: write_varint49(Ie)
                  }
                ], je[4] = [
                  {
                    type: 0,
                    data: write_varint49(f.e.r + 1)
                  }
                ];
              }
              _e.messages[0].data = write_shallow(je);
              var ct = write_iwa_file(Ee), jt = compress_iwa_file(ct);
              be.content = jt, be.size = be.content.length;
            })();
          }
          pe.data = write_shallow(ue);
        }
        ie[3][0].data = write_shallow(oe);
      }
      R[4][0].data = write_shallow(ie);
    }
    w.messages[0].data = write_shallow(R);
    var ve = write_iwa_file(j), ge = compress_iwa_file(ve);
    return E.content = ge, E.size = E.content.length, A;
  }
  function fix_opts_func(i) {
    return function(d) {
      for (var f = 0; f != i.length; ++f) {
        var p = i[f];
        d[p[0]] === void 0 && (d[p[0]] = p[1]), p[2] === "n" && (d[p[0]] = Number(d[p[0]]));
      }
    };
  }
  function fix_read_opts(i) {
    fix_opts_func([
      [
        "cellNF",
        false
      ],
      [
        "cellHTML",
        true
      ],
      [
        "cellFormula",
        true
      ],
      [
        "cellStyles",
        false
      ],
      [
        "cellText",
        true
      ],
      [
        "cellDates",
        false
      ],
      [
        "sheetStubs",
        false
      ],
      [
        "sheetRows",
        0,
        "n"
      ],
      [
        "bookDeps",
        false
      ],
      [
        "bookSheets",
        false
      ],
      [
        "bookProps",
        false
      ],
      [
        "bookFiles",
        false
      ],
      [
        "bookVBA",
        false
      ],
      [
        "password",
        ""
      ],
      [
        "WTF",
        false
      ]
    ])(i);
  }
  function fix_write_opts(i) {
    fix_opts_func([
      [
        "cellDates",
        false
      ],
      [
        "bookSST",
        false
      ],
      [
        "bookType",
        "xlsx"
      ],
      [
        "compression",
        false
      ],
      [
        "WTF",
        false
      ]
    ])(i);
  }
  function get_sheet_type(i) {
    return RELS.WS.indexOf(i) > -1 ? "sheet" : i == RELS.CS ? "chart" : i == RELS.DS ? "dialog" : i == RELS.MS ? "macro" : i && i.length ? i : "sheet";
  }
  function safe_parse_wbrels(i, u) {
    if (!i) return 0;
    try {
      i = u.map(function(f) {
        return f.id || (f.id = f.strRelID), [
          f.name,
          i["!id"][f.id].Target,
          get_sheet_type(i["!id"][f.id].Type)
        ];
      });
    } catch {
      return null;
    }
    return !i || i.length === 0 ? null : i;
  }
  function safe_parse_sheet(i, u, d, f, p, m, h, g, v, A, b, E) {
    try {
      m[f] = parse_rels(getzipstr(i, d, true), u);
      var j = getzipdata(i, u), w;
      switch (g) {
        case "sheet":
          w = parse_ws(j, u, p, v, m[f], A, b, E);
          break;
        case "chart":
          if (w = parse_cs(j, u, p, v, m[f], A, b, E), !w || !w["!drawel"]) break;
          var S = resolve_path(w["!drawel"].Target, u), C = get_rels_path(S), _ = parse_drawing(getzipstr(i, S, true), parse_rels(getzipstr(i, C, true), S)), R = resolve_path(_, S), D = get_rels_path(R);
          w = parse_chart(getzipstr(i, R, true), R, v, parse_rels(getzipstr(i, D, true), R), A, w);
          break;
        case "macro":
          w = parse_ms(j, u, p, v, m[f], A, b, E);
          break;
        case "dialog":
          w = parse_ds(j, u, p, v, m[f], A, b, E);
          break;
        default:
          throw new Error("Unrecognized sheet type " + g);
      }
      h[f] = w;
      var T = [];
      m && m[f] && keys$1(m[f]).forEach(function(O) {
        var M = "";
        if (m[f][O].Type == RELS.CMNT) {
          M = resolve_path(m[f][O].Target, u);
          var H = parse_cmnt(getzipdata(i, M, true), M, v);
          if (!H || !H.length) return;
          sheet_insert_comments(w, H, false);
        }
        m[f][O].Type == RELS.TCMNT && (M = resolve_path(m[f][O].Target, u), T = T.concat(parse_tcmnt_xml(getzipdata(i, M, true), v)));
      }), T && T.length && sheet_insert_comments(w, T, true, v.people || []);
    } catch (O) {
      if (v.WTF) throw O;
    }
  }
  function strip_front_slash(i) {
    return i.charAt(0) == "/" ? i.slice(1) : i;
  }
  function parse_zip(i, u) {
    if (make_ssf(), u = u || {}, fix_read_opts(u), safegetzipfile(i, "META-INF/manifest.xml") || safegetzipfile(i, "objectdata.xml")) return parse_ods(i, u);
    if (safegetzipfile(i, "Index/Document.iwa")) {
      if (typeof Uint8Array > "u") throw new Error("NUMBERS file parsing requires Uint8Array support");
      if (typeof parse_numbers_iwa < "u") {
        if (i.FileIndex) return parse_numbers_iwa(i);
        var d = CFB.utils.cfb_new();
        return zipentries(i).forEach(function(he) {
          zip_add_file(d, he, getzipbin(i, he));
        }), parse_numbers_iwa(d);
      }
      throw new Error("Unsupported NUMBERS file");
    }
    if (!safegetzipfile(i, "[Content_Types].xml")) throw safegetzipfile(i, "index.xml.gz") ? new Error("Unsupported NUMBERS 08 file") : safegetzipfile(i, "index.xml") ? new Error("Unsupported NUMBERS 09 file") : new Error("Unsupported ZIP file");
    var f = zipentries(i), p = parse_ct(getzipstr(i, "[Content_Types].xml")), m = false, h, g;
    if (p.workbooks.length === 0 && (g = "xl/workbook.xml", getzipdata(i, g, true) && p.workbooks.push(g)), p.workbooks.length === 0) {
      if (g = "xl/workbook.bin", !getzipdata(i, g, true)) throw new Error("Could not find workbook");
      p.workbooks.push(g), m = true;
    }
    p.workbooks[0].slice(-3) == "bin" && (m = true);
    var v = {}, A = {};
    if (!u.bookSheets && !u.bookProps) {
      if (strs = [], p.sst) try {
        strs = parse_sst(getzipdata(i, strip_front_slash(p.sst)), p.sst, u);
      } catch (he) {
        if (u.WTF) throw he;
      }
      u.cellStyles && p.themes.length && (v = parse_theme(getzipstr(i, p.themes[0].replace(/^\//, ""), true) || "", p.themes[0], u)), p.style && (A = parse_sty(getzipdata(i, strip_front_slash(p.style)), p.style, v, u));
    }
    p.links.map(function(he) {
      try {
        var Ae = parse_rels(getzipstr(i, get_rels_path(strip_front_slash(he))), he);
        return parse_xlink(getzipdata(i, strip_front_slash(he)), Ae, he, u);
      } catch {
      }
    });
    var b = parse_wb(getzipdata(i, strip_front_slash(p.workbooks[0])), p.workbooks[0], u), E = {}, j = "";
    p.coreprops.length && (j = getzipdata(i, strip_front_slash(p.coreprops[0]), true), j && (E = parse_core_props(j)), p.extprops.length !== 0 && (j = getzipdata(i, strip_front_slash(p.extprops[0]), true), j && parse_ext_props(j, E, u)));
    var w = {};
    (!u.bookSheets || u.bookProps) && p.custprops.length !== 0 && (j = getzipstr(i, strip_front_slash(p.custprops[0]), true), j && (w = parse_cust_props(j, u)));
    var S = {};
    if ((u.bookSheets || u.bookProps) && (b.Sheets ? h = b.Sheets.map(function(Ae) {
      return Ae.name;
    }) : E.Worksheets && E.SheetNames.length > 0 && (h = E.SheetNames), u.bookProps && (S.Props = E, S.Custprops = w), u.bookSheets && typeof h < "u" && (S.SheetNames = h), u.bookSheets ? S.SheetNames : u.bookProps)) return S;
    h = {};
    var C = {};
    u.bookDeps && p.calcchain && (C = parse_cc(getzipdata(i, strip_front_slash(p.calcchain)), p.calcchain));
    var _ = 0, R = {}, D, T;
    {
      var O = b.Sheets;
      E.Worksheets = O.length, E.SheetNames = [];
      for (var M = 0; M != O.length; ++M) E.SheetNames[M] = O[M].name;
    }
    var H = m ? "bin" : "xml", Y = p.workbooks[0].lastIndexOf("/"), ee = (p.workbooks[0].slice(0, Y + 1) + "_rels/" + p.workbooks[0].slice(Y + 1) + ".rels").replace(/^\//, "");
    safegetzipfile(i, ee) || (ee = "xl/_rels/workbook." + H + ".rels");
    var ne = parse_rels(getzipstr(i, ee, true), ee.replace(/_rels.*/, "s5s"));
    (p.metadata || []).length >= 1 && (u.xlmeta = parse_xlmeta(getzipdata(i, strip_front_slash(p.metadata[0])), p.metadata[0], u)), (p.people || []).length >= 1 && (u.people = parse_people_xml(getzipdata(i, strip_front_slash(p.people[0])), u)), ne && (ne = safe_parse_wbrels(ne, b.Sheets));
    var ie = getzipdata(i, "xl/worksheets/sheet.xml", true) ? 1 : 0;
    e: for (_ = 0; _ != E.Worksheets; ++_) {
      var se = "sheet";
      if (ne && ne[_] ? (D = "xl/" + ne[_][1].replace(/[\/]?xl\//, ""), safegetzipfile(i, D) || (D = ne[_][1]), safegetzipfile(i, D) || (D = ee.replace(/_rels\/.*$/, "") + ne[_][1]), se = ne[_][2]) : (D = "xl/worksheets/sheet" + (_ + 1 - ie) + "." + H, D = D.replace(/sheet0\./, "sheet.")), T = D.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), u && u.sheets != null) switch (typeof u.sheets) {
        case "number":
          if (_ != u.sheets) continue e;
          break;
        case "string":
          if (E.SheetNames[_].toLowerCase() != u.sheets.toLowerCase()) continue e;
          break;
        default:
          if (Array.isArray && Array.isArray(u.sheets)) {
            for (var fe = false, de = 0; de != u.sheets.length; ++de) typeof u.sheets[de] == "number" && u.sheets[de] == _ && (fe = 1), typeof u.sheets[de] == "string" && u.sheets[de].toLowerCase() == E.SheetNames[_].toLowerCase() && (fe = 1);
            if (!fe) continue e;
          }
      }
      safe_parse_sheet(i, D, T, E.SheetNames[_], _, R, h, se, u, b, v, A);
    }
    return S = {
      Directory: p,
      Workbook: b,
      Props: E,
      Custprops: w,
      Deps: C,
      Sheets: h,
      SheetNames: E.SheetNames,
      Strings: strs,
      Styles: A,
      Themes: v,
      SSF: dup(table_fmt)
    }, u && u.bookFiles && (i.files ? (S.keys = f, S.files = i.files) : (S.keys = [], S.files = {}, i.FullPaths.forEach(function(he, Ae) {
      he = he.replace(/^Root Entry[\/]/, ""), S.keys.push(he), S.files[he] = i.FileIndex[Ae];
    }))), u && u.bookVBA && (p.vba.length > 0 ? S.vbaraw = getzipdata(i, strip_front_slash(p.vba[0]), true) : p.defaults && p.defaults.bin === CT_VBA && (S.vbaraw = getzipdata(i, "xl/vbaProject.bin", true))), S;
  }
  function parse_xlsxcfb(i, u) {
    var d = u || {}, f = "Workbook", p = CFB.find(i, f);
    try {
      if (f = "/!DataSpaces/Version", p = CFB.find(i, f), !p || !p.content) throw new Error("ECMA-376 Encrypted file missing " + f);
      if (parse_DataSpaceVersionInfo(p.content), f = "/!DataSpaces/DataSpaceMap", p = CFB.find(i, f), !p || !p.content) throw new Error("ECMA-376 Encrypted file missing " + f);
      var m = parse_DataSpaceMap(p.content);
      if (m.length !== 1 || m[0].comps.length !== 1 || m[0].comps[0].t !== 0 || m[0].name !== "StrongEncryptionDataSpace" || m[0].comps[0].v !== "EncryptedPackage") throw new Error("ECMA-376 Encrypted file bad " + f);
      if (f = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", p = CFB.find(i, f), !p || !p.content) throw new Error("ECMA-376 Encrypted file missing " + f);
      var h = parse_DataSpaceDefinition(p.content);
      if (h.length != 1 || h[0] != "StrongEncryptionTransform") throw new Error("ECMA-376 Encrypted file bad " + f);
      if (f = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", p = CFB.find(i, f), !p || !p.content) throw new Error("ECMA-376 Encrypted file missing " + f);
      parse_Primary(p.content);
    } catch {
    }
    if (f = "/EncryptionInfo", p = CFB.find(i, f), !p || !p.content) throw new Error("ECMA-376 Encrypted file missing " + f);
    var g = parse_EncryptionInfo(p.content);
    if (f = "/EncryptedPackage", p = CFB.find(i, f), !p || !p.content) throw new Error("ECMA-376 Encrypted file missing " + f);
    if (g[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(g[1], p.content, d.password || "", d);
    if (g[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(g[1], p.content, d.password || "", d);
    throw new Error("File is password-protected");
  }
  function write_zip(i, u) {
    return u.bookType == "ods" ? write_ods(i, u) : u.bookType == "numbers" ? write_numbers_iwa(i, u) : u.bookType == "xlsb" ? write_zip_xlsxb(i, u) : write_zip_xlsx(i, u);
  }
  function write_zip_xlsxb(i, u) {
    _shapeid = 1024, i && !i.SSF && (i.SSF = dup(table_fmt)), i && i.SSF && (make_ssf(), SSF_load_table(i.SSF), u.revssf = evert_num(i.SSF), u.revssf[i.SSF[65535]] = 0, u.ssf = i.SSF), u.rels = {}, u.wbrels = {}, u.Strings = [], u.Strings.Count = 0, u.Strings.Unique = 0, browser_has_Map ? u.revStrings = /* @__PURE__ */ new Map() : (u.revStrings = {}, u.revStrings.foo = [], delete u.revStrings.foo);
    var d = u.bookType == "xlsb" ? "bin" : "xml", f = VBAFMTS.indexOf(u.bookType) > -1, p = new_ct();
    fix_write_opts(u = u || {});
    var m = zip_new(), h = "", g = 0;
    if (u.cellXfs = [], get_cell_style(u.cellXfs, {}, {
      revssf: {
        General: 0
      }
    }), i.Props || (i.Props = {}), h = "docProps/core.xml", zip_add_file(m, h, write_core_props(i.Props, u)), p.coreprops.push(h), add_rels(u.rels, 2, h, RELS.CORE_PROPS), h = "docProps/app.xml", !(i.Props && i.Props.SheetNames)) if (!i.Workbook || !i.Workbook.Sheets) i.Props.SheetNames = i.SheetNames;
    else {
      for (var v = [], A = 0; A < i.SheetNames.length; ++A) (i.Workbook.Sheets[A] || {}).Hidden != 2 && v.push(i.SheetNames[A]);
      i.Props.SheetNames = v;
    }
    for (i.Props.Worksheets = i.Props.SheetNames.length, zip_add_file(m, h, write_ext_props(i.Props)), p.extprops.push(h), add_rels(u.rels, 3, h, RELS.EXT_PROPS), i.Custprops !== i.Props && keys$1(i.Custprops || {}).length > 0 && (h = "docProps/custom.xml", zip_add_file(m, h, write_cust_props(i.Custprops)), p.custprops.push(h), add_rels(u.rels, 4, h, RELS.CUST_PROPS)), g = 1; g <= i.SheetNames.length; ++g) {
      var b = {
        "!id": {}
      }, E = i.Sheets[i.SheetNames[g - 1]], j = (E || {})["!type"] || "sheet";
      switch (j) {
        case "chart":
        default:
          h = "xl/worksheets/sheet" + g + "." + d, zip_add_file(m, h, write_ws(g - 1, h, u, i, b)), p.sheets.push(h), add_rels(u.wbrels, -1, "worksheets/sheet" + g + "." + d, RELS.WS[0]);
      }
      if (E) {
        var w = E["!comments"], S = false, C = "";
        w && w.length > 0 && (C = "xl/comments" + g + "." + d, zip_add_file(m, C, write_cmnt(w, C)), p.comments.push(C), add_rels(b, -1, "../comments" + g + "." + d, RELS.CMNT), S = true), E["!legacy"] && S && zip_add_file(m, "xl/drawings/vmlDrawing" + g + ".vml", write_comments_vml(g, E["!comments"])), delete E["!comments"], delete E["!legacy"];
      }
      b["!id"].rId1 && zip_add_file(m, get_rels_path(h), write_rels(b));
    }
    return u.Strings != null && u.Strings.length > 0 && (h = "xl/sharedStrings." + d, zip_add_file(m, h, write_sst(u.Strings, h, u)), p.strs.push(h), add_rels(u.wbrels, -1, "sharedStrings." + d, RELS.SST)), h = "xl/workbook." + d, zip_add_file(m, h, write_wb(i, h)), p.workbooks.push(h), add_rels(u.rels, 1, h, RELS.WB), h = "xl/theme/theme1.xml", zip_add_file(m, h, write_theme(i.Themes, u)), p.themes.push(h), add_rels(u.wbrels, -1, "theme/theme1.xml", RELS.THEME), h = "xl/styles." + d, zip_add_file(m, h, write_sty(i, h, u)), p.styles.push(h), add_rels(u.wbrels, -1, "styles." + d, RELS.STY), i.vbaraw && f && (h = "xl/vbaProject.bin", zip_add_file(m, h, i.vbaraw), p.vba.push(h), add_rels(u.wbrels, -1, "vbaProject.bin", RELS.VBA)), h = "xl/metadata." + d, zip_add_file(m, h, write_xlmeta(h)), p.metadata.push(h), add_rels(u.wbrels, -1, "metadata." + d, RELS.XLMETA), zip_add_file(m, "[Content_Types].xml", write_ct(p, u)), zip_add_file(m, "_rels/.rels", write_rels(u.rels)), zip_add_file(m, "xl/_rels/workbook." + d + ".rels", write_rels(u.wbrels)), delete u.revssf, delete u.ssf, m;
  }
  function write_zip_xlsx(i, u) {
    _shapeid = 1024, i && !i.SSF && (i.SSF = dup(table_fmt)), i && i.SSF && (make_ssf(), SSF_load_table(i.SSF), u.revssf = evert_num(i.SSF), u.revssf[i.SSF[65535]] = 0, u.ssf = i.SSF), u.rels = {}, u.wbrels = {}, u.Strings = [], u.Strings.Count = 0, u.Strings.Unique = 0, browser_has_Map ? u.revStrings = /* @__PURE__ */ new Map() : (u.revStrings = {}, u.revStrings.foo = [], delete u.revStrings.foo);
    var d = "xml", f = VBAFMTS.indexOf(u.bookType) > -1, p = new_ct();
    fix_write_opts(u = u || {});
    var m = zip_new(), h = "", g = 0;
    if (u.cellXfs = [], get_cell_style(u.cellXfs, {}, {
      revssf: {
        General: 0
      }
    }), i.Props || (i.Props = {}), h = "docProps/core.xml", zip_add_file(m, h, write_core_props(i.Props, u)), p.coreprops.push(h), add_rels(u.rels, 2, h, RELS.CORE_PROPS), h = "docProps/app.xml", !(i.Props && i.Props.SheetNames)) if (!i.Workbook || !i.Workbook.Sheets) i.Props.SheetNames = i.SheetNames;
    else {
      for (var v = [], A = 0; A < i.SheetNames.length; ++A) (i.Workbook.Sheets[A] || {}).Hidden != 2 && v.push(i.SheetNames[A]);
      i.Props.SheetNames = v;
    }
    i.Props.Worksheets = i.Props.SheetNames.length, zip_add_file(m, h, write_ext_props(i.Props)), p.extprops.push(h), add_rels(u.rels, 3, h, RELS.EXT_PROPS), i.Custprops !== i.Props && keys$1(i.Custprops || {}).length > 0 && (h = "docProps/custom.xml", zip_add_file(m, h, write_cust_props(i.Custprops)), p.custprops.push(h), add_rels(u.rels, 4, h, RELS.CUST_PROPS));
    var b = [
      "SheetJ5"
    ];
    for (u.tcid = 0, g = 1; g <= i.SheetNames.length; ++g) {
      var E = {
        "!id": {}
      }, j = i.Sheets[i.SheetNames[g - 1]], w = (j || {})["!type"] || "sheet";
      switch (w) {
        case "chart":
        default:
          h = "xl/worksheets/sheet" + g + "." + d, zip_add_file(m, h, write_ws_xml(g - 1, u, i, E)), p.sheets.push(h), add_rels(u.wbrels, -1, "worksheets/sheet" + g + "." + d, RELS.WS[0]);
      }
      if (j) {
        var S = j["!comments"], C = false, _ = "";
        if (S && S.length > 0) {
          var R = false;
          S.forEach(function(D) {
            D[1].forEach(function(T) {
              T.T == true && (R = true);
            });
          }), R && (_ = "xl/threadedComments/threadedComment" + g + "." + d, zip_add_file(m, _, write_tcmnt_xml(S, b, u)), p.threadedcomments.push(_), add_rels(E, -1, "../threadedComments/threadedComment" + g + "." + d, RELS.TCMNT)), _ = "xl/comments" + g + "." + d, zip_add_file(m, _, write_comments_xml(S)), p.comments.push(_), add_rels(E, -1, "../comments" + g + "." + d, RELS.CMNT), C = true;
        }
        j["!legacy"] && C && zip_add_file(m, "xl/drawings/vmlDrawing" + g + ".vml", write_comments_vml(g, j["!comments"])), delete j["!comments"], delete j["!legacy"];
      }
      E["!id"].rId1 && zip_add_file(m, get_rels_path(h), write_rels(E));
    }
    return u.Strings != null && u.Strings.length > 0 && (h = "xl/sharedStrings." + d, zip_add_file(m, h, write_sst_xml(u.Strings, u)), p.strs.push(h), add_rels(u.wbrels, -1, "sharedStrings." + d, RELS.SST)), h = "xl/workbook." + d, zip_add_file(m, h, write_wb_xml(i)), p.workbooks.push(h), add_rels(u.rels, 1, h, RELS.WB), h = "xl/theme/theme1.xml", zip_add_file(m, h, write_theme(i.Themes, u)), p.themes.push(h), add_rels(u.wbrels, -1, "theme/theme1.xml", RELS.THEME), h = "xl/styles." + d, zip_add_file(m, h, write_sty_xml(i, u)), p.styles.push(h), add_rels(u.wbrels, -1, "styles." + d, RELS.STY), i.vbaraw && f && (h = "xl/vbaProject.bin", zip_add_file(m, h, i.vbaraw), p.vba.push(h), add_rels(u.wbrels, -1, "vbaProject.bin", RELS.VBA)), h = "xl/metadata." + d, zip_add_file(m, h, write_xlmeta_xml()), p.metadata.push(h), add_rels(u.wbrels, -1, "metadata." + d, RELS.XLMETA), b.length > 1 && (h = "xl/persons/person.xml", zip_add_file(m, h, write_people_xml(b)), p.people.push(h), add_rels(u.wbrels, -1, "persons/person.xml", RELS.PEOPLE)), zip_add_file(m, "[Content_Types].xml", write_ct(p, u)), zip_add_file(m, "_rels/.rels", write_rels(u.rels)), zip_add_file(m, "xl/_rels/workbook." + d + ".rels", write_rels(u.wbrels)), delete u.revssf, delete u.ssf, m;
  }
  function firstbyte(i, u) {
    var d = "";
    switch ((u || {}).type || "base64") {
      case "buffer":
        return [
          i[0],
          i[1],
          i[2],
          i[3],
          i[4],
          i[5],
          i[6],
          i[7]
        ];
      case "base64":
        d = Base64_decode(i.slice(0, 12));
        break;
      case "binary":
        d = i;
        break;
      case "array":
        return [
          i[0],
          i[1],
          i[2],
          i[3],
          i[4],
          i[5],
          i[6],
          i[7]
        ];
      default:
        throw new Error("Unrecognized type " + (u && u.type || "undefined"));
    }
    return [
      d.charCodeAt(0),
      d.charCodeAt(1),
      d.charCodeAt(2),
      d.charCodeAt(3),
      d.charCodeAt(4),
      d.charCodeAt(5),
      d.charCodeAt(6),
      d.charCodeAt(7)
    ];
  }
  function read_cfb(i, u) {
    return CFB.find(i, "EncryptedPackage") ? parse_xlsxcfb(i, u) : parse_xlscfb(i, u);
  }
  function read_zip(i, u) {
    var d, f = i, p = u || {};
    return p.type || (p.type = has_buf && Buffer.isBuffer(i) ? "buffer" : "base64"), d = zip_read(f, p), parse_zip(d, p);
  }
  function read_plaintext(i, u) {
    var d = 0;
    e: for (; d < i.length; ) switch (i.charCodeAt(d)) {
      case 10:
      case 13:
      case 32:
        ++d;
        break;
      case 60:
        return parse_xlml(i.slice(d), u);
      default:
        break e;
    }
    return PRN.to_workbook(i, u);
  }
  function read_plaintext_raw(i, u) {
    var d = "", f = firstbyte(i, u);
    switch (u.type) {
      case "base64":
        d = Base64_decode(i);
        break;
      case "binary":
        d = i;
        break;
      case "buffer":
        d = i.toString("binary");
        break;
      case "array":
        d = cc2str(i);
        break;
      default:
        throw new Error("Unrecognized type " + u.type);
    }
    return f[0] == 239 && f[1] == 187 && f[2] == 191 && (d = utf8read(d)), u.type = "binary", read_plaintext(d, u);
  }
  function read_utf16(i, u) {
    var d = i;
    return u.type == "base64" && (d = Base64_decode(d)), d = $cptable.utils.decode(1200, d.slice(2), "str"), u.type = "binary", read_plaintext(d, u);
  }
  function bstrify(i) {
    return i.match(/[^\x00-\x7F]/) ? utf8write(i) : i;
  }
  function read_prn(i, u, d, f) {
    return f ? (d.type = "string", PRN.to_workbook(i, d)) : PRN.to_workbook(u, d);
  }
  function readSync(i, u) {
    reset_cp();
    var d = u || {};
    if (typeof ArrayBuffer < "u" && i instanceof ArrayBuffer) return readSync(new Uint8Array(i), (d = dup(d), d.type = "array", d));
    typeof Uint8Array < "u" && i instanceof Uint8Array && !d.type && (d.type = typeof Deno < "u" ? "buffer" : "array");
    var f = i, p = [
      0,
      0,
      0,
      0
    ], m = false;
    if (d.cellStyles && (d.cellNF = true, d.sheetStubs = true), _ssfopts = {}, d.dateNF && (_ssfopts.dateNF = d.dateNF), d.type || (d.type = has_buf && Buffer.isBuffer(i) ? "buffer" : "base64"), d.type == "file" && (d.type = has_buf ? "buffer" : "binary", f = read_binary(i), typeof Uint8Array < "u" && !has_buf && (d.type = "array")), d.type == "string" && (m = true, d.type = "binary", d.codepage = 65001, f = bstrify(i)), d.type == "array" && typeof Uint8Array < "u" && i instanceof Uint8Array && typeof ArrayBuffer < "u") {
      var h = new ArrayBuffer(3), g = new Uint8Array(h);
      if (g.foo = "bar", !g.foo) return d = dup(d), d.type = "array", readSync(ab2a(f), d);
    }
    switch ((p = firstbyte(f, d))[0]) {
      case 208:
        if (p[1] === 207 && p[2] === 17 && p[3] === 224 && p[4] === 161 && p[5] === 177 && p[6] === 26 && p[7] === 225) return read_cfb(CFB.read(f, d), d);
        break;
      case 9:
        if (p[1] <= 8) return parse_xlscfb(f, d);
        break;
      case 60:
        return parse_xlml(f, d);
      case 73:
        if (p[1] === 73 && p[2] === 42 && p[3] === 0) throw new Error("TIFF Image File is not a spreadsheet");
        if (p[1] === 68) return read_wb_ID(f, d);
        break;
      case 84:
        if (p[1] === 65 && p[2] === 66 && p[3] === 76) return DIF.to_workbook(f, d);
        break;
      case 80:
        return p[1] === 75 && p[2] < 9 && p[3] < 9 ? read_zip(f, d) : read_prn(i, f, d, m);
      case 239:
        return p[3] === 60 ? parse_xlml(f, d) : read_prn(i, f, d, m);
      case 255:
        if (p[1] === 254) return read_utf16(f, d);
        if (p[1] === 0 && p[2] === 2 && p[3] === 0) return WK_.to_workbook(f, d);
        break;
      case 0:
        if (p[1] === 0 && (p[2] >= 2 && p[3] === 0 || p[2] === 0 && (p[3] === 8 || p[3] === 9))) return WK_.to_workbook(f, d);
        break;
      case 3:
      case 131:
      case 139:
      case 140:
        return DBF.to_workbook(f, d);
      case 123:
        if (p[1] === 92 && p[2] === 114 && p[3] === 116) return RTF.to_workbook(f, d);
        break;
      case 10:
      case 13:
      case 32:
        return read_plaintext_raw(f, d);
      case 137:
        if (p[1] === 80 && p[2] === 78 && p[3] === 71) throw new Error("PNG Image File is not a spreadsheet");
        break;
    }
    return DBF_SUPPORTED_VERSIONS.indexOf(p[0]) > -1 && p[2] <= 12 && p[3] <= 31 ? DBF.to_workbook(f, d) : read_prn(i, f, d, m);
  }
  function write_cfb_ctr(i, u) {
    switch (u.type) {
      case "base64":
      case "binary":
        break;
      case "buffer":
      case "array":
        u.type = "";
        break;
      case "file":
        return write_dl(u.file, CFB.write(i, {
          type: has_buf ? "buffer" : ""
        }));
      case "string":
        throw new Error("'string' output type invalid for '" + u.bookType + "' files");
      default:
        throw new Error("Unrecognized type " + u.type);
    }
    return CFB.write(i, u);
  }
  function write_zip_type(i, u) {
    var d = dup(u || {}), f = write_zip(i, d);
    return write_zip_denouement(f, d);
  }
  function write_zip_denouement(i, u) {
    var d = {}, f = has_buf ? "nodebuffer" : typeof Uint8Array < "u" ? "array" : "string";
    if (u.compression && (d.compression = "DEFLATE"), u.password) d.type = f;
    else switch (u.type) {
      case "base64":
        d.type = "base64";
        break;
      case "binary":
        d.type = "string";
        break;
      case "string":
        throw new Error("'string' output type invalid for '" + u.bookType + "' files");
      case "buffer":
      case "file":
        d.type = f;
        break;
      default:
        throw new Error("Unrecognized type " + u.type);
    }
    var p = i.FullPaths ? CFB.write(i, {
      fileType: "zip",
      type: {
        nodebuffer: "buffer",
        string: "binary"
      }[d.type] || d.type,
      compression: !!u.compression
    }) : i.generate(d);
    if (typeof Deno < "u" && typeof p == "string") {
      if (u.type == "binary" || u.type == "base64") return p;
      p = new Uint8Array(s2ab(p));
    }
    return u.password && typeof encrypt_agile < "u" ? write_cfb_ctr(encrypt_agile(p, u.password), u) : u.type === "file" ? write_dl(u.file, p) : u.type == "string" ? utf8read(p) : p;
  }
  function write_cfb_type(i, u) {
    var d = u || {}, f = write_xlscfb(i, d);
    return write_cfb_ctr(f, d);
  }
  function write_string_type(i, u, d) {
    d || (d = "");
    var f = d + i;
    switch (u.type) {
      case "base64":
        return Base64_encode(utf8write(f));
      case "binary":
        return utf8write(f);
      case "string":
        return i;
      case "file":
        return write_dl(u.file, f, "utf8");
      case "buffer":
        return has_buf ? Buffer_from(f, "utf8") : typeof TextEncoder < "u" ? new TextEncoder().encode(f) : write_string_type(f, {
          type: "binary"
        }).split("").map(function(p) {
          return p.charCodeAt(0);
        });
    }
    throw new Error("Unrecognized type " + u.type);
  }
  function write_stxt_type(i, u) {
    switch (u.type) {
      case "base64":
        return Base64_encode(i);
      case "binary":
        return i;
      case "string":
        return i;
      case "file":
        return write_dl(u.file, i, "binary");
      case "buffer":
        return has_buf ? Buffer_from(i, "binary") : i.split("").map(function(d) {
          return d.charCodeAt(0);
        });
    }
    throw new Error("Unrecognized type " + u.type);
  }
  function write_binary_type(i, u) {
    switch (u.type) {
      case "string":
      case "base64":
      case "binary":
        for (var d = "", f = 0; f < i.length; ++f) d += String.fromCharCode(i[f]);
        return u.type == "base64" ? Base64_encode(d) : u.type == "string" ? utf8read(d) : d;
      case "file":
        return write_dl(u.file, i);
      case "buffer":
        return i;
      default:
        throw new Error("Unrecognized type " + u.type);
    }
  }
  function writeSync(i, u) {
    reset_cp(), check_wb(i);
    var d = dup(u || {});
    if (d.cellStyles && (d.cellNF = true, d.sheetStubs = true), d.type == "array") {
      d.type = "binary";
      var f = writeSync(i, d);
      return d.type = "array", s2ab(f);
    }
    var p = 0;
    if (d.sheet && (typeof d.sheet == "number" ? p = d.sheet : p = i.SheetNames.indexOf(d.sheet), !i.SheetNames[p])) throw new Error("Sheet not found: " + d.sheet + " : " + typeof d.sheet);
    switch (d.bookType || "xlsb") {
      case "xml":
      case "xlml":
        return write_string_type(write_xlml(i, d), d);
      case "slk":
      case "sylk":
        return write_string_type(SYLK.from_sheet(i.Sheets[i.SheetNames[p]], d), d);
      case "htm":
      case "html":
        return write_string_type(sheet_to_html(i.Sheets[i.SheetNames[p]], d), d);
      case "txt":
        return write_stxt_type(sheet_to_txt(i.Sheets[i.SheetNames[p]], d), d);
      case "csv":
        return write_string_type(sheet_to_csv(i.Sheets[i.SheetNames[p]], d), d, "\uFEFF");
      case "dif":
        return write_string_type(DIF.from_sheet(i.Sheets[i.SheetNames[p]], d), d);
      case "dbf":
        return write_binary_type(DBF.from_sheet(i.Sheets[i.SheetNames[p]], d), d);
      case "prn":
        return write_string_type(PRN.from_sheet(i.Sheets[i.SheetNames[p]], d), d);
      case "rtf":
        return write_string_type(RTF.from_sheet(i.Sheets[i.SheetNames[p]], d), d);
      case "eth":
        return write_string_type(ETH.from_sheet(i.Sheets[i.SheetNames[p]], d), d);
      case "fods":
        return write_string_type(write_ods(i, d), d);
      case "wk1":
        return write_binary_type(WK_.sheet_to_wk1(i.Sheets[i.SheetNames[p]], d), d);
      case "wk3":
        return write_binary_type(WK_.book_to_wk3(i, d), d);
      case "biff2":
        d.biff || (d.biff = 2);
      case "biff3":
        d.biff || (d.biff = 3);
      case "biff4":
        return d.biff || (d.biff = 4), write_binary_type(write_biff_buf(i, d), d);
      case "biff5":
        d.biff || (d.biff = 5);
      case "biff8":
      case "xla":
      case "xls":
        return d.biff || (d.biff = 8), write_cfb_type(i, d);
      case "xlsx":
      case "xlsm":
      case "xlam":
      case "xlsb":
      case "numbers":
      case "ods":
        return write_zip_type(i, d);
      default:
        throw new Error("Unrecognized bookType |" + d.bookType + "|");
    }
  }
  function resolve_book_type(i) {
    if (!i.bookType) {
      var u = {
        xls: "biff8",
        htm: "html",
        slk: "sylk",
        socialcalc: "eth",
        Sh33tJS: "WTF"
      }, d = i.file.slice(i.file.lastIndexOf(".")).toLowerCase();
      d.match(/^\.[a-z]+$/) && (i.bookType = d.slice(1)), i.bookType = u[i.bookType] || i.bookType;
    }
  }
  function writeFileSync(i, u, d) {
    var f = {};
    return f.type = "file", f.file = u, resolve_book_type(f), writeSync(i, f);
  }
  function make_json_row(i, u, d, f, p, m, h, g) {
    var v = encode_row(d), A = g.defval, b = g.raw || !Object.prototype.hasOwnProperty.call(g, "raw"), E = true, j = p === 1 ? [] : {};
    if (p !== 1) if (Object.defineProperty) try {
      Object.defineProperty(j, "__rowNum__", {
        value: d,
        enumerable: false
      });
    } catch {
      j.__rowNum__ = d;
    }
    else j.__rowNum__ = d;
    if (!h || i[d]) for (var w = u.s.c; w <= u.e.c; ++w) {
      var S = h ? i[d][w] : i[f[w] + v];
      if (S === void 0 || S.t === void 0) {
        if (A === void 0) continue;
        m[w] != null && (j[m[w]] = A);
        continue;
      }
      var C = S.v;
      switch (S.t) {
        case "z":
          if (C == null) break;
          continue;
        case "e":
          C = C == 0 ? null : void 0;
          break;
        case "s":
        case "d":
        case "b":
        case "n":
          break;
        default:
          throw new Error("unrecognized type " + S.t);
      }
      if (m[w] != null) {
        if (C == null) if (S.t == "e" && C === null) j[m[w]] = null;
        else if (A !== void 0) j[m[w]] = A;
        else if (b && C === null) j[m[w]] = null;
        else continue;
        else j[m[w]] = b && (S.t !== "n" || S.t === "n" && g.rawNumbers !== false) ? C : format_cell(S, C, g);
        C != null && (E = false);
      }
    }
    return {
      row: j,
      isempty: E
    };
  }
  function sheet_to_json(i, u) {
    if (i == null || i["!ref"] == null) return [];
    var d = {
      t: "n",
      v: 0
    }, f = 0, p = 1, m = [], h = 0, g = "", v = {
      s: {
        r: 0,
        c: 0
      },
      e: {
        r: 0,
        c: 0
      }
    }, A = u || {}, b = A.range != null ? A.range : i["!ref"];
    switch (A.header === 1 ? f = 1 : A.header === "A" ? f = 2 : Array.isArray(A.header) ? f = 3 : A.header == null && (f = 0), typeof b) {
      case "string":
        v = safe_decode_range(b);
        break;
      case "number":
        v = safe_decode_range(i["!ref"]), v.s.r = b;
        break;
      default:
        v = b;
    }
    f > 0 && (p = 0);
    var E = encode_row(v.s.r), j = [], w = [], S = 0, C = 0, _ = Array.isArray(i), R = v.s.r, D = 0, T = {};
    _ && !i[R] && (i[R] = []);
    var O = A.skipHidden && i["!cols"] || [], M = A.skipHidden && i["!rows"] || [];
    for (D = v.s.c; D <= v.e.c; ++D) if (!(O[D] || {}).hidden) switch (j[D] = encode_col(D), d = _ ? i[R][D] : i[j[D] + E], f) {
      case 1:
        m[D] = D - v.s.c;
        break;
      case 2:
        m[D] = j[D];
        break;
      case 3:
        m[D] = A.header[D - v.s.c];
        break;
      default:
        if (d == null && (d = {
          w: "__EMPTY",
          t: "s"
        }), g = h = format_cell(d, null, A), C = T[h] || 0, !C) T[h] = 1;
        else {
          do
            g = h + "_" + C++;
          while (T[g]);
          T[h] = C, T[g] = 1;
        }
        m[D] = g;
    }
    for (R = v.s.r + p; R <= v.e.r; ++R) if (!(M[R] || {}).hidden) {
      var H = make_json_row(i, v, R, j, f, m, _, A);
      (H.isempty === false || (f === 1 ? A.blankrows !== false : A.blankrows)) && (w[S++] = H.row);
    }
    return w.length = S, w;
  }
  var qreg = /"/g;
  function make_csv_row(i, u, d, f, p, m, h, g) {
    for (var v = true, A = [], b = "", E = encode_row(d), j = u.s.c; j <= u.e.c; ++j) if (f[j]) {
      var w = g.dense ? (i[d] || [])[j] : i[f[j] + E];
      if (w == null) b = "";
      else if (w.v != null) {
        v = false, b = "" + (g.rawNumbers && w.t == "n" ? w.v : format_cell(w, null, g));
        for (var S = 0, C = 0; S !== b.length; ++S) if ((C = b.charCodeAt(S)) === p || C === m || C === 34 || g.forceQuotes) {
          b = '"' + b.replace(qreg, '""') + '"';
          break;
        }
        b == "ID" && (b = '"ID"');
      } else w.f != null && !w.F ? (v = false, b = "=" + w.f, b.indexOf(",") >= 0 && (b = '"' + b.replace(qreg, '""') + '"')) : b = "";
      A.push(b);
    }
    return g.blankrows === false && v ? null : A.join(h);
  }
  function sheet_to_csv(i, u) {
    var d = [], f = u ?? {};
    if (i == null || i["!ref"] == null) return "";
    var p = safe_decode_range(i["!ref"]), m = f.FS !== void 0 ? f.FS : ",", h = m.charCodeAt(0), g = f.RS !== void 0 ? f.RS : `
`, v = g.charCodeAt(0), A = new RegExp((m == "|" ? "\\|" : m) + "+$"), b = "", E = [];
    f.dense = Array.isArray(i);
    for (var j = f.skipHidden && i["!cols"] || [], w = f.skipHidden && i["!rows"] || [], S = p.s.c; S <= p.e.c; ++S) (j[S] || {}).hidden || (E[S] = encode_col(S));
    for (var C = 0, _ = p.s.r; _ <= p.e.r; ++_) (w[_] || {}).hidden || (b = make_csv_row(i, p, _, E, h, v, m, f), b != null && (f.strip && (b = b.replace(A, "")), (b || f.blankrows !== false) && d.push((C++ ? g : "") + b)));
    return delete f.dense, d.join("");
  }
  function sheet_to_txt(i, u) {
    u || (u = {}), u.FS = "	", u.RS = `
`;
    var d = sheet_to_csv(i, u);
    return d;
  }
  function sheet_to_formulae(i) {
    var u = "", d, f = "";
    if (i == null || i["!ref"] == null) return [];
    var p = safe_decode_range(i["!ref"]), m = "", h = [], g, v = [], A = Array.isArray(i);
    for (g = p.s.c; g <= p.e.c; ++g) h[g] = encode_col(g);
    for (var b = p.s.r; b <= p.e.r; ++b) for (m = encode_row(b), g = p.s.c; g <= p.e.c; ++g) if (u = h[g] + m, d = A ? (i[b] || [])[g] : i[u], f = "", d !== void 0) {
      if (d.F != null) {
        if (u = d.F, !d.f) continue;
        f = d.f, u.indexOf(":") == -1 && (u = u + ":" + u);
      }
      if (d.f != null) f = d.f;
      else {
        if (d.t == "z") continue;
        if (d.t == "n" && d.v != null) f = "" + d.v;
        else if (d.t == "b") f = d.v ? "TRUE" : "FALSE";
        else if (d.w !== void 0) f = "'" + d.w;
        else {
          if (d.v === void 0) continue;
          d.t == "s" ? f = "'" + d.v : f = "" + d.v;
        }
      }
      v[v.length] = u + "=" + f;
    }
    return v;
  }
  function sheet_add_json(i, u, d) {
    var f = d || {}, p = +!f.skipHeader, m = i || {}, h = 0, g = 0;
    if (m && f.origin != null) if (typeof f.origin == "number") h = f.origin;
    else {
      var v = typeof f.origin == "string" ? decode_cell(f.origin) : f.origin;
      h = v.r, g = v.c;
    }
    var A, b = {
      s: {
        c: 0,
        r: 0
      },
      e: {
        c: g,
        r: h + u.length - 1 + p
      }
    };
    if (m["!ref"]) {
      var E = safe_decode_range(m["!ref"]);
      b.e.c = Math.max(b.e.c, E.e.c), b.e.r = Math.max(b.e.r, E.e.r), h == -1 && (h = E.e.r + 1, b.e.r = h + u.length - 1 + p);
    } else h == -1 && (h = 0, b.e.r = u.length - 1 + p);
    var j = f.header || [], w = 0;
    u.forEach(function(C, _) {
      keys$1(C).forEach(function(R) {
        (w = j.indexOf(R)) == -1 && (j[w = j.length] = R);
        var D = C[R], T = "z", O = "", M = encode_cell({
          c: g + w,
          r: h + _ + p
        });
        A = ws_get_cell_stub(m, M), D && typeof D == "object" && !(D instanceof Date) ? m[M] = D : (typeof D == "number" ? T = "n" : typeof D == "boolean" ? T = "b" : typeof D == "string" ? T = "s" : D instanceof Date ? (T = "d", f.cellDates || (T = "n", D = datenum(D)), O = f.dateNF || table_fmt[14]) : D === null && f.nullError && (T = "e", D = 0), A ? (A.t = T, A.v = D, delete A.w, delete A.R, O && (A.z = O)) : m[M] = A = {
          t: T,
          v: D
        }, O && (A.z = O));
      });
    }), b.e.c = Math.max(b.e.c, g + j.length - 1);
    var S = encode_row(h);
    if (p) for (w = 0; w < j.length; ++w) m[encode_col(w + g) + S] = {
      t: "s",
      v: j[w]
    };
    return m["!ref"] = encode_range(b), m;
  }
  function json_to_sheet(i, u) {
    return sheet_add_json(null, i, u);
  }
  function ws_get_cell_stub(i, u, d) {
    if (typeof u == "string") {
      if (Array.isArray(i)) {
        var f = decode_cell(u);
        return i[f.r] || (i[f.r] = []), i[f.r][f.c] || (i[f.r][f.c] = {
          t: "z"
        });
      }
      return i[u] || (i[u] = {
        t: "z"
      });
    }
    return typeof u != "number" ? ws_get_cell_stub(i, encode_cell(u)) : ws_get_cell_stub(i, encode_cell({
      r: u,
      c: d || 0
    }));
  }
  function wb_sheet_idx(i, u) {
    if (typeof u == "number") {
      if (u >= 0 && i.SheetNames.length > u) return u;
      throw new Error("Cannot find sheet # " + u);
    } else if (typeof u == "string") {
      var d = i.SheetNames.indexOf(u);
      if (d > -1) return d;
      throw new Error("Cannot find sheet name |" + u + "|");
    } else throw new Error("Cannot find sheet |" + u + "|");
  }
  function book_new() {
    return {
      SheetNames: [],
      Sheets: {}
    };
  }
  function book_append_sheet(i, u, d, f) {
    var p = 1;
    if (!d) for (; p <= 65535 && i.SheetNames.indexOf(d = "Sheet" + p) != -1; ++p, d = void 0) ;
    if (!d || i.SheetNames.length >= 65535) throw new Error("Too many worksheets");
    if (f && i.SheetNames.indexOf(d) >= 0) {
      var m = d.match(/(^.*?)(\d+)$/);
      p = m && +m[2] || 0;
      var h = m && m[1] || d;
      for (++p; p <= 65535 && i.SheetNames.indexOf(d = h + p) != -1; ++p) ;
    }
    if (check_ws_name(d), i.SheetNames.indexOf(d) >= 0) throw new Error("Worksheet with name |" + d + "| already exists!");
    return i.SheetNames.push(d), i.Sheets[d] = u, d;
  }
  function book_set_sheet_visibility(i, u, d) {
    i.Workbook || (i.Workbook = {}), i.Workbook.Sheets || (i.Workbook.Sheets = []);
    var f = wb_sheet_idx(i, u);
    switch (i.Workbook.Sheets[f] || (i.Workbook.Sheets[f] = {}), d) {
      case 0:
      case 1:
      case 2:
        break;
      default:
        throw new Error("Bad sheet visibility setting " + d);
    }
    i.Workbook.Sheets[f].Hidden = d;
  }
  function cell_set_number_format(i, u) {
    return i.z = u, i;
  }
  function cell_set_hyperlink(i, u, d) {
    return u ? (i.l = {
      Target: u
    }, d && (i.l.Tooltip = d)) : delete i.l, i;
  }
  function cell_set_internal_link(i, u, d) {
    return cell_set_hyperlink(i, "#" + u, d);
  }
  function cell_add_comment(i, u, d) {
    i.c || (i.c = []), i.c.push({
      t: u,
      a: d || "SheetJS"
    });
  }
  function sheet_set_array_formula(i, u, d, f) {
    for (var p = typeof u != "string" ? u : safe_decode_range(u), m = typeof u == "string" ? u : encode_range(u), h = p.s.r; h <= p.e.r; ++h) for (var g = p.s.c; g <= p.e.c; ++g) {
      var v = ws_get_cell_stub(i, h, g);
      v.t = "n", v.F = m, delete v.v, h == p.s.r && g == p.s.c && (v.f = d, f && (v.D = true));
    }
    return i;
  }
  var utils$1 = {
    encode_col,
    encode_row,
    encode_cell,
    encode_range,
    decode_col,
    decode_row,
    split_cell,
    decode_cell,
    decode_range,
    format_cell,
    sheet_add_aoa,
    sheet_add_json,
    sheet_add_dom,
    aoa_to_sheet,
    json_to_sheet,
    table_to_sheet: parse_dom_table,
    table_to_book,
    sheet_to_csv,
    sheet_to_txt,
    sheet_to_json,
    sheet_to_html,
    sheet_to_formulae,
    sheet_to_row_object_array: sheet_to_json,
    sheet_get_cell: ws_get_cell_stub,
    book_new,
    book_append_sheet,
    book_set_sheet_visibility,
    cell_set_number_format,
    cell_set_hyperlink,
    cell_set_internal_link,
    cell_add_comment,
    sheet_set_array_formula,
    consts: {
      SHEET_VISIBLE: 0,
      SHEET_HIDDEN: 1,
      SHEET_VERY_HIDDEN: 2
    }
  };
export {utils$1,writeFileSync,readSync,writeSync,CFB};
