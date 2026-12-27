export function createViewer({getAugmentedNamespace,__publicField,__privateGet,__privateAdd,__privateSet,__privateMethod,__privateWrapper,requireReact}){
  var lib = {
    exports: {}
  }, core_min = {};
  function commonjsRequire(i) {
    throw new Error('Could not dynamically require "' + i + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
  }
  var pdf = {
    exports: {}
  };
  const __viteBrowserExternal = {}, __viteBrowserExternal$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: __viteBrowserExternal
  }, Symbol.toStringTag, {
    value: "Module"
  })), require$$5 = getAugmentedNamespace(__viteBrowserExternal$1);
  var hasRequiredPdf;
  function requirePdf() {
    return hasRequiredPdf || (hasRequiredPdf = 1, (function(module, exports) {
      (function(u, d) {
        module.exports = u.pdfjsLib = d();
      })(globalThis, () => (() => {
        var __webpack_modules__ = [
          ,
          ((i, u) => {
            var _e2;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.VerbosityLevel = u.Util = u.UnknownErrorException = u.UnexpectedResponseException = u.TextRenderingMode = u.RenderingIntentFlag = u.PromiseCapability = u.PermissionFlag = u.PasswordResponses = u.PasswordException = u.PageActionEventType = u.OPS = u.MissingPDFException = u.MAX_IMAGE_SIZE_TO_CACHE = u.LINE_FACTOR = u.LINE_DESCENT_FACTOR = u.InvalidPDFException = u.ImageKind = u.IDENTITY_MATRIX = u.FormatError = u.FeatureTest = u.FONT_IDENTITY_MATRIX = u.DocumentActionEventType = u.CMapCompressionType = u.BaseException = u.BASELINE_FACTOR = u.AnnotationType = u.AnnotationReplyType = u.AnnotationPrefix = u.AnnotationMode = u.AnnotationFlag = u.AnnotationFieldFlag = u.AnnotationEditorType = u.AnnotationEditorPrefix = u.AnnotationEditorParamsType = u.AnnotationBorderStyleType = u.AnnotationActionEventType = u.AbortException = void 0, u.assert = xe, u.bytesToString = Te, u.createValidAbsoluteUrl = be, u.getModificationDate = mn, u.getUuid = Ir, u.getVerbosityLevel = me, u.info = se, u.isArrayBuffer = lr, u.isArrayEqual = dr, u.isNodeJS = void 0, u.normalizeUnicode = Pr, u.objectFromMap = it, u.objectSize = ut, u.setVerbosityLevel = ge, u.shadow = Ae, u.string32 = jt, u.stringToBytes = Ie, u.stringToPDFString = wr, u.stringToUTF8String = cr, u.unreachable = pe, u.utf8StringToString = _r, u.warn = oe;
            const d = typeof process == "object" && process + "" == "[object process]" && !process.versions.nw && !(process.versions.electron && process.type && process.type !== "browser");
            u.isNodeJS = d;
            const f = [
              1,
              0,
              0,
              1,
              0,
              0
            ];
            u.IDENTITY_MATRIX = f;
            const p = [
              1e-3,
              0,
              0,
              1e-3,
              0,
              0
            ];
            u.FONT_IDENTITY_MATRIX = p;
            const m = 1e7;
            u.MAX_IMAGE_SIZE_TO_CACHE = m;
            const h = 1.35;
            u.LINE_FACTOR = h;
            const g = 0.35;
            u.LINE_DESCENT_FACTOR = g;
            const v = g / h;
            u.BASELINE_FACTOR = v;
            const A = {
              ANY: 1,
              DISPLAY: 2,
              PRINT: 4,
              SAVE: 8,
              ANNOTATIONS_FORMS: 16,
              ANNOTATIONS_STORAGE: 32,
              ANNOTATIONS_DISABLE: 64,
              OPLIST: 256
            };
            u.RenderingIntentFlag = A;
            const b = {
              DISABLE: 0,
              ENABLE: 1,
              ENABLE_FORMS: 2,
              ENABLE_STORAGE: 3
            };
            u.AnnotationMode = b;
            const E = "pdfjs_internal_editor_";
            u.AnnotationEditorPrefix = E;
            const j = {
              DISABLE: -1,
              NONE: 0,
              FREETEXT: 3,
              STAMP: 13,
              INK: 15
            };
            u.AnnotationEditorType = j;
            const w = {
              RESIZE: 1,
              CREATE: 2,
              FREETEXT_SIZE: 11,
              FREETEXT_COLOR: 12,
              FREETEXT_OPACITY: 13,
              INK_COLOR: 21,
              INK_THICKNESS: 22,
              INK_OPACITY: 23
            };
            u.AnnotationEditorParamsType = w;
            const S = {
              PRINT: 4,
              MODIFY_CONTENTS: 8,
              COPY: 16,
              MODIFY_ANNOTATIONS: 32,
              FILL_INTERACTIVE_FORMS: 256,
              COPY_FOR_ACCESSIBILITY: 512,
              ASSEMBLE: 1024,
              PRINT_HIGH_QUALITY: 2048
            };
            u.PermissionFlag = S;
            const C = {
              FILL: 0,
              STROKE: 1,
              FILL_STROKE: 2,
              INVISIBLE: 3,
              FILL_ADD_TO_PATH: 4,
              STROKE_ADD_TO_PATH: 5,
              FILL_STROKE_ADD_TO_PATH: 6,
              ADD_TO_PATH: 7,
              FILL_STROKE_MASK: 3,
              ADD_TO_PATH_FLAG: 4
            };
            u.TextRenderingMode = C;
            const _ = {
              GRAYSCALE_1BPP: 1,
              RGB_24BPP: 2,
              RGBA_32BPP: 3
            };
            u.ImageKind = _;
            const R = {
              TEXT: 1,
              LINK: 2,
              FREETEXT: 3,
              LINE: 4,
              SQUARE: 5,
              CIRCLE: 6,
              POLYGON: 7,
              POLYLINE: 8,
              HIGHLIGHT: 9,
              UNDERLINE: 10,
              SQUIGGLY: 11,
              STRIKEOUT: 12,
              STAMP: 13,
              CARET: 14,
              INK: 15,
              POPUP: 16,
              FILEATTACHMENT: 17,
              SOUND: 18,
              MOVIE: 19,
              WIDGET: 20,
              SCREEN: 21,
              PRINTERMARK: 22,
              TRAPNET: 23,
              WATERMARK: 24,
              THREED: 25,
              REDACT: 26
            };
            u.AnnotationType = R;
            const M = {
              GROUP: "Group",
              REPLY: "R"
            };
            u.AnnotationReplyType = M;
            const T = {
              INVISIBLE: 1,
              HIDDEN: 2,
              PRINT: 4,
              NOZOOM: 8,
              NOROTATE: 16,
              NOVIEW: 32,
              READONLY: 64,
              LOCKED: 128,
              TOGGLENOVIEW: 256,
              LOCKEDCONTENTS: 512
            };
            u.AnnotationFlag = T;
            const D = {
              READONLY: 1,
              REQUIRED: 2,
              NOEXPORT: 4,
              MULTILINE: 4096,
              PASSWORD: 8192,
              NOTOGGLETOOFF: 16384,
              RADIO: 32768,
              PUSHBUTTON: 65536,
              COMBO: 131072,
              EDIT: 262144,
              SORT: 524288,
              FILESELECT: 1048576,
              MULTISELECT: 2097152,
              DONOTSPELLCHECK: 4194304,
              DONOTSCROLL: 8388608,
              COMB: 16777216,
              RICHTEXT: 33554432,
              RADIOSINUNISON: 33554432,
              COMMITONSELCHANGE: 67108864
            };
            u.AnnotationFieldFlag = D;
            const O = {
              SOLID: 1,
              DASHED: 2,
              BEVELED: 3,
              INSET: 4,
              UNDERLINE: 5
            };
            u.AnnotationBorderStyleType = O;
            const q = {
              E: "Mouse Enter",
              X: "Mouse Exit",
              D: "Mouse Down",
              U: "Mouse Up",
              Fo: "Focus",
              Bl: "Blur",
              PO: "PageOpen",
              PC: "PageClose",
              PV: "PageVisible",
              PI: "PageInvisible",
              K: "Keystroke",
              F: "Format",
              V: "Validate",
              C: "Calculate"
            };
            u.AnnotationActionEventType = q;
            const Y = {
              WC: "WillClose",
              WS: "WillSave",
              DS: "DidSave",
              WP: "WillPrint",
              DP: "DidPrint"
            };
            u.DocumentActionEventType = Y;
            const te = {
              O: "PageOpen",
              C: "PageClose"
            };
            u.PageActionEventType = te;
            const ne = {
              ERRORS: 0,
              WARNINGS: 1,
              INFOS: 5
            };
            u.VerbosityLevel = ne;
            const le = {
              NONE: 0,
              BINARY: 1
            };
            u.CMapCompressionType = le;
            const ce = {
              dependency: 1,
              setLineWidth: 2,
              setLineCap: 3,
              setLineJoin: 4,
              setMiterLimit: 5,
              setDash: 6,
              setRenderingIntent: 7,
              setFlatness: 8,
              setGState: 9,
              save: 10,
              restore: 11,
              transform: 12,
              moveTo: 13,
              lineTo: 14,
              curveTo: 15,
              curveTo2: 16,
              curveTo3: 17,
              closePath: 18,
              rectangle: 19,
              stroke: 20,
              closeStroke: 21,
              fill: 22,
              eoFill: 23,
              fillStroke: 24,
              eoFillStroke: 25,
              closeFillStroke: 26,
              closeEOFillStroke: 27,
              endPath: 28,
              clip: 29,
              eoClip: 30,
              beginText: 31,
              endText: 32,
              setCharSpacing: 33,
              setWordSpacing: 34,
              setHScale: 35,
              setLeading: 36,
              setFont: 37,
              setTextRenderingMode: 38,
              setTextRise: 39,
              moveText: 40,
              setLeadingMoveText: 41,
              setTextMatrix: 42,
              nextLine: 43,
              showText: 44,
              showSpacedText: 45,
              nextLineShowText: 46,
              nextLineSetSpacingShowText: 47,
              setCharWidth: 48,
              setCharWidthAndBounds: 49,
              setStrokeColorSpace: 50,
              setFillColorSpace: 51,
              setStrokeColor: 52,
              setStrokeColorN: 53,
              setFillColor: 54,
              setFillColorN: 55,
              setStrokeGray: 56,
              setFillGray: 57,
              setStrokeRGBColor: 58,
              setFillRGBColor: 59,
              setStrokeCMYKColor: 60,
              setFillCMYKColor: 61,
              shadingFill: 62,
              beginInlineImage: 63,
              beginImageData: 64,
              endInlineImage: 65,
              paintXObject: 66,
              markPoint: 67,
              markPointProps: 68,
              beginMarkedContent: 69,
              beginMarkedContentProps: 70,
              endMarkedContent: 71,
              beginCompat: 72,
              endCompat: 73,
              paintFormXObjectBegin: 74,
              paintFormXObjectEnd: 75,
              beginGroup: 76,
              endGroup: 77,
              beginAnnotation: 80,
              endAnnotation: 81,
              paintImageMaskXObject: 83,
              paintImageMaskXObjectGroup: 84,
              paintImageXObject: 85,
              paintInlineImageXObject: 86,
              paintInlineImageXObjectGroup: 87,
              paintImageXObjectRepeat: 88,
              paintImageMaskXObjectRepeat: 89,
              paintSolidColorImageMask: 90,
              constructPath: 91
            };
            u.OPS = ce;
            const fe = {
              NEED_PASSWORD: 1,
              INCORRECT_PASSWORD: 2
            };
            u.PasswordResponses = fe;
            let ue = ne.WARNINGS;
            function ge(or) {
              Number.isInteger(or) && (ue = or);
            }
            function me() {
              return ue;
            }
            function se(or) {
              ue >= ne.INFOS && console.log(`Info: ${or}`);
            }
            function oe(or) {
              ue >= ne.WARNINGS && console.log(`Warning: ${or}`);
            }
            function pe(or) {
              throw new Error(or);
            }
            function xe(or, Ar) {
              or || pe(Ar);
            }
            function ie(or) {
              switch (or == null ? void 0 : or.protocol) {
                case "http:":
                case "https:":
                case "ftp:":
                case "mailto:":
                case "tel:":
                  return true;
                default:
                  return false;
              }
            }
            function be(or, Ar = null, ar = null) {
              var _a;
              if (!or) return null;
              try {
                if (ar && typeof or == "string" && (ar.addDefaultProtocol && or.startsWith("www.") && ((_a = or.match(/\./g)) == null ? void 0 : _a.length) >= 2 && (or = `http://${or}`), ar.tryConvertEncoding)) try {
                  or = cr(or);
                } catch {
                }
                const br = Ar ? new URL(or, Ar) : new URL(or);
                if (ie(br)) return br;
              } catch {
              }
              return null;
            }
            function Ae(or, Ar, ar, br = false) {
              return Object.defineProperty(or, Ar, {
                value: ar,
                enumerable: !br,
                configurable: true,
                writable: false
              }), ar;
            }
            const ye = (function() {
              function Ar(ar, br) {
                this.constructor === Ar && pe("Cannot initialize BaseException."), this.message = ar, this.name = br;
              }
              return Ar.prototype = new Error(), Ar.constructor = Ar, Ar;
            })();
            u.BaseException = ye;
            class _e extends ye {
              constructor(Ar, ar) {
                super(Ar, "PasswordException"), this.code = ar;
              }
            }
            u.PasswordException = _e;
            class we extends ye {
              constructor(Ar, ar) {
                super(Ar, "UnknownErrorException"), this.details = ar;
              }
            }
            u.UnknownErrorException = we;
            class ve extends ye {
              constructor(Ar) {
                super(Ar, "InvalidPDFException");
              }
            }
            u.InvalidPDFException = ve;
            class Se extends ye {
              constructor(Ar) {
                super(Ar, "MissingPDFException");
              }
            }
            u.MissingPDFException = Se;
            class Re extends ye {
              constructor(Ar, ar) {
                super(Ar, "UnexpectedResponseException"), this.status = ar;
              }
            }
            u.UnexpectedResponseException = Re;
            class $e extends ye {
              constructor(Ar) {
                super(Ar, "FormatError");
              }
            }
            u.FormatError = $e;
            class Pe extends ye {
              constructor(Ar) {
                super(Ar, "AbortException");
              }
            }
            u.AbortException = Pe;
            function Te(or) {
              (typeof or != "object" || (or == null ? void 0 : or.length) === void 0) && pe("Invalid argument for bytesToString");
              const Ar = or.length, ar = 8192;
              if (Ar < ar) return String.fromCharCode.apply(null, or);
              const br = [];
              for (let rn = 0; rn < Ar; rn += ar) {
                const pn = Math.min(rn + ar, Ar), Yn = or.subarray(rn, pn);
                br.push(String.fromCharCode.apply(null, Yn));
              }
              return br.join("");
            }
            function Ie(or) {
              typeof or != "string" && pe("Invalid argument for stringToBytes");
              const Ar = or.length, ar = new Uint8Array(Ar);
              for (let br = 0; br < Ar; ++br) ar[br] = or.charCodeAt(br) & 255;
              return ar;
            }
            function jt(or) {
              return String.fromCharCode(or >> 24 & 255, or >> 16 & 255, or >> 8 & 255, or & 255);
            }
            function ut(or) {
              return Object.keys(or).length;
            }
            function it(or) {
              const Ar = /* @__PURE__ */ Object.create(null);
              for (const [ar, br] of or) Ar[ar] = br;
              return Ar;
            }
            function Je() {
              const or = new Uint8Array(4);
              return or[0] = 1, new Uint32Array(or.buffer, 0, 1)[0] === 1;
            }
            function $t() {
              try {
                return new Function(""), true;
              } catch {
                return false;
              }
            }
            class kt {
              static get isLittleEndian() {
                return Ae(this, "isLittleEndian", Je());
              }
              static get isEvalSupported() {
                return Ae(this, "isEvalSupported", $t());
              }
              static get isOffscreenCanvasSupported() {
                return Ae(this, "isOffscreenCanvasSupported", typeof OffscreenCanvas < "u");
              }
              static get platform() {
                return typeof navigator > "u" ? Ae(this, "platform", {
                  isWin: false,
                  isMac: false
                }) : Ae(this, "platform", {
                  isWin: navigator.platform.includes("Win"),
                  isMac: navigator.platform.includes("Mac")
                });
              }
              static get isCSSRoundSupported() {
                var _a, _b;
                return Ae(this, "isCSSRoundSupported", (_b = (_a = globalThis.CSS) == null ? void 0 : _a.supports) == null ? void 0 : _b.call(_a, "width: round(1.5px, 1px)"));
              }
            }
            u.FeatureTest = kt;
            const sr = [
              ...Array(256).keys()
            ].map((or) => or.toString(16).padStart(2, "0"));
            class Cr {
              static makeHexColor(Ar, ar, br) {
                return `#${sr[Ar]}${sr[ar]}${sr[br]}`;
              }
              static scaleMinMax(Ar, ar) {
                let br;
                Ar[0] ? (Ar[0] < 0 && (br = ar[0], ar[0] = ar[1], ar[1] = br), ar[0] *= Ar[0], ar[1] *= Ar[0], Ar[3] < 0 && (br = ar[2], ar[2] = ar[3], ar[3] = br), ar[2] *= Ar[3], ar[3] *= Ar[3]) : (br = ar[0], ar[0] = ar[2], ar[2] = br, br = ar[1], ar[1] = ar[3], ar[3] = br, Ar[1] < 0 && (br = ar[2], ar[2] = ar[3], ar[3] = br), ar[2] *= Ar[1], ar[3] *= Ar[1], Ar[2] < 0 && (br = ar[0], ar[0] = ar[1], ar[1] = br), ar[0] *= Ar[2], ar[1] *= Ar[2]), ar[0] += Ar[4], ar[1] += Ar[4], ar[2] += Ar[5], ar[3] += Ar[5];
              }
              static transform(Ar, ar) {
                return [
                  Ar[0] * ar[0] + Ar[2] * ar[1],
                  Ar[1] * ar[0] + Ar[3] * ar[1],
                  Ar[0] * ar[2] + Ar[2] * ar[3],
                  Ar[1] * ar[2] + Ar[3] * ar[3],
                  Ar[0] * ar[4] + Ar[2] * ar[5] + Ar[4],
                  Ar[1] * ar[4] + Ar[3] * ar[5] + Ar[5]
                ];
              }
              static applyTransform(Ar, ar) {
                const br = Ar[0] * ar[0] + Ar[1] * ar[2] + ar[4], rn = Ar[0] * ar[1] + Ar[1] * ar[3] + ar[5];
                return [
                  br,
                  rn
                ];
              }
              static applyInverseTransform(Ar, ar) {
                const br = ar[0] * ar[3] - ar[1] * ar[2], rn = (Ar[0] * ar[3] - Ar[1] * ar[2] + ar[2] * ar[5] - ar[4] * ar[3]) / br, pn = (-Ar[0] * ar[1] + Ar[1] * ar[0] + ar[4] * ar[1] - ar[5] * ar[0]) / br;
                return [
                  rn,
                  pn
                ];
              }
              static getAxialAlignedBoundingBox(Ar, ar) {
                const br = this.applyTransform(Ar, ar), rn = this.applyTransform(Ar.slice(2, 4), ar), pn = this.applyTransform([
                  Ar[0],
                  Ar[3]
                ], ar), Yn = this.applyTransform([
                  Ar[2],
                  Ar[1]
                ], ar);
                return [
                  Math.min(br[0], rn[0], pn[0], Yn[0]),
                  Math.min(br[1], rn[1], pn[1], Yn[1]),
                  Math.max(br[0], rn[0], pn[0], Yn[0]),
                  Math.max(br[1], rn[1], pn[1], Yn[1])
                ];
              }
              static inverseTransform(Ar) {
                const ar = Ar[0] * Ar[3] - Ar[1] * Ar[2];
                return [
                  Ar[3] / ar,
                  -Ar[1] / ar,
                  -Ar[2] / ar,
                  Ar[0] / ar,
                  (Ar[2] * Ar[5] - Ar[4] * Ar[3]) / ar,
                  (Ar[4] * Ar[1] - Ar[5] * Ar[0]) / ar
                ];
              }
              static singularValueDecompose2dScale(Ar) {
                const ar = [
                  Ar[0],
                  Ar[2],
                  Ar[1],
                  Ar[3]
                ], br = Ar[0] * ar[0] + Ar[1] * ar[2], rn = Ar[0] * ar[1] + Ar[1] * ar[3], pn = Ar[2] * ar[0] + Ar[3] * ar[2], Yn = Ar[2] * ar[1] + Ar[3] * ar[3], Jn = (br + Yn) / 2, vn = Math.sqrt((br + Yn) ** 2 - 4 * (br * Yn - pn * rn)) / 2, na = Jn + vn || 1, ea = Jn - vn || 1;
                return [
                  Math.sqrt(na),
                  Math.sqrt(ea)
                ];
              }
              static normalizeRect(Ar) {
                const ar = Ar.slice(0);
                return Ar[0] > Ar[2] && (ar[0] = Ar[2], ar[2] = Ar[0]), Ar[1] > Ar[3] && (ar[1] = Ar[3], ar[3] = Ar[1]), ar;
              }
              static intersect(Ar, ar) {
                const br = Math.max(Math.min(Ar[0], Ar[2]), Math.min(ar[0], ar[2])), rn = Math.min(Math.max(Ar[0], Ar[2]), Math.max(ar[0], ar[2]));
                if (br > rn) return null;
                const pn = Math.max(Math.min(Ar[1], Ar[3]), Math.min(ar[1], ar[3])), Yn = Math.min(Math.max(Ar[1], Ar[3]), Math.max(ar[1], ar[3]));
                return pn > Yn ? null : [
                  br,
                  pn,
                  rn,
                  Yn
                ];
              }
              static bezierBoundingBox(Ar, ar, br, rn, pn, Yn, Jn, vn) {
                const na = [], ea = [
                  [],
                  []
                ];
                let Jr, xn, ya, Br, Tn, yr, Bt, gr;
                for (let rr = 0; rr < 2; ++rr) {
                  if (rr === 0 ? (xn = 6 * Ar - 12 * br + 6 * pn, Jr = -3 * Ar + 9 * br - 9 * pn + 3 * Jn, ya = 3 * br - 3 * Ar) : (xn = 6 * ar - 12 * rn + 6 * Yn, Jr = -3 * ar + 9 * rn - 9 * Yn + 3 * vn, ya = 3 * rn - 3 * ar), Math.abs(Jr) < 1e-12) {
                    if (Math.abs(xn) < 1e-12) continue;
                    Br = -ya / xn, 0 < Br && Br < 1 && na.push(Br);
                    continue;
                  }
                  Bt = xn * xn - 4 * ya * Jr, gr = Math.sqrt(Bt), !(Bt < 0) && (Tn = (-xn + gr) / (2 * Jr), 0 < Tn && Tn < 1 && na.push(Tn), yr = (-xn - gr) / (2 * Jr), 0 < yr && yr < 1 && na.push(yr));
                }
                let Hr = na.length, Mr;
                const Zr = Hr;
                for (; Hr--; ) Br = na[Hr], Mr = 1 - Br, ea[0][Hr] = Mr * Mr * Mr * Ar + 3 * Mr * Mr * Br * br + 3 * Mr * Br * Br * pn + Br * Br * Br * Jn, ea[1][Hr] = Mr * Mr * Mr * ar + 3 * Mr * Mr * Br * rn + 3 * Mr * Br * Br * Yn + Br * Br * Br * vn;
                return ea[0][Zr] = Ar, ea[1][Zr] = ar, ea[0][Zr + 1] = Jn, ea[1][Zr + 1] = vn, ea[0].length = ea[1].length = Zr + 2, [
                  Math.min(...ea[0]),
                  Math.min(...ea[1]),
                  Math.max(...ea[0]),
                  Math.max(...ea[1])
                ];
              }
            }
            u.Util = Cr;
            const Ht = [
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
              0,
              0,
              0,
              0,
              0,
              0,
              728,
              711,
              710,
              729,
              733,
              731,
              730,
              732,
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
              0,
              0,
              0,
              0,
              0,
              0,
              8226,
              8224,
              8225,
              8230,
              8212,
              8211,
              402,
              8260,
              8249,
              8250,
              8722,
              8240,
              8222,
              8220,
              8221,
              8216,
              8217,
              8218,
              8482,
              64257,
              64258,
              321,
              338,
              352,
              376,
              381,
              305,
              322,
              339,
              353,
              382,
              0,
              8364
            ];
            function wr(or) {
              if (or[0] >= "\xEF") {
                let ar;
                if (or[0] === "\xFE" && or[1] === "\xFF" ? ar = "utf-16be" : or[0] === "\xFF" && or[1] === "\xFE" ? ar = "utf-16le" : or[0] === "\xEF" && or[1] === "\xBB" && or[2] === "\xBF" && (ar = "utf-8"), ar) try {
                  const br = new TextDecoder(ar, {
                    fatal: true
                  }), rn = Ie(or);
                  return br.decode(rn);
                } catch (br) {
                  oe(`stringToPDFString: "${br}".`);
                }
              }
              const Ar = [];
              for (let ar = 0, br = or.length; ar < br; ar++) {
                const rn = Ht[or.charCodeAt(ar)];
                Ar.push(rn ? String.fromCharCode(rn) : or.charAt(ar));
              }
              return Ar.join("");
            }
            function cr(or) {
              return decodeURIComponent(escape(or));
            }
            function _r(or) {
              return unescape(encodeURIComponent(or));
            }
            function lr(or) {
              return typeof or == "object" && (or == null ? void 0 : or.byteLength) !== void 0;
            }
            function dr(or, Ar) {
              if (or.length !== Ar.length) return false;
              for (let ar = 0, br = or.length; ar < br; ar++) if (or[ar] !== Ar[ar]) return false;
              return true;
            }
            function mn(or = /* @__PURE__ */ new Date()) {
              return [
                or.getUTCFullYear().toString(),
                (or.getUTCMonth() + 1).toString().padStart(2, "0"),
                or.getUTCDate().toString().padStart(2, "0"),
                or.getUTCHours().toString().padStart(2, "0"),
                or.getUTCMinutes().toString().padStart(2, "0"),
                or.getUTCSeconds().toString().padStart(2, "0")
              ].join("");
            }
            class Rr {
              constructor() {
                __privateAdd(this, _e2, false);
                this.promise = new Promise((Ar, ar) => {
                  this.resolve = (br) => {
                    __privateSet(this, _e2, true), Ar(br);
                  }, this.reject = (br) => {
                    __privateSet(this, _e2, true), ar(br);
                  };
                });
              }
              get settled() {
                return __privateGet(this, _e2);
              }
            }
            _e2 = new WeakMap();
            u.PromiseCapability = Rr;
            let Nr = null, Wr = null;
            function Pr(or) {
              return Nr || (Nr = /([\u00a0\u00b5\u037e\u0eb3\u2000-\u200a\u202f\u2126\ufb00-\ufb04\ufb06\ufb20-\ufb36\ufb38-\ufb3c\ufb3e\ufb40-\ufb41\ufb43-\ufb44\ufb46-\ufba1\ufba4-\ufba9\ufbae-\ufbb1\ufbd3-\ufbdc\ufbde-\ufbe7\ufbea-\ufbf8\ufbfc-\ufbfd\ufc00-\ufc5d\ufc64-\ufcf1\ufcf5-\ufd3d\ufd88\ufdf4\ufdfa-\ufdfb\ufe71\ufe77\ufe79\ufe7b\ufe7d]+)|(\ufb05+)/gu, Wr = /* @__PURE__ */ new Map([
                [
                  "\uFB05",
                  "\u017Ft"
                ]
              ])), or.replaceAll(Nr, (Ar, ar, br) => ar ? ar.normalize("NFKC") : Wr.get(br));
            }
            function Ir() {
              if (typeof crypto < "u" && typeof (crypto == null ? void 0 : crypto.randomUUID) == "function") return crypto.randomUUID();
              const or = new Uint8Array(32);
              if (typeof crypto < "u" && typeof (crypto == null ? void 0 : crypto.getRandomValues) == "function") crypto.getRandomValues(or);
              else for (let Ar = 0; Ar < 32; Ar++) or[Ar] = Math.floor(Math.random() * 255);
              return Te(or);
            }
            const zr = "pdfjs_internal_id_";
            u.AnnotationPrefix = zr;
          }),
          ((__unused_webpack_module, exports, __w_pdfjs_require__) => {
            var _e, _e2, _t2, _PDFPageProxy_instances, r_fn, n_fn, _e3, _t3, _a, _workerPorts, _e4, _t4, _r, _n, _WorkerTransport_instances, o_fn, _e5, _PDFObjects_instances, t_fn, _e6, _e7;
            Object.defineProperty(exports, "__esModule", {
              value: true
            }), exports.RenderTask = exports.PDFWorkerUtil = exports.PDFWorker = exports.PDFPageProxy = exports.PDFDocumentProxy = exports.PDFDocumentLoadingTask = exports.PDFDataRangeTransport = exports.LoopbackPort = exports.DefaultStandardFontDataFactory = exports.DefaultFilterFactory = exports.DefaultCanvasFactory = exports.DefaultCMapReaderFactory = void 0, Object.defineProperty(exports, "SVGGraphics", {
              enumerable: true,
              get: function() {
                return _displaySvg.SVGGraphics;
              }
            }), exports.build = void 0, exports.getDocument = getDocument, exports.version = void 0;
            var _util = __w_pdfjs_require__(1), _annotation_storage = __w_pdfjs_require__(3), _display_utils = __w_pdfjs_require__(6), _font_loader = __w_pdfjs_require__(9), _displayNode_utils = __w_pdfjs_require__(10), _canvas = __w_pdfjs_require__(11), _worker_options = __w_pdfjs_require__(14), _message_handler = __w_pdfjs_require__(15), _metadata = __w_pdfjs_require__(16), _optional_content_config = __w_pdfjs_require__(17), _transport_stream = __w_pdfjs_require__(18), _displayFetch_stream = __w_pdfjs_require__(19), _displayNetwork = __w_pdfjs_require__(22), _displayNode_stream = __w_pdfjs_require__(23), _displaySvg = __w_pdfjs_require__(24), _xfa_text = __w_pdfjs_require__(25);
            const DEFAULT_RANGE_CHUNK_SIZE = 65536, RENDERING_CANCELLED_TIMEOUT = 100, DELAYED_CLEANUP_TIMEOUT = 5e3, DefaultCanvasFactory = _util.isNodeJS ? _displayNode_utils.NodeCanvasFactory : _display_utils.DOMCanvasFactory;
            exports.DefaultCanvasFactory = DefaultCanvasFactory;
            const DefaultCMapReaderFactory = _util.isNodeJS ? _displayNode_utils.NodeCMapReaderFactory : _display_utils.DOMCMapReaderFactory;
            exports.DefaultCMapReaderFactory = DefaultCMapReaderFactory;
            const DefaultFilterFactory = _util.isNodeJS ? _displayNode_utils.NodeFilterFactory : _display_utils.DOMFilterFactory;
            exports.DefaultFilterFactory = DefaultFilterFactory;
            const DefaultStandardFontDataFactory = _util.isNodeJS ? _displayNode_utils.NodeStandardFontDataFactory : _display_utils.DOMStandardFontDataFactory;
            exports.DefaultStandardFontDataFactory = DefaultStandardFontDataFactory;
            function getDocument(i) {
              if (typeof i == "string" || i instanceof URL ? i = {
                url: i
              } : (0, _util.isArrayBuffer)(i) && (i = {
                data: i
              }), typeof i != "object") throw new Error("Invalid parameter in getDocument, need parameter object.");
              if (!i.url && !i.data && !i.range) throw new Error("Invalid parameter object: need either .data, .range or .url");
              const u = new PDFDocumentLoadingTask(), { docId: d } = u, f = i.url ? getUrlProp(i.url) : null, p = i.data ? getDataProp(i.data) : null, m = i.httpHeaders || null, h = i.withCredentials === true, g = i.password ?? null, v = i.range instanceof PDFDataRangeTransport ? i.range : null, A = Number.isInteger(i.rangeChunkSize) && i.rangeChunkSize > 0 ? i.rangeChunkSize : DEFAULT_RANGE_CHUNK_SIZE;
              let b = i.worker instanceof PDFWorker ? i.worker : null;
              const E = i.verbosity, j = typeof i.docBaseUrl == "string" && !(0, _display_utils.isDataScheme)(i.docBaseUrl) ? i.docBaseUrl : null, w = typeof i.cMapUrl == "string" ? i.cMapUrl : null, S = i.cMapPacked !== false, C = i.CMapReaderFactory || DefaultCMapReaderFactory, _ = typeof i.standardFontDataUrl == "string" ? i.standardFontDataUrl : null, R = i.StandardFontDataFactory || DefaultStandardFontDataFactory, M = i.stopAtErrors !== true, T = Number.isInteger(i.maxImageSize) && i.maxImageSize > -1 ? i.maxImageSize : -1, D = i.isEvalSupported !== false, O = typeof i.isOffscreenCanvasSupported == "boolean" ? i.isOffscreenCanvasSupported : !_util.isNodeJS, q = Number.isInteger(i.canvasMaxAreaInBytes) ? i.canvasMaxAreaInBytes : -1, Y = typeof i.disableFontFace == "boolean" ? i.disableFontFace : _util.isNodeJS, te = i.fontExtraProperties === true, ne = i.enableXfa === true, le = i.ownerDocument || globalThis.document, ce = i.disableRange === true, fe = i.disableStream === true, ue = i.disableAutoFetch === true, ge = i.pdfBug === true, me = v ? v.length : i.length ?? NaN, se = typeof i.useSystemFonts == "boolean" ? i.useSystemFonts : !_util.isNodeJS && !Y, oe = typeof i.useWorkerFetch == "boolean" ? i.useWorkerFetch : C === _display_utils.DOMCMapReaderFactory && R === _display_utils.DOMStandardFontDataFactory && w && _ && (0, _display_utils.isValidFetchUrl)(w, document.baseURI) && (0, _display_utils.isValidFetchUrl)(_, document.baseURI), pe = i.canvasFactory || new DefaultCanvasFactory({
                ownerDocument: le
              }), xe = i.filterFactory || new DefaultFilterFactory({
                docId: d,
                ownerDocument: le
              }), ie = null;
              (0, _util.setVerbosityLevel)(E);
              const be = {
                canvasFactory: pe,
                filterFactory: xe
              };
              if (oe || (be.cMapReaderFactory = new C({
                baseUrl: w,
                isCompressed: S
              }), be.standardFontDataFactory = new R({
                baseUrl: _
              })), !b) {
                const _e8 = {
                  verbosity: E,
                  port: _worker_options.GlobalWorkerOptions.workerPort
                };
                b = _e8.port ? PDFWorker.fromPort(_e8) : new PDFWorker(_e8), u._worker = b;
              }
              const Ae = {
                docId: d,
                apiVersion: "3.11.174",
                data: p,
                password: g,
                disableAutoFetch: ue,
                rangeChunkSize: A,
                length: me,
                docBaseUrl: j,
                enableXfa: ne,
                evaluatorOptions: {
                  maxImageSize: T,
                  disableFontFace: Y,
                  ignoreErrors: M,
                  isEvalSupported: D,
                  isOffscreenCanvasSupported: O,
                  canvasMaxAreaInBytes: q,
                  fontExtraProperties: te,
                  useSystemFonts: se,
                  cMapUrl: oe ? w : null,
                  standardFontDataUrl: oe ? _ : null
                }
              }, ye = {
                ignoreErrors: M,
                isEvalSupported: D,
                disableFontFace: Y,
                fontExtraProperties: te,
                enableXfa: ne,
                ownerDocument: le,
                disableAutoFetch: ue,
                pdfBug: ge,
                styleElement: ie
              };
              return b.promise.then(function() {
                if (u.destroyed) throw new Error("Loading aborted");
                const _e8 = _fetchDocument(b, Ae), we = new Promise(function(ve) {
                  let Se;
                  v ? Se = new _transport_stream.PDFDataTransportStream({
                    length: me,
                    initialData: v.initialData,
                    progressiveDone: v.progressiveDone,
                    contentDispositionFilename: v.contentDispositionFilename,
                    disableRange: ce,
                    disableStream: fe
                  }, v) : p || (Se = (($e) => _util.isNodeJS ? new _displayNode_stream.PDFNodeStream($e) : (0, _display_utils.isValidFetchUrl)($e.url) ? new _displayFetch_stream.PDFFetchStream($e) : new _displayNetwork.PDFNetworkStream($e))({
                    url: f,
                    length: me,
                    httpHeaders: m,
                    withCredentials: h,
                    rangeChunkSize: A,
                    disableRange: ce,
                    disableStream: fe
                  })), ve(Se);
                });
                return Promise.all([
                  _e8,
                  we
                ]).then(function([ve, Se]) {
                  if (u.destroyed) throw new Error("Loading aborted");
                  const Re = new _message_handler.MessageHandler(d, ve, b.port), $e = new WorkerTransport(Re, u, Se, ye, be);
                  u._transport = $e, Re.send("Ready", null);
                });
              }).catch(u._capability.reject), u;
            }
            async function _fetchDocument(i, u) {
              if (i.destroyed) throw new Error("Worker was destroyed");
              const d = await i.messageHandler.sendWithPromise("GetDocRequest", u, u.data ? [
                u.data.buffer
              ] : null);
              if (i.destroyed) throw new Error("Worker was destroyed");
              return d;
            }
            function getUrlProp(i) {
              if (i instanceof URL) return i.href;
              try {
                return new URL(i, window.location).href;
              } catch {
                if (_util.isNodeJS && typeof i == "string") return i;
              }
              throw new Error("Invalid PDF url data: either string or URL-object is expected in the url property.");
            }
            function getDataProp(i) {
              if (_util.isNodeJS && typeof Buffer < "u" && i instanceof Buffer) throw new Error("Please provide binary data as `Uint8Array`, rather than `Buffer`.");
              if (i instanceof Uint8Array && i.byteLength === i.buffer.byteLength) return i;
              if (typeof i == "string") return (0, _util.stringToBytes)(i);
              if (typeof i == "object" && !isNaN(i == null ? void 0 : i.length) || (0, _util.isArrayBuffer)(i)) return new Uint8Array(i);
              throw new Error("Invalid PDF binary data: either TypedArray, string, or array-like object is expected in the data property.");
            }
            const _PDFDocumentLoadingTask = class _PDFDocumentLoadingTask {
              constructor() {
                this._capability = new _util.PromiseCapability(), this._transport = null, this._worker = null, this.docId = `d${__privateWrapper(_PDFDocumentLoadingTask, _e)._++}`, this.destroyed = false, this.onPassword = null, this.onProgress = null;
              }
              get promise() {
                return this._capability.promise;
              }
              async destroy() {
                var _a2, _b, _c;
                this.destroyed = true;
                try {
                  ((_a2 = this._worker) == null ? void 0 : _a2.port) && (this._worker._pendingDestroy = true), await ((_b = this._transport) == null ? void 0 : _b.destroy());
                } catch (u) {
                  throw ((_c = this._worker) == null ? void 0 : _c.port) && delete this._worker._pendingDestroy, u;
                }
                this._transport = null, this._worker && (this._worker.destroy(), this._worker = null);
              }
            };
            _e = new WeakMap();
            __privateAdd(_PDFDocumentLoadingTask, _e, 0);
            let PDFDocumentLoadingTask = _PDFDocumentLoadingTask;
            exports.PDFDocumentLoadingTask = PDFDocumentLoadingTask;
            class PDFDataRangeTransport {
              constructor(u, d, f = false, p = null) {
                this.length = u, this.initialData = d, this.progressiveDone = f, this.contentDispositionFilename = p, this._rangeListeners = [], this._progressListeners = [], this._progressiveReadListeners = [], this._progressiveDoneListeners = [], this._readyCapability = new _util.PromiseCapability();
              }
              addRangeListener(u) {
                this._rangeListeners.push(u);
              }
              addProgressListener(u) {
                this._progressListeners.push(u);
              }
              addProgressiveReadListener(u) {
                this._progressiveReadListeners.push(u);
              }
              addProgressiveDoneListener(u) {
                this._progressiveDoneListeners.push(u);
              }
              onDataRange(u, d) {
                for (const f of this._rangeListeners) f(u, d);
              }
              onDataProgress(u, d) {
                this._readyCapability.promise.then(() => {
                  for (const f of this._progressListeners) f(u, d);
                });
              }
              onDataProgressiveRead(u) {
                this._readyCapability.promise.then(() => {
                  for (const d of this._progressiveReadListeners) d(u);
                });
              }
              onDataProgressiveDone() {
                this._readyCapability.promise.then(() => {
                  for (const u of this._progressiveDoneListeners) u();
                });
              }
              transportReady() {
                this._readyCapability.resolve();
              }
              requestDataRange(u, d) {
                (0, _util.unreachable)("Abstract method PDFDataRangeTransport.requestDataRange");
              }
              abort() {
              }
            }
            exports.PDFDataRangeTransport = PDFDataRangeTransport;
            class PDFDocumentProxy {
              constructor(u, d) {
                this._pdfInfo = u, this._transport = d, Object.defineProperty(this, "getJavaScript", {
                  value: () => ((0, _display_utils.deprecated)("`PDFDocumentProxy.getJavaScript`, please use `PDFDocumentProxy.getJSActions` instead."), this.getJSActions().then((f) => {
                    if (!f) return f;
                    const p = [];
                    for (const m in f) p.push(...f[m]);
                    return p;
                  }))
                });
              }
              get annotationStorage() {
                return this._transport.annotationStorage;
              }
              get filterFactory() {
                return this._transport.filterFactory;
              }
              get numPages() {
                return this._pdfInfo.numPages;
              }
              get fingerprints() {
                return this._pdfInfo.fingerprints;
              }
              get isPureXfa() {
                return (0, _util.shadow)(this, "isPureXfa", !!this._transport._htmlForXfa);
              }
              get allXfaHtml() {
                return this._transport._htmlForXfa;
              }
              getPage(u) {
                return this._transport.getPage(u);
              }
              getPageIndex(u) {
                return this._transport.getPageIndex(u);
              }
              getDestinations() {
                return this._transport.getDestinations();
              }
              getDestination(u) {
                return this._transport.getDestination(u);
              }
              getPageLabels() {
                return this._transport.getPageLabels();
              }
              getPageLayout() {
                return this._transport.getPageLayout();
              }
              getPageMode() {
                return this._transport.getPageMode();
              }
              getViewerPreferences() {
                return this._transport.getViewerPreferences();
              }
              getOpenAction() {
                return this._transport.getOpenAction();
              }
              getAttachments() {
                return this._transport.getAttachments();
              }
              getJSActions() {
                return this._transport.getDocJSActions();
              }
              getOutline() {
                return this._transport.getOutline();
              }
              getOptionalContentConfig() {
                return this._transport.getOptionalContentConfig();
              }
              getPermissions() {
                return this._transport.getPermissions();
              }
              getMetadata() {
                return this._transport.getMetadata();
              }
              getMarkInfo() {
                return this._transport.getMarkInfo();
              }
              getData() {
                return this._transport.getData();
              }
              saveDocument() {
                return this._transport.saveDocument();
              }
              getDownloadInfo() {
                return this._transport.downloadInfoCapability.promise;
              }
              cleanup(u = false) {
                return this._transport.startCleanup(u || this.isPureXfa);
              }
              destroy() {
                return this.loadingTask.destroy();
              }
              get loadingParams() {
                return this._transport.loadingParams;
              }
              get loadingTask() {
                return this._transport.loadingTask;
              }
              getFieldObjects() {
                return this._transport.getFieldObjects();
              }
              hasJSActions() {
                return this._transport.hasJSActions();
              }
              getCalculationOrderIds() {
                return this._transport.getCalculationOrderIds();
              }
            }
            exports.PDFDocumentProxy = PDFDocumentProxy;
            class PDFPageProxy {
              constructor(u, d, f, p = false) {
                __privateAdd(this, _PDFPageProxy_instances);
                __privateAdd(this, _e2, null);
                __privateAdd(this, _t2, false);
                this._pageIndex = u, this._pageInfo = d, this._transport = f, this._stats = p ? new _display_utils.StatTimer() : null, this._pdfBug = p, this.commonObjs = f.commonObjs, this.objs = new PDFObjects(), this._maybeCleanupAfterRender = false, this._intentStates = /* @__PURE__ */ new Map(), this.destroyed = false;
              }
              get pageNumber() {
                return this._pageIndex + 1;
              }
              get rotate() {
                return this._pageInfo.rotate;
              }
              get ref() {
                return this._pageInfo.ref;
              }
              get userUnit() {
                return this._pageInfo.userUnit;
              }
              get view() {
                return this._pageInfo.view;
              }
              getViewport({ scale: u, rotation: d = this.rotate, offsetX: f = 0, offsetY: p = 0, dontFlip: m = false } = {}) {
                return new _display_utils.PageViewport({
                  viewBox: this.view,
                  scale: u,
                  rotation: d,
                  offsetX: f,
                  offsetY: p,
                  dontFlip: m
                });
              }
              getAnnotations({ intent: u = "display" } = {}) {
                const d = this._transport.getRenderingIntent(u);
                return this._transport.getAnnotations(this._pageIndex, d.renderingIntent);
              }
              getJSActions() {
                return this._transport.getPageJSActions(this._pageIndex);
              }
              get filterFactory() {
                return this._transport.filterFactory;
              }
              get isPureXfa() {
                return (0, _util.shadow)(this, "isPureXfa", !!this._transport._htmlForXfa);
              }
              async getXfa() {
                var _a2;
                return ((_a2 = this._transport._htmlForXfa) == null ? void 0 : _a2.children[this._pageIndex]) || null;
              }
              render({ canvasContext: u, viewport: d, intent: f = "display", annotationMode: p = _util.AnnotationMode.ENABLE, transform: m = null, background: h = null, optionalContentConfigPromise: g = null, annotationCanvasMap: v = null, pageColors: A = null, printAnnotationStorage: b = null }) {
                var _a2, _b;
                (_a2 = this._stats) == null ? void 0 : _a2.time("Overall");
                const E = this._transport.getRenderingIntent(f, p, b);
                __privateSet(this, _t2, false), __privateMethod(this, _PDFPageProxy_instances, n_fn).call(this), g || (g = this._transport.getOptionalContentConfig());
                let j = this._intentStates.get(E.cacheKey);
                j || (j = /* @__PURE__ */ Object.create(null), this._intentStates.set(E.cacheKey, j)), j.streamReaderCancelTimeout && (clearTimeout(j.streamReaderCancelTimeout), j.streamReaderCancelTimeout = null);
                const w = !!(E.renderingIntent & _util.RenderingIntentFlag.PRINT);
                j.displayReadyCapability || (j.displayReadyCapability = new _util.PromiseCapability(), j.operatorList = {
                  fnArray: [],
                  argsArray: [],
                  lastChunk: false,
                  separateAnnots: null
                }, (_b = this._stats) == null ? void 0 : _b.time("Page Request"), this._pumpOperatorList(E));
                const S = (R) => {
                  var _a3, _b2;
                  j.renderTasks.delete(C), (this._maybeCleanupAfterRender || w) && __privateSet(this, _t2, true), __privateMethod(this, _PDFPageProxy_instances, r_fn).call(this, !w), R ? (C.capability.reject(R), this._abortOperatorList({
                    intentState: j,
                    reason: R instanceof Error ? R : new Error(R)
                  })) : C.capability.resolve(), (_a3 = this._stats) == null ? void 0 : _a3.timeEnd("Rendering"), (_b2 = this._stats) == null ? void 0 : _b2.timeEnd("Overall");
                }, C = new InternalRenderTask({
                  callback: S,
                  params: {
                    canvasContext: u,
                    viewport: d,
                    transform: m,
                    background: h
                  },
                  objs: this.objs,
                  commonObjs: this.commonObjs,
                  annotationCanvasMap: v,
                  operatorList: j.operatorList,
                  pageIndex: this._pageIndex,
                  canvasFactory: this._transport.canvasFactory,
                  filterFactory: this._transport.filterFactory,
                  useRequestAnimationFrame: !w,
                  pdfBug: this._pdfBug,
                  pageColors: A
                });
                (j.renderTasks || (j.renderTasks = /* @__PURE__ */ new Set())).add(C);
                const _ = C.task;
                return Promise.all([
                  j.displayReadyCapability.promise,
                  g
                ]).then(([R, M]) => {
                  var _a3;
                  if (this.destroyed) {
                    S();
                    return;
                  }
                  (_a3 = this._stats) == null ? void 0 : _a3.time("Rendering"), C.initializeGraphics({
                    transparency: R,
                    optionalContentConfig: M
                  }), C.operatorListChanged();
                }).catch(S), _;
              }
              getOperatorList({ intent: u = "display", annotationMode: d = _util.AnnotationMode.ENABLE, printAnnotationStorage: f = null } = {}) {
                var _a2;
                function p() {
                  h.operatorList.lastChunk && (h.opListReadCapability.resolve(h.operatorList), h.renderTasks.delete(g));
                }
                const m = this._transport.getRenderingIntent(u, d, f, true);
                let h = this._intentStates.get(m.cacheKey);
                h || (h = /* @__PURE__ */ Object.create(null), this._intentStates.set(m.cacheKey, h));
                let g;
                return h.opListReadCapability || (g = /* @__PURE__ */ Object.create(null), g.operatorListChanged = p, h.opListReadCapability = new _util.PromiseCapability(), (h.renderTasks || (h.renderTasks = /* @__PURE__ */ new Set())).add(g), h.operatorList = {
                  fnArray: [],
                  argsArray: [],
                  lastChunk: false,
                  separateAnnots: null
                }, (_a2 = this._stats) == null ? void 0 : _a2.time("Page Request"), this._pumpOperatorList(m)), h.opListReadCapability.promise;
              }
              streamTextContent({ includeMarkedContent: u = false, disableNormalization: d = false } = {}) {
                return this._transport.messageHandler.sendWithStream("GetTextContent", {
                  pageIndex: this._pageIndex,
                  includeMarkedContent: u === true,
                  disableNormalization: d === true
                }, {
                  highWaterMark: 100,
                  size(p) {
                    return p.items.length;
                  }
                });
              }
              getTextContent(u = {}) {
                if (this._transport._htmlForXfa) return this.getXfa().then((f) => _xfa_text.XfaText.textContent(f));
                const d = this.streamTextContent(u);
                return new Promise(function(f, p) {
                  function m() {
                    h.read().then(function({ value: v, done: A }) {
                      if (A) {
                        f(g);
                        return;
                      }
                      Object.assign(g.styles, v.styles), g.items.push(...v.items), m();
                    }, p);
                  }
                  const h = d.getReader(), g = {
                    items: [],
                    styles: /* @__PURE__ */ Object.create(null)
                  };
                  m();
                });
              }
              getStructTree() {
                return this._transport.getStructTree(this._pageIndex);
              }
              _destroy() {
                this.destroyed = true;
                const u = [];
                for (const d of this._intentStates.values()) if (this._abortOperatorList({
                  intentState: d,
                  reason: new Error("Page was destroyed."),
                  force: true
                }), !d.opListReadCapability) for (const f of d.renderTasks) u.push(f.completed), f.cancel();
                return this.objs.clear(), __privateSet(this, _t2, false), __privateMethod(this, _PDFPageProxy_instances, n_fn).call(this), Promise.all(u);
              }
              cleanup(u = false) {
                __privateSet(this, _t2, true);
                const d = __privateMethod(this, _PDFPageProxy_instances, r_fn).call(this, false);
                return u && d && (this._stats && (this._stats = new _display_utils.StatTimer())), d;
              }
              _startRenderPage(u, d) {
                var _a2, _b;
                const f = this._intentStates.get(d);
                f && ((_a2 = this._stats) == null ? void 0 : _a2.timeEnd("Page Request"), (_b = f.displayReadyCapability) == null ? void 0 : _b.resolve(u));
              }
              _renderPageChunk(u, d) {
                for (let f = 0, p = u.length; f < p; f++) d.operatorList.fnArray.push(u.fnArray[f]), d.operatorList.argsArray.push(u.argsArray[f]);
                d.operatorList.lastChunk = u.lastChunk, d.operatorList.separateAnnots = u.separateAnnots;
                for (const f of d.renderTasks) f.operatorListChanged();
                u.lastChunk && __privateMethod(this, _PDFPageProxy_instances, r_fn).call(this, true);
              }
              _pumpOperatorList({ renderingIntent: u, cacheKey: d, annotationStorageSerializable: f }) {
                const { map: p, transfers: m } = f, g = this._transport.messageHandler.sendWithStream("GetOperatorList", {
                  pageIndex: this._pageIndex,
                  intent: u,
                  cacheKey: d,
                  annotationStorage: p
                }, m).getReader(), v = this._intentStates.get(d);
                v.streamReader = g;
                const A = () => {
                  g.read().then(({ value: b, done: E }) => {
                    if (E) {
                      v.streamReader = null;
                      return;
                    }
                    this._transport.destroyed || (this._renderPageChunk(b, v), A());
                  }, (b) => {
                    if (v.streamReader = null, !this._transport.destroyed) {
                      if (v.operatorList) {
                        v.operatorList.lastChunk = true;
                        for (const E of v.renderTasks) E.operatorListChanged();
                        __privateMethod(this, _PDFPageProxy_instances, r_fn).call(this, true);
                      }
                      if (v.displayReadyCapability) v.displayReadyCapability.reject(b);
                      else if (v.opListReadCapability) v.opListReadCapability.reject(b);
                      else throw b;
                    }
                  });
                };
                A();
              }
              _abortOperatorList({ intentState: u, reason: d, force: f = false }) {
                if (u.streamReader) {
                  if (u.streamReaderCancelTimeout && (clearTimeout(u.streamReaderCancelTimeout), u.streamReaderCancelTimeout = null), !f) {
                    if (u.renderTasks.size > 0) return;
                    if (d instanceof _display_utils.RenderingCancelledException) {
                      let p = RENDERING_CANCELLED_TIMEOUT;
                      d.extraDelay > 0 && d.extraDelay < 1e3 && (p += d.extraDelay), u.streamReaderCancelTimeout = setTimeout(() => {
                        u.streamReaderCancelTimeout = null, this._abortOperatorList({
                          intentState: u,
                          reason: d,
                          force: true
                        });
                      }, p);
                      return;
                    }
                  }
                  if (u.streamReader.cancel(new _util.AbortException(d.message)).catch(() => {
                  }), u.streamReader = null, !this._transport.destroyed) {
                    for (const [p, m] of this._intentStates) if (m === u) {
                      this._intentStates.delete(p);
                      break;
                    }
                    this.cleanup();
                  }
                }
              }
              get stats() {
                return this._stats;
              }
            }
            _e2 = new WeakMap();
            _t2 = new WeakMap();
            _PDFPageProxy_instances = new WeakSet();
            r_fn = function(u = false) {
              if (__privateMethod(this, _PDFPageProxy_instances, n_fn).call(this), !__privateGet(this, _t2) || this.destroyed) return false;
              if (u) return __privateSet(this, _e2, setTimeout(() => {
                __privateSet(this, _e2, null), __privateMethod(this, _PDFPageProxy_instances, r_fn).call(this, false);
              }, DELAYED_CLEANUP_TIMEOUT)), false;
              for (const { renderTasks: d, operatorList: f } of this._intentStates.values()) if (d.size > 0 || !f.lastChunk) return false;
              return this._intentStates.clear(), this.objs.clear(), __privateSet(this, _t2, false), true;
            };
            n_fn = function() {
              __privateGet(this, _e2) && (clearTimeout(__privateGet(this, _e2)), __privateSet(this, _e2, null));
            };
            exports.PDFPageProxy = PDFPageProxy;
            class LoopbackPort {
              constructor() {
                __privateAdd(this, _e3, /* @__PURE__ */ new Set());
                __privateAdd(this, _t3, Promise.resolve());
              }
              postMessage(u, d) {
                const f = {
                  data: structuredClone(u, d ? {
                    transfer: d
                  } : null)
                };
                __privateGet(this, _t3).then(() => {
                  for (const p of __privateGet(this, _e3)) p.call(this, f);
                });
              }
              addEventListener(u, d) {
                __privateGet(this, _e3).add(d);
              }
              removeEventListener(u, d) {
                __privateGet(this, _e3).delete(d);
              }
              terminate() {
                __privateGet(this, _e3).clear();
              }
            }
            _e3 = new WeakMap();
            _t3 = new WeakMap();
            exports.LoopbackPort = LoopbackPort;
            const PDFWorkerUtil = {
              isWorkerDisabled: false,
              fallbackWorkerSrc: null,
              fakeWorkerId: 0
            };
            exports.PDFWorkerUtil = PDFWorkerUtil;
            {
              if (_util.isNodeJS && typeof commonjsRequire == "function") PDFWorkerUtil.isWorkerDisabled = true, PDFWorkerUtil.fallbackWorkerSrc = "./pdf.worker.js";
              else if (typeof document == "object") {
                const i = (_a = document == null ? void 0 : document.currentScript) == null ? void 0 : _a.src;
                i && (PDFWorkerUtil.fallbackWorkerSrc = i.replace(/(\.(?:min\.)?js)(\?.*)?$/i, ".worker$1$2"));
              }
              PDFWorkerUtil.isSameOrigin = function(i, u) {
                let d;
                try {
                  if (d = new URL(i), !d.origin || d.origin === "null") return false;
                } catch {
                  return false;
                }
                const f = new URL(u, d);
                return d.origin === f.origin;
              }, PDFWorkerUtil.createCDNWrapper = function(i) {
                const u = `importScripts("${i}");`;
                return URL.createObjectURL(new Blob([
                  u
                ]));
              };
            }
            const _PDFWorker = class _PDFWorker {
              constructor({ name: i = null, port: u = null, verbosity: d = (0, _util.getVerbosityLevel)() } = {}) {
                var _a2;
                if (this.name = i, this.destroyed = false, this.verbosity = d, this._readyCapability = new _util.PromiseCapability(), this._port = null, this._webWorker = null, this._messageHandler = null, u) {
                  if ((_a2 = __privateGet(_PDFWorker, _workerPorts)) == null ? void 0 : _a2.has(u)) throw new Error("Cannot use more than one PDFWorker per port.");
                  (__privateGet(_PDFWorker, _workerPorts) || __privateSet(_PDFWorker, _workerPorts, /* @__PURE__ */ new WeakMap())).set(u, this), this._initializeFromPort(u);
                  return;
                }
                this._initialize();
              }
              get promise() {
                return this._readyCapability.promise;
              }
              get port() {
                return this._port;
              }
              get messageHandler() {
                return this._messageHandler;
              }
              _initializeFromPort(i) {
                this._port = i, this._messageHandler = new _message_handler.MessageHandler("main", "worker", i), this._messageHandler.on("ready", function() {
                }), this._readyCapability.resolve(), this._messageHandler.send("configure", {
                  verbosity: this.verbosity
                });
              }
              _initialize() {
                if (!PDFWorkerUtil.isWorkerDisabled && !_PDFWorker._mainThreadWorkerMessageHandler) {
                  let { workerSrc: i } = _PDFWorker;
                  try {
                    PDFWorkerUtil.isSameOrigin(window.location.href, i) || (i = PDFWorkerUtil.createCDNWrapper(new URL(i, window.location).href));
                    const u = new Worker(i), d = new _message_handler.MessageHandler("main", "worker", u), f = () => {
                      u.removeEventListener("error", p), d.destroy(), u.terminate(), this.destroyed ? this._readyCapability.reject(new Error("Worker was destroyed")) : this._setupFakeWorker();
                    }, p = () => {
                      this._webWorker || f();
                    };
                    u.addEventListener("error", p), d.on("test", (h) => {
                      if (u.removeEventListener("error", p), this.destroyed) {
                        f();
                        return;
                      }
                      h ? (this._messageHandler = d, this._port = u, this._webWorker = u, this._readyCapability.resolve(), d.send("configure", {
                        verbosity: this.verbosity
                      })) : (this._setupFakeWorker(), d.destroy(), u.terminate());
                    }), d.on("ready", (h) => {
                      if (u.removeEventListener("error", p), this.destroyed) {
                        f();
                        return;
                      }
                      try {
                        m();
                      } catch {
                        this._setupFakeWorker();
                      }
                    });
                    const m = () => {
                      const h = new Uint8Array();
                      d.send("test", h, [
                        h.buffer
                      ]);
                    };
                    m();
                    return;
                  } catch {
                    (0, _util.info)("The worker has been disabled.");
                  }
                }
                this._setupFakeWorker();
              }
              _setupFakeWorker() {
                PDFWorkerUtil.isWorkerDisabled || ((0, _util.warn)("Setting up fake worker."), PDFWorkerUtil.isWorkerDisabled = true), _PDFWorker._setupFakeWorkerGlobal.then((i) => {
                  if (this.destroyed) {
                    this._readyCapability.reject(new Error("Worker was destroyed"));
                    return;
                  }
                  const u = new LoopbackPort();
                  this._port = u;
                  const d = `fake${PDFWorkerUtil.fakeWorkerId++}`, f = new _message_handler.MessageHandler(d + "_worker", d, u);
                  i.setup(f, u);
                  const p = new _message_handler.MessageHandler(d, d + "_worker", u);
                  this._messageHandler = p, this._readyCapability.resolve(), p.send("configure", {
                    verbosity: this.verbosity
                  });
                }).catch((i) => {
                  this._readyCapability.reject(new Error(`Setting up fake worker failed: "${i.message}".`));
                });
              }
              destroy() {
                var _a2;
                this.destroyed = true, this._webWorker && (this._webWorker.terminate(), this._webWorker = null), (_a2 = __privateGet(_PDFWorker, _workerPorts)) == null ? void 0 : _a2.delete(this._port), this._port = null, this._messageHandler && (this._messageHandler.destroy(), this._messageHandler = null);
              }
              static fromPort(i) {
                var _a2;
                if (!(i == null ? void 0 : i.port)) throw new Error("PDFWorker.fromPort - invalid method signature.");
                const u = (_a2 = __privateGet(this, _workerPorts)) == null ? void 0 : _a2.get(i.port);
                if (u) {
                  if (u._pendingDestroy) throw new Error("PDFWorker.fromPort - the worker is being destroyed.\nPlease remember to await `PDFDocumentLoadingTask.destroy()`-calls.");
                  return u;
                }
                return new _PDFWorker(i);
              }
              static get workerSrc() {
                if (_worker_options.GlobalWorkerOptions.workerSrc) return _worker_options.GlobalWorkerOptions.workerSrc;
                if (PDFWorkerUtil.fallbackWorkerSrc !== null) return _util.isNodeJS || (0, _display_utils.deprecated)('No "GlobalWorkerOptions.workerSrc" specified.'), PDFWorkerUtil.fallbackWorkerSrc;
                throw new Error('No "GlobalWorkerOptions.workerSrc" specified.');
              }
              static get _mainThreadWorkerMessageHandler() {
                var _a2;
                try {
                  return ((_a2 = globalThis.pdfjsWorker) == null ? void 0 : _a2.WorkerMessageHandler) || null;
                } catch {
                  return null;
                }
              }
              static get _setupFakeWorkerGlobal() {
                const loader = async () => {
                  const mainWorkerMessageHandler = this._mainThreadWorkerMessageHandler;
                  if (mainWorkerMessageHandler) return mainWorkerMessageHandler;
                  if (_util.isNodeJS && typeof commonjsRequire == "function") {
                    const worker = eval("require")(this.workerSrc);
                    return worker.WorkerMessageHandler;
                  }
                  return await (0, _display_utils.loadScript)(this.workerSrc), window.pdfjsWorker.WorkerMessageHandler;
                };
                return (0, _util.shadow)(this, "_setupFakeWorkerGlobal", loader());
              }
            };
            _workerPorts = new WeakMap();
            __privateAdd(_PDFWorker, _workerPorts);
            let PDFWorker = _PDFWorker;
            exports.PDFWorker = PDFWorker;
            class WorkerTransport {
              constructor(u, d, f, p, m) {
                __privateAdd(this, _WorkerTransport_instances);
                __privateAdd(this, _e4, /* @__PURE__ */ new Map());
                __privateAdd(this, _t4, /* @__PURE__ */ new Map());
                __privateAdd(this, _r, /* @__PURE__ */ new Map());
                __privateAdd(this, _n, null);
                this.messageHandler = u, this.loadingTask = d, this.commonObjs = new PDFObjects(), this.fontLoader = new _font_loader.FontLoader({
                  ownerDocument: p.ownerDocument,
                  styleElement: p.styleElement
                }), this._params = p, this.canvasFactory = m.canvasFactory, this.filterFactory = m.filterFactory, this.cMapReaderFactory = m.cMapReaderFactory, this.standardFontDataFactory = m.standardFontDataFactory, this.destroyed = false, this.destroyCapability = null, this._networkStream = f, this._fullReader = null, this._lastProgress = null, this.downloadInfoCapability = new _util.PromiseCapability(), this.setupMessageHandler();
              }
              get annotationStorage() {
                return (0, _util.shadow)(this, "annotationStorage", new _annotation_storage.AnnotationStorage());
              }
              getRenderingIntent(u, d = _util.AnnotationMode.ENABLE, f = null, p = false) {
                let m = _util.RenderingIntentFlag.DISPLAY, h = _annotation_storage.SerializableEmpty;
                switch (u) {
                  case "any":
                    m = _util.RenderingIntentFlag.ANY;
                    break;
                  case "display":
                    break;
                  case "print":
                    m = _util.RenderingIntentFlag.PRINT;
                    break;
                  default:
                    (0, _util.warn)(`getRenderingIntent - invalid intent: ${u}`);
                }
                switch (d) {
                  case _util.AnnotationMode.DISABLE:
                    m += _util.RenderingIntentFlag.ANNOTATIONS_DISABLE;
                    break;
                  case _util.AnnotationMode.ENABLE:
                    break;
                  case _util.AnnotationMode.ENABLE_FORMS:
                    m += _util.RenderingIntentFlag.ANNOTATIONS_FORMS;
                    break;
                  case _util.AnnotationMode.ENABLE_STORAGE:
                    m += _util.RenderingIntentFlag.ANNOTATIONS_STORAGE, h = (m & _util.RenderingIntentFlag.PRINT && f instanceof _annotation_storage.PrintAnnotationStorage ? f : this.annotationStorage).serializable;
                    break;
                  default:
                    (0, _util.warn)(`getRenderingIntent - invalid annotationMode: ${d}`);
                }
                return p && (m += _util.RenderingIntentFlag.OPLIST), {
                  renderingIntent: m,
                  cacheKey: `${m}_${h.hash}`,
                  annotationStorageSerializable: h
                };
              }
              destroy() {
                var _a2;
                if (this.destroyCapability) return this.destroyCapability.promise;
                this.destroyed = true, this.destroyCapability = new _util.PromiseCapability(), (_a2 = __privateGet(this, _n)) == null ? void 0 : _a2.reject(new Error("Worker was destroyed during onPassword callback"));
                const u = [];
                for (const f of __privateGet(this, _t4).values()) u.push(f._destroy());
                __privateGet(this, _t4).clear(), __privateGet(this, _r).clear(), this.hasOwnProperty("annotationStorage") && this.annotationStorage.resetModified();
                const d = this.messageHandler.sendWithPromise("Terminate", null);
                return u.push(d), Promise.all(u).then(() => {
                  var _a3;
                  this.commonObjs.clear(), this.fontLoader.clear(), __privateGet(this, _e4).clear(), this.filterFactory.destroy(), (_a3 = this._networkStream) == null ? void 0 : _a3.cancelAllRequests(new _util.AbortException("Worker was terminated.")), this.messageHandler && (this.messageHandler.destroy(), this.messageHandler = null), this.destroyCapability.resolve();
                }, this.destroyCapability.reject), this.destroyCapability.promise;
              }
              setupMessageHandler() {
                const { messageHandler: u, loadingTask: d } = this;
                u.on("GetReader", (f, p) => {
                  (0, _util.assert)(this._networkStream, "GetReader - no `IPDFStream` instance available."), this._fullReader = this._networkStream.getFullReader(), this._fullReader.onProgress = (m) => {
                    this._lastProgress = {
                      loaded: m.loaded,
                      total: m.total
                    };
                  }, p.onPull = () => {
                    this._fullReader.read().then(function({ value: m, done: h }) {
                      if (h) {
                        p.close();
                        return;
                      }
                      (0, _util.assert)(m instanceof ArrayBuffer, "GetReader - expected an ArrayBuffer."), p.enqueue(new Uint8Array(m), 1, [
                        m
                      ]);
                    }).catch((m) => {
                      p.error(m);
                    });
                  }, p.onCancel = (m) => {
                    this._fullReader.cancel(m), p.ready.catch((h) => {
                      if (!this.destroyed) throw h;
                    });
                  };
                }), u.on("ReaderHeadersReady", (f) => {
                  const p = new _util.PromiseCapability(), m = this._fullReader;
                  return m.headersReady.then(() => {
                    var _a2;
                    (!m.isStreamingSupported || !m.isRangeSupported) && (this._lastProgress && ((_a2 = d.onProgress) == null ? void 0 : _a2.call(d, this._lastProgress)), m.onProgress = (h) => {
                      var _a3;
                      (_a3 = d.onProgress) == null ? void 0 : _a3.call(d, {
                        loaded: h.loaded,
                        total: h.total
                      });
                    }), p.resolve({
                      isStreamingSupported: m.isStreamingSupported,
                      isRangeSupported: m.isRangeSupported,
                      contentLength: m.contentLength
                    });
                  }, p.reject), p.promise;
                }), u.on("GetRangeReader", (f, p) => {
                  (0, _util.assert)(this._networkStream, "GetRangeReader - no `IPDFStream` instance available.");
                  const m = this._networkStream.getRangeReader(f.begin, f.end);
                  if (!m) {
                    p.close();
                    return;
                  }
                  p.onPull = () => {
                    m.read().then(function({ value: h, done: g }) {
                      if (g) {
                        p.close();
                        return;
                      }
                      (0, _util.assert)(h instanceof ArrayBuffer, "GetRangeReader - expected an ArrayBuffer."), p.enqueue(new Uint8Array(h), 1, [
                        h
                      ]);
                    }).catch((h) => {
                      p.error(h);
                    });
                  }, p.onCancel = (h) => {
                    m.cancel(h), p.ready.catch((g) => {
                      if (!this.destroyed) throw g;
                    });
                  };
                }), u.on("GetDoc", ({ pdfInfo: f }) => {
                  this._numPages = f.numPages, this._htmlForXfa = f.htmlForXfa, delete f.htmlForXfa, d._capability.resolve(new PDFDocumentProxy(f, this));
                }), u.on("DocException", function(f) {
                  let p;
                  switch (f.name) {
                    case "PasswordException":
                      p = new _util.PasswordException(f.message, f.code);
                      break;
                    case "InvalidPDFException":
                      p = new _util.InvalidPDFException(f.message);
                      break;
                    case "MissingPDFException":
                      p = new _util.MissingPDFException(f.message);
                      break;
                    case "UnexpectedResponseException":
                      p = new _util.UnexpectedResponseException(f.message, f.status);
                      break;
                    case "UnknownErrorException":
                      p = new _util.UnknownErrorException(f.message, f.details);
                      break;
                    default:
                      (0, _util.unreachable)("DocException - expected a valid Error.");
                  }
                  d._capability.reject(p);
                }), u.on("PasswordRequest", (f) => {
                  if (__privateSet(this, _n, new _util.PromiseCapability()), d.onPassword) {
                    const p = (m) => {
                      m instanceof Error ? __privateGet(this, _n).reject(m) : __privateGet(this, _n).resolve({
                        password: m
                      });
                    };
                    try {
                      d.onPassword(p, f.code);
                    } catch (m) {
                      __privateGet(this, _n).reject(m);
                    }
                  } else __privateGet(this, _n).reject(new _util.PasswordException(f.message, f.code));
                  return __privateGet(this, _n).promise;
                }), u.on("DataLoaded", (f) => {
                  var _a2;
                  (_a2 = d.onProgress) == null ? void 0 : _a2.call(d, {
                    loaded: f.length,
                    total: f.length
                  }), this.downloadInfoCapability.resolve(f);
                }), u.on("StartRenderPage", (f) => {
                  if (this.destroyed) return;
                  __privateGet(this, _t4).get(f.pageIndex)._startRenderPage(f.transparency, f.cacheKey);
                }), u.on("commonobj", ([f, p, m]) => {
                  var _a2;
                  if (!this.destroyed && !this.commonObjs.has(f)) switch (p) {
                    case "Font":
                      const h = this._params;
                      if ("error" in m) {
                        const A = m.error;
                        (0, _util.warn)(`Error during font loading: ${A}`), this.commonObjs.resolve(f, A);
                        break;
                      }
                      const g = h.pdfBug && ((_a2 = globalThis.FontInspector) == null ? void 0 : _a2.enabled) ? (A, b) => globalThis.FontInspector.fontAdded(A, b) : null, v = new _font_loader.FontFaceObject(m, {
                        isEvalSupported: h.isEvalSupported,
                        disableFontFace: h.disableFontFace,
                        ignoreErrors: h.ignoreErrors,
                        inspectFont: g
                      });
                      this.fontLoader.bind(v).catch((A) => u.sendWithPromise("FontFallback", {
                        id: f
                      })).finally(() => {
                        !h.fontExtraProperties && v.data && (v.data = null), this.commonObjs.resolve(f, v);
                      });
                      break;
                    case "FontPath":
                    case "Image":
                    case "Pattern":
                      this.commonObjs.resolve(f, m);
                      break;
                    default:
                      throw new Error(`Got unknown common object type ${p}`);
                  }
                }), u.on("obj", ([f, p, m, h]) => {
                  var _a2;
                  if (this.destroyed) return;
                  const g = __privateGet(this, _t4).get(p);
                  if (!g.objs.has(f)) switch (m) {
                    case "Image":
                      if (g.objs.resolve(f, h), h) {
                        let v;
                        if (h.bitmap) {
                          const { width: A, height: b } = h;
                          v = A * b * 4;
                        } else v = ((_a2 = h.data) == null ? void 0 : _a2.length) || 0;
                        v > _util.MAX_IMAGE_SIZE_TO_CACHE && (g._maybeCleanupAfterRender = true);
                      }
                      break;
                    case "Pattern":
                      g.objs.resolve(f, h);
                      break;
                    default:
                      throw new Error(`Got unknown object type ${m}`);
                  }
                }), u.on("DocProgress", (f) => {
                  var _a2;
                  this.destroyed || ((_a2 = d.onProgress) == null ? void 0 : _a2.call(d, {
                    loaded: f.loaded,
                    total: f.total
                  }));
                }), u.on("FetchBuiltInCMap", (f) => this.destroyed ? Promise.reject(new Error("Worker was destroyed.")) : this.cMapReaderFactory ? this.cMapReaderFactory.fetch(f) : Promise.reject(new Error("CMapReaderFactory not initialized, see the `useWorkerFetch` parameter."))), u.on("FetchStandardFontData", (f) => this.destroyed ? Promise.reject(new Error("Worker was destroyed.")) : this.standardFontDataFactory ? this.standardFontDataFactory.fetch(f) : Promise.reject(new Error("StandardFontDataFactory not initialized, see the `useWorkerFetch` parameter.")));
              }
              getData() {
                return this.messageHandler.sendWithPromise("GetData", null);
              }
              saveDocument() {
                var _a2;
                this.annotationStorage.size <= 0 && (0, _util.warn)("saveDocument called while `annotationStorage` is empty, please use the getData-method instead.");
                const { map: u, transfers: d } = this.annotationStorage.serializable;
                return this.messageHandler.sendWithPromise("SaveDocument", {
                  isPureXfa: !!this._htmlForXfa,
                  numPages: this._numPages,
                  annotationStorage: u,
                  filename: ((_a2 = this._fullReader) == null ? void 0 : _a2.filename) ?? null
                }, d).finally(() => {
                  this.annotationStorage.resetModified();
                });
              }
              getPage(u) {
                if (!Number.isInteger(u) || u <= 0 || u > this._numPages) return Promise.reject(new Error("Invalid page request."));
                const d = u - 1, f = __privateGet(this, _r).get(d);
                if (f) return f;
                const p = this.messageHandler.sendWithPromise("GetPage", {
                  pageIndex: d
                }).then((m) => {
                  if (this.destroyed) throw new Error("Transport destroyed");
                  const h = new PDFPageProxy(d, m, this, this._params.pdfBug);
                  return __privateGet(this, _t4).set(d, h), h;
                });
                return __privateGet(this, _r).set(d, p), p;
              }
              getPageIndex(u) {
                return typeof u != "object" || u === null || !Number.isInteger(u.num) || u.num < 0 || !Number.isInteger(u.gen) || u.gen < 0 ? Promise.reject(new Error("Invalid pageIndex request.")) : this.messageHandler.sendWithPromise("GetPageIndex", {
                  num: u.num,
                  gen: u.gen
                });
              }
              getAnnotations(u, d) {
                return this.messageHandler.sendWithPromise("GetAnnotations", {
                  pageIndex: u,
                  intent: d
                });
              }
              getFieldObjects() {
                return __privateMethod(this, _WorkerTransport_instances, o_fn).call(this, "GetFieldObjects");
              }
              hasJSActions() {
                return __privateMethod(this, _WorkerTransport_instances, o_fn).call(this, "HasJSActions");
              }
              getCalculationOrderIds() {
                return this.messageHandler.sendWithPromise("GetCalculationOrderIds", null);
              }
              getDestinations() {
                return this.messageHandler.sendWithPromise("GetDestinations", null);
              }
              getDestination(u) {
                return typeof u != "string" ? Promise.reject(new Error("Invalid destination request.")) : this.messageHandler.sendWithPromise("GetDestination", {
                  id: u
                });
              }
              getPageLabels() {
                return this.messageHandler.sendWithPromise("GetPageLabels", null);
              }
              getPageLayout() {
                return this.messageHandler.sendWithPromise("GetPageLayout", null);
              }
              getPageMode() {
                return this.messageHandler.sendWithPromise("GetPageMode", null);
              }
              getViewerPreferences() {
                return this.messageHandler.sendWithPromise("GetViewerPreferences", null);
              }
              getOpenAction() {
                return this.messageHandler.sendWithPromise("GetOpenAction", null);
              }
              getAttachments() {
                return this.messageHandler.sendWithPromise("GetAttachments", null);
              }
              getDocJSActions() {
                return __privateMethod(this, _WorkerTransport_instances, o_fn).call(this, "GetDocJSActions");
              }
              getPageJSActions(u) {
                return this.messageHandler.sendWithPromise("GetPageJSActions", {
                  pageIndex: u
                });
              }
              getStructTree(u) {
                return this.messageHandler.sendWithPromise("GetStructTree", {
                  pageIndex: u
                });
              }
              getOutline() {
                return this.messageHandler.sendWithPromise("GetOutline", null);
              }
              getOptionalContentConfig() {
                return this.messageHandler.sendWithPromise("GetOptionalContentConfig", null).then((u) => new _optional_content_config.OptionalContentConfig(u));
              }
              getPermissions() {
                return this.messageHandler.sendWithPromise("GetPermissions", null);
              }
              getMetadata() {
                const u = "GetMetadata", d = __privateGet(this, _e4).get(u);
                if (d) return d;
                const f = this.messageHandler.sendWithPromise(u, null).then((p) => {
                  var _a2, _b;
                  return {
                    info: p[0],
                    metadata: p[1] ? new _metadata.Metadata(p[1]) : null,
                    contentDispositionFilename: ((_a2 = this._fullReader) == null ? void 0 : _a2.filename) ?? null,
                    contentLength: ((_b = this._fullReader) == null ? void 0 : _b.contentLength) ?? null
                  };
                });
                return __privateGet(this, _e4).set(u, f), f;
              }
              getMarkInfo() {
                return this.messageHandler.sendWithPromise("GetMarkInfo", null);
              }
              async startCleanup(u = false) {
                if (!this.destroyed) {
                  await this.messageHandler.sendWithPromise("Cleanup", null);
                  for (const d of __privateGet(this, _t4).values()) if (!d.cleanup()) throw new Error(`startCleanup: Page ${d.pageNumber} is currently rendering.`);
                  this.commonObjs.clear(), u || this.fontLoader.clear(), __privateGet(this, _e4).clear(), this.filterFactory.destroy(true);
                }
              }
              get loadingParams() {
                const { disableAutoFetch: u, enableXfa: d } = this._params;
                return (0, _util.shadow)(this, "loadingParams", {
                  disableAutoFetch: u,
                  enableXfa: d
                });
              }
            }
            _e4 = new WeakMap();
            _t4 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _WorkerTransport_instances = new WeakSet();
            o_fn = function(u, d = null) {
              const f = __privateGet(this, _e4).get(u);
              if (f) return f;
              const p = this.messageHandler.sendWithPromise(u, d);
              return __privateGet(this, _e4).set(u, p), p;
            };
            class PDFObjects {
              constructor() {
                __privateAdd(this, _PDFObjects_instances);
                __privateAdd(this, _e5, /* @__PURE__ */ Object.create(null));
              }
              get(u, d = null) {
                if (d) {
                  const p = __privateMethod(this, _PDFObjects_instances, t_fn).call(this, u);
                  return p.capability.promise.then(() => d(p.data)), null;
                }
                const f = __privateGet(this, _e5)[u];
                if (!(f == null ? void 0 : f.capability.settled)) throw new Error(`Requesting object that isn't resolved yet ${u}.`);
                return f.data;
              }
              has(u) {
                var _a2;
                return ((_a2 = __privateGet(this, _e5)[u]) == null ? void 0 : _a2.capability.settled) || false;
              }
              resolve(u, d = null) {
                const f = __privateMethod(this, _PDFObjects_instances, t_fn).call(this, u);
                f.data = d, f.capability.resolve();
              }
              clear() {
                var _a2;
                for (const u in __privateGet(this, _e5)) {
                  const { data: d } = __privateGet(this, _e5)[u];
                  (_a2 = d == null ? void 0 : d.bitmap) == null ? void 0 : _a2.close();
                }
                __privateSet(this, _e5, /* @__PURE__ */ Object.create(null));
              }
            }
            _e5 = new WeakMap();
            _PDFObjects_instances = new WeakSet();
            t_fn = function(u) {
              var _a2;
              return (_a2 = __privateGet(this, _e5))[u] || (_a2[u] = {
                capability: new _util.PromiseCapability(),
                data: null
              });
            };
            class RenderTask {
              constructor(u) {
                __privateAdd(this, _e6, null);
                __privateSet(this, _e6, u), this.onContinue = null;
              }
              get promise() {
                return __privateGet(this, _e6).capability.promise;
              }
              cancel(u = 0) {
                __privateGet(this, _e6).cancel(null, u);
              }
              get separateAnnots() {
                const { separateAnnots: u } = __privateGet(this, _e6).operatorList;
                if (!u) return false;
                const { annotationCanvasMap: d } = __privateGet(this, _e6);
                return u.form || u.canvas && (d == null ? void 0 : d.size) > 0;
              }
            }
            _e6 = new WeakMap();
            exports.RenderTask = RenderTask;
            const _InternalRenderTask = class _InternalRenderTask {
              constructor({ callback: u, params: d, objs: f, commonObjs: p, annotationCanvasMap: m, operatorList: h, pageIndex: g, canvasFactory: v, filterFactory: A, useRequestAnimationFrame: b = false, pdfBug: E = false, pageColors: j = null }) {
                this.callback = u, this.params = d, this.objs = f, this.commonObjs = p, this.annotationCanvasMap = m, this.operatorListIdx = null, this.operatorList = h, this._pageIndex = g, this.canvasFactory = v, this.filterFactory = A, this._pdfBug = E, this.pageColors = j, this.running = false, this.graphicsReadyCallback = null, this.graphicsReady = false, this._useRequestAnimationFrame = b === true && typeof window < "u", this.cancelled = false, this.capability = new _util.PromiseCapability(), this.task = new RenderTask(this), this._cancelBound = this.cancel.bind(this), this._continueBound = this._continue.bind(this), this._scheduleNextBound = this._scheduleNext.bind(this), this._nextBound = this._next.bind(this), this._canvas = d.canvasContext.canvas;
              }
              get completed() {
                return this.capability.promise.catch(function() {
                });
              }
              initializeGraphics({ transparency: u = false, optionalContentConfig: d }) {
                var _a2, _b;
                if (this.cancelled) return;
                if (this._canvas) {
                  if (__privateGet(_InternalRenderTask, _e7).has(this._canvas)) throw new Error("Cannot use the same canvas during multiple render() operations. Use different canvas or ensure previous operations were cancelled or completed.");
                  __privateGet(_InternalRenderTask, _e7).add(this._canvas);
                }
                this._pdfBug && ((_a2 = globalThis.StepperManager) == null ? void 0 : _a2.enabled) && (this.stepper = globalThis.StepperManager.create(this._pageIndex), this.stepper.init(this.operatorList), this.stepper.nextBreakPoint = this.stepper.getNextBreakPoint());
                const { canvasContext: f, viewport: p, transform: m, background: h } = this.params;
                this.gfx = new _canvas.CanvasGraphics(f, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
                  optionalContentConfig: d
                }, this.annotationCanvasMap, this.pageColors), this.gfx.beginDrawing({
                  transform: m,
                  viewport: p,
                  transparency: u,
                  background: h
                }), this.operatorListIdx = 0, this.graphicsReady = true, (_b = this.graphicsReadyCallback) == null ? void 0 : _b.call(this);
              }
              cancel(u = null, d = 0) {
                var _a2;
                this.running = false, this.cancelled = true, (_a2 = this.gfx) == null ? void 0 : _a2.endDrawing(), __privateGet(_InternalRenderTask, _e7).delete(this._canvas), this.callback(u || new _display_utils.RenderingCancelledException(`Rendering cancelled, page ${this._pageIndex + 1}`, d));
              }
              operatorListChanged() {
                var _a2;
                if (!this.graphicsReady) {
                  this.graphicsReadyCallback || (this.graphicsReadyCallback = this._continueBound);
                  return;
                }
                (_a2 = this.stepper) == null ? void 0 : _a2.updateOperatorList(this.operatorList), !this.running && this._continue();
              }
              _continue() {
                this.running = true, !this.cancelled && (this.task.onContinue ? this.task.onContinue(this._scheduleNextBound) : this._scheduleNext());
              }
              _scheduleNext() {
                this._useRequestAnimationFrame ? window.requestAnimationFrame(() => {
                  this._nextBound().catch(this._cancelBound);
                }) : Promise.resolve().then(this._nextBound).catch(this._cancelBound);
              }
              async _next() {
                this.cancelled || (this.operatorListIdx = this.gfx.executeOperatorList(this.operatorList, this.operatorListIdx, this._continueBound, this.stepper), this.operatorListIdx === this.operatorList.argsArray.length && (this.running = false, this.operatorList.lastChunk && (this.gfx.endDrawing(), __privateGet(_InternalRenderTask, _e7).delete(this._canvas), this.callback())));
              }
            };
            _e7 = new WeakMap();
            __privateAdd(_InternalRenderTask, _e7, /* @__PURE__ */ new WeakSet());
            let InternalRenderTask = _InternalRenderTask;
            const version = "3.11.174";
            exports.version = version;
            const build = "ce8716743";
            exports.build = build;
          }),
          ((i, u, d) => {
            var _e, _t2, _g_instances, r_fn, _e2;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.SerializableEmpty = u.PrintAnnotationStorage = u.AnnotationStorage = void 0;
            var f = d(1), p = d(4), m = d(8);
            const h = Object.freeze({
              map: null,
              hash: "",
              transfers: void 0
            });
            u.SerializableEmpty = h;
            class g {
              constructor() {
                __privateAdd(this, _g_instances);
                __privateAdd(this, _e, false);
                __privateAdd(this, _t2, /* @__PURE__ */ new Map());
                this.onSetModified = null, this.onResetModified = null, this.onAnnotationEditor = null;
              }
              getValue(b, E) {
                const j = __privateGet(this, _t2).get(b);
                return j === void 0 ? E : Object.assign(E, j);
              }
              getRawValue(b) {
                return __privateGet(this, _t2).get(b);
              }
              remove(b) {
                if (__privateGet(this, _t2).delete(b), __privateGet(this, _t2).size === 0 && this.resetModified(), typeof this.onAnnotationEditor == "function") {
                  for (const E of __privateGet(this, _t2).values()) if (E instanceof p.AnnotationEditor) return;
                  this.onAnnotationEditor(null);
                }
              }
              setValue(b, E) {
                const j = __privateGet(this, _t2).get(b);
                let w = false;
                if (j !== void 0) for (const [S, C] of Object.entries(E)) j[S] !== C && (w = true, j[S] = C);
                else w = true, __privateGet(this, _t2).set(b, E);
                w && __privateMethod(this, _g_instances, r_fn).call(this), E instanceof p.AnnotationEditor && typeof this.onAnnotationEditor == "function" && this.onAnnotationEditor(E.constructor._type);
              }
              has(b) {
                return __privateGet(this, _t2).has(b);
              }
              getAll() {
                return __privateGet(this, _t2).size > 0 ? (0, f.objectFromMap)(__privateGet(this, _t2)) : null;
              }
              setAll(b) {
                for (const [E, j] of Object.entries(b)) this.setValue(E, j);
              }
              get size() {
                return __privateGet(this, _t2).size;
              }
              resetModified() {
                __privateGet(this, _e) && (__privateSet(this, _e, false), typeof this.onResetModified == "function" && this.onResetModified());
              }
              get print() {
                return new v(this);
              }
              get serializable() {
                if (__privateGet(this, _t2).size === 0) return h;
                const b = /* @__PURE__ */ new Map(), E = new m.MurmurHash3_64(), j = [], w = /* @__PURE__ */ Object.create(null);
                let S = false;
                for (const [C, _] of __privateGet(this, _t2)) {
                  const R = _ instanceof p.AnnotationEditor ? _.serialize(false, w) : _;
                  R && (b.set(C, R), E.update(`${C}:${JSON.stringify(R)}`), S || (S = !!R.bitmap));
                }
                if (S) for (const C of b.values()) C.bitmap && j.push(C.bitmap);
                return b.size > 0 ? {
                  map: b,
                  hash: E.hexdigest(),
                  transfers: j
                } : h;
              }
            }
            _e = new WeakMap();
            _t2 = new WeakMap();
            _g_instances = new WeakSet();
            r_fn = function() {
              __privateGet(this, _e) || (__privateSet(this, _e, true), typeof this.onSetModified == "function" && this.onSetModified());
            };
            u.AnnotationStorage = g;
            class v extends g {
              constructor(b) {
                super();
                __privateAdd(this, _e2);
                const { map: E, hash: j, transfers: w } = b.serializable, S = structuredClone(E, w ? {
                  transfer: w
                } : null);
                __privateSet(this, _e2, {
                  map: S,
                  hash: j,
                  transfers: w
                });
              }
              get print() {
                (0, f.unreachable)("Should not call PrintAnnotationStorage.print");
              }
              get serializable() {
                return __privateGet(this, _e2);
              }
            }
            _e2 = new WeakMap();
            u.PrintAnnotationStorage = v;
          }),
          ((i, u, d) => {
            var _e, _t2, _r, _n, _o2, _i, _s, _l, _c, _a, _p, _d, _f, _m, _h_instances, g_fn, x_fn, _h_static, h_fn, u_fn, A_fn, j_fn, E_fn, S_fn, R_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.AnnotationEditor = void 0;
            var f = d(5), p = d(1), m = d(6);
            const _h = class _h {
              constructor(A) {
                __privateAdd(this, _h_instances);
                __privateAdd(this, _e, "");
                __privateAdd(this, _t2, false);
                __privateAdd(this, _r, null);
                __privateAdd(this, _n, null);
                __privateAdd(this, _o2, null);
                __privateAdd(this, _i, false);
                __privateAdd(this, _s, null);
                __privateAdd(this, _l, this.focusin.bind(this));
                __privateAdd(this, _c, this.focusout.bind(this));
                __privateAdd(this, _a, false);
                __privateAdd(this, _p, false);
                __privateAdd(this, _d, false);
                __publicField(this, "_initialOptions", /* @__PURE__ */ Object.create(null));
                __publicField(this, "_uiManager", null);
                __publicField(this, "_focusEventsAllowed", true);
                __publicField(this, "_l10nPromise", null);
                __privateAdd(this, _f, false);
                __privateAdd(this, _m, _h._zIndex++);
                this.constructor === _h && (0, p.unreachable)("Cannot initialize AnnotationEditor."), this.parent = A.parent, this.id = A.id, this.width = this.height = null, this.pageIndex = A.parent.pageIndex, this.name = A.name, this.div = null, this._uiManager = A.uiManager, this.annotationElementId = null, this._willKeepAspectRatio = false, this._initialOptions.isCentered = A.isCentered, this._structTreeParentId = null;
                const { rotation: b, rawDims: { pageWidth: E, pageHeight: j, pageX: w, pageY: S } } = this.parent.viewport;
                this.rotation = b, this.pageRotation = (360 + b - this._uiManager.viewParameters.rotation) % 360, this.pageDimensions = [
                  E,
                  j
                ], this.pageTranslation = [
                  w,
                  S
                ];
                const [C, _] = this.parentDimensions;
                this.x = A.x / C, this.y = A.y / _, this.isAttachedToDOM = false, this.deleted = false;
              }
              get editorType() {
                return Object.getPrototypeOf(this).constructor._type;
              }
              static get _defaultLineColor() {
                return (0, p.shadow)(this, "_defaultLineColor", this._colorManager.getHexCode("CanvasText"));
              }
              static deleteAnnotationElement(A) {
                const b = new g({
                  id: A.parent.getNextId(),
                  parent: A.parent,
                  uiManager: A._uiManager
                });
                b.annotationElementId = A.annotationElementId, b.deleted = true, b._uiManager.addToAnnotationStorage(b);
              }
              static initialize(A, b = null) {
                if (_h._l10nPromise || (_h._l10nPromise = new Map([
                  "editor_alt_text_button_label",
                  "editor_alt_text_edit_button_label",
                  "editor_alt_text_decorative_tooltip"
                ].map((j) => [
                  j,
                  A.get(j)
                ]))), b == null ? void 0 : b.strings) for (const j of b.strings) _h._l10nPromise.set(j, A.get(j));
                if (_h._borderLineWidth !== -1) return;
                const E = getComputedStyle(document.documentElement);
                _h._borderLineWidth = parseFloat(E.getPropertyValue("--outline-width")) || 0;
              }
              static updateDefaultParams(A, b) {
              }
              static get defaultPropertiesToUpdate() {
                return [];
              }
              static isHandlingMimeForPasting(A) {
                return false;
              }
              static paste(A, b) {
                (0, p.unreachable)("Not implemented");
              }
              get propertiesToUpdate() {
                return [];
              }
              get _isDraggable() {
                return __privateGet(this, _f);
              }
              set _isDraggable(A) {
                var _a2;
                __privateSet(this, _f, A), (_a2 = this.div) == null ? void 0 : _a2.classList.toggle("draggable", A);
              }
              center() {
                const [A, b] = this.pageDimensions;
                switch (this.parentRotation) {
                  case 90:
                    this.x -= this.height * b / (A * 2), this.y += this.width * A / (b * 2);
                    break;
                  case 180:
                    this.x += this.width / 2, this.y += this.height / 2;
                    break;
                  case 270:
                    this.x += this.height * b / (A * 2), this.y -= this.width * A / (b * 2);
                    break;
                  default:
                    this.x -= this.width / 2, this.y -= this.height / 2;
                    break;
                }
                this.fixAndSetPosition();
              }
              addCommands(A) {
                this._uiManager.addCommands(A);
              }
              get currentLayer() {
                return this._uiManager.currentLayer;
              }
              setInBackground() {
                this.div.style.zIndex = 0;
              }
              setInForeground() {
                this.div.style.zIndex = __privateGet(this, _m);
              }
              setParent(A) {
                A !== null && (this.pageIndex = A.pageIndex, this.pageDimensions = A.pageDimensions), this.parent = A;
              }
              focusin(A) {
                this._focusEventsAllowed && (__privateGet(this, _a) ? __privateSet(this, _a, false) : this.parent.setSelected(this));
              }
              focusout(A) {
                var _a2, _b;
                !this._focusEventsAllowed || !this.isAttachedToDOM || ((_a2 = A.relatedTarget) == null ? void 0 : _a2.closest(`#${this.id}`)) || (A.preventDefault(), ((_b = this.parent) == null ? void 0 : _b.isMultipleSelection) || this.commitOrRemove());
              }
              commitOrRemove() {
                this.isEmpty() ? this.remove() : this.commit();
              }
              commit() {
                this.addToAnnotationStorage();
              }
              addToAnnotationStorage() {
                this._uiManager.addToAnnotationStorage(this);
              }
              setAt(A, b, E, j) {
                const [w, S] = this.parentDimensions;
                [E, j] = this.screenToPageTranslation(E, j), this.x = (A + E) / w, this.y = (b + j) / S, this.fixAndSetPosition();
              }
              translate(A, b) {
                __privateMethod(this, _h_instances, g_fn).call(this, this.parentDimensions, A, b);
              }
              translateInPage(A, b) {
                __privateMethod(this, _h_instances, g_fn).call(this, this.pageDimensions, A, b), this.div.scrollIntoView({
                  block: "nearest"
                });
              }
              drag(A, b) {
                const [E, j] = this.parentDimensions;
                if (this.x += A / E, this.y += b / j, this.parent && (this.x < 0 || this.x > 1 || this.y < 0 || this.y > 1)) {
                  const { x: R, y: M } = this.div.getBoundingClientRect();
                  this.parent.findNewParent(this, R, M) && (this.x -= Math.floor(this.x), this.y -= Math.floor(this.y));
                }
                let { x: w, y: S } = this;
                const [C, _] = __privateMethod(this, _h_instances, x_fn).call(this);
                w += C, S += _, this.div.style.left = `${(100 * w).toFixed(2)}%`, this.div.style.top = `${(100 * S).toFixed(2)}%`, this.div.scrollIntoView({
                  block: "nearest"
                });
              }
              fixAndSetPosition() {
                const [A, b] = this.pageDimensions;
                let { x: E, y: j, width: w, height: S } = this;
                switch (w *= A, S *= b, E *= A, j *= b, this.rotation) {
                  case 0:
                    E = Math.max(0, Math.min(A - w, E)), j = Math.max(0, Math.min(b - S, j));
                    break;
                  case 90:
                    E = Math.max(0, Math.min(A - S, E)), j = Math.min(b, Math.max(w, j));
                    break;
                  case 180:
                    E = Math.min(A, Math.max(w, E)), j = Math.min(b, Math.max(S, j));
                    break;
                  case 270:
                    E = Math.min(A, Math.max(S, E)), j = Math.max(0, Math.min(b - w, j));
                    break;
                }
                this.x = E /= A, this.y = j /= b;
                const [C, _] = __privateMethod(this, _h_instances, x_fn).call(this);
                E += C, j += _;
                const { style: R } = this.div;
                R.left = `${(100 * E).toFixed(2)}%`, R.top = `${(100 * j).toFixed(2)}%`, this.moveInDOM();
              }
              screenToPageTranslation(A, b) {
                var _a2;
                return __privateMethod(_a2 = _h, _h_static, h_fn).call(_a2, A, b, this.parentRotation);
              }
              pageTranslationToScreen(A, b) {
                var _a2;
                return __privateMethod(_a2 = _h, _h_static, h_fn).call(_a2, A, b, 360 - this.parentRotation);
              }
              get parentScale() {
                return this._uiManager.viewParameters.realScale;
              }
              get parentRotation() {
                return (this._uiManager.viewParameters.rotation + this.pageRotation) % 360;
              }
              get parentDimensions() {
                const { parentScale: A, pageDimensions: [b, E] } = this, j = b * A, w = E * A;
                return p.FeatureTest.isCSSRoundSupported ? [
                  Math.round(j),
                  Math.round(w)
                ] : [
                  j,
                  w
                ];
              }
              setDims(A, b) {
                var _a2;
                const [E, j] = this.parentDimensions;
                this.div.style.width = `${(100 * A / E).toFixed(2)}%`, __privateGet(this, _i) || (this.div.style.height = `${(100 * b / j).toFixed(2)}%`), (_a2 = __privateGet(this, _r)) == null ? void 0 : _a2.classList.toggle("small", A < _h.SMALL_EDITOR_SIZE || b < _h.SMALL_EDITOR_SIZE);
              }
              fixDims() {
                const { style: A } = this.div, { height: b, width: E } = A, j = E.endsWith("%"), w = !__privateGet(this, _i) && b.endsWith("%");
                if (j && w) return;
                const [S, C] = this.parentDimensions;
                j || (A.width = `${(100 * parseFloat(E) / S).toFixed(2)}%`), !__privateGet(this, _i) && !w && (A.height = `${(100 * parseFloat(b) / C).toFixed(2)}%`);
              }
              getInitialTranslation() {
                return [
                  0,
                  0
                ];
              }
              async addAltTextButton() {
                if (__privateGet(this, _r)) return;
                const A = __privateSet(this, _r, document.createElement("button"));
                A.className = "altText";
                const b = await _h._l10nPromise.get("editor_alt_text_button_label");
                A.textContent = b, A.setAttribute("aria-label", b), A.tabIndex = "0", A.addEventListener("contextmenu", m.noContextMenu), A.addEventListener("pointerdown", (E) => E.stopPropagation()), A.addEventListener("click", (E) => {
                  E.preventDefault(), this._uiManager.editAltText(this);
                }, {
                  capture: true
                }), A.addEventListener("keydown", (E) => {
                  E.target === A && E.key === "Enter" && (E.preventDefault(), this._uiManager.editAltText(this));
                }), __privateMethod(this, _h_instances, S_fn).call(this), this.div.append(A), _h.SMALL_EDITOR_SIZE || (_h.SMALL_EDITOR_SIZE = Math.min(128, Math.round(A.getBoundingClientRect().width * 1.4)));
              }
              getClientDimensions() {
                return this.div.getBoundingClientRect();
              }
              get altTextData() {
                return {
                  altText: __privateGet(this, _e),
                  decorative: __privateGet(this, _t2)
                };
              }
              set altTextData({ altText: A, decorative: b }) {
                __privateGet(this, _e) === A && __privateGet(this, _t2) === b || (__privateSet(this, _e, A), __privateSet(this, _t2, b), __privateMethod(this, _h_instances, S_fn).call(this));
              }
              render() {
                this.div = document.createElement("div"), this.div.setAttribute("data-editor-rotation", (360 - this.rotation) % 360), this.div.className = this.name, this.div.setAttribute("id", this.id), this.div.setAttribute("tabIndex", 0), this.setInForeground(), this.div.addEventListener("focusin", __privateGet(this, _l)), this.div.addEventListener("focusout", __privateGet(this, _c));
                const [A, b] = this.parentDimensions;
                this.parentRotation % 180 !== 0 && (this.div.style.maxWidth = `${(100 * b / A).toFixed(2)}%`, this.div.style.maxHeight = `${(100 * A / b).toFixed(2)}%`);
                const [E, j] = this.getInitialTranslation();
                return this.translate(E, j), (0, f.bindEvents)(this, this.div, [
                  "pointerdown"
                ]), this.div;
              }
              pointerdown(A) {
                const { isMac: b } = p.FeatureTest.platform;
                if (A.button !== 0 || A.ctrlKey && b) {
                  A.preventDefault();
                  return;
                }
                __privateSet(this, _a, true), __privateMethod(this, _h_instances, R_fn).call(this, A);
              }
              moveInDOM() {
                var _a2;
                (_a2 = this.parent) == null ? void 0 : _a2.moveEditorInDOM(this);
              }
              _setParentAndPosition(A, b, E) {
                A.changeParent(this), this.x = b, this.y = E, this.fixAndSetPosition();
              }
              getRect(A, b) {
                const E = this.parentScale, [j, w] = this.pageDimensions, [S, C] = this.pageTranslation, _ = A / E, R = b / E, M = this.x * j, T = this.y * w, D = this.width * j, O = this.height * w;
                switch (this.rotation) {
                  case 0:
                    return [
                      M + _ + S,
                      w - T - R - O + C,
                      M + _ + D + S,
                      w - T - R + C
                    ];
                  case 90:
                    return [
                      M + R + S,
                      w - T + _ + C,
                      M + R + O + S,
                      w - T + _ + D + C
                    ];
                  case 180:
                    return [
                      M - _ - D + S,
                      w - T + R + C,
                      M - _ + S,
                      w - T + R + O + C
                    ];
                  case 270:
                    return [
                      M - R - O + S,
                      w - T - _ - D + C,
                      M - R + S,
                      w - T - _ + C
                    ];
                  default:
                    throw new Error("Invalid rotation");
                }
              }
              getRectInCurrentCoords(A, b) {
                const [E, j, w, S] = A, C = w - E, _ = S - j;
                switch (this.rotation) {
                  case 0:
                    return [
                      E,
                      b - S,
                      C,
                      _
                    ];
                  case 90:
                    return [
                      E,
                      b - j,
                      _,
                      C
                    ];
                  case 180:
                    return [
                      w,
                      b - j,
                      C,
                      _
                    ];
                  case 270:
                    return [
                      w,
                      b - S,
                      _,
                      C
                    ];
                  default:
                    throw new Error("Invalid rotation");
                }
              }
              onceAdded() {
              }
              isEmpty() {
                return false;
              }
              enableEditMode() {
                __privateSet(this, _d, true);
              }
              disableEditMode() {
                __privateSet(this, _d, false);
              }
              isInEditMode() {
                return __privateGet(this, _d);
              }
              shouldGetKeyboardEvents() {
                return false;
              }
              needsToBeRebuilt() {
                return this.div && !this.isAttachedToDOM;
              }
              rebuild() {
                var _a2, _b;
                (_a2 = this.div) == null ? void 0 : _a2.addEventListener("focusin", __privateGet(this, _l)), (_b = this.div) == null ? void 0 : _b.addEventListener("focusout", __privateGet(this, _c));
              }
              serialize(A = false, b = null) {
                (0, p.unreachable)("An editor must be serializable");
              }
              static deserialize(A, b, E) {
                const j = new this.prototype.constructor({
                  parent: b,
                  id: b.getNextId(),
                  uiManager: E
                });
                j.rotation = A.rotation;
                const [w, S] = j.pageDimensions, [C, _, R, M] = j.getRectInCurrentCoords(A.rect, S);
                return j.x = C / w, j.y = _ / S, j.width = R / w, j.height = M / S, j;
              }
              remove() {
                var _a2;
                this.div.removeEventListener("focusin", __privateGet(this, _l)), this.div.removeEventListener("focusout", __privateGet(this, _c)), this.isEmpty() || this.commit(), this.parent ? this.parent.remove(this) : this._uiManager.removeEditor(this), (_a2 = __privateGet(this, _r)) == null ? void 0 : _a2.remove(), __privateSet(this, _r, null), __privateSet(this, _n, null);
              }
              get isResizable() {
                return false;
              }
              makeResizable() {
                this.isResizable && (__privateMethod(this, _h_instances, A_fn).call(this), __privateGet(this, _s).classList.remove("hidden"));
              }
              select() {
                var _a2;
                this.makeResizable(), (_a2 = this.div) == null ? void 0 : _a2.classList.add("selectedEditor");
              }
              unselect() {
                var _a2, _b, _c2;
                (_a2 = __privateGet(this, _s)) == null ? void 0 : _a2.classList.add("hidden"), (_b = this.div) == null ? void 0 : _b.classList.remove("selectedEditor"), ((_c2 = this.div) == null ? void 0 : _c2.contains(document.activeElement)) && this._uiManager.currentLayer.div.focus();
              }
              updateParams(A, b) {
              }
              disableEditing() {
                __privateGet(this, _r) && (__privateGet(this, _r).hidden = true);
              }
              enableEditing() {
                __privateGet(this, _r) && (__privateGet(this, _r).hidden = false);
              }
              enterInEditMode() {
              }
              get contentDiv() {
                return this.div;
              }
              get isEditing() {
                return __privateGet(this, _p);
              }
              set isEditing(A) {
                __privateSet(this, _p, A), this.parent && (A ? (this.parent.setSelected(this), this.parent.setActiveEditor(this)) : this.parent.setActiveEditor(null));
              }
              setAspectRatio(A, b) {
                __privateSet(this, _i, true);
                const E = A / b, { style: j } = this.div;
                j.aspectRatio = E, j.height = "auto";
              }
              static get MIN_SIZE() {
                return 16;
              }
            };
            _e = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _a = new WeakMap();
            _p = new WeakMap();
            _d = new WeakMap();
            _f = new WeakMap();
            _m = new WeakMap();
            _h_instances = new WeakSet();
            g_fn = function([A, b], E, j) {
              [E, j] = this.screenToPageTranslation(E, j), this.x += E / A, this.y += j / b, this.fixAndSetPosition();
            };
            x_fn = function() {
              const [A, b] = this.parentDimensions, { _borderLineWidth: E } = _h, j = E / A, w = E / b;
              switch (this.rotation) {
                case 90:
                  return [
                    -j,
                    w
                  ];
                case 180:
                  return [
                    j,
                    w
                  ];
                case 270:
                  return [
                    j,
                    -w
                  ];
                default:
                  return [
                    -j,
                    -w
                  ];
              }
            };
            _h_static = new WeakSet();
            h_fn = function(A, b, E) {
              switch (E) {
                case 90:
                  return [
                    b,
                    -A
                  ];
                case 180:
                  return [
                    -A,
                    -b
                  ];
                case 270:
                  return [
                    -b,
                    A
                  ];
                default:
                  return [
                    A,
                    b
                  ];
              }
            };
            u_fn = function(A) {
              switch (A) {
                case 90: {
                  const [b, E] = this.pageDimensions;
                  return [
                    0,
                    -b / E,
                    E / b,
                    0
                  ];
                }
                case 180:
                  return [
                    -1,
                    0,
                    0,
                    -1
                  ];
                case 270: {
                  const [b, E] = this.pageDimensions;
                  return [
                    0,
                    b / E,
                    -E / b,
                    0
                  ];
                }
                default:
                  return [
                    1,
                    0,
                    0,
                    1
                  ];
              }
            };
            A_fn = function() {
              if (__privateGet(this, _s)) return;
              __privateSet(this, _s, document.createElement("div")), __privateGet(this, _s).classList.add("resizers");
              const A = [
                "topLeft",
                "topRight",
                "bottomRight",
                "bottomLeft"
              ];
              this._willKeepAspectRatio || A.push("topMiddle", "middleRight", "bottomMiddle", "middleLeft");
              for (const b of A) {
                const E = document.createElement("div");
                __privateGet(this, _s).append(E), E.classList.add("resizer", b), E.addEventListener("pointerdown", __privateMethod(this, _h_instances, j_fn).bind(this, b)), E.addEventListener("contextmenu", m.noContextMenu);
              }
              this.div.prepend(__privateGet(this, _s));
            };
            j_fn = function(A, b) {
              b.preventDefault();
              const { isMac: E } = p.FeatureTest.platform;
              if (b.button !== 0 || b.ctrlKey && E) return;
              const j = __privateMethod(this, _h_instances, E_fn).bind(this, A), w = this._isDraggable;
              this._isDraggable = false;
              const S = {
                passive: true,
                capture: true
              };
              window.addEventListener("pointermove", j, S);
              const C = this.x, _ = this.y, R = this.width, M = this.height, T = this.parent.div.style.cursor, D = this.div.style.cursor;
              this.div.style.cursor = this.parent.div.style.cursor = window.getComputedStyle(b.target).cursor;
              const O = () => {
                this._isDraggable = w, window.removeEventListener("pointerup", O), window.removeEventListener("blur", O), window.removeEventListener("pointermove", j, S), this.parent.div.style.cursor = T, this.div.style.cursor = D;
                const q = this.x, Y = this.y, te = this.width, ne = this.height;
                q === C && Y === _ && te === R && ne === M || this.addCommands({
                  cmd: () => {
                    this.width = te, this.height = ne, this.x = q, this.y = Y;
                    const [le, ce] = this.parentDimensions;
                    this.setDims(le * te, ce * ne), this.fixAndSetPosition();
                  },
                  undo: () => {
                    this.width = R, this.height = M, this.x = C, this.y = _;
                    const [le, ce] = this.parentDimensions;
                    this.setDims(le * R, ce * M), this.fixAndSetPosition();
                  },
                  mustExec: true
                });
              };
              window.addEventListener("pointerup", O), window.addEventListener("blur", O);
            };
            E_fn = function(A, b) {
              const [E, j] = this.parentDimensions, w = this.x, S = this.y, C = this.width, _ = this.height, R = _h.MIN_SIZE / E, M = _h.MIN_SIZE / j, T = (we) => Math.round(we * 1e4) / 1e4, D = __privateMethod(this, _h_instances, u_fn).call(this, this.rotation), O = (we, ve) => [
                D[0] * we + D[2] * ve,
                D[1] * we + D[3] * ve
              ], q = __privateMethod(this, _h_instances, u_fn).call(this, 360 - this.rotation), Y = (we, ve) => [
                q[0] * we + q[2] * ve,
                q[1] * we + q[3] * ve
              ];
              let te, ne, le = false, ce = false;
              switch (A) {
                case "topLeft":
                  le = true, te = (we, ve) => [
                    0,
                    0
                  ], ne = (we, ve) => [
                    we,
                    ve
                  ];
                  break;
                case "topMiddle":
                  te = (we, ve) => [
                    we / 2,
                    0
                  ], ne = (we, ve) => [
                    we / 2,
                    ve
                  ];
                  break;
                case "topRight":
                  le = true, te = (we, ve) => [
                    we,
                    0
                  ], ne = (we, ve) => [
                    0,
                    ve
                  ];
                  break;
                case "middleRight":
                  ce = true, te = (we, ve) => [
                    we,
                    ve / 2
                  ], ne = (we, ve) => [
                    0,
                    ve / 2
                  ];
                  break;
                case "bottomRight":
                  le = true, te = (we, ve) => [
                    we,
                    ve
                  ], ne = (we, ve) => [
                    0,
                    0
                  ];
                  break;
                case "bottomMiddle":
                  te = (we, ve) => [
                    we / 2,
                    ve
                  ], ne = (we, ve) => [
                    we / 2,
                    0
                  ];
                  break;
                case "bottomLeft":
                  le = true, te = (we, ve) => [
                    0,
                    ve
                  ], ne = (we, ve) => [
                    we,
                    0
                  ];
                  break;
                case "middleLeft":
                  ce = true, te = (we, ve) => [
                    0,
                    ve / 2
                  ], ne = (we, ve) => [
                    we,
                    ve / 2
                  ];
                  break;
              }
              const fe = te(C, _), ue = ne(C, _);
              let ge = O(...ue);
              const me = T(w + ge[0]), se = T(S + ge[1]);
              let oe = 1, pe = 1, [xe, ie] = this.screenToPageTranslation(b.movementX, b.movementY);
              if ([xe, ie] = Y(xe / E, ie / j), le) {
                const we = Math.hypot(C, _);
                oe = pe = Math.max(Math.min(Math.hypot(ue[0] - fe[0] - xe, ue[1] - fe[1] - ie) / we, 1 / C, 1 / _), R / C, M / _);
              } else ce ? oe = Math.max(R, Math.min(1, Math.abs(ue[0] - fe[0] - xe))) / C : pe = Math.max(M, Math.min(1, Math.abs(ue[1] - fe[1] - ie))) / _;
              const be = T(C * oe), Ae = T(_ * pe);
              ge = O(...ne(be, Ae));
              const ye = me - ge[0], _e2 = se - ge[1];
              this.width = be, this.height = Ae, this.x = ye, this.y = _e2, this.setDims(E * be, j * Ae), this.fixAndSetPosition();
            };
            S_fn = async function() {
              var _a2;
              const A = __privateGet(this, _r);
              if (!A) return;
              if (!__privateGet(this, _e) && !__privateGet(this, _t2)) {
                A.classList.remove("done"), (_a2 = __privateGet(this, _n)) == null ? void 0 : _a2.remove();
                return;
              }
              _h._l10nPromise.get("editor_alt_text_edit_button_label").then((E) => {
                A.setAttribute("aria-label", E);
              });
              let b = __privateGet(this, _n);
              if (!b) {
                __privateSet(this, _n, b = document.createElement("span")), b.className = "tooltip", b.setAttribute("role", "tooltip");
                const E = b.id = `alt-text-tooltip-${this.id}`;
                A.setAttribute("aria-describedby", E);
                const j = 100;
                A.addEventListener("mouseenter", () => {
                  __privateSet(this, _o2, setTimeout(() => {
                    __privateSet(this, _o2, null), __privateGet(this, _n).classList.add("show"), this._uiManager._eventBus.dispatch("reporttelemetry", {
                      source: this,
                      details: {
                        type: "editing",
                        subtype: this.editorType,
                        data: {
                          action: "alt_text_tooltip"
                        }
                      }
                    });
                  }, j));
                }), A.addEventListener("mouseleave", () => {
                  var _a3;
                  clearTimeout(__privateGet(this, _o2)), __privateSet(this, _o2, null), (_a3 = __privateGet(this, _n)) == null ? void 0 : _a3.classList.remove("show");
                });
              }
              A.classList.add("done"), b.innerText = __privateGet(this, _t2) ? await _h._l10nPromise.get("editor_alt_text_decorative_tooltip") : __privateGet(this, _e), b.parentNode || A.append(b);
            };
            R_fn = function(A) {
              if (!this._isDraggable) return;
              const b = this._uiManager.isSelected(this);
              this._uiManager.setUpDragSession();
              let E, j;
              b && (E = {
                passive: true,
                capture: true
              }, j = (S) => {
                const [C, _] = this.screenToPageTranslation(S.movementX, S.movementY);
                this._uiManager.dragSelectedEditors(C, _);
              }, window.addEventListener("pointermove", j, E));
              const w = () => {
                if (window.removeEventListener("pointerup", w), window.removeEventListener("blur", w), b && window.removeEventListener("pointermove", j, E), __privateSet(this, _a, false), !this._uiManager.endDragSession()) {
                  const { isMac: S } = p.FeatureTest.platform;
                  A.ctrlKey && !S || A.shiftKey || A.metaKey && S ? this.parent.toggleSelected(this) : this.parent.setSelected(this);
                }
              };
              window.addEventListener("pointerup", w), window.addEventListener("blur", w);
            };
            __privateAdd(_h, _h_static);
            __publicField(_h, "_borderLineWidth", -1);
            __publicField(_h, "_colorManager", new f.ColorManager());
            __publicField(_h, "_zIndex", 1);
            __publicField(_h, "SMALL_EDITOR_SIZE", 0);
            let h = _h;
            u.AnnotationEditor = h;
            class g extends h {
              constructor(A) {
                super(A), this.annotationElementId = A.annotationElementId, this.deleted = true;
              }
              serialize() {
                return {
                  id: this.annotationElementId,
                  deleted: true,
                  pageIndex: this.pageIndex
                };
              }
            }
          }),
          ((i, u, d) => {
            var _e, _e2, _t2, _r, _v_instances, n_fn, _e3, _t3, _r2, _n, _b_instances, e_fn, _e4, _t4, _r3, _n2, _o2, _i, _s, _l, _c, _a, _p, _d, _f, _m, _g, _x, _h, _u, _A, _j, _E2, _S, _R, _M, _P, _L, _v2, _$, _T, _I, _y, _C, __, _O, _j_instances, D_fn, B_fn, F_fn, N_fn, k_fn, w_fn, b_fn, U_fn, W_fn, Q_fn, H_fn, z_fn, V_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.KeyboardManager = u.CommandManager = u.ColorManager = u.AnnotationEditorUIManager = void 0, u.bindEvents = m, u.opacityToHex = h;
            var f = d(1), p = d(6);
            function m(w, S, C) {
              for (const _ of C) S.addEventListener(_, w[_].bind(w));
            }
            function h(w) {
              return Math.round(Math.min(255, Math.max(1, 255 * w))).toString(16).padStart(2, "0");
            }
            class g {
              constructor() {
                __privateAdd(this, _e, 0);
              }
              getId() {
                return `${f.AnnotationEditorPrefix}${__privateWrapper(this, _e)._++}`;
              }
            }
            _e = new WeakMap();
            const _v = class _v {
              constructor() {
                __privateAdd(this, _v_instances);
                __privateAdd(this, _e2, (0, f.getUuid)());
                __privateAdd(this, _t2, 0);
                __privateAdd(this, _r, null);
              }
              static get _isSVGFittingCanvas() {
                const S = 'data:image/svg+xml;charset=UTF-8,<svg viewBox="0 0 1 1" width="1" height="1" xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:red;"/></svg>', _ = new OffscreenCanvas(1, 3).getContext("2d"), R = new Image();
                R.src = S;
                const M = R.decode().then(() => (_.drawImage(R, 0, 0, 1, 1, 0, 0, 1, 3), new Uint32Array(_.getImageData(0, 0, 1, 1).data.buffer)[0] === 0));
                return (0, f.shadow)(this, "_isSVGFittingCanvas", M);
              }
              async getFromFile(S) {
                const { lastModified: C, name: _, size: R, type: M } = S;
                return __privateMethod(this, _v_instances, n_fn).call(this, `${C}_${_}_${R}_${M}`, S);
              }
              async getFromUrl(S) {
                return __privateMethod(this, _v_instances, n_fn).call(this, S, S);
              }
              async getFromId(S) {
                __privateGet(this, _r) || __privateSet(this, _r, /* @__PURE__ */ new Map());
                const C = __privateGet(this, _r).get(S);
                return C ? C.bitmap ? (C.refCounter += 1, C) : C.file ? this.getFromFile(C.file) : this.getFromUrl(C.url) : null;
              }
              getSvgUrl(S) {
                const C = __privateGet(this, _r).get(S);
                return (C == null ? void 0 : C.isSvg) ? C.svgUrl : null;
              }
              deleteId(S) {
                __privateGet(this, _r) || __privateSet(this, _r, /* @__PURE__ */ new Map());
                const C = __privateGet(this, _r).get(S);
                C && (C.refCounter -= 1, C.refCounter === 0 && (C.bitmap = null));
              }
              isValidId(S) {
                return S.startsWith(`image_${__privateGet(this, _e2)}_`);
              }
            };
            _e2 = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _v_instances = new WeakSet();
            n_fn = async function(S, C) {
              __privateGet(this, _r) || __privateSet(this, _r, /* @__PURE__ */ new Map());
              let _ = __privateGet(this, _r).get(S);
              if (_ === null) return null;
              if (_ == null ? void 0 : _.bitmap) return _.refCounter += 1, _;
              try {
                _ || (_ = {
                  bitmap: null,
                  id: `image_${__privateGet(this, _e2)}_${__privateWrapper(this, _t2)._++}`,
                  refCounter: 0,
                  isSvg: false
                });
                let R;
                if (typeof C == "string") {
                  _.url = C;
                  const M = await fetch(C);
                  if (!M.ok) throw new Error(M.statusText);
                  R = await M.blob();
                } else R = _.file = C;
                if (R.type === "image/svg+xml") {
                  const M = _v._isSVGFittingCanvas, T = new FileReader(), D = new Image(), O = new Promise((q, Y) => {
                    D.onload = () => {
                      _.bitmap = D, _.isSvg = true, q();
                    }, T.onload = async () => {
                      const te = _.svgUrl = T.result;
                      D.src = await M ? `${te}#svgView(preserveAspectRatio(none))` : te;
                    }, D.onerror = T.onerror = Y;
                  });
                  T.readAsDataURL(R), await O;
                } else _.bitmap = await createImageBitmap(R);
                _.refCounter = 1;
              } catch (R) {
                console.error(R), _ = null;
              }
              return __privateGet(this, _r).set(S, _), _ && __privateGet(this, _r).set(_.id, _), _;
            };
            let v = _v;
            class A {
              constructor(S = 128) {
                __privateAdd(this, _e3, []);
                __privateAdd(this, _t3, false);
                __privateAdd(this, _r2);
                __privateAdd(this, _n, -1);
                __privateSet(this, _r2, S);
              }
              add({ cmd: S, undo: C, mustExec: _, type: R = NaN, overwriteIfSameType: M = false, keepUndo: T = false }) {
                if (_ && S(), __privateGet(this, _t3)) return;
                const D = {
                  cmd: S,
                  undo: C,
                  type: R
                };
                if (__privateGet(this, _n) === -1) {
                  __privateGet(this, _e3).length > 0 && (__privateGet(this, _e3).length = 0), __privateSet(this, _n, 0), __privateGet(this, _e3).push(D);
                  return;
                }
                if (M && __privateGet(this, _e3)[__privateGet(this, _n)].type === R) {
                  T && (D.undo = __privateGet(this, _e3)[__privateGet(this, _n)].undo), __privateGet(this, _e3)[__privateGet(this, _n)] = D;
                  return;
                }
                const O = __privateGet(this, _n) + 1;
                O === __privateGet(this, _r2) ? __privateGet(this, _e3).splice(0, 1) : (__privateSet(this, _n, O), O < __privateGet(this, _e3).length && __privateGet(this, _e3).splice(O)), __privateGet(this, _e3).push(D);
              }
              undo() {
                __privateGet(this, _n) !== -1 && (__privateSet(this, _t3, true), __privateGet(this, _e3)[__privateGet(this, _n)].undo(), __privateSet(this, _t3, false), __privateSet(this, _n, __privateGet(this, _n) - 1));
              }
              redo() {
                __privateGet(this, _n) < __privateGet(this, _e3).length - 1 && (__privateSet(this, _n, __privateGet(this, _n) + 1), __privateSet(this, _t3, true), __privateGet(this, _e3)[__privateGet(this, _n)].cmd(), __privateSet(this, _t3, false));
              }
              hasSomethingToUndo() {
                return __privateGet(this, _n) !== -1;
              }
              hasSomethingToRedo() {
                return __privateGet(this, _n) < __privateGet(this, _e3).length - 1;
              }
              destroy() {
                __privateSet(this, _e3, null);
              }
            }
            _e3 = new WeakMap();
            _t3 = new WeakMap();
            _r2 = new WeakMap();
            _n = new WeakMap();
            u.CommandManager = A;
            class b {
              constructor(S) {
                __privateAdd(this, _b_instances);
                this.buffer = [], this.callbacks = /* @__PURE__ */ new Map(), this.allKeys = /* @__PURE__ */ new Set();
                const { isMac: C } = f.FeatureTest.platform;
                for (const [_, R, M = {}] of S) for (const T of _) {
                  const D = T.startsWith("mac+");
                  C && D ? (this.callbacks.set(T.slice(4), {
                    callback: R,
                    options: M
                  }), this.allKeys.add(T.split("+").at(-1))) : !C && !D && (this.callbacks.set(T, {
                    callback: R,
                    options: M
                  }), this.allKeys.add(T.split("+").at(-1)));
                }
              }
              exec(S, C) {
                if (!this.allKeys.has(C.key)) return;
                const _ = this.callbacks.get(__privateMethod(this, _b_instances, e_fn).call(this, C));
                if (!_) return;
                const { callback: R, options: { bubbles: M = false, args: T = [], checker: D = null } } = _;
                D && !D(S, C) || (R.bind(S, ...T)(), M || (C.stopPropagation(), C.preventDefault()));
              }
            }
            _b_instances = new WeakSet();
            e_fn = function(S) {
              S.altKey && this.buffer.push("alt"), S.ctrlKey && this.buffer.push("ctrl"), S.metaKey && this.buffer.push("meta"), S.shiftKey && this.buffer.push("shift"), this.buffer.push(S.key);
              const C = this.buffer.join("+");
              return this.buffer.length = 0, C;
            };
            u.KeyboardManager = b;
            const _E = class _E {
              get _colors() {
                const S = /* @__PURE__ */ new Map([
                  [
                    "CanvasText",
                    null
                  ],
                  [
                    "Canvas",
                    null
                  ]
                ]);
                return (0, p.getColorValues)(S), (0, f.shadow)(this, "_colors", S);
              }
              convert(S) {
                const C = (0, p.getRGB)(S);
                if (!window.matchMedia("(forced-colors: active)").matches) return C;
                for (const [_, R] of this._colors) if (R.every((M, T) => M === C[T])) return _E._colorsMapping.get(_);
                return C;
              }
              getHexCode(S) {
                const C = this._colors.get(S);
                return C ? f.Util.makeHexColor(...C) : S;
              }
            };
            __publicField(_E, "_colorsMapping", /* @__PURE__ */ new Map([
              [
                "CanvasText",
                [
                  0,
                  0,
                  0
                ]
              ],
              [
                "Canvas",
                [
                  255,
                  255,
                  255
                ]
              ]
            ]));
            let E = _E;
            u.ColorManager = E;
            const _j2 = class _j2 {
              constructor(S, C, _, R, M, T) {
                __privateAdd(this, _j_instances);
                __privateAdd(this, _e4, null);
                __privateAdd(this, _t4, /* @__PURE__ */ new Map());
                __privateAdd(this, _r3, /* @__PURE__ */ new Map());
                __privateAdd(this, _n2, null);
                __privateAdd(this, _o2, null);
                __privateAdd(this, _i, new A());
                __privateAdd(this, _s, 0);
                __privateAdd(this, _l, /* @__PURE__ */ new Set());
                __privateAdd(this, _c, null);
                __privateAdd(this, _a, null);
                __privateAdd(this, _p, /* @__PURE__ */ new Set());
                __privateAdd(this, _d, null);
                __privateAdd(this, _f, new g());
                __privateAdd(this, _m, false);
                __privateAdd(this, _g, false);
                __privateAdd(this, _x, null);
                __privateAdd(this, _h, f.AnnotationEditorType.NONE);
                __privateAdd(this, _u, /* @__PURE__ */ new Set());
                __privateAdd(this, _A, null);
                __privateAdd(this, _j, this.blur.bind(this));
                __privateAdd(this, _E2, this.focus.bind(this));
                __privateAdd(this, _S, this.copy.bind(this));
                __privateAdd(this, _R, this.cut.bind(this));
                __privateAdd(this, _M, this.paste.bind(this));
                __privateAdd(this, _P, this.keydown.bind(this));
                __privateAdd(this, _L, this.onEditingAction.bind(this));
                __privateAdd(this, _v2, this.onPageChanging.bind(this));
                __privateAdd(this, _$, this.onScaleChanging.bind(this));
                __privateAdd(this, _T, this.onRotationChanging.bind(this));
                __privateAdd(this, _I, {
                  isEditing: false,
                  isEmpty: true,
                  hasSomethingToUndo: false,
                  hasSomethingToRedo: false,
                  hasSelectedEditor: false
                });
                __privateAdd(this, _y, [
                  0,
                  0
                ]);
                __privateAdd(this, _C, null);
                __privateAdd(this, __, null);
                __privateAdd(this, _O, null);
                __privateSet(this, __, S), __privateSet(this, _O, C), __privateSet(this, _n2, _), this._eventBus = R, this._eventBus._on("editingaction", __privateGet(this, _L)), this._eventBus._on("pagechanging", __privateGet(this, _v2)), this._eventBus._on("scalechanging", __privateGet(this, _$)), this._eventBus._on("rotationchanging", __privateGet(this, _T)), __privateSet(this, _o2, M.annotationStorage), __privateSet(this, _d, M.filterFactory), __privateSet(this, _A, T), this.viewParameters = {
                  realScale: p.PixelsPerInch.PDF_TO_CSS_UNITS,
                  rotation: 0
                };
              }
              static get _keyboardManager() {
                const S = _j2.prototype, C = (M) => {
                  const { activeElement: T } = document;
                  return T && __privateGet(M, __).contains(T) && M.hasSomethingToControl();
                }, _ = this.TRANSLATE_SMALL, R = this.TRANSLATE_BIG;
                return (0, f.shadow)(this, "_keyboardManager", new b([
                  [
                    [
                      "ctrl+a",
                      "mac+meta+a"
                    ],
                    S.selectAll
                  ],
                  [
                    [
                      "ctrl+z",
                      "mac+meta+z"
                    ],
                    S.undo
                  ],
                  [
                    [
                      "ctrl+y",
                      "ctrl+shift+z",
                      "mac+meta+shift+z",
                      "ctrl+shift+Z",
                      "mac+meta+shift+Z"
                    ],
                    S.redo
                  ],
                  [
                    [
                      "Backspace",
                      "alt+Backspace",
                      "ctrl+Backspace",
                      "shift+Backspace",
                      "mac+Backspace",
                      "mac+alt+Backspace",
                      "mac+ctrl+Backspace",
                      "Delete",
                      "ctrl+Delete",
                      "shift+Delete",
                      "mac+Delete"
                    ],
                    S.delete
                  ],
                  [
                    [
                      "Escape",
                      "mac+Escape"
                    ],
                    S.unselectAll
                  ],
                  [
                    [
                      "ArrowLeft",
                      "mac+ArrowLeft"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        -_,
                        0
                      ],
                      checker: C
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowLeft",
                      "mac+shift+ArrowLeft"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        -R,
                        0
                      ],
                      checker: C
                    }
                  ],
                  [
                    [
                      "ArrowRight",
                      "mac+ArrowRight"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        _,
                        0
                      ],
                      checker: C
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowRight",
                      "mac+shift+ArrowRight"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        R,
                        0
                      ],
                      checker: C
                    }
                  ],
                  [
                    [
                      "ArrowUp",
                      "mac+ArrowUp"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        0,
                        -_
                      ],
                      checker: C
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowUp",
                      "mac+shift+ArrowUp"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        0,
                        -R
                      ],
                      checker: C
                    }
                  ],
                  [
                    [
                      "ArrowDown",
                      "mac+ArrowDown"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        0,
                        _
                      ],
                      checker: C
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowDown",
                      "mac+shift+ArrowDown"
                    ],
                    S.translateSelectedEditors,
                    {
                      args: [
                        0,
                        R
                      ],
                      checker: C
                    }
                  ]
                ]));
              }
              destroy() {
                __privateMethod(this, _j_instances, N_fn).call(this), __privateMethod(this, _j_instances, B_fn).call(this), this._eventBus._off("editingaction", __privateGet(this, _L)), this._eventBus._off("pagechanging", __privateGet(this, _v2)), this._eventBus._off("scalechanging", __privateGet(this, _$)), this._eventBus._off("rotationchanging", __privateGet(this, _T));
                for (const S of __privateGet(this, _r3).values()) S.destroy();
                __privateGet(this, _r3).clear(), __privateGet(this, _t4).clear(), __privateGet(this, _p).clear(), __privateSet(this, _e4, null), __privateGet(this, _u).clear(), __privateGet(this, _i).destroy(), __privateGet(this, _n2).destroy();
              }
              get hcmFilter() {
                return (0, f.shadow)(this, "hcmFilter", __privateGet(this, _A) ? __privateGet(this, _d).addHCMFilter(__privateGet(this, _A).foreground, __privateGet(this, _A).background) : "none");
              }
              get direction() {
                return (0, f.shadow)(this, "direction", getComputedStyle(__privateGet(this, __)).direction);
              }
              editAltText(S) {
                var _a2;
                (_a2 = __privateGet(this, _n2)) == null ? void 0 : _a2.editAltText(this, S);
              }
              onPageChanging({ pageNumber: S }) {
                __privateSet(this, _s, S - 1);
              }
              focusMainContainer() {
                __privateGet(this, __).focus();
              }
              findParent(S, C) {
                for (const _ of __privateGet(this, _r3).values()) {
                  const { x: R, y: M, width: T, height: D } = _.div.getBoundingClientRect();
                  if (S >= R && S <= R + T && C >= M && C <= M + D) return _;
                }
                return null;
              }
              disableUserSelect(S = false) {
                __privateGet(this, _O).classList.toggle("noUserSelect", S);
              }
              addShouldRescale(S) {
                __privateGet(this, _p).add(S);
              }
              removeShouldRescale(S) {
                __privateGet(this, _p).delete(S);
              }
              onScaleChanging({ scale: S }) {
                this.commitOrRemove(), this.viewParameters.realScale = S * p.PixelsPerInch.PDF_TO_CSS_UNITS;
                for (const C of __privateGet(this, _p)) C.onScaleChanging();
              }
              onRotationChanging({ pagesRotation: S }) {
                this.commitOrRemove(), this.viewParameters.rotation = S;
              }
              addToAnnotationStorage(S) {
                !S.isEmpty() && __privateGet(this, _o2) && !__privateGet(this, _o2).has(S.id) && __privateGet(this, _o2).setValue(S.id, S);
              }
              blur() {
                if (!this.hasSelection) return;
                const { activeElement: S } = document;
                for (const C of __privateGet(this, _u)) if (C.div.contains(S)) {
                  __privateSet(this, _x, [
                    C,
                    S
                  ]), C._focusEventsAllowed = false;
                  break;
                }
              }
              focus() {
                if (!__privateGet(this, _x)) return;
                const [S, C] = __privateGet(this, _x);
                __privateSet(this, _x, null), C.addEventListener("focusin", () => {
                  S._focusEventsAllowed = true;
                }, {
                  once: true
                }), C.focus();
              }
              addEditListeners() {
                __privateMethod(this, _j_instances, F_fn).call(this), __privateMethod(this, _j_instances, k_fn).call(this);
              }
              removeEditListeners() {
                __privateMethod(this, _j_instances, N_fn).call(this), __privateMethod(this, _j_instances, w_fn).call(this);
              }
              copy(S) {
                var _a2;
                if (S.preventDefault(), (_a2 = __privateGet(this, _e4)) == null ? void 0 : _a2.commitOrRemove(), !this.hasSelection) return;
                const C = [];
                for (const _ of __privateGet(this, _u)) {
                  const R = _.serialize(true);
                  R && C.push(R);
                }
                C.length !== 0 && S.clipboardData.setData("application/pdfjs", JSON.stringify(C));
              }
              cut(S) {
                this.copy(S), this.delete();
              }
              paste(S) {
                S.preventDefault();
                const { clipboardData: C } = S;
                for (const M of C.items) for (const T of __privateGet(this, _a)) if (T.isHandlingMimeForPasting(M.type)) {
                  T.paste(M, this.currentLayer);
                  return;
                }
                let _ = C.getData("application/pdfjs");
                if (!_) return;
                try {
                  _ = JSON.parse(_);
                } catch (M) {
                  (0, f.warn)(`paste: "${M.message}".`);
                  return;
                }
                if (!Array.isArray(_)) return;
                this.unselectAll();
                const R = this.currentLayer;
                try {
                  const M = [];
                  for (const O of _) {
                    const q = R.deserialize(O);
                    if (!q) return;
                    M.push(q);
                  }
                  const T = () => {
                    for (const O of M) __privateMethod(this, _j_instances, H_fn).call(this, O);
                    __privateMethod(this, _j_instances, V_fn).call(this, M);
                  }, D = () => {
                    for (const O of M) O.remove();
                  };
                  this.addCommands({
                    cmd: T,
                    undo: D,
                    mustExec: true
                  });
                } catch (M) {
                  (0, f.warn)(`paste: "${M.message}".`);
                }
              }
              keydown(S) {
                var _a2;
                ((_a2 = this.getActive()) == null ? void 0 : _a2.shouldGetKeyboardEvents()) || _j2._keyboardManager.exec(this, S);
              }
              onEditingAction(S) {
                [
                  "undo",
                  "redo",
                  "delete",
                  "selectAll"
                ].includes(S.name) && this[S.name]();
              }
              setEditingState(S) {
                S ? (__privateMethod(this, _j_instances, D_fn).call(this), __privateMethod(this, _j_instances, F_fn).call(this), __privateMethod(this, _j_instances, k_fn).call(this), __privateMethod(this, _j_instances, b_fn).call(this, {
                  isEditing: __privateGet(this, _h) !== f.AnnotationEditorType.NONE,
                  isEmpty: __privateMethod(this, _j_instances, z_fn).call(this),
                  hasSomethingToUndo: __privateGet(this, _i).hasSomethingToUndo(),
                  hasSomethingToRedo: __privateGet(this, _i).hasSomethingToRedo(),
                  hasSelectedEditor: false
                })) : (__privateMethod(this, _j_instances, B_fn).call(this), __privateMethod(this, _j_instances, N_fn).call(this), __privateMethod(this, _j_instances, w_fn).call(this), __privateMethod(this, _j_instances, b_fn).call(this, {
                  isEditing: false
                }), this.disableUserSelect(false));
              }
              registerEditorTypes(S) {
                if (!__privateGet(this, _a)) {
                  __privateSet(this, _a, S);
                  for (const C of __privateGet(this, _a)) __privateMethod(this, _j_instances, U_fn).call(this, C.defaultPropertiesToUpdate);
                }
              }
              getId() {
                return __privateGet(this, _f).getId();
              }
              get currentLayer() {
                return __privateGet(this, _r3).get(__privateGet(this, _s));
              }
              getLayer(S) {
                return __privateGet(this, _r3).get(S);
              }
              get currentPageIndex() {
                return __privateGet(this, _s);
              }
              addLayer(S) {
                __privateGet(this, _r3).set(S.pageIndex, S), __privateGet(this, _m) ? S.enable() : S.disable();
              }
              removeLayer(S) {
                __privateGet(this, _r3).delete(S.pageIndex);
              }
              updateMode(S, C = null) {
                if (__privateGet(this, _h) !== S) {
                  if (__privateSet(this, _h, S), S === f.AnnotationEditorType.NONE) {
                    this.setEditingState(false), __privateMethod(this, _j_instances, Q_fn).call(this);
                    return;
                  }
                  this.setEditingState(true), __privateMethod(this, _j_instances, W_fn).call(this), this.unselectAll();
                  for (const _ of __privateGet(this, _r3).values()) _.updateMode(S);
                  if (C) {
                    for (const _ of __privateGet(this, _t4).values()) if (_.annotationElementId === C) {
                      this.setSelected(_), _.enterInEditMode();
                      break;
                    }
                  }
                }
              }
              updateToolbar(S) {
                S !== __privateGet(this, _h) && this._eventBus.dispatch("switchannotationeditormode", {
                  source: this,
                  mode: S
                });
              }
              updateParams(S, C) {
                if (__privateGet(this, _a)) {
                  if (S === f.AnnotationEditorParamsType.CREATE) {
                    this.currentLayer.addNewEditor(S);
                    return;
                  }
                  for (const _ of __privateGet(this, _u)) _.updateParams(S, C);
                  for (const _ of __privateGet(this, _a)) _.updateDefaultParams(S, C);
                }
              }
              enableWaiting(S = false) {
                if (__privateGet(this, _g) !== S) {
                  __privateSet(this, _g, S);
                  for (const C of __privateGet(this, _r3).values()) S ? C.disableClick() : C.enableClick(), C.div.classList.toggle("waiting", S);
                }
              }
              getEditors(S) {
                const C = [];
                for (const _ of __privateGet(this, _t4).values()) _.pageIndex === S && C.push(_);
                return C;
              }
              getEditor(S) {
                return __privateGet(this, _t4).get(S);
              }
              addEditor(S) {
                __privateGet(this, _t4).set(S.id, S);
              }
              removeEditor(S) {
                var _a2;
                __privateGet(this, _t4).delete(S.id), this.unselect(S), (!S.annotationElementId || !__privateGet(this, _l).has(S.annotationElementId)) && ((_a2 = __privateGet(this, _o2)) == null ? void 0 : _a2.remove(S.id));
              }
              addDeletedAnnotationElement(S) {
                __privateGet(this, _l).add(S.annotationElementId), S.deleted = true;
              }
              isDeletedAnnotationElement(S) {
                return __privateGet(this, _l).has(S);
              }
              removeDeletedAnnotationElement(S) {
                __privateGet(this, _l).delete(S.annotationElementId), S.deleted = false;
              }
              setActiveEditor(S) {
                __privateGet(this, _e4) !== S && (__privateSet(this, _e4, S), S && __privateMethod(this, _j_instances, U_fn).call(this, S.propertiesToUpdate));
              }
              toggleSelected(S) {
                if (__privateGet(this, _u).has(S)) {
                  __privateGet(this, _u).delete(S), S.unselect(), __privateMethod(this, _j_instances, b_fn).call(this, {
                    hasSelectedEditor: this.hasSelection
                  });
                  return;
                }
                __privateGet(this, _u).add(S), S.select(), __privateMethod(this, _j_instances, U_fn).call(this, S.propertiesToUpdate), __privateMethod(this, _j_instances, b_fn).call(this, {
                  hasSelectedEditor: true
                });
              }
              setSelected(S) {
                for (const C of __privateGet(this, _u)) C !== S && C.unselect();
                __privateGet(this, _u).clear(), __privateGet(this, _u).add(S), S.select(), __privateMethod(this, _j_instances, U_fn).call(this, S.propertiesToUpdate), __privateMethod(this, _j_instances, b_fn).call(this, {
                  hasSelectedEditor: true
                });
              }
              isSelected(S) {
                return __privateGet(this, _u).has(S);
              }
              unselect(S) {
                S.unselect(), __privateGet(this, _u).delete(S), __privateMethod(this, _j_instances, b_fn).call(this, {
                  hasSelectedEditor: this.hasSelection
                });
              }
              get hasSelection() {
                return __privateGet(this, _u).size !== 0;
              }
              undo() {
                __privateGet(this, _i).undo(), __privateMethod(this, _j_instances, b_fn).call(this, {
                  hasSomethingToUndo: __privateGet(this, _i).hasSomethingToUndo(),
                  hasSomethingToRedo: true,
                  isEmpty: __privateMethod(this, _j_instances, z_fn).call(this)
                });
              }
              redo() {
                __privateGet(this, _i).redo(), __privateMethod(this, _j_instances, b_fn).call(this, {
                  hasSomethingToUndo: true,
                  hasSomethingToRedo: __privateGet(this, _i).hasSomethingToRedo(),
                  isEmpty: __privateMethod(this, _j_instances, z_fn).call(this)
                });
              }
              addCommands(S) {
                __privateGet(this, _i).add(S), __privateMethod(this, _j_instances, b_fn).call(this, {
                  hasSomethingToUndo: true,
                  hasSomethingToRedo: false,
                  isEmpty: __privateMethod(this, _j_instances, z_fn).call(this)
                });
              }
              delete() {
                if (this.commitOrRemove(), !this.hasSelection) return;
                const S = [
                  ...__privateGet(this, _u)
                ], C = () => {
                  for (const R of S) R.remove();
                }, _ = () => {
                  for (const R of S) __privateMethod(this, _j_instances, H_fn).call(this, R);
                };
                this.addCommands({
                  cmd: C,
                  undo: _,
                  mustExec: true
                });
              }
              commitOrRemove() {
                var _a2;
                (_a2 = __privateGet(this, _e4)) == null ? void 0 : _a2.commitOrRemove();
              }
              hasSomethingToControl() {
                return __privateGet(this, _e4) || this.hasSelection;
              }
              selectAll() {
                for (const S of __privateGet(this, _u)) S.commit();
                __privateMethod(this, _j_instances, V_fn).call(this, __privateGet(this, _t4).values());
              }
              unselectAll() {
                if (__privateGet(this, _e4)) {
                  __privateGet(this, _e4).commitOrRemove();
                  return;
                }
                if (this.hasSelection) {
                  for (const S of __privateGet(this, _u)) S.unselect();
                  __privateGet(this, _u).clear(), __privateMethod(this, _j_instances, b_fn).call(this, {
                    hasSelectedEditor: false
                  });
                }
              }
              translateSelectedEditors(S, C, _ = false) {
                if (_ || this.commitOrRemove(), !this.hasSelection) return;
                __privateGet(this, _y)[0] += S, __privateGet(this, _y)[1] += C;
                const [R, M] = __privateGet(this, _y), T = [
                  ...__privateGet(this, _u)
                ], D = 1e3;
                __privateGet(this, _C) && clearTimeout(__privateGet(this, _C)), __privateSet(this, _C, setTimeout(() => {
                  __privateSet(this, _C, null), __privateGet(this, _y)[0] = __privateGet(this, _y)[1] = 0, this.addCommands({
                    cmd: () => {
                      for (const O of T) __privateGet(this, _t4).has(O.id) && O.translateInPage(R, M);
                    },
                    undo: () => {
                      for (const O of T) __privateGet(this, _t4).has(O.id) && O.translateInPage(-R, -M);
                    },
                    mustExec: false
                  });
                }, D));
                for (const O of T) O.translateInPage(S, C);
              }
              setUpDragSession() {
                if (this.hasSelection) {
                  this.disableUserSelect(true), __privateSet(this, _c, /* @__PURE__ */ new Map());
                  for (const S of __privateGet(this, _u)) __privateGet(this, _c).set(S, {
                    savedX: S.x,
                    savedY: S.y,
                    savedPageIndex: S.pageIndex,
                    newX: 0,
                    newY: 0,
                    newPageIndex: -1
                  });
                }
              }
              endDragSession() {
                if (!__privateGet(this, _c)) return false;
                this.disableUserSelect(false);
                const S = __privateGet(this, _c);
                __privateSet(this, _c, null);
                let C = false;
                for (const [{ x: R, y: M, pageIndex: T }, D] of S) D.newX = R, D.newY = M, D.newPageIndex = T, C || (C = R !== D.savedX || M !== D.savedY || T !== D.savedPageIndex);
                if (!C) return false;
                const _ = (R, M, T, D) => {
                  if (__privateGet(this, _t4).has(R.id)) {
                    const O = __privateGet(this, _r3).get(D);
                    O ? R._setParentAndPosition(O, M, T) : (R.pageIndex = D, R.x = M, R.y = T);
                  }
                };
                return this.addCommands({
                  cmd: () => {
                    for (const [R, { newX: M, newY: T, newPageIndex: D }] of S) _(R, M, T, D);
                  },
                  undo: () => {
                    for (const [R, { savedX: M, savedY: T, savedPageIndex: D }] of S) _(R, M, T, D);
                  },
                  mustExec: true
                }), true;
              }
              dragSelectedEditors(S, C) {
                if (__privateGet(this, _c)) for (const _ of __privateGet(this, _c).keys()) _.drag(S, C);
              }
              rebuild(S) {
                if (S.parent === null) {
                  const C = this.getLayer(S.pageIndex);
                  C ? (C.changeParent(S), C.addOrRebuild(S)) : (this.addEditor(S), this.addToAnnotationStorage(S), S.rebuild());
                } else S.parent.addOrRebuild(S);
              }
              isActive(S) {
                return __privateGet(this, _e4) === S;
              }
              getActive() {
                return __privateGet(this, _e4);
              }
              getMode() {
                return __privateGet(this, _h);
              }
              get imageManager() {
                return (0, f.shadow)(this, "imageManager", new v());
              }
            };
            _e4 = new WeakMap();
            _t4 = new WeakMap();
            _r3 = new WeakMap();
            _n2 = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _a = new WeakMap();
            _p = new WeakMap();
            _d = new WeakMap();
            _f = new WeakMap();
            _m = new WeakMap();
            _g = new WeakMap();
            _x = new WeakMap();
            _h = new WeakMap();
            _u = new WeakMap();
            _A = new WeakMap();
            _j = new WeakMap();
            _E2 = new WeakMap();
            _S = new WeakMap();
            _R = new WeakMap();
            _M = new WeakMap();
            _P = new WeakMap();
            _L = new WeakMap();
            _v2 = new WeakMap();
            _$ = new WeakMap();
            _T = new WeakMap();
            _I = new WeakMap();
            _y = new WeakMap();
            _C = new WeakMap();
            __ = new WeakMap();
            _O = new WeakMap();
            _j_instances = new WeakSet();
            D_fn = function() {
              window.addEventListener("focus", __privateGet(this, _E2)), window.addEventListener("blur", __privateGet(this, _j));
            };
            B_fn = function() {
              window.removeEventListener("focus", __privateGet(this, _E2)), window.removeEventListener("blur", __privateGet(this, _j));
            };
            F_fn = function() {
              window.addEventListener("keydown", __privateGet(this, _P), {
                capture: true
              });
            };
            N_fn = function() {
              window.removeEventListener("keydown", __privateGet(this, _P), {
                capture: true
              });
            };
            k_fn = function() {
              document.addEventListener("copy", __privateGet(this, _S)), document.addEventListener("cut", __privateGet(this, _R)), document.addEventListener("paste", __privateGet(this, _M));
            };
            w_fn = function() {
              document.removeEventListener("copy", __privateGet(this, _S)), document.removeEventListener("cut", __privateGet(this, _R)), document.removeEventListener("paste", __privateGet(this, _M));
            };
            b_fn = function(S) {
              Object.entries(S).some(([_, R]) => __privateGet(this, _I)[_] !== R) && this._eventBus.dispatch("annotationeditorstateschanged", {
                source: this,
                details: Object.assign(__privateGet(this, _I), S)
              });
            };
            U_fn = function(S) {
              this._eventBus.dispatch("annotationeditorparamschanged", {
                source: this,
                details: S
              });
            };
            W_fn = function() {
              if (!__privateGet(this, _m)) {
                __privateSet(this, _m, true);
                for (const S of __privateGet(this, _r3).values()) S.enable();
              }
            };
            Q_fn = function() {
              if (this.unselectAll(), __privateGet(this, _m)) {
                __privateSet(this, _m, false);
                for (const S of __privateGet(this, _r3).values()) S.disable();
              }
            };
            H_fn = function(S) {
              const C = __privateGet(this, _r3).get(S.pageIndex);
              C ? C.addOrRebuild(S) : this.addEditor(S);
            };
            z_fn = function() {
              if (__privateGet(this, _t4).size === 0) return true;
              if (__privateGet(this, _t4).size === 1) for (const S of __privateGet(this, _t4).values()) return S.isEmpty();
              return false;
            };
            V_fn = function(S) {
              __privateGet(this, _u).clear();
              for (const C of S) C.isEmpty() || (__privateGet(this, _u).add(C), C.select());
              __privateMethod(this, _j_instances, b_fn).call(this, {
                hasSelectedEditor: true
              });
            };
            __publicField(_j2, "TRANSLATE_SMALL", 1);
            __publicField(_j2, "TRANSLATE_BIG", 10);
            let j = _j2;
            u.AnnotationEditorUIManager = j;
          }),
          ((i, u, d) => {
            var _e, _t2, _r, _n, _o2, _i, _s, _l, _c, _a, _p, _g_instances, d_get, f_get, m_fn, g_fn, x_fn, h_fn, u_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.StatTimer = u.RenderingCancelledException = u.PixelsPerInch = u.PageViewport = u.PDFDateString = u.DOMStandardFontDataFactory = u.DOMSVGFactory = u.DOMFilterFactory = u.DOMCanvasFactory = u.DOMCMapReaderFactory = void 0, u.deprecated = Y, u.getColorValues = fe, u.getCurrentTransform = ue, u.getCurrentTransformInverse = ge, u.getFilenameFromUrl = R, u.getPdfFilenameFromUrl = M, u.getRGB = ce, u.getXfaPageViewport = le, u.isDataScheme = C, u.isPdfFile = _, u.isValidFetchUrl = D, u.loadScript = q, u.noContextMenu = O, u.setLayerDimensions = me;
            var f = d(7), p = d(1);
            const m = "http://www.w3.org/2000/svg";
            const _h = class _h {
            };
            __publicField(_h, "CSS", 96);
            __publicField(_h, "PDF", 72);
            __publicField(_h, "PDF_TO_CSS_UNITS", _h.CSS / _h.PDF);
            let h = _h;
            u.PixelsPerInch = h;
            class g extends f.BaseFilterFactory {
              constructor({ docId: oe, ownerDocument: pe = globalThis.document } = {}) {
                super();
                __privateAdd(this, _g_instances);
                __privateAdd(this, _e);
                __privateAdd(this, _t2);
                __privateAdd(this, _r);
                __privateAdd(this, _n);
                __privateAdd(this, _o2);
                __privateAdd(this, _i);
                __privateAdd(this, _s);
                __privateAdd(this, _l);
                __privateAdd(this, _c);
                __privateAdd(this, _a);
                __privateAdd(this, _p, 0);
                __privateSet(this, _r, oe), __privateSet(this, _n, pe);
              }
              addFilter(oe) {
                if (!oe) return "none";
                let pe = __privateGet(this, _g_instances, d_get).get(oe);
                if (pe) return pe;
                let xe, ie, be, Ae;
                if (oe.length === 1) {
                  const ve = oe[0], Se = new Array(256);
                  for (let Re = 0; Re < 256; Re++) Se[Re] = ve[Re] / 255;
                  Ae = xe = ie = be = Se.join(",");
                } else {
                  const [ve, Se, Re] = oe, $e = new Array(256), Pe = new Array(256), Te = new Array(256);
                  for (let Ie = 0; Ie < 256; Ie++) $e[Ie] = ve[Ie] / 255, Pe[Ie] = Se[Ie] / 255, Te[Ie] = Re[Ie] / 255;
                  xe = $e.join(","), ie = Pe.join(","), be = Te.join(","), Ae = `${xe}${ie}${be}`;
                }
                if (pe = __privateGet(this, _g_instances, d_get).get(Ae), pe) return __privateGet(this, _g_instances, d_get).set(oe, pe), pe;
                const ye = `g_${__privateGet(this, _r)}_transfer_map_${__privateWrapper(this, _p)._++}`, _e2 = `url(#${ye})`;
                __privateGet(this, _g_instances, d_get).set(oe, _e2), __privateGet(this, _g_instances, d_get).set(Ae, _e2);
                const we = __privateMethod(this, _g_instances, g_fn).call(this, ye);
                return __privateMethod(this, _g_instances, h_fn).call(this, xe, ie, be, we), _e2;
              }
              addHCMFilter(oe, pe) {
                var _a2;
                const xe = `${oe}-${pe}`;
                if (__privateGet(this, _i) === xe) return __privateGet(this, _s);
                if (__privateSet(this, _i, xe), __privateSet(this, _s, "none"), (_a2 = __privateGet(this, _o2)) == null ? void 0 : _a2.remove(), !oe || !pe) return __privateGet(this, _s);
                const ie = __privateMethod(this, _g_instances, u_fn).call(this, oe);
                oe = p.Util.makeHexColor(...ie);
                const be = __privateMethod(this, _g_instances, u_fn).call(this, pe);
                if (pe = p.Util.makeHexColor(...be), __privateGet(this, _g_instances, f_get).style.color = "", oe === "#000000" && pe === "#ffffff" || oe === pe) return __privateGet(this, _s);
                const Ae = new Array(256);
                for (let Se = 0; Se <= 255; Se++) {
                  const Re = Se / 255;
                  Ae[Se] = Re <= 0.03928 ? Re / 12.92 : ((Re + 0.055) / 1.055) ** 2.4;
                }
                const ye = Ae.join(","), _e2 = `g_${__privateGet(this, _r)}_hcm_filter`, we = __privateSet(this, _l, __privateMethod(this, _g_instances, g_fn).call(this, _e2));
                __privateMethod(this, _g_instances, h_fn).call(this, ye, ye, ye, we), __privateMethod(this, _g_instances, m_fn).call(this, we);
                const ve = (Se, Re) => {
                  const $e = ie[Se] / 255, Pe = be[Se] / 255, Te = new Array(Re + 1);
                  for (let Ie = 0; Ie <= Re; Ie++) Te[Ie] = $e + Ie / Re * (Pe - $e);
                  return Te.join(",");
                };
                return __privateMethod(this, _g_instances, h_fn).call(this, ve(0, 5), ve(1, 5), ve(2, 5), we), __privateSet(this, _s, `url(#${_e2})`), __privateGet(this, _s);
              }
              addHighlightHCMFilter(oe, pe, xe, ie) {
                var _a2;
                const be = `${oe}-${pe}-${xe}-${ie}`;
                if (__privateGet(this, _c) === be) return __privateGet(this, _a);
                if (__privateSet(this, _c, be), __privateSet(this, _a, "none"), (_a2 = __privateGet(this, _l)) == null ? void 0 : _a2.remove(), !oe || !pe) return __privateGet(this, _a);
                const [Ae, ye] = [
                  oe,
                  pe
                ].map(__privateMethod(this, _g_instances, u_fn).bind(this));
                let _e2 = Math.round(0.2126 * Ae[0] + 0.7152 * Ae[1] + 0.0722 * Ae[2]), we = Math.round(0.2126 * ye[0] + 0.7152 * ye[1] + 0.0722 * ye[2]), [ve, Se] = [
                  xe,
                  ie
                ].map(__privateMethod(this, _g_instances, u_fn).bind(this));
                we < _e2 && ([_e2, we, ve, Se] = [
                  we,
                  _e2,
                  Se,
                  ve
                ]), __privateGet(this, _g_instances, f_get).style.color = "";
                const Re = (Te, Ie, jt) => {
                  const ut = new Array(256), it = (we - _e2) / jt, Je = Te / 255, $t = (Ie - Te) / (255 * jt);
                  let kt = 0;
                  for (let sr = 0; sr <= jt; sr++) {
                    const Cr = Math.round(_e2 + sr * it), Ht = Je + sr * $t;
                    for (let wr = kt; wr <= Cr; wr++) ut[wr] = Ht;
                    kt = Cr + 1;
                  }
                  for (let sr = kt; sr < 256; sr++) ut[sr] = ut[kt - 1];
                  return ut.join(",");
                }, $e = `g_${__privateGet(this, _r)}_hcm_highlight_filter`, Pe = __privateSet(this, _l, __privateMethod(this, _g_instances, g_fn).call(this, $e));
                return __privateMethod(this, _g_instances, m_fn).call(this, Pe), __privateMethod(this, _g_instances, h_fn).call(this, Re(ve[0], Se[0], 5), Re(ve[1], Se[1], 5), Re(ve[2], Se[2], 5), Pe), __privateSet(this, _a, `url(#${$e})`), __privateGet(this, _a);
              }
              destroy(oe = false) {
                oe && (__privateGet(this, _s) || __privateGet(this, _a)) || (__privateGet(this, _t2) && (__privateGet(this, _t2).parentNode.parentNode.remove(), __privateSet(this, _t2, null)), __privateGet(this, _e) && (__privateGet(this, _e).clear(), __privateSet(this, _e, null)), __privateSet(this, _p, 0));
              }
            }
            _e = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _a = new WeakMap();
            _p = new WeakMap();
            _g_instances = new WeakSet();
            d_get = function() {
              return __privateGet(this, _e) || __privateSet(this, _e, /* @__PURE__ */ new Map());
            };
            f_get = function() {
              if (!__privateGet(this, _t2)) {
                const oe = __privateGet(this, _n).createElement("div"), { style: pe } = oe;
                pe.visibility = "hidden", pe.contain = "strict", pe.width = pe.height = 0, pe.position = "absolute", pe.top = pe.left = 0, pe.zIndex = -1;
                const xe = __privateGet(this, _n).createElementNS(m, "svg");
                xe.setAttribute("width", 0), xe.setAttribute("height", 0), __privateSet(this, _t2, __privateGet(this, _n).createElementNS(m, "defs")), oe.append(xe), xe.append(__privateGet(this, _t2)), __privateGet(this, _n).body.append(oe);
              }
              return __privateGet(this, _t2);
            };
            m_fn = function(oe) {
              const pe = __privateGet(this, _n).createElementNS(m, "feColorMatrix");
              pe.setAttribute("type", "matrix"), pe.setAttribute("values", "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0"), oe.append(pe);
            };
            g_fn = function(oe) {
              const pe = __privateGet(this, _n).createElementNS(m, "filter");
              return pe.setAttribute("color-interpolation-filters", "sRGB"), pe.setAttribute("id", oe), __privateGet(this, _g_instances, f_get).append(pe), pe;
            };
            x_fn = function(oe, pe, xe) {
              const ie = __privateGet(this, _n).createElementNS(m, pe);
              ie.setAttribute("type", "discrete"), ie.setAttribute("tableValues", xe), oe.append(ie);
            };
            h_fn = function(oe, pe, xe, ie) {
              const be = __privateGet(this, _n).createElementNS(m, "feComponentTransfer");
              ie.append(be), __privateMethod(this, _g_instances, x_fn).call(this, be, "feFuncR", oe), __privateMethod(this, _g_instances, x_fn).call(this, be, "feFuncG", pe), __privateMethod(this, _g_instances, x_fn).call(this, be, "feFuncB", xe);
            };
            u_fn = function(oe) {
              return __privateGet(this, _g_instances, f_get).style.color = oe, ce(getComputedStyle(__privateGet(this, _g_instances, f_get)).getPropertyValue("color"));
            };
            u.DOMFilterFactory = g;
            class v extends f.BaseCanvasFactory {
              constructor({ ownerDocument: oe = globalThis.document } = {}) {
                super(), this._document = oe;
              }
              _createCanvas(oe, pe) {
                const xe = this._document.createElement("canvas");
                return xe.width = oe, xe.height = pe, xe;
              }
            }
            u.DOMCanvasFactory = v;
            async function A(se, oe = false) {
              if (D(se, document.baseURI)) {
                const pe = await fetch(se);
                if (!pe.ok) throw new Error(pe.statusText);
                return oe ? new Uint8Array(await pe.arrayBuffer()) : (0, p.stringToBytes)(await pe.text());
              }
              return new Promise((pe, xe) => {
                const ie = new XMLHttpRequest();
                ie.open("GET", se, true), oe && (ie.responseType = "arraybuffer"), ie.onreadystatechange = () => {
                  if (ie.readyState === XMLHttpRequest.DONE) {
                    if (ie.status === 200 || ie.status === 0) {
                      let be;
                      if (oe && ie.response ? be = new Uint8Array(ie.response) : !oe && ie.responseText && (be = (0, p.stringToBytes)(ie.responseText)), be) {
                        pe(be);
                        return;
                      }
                    }
                    xe(new Error(ie.statusText));
                  }
                }, ie.send(null);
              });
            }
            class b extends f.BaseCMapReaderFactory {
              _fetchData(oe, pe) {
                return A(oe, this.isCompressed).then((xe) => ({
                  cMapData: xe,
                  compressionType: pe
                }));
              }
            }
            u.DOMCMapReaderFactory = b;
            class E extends f.BaseStandardFontDataFactory {
              _fetchData(oe) {
                return A(oe, true);
              }
            }
            u.DOMStandardFontDataFactory = E;
            class j extends f.BaseSVGFactory {
              _createSVG(oe) {
                return document.createElementNS(m, oe);
              }
            }
            u.DOMSVGFactory = j;
            class w {
              constructor({ viewBox: oe, scale: pe, rotation: xe, offsetX: ie = 0, offsetY: be = 0, dontFlip: Ae = false }) {
                this.viewBox = oe, this.scale = pe, this.rotation = xe, this.offsetX = ie, this.offsetY = be;
                const ye = (oe[2] + oe[0]) / 2, _e2 = (oe[3] + oe[1]) / 2;
                let we, ve, Se, Re;
                switch (xe %= 360, xe < 0 && (xe += 360), xe) {
                  case 180:
                    we = -1, ve = 0, Se = 0, Re = 1;
                    break;
                  case 90:
                    we = 0, ve = 1, Se = 1, Re = 0;
                    break;
                  case 270:
                    we = 0, ve = -1, Se = -1, Re = 0;
                    break;
                  case 0:
                    we = 1, ve = 0, Se = 0, Re = -1;
                    break;
                  default:
                    throw new Error("PageViewport: Invalid rotation, must be a multiple of 90 degrees.");
                }
                Ae && (Se = -Se, Re = -Re);
                let $e, Pe, Te, Ie;
                we === 0 ? ($e = Math.abs(_e2 - oe[1]) * pe + ie, Pe = Math.abs(ye - oe[0]) * pe + be, Te = (oe[3] - oe[1]) * pe, Ie = (oe[2] - oe[0]) * pe) : ($e = Math.abs(ye - oe[0]) * pe + ie, Pe = Math.abs(_e2 - oe[1]) * pe + be, Te = (oe[2] - oe[0]) * pe, Ie = (oe[3] - oe[1]) * pe), this.transform = [
                  we * pe,
                  ve * pe,
                  Se * pe,
                  Re * pe,
                  $e - we * pe * ye - Se * pe * _e2,
                  Pe - ve * pe * ye - Re * pe * _e2
                ], this.width = Te, this.height = Ie;
              }
              get rawDims() {
                const { viewBox: oe } = this;
                return (0, p.shadow)(this, "rawDims", {
                  pageWidth: oe[2] - oe[0],
                  pageHeight: oe[3] - oe[1],
                  pageX: oe[0],
                  pageY: oe[1]
                });
              }
              clone({ scale: oe = this.scale, rotation: pe = this.rotation, offsetX: xe = this.offsetX, offsetY: ie = this.offsetY, dontFlip: be = false } = {}) {
                return new w({
                  viewBox: this.viewBox.slice(),
                  scale: oe,
                  rotation: pe,
                  offsetX: xe,
                  offsetY: ie,
                  dontFlip: be
                });
              }
              convertToViewportPoint(oe, pe) {
                return p.Util.applyTransform([
                  oe,
                  pe
                ], this.transform);
              }
              convertToViewportRectangle(oe) {
                const pe = p.Util.applyTransform([
                  oe[0],
                  oe[1]
                ], this.transform), xe = p.Util.applyTransform([
                  oe[2],
                  oe[3]
                ], this.transform);
                return [
                  pe[0],
                  pe[1],
                  xe[0],
                  xe[1]
                ];
              }
              convertToPdfPoint(oe, pe) {
                return p.Util.applyInverseTransform([
                  oe,
                  pe
                ], this.transform);
              }
            }
            u.PageViewport = w;
            class S extends p.BaseException {
              constructor(oe, pe = 0) {
                super(oe, "RenderingCancelledException"), this.extraDelay = pe;
              }
            }
            u.RenderingCancelledException = S;
            function C(se) {
              const oe = se.length;
              let pe = 0;
              for (; pe < oe && se[pe].trim() === ""; ) pe++;
              return se.substring(pe, pe + 5).toLowerCase() === "data:";
            }
            function _(se) {
              return typeof se == "string" && /\.pdf$/i.test(se);
            }
            function R(se, oe = false) {
              return oe || ([se] = se.split(/[#?]/, 1)), se.substring(se.lastIndexOf("/") + 1);
            }
            function M(se, oe = "document.pdf") {
              if (typeof se != "string") return oe;
              if (C(se)) return (0, p.warn)('getPdfFilenameFromUrl: ignore "data:"-URL for performance reasons.'), oe;
              const pe = /^(?:(?:[^:]+:)?\/\/[^/]+)?([^?#]*)(\?[^#]*)?(#.*)?$/, xe = /[^/?#=]+\.pdf\b(?!.*\.pdf\b)/i, ie = pe.exec(se);
              let be = xe.exec(ie[1]) || xe.exec(ie[2]) || xe.exec(ie[3]);
              if (be && (be = be[0], be.includes("%"))) try {
                be = xe.exec(decodeURIComponent(be))[0];
              } catch {
              }
              return be || oe;
            }
            class T {
              constructor() {
                __publicField(this, "started", /* @__PURE__ */ Object.create(null));
                __publicField(this, "times", []);
              }
              time(oe) {
                oe in this.started && (0, p.warn)(`Timer is already running for ${oe}`), this.started[oe] = Date.now();
              }
              timeEnd(oe) {
                oe in this.started || (0, p.warn)(`Timer has not been started for ${oe}`), this.times.push({
                  name: oe,
                  start: this.started[oe],
                  end: Date.now()
                }), delete this.started[oe];
              }
              toString() {
                const oe = [];
                let pe = 0;
                for (const { name: xe } of this.times) pe = Math.max(xe.length, pe);
                for (const { name: xe, start: ie, end: be } of this.times) oe.push(`${xe.padEnd(pe)} ${be - ie}ms
`);
                return oe.join("");
              }
            }
            u.StatTimer = T;
            function D(se, oe) {
              try {
                const { protocol: pe } = oe ? new URL(se, oe) : new URL(se);
                return pe === "http:" || pe === "https:";
              } catch {
                return false;
              }
            }
            function O(se) {
              se.preventDefault();
            }
            function q(se, oe = false) {
              return new Promise((pe, xe) => {
                const ie = document.createElement("script");
                ie.src = se, ie.onload = function(be) {
                  oe && ie.remove(), pe(be);
                }, ie.onerror = function() {
                  xe(new Error(`Cannot load script at: ${ie.src}`));
                }, (document.head || document.documentElement).append(ie);
              });
            }
            function Y(se) {
              console.log("Deprecated API usage: " + se);
            }
            let te;
            class ne {
              static toDateObject(oe) {
                if (!oe || typeof oe != "string") return null;
                te || (te = new RegExp("^D:(\\d{4})(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?([Z|+|-])?(\\d{2})?'?(\\d{2})?'?"));
                const pe = te.exec(oe);
                if (!pe) return null;
                const xe = parseInt(pe[1], 10);
                let ie = parseInt(pe[2], 10);
                ie = ie >= 1 && ie <= 12 ? ie - 1 : 0;
                let be = parseInt(pe[3], 10);
                be = be >= 1 && be <= 31 ? be : 1;
                let Ae = parseInt(pe[4], 10);
                Ae = Ae >= 0 && Ae <= 23 ? Ae : 0;
                let ye = parseInt(pe[5], 10);
                ye = ye >= 0 && ye <= 59 ? ye : 0;
                let _e2 = parseInt(pe[6], 10);
                _e2 = _e2 >= 0 && _e2 <= 59 ? _e2 : 0;
                const we = pe[7] || "Z";
                let ve = parseInt(pe[8], 10);
                ve = ve >= 0 && ve <= 23 ? ve : 0;
                let Se = parseInt(pe[9], 10) || 0;
                return Se = Se >= 0 && Se <= 59 ? Se : 0, we === "-" ? (Ae += ve, ye += Se) : we === "+" && (Ae -= ve, ye -= Se), new Date(Date.UTC(xe, ie, be, Ae, ye, _e2));
              }
            }
            u.PDFDateString = ne;
            function le(se, { scale: oe = 1, rotation: pe = 0 }) {
              const { width: xe, height: ie } = se.attributes.style, be = [
                0,
                0,
                parseInt(xe),
                parseInt(ie)
              ];
              return new w({
                viewBox: be,
                scale: oe,
                rotation: pe
              });
            }
            function ce(se) {
              if (se.startsWith("#")) {
                const oe = parseInt(se.slice(1), 16);
                return [
                  (oe & 16711680) >> 16,
                  (oe & 65280) >> 8,
                  oe & 255
                ];
              }
              return se.startsWith("rgb(") ? se.slice(4, -1).split(",").map((oe) => parseInt(oe)) : se.startsWith("rgba(") ? se.slice(5, -1).split(",").map((oe) => parseInt(oe)).slice(0, 3) : ((0, p.warn)(`Not a valid color format: "${se}"`), [
                0,
                0,
                0
              ]);
            }
            function fe(se) {
              const oe = document.createElement("span");
              oe.style.visibility = "hidden", document.body.append(oe);
              for (const pe of se.keys()) {
                oe.style.color = pe;
                const xe = window.getComputedStyle(oe).color;
                se.set(pe, ce(xe));
              }
              oe.remove();
            }
            function ue(se) {
              const { a: oe, b: pe, c: xe, d: ie, e: be, f: Ae } = se.getTransform();
              return [
                oe,
                pe,
                xe,
                ie,
                be,
                Ae
              ];
            }
            function ge(se) {
              const { a: oe, b: pe, c: xe, d: ie, e: be, f: Ae } = se.getTransform().invertSelf();
              return [
                oe,
                pe,
                xe,
                ie,
                be,
                Ae
              ];
            }
            function me(se, oe, pe = false, xe = true) {
              if (oe instanceof w) {
                const { pageWidth: ie, pageHeight: be } = oe.rawDims, { style: Ae } = se, ye = p.FeatureTest.isCSSRoundSupported, _e2 = `var(--scale-factor) * ${ie}px`, we = `var(--scale-factor) * ${be}px`, ve = ye ? `round(${_e2}, 1px)` : `calc(${_e2})`, Se = ye ? `round(${we}, 1px)` : `calc(${we})`;
                !pe || oe.rotation % 180 === 0 ? (Ae.width = ve, Ae.height = Se) : (Ae.width = Se, Ae.height = ve);
              }
              xe && se.setAttribute("data-main-rotation", oe.rotation);
            }
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.BaseStandardFontDataFactory = u.BaseSVGFactory = u.BaseFilterFactory = u.BaseCanvasFactory = u.BaseCMapReaderFactory = void 0;
            var f = d(1);
            class p {
              constructor() {
                this.constructor === p && (0, f.unreachable)("Cannot initialize BaseFilterFactory.");
              }
              addFilter(b) {
                return "none";
              }
              addHCMFilter(b, E) {
                return "none";
              }
              addHighlightHCMFilter(b, E, j, w) {
                return "none";
              }
              destroy(b = false) {
              }
            }
            u.BaseFilterFactory = p;
            class m {
              constructor() {
                this.constructor === m && (0, f.unreachable)("Cannot initialize BaseCanvasFactory.");
              }
              create(b, E) {
                if (b <= 0 || E <= 0) throw new Error("Invalid canvas size");
                const j = this._createCanvas(b, E);
                return {
                  canvas: j,
                  context: j.getContext("2d")
                };
              }
              reset(b, E, j) {
                if (!b.canvas) throw new Error("Canvas is not specified");
                if (E <= 0 || j <= 0) throw new Error("Invalid canvas size");
                b.canvas.width = E, b.canvas.height = j;
              }
              destroy(b) {
                if (!b.canvas) throw new Error("Canvas is not specified");
                b.canvas.width = 0, b.canvas.height = 0, b.canvas = null, b.context = null;
              }
              _createCanvas(b, E) {
                (0, f.unreachable)("Abstract method `_createCanvas` called.");
              }
            }
            u.BaseCanvasFactory = m;
            class h {
              constructor({ baseUrl: b = null, isCompressed: E = true }) {
                this.constructor === h && (0, f.unreachable)("Cannot initialize BaseCMapReaderFactory."), this.baseUrl = b, this.isCompressed = E;
              }
              async fetch({ name: b }) {
                if (!this.baseUrl) throw new Error('The CMap "baseUrl" parameter must be specified, ensure that the "cMapUrl" and "cMapPacked" API parameters are provided.');
                if (!b) throw new Error("CMap name must be specified.");
                const E = this.baseUrl + b + (this.isCompressed ? ".bcmap" : ""), j = this.isCompressed ? f.CMapCompressionType.BINARY : f.CMapCompressionType.NONE;
                return this._fetchData(E, j).catch((w) => {
                  throw new Error(`Unable to load ${this.isCompressed ? "binary " : ""}CMap at: ${E}`);
                });
              }
              _fetchData(b, E) {
                (0, f.unreachable)("Abstract method `_fetchData` called.");
              }
            }
            u.BaseCMapReaderFactory = h;
            class g {
              constructor({ baseUrl: b = null }) {
                this.constructor === g && (0, f.unreachable)("Cannot initialize BaseStandardFontDataFactory."), this.baseUrl = b;
              }
              async fetch({ filename: b }) {
                if (!this.baseUrl) throw new Error('The standard font "baseUrl" parameter must be specified, ensure that the "standardFontDataUrl" API parameter is provided.');
                if (!b) throw new Error("Font filename must be specified.");
                const E = `${this.baseUrl}${b}`;
                return this._fetchData(E).catch((j) => {
                  throw new Error(`Unable to load font data at: ${E}`);
                });
              }
              _fetchData(b) {
                (0, f.unreachable)("Abstract method `_fetchData` called.");
              }
            }
            u.BaseStandardFontDataFactory = g;
            class v {
              constructor() {
                this.constructor === v && (0, f.unreachable)("Cannot initialize BaseSVGFactory.");
              }
              create(b, E, j = false) {
                if (b <= 0 || E <= 0) throw new Error("Invalid SVG dimensions");
                const w = this._createSVG("svg:svg");
                return w.setAttribute("version", "1.1"), j || (w.setAttribute("width", `${b}px`), w.setAttribute("height", `${E}px`)), w.setAttribute("preserveAspectRatio", "none"), w.setAttribute("viewBox", `0 0 ${b} ${E}`), w;
              }
              createElement(b) {
                if (typeof b != "string") throw new Error("Invalid SVG element type");
                return this._createSVG(b);
              }
              _createSVG(b) {
                (0, f.unreachable)("Abstract method `_createSVG` called.");
              }
            }
            u.BaseSVGFactory = v;
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.MurmurHash3_64 = void 0;
            var f = d(1);
            const p = 3285377520, m = 4294901760, h = 65535;
            class g {
              constructor(A) {
                this.h1 = A ? A & 4294967295 : p, this.h2 = A ? A & 4294967295 : p;
              }
              update(A) {
                let b, E;
                if (typeof A == "string") {
                  b = new Uint8Array(A.length * 2), E = 0;
                  for (let Y = 0, te = A.length; Y < te; Y++) {
                    const ne = A.charCodeAt(Y);
                    ne <= 255 ? b[E++] = ne : (b[E++] = ne >>> 8, b[E++] = ne & 255);
                  }
                } else if ((0, f.isArrayBuffer)(A)) b = A.slice(), E = b.byteLength;
                else throw new Error("Wrong data format in MurmurHash3_64_update. Input must be a string or array.");
                const j = E >> 2, w = E - j * 4, S = new Uint32Array(b.buffer, 0, j);
                let C = 0, _ = 0, R = this.h1, M = this.h2;
                const T = 3432918353, D = 461845907, O = T & h, q = D & h;
                for (let Y = 0; Y < j; Y++) Y & 1 ? (C = S[Y], C = C * T & m | C * O & h, C = C << 15 | C >>> 17, C = C * D & m | C * q & h, R ^= C, R = R << 13 | R >>> 19, R = R * 5 + 3864292196) : (_ = S[Y], _ = _ * T & m | _ * O & h, _ = _ << 15 | _ >>> 17, _ = _ * D & m | _ * q & h, M ^= _, M = M << 13 | M >>> 19, M = M * 5 + 3864292196);
                switch (C = 0, w) {
                  case 3:
                    C ^= b[j * 4 + 2] << 16;
                  case 2:
                    C ^= b[j * 4 + 1] << 8;
                  case 1:
                    C ^= b[j * 4], C = C * T & m | C * O & h, C = C << 15 | C >>> 17, C = C * D & m | C * q & h, j & 1 ? R ^= C : M ^= C;
                }
                this.h1 = R, this.h2 = M;
              }
              hexdigest() {
                let A = this.h1, b = this.h2;
                return A ^= b >>> 1, A = A * 3981806797 & m | A * 36045 & h, b = b * 4283543511 & m | ((b << 16 | A >>> 16) * 2950163797 & m) >>> 16, A ^= b >>> 1, A = A * 444984403 & m | A * 60499 & h, b = b * 3301882366 & m | ((b << 16 | A >>> 16) * 3120437893 & m) >>> 16, A ^= b >>> 1, (A >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0");
              }
            }
            u.MurmurHash3_64 = g;
          }),
          ((i, u, d) => {
            var _e;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.FontLoader = u.FontFaceObject = void 0;
            var f = d(1);
            class p {
              constructor({ ownerDocument: g = globalThis.document, styleElement: v = null }) {
                __privateAdd(this, _e, /* @__PURE__ */ new Set());
                this._document = g, this.nativeFontFaces = /* @__PURE__ */ new Set(), this.styleElement = null, this.loadingRequests = [], this.loadTestFontId = 0;
              }
              addNativeFontFace(g) {
                this.nativeFontFaces.add(g), this._document.fonts.add(g);
              }
              removeNativeFontFace(g) {
                this.nativeFontFaces.delete(g), this._document.fonts.delete(g);
              }
              insertRule(g) {
                this.styleElement || (this.styleElement = this._document.createElement("style"), this._document.documentElement.getElementsByTagName("head")[0].append(this.styleElement));
                const v = this.styleElement.sheet;
                v.insertRule(g, v.cssRules.length);
              }
              clear() {
                for (const g of this.nativeFontFaces) this._document.fonts.delete(g);
                this.nativeFontFaces.clear(), __privateGet(this, _e).clear(), this.styleElement && (this.styleElement.remove(), this.styleElement = null);
              }
              async loadSystemFont(g) {
                if (!(!g || __privateGet(this, _e).has(g.loadedName))) {
                  if ((0, f.assert)(!this.disableFontFace, "loadSystemFont shouldn't be called when `disableFontFace` is set."), this.isFontLoadingAPISupported) {
                    const { loadedName: v, src: A, style: b } = g, E = new FontFace(v, A, b);
                    this.addNativeFontFace(E);
                    try {
                      await E.load(), __privateGet(this, _e).add(v);
                    } catch {
                      (0, f.warn)(`Cannot load system font: ${g.baseFontName}, installing it could help to improve PDF rendering.`), this.removeNativeFontFace(E);
                    }
                    return;
                  }
                  (0, f.unreachable)("Not implemented: loadSystemFont without the Font Loading API.");
                }
              }
              async bind(g) {
                if (g.attached || g.missingFile && !g.systemFontInfo) return;
                if (g.attached = true, g.systemFontInfo) {
                  await this.loadSystemFont(g.systemFontInfo);
                  return;
                }
                if (this.isFontLoadingAPISupported) {
                  const A = g.createNativeFontFace();
                  if (A) {
                    this.addNativeFontFace(A);
                    try {
                      await A.loaded;
                    } catch (b) {
                      throw (0, f.warn)(`Failed to load font '${A.family}': '${b}'.`), g.disableFontFace = true, b;
                    }
                  }
                  return;
                }
                const v = g.createFontFaceRule();
                if (v) {
                  if (this.insertRule(v), this.isSyncFontLoadingSupported) return;
                  await new Promise((A) => {
                    const b = this._queueLoadingCallback(A);
                    this._prepareFontLoadEvent(g, b);
                  });
                }
              }
              get isFontLoadingAPISupported() {
                var _a;
                const g = !!((_a = this._document) == null ? void 0 : _a.fonts);
                return (0, f.shadow)(this, "isFontLoadingAPISupported", g);
              }
              get isSyncFontLoadingSupported() {
                let g = false;
                return (f.isNodeJS || typeof navigator < "u" && /Mozilla\/5.0.*?rv:\d+.*? Gecko/.test(navigator.userAgent)) && (g = true), (0, f.shadow)(this, "isSyncFontLoadingSupported", g);
              }
              _queueLoadingCallback(g) {
                function v() {
                  for ((0, f.assert)(!b.done, "completeRequest() cannot be called twice."), b.done = true; A.length > 0 && A[0].done; ) {
                    const E = A.shift();
                    setTimeout(E.callback, 0);
                  }
                }
                const { loadingRequests: A } = this, b = {
                  done: false,
                  complete: v,
                  callback: g
                };
                return A.push(b), b;
              }
              get _loadTestFont() {
                const g = atob("T1RUTwALAIAAAwAwQ0ZGIDHtZg4AAAOYAAAAgUZGVE1lkzZwAAAEHAAAABxHREVGABQAFQAABDgAAAAeT1MvMlYNYwkAAAEgAAAAYGNtYXABDQLUAAACNAAAAUJoZWFk/xVFDQAAALwAAAA2aGhlYQdkA+oAAAD0AAAAJGhtdHgD6AAAAAAEWAAAAAZtYXhwAAJQAAAAARgAAAAGbmFtZVjmdH4AAAGAAAAAsXBvc3T/hgAzAAADeAAAACAAAQAAAAEAALZRFsRfDzz1AAsD6AAAAADOBOTLAAAAAM4KHDwAAAAAA+gDIQAAAAgAAgAAAAAAAAABAAADIQAAAFoD6AAAAAAD6AABAAAAAAAAAAAAAAAAAAAAAQAAUAAAAgAAAAQD6AH0AAUAAAKKArwAAACMAooCvAAAAeAAMQECAAACAAYJAAAAAAAAAAAAAQAAAAAAAAAAAAAAAFBmRWQAwAAuAC4DIP84AFoDIQAAAAAAAQAAAAAAAAAAACAAIAABAAAADgCuAAEAAAAAAAAAAQAAAAEAAAAAAAEAAQAAAAEAAAAAAAIAAQAAAAEAAAAAAAMAAQAAAAEAAAAAAAQAAQAAAAEAAAAAAAUAAQAAAAEAAAAAAAYAAQAAAAMAAQQJAAAAAgABAAMAAQQJAAEAAgABAAMAAQQJAAIAAgABAAMAAQQJAAMAAgABAAMAAQQJAAQAAgABAAMAAQQJAAUAAgABAAMAAQQJAAYAAgABWABYAAAAAAAAAwAAAAMAAAAcAAEAAAAAADwAAwABAAAAHAAEACAAAAAEAAQAAQAAAC7//wAAAC7////TAAEAAAAAAAABBgAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAD/gwAyAAAAAQAAAAAAAAAAAAAAAAAAAAABAAQEAAEBAQJYAAEBASH4DwD4GwHEAvgcA/gXBIwMAYuL+nz5tQXkD5j3CBLnEQACAQEBIVhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYAAABAQAADwACAQEEE/t3Dov6fAH6fAT+fPp8+nwHDosMCvm1Cvm1DAz6fBQAAAAAAAABAAAAAMmJbzEAAAAAzgTjFQAAAADOBOQpAAEAAAAAAAAADAAUAAQAAAABAAAAAgABAAAAAAAAAAAD6AAAAAAAAA==");
                return (0, f.shadow)(this, "_loadTestFont", g);
              }
              _prepareFontLoadEvent(g, v) {
                function A(le, ce) {
                  return le.charCodeAt(ce) << 24 | le.charCodeAt(ce + 1) << 16 | le.charCodeAt(ce + 2) << 8 | le.charCodeAt(ce + 3) & 255;
                }
                function b(le, ce, fe, ue) {
                  const ge = le.substring(0, ce), me = le.substring(ce + fe);
                  return ge + ue + me;
                }
                let E, j;
                const w = this._document.createElement("canvas");
                w.width = 1, w.height = 1;
                const S = w.getContext("2d");
                let C = 0;
                function _(le, ce) {
                  if (++C > 30) {
                    (0, f.warn)("Load test font never loaded."), ce();
                    return;
                  }
                  if (S.font = "30px " + le, S.fillText(".", 0, 20), S.getImageData(0, 0, 1, 1).data[3] > 0) {
                    ce();
                    return;
                  }
                  setTimeout(_.bind(null, le, ce));
                }
                const R = `lt${Date.now()}${this.loadTestFontId++}`;
                let M = this._loadTestFont;
                M = b(M, 976, R.length, R);
                const D = 16, O = 1482184792;
                let q = A(M, D);
                for (E = 0, j = R.length - 3; E < j; E += 4) q = q - O + A(R, E) | 0;
                E < R.length && (q = q - O + A(R + "XXX", E) | 0), M = b(M, D, 4, (0, f.string32)(q));
                const Y = `url(data:font/opentype;base64,${btoa(M)});`, te = `@font-face {font-family:"${R}";src:${Y}}`;
                this.insertRule(te);
                const ne = this._document.createElement("div");
                ne.style.visibility = "hidden", ne.style.width = ne.style.height = "10px", ne.style.position = "absolute", ne.style.top = ne.style.left = "0px";
                for (const le of [
                  g.loadedName,
                  R
                ]) {
                  const ce = this._document.createElement("span");
                  ce.textContent = "Hi", ce.style.fontFamily = le, ne.append(ce);
                }
                this._document.body.append(ne), _(R, () => {
                  ne.remove(), v.complete();
                });
              }
            }
            _e = new WeakMap();
            u.FontLoader = p;
            class m {
              constructor(g, { isEvalSupported: v = true, disableFontFace: A = false, ignoreErrors: b = false, inspectFont: E = null }) {
                this.compiledGlyphs = /* @__PURE__ */ Object.create(null);
                for (const j in g) this[j] = g[j];
                this.isEvalSupported = v !== false, this.disableFontFace = A === true, this.ignoreErrors = b === true, this._inspectFont = E;
              }
              createNativeFontFace() {
                var _a;
                if (!this.data || this.disableFontFace) return null;
                let g;
                if (!this.cssFontInfo) g = new FontFace(this.loadedName, this.data, {});
                else {
                  const v = {
                    weight: this.cssFontInfo.fontWeight
                  };
                  this.cssFontInfo.italicAngle && (v.style = `oblique ${this.cssFontInfo.italicAngle}deg`), g = new FontFace(this.cssFontInfo.fontFamily, this.data, v);
                }
                return (_a = this._inspectFont) == null ? void 0 : _a.call(this, this), g;
              }
              createFontFaceRule() {
                var _a;
                if (!this.data || this.disableFontFace) return null;
                const g = (0, f.bytesToString)(this.data), v = `url(data:${this.mimetype};base64,${btoa(g)});`;
                let A;
                if (!this.cssFontInfo) A = `@font-face {font-family:"${this.loadedName}";src:${v}}`;
                else {
                  let b = `font-weight: ${this.cssFontInfo.fontWeight};`;
                  this.cssFontInfo.italicAngle && (b += `font-style: oblique ${this.cssFontInfo.italicAngle}deg;`), A = `@font-face {font-family:"${this.cssFontInfo.fontFamily}";${b}src:${v}}`;
                }
                return (_a = this._inspectFont) == null ? void 0 : _a.call(this, this, v), A;
              }
              getPathGenerator(g, v) {
                if (this.compiledGlyphs[v] !== void 0) return this.compiledGlyphs[v];
                let A;
                try {
                  A = g.get(this.loadedName + "_path_" + v);
                } catch (b) {
                  if (!this.ignoreErrors) throw b;
                  return (0, f.warn)(`getPathGenerator - ignoring character: "${b}".`), this.compiledGlyphs[v] = function(E, j) {
                  };
                }
                if (this.isEvalSupported && f.FeatureTest.isEvalSupported) {
                  const b = [];
                  for (const E of A) {
                    const j = E.args !== void 0 ? E.args.join(",") : "";
                    b.push("c.", E.cmd, "(", j, `);
`);
                  }
                  return this.compiledGlyphs[v] = new Function("c", "size", b.join(""));
                }
                return this.compiledGlyphs[v] = function(b, E) {
                  for (const j of A) j.cmd === "scale" && (j.args = [
                    E,
                    -E
                  ]), b[j.cmd].apply(b, j.args);
                };
              }
            }
            u.FontFaceObject = m;
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.NodeStandardFontDataFactory = u.NodeFilterFactory = u.NodeCanvasFactory = u.NodeCMapReaderFactory = void 0;
            var f = d(7);
            d(1);
            const p = function(A) {
              return new Promise((b, E) => {
                require$$5.readFile(A, (w, S) => {
                  if (w || !S) {
                    E(new Error(w));
                    return;
                  }
                  b(new Uint8Array(S));
                });
              });
            };
            class m extends f.BaseFilterFactory {
            }
            u.NodeFilterFactory = m;
            class h extends f.BaseCanvasFactory {
              _createCanvas(b, E) {
                return require$$5.createCanvas(b, E);
              }
            }
            u.NodeCanvasFactory = h;
            class g extends f.BaseCMapReaderFactory {
              _fetchData(b, E) {
                return p(b).then((j) => ({
                  cMapData: j,
                  compressionType: E
                }));
              }
            }
            u.NodeCMapReaderFactory = g;
            class v extends f.BaseStandardFontDataFactory {
              _fetchData(b) {
                return p(b);
              }
            }
            u.NodeStandardFontDataFactory = v;
          }),
          ((i, u, d) => {
            var _oe_instances, e_fn, t_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.CanvasGraphics = void 0;
            var f = d(1), p = d(6), m = d(12), h = d(13);
            const g = 16, v = 100, A = 4096, b = 15, E = 10, j = 1e3, w = 16;
            function S(pe, xe) {
              if (pe._removeMirroring) throw new Error("Context is already forwarding operations.");
              pe.__originalSave = pe.save, pe.__originalRestore = pe.restore, pe.__originalRotate = pe.rotate, pe.__originalScale = pe.scale, pe.__originalTranslate = pe.translate, pe.__originalTransform = pe.transform, pe.__originalSetTransform = pe.setTransform, pe.__originalResetTransform = pe.resetTransform, pe.__originalClip = pe.clip, pe.__originalMoveTo = pe.moveTo, pe.__originalLineTo = pe.lineTo, pe.__originalBezierCurveTo = pe.bezierCurveTo, pe.__originalRect = pe.rect, pe.__originalClosePath = pe.closePath, pe.__originalBeginPath = pe.beginPath, pe._removeMirroring = () => {
                pe.save = pe.__originalSave, pe.restore = pe.__originalRestore, pe.rotate = pe.__originalRotate, pe.scale = pe.__originalScale, pe.translate = pe.__originalTranslate, pe.transform = pe.__originalTransform, pe.setTransform = pe.__originalSetTransform, pe.resetTransform = pe.__originalResetTransform, pe.clip = pe.__originalClip, pe.moveTo = pe.__originalMoveTo, pe.lineTo = pe.__originalLineTo, pe.bezierCurveTo = pe.__originalBezierCurveTo, pe.rect = pe.__originalRect, pe.closePath = pe.__originalClosePath, pe.beginPath = pe.__originalBeginPath, delete pe._removeMirroring;
              }, pe.save = function() {
                xe.save(), this.__originalSave();
              }, pe.restore = function() {
                xe.restore(), this.__originalRestore();
              }, pe.translate = function(be, Ae) {
                xe.translate(be, Ae), this.__originalTranslate(be, Ae);
              }, pe.scale = function(be, Ae) {
                xe.scale(be, Ae), this.__originalScale(be, Ae);
              }, pe.transform = function(be, Ae, ye, _e, we, ve) {
                xe.transform(be, Ae, ye, _e, we, ve), this.__originalTransform(be, Ae, ye, _e, we, ve);
              }, pe.setTransform = function(be, Ae, ye, _e, we, ve) {
                xe.setTransform(be, Ae, ye, _e, we, ve), this.__originalSetTransform(be, Ae, ye, _e, we, ve);
              }, pe.resetTransform = function() {
                xe.resetTransform(), this.__originalResetTransform();
              }, pe.rotate = function(be) {
                xe.rotate(be), this.__originalRotate(be);
              }, pe.clip = function(be) {
                xe.clip(be), this.__originalClip(be);
              }, pe.moveTo = function(ie, be) {
                xe.moveTo(ie, be), this.__originalMoveTo(ie, be);
              }, pe.lineTo = function(ie, be) {
                xe.lineTo(ie, be), this.__originalLineTo(ie, be);
              }, pe.bezierCurveTo = function(ie, be, Ae, ye, _e, we) {
                xe.bezierCurveTo(ie, be, Ae, ye, _e, we), this.__originalBezierCurveTo(ie, be, Ae, ye, _e, we);
              }, pe.rect = function(ie, be, Ae, ye) {
                xe.rect(ie, be, Ae, ye), this.__originalRect(ie, be, Ae, ye);
              }, pe.closePath = function() {
                xe.closePath(), this.__originalClosePath();
              }, pe.beginPath = function() {
                xe.beginPath(), this.__originalBeginPath();
              };
            }
            class C {
              constructor(xe) {
                this.canvasFactory = xe, this.cache = /* @__PURE__ */ Object.create(null);
              }
              getCanvas(xe, ie, be) {
                let Ae;
                return this.cache[xe] !== void 0 ? (Ae = this.cache[xe], this.canvasFactory.reset(Ae, ie, be)) : (Ae = this.canvasFactory.create(ie, be), this.cache[xe] = Ae), Ae;
              }
              delete(xe) {
                delete this.cache[xe];
              }
              clear() {
                for (const xe in this.cache) {
                  const ie = this.cache[xe];
                  this.canvasFactory.destroy(ie), delete this.cache[xe];
                }
              }
            }
            function _(pe, xe, ie, be, Ae, ye, _e, we, ve, Se) {
              const [Re, $e, Pe, Te, Ie, jt] = (0, p.getCurrentTransform)(pe);
              if ($e === 0 && Pe === 0) {
                const Je = _e * Re + Ie, $t = Math.round(Je), kt = we * Te + jt, sr = Math.round(kt), Cr = (_e + ve) * Re + Ie, Ht = Math.abs(Math.round(Cr) - $t) || 1, wr = (we + Se) * Te + jt, cr = Math.abs(Math.round(wr) - sr) || 1;
                return pe.setTransform(Math.sign(Re), 0, 0, Math.sign(Te), $t, sr), pe.drawImage(xe, ie, be, Ae, ye, 0, 0, Ht, cr), pe.setTransform(Re, $e, Pe, Te, Ie, jt), [
                  Ht,
                  cr
                ];
              }
              if (Re === 0 && Te === 0) {
                const Je = we * Pe + Ie, $t = Math.round(Je), kt = _e * $e + jt, sr = Math.round(kt), Cr = (we + Se) * Pe + Ie, Ht = Math.abs(Math.round(Cr) - $t) || 1, wr = (_e + ve) * $e + jt, cr = Math.abs(Math.round(wr) - sr) || 1;
                return pe.setTransform(0, Math.sign($e), Math.sign(Pe), 0, $t, sr), pe.drawImage(xe, ie, be, Ae, ye, 0, 0, cr, Ht), pe.setTransform(Re, $e, Pe, Te, Ie, jt), [
                  cr,
                  Ht
                ];
              }
              pe.drawImage(xe, ie, be, Ae, ye, _e, we, ve, Se);
              const ut = Math.hypot(Re, $e), it = Math.hypot(Pe, Te);
              return [
                ut * ve,
                it * Se
              ];
            }
            function R(pe) {
              const { width: xe, height: ie } = pe;
              if (xe > j || ie > j) return null;
              const be = 1e3, Ae = new Uint8Array([
                0,
                2,
                4,
                0,
                1,
                0,
                5,
                4,
                8,
                10,
                0,
                8,
                0,
                2,
                1,
                0
              ]), ye = xe + 1;
              let _e = new Uint8Array(ye * (ie + 1)), we, ve, Se;
              const Re = xe + 7 & -8;
              let $e = new Uint8Array(Re * ie), Pe = 0;
              for (const it of pe.data) {
                let Je = 128;
                for (; Je > 0; ) $e[Pe++] = it & Je ? 0 : 255, Je >>= 1;
              }
              let Te = 0;
              for (Pe = 0, $e[Pe] !== 0 && (_e[0] = 1, ++Te), ve = 1; ve < xe; ve++) $e[Pe] !== $e[Pe + 1] && (_e[ve] = $e[Pe] ? 2 : 1, ++Te), Pe++;
              for ($e[Pe] !== 0 && (_e[ve] = 2, ++Te), we = 1; we < ie; we++) {
                Pe = we * Re, Se = we * ye, $e[Pe - Re] !== $e[Pe] && (_e[Se] = $e[Pe] ? 1 : 8, ++Te);
                let it = ($e[Pe] ? 4 : 0) + ($e[Pe - Re] ? 8 : 0);
                for (ve = 1; ve < xe; ve++) it = (it >> 2) + ($e[Pe + 1] ? 4 : 0) + ($e[Pe - Re + 1] ? 8 : 0), Ae[it] && (_e[Se + ve] = Ae[it], ++Te), Pe++;
                if ($e[Pe - Re] !== $e[Pe] && (_e[Se + ve] = $e[Pe] ? 2 : 4, ++Te), Te > be) return null;
              }
              for (Pe = Re * (ie - 1), Se = we * ye, $e[Pe] !== 0 && (_e[Se] = 8, ++Te), ve = 1; ve < xe; ve++) $e[Pe] !== $e[Pe + 1] && (_e[Se + ve] = $e[Pe] ? 4 : 8, ++Te), Pe++;
              if ($e[Pe] !== 0 && (_e[Se + ve] = 4, ++Te), Te > be) return null;
              const Ie = new Int32Array([
                0,
                ye,
                -1,
                0,
                -ye,
                0,
                0,
                0,
                1
              ]), jt = new Path2D();
              for (we = 0; Te && we <= ie; we++) {
                let it = we * ye;
                const Je = it + xe;
                for (; it < Je && !_e[it]; ) it++;
                if (it === Je) continue;
                jt.moveTo(it % ye, we);
                const $t = it;
                let kt = _e[it];
                do {
                  const sr = Ie[kt];
                  do
                    it += sr;
                  while (!_e[it]);
                  const Cr = _e[it];
                  Cr !== 5 && Cr !== 10 ? (kt = Cr, _e[it] = 0) : (kt = Cr & 51 * kt >> 4, _e[it] &= kt >> 2 | kt << 2), jt.lineTo(it % ye, it / ye | 0), _e[it] || --Te;
                } while ($t !== it);
                --we;
              }
              return $e = null, _e = null, function(it) {
                it.save(), it.scale(1 / xe, -1 / ie), it.translate(0, -ie), it.fill(jt), it.beginPath(), it.restore();
              };
            }
            class M {
              constructor(xe, ie) {
                this.alphaIsShape = false, this.fontSize = 0, this.fontSizeScale = 1, this.textMatrix = f.IDENTITY_MATRIX, this.textMatrixScale = 1, this.fontMatrix = f.FONT_IDENTITY_MATRIX, this.leading = 0, this.x = 0, this.y = 0, this.lineX = 0, this.lineY = 0, this.charSpacing = 0, this.wordSpacing = 0, this.textHScale = 1, this.textRenderingMode = f.TextRenderingMode.FILL, this.textRise = 0, this.fillColor = "#000000", this.strokeColor = "#000000", this.patternFill = false, this.fillAlpha = 1, this.strokeAlpha = 1, this.lineWidth = 1, this.activeSMask = null, this.transferMaps = "none", this.startNewPathAndClipBox([
                  0,
                  0,
                  xe,
                  ie
                ]);
              }
              clone() {
                const xe = Object.create(this);
                return xe.clipBox = this.clipBox.slice(), xe;
              }
              setCurrentPoint(xe, ie) {
                this.x = xe, this.y = ie;
              }
              updatePathMinMax(xe, ie, be) {
                [ie, be] = f.Util.applyTransform([
                  ie,
                  be
                ], xe), this.minX = Math.min(this.minX, ie), this.minY = Math.min(this.minY, be), this.maxX = Math.max(this.maxX, ie), this.maxY = Math.max(this.maxY, be);
              }
              updateRectMinMax(xe, ie) {
                const be = f.Util.applyTransform(ie, xe), Ae = f.Util.applyTransform(ie.slice(2), xe);
                this.minX = Math.min(this.minX, be[0], Ae[0]), this.minY = Math.min(this.minY, be[1], Ae[1]), this.maxX = Math.max(this.maxX, be[0], Ae[0]), this.maxY = Math.max(this.maxY, be[1], Ae[1]);
              }
              updateScalingPathMinMax(xe, ie) {
                f.Util.scaleMinMax(xe, ie), this.minX = Math.min(this.minX, ie[0]), this.maxX = Math.max(this.maxX, ie[1]), this.minY = Math.min(this.minY, ie[2]), this.maxY = Math.max(this.maxY, ie[3]);
              }
              updateCurvePathMinMax(xe, ie, be, Ae, ye, _e, we, ve, Se, Re) {
                const $e = f.Util.bezierBoundingBox(ie, be, Ae, ye, _e, we, ve, Se);
                if (Re) {
                  Re[0] = Math.min(Re[0], $e[0], $e[2]), Re[1] = Math.max(Re[1], $e[0], $e[2]), Re[2] = Math.min(Re[2], $e[1], $e[3]), Re[3] = Math.max(Re[3], $e[1], $e[3]);
                  return;
                }
                this.updateRectMinMax(xe, $e);
              }
              getPathBoundingBox(xe = m.PathType.FILL, ie = null) {
                const be = [
                  this.minX,
                  this.minY,
                  this.maxX,
                  this.maxY
                ];
                if (xe === m.PathType.STROKE) {
                  ie || (0, f.unreachable)("Stroke bounding box must include transform.");
                  const Ae = f.Util.singularValueDecompose2dScale(ie), ye = Ae[0] * this.lineWidth / 2, _e = Ae[1] * this.lineWidth / 2;
                  be[0] -= ye, be[1] -= _e, be[2] += ye, be[3] += _e;
                }
                return be;
              }
              updateClipFromPath() {
                const xe = f.Util.intersect(this.clipBox, this.getPathBoundingBox());
                this.startNewPathAndClipBox(xe || [
                  0,
                  0,
                  0,
                  0
                ]);
              }
              isEmptyClip() {
                return this.minX === 1 / 0;
              }
              startNewPathAndClipBox(xe) {
                this.clipBox = xe, this.minX = 1 / 0, this.minY = 1 / 0, this.maxX = 0, this.maxY = 0;
              }
              getClippedPathBoundingBox(xe = m.PathType.FILL, ie = null) {
                return f.Util.intersect(this.clipBox, this.getPathBoundingBox(xe, ie));
              }
            }
            function T(pe, xe) {
              if (typeof ImageData < "u" && xe instanceof ImageData) {
                pe.putImageData(xe, 0, 0);
                return;
              }
              const ie = xe.height, be = xe.width, Ae = ie % w, ye = (ie - Ae) / w, _e = Ae === 0 ? ye : ye + 1, we = pe.createImageData(be, w);
              let ve = 0, Se;
              const Re = xe.data, $e = we.data;
              let Pe, Te, Ie, jt;
              if (xe.kind === f.ImageKind.GRAYSCALE_1BPP) {
                const ut = Re.byteLength, it = new Uint32Array($e.buffer, 0, $e.byteLength >> 2), Je = it.length, $t = be + 7 >> 3, kt = 4294967295, sr = f.FeatureTest.isLittleEndian ? 4278190080 : 255;
                for (Pe = 0; Pe < _e; Pe++) {
                  for (Ie = Pe < ye ? w : Ae, Se = 0, Te = 0; Te < Ie; Te++) {
                    const Cr = ut - ve;
                    let Ht = 0;
                    const wr = Cr > $t ? be : Cr * 8 - 7, cr = wr & -8;
                    let _r = 0, lr = 0;
                    for (; Ht < cr; Ht += 8) lr = Re[ve++], it[Se++] = lr & 128 ? kt : sr, it[Se++] = lr & 64 ? kt : sr, it[Se++] = lr & 32 ? kt : sr, it[Se++] = lr & 16 ? kt : sr, it[Se++] = lr & 8 ? kt : sr, it[Se++] = lr & 4 ? kt : sr, it[Se++] = lr & 2 ? kt : sr, it[Se++] = lr & 1 ? kt : sr;
                    for (; Ht < wr; Ht++) _r === 0 && (lr = Re[ve++], _r = 128), it[Se++] = lr & _r ? kt : sr, _r >>= 1;
                  }
                  for (; Se < Je; ) it[Se++] = 0;
                  pe.putImageData(we, 0, Pe * w);
                }
              } else if (xe.kind === f.ImageKind.RGBA_32BPP) {
                for (Te = 0, jt = be * w * 4, Pe = 0; Pe < ye; Pe++) $e.set(Re.subarray(ve, ve + jt)), ve += jt, pe.putImageData(we, 0, Te), Te += w;
                Pe < _e && (jt = be * Ae * 4, $e.set(Re.subarray(ve, ve + jt)), pe.putImageData(we, 0, Te));
              } else if (xe.kind === f.ImageKind.RGB_24BPP) for (Ie = w, jt = be * Ie, Pe = 0; Pe < _e; Pe++) {
                for (Pe >= ye && (Ie = Ae, jt = be * Ie), Se = 0, Te = jt; Te--; ) $e[Se++] = Re[ve++], $e[Se++] = Re[ve++], $e[Se++] = Re[ve++], $e[Se++] = 255;
                pe.putImageData(we, 0, Pe * w);
              }
              else throw new Error(`bad image kind: ${xe.kind}`);
            }
            function D(pe, xe) {
              if (xe.bitmap) {
                pe.drawImage(xe.bitmap, 0, 0);
                return;
              }
              const ie = xe.height, be = xe.width, Ae = ie % w, ye = (ie - Ae) / w, _e = Ae === 0 ? ye : ye + 1, we = pe.createImageData(be, w);
              let ve = 0;
              const Se = xe.data, Re = we.data;
              for (let $e = 0; $e < _e; $e++) {
                const Pe = $e < ye ? w : Ae;
                ({ srcPos: ve } = (0, h.convertBlackAndWhiteToRGBA)({
                  src: Se,
                  srcPos: ve,
                  dest: Re,
                  width: be,
                  height: Pe,
                  nonBlackColor: 0
                })), pe.putImageData(we, 0, $e * w);
              }
            }
            function O(pe, xe) {
              const ie = [
                "strokeStyle",
                "fillStyle",
                "fillRule",
                "globalAlpha",
                "lineWidth",
                "lineCap",
                "lineJoin",
                "miterLimit",
                "globalCompositeOperation",
                "font",
                "filter"
              ];
              for (const be of ie) pe[be] !== void 0 && (xe[be] = pe[be]);
              pe.setLineDash !== void 0 && (xe.setLineDash(pe.getLineDash()), xe.lineDashOffset = pe.lineDashOffset);
            }
            function q(pe) {
              if (pe.strokeStyle = pe.fillStyle = "#000000", pe.fillRule = "nonzero", pe.globalAlpha = 1, pe.lineWidth = 1, pe.lineCap = "butt", pe.lineJoin = "miter", pe.miterLimit = 10, pe.globalCompositeOperation = "source-over", pe.font = "10px sans-serif", pe.setLineDash !== void 0 && (pe.setLineDash([]), pe.lineDashOffset = 0), !f.isNodeJS) {
                const { filter: xe } = pe;
                xe !== "none" && xe !== "" && (pe.filter = "none");
              }
            }
            function Y(pe, xe, ie, be) {
              const Ae = pe.length;
              for (let ye = 3; ye < Ae; ye += 4) {
                const _e = pe[ye];
                if (_e === 0) pe[ye - 3] = xe, pe[ye - 2] = ie, pe[ye - 1] = be;
                else if (_e < 255) {
                  const we = 255 - _e;
                  pe[ye - 3] = pe[ye - 3] * _e + xe * we >> 8, pe[ye - 2] = pe[ye - 2] * _e + ie * we >> 8, pe[ye - 1] = pe[ye - 1] * _e + be * we >> 8;
                }
              }
            }
            function te(pe, xe, ie) {
              const be = pe.length, Ae = 1 / 255;
              for (let ye = 3; ye < be; ye += 4) {
                const _e = ie ? ie[pe[ye]] : pe[ye];
                xe[ye] = xe[ye] * _e * Ae | 0;
              }
            }
            function ne(pe, xe, ie) {
              const be = pe.length;
              for (let Ae = 3; Ae < be; Ae += 4) {
                const ye = pe[Ae - 3] * 77 + pe[Ae - 2] * 152 + pe[Ae - 1] * 28;
                xe[Ae] = ie ? xe[Ae] * ie[ye >> 8] >> 8 : xe[Ae] * ye >> 16;
              }
            }
            function le(pe, xe, ie, be, Ae, ye, _e, we, ve, Se, Re) {
              const $e = !!ye, Pe = $e ? ye[0] : 0, Te = $e ? ye[1] : 0, Ie = $e ? ye[2] : 0, jt = Ae === "Luminosity" ? ne : te, it = Math.min(be, Math.ceil(1048576 / ie));
              for (let Je = 0; Je < be; Je += it) {
                const $t = Math.min(it, be - Je), kt = pe.getImageData(we - Se, Je + (ve - Re), ie, $t), sr = xe.getImageData(we, Je + ve, ie, $t);
                $e && Y(kt.data, Pe, Te, Ie), jt(kt.data, sr.data, _e), xe.putImageData(sr, we, Je + ve);
              }
            }
            function ce(pe, xe, ie, be) {
              const Ae = be[0], ye = be[1], _e = be[2] - Ae, we = be[3] - ye;
              _e === 0 || we === 0 || (le(xe.context, ie, _e, we, xe.subtype, xe.backdrop, xe.transferMap, Ae, ye, xe.offsetX, xe.offsetY), pe.save(), pe.globalAlpha = 1, pe.globalCompositeOperation = "source-over", pe.setTransform(1, 0, 0, 1, 0, 0), pe.drawImage(ie.canvas, 0, 0), pe.restore());
            }
            function fe(pe, xe) {
              const ie = f.Util.singularValueDecompose2dScale(pe);
              ie[0] = Math.fround(ie[0]), ie[1] = Math.fround(ie[1]);
              const be = Math.fround((globalThis.devicePixelRatio || 1) * p.PixelsPerInch.PDF_TO_CSS_UNITS);
              return xe !== void 0 ? xe : ie[0] <= be || ie[1] <= be;
            }
            const ue = [
              "butt",
              "round",
              "square"
            ], ge = [
              "miter",
              "round",
              "bevel"
            ], me = {}, se = {};
            const _oe = class _oe {
              constructor(xe, ie, be, Ae, ye, { optionalContentConfig: _e, markedContentStack: we = null }, ve, Se) {
                __privateAdd(this, _oe_instances);
                this.ctx = xe, this.current = new M(this.ctx.canvas.width, this.ctx.canvas.height), this.stateStack = [], this.pendingClip = null, this.pendingEOFill = false, this.res = null, this.xobjs = null, this.commonObjs = ie, this.objs = be, this.canvasFactory = Ae, this.filterFactory = ye, this.groupStack = [], this.processingType3 = null, this.baseTransform = null, this.baseTransformStack = [], this.groupLevel = 0, this.smaskStack = [], this.smaskCounter = 0, this.tempSMask = null, this.suspendedCtx = null, this.contentVisible = true, this.markedContentStack = we || [], this.optionalContentConfig = _e, this.cachedCanvases = new C(this.canvasFactory), this.cachedPatterns = /* @__PURE__ */ new Map(), this.annotationCanvasMap = ve, this.viewportScale = 1, this.outputScaleX = 1, this.outputScaleY = 1, this.pageColors = Se, this._cachedScaleForStroking = [
                  -1,
                  0
                ], this._cachedGetSinglePixelWidth = null, this._cachedBitmapsMap = /* @__PURE__ */ new Map();
              }
              getObject(xe, ie = null) {
                return typeof xe == "string" ? xe.startsWith("g_") ? this.commonObjs.get(xe) : this.objs.get(xe) : ie;
              }
              beginDrawing({ transform: xe, viewport: ie, transparency: be = false, background: Ae = null }) {
                const ye = this.ctx.canvas.width, _e = this.ctx.canvas.height, we = this.ctx.fillStyle;
                if (this.ctx.fillStyle = Ae || "#ffffff", this.ctx.fillRect(0, 0, ye, _e), this.ctx.fillStyle = we, be) {
                  const ve = this.cachedCanvases.getCanvas("transparent", ye, _e);
                  this.compositeCtx = this.ctx, this.transparentCanvas = ve.canvas, this.ctx = ve.context, this.ctx.save(), this.ctx.transform(...(0, p.getCurrentTransform)(this.compositeCtx));
                }
                this.ctx.save(), q(this.ctx), xe && (this.ctx.transform(...xe), this.outputScaleX = xe[0], this.outputScaleY = xe[0]), this.ctx.transform(...ie.transform), this.viewportScale = ie.scale, this.baseTransform = (0, p.getCurrentTransform)(this.ctx);
              }
              executeOperatorList(xe, ie, be, Ae) {
                const ye = xe.argsArray, _e = xe.fnArray;
                let we = ie || 0;
                const ve = ye.length;
                if (ve === we) return we;
                const Se = ve - we > E && typeof be == "function", Re = Se ? Date.now() + b : 0;
                let $e = 0;
                const Pe = this.commonObjs, Te = this.objs;
                let Ie;
                for (; ; ) {
                  if (Ae !== void 0 && we === Ae.nextBreakPoint) return Ae.breakIt(we, be), we;
                  if (Ie = _e[we], Ie !== f.OPS.dependency) this[Ie].apply(this, ye[we]);
                  else for (const jt of ye[we]) {
                    const ut = jt.startsWith("g_") ? Pe : Te;
                    if (!ut.has(jt)) return ut.get(jt, be), we;
                  }
                  if (we++, we === ve) return we;
                  if (Se && ++$e > E) {
                    if (Date.now() > Re) return be(), we;
                    $e = 0;
                  }
                }
              }
              endDrawing() {
                __privateMethod(this, _oe_instances, e_fn).call(this), this.cachedCanvases.clear(), this.cachedPatterns.clear();
                for (const xe of this._cachedBitmapsMap.values()) {
                  for (const ie of xe.values()) typeof HTMLCanvasElement < "u" && ie instanceof HTMLCanvasElement && (ie.width = ie.height = 0);
                  xe.clear();
                }
                this._cachedBitmapsMap.clear(), __privateMethod(this, _oe_instances, t_fn).call(this);
              }
              _scaleImage(xe, ie) {
                const be = xe.width, Ae = xe.height;
                let ye = Math.max(Math.hypot(ie[0], ie[1]), 1), _e = Math.max(Math.hypot(ie[2], ie[3]), 1), we = be, ve = Ae, Se = "prescale1", Re, $e;
                for (; ye > 2 && we > 1 || _e > 2 && ve > 1; ) {
                  let Pe = we, Te = ve;
                  ye > 2 && we > 1 && (Pe = we >= 16384 ? Math.floor(we / 2) - 1 || 1 : Math.ceil(we / 2), ye /= we / Pe), _e > 2 && ve > 1 && (Te = ve >= 16384 ? Math.floor(ve / 2) - 1 || 1 : Math.ceil(ve) / 2, _e /= ve / Te), Re = this.cachedCanvases.getCanvas(Se, Pe, Te), $e = Re.context, $e.clearRect(0, 0, Pe, Te), $e.drawImage(xe, 0, 0, we, ve, 0, 0, Pe, Te), xe = Re.canvas, we = Pe, ve = Te, Se = Se === "prescale1" ? "prescale2" : "prescale1";
                }
                return {
                  img: xe,
                  paintWidth: we,
                  paintHeight: ve
                };
              }
              _createMaskCanvas(xe) {
                const ie = this.ctx, { width: be, height: Ae } = xe, ye = this.current.fillColor, _e = this.current.patternFill, we = (0, p.getCurrentTransform)(ie);
                let ve, Se, Re, $e;
                if ((xe.bitmap || xe.data) && xe.count > 1) {
                  const Ht = xe.bitmap || xe.data.buffer;
                  Se = JSON.stringify(_e ? we : [
                    we.slice(0, 4),
                    ye
                  ]), ve = this._cachedBitmapsMap.get(Ht), ve || (ve = /* @__PURE__ */ new Map(), this._cachedBitmapsMap.set(Ht, ve));
                  const wr = ve.get(Se);
                  if (wr && !_e) {
                    const cr = Math.round(Math.min(we[0], we[2]) + we[4]), _r = Math.round(Math.min(we[1], we[3]) + we[5]);
                    return {
                      canvas: wr,
                      offsetX: cr,
                      offsetY: _r
                    };
                  }
                  Re = wr;
                }
                Re || ($e = this.cachedCanvases.getCanvas("maskCanvas", be, Ae), D($e.context, xe));
                let Pe = f.Util.transform(we, [
                  1 / be,
                  0,
                  0,
                  -1 / Ae,
                  0,
                  0
                ]);
                Pe = f.Util.transform(Pe, [
                  1,
                  0,
                  0,
                  1,
                  0,
                  -Ae
                ]);
                const Te = f.Util.applyTransform([
                  0,
                  0
                ], Pe), Ie = f.Util.applyTransform([
                  be,
                  Ae
                ], Pe), jt = f.Util.normalizeRect([
                  Te[0],
                  Te[1],
                  Ie[0],
                  Ie[1]
                ]), ut = Math.round(jt[2] - jt[0]) || 1, it = Math.round(jt[3] - jt[1]) || 1, Je = this.cachedCanvases.getCanvas("fillCanvas", ut, it), $t = Je.context, kt = Math.min(Te[0], Ie[0]), sr = Math.min(Te[1], Ie[1]);
                $t.translate(-kt, -sr), $t.transform(...Pe), Re || (Re = this._scaleImage($e.canvas, (0, p.getCurrentTransformInverse)($t)), Re = Re.img, ve && _e && ve.set(Se, Re)), $t.imageSmoothingEnabled = fe((0, p.getCurrentTransform)($t), xe.interpolate), _($t, Re, 0, 0, Re.width, Re.height, 0, 0, be, Ae), $t.globalCompositeOperation = "source-in";
                const Cr = f.Util.transform((0, p.getCurrentTransformInverse)($t), [
                  1,
                  0,
                  0,
                  1,
                  -kt,
                  -sr
                ]);
                return $t.fillStyle = _e ? ye.getPattern(ie, this, Cr, m.PathType.FILL) : ye, $t.fillRect(0, 0, be, Ae), ve && !_e && (this.cachedCanvases.delete("fillCanvas"), ve.set(Se, Je.canvas)), {
                  canvas: Je.canvas,
                  offsetX: Math.round(kt),
                  offsetY: Math.round(sr)
                };
              }
              setLineWidth(xe) {
                xe !== this.current.lineWidth && (this._cachedScaleForStroking[0] = -1), this.current.lineWidth = xe, this.ctx.lineWidth = xe;
              }
              setLineCap(xe) {
                this.ctx.lineCap = ue[xe];
              }
              setLineJoin(xe) {
                this.ctx.lineJoin = ge[xe];
              }
              setMiterLimit(xe) {
                this.ctx.miterLimit = xe;
              }
              setDash(xe, ie) {
                const be = this.ctx;
                be.setLineDash !== void 0 && (be.setLineDash(xe), be.lineDashOffset = ie);
              }
              setRenderingIntent(xe) {
              }
              setFlatness(xe) {
              }
              setGState(xe) {
                for (const [ie, be] of xe) switch (ie) {
                  case "LW":
                    this.setLineWidth(be);
                    break;
                  case "LC":
                    this.setLineCap(be);
                    break;
                  case "LJ":
                    this.setLineJoin(be);
                    break;
                  case "ML":
                    this.setMiterLimit(be);
                    break;
                  case "D":
                    this.setDash(be[0], be[1]);
                    break;
                  case "RI":
                    this.setRenderingIntent(be);
                    break;
                  case "FL":
                    this.setFlatness(be);
                    break;
                  case "Font":
                    this.setFont(be[0], be[1]);
                    break;
                  case "CA":
                    this.current.strokeAlpha = be;
                    break;
                  case "ca":
                    this.current.fillAlpha = be, this.ctx.globalAlpha = be;
                    break;
                  case "BM":
                    this.ctx.globalCompositeOperation = be;
                    break;
                  case "SMask":
                    this.current.activeSMask = be ? this.tempSMask : null, this.tempSMask = null, this.checkSMaskState();
                    break;
                  case "TR":
                    this.ctx.filter = this.current.transferMaps = this.filterFactory.addFilter(be);
                    break;
                }
              }
              get inSMaskMode() {
                return !!this.suspendedCtx;
              }
              checkSMaskState() {
                const xe = this.inSMaskMode;
                this.current.activeSMask && !xe ? this.beginSMaskMode() : !this.current.activeSMask && xe && this.endSMaskMode();
              }
              beginSMaskMode() {
                if (this.inSMaskMode) throw new Error("beginSMaskMode called while already in smask mode");
                const xe = this.ctx.canvas.width, ie = this.ctx.canvas.height, be = "smaskGroupAt" + this.groupLevel, Ae = this.cachedCanvases.getCanvas(be, xe, ie);
                this.suspendedCtx = this.ctx, this.ctx = Ae.context;
                const ye = this.ctx;
                ye.setTransform(...(0, p.getCurrentTransform)(this.suspendedCtx)), O(this.suspendedCtx, ye), S(ye, this.suspendedCtx), this.setGState([
                  [
                    "BM",
                    "source-over"
                  ],
                  [
                    "ca",
                    1
                  ],
                  [
                    "CA",
                    1
                  ]
                ]);
              }
              endSMaskMode() {
                if (!this.inSMaskMode) throw new Error("endSMaskMode called while not in smask mode");
                this.ctx._removeMirroring(), O(this.ctx, this.suspendedCtx), this.ctx = this.suspendedCtx, this.suspendedCtx = null;
              }
              compose(xe) {
                if (!this.current.activeSMask) return;
                xe ? (xe[0] = Math.floor(xe[0]), xe[1] = Math.floor(xe[1]), xe[2] = Math.ceil(xe[2]), xe[3] = Math.ceil(xe[3])) : xe = [
                  0,
                  0,
                  this.ctx.canvas.width,
                  this.ctx.canvas.height
                ];
                const ie = this.current.activeSMask, be = this.suspendedCtx;
                ce(be, ie, this.ctx, xe), this.ctx.save(), this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height), this.ctx.restore();
              }
              save() {
                this.inSMaskMode ? (O(this.ctx, this.suspendedCtx), this.suspendedCtx.save()) : this.ctx.save();
                const xe = this.current;
                this.stateStack.push(xe), this.current = xe.clone();
              }
              restore() {
                this.stateStack.length === 0 && this.inSMaskMode && this.endSMaskMode(), this.stateStack.length !== 0 && (this.current = this.stateStack.pop(), this.inSMaskMode ? (this.suspendedCtx.restore(), O(this.suspendedCtx, this.ctx)) : this.ctx.restore(), this.checkSMaskState(), this.pendingClip = null, this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null);
              }
              transform(xe, ie, be, Ae, ye, _e) {
                this.ctx.transform(xe, ie, be, Ae, ye, _e), this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null;
              }
              constructPath(xe, ie, be) {
                const Ae = this.ctx, ye = this.current;
                let _e = ye.x, we = ye.y, ve, Se;
                const Re = (0, p.getCurrentTransform)(Ae), $e = Re[0] === 0 && Re[3] === 0 || Re[1] === 0 && Re[2] === 0, Pe = $e ? be.slice(0) : null;
                for (let Te = 0, Ie = 0, jt = xe.length; Te < jt; Te++) switch (xe[Te] | 0) {
                  case f.OPS.rectangle:
                    _e = ie[Ie++], we = ie[Ie++];
                    const ut = ie[Ie++], it = ie[Ie++], Je = _e + ut, $t = we + it;
                    Ae.moveTo(_e, we), ut === 0 || it === 0 ? Ae.lineTo(Je, $t) : (Ae.lineTo(Je, we), Ae.lineTo(Je, $t), Ae.lineTo(_e, $t)), $e || ye.updateRectMinMax(Re, [
                      _e,
                      we,
                      Je,
                      $t
                    ]), Ae.closePath();
                    break;
                  case f.OPS.moveTo:
                    _e = ie[Ie++], we = ie[Ie++], Ae.moveTo(_e, we), $e || ye.updatePathMinMax(Re, _e, we);
                    break;
                  case f.OPS.lineTo:
                    _e = ie[Ie++], we = ie[Ie++], Ae.lineTo(_e, we), $e || ye.updatePathMinMax(Re, _e, we);
                    break;
                  case f.OPS.curveTo:
                    ve = _e, Se = we, _e = ie[Ie + 4], we = ie[Ie + 5], Ae.bezierCurveTo(ie[Ie], ie[Ie + 1], ie[Ie + 2], ie[Ie + 3], _e, we), ye.updateCurvePathMinMax(Re, ve, Se, ie[Ie], ie[Ie + 1], ie[Ie + 2], ie[Ie + 3], _e, we, Pe), Ie += 6;
                    break;
                  case f.OPS.curveTo2:
                    ve = _e, Se = we, Ae.bezierCurveTo(_e, we, ie[Ie], ie[Ie + 1], ie[Ie + 2], ie[Ie + 3]), ye.updateCurvePathMinMax(Re, ve, Se, _e, we, ie[Ie], ie[Ie + 1], ie[Ie + 2], ie[Ie + 3], Pe), _e = ie[Ie + 2], we = ie[Ie + 3], Ie += 4;
                    break;
                  case f.OPS.curveTo3:
                    ve = _e, Se = we, _e = ie[Ie + 2], we = ie[Ie + 3], Ae.bezierCurveTo(ie[Ie], ie[Ie + 1], _e, we, _e, we), ye.updateCurvePathMinMax(Re, ve, Se, ie[Ie], ie[Ie + 1], _e, we, _e, we, Pe), Ie += 4;
                    break;
                  case f.OPS.closePath:
                    Ae.closePath();
                    break;
                }
                $e && ye.updateScalingPathMinMax(Re, Pe), ye.setCurrentPoint(_e, we);
              }
              closePath() {
                this.ctx.closePath();
              }
              stroke(xe = true) {
                const ie = this.ctx, be = this.current.strokeColor;
                ie.globalAlpha = this.current.strokeAlpha, this.contentVisible && (typeof be == "object" && (be == null ? void 0 : be.getPattern) ? (ie.save(), ie.strokeStyle = be.getPattern(ie, this, (0, p.getCurrentTransformInverse)(ie), m.PathType.STROKE), this.rescaleAndStroke(false), ie.restore()) : this.rescaleAndStroke(true)), xe && this.consumePath(this.current.getClippedPathBoundingBox()), ie.globalAlpha = this.current.fillAlpha;
              }
              closeStroke() {
                this.closePath(), this.stroke();
              }
              fill(xe = true) {
                const ie = this.ctx, be = this.current.fillColor, Ae = this.current.patternFill;
                let ye = false;
                Ae && (ie.save(), ie.fillStyle = be.getPattern(ie, this, (0, p.getCurrentTransformInverse)(ie), m.PathType.FILL), ye = true);
                const _e = this.current.getClippedPathBoundingBox();
                this.contentVisible && _e !== null && (this.pendingEOFill ? (ie.fill("evenodd"), this.pendingEOFill = false) : ie.fill()), ye && ie.restore(), xe && this.consumePath(_e);
              }
              eoFill() {
                this.pendingEOFill = true, this.fill();
              }
              fillStroke() {
                this.fill(false), this.stroke(false), this.consumePath();
              }
              eoFillStroke() {
                this.pendingEOFill = true, this.fillStroke();
              }
              closeFillStroke() {
                this.closePath(), this.fillStroke();
              }
              closeEOFillStroke() {
                this.pendingEOFill = true, this.closePath(), this.fillStroke();
              }
              endPath() {
                this.consumePath();
              }
              clip() {
                this.pendingClip = me;
              }
              eoClip() {
                this.pendingClip = se;
              }
              beginText() {
                this.current.textMatrix = f.IDENTITY_MATRIX, this.current.textMatrixScale = 1, this.current.x = this.current.lineX = 0, this.current.y = this.current.lineY = 0;
              }
              endText() {
                const xe = this.pendingTextPaths, ie = this.ctx;
                if (xe === void 0) {
                  ie.beginPath();
                  return;
                }
                ie.save(), ie.beginPath();
                for (const be of xe) ie.setTransform(...be.transform), ie.translate(be.x, be.y), be.addToPath(ie, be.fontSize);
                ie.restore(), ie.clip(), ie.beginPath(), delete this.pendingTextPaths;
              }
              setCharSpacing(xe) {
                this.current.charSpacing = xe;
              }
              setWordSpacing(xe) {
                this.current.wordSpacing = xe;
              }
              setHScale(xe) {
                this.current.textHScale = xe / 100;
              }
              setLeading(xe) {
                this.current.leading = -xe;
              }
              setFont(xe, ie) {
                var _a;
                const be = this.commonObjs.get(xe), Ae = this.current;
                if (!be) throw new Error(`Can't find font for ${xe}`);
                if (Ae.fontMatrix = be.fontMatrix || f.FONT_IDENTITY_MATRIX, (Ae.fontMatrix[0] === 0 || Ae.fontMatrix[3] === 0) && (0, f.warn)("Invalid font matrix for font " + xe), ie < 0 ? (ie = -ie, Ae.fontDirection = -1) : Ae.fontDirection = 1, this.current.font = be, this.current.fontSize = ie, be.isType3Font) return;
                const ye = be.loadedName || "sans-serif", _e = ((_a = be.systemFontInfo) == null ? void 0 : _a.css) || `"${ye}", ${be.fallbackName}`;
                let we = "normal";
                be.black ? we = "900" : be.bold && (we = "bold");
                const ve = be.italic ? "italic" : "normal";
                let Se = ie;
                ie < g ? Se = g : ie > v && (Se = v), this.current.fontSizeScale = ie / Se, this.ctx.font = `${ve} ${we} ${Se}px ${_e}`;
              }
              setTextRenderingMode(xe) {
                this.current.textRenderingMode = xe;
              }
              setTextRise(xe) {
                this.current.textRise = xe;
              }
              moveText(xe, ie) {
                this.current.x = this.current.lineX += xe, this.current.y = this.current.lineY += ie;
              }
              setLeadingMoveText(xe, ie) {
                this.setLeading(-ie), this.moveText(xe, ie);
              }
              setTextMatrix(xe, ie, be, Ae, ye, _e) {
                this.current.textMatrix = [
                  xe,
                  ie,
                  be,
                  Ae,
                  ye,
                  _e
                ], this.current.textMatrixScale = Math.hypot(xe, ie), this.current.x = this.current.lineX = 0, this.current.y = this.current.lineY = 0;
              }
              nextLine() {
                this.moveText(0, this.current.leading);
              }
              paintChar(xe, ie, be, Ae) {
                const ye = this.ctx, _e = this.current, we = _e.font, ve = _e.textRenderingMode, Se = _e.fontSize / _e.fontSizeScale, Re = ve & f.TextRenderingMode.FILL_STROKE_MASK, $e = !!(ve & f.TextRenderingMode.ADD_TO_PATH_FLAG), Pe = _e.patternFill && !we.missingFile;
                let Te;
                (we.disableFontFace || $e || Pe) && (Te = we.getPathGenerator(this.commonObjs, xe)), we.disableFontFace || Pe ? (ye.save(), ye.translate(ie, be), ye.beginPath(), Te(ye, Se), Ae && ye.setTransform(...Ae), (Re === f.TextRenderingMode.FILL || Re === f.TextRenderingMode.FILL_STROKE) && ye.fill(), (Re === f.TextRenderingMode.STROKE || Re === f.TextRenderingMode.FILL_STROKE) && ye.stroke(), ye.restore()) : ((Re === f.TextRenderingMode.FILL || Re === f.TextRenderingMode.FILL_STROKE) && ye.fillText(xe, ie, be), (Re === f.TextRenderingMode.STROKE || Re === f.TextRenderingMode.FILL_STROKE) && ye.strokeText(xe, ie, be)), $e && (this.pendingTextPaths || (this.pendingTextPaths = [])).push({
                  transform: (0, p.getCurrentTransform)(ye),
                  x: ie,
                  y: be,
                  fontSize: Se,
                  addToPath: Te
                });
              }
              get isFontSubpixelAAEnabled() {
                const { context: xe } = this.cachedCanvases.getCanvas("isFontSubpixelAAEnabled", 10, 10);
                xe.scale(1.5, 1), xe.fillText("I", 0, 10);
                const ie = xe.getImageData(0, 0, 10, 10).data;
                let be = false;
                for (let Ae = 3; Ae < ie.length; Ae += 4) if (ie[Ae] > 0 && ie[Ae] < 255) {
                  be = true;
                  break;
                }
                return (0, f.shadow)(this, "isFontSubpixelAAEnabled", be);
              }
              showText(xe) {
                const ie = this.current, be = ie.font;
                if (be.isType3Font) return this.showType3Text(xe);
                const Ae = ie.fontSize;
                if (Ae === 0) return;
                const ye = this.ctx, _e = ie.fontSizeScale, we = ie.charSpacing, ve = ie.wordSpacing, Se = ie.fontDirection, Re = ie.textHScale * Se, $e = xe.length, Pe = be.vertical, Te = Pe ? 1 : -1, Ie = be.defaultVMetrics, jt = Ae * ie.fontMatrix[0], ut = ie.textRenderingMode === f.TextRenderingMode.FILL && !be.disableFontFace && !ie.patternFill;
                ye.save(), ye.transform(...ie.textMatrix), ye.translate(ie.x, ie.y + ie.textRise), Se > 0 ? ye.scale(Re, -1) : ye.scale(Re, 1);
                let it;
                if (ie.patternFill) {
                  ye.save();
                  const Cr = ie.fillColor.getPattern(ye, this, (0, p.getCurrentTransformInverse)(ye), m.PathType.FILL);
                  it = (0, p.getCurrentTransform)(ye), ye.restore(), ye.fillStyle = Cr;
                }
                let Je = ie.lineWidth;
                const $t = ie.textMatrixScale;
                if ($t === 0 || Je === 0) {
                  const Cr = ie.textRenderingMode & f.TextRenderingMode.FILL_STROKE_MASK;
                  (Cr === f.TextRenderingMode.STROKE || Cr === f.TextRenderingMode.FILL_STROKE) && (Je = this.getSinglePixelWidth());
                } else Je /= $t;
                if (_e !== 1 && (ye.scale(_e, _e), Je /= _e), ye.lineWidth = Je, be.isInvalidPDFjsFont) {
                  const Cr = [];
                  let Ht = 0;
                  for (const wr of xe) Cr.push(wr.unicode), Ht += wr.width;
                  ye.fillText(Cr.join(""), 0, 0), ie.x += Ht * jt * Re, ye.restore(), this.compose();
                  return;
                }
                let kt = 0, sr;
                for (sr = 0; sr < $e; ++sr) {
                  const Cr = xe[sr];
                  if (typeof Cr == "number") {
                    kt += Te * Cr * Ae / 1e3;
                    continue;
                  }
                  let Ht = false;
                  const wr = (Cr.isSpace ? ve : 0) + we, cr = Cr.fontChar, _r = Cr.accent;
                  let lr, dr, mn = Cr.width;
                  if (Pe) {
                    const Nr = Cr.vmetric || Ie, Wr = -(Cr.vmetric ? Nr[1] : mn * 0.5) * jt, Pr = Nr[2] * jt;
                    mn = Nr ? -Nr[0] : mn, lr = Wr / _e, dr = (kt + Pr) / _e;
                  } else lr = kt / _e, dr = 0;
                  if (be.remeasure && mn > 0) {
                    const Nr = ye.measureText(cr).width * 1e3 / Ae * _e;
                    if (mn < Nr && this.isFontSubpixelAAEnabled) {
                      const Wr = mn / Nr;
                      Ht = true, ye.save(), ye.scale(Wr, 1), lr /= Wr;
                    } else mn !== Nr && (lr += (mn - Nr) / 2e3 * Ae / _e);
                  }
                  if (this.contentVisible && (Cr.isInFont || be.missingFile)) {
                    if (ut && !_r) ye.fillText(cr, lr, dr);
                    else if (this.paintChar(cr, lr, dr, it), _r) {
                      const Nr = lr + Ae * _r.offset.x / _e, Wr = dr - Ae * _r.offset.y / _e;
                      this.paintChar(_r.fontChar, Nr, Wr, it);
                    }
                  }
                  const Rr = Pe ? mn * jt - wr * Se : mn * jt + wr * Se;
                  kt += Rr, Ht && ye.restore();
                }
                Pe ? ie.y -= kt : ie.x += kt * Re, ye.restore(), this.compose();
              }
              showType3Text(xe) {
                const ie = this.ctx, be = this.current, Ae = be.font, ye = be.fontSize, _e = be.fontDirection, we = Ae.vertical ? 1 : -1, ve = be.charSpacing, Se = be.wordSpacing, Re = be.textHScale * _e, $e = be.fontMatrix || f.FONT_IDENTITY_MATRIX, Pe = xe.length, Te = be.textRenderingMode === f.TextRenderingMode.INVISIBLE;
                let Ie, jt, ut, it;
                if (!(Te || ye === 0)) {
                  for (this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null, ie.save(), ie.transform(...be.textMatrix), ie.translate(be.x, be.y), ie.scale(Re, _e), Ie = 0; Ie < Pe; ++Ie) {
                    if (jt = xe[Ie], typeof jt == "number") {
                      it = we * jt * ye / 1e3, this.ctx.translate(it, 0), be.x += it * Re;
                      continue;
                    }
                    const Je = (jt.isSpace ? Se : 0) + ve, $t = Ae.charProcOperatorList[jt.operatorListId];
                    if (!$t) {
                      (0, f.warn)(`Type3 character "${jt.operatorListId}" is not available.`);
                      continue;
                    }
                    this.contentVisible && (this.processingType3 = jt, this.save(), ie.scale(ye, ye), ie.transform(...$e), this.executeOperatorList($t), this.restore()), ut = f.Util.applyTransform([
                      jt.width,
                      0
                    ], $e)[0] * ye + Je, ie.translate(ut, 0), be.x += ut * Re;
                  }
                  ie.restore(), this.processingType3 = null;
                }
              }
              setCharWidth(xe, ie) {
              }
              setCharWidthAndBounds(xe, ie, be, Ae, ye, _e) {
                this.ctx.rect(be, Ae, ye - be, _e - Ae), this.ctx.clip(), this.endPath();
              }
              getColorN_Pattern(xe) {
                let ie;
                if (xe[0] === "TilingPattern") {
                  const be = xe[1], Ae = this.baseTransform || (0, p.getCurrentTransform)(this.ctx), ye = {
                    createCanvasGraphics: (_e) => new _oe(_e, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
                      optionalContentConfig: this.optionalContentConfig,
                      markedContentStack: this.markedContentStack
                    })
                  };
                  ie = new m.TilingPattern(xe, be, this.ctx, ye, Ae);
                } else ie = this._getPattern(xe[1], xe[2]);
                return ie;
              }
              setStrokeColorN() {
                this.current.strokeColor = this.getColorN_Pattern(arguments);
              }
              setFillColorN() {
                this.current.fillColor = this.getColorN_Pattern(arguments), this.current.patternFill = true;
              }
              setStrokeRGBColor(xe, ie, be) {
                const Ae = f.Util.makeHexColor(xe, ie, be);
                this.ctx.strokeStyle = Ae, this.current.strokeColor = Ae;
              }
              setFillRGBColor(xe, ie, be) {
                const Ae = f.Util.makeHexColor(xe, ie, be);
                this.ctx.fillStyle = Ae, this.current.fillColor = Ae, this.current.patternFill = false;
              }
              _getPattern(xe, ie = null) {
                let be;
                return this.cachedPatterns.has(xe) ? be = this.cachedPatterns.get(xe) : (be = (0, m.getShadingPattern)(this.getObject(xe)), this.cachedPatterns.set(xe, be)), ie && (be.matrix = ie), be;
              }
              shadingFill(xe) {
                if (!this.contentVisible) return;
                const ie = this.ctx;
                this.save();
                const be = this._getPattern(xe);
                ie.fillStyle = be.getPattern(ie, this, (0, p.getCurrentTransformInverse)(ie), m.PathType.SHADING);
                const Ae = (0, p.getCurrentTransformInverse)(ie);
                if (Ae) {
                  const { width: ye, height: _e } = ie.canvas, [we, ve, Se, Re] = f.Util.getAxialAlignedBoundingBox([
                    0,
                    0,
                    ye,
                    _e
                  ], Ae);
                  this.ctx.fillRect(we, ve, Se - we, Re - ve);
                } else this.ctx.fillRect(-1e10, -1e10, 2e10, 2e10);
                this.compose(this.current.getClippedPathBoundingBox()), this.restore();
              }
              beginInlineImage() {
                (0, f.unreachable)("Should not call beginInlineImage");
              }
              beginImageData() {
                (0, f.unreachable)("Should not call beginImageData");
              }
              paintFormXObjectBegin(xe, ie) {
                if (this.contentVisible && (this.save(), this.baseTransformStack.push(this.baseTransform), Array.isArray(xe) && xe.length === 6 && this.transform(...xe), this.baseTransform = (0, p.getCurrentTransform)(this.ctx), ie)) {
                  const be = ie[2] - ie[0], Ae = ie[3] - ie[1];
                  this.ctx.rect(ie[0], ie[1], be, Ae), this.current.updateRectMinMax((0, p.getCurrentTransform)(this.ctx), ie), this.clip(), this.endPath();
                }
              }
              paintFormXObjectEnd() {
                this.contentVisible && (this.restore(), this.baseTransform = this.baseTransformStack.pop());
              }
              beginGroup(xe) {
                if (!this.contentVisible) return;
                this.save(), this.inSMaskMode && (this.endSMaskMode(), this.current.activeSMask = null);
                const ie = this.ctx;
                xe.isolated || (0, f.info)("TODO: Support non-isolated groups."), xe.knockout && (0, f.warn)("Knockout groups not supported.");
                const be = (0, p.getCurrentTransform)(ie);
                if (xe.matrix && ie.transform(...xe.matrix), !xe.bbox) throw new Error("Bounding box is required.");
                let Ae = f.Util.getAxialAlignedBoundingBox(xe.bbox, (0, p.getCurrentTransform)(ie));
                const ye = [
                  0,
                  0,
                  ie.canvas.width,
                  ie.canvas.height
                ];
                Ae = f.Util.intersect(Ae, ye) || [
                  0,
                  0,
                  0,
                  0
                ];
                const _e = Math.floor(Ae[0]), we = Math.floor(Ae[1]);
                let ve = Math.max(Math.ceil(Ae[2]) - _e, 1), Se = Math.max(Math.ceil(Ae[3]) - we, 1), Re = 1, $e = 1;
                ve > A && (Re = ve / A, ve = A), Se > A && ($e = Se / A, Se = A), this.current.startNewPathAndClipBox([
                  0,
                  0,
                  ve,
                  Se
                ]);
                let Pe = "groupAt" + this.groupLevel;
                xe.smask && (Pe += "_smask_" + this.smaskCounter++ % 2);
                const Te = this.cachedCanvases.getCanvas(Pe, ve, Se), Ie = Te.context;
                Ie.scale(1 / Re, 1 / $e), Ie.translate(-_e, -we), Ie.transform(...be), xe.smask ? this.smaskStack.push({
                  canvas: Te.canvas,
                  context: Ie,
                  offsetX: _e,
                  offsetY: we,
                  scaleX: Re,
                  scaleY: $e,
                  subtype: xe.smask.subtype,
                  backdrop: xe.smask.backdrop,
                  transferMap: xe.smask.transferMap || null,
                  startTransformInverse: null
                }) : (ie.setTransform(1, 0, 0, 1, 0, 0), ie.translate(_e, we), ie.scale(Re, $e), ie.save()), O(ie, Ie), this.ctx = Ie, this.setGState([
                  [
                    "BM",
                    "source-over"
                  ],
                  [
                    "ca",
                    1
                  ],
                  [
                    "CA",
                    1
                  ]
                ]), this.groupStack.push(ie), this.groupLevel++;
              }
              endGroup(xe) {
                if (!this.contentVisible) return;
                this.groupLevel--;
                const ie = this.ctx, be = this.groupStack.pop();
                if (this.ctx = be, this.ctx.imageSmoothingEnabled = false, xe.smask) this.tempSMask = this.smaskStack.pop(), this.restore();
                else {
                  this.ctx.restore();
                  const Ae = (0, p.getCurrentTransform)(this.ctx);
                  this.restore(), this.ctx.save(), this.ctx.setTransform(...Ae);
                  const ye = f.Util.getAxialAlignedBoundingBox([
                    0,
                    0,
                    ie.canvas.width,
                    ie.canvas.height
                  ], Ae);
                  this.ctx.drawImage(ie.canvas, 0, 0), this.ctx.restore(), this.compose(ye);
                }
              }
              beginAnnotation(xe, ie, be, Ae, ye) {
                if (__privateMethod(this, _oe_instances, e_fn).call(this), q(this.ctx), this.ctx.save(), this.save(), this.baseTransform && this.ctx.setTransform(...this.baseTransform), Array.isArray(ie) && ie.length === 4) {
                  const _e = ie[2] - ie[0], we = ie[3] - ie[1];
                  if (ye && this.annotationCanvasMap) {
                    be = be.slice(), be[4] -= ie[0], be[5] -= ie[1], ie = ie.slice(), ie[0] = ie[1] = 0, ie[2] = _e, ie[3] = we;
                    const [ve, Se] = f.Util.singularValueDecompose2dScale((0, p.getCurrentTransform)(this.ctx)), { viewportScale: Re } = this, $e = Math.ceil(_e * this.outputScaleX * Re), Pe = Math.ceil(we * this.outputScaleY * Re);
                    this.annotationCanvas = this.canvasFactory.create($e, Pe);
                    const { canvas: Te, context: Ie } = this.annotationCanvas;
                    this.annotationCanvasMap.set(xe, Te), this.annotationCanvas.savedCtx = this.ctx, this.ctx = Ie, this.ctx.save(), this.ctx.setTransform(ve, 0, 0, -Se, 0, we * Se), q(this.ctx);
                  } else q(this.ctx), this.ctx.rect(ie[0], ie[1], _e, we), this.ctx.clip(), this.endPath();
                }
                this.current = new M(this.ctx.canvas.width, this.ctx.canvas.height), this.transform(...be), this.transform(...Ae);
              }
              endAnnotation() {
                this.annotationCanvas && (this.ctx.restore(), __privateMethod(this, _oe_instances, t_fn).call(this), this.ctx = this.annotationCanvas.savedCtx, delete this.annotationCanvas.savedCtx, delete this.annotationCanvas);
              }
              paintImageMaskXObject(xe) {
                if (!this.contentVisible) return;
                const ie = xe.count;
                xe = this.getObject(xe.data, xe), xe.count = ie;
                const be = this.ctx, Ae = this.processingType3;
                if (Ae && (Ae.compiled === void 0 && (Ae.compiled = R(xe)), Ae.compiled)) {
                  Ae.compiled(be);
                  return;
                }
                const ye = this._createMaskCanvas(xe), _e = ye.canvas;
                be.save(), be.setTransform(1, 0, 0, 1, 0, 0), be.drawImage(_e, ye.offsetX, ye.offsetY), be.restore(), this.compose();
              }
              paintImageMaskXObjectRepeat(xe, ie, be = 0, Ae = 0, ye, _e) {
                if (!this.contentVisible) return;
                xe = this.getObject(xe.data, xe);
                const we = this.ctx;
                we.save();
                const ve = (0, p.getCurrentTransform)(we);
                we.transform(ie, be, Ae, ye, 0, 0);
                const Se = this._createMaskCanvas(xe);
                we.setTransform(1, 0, 0, 1, Se.offsetX - ve[4], Se.offsetY - ve[5]);
                for (let Re = 0, $e = _e.length; Re < $e; Re += 2) {
                  const Pe = f.Util.transform(ve, [
                    ie,
                    be,
                    Ae,
                    ye,
                    _e[Re],
                    _e[Re + 1]
                  ]), [Te, Ie] = f.Util.applyTransform([
                    0,
                    0
                  ], Pe);
                  we.drawImage(Se.canvas, Te, Ie);
                }
                we.restore(), this.compose();
              }
              paintImageMaskXObjectGroup(xe) {
                if (!this.contentVisible) return;
                const ie = this.ctx, be = this.current.fillColor, Ae = this.current.patternFill;
                for (const ye of xe) {
                  const { data: _e, width: we, height: ve, transform: Se } = ye, Re = this.cachedCanvases.getCanvas("maskCanvas", we, ve), $e = Re.context;
                  $e.save();
                  const Pe = this.getObject(_e, ye);
                  D($e, Pe), $e.globalCompositeOperation = "source-in", $e.fillStyle = Ae ? be.getPattern($e, this, (0, p.getCurrentTransformInverse)(ie), m.PathType.FILL) : be, $e.fillRect(0, 0, we, ve), $e.restore(), ie.save(), ie.transform(...Se), ie.scale(1, -1), _(ie, Re.canvas, 0, 0, we, ve, 0, -1, 1, 1), ie.restore();
                }
                this.compose();
              }
              paintImageXObject(xe) {
                if (!this.contentVisible) return;
                const ie = this.getObject(xe);
                if (!ie) {
                  (0, f.warn)("Dependent image isn't ready yet");
                  return;
                }
                this.paintInlineImageXObject(ie);
              }
              paintImageXObjectRepeat(xe, ie, be, Ae) {
                if (!this.contentVisible) return;
                const ye = this.getObject(xe);
                if (!ye) {
                  (0, f.warn)("Dependent image isn't ready yet");
                  return;
                }
                const _e = ye.width, we = ye.height, ve = [];
                for (let Se = 0, Re = Ae.length; Se < Re; Se += 2) ve.push({
                  transform: [
                    ie,
                    0,
                    0,
                    be,
                    Ae[Se],
                    Ae[Se + 1]
                  ],
                  x: 0,
                  y: 0,
                  w: _e,
                  h: we
                });
                this.paintInlineImageXObjectGroup(ye, ve);
              }
              applyTransferMapsToCanvas(xe) {
                return this.current.transferMaps !== "none" && (xe.filter = this.current.transferMaps, xe.drawImage(xe.canvas, 0, 0), xe.filter = "none"), xe.canvas;
              }
              applyTransferMapsToBitmap(xe) {
                if (this.current.transferMaps === "none") return xe.bitmap;
                const { bitmap: ie, width: be, height: Ae } = xe, ye = this.cachedCanvases.getCanvas("inlineImage", be, Ae), _e = ye.context;
                return _e.filter = this.current.transferMaps, _e.drawImage(ie, 0, 0), _e.filter = "none", ye.canvas;
              }
              paintInlineImageXObject(xe) {
                if (!this.contentVisible) return;
                const ie = xe.width, be = xe.height, Ae = this.ctx;
                if (this.save(), !f.isNodeJS) {
                  const { filter: we } = Ae;
                  we !== "none" && we !== "" && (Ae.filter = "none");
                }
                Ae.scale(1 / ie, -1 / be);
                let ye;
                if (xe.bitmap) ye = this.applyTransferMapsToBitmap(xe);
                else if (typeof HTMLElement == "function" && xe instanceof HTMLElement || !xe.data) ye = xe;
                else {
                  const ve = this.cachedCanvases.getCanvas("inlineImage", ie, be).context;
                  T(ve, xe), ye = this.applyTransferMapsToCanvas(ve);
                }
                const _e = this._scaleImage(ye, (0, p.getCurrentTransformInverse)(Ae));
                Ae.imageSmoothingEnabled = fe((0, p.getCurrentTransform)(Ae), xe.interpolate), _(Ae, _e.img, 0, 0, _e.paintWidth, _e.paintHeight, 0, -be, ie, be), this.compose(), this.restore();
              }
              paintInlineImageXObjectGroup(xe, ie) {
                if (!this.contentVisible) return;
                const be = this.ctx;
                let Ae;
                if (xe.bitmap) Ae = xe.bitmap;
                else {
                  const ye = xe.width, _e = xe.height, ve = this.cachedCanvases.getCanvas("inlineImage", ye, _e).context;
                  T(ve, xe), Ae = this.applyTransferMapsToCanvas(ve);
                }
                for (const ye of ie) be.save(), be.transform(...ye.transform), be.scale(1, -1), _(be, Ae, ye.x, ye.y, ye.w, ye.h, 0, -1, 1, 1), be.restore();
                this.compose();
              }
              paintSolidColorImageMask() {
                this.contentVisible && (this.ctx.fillRect(0, 0, 1, 1), this.compose());
              }
              markPoint(xe) {
              }
              markPointProps(xe, ie) {
              }
              beginMarkedContent(xe) {
                this.markedContentStack.push({
                  visible: true
                });
              }
              beginMarkedContentProps(xe, ie) {
                xe === "OC" ? this.markedContentStack.push({
                  visible: this.optionalContentConfig.isVisible(ie)
                }) : this.markedContentStack.push({
                  visible: true
                }), this.contentVisible = this.isContentVisible();
              }
              endMarkedContent() {
                this.markedContentStack.pop(), this.contentVisible = this.isContentVisible();
              }
              beginCompat() {
              }
              endCompat() {
              }
              consumePath(xe) {
                const ie = this.current.isEmptyClip();
                this.pendingClip && this.current.updateClipFromPath(), this.pendingClip || this.compose(xe);
                const be = this.ctx;
                this.pendingClip && (ie || (this.pendingClip === se ? be.clip("evenodd") : be.clip()), this.pendingClip = null), this.current.startNewPathAndClipBox(this.current.clipBox), be.beginPath();
              }
              getSinglePixelWidth() {
                if (!this._cachedGetSinglePixelWidth) {
                  const xe = (0, p.getCurrentTransform)(this.ctx);
                  if (xe[1] === 0 && xe[2] === 0) this._cachedGetSinglePixelWidth = 1 / Math.min(Math.abs(xe[0]), Math.abs(xe[3]));
                  else {
                    const ie = Math.abs(xe[0] * xe[3] - xe[2] * xe[1]), be = Math.hypot(xe[0], xe[2]), Ae = Math.hypot(xe[1], xe[3]);
                    this._cachedGetSinglePixelWidth = Math.max(be, Ae) / ie;
                  }
                }
                return this._cachedGetSinglePixelWidth;
              }
              getScaleForStroking() {
                if (this._cachedScaleForStroking[0] === -1) {
                  const { lineWidth: xe } = this.current, { a: ie, b: be, c: Ae, d: ye } = this.ctx.getTransform();
                  let _e, we;
                  if (be === 0 && Ae === 0) {
                    const ve = Math.abs(ie), Se = Math.abs(ye);
                    if (ve === Se) if (xe === 0) _e = we = 1 / ve;
                    else {
                      const Re = ve * xe;
                      _e = we = Re < 1 ? 1 / Re : 1;
                    }
                    else if (xe === 0) _e = 1 / ve, we = 1 / Se;
                    else {
                      const Re = ve * xe, $e = Se * xe;
                      _e = Re < 1 ? 1 / Re : 1, we = $e < 1 ? 1 / $e : 1;
                    }
                  } else {
                    const ve = Math.abs(ie * ye - be * Ae), Se = Math.hypot(ie, be), Re = Math.hypot(Ae, ye);
                    if (xe === 0) _e = Re / ve, we = Se / ve;
                    else {
                      const $e = xe * ve;
                      _e = Re > $e ? Re / $e : 1, we = Se > $e ? Se / $e : 1;
                    }
                  }
                  this._cachedScaleForStroking[0] = _e, this._cachedScaleForStroking[1] = we;
                }
                return this._cachedScaleForStroking;
              }
              rescaleAndStroke(xe) {
                const { ctx: ie } = this, { lineWidth: be } = this.current, [Ae, ye] = this.getScaleForStroking();
                if (ie.lineWidth = be || 1, Ae === 1 && ye === 1) {
                  ie.stroke();
                  return;
                }
                const _e = ie.getLineDash();
                if (xe && ie.save(), ie.scale(Ae, ye), _e.length > 0) {
                  const we = Math.max(Ae, ye);
                  ie.setLineDash(_e.map((ve) => ve / we)), ie.lineDashOffset /= we;
                }
                ie.stroke(), xe && ie.restore();
              }
              isContentVisible() {
                for (let xe = this.markedContentStack.length - 1; xe >= 0; xe--) if (!this.markedContentStack[xe].visible) return false;
                return true;
              }
            };
            _oe_instances = new WeakSet();
            e_fn = function() {
              for (; this.stateStack.length || this.inSMaskMode; ) this.restore();
              this.ctx.restore(), this.transparentCanvas && (this.ctx = this.compositeCtx, this.ctx.save(), this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.drawImage(this.transparentCanvas, 0, 0), this.ctx.restore(), this.transparentCanvas = null);
            };
            t_fn = function() {
              if (this.pageColors) {
                const xe = this.filterFactory.addHCMFilter(this.pageColors.foreground, this.pageColors.background);
                if (xe !== "none") {
                  const ie = this.ctx.filter;
                  this.ctx.filter = xe, this.ctx.drawImage(this.ctx.canvas, 0, 0), this.ctx.filter = ie;
                }
              }
            };
            let oe = _oe;
            u.CanvasGraphics = oe;
            for (const pe in f.OPS) oe.prototype[pe] !== void 0 && (oe.prototype[f.OPS[pe]] = oe.prototype[pe]);
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.TilingPattern = u.PathType = void 0, u.getShadingPattern = w;
            var f = d(1), p = d(6);
            const m = {
              FILL: "Fill",
              STROKE: "Stroke",
              SHADING: "Shading"
            };
            u.PathType = m;
            function h(_, R) {
              if (!R) return;
              const M = R[2] - R[0], T = R[3] - R[1], D = new Path2D();
              D.rect(R[0], R[1], M, T), _.clip(D);
            }
            class g {
              constructor() {
                this.constructor === g && (0, f.unreachable)("Cannot initialize BaseShadingPattern.");
              }
              getPattern() {
                (0, f.unreachable)("Abstract method `getPattern` called.");
              }
            }
            class v extends g {
              constructor(R) {
                super(), this._type = R[1], this._bbox = R[2], this._colorStops = R[3], this._p0 = R[4], this._p1 = R[5], this._r0 = R[6], this._r1 = R[7], this.matrix = null;
              }
              _createGradient(R) {
                let M;
                this._type === "axial" ? M = R.createLinearGradient(this._p0[0], this._p0[1], this._p1[0], this._p1[1]) : this._type === "radial" && (M = R.createRadialGradient(this._p0[0], this._p0[1], this._r0, this._p1[0], this._p1[1], this._r1));
                for (const T of this._colorStops) M.addColorStop(T[0], T[1]);
                return M;
              }
              getPattern(R, M, T, D) {
                let O;
                if (D === m.STROKE || D === m.FILL) {
                  const q = M.current.getClippedPathBoundingBox(D, (0, p.getCurrentTransform)(R)) || [
                    0,
                    0,
                    0,
                    0
                  ], Y = Math.ceil(q[2] - q[0]) || 1, te = Math.ceil(q[3] - q[1]) || 1, ne = M.cachedCanvases.getCanvas("pattern", Y, te, true), le = ne.context;
                  le.clearRect(0, 0, le.canvas.width, le.canvas.height), le.beginPath(), le.rect(0, 0, le.canvas.width, le.canvas.height), le.translate(-q[0], -q[1]), T = f.Util.transform(T, [
                    1,
                    0,
                    0,
                    1,
                    q[0],
                    q[1]
                  ]), le.transform(...M.baseTransform), this.matrix && le.transform(...this.matrix), h(le, this._bbox), le.fillStyle = this._createGradient(le), le.fill(), O = R.createPattern(ne.canvas, "no-repeat");
                  const ce = new DOMMatrix(T);
                  O.setTransform(ce);
                } else h(R, this._bbox), O = this._createGradient(R);
                return O;
              }
            }
            function A(_, R, M, T, D, O, q, Y) {
              const te = R.coords, ne = R.colors, le = _.data, ce = _.width * 4;
              let fe;
              te[M + 1] > te[T + 1] && (fe = M, M = T, T = fe, fe = O, O = q, q = fe), te[T + 1] > te[D + 1] && (fe = T, T = D, D = fe, fe = q, q = Y, Y = fe), te[M + 1] > te[T + 1] && (fe = M, M = T, T = fe, fe = O, O = q, q = fe);
              const ue = (te[M] + R.offsetX) * R.scaleX, ge = (te[M + 1] + R.offsetY) * R.scaleY, me = (te[T] + R.offsetX) * R.scaleX, se = (te[T + 1] + R.offsetY) * R.scaleY, oe = (te[D] + R.offsetX) * R.scaleX, pe = (te[D + 1] + R.offsetY) * R.scaleY;
              if (ge >= pe) return;
              const xe = ne[O], ie = ne[O + 1], be = ne[O + 2], Ae = ne[q], ye = ne[q + 1], _e = ne[q + 2], we = ne[Y], ve = ne[Y + 1], Se = ne[Y + 2], Re = Math.round(ge), $e = Math.round(pe);
              let Pe, Te, Ie, jt, ut, it, Je, $t;
              for (let kt = Re; kt <= $e; kt++) {
                if (kt < se) {
                  const cr = kt < ge ? 0 : (ge - kt) / (ge - se);
                  Pe = ue - (ue - me) * cr, Te = xe - (xe - Ae) * cr, Ie = ie - (ie - ye) * cr, jt = be - (be - _e) * cr;
                } else {
                  let cr;
                  kt > pe ? cr = 1 : se === pe ? cr = 0 : cr = (se - kt) / (se - pe), Pe = me - (me - oe) * cr, Te = Ae - (Ae - we) * cr, Ie = ye - (ye - ve) * cr, jt = _e - (_e - Se) * cr;
                }
                let sr;
                kt < ge ? sr = 0 : kt > pe ? sr = 1 : sr = (ge - kt) / (ge - pe), ut = ue - (ue - oe) * sr, it = xe - (xe - we) * sr, Je = ie - (ie - ve) * sr, $t = be - (be - Se) * sr;
                const Cr = Math.round(Math.min(Pe, ut)), Ht = Math.round(Math.max(Pe, ut));
                let wr = ce * kt + Cr * 4;
                for (let cr = Cr; cr <= Ht; cr++) sr = (Pe - cr) / (Pe - ut), sr < 0 ? sr = 0 : sr > 1 && (sr = 1), le[wr++] = Te - (Te - it) * sr | 0, le[wr++] = Ie - (Ie - Je) * sr | 0, le[wr++] = jt - (jt - $t) * sr | 0, le[wr++] = 255;
              }
            }
            function b(_, R, M) {
              const T = R.coords, D = R.colors;
              let O, q;
              switch (R.type) {
                case "lattice":
                  const Y = R.verticesPerRow, te = Math.floor(T.length / Y) - 1, ne = Y - 1;
                  for (O = 0; O < te; O++) {
                    let le = O * Y;
                    for (let ce = 0; ce < ne; ce++, le++) A(_, M, T[le], T[le + 1], T[le + Y], D[le], D[le + 1], D[le + Y]), A(_, M, T[le + Y + 1], T[le + 1], T[le + Y], D[le + Y + 1], D[le + 1], D[le + Y]);
                  }
                  break;
                case "triangles":
                  for (O = 0, q = T.length; O < q; O += 3) A(_, M, T[O], T[O + 1], T[O + 2], D[O], D[O + 1], D[O + 2]);
                  break;
                default:
                  throw new Error("illegal figure");
              }
            }
            class E extends g {
              constructor(R) {
                super(), this._coords = R[2], this._colors = R[3], this._figures = R[4], this._bounds = R[5], this._bbox = R[7], this._background = R[8], this.matrix = null;
              }
              _createMeshCanvas(R, M, T) {
                const Y = Math.floor(this._bounds[0]), te = Math.floor(this._bounds[1]), ne = Math.ceil(this._bounds[2]) - Y, le = Math.ceil(this._bounds[3]) - te, ce = Math.min(Math.ceil(Math.abs(ne * R[0] * 1.1)), 3e3), fe = Math.min(Math.ceil(Math.abs(le * R[1] * 1.1)), 3e3), ue = ne / ce, ge = le / fe, me = {
                  coords: this._coords,
                  colors: this._colors,
                  offsetX: -Y,
                  offsetY: -te,
                  scaleX: 1 / ue,
                  scaleY: 1 / ge
                }, se = ce + 4, oe = fe + 4, pe = T.getCanvas("mesh", se, oe, false), xe = pe.context, ie = xe.createImageData(ce, fe);
                if (M) {
                  const Ae = ie.data;
                  for (let ye = 0, _e = Ae.length; ye < _e; ye += 4) Ae[ye] = M[0], Ae[ye + 1] = M[1], Ae[ye + 2] = M[2], Ae[ye + 3] = 255;
                }
                for (const Ae of this._figures) b(ie, Ae, me);
                return xe.putImageData(ie, 2, 2), {
                  canvas: pe.canvas,
                  offsetX: Y - 2 * ue,
                  offsetY: te - 2 * ge,
                  scaleX: ue,
                  scaleY: ge
                };
              }
              getPattern(R, M, T, D) {
                h(R, this._bbox);
                let O;
                if (D === m.SHADING) O = f.Util.singularValueDecompose2dScale((0, p.getCurrentTransform)(R));
                else if (O = f.Util.singularValueDecompose2dScale(M.baseTransform), this.matrix) {
                  const Y = f.Util.singularValueDecompose2dScale(this.matrix);
                  O = [
                    O[0] * Y[0],
                    O[1] * Y[1]
                  ];
                }
                const q = this._createMeshCanvas(O, D === m.SHADING ? null : this._background, M.cachedCanvases);
                return D !== m.SHADING && (R.setTransform(...M.baseTransform), this.matrix && R.transform(...this.matrix)), R.translate(q.offsetX, q.offsetY), R.scale(q.scaleX, q.scaleY), R.createPattern(q.canvas, "no-repeat");
              }
            }
            class j extends g {
              getPattern() {
                return "hotpink";
              }
            }
            function w(_) {
              switch (_[0]) {
                case "RadialAxial":
                  return new v(_);
                case "Mesh":
                  return new E(_);
                case "Dummy":
                  return new j();
              }
              throw new Error(`Unknown IR type: ${_[0]}`);
            }
            const S = {
              COLORED: 1,
              UNCOLORED: 2
            };
            const _C = class _C {
              constructor(R, M, T, D, O) {
                this.operatorList = R[2], this.matrix = R[3] || [
                  1,
                  0,
                  0,
                  1,
                  0,
                  0
                ], this.bbox = R[4], this.xstep = R[5], this.ystep = R[6], this.paintType = R[7], this.tilingType = R[8], this.color = M, this.ctx = T, this.canvasGraphicsFactory = D, this.baseTransform = O;
              }
              createPatternCanvas(R) {
                const M = this.operatorList, T = this.bbox, D = this.xstep, O = this.ystep, q = this.paintType, Y = this.tilingType, te = this.color, ne = this.canvasGraphicsFactory;
                (0, f.info)("TilingType: " + Y);
                const le = T[0], ce = T[1], fe = T[2], ue = T[3], ge = f.Util.singularValueDecompose2dScale(this.matrix), me = f.Util.singularValueDecompose2dScale(this.baseTransform), se = [
                  ge[0] * me[0],
                  ge[1] * me[1]
                ], oe = this.getSizeAndScale(D, this.ctx.canvas.width, se[0]), pe = this.getSizeAndScale(O, this.ctx.canvas.height, se[1]), xe = R.cachedCanvases.getCanvas("pattern", oe.size, pe.size, true), ie = xe.context, be = ne.createCanvasGraphics(ie);
                be.groupLevel = R.groupLevel, this.setFillAndStrokeStyleToContext(be, q, te);
                let Ae = le, ye = ce, _e = fe, we = ue;
                return le < 0 && (Ae = 0, _e += Math.abs(le)), ce < 0 && (ye = 0, we += Math.abs(ce)), ie.translate(-(oe.scale * Ae), -(pe.scale * ye)), be.transform(oe.scale, 0, 0, pe.scale, 0, 0), ie.save(), this.clipBbox(be, Ae, ye, _e, we), be.baseTransform = (0, p.getCurrentTransform)(be.ctx), be.executeOperatorList(M), be.endDrawing(), {
                  canvas: xe.canvas,
                  scaleX: oe.scale,
                  scaleY: pe.scale,
                  offsetX: Ae,
                  offsetY: ye
                };
              }
              getSizeAndScale(R, M, T) {
                R = Math.abs(R);
                const D = Math.max(_C.MAX_PATTERN_SIZE, M);
                let O = Math.ceil(R * T);
                return O >= D ? O = D : T = O / R, {
                  scale: T,
                  size: O
                };
              }
              clipBbox(R, M, T, D, O) {
                const q = D - M, Y = O - T;
                R.ctx.rect(M, T, q, Y), R.current.updateRectMinMax((0, p.getCurrentTransform)(R.ctx), [
                  M,
                  T,
                  D,
                  O
                ]), R.clip(), R.endPath();
              }
              setFillAndStrokeStyleToContext(R, M, T) {
                const D = R.ctx, O = R.current;
                switch (M) {
                  case S.COLORED:
                    const q = this.ctx;
                    D.fillStyle = q.fillStyle, D.strokeStyle = q.strokeStyle, O.fillColor = q.fillStyle, O.strokeColor = q.strokeStyle;
                    break;
                  case S.UNCOLORED:
                    const Y = f.Util.makeHexColor(T[0], T[1], T[2]);
                    D.fillStyle = Y, D.strokeStyle = Y, O.fillColor = Y, O.strokeColor = Y;
                    break;
                  default:
                    throw new f.FormatError(`Unsupported paint type: ${M}`);
                }
              }
              getPattern(R, M, T, D) {
                let O = T;
                D !== m.SHADING && (O = f.Util.transform(O, M.baseTransform), this.matrix && (O = f.Util.transform(O, this.matrix)));
                const q = this.createPatternCanvas(M);
                let Y = new DOMMatrix(O);
                Y = Y.translate(q.offsetX, q.offsetY), Y = Y.scale(1 / q.scaleX, 1 / q.scaleY);
                const te = R.createPattern(q.canvas, "repeat");
                return te.setTransform(Y), te;
              }
            };
            __publicField(_C, "MAX_PATTERN_SIZE", 3e3);
            let C = _C;
            u.TilingPattern = C;
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.convertBlackAndWhiteToRGBA = m, u.convertToRGBA = p, u.grayToRGBA = g;
            var f = d(1);
            function p(v) {
              switch (v.kind) {
                case f.ImageKind.GRAYSCALE_1BPP:
                  return m(v);
                case f.ImageKind.RGB_24BPP:
                  return h(v);
              }
              return null;
            }
            function m({ src: v, srcPos: A = 0, dest: b, width: E, height: j, nonBlackColor: w = 4294967295, inverseDecode: S = false }) {
              const C = f.FeatureTest.isLittleEndian ? 4278190080 : 255, [_, R] = S ? [
                w,
                C
              ] : [
                C,
                w
              ], M = E >> 3, T = E & 7, D = v.length;
              b = new Uint32Array(b.buffer);
              let O = 0;
              for (let q = 0; q < j; q++) {
                for (const te = A + M; A < te; A++) {
                  const ne = A < D ? v[A] : 255;
                  b[O++] = ne & 128 ? R : _, b[O++] = ne & 64 ? R : _, b[O++] = ne & 32 ? R : _, b[O++] = ne & 16 ? R : _, b[O++] = ne & 8 ? R : _, b[O++] = ne & 4 ? R : _, b[O++] = ne & 2 ? R : _, b[O++] = ne & 1 ? R : _;
                }
                if (T === 0) continue;
                const Y = A < D ? v[A++] : 255;
                for (let te = 0; te < T; te++) b[O++] = Y & 1 << 7 - te ? R : _;
              }
              return {
                srcPos: A,
                destPos: O
              };
            }
            function h({ src: v, srcPos: A = 0, dest: b, destPos: E = 0, width: j, height: w }) {
              let S = 0;
              const C = v.length >> 2, _ = new Uint32Array(v.buffer, A, C);
              if (f.FeatureTest.isLittleEndian) {
                for (; S < C - 2; S += 3, E += 4) {
                  const R = _[S], M = _[S + 1], T = _[S + 2];
                  b[E] = R | 4278190080, b[E + 1] = R >>> 24 | M << 8 | 4278190080, b[E + 2] = M >>> 16 | T << 16 | 4278190080, b[E + 3] = T >>> 8 | 4278190080;
                }
                for (let R = S * 4, M = v.length; R < M; R += 3) b[E++] = v[R] | v[R + 1] << 8 | v[R + 2] << 16 | 4278190080;
              } else {
                for (; S < C - 2; S += 3, E += 4) {
                  const R = _[S], M = _[S + 1], T = _[S + 2];
                  b[E] = R | 255, b[E + 1] = R << 24 | M >>> 8 | 255, b[E + 2] = M << 16 | T >>> 16 | 255, b[E + 3] = T << 8 | 255;
                }
                for (let R = S * 4, M = v.length; R < M; R += 3) b[E++] = v[R] << 24 | v[R + 1] << 16 | v[R + 2] << 8 | 255;
              }
              return {
                srcPos: A,
                destPos: E
              };
            }
            function g(v, A) {
              if (f.FeatureTest.isLittleEndian) for (let b = 0, E = v.length; b < E; b++) A[b] = v[b] * 65793 | 4278190080;
              else for (let b = 0, E = v.length; b < E; b++) A[b] = v[b] * 16843008 | 255;
            }
          }),
          ((i, u) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.GlobalWorkerOptions = void 0;
            const d = /* @__PURE__ */ Object.create(null);
            u.GlobalWorkerOptions = d, d.workerPort = null, d.workerSrc = "";
          }),
          ((i, u, d) => {
            var _g_instances, e_fn, t_fn, r_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.MessageHandler = void 0;
            var f = d(1);
            const p = {
              DATA: 1,
              ERROR: 2
            }, m = {
              CANCEL: 1,
              CANCEL_COMPLETE: 2,
              CLOSE: 3,
              ENQUEUE: 4,
              ERROR: 5,
              PULL: 6,
              PULL_COMPLETE: 7,
              START_COMPLETE: 8
            };
            function h(v) {
              switch (v instanceof Error || typeof v == "object" && v !== null || (0, f.unreachable)('wrapReason: Expected "reason" to be a (possibly cloned) Error.'), v.name) {
                case "AbortException":
                  return new f.AbortException(v.message);
                case "MissingPDFException":
                  return new f.MissingPDFException(v.message);
                case "PasswordException":
                  return new f.PasswordException(v.message, v.code);
                case "UnexpectedResponseException":
                  return new f.UnexpectedResponseException(v.message, v.status);
                case "UnknownErrorException":
                  return new f.UnknownErrorException(v.message, v.details);
                default:
                  return new f.UnknownErrorException(v.message, v.toString());
              }
            }
            class g {
              constructor(A, b, E) {
                __privateAdd(this, _g_instances);
                this.sourceName = A, this.targetName = b, this.comObj = E, this.callbackId = 1, this.streamId = 1, this.streamSinks = /* @__PURE__ */ Object.create(null), this.streamControllers = /* @__PURE__ */ Object.create(null), this.callbackCapabilities = /* @__PURE__ */ Object.create(null), this.actionHandler = /* @__PURE__ */ Object.create(null), this._onComObjOnMessage = (j) => {
                  const w = j.data;
                  if (w.targetName !== this.sourceName) return;
                  if (w.stream) {
                    __privateMethod(this, _g_instances, t_fn).call(this, w);
                    return;
                  }
                  if (w.callback) {
                    const C = w.callbackId, _ = this.callbackCapabilities[C];
                    if (!_) throw new Error(`Cannot resolve callback ${C}`);
                    if (delete this.callbackCapabilities[C], w.callback === p.DATA) _.resolve(w.data);
                    else if (w.callback === p.ERROR) _.reject(h(w.reason));
                    else throw new Error("Unexpected callback case");
                    return;
                  }
                  const S = this.actionHandler[w.action];
                  if (!S) throw new Error(`Unknown action from worker: ${w.action}`);
                  if (w.callbackId) {
                    const C = this.sourceName, _ = w.sourceName;
                    new Promise(function(R) {
                      R(S(w.data));
                    }).then(function(R) {
                      E.postMessage({
                        sourceName: C,
                        targetName: _,
                        callback: p.DATA,
                        callbackId: w.callbackId,
                        data: R
                      });
                    }, function(R) {
                      E.postMessage({
                        sourceName: C,
                        targetName: _,
                        callback: p.ERROR,
                        callbackId: w.callbackId,
                        reason: h(R)
                      });
                    });
                    return;
                  }
                  if (w.streamId) {
                    __privateMethod(this, _g_instances, e_fn).call(this, w);
                    return;
                  }
                  S(w.data);
                }, E.addEventListener("message", this._onComObjOnMessage);
              }
              on(A, b) {
                const E = this.actionHandler;
                if (E[A]) throw new Error(`There is already an actionName called "${A}"`);
                E[A] = b;
              }
              send(A, b, E) {
                this.comObj.postMessage({
                  sourceName: this.sourceName,
                  targetName: this.targetName,
                  action: A,
                  data: b
                }, E);
              }
              sendWithPromise(A, b, E) {
                const j = this.callbackId++, w = new f.PromiseCapability();
                this.callbackCapabilities[j] = w;
                try {
                  this.comObj.postMessage({
                    sourceName: this.sourceName,
                    targetName: this.targetName,
                    action: A,
                    callbackId: j,
                    data: b
                  }, E);
                } catch (S) {
                  w.reject(S);
                }
                return w.promise;
              }
              sendWithStream(A, b, E, j) {
                const w = this.streamId++, S = this.sourceName, C = this.targetName, _ = this.comObj;
                return new ReadableStream({
                  start: (R) => {
                    const M = new f.PromiseCapability();
                    return this.streamControllers[w] = {
                      controller: R,
                      startCall: M,
                      pullCall: null,
                      cancelCall: null,
                      isClosed: false
                    }, _.postMessage({
                      sourceName: S,
                      targetName: C,
                      action: A,
                      streamId: w,
                      data: b,
                      desiredSize: R.desiredSize
                    }, j), M.promise;
                  },
                  pull: (R) => {
                    const M = new f.PromiseCapability();
                    return this.streamControllers[w].pullCall = M, _.postMessage({
                      sourceName: S,
                      targetName: C,
                      stream: m.PULL,
                      streamId: w,
                      desiredSize: R.desiredSize
                    }), M.promise;
                  },
                  cancel: (R) => {
                    (0, f.assert)(R instanceof Error, "cancel must have a valid reason");
                    const M = new f.PromiseCapability();
                    return this.streamControllers[w].cancelCall = M, this.streamControllers[w].isClosed = true, _.postMessage({
                      sourceName: S,
                      targetName: C,
                      stream: m.CANCEL,
                      streamId: w,
                      reason: h(R)
                    }), M.promise;
                  }
                }, E);
              }
              destroy() {
                this.comObj.removeEventListener("message", this._onComObjOnMessage);
              }
            }
            _g_instances = new WeakSet();
            e_fn = function(A) {
              const b = A.streamId, E = this.sourceName, j = A.sourceName, w = this.comObj, S = this, C = this.actionHandler[A.action], _ = {
                enqueue(R, M = 1, T) {
                  if (this.isCancelled) return;
                  const D = this.desiredSize;
                  this.desiredSize -= M, D > 0 && this.desiredSize <= 0 && (this.sinkCapability = new f.PromiseCapability(), this.ready = this.sinkCapability.promise), w.postMessage({
                    sourceName: E,
                    targetName: j,
                    stream: m.ENQUEUE,
                    streamId: b,
                    chunk: R
                  }, T);
                },
                close() {
                  this.isCancelled || (this.isCancelled = true, w.postMessage({
                    sourceName: E,
                    targetName: j,
                    stream: m.CLOSE,
                    streamId: b
                  }), delete S.streamSinks[b]);
                },
                error(R) {
                  (0, f.assert)(R instanceof Error, "error must have a valid reason"), !this.isCancelled && (this.isCancelled = true, w.postMessage({
                    sourceName: E,
                    targetName: j,
                    stream: m.ERROR,
                    streamId: b,
                    reason: h(R)
                  }));
                },
                sinkCapability: new f.PromiseCapability(),
                onPull: null,
                onCancel: null,
                isCancelled: false,
                desiredSize: A.desiredSize,
                ready: null
              };
              _.sinkCapability.resolve(), _.ready = _.sinkCapability.promise, this.streamSinks[b] = _, new Promise(function(R) {
                R(C(A.data, _));
              }).then(function() {
                w.postMessage({
                  sourceName: E,
                  targetName: j,
                  stream: m.START_COMPLETE,
                  streamId: b,
                  success: true
                });
              }, function(R) {
                w.postMessage({
                  sourceName: E,
                  targetName: j,
                  stream: m.START_COMPLETE,
                  streamId: b,
                  reason: h(R)
                });
              });
            };
            t_fn = function(A) {
              const b = A.streamId, E = this.sourceName, j = A.sourceName, w = this.comObj, S = this.streamControllers[b], C = this.streamSinks[b];
              switch (A.stream) {
                case m.START_COMPLETE:
                  A.success ? S.startCall.resolve() : S.startCall.reject(h(A.reason));
                  break;
                case m.PULL_COMPLETE:
                  A.success ? S.pullCall.resolve() : S.pullCall.reject(h(A.reason));
                  break;
                case m.PULL:
                  if (!C) {
                    w.postMessage({
                      sourceName: E,
                      targetName: j,
                      stream: m.PULL_COMPLETE,
                      streamId: b,
                      success: true
                    });
                    break;
                  }
                  C.desiredSize <= 0 && A.desiredSize > 0 && C.sinkCapability.resolve(), C.desiredSize = A.desiredSize, new Promise(function(_) {
                    var _a;
                    _((_a = C.onPull) == null ? void 0 : _a.call(C));
                  }).then(function() {
                    w.postMessage({
                      sourceName: E,
                      targetName: j,
                      stream: m.PULL_COMPLETE,
                      streamId: b,
                      success: true
                    });
                  }, function(_) {
                    w.postMessage({
                      sourceName: E,
                      targetName: j,
                      stream: m.PULL_COMPLETE,
                      streamId: b,
                      reason: h(_)
                    });
                  });
                  break;
                case m.ENQUEUE:
                  if ((0, f.assert)(S, "enqueue should have stream controller"), S.isClosed) break;
                  S.controller.enqueue(A.chunk);
                  break;
                case m.CLOSE:
                  if ((0, f.assert)(S, "close should have stream controller"), S.isClosed) break;
                  S.isClosed = true, S.controller.close(), __privateMethod(this, _g_instances, r_fn).call(this, S, b);
                  break;
                case m.ERROR:
                  (0, f.assert)(S, "error should have stream controller"), S.controller.error(h(A.reason)), __privateMethod(this, _g_instances, r_fn).call(this, S, b);
                  break;
                case m.CANCEL_COMPLETE:
                  A.success ? S.cancelCall.resolve() : S.cancelCall.reject(h(A.reason)), __privateMethod(this, _g_instances, r_fn).call(this, S, b);
                  break;
                case m.CANCEL:
                  if (!C) break;
                  new Promise(function(_) {
                    var _a;
                    _((_a = C.onCancel) == null ? void 0 : _a.call(C, h(A.reason)));
                  }).then(function() {
                    w.postMessage({
                      sourceName: E,
                      targetName: j,
                      stream: m.CANCEL_COMPLETE,
                      streamId: b,
                      success: true
                    });
                  }, function(_) {
                    w.postMessage({
                      sourceName: E,
                      targetName: j,
                      stream: m.CANCEL_COMPLETE,
                      streamId: b,
                      reason: h(_)
                    });
                  }), C.sinkCapability.reject(h(A.reason)), C.isCancelled = true, delete this.streamSinks[b];
                  break;
                default:
                  throw new Error("Unexpected stream case");
              }
            };
            r_fn = async function(A, b) {
              var _a, _b, _c;
              await Promise.allSettled([
                (_a = A.startCall) == null ? void 0 : _a.promise,
                (_b = A.pullCall) == null ? void 0 : _b.promise,
                (_c = A.cancelCall) == null ? void 0 : _c.promise
              ]), delete this.streamControllers[b];
            };
            u.MessageHandler = g;
          }),
          ((i, u, d) => {
            var _e, _t2;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.Metadata = void 0;
            var f = d(1);
            class p {
              constructor({ parsedData: h, rawData: g }) {
                __privateAdd(this, _e);
                __privateAdd(this, _t2);
                __privateSet(this, _e, h), __privateSet(this, _t2, g);
              }
              getRaw() {
                return __privateGet(this, _t2);
              }
              get(h) {
                return __privateGet(this, _e).get(h) ?? null;
              }
              getAll() {
                return (0, f.objectFromMap)(__privateGet(this, _e));
              }
              has(h) {
                return __privateGet(this, _e).has(h);
              }
            }
            _e = new WeakMap();
            _t2 = new WeakMap();
            u.Metadata = p;
          }),
          ((i, u, d) => {
            var _e, _e2, _t2, _r, _n, _g_instances, o_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.OptionalContentConfig = void 0;
            var f = d(1), p = d(8);
            const m = Symbol("INTERNAL");
            class h {
              constructor(A, b) {
                __privateAdd(this, _e, true);
                this.name = A, this.intent = b;
              }
              get visible() {
                return __privateGet(this, _e);
              }
              _setVisible(A, b) {
                A !== m && (0, f.unreachable)("Internal method `_setVisible` called."), __privateSet(this, _e, b);
              }
            }
            _e = new WeakMap();
            class g {
              constructor(A) {
                __privateAdd(this, _g_instances);
                __privateAdd(this, _e2, null);
                __privateAdd(this, _t2, /* @__PURE__ */ new Map());
                __privateAdd(this, _r, null);
                __privateAdd(this, _n, null);
                if (this.name = null, this.creator = null, A !== null) {
                  this.name = A.name, this.creator = A.creator, __privateSet(this, _n, A.order);
                  for (const b of A.groups) __privateGet(this, _t2).set(b.id, new h(b.name, b.intent));
                  if (A.baseState === "OFF") for (const b of __privateGet(this, _t2).values()) b._setVisible(m, false);
                  for (const b of A.on) __privateGet(this, _t2).get(b)._setVisible(m, true);
                  for (const b of A.off) __privateGet(this, _t2).get(b)._setVisible(m, false);
                  __privateSet(this, _r, this.getHash());
                }
              }
              isVisible(A) {
                if (__privateGet(this, _t2).size === 0) return true;
                if (!A) return (0, f.warn)("Optional content group not defined."), true;
                if (A.type === "OCG") return __privateGet(this, _t2).has(A.id) ? __privateGet(this, _t2).get(A.id).visible : ((0, f.warn)(`Optional content group not found: ${A.id}`), true);
                if (A.type === "OCMD") {
                  if (A.expression) return __privateMethod(this, _g_instances, o_fn).call(this, A.expression);
                  if (!A.policy || A.policy === "AnyOn") {
                    for (const b of A.ids) {
                      if (!__privateGet(this, _t2).has(b)) return (0, f.warn)(`Optional content group not found: ${b}`), true;
                      if (__privateGet(this, _t2).get(b).visible) return true;
                    }
                    return false;
                  } else if (A.policy === "AllOn") {
                    for (const b of A.ids) {
                      if (!__privateGet(this, _t2).has(b)) return (0, f.warn)(`Optional content group not found: ${b}`), true;
                      if (!__privateGet(this, _t2).get(b).visible) return false;
                    }
                    return true;
                  } else if (A.policy === "AnyOff") {
                    for (const b of A.ids) {
                      if (!__privateGet(this, _t2).has(b)) return (0, f.warn)(`Optional content group not found: ${b}`), true;
                      if (!__privateGet(this, _t2).get(b).visible) return true;
                    }
                    return false;
                  } else if (A.policy === "AllOff") {
                    for (const b of A.ids) {
                      if (!__privateGet(this, _t2).has(b)) return (0, f.warn)(`Optional content group not found: ${b}`), true;
                      if (__privateGet(this, _t2).get(b).visible) return false;
                    }
                    return true;
                  }
                  return (0, f.warn)(`Unknown optional content policy ${A.policy}.`), true;
                }
                return (0, f.warn)(`Unknown group type ${A.type}.`), true;
              }
              setVisibility(A, b = true) {
                if (!__privateGet(this, _t2).has(A)) {
                  (0, f.warn)(`Optional content group not found: ${A}`);
                  return;
                }
                __privateGet(this, _t2).get(A)._setVisible(m, !!b), __privateSet(this, _e2, null);
              }
              get hasInitialVisibility() {
                return __privateGet(this, _r) === null || this.getHash() === __privateGet(this, _r);
              }
              getOrder() {
                return __privateGet(this, _t2).size ? __privateGet(this, _n) ? __privateGet(this, _n).slice() : [
                  ...__privateGet(this, _t2).keys()
                ] : null;
              }
              getGroups() {
                return __privateGet(this, _t2).size > 0 ? (0, f.objectFromMap)(__privateGet(this, _t2)) : null;
              }
              getGroup(A) {
                return __privateGet(this, _t2).get(A) || null;
              }
              getHash() {
                if (__privateGet(this, _e2) !== null) return __privateGet(this, _e2);
                const A = new p.MurmurHash3_64();
                for (const [b, E] of __privateGet(this, _t2)) A.update(`${b}:${E.visible}`);
                return __privateSet(this, _e2, A.hexdigest());
              }
            }
            _e2 = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _g_instances = new WeakSet();
            o_fn = function(A) {
              const b = A.length;
              if (b < 2) return true;
              const E = A[0];
              for (let j = 1; j < b; j++) {
                const w = A[j];
                let S;
                if (Array.isArray(w)) S = __privateMethod(this, _g_instances, o_fn).call(this, w);
                else if (__privateGet(this, _t2).has(w)) S = __privateGet(this, _t2).get(w).visible;
                else return (0, f.warn)(`Optional content group not found: ${w}`), true;
                switch (E) {
                  case "And":
                    if (!S) return false;
                    break;
                  case "Or":
                    if (S) return true;
                    break;
                  case "Not":
                    return !S;
                  default:
                    return true;
                }
              }
              return E === "And";
            };
            u.OptionalContentConfig = g;
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.PDFDataTransportStream = void 0;
            var f = d(1), p = d(6);
            class m {
              constructor({ length: A, initialData: b, progressiveDone: E = false, contentDispositionFilename: j = null, disableRange: w = false, disableStream: S = false }, C) {
                if ((0, f.assert)(C, 'PDFDataTransportStream - missing required "pdfDataRangeTransport" argument.'), this._queuedChunks = [], this._progressiveDone = E, this._contentDispositionFilename = j, (b == null ? void 0 : b.length) > 0) {
                  const _ = b instanceof Uint8Array && b.byteLength === b.buffer.byteLength ? b.buffer : new Uint8Array(b).buffer;
                  this._queuedChunks.push(_);
                }
                this._pdfDataRangeTransport = C, this._isStreamingSupported = !S, this._isRangeSupported = !w, this._contentLength = A, this._fullRequestReader = null, this._rangeReaders = [], this._pdfDataRangeTransport.addRangeListener((_, R) => {
                  this._onReceiveData({
                    begin: _,
                    chunk: R
                  });
                }), this._pdfDataRangeTransport.addProgressListener((_, R) => {
                  this._onProgress({
                    loaded: _,
                    total: R
                  });
                }), this._pdfDataRangeTransport.addProgressiveReadListener((_) => {
                  this._onReceiveData({
                    chunk: _
                  });
                }), this._pdfDataRangeTransport.addProgressiveDoneListener(() => {
                  this._onProgressiveDone();
                }), this._pdfDataRangeTransport.transportReady();
              }
              _onReceiveData({ begin: A, chunk: b }) {
                const E = b instanceof Uint8Array && b.byteLength === b.buffer.byteLength ? b.buffer : new Uint8Array(b).buffer;
                if (A === void 0) this._fullRequestReader ? this._fullRequestReader._enqueue(E) : this._queuedChunks.push(E);
                else {
                  const j = this._rangeReaders.some(function(w) {
                    return w._begin !== A ? false : (w._enqueue(E), true);
                  });
                  (0, f.assert)(j, "_onReceiveData - no `PDFDataTransportStreamRangeReader` instance found.");
                }
              }
              get _progressiveDataLength() {
                var _a;
                return ((_a = this._fullRequestReader) == null ? void 0 : _a._loaded) ?? 0;
              }
              _onProgress(A) {
                var _a, _b, _c, _d;
                A.total === void 0 ? (_b = (_a = this._rangeReaders[0]) == null ? void 0 : _a.onProgress) == null ? void 0 : _b.call(_a, {
                  loaded: A.loaded
                }) : (_d = (_c = this._fullRequestReader) == null ? void 0 : _c.onProgress) == null ? void 0 : _d.call(_c, {
                  loaded: A.loaded,
                  total: A.total
                });
              }
              _onProgressiveDone() {
                var _a;
                (_a = this._fullRequestReader) == null ? void 0 : _a.progressiveDone(), this._progressiveDone = true;
              }
              _removeRangeReader(A) {
                const b = this._rangeReaders.indexOf(A);
                b >= 0 && this._rangeReaders.splice(b, 1);
              }
              getFullReader() {
                (0, f.assert)(!this._fullRequestReader, "PDFDataTransportStream.getFullReader can only be called once.");
                const A = this._queuedChunks;
                return this._queuedChunks = null, new h(this, A, this._progressiveDone, this._contentDispositionFilename);
              }
              getRangeReader(A, b) {
                if (b <= this._progressiveDataLength) return null;
                const E = new g(this, A, b);
                return this._pdfDataRangeTransport.requestDataRange(A, b), this._rangeReaders.push(E), E;
              }
              cancelAllRequests(A) {
                var _a;
                (_a = this._fullRequestReader) == null ? void 0 : _a.cancel(A);
                for (const b of this._rangeReaders.slice(0)) b.cancel(A);
                this._pdfDataRangeTransport.abort();
              }
            }
            u.PDFDataTransportStream = m;
            class h {
              constructor(A, b, E = false, j = null) {
                this._stream = A, this._done = E || false, this._filename = (0, p.isPdfFile)(j) ? j : null, this._queuedChunks = b || [], this._loaded = 0;
                for (const w of this._queuedChunks) this._loaded += w.byteLength;
                this._requests = [], this._headersReady = Promise.resolve(), A._fullRequestReader = this, this.onProgress = null;
              }
              _enqueue(A) {
                this._done || (this._requests.length > 0 ? this._requests.shift().resolve({
                  value: A,
                  done: false
                }) : this._queuedChunks.push(A), this._loaded += A.byteLength);
              }
              get headersReady() {
                return this._headersReady;
              }
              get filename() {
                return this._filename;
              }
              get isRangeSupported() {
                return this._stream._isRangeSupported;
              }
              get isStreamingSupported() {
                return this._stream._isStreamingSupported;
              }
              get contentLength() {
                return this._stream._contentLength;
              }
              async read() {
                if (this._queuedChunks.length > 0) return {
                  value: this._queuedChunks.shift(),
                  done: false
                };
                if (this._done) return {
                  value: void 0,
                  done: true
                };
                const A = new f.PromiseCapability();
                return this._requests.push(A), A.promise;
              }
              cancel(A) {
                this._done = true;
                for (const b of this._requests) b.resolve({
                  value: void 0,
                  done: true
                });
                this._requests.length = 0;
              }
              progressiveDone() {
                this._done || (this._done = true);
              }
            }
            class g {
              constructor(A, b, E) {
                this._stream = A, this._begin = b, this._end = E, this._queuedChunk = null, this._requests = [], this._done = false, this.onProgress = null;
              }
              _enqueue(A) {
                if (!this._done) {
                  if (this._requests.length === 0) this._queuedChunk = A;
                  else {
                    this._requests.shift().resolve({
                      value: A,
                      done: false
                    });
                    for (const E of this._requests) E.resolve({
                      value: void 0,
                      done: true
                    });
                    this._requests.length = 0;
                  }
                  this._done = true, this._stream._removeRangeReader(this);
                }
              }
              get isStreamingSupported() {
                return false;
              }
              async read() {
                if (this._queuedChunk) {
                  const b = this._queuedChunk;
                  return this._queuedChunk = null, {
                    value: b,
                    done: false
                  };
                }
                if (this._done) return {
                  value: void 0,
                  done: true
                };
                const A = new f.PromiseCapability();
                return this._requests.push(A), A.promise;
              }
              cancel(A) {
                this._done = true;
                for (const b of this._requests) b.resolve({
                  value: void 0,
                  done: true
                });
                this._requests.length = 0, this._stream._removeRangeReader(this);
              }
            }
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.PDFFetchStream = void 0;
            var f = d(1), p = d(20);
            function m(E, j, w) {
              return {
                method: "GET",
                headers: E,
                signal: w.signal,
                mode: "cors",
                credentials: j ? "include" : "same-origin",
                redirect: "follow"
              };
            }
            function h(E) {
              const j = new Headers();
              for (const w in E) {
                const S = E[w];
                S !== void 0 && j.append(w, S);
              }
              return j;
            }
            function g(E) {
              return E instanceof Uint8Array ? E.buffer : E instanceof ArrayBuffer ? E : ((0, f.warn)(`getArrayBuffer - unexpected data format: ${E}`), new Uint8Array(E).buffer);
            }
            class v {
              constructor(j) {
                this.source = j, this.isHttp = /^https?:/i.test(j.url), this.httpHeaders = this.isHttp && j.httpHeaders || {}, this._fullRequestReader = null, this._rangeRequestReaders = [];
              }
              get _progressiveDataLength() {
                var _a;
                return ((_a = this._fullRequestReader) == null ? void 0 : _a._loaded) ?? 0;
              }
              getFullReader() {
                return (0, f.assert)(!this._fullRequestReader, "PDFFetchStream.getFullReader can only be called once."), this._fullRequestReader = new A(this), this._fullRequestReader;
              }
              getRangeReader(j, w) {
                if (w <= this._progressiveDataLength) return null;
                const S = new b(this, j, w);
                return this._rangeRequestReaders.push(S), S;
              }
              cancelAllRequests(j) {
                var _a;
                (_a = this._fullRequestReader) == null ? void 0 : _a.cancel(j);
                for (const w of this._rangeRequestReaders.slice(0)) w.cancel(j);
              }
            }
            u.PDFFetchStream = v;
            class A {
              constructor(j) {
                this._stream = j, this._reader = null, this._loaded = 0, this._filename = null;
                const w = j.source;
                this._withCredentials = w.withCredentials || false, this._contentLength = w.length, this._headersCapability = new f.PromiseCapability(), this._disableRange = w.disableRange || false, this._rangeChunkSize = w.rangeChunkSize, !this._rangeChunkSize && !this._disableRange && (this._disableRange = true), this._abortController = new AbortController(), this._isStreamingSupported = !w.disableStream, this._isRangeSupported = !w.disableRange, this._headers = h(this._stream.httpHeaders);
                const S = w.url;
                fetch(S, m(this._headers, this._withCredentials, this._abortController)).then((C) => {
                  if (!(0, p.validateResponseStatus)(C.status)) throw (0, p.createResponseStatusError)(C.status, S);
                  this._reader = C.body.getReader(), this._headersCapability.resolve();
                  const _ = (T) => C.headers.get(T), { allowRangeRequests: R, suggestedLength: M } = (0, p.validateRangeRequestCapabilities)({
                    getResponseHeader: _,
                    isHttp: this._stream.isHttp,
                    rangeChunkSize: this._rangeChunkSize,
                    disableRange: this._disableRange
                  });
                  this._isRangeSupported = R, this._contentLength = M || this._contentLength, this._filename = (0, p.extractFilenameFromHeader)(_), !this._isStreamingSupported && this._isRangeSupported && this.cancel(new f.AbortException("Streaming is disabled."));
                }).catch(this._headersCapability.reject), this.onProgress = null;
              }
              get headersReady() {
                return this._headersCapability.promise;
              }
              get filename() {
                return this._filename;
              }
              get contentLength() {
                return this._contentLength;
              }
              get isRangeSupported() {
                return this._isRangeSupported;
              }
              get isStreamingSupported() {
                return this._isStreamingSupported;
              }
              async read() {
                var _a;
                await this._headersCapability.promise;
                const { value: j, done: w } = await this._reader.read();
                return w ? {
                  value: j,
                  done: w
                } : (this._loaded += j.byteLength, (_a = this.onProgress) == null ? void 0 : _a.call(this, {
                  loaded: this._loaded,
                  total: this._contentLength
                }), {
                  value: g(j),
                  done: false
                });
              }
              cancel(j) {
                var _a;
                (_a = this._reader) == null ? void 0 : _a.cancel(j), this._abortController.abort();
              }
            }
            class b {
              constructor(j, w, S) {
                this._stream = j, this._reader = null, this._loaded = 0;
                const C = j.source;
                this._withCredentials = C.withCredentials || false, this._readCapability = new f.PromiseCapability(), this._isStreamingSupported = !C.disableStream, this._abortController = new AbortController(), this._headers = h(this._stream.httpHeaders), this._headers.append("Range", `bytes=${w}-${S - 1}`);
                const _ = C.url;
                fetch(_, m(this._headers, this._withCredentials, this._abortController)).then((R) => {
                  if (!(0, p.validateResponseStatus)(R.status)) throw (0, p.createResponseStatusError)(R.status, _);
                  this._readCapability.resolve(), this._reader = R.body.getReader();
                }).catch(this._readCapability.reject), this.onProgress = null;
              }
              get isStreamingSupported() {
                return this._isStreamingSupported;
              }
              async read() {
                var _a;
                await this._readCapability.promise;
                const { value: j, done: w } = await this._reader.read();
                return w ? {
                  value: j,
                  done: w
                } : (this._loaded += j.byteLength, (_a = this.onProgress) == null ? void 0 : _a.call(this, {
                  loaded: this._loaded
                }), {
                  value: g(j),
                  done: false
                });
              }
              cancel(j) {
                var _a;
                (_a = this._reader) == null ? void 0 : _a.cancel(j), this._abortController.abort();
              }
            }
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.createResponseStatusError = v, u.extractFilenameFromHeader = g, u.validateRangeRequestCapabilities = h, u.validateResponseStatus = A;
            var f = d(1), p = d(21), m = d(6);
            function h({ getResponseHeader: b, isHttp: E, rangeChunkSize: j, disableRange: w }) {
              const S = {
                allowRangeRequests: false,
                suggestedLength: void 0
              }, C = parseInt(b("Content-Length"), 10);
              return !Number.isInteger(C) || (S.suggestedLength = C, C <= 2 * j) || w || !E || b("Accept-Ranges") !== "bytes" || (b("Content-Encoding") || "identity") !== "identity" || (S.allowRangeRequests = true), S;
            }
            function g(b) {
              const E = b("Content-Disposition");
              if (E) {
                let j = (0, p.getFilenameFromContentDispositionHeader)(E);
                if (j.includes("%")) try {
                  j = decodeURIComponent(j);
                } catch {
                }
                if ((0, m.isPdfFile)(j)) return j;
              }
              return null;
            }
            function v(b, E) {
              return b === 404 || b === 0 && E.startsWith("file:") ? new f.MissingPDFException('Missing PDF "' + E + '".') : new f.UnexpectedResponseException(`Unexpected server response (${b}) while retrieving PDF "${E}".`, b);
            }
            function A(b) {
              return b === 200 || b === 206;
            }
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.getFilenameFromContentDispositionHeader = p;
            var f = d(1);
            function p(m) {
              let h = true, g = v("filename\\*", "i").exec(m);
              if (g) {
                g = g[1];
                let C = j(g);
                return C = unescape(C), C = w(C), C = S(C), b(C);
              }
              if (g = E(m), g) {
                const C = S(g);
                return b(C);
              }
              if (g = v("filename", "i").exec(m), g) {
                g = g[1];
                let C = j(g);
                return C = S(C), b(C);
              }
              function v(C, _) {
                return new RegExp("(?:^|;)\\s*" + C + '\\s*=\\s*([^";\\s][^;\\s]*|"(?:[^"\\\\]|\\\\"?)+"?)', _);
              }
              function A(C, _) {
                if (C) {
                  if (!/^[\x00-\xFF]+$/.test(_)) return _;
                  try {
                    const R = new TextDecoder(C, {
                      fatal: true
                    }), M = (0, f.stringToBytes)(_);
                    _ = R.decode(M), h = false;
                  } catch {
                  }
                }
                return _;
              }
              function b(C) {
                return h && /[\x80-\xff]/.test(C) && (C = A("utf-8", C), h && (C = A("iso-8859-1", C))), C;
              }
              function E(C) {
                const _ = [];
                let R;
                const M = v("filename\\*((?!0\\d)\\d+)(\\*?)", "ig");
                for (; (R = M.exec(C)) !== null; ) {
                  let [, D, O, q] = R;
                  if (D = parseInt(D, 10), D in _) {
                    if (D === 0) break;
                    continue;
                  }
                  _[D] = [
                    O,
                    q
                  ];
                }
                const T = [];
                for (let D = 0; D < _.length && D in _; ++D) {
                  let [O, q] = _[D];
                  q = j(q), O && (q = unescape(q), D === 0 && (q = w(q))), T.push(q);
                }
                return T.join("");
              }
              function j(C) {
                if (C.startsWith('"')) {
                  const _ = C.slice(1).split('\\"');
                  for (let R = 0; R < _.length; ++R) {
                    const M = _[R].indexOf('"');
                    M !== -1 && (_[R] = _[R].slice(0, M), _.length = R + 1), _[R] = _[R].replaceAll(/\\(.)/g, "$1");
                  }
                  C = _.join('"');
                }
                return C;
              }
              function w(C) {
                const _ = C.indexOf("'");
                if (_ === -1) return C;
                const R = C.slice(0, _), T = C.slice(_ + 1).replace(/^[^']*'/, "");
                return A(R, T);
              }
              function S(C) {
                return !C.startsWith("=?") || /[\x00-\x19\x80-\xff]/.test(C) ? C : C.replaceAll(/=\?([\w-]*)\?([QqBb])\?((?:[^?]|\?(?!=))*)\?=/g, function(_, R, M, T) {
                  if (M === "q" || M === "Q") return T = T.replaceAll("_", " "), T = T.replaceAll(/=([0-9a-fA-F]{2})/g, function(D, O) {
                    return String.fromCharCode(parseInt(O, 16));
                  }), A(R, T);
                  try {
                    T = atob(T);
                  } catch {
                  }
                  return A(R, T);
                });
              }
              return "";
            }
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.PDFNetworkStream = void 0;
            var f = d(1), p = d(20);
            const m = 200, h = 206;
            function g(j) {
              const w = j.response;
              return typeof w != "string" ? w : (0, f.stringToBytes)(w).buffer;
            }
            class v {
              constructor(w, S = {}) {
                this.url = w, this.isHttp = /^https?:/i.test(w), this.httpHeaders = this.isHttp && S.httpHeaders || /* @__PURE__ */ Object.create(null), this.withCredentials = S.withCredentials || false, this.currXhrId = 0, this.pendingRequests = /* @__PURE__ */ Object.create(null);
              }
              requestRange(w, S, C) {
                const _ = {
                  begin: w,
                  end: S
                };
                for (const R in C) _[R] = C[R];
                return this.request(_);
              }
              requestFull(w) {
                return this.request(w);
              }
              request(w) {
                const S = new XMLHttpRequest(), C = this.currXhrId++, _ = this.pendingRequests[C] = {
                  xhr: S
                };
                S.open("GET", this.url), S.withCredentials = this.withCredentials;
                for (const R in this.httpHeaders) {
                  const M = this.httpHeaders[R];
                  M !== void 0 && S.setRequestHeader(R, M);
                }
                return this.isHttp && "begin" in w && "end" in w ? (S.setRequestHeader("Range", `bytes=${w.begin}-${w.end - 1}`), _.expectedStatus = h) : _.expectedStatus = m, S.responseType = "arraybuffer", w.onError && (S.onerror = function(R) {
                  w.onError(S.status);
                }), S.onreadystatechange = this.onStateChange.bind(this, C), S.onprogress = this.onProgress.bind(this, C), _.onHeadersReceived = w.onHeadersReceived, _.onDone = w.onDone, _.onError = w.onError, _.onProgress = w.onProgress, S.send(null), C;
              }
              onProgress(w, S) {
                var _a;
                const C = this.pendingRequests[w];
                C && ((_a = C.onProgress) == null ? void 0 : _a.call(C, S));
              }
              onStateChange(w, S) {
                var _a, _b, _c;
                const C = this.pendingRequests[w];
                if (!C) return;
                const _ = C.xhr;
                if (_.readyState >= 2 && C.onHeadersReceived && (C.onHeadersReceived(), delete C.onHeadersReceived), _.readyState !== 4 || !(w in this.pendingRequests)) return;
                if (delete this.pendingRequests[w], _.status === 0 && this.isHttp) {
                  (_a = C.onError) == null ? void 0 : _a.call(C, _.status);
                  return;
                }
                const R = _.status || m;
                if (!(R === m && C.expectedStatus === h) && R !== C.expectedStatus) {
                  (_b = C.onError) == null ? void 0 : _b.call(C, _.status);
                  return;
                }
                const T = g(_);
                if (R === h) {
                  const D = _.getResponseHeader("Content-Range"), O = /bytes (\d+)-(\d+)\/(\d+)/.exec(D);
                  C.onDone({
                    begin: parseInt(O[1], 10),
                    chunk: T
                  });
                } else T ? C.onDone({
                  begin: 0,
                  chunk: T
                }) : (_c = C.onError) == null ? void 0 : _c.call(C, _.status);
              }
              getRequestXhr(w) {
                return this.pendingRequests[w].xhr;
              }
              isPendingRequest(w) {
                return w in this.pendingRequests;
              }
              abortRequest(w) {
                const S = this.pendingRequests[w].xhr;
                delete this.pendingRequests[w], S.abort();
              }
            }
            class A {
              constructor(w) {
                this._source = w, this._manager = new v(w.url, {
                  httpHeaders: w.httpHeaders,
                  withCredentials: w.withCredentials
                }), this._rangeChunkSize = w.rangeChunkSize, this._fullRequestReader = null, this._rangeRequestReaders = [];
              }
              _onRangeRequestReaderClosed(w) {
                const S = this._rangeRequestReaders.indexOf(w);
                S >= 0 && this._rangeRequestReaders.splice(S, 1);
              }
              getFullReader() {
                return (0, f.assert)(!this._fullRequestReader, "PDFNetworkStream.getFullReader can only be called once."), this._fullRequestReader = new b(this._manager, this._source), this._fullRequestReader;
              }
              getRangeReader(w, S) {
                const C = new E(this._manager, w, S);
                return C.onClosed = this._onRangeRequestReaderClosed.bind(this), this._rangeRequestReaders.push(C), C;
              }
              cancelAllRequests(w) {
                var _a;
                (_a = this._fullRequestReader) == null ? void 0 : _a.cancel(w);
                for (const S of this._rangeRequestReaders.slice(0)) S.cancel(w);
              }
            }
            u.PDFNetworkStream = A;
            class b {
              constructor(w, S) {
                this._manager = w;
                const C = {
                  onHeadersReceived: this._onHeadersReceived.bind(this),
                  onDone: this._onDone.bind(this),
                  onError: this._onError.bind(this),
                  onProgress: this._onProgress.bind(this)
                };
                this._url = S.url, this._fullRequestId = w.requestFull(C), this._headersReceivedCapability = new f.PromiseCapability(), this._disableRange = S.disableRange || false, this._contentLength = S.length, this._rangeChunkSize = S.rangeChunkSize, !this._rangeChunkSize && !this._disableRange && (this._disableRange = true), this._isStreamingSupported = false, this._isRangeSupported = false, this._cachedChunks = [], this._requests = [], this._done = false, this._storedError = void 0, this._filename = null, this.onProgress = null;
              }
              _onHeadersReceived() {
                const w = this._fullRequestId, S = this._manager.getRequestXhr(w), C = (M) => S.getResponseHeader(M), { allowRangeRequests: _, suggestedLength: R } = (0, p.validateRangeRequestCapabilities)({
                  getResponseHeader: C,
                  isHttp: this._manager.isHttp,
                  rangeChunkSize: this._rangeChunkSize,
                  disableRange: this._disableRange
                });
                _ && (this._isRangeSupported = true), this._contentLength = R || this._contentLength, this._filename = (0, p.extractFilenameFromHeader)(C), this._isRangeSupported && this._manager.abortRequest(w), this._headersReceivedCapability.resolve();
              }
              _onDone(w) {
                if (w && (this._requests.length > 0 ? this._requests.shift().resolve({
                  value: w.chunk,
                  done: false
                }) : this._cachedChunks.push(w.chunk)), this._done = true, !(this._cachedChunks.length > 0)) {
                  for (const S of this._requests) S.resolve({
                    value: void 0,
                    done: true
                  });
                  this._requests.length = 0;
                }
              }
              _onError(w) {
                this._storedError = (0, p.createResponseStatusError)(w, this._url), this._headersReceivedCapability.reject(this._storedError);
                for (const S of this._requests) S.reject(this._storedError);
                this._requests.length = 0, this._cachedChunks.length = 0;
              }
              _onProgress(w) {
                var _a;
                (_a = this.onProgress) == null ? void 0 : _a.call(this, {
                  loaded: w.loaded,
                  total: w.lengthComputable ? w.total : this._contentLength
                });
              }
              get filename() {
                return this._filename;
              }
              get isRangeSupported() {
                return this._isRangeSupported;
              }
              get isStreamingSupported() {
                return this._isStreamingSupported;
              }
              get contentLength() {
                return this._contentLength;
              }
              get headersReady() {
                return this._headersReceivedCapability.promise;
              }
              async read() {
                if (this._storedError) throw this._storedError;
                if (this._cachedChunks.length > 0) return {
                  value: this._cachedChunks.shift(),
                  done: false
                };
                if (this._done) return {
                  value: void 0,
                  done: true
                };
                const w = new f.PromiseCapability();
                return this._requests.push(w), w.promise;
              }
              cancel(w) {
                this._done = true, this._headersReceivedCapability.reject(w);
                for (const S of this._requests) S.resolve({
                  value: void 0,
                  done: true
                });
                this._requests.length = 0, this._manager.isPendingRequest(this._fullRequestId) && this._manager.abortRequest(this._fullRequestId), this._fullRequestReader = null;
              }
            }
            class E {
              constructor(w, S, C) {
                this._manager = w;
                const _ = {
                  onDone: this._onDone.bind(this),
                  onError: this._onError.bind(this),
                  onProgress: this._onProgress.bind(this)
                };
                this._url = w.url, this._requestId = w.requestRange(S, C, _), this._requests = [], this._queuedChunk = null, this._done = false, this._storedError = void 0, this.onProgress = null, this.onClosed = null;
              }
              _close() {
                var _a;
                (_a = this.onClosed) == null ? void 0 : _a.call(this, this);
              }
              _onDone(w) {
                const S = w.chunk;
                this._requests.length > 0 ? this._requests.shift().resolve({
                  value: S,
                  done: false
                }) : this._queuedChunk = S, this._done = true;
                for (const C of this._requests) C.resolve({
                  value: void 0,
                  done: true
                });
                this._requests.length = 0, this._close();
              }
              _onError(w) {
                this._storedError = (0, p.createResponseStatusError)(w, this._url);
                for (const S of this._requests) S.reject(this._storedError);
                this._requests.length = 0, this._queuedChunk = null;
              }
              _onProgress(w) {
                var _a;
                this.isStreamingSupported || ((_a = this.onProgress) == null ? void 0 : _a.call(this, {
                  loaded: w.loaded
                }));
              }
              get isStreamingSupported() {
                return false;
              }
              async read() {
                if (this._storedError) throw this._storedError;
                if (this._queuedChunk !== null) {
                  const S = this._queuedChunk;
                  return this._queuedChunk = null, {
                    value: S,
                    done: false
                  };
                }
                if (this._done) return {
                  value: void 0,
                  done: true
                };
                const w = new f.PromiseCapability();
                return this._requests.push(w), w.promise;
              }
              cancel(w) {
                this._done = true;
                for (const S of this._requests) S.resolve({
                  value: void 0,
                  done: true
                });
                this._requests.length = 0, this._manager.isPendingRequest(this._requestId) && this._manager.abortRequest(this._requestId), this._close();
              }
            }
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.PDFNodeStream = void 0;
            var f = d(1), p = d(20);
            const m = /^file:\/\/\/[a-zA-Z]:\//;
            function h(C) {
              const _ = require$$5, R = _.parse(C);
              return R.protocol === "file:" || R.host ? R : /^[a-z]:[/\\]/i.test(C) ? _.parse(`file:///${C}`) : (R.host || (R.protocol = "file:"), R);
            }
            class g {
              constructor(_) {
                this.source = _, this.url = h(_.url), this.isHttp = this.url.protocol === "http:" || this.url.protocol === "https:", this.isFsUrl = this.url.protocol === "file:", this.httpHeaders = this.isHttp && _.httpHeaders || {}, this._fullRequestReader = null, this._rangeRequestReaders = [];
              }
              get _progressiveDataLength() {
                var _a;
                return ((_a = this._fullRequestReader) == null ? void 0 : _a._loaded) ?? 0;
              }
              getFullReader() {
                return (0, f.assert)(!this._fullRequestReader, "PDFNodeStream.getFullReader can only be called once."), this._fullRequestReader = this.isFsUrl ? new w(this) : new E(this), this._fullRequestReader;
              }
              getRangeReader(_, R) {
                if (R <= this._progressiveDataLength) return null;
                const M = this.isFsUrl ? new S(this, _, R) : new j(this, _, R);
                return this._rangeRequestReaders.push(M), M;
              }
              cancelAllRequests(_) {
                var _a;
                (_a = this._fullRequestReader) == null ? void 0 : _a.cancel(_);
                for (const R of this._rangeRequestReaders.slice(0)) R.cancel(_);
              }
            }
            u.PDFNodeStream = g;
            class v {
              constructor(_) {
                this._url = _.url, this._done = false, this._storedError = null, this.onProgress = null;
                const R = _.source;
                this._contentLength = R.length, this._loaded = 0, this._filename = null, this._disableRange = R.disableRange || false, this._rangeChunkSize = R.rangeChunkSize, !this._rangeChunkSize && !this._disableRange && (this._disableRange = true), this._isStreamingSupported = !R.disableStream, this._isRangeSupported = !R.disableRange, this._readableStream = null, this._readCapability = new f.PromiseCapability(), this._headersCapability = new f.PromiseCapability();
              }
              get headersReady() {
                return this._headersCapability.promise;
              }
              get filename() {
                return this._filename;
              }
              get contentLength() {
                return this._contentLength;
              }
              get isRangeSupported() {
                return this._isRangeSupported;
              }
              get isStreamingSupported() {
                return this._isStreamingSupported;
              }
              async read() {
                var _a;
                if (await this._readCapability.promise, this._done) return {
                  value: void 0,
                  done: true
                };
                if (this._storedError) throw this._storedError;
                const _ = this._readableStream.read();
                return _ === null ? (this._readCapability = new f.PromiseCapability(), this.read()) : (this._loaded += _.length, (_a = this.onProgress) == null ? void 0 : _a.call(this, {
                  loaded: this._loaded,
                  total: this._contentLength
                }), {
                  value: new Uint8Array(_).buffer,
                  done: false
                });
              }
              cancel(_) {
                if (!this._readableStream) {
                  this._error(_);
                  return;
                }
                this._readableStream.destroy(_);
              }
              _error(_) {
                this._storedError = _, this._readCapability.resolve();
              }
              _setReadableStream(_) {
                this._readableStream = _, _.on("readable", () => {
                  this._readCapability.resolve();
                }), _.on("end", () => {
                  _.destroy(), this._done = true, this._readCapability.resolve();
                }), _.on("error", (R) => {
                  this._error(R);
                }), !this._isStreamingSupported && this._isRangeSupported && this._error(new f.AbortException("streaming is disabled")), this._storedError && this._readableStream.destroy(this._storedError);
              }
            }
            class A {
              constructor(_) {
                this._url = _.url, this._done = false, this._storedError = null, this.onProgress = null, this._loaded = 0, this._readableStream = null, this._readCapability = new f.PromiseCapability();
                const R = _.source;
                this._isStreamingSupported = !R.disableStream;
              }
              get isStreamingSupported() {
                return this._isStreamingSupported;
              }
              async read() {
                var _a;
                if (await this._readCapability.promise, this._done) return {
                  value: void 0,
                  done: true
                };
                if (this._storedError) throw this._storedError;
                const _ = this._readableStream.read();
                return _ === null ? (this._readCapability = new f.PromiseCapability(), this.read()) : (this._loaded += _.length, (_a = this.onProgress) == null ? void 0 : _a.call(this, {
                  loaded: this._loaded
                }), {
                  value: new Uint8Array(_).buffer,
                  done: false
                });
              }
              cancel(_) {
                if (!this._readableStream) {
                  this._error(_);
                  return;
                }
                this._readableStream.destroy(_);
              }
              _error(_) {
                this._storedError = _, this._readCapability.resolve();
              }
              _setReadableStream(_) {
                this._readableStream = _, _.on("readable", () => {
                  this._readCapability.resolve();
                }), _.on("end", () => {
                  _.destroy(), this._done = true, this._readCapability.resolve();
                }), _.on("error", (R) => {
                  this._error(R);
                }), this._storedError && this._readableStream.destroy(this._storedError);
              }
            }
            function b(C, _) {
              return {
                protocol: C.protocol,
                auth: C.auth,
                host: C.hostname,
                port: C.port,
                path: C.path,
                method: "GET",
                headers: _
              };
            }
            class E extends v {
              constructor(_) {
                super(_);
                const R = (M) => {
                  if (M.statusCode === 404) {
                    const q = new f.MissingPDFException(`Missing PDF "${this._url}".`);
                    this._storedError = q, this._headersCapability.reject(q);
                    return;
                  }
                  this._headersCapability.resolve(), this._setReadableStream(M);
                  const T = (q) => this._readableStream.headers[q.toLowerCase()], { allowRangeRequests: D, suggestedLength: O } = (0, p.validateRangeRequestCapabilities)({
                    getResponseHeader: T,
                    isHttp: _.isHttp,
                    rangeChunkSize: this._rangeChunkSize,
                    disableRange: this._disableRange
                  });
                  this._isRangeSupported = D, this._contentLength = O || this._contentLength, this._filename = (0, p.extractFilenameFromHeader)(T);
                };
                if (this._request = null, this._url.protocol === "http:") {
                  const M = require$$5;
                  this._request = M.request(b(this._url, _.httpHeaders), R);
                } else {
                  const M = require$$5;
                  this._request = M.request(b(this._url, _.httpHeaders), R);
                }
                this._request.on("error", (M) => {
                  this._storedError = M, this._headersCapability.reject(M);
                }), this._request.end();
              }
            }
            class j extends A {
              constructor(_, R, M) {
                super(_), this._httpHeaders = {};
                for (const D in _.httpHeaders) {
                  const O = _.httpHeaders[D];
                  O !== void 0 && (this._httpHeaders[D] = O);
                }
                this._httpHeaders.Range = `bytes=${R}-${M - 1}`;
                const T = (D) => {
                  if (D.statusCode === 404) {
                    const O = new f.MissingPDFException(`Missing PDF "${this._url}".`);
                    this._storedError = O;
                    return;
                  }
                  this._setReadableStream(D);
                };
                if (this._request = null, this._url.protocol === "http:") {
                  const D = require$$5;
                  this._request = D.request(b(this._url, this._httpHeaders), T);
                } else {
                  const D = require$$5;
                  this._request = D.request(b(this._url, this._httpHeaders), T);
                }
                this._request.on("error", (D) => {
                  this._storedError = D;
                }), this._request.end();
              }
            }
            class w extends v {
              constructor(_) {
                super(_);
                let R = decodeURIComponent(this._url.path);
                m.test(this._url.href) && (R = R.replace(/^\//, ""));
                const M = require$$5;
                M.lstat(R, (T, D) => {
                  if (T) {
                    T.code === "ENOENT" && (T = new f.MissingPDFException(`Missing PDF "${R}".`)), this._storedError = T, this._headersCapability.reject(T);
                    return;
                  }
                  this._contentLength = D.size, this._setReadableStream(M.createReadStream(R)), this._headersCapability.resolve();
                });
              }
            }
            class S extends A {
              constructor(_, R, M) {
                super(_);
                let T = decodeURIComponent(this._url.path);
                m.test(this._url.href) && (T = T.replace(/^\//, ""));
                const D = require$$5;
                this._setReadableStream(D.createReadStream(T, {
                  start: R,
                  end: M - 1
                }));
              }
            }
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.SVGGraphics = void 0;
            var f = d(6), p = d(1);
            const m = {
              fontStyle: "normal",
              fontWeight: "normal",
              fillColor: "#000000"
            }, h = "http://www.w3.org/XML/1998/namespace", g = "http://www.w3.org/1999/xlink", v = [
              "butt",
              "round",
              "square"
            ], A = [
              "miter",
              "round",
              "bevel"
            ], b = function(D, O = "", q = false) {
              if (URL.createObjectURL && typeof Blob < "u" && !q) return URL.createObjectURL(new Blob([
                D
              ], {
                type: O
              }));
              const Y = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
              let te = `data:${O};base64,`;
              for (let ne = 0, le = D.length; ne < le; ne += 3) {
                const ce = D[ne] & 255, fe = D[ne + 1] & 255, ue = D[ne + 2] & 255, ge = ce >> 2, me = (ce & 3) << 4 | fe >> 4, se = ne + 1 < le ? (fe & 15) << 2 | ue >> 6 : 64, oe = ne + 2 < le ? ue & 63 : 64;
                te += Y[ge] + Y[me] + Y[se] + Y[oe];
              }
              return te;
            }, E = (function() {
              const D = new Uint8Array([
                137,
                80,
                78,
                71,
                13,
                10,
                26,
                10
              ]), O = 12, q = new Int32Array(256);
              for (let ue = 0; ue < 256; ue++) {
                let ge = ue;
                for (let me = 0; me < 8; me++) ge = ge & 1 ? 3988292384 ^ ge >> 1 & 2147483647 : ge >> 1 & 2147483647;
                q[ue] = ge;
              }
              function Y(ue, ge, me) {
                let se = -1;
                for (let oe = ge; oe < me; oe++) {
                  const pe = (se ^ ue[oe]) & 255, xe = q[pe];
                  se = se >>> 8 ^ xe;
                }
                return se ^ -1;
              }
              function te(ue, ge, me, se) {
                let oe = se;
                const pe = ge.length;
                me[oe] = pe >> 24 & 255, me[oe + 1] = pe >> 16 & 255, me[oe + 2] = pe >> 8 & 255, me[oe + 3] = pe & 255, oe += 4, me[oe] = ue.charCodeAt(0) & 255, me[oe + 1] = ue.charCodeAt(1) & 255, me[oe + 2] = ue.charCodeAt(2) & 255, me[oe + 3] = ue.charCodeAt(3) & 255, oe += 4, me.set(ge, oe), oe += ge.length;
                const xe = Y(me, se + 4, oe);
                me[oe] = xe >> 24 & 255, me[oe + 1] = xe >> 16 & 255, me[oe + 2] = xe >> 8 & 255, me[oe + 3] = xe & 255;
              }
              function ne(ue, ge, me) {
                let se = 1, oe = 0;
                for (let pe = ge; pe < me; ++pe) se = (se + (ue[pe] & 255)) % 65521, oe = (oe + se) % 65521;
                return oe << 16 | se;
              }
              function le(ue) {
                if (!p.isNodeJS) return ce(ue);
                try {
                  const ge = parseInt(process.versions.node) >= 8 ? ue : Buffer.from(ue), me = require$$5.deflateSync(ge, {
                    level: 9
                  });
                  return me instanceof Uint8Array ? me : new Uint8Array(me);
                } catch (ge) {
                  (0, p.warn)("Not compressing PNG because zlib.deflateSync is unavailable: " + ge);
                }
                return ce(ue);
              }
              function ce(ue) {
                let ge = ue.length;
                const me = 65535, se = Math.ceil(ge / me), oe = new Uint8Array(2 + ge + se * 5 + 4);
                let pe = 0;
                oe[pe++] = 120, oe[pe++] = 156;
                let xe = 0;
                for (; ge > me; ) oe[pe++] = 0, oe[pe++] = 255, oe[pe++] = 255, oe[pe++] = 0, oe[pe++] = 0, oe.set(ue.subarray(xe, xe + me), pe), pe += me, xe += me, ge -= me;
                oe[pe++] = 1, oe[pe++] = ge & 255, oe[pe++] = ge >> 8 & 255, oe[pe++] = ~ge & 65535 & 255, oe[pe++] = (~ge & 65535) >> 8 & 255, oe.set(ue.subarray(xe), pe), pe += ue.length - xe;
                const ie = ne(ue, 0, ue.length);
                return oe[pe++] = ie >> 24 & 255, oe[pe++] = ie >> 16 & 255, oe[pe++] = ie >> 8 & 255, oe[pe++] = ie & 255, oe;
              }
              function fe(ue, ge, me, se) {
                const oe = ue.width, pe = ue.height;
                let xe, ie, be;
                const Ae = ue.data;
                switch (ge) {
                  case p.ImageKind.GRAYSCALE_1BPP:
                    ie = 0, xe = 1, be = oe + 7 >> 3;
                    break;
                  case p.ImageKind.RGB_24BPP:
                    ie = 2, xe = 8, be = oe * 3;
                    break;
                  case p.ImageKind.RGBA_32BPP:
                    ie = 6, xe = 8, be = oe * 4;
                    break;
                  default:
                    throw new Error("invalid format");
                }
                const ye = new Uint8Array((1 + be) * pe);
                let _e = 0, we = 0;
                for (let Te = 0; Te < pe; ++Te) ye[_e++] = 0, ye.set(Ae.subarray(we, we + be), _e), we += be, _e += be;
                if (ge === p.ImageKind.GRAYSCALE_1BPP && se) {
                  _e = 0;
                  for (let Te = 0; Te < pe; Te++) {
                    _e++;
                    for (let Ie = 0; Ie < be; Ie++) ye[_e++] ^= 255;
                  }
                }
                const ve = new Uint8Array([
                  oe >> 24 & 255,
                  oe >> 16 & 255,
                  oe >> 8 & 255,
                  oe & 255,
                  pe >> 24 & 255,
                  pe >> 16 & 255,
                  pe >> 8 & 255,
                  pe & 255,
                  xe,
                  ie,
                  0,
                  0,
                  0
                ]), Se = le(ye), Re = D.length + O * 3 + ve.length + Se.length, $e = new Uint8Array(Re);
                let Pe = 0;
                return $e.set(D, Pe), Pe += D.length, te("IHDR", ve, $e, Pe), Pe += O + ve.length, te("IDATA", Se, $e, Pe), Pe += O + Se.length, te("IEND", new Uint8Array(0), $e, Pe), b($e, "image/png", me);
              }
              return function(ge, me, se) {
                const oe = ge.kind === void 0 ? p.ImageKind.GRAYSCALE_1BPP : ge.kind;
                return fe(ge, oe, me, se);
              };
            })();
            class j {
              constructor() {
                this.fontSizeScale = 1, this.fontWeight = m.fontWeight, this.fontSize = 0, this.textMatrix = p.IDENTITY_MATRIX, this.fontMatrix = p.FONT_IDENTITY_MATRIX, this.leading = 0, this.textRenderingMode = p.TextRenderingMode.FILL, this.textMatrixScale = 1, this.x = 0, this.y = 0, this.lineX = 0, this.lineY = 0, this.charSpacing = 0, this.wordSpacing = 0, this.textHScale = 1, this.textRise = 0, this.fillColor = m.fillColor, this.strokeColor = "#000000", this.fillAlpha = 1, this.strokeAlpha = 1, this.lineWidth = 1, this.lineJoin = "", this.lineCap = "", this.miterLimit = 0, this.dashArray = [], this.dashPhase = 0, this.dependencies = [], this.activeClipUrl = null, this.clipGroup = null, this.maskId = "";
              }
              clone() {
                return Object.create(this);
              }
              setCurrentPoint(O, q) {
                this.x = O, this.y = q;
              }
            }
            function w(D) {
              let O = [];
              const q = [];
              for (const Y of D) {
                if (Y.fn === "save") {
                  O.push({
                    fnId: 92,
                    fn: "group",
                    items: []
                  }), q.push(O), O = O.at(-1).items;
                  continue;
                }
                Y.fn === "restore" ? O = q.pop() : O.push(Y);
              }
              return O;
            }
            function S(D) {
              if (Number.isInteger(D)) return D.toString();
              const O = D.toFixed(10);
              let q = O.length - 1;
              if (O[q] !== "0") return O;
              do
                q--;
              while (O[q] === "0");
              return O.substring(0, O[q] === "." ? q : q + 1);
            }
            function C(D) {
              if (D[4] === 0 && D[5] === 0) {
                if (D[1] === 0 && D[2] === 0) return D[0] === 1 && D[3] === 1 ? "" : `scale(${S(D[0])} ${S(D[3])})`;
                if (D[0] === D[3] && D[1] === -D[2]) {
                  const O = Math.acos(D[0]) * 180 / Math.PI;
                  return `rotate(${S(O)})`;
                }
              } else if (D[0] === 1 && D[1] === 0 && D[2] === 0 && D[3] === 1) return `translate(${S(D[4])} ${S(D[5])})`;
              return `matrix(${S(D[0])} ${S(D[1])} ${S(D[2])} ${S(D[3])} ${S(D[4])} ${S(D[5])})`;
            }
            let _ = 0, R = 0, M = 0;
            class T {
              constructor(O, q, Y = false) {
                (0, f.deprecated)("The SVG back-end is no longer maintained and *may* be removed in the future."), this.svgFactory = new f.DOMSVGFactory(), this.current = new j(), this.transformMatrix = p.IDENTITY_MATRIX, this.transformStack = [], this.extraStack = [], this.commonObjs = O, this.objs = q, this.pendingClip = null, this.pendingEOFill = false, this.embedFonts = false, this.embeddedFonts = /* @__PURE__ */ Object.create(null), this.cssStyle = null, this.forceDataSchema = !!Y, this._operatorIdMapping = [];
                for (const te in p.OPS) this._operatorIdMapping[p.OPS[te]] = te;
              }
              getObject(O, q = null) {
                return typeof O == "string" ? O.startsWith("g_") ? this.commonObjs.get(O) : this.objs.get(O) : q;
              }
              save() {
                this.transformStack.push(this.transformMatrix);
                const O = this.current;
                this.extraStack.push(O), this.current = O.clone();
              }
              restore() {
                this.transformMatrix = this.transformStack.pop(), this.current = this.extraStack.pop(), this.pendingClip = null, this.tgrp = null;
              }
              group(O) {
                this.save(), this.executeOpTree(O), this.restore();
              }
              loadDependencies(O) {
                const q = O.fnArray, Y = O.argsArray;
                for (let te = 0, ne = q.length; te < ne; te++) if (q[te] === p.OPS.dependency) for (const le of Y[te]) {
                  const ce = le.startsWith("g_") ? this.commonObjs : this.objs, fe = new Promise((ue) => {
                    ce.get(le, ue);
                  });
                  this.current.dependencies.push(fe);
                }
                return Promise.all(this.current.dependencies);
              }
              transform(O, q, Y, te, ne, le) {
                const ce = [
                  O,
                  q,
                  Y,
                  te,
                  ne,
                  le
                ];
                this.transformMatrix = p.Util.transform(this.transformMatrix, ce), this.tgrp = null;
              }
              getSVG(O, q) {
                this.viewport = q;
                const Y = this._initialize(q);
                return this.loadDependencies(O).then(() => (this.transformMatrix = p.IDENTITY_MATRIX, this.executeOpTree(this.convertOpList(O)), Y));
              }
              convertOpList(O) {
                const q = this._operatorIdMapping, Y = O.argsArray, te = O.fnArray, ne = [];
                for (let le = 0, ce = te.length; le < ce; le++) {
                  const fe = te[le];
                  ne.push({
                    fnId: fe,
                    fn: q[fe],
                    args: Y[le]
                  });
                }
                return w(ne);
              }
              executeOpTree(O) {
                for (const q of O) {
                  const Y = q.fn, te = q.fnId, ne = q.args;
                  switch (te | 0) {
                    case p.OPS.beginText:
                      this.beginText();
                      break;
                    case p.OPS.dependency:
                      break;
                    case p.OPS.setLeading:
                      this.setLeading(ne);
                      break;
                    case p.OPS.setLeadingMoveText:
                      this.setLeadingMoveText(ne[0], ne[1]);
                      break;
                    case p.OPS.setFont:
                      this.setFont(ne);
                      break;
                    case p.OPS.showText:
                      this.showText(ne[0]);
                      break;
                    case p.OPS.showSpacedText:
                      this.showText(ne[0]);
                      break;
                    case p.OPS.endText:
                      this.endText();
                      break;
                    case p.OPS.moveText:
                      this.moveText(ne[0], ne[1]);
                      break;
                    case p.OPS.setCharSpacing:
                      this.setCharSpacing(ne[0]);
                      break;
                    case p.OPS.setWordSpacing:
                      this.setWordSpacing(ne[0]);
                      break;
                    case p.OPS.setHScale:
                      this.setHScale(ne[0]);
                      break;
                    case p.OPS.setTextMatrix:
                      this.setTextMatrix(ne[0], ne[1], ne[2], ne[3], ne[4], ne[5]);
                      break;
                    case p.OPS.setTextRise:
                      this.setTextRise(ne[0]);
                      break;
                    case p.OPS.setTextRenderingMode:
                      this.setTextRenderingMode(ne[0]);
                      break;
                    case p.OPS.setLineWidth:
                      this.setLineWidth(ne[0]);
                      break;
                    case p.OPS.setLineJoin:
                      this.setLineJoin(ne[0]);
                      break;
                    case p.OPS.setLineCap:
                      this.setLineCap(ne[0]);
                      break;
                    case p.OPS.setMiterLimit:
                      this.setMiterLimit(ne[0]);
                      break;
                    case p.OPS.setFillRGBColor:
                      this.setFillRGBColor(ne[0], ne[1], ne[2]);
                      break;
                    case p.OPS.setStrokeRGBColor:
                      this.setStrokeRGBColor(ne[0], ne[1], ne[2]);
                      break;
                    case p.OPS.setStrokeColorN:
                      this.setStrokeColorN(ne);
                      break;
                    case p.OPS.setFillColorN:
                      this.setFillColorN(ne);
                      break;
                    case p.OPS.shadingFill:
                      this.shadingFill(ne[0]);
                      break;
                    case p.OPS.setDash:
                      this.setDash(ne[0], ne[1]);
                      break;
                    case p.OPS.setRenderingIntent:
                      this.setRenderingIntent(ne[0]);
                      break;
                    case p.OPS.setFlatness:
                      this.setFlatness(ne[0]);
                      break;
                    case p.OPS.setGState:
                      this.setGState(ne[0]);
                      break;
                    case p.OPS.fill:
                      this.fill();
                      break;
                    case p.OPS.eoFill:
                      this.eoFill();
                      break;
                    case p.OPS.stroke:
                      this.stroke();
                      break;
                    case p.OPS.fillStroke:
                      this.fillStroke();
                      break;
                    case p.OPS.eoFillStroke:
                      this.eoFillStroke();
                      break;
                    case p.OPS.clip:
                      this.clip("nonzero");
                      break;
                    case p.OPS.eoClip:
                      this.clip("evenodd");
                      break;
                    case p.OPS.paintSolidColorImageMask:
                      this.paintSolidColorImageMask();
                      break;
                    case p.OPS.paintImageXObject:
                      this.paintImageXObject(ne[0]);
                      break;
                    case p.OPS.paintInlineImageXObject:
                      this.paintInlineImageXObject(ne[0]);
                      break;
                    case p.OPS.paintImageMaskXObject:
                      this.paintImageMaskXObject(ne[0]);
                      break;
                    case p.OPS.paintFormXObjectBegin:
                      this.paintFormXObjectBegin(ne[0], ne[1]);
                      break;
                    case p.OPS.paintFormXObjectEnd:
                      this.paintFormXObjectEnd();
                      break;
                    case p.OPS.closePath:
                      this.closePath();
                      break;
                    case p.OPS.closeStroke:
                      this.closeStroke();
                      break;
                    case p.OPS.closeFillStroke:
                      this.closeFillStroke();
                      break;
                    case p.OPS.closeEOFillStroke:
                      this.closeEOFillStroke();
                      break;
                    case p.OPS.nextLine:
                      this.nextLine();
                      break;
                    case p.OPS.transform:
                      this.transform(ne[0], ne[1], ne[2], ne[3], ne[4], ne[5]);
                      break;
                    case p.OPS.constructPath:
                      this.constructPath(ne[0], ne[1]);
                      break;
                    case p.OPS.endPath:
                      this.endPath();
                      break;
                    case 92:
                      this.group(q.items);
                      break;
                    default:
                      (0, p.warn)(`Unimplemented operator ${Y}`);
                      break;
                  }
                }
              }
              setWordSpacing(O) {
                this.current.wordSpacing = O;
              }
              setCharSpacing(O) {
                this.current.charSpacing = O;
              }
              nextLine() {
                this.moveText(0, this.current.leading);
              }
              setTextMatrix(O, q, Y, te, ne, le) {
                const ce = this.current;
                ce.textMatrix = ce.lineMatrix = [
                  O,
                  q,
                  Y,
                  te,
                  ne,
                  le
                ], ce.textMatrixScale = Math.hypot(O, q), ce.x = ce.lineX = 0, ce.y = ce.lineY = 0, ce.xcoords = [], ce.ycoords = [], ce.tspan = this.svgFactory.createElement("svg:tspan"), ce.tspan.setAttributeNS(null, "font-family", ce.fontFamily), ce.tspan.setAttributeNS(null, "font-size", `${S(ce.fontSize)}px`), ce.tspan.setAttributeNS(null, "y", S(-ce.y)), ce.txtElement = this.svgFactory.createElement("svg:text"), ce.txtElement.append(ce.tspan);
              }
              beginText() {
                const O = this.current;
                O.x = O.lineX = 0, O.y = O.lineY = 0, O.textMatrix = p.IDENTITY_MATRIX, O.lineMatrix = p.IDENTITY_MATRIX, O.textMatrixScale = 1, O.tspan = this.svgFactory.createElement("svg:tspan"), O.txtElement = this.svgFactory.createElement("svg:text"), O.txtgrp = this.svgFactory.createElement("svg:g"), O.xcoords = [], O.ycoords = [];
              }
              moveText(O, q) {
                const Y = this.current;
                Y.x = Y.lineX += O, Y.y = Y.lineY += q, Y.xcoords = [], Y.ycoords = [], Y.tspan = this.svgFactory.createElement("svg:tspan"), Y.tspan.setAttributeNS(null, "font-family", Y.fontFamily), Y.tspan.setAttributeNS(null, "font-size", `${S(Y.fontSize)}px`), Y.tspan.setAttributeNS(null, "y", S(-Y.y));
              }
              showText(O) {
                const q = this.current, Y = q.font, te = q.fontSize;
                if (te === 0) return;
                const ne = q.fontSizeScale, le = q.charSpacing, ce = q.wordSpacing, fe = q.fontDirection, ue = q.textHScale * fe, ge = Y.vertical, me = ge ? 1 : -1, se = Y.defaultVMetrics, oe = te * q.fontMatrix[0];
                let pe = 0;
                for (const be of O) {
                  if (be === null) {
                    pe += fe * ce;
                    continue;
                  } else if (typeof be == "number") {
                    pe += me * be * te / 1e3;
                    continue;
                  }
                  const Ae = (be.isSpace ? ce : 0) + le, ye = be.fontChar;
                  let _e, we, ve = be.width;
                  if (ge) {
                    let Re;
                    const $e = be.vmetric || se;
                    Re = be.vmetric ? $e[1] : ve * 0.5, Re = -Re * oe;
                    const Pe = $e[2] * oe;
                    ve = $e ? -$e[0] : ve, _e = Re / ne, we = (pe + Pe) / ne;
                  } else _e = pe / ne, we = 0;
                  (be.isInFont || Y.missingFile) && (q.xcoords.push(q.x + _e), ge && q.ycoords.push(-q.y + we), q.tspan.textContent += ye);
                  const Se = ge ? ve * oe - Ae * fe : ve * oe + Ae * fe;
                  pe += Se;
                }
                q.tspan.setAttributeNS(null, "x", q.xcoords.map(S).join(" ")), ge ? q.tspan.setAttributeNS(null, "y", q.ycoords.map(S).join(" ")) : q.tspan.setAttributeNS(null, "y", S(-q.y)), ge ? q.y -= pe : q.x += pe * ue, q.tspan.setAttributeNS(null, "font-family", q.fontFamily), q.tspan.setAttributeNS(null, "font-size", `${S(q.fontSize)}px`), q.fontStyle !== m.fontStyle && q.tspan.setAttributeNS(null, "font-style", q.fontStyle), q.fontWeight !== m.fontWeight && q.tspan.setAttributeNS(null, "font-weight", q.fontWeight);
                const xe = q.textRenderingMode & p.TextRenderingMode.FILL_STROKE_MASK;
                if (xe === p.TextRenderingMode.FILL || xe === p.TextRenderingMode.FILL_STROKE ? (q.fillColor !== m.fillColor && q.tspan.setAttributeNS(null, "fill", q.fillColor), q.fillAlpha < 1 && q.tspan.setAttributeNS(null, "fill-opacity", q.fillAlpha)) : q.textRenderingMode === p.TextRenderingMode.ADD_TO_PATH ? q.tspan.setAttributeNS(null, "fill", "transparent") : q.tspan.setAttributeNS(null, "fill", "none"), xe === p.TextRenderingMode.STROKE || xe === p.TextRenderingMode.FILL_STROKE) {
                  const be = 1 / (q.textMatrixScale || 1);
                  this._setStrokeAttributes(q.tspan, be);
                }
                let ie = q.textMatrix;
                q.textRise !== 0 && (ie = ie.slice(), ie[5] += q.textRise), q.txtElement.setAttributeNS(null, "transform", `${C(ie)} scale(${S(ue)}, -1)`), q.txtElement.setAttributeNS(h, "xml:space", "preserve"), q.txtElement.append(q.tspan), q.txtgrp.append(q.txtElement), this._ensureTransformGroup().append(q.txtElement);
              }
              setLeadingMoveText(O, q) {
                this.setLeading(-q), this.moveText(O, q);
              }
              addFontStyle(O) {
                if (!O.data) throw new Error('addFontStyle: No font data available, ensure that the "fontExtraProperties" API parameter is set.');
                this.cssStyle || (this.cssStyle = this.svgFactory.createElement("svg:style"), this.cssStyle.setAttributeNS(null, "type", "text/css"), this.defs.append(this.cssStyle));
                const q = b(O.data, O.mimetype, this.forceDataSchema);
                this.cssStyle.textContent += `@font-face { font-family: "${O.loadedName}"; src: url(${q}); }
`;
              }
              setFont(O) {
                const q = this.current, Y = this.commonObjs.get(O[0]);
                let te = O[1];
                q.font = Y, this.embedFonts && !Y.missingFile && !this.embeddedFonts[Y.loadedName] && (this.addFontStyle(Y), this.embeddedFonts[Y.loadedName] = Y), q.fontMatrix = Y.fontMatrix || p.FONT_IDENTITY_MATRIX;
                let ne = "normal";
                Y.black ? ne = "900" : Y.bold && (ne = "bold");
                const le = Y.italic ? "italic" : "normal";
                te < 0 ? (te = -te, q.fontDirection = -1) : q.fontDirection = 1, q.fontSize = te, q.fontFamily = Y.loadedName, q.fontWeight = ne, q.fontStyle = le, q.tspan = this.svgFactory.createElement("svg:tspan"), q.tspan.setAttributeNS(null, "y", S(-q.y)), q.xcoords = [], q.ycoords = [];
              }
              endText() {
                var _a;
                const O = this.current;
                O.textRenderingMode & p.TextRenderingMode.ADD_TO_PATH_FLAG && ((_a = O.txtElement) == null ? void 0 : _a.hasChildNodes()) && (O.element = O.txtElement, this.clip("nonzero"), this.endPath());
              }
              setLineWidth(O) {
                O > 0 && (this.current.lineWidth = O);
              }
              setLineCap(O) {
                this.current.lineCap = v[O];
              }
              setLineJoin(O) {
                this.current.lineJoin = A[O];
              }
              setMiterLimit(O) {
                this.current.miterLimit = O;
              }
              setStrokeAlpha(O) {
                this.current.strokeAlpha = O;
              }
              setStrokeRGBColor(O, q, Y) {
                this.current.strokeColor = p.Util.makeHexColor(O, q, Y);
              }
              setFillAlpha(O) {
                this.current.fillAlpha = O;
              }
              setFillRGBColor(O, q, Y) {
                this.current.fillColor = p.Util.makeHexColor(O, q, Y), this.current.tspan = this.svgFactory.createElement("svg:tspan"), this.current.xcoords = [], this.current.ycoords = [];
              }
              setStrokeColorN(O) {
                this.current.strokeColor = this._makeColorN_Pattern(O);
              }
              setFillColorN(O) {
                this.current.fillColor = this._makeColorN_Pattern(O);
              }
              shadingFill(O) {
                const { width: q, height: Y } = this.viewport, te = p.Util.inverseTransform(this.transformMatrix), [ne, le, ce, fe] = p.Util.getAxialAlignedBoundingBox([
                  0,
                  0,
                  q,
                  Y
                ], te), ue = this.svgFactory.createElement("svg:rect");
                ue.setAttributeNS(null, "x", ne), ue.setAttributeNS(null, "y", le), ue.setAttributeNS(null, "width", ce - ne), ue.setAttributeNS(null, "height", fe - le), ue.setAttributeNS(null, "fill", this._makeShadingPattern(O)), this.current.fillAlpha < 1 && ue.setAttributeNS(null, "fill-opacity", this.current.fillAlpha), this._ensureTransformGroup().append(ue);
              }
              _makeColorN_Pattern(O) {
                return O[0] === "TilingPattern" ? this._makeTilingPattern(O) : this._makeShadingPattern(O);
              }
              _makeTilingPattern(O) {
                const q = O[1], Y = O[2], te = O[3] || p.IDENTITY_MATRIX, [ne, le, ce, fe] = O[4], ue = O[5], ge = O[6], me = O[7], se = `shading${M++}`, [oe, pe, xe, ie] = p.Util.normalizeRect([
                  ...p.Util.applyTransform([
                    ne,
                    le
                  ], te),
                  ...p.Util.applyTransform([
                    ce,
                    fe
                  ], te)
                ]), [be, Ae] = p.Util.singularValueDecompose2dScale(te), ye = ue * be, _e = ge * Ae, we = this.svgFactory.createElement("svg:pattern");
                we.setAttributeNS(null, "id", se), we.setAttributeNS(null, "patternUnits", "userSpaceOnUse"), we.setAttributeNS(null, "width", ye), we.setAttributeNS(null, "height", _e), we.setAttributeNS(null, "x", `${oe}`), we.setAttributeNS(null, "y", `${pe}`);
                const ve = this.svg, Se = this.transformMatrix, Re = this.current.fillColor, $e = this.current.strokeColor, Pe = this.svgFactory.create(xe - oe, ie - pe);
                if (this.svg = Pe, this.transformMatrix = te, me === 2) {
                  const Te = p.Util.makeHexColor(...q);
                  this.current.fillColor = Te, this.current.strokeColor = Te;
                }
                return this.executeOpTree(this.convertOpList(Y)), this.svg = ve, this.transformMatrix = Se, this.current.fillColor = Re, this.current.strokeColor = $e, we.append(Pe.childNodes[0]), this.defs.append(we), `url(#${se})`;
              }
              _makeShadingPattern(O) {
                switch (typeof O == "string" && (O = this.objs.get(O)), O[0]) {
                  case "RadialAxial":
                    const q = `shading${M++}`, Y = O[3];
                    let te;
                    switch (O[1]) {
                      case "axial":
                        const ne = O[4], le = O[5];
                        te = this.svgFactory.createElement("svg:linearGradient"), te.setAttributeNS(null, "id", q), te.setAttributeNS(null, "gradientUnits", "userSpaceOnUse"), te.setAttributeNS(null, "x1", ne[0]), te.setAttributeNS(null, "y1", ne[1]), te.setAttributeNS(null, "x2", le[0]), te.setAttributeNS(null, "y2", le[1]);
                        break;
                      case "radial":
                        const ce = O[4], fe = O[5], ue = O[6], ge = O[7];
                        te = this.svgFactory.createElement("svg:radialGradient"), te.setAttributeNS(null, "id", q), te.setAttributeNS(null, "gradientUnits", "userSpaceOnUse"), te.setAttributeNS(null, "cx", fe[0]), te.setAttributeNS(null, "cy", fe[1]), te.setAttributeNS(null, "r", ge), te.setAttributeNS(null, "fx", ce[0]), te.setAttributeNS(null, "fy", ce[1]), te.setAttributeNS(null, "fr", ue);
                        break;
                      default:
                        throw new Error(`Unknown RadialAxial type: ${O[1]}`);
                    }
                    for (const ne of Y) {
                      const le = this.svgFactory.createElement("svg:stop");
                      le.setAttributeNS(null, "offset", ne[0]), le.setAttributeNS(null, "stop-color", ne[1]), te.append(le);
                    }
                    return this.defs.append(te), `url(#${q})`;
                  case "Mesh":
                    return (0, p.warn)("Unimplemented pattern Mesh"), null;
                  case "Dummy":
                    return "hotpink";
                  default:
                    throw new Error(`Unknown IR type: ${O[0]}`);
                }
              }
              setDash(O, q) {
                this.current.dashArray = O, this.current.dashPhase = q;
              }
              constructPath(O, q) {
                const Y = this.current;
                let te = Y.x, ne = Y.y, le = [], ce = 0;
                for (const fe of O) switch (fe | 0) {
                  case p.OPS.rectangle:
                    te = q[ce++], ne = q[ce++];
                    const ue = q[ce++], ge = q[ce++], me = te + ue, se = ne + ge;
                    le.push("M", S(te), S(ne), "L", S(me), S(ne), "L", S(me), S(se), "L", S(te), S(se), "Z");
                    break;
                  case p.OPS.moveTo:
                    te = q[ce++], ne = q[ce++], le.push("M", S(te), S(ne));
                    break;
                  case p.OPS.lineTo:
                    te = q[ce++], ne = q[ce++], le.push("L", S(te), S(ne));
                    break;
                  case p.OPS.curveTo:
                    te = q[ce + 4], ne = q[ce + 5], le.push("C", S(q[ce]), S(q[ce + 1]), S(q[ce + 2]), S(q[ce + 3]), S(te), S(ne)), ce += 6;
                    break;
                  case p.OPS.curveTo2:
                    le.push("C", S(te), S(ne), S(q[ce]), S(q[ce + 1]), S(q[ce + 2]), S(q[ce + 3])), te = q[ce + 2], ne = q[ce + 3], ce += 4;
                    break;
                  case p.OPS.curveTo3:
                    te = q[ce + 2], ne = q[ce + 3], le.push("C", S(q[ce]), S(q[ce + 1]), S(te), S(ne), S(te), S(ne)), ce += 4;
                    break;
                  case p.OPS.closePath:
                    le.push("Z");
                    break;
                }
                le = le.join(" "), Y.path && O.length > 0 && O[0] !== p.OPS.rectangle && O[0] !== p.OPS.moveTo ? le = Y.path.getAttributeNS(null, "d") + le : (Y.path = this.svgFactory.createElement("svg:path"), this._ensureTransformGroup().append(Y.path)), Y.path.setAttributeNS(null, "d", le), Y.path.setAttributeNS(null, "fill", "none"), Y.element = Y.path, Y.setCurrentPoint(te, ne);
              }
              endPath() {
                const O = this.current;
                if (O.path = null, !this.pendingClip) return;
                if (!O.element) {
                  this.pendingClip = null;
                  return;
                }
                const q = `clippath${_++}`, Y = this.svgFactory.createElement("svg:clipPath");
                Y.setAttributeNS(null, "id", q), Y.setAttributeNS(null, "transform", C(this.transformMatrix));
                const te = O.element.cloneNode(true);
                if (this.pendingClip === "evenodd" ? te.setAttributeNS(null, "clip-rule", "evenodd") : te.setAttributeNS(null, "clip-rule", "nonzero"), this.pendingClip = null, Y.append(te), this.defs.append(Y), O.activeClipUrl) {
                  O.clipGroup = null;
                  for (const ne of this.extraStack) ne.clipGroup = null;
                  Y.setAttributeNS(null, "clip-path", O.activeClipUrl);
                }
                O.activeClipUrl = `url(#${q})`, this.tgrp = null;
              }
              clip(O) {
                this.pendingClip = O;
              }
              closePath() {
                const O = this.current;
                if (O.path) {
                  const q = `${O.path.getAttributeNS(null, "d")}Z`;
                  O.path.setAttributeNS(null, "d", q);
                }
              }
              setLeading(O) {
                this.current.leading = -O;
              }
              setTextRise(O) {
                this.current.textRise = O;
              }
              setTextRenderingMode(O) {
                this.current.textRenderingMode = O;
              }
              setHScale(O) {
                this.current.textHScale = O / 100;
              }
              setRenderingIntent(O) {
              }
              setFlatness(O) {
              }
              setGState(O) {
                for (const [q, Y] of O) switch (q) {
                  case "LW":
                    this.setLineWidth(Y);
                    break;
                  case "LC":
                    this.setLineCap(Y);
                    break;
                  case "LJ":
                    this.setLineJoin(Y);
                    break;
                  case "ML":
                    this.setMiterLimit(Y);
                    break;
                  case "D":
                    this.setDash(Y[0], Y[1]);
                    break;
                  case "RI":
                    this.setRenderingIntent(Y);
                    break;
                  case "FL":
                    this.setFlatness(Y);
                    break;
                  case "Font":
                    this.setFont(Y);
                    break;
                  case "CA":
                    this.setStrokeAlpha(Y);
                    break;
                  case "ca":
                    this.setFillAlpha(Y);
                    break;
                  default:
                    (0, p.warn)(`Unimplemented graphic state operator ${q}`);
                    break;
                }
              }
              fill() {
                const O = this.current;
                O.element && (O.element.setAttributeNS(null, "fill", O.fillColor), O.element.setAttributeNS(null, "fill-opacity", O.fillAlpha), this.endPath());
              }
              stroke() {
                const O = this.current;
                O.element && (this._setStrokeAttributes(O.element), O.element.setAttributeNS(null, "fill", "none"), this.endPath());
              }
              _setStrokeAttributes(O, q = 1) {
                const Y = this.current;
                let te = Y.dashArray;
                q !== 1 && te.length > 0 && (te = te.map(function(ne) {
                  return q * ne;
                })), O.setAttributeNS(null, "stroke", Y.strokeColor), O.setAttributeNS(null, "stroke-opacity", Y.strokeAlpha), O.setAttributeNS(null, "stroke-miterlimit", S(Y.miterLimit)), O.setAttributeNS(null, "stroke-linecap", Y.lineCap), O.setAttributeNS(null, "stroke-linejoin", Y.lineJoin), O.setAttributeNS(null, "stroke-width", S(q * Y.lineWidth) + "px"), O.setAttributeNS(null, "stroke-dasharray", te.map(S).join(" ")), O.setAttributeNS(null, "stroke-dashoffset", S(q * Y.dashPhase) + "px");
              }
              eoFill() {
                var _a;
                (_a = this.current.element) == null ? void 0 : _a.setAttributeNS(null, "fill-rule", "evenodd"), this.fill();
              }
              fillStroke() {
                this.stroke(), this.fill();
              }
              eoFillStroke() {
                var _a;
                (_a = this.current.element) == null ? void 0 : _a.setAttributeNS(null, "fill-rule", "evenodd"), this.fillStroke();
              }
              closeStroke() {
                this.closePath(), this.stroke();
              }
              closeFillStroke() {
                this.closePath(), this.fillStroke();
              }
              closeEOFillStroke() {
                this.closePath(), this.eoFillStroke();
              }
              paintSolidColorImageMask() {
                const O = this.svgFactory.createElement("svg:rect");
                O.setAttributeNS(null, "x", "0"), O.setAttributeNS(null, "y", "0"), O.setAttributeNS(null, "width", "1px"), O.setAttributeNS(null, "height", "1px"), O.setAttributeNS(null, "fill", this.current.fillColor), this._ensureTransformGroup().append(O);
              }
              paintImageXObject(O) {
                const q = this.getObject(O);
                if (!q) {
                  (0, p.warn)(`Dependent image with object ID ${O} is not ready yet`);
                  return;
                }
                this.paintInlineImageXObject(q);
              }
              paintInlineImageXObject(O, q) {
                const Y = O.width, te = O.height, ne = E(O, this.forceDataSchema, !!q), le = this.svgFactory.createElement("svg:rect");
                le.setAttributeNS(null, "x", "0"), le.setAttributeNS(null, "y", "0"), le.setAttributeNS(null, "width", S(Y)), le.setAttributeNS(null, "height", S(te)), this.current.element = le, this.clip("nonzero");
                const ce = this.svgFactory.createElement("svg:image");
                ce.setAttributeNS(g, "xlink:href", ne), ce.setAttributeNS(null, "x", "0"), ce.setAttributeNS(null, "y", S(-te)), ce.setAttributeNS(null, "width", S(Y) + "px"), ce.setAttributeNS(null, "height", S(te) + "px"), ce.setAttributeNS(null, "transform", `scale(${S(1 / Y)} ${S(-1 / te)})`), q ? q.append(ce) : this._ensureTransformGroup().append(ce);
              }
              paintImageMaskXObject(O) {
                const q = this.getObject(O.data, O);
                if (q.bitmap) {
                  (0, p.warn)("paintImageMaskXObject: ImageBitmap support is not implemented, ensure that the `isOffscreenCanvasSupported` API parameter is disabled.");
                  return;
                }
                const Y = this.current, te = q.width, ne = q.height, le = Y.fillColor;
                Y.maskId = `mask${R++}`;
                const ce = this.svgFactory.createElement("svg:mask");
                ce.setAttributeNS(null, "id", Y.maskId);
                const fe = this.svgFactory.createElement("svg:rect");
                fe.setAttributeNS(null, "x", "0"), fe.setAttributeNS(null, "y", "0"), fe.setAttributeNS(null, "width", S(te)), fe.setAttributeNS(null, "height", S(ne)), fe.setAttributeNS(null, "fill", le), fe.setAttributeNS(null, "mask", `url(#${Y.maskId})`), this.defs.append(ce), this._ensureTransformGroup().append(fe), this.paintInlineImageXObject(q, ce);
              }
              paintFormXObjectBegin(O, q) {
                if (Array.isArray(O) && O.length === 6 && this.transform(O[0], O[1], O[2], O[3], O[4], O[5]), q) {
                  const Y = q[2] - q[0], te = q[3] - q[1], ne = this.svgFactory.createElement("svg:rect");
                  ne.setAttributeNS(null, "x", q[0]), ne.setAttributeNS(null, "y", q[1]), ne.setAttributeNS(null, "width", S(Y)), ne.setAttributeNS(null, "height", S(te)), this.current.element = ne, this.clip("nonzero"), this.endPath();
                }
              }
              paintFormXObjectEnd() {
              }
              _initialize(O) {
                const q = this.svgFactory.create(O.width, O.height), Y = this.svgFactory.createElement("svg:defs");
                q.append(Y), this.defs = Y;
                const te = this.svgFactory.createElement("svg:g");
                return te.setAttributeNS(null, "transform", C(O.transform)), q.append(te), this.svg = te, q;
              }
              _ensureClipGroup() {
                if (!this.current.clipGroup) {
                  const O = this.svgFactory.createElement("svg:g");
                  O.setAttributeNS(null, "clip-path", this.current.activeClipUrl), this.svg.append(O), this.current.clipGroup = O;
                }
                return this.current.clipGroup;
              }
              _ensureTransformGroup() {
                return this.tgrp || (this.tgrp = this.svgFactory.createElement("svg:g"), this.tgrp.setAttributeNS(null, "transform", C(this.transformMatrix)), this.current.activeClipUrl ? this._ensureClipGroup().append(this.tgrp) : this.svg.append(this.tgrp)), this.tgrp;
              }
            }
            u.SVGGraphics = T;
          }),
          ((i, u) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.XfaText = void 0;
            class d {
              static textContent(p) {
                const m = [], h = {
                  items: m,
                  styles: /* @__PURE__ */ Object.create(null)
                };
                function g(v) {
                  var _a;
                  if (!v) return;
                  let A = null;
                  const b = v.name;
                  if (b === "#text") A = v.value;
                  else if (d.shouldBuildText(b)) ((_a = v == null ? void 0 : v.attributes) == null ? void 0 : _a.textContent) ? A = v.attributes.textContent : v.value && (A = v.value);
                  else return;
                  if (A !== null && m.push({
                    str: A
                  }), !!v.children) for (const E of v.children) g(E);
                }
                return g(p), h;
              }
              static shouldBuildText(p) {
                return !(p === "textarea" || p === "input" || p === "option" || p === "select");
              }
            }
            u.XfaText = d;
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.TextLayerRenderTask = void 0, u.renderTextLayer = C, u.updateTextLayer = _;
            var f = d(1), p = d(6);
            const m = 1e5, h = 30, g = 0.8, v = /* @__PURE__ */ new Map();
            function A(R, M) {
              let T;
              if (M && f.FeatureTest.isOffscreenCanvasSupported) T = new OffscreenCanvas(R, R).getContext("2d", {
                alpha: false
              });
              else {
                const D = document.createElement("canvas");
                D.width = D.height = R, T = D.getContext("2d", {
                  alpha: false
                });
              }
              return T;
            }
            function b(R, M) {
              const T = v.get(R);
              if (T) return T;
              const D = A(h, M);
              D.font = `${h}px ${R}`;
              const O = D.measureText("");
              let q = O.fontBoundingBoxAscent, Y = Math.abs(O.fontBoundingBoxDescent);
              if (q) {
                const ne = q / (q + Y);
                return v.set(R, ne), D.canvas.width = D.canvas.height = 0, ne;
              }
              D.strokeStyle = "red", D.clearRect(0, 0, h, h), D.strokeText("g", 0, 0);
              let te = D.getImageData(0, 0, h, h).data;
              Y = 0;
              for (let ne = te.length - 1 - 3; ne >= 0; ne -= 4) if (te[ne] > 0) {
                Y = Math.ceil(ne / 4 / h);
                break;
              }
              D.clearRect(0, 0, h, h), D.strokeText("A", 0, h), te = D.getImageData(0, 0, h, h).data, q = 0;
              for (let ne = 0, le = te.length; ne < le; ne += 4) if (te[ne] > 0) {
                q = h - Math.floor(ne / 4 / h);
                break;
              }
              if (D.canvas.width = D.canvas.height = 0, q) {
                const ne = q / (q + Y);
                return v.set(R, ne), ne;
              }
              return v.set(R, g), g;
            }
            function E(R, M, T) {
              const D = document.createElement("span"), O = {
                angle: 0,
                canvasWidth: 0,
                hasText: M.str !== "",
                hasEOL: M.hasEOL,
                fontSize: 0
              };
              R._textDivs.push(D);
              const q = f.Util.transform(R._transform, M.transform);
              let Y = Math.atan2(q[1], q[0]);
              const te = T[M.fontName];
              te.vertical && (Y += Math.PI / 2);
              const ne = Math.hypot(q[2], q[3]), le = ne * b(te.fontFamily, R._isOffscreenCanvasSupported);
              let ce, fe;
              Y === 0 ? (ce = q[4], fe = q[5] - le) : (ce = q[4] + le * Math.sin(Y), fe = q[5] - le * Math.cos(Y));
              const ue = "calc(var(--scale-factor)*", ge = D.style;
              R._container === R._rootContainer ? (ge.left = `${(100 * ce / R._pageWidth).toFixed(2)}%`, ge.top = `${(100 * fe / R._pageHeight).toFixed(2)}%`) : (ge.left = `${ue}${ce.toFixed(2)}px)`, ge.top = `${ue}${fe.toFixed(2)}px)`), ge.fontSize = `${ue}${ne.toFixed(2)}px)`, ge.fontFamily = te.fontFamily, O.fontSize = ne, D.setAttribute("role", "presentation"), D.textContent = M.str, D.dir = M.dir, R._fontInspectorEnabled && (D.dataset.fontName = M.fontName), Y !== 0 && (O.angle = Y * (180 / Math.PI));
              let me = false;
              if (M.str.length > 1) me = true;
              else if (M.str !== " " && M.transform[0] !== M.transform[3]) {
                const se = Math.abs(M.transform[0]), oe = Math.abs(M.transform[3]);
                se !== oe && Math.max(se, oe) / Math.min(se, oe) > 1.5 && (me = true);
              }
              me && (O.canvasWidth = te.vertical ? M.height : M.width), R._textDivProperties.set(D, O), R._isReadableStream && R._layoutText(D);
            }
            function j(R) {
              const { div: M, scale: T, properties: D, ctx: O, prevFontSize: q, prevFontFamily: Y } = R, { style: te } = M;
              let ne = "";
              if (D.canvasWidth !== 0 && D.hasText) {
                const { fontFamily: le } = te, { canvasWidth: ce, fontSize: fe } = D;
                (q !== fe || Y !== le) && (O.font = `${fe * T}px ${le}`, R.prevFontSize = fe, R.prevFontFamily = le);
                const { width: ue } = O.measureText(M.textContent);
                ue > 0 && (ne = `scaleX(${ce * T / ue})`);
              }
              D.angle !== 0 && (ne = `rotate(${D.angle}deg) ${ne}`), ne.length > 0 && (te.transform = ne);
            }
            function w(R) {
              if (R._canceled) return;
              const M = R._textDivs, T = R._capability;
              if (M.length > m) {
                T.resolve();
                return;
              }
              if (!R._isReadableStream) for (const O of M) R._layoutText(O);
              T.resolve();
            }
            class S {
              constructor({ textContentSource: M, container: T, viewport: D, textDivs: O, textDivProperties: q, textContentItemsStr: Y, isOffscreenCanvasSupported: te }) {
                var _a;
                this._textContentSource = M, this._isReadableStream = M instanceof ReadableStream, this._container = this._rootContainer = T, this._textDivs = O || [], this._textContentItemsStr = Y || [], this._isOffscreenCanvasSupported = te, this._fontInspectorEnabled = !!((_a = globalThis.FontInspector) == null ? void 0 : _a.enabled), this._reader = null, this._textDivProperties = q || /* @__PURE__ */ new WeakMap(), this._canceled = false, this._capability = new f.PromiseCapability(), this._layoutTextParams = {
                  prevFontSize: null,
                  prevFontFamily: null,
                  div: null,
                  scale: D.scale * (globalThis.devicePixelRatio || 1),
                  properties: null,
                  ctx: A(0, te)
                };
                const { pageWidth: ne, pageHeight: le, pageX: ce, pageY: fe } = D.rawDims;
                this._transform = [
                  1,
                  0,
                  0,
                  -1,
                  -ce,
                  fe + le
                ], this._pageWidth = ne, this._pageHeight = le, (0, p.setLayerDimensions)(T, D), this._capability.promise.finally(() => {
                  this._layoutTextParams = null;
                }).catch(() => {
                });
              }
              get promise() {
                return this._capability.promise;
              }
              cancel() {
                this._canceled = true, this._reader && (this._reader.cancel(new f.AbortException("TextLayer task cancelled.")).catch(() => {
                }), this._reader = null), this._capability.reject(new f.AbortException("TextLayer task cancelled."));
              }
              _processItems(M, T) {
                for (const D of M) {
                  if (D.str === void 0) {
                    if (D.type === "beginMarkedContentProps" || D.type === "beginMarkedContent") {
                      const O = this._container;
                      this._container = document.createElement("span"), this._container.classList.add("markedContent"), D.id !== null && this._container.setAttribute("id", `${D.id}`), O.append(this._container);
                    } else D.type === "endMarkedContent" && (this._container = this._container.parentNode);
                    continue;
                  }
                  this._textContentItemsStr.push(D.str), E(this, D, T);
                }
              }
              _layoutText(M) {
                const T = this._layoutTextParams.properties = this._textDivProperties.get(M);
                if (this._layoutTextParams.div = M, j(this._layoutTextParams), T.hasText && this._container.append(M), T.hasEOL) {
                  const D = document.createElement("br");
                  D.setAttribute("role", "presentation"), this._container.append(D);
                }
              }
              _render() {
                const M = new f.PromiseCapability();
                let T = /* @__PURE__ */ Object.create(null);
                if (this._isReadableStream) {
                  const D = () => {
                    this._reader.read().then(({ value: O, done: q }) => {
                      if (q) {
                        M.resolve();
                        return;
                      }
                      Object.assign(T, O.styles), this._processItems(O.items, T), D();
                    }, M.reject);
                  };
                  this._reader = this._textContentSource.getReader(), D();
                } else if (this._textContentSource) {
                  const { items: D, styles: O } = this._textContentSource;
                  this._processItems(D, O), M.resolve();
                } else throw new Error('No "textContentSource" parameter specified.');
                M.promise.then(() => {
                  T = null, w(this);
                }, this._capability.reject);
              }
            }
            u.TextLayerRenderTask = S;
            function C(R) {
              !R.textContentSource && (R.textContent || R.textContentStream) && ((0, p.deprecated)("The TextLayerRender `textContent`/`textContentStream` parameters will be removed in the future, please use `textContentSource` instead."), R.textContentSource = R.textContent || R.textContentStream);
              const { container: M, viewport: T } = R, D = getComputedStyle(M), O = D.getPropertyValue("visibility"), q = parseFloat(D.getPropertyValue("--scale-factor"));
              O === "visible" && (!q || Math.abs(q - T.scale) > 1e-5) && console.error("The `--scale-factor` CSS-variable must be set, to the same value as `viewport.scale`, either on the `container`-element itself or higher up in the DOM.");
              const Y = new S(R);
              return Y._render(), Y;
            }
            function _({ container: R, viewport: M, textDivs: T, textDivProperties: D, isOffscreenCanvasSupported: O, mustRotate: q = true, mustRescale: Y = true }) {
              if (q && (0, p.setLayerDimensions)(R, {
                rotation: M.rotation
              }), Y) {
                const te = A(0, O), le = {
                  prevFontSize: null,
                  prevFontFamily: null,
                  div: null,
                  scale: M.scale * (globalThis.devicePixelRatio || 1),
                  properties: null,
                  ctx: te
                };
                for (const ce of T) le.properties = D.get(ce), le.div = ce, j(le);
              }
            }
          }),
          ((i, u, d) => {
            var _e, _t2, _r, _n, _o2, _i, _s, _l, _c, _a, _A_instances, p_fn, d_fn, f_fn, m_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.AnnotationEditorLayer = void 0;
            var f = d(1), p = d(4), m = d(28), h = d(33), g = d(6), v = d(34);
            const _A = class _A {
              constructor({ uiManager: E, pageIndex: j, div: w, accessibilityManager: S, annotationLayer: C, viewport: _, l10n: R }) {
                __privateAdd(this, _A_instances);
                __privateAdd(this, _e);
                __privateAdd(this, _t2, false);
                __privateAdd(this, _r, null);
                __privateAdd(this, _n, this.pointerup.bind(this));
                __privateAdd(this, _o2, this.pointerdown.bind(this));
                __privateAdd(this, _i, /* @__PURE__ */ new Map());
                __privateAdd(this, _s, false);
                __privateAdd(this, _l, false);
                __privateAdd(this, _c, false);
                __privateAdd(this, _a);
                const M = [
                  m.FreeTextEditor,
                  h.InkEditor,
                  v.StampEditor
                ];
                if (!_A._initialized) {
                  _A._initialized = true;
                  for (const T of M) T.initialize(R);
                }
                E.registerEditorTypes(M), __privateSet(this, _a, E), this.pageIndex = j, this.div = w, __privateSet(this, _e, S), __privateSet(this, _r, C), this.viewport = _, __privateGet(this, _a).addLayer(this);
              }
              get isEmpty() {
                return __privateGet(this, _i).size === 0;
              }
              updateToolbar(E) {
                __privateGet(this, _a).updateToolbar(E);
              }
              updateMode(E = __privateGet(this, _a).getMode()) {
                __privateMethod(this, _A_instances, m_fn).call(this), E === f.AnnotationEditorType.INK ? (this.addInkEditorIfNeeded(false), this.disableClick()) : this.enableClick(), E !== f.AnnotationEditorType.NONE && (this.div.classList.toggle("freeTextEditing", E === f.AnnotationEditorType.FREETEXT), this.div.classList.toggle("inkEditing", E === f.AnnotationEditorType.INK), this.div.classList.toggle("stampEditing", E === f.AnnotationEditorType.STAMP), this.div.hidden = false);
              }
              addInkEditorIfNeeded(E) {
                if (!E && __privateGet(this, _a).getMode() !== f.AnnotationEditorType.INK) return;
                if (!E) {
                  for (const w of __privateGet(this, _i).values()) if (w.isEmpty()) {
                    w.setInBackground();
                    return;
                  }
                }
                __privateMethod(this, _A_instances, d_fn).call(this, {
                  offsetX: 0,
                  offsetY: 0
                }, false).setInBackground();
              }
              setEditingState(E) {
                __privateGet(this, _a).setEditingState(E);
              }
              addCommands(E) {
                __privateGet(this, _a).addCommands(E);
              }
              enable() {
                this.div.style.pointerEvents = "auto";
                const E = /* @__PURE__ */ new Set();
                for (const w of __privateGet(this, _i).values()) w.enableEditing(), w.annotationElementId && E.add(w.annotationElementId);
                if (!__privateGet(this, _r)) return;
                const j = __privateGet(this, _r).getEditableAnnotations();
                for (const w of j) {
                  if (w.hide(), __privateGet(this, _a).isDeletedAnnotationElement(w.data.id) || E.has(w.data.id)) continue;
                  const S = this.deserialize(w);
                  S && (this.addOrRebuild(S), S.enableEditing());
                }
              }
              disable() {
                var _a2;
                __privateSet(this, _c, true), this.div.style.pointerEvents = "none";
                const E = /* @__PURE__ */ new Set();
                for (const j of __privateGet(this, _i).values()) {
                  if (j.disableEditing(), !j.annotationElementId || j.serialize() !== null) {
                    E.add(j.annotationElementId);
                    continue;
                  }
                  (_a2 = this.getEditableAnnotation(j.annotationElementId)) == null ? void 0 : _a2.show(), j.remove();
                }
                if (__privateGet(this, _r)) {
                  const j = __privateGet(this, _r).getEditableAnnotations();
                  for (const w of j) {
                    const { id: S } = w.data;
                    E.has(S) || __privateGet(this, _a).isDeletedAnnotationElement(S) || w.show();
                  }
                }
                __privateMethod(this, _A_instances, m_fn).call(this), this.isEmpty && (this.div.hidden = true), __privateSet(this, _c, false);
              }
              getEditableAnnotation(E) {
                var _a2;
                return ((_a2 = __privateGet(this, _r)) == null ? void 0 : _a2.getEditableAnnotation(E)) || null;
              }
              setActiveEditor(E) {
                __privateGet(this, _a).getActive() !== E && __privateGet(this, _a).setActiveEditor(E);
              }
              enableClick() {
                this.div.addEventListener("pointerdown", __privateGet(this, _o2)), this.div.addEventListener("pointerup", __privateGet(this, _n));
              }
              disableClick() {
                this.div.removeEventListener("pointerdown", __privateGet(this, _o2)), this.div.removeEventListener("pointerup", __privateGet(this, _n));
              }
              attach(E) {
                __privateGet(this, _i).set(E.id, E);
                const { annotationElementId: j } = E;
                j && __privateGet(this, _a).isDeletedAnnotationElement(j) && __privateGet(this, _a).removeDeletedAnnotationElement(E);
              }
              detach(E) {
                var _a2;
                __privateGet(this, _i).delete(E.id), (_a2 = __privateGet(this, _e)) == null ? void 0 : _a2.removePointerInTextLayer(E.contentDiv), !__privateGet(this, _c) && E.annotationElementId && __privateGet(this, _a).addDeletedAnnotationElement(E);
              }
              remove(E) {
                this.detach(E), __privateGet(this, _a).removeEditor(E), E.div.contains(document.activeElement) && setTimeout(() => {
                  __privateGet(this, _a).focusMainContainer();
                }, 0), E.div.remove(), E.isAttachedToDOM = false, __privateGet(this, _l) || this.addInkEditorIfNeeded(false);
              }
              changeParent(E) {
                var _a2;
                E.parent !== this && (E.annotationElementId && (__privateGet(this, _a).addDeletedAnnotationElement(E.annotationElementId), p.AnnotationEditor.deleteAnnotationElement(E), E.annotationElementId = null), this.attach(E), (_a2 = E.parent) == null ? void 0 : _a2.detach(E), E.setParent(this), E.div && E.isAttachedToDOM && (E.div.remove(), this.div.append(E.div)));
              }
              add(E) {
                if (this.changeParent(E), __privateGet(this, _a).addEditor(E), this.attach(E), !E.isAttachedToDOM) {
                  const j = E.render();
                  this.div.append(j), E.isAttachedToDOM = true;
                }
                E.fixAndSetPosition(), E.onceAdded(), __privateGet(this, _a).addToAnnotationStorage(E);
              }
              moveEditorInDOM(E) {
                var _a2;
                if (!E.isAttachedToDOM) return;
                const { activeElement: j } = document;
                E.div.contains(j) && (E._focusEventsAllowed = false, setTimeout(() => {
                  E.div.contains(document.activeElement) ? E._focusEventsAllowed = true : (E.div.addEventListener("focusin", () => {
                    E._focusEventsAllowed = true;
                  }, {
                    once: true
                  }), j.focus());
                }, 0)), E._structTreeParentId = (_a2 = __privateGet(this, _e)) == null ? void 0 : _a2.moveElementInDOM(this.div, E.div, E.contentDiv, true);
              }
              addOrRebuild(E) {
                E.needsToBeRebuilt() ? E.rebuild() : this.add(E);
              }
              addUndoableEditor(E) {
                const j = () => E._uiManager.rebuild(E), w = () => {
                  E.remove();
                };
                this.addCommands({
                  cmd: j,
                  undo: w,
                  mustExec: false
                });
              }
              getNextId() {
                return __privateGet(this, _a).getId();
              }
              pasteEditor(E, j) {
                __privateGet(this, _a).updateToolbar(E), __privateGet(this, _a).updateMode(E);
                const { offsetX: w, offsetY: S } = __privateMethod(this, _A_instances, f_fn).call(this), C = this.getNextId(), _ = __privateMethod(this, _A_instances, p_fn).call(this, {
                  parent: this,
                  id: C,
                  x: w,
                  y: S,
                  uiManager: __privateGet(this, _a),
                  isCentered: true,
                  ...j
                });
                _ && this.add(_);
              }
              deserialize(E) {
                switch (E.annotationType ?? E.annotationEditorType) {
                  case f.AnnotationEditorType.FREETEXT:
                    return m.FreeTextEditor.deserialize(E, this, __privateGet(this, _a));
                  case f.AnnotationEditorType.INK:
                    return h.InkEditor.deserialize(E, this, __privateGet(this, _a));
                  case f.AnnotationEditorType.STAMP:
                    return v.StampEditor.deserialize(E, this, __privateGet(this, _a));
                }
                return null;
              }
              addNewEditor() {
                __privateMethod(this, _A_instances, d_fn).call(this, __privateMethod(this, _A_instances, f_fn).call(this), true);
              }
              setSelected(E) {
                __privateGet(this, _a).setSelected(E);
              }
              toggleSelected(E) {
                __privateGet(this, _a).toggleSelected(E);
              }
              isSelected(E) {
                return __privateGet(this, _a).isSelected(E);
              }
              unselect(E) {
                __privateGet(this, _a).unselect(E);
              }
              pointerup(E) {
                const { isMac: j } = f.FeatureTest.platform;
                if (!(E.button !== 0 || E.ctrlKey && j) && E.target === this.div && __privateGet(this, _s)) {
                  if (__privateSet(this, _s, false), !__privateGet(this, _t2)) {
                    __privateSet(this, _t2, true);
                    return;
                  }
                  if (__privateGet(this, _a).getMode() === f.AnnotationEditorType.STAMP) {
                    __privateGet(this, _a).unselectAll();
                    return;
                  }
                  __privateMethod(this, _A_instances, d_fn).call(this, E, false);
                }
              }
              pointerdown(E) {
                if (__privateGet(this, _s)) {
                  __privateSet(this, _s, false);
                  return;
                }
                const { isMac: j } = f.FeatureTest.platform;
                if (E.button !== 0 || E.ctrlKey && j || E.target !== this.div) return;
                __privateSet(this, _s, true);
                const w = __privateGet(this, _a).getActive();
                __privateSet(this, _t2, !w || w.isEmpty());
              }
              findNewParent(E, j, w) {
                const S = __privateGet(this, _a).findParent(j, w);
                return S === null || S === this ? false : (S.changeParent(E), true);
              }
              destroy() {
                var _a2, _b;
                ((_a2 = __privateGet(this, _a).getActive()) == null ? void 0 : _a2.parent) === this && (__privateGet(this, _a).commitOrRemove(), __privateGet(this, _a).setActiveEditor(null));
                for (const E of __privateGet(this, _i).values()) (_b = __privateGet(this, _e)) == null ? void 0 : _b.removePointerInTextLayer(E.contentDiv), E.setParent(null), E.isAttachedToDOM = false, E.div.remove();
                this.div = null, __privateGet(this, _i).clear(), __privateGet(this, _a).removeLayer(this);
              }
              render({ viewport: E }) {
                this.viewport = E, (0, g.setLayerDimensions)(this.div, E);
                for (const j of __privateGet(this, _a).getEditors(this.pageIndex)) this.add(j);
                this.updateMode();
              }
              update({ viewport: E }) {
                __privateGet(this, _a).commitOrRemove(), this.viewport = E, (0, g.setLayerDimensions)(this.div, {
                  rotation: E.rotation
                }), this.updateMode();
              }
              get pageDimensions() {
                const { pageWidth: E, pageHeight: j } = this.viewport.rawDims;
                return [
                  E,
                  j
                ];
              }
            };
            _e = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _a = new WeakMap();
            _A_instances = new WeakSet();
            p_fn = function(E) {
              switch (__privateGet(this, _a).getMode()) {
                case f.AnnotationEditorType.FREETEXT:
                  return new m.FreeTextEditor(E);
                case f.AnnotationEditorType.INK:
                  return new h.InkEditor(E);
                case f.AnnotationEditorType.STAMP:
                  return new v.StampEditor(E);
              }
              return null;
            };
            d_fn = function(E, j) {
              const w = this.getNextId(), S = __privateMethod(this, _A_instances, p_fn).call(this, {
                parent: this,
                id: w,
                x: E.offsetX,
                y: E.offsetY,
                uiManager: __privateGet(this, _a),
                isCentered: j
              });
              return S && this.add(S), S;
            };
            f_fn = function() {
              const { x: E, y: j, width: w, height: S } = this.div.getBoundingClientRect(), C = Math.max(0, E), _ = Math.max(0, j), R = Math.min(window.innerWidth, E + w), M = Math.min(window.innerHeight, j + S), T = (C + R) / 2 - E, D = (_ + M) / 2 - j, [O, q] = this.viewport.rotation % 180 === 0 ? [
                T,
                D
              ] : [
                D,
                T
              ];
              return {
                offsetX: O,
                offsetY: q
              };
            };
            m_fn = function() {
              __privateSet(this, _l, true);
              for (const E of __privateGet(this, _i).values()) E.isEmpty() && E.remove();
              __privateSet(this, _l, false);
            };
            __publicField(_A, "_initialized", false);
            let A = _A;
            u.AnnotationEditorLayer = A;
          }),
          ((i, u, d) => {
            var _e, _t2, _r, _n, _o2, _i, _s, _l, _c, _g_instances, a_fn, p_fn, d_fn, f_fn, m_fn, g_fn, x_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.FreeTextEditor = void 0;
            var f = d(1), p = d(5), m = d(4), h = d(29);
            const _g = class _g extends m.AnnotationEditor {
              constructor(A) {
                super({
                  ...A,
                  name: "freeTextEditor"
                });
                __privateAdd(this, _g_instances);
                __privateAdd(this, _e, this.editorDivBlur.bind(this));
                __privateAdd(this, _t2, this.editorDivFocus.bind(this));
                __privateAdd(this, _r, this.editorDivInput.bind(this));
                __privateAdd(this, _n, this.editorDivKeydown.bind(this));
                __privateAdd(this, _o2);
                __privateAdd(this, _i, "");
                __privateAdd(this, _s, `${this.id}-editor`);
                __privateAdd(this, _l);
                __privateAdd(this, _c, null);
                __privateSet(this, _o2, A.color || _g._defaultColor || m.AnnotationEditor._defaultLineColor), __privateSet(this, _l, A.fontSize || _g._defaultFontSize);
              }
              static get _keyboardManager() {
                const A = _g.prototype, b = (w) => w.isEmpty(), E = p.AnnotationEditorUIManager.TRANSLATE_SMALL, j = p.AnnotationEditorUIManager.TRANSLATE_BIG;
                return (0, f.shadow)(this, "_keyboardManager", new p.KeyboardManager([
                  [
                    [
                      "ctrl+s",
                      "mac+meta+s",
                      "ctrl+p",
                      "mac+meta+p"
                    ],
                    A.commitOrRemove,
                    {
                      bubbles: true
                    }
                  ],
                  [
                    [
                      "ctrl+Enter",
                      "mac+meta+Enter",
                      "Escape",
                      "mac+Escape"
                    ],
                    A.commitOrRemove
                  ],
                  [
                    [
                      "ArrowLeft",
                      "mac+ArrowLeft"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        -E,
                        0
                      ],
                      checker: b
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowLeft",
                      "mac+shift+ArrowLeft"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        -j,
                        0
                      ],
                      checker: b
                    }
                  ],
                  [
                    [
                      "ArrowRight",
                      "mac+ArrowRight"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        E,
                        0
                      ],
                      checker: b
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowRight",
                      "mac+shift+ArrowRight"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        j,
                        0
                      ],
                      checker: b
                    }
                  ],
                  [
                    [
                      "ArrowUp",
                      "mac+ArrowUp"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        0,
                        -E
                      ],
                      checker: b
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowUp",
                      "mac+shift+ArrowUp"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        0,
                        -j
                      ],
                      checker: b
                    }
                  ],
                  [
                    [
                      "ArrowDown",
                      "mac+ArrowDown"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        0,
                        E
                      ],
                      checker: b
                    }
                  ],
                  [
                    [
                      "ctrl+ArrowDown",
                      "mac+shift+ArrowDown"
                    ],
                    A._translateEmpty,
                    {
                      args: [
                        0,
                        j
                      ],
                      checker: b
                    }
                  ]
                ]));
              }
              static initialize(A) {
                m.AnnotationEditor.initialize(A, {
                  strings: [
                    "free_text2_default_content",
                    "editor_free_text2_aria_label"
                  ]
                });
                const b = getComputedStyle(document.documentElement);
                this._internalPadding = parseFloat(b.getPropertyValue("--freetext-padding"));
              }
              static updateDefaultParams(A, b) {
                switch (A) {
                  case f.AnnotationEditorParamsType.FREETEXT_SIZE:
                    _g._defaultFontSize = b;
                    break;
                  case f.AnnotationEditorParamsType.FREETEXT_COLOR:
                    _g._defaultColor = b;
                    break;
                }
              }
              updateParams(A, b) {
                switch (A) {
                  case f.AnnotationEditorParamsType.FREETEXT_SIZE:
                    __privateMethod(this, _g_instances, a_fn).call(this, b);
                    break;
                  case f.AnnotationEditorParamsType.FREETEXT_COLOR:
                    __privateMethod(this, _g_instances, p_fn).call(this, b);
                    break;
                }
              }
              static get defaultPropertiesToUpdate() {
                return [
                  [
                    f.AnnotationEditorParamsType.FREETEXT_SIZE,
                    _g._defaultFontSize
                  ],
                  [
                    f.AnnotationEditorParamsType.FREETEXT_COLOR,
                    _g._defaultColor || m.AnnotationEditor._defaultLineColor
                  ]
                ];
              }
              get propertiesToUpdate() {
                return [
                  [
                    f.AnnotationEditorParamsType.FREETEXT_SIZE,
                    __privateGet(this, _l)
                  ],
                  [
                    f.AnnotationEditorParamsType.FREETEXT_COLOR,
                    __privateGet(this, _o2)
                  ]
                ];
              }
              _translateEmpty(A, b) {
                this._uiManager.translateSelectedEditors(A, b, true);
              }
              getInitialTranslation() {
                const A = this.parentScale;
                return [
                  -_g._internalPadding * A,
                  -(_g._internalPadding + __privateGet(this, _l)) * A
                ];
              }
              rebuild() {
                this.parent && (super.rebuild(), this.div !== null && (this.isAttachedToDOM || this.parent.add(this)));
              }
              enableEditMode() {
                this.isInEditMode() || (this.parent.setEditingState(false), this.parent.updateToolbar(f.AnnotationEditorType.FREETEXT), super.enableEditMode(), this.overlayDiv.classList.remove("enabled"), this.editorDiv.contentEditable = true, this._isDraggable = false, this.div.removeAttribute("aria-activedescendant"), this.editorDiv.addEventListener("keydown", __privateGet(this, _n)), this.editorDiv.addEventListener("focus", __privateGet(this, _t2)), this.editorDiv.addEventListener("blur", __privateGet(this, _e)), this.editorDiv.addEventListener("input", __privateGet(this, _r)));
              }
              disableEditMode() {
                this.isInEditMode() && (this.parent.setEditingState(true), super.disableEditMode(), this.overlayDiv.classList.add("enabled"), this.editorDiv.contentEditable = false, this.div.setAttribute("aria-activedescendant", __privateGet(this, _s)), this._isDraggable = true, this.editorDiv.removeEventListener("keydown", __privateGet(this, _n)), this.editorDiv.removeEventListener("focus", __privateGet(this, _t2)), this.editorDiv.removeEventListener("blur", __privateGet(this, _e)), this.editorDiv.removeEventListener("input", __privateGet(this, _r)), this.div.focus({
                  preventScroll: true
                }), this.isEditing = false, this.parent.div.classList.add("freeTextEditing"));
              }
              focusin(A) {
                this._focusEventsAllowed && (super.focusin(A), A.target !== this.editorDiv && this.editorDiv.focus());
              }
              onceAdded() {
                var _a;
                if (this.width) {
                  __privateMethod(this, _g_instances, x_fn).call(this);
                  return;
                }
                this.enableEditMode(), this.editorDiv.focus(), ((_a = this._initialOptions) == null ? void 0 : _a.isCentered) && this.center(), this._initialOptions = null;
              }
              isEmpty() {
                return !this.editorDiv || this.editorDiv.innerText.trim() === "";
              }
              remove() {
                this.isEditing = false, this.parent && (this.parent.setEditingState(true), this.parent.div.classList.add("freeTextEditing")), super.remove();
              }
              commit() {
                if (!this.isInEditMode()) return;
                super.commit(), this.disableEditMode();
                const A = __privateGet(this, _i), b = __privateSet(this, _i, __privateMethod(this, _g_instances, d_fn).call(this).trimEnd());
                if (A === b) return;
                const E = (j) => {
                  if (__privateSet(this, _i, j), !j) {
                    this.remove();
                    return;
                  }
                  __privateMethod(this, _g_instances, m_fn).call(this), this._uiManager.rebuild(this), __privateMethod(this, _g_instances, f_fn).call(this);
                };
                this.addCommands({
                  cmd: () => {
                    E(b);
                  },
                  undo: () => {
                    E(A);
                  },
                  mustExec: false
                }), __privateMethod(this, _g_instances, f_fn).call(this);
              }
              shouldGetKeyboardEvents() {
                return this.isInEditMode();
              }
              enterInEditMode() {
                this.enableEditMode(), this.editorDiv.focus();
              }
              dblclick(A) {
                this.enterInEditMode();
              }
              keydown(A) {
                A.target === this.div && A.key === "Enter" && (this.enterInEditMode(), A.preventDefault());
              }
              editorDivKeydown(A) {
                _g._keyboardManager.exec(this, A);
              }
              editorDivFocus(A) {
                this.isEditing = true;
              }
              editorDivBlur(A) {
                this.isEditing = false;
              }
              editorDivInput(A) {
                this.parent.div.classList.toggle("freeTextEditing", this.isEmpty());
              }
              disableEditing() {
                this.editorDiv.setAttribute("role", "comment"), this.editorDiv.removeAttribute("aria-multiline");
              }
              enableEditing() {
                this.editorDiv.setAttribute("role", "textbox"), this.editorDiv.setAttribute("aria-multiline", true);
              }
              render() {
                if (this.div) return this.div;
                let A, b;
                this.width && (A = this.x, b = this.y), super.render(), this.editorDiv = document.createElement("div"), this.editorDiv.className = "internal", this.editorDiv.setAttribute("id", __privateGet(this, _s)), this.enableEditing(), m.AnnotationEditor._l10nPromise.get("editor_free_text2_aria_label").then((j) => {
                  var _a;
                  return (_a = this.editorDiv) == null ? void 0 : _a.setAttribute("aria-label", j);
                }), m.AnnotationEditor._l10nPromise.get("free_text2_default_content").then((j) => {
                  var _a;
                  return (_a = this.editorDiv) == null ? void 0 : _a.setAttribute("default-content", j);
                }), this.editorDiv.contentEditable = true;
                const { style: E } = this.editorDiv;
                if (E.fontSize = `calc(${__privateGet(this, _l)}px * var(--scale-factor))`, E.color = __privateGet(this, _o2), this.div.append(this.editorDiv), this.overlayDiv = document.createElement("div"), this.overlayDiv.classList.add("overlay", "enabled"), this.div.append(this.overlayDiv), (0, p.bindEvents)(this, this.div, [
                  "dblclick",
                  "keydown"
                ]), this.width) {
                  const [j, w] = this.parentDimensions;
                  if (this.annotationElementId) {
                    const { position: S } = __privateGet(this, _c);
                    let [C, _] = this.getInitialTranslation();
                    [C, _] = this.pageTranslationToScreen(C, _);
                    const [R, M] = this.pageDimensions, [T, D] = this.pageTranslation;
                    let O, q;
                    switch (this.rotation) {
                      case 0:
                        O = A + (S[0] - T) / R, q = b + this.height - (S[1] - D) / M;
                        break;
                      case 90:
                        O = A + (S[0] - T) / R, q = b - (S[1] - D) / M, [C, _] = [
                          _,
                          -C
                        ];
                        break;
                      case 180:
                        O = A - this.width + (S[0] - T) / R, q = b - (S[1] - D) / M, [C, _] = [
                          -C,
                          -_
                        ];
                        break;
                      case 270:
                        O = A + (S[0] - T - this.height * M) / R, q = b + (S[1] - D - this.width * R) / M, [C, _] = [
                          -_,
                          C
                        ];
                        break;
                    }
                    this.setAt(O * j, q * w, C, _);
                  } else this.setAt(A * j, b * w, this.width * j, this.height * w);
                  __privateMethod(this, _g_instances, m_fn).call(this), this._isDraggable = true, this.editorDiv.contentEditable = false;
                } else this._isDraggable = false, this.editorDiv.contentEditable = true;
                return this.div;
              }
              get contentDiv() {
                return this.editorDiv;
              }
              static deserialize(A, b, E) {
                let j = null;
                if (A instanceof h.FreeTextAnnotationElement) {
                  const { data: { defaultAppearanceData: { fontSize: S, fontColor: C }, rect: _, rotation: R, id: M }, textContent: T, textPosition: D, parent: { page: { pageNumber: O } } } = A;
                  if (!T || T.length === 0) return null;
                  j = A = {
                    annotationType: f.AnnotationEditorType.FREETEXT,
                    color: Array.from(C),
                    fontSize: S,
                    value: T.join(`
`),
                    position: D,
                    pageIndex: O - 1,
                    rect: _,
                    rotation: R,
                    id: M,
                    deleted: false
                  };
                }
                const w = super.deserialize(A, b, E);
                return __privateSet(w, _l, A.fontSize), __privateSet(w, _o2, f.Util.makeHexColor(...A.color)), __privateSet(w, _i, A.value), w.annotationElementId = A.id || null, __privateSet(w, _c, j), w;
              }
              serialize(A = false) {
                if (this.isEmpty()) return null;
                if (this.deleted) return {
                  pageIndex: this.pageIndex,
                  id: this.annotationElementId,
                  deleted: true
                };
                const b = _g._internalPadding * this.parentScale, E = this.getRect(b, b), j = m.AnnotationEditor._colorManager.convert(this.isAttachedToDOM ? getComputedStyle(this.editorDiv).color : __privateGet(this, _o2)), w = {
                  annotationType: f.AnnotationEditorType.FREETEXT,
                  color: j,
                  fontSize: __privateGet(this, _l),
                  value: __privateGet(this, _i),
                  pageIndex: this.pageIndex,
                  rect: E,
                  rotation: this.rotation,
                  structTreeParentId: this._structTreeParentId
                };
                return A ? w : this.annotationElementId && !__privateMethod(this, _g_instances, g_fn).call(this, w) ? null : (w.id = this.annotationElementId, w);
              }
            };
            _e = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _g_instances = new WeakSet();
            a_fn = function(A) {
              const b = (j) => {
                this.editorDiv.style.fontSize = `calc(${j}px * var(--scale-factor))`, this.translate(0, -(j - __privateGet(this, _l)) * this.parentScale), __privateSet(this, _l, j), __privateMethod(this, _g_instances, f_fn).call(this);
              }, E = __privateGet(this, _l);
              this.addCommands({
                cmd: () => {
                  b(A);
                },
                undo: () => {
                  b(E);
                },
                mustExec: true,
                type: f.AnnotationEditorParamsType.FREETEXT_SIZE,
                overwriteIfSameType: true,
                keepUndo: true
              });
            };
            p_fn = function(A) {
              const b = __privateGet(this, _o2);
              this.addCommands({
                cmd: () => {
                  __privateSet(this, _o2, this.editorDiv.style.color = A);
                },
                undo: () => {
                  __privateSet(this, _o2, this.editorDiv.style.color = b);
                },
                mustExec: true,
                type: f.AnnotationEditorParamsType.FREETEXT_COLOR,
                overwriteIfSameType: true,
                keepUndo: true
              });
            };
            d_fn = function() {
              const A = this.editorDiv.getElementsByTagName("div");
              if (A.length === 0) return this.editorDiv.innerText;
              const b = [];
              for (const E of A) b.push(E.innerText.replace(/\r\n?|\n/, ""));
              return b.join(`
`);
            };
            f_fn = function() {
              const [A, b] = this.parentDimensions;
              let E;
              if (this.isAttachedToDOM) E = this.div.getBoundingClientRect();
              else {
                const { currentLayer: j, div: w } = this, S = w.style.display;
                w.style.display = "hidden", j.div.append(this.div), E = w.getBoundingClientRect(), w.remove(), w.style.display = S;
              }
              this.rotation % 180 === this.parentRotation % 180 ? (this.width = E.width / A, this.height = E.height / b) : (this.width = E.height / A, this.height = E.width / b), this.fixAndSetPosition();
            };
            m_fn = function() {
              if (this.editorDiv.replaceChildren(), !!__privateGet(this, _i)) for (const A of __privateGet(this, _i).split(`
`)) {
                const b = document.createElement("div");
                b.append(A ? document.createTextNode(A) : document.createElement("br")), this.editorDiv.append(b);
              }
            };
            g_fn = function(A) {
              const { value: b, fontSize: E, color: j, rect: w, pageIndex: S } = __privateGet(this, _c);
              return A.value !== b || A.fontSize !== E || A.rect.some((C, _) => Math.abs(C - w[_]) >= 1) || A.color.some((C, _) => C !== j[_]) || A.pageIndex !== S;
            };
            x_fn = function(A = false) {
              if (!this.annotationElementId) return;
              if (__privateMethod(this, _g_instances, f_fn).call(this), !A && (this.width === 0 || this.height === 0)) {
                setTimeout(() => __privateMethod(this, _g_instances, x_fn).call(this, true), 0);
                return;
              }
              const b = _g._internalPadding * this.parentScale;
              __privateGet(this, _c).rect = this.getRect(b, b);
            };
            __publicField(_g, "_freeTextDefaultContent", "");
            __publicField(_g, "_internalPadding", 0);
            __publicField(_g, "_defaultColor", null);
            __publicField(_g, "_defaultFontSize", 10);
            __publicField(_g, "_type", "freetext");
            let g = _g;
            u.FreeTextEditor = g;
          }),
          ((i, u, d) => {
            var _e2, _C_instances, e_fn, t_fn, _e3, _t2, _r, _n, _o2, _i, _s, _l, _c, _a, _p, _d, _f, _m, _g, _x, _h, _ne_instances, u_fn, A_fn, j_fn, E_fn, _e4, _e5, _e6, _e7, _e8, _e9, _ye_instances, t_fn2, _e10, _t3, _r2, __e_instances, n_fn, o_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.StampAnnotationElement = u.InkAnnotationElement = u.FreeTextAnnotationElement = u.AnnotationLayer = void 0;
            var f = d(1), p = d(6), m = d(3), h = d(30), g = d(31), v = d(32);
            const A = 1e3, b = 9, E = /* @__PURE__ */ new WeakSet();
            function j(we) {
              return {
                width: we[2] - we[0],
                height: we[3] - we[1]
              };
            }
            class w {
              static create(ve) {
                switch (ve.data.annotationType) {
                  case f.AnnotationType.LINK:
                    return new C(ve);
                  case f.AnnotationType.TEXT:
                    return new _(ve);
                  case f.AnnotationType.WIDGET:
                    switch (ve.data.fieldType) {
                      case "Tx":
                        return new M(ve);
                      case "Btn":
                        return ve.data.radioButton ? new O(ve) : ve.data.checkBox ? new D(ve) : new q(ve);
                      case "Ch":
                        return new Y(ve);
                      case "Sig":
                        return new T(ve);
                    }
                    return new R(ve);
                  case f.AnnotationType.POPUP:
                    return new te(ve);
                  case f.AnnotationType.FREETEXT:
                    return new le(ve);
                  case f.AnnotationType.LINE:
                    return new ce(ve);
                  case f.AnnotationType.SQUARE:
                    return new fe(ve);
                  case f.AnnotationType.CIRCLE:
                    return new ue(ve);
                  case f.AnnotationType.POLYLINE:
                    return new ge(ve);
                  case f.AnnotationType.CARET:
                    return new se(ve);
                  case f.AnnotationType.INK:
                    return new oe(ve);
                  case f.AnnotationType.POLYGON:
                    return new me(ve);
                  case f.AnnotationType.HIGHLIGHT:
                    return new pe(ve);
                  case f.AnnotationType.UNDERLINE:
                    return new xe(ve);
                  case f.AnnotationType.SQUIGGLY:
                    return new ie(ve);
                  case f.AnnotationType.STRIKEOUT:
                    return new be(ve);
                  case f.AnnotationType.STAMP:
                    return new Ae(ve);
                  case f.AnnotationType.FILEATTACHMENT:
                    return new ye(ve);
                  default:
                    return new S(ve);
                }
              }
            }
            const _S = class _S {
              constructor(ve, { isRenderable: Se = false, ignoreBorder: Re = false, createQuadrilaterals: $e = false } = {}) {
                __privateAdd(this, _e2, false);
                this.isRenderable = Se, this.data = ve.data, this.layer = ve.layer, this.linkService = ve.linkService, this.downloadManager = ve.downloadManager, this.imageResourcesPath = ve.imageResourcesPath, this.renderForms = ve.renderForms, this.svgFactory = ve.svgFactory, this.annotationStorage = ve.annotationStorage, this.enableScripting = ve.enableScripting, this.hasJSActions = ve.hasJSActions, this._fieldObjects = ve.fieldObjects, this.parent = ve.parent, Se && (this.container = this._createContainer(Re)), $e && this._createQuadrilaterals();
              }
              static _hasPopupData({ titleObj: ve, contentsObj: Se, richText: Re }) {
                return !!((ve == null ? void 0 : ve.str) || (Se == null ? void 0 : Se.str) || (Re == null ? void 0 : Re.str));
              }
              get hasPopupData() {
                return _S._hasPopupData(this.data);
              }
              _createContainer(ve) {
                const { data: Se, parent: { page: Re, viewport: $e } } = this, Pe = document.createElement("section");
                Pe.setAttribute("data-annotation-id", Se.id), this instanceof R || (Pe.tabIndex = A), Pe.style.zIndex = this.parent.zIndex++, this.data.popupRef && Pe.setAttribute("aria-haspopup", "dialog"), Se.noRotate && Pe.classList.add("norotate");
                const { pageWidth: Te, pageHeight: Ie, pageX: jt, pageY: ut } = $e.rawDims;
                if (!Se.rect || this instanceof te) {
                  const { rotation: sr } = Se;
                  return !Se.hasOwnCanvas && sr !== 0 && this.setRotation(sr, Pe), Pe;
                }
                const { width: it, height: Je } = j(Se.rect), $t = f.Util.normalizeRect([
                  Se.rect[0],
                  Re.view[3] - Se.rect[1] + Re.view[1],
                  Se.rect[2],
                  Re.view[3] - Se.rect[3] + Re.view[1]
                ]);
                if (!ve && Se.borderStyle.width > 0) {
                  Pe.style.borderWidth = `${Se.borderStyle.width}px`;
                  const sr = Se.borderStyle.horizontalCornerRadius, Cr = Se.borderStyle.verticalCornerRadius;
                  if (sr > 0 || Cr > 0) {
                    const wr = `calc(${sr}px * var(--scale-factor)) / calc(${Cr}px * var(--scale-factor))`;
                    Pe.style.borderRadius = wr;
                  } else if (this instanceof O) {
                    const wr = `calc(${it}px * var(--scale-factor)) / calc(${Je}px * var(--scale-factor))`;
                    Pe.style.borderRadius = wr;
                  }
                  switch (Se.borderStyle.style) {
                    case f.AnnotationBorderStyleType.SOLID:
                      Pe.style.borderStyle = "solid";
                      break;
                    case f.AnnotationBorderStyleType.DASHED:
                      Pe.style.borderStyle = "dashed";
                      break;
                    case f.AnnotationBorderStyleType.BEVELED:
                      (0, f.warn)("Unimplemented border style: beveled");
                      break;
                    case f.AnnotationBorderStyleType.INSET:
                      (0, f.warn)("Unimplemented border style: inset");
                      break;
                    case f.AnnotationBorderStyleType.UNDERLINE:
                      Pe.style.borderBottomStyle = "solid";
                      break;
                  }
                  const Ht = Se.borderColor || null;
                  Ht ? (__privateSet(this, _e2, true), Pe.style.borderColor = f.Util.makeHexColor(Ht[0] | 0, Ht[1] | 0, Ht[2] | 0)) : Pe.style.borderWidth = 0;
                }
                Pe.style.left = `${100 * ($t[0] - jt) / Te}%`, Pe.style.top = `${100 * ($t[1] - ut) / Ie}%`;
                const { rotation: kt } = Se;
                return Se.hasOwnCanvas || kt === 0 ? (Pe.style.width = `${100 * it / Te}%`, Pe.style.height = `${100 * Je / Ie}%`) : this.setRotation(kt, Pe), Pe;
              }
              setRotation(ve, Se = this.container) {
                if (!this.data.rect) return;
                const { pageWidth: Re, pageHeight: $e } = this.parent.viewport.rawDims, { width: Pe, height: Te } = j(this.data.rect);
                let Ie, jt;
                ve % 180 === 0 ? (Ie = 100 * Pe / Re, jt = 100 * Te / $e) : (Ie = 100 * Te / Re, jt = 100 * Pe / $e), Se.style.width = `${Ie}%`, Se.style.height = `${jt}%`, Se.setAttribute("data-main-rotation", (360 - ve) % 360);
              }
              get _commonActions() {
                const ve = (Se, Re, $e) => {
                  const Pe = $e.detail[Se], Te = Pe[0], Ie = Pe.slice(1);
                  $e.target.style[Re] = h.ColorConverters[`${Te}_HTML`](Ie), this.annotationStorage.setValue(this.data.id, {
                    [Re]: h.ColorConverters[`${Te}_rgb`](Ie)
                  });
                };
                return (0, f.shadow)(this, "_commonActions", {
                  display: (Se) => {
                    const { display: Re } = Se.detail, $e = Re % 2 === 1;
                    this.container.style.visibility = $e ? "hidden" : "visible", this.annotationStorage.setValue(this.data.id, {
                      noView: $e,
                      noPrint: Re === 1 || Re === 2
                    });
                  },
                  print: (Se) => {
                    this.annotationStorage.setValue(this.data.id, {
                      noPrint: !Se.detail.print
                    });
                  },
                  hidden: (Se) => {
                    const { hidden: Re } = Se.detail;
                    this.container.style.visibility = Re ? "hidden" : "visible", this.annotationStorage.setValue(this.data.id, {
                      noPrint: Re,
                      noView: Re
                    });
                  },
                  focus: (Se) => {
                    setTimeout(() => Se.target.focus({
                      preventScroll: false
                    }), 0);
                  },
                  userName: (Se) => {
                    Se.target.title = Se.detail.userName;
                  },
                  readonly: (Se) => {
                    Se.target.disabled = Se.detail.readonly;
                  },
                  required: (Se) => {
                    this._setRequired(Se.target, Se.detail.required);
                  },
                  bgColor: (Se) => {
                    ve("bgColor", "backgroundColor", Se);
                  },
                  fillColor: (Se) => {
                    ve("fillColor", "backgroundColor", Se);
                  },
                  fgColor: (Se) => {
                    ve("fgColor", "color", Se);
                  },
                  textColor: (Se) => {
                    ve("textColor", "color", Se);
                  },
                  borderColor: (Se) => {
                    ve("borderColor", "borderColor", Se);
                  },
                  strokeColor: (Se) => {
                    ve("strokeColor", "borderColor", Se);
                  },
                  rotation: (Se) => {
                    const Re = Se.detail.rotation;
                    this.setRotation(Re), this.annotationStorage.setValue(this.data.id, {
                      rotation: Re
                    });
                  }
                });
              }
              _dispatchEventFromSandbox(ve, Se) {
                var _a2;
                const Re = this._commonActions;
                for (const $e of Object.keys(Se.detail)) (_a2 = ve[$e] || Re[$e]) == null ? void 0 : _a2(Se);
              }
              _setDefaultPropertiesFromJS(ve) {
                if (!this.enableScripting) return;
                const Se = this.annotationStorage.getRawValue(this.data.id);
                if (!Se) return;
                const Re = this._commonActions;
                for (const [$e, Pe] of Object.entries(Se)) {
                  const Te = Re[$e];
                  if (Te) {
                    const Ie = {
                      detail: {
                        [$e]: Pe
                      },
                      target: ve
                    };
                    Te(Ie), delete Se[$e];
                  }
                }
              }
              _createQuadrilaterals() {
                if (!this.container) return;
                const { quadPoints: ve } = this.data;
                if (!ve) return;
                const [Se, Re, $e, Pe] = this.data.rect;
                if (ve.length === 1) {
                  const [, { x: Cr, y: Ht }, { x: wr, y: cr }] = ve[0];
                  if ($e === Cr && Pe === Ht && Se === wr && Re === cr) return;
                }
                const { style: Te } = this.container;
                let Ie;
                if (__privateGet(this, _e2)) {
                  const { borderColor: Cr, borderWidth: Ht } = Te;
                  Te.borderWidth = 0, Ie = [
                    "url('data:image/svg+xml;utf8,",
                    '<svg xmlns="http://www.w3.org/2000/svg"',
                    ' preserveAspectRatio="none" viewBox="0 0 1 1">',
                    `<g fill="transparent" stroke="${Cr}" stroke-width="${Ht}">`
                  ], this.container.classList.add("hasBorder");
                }
                const jt = $e - Se, ut = Pe - Re, { svgFactory: it } = this, Je = it.createElement("svg");
                Je.classList.add("quadrilateralsContainer"), Je.setAttribute("width", 0), Je.setAttribute("height", 0);
                const $t = it.createElement("defs");
                Je.append($t);
                const kt = it.createElement("clipPath"), sr = `clippath_${this.data.id}`;
                kt.setAttribute("id", sr), kt.setAttribute("clipPathUnits", "objectBoundingBox"), $t.append(kt);
                for (const [, { x: Cr, y: Ht }, { x: wr, y: cr }] of ve) {
                  const _r3 = it.createElement("rect"), lr = (wr - Se) / jt, dr = (Pe - Ht) / ut, mn = (Cr - wr) / jt, Rr = (Ht - cr) / ut;
                  _r3.setAttribute("x", lr), _r3.setAttribute("y", dr), _r3.setAttribute("width", mn), _r3.setAttribute("height", Rr), kt.append(_r3), Ie == null ? void 0 : Ie.push(`<rect vector-effect="non-scaling-stroke" x="${lr}" y="${dr}" width="${mn}" height="${Rr}"/>`);
                }
                __privateGet(this, _e2) && (Ie.push("</g></svg>')"), Te.backgroundImage = Ie.join("")), this.container.append(Je), this.container.style.clipPath = `url(#${sr})`;
              }
              _createPopup() {
                const { container: ve, data: Se } = this;
                ve.setAttribute("aria-haspopup", "dialog");
                const Re = new te({
                  data: {
                    color: Se.color,
                    titleObj: Se.titleObj,
                    modificationDate: Se.modificationDate,
                    contentsObj: Se.contentsObj,
                    richText: Se.richText,
                    parentRect: Se.rect,
                    borderStyle: 0,
                    id: `popup_${Se.id}`,
                    rotation: Se.rotation
                  },
                  parent: this.parent,
                  elements: [
                    this
                  ]
                });
                this.parent.div.append(Re.render());
              }
              render() {
                (0, f.unreachable)("Abstract method `AnnotationElement.render` called");
              }
              _getElementsByName(ve, Se = null) {
                const Re = [];
                if (this._fieldObjects) {
                  const $e = this._fieldObjects[ve];
                  if ($e) for (const { page: Pe, id: Te, exportValues: Ie } of $e) {
                    if (Pe === -1 || Te === Se) continue;
                    const jt = typeof Ie == "string" ? Ie : null, ut = document.querySelector(`[data-element-id="${Te}"]`);
                    if (ut && !E.has(ut)) {
                      (0, f.warn)(`_getElementsByName - element not allowed: ${Te}`);
                      continue;
                    }
                    Re.push({
                      id: Te,
                      exportValue: jt,
                      domElement: ut
                    });
                  }
                  return Re;
                }
                for (const $e of document.getElementsByName(ve)) {
                  const { exportValue: Pe } = $e, Te = $e.getAttribute("data-element-id");
                  Te !== Se && E.has($e) && Re.push({
                    id: Te,
                    exportValue: Pe,
                    domElement: $e
                  });
                }
                return Re;
              }
              show() {
                var _a2;
                this.container && (this.container.hidden = false), (_a2 = this.popup) == null ? void 0 : _a2.maybeShow();
              }
              hide() {
                var _a2;
                this.container && (this.container.hidden = true), (_a2 = this.popup) == null ? void 0 : _a2.forceHide();
              }
              getElementsToTriggerPopup() {
                return this.container;
              }
              addHighlightArea() {
                const ve = this.getElementsToTriggerPopup();
                if (Array.isArray(ve)) for (const Se of ve) Se.classList.add("highlightArea");
                else ve.classList.add("highlightArea");
              }
              _editOnDoubleClick() {
                const { annotationEditorType: ve, data: { id: Se } } = this;
                this.container.addEventListener("dblclick", () => {
                  var _a2;
                  (_a2 = this.linkService.eventBus) == null ? void 0 : _a2.dispatch("switchannotationeditormode", {
                    source: this,
                    mode: ve,
                    editId: Se
                  });
                });
              }
            };
            _e2 = new WeakMap();
            let S = _S;
            class C extends S {
              constructor(ve, Se = null) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: !!(Se == null ? void 0 : Se.ignoreBorder),
                  createQuadrilaterals: true
                });
                __privateAdd(this, _C_instances);
                this.isTooltipOnly = ve.data.isTooltipOnly;
              }
              render() {
                const { data: ve, linkService: Se } = this, Re = document.createElement("a");
                Re.setAttribute("data-element-id", ve.id);
                let $e = false;
                return ve.url ? (Se.addLinkAttributes(Re, ve.url, ve.newWindow), $e = true) : ve.action ? (this._bindNamedAction(Re, ve.action), $e = true) : ve.attachment ? (this._bindAttachment(Re, ve.attachment), $e = true) : ve.setOCGState ? (__privateMethod(this, _C_instances, t_fn).call(this, Re, ve.setOCGState), $e = true) : ve.dest ? (this._bindLink(Re, ve.dest), $e = true) : (ve.actions && (ve.actions.Action || ve.actions["Mouse Up"] || ve.actions["Mouse Down"]) && this.enableScripting && this.hasJSActions && (this._bindJSAction(Re, ve), $e = true), ve.resetForm ? (this._bindResetFormAction(Re, ve.resetForm), $e = true) : this.isTooltipOnly && !$e && (this._bindLink(Re, ""), $e = true)), this.container.classList.add("linkAnnotation"), $e && this.container.append(Re), this.container;
              }
              _bindLink(ve, Se) {
                ve.href = this.linkService.getDestinationHash(Se), ve.onclick = () => (Se && this.linkService.goToDestination(Se), false), (Se || Se === "") && __privateMethod(this, _C_instances, e_fn).call(this);
              }
              _bindNamedAction(ve, Se) {
                ve.href = this.linkService.getAnchorUrl(""), ve.onclick = () => (this.linkService.executeNamedAction(Se), false), __privateMethod(this, _C_instances, e_fn).call(this);
              }
              _bindAttachment(ve, Se) {
                ve.href = this.linkService.getAnchorUrl(""), ve.onclick = () => {
                  var _a2;
                  return (_a2 = this.downloadManager) == null ? void 0 : _a2.openOrDownloadData(this.container, Se.content, Se.filename), false;
                }, __privateMethod(this, _C_instances, e_fn).call(this);
              }
              _bindJSAction(ve, Se) {
                ve.href = this.linkService.getAnchorUrl("");
                const Re = /* @__PURE__ */ new Map([
                  [
                    "Action",
                    "onclick"
                  ],
                  [
                    "Mouse Up",
                    "onmouseup"
                  ],
                  [
                    "Mouse Down",
                    "onmousedown"
                  ]
                ]);
                for (const $e of Object.keys(Se.actions)) {
                  const Pe = Re.get($e);
                  Pe && (ve[Pe] = () => {
                    var _a2;
                    return (_a2 = this.linkService.eventBus) == null ? void 0 : _a2.dispatch("dispatcheventinsandbox", {
                      source: this,
                      detail: {
                        id: Se.id,
                        name: $e
                      }
                    }), false;
                  });
                }
                ve.onclick || (ve.onclick = () => false), __privateMethod(this, _C_instances, e_fn).call(this);
              }
              _bindResetFormAction(ve, Se) {
                const Re = ve.onclick;
                if (Re || (ve.href = this.linkService.getAnchorUrl("")), __privateMethod(this, _C_instances, e_fn).call(this), !this._fieldObjects) {
                  (0, f.warn)('_bindResetFormAction - "resetForm" action not supported, ensure that the `fieldObjects` parameter is provided.'), Re || (ve.onclick = () => false);
                  return;
                }
                ve.onclick = () => {
                  var _a2;
                  Re == null ? void 0 : Re();
                  const { fields: $e, refs: Pe, include: Te } = Se, Ie = [];
                  if ($e.length !== 0 || Pe.length !== 0) {
                    const it = new Set(Pe);
                    for (const Je of $e) {
                      const $t = this._fieldObjects[Je] || [];
                      for (const { id: kt } of $t) it.add(kt);
                    }
                    for (const Je of Object.values(this._fieldObjects)) for (const $t of Je) it.has($t.id) === Te && Ie.push($t);
                  } else for (const it of Object.values(this._fieldObjects)) Ie.push(...it);
                  const jt = this.annotationStorage, ut = [];
                  for (const it of Ie) {
                    const { id: Je } = it;
                    switch (ut.push(Je), it.type) {
                      case "text": {
                        const kt = it.defaultValue || "";
                        jt.setValue(Je, {
                          value: kt
                        });
                        break;
                      }
                      case "checkbox":
                      case "radiobutton": {
                        const kt = it.defaultValue === it.exportValues;
                        jt.setValue(Je, {
                          value: kt
                        });
                        break;
                      }
                      case "combobox":
                      case "listbox": {
                        const kt = it.defaultValue || "";
                        jt.setValue(Je, {
                          value: kt
                        });
                        break;
                      }
                      default:
                        continue;
                    }
                    const $t = document.querySelector(`[data-element-id="${Je}"]`);
                    if ($t) {
                      if (!E.has($t)) {
                        (0, f.warn)(`_bindResetFormAction - element not allowed: ${Je}`);
                        continue;
                      }
                    } else continue;
                    $t.dispatchEvent(new Event("resetform"));
                  }
                  return this.enableScripting && ((_a2 = this.linkService.eventBus) == null ? void 0 : _a2.dispatch("dispatcheventinsandbox", {
                    source: this,
                    detail: {
                      id: "app",
                      ids: ut,
                      name: "ResetForm"
                    }
                  })), false;
                };
              }
            }
            _C_instances = new WeakSet();
            e_fn = function() {
              this.container.setAttribute("data-internal-link", "");
            };
            t_fn = function(ve, Se) {
              ve.href = this.linkService.getAnchorUrl(""), ve.onclick = () => (this.linkService.executeSetOCGState(Se), false), __privateMethod(this, _C_instances, e_fn).call(this);
            };
            class _ extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true
                });
              }
              render() {
                this.container.classList.add("textAnnotation");
                const ve = document.createElement("img");
                return ve.src = this.imageResourcesPath + "annotation-" + this.data.name.toLowerCase() + ".svg", ve.alt = "[{{type}} Annotation]", ve.dataset.l10nId = "text_annotation_type", ve.dataset.l10nArgs = JSON.stringify({
                  type: this.data.name
                }), !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container.append(ve), this.container;
              }
            }
            class R extends S {
              render() {
                return this.data.alternativeText && (this.container.title = this.data.alternativeText), this.container;
              }
              showElementAndHideCanvas(ve) {
                var _a2;
                this.data.hasOwnCanvas && (((_a2 = ve.previousSibling) == null ? void 0 : _a2.nodeName) === "CANVAS" && (ve.previousSibling.hidden = true), ve.hidden = false);
              }
              _getKeyModifier(ve) {
                const { isWin: Se, isMac: Re } = f.FeatureTest.platform;
                return Se && ve.ctrlKey || Re && ve.metaKey;
              }
              _setEventListener(ve, Se, Re, $e, Pe) {
                Re.includes("mouse") ? ve.addEventListener(Re, (Te) => {
                  var _a2;
                  (_a2 = this.linkService.eventBus) == null ? void 0 : _a2.dispatch("dispatcheventinsandbox", {
                    source: this,
                    detail: {
                      id: this.data.id,
                      name: $e,
                      value: Pe(Te),
                      shift: Te.shiftKey,
                      modifier: this._getKeyModifier(Te)
                    }
                  });
                }) : ve.addEventListener(Re, (Te) => {
                  var _a2;
                  if (Re === "blur") {
                    if (!Se.focused || !Te.relatedTarget) return;
                    Se.focused = false;
                  } else if (Re === "focus") {
                    if (Se.focused) return;
                    Se.focused = true;
                  }
                  Pe && ((_a2 = this.linkService.eventBus) == null ? void 0 : _a2.dispatch("dispatcheventinsandbox", {
                    source: this,
                    detail: {
                      id: this.data.id,
                      name: $e,
                      value: Pe(Te)
                    }
                  }));
                });
              }
              _setEventListeners(ve, Se, Re, $e) {
                var _a2, _b, _c2;
                for (const [Pe, Te] of Re) (Te === "Action" || ((_a2 = this.data.actions) == null ? void 0 : _a2[Te])) && ((Te === "Focus" || Te === "Blur") && (Se || (Se = {
                  focused: false
                })), this._setEventListener(ve, Se, Pe, Te, $e), Te === "Focus" && !((_b = this.data.actions) == null ? void 0 : _b.Blur) ? this._setEventListener(ve, Se, "blur", "Blur", null) : Te === "Blur" && !((_c2 = this.data.actions) == null ? void 0 : _c2.Focus) && this._setEventListener(ve, Se, "focus", "Focus", null));
              }
              _setBackgroundColor(ve) {
                const Se = this.data.backgroundColor || null;
                ve.style.backgroundColor = Se === null ? "transparent" : f.Util.makeHexColor(Se[0], Se[1], Se[2]);
              }
              _setTextStyle(ve) {
                const Se = [
                  "left",
                  "center",
                  "right"
                ], { fontColor: Re } = this.data.defaultAppearanceData, $e = this.data.defaultAppearanceData.fontSize || b, Pe = ve.style;
                let Te;
                const Ie = 2, jt = (ut) => Math.round(10 * ut) / 10;
                if (this.data.multiLine) {
                  const ut = Math.abs(this.data.rect[3] - this.data.rect[1] - Ie), it = Math.round(ut / (f.LINE_FACTOR * $e)) || 1, Je = ut / it;
                  Te = Math.min($e, jt(Je / f.LINE_FACTOR));
                } else {
                  const ut = Math.abs(this.data.rect[3] - this.data.rect[1] - Ie);
                  Te = Math.min($e, jt(ut / f.LINE_FACTOR));
                }
                Pe.fontSize = `calc(${Te}px * var(--scale-factor))`, Pe.color = f.Util.makeHexColor(Re[0], Re[1], Re[2]), this.data.textAlignment !== null && (Pe.textAlign = Se[this.data.textAlignment]);
              }
              _setRequired(ve, Se) {
                Se ? ve.setAttribute("required", true) : ve.removeAttribute("required"), ve.setAttribute("aria-required", Se);
              }
            }
            class M extends R {
              constructor(ve) {
                const Se = ve.renderForms || !ve.data.hasAppearance && !!ve.data.fieldValue;
                super(ve, {
                  isRenderable: Se
                });
              }
              setPropertyOnSiblings(ve, Se, Re, $e) {
                const Pe = this.annotationStorage;
                for (const Te of this._getElementsByName(ve.name, ve.id)) Te.domElement && (Te.domElement[Se] = Re), Pe.setValue(Te.id, {
                  [$e]: Re
                });
              }
              render() {
                var _a2, _b;
                const ve = this.annotationStorage, Se = this.data.id;
                this.container.classList.add("textWidgetAnnotation");
                let Re = null;
                if (this.renderForms) {
                  const $e = ve.getValue(Se, {
                    value: this.data.fieldValue
                  });
                  let Pe = $e.value || "";
                  const Te = ve.getValue(Se, {
                    charLimit: this.data.maxLen
                  }).charLimit;
                  Te && Pe.length > Te && (Pe = Pe.slice(0, Te));
                  let Ie = $e.formattedValue || ((_a2 = this.data.textContent) == null ? void 0 : _a2.join(`
`)) || null;
                  Ie && this.data.comb && (Ie = Ie.replaceAll(/\s+/g, ""));
                  const jt = {
                    userValue: Pe,
                    formattedValue: Ie,
                    lastCommittedValue: null,
                    commitKey: 1,
                    focused: false
                  };
                  this.data.multiLine ? (Re = document.createElement("textarea"), Re.textContent = Ie ?? Pe, this.data.doNotScroll && (Re.style.overflowY = "hidden")) : (Re = document.createElement("input"), Re.type = "text", Re.setAttribute("value", Ie ?? Pe), this.data.doNotScroll && (Re.style.overflowX = "hidden")), this.data.hasOwnCanvas && (Re.hidden = true), E.add(Re), Re.setAttribute("data-element-id", Se), Re.disabled = this.data.readOnly, Re.name = this.data.fieldName, Re.tabIndex = A, this._setRequired(Re, this.data.required), Te && (Re.maxLength = Te), Re.addEventListener("input", (it) => {
                    ve.setValue(Se, {
                      value: it.target.value
                    }), this.setPropertyOnSiblings(Re, "value", it.target.value, "value"), jt.formattedValue = null;
                  }), Re.addEventListener("resetform", (it) => {
                    const Je = this.data.defaultFieldValue ?? "";
                    Re.value = jt.userValue = Je, jt.formattedValue = null;
                  });
                  let ut = (it) => {
                    const { formattedValue: Je } = jt;
                    Je != null && (it.target.value = Je), it.target.scrollLeft = 0;
                  };
                  if (this.enableScripting && this.hasJSActions) {
                    Re.addEventListener("focus", (Je) => {
                      if (jt.focused) return;
                      const { target: $t } = Je;
                      jt.userValue && ($t.value = jt.userValue), jt.lastCommittedValue = $t.value, jt.commitKey = 1, jt.focused = true;
                    }), Re.addEventListener("updatefromsandbox", (Je) => {
                      this.showElementAndHideCanvas(Je.target);
                      const $t = {
                        value(kt) {
                          jt.userValue = kt.detail.value ?? "", ve.setValue(Se, {
                            value: jt.userValue.toString()
                          }), kt.target.value = jt.userValue;
                        },
                        formattedValue(kt) {
                          const { formattedValue: sr } = kt.detail;
                          jt.formattedValue = sr, sr != null && kt.target !== document.activeElement && (kt.target.value = sr), ve.setValue(Se, {
                            formattedValue: sr
                          });
                        },
                        selRange(kt) {
                          kt.target.setSelectionRange(...kt.detail.selRange);
                        },
                        charLimit: (kt) => {
                          var _a3;
                          const { charLimit: sr } = kt.detail, { target: Cr } = kt;
                          if (sr === 0) {
                            Cr.removeAttribute("maxLength");
                            return;
                          }
                          Cr.setAttribute("maxLength", sr);
                          let Ht = jt.userValue;
                          !Ht || Ht.length <= sr || (Ht = Ht.slice(0, sr), Cr.value = jt.userValue = Ht, ve.setValue(Se, {
                            value: Ht
                          }), (_a3 = this.linkService.eventBus) == null ? void 0 : _a3.dispatch("dispatcheventinsandbox", {
                            source: this,
                            detail: {
                              id: Se,
                              name: "Keystroke",
                              value: Ht,
                              willCommit: true,
                              commitKey: 1,
                              selStart: Cr.selectionStart,
                              selEnd: Cr.selectionEnd
                            }
                          }));
                        }
                      };
                      this._dispatchEventFromSandbox($t, Je);
                    }), Re.addEventListener("keydown", (Je) => {
                      var _a3;
                      jt.commitKey = 1;
                      let $t = -1;
                      if (Je.key === "Escape" ? $t = 0 : Je.key === "Enter" && !this.data.multiLine ? $t = 2 : Je.key === "Tab" && (jt.commitKey = 3), $t === -1) return;
                      const { value: kt } = Je.target;
                      jt.lastCommittedValue !== kt && (jt.lastCommittedValue = kt, jt.userValue = kt, (_a3 = this.linkService.eventBus) == null ? void 0 : _a3.dispatch("dispatcheventinsandbox", {
                        source: this,
                        detail: {
                          id: Se,
                          name: "Keystroke",
                          value: kt,
                          willCommit: true,
                          commitKey: $t,
                          selStart: Je.target.selectionStart,
                          selEnd: Je.target.selectionEnd
                        }
                      }));
                    });
                    const it = ut;
                    ut = null, Re.addEventListener("blur", (Je) => {
                      var _a3;
                      if (!jt.focused || !Je.relatedTarget) return;
                      jt.focused = false;
                      const { value: $t } = Je.target;
                      jt.userValue = $t, jt.lastCommittedValue !== $t && ((_a3 = this.linkService.eventBus) == null ? void 0 : _a3.dispatch("dispatcheventinsandbox", {
                        source: this,
                        detail: {
                          id: Se,
                          name: "Keystroke",
                          value: $t,
                          willCommit: true,
                          commitKey: jt.commitKey,
                          selStart: Je.target.selectionStart,
                          selEnd: Je.target.selectionEnd
                        }
                      })), it(Je);
                    }), ((_b = this.data.actions) == null ? void 0 : _b.Keystroke) && Re.addEventListener("beforeinput", (Je) => {
                      var _a3;
                      jt.lastCommittedValue = null;
                      const { data: $t, target: kt } = Je, { value: sr, selectionStart: Cr, selectionEnd: Ht } = kt;
                      let wr = Cr, cr = Ht;
                      switch (Je.inputType) {
                        case "deleteWordBackward": {
                          const _r3 = sr.substring(0, Cr).match(/\w*[^\w]*$/);
                          _r3 && (wr -= _r3[0].length);
                          break;
                        }
                        case "deleteWordForward": {
                          const _r3 = sr.substring(Cr).match(/^[^\w]*\w*/);
                          _r3 && (cr += _r3[0].length);
                          break;
                        }
                        case "deleteContentBackward":
                          Cr === Ht && (wr -= 1);
                          break;
                        case "deleteContentForward":
                          Cr === Ht && (cr += 1);
                          break;
                      }
                      Je.preventDefault(), (_a3 = this.linkService.eventBus) == null ? void 0 : _a3.dispatch("dispatcheventinsandbox", {
                        source: this,
                        detail: {
                          id: Se,
                          name: "Keystroke",
                          value: sr,
                          change: $t || "",
                          willCommit: false,
                          selStart: wr,
                          selEnd: cr
                        }
                      });
                    }), this._setEventListeners(Re, jt, [
                      [
                        "focus",
                        "Focus"
                      ],
                      [
                        "blur",
                        "Blur"
                      ],
                      [
                        "mousedown",
                        "Mouse Down"
                      ],
                      [
                        "mouseenter",
                        "Mouse Enter"
                      ],
                      [
                        "mouseleave",
                        "Mouse Exit"
                      ],
                      [
                        "mouseup",
                        "Mouse Up"
                      ]
                    ], (Je) => Je.target.value);
                  }
                  if (ut && Re.addEventListener("blur", ut), this.data.comb) {
                    const Je = (this.data.rect[2] - this.data.rect[0]) / Te;
                    Re.classList.add("comb"), Re.style.letterSpacing = `calc(${Je}px * var(--scale-factor) - 1ch)`;
                  }
                } else Re = document.createElement("div"), Re.textContent = this.data.fieldValue, Re.style.verticalAlign = "middle", Re.style.display = "table-cell";
                return this._setTextStyle(Re), this._setBackgroundColor(Re), this._setDefaultPropertiesFromJS(Re), this.container.append(Re), this.container;
              }
            }
            class T extends R {
              constructor(ve) {
                super(ve, {
                  isRenderable: !!ve.data.hasOwnCanvas
                });
              }
            }
            class D extends R {
              constructor(ve) {
                super(ve, {
                  isRenderable: ve.renderForms
                });
              }
              render() {
                const ve = this.annotationStorage, Se = this.data, Re = Se.id;
                let $e = ve.getValue(Re, {
                  value: Se.exportValue === Se.fieldValue
                }).value;
                typeof $e == "string" && ($e = $e !== "Off", ve.setValue(Re, {
                  value: $e
                })), this.container.classList.add("buttonWidgetAnnotation", "checkBox");
                const Pe = document.createElement("input");
                return E.add(Pe), Pe.setAttribute("data-element-id", Re), Pe.disabled = Se.readOnly, this._setRequired(Pe, this.data.required), Pe.type = "checkbox", Pe.name = Se.fieldName, $e && Pe.setAttribute("checked", true), Pe.setAttribute("exportValue", Se.exportValue), Pe.tabIndex = A, Pe.addEventListener("change", (Te) => {
                  const { name: Ie, checked: jt } = Te.target;
                  for (const ut of this._getElementsByName(Ie, Re)) {
                    const it = jt && ut.exportValue === Se.exportValue;
                    ut.domElement && (ut.domElement.checked = it), ve.setValue(ut.id, {
                      value: it
                    });
                  }
                  ve.setValue(Re, {
                    value: jt
                  });
                }), Pe.addEventListener("resetform", (Te) => {
                  const Ie = Se.defaultFieldValue || "Off";
                  Te.target.checked = Ie === Se.exportValue;
                }), this.enableScripting && this.hasJSActions && (Pe.addEventListener("updatefromsandbox", (Te) => {
                  const Ie = {
                    value(jt) {
                      jt.target.checked = jt.detail.value !== "Off", ve.setValue(Re, {
                        value: jt.target.checked
                      });
                    }
                  };
                  this._dispatchEventFromSandbox(Ie, Te);
                }), this._setEventListeners(Pe, null, [
                  [
                    "change",
                    "Validate"
                  ],
                  [
                    "change",
                    "Action"
                  ],
                  [
                    "focus",
                    "Focus"
                  ],
                  [
                    "blur",
                    "Blur"
                  ],
                  [
                    "mousedown",
                    "Mouse Down"
                  ],
                  [
                    "mouseenter",
                    "Mouse Enter"
                  ],
                  [
                    "mouseleave",
                    "Mouse Exit"
                  ],
                  [
                    "mouseup",
                    "Mouse Up"
                  ]
                ], (Te) => Te.target.checked)), this._setBackgroundColor(Pe), this._setDefaultPropertiesFromJS(Pe), this.container.append(Pe), this.container;
              }
            }
            class O extends R {
              constructor(ve) {
                super(ve, {
                  isRenderable: ve.renderForms
                });
              }
              render() {
                this.container.classList.add("buttonWidgetAnnotation", "radioButton");
                const ve = this.annotationStorage, Se = this.data, Re = Se.id;
                let $e = ve.getValue(Re, {
                  value: Se.fieldValue === Se.buttonValue
                }).value;
                typeof $e == "string" && ($e = $e !== Se.buttonValue, ve.setValue(Re, {
                  value: $e
                }));
                const Pe = document.createElement("input");
                if (E.add(Pe), Pe.setAttribute("data-element-id", Re), Pe.disabled = Se.readOnly, this._setRequired(Pe, this.data.required), Pe.type = "radio", Pe.name = Se.fieldName, $e && Pe.setAttribute("checked", true), Pe.tabIndex = A, Pe.addEventListener("change", (Te) => {
                  const { name: Ie, checked: jt } = Te.target;
                  for (const ut of this._getElementsByName(Ie, Re)) ve.setValue(ut.id, {
                    value: false
                  });
                  ve.setValue(Re, {
                    value: jt
                  });
                }), Pe.addEventListener("resetform", (Te) => {
                  const Ie = Se.defaultFieldValue;
                  Te.target.checked = Ie != null && Ie === Se.buttonValue;
                }), this.enableScripting && this.hasJSActions) {
                  const Te = Se.buttonValue;
                  Pe.addEventListener("updatefromsandbox", (Ie) => {
                    const jt = {
                      value: (ut) => {
                        const it = Te === ut.detail.value;
                        for (const Je of this._getElementsByName(ut.target.name)) {
                          const $t = it && Je.id === Re;
                          Je.domElement && (Je.domElement.checked = $t), ve.setValue(Je.id, {
                            value: $t
                          });
                        }
                      }
                    };
                    this._dispatchEventFromSandbox(jt, Ie);
                  }), this._setEventListeners(Pe, null, [
                    [
                      "change",
                      "Validate"
                    ],
                    [
                      "change",
                      "Action"
                    ],
                    [
                      "focus",
                      "Focus"
                    ],
                    [
                      "blur",
                      "Blur"
                    ],
                    [
                      "mousedown",
                      "Mouse Down"
                    ],
                    [
                      "mouseenter",
                      "Mouse Enter"
                    ],
                    [
                      "mouseleave",
                      "Mouse Exit"
                    ],
                    [
                      "mouseup",
                      "Mouse Up"
                    ]
                  ], (Ie) => Ie.target.checked);
                }
                return this._setBackgroundColor(Pe), this._setDefaultPropertiesFromJS(Pe), this.container.append(Pe), this.container;
              }
            }
            class q extends C {
              constructor(ve) {
                super(ve, {
                  ignoreBorder: ve.data.hasAppearance
                });
              }
              render() {
                const ve = super.render();
                ve.classList.add("buttonWidgetAnnotation", "pushButton"), this.data.alternativeText && (ve.title = this.data.alternativeText);
                const Se = ve.lastChild;
                return this.enableScripting && this.hasJSActions && Se && (this._setDefaultPropertiesFromJS(Se), Se.addEventListener("updatefromsandbox", (Re) => {
                  this._dispatchEventFromSandbox({}, Re);
                })), ve;
              }
            }
            class Y extends R {
              constructor(ve) {
                super(ve, {
                  isRenderable: ve.renderForms
                });
              }
              render() {
                this.container.classList.add("choiceWidgetAnnotation");
                const ve = this.annotationStorage, Se = this.data.id, Re = ve.getValue(Se, {
                  value: this.data.fieldValue
                }), $e = document.createElement("select");
                E.add($e), $e.setAttribute("data-element-id", Se), $e.disabled = this.data.readOnly, this._setRequired($e, this.data.required), $e.name = this.data.fieldName, $e.tabIndex = A;
                let Pe = this.data.combo && this.data.options.length > 0;
                this.data.combo || ($e.size = this.data.options.length, this.data.multiSelect && ($e.multiple = true)), $e.addEventListener("resetform", (it) => {
                  const Je = this.data.defaultFieldValue;
                  for (const $t of $e.options) $t.selected = $t.value === Je;
                });
                for (const it of this.data.options) {
                  const Je = document.createElement("option");
                  Je.textContent = it.displayValue, Je.value = it.exportValue, Re.value.includes(it.exportValue) && (Je.setAttribute("selected", true), Pe = false), $e.append(Je);
                }
                let Te = null;
                if (Pe) {
                  const it = document.createElement("option");
                  it.value = " ", it.setAttribute("hidden", true), it.setAttribute("selected", true), $e.prepend(it), Te = () => {
                    it.remove(), $e.removeEventListener("input", Te), Te = null;
                  }, $e.addEventListener("input", Te);
                }
                const Ie = (it) => {
                  const Je = it ? "value" : "textContent", { options: $t, multiple: kt } = $e;
                  return kt ? Array.prototype.filter.call($t, (sr) => sr.selected).map((sr) => sr[Je]) : $t.selectedIndex === -1 ? null : $t[$t.selectedIndex][Je];
                };
                let jt = Ie(false);
                const ut = (it) => {
                  const Je = it.target.options;
                  return Array.prototype.map.call(Je, ($t) => ({
                    displayValue: $t.textContent,
                    exportValue: $t.value
                  }));
                };
                return this.enableScripting && this.hasJSActions ? ($e.addEventListener("updatefromsandbox", (it) => {
                  const Je = {
                    value($t) {
                      Te == null ? void 0 : Te();
                      const kt = $t.detail.value, sr = new Set(Array.isArray(kt) ? kt : [
                        kt
                      ]);
                      for (const Cr of $e.options) Cr.selected = sr.has(Cr.value);
                      ve.setValue(Se, {
                        value: Ie(true)
                      }), jt = Ie(false);
                    },
                    multipleSelection($t) {
                      $e.multiple = true;
                    },
                    remove($t) {
                      const kt = $e.options, sr = $t.detail.remove;
                      kt[sr].selected = false, $e.remove(sr), kt.length > 0 && Array.prototype.findIndex.call(kt, (Ht) => Ht.selected) === -1 && (kt[0].selected = true), ve.setValue(Se, {
                        value: Ie(true),
                        items: ut($t)
                      }), jt = Ie(false);
                    },
                    clear($t) {
                      for (; $e.length !== 0; ) $e.remove(0);
                      ve.setValue(Se, {
                        value: null,
                        items: []
                      }), jt = Ie(false);
                    },
                    insert($t) {
                      const { index: kt, displayValue: sr, exportValue: Cr } = $t.detail.insert, Ht = $e.children[kt], wr = document.createElement("option");
                      wr.textContent = sr, wr.value = Cr, Ht ? Ht.before(wr) : $e.append(wr), ve.setValue(Se, {
                        value: Ie(true),
                        items: ut($t)
                      }), jt = Ie(false);
                    },
                    items($t) {
                      const { items: kt } = $t.detail;
                      for (; $e.length !== 0; ) $e.remove(0);
                      for (const sr of kt) {
                        const { displayValue: Cr, exportValue: Ht } = sr, wr = document.createElement("option");
                        wr.textContent = Cr, wr.value = Ht, $e.append(wr);
                      }
                      $e.options.length > 0 && ($e.options[0].selected = true), ve.setValue(Se, {
                        value: Ie(true),
                        items: ut($t)
                      }), jt = Ie(false);
                    },
                    indices($t) {
                      const kt = new Set($t.detail.indices);
                      for (const sr of $t.target.options) sr.selected = kt.has(sr.index);
                      ve.setValue(Se, {
                        value: Ie(true)
                      }), jt = Ie(false);
                    },
                    editable($t) {
                      $t.target.disabled = !$t.detail.editable;
                    }
                  };
                  this._dispatchEventFromSandbox(Je, it);
                }), $e.addEventListener("input", (it) => {
                  var _a2;
                  const Je = Ie(true);
                  ve.setValue(Se, {
                    value: Je
                  }), it.preventDefault(), (_a2 = this.linkService.eventBus) == null ? void 0 : _a2.dispatch("dispatcheventinsandbox", {
                    source: this,
                    detail: {
                      id: Se,
                      name: "Keystroke",
                      value: jt,
                      changeEx: Je,
                      willCommit: false,
                      commitKey: 1,
                      keyDown: false
                    }
                  });
                }), this._setEventListeners($e, null, [
                  [
                    "focus",
                    "Focus"
                  ],
                  [
                    "blur",
                    "Blur"
                  ],
                  [
                    "mousedown",
                    "Mouse Down"
                  ],
                  [
                    "mouseenter",
                    "Mouse Enter"
                  ],
                  [
                    "mouseleave",
                    "Mouse Exit"
                  ],
                  [
                    "mouseup",
                    "Mouse Up"
                  ],
                  [
                    "input",
                    "Action"
                  ],
                  [
                    "input",
                    "Validate"
                  ]
                ], (it) => it.target.value)) : $e.addEventListener("input", function(it) {
                  ve.setValue(Se, {
                    value: Ie(true)
                  });
                }), this.data.combo && this._setTextStyle($e), this._setBackgroundColor($e), this._setDefaultPropertiesFromJS($e), this.container.append($e), this.container;
              }
            }
            class te extends S {
              constructor(ve) {
                const { data: Se, elements: Re } = ve;
                super(ve, {
                  isRenderable: S._hasPopupData(Se)
                }), this.elements = Re;
              }
              render() {
                this.container.classList.add("popupAnnotation");
                const ve = new ne({
                  container: this.container,
                  color: this.data.color,
                  titleObj: this.data.titleObj,
                  modificationDate: this.data.modificationDate,
                  contentsObj: this.data.contentsObj,
                  richText: this.data.richText,
                  rect: this.data.rect,
                  parentRect: this.data.parentRect || null,
                  parent: this.parent,
                  elements: this.elements,
                  open: this.data.open
                }), Se = [];
                for (const Re of this.elements) Re.popup = ve, Se.push(Re.data.id), Re.addHighlightArea();
                return this.container.setAttribute("aria-controls", Se.map((Re) => `${f.AnnotationPrefix}${Re}`).join(",")), this.container;
              }
            }
            class ne {
              constructor({ container: ve, color: Se, elements: Re, titleObj: $e, modificationDate: Pe, contentsObj: Te, richText: Ie, parent: jt, rect: ut, parentRect: it, open: Je }) {
                __privateAdd(this, _ne_instances);
                __privateAdd(this, _e3, null);
                __privateAdd(this, _t2, __privateMethod(this, _ne_instances, u_fn).bind(this));
                __privateAdd(this, _r, __privateMethod(this, _ne_instances, E_fn).bind(this));
                __privateAdd(this, _n, __privateMethod(this, _ne_instances, j_fn).bind(this));
                __privateAdd(this, _o2, __privateMethod(this, _ne_instances, A_fn).bind(this));
                __privateAdd(this, _i, null);
                __privateAdd(this, _s, null);
                __privateAdd(this, _l, null);
                __privateAdd(this, _c, null);
                __privateAdd(this, _a, null);
                __privateAdd(this, _p, null);
                __privateAdd(this, _d, false);
                __privateAdd(this, _f, null);
                __privateAdd(this, _m, null);
                __privateAdd(this, _g, null);
                __privateAdd(this, _x, null);
                __privateAdd(this, _h, false);
                var _a2;
                __privateSet(this, _s, ve), __privateSet(this, _x, $e), __privateSet(this, _l, Te), __privateSet(this, _g, Ie), __privateSet(this, _a, jt), __privateSet(this, _i, Se), __privateSet(this, _m, ut), __privateSet(this, _p, it), __privateSet(this, _c, Re);
                const $t = p.PDFDateString.toDateObject(Pe);
                $t && __privateSet(this, _e3, jt.l10n.get("annotation_date_string", {
                  date: $t.toLocaleDateString(),
                  time: $t.toLocaleTimeString()
                })), this.trigger = Re.flatMap((kt) => kt.getElementsToTriggerPopup());
                for (const kt of this.trigger) kt.addEventListener("click", __privateGet(this, _o2)), kt.addEventListener("mouseenter", __privateGet(this, _n)), kt.addEventListener("mouseleave", __privateGet(this, _r)), kt.classList.add("popupTriggerArea");
                for (const kt of Re) (_a2 = kt.container) == null ? void 0 : _a2.addEventListener("keydown", __privateGet(this, _t2));
                __privateGet(this, _s).hidden = true, Je && __privateMethod(this, _ne_instances, A_fn).call(this);
              }
              render() {
                if (__privateGet(this, _f)) return;
                const { page: { view: ve }, viewport: { rawDims: { pageWidth: Se, pageHeight: Re, pageX: $e, pageY: Pe } } } = __privateGet(this, _a), Te = __privateSet(this, _f, document.createElement("div"));
                if (Te.className = "popup", __privateGet(this, _i)) {
                  const _r3 = Te.style.outlineColor = f.Util.makeHexColor(...__privateGet(this, _i));
                  CSS.supports("background-color", "color-mix(in srgb, red 30%, white)") ? Te.style.backgroundColor = `color-mix(in srgb, ${_r3} 30%, white)` : Te.style.backgroundColor = f.Util.makeHexColor(...__privateGet(this, _i).map((dr) => Math.floor(0.7 * (255 - dr) + dr)));
                }
                const Ie = document.createElement("span");
                Ie.className = "header";
                const jt = document.createElement("h1");
                if (Ie.append(jt), { dir: jt.dir, str: jt.textContent } = __privateGet(this, _x), Te.append(Ie), __privateGet(this, _e3)) {
                  const _r3 = document.createElement("span");
                  _r3.classList.add("popupDate"), __privateGet(this, _e3).then((lr) => {
                    _r3.textContent = lr;
                  }), Ie.append(_r3);
                }
                const ut = __privateGet(this, _l), it = __privateGet(this, _g);
                if ((it == null ? void 0 : it.str) && (!(ut == null ? void 0 : ut.str) || ut.str === it.str)) v.XfaLayer.render({
                  xfaHtml: it.html,
                  intent: "richText",
                  div: Te
                }), Te.lastChild.classList.add("richText", "popupContent");
                else {
                  const _r3 = this._formatContents(ut);
                  Te.append(_r3);
                }
                let Je = !!__privateGet(this, _p), $t = Je ? __privateGet(this, _p) : __privateGet(this, _m);
                for (const _r3 of __privateGet(this, _c)) if (!$t || f.Util.intersect(_r3.data.rect, $t) !== null) {
                  $t = _r3.data.rect, Je = true;
                  break;
                }
                const kt = f.Util.normalizeRect([
                  $t[0],
                  ve[3] - $t[1] + ve[1],
                  $t[2],
                  ve[3] - $t[3] + ve[1]
                ]), Cr = Je ? $t[2] - $t[0] + 5 : 0, Ht = kt[0] + Cr, wr = kt[1], { style: cr } = __privateGet(this, _s);
                cr.left = `${100 * (Ht - $e) / Se}%`, cr.top = `${100 * (wr - Pe) / Re}%`, __privateGet(this, _s).append(Te);
              }
              _formatContents({ str: ve, dir: Se }) {
                const Re = document.createElement("p");
                Re.classList.add("popupContent"), Re.dir = Se;
                const $e = ve.split(/(?:\r\n?|\n)/);
                for (let Pe = 0, Te = $e.length; Pe < Te; ++Pe) {
                  const Ie = $e[Pe];
                  Re.append(document.createTextNode(Ie)), Pe < Te - 1 && Re.append(document.createElement("br"));
                }
                return Re;
              }
              forceHide() {
                __privateSet(this, _h, this.isVisible), __privateGet(this, _h) && (__privateGet(this, _s).hidden = true);
              }
              maybeShow() {
                __privateGet(this, _h) && (__privateSet(this, _h, false), __privateGet(this, _s).hidden = false);
              }
              get isVisible() {
                return __privateGet(this, _s).hidden === false;
              }
            }
            _e3 = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _a = new WeakMap();
            _p = new WeakMap();
            _d = new WeakMap();
            _f = new WeakMap();
            _m = new WeakMap();
            _g = new WeakMap();
            _x = new WeakMap();
            _h = new WeakMap();
            _ne_instances = new WeakSet();
            u_fn = function(ve) {
              ve.altKey || ve.shiftKey || ve.ctrlKey || ve.metaKey || (ve.key === "Enter" || ve.key === "Escape" && __privateGet(this, _d)) && __privateMethod(this, _ne_instances, A_fn).call(this);
            };
            A_fn = function() {
              __privateSet(this, _d, !__privateGet(this, _d)), __privateGet(this, _d) ? (__privateMethod(this, _ne_instances, j_fn).call(this), __privateGet(this, _s).addEventListener("click", __privateGet(this, _o2)), __privateGet(this, _s).addEventListener("keydown", __privateGet(this, _t2))) : (__privateMethod(this, _ne_instances, E_fn).call(this), __privateGet(this, _s).removeEventListener("click", __privateGet(this, _o2)), __privateGet(this, _s).removeEventListener("keydown", __privateGet(this, _t2)));
            };
            j_fn = function() {
              __privateGet(this, _f) || this.render(), this.isVisible ? __privateGet(this, _d) && __privateGet(this, _s).classList.add("focused") : (__privateGet(this, _s).hidden = false, __privateGet(this, _s).style.zIndex = parseInt(__privateGet(this, _s).style.zIndex) + 1e3);
            };
            E_fn = function() {
              __privateGet(this, _s).classList.remove("focused"), !(__privateGet(this, _d) || !this.isVisible) && (__privateGet(this, _s).hidden = true, __privateGet(this, _s).style.zIndex = parseInt(__privateGet(this, _s).style.zIndex) - 1e3);
            };
            class le extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                }), this.textContent = ve.data.textContent, this.textPosition = ve.data.textPosition, this.annotationEditorType = f.AnnotationEditorType.FREETEXT;
              }
              render() {
                if (this.container.classList.add("freeTextAnnotation"), this.textContent) {
                  const ve = document.createElement("div");
                  ve.classList.add("annotationTextContent"), ve.setAttribute("role", "comment");
                  for (const Se of this.textContent) {
                    const Re = document.createElement("span");
                    Re.textContent = Se, ve.append(Re);
                  }
                  this.container.append(ve);
                }
                return !this.data.popupRef && this.hasPopupData && this._createPopup(), this._editOnDoubleClick(), this.container;
              }
            }
            u.FreeTextAnnotationElement = le;
            class ce extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                });
                __privateAdd(this, _e4, null);
              }
              render() {
                this.container.classList.add("lineAnnotation");
                const ve = this.data, { width: Se, height: Re } = j(ve.rect), $e = this.svgFactory.create(Se, Re, true), Pe = __privateSet(this, _e4, this.svgFactory.createElement("svg:line"));
                return Pe.setAttribute("x1", ve.rect[2] - ve.lineCoordinates[0]), Pe.setAttribute("y1", ve.rect[3] - ve.lineCoordinates[1]), Pe.setAttribute("x2", ve.rect[2] - ve.lineCoordinates[2]), Pe.setAttribute("y2", ve.rect[3] - ve.lineCoordinates[3]), Pe.setAttribute("stroke-width", ve.borderStyle.width || 1), Pe.setAttribute("stroke", "transparent"), Pe.setAttribute("fill", "transparent"), $e.append(Pe), this.container.append($e), !ve.popupRef && this.hasPopupData && this._createPopup(), this.container;
              }
              getElementsToTriggerPopup() {
                return __privateGet(this, _e4);
              }
              addHighlightArea() {
                this.container.classList.add("highlightArea");
              }
            }
            _e4 = new WeakMap();
            class fe extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                });
                __privateAdd(this, _e5, null);
              }
              render() {
                this.container.classList.add("squareAnnotation");
                const ve = this.data, { width: Se, height: Re } = j(ve.rect), $e = this.svgFactory.create(Se, Re, true), Pe = ve.borderStyle.width, Te = __privateSet(this, _e5, this.svgFactory.createElement("svg:rect"));
                return Te.setAttribute("x", Pe / 2), Te.setAttribute("y", Pe / 2), Te.setAttribute("width", Se - Pe), Te.setAttribute("height", Re - Pe), Te.setAttribute("stroke-width", Pe || 1), Te.setAttribute("stroke", "transparent"), Te.setAttribute("fill", "transparent"), $e.append(Te), this.container.append($e), !ve.popupRef && this.hasPopupData && this._createPopup(), this.container;
              }
              getElementsToTriggerPopup() {
                return __privateGet(this, _e5);
              }
              addHighlightArea() {
                this.container.classList.add("highlightArea");
              }
            }
            _e5 = new WeakMap();
            class ue extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                });
                __privateAdd(this, _e6, null);
              }
              render() {
                this.container.classList.add("circleAnnotation");
                const ve = this.data, { width: Se, height: Re } = j(ve.rect), $e = this.svgFactory.create(Se, Re, true), Pe = ve.borderStyle.width, Te = __privateSet(this, _e6, this.svgFactory.createElement("svg:ellipse"));
                return Te.setAttribute("cx", Se / 2), Te.setAttribute("cy", Re / 2), Te.setAttribute("rx", Se / 2 - Pe / 2), Te.setAttribute("ry", Re / 2 - Pe / 2), Te.setAttribute("stroke-width", Pe || 1), Te.setAttribute("stroke", "transparent"), Te.setAttribute("fill", "transparent"), $e.append(Te), this.container.append($e), !ve.popupRef && this.hasPopupData && this._createPopup(), this.container;
              }
              getElementsToTriggerPopup() {
                return __privateGet(this, _e6);
              }
              addHighlightArea() {
                this.container.classList.add("highlightArea");
              }
            }
            _e6 = new WeakMap();
            class ge extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                });
                __privateAdd(this, _e7, null);
                this.containerClassName = "polylineAnnotation", this.svgElementName = "svg:polyline";
              }
              render() {
                this.container.classList.add(this.containerClassName);
                const ve = this.data, { width: Se, height: Re } = j(ve.rect), $e = this.svgFactory.create(Se, Re, true);
                let Pe = [];
                for (const Ie of ve.vertices) {
                  const jt = Ie.x - ve.rect[0], ut = ve.rect[3] - Ie.y;
                  Pe.push(jt + "," + ut);
                }
                Pe = Pe.join(" ");
                const Te = __privateSet(this, _e7, this.svgFactory.createElement(this.svgElementName));
                return Te.setAttribute("points", Pe), Te.setAttribute("stroke-width", ve.borderStyle.width || 1), Te.setAttribute("stroke", "transparent"), Te.setAttribute("fill", "transparent"), $e.append(Te), this.container.append($e), !ve.popupRef && this.hasPopupData && this._createPopup(), this.container;
              }
              getElementsToTriggerPopup() {
                return __privateGet(this, _e7);
              }
              addHighlightArea() {
                this.container.classList.add("highlightArea");
              }
            }
            _e7 = new WeakMap();
            class me extends ge {
              constructor(ve) {
                super(ve), this.containerClassName = "polygonAnnotation", this.svgElementName = "svg:polygon";
              }
            }
            class se extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                });
              }
              render() {
                return this.container.classList.add("caretAnnotation"), !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container;
              }
            }
            class oe extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                });
                __privateAdd(this, _e8, []);
                this.containerClassName = "inkAnnotation", this.svgElementName = "svg:polyline", this.annotationEditorType = f.AnnotationEditorType.INK;
              }
              render() {
                this.container.classList.add(this.containerClassName);
                const ve = this.data, { width: Se, height: Re } = j(ve.rect), $e = this.svgFactory.create(Se, Re, true);
                for (const Pe of ve.inkLists) {
                  let Te = [];
                  for (const jt of Pe) {
                    const ut = jt.x - ve.rect[0], it = ve.rect[3] - jt.y;
                    Te.push(`${ut},${it}`);
                  }
                  Te = Te.join(" ");
                  const Ie = this.svgFactory.createElement(this.svgElementName);
                  __privateGet(this, _e8).push(Ie), Ie.setAttribute("points", Te), Ie.setAttribute("stroke-width", ve.borderStyle.width || 1), Ie.setAttribute("stroke", "transparent"), Ie.setAttribute("fill", "transparent"), !ve.popupRef && this.hasPopupData && this._createPopup(), $e.append(Ie);
                }
                return this.container.append($e), this.container;
              }
              getElementsToTriggerPopup() {
                return __privateGet(this, _e8);
              }
              addHighlightArea() {
                this.container.classList.add("highlightArea");
              }
            }
            _e8 = new WeakMap();
            u.InkAnnotationElement = oe;
            class pe extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true,
                  createQuadrilaterals: true
                });
              }
              render() {
                return !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container.classList.add("highlightAnnotation"), this.container;
              }
            }
            class xe extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true,
                  createQuadrilaterals: true
                });
              }
              render() {
                return !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container.classList.add("underlineAnnotation"), this.container;
              }
            }
            class ie extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true,
                  createQuadrilaterals: true
                });
              }
              render() {
                return !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container.classList.add("squigglyAnnotation"), this.container;
              }
            }
            class be extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true,
                  createQuadrilaterals: true
                });
              }
              render() {
                return !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container.classList.add("strikeoutAnnotation"), this.container;
              }
            }
            class Ae extends S {
              constructor(ve) {
                super(ve, {
                  isRenderable: true,
                  ignoreBorder: true
                });
              }
              render() {
                return this.container.classList.add("stampAnnotation"), !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container;
              }
            }
            u.StampAnnotationElement = Ae;
            class ye extends S {
              constructor(ve) {
                var _a2;
                super(ve, {
                  isRenderable: true
                });
                __privateAdd(this, _ye_instances);
                __privateAdd(this, _e9, null);
                const { filename: Se, content: Re } = this.data.file;
                this.filename = (0, p.getFilenameFromUrl)(Se, true), this.content = Re, (_a2 = this.linkService.eventBus) == null ? void 0 : _a2.dispatch("fileattachmentannotation", {
                  source: this,
                  filename: Se,
                  content: Re
                });
              }
              render() {
                this.container.classList.add("fileAttachmentAnnotation");
                const { container: ve, data: Se } = this;
                let Re;
                Se.hasAppearance || Se.fillAlpha === 0 ? Re = document.createElement("div") : (Re = document.createElement("img"), Re.src = `${this.imageResourcesPath}annotation-${/paperclip/i.test(Se.name) ? "paperclip" : "pushpin"}.svg`, Se.fillAlpha && Se.fillAlpha < 1 && (Re.style = `filter: opacity(${Math.round(Se.fillAlpha * 100)}%);`)), Re.addEventListener("dblclick", __privateMethod(this, _ye_instances, t_fn2).bind(this)), __privateSet(this, _e9, Re);
                const { isMac: $e } = f.FeatureTest.platform;
                return ve.addEventListener("keydown", (Pe) => {
                  Pe.key === "Enter" && ($e ? Pe.metaKey : Pe.ctrlKey) && __privateMethod(this, _ye_instances, t_fn2).call(this);
                }), !Se.popupRef && this.hasPopupData ? this._createPopup() : Re.classList.add("popupTriggerArea"), ve.append(Re), ve;
              }
              getElementsToTriggerPopup() {
                return __privateGet(this, _e9);
              }
              addHighlightArea() {
                this.container.classList.add("highlightArea");
              }
            }
            _e9 = new WeakMap();
            _ye_instances = new WeakSet();
            t_fn2 = function() {
              var _a2;
              (_a2 = this.downloadManager) == null ? void 0 : _a2.openOrDownloadData(this.container, this.content, this.filename);
            };
            class _e {
              constructor({ div: ve, accessibilityManager: Se, annotationCanvasMap: Re, l10n: $e, page: Pe, viewport: Te }) {
                __privateAdd(this, __e_instances);
                __privateAdd(this, _e10, null);
                __privateAdd(this, _t3, null);
                __privateAdd(this, _r2, /* @__PURE__ */ new Map());
                this.div = ve, __privateSet(this, _e10, Se), __privateSet(this, _t3, Re), this.l10n = $e, this.page = Pe, this.viewport = Te, this.zIndex = 0, this.l10n || (this.l10n = g.NullL10n);
              }
              async render(ve) {
                const { annotations: Se } = ve, Re = this.div;
                (0, p.setLayerDimensions)(Re, this.viewport);
                const $e = /* @__PURE__ */ new Map(), Pe = {
                  data: null,
                  layer: Re,
                  linkService: ve.linkService,
                  downloadManager: ve.downloadManager,
                  imageResourcesPath: ve.imageResourcesPath || "",
                  renderForms: ve.renderForms !== false,
                  svgFactory: new p.DOMSVGFactory(),
                  annotationStorage: ve.annotationStorage || new m.AnnotationStorage(),
                  enableScripting: ve.enableScripting === true,
                  hasJSActions: ve.hasJSActions,
                  fieldObjects: ve.fieldObjects,
                  parent: this,
                  elements: null
                };
                for (const Te of Se) {
                  if (Te.noHTML) continue;
                  const Ie = Te.annotationType === f.AnnotationType.POPUP;
                  if (Ie) {
                    const it = $e.get(Te.id);
                    if (!it) continue;
                    Pe.elements = it;
                  } else {
                    const { width: it, height: Je } = j(Te.rect);
                    if (it <= 0 || Je <= 0) continue;
                  }
                  Pe.data = Te;
                  const jt = w.create(Pe);
                  if (!jt.isRenderable) continue;
                  if (!Ie && Te.popupRef) {
                    const it = $e.get(Te.popupRef);
                    it ? it.push(jt) : $e.set(Te.popupRef, [
                      jt
                    ]);
                  }
                  jt.annotationEditorType > 0 && __privateGet(this, _r2).set(jt.data.id, jt);
                  const ut = jt.render();
                  Te.hidden && (ut.style.visibility = "hidden"), __privateMethod(this, __e_instances, n_fn).call(this, ut, Te.id);
                }
                __privateMethod(this, __e_instances, o_fn).call(this), await this.l10n.translate(Re);
              }
              update({ viewport: ve }) {
                const Se = this.div;
                this.viewport = ve, (0, p.setLayerDimensions)(Se, {
                  rotation: ve.rotation
                }), __privateMethod(this, __e_instances, o_fn).call(this), Se.hidden = false;
              }
              getEditableAnnotations() {
                return Array.from(__privateGet(this, _r2).values());
              }
              getEditableAnnotation(ve) {
                return __privateGet(this, _r2).get(ve);
              }
            }
            _e10 = new WeakMap();
            _t3 = new WeakMap();
            _r2 = new WeakMap();
            __e_instances = new WeakSet();
            n_fn = function(ve, Se) {
              var _a2;
              const Re = ve.firstChild || ve;
              Re.id = `${f.AnnotationPrefix}${Se}`, this.div.append(ve), (_a2 = __privateGet(this, _e10)) == null ? void 0 : _a2.moveElementInDOM(this.div, ve, Re, false);
            };
            o_fn = function() {
              if (!__privateGet(this, _t3)) return;
              const ve = this.div;
              for (const [Se, Re] of __privateGet(this, _t3)) {
                const $e = ve.querySelector(`[data-annotation-id="${Se}"]`);
                if (!$e) continue;
                const { firstChild: Pe } = $e;
                Pe ? Pe.nodeName === "CANVAS" ? Pe.replaceWith(Re) : Pe.before(Re) : $e.append(Re);
              }
              __privateGet(this, _t3).clear();
            };
            u.AnnotationLayer = _e;
          }),
          ((i, u) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.ColorConverters = void 0;
            function d(m) {
              return Math.floor(Math.max(0, Math.min(1, m)) * 255).toString(16).padStart(2, "0");
            }
            function f(m) {
              return Math.max(0, Math.min(255, 255 * m));
            }
            class p {
              static CMYK_G([h, g, v, A]) {
                return [
                  "G",
                  1 - Math.min(1, 0.3 * h + 0.59 * v + 0.11 * g + A)
                ];
              }
              static G_CMYK([h]) {
                return [
                  "CMYK",
                  0,
                  0,
                  0,
                  1 - h
                ];
              }
              static G_RGB([h]) {
                return [
                  "RGB",
                  h,
                  h,
                  h
                ];
              }
              static G_rgb([h]) {
                return h = f(h), [
                  h,
                  h,
                  h
                ];
              }
              static G_HTML([h]) {
                const g = d(h);
                return `#${g}${g}${g}`;
              }
              static RGB_G([h, g, v]) {
                return [
                  "G",
                  0.3 * h + 0.59 * g + 0.11 * v
                ];
              }
              static RGB_rgb(h) {
                return h.map(f);
              }
              static RGB_HTML(h) {
                return `#${h.map(d).join("")}`;
              }
              static T_HTML() {
                return "#00000000";
              }
              static T_rgb() {
                return [
                  null
                ];
              }
              static CMYK_RGB([h, g, v, A]) {
                return [
                  "RGB",
                  1 - Math.min(1, h + A),
                  1 - Math.min(1, v + A),
                  1 - Math.min(1, g + A)
                ];
              }
              static CMYK_rgb([h, g, v, A]) {
                return [
                  f(1 - Math.min(1, h + A)),
                  f(1 - Math.min(1, v + A)),
                  f(1 - Math.min(1, g + A))
                ];
              }
              static CMYK_HTML(h) {
                const g = this.CMYK_RGB(h).slice(1);
                return this.RGB_HTML(g);
              }
              static RGB_CMYK([h, g, v]) {
                const A = 1 - h, b = 1 - g, E = 1 - v, j = Math.min(A, b, E);
                return [
                  "CMYK",
                  A,
                  b,
                  E,
                  j
                ];
              }
            }
            u.ColorConverters = p;
          }),
          ((i, u) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.NullL10n = void 0, u.getL10nFallback = f;
            const d = {
              of_pages: "of {{pagesCount}}",
              page_of_pages: "({{pageNumber}} of {{pagesCount}})",
              document_properties_kb: "{{size_kb}} KB ({{size_b}} bytes)",
              document_properties_mb: "{{size_mb}} MB ({{size_b}} bytes)",
              document_properties_date_string: "{{date}}, {{time}}",
              document_properties_page_size_unit_inches: "in",
              document_properties_page_size_unit_millimeters: "mm",
              document_properties_page_size_orientation_portrait: "portrait",
              document_properties_page_size_orientation_landscape: "landscape",
              document_properties_page_size_name_a3: "A3",
              document_properties_page_size_name_a4: "A4",
              document_properties_page_size_name_letter: "Letter",
              document_properties_page_size_name_legal: "Legal",
              document_properties_page_size_dimension_string: "{{width}} \xD7 {{height}} {{unit}} ({{orientation}})",
              document_properties_page_size_dimension_name_string: "{{width}} \xD7 {{height}} {{unit}} ({{name}}, {{orientation}})",
              document_properties_linearized_yes: "Yes",
              document_properties_linearized_no: "No",
              additional_layers: "Additional Layers",
              page_landmark: "Page {{page}}",
              thumb_page_title: "Page {{page}}",
              thumb_page_canvas: "Thumbnail of Page {{page}}",
              find_reached_top: "Reached top of document, continued from bottom",
              find_reached_bottom: "Reached end of document, continued from top",
              "find_match_count[one]": "{{current}} of {{total}} match",
              "find_match_count[other]": "{{current}} of {{total}} matches",
              "find_match_count_limit[one]": "More than {{limit}} match",
              "find_match_count_limit[other]": "More than {{limit}} matches",
              find_not_found: "Phrase not found",
              page_scale_width: "Page Width",
              page_scale_fit: "Page Fit",
              page_scale_auto: "Automatic Zoom",
              page_scale_actual: "Actual Size",
              page_scale_percent: "{{scale}}%",
              loading_error: "An error occurred while loading the PDF.",
              invalid_file_error: "Invalid or corrupted PDF file.",
              missing_file_error: "Missing PDF file.",
              unexpected_response_error: "Unexpected server response.",
              rendering_error: "An error occurred while rendering the page.",
              annotation_date_string: "{{date}}, {{time}}",
              printing_not_supported: "Warning: Printing is not fully supported by this browser.",
              printing_not_ready: "Warning: The PDF is not fully loaded for printing.",
              web_fonts_disabled: "Web fonts are disabled: unable to use embedded PDF fonts.",
              free_text2_default_content: "Start typing\u2026",
              editor_free_text2_aria_label: "Text Editor",
              editor_ink2_aria_label: "Draw Editor",
              editor_ink_canvas_aria_label: "User-created image",
              editor_alt_text_button_label: "Alt text",
              editor_alt_text_edit_button_label: "Edit alt text",
              editor_alt_text_decorative_tooltip: "Marked as decorative"
            };
            d.print_progress_percent = "{{progress}}%";
            function f(h, g) {
              switch (h) {
                case "find_match_count":
                  h = `find_match_count[${g.total === 1 ? "one" : "other"}]`;
                  break;
                case "find_match_count_limit":
                  h = `find_match_count_limit[${g.limit === 1 ? "one" : "other"}]`;
                  break;
              }
              return d[h] || "";
            }
            function p(h, g) {
              return g ? h.replaceAll(/\{\{\s*(\w+)\s*\}\}/g, (v, A) => A in g ? g[A] : "{{" + A + "}}") : h;
            }
            const m = {
              async getLanguage() {
                return "en-us";
              },
              async getDirection() {
                return "ltr";
              },
              async get(h, g = null, v = f(h, g)) {
                return p(v, g);
              },
              async translate(h) {
              }
            };
            u.NullL10n = m;
          }),
          ((i, u, d) => {
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.XfaLayer = void 0;
            var f = d(25);
            class p {
              static setupStorage(h, g, v, A, b) {
                const E = A.getValue(g, {
                  value: null
                });
                switch (v.name) {
                  case "textarea":
                    if (E.value !== null && (h.textContent = E.value), b === "print") break;
                    h.addEventListener("input", (j) => {
                      A.setValue(g, {
                        value: j.target.value
                      });
                    });
                    break;
                  case "input":
                    if (v.attributes.type === "radio" || v.attributes.type === "checkbox") {
                      if (E.value === v.attributes.xfaOn ? h.setAttribute("checked", true) : E.value === v.attributes.xfaOff && h.removeAttribute("checked"), b === "print") break;
                      h.addEventListener("change", (j) => {
                        A.setValue(g, {
                          value: j.target.checked ? j.target.getAttribute("xfaOn") : j.target.getAttribute("xfaOff")
                        });
                      });
                    } else {
                      if (E.value !== null && h.setAttribute("value", E.value), b === "print") break;
                      h.addEventListener("input", (j) => {
                        A.setValue(g, {
                          value: j.target.value
                        });
                      });
                    }
                    break;
                  case "select":
                    if (E.value !== null) {
                      h.setAttribute("value", E.value);
                      for (const j of v.children) j.attributes.value === E.value ? j.attributes.selected = true : j.attributes.hasOwnProperty("selected") && delete j.attributes.selected;
                    }
                    h.addEventListener("input", (j) => {
                      const w = j.target.options, S = w.selectedIndex === -1 ? "" : w[w.selectedIndex].value;
                      A.setValue(g, {
                        value: S
                      });
                    });
                    break;
                }
              }
              static setAttributes({ html: h, element: g, storage: v = null, intent: A, linkService: b }) {
                const { attributes: E } = g, j = h instanceof HTMLAnchorElement;
                E.type === "radio" && (E.name = `${E.name}-${A}`);
                for (const [w, S] of Object.entries(E)) if (S != null) switch (w) {
                  case "class":
                    S.length && h.setAttribute(w, S.join(" "));
                    break;
                  case "dataId":
                    break;
                  case "id":
                    h.setAttribute("data-element-id", S);
                    break;
                  case "style":
                    Object.assign(h.style, S);
                    break;
                  case "textContent":
                    h.textContent = S;
                    break;
                  default:
                    (!j || w !== "href" && w !== "newWindow") && h.setAttribute(w, S);
                }
                j && b.addLinkAttributes(h, E.href, E.newWindow), v && E.dataId && this.setupStorage(h, E.dataId, g, v);
              }
              static render(h) {
                var _a;
                const g = h.annotationStorage, v = h.linkService, A = h.xfaHtml, b = h.intent || "display", E = document.createElement(A.name);
                A.attributes && this.setAttributes({
                  html: E,
                  element: A,
                  intent: b,
                  linkService: v
                });
                const j = [
                  [
                    A,
                    -1,
                    E
                  ]
                ], w = h.div;
                if (w.append(E), h.viewport) {
                  const C = `matrix(${h.viewport.transform.join(",")})`;
                  w.style.transform = C;
                }
                b !== "richText" && w.setAttribute("class", "xfaLayer xfaFont");
                const S = [];
                for (; j.length > 0; ) {
                  const [C, _, R] = j.at(-1);
                  if (_ + 1 === C.children.length) {
                    j.pop();
                    continue;
                  }
                  const M = C.children[++j.at(-1)[1]];
                  if (M === null) continue;
                  const { name: T } = M;
                  if (T === "#text") {
                    const O = document.createTextNode(M.value);
                    S.push(O), R.append(O);
                    continue;
                  }
                  const D = ((_a = M == null ? void 0 : M.attributes) == null ? void 0 : _a.xmlns) ? document.createElementNS(M.attributes.xmlns, T) : document.createElement(T);
                  if (R.append(D), M.attributes && this.setAttributes({
                    html: D,
                    element: M,
                    storage: g,
                    intent: b,
                    linkService: v
                  }), M.children && M.children.length > 0) j.push([
                    M,
                    -1,
                    D
                  ]);
                  else if (M.value) {
                    const O = document.createTextNode(M.value);
                    f.XfaText.shouldBuildText(T) && S.push(O), D.append(O);
                  }
                }
                for (const C of w.querySelectorAll(".xfaNonInteractive input, .xfaNonInteractive textarea")) C.setAttribute("readOnly", true);
                return {
                  textDivs: S
                };
              }
              static update(h) {
                const g = `matrix(${h.viewport.transform.join(",")})`;
                h.div.style.transform = g, h.div.hidden = false;
              }
            }
            u.XfaLayer = p;
          }),
          ((i, u, d) => {
            var _e, _t2, _r, _n, _o2, _i, _s, _l, _c, _a, _p, _d, _f, _m, _v_instances, g_fn, x_fn, h_fn, u_fn, A_fn, j_fn, E_fn, S_fn, R_fn, M_fn, P_fn, L_fn, v_fn, $_fn, T_fn, I_fn, y_fn, C_fn, __fn, _v_static, O_fn, D_fn, B_fn, F_fn, N_fn, k_fn, w_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.InkEditor = void 0;
            var f = d(1), p = d(4), m = d(29), h = d(6), g = d(5);
            const _v = class _v extends p.AnnotationEditor {
              constructor(b) {
                super({
                  ...b,
                  name: "inkEditor"
                });
                __privateAdd(this, _v_instances);
                __privateAdd(this, _e, 0);
                __privateAdd(this, _t2, 0);
                __privateAdd(this, _r, this.canvasPointermove.bind(this));
                __privateAdd(this, _n, this.canvasPointerleave.bind(this));
                __privateAdd(this, _o2, this.canvasPointerup.bind(this));
                __privateAdd(this, _i, this.canvasPointerdown.bind(this));
                __privateAdd(this, _s, new Path2D());
                __privateAdd(this, _l, false);
                __privateAdd(this, _c, false);
                __privateAdd(this, _a, false);
                __privateAdd(this, _p, null);
                __privateAdd(this, _d, 0);
                __privateAdd(this, _f, 0);
                __privateAdd(this, _m, null);
                this.color = b.color || null, this.thickness = b.thickness || null, this.opacity = b.opacity || null, this.paths = [], this.bezierPath2D = [], this.allRawPaths = [], this.currentPath = [], this.scaleFactor = 1, this.translationX = this.translationY = 0, this.x = 0, this.y = 0, this._willKeepAspectRatio = true;
              }
              static initialize(b) {
                p.AnnotationEditor.initialize(b, {
                  strings: [
                    "editor_ink_canvas_aria_label",
                    "editor_ink2_aria_label"
                  ]
                });
              }
              static updateDefaultParams(b, E) {
                switch (b) {
                  case f.AnnotationEditorParamsType.INK_THICKNESS:
                    _v._defaultThickness = E;
                    break;
                  case f.AnnotationEditorParamsType.INK_COLOR:
                    _v._defaultColor = E;
                    break;
                  case f.AnnotationEditorParamsType.INK_OPACITY:
                    _v._defaultOpacity = E / 100;
                    break;
                }
              }
              updateParams(b, E) {
                switch (b) {
                  case f.AnnotationEditorParamsType.INK_THICKNESS:
                    __privateMethod(this, _v_instances, g_fn).call(this, E);
                    break;
                  case f.AnnotationEditorParamsType.INK_COLOR:
                    __privateMethod(this, _v_instances, x_fn).call(this, E);
                    break;
                  case f.AnnotationEditorParamsType.INK_OPACITY:
                    __privateMethod(this, _v_instances, h_fn).call(this, E);
                    break;
                }
              }
              static get defaultPropertiesToUpdate() {
                return [
                  [
                    f.AnnotationEditorParamsType.INK_THICKNESS,
                    _v._defaultThickness
                  ],
                  [
                    f.AnnotationEditorParamsType.INK_COLOR,
                    _v._defaultColor || p.AnnotationEditor._defaultLineColor
                  ],
                  [
                    f.AnnotationEditorParamsType.INK_OPACITY,
                    Math.round(_v._defaultOpacity * 100)
                  ]
                ];
              }
              get propertiesToUpdate() {
                return [
                  [
                    f.AnnotationEditorParamsType.INK_THICKNESS,
                    this.thickness || _v._defaultThickness
                  ],
                  [
                    f.AnnotationEditorParamsType.INK_COLOR,
                    this.color || _v._defaultColor || p.AnnotationEditor._defaultLineColor
                  ],
                  [
                    f.AnnotationEditorParamsType.INK_OPACITY,
                    Math.round(100 * (this.opacity ?? _v._defaultOpacity))
                  ]
                ];
              }
              rebuild() {
                this.parent && (super.rebuild(), this.div !== null && (this.canvas || (__privateMethod(this, _v_instances, T_fn).call(this), __privateMethod(this, _v_instances, I_fn).call(this)), this.isAttachedToDOM || (this.parent.add(this), __privateMethod(this, _v_instances, y_fn).call(this)), __privateMethod(this, _v_instances, w_fn).call(this)));
              }
              remove() {
                this.canvas !== null && (this.isEmpty() || this.commit(), this.canvas.width = this.canvas.height = 0, this.canvas.remove(), this.canvas = null, __privateGet(this, _p).disconnect(), __privateSet(this, _p, null), super.remove());
              }
              setParent(b) {
                !this.parent && b ? this._uiManager.removeShouldRescale(this) : this.parent && b === null && this._uiManager.addShouldRescale(this), super.setParent(b);
              }
              onScaleChanging() {
                const [b, E] = this.parentDimensions, j = this.width * b, w = this.height * E;
                this.setDimensions(j, w);
              }
              enableEditMode() {
                __privateGet(this, _l) || this.canvas === null || (super.enableEditMode(), this._isDraggable = false, this.canvas.addEventListener("pointerdown", __privateGet(this, _i)));
              }
              disableEditMode() {
                !this.isInEditMode() || this.canvas === null || (super.disableEditMode(), this._isDraggable = !this.isEmpty(), this.div.classList.remove("editing"), this.canvas.removeEventListener("pointerdown", __privateGet(this, _i)));
              }
              onceAdded() {
                this._isDraggable = !this.isEmpty();
              }
              isEmpty() {
                return this.paths.length === 0 || this.paths.length === 1 && this.paths[0].length === 0;
              }
              commit() {
                __privateGet(this, _l) || (super.commit(), this.isEditing = false, this.disableEditMode(), this.setInForeground(), __privateSet(this, _l, true), this.div.classList.add("disabled"), __privateMethod(this, _v_instances, w_fn).call(this, true), this.makeResizable(), this.parent.addInkEditorIfNeeded(true), this.moveInDOM(), this.div.focus({
                  preventScroll: true
                }));
              }
              focusin(b) {
                this._focusEventsAllowed && (super.focusin(b), this.enableEditMode());
              }
              canvasPointerdown(b) {
                b.button !== 0 || !this.isInEditMode() || __privateGet(this, _l) || (this.setInForeground(), b.preventDefault(), b.type !== "mouse" && this.div.focus(), __privateMethod(this, _v_instances, j_fn).call(this, b.offsetX, b.offsetY));
              }
              canvasPointermove(b) {
                b.preventDefault(), __privateMethod(this, _v_instances, E_fn).call(this, b.offsetX, b.offsetY);
              }
              canvasPointerup(b) {
                b.preventDefault(), __privateMethod(this, _v_instances, $_fn).call(this, b);
              }
              canvasPointerleave(b) {
                __privateMethod(this, _v_instances, $_fn).call(this, b);
              }
              get isResizable() {
                return !this.isEmpty() && __privateGet(this, _l);
              }
              render() {
                if (this.div) return this.div;
                let b, E;
                this.width && (b = this.x, E = this.y), super.render(), p.AnnotationEditor._l10nPromise.get("editor_ink2_aria_label").then((_) => {
                  var _a2;
                  return (_a2 = this.div) == null ? void 0 : _a2.setAttribute("aria-label", _);
                });
                const [j, w, S, C] = __privateMethod(this, _v_instances, u_fn).call(this);
                if (this.setAt(j, w, 0, 0), this.setDims(S, C), __privateMethod(this, _v_instances, T_fn).call(this), this.width) {
                  const [_, R] = this.parentDimensions;
                  this.setAspectRatio(this.width * _, this.height * R), this.setAt(b * _, E * R, this.width * _, this.height * R), __privateSet(this, _a, true), __privateMethod(this, _v_instances, y_fn).call(this), this.setDims(this.width * _, this.height * R), __privateMethod(this, _v_instances, v_fn).call(this), this.div.classList.add("disabled");
                } else this.div.classList.add("editing"), this.enableEditMode();
                return __privateMethod(this, _v_instances, I_fn).call(this), this.div;
              }
              setDimensions(b, E) {
                const j = Math.round(b), w = Math.round(E);
                if (__privateGet(this, _d) === j && __privateGet(this, _f) === w) return;
                __privateSet(this, _d, j), __privateSet(this, _f, w), this.canvas.style.visibility = "hidden";
                const [S, C] = this.parentDimensions;
                this.width = b / S, this.height = E / C, this.fixAndSetPosition(), __privateGet(this, _l) && __privateMethod(this, _v_instances, C_fn).call(this, b, E), __privateMethod(this, _v_instances, y_fn).call(this), __privateMethod(this, _v_instances, v_fn).call(this), this.canvas.style.visibility = "visible", this.fixDims();
              }
              static deserialize(b, E, j) {
                var _a2, _b, _c2;
                if (b instanceof m.InkAnnotationElement) return null;
                const w = super.deserialize(b, E, j);
                w.thickness = b.thickness, w.color = f.Util.makeHexColor(...b.color), w.opacity = b.opacity;
                const [S, C] = w.pageDimensions, _ = w.width * S, R = w.height * C, M = w.parentScale, T = b.thickness / 2;
                __privateSet(w, _l, true), __privateSet(w, _d, Math.round(_)), __privateSet(w, _f, Math.round(R));
                const { paths: D, rect: O, rotation: q } = b;
                for (let { bezier: te } of D) {
                  te = __privateMethod(_a2 = _v, _v_static, B_fn).call(_a2, te, O, q);
                  const ne = [];
                  w.paths.push(ne);
                  let le = M * (te[0] - T), ce = M * (te[1] - T);
                  for (let ue = 2, ge = te.length; ue < ge; ue += 6) {
                    const me = M * (te[ue] - T), se = M * (te[ue + 1] - T), oe = M * (te[ue + 2] - T), pe = M * (te[ue + 3] - T), xe = M * (te[ue + 4] - T), ie = M * (te[ue + 5] - T);
                    ne.push([
                      [
                        le,
                        ce
                      ],
                      [
                        me,
                        se
                      ],
                      [
                        oe,
                        pe
                      ],
                      [
                        xe,
                        ie
                      ]
                    ]), le = xe, ce = ie;
                  }
                  const fe = __privateMethod(this, _v_static, O_fn).call(this, ne);
                  w.bezierPath2D.push(fe);
                }
                const Y = __privateMethod(_b = w, _v_instances, N_fn).call(_b);
                return __privateSet(w, _t2, Math.max(p.AnnotationEditor.MIN_SIZE, Y[2] - Y[0])), __privateSet(w, _e, Math.max(p.AnnotationEditor.MIN_SIZE, Y[3] - Y[1])), __privateMethod(_c2 = w, _v_instances, C_fn).call(_c2, _, R), w;
              }
              serialize() {
                if (this.isEmpty()) return null;
                const b = this.getRect(0, 0), E = p.AnnotationEditor._colorManager.convert(this.ctx.strokeStyle);
                return {
                  annotationType: f.AnnotationEditorType.INK,
                  color: E,
                  thickness: this.thickness,
                  opacity: this.opacity,
                  paths: __privateMethod(this, _v_instances, F_fn).call(this, this.scaleFactor / this.parentScale, this.translationX, this.translationY, b),
                  pageIndex: this.pageIndex,
                  rect: b,
                  rotation: this.rotation,
                  structTreeParentId: this._structTreeParentId
                };
              }
            };
            _e = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _a = new WeakMap();
            _p = new WeakMap();
            _d = new WeakMap();
            _f = new WeakMap();
            _m = new WeakMap();
            _v_instances = new WeakSet();
            g_fn = function(b) {
              const E = this.thickness;
              this.addCommands({
                cmd: () => {
                  this.thickness = b, __privateMethod(this, _v_instances, w_fn).call(this);
                },
                undo: () => {
                  this.thickness = E, __privateMethod(this, _v_instances, w_fn).call(this);
                },
                mustExec: true,
                type: f.AnnotationEditorParamsType.INK_THICKNESS,
                overwriteIfSameType: true,
                keepUndo: true
              });
            };
            x_fn = function(b) {
              const E = this.color;
              this.addCommands({
                cmd: () => {
                  this.color = b, __privateMethod(this, _v_instances, v_fn).call(this);
                },
                undo: () => {
                  this.color = E, __privateMethod(this, _v_instances, v_fn).call(this);
                },
                mustExec: true,
                type: f.AnnotationEditorParamsType.INK_COLOR,
                overwriteIfSameType: true,
                keepUndo: true
              });
            };
            h_fn = function(b) {
              b /= 100;
              const E = this.opacity;
              this.addCommands({
                cmd: () => {
                  this.opacity = b, __privateMethod(this, _v_instances, v_fn).call(this);
                },
                undo: () => {
                  this.opacity = E, __privateMethod(this, _v_instances, v_fn).call(this);
                },
                mustExec: true,
                type: f.AnnotationEditorParamsType.INK_OPACITY,
                overwriteIfSameType: true,
                keepUndo: true
              });
            };
            u_fn = function() {
              const { parentRotation: b, parentDimensions: [E, j] } = this;
              switch (b) {
                case 90:
                  return [
                    0,
                    j,
                    j,
                    E
                  ];
                case 180:
                  return [
                    E,
                    j,
                    E,
                    j
                  ];
                case 270:
                  return [
                    E,
                    0,
                    j,
                    E
                  ];
                default:
                  return [
                    0,
                    0,
                    E,
                    j
                  ];
              }
            };
            A_fn = function() {
              const { ctx: b, color: E, opacity: j, thickness: w, parentScale: S, scaleFactor: C } = this;
              b.lineWidth = w * S / C, b.lineCap = "round", b.lineJoin = "round", b.miterLimit = 10, b.strokeStyle = `${E}${(0, g.opacityToHex)(j)}`;
            };
            j_fn = function(b, E) {
              this.canvas.addEventListener("contextmenu", h.noContextMenu), this.canvas.addEventListener("pointerleave", __privateGet(this, _n)), this.canvas.addEventListener("pointermove", __privateGet(this, _r)), this.canvas.addEventListener("pointerup", __privateGet(this, _o2)), this.canvas.removeEventListener("pointerdown", __privateGet(this, _i)), this.isEditing = true, __privateGet(this, _a) || (__privateSet(this, _a, true), __privateMethod(this, _v_instances, y_fn).call(this), this.thickness || (this.thickness = _v._defaultThickness), this.color || (this.color = _v._defaultColor || p.AnnotationEditor._defaultLineColor), this.opacity ?? (this.opacity = _v._defaultOpacity)), this.currentPath.push([
                b,
                E
              ]), __privateSet(this, _c, false), __privateMethod(this, _v_instances, A_fn).call(this), __privateSet(this, _m, () => {
                __privateMethod(this, _v_instances, M_fn).call(this), __privateGet(this, _m) && window.requestAnimationFrame(__privateGet(this, _m));
              }), window.requestAnimationFrame(__privateGet(this, _m));
            };
            E_fn = function(b, E) {
              const [j, w] = this.currentPath.at(-1);
              if (this.currentPath.length > 1 && b === j && E === w) return;
              const S = this.currentPath;
              let C = __privateGet(this, _s);
              if (S.push([
                b,
                E
              ]), __privateSet(this, _c, true), S.length <= 2) {
                C.moveTo(...S[0]), C.lineTo(b, E);
                return;
              }
              S.length === 3 && (__privateSet(this, _s, C = new Path2D()), C.moveTo(...S[0])), __privateMethod(this, _v_instances, P_fn).call(this, C, ...S.at(-3), ...S.at(-2), b, E);
            };
            S_fn = function() {
              if (this.currentPath.length === 0) return;
              const b = this.currentPath.at(-1);
              __privateGet(this, _s).lineTo(...b);
            };
            R_fn = function(b, E) {
              __privateSet(this, _m, null), b = Math.min(Math.max(b, 0), this.canvas.width), E = Math.min(Math.max(E, 0), this.canvas.height), __privateMethod(this, _v_instances, E_fn).call(this, b, E), __privateMethod(this, _v_instances, S_fn).call(this);
              let j;
              if (this.currentPath.length !== 1) j = __privateMethod(this, _v_instances, L_fn).call(this);
              else {
                const R = [
                  b,
                  E
                ];
                j = [
                  [
                    R,
                    R.slice(),
                    R.slice(),
                    R
                  ]
                ];
              }
              const w = __privateGet(this, _s), S = this.currentPath;
              this.currentPath = [], __privateSet(this, _s, new Path2D());
              const C = () => {
                this.allRawPaths.push(S), this.paths.push(j), this.bezierPath2D.push(w), this.rebuild();
              }, _ = () => {
                this.allRawPaths.pop(), this.paths.pop(), this.bezierPath2D.pop(), this.paths.length === 0 ? this.remove() : (this.canvas || (__privateMethod(this, _v_instances, T_fn).call(this), __privateMethod(this, _v_instances, I_fn).call(this)), __privateMethod(this, _v_instances, w_fn).call(this));
              };
              this.addCommands({
                cmd: C,
                undo: _,
                mustExec: true
              });
            };
            M_fn = function() {
              if (!__privateGet(this, _c)) return;
              __privateSet(this, _c, false);
              const b = Math.ceil(this.thickness * this.parentScale), E = this.currentPath.slice(-3), j = E.map((C) => C[0]), w = E.map((C) => C[1]);
              Math.min(...j) - b, Math.max(...j) + b, Math.min(...w) - b, Math.max(...w) + b;
              const { ctx: S } = this;
              S.save(), S.clearRect(0, 0, this.canvas.width, this.canvas.height);
              for (const C of this.bezierPath2D) S.stroke(C);
              S.stroke(__privateGet(this, _s)), S.restore();
            };
            P_fn = function(b, E, j, w, S, C, _) {
              const R = (E + w) / 2, M = (j + S) / 2, T = (w + C) / 2, D = (S + _) / 2;
              b.bezierCurveTo(R + 2 * (w - R) / 3, M + 2 * (S - M) / 3, T + 2 * (w - T) / 3, D + 2 * (S - D) / 3, T, D);
            };
            L_fn = function() {
              const b = this.currentPath;
              if (b.length <= 2) return [
                [
                  b[0],
                  b[0],
                  b.at(-1),
                  b.at(-1)
                ]
              ];
              const E = [];
              let j, [w, S] = b[0];
              for (j = 1; j < b.length - 2; j++) {
                const [O, q] = b[j], [Y, te] = b[j + 1], ne = (O + Y) / 2, le = (q + te) / 2, ce = [
                  w + 2 * (O - w) / 3,
                  S + 2 * (q - S) / 3
                ], fe = [
                  ne + 2 * (O - ne) / 3,
                  le + 2 * (q - le) / 3
                ];
                E.push([
                  [
                    w,
                    S
                  ],
                  ce,
                  fe,
                  [
                    ne,
                    le
                  ]
                ]), [w, S] = [
                  ne,
                  le
                ];
              }
              const [C, _] = b[j], [R, M] = b[j + 1], T = [
                w + 2 * (C - w) / 3,
                S + 2 * (_ - S) / 3
              ], D = [
                R + 2 * (C - R) / 3,
                M + 2 * (_ - M) / 3
              ];
              return E.push([
                [
                  w,
                  S
                ],
                T,
                D,
                [
                  R,
                  M
                ]
              ]), E;
            };
            v_fn = function() {
              if (this.isEmpty()) {
                __privateMethod(this, _v_instances, __fn).call(this);
                return;
              }
              __privateMethod(this, _v_instances, A_fn).call(this);
              const { canvas: b, ctx: E } = this;
              E.setTransform(1, 0, 0, 1, 0, 0), E.clearRect(0, 0, b.width, b.height), __privateMethod(this, _v_instances, __fn).call(this);
              for (const j of this.bezierPath2D) E.stroke(j);
            };
            $_fn = function(b) {
              this.canvas.removeEventListener("pointerleave", __privateGet(this, _n)), this.canvas.removeEventListener("pointermove", __privateGet(this, _r)), this.canvas.removeEventListener("pointerup", __privateGet(this, _o2)), this.canvas.addEventListener("pointerdown", __privateGet(this, _i)), setTimeout(() => {
                this.canvas.removeEventListener("contextmenu", h.noContextMenu);
              }, 10), __privateMethod(this, _v_instances, R_fn).call(this, b.offsetX, b.offsetY), this.addToAnnotationStorage(), this.setInBackground();
            };
            T_fn = function() {
              this.canvas = document.createElement("canvas"), this.canvas.width = this.canvas.height = 0, this.canvas.className = "inkEditorCanvas", p.AnnotationEditor._l10nPromise.get("editor_ink_canvas_aria_label").then((b) => {
                var _a2;
                return (_a2 = this.canvas) == null ? void 0 : _a2.setAttribute("aria-label", b);
              }), this.div.append(this.canvas), this.ctx = this.canvas.getContext("2d");
            };
            I_fn = function() {
              __privateSet(this, _p, new ResizeObserver((b) => {
                const E = b[0].contentRect;
                E.width && E.height && this.setDimensions(E.width, E.height);
              })), __privateGet(this, _p).observe(this.div);
            };
            y_fn = function() {
              if (!__privateGet(this, _a)) return;
              const [b, E] = this.parentDimensions;
              this.canvas.width = Math.ceil(this.width * b), this.canvas.height = Math.ceil(this.height * E), __privateMethod(this, _v_instances, __fn).call(this);
            };
            C_fn = function(b, E) {
              const j = __privateMethod(this, _v_instances, k_fn).call(this), w = (b - j) / __privateGet(this, _t2), S = (E - j) / __privateGet(this, _e);
              this.scaleFactor = Math.min(w, S);
            };
            __fn = function() {
              const b = __privateMethod(this, _v_instances, k_fn).call(this) / 2;
              this.ctx.setTransform(this.scaleFactor, 0, 0, this.scaleFactor, this.translationX * this.scaleFactor + b, this.translationY * this.scaleFactor + b);
            };
            _v_static = new WeakSet();
            O_fn = function(b) {
              const E = new Path2D();
              for (let j = 0, w = b.length; j < w; j++) {
                const [S, C, _, R] = b[j];
                j === 0 && E.moveTo(...S), E.bezierCurveTo(C[0], C[1], _[0], _[1], R[0], R[1]);
              }
              return E;
            };
            D_fn = function(b, E, j) {
              const [w, S, C, _] = E;
              switch (j) {
                case 0:
                  for (let R = 0, M = b.length; R < M; R += 2) b[R] += w, b[R + 1] = _ - b[R + 1];
                  break;
                case 90:
                  for (let R = 0, M = b.length; R < M; R += 2) {
                    const T = b[R];
                    b[R] = b[R + 1] + w, b[R + 1] = T + S;
                  }
                  break;
                case 180:
                  for (let R = 0, M = b.length; R < M; R += 2) b[R] = C - b[R], b[R + 1] += S;
                  break;
                case 270:
                  for (let R = 0, M = b.length; R < M; R += 2) {
                    const T = b[R];
                    b[R] = C - b[R + 1], b[R + 1] = _ - T;
                  }
                  break;
                default:
                  throw new Error("Invalid rotation");
              }
              return b;
            };
            B_fn = function(b, E, j) {
              const [w, S, C, _] = E;
              switch (j) {
                case 0:
                  for (let R = 0, M = b.length; R < M; R += 2) b[R] -= w, b[R + 1] = _ - b[R + 1];
                  break;
                case 90:
                  for (let R = 0, M = b.length; R < M; R += 2) {
                    const T = b[R];
                    b[R] = b[R + 1] - S, b[R + 1] = T - w;
                  }
                  break;
                case 180:
                  for (let R = 0, M = b.length; R < M; R += 2) b[R] = C - b[R], b[R + 1] -= S;
                  break;
                case 270:
                  for (let R = 0, M = b.length; R < M; R += 2) {
                    const T = b[R];
                    b[R] = _ - b[R + 1], b[R + 1] = C - T;
                  }
                  break;
                default:
                  throw new Error("Invalid rotation");
              }
              return b;
            };
            F_fn = function(b, E, j, w) {
              var _a2, _b;
              const S = [], C = this.thickness / 2, _ = b * E + C, R = b * j + C;
              for (const M of this.paths) {
                const T = [], D = [];
                for (let O = 0, q = M.length; O < q; O++) {
                  const [Y, te, ne, le] = M[O], ce = b * Y[0] + _, fe = b * Y[1] + R, ue = b * te[0] + _, ge = b * te[1] + R, me = b * ne[0] + _, se = b * ne[1] + R, oe = b * le[0] + _, pe = b * le[1] + R;
                  O === 0 && (T.push(ce, fe), D.push(ce, fe)), T.push(ue, ge, me, se, oe, pe), D.push(ue, ge), O === q - 1 && D.push(oe, pe);
                }
                S.push({
                  bezier: __privateMethod(_a2 = _v, _v_static, D_fn).call(_a2, T, w, this.rotation),
                  points: __privateMethod(_b = _v, _v_static, D_fn).call(_b, D, w, this.rotation)
                });
              }
              return S;
            };
            N_fn = function() {
              let b = 1 / 0, E = -1 / 0, j = 1 / 0, w = -1 / 0;
              for (const S of this.paths) for (const [C, _, R, M] of S) {
                const T = f.Util.bezierBoundingBox(...C, ..._, ...R, ...M);
                b = Math.min(b, T[0]), j = Math.min(j, T[1]), E = Math.max(E, T[2]), w = Math.max(w, T[3]);
              }
              return [
                b,
                j,
                E,
                w
              ];
            };
            k_fn = function() {
              return __privateGet(this, _l) ? Math.ceil(this.thickness * this.parentScale) : 0;
            };
            w_fn = function(b = false) {
              if (this.isEmpty()) return;
              if (!__privateGet(this, _l)) {
                __privateMethod(this, _v_instances, v_fn).call(this);
                return;
              }
              const E = __privateMethod(this, _v_instances, N_fn).call(this), j = __privateMethod(this, _v_instances, k_fn).call(this);
              __privateSet(this, _t2, Math.max(p.AnnotationEditor.MIN_SIZE, E[2] - E[0])), __privateSet(this, _e, Math.max(p.AnnotationEditor.MIN_SIZE, E[3] - E[1]));
              const w = Math.ceil(j + __privateGet(this, _t2) * this.scaleFactor), S = Math.ceil(j + __privateGet(this, _e) * this.scaleFactor), [C, _] = this.parentDimensions;
              this.width = w / C, this.height = S / _, this.setAspectRatio(w, S);
              const R = this.translationX, M = this.translationY;
              this.translationX = -E[0], this.translationY = -E[1], __privateMethod(this, _v_instances, y_fn).call(this), __privateMethod(this, _v_instances, v_fn).call(this), __privateSet(this, _d, w), __privateSet(this, _f, S), this.setDims(w, S);
              const T = b ? j / this.scaleFactor / 2 : 0;
              this.translate(R - this.translationX - T, M - this.translationY - T);
            };
            __privateAdd(_v, _v_static);
            __publicField(_v, "_defaultColor", null);
            __publicField(_v, "_defaultOpacity", 1);
            __publicField(_v, "_defaultThickness", 1);
            __publicField(_v, "_type", "ink");
            let v = _v;
            u.InkEditor = v;
          }),
          ((i, u, d) => {
            var _e, _t2, _r, _n, _o2, _i, _s, _l, _c, _a, _g_instances, p_fn, d_fn, f_fn, m_fn, g_fn, x_fn, h_fn, u_fn, A_fn;
            Object.defineProperty(u, "__esModule", {
              value: true
            }), u.StampEditor = void 0;
            var f = d(1), p = d(4), m = d(6), h = d(29);
            const _g = class _g extends p.AnnotationEditor {
              constructor(A) {
                super({
                  ...A,
                  name: "stampEditor"
                });
                __privateAdd(this, _g_instances);
                __privateAdd(this, _e, null);
                __privateAdd(this, _t2, null);
                __privateAdd(this, _r, null);
                __privateAdd(this, _n, null);
                __privateAdd(this, _o2, null);
                __privateAdd(this, _i, null);
                __privateAdd(this, _s, null);
                __privateAdd(this, _l, null);
                __privateAdd(this, _c, false);
                __privateAdd(this, _a, false);
                __privateSet(this, _n, A.bitmapUrl), __privateSet(this, _o2, A.bitmapFile);
              }
              static initialize(A) {
                p.AnnotationEditor.initialize(A);
              }
              static get supportedTypes() {
                const A = [
                  "apng",
                  "avif",
                  "bmp",
                  "gif",
                  "jpeg",
                  "png",
                  "svg+xml",
                  "webp",
                  "x-icon"
                ];
                return (0, f.shadow)(this, "supportedTypes", A.map((b) => `image/${b}`));
              }
              static get supportedTypesStr() {
                return (0, f.shadow)(this, "supportedTypesStr", this.supportedTypes.join(","));
              }
              static isHandlingMimeForPasting(A) {
                return this.supportedTypes.includes(A);
              }
              static paste(A, b) {
                b.pasteEditor(f.AnnotationEditorType.STAMP, {
                  bitmapFile: A.getAsFile()
                });
              }
              remove() {
                var _a2, _b;
                __privateGet(this, _t2) && (__privateSet(this, _e, null), this._uiManager.imageManager.deleteId(__privateGet(this, _t2)), (_a2 = __privateGet(this, _i)) == null ? void 0 : _a2.remove(), __privateSet(this, _i, null), (_b = __privateGet(this, _s)) == null ? void 0 : _b.disconnect(), __privateSet(this, _s, null)), super.remove();
              }
              rebuild() {
                if (!this.parent) {
                  __privateGet(this, _t2) && __privateMethod(this, _g_instances, f_fn).call(this);
                  return;
                }
                super.rebuild(), this.div !== null && (__privateGet(this, _t2) && __privateMethod(this, _g_instances, f_fn).call(this), this.isAttachedToDOM || this.parent.add(this));
              }
              onceAdded() {
                this._isDraggable = true, this.div.focus();
              }
              isEmpty() {
                return !(__privateGet(this, _r) || __privateGet(this, _e) || __privateGet(this, _n) || __privateGet(this, _o2));
              }
              get isResizable() {
                return true;
              }
              render() {
                if (this.div) return this.div;
                let A, b;
                if (this.width && (A = this.x, b = this.y), super.render(), this.div.hidden = true, __privateGet(this, _e) ? __privateMethod(this, _g_instances, m_fn).call(this) : __privateMethod(this, _g_instances, f_fn).call(this), this.width) {
                  const [E, j] = this.parentDimensions;
                  this.setAt(A * E, b * j, this.width * E, this.height * j);
                }
                return this.div;
              }
              static deserialize(A, b, E) {
                if (A instanceof h.StampAnnotationElement) return null;
                const j = super.deserialize(A, b, E), { rect: w, bitmapUrl: S, bitmapId: C, isSvg: _, accessibilityData: R } = A;
                C && E.imageManager.isValidId(C) ? __privateSet(j, _t2, C) : __privateSet(j, _n, S), __privateSet(j, _c, _);
                const [M, T] = j.pageDimensions;
                return j.width = (w[2] - w[0]) / M, j.height = (w[3] - w[1]) / T, R && (j.altTextData = R), j;
              }
              serialize(A = false, b = null) {
                if (this.isEmpty()) return null;
                const E = {
                  annotationType: f.AnnotationEditorType.STAMP,
                  bitmapId: __privateGet(this, _t2),
                  pageIndex: this.pageIndex,
                  rect: this.getRect(0, 0),
                  rotation: this.rotation,
                  isSvg: __privateGet(this, _c),
                  structTreeParentId: this._structTreeParentId
                };
                if (A) return E.bitmapUrl = __privateMethod(this, _g_instances, u_fn).call(this, true), E.accessibilityData = this.altTextData, E;
                const { decorative: j, altText: w } = this.altTextData;
                if (!j && w && (E.accessibilityData = {
                  type: "Figure",
                  alt: w
                }), b === null) return E;
                b.stamps || (b.stamps = /* @__PURE__ */ new Map());
                const S = __privateGet(this, _c) ? (E.rect[2] - E.rect[0]) * (E.rect[3] - E.rect[1]) : null;
                if (!b.stamps.has(__privateGet(this, _t2))) b.stamps.set(__privateGet(this, _t2), {
                  area: S,
                  serialized: E
                }), E.bitmap = __privateMethod(this, _g_instances, u_fn).call(this, false);
                else if (__privateGet(this, _c)) {
                  const C = b.stamps.get(__privateGet(this, _t2));
                  S > C.area && (C.area = S, C.serialized.bitmap.close(), C.serialized.bitmap = __privateMethod(this, _g_instances, u_fn).call(this, false));
                }
                return E;
              }
            };
            _e = new WeakMap();
            _t2 = new WeakMap();
            _r = new WeakMap();
            _n = new WeakMap();
            _o2 = new WeakMap();
            _i = new WeakMap();
            _s = new WeakMap();
            _l = new WeakMap();
            _c = new WeakMap();
            _a = new WeakMap();
            _g_instances = new WeakSet();
            p_fn = function(A, b = false) {
              if (!A) {
                this.remove();
                return;
              }
              __privateSet(this, _e, A.bitmap), b || (__privateSet(this, _t2, A.id), __privateSet(this, _c, A.isSvg)), __privateMethod(this, _g_instances, m_fn).call(this);
            };
            d_fn = function() {
              __privateSet(this, _r, null), this._uiManager.enableWaiting(false), __privateGet(this, _i) && this.div.focus();
            };
            f_fn = function() {
              if (__privateGet(this, _t2)) {
                this._uiManager.enableWaiting(true), this._uiManager.imageManager.getFromId(__privateGet(this, _t2)).then((b) => __privateMethod(this, _g_instances, p_fn).call(this, b, true)).finally(() => __privateMethod(this, _g_instances, d_fn).call(this));
                return;
              }
              if (__privateGet(this, _n)) {
                const b = __privateGet(this, _n);
                __privateSet(this, _n, null), this._uiManager.enableWaiting(true), __privateSet(this, _r, this._uiManager.imageManager.getFromUrl(b).then((E) => __privateMethod(this, _g_instances, p_fn).call(this, E)).finally(() => __privateMethod(this, _g_instances, d_fn).call(this)));
                return;
              }
              if (__privateGet(this, _o2)) {
                const b = __privateGet(this, _o2);
                __privateSet(this, _o2, null), this._uiManager.enableWaiting(true), __privateSet(this, _r, this._uiManager.imageManager.getFromFile(b).then((E) => __privateMethod(this, _g_instances, p_fn).call(this, E)).finally(() => __privateMethod(this, _g_instances, d_fn).call(this)));
                return;
              }
              const A = document.createElement("input");
              A.type = "file", A.accept = _g.supportedTypesStr, __privateSet(this, _r, new Promise((b) => {
                A.addEventListener("change", async () => {
                  if (!A.files || A.files.length === 0) this.remove();
                  else {
                    this._uiManager.enableWaiting(true);
                    const E = await this._uiManager.imageManager.getFromFile(A.files[0]);
                    __privateMethod(this, _g_instances, p_fn).call(this, E);
                  }
                  b();
                }), A.addEventListener("cancel", () => {
                  this.remove(), b();
                });
              }).finally(() => __privateMethod(this, _g_instances, d_fn).call(this))), A.click();
            };
            m_fn = function() {
              const { div: A } = this;
              let { width: b, height: E } = __privateGet(this, _e);
              const [j, w] = this.pageDimensions, S = 0.75;
              if (this.width) b = this.width * j, E = this.height * w;
              else if (b > S * j || E > S * w) {
                const M = Math.min(S * j / b, S * w / E);
                b *= M, E *= M;
              }
              const [C, _] = this.parentDimensions;
              this.setDims(b * C / j, E * _ / w), this._uiManager.enableWaiting(false);
              const R = __privateSet(this, _i, document.createElement("canvas"));
              A.append(R), A.hidden = false, __privateMethod(this, _g_instances, h_fn).call(this, b, E), __privateMethod(this, _g_instances, A_fn).call(this), __privateGet(this, _a) || (this.parent.addUndoableEditor(this), __privateSet(this, _a, true)), this._uiManager._eventBus.dispatch("reporttelemetry", {
                source: this,
                details: {
                  type: "editing",
                  subtype: this.editorType,
                  data: {
                    action: "inserted_image"
                  }
                }
              }), this.addAltTextButton();
            };
            g_fn = function(A, b) {
              var _a2;
              const [E, j] = this.parentDimensions;
              this.width = A / E, this.height = b / j, this.setDims(A, b), ((_a2 = this._initialOptions) == null ? void 0 : _a2.isCentered) ? this.center() : this.fixAndSetPosition(), this._initialOptions = null, __privateGet(this, _l) !== null && clearTimeout(__privateGet(this, _l));
              const w = 200;
              __privateSet(this, _l, setTimeout(() => {
                __privateSet(this, _l, null), __privateMethod(this, _g_instances, h_fn).call(this, A, b);
              }, w));
            };
            x_fn = function(A, b) {
              const { width: E, height: j } = __privateGet(this, _e);
              let w = E, S = j, C = __privateGet(this, _e);
              for (; w > 2 * A || S > 2 * b; ) {
                const _ = w, R = S;
                w > 2 * A && (w = w >= 16384 ? Math.floor(w / 2) - 1 : Math.ceil(w / 2)), S > 2 * b && (S = S >= 16384 ? Math.floor(S / 2) - 1 : Math.ceil(S / 2));
                const M = new OffscreenCanvas(w, S);
                M.getContext("2d").drawImage(C, 0, 0, _, R, 0, 0, w, S), C = M.transferToImageBitmap();
              }
              return C;
            };
            h_fn = function(A, b) {
              A = Math.ceil(A), b = Math.ceil(b);
              const E = __privateGet(this, _i);
              if (!E || E.width === A && E.height === b) return;
              E.width = A, E.height = b;
              const j = __privateGet(this, _c) ? __privateGet(this, _e) : __privateMethod(this, _g_instances, x_fn).call(this, A, b), w = E.getContext("2d");
              w.filter = this._uiManager.hcmFilter, w.drawImage(j, 0, 0, j.width, j.height, 0, 0, A, b);
            };
            u_fn = function(A) {
              if (A) {
                if (__privateGet(this, _c)) {
                  const j = this._uiManager.imageManager.getSvgUrl(__privateGet(this, _t2));
                  if (j) return j;
                }
                const b = document.createElement("canvas");
                return { width: b.width, height: b.height } = __privateGet(this, _e), b.getContext("2d").drawImage(__privateGet(this, _e), 0, 0), b.toDataURL();
              }
              if (__privateGet(this, _c)) {
                const [b, E] = this.pageDimensions, j = Math.round(this.width * b * m.PixelsPerInch.PDF_TO_CSS_UNITS), w = Math.round(this.height * E * m.PixelsPerInch.PDF_TO_CSS_UNITS), S = new OffscreenCanvas(j, w);
                return S.getContext("2d").drawImage(__privateGet(this, _e), 0, 0, __privateGet(this, _e).width, __privateGet(this, _e).height, 0, 0, j, w), S.transferToImageBitmap();
              }
              return structuredClone(__privateGet(this, _e));
            };
            A_fn = function() {
              __privateSet(this, _s, new ResizeObserver((A) => {
                const b = A[0].contentRect;
                b.width && b.height && __privateMethod(this, _g_instances, g_fn).call(this, b.width, b.height);
              })), __privateGet(this, _s).observe(this.div);
            };
            __publicField(_g, "_type", "stamp");
            let g = _g;
            u.StampEditor = g;
          })
        ], __webpack_module_cache__ = {};
        function __w_pdfjs_require__(i) {
          var u = __webpack_module_cache__[i];
          if (u !== void 0) return u.exports;
          var d = __webpack_module_cache__[i] = {
            exports: {}
          };
          return __webpack_modules__[i](d, d.exports, __w_pdfjs_require__), d.exports;
        }
        var __webpack_exports__ = {};
        return (() => {
          var i = __webpack_exports__;
          Object.defineProperty(i, "__esModule", {
            value: true
          }), Object.defineProperty(i, "AbortException", {
            enumerable: true,
            get: function() {
              return u.AbortException;
            }
          }), Object.defineProperty(i, "AnnotationEditorLayer", {
            enumerable: true,
            get: function() {
              return m.AnnotationEditorLayer;
            }
          }), Object.defineProperty(i, "AnnotationEditorParamsType", {
            enumerable: true,
            get: function() {
              return u.AnnotationEditorParamsType;
            }
          }), Object.defineProperty(i, "AnnotationEditorType", {
            enumerable: true,
            get: function() {
              return u.AnnotationEditorType;
            }
          }), Object.defineProperty(i, "AnnotationEditorUIManager", {
            enumerable: true,
            get: function() {
              return h.AnnotationEditorUIManager;
            }
          }), Object.defineProperty(i, "AnnotationLayer", {
            enumerable: true,
            get: function() {
              return g.AnnotationLayer;
            }
          }), Object.defineProperty(i, "AnnotationMode", {
            enumerable: true,
            get: function() {
              return u.AnnotationMode;
            }
          }), Object.defineProperty(i, "CMapCompressionType", {
            enumerable: true,
            get: function() {
              return u.CMapCompressionType;
            }
          }), Object.defineProperty(i, "DOMSVGFactory", {
            enumerable: true,
            get: function() {
              return f.DOMSVGFactory;
            }
          }), Object.defineProperty(i, "FeatureTest", {
            enumerable: true,
            get: function() {
              return u.FeatureTest;
            }
          }), Object.defineProperty(i, "GlobalWorkerOptions", {
            enumerable: true,
            get: function() {
              return v.GlobalWorkerOptions;
            }
          }), Object.defineProperty(i, "ImageKind", {
            enumerable: true,
            get: function() {
              return u.ImageKind;
            }
          }), Object.defineProperty(i, "InvalidPDFException", {
            enumerable: true,
            get: function() {
              return u.InvalidPDFException;
            }
          }), Object.defineProperty(i, "MissingPDFException", {
            enumerable: true,
            get: function() {
              return u.MissingPDFException;
            }
          }), Object.defineProperty(i, "OPS", {
            enumerable: true,
            get: function() {
              return u.OPS;
            }
          }), Object.defineProperty(i, "PDFDataRangeTransport", {
            enumerable: true,
            get: function() {
              return d.PDFDataRangeTransport;
            }
          }), Object.defineProperty(i, "PDFDateString", {
            enumerable: true,
            get: function() {
              return f.PDFDateString;
            }
          }), Object.defineProperty(i, "PDFWorker", {
            enumerable: true,
            get: function() {
              return d.PDFWorker;
            }
          }), Object.defineProperty(i, "PasswordResponses", {
            enumerable: true,
            get: function() {
              return u.PasswordResponses;
            }
          }), Object.defineProperty(i, "PermissionFlag", {
            enumerable: true,
            get: function() {
              return u.PermissionFlag;
            }
          }), Object.defineProperty(i, "PixelsPerInch", {
            enumerable: true,
            get: function() {
              return f.PixelsPerInch;
            }
          }), Object.defineProperty(i, "PromiseCapability", {
            enumerable: true,
            get: function() {
              return u.PromiseCapability;
            }
          }), Object.defineProperty(i, "RenderingCancelledException", {
            enumerable: true,
            get: function() {
              return f.RenderingCancelledException;
            }
          }), Object.defineProperty(i, "SVGGraphics", {
            enumerable: true,
            get: function() {
              return d.SVGGraphics;
            }
          }), Object.defineProperty(i, "UnexpectedResponseException", {
            enumerable: true,
            get: function() {
              return u.UnexpectedResponseException;
            }
          }), Object.defineProperty(i, "Util", {
            enumerable: true,
            get: function() {
              return u.Util;
            }
          }), Object.defineProperty(i, "VerbosityLevel", {
            enumerable: true,
            get: function() {
              return u.VerbosityLevel;
            }
          }), Object.defineProperty(i, "XfaLayer", {
            enumerable: true,
            get: function() {
              return A.XfaLayer;
            }
          }), Object.defineProperty(i, "build", {
            enumerable: true,
            get: function() {
              return d.build;
            }
          }), Object.defineProperty(i, "createValidAbsoluteUrl", {
            enumerable: true,
            get: function() {
              return u.createValidAbsoluteUrl;
            }
          }), Object.defineProperty(i, "getDocument", {
            enumerable: true,
            get: function() {
              return d.getDocument;
            }
          }), Object.defineProperty(i, "getFilenameFromUrl", {
            enumerable: true,
            get: function() {
              return f.getFilenameFromUrl;
            }
          }), Object.defineProperty(i, "getPdfFilenameFromUrl", {
            enumerable: true,
            get: function() {
              return f.getPdfFilenameFromUrl;
            }
          }), Object.defineProperty(i, "getXfaPageViewport", {
            enumerable: true,
            get: function() {
              return f.getXfaPageViewport;
            }
          }), Object.defineProperty(i, "isDataScheme", {
            enumerable: true,
            get: function() {
              return f.isDataScheme;
            }
          }), Object.defineProperty(i, "isPdfFile", {
            enumerable: true,
            get: function() {
              return f.isPdfFile;
            }
          }), Object.defineProperty(i, "loadScript", {
            enumerable: true,
            get: function() {
              return f.loadScript;
            }
          }), Object.defineProperty(i, "noContextMenu", {
            enumerable: true,
            get: function() {
              return f.noContextMenu;
            }
          }), Object.defineProperty(i, "normalizeUnicode", {
            enumerable: true,
            get: function() {
              return u.normalizeUnicode;
            }
          }), Object.defineProperty(i, "renderTextLayer", {
            enumerable: true,
            get: function() {
              return p.renderTextLayer;
            }
          }), Object.defineProperty(i, "setLayerDimensions", {
            enumerable: true,
            get: function() {
              return f.setLayerDimensions;
            }
          }), Object.defineProperty(i, "shadow", {
            enumerable: true,
            get: function() {
              return u.shadow;
            }
          }), Object.defineProperty(i, "updateTextLayer", {
            enumerable: true,
            get: function() {
              return p.updateTextLayer;
            }
          }), Object.defineProperty(i, "version", {
            enumerable: true,
            get: function() {
              return d.version;
            }
          });
          var u = __w_pdfjs_require__(1), d = __w_pdfjs_require__(2), f = __w_pdfjs_require__(6), p = __w_pdfjs_require__(26), m = __w_pdfjs_require__(27), h = __w_pdfjs_require__(5), g = __w_pdfjs_require__(29), v = __w_pdfjs_require__(14), A = __w_pdfjs_require__(32);
        })(), __webpack_exports__;
      })());
    })(pdf)), pdf.exports;
  }
  var hasRequiredCore_min;
  function requireCore_min() {
    return hasRequiredCore_min || (hasRequiredCore_min = 1, (function(i) {
      var u = requireReact(), d = requirePdf();
      function f(he) {
        var je = /* @__PURE__ */ Object.create(null);
        return he && Object.keys(he).forEach((function(Ne) {
          if (Ne !== "default") {
            var Oe = Object.getOwnPropertyDescriptor(he, Ne);
            Object.defineProperty(je, Ne, Oe.get ? Oe : {
              enumerable: true,
              get: function() {
                return he[Ne];
              }
            });
          }
        })), je.default = he, Object.freeze(je);
      }
      var p, m = f(u), h = f(d);
      i.AnnotationType = void 0, (p = i.AnnotationType || (i.AnnotationType = {}))[p.Text = 1] = "Text", p[p.Link = 2] = "Link", p[p.FreeText = 3] = "FreeText", p[p.Line = 4] = "Line", p[p.Square = 5] = "Square", p[p.Circle = 6] = "Circle", p[p.Polygon = 7] = "Polygon", p[p.Polyline = 8] = "Polyline", p[p.Highlight = 9] = "Highlight", p[p.Underline = 10] = "Underline", p[p.Squiggly = 11] = "Squiggly", p[p.StrikeOut = 12] = "StrikeOut", p[p.Stamp = 13] = "Stamp", p[p.Caret = 14] = "Caret", p[p.Ink = 15] = "Ink", p[p.Popup = 16] = "Popup", p[p.FileAttachment = 17] = "FileAttachment";
      var g = function(he, je) {
        return g = Object.setPrototypeOf || {
          __proto__: []
        } instanceof Array && function(Ne, Oe) {
          Ne.__proto__ = Oe;
        } || function(Ne, Oe) {
          for (var He in Oe) Object.prototype.hasOwnProperty.call(Oe, He) && (Ne[He] = Oe[He]);
        }, g(he, je);
      };
      function v(he, je) {
        if (typeof je != "function" && je !== null) throw new TypeError("Class extends value " + String(je) + " is not a constructor or null");
        function Ne() {
          this.constructor = he;
        }
        g(he, je), he.prototype = je === null ? Object.create(je) : (Ne.prototype = je.prototype, new Ne());
      }
      var A, b = function() {
        return b = Object.assign || function(he) {
          for (var je, Ne = 1, Oe = arguments.length; Ne < Oe; Ne++) for (var He in je = arguments[Ne]) Object.prototype.hasOwnProperty.call(je, He) && (he[He] = je[He]);
          return he;
        }, b.apply(this, arguments);
      };
      i.TextDirection = void 0, (A = i.TextDirection || (i.TextDirection = {})).RightToLeft = "RTL", A.LeftToRight = "LTR";
      var E, j = m.createContext({
        currentTheme: "light",
        direction: i.TextDirection.LeftToRight,
        setCurrentTheme: function() {
        }
      }), w = function(he) {
        var je = [];
        return Object.keys(he).forEach((function(Ne) {
          Ne && he[Ne] && je.push(Ne);
        })), je.join(" ");
      }, S = typeof window < "u" ? m.useLayoutEffect : m.useEffect, C = function(he) {
        var je = m.useRef(null), Ne = he.once, Oe = he.threshold, He = he.onVisibilityChanged;
        return S((function() {
          var Ye = je.current;
          if (Ye) {
            var qe = new IntersectionObserver((function(Xe) {
              Xe.forEach((function(Rt) {
                var nr = Rt.isIntersecting, ur = Rt.intersectionRatio;
                He({
                  isVisible: nr,
                  ratio: ur
                }), nr && Ne && (qe.unobserve(Ye), qe.disconnect());
              }));
            }), {
              threshold: Oe || 0
            });
            return qe.observe(Ye), function() {
              qe.unobserve(Ye), qe.disconnect();
            };
          }
        }), []), je;
      }, _ = function(he) {
        var je = he.children, Ne = he.ignoreDirection, Oe = Ne !== void 0 && Ne, He = he.size, Ye = He === void 0 ? 24 : He, qe = m.useContext(j).direction, Xe = !Oe && qe === i.TextDirection.RightToLeft, Rt = "".concat(Ye || 24, "px");
        return m.createElement("svg", {
          "aria-hidden": "true",
          className: w({
            "rpv-core__icon": true,
            "rpv-core__icon--rtl": Xe
          }),
          focusable: "false",
          height: Rt,
          viewBox: "0 0 24 24",
          width: Rt
        }, je);
      }, R = function() {
        return m.createElement(_, {
          size: 16
        }, m.createElement("path", {
          d: "M23.5,0.499l-16.5,23l-6.5-6.5"
        }));
      }, M = function(he) {
        var je = he.children, Ne = he.testId, Oe = he.onClick, He = m.useContext(j).direction === i.TextDirection.RightToLeft, Ye = Ne ? {
          "data-testid": Ne
        } : {};
        return m.createElement("button", b({
          className: w({
            "rpv-core__primary-button": true,
            "rpv-core__primary-button--rtl": He
          }),
          type: "button",
          onClick: Oe
        }, Ye), je);
      }, T = function(he) {
        var je = he.size, Ne = je === void 0 ? "4rem" : je, Oe = he.testId, He = m.useState(false), Ye = He[0], qe = He[1], Xe = Oe ? {
          "data-testid": Oe
        } : {}, Rt = C({
          onVisibilityChanged: function(nr) {
            qe(nr.isVisible);
          }
        });
        return m.createElement("div", b({}, Xe, {
          className: w({
            "rpv-core__spinner": true,
            "rpv-core__spinner--animating": Ye
          }),
          ref: Rt,
          style: {
            height: Ne,
            width: Ne
          }
        }));
      }, D = function(he) {
        var je = he.ariaLabel, Ne = je === void 0 ? "" : je, Oe = he.autoFocus, He = Oe !== void 0 && Oe, Ye = he.placeholder, qe = Ye === void 0 ? "" : Ye, Xe = he.testId, Rt = he.type, nr = Rt === void 0 ? "text" : Rt, ur = he.value, Or = ur === void 0 ? "" : ur, Jt = he.onChange, qr = he.onKeyDown, Ur = qr === void 0 ? function() {
        } : qr, un = m.useContext(j).direction, $r = m.useRef(), Fn = un === i.TextDirection.RightToLeft, Zn = {
          ref: $r,
          "data-testid": "",
          "aria-label": Ne,
          className: w({
            "rpv-core__textbox": true,
            "rpv-core__textbox--rtl": Fn
          }),
          placeholder: qe,
          value: Or,
          onChange: function(Nn) {
            return Jt(Nn.target.value);
          },
          onKeyDown: Ur
        };
        return Xe && (Zn["data-testid"] = Xe), S((function() {
          if (He) {
            var Nn = $r.current;
            if (Nn) {
              var Xr = window.scrollX, Vn = window.scrollY;
              Nn.focus(), window.scrollTo(Xr, Vn);
            }
          }
        }), []), nr === "text" ? m.createElement("input", b({
          type: "text"
        }, Zn)) : m.createElement("input", b({
          type: "password"
        }, Zn));
      };
      (function(he) {
        he[he.ExitFullScreen = 0] = "ExitFullScreen", he[he.FullScreenChange = 1] = "FullScreenChange", he[he.FullScreenElement = 2] = "FullScreenElement", he[he.FullScreenEnabled = 3] = "FullScreenEnabled", he[he.RequestFullScreen = 4] = "RequestFullScreen";
      })(E || (E = {}));
      var O, q = {
        ExitFullScreen: "exitFullscreen",
        FullScreenChange: "fullscreenchange",
        FullScreenElement: "fullscreenElement",
        FullScreenEnabled: "fullscreenEnabled",
        RequestFullScreen: "requestFullscreen"
      }, Y = {
        ExitFullScreen: "webkitExitFullscreen",
        FullScreenChange: "webkitfullscreenchange",
        FullScreenElement: "webkitFullscreenElement",
        FullScreenEnabled: "webkitFullscreenEnabled",
        RequestFullScreen: "webkitRequestFullscreen"
      }, te = {
        ExitFullScreen: "msExitFullscreen",
        FullScreenChange: "msFullscreenChange",
        FullScreenElement: "msFullscreenElement",
        FullScreenEnabled: "msFullscreenEnabled",
        RequestFullScreen: "msRequestFullscreen"
      }, ne = typeof window < "u", le = ne && (E.FullScreenEnabled in document && q || Y.FullScreenEnabled in document && Y || te.FullScreenEnabled in document && te) || q, ce = function() {
        return ne && le.FullScreenEnabled in document && document[le.FullScreenEnabled] === true;
      }, fe = function(he) {
        return ne ? he[le.ExitFullScreen]() : Promise.resolve({});
      }, ue = function() {
        return ne ? document[le.FullScreenElement] : null;
      }, ge = function(he, je) {
        var Ne = m.useRef(), Oe = function() {
          Ne.current && clearTimeout(Ne.current);
        };
        return m.useEffect((function() {
          return function() {
            return Oe();
          };
        }), []), m.useCallback((function() {
          for (var He = [], Ye = 0; Ye < arguments.length; Ye++) He[Ye] = arguments[Ye];
          Oe(), Ne.current = setTimeout((function() {
            he.apply(void 0, He);
          }), je);
        }), [
          he,
          je
        ]);
      }, me = function() {
        var he = m.useRef(false);
        return m.useEffect((function() {
          return he.current = true, function() {
            he.current = false;
          };
        }), []), he;
      }, se = function(he) {
        var je = m.useRef(he);
        return m.useEffect((function() {
          je.current = he;
        }), [
          he
        ]), je.current;
      };
      (function(he) {
        he.NotRenderedYet = "NotRenderedYet", he.Rendering = "Rendering", he.Rendered = "Rendered";
      })(O || (O = {}));
      var oe, pe = -9999, xe = function(he) {
        var je = he.doc, Ne = je.numPages, Oe = je.loadingTask.docId, He = m.useMemo((function() {
          return Array(Ne).fill(null).map((function(Xe, Rt) {
            return {
              pageIndex: Rt,
              renderStatus: O.NotRenderedYet,
              visibility: pe
            };
          }));
        }), [
          Oe
        ]), Ye = m.useRef({
          currentRenderingPage: -1,
          startRange: 0,
          endRange: Ne - 1,
          visibilities: He
        }), qe = function(Xe, Rt) {
          Ye.current.visibilities[Xe].visibility = Rt;
        };
        return {
          getHighestPriorityPage: function() {
            var Xe = Ye.current.visibilities.slice(Ye.current.startRange, Ye.current.endRange + 1).filter((function(Jt) {
              return Jt.visibility > pe;
            }));
            if (!Xe.length) return -1;
            for (var Rt = Xe[0].pageIndex, nr = Xe[Xe.length - 1].pageIndex, ur = Xe.length, Or = 0; Or < ur; Or++) {
              if (Xe[Or].renderStatus === O.Rendering) return -1;
              if (Xe[Or].renderStatus === O.NotRenderedYet) return Xe[Or].pageIndex;
            }
            return nr + 1 < Ne && Ye.current.visibilities[nr + 1].renderStatus !== O.Rendered ? nr + 1 : Rt - 1 >= 0 && Ye.current.visibilities[Rt - 1].renderStatus !== O.Rendered ? Rt - 1 : -1;
          },
          isInRange: function(Xe) {
            return Xe >= Ye.current.startRange && Xe <= Ye.current.endRange;
          },
          markNotRendered: function() {
            for (var Xe = 0; Xe < Ne; Xe++) Ye.current.visibilities[Xe].renderStatus = O.NotRenderedYet;
          },
          markRendered: function(Xe) {
            Ye.current.visibilities[Xe].renderStatus = O.Rendered;
          },
          markRendering: function(Xe) {
            Ye.current.currentRenderingPage !== -1 && Ye.current.currentRenderingPage !== Xe && Ye.current.visibilities[Ye.current.currentRenderingPage].renderStatus === O.Rendering && (Ye.current.visibilities[Ye.current.currentRenderingPage].renderStatus = O.NotRenderedYet), Ye.current.visibilities[Xe].renderStatus = O.Rendering, Ye.current.currentRenderingPage = Xe;
          },
          setOutOfRange: function(Xe) {
            qe(Xe, pe);
          },
          setRange: function(Xe, Rt) {
            Ye.current.startRange = Xe, Ye.current.endRange = Rt;
            for (var nr = 0; nr < Ne; nr++) (nr < Xe || nr > Rt) && (Ye.current.visibilities[nr].visibility = pe, Ye.current.visibilities[nr].renderStatus = O.NotRenderedYet);
          },
          setVisibility: qe
        };
      }, ie = {
        core: {
          askingPassword: {
            requirePasswordToOpen: "This document requires a password to open",
            submit: "Submit"
          },
          wrongPassword: {
            tryAgain: "The password is wrong. Please try again"
          },
          pageLabel: "Page {{pageIndex}}"
        }
      }, be = m.createContext({
        l10n: ie,
        setL10n: function() {
        }
      }), Ae = 0, ye = function() {
        return Ae++;
      }, _e = function(he, je, Ne) {
        var Oe = function(He) {
          var Ye = je.current;
          if (Ye) {
            var qe = He.target;
            if (qe instanceof Element && qe.shadowRoot) {
              var Xe = He.composedPath();
              Xe.length > 0 && !Ye.contains(Xe[0]) && Ne();
            } else Ye.contains(qe) || Ne();
          }
        };
        m.useEffect((function() {
          if (he) {
            var He = {
              capture: true
            };
            return document.addEventListener("click", Oe, He), function() {
              document.removeEventListener("click", Oe, He);
            };
          }
        }), []);
      }, we = function(he) {
        var je = function(Ne) {
          Ne.key === "Escape" && he();
        };
        m.useEffect((function() {
          return document.addEventListener("keyup", je), function() {
            document.removeEventListener("keyup", je);
          };
        }), []);
      }, ve = function(he) {
        var je = he.ariaControlsSuffix, Ne = he.children, Oe = he.closeOnClickOutside, He = he.closeOnEscape, Ye = he.onToggle, qe = m.useRef(), Xe = m.useContext(j).direction === i.TextDirection.RightToLeft;
        return m.useEffect((function() {
          var Rt = window.getComputedStyle(document.body).overflow;
          return document.body.style.overflow = "hidden", function() {
            document.body.style.overflow = Rt;
          };
        }), []), we((function() {
          qe.current && He && Ye();
        })), _e(Oe, qe, Ye), S((function() {
          var Rt = qe.current;
          if (Rt) {
            var nr = 0.75 * document.body.clientHeight;
            Rt.getBoundingClientRect().height >= nr && (Rt.style.overflow = "auto", Rt.style.maxHeight = "".concat(nr, "px"));
          }
        }), []), m.createElement("div", {
          "aria-modal": "true",
          className: w({
            "rpv-core__modal-body": true,
            "rpv-core__modal-body--rtl": Xe
          }),
          id: "rpv-core__modal-body-".concat(je),
          ref: qe,
          role: "dialog",
          tabIndex: -1
        }, Ne);
      }, Se = function(he) {
        var je = he.children;
        return m.createElement("div", {
          className: "rpv-core__modal-overlay"
        }, je);
      };
      i.ToggleStatus = void 0, (oe = i.ToggleStatus || (i.ToggleStatus = {})).Close = "Close", oe.Open = "Open", oe.Toggle = "Toggle";
      var Re, $e = function(he) {
        var je = m.useState(he), Ne = je[0], Oe = je[1];
        return {
          opened: Ne,
          toggle: function(He) {
            switch (He) {
              case i.ToggleStatus.Close:
                Oe(false);
                break;
              case i.ToggleStatus.Open:
                Oe(true);
                break;
              case i.ToggleStatus.Toggle:
              default:
                Oe((function(Ye) {
                  return !Ye;
                }));
            }
          }
        };
      }, Pe = function(he) {
        var je = he.content, Ne = he.isOpened, Oe = Ne !== void 0 && Ne, He = he.target, Ye = $e(Oe), qe = Ye.opened, Xe = Ye.toggle;
        return m.createElement(m.Fragment, null, He && He(Xe, qe), qe && je(Xe));
      };
      i.Position = void 0, (Re = i.Position || (i.Position = {})).TopLeft = "TOP_LEFT", Re.TopCenter = "TOP_CENTER", Re.TopRight = "TOP_RIGHT", Re.RightTop = "RIGHT_TOP", Re.RightCenter = "RIGHT_CENTER", Re.RightBottom = "RIGHT_BOTTOM", Re.BottomLeft = "BOTTOM_LEFT", Re.BottomCenter = "BOTTOM_CENTER", Re.BottomRight = "BOTTOM_RIGHT", Re.LeftTop = "LEFT_TOP", Re.LeftCenter = "LEFT_CENTER", Re.LeftBottom = "LEFT_BOTTOM";
      var Te, Ie, jt, ut, it, Je, $t, kt, sr = function(he, je, Ne, Oe, He) {
        S((function() {
          var Ye = je.current, qe = he.current, Xe = Ne.current;
          if (qe && Ye && Xe) {
            var Rt = Xe.getBoundingClientRect(), nr = (function(Jt, qr, Ur, un) {
              var $r = qr.getBoundingClientRect(), Fn = Jt.getBoundingClientRect(), Zn = Fn.height, Nn = Fn.width, Xr = 0, Vn = 0;
              switch (Ur) {
                case i.Position.TopLeft:
                  Xr = $r.top - Zn, Vn = $r.left;
                  break;
                case i.Position.TopCenter:
                  Xr = $r.top - Zn, Vn = $r.left + $r.width / 2 - Nn / 2;
                  break;
                case i.Position.TopRight:
                  Xr = $r.top - Zn, Vn = $r.left + $r.width - Nn;
                  break;
                case i.Position.RightTop:
                  Xr = $r.top, Vn = $r.left + $r.width;
                  break;
                case i.Position.RightCenter:
                  Xr = $r.top + $r.height / 2 - Zn / 2, Vn = $r.left + $r.width;
                  break;
                case i.Position.RightBottom:
                  Xr = $r.top + $r.height - Zn, Vn = $r.left + $r.width;
                  break;
                case i.Position.BottomLeft:
                  Xr = $r.top + $r.height, Vn = $r.left;
                  break;
                case i.Position.BottomCenter:
                  Xr = $r.top + $r.height, Vn = $r.left + $r.width / 2 - Nn / 2;
                  break;
                case i.Position.BottomRight:
                  Xr = $r.top + $r.height, Vn = $r.left + $r.width - Nn;
                  break;
                case i.Position.LeftTop:
                  Xr = $r.top, Vn = $r.left - Nn;
                  break;
                case i.Position.LeftCenter:
                  Xr = $r.top + $r.height / 2 - Zn / 2, Vn = $r.left - Nn;
                  break;
                case i.Position.LeftBottom:
                  Xr = $r.top + $r.height - Zn, Vn = $r.left - Nn;
              }
              return {
                left: Vn + (un.left || 0),
                top: Xr + (un.top || 0)
              };
            })(qe, Ye, Oe, He), ur = nr.top, Or = nr.left;
            qe.style.top = "".concat(ur - Rt.top, "px"), qe.style.left = "".concat(Or - Rt.left, "px");
          }
        }), []);
      }, Cr = function(he) {
        var je, Ne = he.customClassName, Oe = he.position;
        return m.createElement("div", {
          className: w((je = {
            "rpv-core__arrow": true,
            "rpv-core__arrow--tl": Oe === i.Position.TopLeft,
            "rpv-core__arrow--tc": Oe === i.Position.TopCenter,
            "rpv-core__arrow--tr": Oe === i.Position.TopRight,
            "rpv-core__arrow--rt": Oe === i.Position.RightTop,
            "rpv-core__arrow--rc": Oe === i.Position.RightCenter,
            "rpv-core__arrow--rb": Oe === i.Position.RightBottom,
            "rpv-core__arrow--bl": Oe === i.Position.BottomLeft,
            "rpv-core__arrow--bc": Oe === i.Position.BottomCenter,
            "rpv-core__arrow--br": Oe === i.Position.BottomRight,
            "rpv-core__arrow--lt": Oe === i.Position.LeftTop,
            "rpv-core__arrow--lc": Oe === i.Position.LeftCenter,
            "rpv-core__arrow--lb": Oe === i.Position.LeftBottom
          }, je["".concat(Ne)] = Ne !== "", je))
        });
      }, Ht = function(he) {
        var je = he.ariaControlsSuffix, Ne = he.children, Oe = he.closeOnClickOutside, He = he.offset, Ye = he.position, qe = he.targetRef, Xe = he.onClose, Rt = m.useRef(), nr = m.useRef(), ur = m.useRef(), Or = m.useContext(j).direction === i.TextDirection.RightToLeft;
        _e(Oe, Rt, Xe), sr(Rt, qe, ur, Ye, He), S((function() {
          var qr = nr.current;
          if (qr) {
            var Ur = 0.75 * document.body.clientHeight;
            qr.getBoundingClientRect().height >= Ur && (qr.style.overflow = "auto", qr.style.maxHeight = "".concat(Ur, "px"));
          }
        }), []);
        var Jt = "rpv-core__popover-body-inner-".concat(je);
        return m.createElement(m.Fragment, null, m.createElement("div", {
          ref: ur,
          style: {
            left: 0,
            position: "absolute",
            top: 0
          }
        }), m.createElement("div", {
          "aria-describedby": Jt,
          className: w({
            "rpv-core__popover-body": true,
            "rpv-core__popover-body--rtl": Or
          }),
          id: "rpv-core__popover-body-".concat(je),
          ref: Rt,
          role: "dialog",
          tabIndex: -1
        }, m.createElement(Cr, {
          customClassName: "rpv-core__popover-body-arrow",
          position: Ye
        }), m.createElement("div", {
          id: Jt,
          ref: nr
        }, Ne)));
      }, wr = function(he) {
        var je = he.closeOnEscape, Ne = he.onClose, Oe = m.useRef();
        return we((function() {
          Oe.current && je && Ne();
        })), m.createElement("div", {
          className: "rpv-core__popover-overlay",
          ref: Oe
        });
      }, cr = function(he) {
        var je = he.ariaControlsSuffix, Ne = he.children, Oe = he.contentRef, He = he.offset, Ye = he.position, qe = he.targetRef, Xe = m.useRef(), Rt = m.useContext(j).direction === i.TextDirection.RightToLeft;
        return sr(Oe, qe, Xe, Ye, He), m.createElement(m.Fragment, null, m.createElement("div", {
          ref: Xe,
          style: {
            left: 0,
            position: "absolute",
            top: 0
          }
        }), m.createElement("div", {
          className: w({
            "rpv-core__tooltip-body": true,
            "rpv-core__tooltip-body--rtl": Rt
          }),
          id: "rpv-core__tooltip-body-".concat(je),
          ref: Oe,
          role: "tooltip"
        }, m.createElement(Cr, {
          customClassName: "rpv-core__tooltip-body-arrow",
          position: Ye
        }), m.createElement("div", {
          className: "rpv-core__tooltip-body-content"
        }, Ne)));
      };
      i.FullScreenMode = void 0, (Te = i.FullScreenMode || (i.FullScreenMode = {})).Normal = "Normal", Te.Entering = "Entering", Te.Entered = "Entered", Te.EnteredCompletely = "EnteredCompletely", Te.Exitting = "Exitting", Te.Exited = "Exited", i.LayerRenderStatus = void 0, (Ie = i.LayerRenderStatus || (i.LayerRenderStatus = {}))[Ie.PreRender = 0] = "PreRender", Ie[Ie.DidRender = 1] = "DidRender", i.PageMode = void 0, (jt = i.PageMode || (i.PageMode = {})).Attachments = "UseAttachments", jt.Bookmarks = "UseOutlines", jt.ContentGroup = "UseOC", jt.Default = "UserNone", jt.FullScreen = "FullScreen", jt.Thumbnails = "UseThumbs", i.PasswordStatus = void 0, (ut = i.PasswordStatus || (i.PasswordStatus = {})).RequiredPassword = "RequiredPassword", ut.WrongPassword = "WrongPassword", i.RotateDirection = void 0, (it = i.RotateDirection || (i.RotateDirection = {})).Backward = "Backward", it.Forward = "Forward", i.ScrollMode = void 0, (Je = i.ScrollMode || (i.ScrollMode = {})).Page = "Page", Je.Horizontal = "Horizontal", Je.Vertical = "Vertical", Je.Wrapped = "Wrapped", i.SpecialZoomLevel = void 0, ($t = i.SpecialZoomLevel || (i.SpecialZoomLevel = {})).ActualSize = "ActualSize", $t.PageFit = "PageFit", $t.PageWidth = "PageWidth", i.ViewMode = void 0, (kt = i.ViewMode || (i.ViewMode = {})).DualPage = "DualPage", kt.DualPageWithCover = "DualPageWithCover", kt.SinglePage = "SinglePage";
      var _r, lr = function(he, je) {
        return he.reduce((function(Ne, Oe, He) {
          return He % je ? Ne[Ne.length - 1].push(Oe) : Ne.push([
            Oe
          ]), Ne;
        }), []);
      }, dr = function(he, je) {
        switch (je[1].name) {
          case "XYZ":
            return {
              bottomOffset: function(Ne, Oe) {
                return je[3] === null ? Oe : je[3];
              },
              leftOffset: function(Ne, Oe) {
                return je[2] === null ? 0 : je[2];
              },
              pageIndex: he,
              scaleTo: je[4]
            };
          case "Fit":
          case "FitB":
            return {
              bottomOffset: 0,
              leftOffset: 0,
              pageIndex: he,
              scaleTo: i.SpecialZoomLevel.PageFit
            };
          case "FitH":
          case "FitBH":
            return {
              bottomOffset: je[2],
              leftOffset: 0,
              pageIndex: he,
              scaleTo: i.SpecialZoomLevel.PageWidth
            };
          default:
            return {
              bottomOffset: 0,
              leftOffset: 0,
              pageIndex: he,
              scaleTo: 1
            };
        }
      }, mn = /* @__PURE__ */ new Map(), Rr = /* @__PURE__ */ new Map(), Nr = function(he, je) {
        return "".concat(he.loadingTask.docId, "___").concat(je.num, "R").concat(je.gen === 0 ? "" : je.gen);
      }, Wr = function(he, je, Ne) {
        mn.set(Nr(he, je), Ne);
      }, Pr = function(he, je) {
        if (!he) return Promise.reject("The document is not loaded yet");
        var Ne = "".concat(he.loadingTask.docId, "___").concat(je), Oe = Rr.get(Ne);
        return Oe ? Promise.resolve(Oe) : new Promise((function(He, Ye) {
          he.getPage(je + 1).then((function(qe) {
            Rr.set(Ne, qe), qe.ref && Wr(he, qe.ref, je), He(qe);
          }));
        }));
      }, Ir = function(he, je) {
        return new Promise((function(Ne) {
          new Promise((function(Oe) {
            typeof je == "string" ? he.getDestination(je).then((function(He) {
              Oe(He);
            })) : Oe(je);
          })).then((function(Oe) {
            if (typeof Oe[0] == "object" && Oe[0] !== null) {
              var He = Oe[0], Ye = (function(Xe, Rt) {
                var nr = Nr(Xe, Rt);
                return mn.has(nr) ? mn.get(nr) : null;
              })(he, He);
              Ye === null ? he.getPageIndex(He).then((function(Xe) {
                Wr(he, He, Xe), Ir(he, je).then((function(Rt) {
                  return Ne(Rt);
                }));
              })) : Ne(dr(Ye, Oe));
            } else {
              var qe = dr(Oe[0], Oe);
              Ne(qe);
            }
          }));
        }));
      };
      (function(he) {
        he[he.Solid = 1] = "Solid", he[he.Dashed = 2] = "Dashed", he[he.Beveled = 3] = "Beveled", he[he.Inset = 4] = "Inset", he[he.Underline = 5] = "Underline";
      })(_r || (_r = {}));
      var zr, or = new RegExp("^D:(\\d{4})(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?([Z|+|-])?(\\d{2})?'?(\\d{2})?'?"), Ar = function(he, je, Ne, Oe) {
        var He = parseInt(he, 10);
        return He >= je && He <= Ne ? He : Oe;
      }, ar = function(he) {
        return he.contentsObj ? he.contentsObj.str : he.contents || "";
      }, br = function(he) {
        return he.titleObj ? he.titleObj.str : he.title || "";
      }, rn = function(he) {
        var je = he.annotation, Ne = m.useContext(j).direction, Oe = br(je), He = ar(je), Ye = Ne === i.TextDirection.RightToLeft, qe = m.useRef(), Xe = "";
        if (je.modificationDate) {
          var Rt = (function(nr) {
            var ur = or.exec(nr);
            if (!ur) return null;
            var Or = parseInt(ur[1], 10), Jt = Ar(ur[2], 1, 12, 1) - 1, qr = Ar(ur[3], 1, 31, 1), Ur = Ar(ur[4], 0, 23, 0), un = Ar(ur[5], 0, 59, 0), $r = Ar(ur[6], 0, 59, 0), Fn = ur[7] || "Z", Zn = Ar(ur[8], 0, 23, 0), Nn = Ar(ur[9], 0, 59, 0);
            switch (Fn) {
              case "-":
                Ur += Zn, un += Nn;
                break;
              case "+":
                Ur -= Zn, un -= Nn;
            }
            return new Date(Date.UTC(Or, Jt, qr, Ur, un, $r));
          })(je.modificationDate);
          Xe = Rt ? "".concat(Rt.toLocaleDateString(), ", ").concat(Rt.toLocaleTimeString()) : "";
        }
        return m.useLayoutEffect((function() {
          if (qe.current) {
            var nr = document.querySelector('[data-annotation-id="'.concat(je.id, '"]'));
            if (nr) {
              var ur = nr;
              return ur.style.zIndex += 1, function() {
                ur.style.zIndex = "".concat(parseInt(ur.style.zIndex, 10) - 1);
              };
            }
          }
        }), []), m.createElement("div", {
          ref: qe,
          className: w({
            "rpv-core__annotation-popup-wrapper": true,
            "rpv-core__annotation-popup-wrapper--rtl": Ye
          }),
          style: {
            top: je.annotationType === i.AnnotationType.Popup ? "" : "100%"
          }
        }, Oe && m.createElement(m.Fragment, null, m.createElement("div", {
          className: w({
            "rpv-core__annotation-popup-title": true,
            "rpv-core__annotation-popup-title--ltr": !Ye,
            "rpv-core__annotation-popup-title--rtl": Ye
          })
        }, Oe), m.createElement("div", {
          className: "rpv-core__annotation-popup-date"
        }, Xe)), He && m.createElement("div", {
          className: "rpv-core__annotation-popup-content"
        }, He.split(`
`).map((function(nr, ur) {
          return m.createElement(m.Fragment, {
            key: ur
          }, nr, m.createElement("br", null));
        }))));
      };
      (function(he) {
        he.Click = "Click", he.Hover = "Hover";
      })(zr || (zr = {}));
      var pn, Yn = function(he) {
        var je, Ne = he.annotation, Oe = he.children, He = he.ignoreBorder, Ye = he.hasPopup, qe = he.isRenderable, Xe = he.page, Rt = he.viewport, nr = Ne.rect, ur = (function() {
          var aa = $e(false), qn = aa.opened, ga = aa.toggle, sn = m.useState(zr.Hover), En = sn[0], Zt = sn[1];
          return {
            opened: qn,
            closeOnHover: function() {
              En === zr.Hover && ga(i.ToggleStatus.Close);
            },
            openOnHover: function() {
              En === zr.Hover && ga(i.ToggleStatus.Open);
            },
            toggleOnClick: function() {
              switch (En) {
                case zr.Click:
                  qn && Zt(zr.Hover), ga(i.ToggleStatus.Toggle);
                  break;
                case zr.Hover:
                  Zt(zr.Click), ga(i.ToggleStatus.Open);
              }
            }
          };
        })(), Or = ur.closeOnHover, Jt = ur.opened, qr = ur.openOnHover, Ur = ur.toggleOnClick, un = (je = [
          nr[0],
          Xe.view[3] + Xe.view[1] - nr[1],
          nr[2],
          Xe.view[3] + Xe.view[1] - nr[3]
        ], [
          Math.min(je[0], je[2]),
          Math.min(je[1], je[3]),
          Math.max(je[0], je[2]),
          Math.max(je[1], je[3])
        ]), $r = nr[2] - nr[0], Fn = nr[3] - nr[1], Zn = {
          borderColor: "",
          borderRadius: "",
          borderStyle: "",
          borderWidth: ""
        };
        if (!He && Ne.borderStyle.width > 0) {
          switch (Ne.borderStyle.style) {
            case _r.Dashed:
              Zn.borderStyle = "dashed";
              break;
            case _r.Solid:
              Zn.borderStyle = "solid";
              break;
            case _r.Underline:
              Zn = Object.assign({
                borderBottomStyle: "solid"
              }, Zn);
            case _r.Beveled:
            case _r.Inset:
          }
          var Nn = Ne.borderStyle.width;
          Zn.borderWidth = "".concat(Nn, "px"), Ne.borderStyle.style !== _r.Underline && ($r -= 2 * Nn, Fn -= 2 * Nn);
          var Xr = Ne.borderStyle, Vn = Xr.horizontalCornerRadius, ha = Xr.verticalCornerRadius;
          (Vn > 0 || ha > 0) && (Zn.borderRadius = "".concat(Vn, "px / ").concat(ha, "px")), Ne.color ? Zn.borderColor = "rgb(".concat(0 | Ne.color[0], ", ").concat(0 | Ne.color[1], ", ").concat(0 | Ne.color[2], ")") : Zn.borderWidth = "0";
        }
        return m.createElement(m.Fragment, null, qe && Oe({
          popup: {
            opened: Jt,
            closeOnHover: Or,
            openOnHover: qr,
            toggleOnClick: Ur
          },
          slot: {
            attrs: {
              style: Object.assign({
                height: "".concat(Fn, "px"),
                left: "".concat(un[0], "px"),
                top: "".concat(un[1], "px"),
                transform: "matrix(".concat(Rt.transform.join(","), ")"),
                transformOrigin: "-".concat(un[0], "px -").concat(un[1], "px"),
                width: "".concat($r, "px")
              }, Zn)
            },
            children: m.createElement(m.Fragment, null, Ye && Jt && m.createElement(rn, {
              annotation: Ne
            }))
          }
        }));
      }, Jn = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe);
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--caret",
            "data-annotation-id": je.id,
            onClick: Rt.popup.toggleOnClick,
            onMouseEnter: Rt.popup.openOnHover,
            onMouseLeave: Rt.popup.closeOnHover
          }), Rt.slot.children);
        }));
      }, vn = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe), Rt = je.rect, nr = Rt[2] - Rt[0], ur = Rt[3] - Rt[1], Or = je.borderStyle.width;
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Jt) {
          return m.createElement("div", b({}, Jt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--circle",
            "data-annotation-id": je.id,
            onClick: Jt.popup.toggleOnClick,
            onMouseEnter: Jt.popup.openOnHover,
            onMouseLeave: Jt.popup.closeOnHover
          }), m.createElement("svg", {
            height: "".concat(ur, "px"),
            preserveAspectRatio: "none",
            version: "1.1",
            viewBox: "0 0 ".concat(nr, " ").concat(ur),
            width: "".concat(nr, "px")
          }, m.createElement("circle", {
            cy: ur / 2,
            fill: "none",
            rx: nr / 2 - Or / 2,
            ry: ur / 2 - Or / 2,
            stroke: "transparent",
            strokeWidth: Or || 1
          })), Jt.slot.children);
        }));
      }, na = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = br(je), Ye = ar(je), qe = !(je.hasPopup !== false || !He && !Ye), Xe = function() {
          var Rt, nr, ur, Or, Jt = je.file;
          Jt && (Rt = Jt.filename, nr = Jt.content, ur = typeof nr == "string" ? "" : URL.createObjectURL(new Blob([
            nr
          ], {
            type: ""
          })), (Or = document.createElement("a")).style.display = "none", Or.href = ur || Rt, Or.setAttribute("download", (function(qr) {
            var Ur = qr.split("/").pop();
            return Ur ? Ur.split("#")[0].split("?")[0] : qr;
          })(Rt)), document.body.appendChild(Or), Or.click(), document.body.removeChild(Or), ur && URL.revokeObjectURL(ur));
        };
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: qe,
          ignoreBorder: true,
          isRenderable: true,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--file-attachment",
            "data-annotation-id": je.id,
            onClick: Rt.popup.toggleOnClick,
            onDoubleClick: Xe,
            onMouseEnter: Rt.popup.openOnHover,
            onMouseLeave: Rt.popup.closeOnHover
          }), Rt.slot.children);
        }));
      }, ea = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe);
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--free-text",
            "data-annotation-id": je.id,
            onClick: Rt.popup.toggleOnClick,
            onMouseEnter: Rt.popup.openOnHover,
            onMouseLeave: Rt.popup.closeOnHover
          }), Rt.slot.children);
        }));
      }, Jr = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = br(je), Ye = ar(je), qe = !(!He && !Ye), Xe = !je.parentType || [
          "Circle",
          "Ink",
          "Line",
          "Polygon",
          "PolyLine",
          "Square"
        ].indexOf(je.parentType) !== -1;
        return S((function() {
          if (je.parentId) {
            var Rt = document.querySelector('[data-annotation-id="'.concat(je.parentId, '"]')), nr = document.querySelector('[data-annotation-id="'.concat(je.id, '"]'));
            if (Rt && nr) {
              var ur = parseFloat(Rt.style.left), Or = parseFloat(Rt.style.top) + parseFloat(Rt.style.height);
              nr.style.left = "".concat(ur, "px"), nr.style.top = "".concat(Or, "px"), nr.style.transformOrigin = "-".concat(ur, "px -").concat(Or, "px");
            }
          }
        }), []), m.createElement(Yn, {
          annotation: je,
          hasPopup: Xe,
          ignoreBorder: false,
          isRenderable: qe,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--popup",
            "data-annotation-id": je.id
          }), m.createElement(rn, {
            annotation: je
          }));
        }));
      }, xn = function(he) {
        var je = he.annotation, Ne = he.childAnnotation, Oe = he.page, He = he.viewport, Ye = je.hasPopup === false, qe = br(je), Xe = ar(je), Rt = !!(je.hasPopup || qe || Xe);
        if (je.quadPoints && je.quadPoints.length > 0) {
          var nr = je.quadPoints.map((function(ur) {
            return Object.assign({}, je, {
              rect: [
                ur[2].x,
                ur[2].y,
                ur[1].x,
                ur[1].y
              ],
              quadPoints: []
            });
          }));
          return m.createElement(m.Fragment, null, nr.map((function(ur, Or) {
            return m.createElement(xn, {
              key: Or,
              annotation: ur,
              childAnnotation: Ne,
              page: Oe,
              viewport: He
            });
          })));
        }
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: Ye,
          ignoreBorder: true,
          isRenderable: Rt,
          page: Oe,
          viewport: He
        }, (function(ur) {
          return m.createElement(m.Fragment, null, m.createElement("div", b({}, ur.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--highlight",
            "data-annotation-id": je.id,
            onClick: ur.popup.toggleOnClick,
            onMouseEnter: ur.popup.openOnHover,
            onMouseLeave: ur.popup.closeOnHover
          }), ur.slot.children), Ne && Ne.annotationType === i.AnnotationType.Popup && ur.popup.opened && m.createElement(Jr, {
            annotation: Ne,
            page: Oe,
            viewport: He
          }));
        }));
      }, ya = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe), Rt = je.rect, nr = Rt[2] - Rt[0], ur = Rt[3] - Rt[1], Or = je.borderStyle.width;
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Jt) {
          return m.createElement("div", b({}, Jt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--ink",
            "data-annotation-id": je.id,
            onClick: Jt.popup.toggleOnClick,
            onMouseEnter: Jt.popup.openOnHover,
            onMouseLeave: Jt.popup.closeOnHover
          }), je.inkLists && je.inkLists.length && m.createElement("svg", {
            height: "".concat(ur, "px"),
            preserveAspectRatio: "none",
            version: "1.1",
            viewBox: "0 0 ".concat(nr, " ").concat(ur),
            width: "".concat(nr, "px")
          }, je.inkLists.map((function(qr, Ur) {
            return m.createElement("polyline", {
              key: Ur,
              fill: "none",
              stroke: "transparent",
              strokeWidth: Or || 1,
              points: qr.map((function(un) {
                return "".concat(un.x - Rt[0], ",").concat(Rt[3] - un.y);
              })).join(" ")
            });
          }))), Jt.slot.children);
        }));
      }, Br = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe), Rt = je.rect, nr = Rt[2] - Rt[0], ur = Rt[3] - Rt[1], Or = je.borderStyle.width;
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Jt) {
          return m.createElement("div", b({}, Jt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--line",
            "data-annotation-id": je.id,
            onClick: Jt.popup.toggleOnClick,
            onMouseEnter: Jt.popup.openOnHover,
            onMouseLeave: Jt.popup.closeOnHover
          }), m.createElement("svg", {
            height: "".concat(ur, "px"),
            preserveAspectRatio: "none",
            version: "1.1",
            viewBox: "0 0 ".concat(nr, " ").concat(ur),
            width: "".concat(nr, "px")
          }, m.createElement("line", {
            stroke: "transparent",
            strokeWidth: Or || 1,
            x1: Rt[2] - je.lineCoordinates[0],
            x2: Rt[2] - je.lineCoordinates[2],
            y1: Rt[3] - je.lineCoordinates[1],
            y2: Rt[3] - je.lineCoordinates[3]
          })), Jt.slot.children);
        }));
      }, Tn = /^([^\w]*)(javascript|data|vbscript)/im, yr = /&#(\w+)(^\w|;)?/g, Bt = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim, gr = /^([^:]+):/gm, Hr = function(he, je) {
        var Ne, Oe = (Ne = he || "", Ne.replace(yr, (function(Xe, Rt) {
          return String.fromCharCode(Rt);
        }))).replace(Bt, "").trim();
        if (!Oe) return je;
        var He = Oe[0];
        if (He === "." || He === "/") return Oe;
        var Ye = Oe.match(gr);
        if (!Ye) return Oe;
        var qe = Ye[0];
        return Tn.test(qe) ? je : Oe;
      }, Mr = function(he) {
        var je, Ne = he.annotation, Oe = he.annotationContainerRef, He = he.doc, Ye = he.outlines, qe = he.page, Xe = he.pageIndex, Rt = he.scale, nr = he.viewport, ur = he.onExecuteNamedAction, Or = he.onJumpFromLinkAnnotation, Jt = he.onJumpToDest, qr = m.useRef(), Ur = Ye && Ye.length && Ne.dest && typeof Ne.dest == "string" ? (je = Ye.find((function(Zn) {
          return Zn.dest === Ne.dest;
        }))) === null || je === void 0 ? void 0 : je.title : "", un = !!(Ne.url || Ne.dest || Ne.action || Ne.unsafeUrl), $r = {};
        if (Ne.url || Ne.unsafeUrl) {
          var Fn = Hr(Ne.url || Ne.unsafeUrl, "");
          Fn ? $r = {
            "data-target": "external",
            href: Fn,
            rel: "noopener noreferrer nofollow",
            target: Ne.newWindow ? "_blank" : "",
            title: Fn
          } : un = false;
        } else $r = {
          href: "",
          "data-annotation-link": Ne.id,
          onClick: function(Zn) {
            Zn.preventDefault(), Ne.action ? ur(Ne.action) : Ir(He, Ne.dest).then((function(Nn) {
              var Xr = qr.current, Vn = Oe.current;
              if (Xr && Vn) {
                var ha = Xr.getBoundingClientRect();
                Vn.style.setProperty("height", "100%"), Vn.style.setProperty("width", "100%");
                var aa = Vn.getBoundingClientRect();
                Vn.style.removeProperty("height"), Vn.style.removeProperty("width");
                var qn = (ha.left - aa.left) / Rt, ga = (aa.bottom - ha.bottom + ha.height) / Rt;
                Or({
                  bottomOffset: ga,
                  label: Ur,
                  leftOffset: qn,
                  pageIndex: Xe
                });
              }
              Jt(Nn);
            }));
          }
        };
        return Ur && ($r = Object.assign({}, $r, {
          title: Ur,
          "aria-label": Ur
        })), m.createElement(Yn, {
          annotation: Ne,
          hasPopup: false,
          ignoreBorder: false,
          isRenderable: un,
          page: qe,
          viewport: nr
        }, (function(Zn) {
          return m.createElement("div", b({}, Zn.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--link",
            "data-annotation-id": Ne.id,
            "data-testid": "core__annotation--link-".concat(Ne.id)
          }), m.createElement("a", b({
            ref: qr
          }, $r)));
        }));
      }, Zr = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe), Rt = je.rect, nr = Rt[2] - Rt[0], ur = Rt[3] - Rt[1], Or = je.borderStyle.width;
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Jt) {
          return m.createElement("div", b({}, Jt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--polygon",
            "data-annotation-id": je.id,
            onClick: Jt.popup.toggleOnClick,
            onMouseEnter: Jt.popup.openOnHover,
            onMouseLeave: Jt.popup.closeOnHover
          }), je.vertices && je.vertices.length && m.createElement("svg", {
            height: "".concat(ur, "px"),
            preserveAspectRatio: "none",
            version: "1.1",
            viewBox: "0 0 ".concat(nr, " ").concat(ur),
            width: "".concat(nr, "px")
          }, m.createElement("polygon", {
            fill: "none",
            stroke: "transparent",
            strokeWidth: Or || 1,
            points: je.vertices.map((function(qr) {
              return "".concat(qr.x - Rt[0], ",").concat(Rt[3] - qr.y);
            })).join(" ")
          })), Jt.slot.children);
        }));
      }, rr = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe), Rt = je.rect, nr = Rt[2] - Rt[0], ur = Rt[3] - Rt[1], Or = je.borderStyle.width;
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Jt) {
          return m.createElement("div", b({}, Jt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--polyline",
            "data-annotation-id": je.id,
            onClick: Jt.popup.toggleOnClick,
            onMouseEnter: Jt.popup.openOnHover,
            onMouseLeave: Jt.popup.closeOnHover
          }), je.vertices && je.vertices.length && m.createElement("svg", {
            height: "".concat(ur, "px"),
            preserveAspectRatio: "none",
            version: "1.1",
            viewBox: "0 0 ".concat(nr, " ").concat(ur),
            width: "".concat(nr, "px")
          }, m.createElement("polyline", {
            fill: "none",
            stroke: "transparent",
            strokeWidth: Or || 1,
            points: je.vertices.map((function(qr) {
              return "".concat(qr.x - Rt[0], ",").concat(Rt[3] - qr.y);
            })).join(" ")
          })), Jt.slot.children);
        }));
      }, Ze = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe), Rt = je.rect, nr = Rt[2] - Rt[0], ur = Rt[3] - Rt[1], Or = je.borderStyle.width;
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Jt) {
          return m.createElement("div", b({}, Jt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--square",
            "data-annotation-id": je.id,
            onClick: Jt.popup.toggleOnClick,
            onMouseEnter: Jt.popup.openOnHover,
            onMouseLeave: Jt.popup.closeOnHover
          }), m.createElement("svg", {
            height: "".concat(ur, "px"),
            preserveAspectRatio: "none",
            version: "1.1",
            viewBox: "0 0 ".concat(nr, " ").concat(ur),
            width: "".concat(nr, "px")
          }, m.createElement("rect", {
            height: ur - Or,
            fill: "none",
            stroke: "transparent",
            strokeWidth: Or || 1,
            x: Or / 2,
            y: Or / 2,
            width: nr - Or
          })), Jt.slot.children);
        }));
      }, Ft = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe);
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--squiggly",
            "data-annotation-id": je.id,
            onClick: Rt.popup.toggleOnClick,
            onMouseEnter: Rt.popup.openOnHover,
            onMouseLeave: Rt.popup.closeOnHover
          }), Rt.slot.children);
        }));
      }, tr = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe);
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--stamp",
            "data-annotation-id": je.id,
            onClick: Rt.popup.toggleOnClick,
            onMouseEnter: Rt.popup.openOnHover,
            onMouseLeave: Rt.popup.closeOnHover
          }), Rt.slot.children);
        }));
      }, mr = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe);
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--strike-out",
            "data-annotation-id": je.id,
            onClick: Rt.popup.toggleOnClick,
            onMouseEnter: Rt.popup.openOnHover,
            onMouseLeave: Rt.popup.closeOnHover
          }), Rt.slot.children);
        }));
      }, jr = function() {
        return m.createElement(_, {
          size: 16
        }, m.createElement("path", {
          d: "M.5,16.5a1,1,0,0,0,1,1h2v4l4-4h15a1,1,0,0,0,1-1V3.5a1,1,0,0,0-1-1H1.5a1,1,0,0,0-1,1Z"
        }), m.createElement("path", {
          d: "M7.25,9.75A.25.25,0,1,1,7,10a.25.25,0,0,1,.25-.25"
        }), m.createElement("path", {
          d: "M12,9.75a.25.25,0,1,1-.25.25A.25.25,0,0,1,12,9.75"
        }), m.createElement("path", {
          d: "M16.75,9.75a.25.25,0,1,1-.25.25.25.25,0,0,1,.25-.25"
        }));
      }, bn = function() {
        return m.createElement(_, {
          size: 16
        }, m.createElement("path", {
          d: "M0.500 12.001 A11.500 11.500 0 1 0 23.500 12.001 A11.500 11.500 0 1 0 0.500 12.001 Z"
        }), m.createElement("path", {
          d: "M6.000 12.001 A6.000 6.000 0 1 0 18.000 12.001 A6.000 6.000 0 1 0 6.000 12.001 Z"
        }), m.createElement("path", {
          d: "M21.423 5.406L17.415 9.414"
        }), m.createElement("path", {
          d: "M14.587 6.585L18.607 2.565"
        }), m.createElement("path", {
          d: "M5.405 21.424L9.413 17.416"
        }), m.createElement("path", {
          d: "M6.585 14.588L2.577 18.596"
        }), m.createElement("path", {
          d: "M18.602 21.419L14.595 17.412"
        }), m.createElement("path", {
          d: "M17.419 14.58L21.428 18.589"
        }), m.createElement("path", {
          d: "M2.582 5.399L6.588 9.406"
        }), m.createElement("path", {
          d: "M9.421 6.581L5.412 2.572"
        }));
      }, nn = function() {
        return m.createElement(_, {
          size: 16
        }, m.createElement("path", {
          d: "M4.000 18.500 A1.500 1.500 0 1 0 7.000 18.500 A1.500 1.500 0 1 0 4.000 18.500 Z"
        }), m.createElement("path", {
          d: "M20.5.5l-9.782,9.783a7,7,0,1,0,3,3L17,10h1.5V8.5L19,8h1.5V6.5L21,6h1.5V4.5l1-1V.5Z"
        }));
      }, Cn = function() {
        return m.createElement(_, {
          size: 16
        }, m.createElement("path", {
          d: "M2.000 2.500 L22.000 2.500 L22.000 23.500 L2.000 23.500 Z"
        }), m.createElement("path", {
          d: "M6 4.5L6 0.5"
        }), m.createElement("path", {
          d: "M18 4.5L18 0.5"
        }), m.createElement("path", {
          d: "M10 4.5L10 0.5"
        }), m.createElement("path", {
          d: "M14 4.5L14 0.5"
        }));
      }, Ln = function() {
        return m.createElement(_, {
          size: 16
        }, m.createElement("path", {
          d: "M17.5 0.498L17.5 23.498"
        }), m.createElement("path", {
          d: "M10.5 0.498L10.5 23.498"
        }), m.createElement("path", {
          d: "M23.5.5H6.5a6,6,0,0,0,0,12h4"
        }));
      }, ir = function() {
        return m.createElement(_, {
          size: 16
        }, m.createElement("path", {
          d: "M2.5 22.995L12 6.005 21.5 22.995 2.5 22.995z"
        }));
      }, vr = function(he) {
        var je = he.annotation, Ne = he.childAnnotation, Oe = he.page, He = he.viewport, Ye = je.hasPopup === false, qe = br(je), Xe = ar(je), Rt = !!(je.hasPopup || qe || Xe), nr = je.name ? je.name.toLowerCase() : "";
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: Ye,
          ignoreBorder: false,
          isRenderable: Rt,
          page: Oe,
          viewport: He
        }, (function(ur) {
          return m.createElement(m.Fragment, null, m.createElement("div", b({}, ur.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--text",
            "data-annotation-id": je.id,
            onClick: ur.popup.toggleOnClick,
            onMouseEnter: ur.popup.openOnHover,
            onMouseLeave: ur.popup.closeOnHover
          }), nr && m.createElement("div", {
            className: "rpv-core__annotation-text-icon"
          }, nr === "check" && m.createElement(R, null), nr === "comment" && m.createElement(jr, null), nr === "help" && m.createElement(bn, null), nr === "insert" && m.createElement(ir, null), nr === "key" && m.createElement(nn, null), nr === "note" && m.createElement(Cn, null), (nr === "newparagraph" || nr === "paragraph") && m.createElement(Ln, null)), ur.slot.children), Ne && Ne.annotationType === i.AnnotationType.Popup && ur.popup.opened && m.createElement(Jr, {
            annotation: Ne,
            page: Oe,
            viewport: He
          }));
        }));
      }, er = function(he) {
        var je = he.annotation, Ne = he.page, Oe = he.viewport, He = je.hasPopup === false, Ye = br(je), qe = ar(je), Xe = !!(je.hasPopup || Ye || qe);
        return m.createElement(Yn, {
          annotation: je,
          hasPopup: He,
          ignoreBorder: true,
          isRenderable: Xe,
          page: Ne,
          viewport: Oe
        }, (function(Rt) {
          return m.createElement("div", b({}, Rt.slot.attrs, {
            className: "rpv-core__annotation rpv-core__annotation--underline",
            "data-annotation-id": je.id,
            onClick: Rt.popup.toggleOnClick,
            onMouseEnter: Rt.popup.openOnHover,
            onMouseLeave: Rt.popup.closeOnHover
          }), Rt.slot.children);
        }));
      }, Er = function(he) {
        var je = he.annotations, Ne = he.doc, Oe = he.outlines, He = he.page, Ye = he.pageIndex, qe = he.plugins, Xe = he.rotation, Rt = he.scale, nr = he.onExecuteNamedAction, ur = he.onJumpFromLinkAnnotation, Or = he.onJumpToDest, Jt = m.useRef(), qr = He.getViewport({
          rotation: Xe,
          scale: Rt
        }).clone({
          dontFlip: true
        }), Ur = je.filter((function(un) {
          return !un.parentId;
        }));
        return S((function() {
          var un = Jt.current;
          un && qe.forEach((function($r) {
            $r.onAnnotationLayerRender && $r.onAnnotationLayerRender({
              annotations: Ur,
              container: un,
              pageIndex: Ye,
              rotation: Xe,
              scale: Rt
            });
          }));
        }), []), m.createElement("div", {
          ref: Jt,
          className: "rpv-core__annotation-layer",
          "data-testid": "core__annotation-layer-".concat(Ye)
        }, Ur.map((function(un) {
          var $r = je.find((function(Fn) {
            return Fn.parentId === un.id;
          }));
          switch (un.annotationType) {
            case i.AnnotationType.Caret:
              return m.createElement(Jn, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Circle:
              return m.createElement(vn, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.FileAttachment:
              return m.createElement(na, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.FreeText:
              return m.createElement(ea, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Highlight:
              return m.createElement(xn, {
                key: un.id,
                annotation: un,
                childAnnotation: $r,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Ink:
              return m.createElement(ya, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Line:
              return m.createElement(Br, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Link:
              return m.createElement(Mr, {
                key: un.id,
                annotation: un,
                annotationContainerRef: Jt,
                doc: Ne,
                outlines: Oe,
                page: He,
                pageIndex: Ye,
                scale: Rt,
                viewport: qr,
                onExecuteNamedAction: nr,
                onJumpFromLinkAnnotation: ur,
                onJumpToDest: Or
              });
            case i.AnnotationType.Polygon:
              return m.createElement(Zr, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Polyline:
              return m.createElement(rr, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Popup:
              return m.createElement(Jr, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Square:
              return m.createElement(Ze, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Squiggly:
              return m.createElement(Ft, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Stamp:
              return m.createElement(tr, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.StrikeOut:
              return m.createElement(mr, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Text:
              return m.createElement(vr, {
                key: un.id,
                annotation: un,
                childAnnotation: $r,
                page: He,
                viewport: qr
              });
            case i.AnnotationType.Underline:
              return m.createElement(er, {
                key: un.id,
                annotation: un,
                page: He,
                viewport: qr
              });
            default:
              return m.createElement(m.Fragment, {
                key: un.id
              });
          }
        })));
      }, Gr = function(he) {
        var je = he.page, Ne = he.renderAnnotations, Oe = me(), He = m.useState({
          loading: true,
          annotations: []
        }), Ye = He[0], qe = He[1];
        return m.useEffect((function() {
          je.getAnnotations({
            intent: "display"
          }).then((function(Xe) {
            Oe.current && qe({
              loading: false,
              annotations: Xe
            });
          }));
        }), []), Ye.loading ? m.createElement(m.Fragment, null) : Ne(Ye.annotations);
      }, dn = function(he) {
        var je = he.doc, Ne = he.outlines, Oe = he.page, He = he.pageIndex, Ye = he.plugins, qe = he.rotation, Xe = he.scale, Rt = he.onExecuteNamedAction, nr = he.onJumpFromLinkAnnotation, ur = he.onJumpToDest;
        return m.createElement(Gr, {
          page: Oe,
          renderAnnotations: function(Or) {
            return m.createElement(Er, {
              annotations: Or,
              doc: je,
              outlines: Ne,
              page: Oe,
              pageIndex: He,
              plugins: Ye,
              rotation: qe,
              scale: Xe,
              onExecuteNamedAction: Rt,
              onJumpFromLinkAnnotation: nr,
              onJumpToDest: ur
            });
          }
        });
      }, kn = function(he, je) {
        var Ne = he % je;
        return Ne === 0 ? he : Math.floor(he - Ne);
      }, In = function(he) {
        var je = he.canvasLayerRef, Ne = he.height, Oe = he.page, He = he.pageIndex, Ye = he.plugins, qe = he.rotation, Xe = he.scale, Rt = he.width, nr = he.onRenderCanvasCompleted, ur = m.useRef();
        return S((function() {
          var Or = ur.current;
          Or && Or.cancel();
          var Jt = je.current;
          Jt.removeAttribute("data-testid"), Ye.forEach((function(aa) {
            aa.onCanvasLayerRender && aa.onCanvasLayerRender({
              ele: Jt,
              pageIndex: He,
              rotation: qe,
              scale: Xe,
              status: i.LayerRenderStatus.PreRender
            });
          }));
          var qr = Oe.getViewport({
            rotation: qe,
            scale: Xe
          }), Ur = window.devicePixelRatio || 1, un = Math.sqrt(16777216 / (qr.width * qr.height)), $r = Ur > un;
          $r ? Jt.style.transform = "scale(1, 1)" : Jt.style.removeProperty("transform");
          var Fn = Math.min(un, Ur), Zn = (function(aa, qn) {
            var ga, sn;
            if (Math.floor(aa) === aa) return [
              aa,
              1
            ];
            var En = 1 / aa;
            if (En > qn) return [
              1,
              qn
            ];
            if (Math.floor(En) === En) return [
              1,
              En
            ];
            for (var Zt = aa > 1 ? En : aa, dt = 0, hr = 1, on = 1, hn = 1; ; ) {
              var cn = dt + on, Kn = hr + hn;
              if (Kn > qn) break;
              Zt <= cn / Kn ? (on = (ga = [
                cn,
                Kn
              ])[0], hn = ga[1]) : (dt = (sn = [
                cn,
                Kn
              ])[0], hr = sn[1]);
            }
            return Zt < (dt / hr + on / hn) / 2 ? Zt === aa ? [
              dt,
              hr
            ] : [
              hr,
              dt
            ] : Zt === aa ? [
              on,
              hn
            ] : [
              hn,
              on
            ];
          })(Fn, 8), Nn = Zn[0], Xr = Zn[1];
          Jt.width = kn(qr.width * Fn, Nn), Jt.height = kn(qr.height * Fn, Nn), Jt.style.width = "".concat(kn(qr.width, Xr), "px"), Jt.style.height = "".concat(kn(qr.height, Xr), "px"), Jt.hidden = true;
          var Vn = Jt.getContext("2d", {
            alpha: false
          }), ha = $r || Ur !== 1 ? [
            Fn,
            0,
            0,
            Fn,
            0,
            0
          ] : null;
          return ur.current = Oe.render({
            canvasContext: Vn,
            transform: ha,
            viewport: qr
          }), ur.current.promise.then((function() {
            Jt.hidden = false, Jt.setAttribute("data-testid", "core__canvas-layer-".concat(He)), Ye.forEach((function(aa) {
              aa.onCanvasLayerRender && aa.onCanvasLayerRender({
                ele: Jt,
                pageIndex: He,
                rotation: qe,
                scale: Xe,
                status: i.LayerRenderStatus.DidRender
              });
            })), nr();
          }), (function() {
            nr();
          })), function() {
            Jt && (Jt.width = 0, Jt.height = 0);
          };
        }), []), m.createElement("div", {
          className: "rpv-core__canvas-layer",
          style: {
            height: "".concat(Ne, "px"),
            width: "".concat(Rt, "px")
          }
        }, m.createElement("canvas", {
          ref: je
        }));
      }, Ma = function(he) {
        var je = he.height, Ne = he.page, Oe = he.rotation, He = he.scale, Ye = he.width, qe = m.useRef();
        return S((function() {
          var Xe = qe.current, Rt = Ne.getViewport({
            rotation: Oe,
            scale: He
          });
          Ne.getOperatorList().then((function(nr) {
            (function() {
              var ur = qe.current;
              ur && (ur.innerHTML = "");
            })(), new h.SVGGraphics(Ne.commonObjs, Ne.objs).getSVG(nr, Rt).then((function(ur) {
              ur.style.height = "".concat(je, "px"), ur.style.width = "".concat(Ye, "px"), Xe.appendChild(ur);
            }));
          }));
        }), []), m.createElement("div", {
          className: "rpv-core__svg-layer",
          ref: qe
        });
      }, es = function(he) {
        var je = he.containerRef, Ne = he.page, Oe = he.pageIndex, He = he.plugins, Ye = he.rotation, qe = he.scale, Xe = he.onRenderTextCompleted, Rt = m.useRef(), nr = function() {
          var ur = je.current;
          ur && ([].slice.call(ur.querySelectorAll(".rpv-core__text-layer-text")).forEach((function(Or) {
            return ur.removeChild(Or);
          })), [].slice.call(ur.querySelectorAll('br[role="presentation"]')).forEach((function(Or) {
            return ur.removeChild(Or);
          })));
        };
        return S((function() {
          var ur = Rt.current;
          ur && ur.cancel();
          var Or = je.current;
          if (Or) {
            Or.removeAttribute("data-testid");
            var Jt = Ne.getViewport({
              rotation: Ye,
              scale: qe
            });
            return He.forEach((function(qr) {
              qr.onTextLayerRender && qr.onTextLayerRender({
                ele: Or,
                pageIndex: Oe,
                scale: qe,
                status: i.LayerRenderStatus.PreRender
              });
            })), Ne.getTextContent().then((function(qr) {
              nr(), Rt.current = h.renderTextLayer({
                container: Or,
                textContent: qr,
                textContentSource: qr,
                viewport: Jt
              }), Rt.current.promise.then((function() {
                Or.setAttribute("data-testid", "core__text-layer-".concat(Oe)), [].slice.call(Or.children).forEach((function(Ur) {
                  Ur.classList.contains("rpv-core__text-layer-text--not") || Ur.classList.add("rpv-core__text-layer-text");
                })), He.forEach((function(Ur) {
                  Ur.onTextLayerRender && Ur.onTextLayerRender({
                    ele: Or,
                    pageIndex: Oe,
                    scale: qe,
                    status: i.LayerRenderStatus.DidRender
                  });
                })), Xe();
              }), (function() {
                Or.removeAttribute("data-testid"), Xe();
              }));
            })), function() {
              var qr;
              nr(), (qr = Rt.current) === null || qr === void 0 || qr.cancel();
            };
          }
        }), []), m.createElement("div", {
          className: "rpv-core__text-layer",
          ref: je
        });
      }, Ba = function(he) {
        var je = he.doc, Ne = he.measureRef, Oe = he.outlines, He = he.pageIndex, Ye = he.pageRotation, qe = he.pageSize, Xe = he.plugins, Rt = he.renderPage, nr = he.renderQueueKey, ur = he.rotation, Or = he.scale, Jt = he.shouldRender, qr = he.viewMode, Ur = he.onExecuteNamedAction, un = he.onJumpFromLinkAnnotation, $r = he.onJumpToDest, Fn = he.onRenderCompleted, Zn = he.onRotatePage, Nn = me(), Xr = m.useState(null), Vn = Xr[0], ha = Xr[1], aa = m.useState(false), qn = aa[0], ga = aa[1], sn = m.useState(false), En = sn[0], Zt = sn[1], dt = m.useRef(), hr = m.useRef(), on = Math.abs(ur + Ye) % 180 == 0, hn = qe.pageWidth * Or, cn = qe.pageHeight * Or, Kn = on ? hn : cn, xa = on ? cn : hn, ba = (qe.rotation + ur + Ye) % 360, Yr = m.useRef(0), Mn = Rt || function(Rn) {
          return m.createElement(m.Fragment, null, Rn.canvasLayer.children, Rn.textLayer.children, Rn.annotationLayer.children);
        };
        return m.useEffect((function() {
          ha(null), ga(false), Zt(false);
        }), [
          Ye,
          ur,
          Or
        ]), m.useEffect((function() {
          Jt && Nn.current && !Vn && Pr(je, He).then((function(Rn) {
            Nn.current && (Yr.current = nr, ha(Rn));
          }));
        }), [
          Jt,
          Vn
        ]), m.useEffect((function() {
          qn && En && (nr !== Yr.current ? (ha(null), ga(false), Zt(false)) : Fn(He));
        }), [
          qn,
          En
        ]), m.createElement("div", {
          className: w({
            "rpv-core__page-layer": true,
            "rpv-core__page-layer--dual": qr === i.ViewMode.DualPage,
            "rpv-core__page-layer--dual-cover": qr === i.ViewMode.DualPageWithCover,
            "rpv-core__page-layer--single": qr === i.ViewMode.SinglePage
          }),
          "data-testid": "core__page-layer-".concat(He),
          ref: Ne,
          style: {
            height: "".concat(xa, "px"),
            width: "".concat(Kn, "px")
          }
        }, Vn ? m.createElement(m.Fragment, null, Mn({
          annotationLayer: {
            attrs: {},
            children: m.createElement(dn, {
              doc: je,
              outlines: Oe,
              page: Vn,
              pageIndex: He,
              plugins: Xe,
              rotation: ba,
              scale: Or,
              onExecuteNamedAction: Ur,
              onJumpFromLinkAnnotation: un,
              onJumpToDest: $r
            })
          },
          canvasLayer: {
            attrs: {},
            children: m.createElement(In, {
              canvasLayerRef: dt,
              height: xa,
              page: Vn,
              pageIndex: He,
              plugins: Xe,
              rotation: ba,
              scale: Or,
              width: Kn,
              onRenderCanvasCompleted: function() {
                Nn.current && ga(true);
              }
            })
          },
          canvasLayerRendered: qn,
          doc: je,
          height: xa,
          pageIndex: He,
          rotation: ba,
          scale: Or,
          svgLayer: {
            attrs: {},
            children: m.createElement(Ma, {
              height: xa,
              page: Vn,
              rotation: ba,
              scale: Or,
              width: Kn
            })
          },
          textLayer: {
            attrs: {},
            children: m.createElement(es, {
              containerRef: hr,
              page: Vn,
              pageIndex: He,
              plugins: Xe,
              rotation: ba,
              scale: Or,
              onRenderTextCompleted: function() {
                Nn.current && Zt(true);
              }
            })
          },
          textLayerRendered: En,
          width: Kn,
          markRendered: Fn,
          onRotatePage: function(Rn) {
            return Zn(He, Rn);
          }
        }), Xe.map((function(Rn, Wn) {
          return Rn.renderPageLayer ? m.createElement(m.Fragment, {
            key: Wn
          }, Rn.renderPageLayer({
            canvasLayerRef: dt,
            canvasLayerRendered: qn,
            doc: je,
            height: xa,
            pageIndex: He,
            rotation: ba,
            scale: Or,
            textLayerRef: hr,
            textLayerRendered: En,
            width: Kn
          })) : m.createElement(m.Fragment, {
            key: Wn
          });
        }))) : m.createElement(T, {
          testId: "core__page-layer-loading-".concat(He)
        }));
      }, Oa = function(he, je) {
        var Ne = je.rect;
        return he.height !== Ne.height || he.width !== Ne.width ? Ne : he;
      };
      (function(he) {
        he.Horizontal = "Horizontal", he.Vertical = "Vertical", he.Both = "Both";
      })(pn || (pn = {}));
      var Za = function(he) {
        return 1 - Math.pow(1 - he, 4);
      }, js = 1e-4, _s = {
        left: 0,
        top: 0
      }, os = {
        capture: false,
        passive: true
      }, Ds = function(he) {
        var je = he.elementRef, Ne = he.enableSmoothScroll, Oe = he.isRtl, He = he.scrollDirection, Ye = he.onSmoothScroll, qe = m.useState(_s), Xe = qe[0], Rt = qe[1], nr = m.useState(je.current), ur = nr[0], Or = nr[1], Jt = Oe ? -1 : 1, qr = m.useRef(He);
        qr.current = He;
        var Ur = m.useRef(_s), un = m.useRef(true), $r = m.useCallback((function() {
          un.current = true, Ne && Rt(Ur.current), Ye(false);
        }), []), Fn = m.useCallback((function() {
          if (ur) {
            switch (qr.current) {
              case pn.Horizontal:
                Ur.current = {
                  left: Jt * ur.scrollLeft,
                  top: 0
                };
                break;
              case pn.Both:
                Ur.current = {
                  left: Jt * ur.scrollLeft,
                  top: ur.scrollTop
                };
                break;
              case pn.Vertical:
              default:
                Ur.current = {
                  left: 0,
                  top: ur.scrollTop
                };
            }
            Ne && !un.current || Rt(Ur.current);
          }
        }), [
          ur
        ]);
        S((function() {
          Or(je.current);
        })), S((function() {
          if (ur) return ur.addEventListener("scroll", Fn, os), function() {
            ur.removeEventListener("scroll", Fn, os);
          };
        }), [
          ur
        ]);
        var Zn = m.useCallback((function(Nn, Xr) {
          var Vn = je.current;
          if (!Vn) return Promise.resolve();
          var ha = {
            left: 0,
            top: 0
          };
          switch (qr.current) {
            case pn.Horizontal:
              ha.left = Jt * Nn.left;
              break;
            case pn.Both:
              ha.left = Jt * Nn.left, ha.top = Nn.top;
              break;
            case pn.Vertical:
            default:
              ha.top = Nn.top;
          }
          return Xr ? (un.current = false, Ye(true), new Promise((function(aa, qn) {
            (function(ga, sn, En, Zt, dt, hr) {
              dt === void 0 && (dt = function(Wn) {
                return Wn;
              }), hr === void 0 && (hr = function() {
              });
              var on = 0, hn = 0, cn = false;
              switch (sn) {
                case pn.Horizontal:
                  hn = ga.scrollLeft, on = 0;
                case pn.Both:
                  hn = ga.scrollLeft, on = ga.scrollTop;
                  break;
                case pn.Vertical:
                default:
                  hn = 0, on = ga.scrollTop;
              }
              var Kn = function() {
                cn || (cn = true, ga.scrollLeft = En.left, ga.scrollTop = En.top, hr());
              };
              if (Math.abs(on - En.top) <= js && sn === pn.Vertical) Kn();
              else if (Math.abs(hn - En.left) <= js && sn === pn.Horizontal) Kn();
              else {
                var xa, ba = -1, Yr = hn - En.left, Mn = on - En.top, Rn = function(Wn) {
                  ba === -1 && (ba = Wn);
                  var da = Wn - ba, Xn = Math.min(da / Zt, 1), fa = dt(Xn), zt = {
                    left: hn - Yr * fa,
                    top: on - Mn * fa
                  };
                  switch (sn) {
                    case pn.Horizontal:
                      ga.scrollLeft = zt.left;
                      break;
                    case pn.Both:
                      ga.scrollLeft = zt.left, ga.scrollTop = zt.top;
                      break;
                    case pn.Vertical:
                    default:
                      ga.scrollTop = zt.top;
                  }
                  Math.abs(zt.top - En.top) <= js && Math.abs(zt.left - En.left) <= js && !cn && (window.cancelAnimationFrame(xa), Kn()), da < Zt ? xa = window.requestAnimationFrame(Rn) : window.cancelAnimationFrame(xa);
                };
                xa = window.requestAnimationFrame(Rn);
              }
            })(Vn, qr.current, ha, 400, Za, (function() {
              $r(), aa();
            }));
          }))) : new Promise((function(aa, qn) {
            switch (qr.current) {
              case pn.Horizontal:
                Vn.scrollLeft = ha.left;
                break;
              case pn.Both:
                Vn.scrollLeft = ha.left, Vn.scrollTop = ha.top;
                break;
              case pn.Vertical:
              default:
                Vn.scrollTop = ha.top;
            }
            aa();
          }));
        }), [
          je
        ]);
        return {
          scrollOffset: Xe,
          scrollTo: Zn
        };
      }, On = function(he, je, Ne) {
        return Math.max(he, Math.min(Ne, je));
      }, Aa = function(he, je) {
        if (je !== i.ViewMode.DualPageWithCover) return 0;
        if (!(function(He) {
          var Ye = He.length;
          if (Ye === 1) return false;
          for (var qe = 1; qe < Ye; qe++) if (He[qe].height !== He[0].height || He[qe].width !== He[0].width) return true;
          return false;
        })(he)) return 2 * he[0].width;
        var Ne = lr(he.slice(1), 2).map((function(He) {
          return He.length === 2 ? He[0].width + He[1].width : He[0].width;
        })), Oe = [
          he[0].width
        ].concat(Ne);
        return Math.max.apply(Math, Oe);
      }, Ta = {
        left: 0,
        top: 0
      }, oa = {
        left: 0,
        top: 0
      }, ca = {
        left: 0,
        top: 0
      }, pa = {
        left: 0,
        top: 0
      }, Sa = {
        height: 0,
        width: 0
      }, Fa = {
        left: 0,
        top: 0
      }, za = "data-virtual-index", ss = [
        0,
        0.1,
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1
      ], qa = function(he) {
        var je = he.enableSmoothScroll, Ne = he.isRtl, Oe = he.numberOfItems, He = he.parentRef, Ye = he.setRenderRange, qe = he.sizes, Xe = he.scrollMode, Rt = he.viewMode, nr = m.useState(false), ur = nr[0], Or = nr[1], Jt = m.useCallback((function(Xn) {
          return Or(Xn);
        }), []), qr = m.useRef(Xe);
        qr.current = Xe;
        var Ur = m.useRef(Rt);
        Ur.current = Rt;
        var un = Xe === i.ScrollMode.Wrapped || Rt === i.ViewMode.DualPageWithCover || Rt === i.ViewMode.DualPage ? pn.Both : Xe === i.ScrollMode.Horizontal ? pn.Horizontal : pn.Vertical, $r = Ds({
          elementRef: He,
          enableSmoothScroll: je,
          isRtl: Ne,
          scrollDirection: un,
          onSmoothScroll: Jt
        }), Fn = $r.scrollOffset, Zn = $r.scrollTo, Nn = (function(Xn) {
          var fa = Xn.elementRef, zt = m.useState(fa.current), Dr = zt[0], gn = zt[1], ta = m.useRef(false), sa = m.useReducer(Oa, {
            height: 0,
            width: 0
          }), ja = sa[0], Kr = sa[1];
          return S((function() {
            fa.current !== Dr && gn(fa.current);
          })), S((function() {
            if (Dr && !ta.current) {
              ta.current = true;
              var Ca = Dr.getBoundingClientRect(), rs = Ca.height, is = Ca.width;
              Kr({
                rect: {
                  height: rs,
                  width: is
                }
              });
            }
          }), [
            Dr
          ]), m.useEffect((function() {
            if (Dr) {
              var Ca = new ResizeObserver((function(rs, is) {
                rs.forEach((function(Sn) {
                  if (Sn.target === Dr) {
                    var $s = Sn.contentRect, Ps = $s.height, ns = $s.width;
                    Kr({
                      rect: {
                        height: Ps,
                        width: ns
                      }
                    });
                  }
                }));
              }));
              return Ca.observe(Dr), function() {
                Ca.unobserve(Dr);
              };
            }
          }), [
            Dr
          ]), ja;
        })({
          elementRef: He
        }), Xr = m.useRef({
          scrollOffset: Fa,
          measurements: []
        });
        Xr.current.scrollOffset = Fn;
        var Vn = m.useMemo((function() {
          return Array(Oe).fill(-1);
        }), []), ha = m.useState(Vn), aa = ha[0], qn = ha[1], ga = m.useMemo((function() {
          var Xn = new IntersectionObserver((function(fa) {
            fa.forEach((function(zt) {
              var Dr = zt.isIntersecting ? zt.intersectionRatio : -1, gn = zt.target.getAttribute(za);
              if (gn) {
                var ta = parseInt(gn, 10);
                0 <= ta && ta < Oe && qn((function(sa) {
                  return sa[ta] = Dr, (function(ja, Kr, Ca) {
                    for (var rs, is = 0, Sn = Kr.length; is < Sn; is++) !rs && is in Kr || (rs || (rs = Array.prototype.slice.call(Kr, 0, is)), rs[is] = Kr[is]);
                    return ja.concat(rs || Array.prototype.slice.call(Kr));
                  })([], sa);
                }));
              }
            }));
          }), {
            threshold: ss
          });
          return Xn;
        }), []), sn = m.useMemo((function() {
          return Xe === i.ScrollMode.Page && Rt === i.ViewMode.SinglePage ? (function(Xn, fa, zt) {
            for (var Dr = [], gn = 0; gn < Xn; gn++) {
              var ta = {
                height: Math.max(fa.height, zt[gn].height),
                width: Math.max(fa.width, zt[gn].width)
              }, sa = gn === 0 ? pa : Dr[gn - 1].end, ja = {
                left: sa.left + ta.width,
                top: sa.top + ta.height
              };
              Dr[gn] = {
                index: gn,
                start: sa,
                size: ta,
                end: ja,
                visibility: -1
              };
            }
            return Dr;
          })(Oe, Nn, qe) : Rt === i.ViewMode.DualPageWithCover ? (function(Xn, fa, zt, Dr) {
            for (var gn = [], ta = 0, sa = 0, ja = ca, Kr = 0; Kr < Xn; Kr++) {
              var Ca = Kr === 0 ? {
                height: Dr === i.ScrollMode.Page ? Math.max(fa.height, zt[Kr].height) : zt[Kr].height,
                width: Dr === i.ScrollMode.Page ? Math.max(fa.width, zt[Kr].width) : zt[Kr].width
              } : {
                height: Dr === i.ScrollMode.Page ? Math.max(fa.height, zt[Kr].height) : zt[Kr].height,
                width: Math.max(fa.width / 2, zt[Kr].width)
              };
              Dr === i.ScrollMode.Page ? ja = Kr === 0 ? ca : {
                left: Kr % 2 == 0 ? Ca.width : 0,
                top: Math.floor((Kr - 1) / 2) * Ca.height + gn[0].end.top
              } : Kr === 0 ? (ja = ca, ta = zt[0].height, sa = 0) : Kr % 2 == 1 ? (ja = {
                left: 0,
                top: ta += sa
              }, sa = Kr === Xn - 1 ? zt[Kr].height : Math.max(zt[Kr].height, zt[Kr + 1].height)) : ja = {
                left: gn[Kr - 1].end.left,
                top: ta
              };
              var rs = {
                left: ja.left + Ca.width,
                top: ja.top + Ca.height
              };
              gn[Kr] = {
                index: Kr,
                start: ja,
                size: Ca,
                end: rs,
                visibility: -1
              };
            }
            return gn;
          })(Oe, Nn, qe, Xe) : Rt === i.ViewMode.DualPage ? (function(Xn, fa, zt, Dr) {
            for (var gn = [], ta = 0, sa = 0, ja = oa, Kr = 0; Kr < Xn; Kr++) {
              var Ca = {
                height: Dr === i.ScrollMode.Page ? Math.max(fa.height, zt[Kr].height) : zt[Kr].height,
                width: Math.max(fa.width / 2, zt[Kr].width)
              };
              Dr === i.ScrollMode.Page ? ja = {
                left: Kr % 2 == 0 ? 0 : Ca.width,
                top: Math.floor(Kr / 2) * Ca.height
              } : Kr % 2 == 0 ? (ja = {
                left: 0,
                top: ta += sa
              }, sa = Kr === Xn - 1 ? zt[Kr].height : Math.max(zt[Kr].height, zt[Kr + 1].height)) : ja = {
                left: gn[Kr - 1].end.left,
                top: ta
              };
              var rs = {
                left: ja.left + Ca.width,
                top: ja.top + Ca.height
              };
              gn[Kr] = {
                index: Kr,
                start: ja,
                size: Ca,
                end: rs,
                visibility: -1
              };
            }
            return gn;
          })(Oe, Nn, qe, Xe) : (function(Xn, fa, zt, Dr) {
            for (var gn = [], ta = 0, sa = {
              left: 0,
              top: 0
            }, ja = 0, Kr = Ta, Ca = 0; Ca < Xn; Ca++) {
              var rs = zt[Ca];
              if (Ca === 0) ta = rs.width, sa = {
                left: 0,
                top: 0
              }, ja = rs.height;
              else switch (Dr) {
                case i.ScrollMode.Wrapped:
                  (ta += rs.width) < fa.width ? (Kr = {
                    left: gn[Ca - 1].end.left,
                    top: sa.top
                  }, ja = Math.max(ja, rs.height)) : (ta = rs.width, sa = {
                    left: (Kr = {
                      left: sa.left,
                      top: sa.top + ja
                    }).left,
                    top: Kr.top
                  }, ja = rs.height);
                  break;
                case i.ScrollMode.Horizontal:
                case i.ScrollMode.Vertical:
                default:
                  Kr = gn[Ca - 1].end;
              }
              var is = {
                left: Kr.left + rs.width,
                top: Kr.top + rs.height
              };
              gn[Ca] = {
                index: Ca,
                start: Kr,
                size: rs,
                end: is,
                visibility: -1
              };
            }
            return gn;
          })(Oe, Nn, qe, Xe);
        }), [
          Xe,
          qe,
          Rt,
          Nn
        ]), En = sn[Oe - 1] ? {
          height: sn[Oe - 1].end.top,
          width: sn[Oe - 1].end.left
        } : Sa;
        Xr.current.measurements = sn;
        var Zt = m.useMemo((function() {
          var Xn = (function(Ca, rs, is, Sn) {
            var $s = 0;
            switch (Ca) {
              case pn.Horizontal:
                $s = Sn.left;
                break;
              case pn.Vertical:
              default:
                $s = Sn.top;
            }
            var Ps = rs.length - 1, ns = (function(Ws, oi, Hs, gi) {
              for (; Ws <= oi; ) {
                var Vs = (Ws + oi) / 2 | 0, Ai = gi(Vs);
                if (Ai < Hs) Ws = Vs + 1;
                else {
                  if (!(Ai > Hs)) return Vs;
                  oi = Vs - 1;
                }
              }
              return Ws > 0 ? Ws - 1 : 0;
            })(0, Ps, $s, (function(Ws) {
              switch (Ca) {
                case pn.Horizontal:
                  return rs[Ws].start.left;
                case pn.Both:
                case pn.Vertical:
                default:
                  return rs[Ws].start.top;
              }
            }));
            if (Ca === pn.Both) for (var Ts = rs[ns].start.top; ns - 1 >= 0 && rs[ns - 1].start.top === Ts && rs[ns - 1].start.left >= Sn.left; ) ns--;
            for (var ui = ns; ui <= Ps; ) {
              var Bs = {
                top: rs[ui].start.top - Sn.top,
                left: rs[ui].start.left - Sn.left
              }, Ns = {
                height: is.height - Bs.top,
                width: is.width - Bs.left
              };
              if (Ca === pn.Horizontal && Ns.width < 0 || Ca === pn.Vertical && Ns.height < 0 || Ca === pn.Both && (Ns.width < 0 || Ns.height < 0)) break;
              ui++;
            }
            return {
              start: ns,
              end: ui
            };
          })(un, sn, Nn, Fn), fa = Xn.start, zt = Xn.end, Dr = aa.slice(On(0, Oe, fa), On(0, Oe, zt)), gn = fa + Dr.reduce((function(Ca, rs, is, Sn) {
            return rs > Sn[Ca] ? is : Ca;
          }), 0), ta = gn = On(0, Oe - 1, gn), sa = Ye({
            endPage: zt,
            numPages: Oe,
            startPage: fa
          }), ja = sa.startPage, Kr = sa.endPage;
          switch (ja = Math.max(ja, 0), Kr = Math.min(Kr, Oe - 1), Rt) {
            case i.ViewMode.DualPageWithCover:
              gn > 0 && (ta = gn % 2 == 1 ? gn : gn - 1), ja = ja === 0 ? 0 : ja % 2 == 1 ? ja : ja - 1, Oe - (Kr = Kr % 2 == 1 ? Kr - 1 : Kr) <= 2 && (Kr = Oe - 1);
              break;
            case i.ViewMode.DualPage:
              ta = gn % 2 == 0 ? gn : gn - 1, ja = ja % 2 == 0 ? ja : ja - 1, Kr = Kr % 2 == 1 ? Kr : Kr - 1;
              break;
            case i.ViewMode.SinglePage:
            default:
              ta = gn;
          }
          return {
            startPage: ja,
            endPage: Kr,
            maxVisbilityIndex: ta
          };
        }), [
          sn,
          Nn,
          Fn,
          Rt,
          aa
        ]), dt = Zt.startPage, hr = Zt.endPage, on = Zt.maxVisbilityIndex, hn = m.useMemo((function() {
          for (var Xn = [], fa = function(Dr) {
            var gn = sn[Dr], ta = b(b({}, gn), {
              visibility: aa[Dr] !== void 0 ? aa[Dr] : -1,
              measureRef: function(sa) {
                sa && (sa.setAttribute(za, "".concat(Dr)), ga.observe(sa));
              }
            });
            Xn.push(ta);
          }, zt = dt; zt <= hr; zt++) fa(zt);
          return Xn;
        }), [
          dt,
          hr,
          aa,
          sn
        ]), cn = m.useCallback((function(Xn, fa) {
          var zt = Xr.current.measurements[On(0, Oe - 1, Xn)], Dr = qr.current === i.ScrollMode.Page ? Fa : fa;
          return zt ? Zn({
            left: Dr.left + zt.start.left,
            top: Dr.top + zt.start.top
          }, je) : Promise.resolve();
        }), [
          Zn,
          je
        ]), Kn = m.useCallback((function(Xn, fa) {
          var zt = Xr.current.measurements, Dr = zt[Xn].start, gn = zt.find((function(sa) {
            return sa.start.top - Dr.top > 1e-12;
          }));
          if (!gn) return Promise.resolve();
          var ta = gn.index;
          switch (Ur.current) {
            case i.ViewMode.DualPage:
              ta = ta % 2 == 0 ? ta : ta + 1;
              break;
            case i.ViewMode.DualPageWithCover:
              ta = ta % 2 == 1 ? ta : ta + 1;
          }
          return cn(ta, fa);
        }), []), xa = m.useCallback((function(Xn, fa) {
          for (var zt = Xr.current.measurements, Dr = zt[Xn].start, gn = Xn, ta = false, sa = Oe - 1; sa >= 0; sa--) if (Dr.top - zt[sa].start.top > 1e-12) {
            ta = true, gn = zt[sa].index;
            break;
          }
          if (!ta) return Promise.resolve();
          switch (Ur.current) {
            case i.ViewMode.DualPage:
              gn = gn % 2 == 0 ? gn : gn - 1;
              break;
            case i.ViewMode.DualPageWithCover:
              gn = gn % 2 == 0 ? gn - 1 : gn;
          }
          return gn === Xn && (gn = Xn - 1), cn(gn, fa);
        }), []), ba = m.useCallback((function(Xn, fa) {
          if (Ur.current === i.ViewMode.DualPageWithCover || Ur.current === i.ViewMode.DualPage) return Kn(Xn, fa);
          switch (qr.current) {
            case i.ScrollMode.Wrapped:
              return Kn(Xn, fa);
            case i.ScrollMode.Horizontal:
            case i.ScrollMode.Vertical:
            default:
              return cn(Xn + 1, fa);
          }
        }), []), Yr = m.useCallback((function(Xn, fa) {
          if (Ur.current === i.ViewMode.DualPageWithCover || Ur.current === i.ViewMode.DualPage) return xa(Xn, fa);
          switch (qr.current) {
            case i.ScrollMode.Wrapped:
              return xa(Xn, fa);
            case i.ScrollMode.Horizontal:
            case i.ScrollMode.Vertical:
            default:
              return cn(Xn - 1, fa);
          }
        }), []), Mn = m.useCallback((function() {
          return (function(Xn, fa) {
            switch (fa) {
              case i.ScrollMode.Horizontal:
                return {
                  position: "relative",
                  height: "100%",
                  width: "".concat(Xn.width, "px")
                };
              case i.ScrollMode.Vertical:
              default:
                return {
                  position: "relative",
                  height: "".concat(Xn.height, "px"),
                  width: "100%"
                };
            }
          })(En, qr.current);
        }), [
          En
        ]), Rn = m.useCallback((function(Xn) {
          return (function(fa, zt, Dr) {
            return Dr !== i.ScrollMode.Page ? {} : {
              height: "".concat(zt.height, "px"),
              width: "100%",
              position: "absolute",
              top: 0,
              transform: "translateY(".concat(fa.start.top, "px)")
            };
          })(Xn, Nn, qr.current);
        }), [
          Nn
        ]), Wn = m.useCallback((function(Xn) {
          return (function(fa, zt, Dr, gn, ta) {
            var sa, ja, Kr, Ca, rs, is, Sn, $s = zt ? "right" : "left", Ps = zt ? -1 : 1, ns = Dr.length, Ts = fa.start.left * Ps, ui = fa.size, Bs = ui.height, Ns = ui.width;
            if (gn === i.ViewMode.DualPageWithCover) {
              var Ws = ta === i.ScrollMode.Page ? 0 : fa.start.top;
              return fa.index === 0 || ns % 2 == 0 && fa.index === ns - 1 ? ((sa = {
                height: "".concat(Bs, "px"),
                minWidth: "".concat(Aa(Dr, gn), "px"),
                width: "100%"
              })[$s] = 0, sa.position = "absolute", sa.top = 0, sa.transform = "translate(".concat(Ts, "px, ").concat(Ws, "px)"), sa) : ((ja = {
                height: "".concat(Bs, "px"),
                width: "".concat(Ns, "px")
              })[$s] = 0, ja.position = "absolute", ja.top = 0, ja.transform = "translate(".concat(Ts, "px, ").concat(Ws, "px)"), ja);
            }
            if (gn === i.ViewMode.DualPage) return (Kr = {
              height: "".concat(Bs, "px"),
              width: "".concat(Ns, "px")
            })[$s] = 0, Kr.position = "absolute", Kr.top = 0, Kr.transform = "translate(".concat(Ts, "px, ").concat(ta === i.ScrollMode.Page ? 0 : fa.start.top, "px)"), Kr;
            switch (ta) {
              case i.ScrollMode.Horizontal:
                return (Ca = {
                  height: "100%",
                  width: "".concat(Ns, "px")
                })[$s] = 0, Ca.position = "absolute", Ca.top = 0, Ca.transform = "translateX(".concat(Ts, "px)"), Ca;
              case i.ScrollMode.Page:
                return (rs = {
                  height: "".concat(Bs, "px"),
                  width: "".concat(Ns, "px")
                })[$s] = 0, rs.position = "absolute", rs.top = 0, rs;
              case i.ScrollMode.Wrapped:
                return (is = {
                  height: "".concat(Bs, "px"),
                  width: "".concat(Ns, "px")
                })[$s] = 0, is.position = "absolute", is.top = 0, is.transform = "translate(".concat(Ts, "px, ").concat(fa.start.top, "px)"), is;
              case i.ScrollMode.Vertical:
              default:
                return (Sn = {
                  height: "".concat(Bs, "px"),
                  width: "100%"
                })[$s] = 0, Sn.position = "absolute", Sn.top = 0, Sn.transform = "translateY(".concat(fa.start.top, "px)"), Sn;
            }
          })(Xn, Ne, qe, Ur.current, qr.current);
        }), [
          Ne,
          qe
        ]), da = m.useCallback((function(Xn, fa) {
          var zt = Xr.current, Dr = zt.measurements, gn = zt.scrollOffset, ta = Dr[On(0, Oe - 1, fa)];
          if (ta) {
            var sa = qr.current === i.ScrollMode.Page ? {
              left: ta.start.left,
              top: ta.start.top
            } : {
              left: gn.left * Xn,
              top: gn.top * Xn
            };
            return Zn(sa, false);
          }
          return Promise.resolve();
        }), []);
        return m.useEffect((function() {
          return function() {
            ga.disconnect();
          };
        }), []), {
          boundingClientRect: Nn,
          isSmoothScrolling: ur,
          startPage: dt,
          endPage: hr,
          maxVisbilityIndex: on,
          virtualItems: hn,
          getContainerStyles: Mn,
          getItemContainerStyles: Rn,
          getItemStyles: Wn,
          scrollToItem: cn,
          scrollToNextItem: ba,
          scrollToPreviousItem: Yr,
          zoom: da
        };
      }, cs = function(he, je, Ne, Oe, He, Ye) {
        var qe = Ne;
        switch (true) {
          case (He === i.ViewMode.DualPageWithCover && Ye >= 3):
          case (He === i.ViewMode.DualPage && Ye >= 3):
            qe = 2 * Ne;
            break;
          default:
            qe = Ne;
        }
        switch (Oe) {
          case i.SpecialZoomLevel.ActualSize:
            return 1;
          case i.SpecialZoomLevel.PageFit:
            return Math.min((he.clientWidth - 17) / qe, (he.clientHeight - 16) / je);
          case i.SpecialZoomLevel.PageWidth:
            return (he.clientWidth - 17) / qe;
        }
      }, ks = function(he) {
        var je, Ne, Oe = he.getCurrentPage, He = (je = 50, Ne = m.useRef([]), m.useEffect((function() {
          return function() {
            Ne.current = [];
          };
        }), []), {
          push: function(nr) {
            var ur = Ne.current;
            ur.length + 1 > je && ur.shift(), ur.push(nr), Ne.current = ur;
          },
          map: function(nr) {
            return Ne.current.map((function(ur) {
              return nr(ur);
            }));
          },
          pop: function() {
            var nr = Ne.current;
            if (nr.length === 0) return null;
            var ur = nr.pop();
            return Ne.current = nr, ur;
          }
        }), Ye = (function(nr) {
          var ur = m.useRef([]);
          return m.useEffect((function() {
            return function() {
              ur.current = [];
            };
          }), []), {
            dequeue: function() {
              var Or = ur.current;
              if (Or.length === 0) return null;
              var Jt = Or.shift();
              return ur.current = Or, Jt || null;
            },
            enqueue: function(Or) {
              var Jt = ur.current;
              Jt.length + 1 > nr && Jt.pop(), ur.current = [
                Or
              ].concat(Jt);
            },
            map: function(Or) {
              return ur.current.map((function(Jt) {
                return Or(Jt);
              }));
            }
          };
        })(50), qe = function() {
          var nr = Ye.dequeue();
          return nr && He.push(nr), nr && nr.pageIndex === Oe() ? qe() : nr;
        }, Xe = function() {
          var nr = He.pop();
          return nr && Ye.enqueue(nr), nr && nr.pageIndex === Oe() ? Xe() : nr;
        }, Rt = m.useCallback((function(nr) {
          He.push(nr);
        }), []);
        return {
          getNextDestination: qe,
          getPreviousDestination: Xe,
          markVisitedDestination: Rt
        };
      }, ri = function(he) {
        var je = [];
        return he.map((function(Ne) {
          je = je.concat(Ne).concat((function(Oe) {
            var He = [];
            return Oe.items && Oe.items.length > 0 && (He = He.concat(ri(Oe.items))), He;
          })(Ne));
        })), je;
      }, zs = {
        capture: false,
        passive: true
      }, Ms = {
        height: 0,
        width: 0
      }, Ys = {
        height: 0,
        width: 0
      }, Ls = function(he) {
        var je = he.getCurrentPage, Ne = he.getCurrentScrollMode, Oe = he.jumpToPage, He = he.targetRef, Ye = m.useState(i.FullScreenMode.Normal), qe = Ye[0], Xe = Ye[1], Rt = (function() {
          var aa = m.useState(Ms), qn = aa[0], ga = aa[1], sn = ge((function() {
            ga({
              height: window.innerHeight,
              width: window.innerWidth
            });
          }), 100);
          return S((function() {
            return window.addEventListener("resize", sn, zs), function() {
              window.removeEventListener("resize", sn, zs);
            };
          }), []), qn;
        })(), nr = m.useState(Ys), ur = nr[0], Or = nr[1], Jt = m.useRef(Ys), qr = m.useRef(je()), Ur = m.useRef(Ys), un = m.useState(He.current), $r = un[0], Fn = un[1], Zn = m.useRef();
        S((function() {
          He.current !== $r && Fn(He.current);
        }), []), S((function() {
          if ($r) {
            var aa = new ResizeObserver((function(qn) {
              qn.forEach((function(ga) {
                var sn = ga.target.getBoundingClientRect(), En = sn.height, Zt = sn.width;
                Or({
                  height: En,
                  width: Zt
                });
              }));
            }));
            return aa.observe($r), function() {
              aa.unobserve($r), aa.disconnect();
            };
          }
        }), [
          $r
        ]);
        var Nn = m.useCallback((function(aa) {
          var qn = ue();
          return qn && qn !== aa ? (Xe(i.FullScreenMode.Normal), fe(qn)) : Promise.resolve();
        }), []), Xr = m.useCallback((function(aa) {
          aa && ce() && (Fn(aa), Nn(aa).then((function() {
            Zn.current = aa, Xe(i.FullScreenMode.Entering), (function(qn) {
              ne && qn[le.RequestFullScreen]();
            })(aa);
          })));
        }), []), Vn = m.useCallback((function() {
          ue() && (Xe(i.FullScreenMode.Exitting), fe(document));
        }), []), ha = m.useCallback((function() {
          $r && ue() !== $r && Xe(i.FullScreenMode.Exitting);
        }), [
          $r
        ]);
        return m.useEffect((function() {
          switch (qe) {
            case i.FullScreenMode.Entering:
              Zn.current && (Zn.current.style.backgroundColor = "var(--rpv-core__full-screen-target-background-color)"), qr.current = je(), Jt.current = {
                height: window.innerHeight,
                width: window.innerWidth
              };
              break;
            case i.FullScreenMode.Entered:
              Ne() === i.ScrollMode.Page ? Oe(qr.current).then((function() {
                Xe(i.FullScreenMode.EnteredCompletely);
              })) : Xe(i.FullScreenMode.EnteredCompletely);
              break;
            case i.FullScreenMode.Exitting:
              Zn.current && (Zn.current.style.backgroundColor = "", Zn.current = null), qr.current = je();
              break;
            case i.FullScreenMode.Exited:
              Xe(i.FullScreenMode.Normal), Ne() === i.ScrollMode.Page && Oe(qr.current);
          }
        }), [
          qe
        ]), m.useEffect((function() {
          if (qe !== i.FullScreenMode.Normal) return qe === i.FullScreenMode.Entering && Rt.height === ur.height && Rt.width === ur.width && Rt.height > 0 && Rt.width > 0 && (Ur.current.height === 0 || Rt.height == Ur.current.height) ? (Ur.current = {
            height: window.innerHeight,
            width: window.innerWidth
          }, void Xe(i.FullScreenMode.Entered)) : void (qe === i.FullScreenMode.Exitting && Jt.current.height === Rt.height && Jt.current.width === Rt.width && Rt.height > 0 && Rt.width > 0 && Xe(i.FullScreenMode.Exited));
        }), [
          qe,
          Rt,
          ur
        ]), m.useEffect((function() {
          var aa;
          return aa = ha, ne && document.addEventListener(le.FullScreenChange, aa), function() {
            (function(qn) {
              ne && document.removeEventListener(le.FullScreenChange, qn);
            })(ha);
          };
        }), [
          $r
        ]), {
          enterFullScreenMode: Xr,
          exitFullScreenMode: Vn,
          fullScreenMode: qe
        };
      }, Xa = {
        buildPageStyles: function() {
          return {};
        },
        transformSize: function(he) {
          return he.size;
        }
      }, gs = {
        left: 0,
        top: 0
      }, Dn = function(he) {
        var je = he.currentFile, Ne = he.defaultScale, Oe = he.doc, He = he.enableSmoothScroll, Ye = he.initialPage, qe = he.initialRotation, Xe = he.initialScale, Rt = he.pageLayout, nr = he.pageSizes, ur = he.plugins, Or = he.renderPage, Jt = he.scrollMode, qr = he.setRenderRange, Ur = he.viewMode, un = he.viewerState, $r = he.onDocumentLoad, Fn = he.onOpenFile, Zn = he.onPageChange, Nn = he.onRotate, Xr = he.onRotatePage, Vn = he.onZoom, ha = Oe.numPages, aa = Oe.loadingTask.docId, qn = m.useContext(be).l10n, ga = m.useContext(j), sn = ga.direction === i.TextDirection.RightToLeft, En = m.useRef(), Zt = m.useRef(), dt = m.useState(Ye), hr = dt[0], on = dt[1], hn = m.useRef(null), cn = ks({
          getCurrentPage: function() {
            return ns.current.pageIndex;
          }
        }), Kn = m.useState(qe), xa = Kn[0], ba = Kn[1], Yr = se(xa), Mn = m.useState(false), Rn = Mn[0], Wn = Mn[1], da = m.useState(/* @__PURE__ */ new Map()), Xn = da[0], fa = da[1], zt = m.useState(Jt), Dr = zt[0], gn = zt[1], ta = se(Dr), sa = m.useState(Ur), ja = sa[0], Kr = sa[1], Ca = se(ja), rs = (function(fs) {
          var ni = me(), Si = m.useState([]), ki = Si[0], Ii = Si[1];
          return m.useEffect((function() {
            fs.getOutline().then((function($i) {
              if (ni.current && $i !== null) {
                var ho = ri($i);
                Ii(ho);
              }
            }));
          }), []), ki;
        })(Oe), is = m.useState(Xe), Sn = is[0], $s = is[1], Ps = se(Sn), ns = m.useRef(un), Ts = m.useRef(typeof Ne == "string" ? Ne : null), ui = m.useRef(-1), Bs = m.useRef(-1), Ns = m.useRef(Ye), Ws = Ls({
          getCurrentPage: function() {
            return ns.current.pageIndex;
          },
          getCurrentScrollMode: function() {
            return ns.current.scrollMode;
          },
          jumpToPage: function(fs) {
            return Ao(fs);
          },
          targetRef: Zt
        }), oi = m.useState(-1), Hs = oi[0], gi = oi[1], Vs = m.useState(0), Ai = Vs[0], Oi = Vs[1], fi = xe({
          doc: Oe
        });
        m.useEffect((function() {
          return function() {
            mn.clear(), Rr.clear();
          };
        }), [
          aa
        ]);
        var Hi = m.useMemo((function() {
          return Object.assign({}, Xa, Rt);
        }), []), Io = m.useMemo((function() {
          return Array(ha).fill(0).map((function(fs, ni) {
            var Si = [
              nr[ni].pageHeight,
              nr[ni].pageWidth
            ], ki = Math.abs(xa) % 180 == 0 ? {
              height: Si[0],
              width: Si[1]
            } : {
              height: Si[1],
              width: Si[0]
            }, Ii = {
              height: ki.height * Sn,
              width: ki.width * Sn
            };
            return Hi.transformSize({
              numPages: ha,
              pageIndex: ni,
              size: Ii
            });
          }));
        }), [
          xa,
          Sn
        ]), Os = qa({
          enableSmoothScroll: He,
          isRtl: sn,
          numberOfItems: ha,
          parentRef: Zt,
          scrollMode: Dr,
          setRenderRange: qr,
          sizes: Io,
          viewMode: ja
        }), mo = ge((function() {
          !Ts.current || ns.current.fullScreenMode !== i.FullScreenMode.Normal || Ye > 0 && Ns.current === Ye || Yi(Ts.current);
        }), 200);
        (function(fs) {
          var ni = fs.targetRef, Si = fs.onResize;
          S((function() {
            var ki = new ResizeObserver((function($i) {
              $i.forEach((function(ho) {
                Si(ho.target);
              }));
            })), Ii = ni.current;
            if (Ii) return ki.observe(Ii), function() {
              ki.unobserve(Ii);
            };
          }), []);
        })({
          targetRef: Zt,
          onResize: mo
        });
        var Qn = function(fs) {
          var ni = fs;
          ur.forEach((function(Si) {
            Si.onViewerStateChange && (ni = Si.onViewerStateChange(ni));
          })), ns.current = ni;
        }, ra = function() {
          return Zt.current;
        }, Na = function() {
          return ns.current;
        }, ls = m.useCallback((function(fs) {
          cn.markVisitedDestination(fs);
        }), []), as = m.useCallback((function(fs) {
          var ni = fs.pageIndex, Si = fs.bottomOffset, ki = fs.leftOffset, Ii = fs.scaleTo, $i = Zt.current, ho = ns.current;
          return $i && ho ? new Promise((function(Uo, Ul) {
            Pr(Oe, ni).then((function($l) {
              var hl = $l.getViewport({
                scale: 1
              }), Gl = 0, ql = (typeof Si == "function" ? Si(hl.width, hl.height) : Si) || 0, zl = (typeof ki == "function" ? ki(hl.width, hl.height) : ki) || 0, xl = ho.scale;
              switch (Ii) {
                case i.SpecialZoomLevel.PageFit:
                  Gl = 0, zl = 0, Yi(i.SpecialZoomLevel.PageFit);
                  break;
                case i.SpecialZoomLevel.PageWidth:
                  xl = cs($i, nr[ni].pageHeight, nr[ni].pageWidth, i.SpecialZoomLevel.PageWidth, Ur, ha), Gl = (hl.height - ql) * xl, zl *= xl, Yi(xl);
                  break;
                default:
                  Gl = (hl.height - ql) * xl, zl *= xl;
              }
              switch (ho.scrollMode) {
                case i.ScrollMode.Horizontal:
                  Os.scrollToItem(ni, {
                    left: zl,
                    top: 0
                  }).then((function() {
                    Uo();
                  }));
                  break;
                case i.ScrollMode.Vertical:
                default:
                  Os.scrollToItem(ni, {
                    left: 0,
                    top: Gl
                  }).then((function() {
                    Uo();
                  }));
              }
            }));
          })) : Promise.resolve();
        }), []), Qs = m.useCallback((function(fs) {
          return cn.markVisitedDestination(fs), as(fs);
        }), []), uo = m.useCallback((function() {
          var fs = cn.getNextDestination();
          return fs ? as(fs) : Promise.resolve();
        }), []), hi = m.useCallback((function() {
          var fs = cn.getPreviousDestination();
          return fs ? as(fs) : Promise.resolve();
        }), []), Vi = m.useCallback((function() {
          return Os.scrollToNextItem(ns.current.pageIndex, gs);
        }), []), Ao = m.useCallback((function(fs) {
          return 0 <= fs && fs < ha ? Os.scrollToItem(fs, gs) : Promise.resolve();
        }), []), Ks = m.useCallback((function() {
          return Os.scrollToPreviousItem(ns.current.pageIndex, gs);
        }), []), Qi = m.useCallback((function(fs) {
          var ni, Si;
          (ni = fs.name, Si = ni.split(/\./).pop(), Si ? Si.toLowerCase() : "").toLowerCase() === "pdf" && new Promise((function(ki) {
            var Ii = new FileReader();
            Ii.readAsArrayBuffer(fs), Ii.onload = function() {
              var $i = new Uint8Array(Ii.result);
              ki($i);
            };
          })).then((function(ki) {
            Fn(fs.name, ki);
          }));
        }), [
          Fn
        ]), eo = m.useCallback((function(fs) {
          var ni = fs === i.RotateDirection.Backward ? -90 : 90, Si = ns.current.rotation, ki = Si === 360 || Si === -360 ? ni : Si + ni;
          fi.markNotRendered(), ba(ki), Qn(b(b({}, ns.current), {
            rotation: ki
          })), Nn({
            direction: fs,
            doc: Oe,
            rotation: ki
          });
        }), []), Ho = m.useCallback((function(fs, ni) {
          var Si = ni === i.RotateDirection.Backward ? -90 : 90, ki = ns.current.pagesRotation, Ii = (ki.has(fs) ? ki.get(fs) : qe) + Si, $i = ki.set(fs, Ii);
          fa($i), Wn((function(ho) {
            return !ho;
          })), Qn(b(b({}, ns.current), {
            pagesRotation: $i,
            rotatedPage: fs
          })), Xr({
            direction: ni,
            doc: Oe,
            pageIndex: fs,
            rotation: Ii
          }), fi.markRendering(fs), gi(fs);
        }), []), vo = m.useCallback((function(fs) {
          Qn(b(b({}, ns.current), {
            scrollMode: fs
          })), gn(fs);
        }), []), qi = m.useCallback((function(fs) {
          Qn(b(b({}, ns.current), {
            viewMode: fs
          })), Kr(fs);
        }), []), Yi = m.useCallback((function(fs) {
          var ni = Zt.current, Si = ns.current.pageIndex;
          if (!(Si < 0 || Si >= ha)) {
            var ki = nr[Si].pageHeight, Ii = nr[Si].pageWidth, $i = ni ? typeof fs == "string" ? cs(ni, ki, Ii, fs, ns.current.viewMode, ha) : fs : 1;
            Ts.current = typeof fs == "string" ? fs : null, $i !== ns.current.scale && (Oi((function(ho) {
              return ho + 1;
            })), fi.markNotRendered(), $s($i), Vn({
              doc: Oe,
              scale: $i
            }), Qn(b(b({}, ns.current), {
              scale: $i
            })));
          }
        }), []), si = m.useCallback((function(fs) {
          Ws.enterFullScreenMode(fs);
        }), []), Eo = m.useCallback((function() {
          Ws.exitFullScreenMode();
        }), []);
        m.useEffect((function() {
          Qn(b(b({}, ns.current), {
            fullScreenMode: Ws.fullScreenMode
          }));
        }), [
          Ws.fullScreenMode
        ]), m.useEffect((function() {
          var fs = {
            enterFullScreenMode: si,
            exitFullScreenMode: Eo,
            getPagesContainer: ra,
            getViewerState: Na,
            jumpToDestination: Qs,
            jumpToNextDestination: uo,
            jumpToPreviousDestination: hi,
            jumpToNextPage: Vi,
            jumpToPreviousPage: Ks,
            jumpToPage: Ao,
            openFile: Qi,
            rotate: eo,
            rotatePage: Ho,
            setViewerState: Qn,
            switchScrollMode: vo,
            switchViewMode: qi,
            zoom: Yi
          };
          return ur.forEach((function(ni) {
            ni.install && ni.install(fs);
          })), function() {
            ur.forEach((function(ni) {
              ni.uninstall && ni.uninstall(fs);
            }));
          };
        }), [
          aa
        ]), m.useEffect((function() {
          $r({
            doc: Oe,
            file: je
          }), ur.forEach((function(fs) {
            fs.onDocumentLoad && fs.onDocumentLoad({
              doc: Oe,
              file: je
            });
          }));
        }), [
          aa
        ]);
        var Ui, Wo, Fo, il = Os.boundingClientRect;
        Ui = function() {
          Ye && Ao(Ye);
        }, Wo = il.height > 0 && il.width > 0, Fo = m.useRef(false), S((function() {
          Wo && !Fo.current && (Fo.current = true, Ui());
        }), [
          Ui,
          Wo
        ]), S((function() {
          var fs = ns.current.pageIndex;
          fs > -1 && ta !== Dr && Os.scrollToItem(fs, gs).then((function() {
            Ws.fullScreenMode === i.FullScreenMode.EnteredCompletely && (He || fi.markNotRendered(), ui.current = -1);
          }));
        }), [
          Dr
        ]), S((function() {
          var fs = ns.current.pageIndex;
          fs > -1 && Yr !== xa && Os.scrollToItem(fs, gs);
        }), [
          xa
        ]), S((function() {
          Ps != 0 && Ps != ns.current.scale && Os.zoom(ns.current.scale / Ps, ns.current.pageIndex).then((function() {
            Ws.fullScreenMode === i.FullScreenMode.EnteredCompletely && (Bs.current = -1);
          }));
        }), [
          Sn
        ]), S((function() {
          if (Ca !== ns.current.viewMode) {
            var fs = Os.startPage, ni = Os.endPage, Si = Os.virtualItems;
            fi.markNotRendered(), fi.setRange(fs, ni);
            for (var ki = function($i) {
              var ho = Si.find((function(Uo) {
                return Uo.index === $i;
              }));
              ho && fi.setVisibility($i, ho.visibility);
            }, Ii = fs; Ii <= ni; Ii++) ki(Ii);
            sl();
          }
        }), [
          ja
        ]), S((function() {
          var fs = ns.current.pageIndex;
          fs > -1 && Ca !== ja && Os.scrollToItem(fs, gs);
        }), [
          ja
        ]), S((function() {
          var fs = ns.current.pageIndex;
          fs > 0 && fs === Ye && Ns.current === Ye && Ts.current && (Ns.current = -1, Yi(Ts.current));
        }), [
          hr
        ]), m.useEffect((function() {
          Os.isSmoothScrolling || hn.current !== null && hn.current === hr || (hn.current = hr, Zn({
            currentPage: hr,
            doc: Oe
          }));
        }), [
          hr,
          Os.isSmoothScrolling
        ]), m.useEffect((function() {
          Ws.fullScreenMode === i.FullScreenMode.Entering && ns.current.scrollMode === i.ScrollMode.Page && (ui.current = ns.current.pageIndex), Ws.fullScreenMode === i.FullScreenMode.EnteredCompletely && ns.current.scrollMode === i.ScrollMode.Page && He && (ui.current = -1), Ws.fullScreenMode === i.FullScreenMode.EnteredCompletely && Ts.current && (Bs.current = ns.current.pageIndex, Yi(Ts.current));
        }), [
          Ws.fullScreenMode
        ]), m.useEffect((function() {
          if (Ws.fullScreenMode !== i.FullScreenMode.Entering && Ws.fullScreenMode !== i.FullScreenMode.Exitting && !Os.isSmoothScrolling) {
            var fs = Os.startPage, ni = Os.endPage, Si = Os.maxVisbilityIndex, ki = Os.virtualItems, Ii = Si, $i = Ws.fullScreenMode === i.FullScreenMode.Entered || Ws.fullScreenMode === i.FullScreenMode.EnteredCompletely;
            if (!($i && Ii !== ui.current && ui.current > -1 || $i && Ii !== Bs.current && Bs.current > -1)) {
              on(Ii), Qn(b(b({}, ns.current), {
                pageIndex: Ii
              })), fi.setRange(fs, ni);
              for (var ho = function(Ul) {
                var $l = ki.find((function(hl) {
                  return hl.index === Ul;
                }));
                $l && fi.setVisibility(Ul, $l.visibility);
              }, Uo = fs; Uo <= ni; Uo++) ho(Uo);
              sl();
            }
          }
        }), [
          Os.startPage,
          Os.endPage,
          Os.isSmoothScrolling,
          Os.maxVisbilityIndex,
          Ws.fullScreenMode,
          Rn,
          xa,
          Sn
        ]);
        var Cl = m.useCallback((function(fs) {
          fi.markRendered(fs), sl();
        }), [
          Ai
        ]), sl = function() {
          var fs = fi.getHighestPriorityPage();
          fs > -1 && fi.isInRange(fs) && (fi.markRendering(fs), gi(fs));
        }, bc = function(fs) {
          var ni = hr - 1, Si = hr + 1;
          switch (fs) {
            case "FirstPage":
              Ao(0);
              break;
            case "LastPage":
              Ao(ha - 1);
              break;
            case "NextPage":
              Si < ha && Ao(Si);
              break;
            case "PrevPage":
              ni >= 0 && Ao(ni);
          }
        }, kl = m.useCallback((function() {
          var fs = Os.virtualItems, ni = [];
          switch (ja) {
            case i.ViewMode.DualPage:
              ni = lr(fs, 2);
              break;
            case i.ViewMode.DualPageWithCover:
              fs.length && (ni = fs[0].index === 0 ? [
                [
                  fs[0]
                ]
              ].concat(lr(fs.slice(1), 2)) : lr(fs, 2));
              break;
            case i.ViewMode.SinglePage:
            default:
              ni = lr(fs, 1);
          }
          var Si = qn && qn.core ? qn.core.pageLabel : "Page {{pageIndex}}", ki = {
            attrs: {
              className: "rpv-core__inner-container",
              "data-testid": "core__inner-container",
              ref: En,
              style: {
                height: "100%"
              }
            },
            children: m.createElement(m.Fragment, null),
            subSlot: {
              attrs: {
                "data-testid": "core__inner-pages",
                className: w({
                  "rpv-core__inner-pages": true,
                  "rpv-core__inner-pages--horizontal": Dr === i.ScrollMode.Horizontal,
                  "rpv-core__inner-pages--rtl": sn,
                  "rpv-core__inner-pages--single": Dr === i.ScrollMode.Page,
                  "rpv-core__inner-pages--vertical": Dr === i.ScrollMode.Vertical,
                  "rpv-core__inner-pages--wrapped": Dr === i.ScrollMode.Wrapped
                }),
                ref: Zt,
                style: {
                  height: "100%",
                  position: "relative"
                }
              },
              children: m.createElement("div", {
                "data-testid": "core__inner-current-page-".concat(hr),
                style: Object.assign({
                  "--scale-factor": Sn
                }, Os.getContainerStyles())
              }, ni.map((function(Ii) {
                return m.createElement("div", {
                  className: w({
                    "rpv-core__inner-page-container": true,
                    "rpv-core__inner-page-container--single": Dr === i.ScrollMode.Page
                  }),
                  style: Os.getItemContainerStyles(Ii[0]),
                  key: "".concat(Ii[0].index, "-").concat(ja)
                }, Ii.map((function($i) {
                  var ho = ja === i.ViewMode.DualPageWithCover && ($i.index === 0 || ha % 2 == 0 && $i.index === ha - 1);
                  return m.createElement("div", {
                    "aria-label": Si.replace("{{pageIndex}}", "".concat($i.index + 1)),
                    className: w({
                      "rpv-core__inner-page": true,
                      "rpv-core__inner-page--dual-even": ja === i.ViewMode.DualPage && $i.index % 2 == 0,
                      "rpv-core__inner-page--dual-odd": ja === i.ViewMode.DualPage && $i.index % 2 == 1,
                      "rpv-core__inner-page--dual-cover": ho,
                      "rpv-core__inner-page--dual-cover-even": ja === i.ViewMode.DualPageWithCover && !ho && $i.index % 2 == 0,
                      "rpv-core__inner-page--dual-cover-odd": ja === i.ViewMode.DualPageWithCover && !ho && $i.index % 2 == 1,
                      "rpv-core__inner-page--single": ja === i.ViewMode.SinglePage && Dr === i.ScrollMode.Page
                    }),
                    role: "region",
                    key: "".concat($i.index, "-").concat(ja),
                    style: Object.assign({}, Os.getItemStyles($i), Hi.buildPageStyles({
                      numPages: ha,
                      pageIndex: $i.index,
                      scrollMode: Dr,
                      viewMode: ja
                    }))
                  }, m.createElement(Ba, {
                    doc: Oe,
                    measureRef: $i.measureRef,
                    outlines: rs,
                    pageIndex: $i.index,
                    pageRotation: Xn.has($i.index) ? Xn.get($i.index) : 0,
                    pageSize: nr[$i.index],
                    plugins: ur,
                    renderPage: Or,
                    renderQueueKey: Ai,
                    rotation: xa,
                    scale: Sn,
                    shouldRender: Hs === $i.index,
                    viewMode: ja,
                    onExecuteNamedAction: bc,
                    onJumpFromLinkAnnotation: ls,
                    onJumpToDest: Qs,
                    onRenderCompleted: Cl,
                    onRotatePage: Ho
                  }));
                })));
              })))
            }
          };
          return ur.forEach((function(Ii) {
            Ii.renderViewer && (ki = Ii.renderViewer({
              containerRef: En,
              doc: Oe,
              pagesContainerRef: Zt,
              pagesRotation: Xn,
              pageSizes: nr,
              rotation: xa,
              slot: ki,
              themeContext: ga,
              jumpToPage: Ao,
              openFile: Qi,
              rotate: eo,
              rotatePage: Ho,
              switchScrollMode: vo,
              switchViewMode: qi,
              zoom: Yi
            }));
          })), ki;
        }), [
          ur,
          Os
        ]), ml = m.useCallback((function(fs) {
          return m.createElement("div", b({}, fs.attrs, {
            style: fs.attrs && fs.attrs.style ? fs.attrs.style : {}
          }), fs.children, fs.subSlot && ml(fs.subSlot));
        }), []);
        return ml(kl());
      }, Ue = [
        0.1,
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1,
        1.1,
        1.3,
        1.5,
        1.7,
        1.9,
        2.1,
        2.4,
        2.7,
        3,
        3.3,
        3.7,
        4.1,
        4.6,
        5.1,
        5.7,
        6.3,
        7,
        7.7,
        8.5,
        9.4,
        10
      ], ct = function(he) {
        var je = he.defaultScale, Ne = he.doc, Oe = he.render, He = he.scrollMode, Ye = he.viewMode, qe = m.useRef(), Xe = m.useState({
          pageSizes: [],
          scale: 0
        }), Rt = Xe[0], nr = Xe[1];
        return m.useLayoutEffect((function() {
          var ur = Array(Ne.numPages).fill(0).map((function(Or, Jt) {
            return new Promise((function(qr, Ur) {
              Pr(Ne, Jt).then((function(un) {
                var $r = un.getViewport({
                  scale: 1
                });
                qr({
                  pageHeight: $r.height,
                  pageWidth: $r.width,
                  rotation: $r.rotation
                });
              }));
            }));
          }));
          Promise.all(ur).then((function(Or) {
            var Jt = qe.current;
            if (Jt && Or.length !== 0) {
              var qr = Or[0].pageWidth, Ur = Or[0].pageHeight, un = Jt.parentElement, $r = (un.clientWidth - 45) / qr, Fn = (un.clientHeight - 45) / Ur, Zn = $r;
              switch (He) {
                case i.ScrollMode.Horizontal:
                  Zn = Math.min($r, Fn);
                  break;
                case i.ScrollMode.Vertical:
                default:
                  Zn = $r;
              }
              var Nn, Xr, Vn = je ? typeof je == "string" ? cs(un, Ur, qr, je, Ye, Ne.numPages) : je : (Nn = Zn, (Xr = Ue.findIndex((function(ha) {
                return ha >= Nn;
              }))) === -1 || Xr === 0 ? Nn : Ue[Xr - 1]);
              nr({
                pageSizes: Or,
                scale: Vn
              });
            }
          }));
        }), [
          Ne.loadingTask.docId
        ]), Rt.pageSizes.length === 0 || Rt.scale === 0 ? m.createElement("div", {
          className: "rpv-core__page-size-calculator",
          "data-testid": "core__page-size-calculating",
          ref: qe
        }, m.createElement(T, null)) : Oe(Rt.pageSizes, Rt.scale);
      }, ft = function() {
      }, Be = (function(he) {
        function je(Ne, Oe) {
          var He = he.call(this) || this;
          return He.verifyPassword = Ne, He.passwordStatus = Oe, He;
        }
        return v(je, he), je;
      })(ft), ze = function(he) {
        var je = he.passwordStatus, Ne = he.renderProtectedView, Oe = he.verifyPassword, He = he.onDocumentAskPassword, Ye = m.useContext(be).l10n, qe = m.useState(""), Xe = qe[0], Rt = qe[1], nr = m.useContext(j).direction === i.TextDirection.RightToLeft, ur = function() {
          return Oe(Xe);
        };
        return m.useEffect((function() {
          He && He({
            verifyPassword: Oe
          });
        }), []), Ne ? Ne({
          passwordStatus: je,
          verifyPassword: Oe
        }) : m.createElement("div", {
          className: "rpv-core__asking-password-wrapper"
        }, m.createElement("div", {
          className: w({
            "rpv-core__asking-password": true,
            "rpv-core__asking-password--rtl": nr
          })
        }, m.createElement("div", {
          className: "rpv-core__asking-password-message"
        }, je === i.PasswordStatus.RequiredPassword && Ye.core.askingPassword.requirePasswordToOpen, je === i.PasswordStatus.WrongPassword && Ye.core.wrongPassword.tryAgain), m.createElement("div", {
          className: "rpv-core__asking-password-body"
        }, m.createElement("div", {
          className: w({
            "rpv-core__asking-password-input": true,
            "rpv-core__asking-password-input--ltr": !nr,
            "rpv-core__asking-password-input--rtl": nr
          })
        }, m.createElement(D, {
          testId: "core__asking-password-input",
          type: "password",
          value: Xe,
          onChange: Rt,
          onKeyDown: function(Or) {
            Or.key === "Enter" && ur();
          }
        })), m.createElement(M, {
          onClick: ur
        }, Ye.core.askingPassword.submit))));
      }, ot = (function(he) {
        function je(Ne) {
          var Oe = he.call(this) || this;
          return Oe.doc = Ne, Oe;
        }
        return v(je, he), je;
      })(ft), Ut = (function(he) {
        function je(Ne) {
          var Oe = he.call(this) || this;
          return Oe.error = Ne, Oe;
        }
        return v(je, he), je;
      })(ft), fr = (function(he) {
        function je(Ne) {
          var Oe = he.call(this) || this;
          return Oe.percentages = Ne, Oe;
        }
        return v(je, he), je;
      })(ft), Fr = function(he) {
        var je = he.characterMap, Ne = he.file, Oe = he.httpHeaders, He = he.render, Ye = he.renderError, qe = he.renderLoader, Xe = he.renderProtectedView, Rt = he.transformGetDocumentParams, nr = he.withCredentials, ur = he.onDocumentAskPassword, Or = m.useContext(j).direction === i.TextDirection.RightToLeft, Jt = m.useState(new fr(0)), qr = Jt[0], Ur = Jt[1], un = m.useRef(""), $r = me();
        return m.useEffect((function() {
          un.current = "", Ur(new fr(0));
          var Fn = new h.PDFWorker({
            name: "PDFWorker_".concat(Date.now())
          }), Zn = Object.assign({
            httpHeaders: Oe,
            withCredentials: nr,
            worker: Fn
          }, typeof Ne == "string" ? {
            url: Ne
          } : {
            data: Ne
          }, je ? {
            cMapUrl: je.url,
            cMapPacked: je.isCompressed
          } : {}), Nn = Rt ? Rt(Zn) : Zn, Xr = h.getDocument(Nn);
          return Xr.onPassword = function(Vn, ha) {
            switch (ha) {
              case h.PasswordResponses.NEED_PASSWORD:
                $r.current && Ur(new Be(Vn, i.PasswordStatus.RequiredPassword));
                break;
              case h.PasswordResponses.INCORRECT_PASSWORD:
                $r.current && Ur(new Be(Vn, i.PasswordStatus.WrongPassword));
            }
          }, Xr.onProgress = function(Vn) {
            var ha = Vn.total > 0 ? Math.min(100, 100 * Vn.loaded / Vn.total) : 100;
            $r.current && un.current === "" && Ur(new fr(ha));
          }, Xr.promise.then((function(Vn) {
            un.current = Vn.loadingTask.docId, $r.current && Ur(new ot(Vn));
          }), (function(Vn) {
            return $r.current && !Fn.destroyed && Ur(new Ut({
              message: Vn.message || "Cannot load document",
              name: Vn.name
            }));
          })), function() {
            Xr.destroy(), Fn.destroy();
          };
        }), [
          Ne
        ]), qr instanceof Be ? m.createElement(ze, {
          passwordStatus: qr.passwordStatus,
          renderProtectedView: Xe,
          verifyPassword: qr.verifyPassword,
          onDocumentAskPassword: ur
        }) : qr instanceof ot ? He(qr.doc) : qr instanceof Ut ? Ye ? Ye(qr.error) : m.createElement("div", {
          className: w({
            "rpv-core__doc-error": true,
            "rpv-core__doc-error--rtl": Or
          })
        }, m.createElement("div", {
          className: "rpv-core__doc-error-text"
        }, qr.error.message)) : m.createElement("div", {
          "data-testid": "core__doc-loading",
          className: w({
            "rpv-core__doc-loading": true,
            "rpv-core__doc-loading--rtl": Or
          })
        }, qe ? qe(qr.percentages) : m.createElement(T, null));
      }, jn = function(he, je) {
        var Ne = m.useMemo((function() {
          return he === "auto" ? typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : he;
        }), []), Oe = m.useState(Ne), He = Oe[0], Ye = Oe[1], qe = se(He);
        return m.useEffect((function() {
          if (he === "auto") {
            var Xe = window.matchMedia("(prefers-color-scheme: dark)"), Rt = function(nr) {
              Ye(nr.matches ? "dark" : "light");
            };
            return Xe.addEventListener("change", Rt), function() {
              return Xe.removeEventListener("change", Rt);
            };
          }
        }), []), m.useEffect((function() {
          He !== qe && je && je(He);
        }), [
          He
        ]), m.useEffect((function() {
          he !== He && Ye(he);
        }), [
          he
        ]), {
          currentTheme: He,
          setCurrentTheme: Ye
        };
      }, ke = function(he) {
        return {
          startPage: he.startPage - 3,
          endPage: he.endPage + 3
        };
      };
      i.Button = function(he) {
        var je = he.children, Ne = he.testId, Oe = he.onClick, He = m.useContext(j).direction === i.TextDirection.RightToLeft, Ye = Ne ? {
          "data-testid": Ne
        } : {};
        return m.createElement("button", b({
          className: w({
            "rpv-core__button": true,
            "rpv-core__button--rtl": He
          }),
          type: "button",
          onClick: Oe
        }, Ye), je);
      }, i.Icon = _, i.LazyRender = function(he) {
        var je = he.attrs, Ne = he.children, Oe = he.testId, He = m.useState(false), Ye = He[0], qe = He[1], Xe = Oe ? b(b({}, je), {
          "data-testid": Oe
        }) : je, Rt = C({
          once: true,
          onVisibilityChanged: function(nr) {
            nr.isVisible && qe(true);
          }
        });
        return m.createElement("div", b({
          ref: Rt
        }, Xe), Ye && Ne);
      }, i.LocalizationContext = be, i.Menu = function(he) {
        var je = he.children, Ne = m.useRef(), Oe = m.useRef([]), He = m.useContext(j).direction === i.TextDirection.RightToLeft, Ye = function(Xe) {
          if (Ne.current) switch (Xe.key) {
            case "Tab":
              Xe.preventDefault();
              break;
            case "ArrowDown":
              Xe.preventDefault(), qe((function(Rt, nr) {
                return nr + 1;
              }));
              break;
            case "ArrowUp":
              Xe.preventDefault(), qe((function(Rt, nr) {
                return nr - 1;
              }));
              break;
            case "End":
              Xe.preventDefault(), qe((function(Rt, nr) {
                return Rt.length - 1;
              }));
              break;
            case "Home":
              Xe.preventDefault(), qe((function(Rt, nr) {
                return 0;
              }));
          }
        }, qe = function(Xe) {
          if (Ne.current) {
            var Rt = Oe.current, nr = Rt.findIndex((function(Or) {
              return Or.getAttribute("tabindex") === "0";
            })), ur = Math.min(Rt.length - 1, Math.max(0, Xe(Rt, nr)));
            nr >= 0 && nr <= Rt.length - 1 && Rt[nr].setAttribute("tabindex", "-1"), Rt[ur].setAttribute("tabindex", "0"), Rt[ur].focus();
          }
        };
        return S((function() {
          var Xe = Ne.current;
          if (Xe) {
            var Rt = (function(nr) {
              var ur = [];
              return nr.querySelectorAll('.rpv-core__menu-item[role="menuitem"]').forEach((function(Or) {
                if (Or instanceof HTMLElement) {
                  var Jt = Or.parentElement;
                  (Jt === nr || window.getComputedStyle(Jt).display !== "none") && ur.push(Or);
                }
              })), ur;
            })(Xe);
            Oe.current = Rt;
          }
        }), []), S((function() {
          return document.addEventListener("keydown", Ye), function() {
            document.removeEventListener("keydown", Ye);
          };
        }), []), m.createElement("div", {
          ref: Ne,
          "aria-orientation": "vertical",
          className: w({
            "rpv-core__menu": true,
            "rpv-core__menu--rtl": He
          }),
          role: "menu",
          tabIndex: 0
        }, je);
      }, i.MenuDivider = function() {
        return m.createElement("div", {
          "aria-orientation": "horizontal",
          className: "rpv-core__menu-divider",
          role: "separator"
        });
      }, i.MenuItem = function(he) {
        var je = he.checked, Ne = je !== void 0 && je, Oe = he.children, He = he.icon, Ye = He === void 0 ? null : He, qe = he.isDisabled, Xe = qe !== void 0 && qe, Rt = he.testId, nr = he.onClick, ur = m.useContext(j).direction === i.TextDirection.RightToLeft, Or = Rt ? {
          "data-testid": Rt
        } : {};
        return m.createElement("button", b({
          className: w({
            "rpv-core__menu-item": true,
            "rpv-core__menu-item--disabled": Xe,
            "rpv-core__menu-item--ltr": !ur,
            "rpv-core__menu-item--rtl": ur
          }),
          role: "menuitem",
          tabIndex: -1,
          type: "button",
          onClick: nr
        }, Or), m.createElement("div", {
          className: w({
            "rpv-core__menu-item-icon": true,
            "rpv-core__menu-item-icon--ltr": !ur,
            "rpv-core__menu-item-icon--rtl": ur
          })
        }, Ye), m.createElement("div", {
          className: w({
            "rpv-core__menu-item-label": true,
            "rpv-core__menu-item-label--ltr": !ur,
            "rpv-core__menu-item-label--rtl": ur
          })
        }, Oe), m.createElement("div", {
          className: w({
            "rpv-core__menu-item-check": true,
            "rpv-core__menu-item-check--ltr": !ur,
            "rpv-core__menu-item-check--rtl": ur
          })
        }, Ne && m.createElement(R, null)));
      }, i.MinimalButton = function(he) {
        var je = he.ariaLabel, Ne = je === void 0 ? "" : je, Oe = he.ariaKeyShortcuts, He = Oe === void 0 ? "" : Oe, Ye = he.children, qe = he.isDisabled, Xe = qe !== void 0 && qe, Rt = he.isSelected, nr = Rt !== void 0 && Rt, ur = he.testId, Or = he.onClick, Jt = m.useContext(j).direction === i.TextDirection.RightToLeft, qr = ur ? {
          "data-testid": ur
        } : {};
        return m.createElement("button", b({
          "aria-label": Ne
        }, He && {
          "aria-keyshortcuts": He
        }, Xe && {
          "aria-disabled": true
        }, {
          className: w({
            "rpv-core__minimal-button": true,
            "rpv-core__minimal-button--disabled": Xe,
            "rpv-core__minimal-button--rtl": Jt,
            "rpv-core__minimal-button--selected": nr
          }),
          type: "button",
          onClick: Or
        }, qr), Ye);
      }, i.Modal = function(he) {
        var je = he.ariaControlsSuffix, Ne = he.closeOnClickOutside, Oe = he.closeOnEscape, He = he.content, Ye = he.isOpened, qe = Ye !== void 0 && Ye, Xe = he.target, Rt = je || "".concat(ye());
        return m.createElement(Pe, {
          target: Xe ? function(nr, ur) {
            return m.createElement("div", {
              "aria-expanded": ur ? "true" : "false",
              "aria-haspopup": "dialog",
              "aria-controls": "rpv-core__modal-body-".concat(Rt)
            }, Xe(nr, ur));
          } : null,
          content: function(nr) {
            return m.createElement(Se, null, m.createElement(ve, {
              ariaControlsSuffix: Rt,
              closeOnClickOutside: Ne,
              closeOnEscape: Oe,
              onToggle: nr
            }, He(nr)));
          },
          isOpened: qe
        });
      }, i.Popover = function(he) {
        var je = he.ariaHasPopup, Ne = je === void 0 ? "dialog" : je, Oe = he.ariaControlsSuffix, He = he.closeOnClickOutside, Ye = he.closeOnEscape, qe = he.content, Xe = he.lockScroll, Rt = Xe === void 0 || Xe, nr = he.offset, ur = he.position, Or = he.target, Jt = $e(false), qr = Jt.opened, Ur = Jt.toggle, un = m.useRef(), $r = m.useMemo((function() {
          return Oe || "".concat(ye());
        }), []);
        return m.createElement("div", {
          ref: un,
          "aria-expanded": qr ? "true" : "false",
          "aria-haspopup": Ne,
          "aria-controls": "rpv-core__popver-body-".concat($r)
        }, Or(Ur, qr), qr && m.createElement(m.Fragment, null, Rt && m.createElement(wr, {
          closeOnEscape: Ye,
          onClose: Ur
        }), m.createElement(Ht, {
          ariaControlsSuffix: $r,
          closeOnClickOutside: He,
          offset: nr,
          position: ur,
          targetRef: un,
          onClose: Ur
        }, qe(Ur))));
      }, i.PrimaryButton = M, i.ProgressBar = function(he) {
        var je = he.progress, Ne = m.useContext(j).direction === i.TextDirection.RightToLeft;
        return m.createElement("div", {
          className: w({
            "rpv-core__progress-bar": true,
            "rpv-core__progress-bar--rtl": Ne
          })
        }, m.createElement("div", {
          className: "rpv-core__progress-bar-progress",
          style: {
            width: "".concat(je, "%")
          }
        }, je, "%"));
      }, i.Separator = function() {
        return m.createElement("div", {
          className: "rpv-core__separator"
        });
      }, i.Spinner = T, i.Splitter = function(he) {
        var je = he.constrain, Ne = m.useContext(j).direction === i.TextDirection.RightToLeft, Oe = m.useRef(), He = m.useRef(), Ye = m.useRef(), qe = m.useRef(0), Xe = m.useRef(0), Rt = m.useRef(0), nr = m.useRef(0), ur = {
          capture: true
        }, Or = function(qr) {
          var Ur = Oe.current, un = He.current, $r = Ye.current;
          if (Ur && un && $r) {
            var Fn = nr.current, Zn = qr.clientX - qe.current, Nn = Rt.current + (Ne ? -Zn : Zn), Xr = Ur.parentElement.getBoundingClientRect().width, Vn = 100 * Nn / Xr;
            if (Ur.classList.add("rpv-core__splitter--resizing"), je) {
              var ha = Xr - Nn - Fn;
              if (!je({
                firstHalfPercentage: Vn,
                firstHalfSize: Nn,
                secondHalfPercentage: 100 * ha / Xr,
                secondHalfSize: ha
              })) return;
            }
            un.style.width = "".concat(Vn, "%"), document.body.classList.add("rpv-core__splitter-body--resizing"), un.classList.add("rpv-core__splitter-sibling--resizing"), $r.classList.add("rpv-core__splitter-sibling--resizing");
          }
        }, Jt = function(qr) {
          var Ur = Oe.current, un = He.current, $r = Ye.current;
          Ur && un && $r && (document.body.classList.remove("rpv-core__splitter-body--resizing"), Ur.classList.remove("rpv-core__splitter--resizing"), un.classList.remove("rpv-core__splitter-sibling--resizing"), $r.classList.remove("rpv-core__splitter-sibling--resizing"), document.removeEventListener("mousemove", Or, ur), document.removeEventListener("mouseup", Jt, ur));
        };
        return m.useEffect((function() {
          var qr = Oe.current;
          qr && (nr.current = qr.getBoundingClientRect().width, He.current = qr.previousElementSibling, Ye.current = qr.nextElementSibling);
        }), []), m.createElement("div", {
          ref: Oe,
          className: "rpv-core__splitter",
          onMouseDown: function(qr) {
            var Ur = He.current;
            Ur && (qe.current = qr.clientX, Xe.current = qr.clientY, Rt.current = Ur.getBoundingClientRect().width, document.addEventListener("mousemove", Or, ur), document.addEventListener("mouseup", Jt, ur));
          }
        });
      }, i.TextBox = D, i.ThemeContext = j, i.Tooltip = function(he) {
        var je = he.ariaControlsSuffix, Ne = he.content, Oe = he.offset, He = he.position, Ye = he.target, qe = $e(false), Xe = qe.opened, Rt = qe.toggle, nr = m.useRef(), ur = m.useRef(), Or = m.useMemo((function() {
          return je || "".concat(ye());
        }), []);
        we((function() {
          nr.current && document.activeElement && nr.current.contains(document.activeElement) && qr();
        }));
        var Jt = function() {
          Rt(i.ToggleStatus.Open);
        }, qr = function() {
          Rt(i.ToggleStatus.Close);
        };
        return m.createElement(m.Fragment, null, m.createElement("div", {
          ref: nr,
          "aria-describedby": "rpv-core__tooltip-body-".concat(Or),
          onBlur: function(Ur) {
            Ur.relatedTarget instanceof HTMLElement && Ur.currentTarget.parentElement && Ur.currentTarget.parentElement.contains(Ur.relatedTarget) ? ur.current && (ur.current.style.display = "none") : qr();
          },
          onFocus: Jt,
          onMouseEnter: Jt,
          onMouseLeave: qr
        }, Ye), Xe && m.createElement(cr, {
          ariaControlsSuffix: Or,
          contentRef: ur,
          offset: Oe,
          position: He,
          targetRef: nr
        }, Ne()));
      }, i.Viewer = function(he) {
        var je = he.characterMap, Ne = he.defaultScale, Oe = he.enableSmoothScroll, He = Oe === void 0 || Oe, Ye = he.fileUrl, qe = he.httpHeaders, Xe = qe === void 0 ? {} : qe, Rt = he.initialPage, nr = Rt === void 0 ? 0 : Rt, ur = he.pageLayout, Or = he.initialRotation, Jt = Or === void 0 ? 0 : Or, qr = he.localization, Ur = he.plugins, un = Ur === void 0 ? [] : Ur, $r = he.renderError, Fn = he.renderLoader, Zn = he.renderPage, Nn = he.renderProtectedView, Xr = he.scrollMode, Vn = Xr === void 0 ? i.ScrollMode.Vertical : Xr, ha = he.setRenderRange, aa = ha === void 0 ? ke : ha, qn = he.transformGetDocumentParams, ga = he.theme, sn = ga === void 0 ? {
          direction: i.TextDirection.LeftToRight,
          theme: "light"
        } : ga, En = he.viewMode, Zt = En === void 0 ? i.ViewMode.SinglePage : En, dt = he.withCredentials, hr = dt !== void 0 && dt, on = he.onDocumentAskPassword, hn = he.onDocumentLoad, cn = hn === void 0 ? function() {
        } : hn, Kn = he.onPageChange, xa = Kn === void 0 ? function() {
        } : Kn, ba = he.onRotate, Yr = ba === void 0 ? function() {
        } : ba, Mn = he.onRotatePage, Rn = Mn === void 0 ? function() {
        } : Mn, Wn = he.onSwitchTheme, da = Wn === void 0 ? function() {
        } : Wn, Xn = he.onZoom, fa = Xn === void 0 ? function() {
        } : Xn, zt = m.useState({
          data: Ye,
          name: typeof Ye == "string" ? Ye : "",
          shouldLoad: false
        }), Dr = zt[0], gn = zt[1], ta = function(ui, Bs) {
          gn({
            data: Bs,
            name: ui,
            shouldLoad: true
          });
        }, sa = m.useState(false), ja = sa[0], Kr = sa[1], Ca = se(Dr);
        m.useEffect((function() {
          var ui, Bs, Ns, Ws;
          ui = Ca.data, Ws = typeof (Bs = Ye), (Ns = typeof ui) == "string" && Ws === "string" && ui === Bs || Ns === "object" && Ws === "object" && ui.length === Bs.length && ui.every((function(oi, Hs) {
            return oi === Bs[Hs];
          })) || gn({
            data: Ye,
            name: typeof Ye == "string" ? Ye : "",
            shouldLoad: ja
          });
        }), [
          Ye,
          ja
        ]);
        var rs = C({
          onVisibilityChanged: function(ui) {
            Kr(ui.isVisible), ui.isVisible && gn((function(Bs) {
              return Object.assign({}, Bs, {
                shouldLoad: true
              });
            }));
          }
        }), is = typeof sn == "string" ? {
          direction: i.TextDirection.LeftToRight,
          theme: sn
        } : sn, Sn = m.useState(qr || ie), $s = Sn[0], Ps = Sn[1], ns = {
          l10n: $s,
          setL10n: Ps
        }, Ts = Object.assign({}, {
          direction: is.direction
        }, jn(is.theme || "light", da));
        return m.useEffect((function() {
          qr && Ps(qr);
        }), [
          qr
        ]), m.createElement(be.Provider, {
          value: ns
        }, m.createElement(j.Provider, {
          value: Ts
        }, m.createElement("div", {
          ref: rs,
          className: "rpv-core__viewer rpv-core__viewer--".concat(Ts.currentTheme),
          "data-testid": "core__viewer",
          style: {
            height: "100%",
            width: "100%"
          }
        }, Dr.shouldLoad && m.createElement(Fr, {
          characterMap: je,
          file: Dr.data,
          httpHeaders: Xe,
          render: function(ui) {
            return m.createElement(ct, {
              defaultScale: Ne,
              doc: ui,
              render: function(Bs, Ns) {
                return m.createElement(Dn, {
                  currentFile: {
                    data: Dr.data,
                    name: Dr.name
                  },
                  defaultScale: Ne,
                  doc: ui,
                  enableSmoothScroll: He,
                  initialPage: nr,
                  initialRotation: Jt,
                  initialScale: Ns,
                  pageLayout: ur,
                  pageSizes: Bs,
                  plugins: un,
                  renderPage: Zn,
                  scrollMode: Vn,
                  setRenderRange: aa,
                  viewMode: Zt,
                  viewerState: {
                    file: Dr,
                    fullScreenMode: i.FullScreenMode.Normal,
                    pageIndex: -1,
                    pageHeight: Bs[0].pageHeight,
                    pageWidth: Bs[0].pageWidth,
                    pagesRotation: /* @__PURE__ */ new Map(),
                    rotation: Jt,
                    scale: Ns,
                    scrollMode: Vn,
                    viewMode: Zt
                  },
                  onDocumentLoad: cn,
                  onOpenFile: ta,
                  onPageChange: xa,
                  onRotate: Yr,
                  onRotatePage: Rn,
                  onZoom: fa
                });
              },
              scrollMode: Vn,
              viewMode: Zt
            });
          },
          renderError: $r,
          renderLoader: Fn,
          renderProtectedView: Nn,
          transformGetDocumentParams: qn,
          withCredentials: hr,
          onDocumentAskPassword: on
        }))));
      }, i.Worker = function(he) {
        var je = he.children, Ne = he.workerUrl;
        return h.GlobalWorkerOptions.workerSrc = Ne, m.createElement(m.Fragment, null, je);
      }, i.chunk = lr, i.classNames = w, i.createStore = function(he) {
        var je = he || {}, Ne = {}, Oe = function(Ye, qe) {
          var Xe;
          je = b(b({}, je), ((Xe = {})[Ye] = qe, Xe)), (Ne[Ye] || []).forEach((function(Rt) {
            return Rt(je[Ye]);
          }));
        }, He = function(Ye) {
          return je[Ye];
        };
        return {
          subscribe: function(Ye, qe) {
            Ne[Ye] = (Ne[Ye] || []).concat(qe);
          },
          unsubscribe: function(Ye, qe) {
            Ne[Ye] = (Ne[Ye] || []).filter((function(Xe) {
              return Xe !== qe;
            }));
          },
          update: function(Ye, qe) {
            Oe(Ye, qe);
          },
          updateCurrentValue: function(Ye, qe) {
            var Xe = He(Ye);
            Xe !== void 0 && Oe(Ye, qe(Xe));
          },
          get: function(Ye) {
            return He(Ye);
          }
        };
      }, i.getDestination = Ir, i.getPage = Pr, i.isFullScreenEnabled = ce, i.isMac = function() {
        return typeof window < "u" && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform);
      }, i.useDebounceCallback = ge, i.useIntersectionObserver = C, i.useIsMounted = me, i.useIsomorphicLayoutEffect = S, i.usePrevious = se, i.useRenderQueue = xe;
    })(core_min)), core_min;
  }
  var hasRequiredLib;
  function requireLib() {
    if (hasRequiredLib) return lib.exports;
    hasRequiredLib = 1;
    return lib.exports = requireCore_min(), lib.exports;
  }
  var libExports = requireLib();
  return libExports;
}
