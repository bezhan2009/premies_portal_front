// Recovered from the test release. Shared dependencies are bound once.
export default function bindStudentCertificatesBulkPage({
  loadWorkbook,
  API_URL$8,
  CircleAlert,
  CircleCheck,
  CircleX,
  CloudUpload,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  LoaderCircle,
  Printer,
  RefreshCw,
  Trash2,
  axios,
  buildGenerationPayload,
  createRow,
  extractCardIdsFromWorkbook,
  getErrorMessage$1,
  getTemplateId,
  getTemplateName,
  jsxRuntimeExports,
  loadPersistentState,
  normalizeDocxVariants,
  pickDefaultTemplate,
  reactExports,
  rowForStorage,
  sanitizeDocxFileName,
  savePersistentState
}) {
  return function StudentCertificatesBulkPage() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(""), [p, m] = reactExports.useState(0), [h, g] = reactExports.useState(true), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(null), [j, w] = reactExports.useState([]), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(false), [M, T] = reactExports.useState({
      done: 0,
      total: 0
    }), [D, O] = reactExports.useState(false), [q, Y] = reactExports.useState(""), te = reactExports.useRef([]);
    reactExports.useEffect(() => {
      (async () => {
        g(true), A("");
        try {
          const Re = localStorage.getItem("token") || localStorage.getItem("access_token"), $e = await axios.get(`${API_URL$8}/api/docx/templates`, {
            headers: {
              Authorization: `Bearer ${Re}`
            }
          }), Pe = Array.isArray($e.data) ? $e.data : [];
          u(Pe);
          const Te = pickDefaultTemplate(Pe);
          f((Ie) => Ie || (Te ? String(getTemplateId(Te)) : ""));
        } catch (Re) {
          console.error(Re), A("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430 DOCX");
        } finally {
          g(false);
        }
      })();
    }, []), reactExports.useEffect(() => {
      (async () => {
        try {
          const Re = await loadPersistentState();
          if (!Re) {
            O(true);
            return;
          }
          const $e = (Array.isArray(Re.rows) ? Re.rows : []).map((Pe) => {
            const Te = Pe.documentBlob instanceof Blob ? Pe.documentBlob : null, Ie = Te ? window.URL.createObjectURL(Te) : "";
            return Ie && te.current.push(Ie), {
              ...Pe,
              status: Pe.status === "loading" ? "pending" : Pe.status || "pending",
              message: Pe.status === "loading" ? "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438" : Pe.message || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",
              documentBlob: Te,
              documentUrl: Ie
            };
          });
          w($e), Re.selectedTemplateId && f(Re.selectedTemplateId), m(Number(Re.selectedVariantIndex || 0)), $e.length > 0 && Y(`\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u0441\u0442\u0440\u043E\u043A: ${$e.length}`);
        } catch (Re) {
          console.error(Re), Y("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 PDF \u0438\u0437 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430");
        } finally {
          O(true);
        }
      })();
    }, []), reactExports.useEffect(() => {
      D && savePersistentState({
        selectedTemplateId: d,
        selectedVariantIndex: p,
        rows: j.map(rowForStorage)
      }).catch((Se) => {
        console.error(Se), Y("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C PDF \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u043E\u0441\u044C \u043C\u0435\u0441\u0442\u043E.");
      });
    }, [
      D,
      j,
      d,
      p
    ]), reactExports.useEffect(() => () => {
      te.current.forEach((Se) => window.URL.revokeObjectURL(Se));
    }, []);
    const ne = reactExports.useMemo(() => i.find((Se) => String(getTemplateId(Se)) === d) || null, [
      d,
      i
    ]), le = reactExports.useMemo(() => normalizeDocxVariants((ne == null ? void 0 : ne.variants) || (ne == null ? void 0 : ne.Variants)), [
      ne
    ]), ce = le[p] || le[0] || null, fe = j.filter((Se) => Se.status === "success" && Se.documentUrl).length, ue = j.filter((Se) => Se.status === "error").length, ge = j.filter((Se) => Se.status === "pending").length, me = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {readSync} = workbook;
      if (!b) {
        C("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B");
        return;
      }
      try {
        const Se = await b.arrayBuffer(), Re = readSync(Se, {
          type: "array"
        }), { cardIds: $e, duplicates: Pe } = extractCardIdsFromWorkbook(Re);
        te.current.forEach((Te) => window.URL.revokeObjectURL(Te)), te.current = [], w($e.map((Te) => createRow(Te.cardId, Te.sourceRow))), T({
          done: 0,
          total: 0
        }), C(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E cardid: ${$e.length}${Pe.length ? `. \u0414\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u044B \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B: ${Pe.length}` : ""}`);
      } catch (Se) {
        console.error(Se), w([]), C(Se.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C Excel-\u0444\u0430\u0439\u043B");
      }
    }, se = (Se, Re) => {
      w(($e) => $e.map((Pe) => Pe.id === Se ? {
        ...Pe,
        ...Re
      } : Pe));
    }, oe = async (Se, { force: Re = false } = {}) => {
      if (!ne || !ce) throw new Error("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0448\u0430\u0431\u043B\u043E\u043D \u0438 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0441\u043F\u0440\u0430\u0432\u043A\u0438");
      if (!Re && Se.status === "success" && Se.documentUrl) return Se;
      se(Se.id, {
        status: "loading",
        message: "\u0413\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F PDF..."
      });
      const $e = localStorage.getItem("token") || localStorage.getItem("access_token"), Pe = buildGenerationPayload(ne, ce, Se.cardId);
      try {
        const Te = await axios.post(`${API_URL$8}/api/docx/external/generate`, Pe, {
          headers: {
            Authorization: `Bearer ${$e}`,
            "Content-Type": "application/json"
          },
          responseType: "blob",
          timeout: 6e4
        }), Ie = new Blob([
          Te.data
        ], {
          type: "application/pdf"
        }), jt = window.URL.createObjectURL(Ie);
        te.current.push(jt);
        const ut = `${sanitizeDocxFileName(ce.outputFileName || getTemplateName(ne), "spravka_student")}_${Se.cardId}.pdf`;
        return se(Se.id, {
          status: "success",
          message: "PDF \u0433\u043E\u0442\u043E\u0432",
          documentName: ut,
          documentUrl: jt,
          documentBlob: Ie
        }), {
          ...Se,
          status: "success",
          documentName: ut,
          documentUrl: jt,
          documentBlob: Ie
        };
      } catch (Te) {
        console.error(Te);
        const Ie = await getErrorMessage$1(Te);
        return se(Se.id, {
          status: "error",
          message: Ie
        }), {
          ...Se,
          status: "error",
          message: Ie
        };
      }
    }, pe = async () => {
      if (j.length === 0) {
        C("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B \u0441 \u043A\u043E\u043B\u043E\u043D\u043A\u043E\u0439 cardid");
        return;
      }
      if (!ne || !ce) {
        A("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0448\u0430\u0431\u043B\u043E\u043D \u0438 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0441\u043F\u0440\u0430\u0432\u043A\u0438 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432");
        return;
      }
      R(true), T({
        done: 0,
        total: j.length
      });
      for (const Se of j) await oe(Se), T((Re) => ({
        ...Re,
        done: Re.done + 1
      }));
      R(false);
    }, xe = async (Se) => {
      R(true), T({
        done: 0,
        total: 1
      }), await oe(Se, {
        force: true
      }), T({
        done: 1,
        total: 1
      }), R(false);
    }, ie = (Se) => {
      if (!Se.documentUrl) return;
      const Re = document.createElement("a");
      Re.href = Se.documentUrl, Re.download = Se.documentName || `spravka_student_${Se.cardId}.pdf`, document.body.appendChild(Re), Re.click(), Re.remove();
    }, be = (Se) => {
      Se && (window.URL.revokeObjectURL(Se), te.current = te.current.filter((Re) => Re !== Se));
    }, Ae = (Se) => {
      !Se.documentUrl && !Se.documentBlob || !window.confirm(`\u0423\u0434\u0430\u043B\u0438\u0442\u044C PDF \u0434\u043B\u044F cardid ${Se.cardId}?`) || (be(Se.documentUrl), se(Se.id, {
        status: "pending",
        message: "PDF \u0443\u0434\u0430\u043B\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",
        documentName: "",
        documentUrl: "",
        documentBlob: null
      }));
    }, ye = () => {
      fe === 0 || !window.confirm(`\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0441\u0435 \u0433\u043E\u0442\u043E\u0432\u044B\u0435 PDF (${fe})? \u0421\u0442\u0440\u043E\u043A\u0438 cardid \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0435.`) || w((Re) => Re.map(($e) => !$e.documentUrl && !$e.documentBlob ? $e : (be($e.documentUrl), {
        ...$e,
        status: "pending",
        message: "PDF \u0443\u0434\u0430\u043B\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",
        documentName: "",
        documentUrl: "",
        documentBlob: null
      })));
    }, _e = () => {
      j.length === 0 || !window.confirm("\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0441\u044E \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u0438 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 PDF?") || (te.current.forEach((Re) => window.URL.revokeObjectURL(Re)), te.current = [], w([]), T({
        done: 0,
        total: 0
      }), C("\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043E\u0447\u0438\u0449\u0435\u043D\u0430"));
    }, we = (Se) => {
      var _a;
      if (!Se.documentUrl) return;
      const Re = window.open(Se.documentUrl, "_blank");
      if (!Re) {
        alert("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043B \u043E\u043A\u043D\u043E \u043F\u0435\u0447\u0430\u0442\u0438. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0432\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u043E\u043A\u043D\u0430 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.");
        return;
      }
      (_a = Re.addEventListener) == null ? void 0 : _a.call(Re, "load", () => {
        Re.focus(), Re.print();
      });
    }, ve = () => {
      const Se = j.filter((Pe) => Pe.status === "success" && Pe.documentUrl);
      if (Se.length === 0) {
        alert("\u041D\u0435\u0442 \u0433\u043E\u0442\u043E\u0432\u044B\u0445 PDF \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438");
        return;
      }
      const Re = window.open("", "_blank");
      if (!Re) {
        alert("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043B \u043E\u043A\u043D\u043E \u043F\u0435\u0447\u0430\u0442\u0438. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0432\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u043E\u043A\u043D\u0430 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.");
        return;
      }
      const $e = JSON.stringify(Se.map((Pe) => ({
        cardId: Pe.cardId,
        name: Pe.documentName || `spravka_student_${Pe.cardId}.pdf`,
        url: Pe.documentUrl
      }))).replace(/<\/script/gi, "<\\/script");
      Re.document.write(`<!doctype html>
      <html lang="ru">
        <head>
          <meta charset="utf-8" />
          <title>\u041C\u0430\u0441\u0441\u043E\u0432\u0430\u044F \u043F\u0435\u0447\u0430\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043E\u043A</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 24px; color: #111827; }
            button { border: 0; border-radius: 10px; padding: 10px 16px; cursor: pointer; font-weight: 700; }
            .primary { background: #E31E24; color: #fff; }
            .muted { color: #6b7280; }
            li { margin: 10px 0; }
            a { color: #E31E24; }
            iframe { position: fixed; right: 0; bottom: 0; width: 1px; height: 1px; opacity: 0; border: 0; }
          </style>
        </head>
        <body>
          <h1>\u041C\u0430\u0441\u0441\u043E\u0432\u0430\u044F \u043F\u0435\u0447\u0430\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043E\u043A</h1>
          <p class="muted">\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0433\u043E\u0442\u043E\u0432\u043E: ${Se.length}. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435 \u2014 \u0444\u0430\u0439\u043B\u044B \u0431\u0443\u0434\u0443\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u044B \u043D\u0430 \u043F\u0435\u0447\u0430\u0442\u044C \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438.</p>
          <button class="primary" onclick="printQueue()">\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0435\u0447\u0430\u0442\u044C \u0432\u0441\u0435\u0445 PDF</button>
          <ol id="docs"></ol>
          <script>
            const docs = ${$e};
            const list = document.getElementById('docs');
            docs.forEach((doc) => {
              const li = document.createElement('li');
              const link = document.createElement('a');
              link.href = doc.url;
              link.target = '_blank';
              link.textContent = doc.name + ' \u2014 cardid ' + doc.cardId;
              li.appendChild(link);
              list.appendChild(li);
            });
            function printQueue(index = 0) {
              if (index >= docs.length) {
                alert('\u0412\u0441\u0435 PDF \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u044B \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u043F\u0435\u0447\u0430\u0442\u0438.');
                return;
              }
              const frame = document.createElement('iframe');
              frame.src = docs[index].url;
              frame.onload = function () {
                setTimeout(function () {
                  try {
                    frame.contentWindow.focus();
                    frame.contentWindow.print();
                  } catch (error) {
                    console.error(error);
                  }
                  setTimeout(function () {
                    frame.remove();
                    printQueue(index + 1);
                  }, 900);
                }, 500);
              };
              document.body.appendChild(frame);
            }
          <\/script>
        </body>
      </html>`), Re.document.close();
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "student-certificates-page",
      children: [
        jsxRuntimeExports.jsxs("section", {
          className: "student-certificates-hero",
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("span", {
                  className: "student-certificates-eyebrow",
                  children: "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \u2022 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"
                }),
                jsxRuntimeExports.jsx("h1", {
                  children: "\u0421\u043F\u0440\u0430\u0432\u043A\u0438 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C"
                }),
                jsxRuntimeExports.jsxs("p", {
                  children: [
                    "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 Excel \u0441 \u043A\u043E\u043B\u043E\u043D\u043A\u043E\u0439 ",
                    jsxRuntimeExports.jsx("strong", {
                      children: "cardid"
                    }),
                    ", \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0435 PDF-\u0444\u0430\u0439\u043B\u044B \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u0440\u0432\u0438\u0441 \u201C\u0421\u043F\u0440\u0430\u0432\u043A\u0430 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432\u201D."
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("a", {
              className: "student-certificates-link",
              href: "/operator/docx-generator",
              target: "_blank",
              rel: "noreferrer",
              children: [
                jsxRuntimeExports.jsx(FileText, {
                  size: 18
                }),
                "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440"
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "student-certificates-panel",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "student-certificates-panel__grid",
              children: [
                jsxRuntimeExports.jsxs("label", {
                  className: "student-certificates-field",
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0428\u0430\u0431\u043B\u043E\u043D"
                    }),
                    jsxRuntimeExports.jsx("select", {
                      value: d,
                      onChange: (Se) => {
                        f(Se.target.value), m(0);
                      },
                      disabled: h || i.length === 0,
                      children: i.map((Se) => jsxRuntimeExports.jsx("option", {
                        value: String(getTemplateId(Se)),
                        children: getTemplateName(Se)
                      }, getTemplateId(Se)))
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("label", {
                  className: "student-certificates-field",
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0412\u0430\u0440\u0438\u0430\u043D\u0442"
                    }),
                    jsxRuntimeExports.jsx("select", {
                      value: p,
                      onChange: (Se) => m(Number(Se.target.value)),
                      disabled: le.length === 0,
                      children: le.map((Se, Re) => jsxRuntimeExports.jsx("option", {
                        value: Re,
                        children: Se.name || `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${Re + 1}`
                      }, `${Se.name}-${Re}`))
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("label", {
                  className: "student-certificates-file",
                  children: [
                    jsxRuntimeExports.jsx("input", {
                      type: "file",
                      accept: ".xlsx,.xls,.csv",
                      onChange: (Se) => {
                        var _a;
                        return E(((_a = Se.target.files) == null ? void 0 : _a[0]) || null);
                      }
                    }),
                    jsxRuntimeExports.jsx(FileSpreadsheet, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: b ? b.name : "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "student-certificates-btn",
                  onClick: me,
                  children: [
                    jsxRuntimeExports.jsx(CloudUpload, {
                      size: 18
                    }),
                    "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
                  ]
                })
              ]
            }),
            (v || S || q) && jsxRuntimeExports.jsxs("div", {
              className: `student-certificates-message ${v ? "is-error" : ""}`,
              children: [
                v ? jsxRuntimeExports.jsx(CircleAlert, {
                  size: 18
                }) : jsxRuntimeExports.jsx(CircleCheck, {
                  size: 18
                }),
                jsxRuntimeExports.jsx("span", {
                  children: v || S || q
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "student-certificates-stats",
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("span", {
                  children: "\u0412\u0441\u0435\u0433\u043E cardid"
                }),
                jsxRuntimeExports.jsx("strong", {
                  children: j.length
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("span", {
                  children: "\u041E\u0436\u0438\u0434\u0430\u044E\u0442"
                }),
                jsxRuntimeExports.jsx("strong", {
                  children: ge
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("span", {
                  children: "PDF \u0433\u043E\u0442\u043E\u0432\u044B"
                }),
                jsxRuntimeExports.jsx("strong", {
                  children: fe
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("span", {
                  children: "\u041E\u0448\u0438\u0431\u043A\u0438"
                }),
                jsxRuntimeExports.jsx("strong", {
                  children: ue
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "student-certificates-table-card",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "student-certificates-actions",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("h2", {
                      children: "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0441\u043F\u0440\u0430\u0432\u043E\u043A"
                    }),
                    jsxRuntimeExports.jsx("p", {
                      children: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043D\u0430\u043F\u0440\u043E\u0442\u0438\u0432 \u043A\u0430\u0436\u0434\u043E\u0439 \u043A\u0430\u0440\u0442\u044B \u043F\u043E\u0441\u043B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E\u0439 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438."
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "student-certificates-actions__buttons",
                  children: [
                    _ && jsxRuntimeExports.jsxs("span", {
                      className: "student-certificates-progress",
                      children: [
                        M.done,
                        "/",
                        M.total
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      className: "student-certificates-btn student-certificates-btn--primary",
                      onClick: pe,
                      disabled: _ || j.length === 0 || !ne || !ce,
                      children: [
                        _ ? jsxRuntimeExports.jsx(LoaderCircle, {
                          className: "student-certificates-spin",
                          size: 18
                        }) : jsxRuntimeExports.jsx(RefreshCw, {
                          size: 18
                        }),
                        "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0444\u0430\u0439\u043B\u044B \u043F\u043E \u0432\u0441\u0435\u043C \u043A\u0430\u0440\u0442\u0430\u043C"
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      className: "student-certificates-btn student-certificates-btn--print",
                      onClick: ve,
                      disabled: fe === 0,
                      children: [
                        jsxRuntimeExports.jsx(Printer, {
                          size: 18
                        }),
                        "\u041F\u0435\u0447\u0430\u0442\u044C \u0432\u0441\u0435\u0445 \u0433\u043E\u0442\u043E\u0432\u044B\u0445 PDF"
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      className: "student-certificates-btn student-certificates-btn--danger",
                      onClick: ye,
                      disabled: fe === 0 || _,
                      children: [
                        jsxRuntimeExports.jsx(Trash2, {
                          size: 18
                        }),
                        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0441\u0435 PDF"
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      className: "student-certificates-btn student-certificates-btn--ghost",
                      onClick: _e,
                      disabled: j.length === 0 || _,
                      children: [
                        jsxRuntimeExports.jsx(CircleX, {
                          size: 18
                        }),
                        "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443"
                      ]
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "student-certificates-table-wrap",
              children: jsxRuntimeExports.jsxs("table", {
                className: "student-certificates-table",
                children: [
                  jsxRuntimeExports.jsx("thead", {
                    children: jsxRuntimeExports.jsxs("tr", {
                      children: [
                        jsxRuntimeExports.jsx("th", {
                          children: "cardid"
                        }),
                        jsxRuntimeExports.jsx("th", {
                          children: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                        }),
                        jsxRuntimeExports.jsx("th", {
                          children: "\u0421\u0442\u0430\u0442\u0443\u0441"
                        }),
                        jsxRuntimeExports.jsx("th", {
                          children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                        })
                      ]
                    })
                  }),
                  jsxRuntimeExports.jsx("tbody", {
                    children: j.length === 0 ? jsxRuntimeExports.jsx("tr", {
                      children: jsxRuntimeExports.jsx("td", {
                        colSpan: "4",
                        className: "student-certificates-empty",
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B \u0441 \u043A\u043E\u043B\u043E\u043D\u043A\u043E\u0439 cardid \u2014 \u0441\u0442\u0440\u043E\u043A\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C."
                      })
                    }) : j.map((Se) => jsxRuntimeExports.jsxs("tr", {
                      children: [
                        jsxRuntimeExports.jsxs("td", {
                          children: [
                            jsxRuntimeExports.jsx("strong", {
                              children: Se.cardId
                            }),
                            jsxRuntimeExports.jsxs("small", {
                              children: [
                                "\u0441\u0442\u0440\u043E\u043A\u0430 Excel: ",
                                Se.sourceRow
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: Se.documentUrl ? jsxRuntimeExports.jsxs("a", {
                            href: Se.documentUrl,
                            target: "_blank",
                            rel: "noreferrer",
                            className: "student-certificates-doc",
                            children: [
                              jsxRuntimeExports.jsx(FileText, {
                                size: 18
                              }),
                              Se.documentName
                            ]
                          }) : jsxRuntimeExports.jsx("span", {
                            className: "student-certificates-muted",
                            children: "PDF \u0435\u0449\u0451 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D"
                          })
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsxs("span", {
                            className: `student-certificates-status is-${Se.status}`,
                            children: [
                              Se.status === "loading" && jsxRuntimeExports.jsx(LoaderCircle, {
                                className: "student-certificates-spin",
                                size: 14
                              }),
                              Se.status === "success" && jsxRuntimeExports.jsx(CircleCheck, {
                                size: 14
                              }),
                              Se.status === "error" && jsxRuntimeExports.jsx(CircleX, {
                                size: 14
                              }),
                              Se.status === "pending" && jsxRuntimeExports.jsx(FileSpreadsheet, {
                                size: 14
                              }),
                              Se.message
                            ]
                          })
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsxs("div", {
                            className: "student-certificates-row-actions",
                            children: [
                              Se.documentUrl && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                children: [
                                  jsxRuntimeExports.jsxs("button", {
                                    type: "button",
                                    onClick: () => window.open(Se.documentUrl, "_blank", "noopener,noreferrer"),
                                    children: [
                                      jsxRuntimeExports.jsx(ExternalLink, {
                                        size: 15
                                      }),
                                      "\u041E\u0442\u043A\u0440\u044B\u0442\u044C"
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("button", {
                                    type: "button",
                                    onClick: () => ie(Se),
                                    children: [
                                      jsxRuntimeExports.jsx(Download, {
                                        size: 15
                                      }),
                                      "\u0421\u043A\u0430\u0447\u0430\u0442\u044C"
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("button", {
                                    type: "button",
                                    onClick: () => we(Se),
                                    children: [
                                      jsxRuntimeExports.jsx(Printer, {
                                        size: 15
                                      }),
                                      "\u041F\u0435\u0447\u0430\u0442\u044C"
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("button", {
                                    type: "button",
                                    className: "is-danger",
                                    onClick: () => Ae(Se),
                                    children: [
                                      jsxRuntimeExports.jsx(Trash2, {
                                        size: 15
                                      }),
                                      "\u0423\u0434\u0430\u043B\u0438\u0442\u044C PDF"
                                    ]
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                disabled: _,
                                onClick: () => xe(Se),
                                children: [
                                  jsxRuntimeExports.jsx(RefreshCw, {
                                    size: 15
                                  }),
                                  Se.documentUrl ? "\u0417\u0430\u043D\u043E\u0432\u043E" : "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C"
                                ]
                              })
                            ]
                          })
                        })
                      ]
                    }, Se.id))
                  })
                ]
              })
            })
          ]
        })
      ]
    });
  };
}
