// Recovered from the production release. Shared dependencies are bound once.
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
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(""), [p, m] = reactExports.useState(0), [h, g] = reactExports.useState(true), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(null), [j, w] = reactExports.useState([]), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(false), [D, T] = reactExports.useState({
      done: 0,
      total: 0
    }), [O, M] = reactExports.useState(false), [H, Y] = reactExports.useState(""), ee = reactExports.useRef([]);
    reactExports.useEffect(() => {
      (async () => {
        g(true), A("");
        try {
          const je = localStorage.getItem("token") || localStorage.getItem("access_token"), Te = await axios.get(`${API_URL$8}/api/docx/templates`, {
            headers: {
              Authorization: `Bearer ${je}`
            }
          }), Ie = Array.isArray(Te.data) ? Te.data : [];
          u(Ie);
          const ke = pickDefaultTemplate(Ie);
          f(($e) => $e || (ke ? String(getTemplateId(ke)) : ""));
        } catch (je) {
          console.error(je), A("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430 DOCX");
        } finally {
          g(false);
        }
      })();
    }, []), reactExports.useEffect(() => {
      (async () => {
        try {
          const je = await loadPersistentState();
          if (!je) {
            M(true);
            return;
          }
          const Te = (Array.isArray(je.rows) ? je.rows : []).map((Ie) => {
            const ke = Ie.documentBlob instanceof Blob ? Ie.documentBlob : null, $e = ke ? window.URL.createObjectURL(ke) : "";
            return $e && ee.current.push($e), {
              ...Ie,
              status: Ie.status === "loading" ? "pending" : Ie.status || "pending",
              message: Ie.status === "loading" ? "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438" : Ie.message || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",
              documentBlob: ke,
              documentUrl: $e
            };
          });
          w(Te), je.selectedTemplateId && f(je.selectedTemplateId), m(Number(je.selectedVariantIndex || 0)), Te.length > 0 && Y(`\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u0441\u0442\u0440\u043E\u043A: ${Te.length}`);
        } catch (je) {
          console.error(je), Y("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 PDF \u0438\u0437 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430");
        } finally {
          M(true);
        }
      })();
    }, []), reactExports.useEffect(() => {
      O && savePersistentState({
        selectedTemplateId: d,
        selectedVariantIndex: p,
        rows: j.map(rowForStorage)
      }).catch((Se) => {
        console.error(Se), Y("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C PDF \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u043E\u0441\u044C \u043C\u0435\u0441\u0442\u043E.");
      });
    }, [
      O,
      j,
      d,
      p
    ]), reactExports.useEffect(() => () => {
      ee.current.forEach((Se) => window.URL.revokeObjectURL(Se));
    }, []);
    const ne = reactExports.useMemo(() => i.find((Se) => String(getTemplateId(Se)) === d) || null, [
      d,
      i
    ]), ie = reactExports.useMemo(() => normalizeDocxVariants((ne == null ? void 0 : ne.variants) || (ne == null ? void 0 : ne.Variants)), [
      ne
    ]), se = ie[p] || ie[0] || null, fe = j.filter((Se) => Se.status === "success" && Se.documentUrl).length, de = j.filter((Se) => Se.status === "error").length, he = j.filter((Se) => Se.status === "pending").length, Ae = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {readSync} = workbook;
      if (!b) {
        C("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B");
        return;
      }
      try {
        const Se = await b.arrayBuffer(), je = readSync(Se, {
          type: "array"
        }), { cardIds: Te, duplicates: Ie } = extractCardIdsFromWorkbook(je);
        ee.current.forEach((ke) => window.URL.revokeObjectURL(ke)), ee.current = [], w(Te.map((ke) => createRow(ke.cardId, ke.sourceRow))), T({
          done: 0,
          total: 0
        }), C(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E cardid: ${Te.length}${Ie.length ? `. \u0414\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u044B \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B: ${Ie.length}` : ""}`);
      } catch (Se) {
        console.error(Se), w([]), C(Se.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C Excel-\u0444\u0430\u0439\u043B");
      }
    }, ce = (Se, je) => {
      w((Te) => Te.map((Ie) => Ie.id === Se ? {
        ...Ie,
        ...je
      } : Ie));
    }, oe = async (Se, { force: je = false } = {}) => {
      if (!ne || !se) throw new Error("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0448\u0430\u0431\u043B\u043E\u043D \u0438 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0441\u043F\u0440\u0430\u0432\u043A\u0438");
      if (!je && Se.status === "success" && Se.documentUrl) return Se;
      ce(Se.id, {
        status: "loading",
        message: "\u0413\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F PDF..."
      });
      const Te = localStorage.getItem("token") || localStorage.getItem("access_token"), Ie = buildGenerationPayload(ne, se, Se.cardId);
      try {
        const ke = await axios.post(`${API_URL$8}/api/docx/external/generate`, Ie, {
          headers: {
            Authorization: `Bearer ${Te}`,
            "Content-Type": "application/json"
          },
          responseType: "blob",
          timeout: 6e4
        }), $e = new Blob([
          ke.data
        ], {
          type: "application/pdf"
        }), ct = window.URL.createObjectURL($e);
        ee.current.push(ct);
        const jt = `${sanitizeDocxFileName(se.outputFileName || getTemplateName(ne), "spravka_student")}_${Se.cardId}.pdf`;
        return ce(Se.id, {
          status: "success",
          message: "PDF \u0433\u043E\u0442\u043E\u0432",
          documentName: jt,
          documentUrl: ct,
          documentBlob: $e
        }), {
          ...Se,
          status: "success",
          documentName: jt,
          documentUrl: ct,
          documentBlob: $e
        };
      } catch (ke) {
        console.error(ke);
        const $e = await getErrorMessage$1(ke);
        return ce(Se.id, {
          status: "error",
          message: $e
        }), {
          ...Se,
          status: "error",
          message: $e
        };
      }
    }, pe = async () => {
      if (j.length === 0) {
        C("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B \u0441 \u043A\u043E\u043B\u043E\u043D\u043A\u043E\u0439 cardid");
        return;
      }
      if (!ne || !se) {
        A("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0448\u0430\u0431\u043B\u043E\u043D \u0438 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0441\u043F\u0440\u0430\u0432\u043A\u0438 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432");
        return;
      }
      R(true), T({
        done: 0,
        total: j.length
      });
      for (const Se of j) await oe(Se), T((je) => ({
        ...je,
        done: je.done + 1
      }));
      R(false);
    }, ue = async (Se) => {
      R(true), T({
        done: 0,
        total: 1
      }), await oe(Se, {
        force: true
      }), T({
        done: 1,
        total: 1
      }), R(false);
    }, le = (Se) => {
      if (!Se.documentUrl) return;
      const je = document.createElement("a");
      je.href = Se.documentUrl, je.download = Se.documentName || `spravka_student_${Se.cardId}.pdf`, document.body.appendChild(je), je.click(), je.remove();
    }, ve = (Se) => {
      Se && (window.URL.revokeObjectURL(Se), ee.current = ee.current.filter((je) => je !== Se));
    }, ge = (Se) => {
      !Se.documentUrl && !Se.documentBlob || !window.confirm(`\u0423\u0434\u0430\u043B\u0438\u0442\u044C PDF \u0434\u043B\u044F cardid ${Se.cardId}?`) || (ve(Se.documentUrl), ce(Se.id, {
        status: "pending",
        message: "PDF \u0443\u0434\u0430\u043B\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",
        documentName: "",
        documentUrl: "",
        documentBlob: null
      }));
    }, be = () => {
      fe === 0 || !window.confirm(`\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0441\u0435 \u0433\u043E\u0442\u043E\u0432\u044B\u0435 PDF (${fe})? \u0421\u0442\u0440\u043E\u043A\u0438 cardid \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0435.`) || w((je) => je.map((Te) => !Te.documentUrl && !Te.documentBlob ? Te : (ve(Te.documentUrl), {
        ...Te,
        status: "pending",
        message: "PDF \u0443\u0434\u0430\u043B\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",
        documentName: "",
        documentUrl: "",
        documentBlob: null
      })));
    }, Ee = () => {
      j.length === 0 || !window.confirm("\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0441\u044E \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u0438 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 PDF?") || (ee.current.forEach((je) => window.URL.revokeObjectURL(je)), ee.current = [], w([]), T({
        done: 0,
        total: 0
      }), C("\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043E\u0447\u0438\u0449\u0435\u043D\u0430"));
    }, _e = (Se) => {
      var _a;
      if (!Se.documentUrl) return;
      const je = window.open(Se.documentUrl, "_blank");
      if (!je) {
        alert("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043B \u043E\u043A\u043D\u043E \u043F\u0435\u0447\u0430\u0442\u0438. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0432\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u043E\u043A\u043D\u0430 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.");
        return;
      }
      (_a = je.addEventListener) == null ? void 0 : _a.call(je, "load", () => {
        je.focus(), je.print();
      });
    }, xe = () => {
      const Se = j.filter((Ie) => Ie.status === "success" && Ie.documentUrl);
      if (Se.length === 0) {
        alert("\u041D\u0435\u0442 \u0433\u043E\u0442\u043E\u0432\u044B\u0445 PDF \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438");
        return;
      }
      const je = window.open("", "_blank");
      if (!je) {
        alert("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043B \u043E\u043A\u043D\u043E \u043F\u0435\u0447\u0430\u0442\u0438. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0432\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u043E\u043A\u043D\u0430 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.");
        return;
      }
      const Te = JSON.stringify(Se.map((Ie) => ({
        cardId: Ie.cardId,
        name: Ie.documentName || `spravka_student_${Ie.cardId}.pdf`,
        url: Ie.documentUrl
      }))).replace(/<\/script/gi, "<\\/script");
      je.document.write(`<!doctype html>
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
            const docs = ${Te};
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
      </html>`), je.document.close();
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
                      disabled: ie.length === 0,
                      children: ie.map((Se, je) => jsxRuntimeExports.jsx("option", {
                        value: je,
                        children: Se.name || `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${je + 1}`
                      }, `${Se.name}-${je}`))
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
                  onClick: Ae,
                  children: [
                    jsxRuntimeExports.jsx(CloudUpload, {
                      size: 18
                    }),
                    "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
                  ]
                })
              ]
            }),
            (v || S || H) && jsxRuntimeExports.jsxs("div", {
              className: `student-certificates-message ${v ? "is-error" : ""}`,
              children: [
                v ? jsxRuntimeExports.jsx(CircleAlert, {
                  size: 18
                }) : jsxRuntimeExports.jsx(CircleCheck, {
                  size: 18
                }),
                jsxRuntimeExports.jsx("span", {
                  children: v || S || H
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
                  children: he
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
                  children: de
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
                        D.done,
                        "/",
                        D.total
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      className: "student-certificates-btn student-certificates-btn--primary",
                      onClick: pe,
                      disabled: _ || j.length === 0 || !ne || !se,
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
                      onClick: xe,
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
                      onClick: be,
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
                      onClick: Ee,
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
                                    onClick: () => le(Se),
                                    children: [
                                      jsxRuntimeExports.jsx(Download, {
                                        size: 15
                                      }),
                                      "\u0421\u043A\u0430\u0447\u0430\u0442\u044C"
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("button", {
                                    type: "button",
                                    onClick: () => _e(Se),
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
                                    onClick: () => ge(Se),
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
                                onClick: () => ue(Se),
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
