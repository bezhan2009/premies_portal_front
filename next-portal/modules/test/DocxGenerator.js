// Recovered from the test release. Shared dependencies are bound once.
export default function bindDocxGenerator({
  API_URL$6,
  AnimatePresence,
  ApiDocsModal,
  ArrowLeft,
  BUTTON_PLACEMENTS,
  Check,
  ChevronRight,
  CirclePlus,
  Clock,
  CustomSelect$1,
  DOCX_FILTER_OPERATORS,
  Database,
  Download,
  Eye,
  FileJson,
  FileText,
  Funnel,
  IB_DOCX_PLACEMENTS,
  Info,
  InternetBankingDocxSettings,
  Layers,
  LoaderCircle,
  MOBILE_DOCUMENT_LANGUAGES,
  MOBILE_DOCUMENT_TYPES,
  MapPin,
  MousePointerClick,
  Pen,
  Play,
  Plus$1,
  SYSTEM_ROLES,
  Save,
  Search$1,
  Settings2,
  Shield,
  TABLE_SOURCE_FIELDS,
  TABLE_SOURCE_OPTIONS,
  Trash2,
  TriangleAlert,
  Upload,
  X$1,
  axios,
  buildDocxPayload,
  buildExternalDocxApiPayload,
  buildSystemKeyFromBuilder,
  createDocxTableFilter,
  createExternalDocxTestInputs,
  createTestInputs,
  dictionaryItems,
  docxDictionary,
  docxFilterNeedsValue,
  formatAuditTimestamp,
  getDictionaryItem,
  getInitialFormState,
  getInitialVariant,
  getPlacement,
  getRoleName,
  getTableFilterFields,
  getVariantDynamicRequirements,
  initialBankingDocx,
  jsxRuntimeExports,
  motion,
  normalizeDocxKeyMapping,
  normalizeDocxRoles,
  normalizeDocxTableFilters,
  normalizeDocxVariant,
  normalizeDocxVariants,
  parseAuditPayload,
  parseDocxJsonField,
  parseLegacyTableFilters,
  parseSystemKeyForBuilder,
  reactExports,
  sanitizeDocxFileName,
  validateExternalDocxInputs
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState("daily"), [p, m] = reactExports.useState(true), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState("all"), [S, C] = reactExports.useState("all"), [_, R] = reactExports.useState(false), [M, T] = reactExports.useState(null), [D, O] = reactExports.useState(""), [q, Y] = reactExports.useState(false), [te, ne] = reactExports.useState(null), [le, ce] = reactExports.useState(0), [fe, ue] = reactExports.useState({}), [ge, me] = reactExports.useState("external"), [se, oe] = reactExports.useState({}), [pe, xe] = reactExports.useState(false), [ie, be] = reactExports.useState({}), [Ae, ye] = reactExports.useState({
      isOpen: false,
      variantIndex: null,
      keyIndex: null,
      docxKey: "",
      type: "simple",
      simpleKey: "",
      tableSource: "transactions",
      tableField: "date",
      tableFormat: "none",
      tableFormatCustom: "",
      tableFilters: [],
      filterMode: "all",
      legacyTableFilter: "",
      formulaExpression: "",
      defaultValue: "",
      required: false
    }), [_e, we] = reactExports.useState({
      isOpen: false,
      html: "",
      isLoading: false,
      error: "",
      variantIndex: null,
      fileName: ""
    }), [ve, Se] = reactExports.useState(null), [Re, $e] = reactExports.useState(false), [Pe, Te] = reactExports.useState([]), [Ie, jt] = reactExports.useState(false), [ut, it] = reactExports.useState(null), [Je, $t] = reactExports.useState(null), kt = (Bt, gr, Hr) => {
      var _a, _b, _c;
      const Mr = normalizeDocxKeyMapping(Hr), Zr = parseSystemKeyForBuilder(Mr.systemKey), rr = Zr.type === "table" ? (_c = (_b = (_a = v == null ? void 0 : v.variants) == null ? void 0 : _a[Bt]) == null ? void 0 : _b.keys) == null ? void 0 : _c.map(normalizeDocxKeyMapping).find((mr, jr) => {
        if (jr === gr || normalizeDocxTableFilters(mr.filters).length === 0) return false;
        const bn = parseSystemKeyForBuilder(mr.systemKey);
        return bn.type === "table" && bn.tableSource === Zr.tableSource;
      }) : null, Ze = normalizeDocxTableFilters(Mr.filters).length > 0 ? Mr : rr || Mr, Ft = normalizeDocxTableFilters(Ze.filters), tr = Ft.length === 0 ? parseLegacyTableFilters(Zr.legacyTableFilter, Zr.tableSource) : {
        filters: Ft,
        filterMode: Ze.filterMode,
        recognized: true
      };
      ye({
        isOpen: true,
        variantIndex: Bt,
        keyIndex: gr,
        docxKey: Mr.docxKey,
        type: Zr.type,
        simpleKey: Zr.simpleKey,
        tableSource: Zr.tableSource,
        tableField: Zr.tableField,
        tableFormat: Zr.tableFormat,
        tableFormatCustom: Zr.tableFormatCustom,
        tableFilters: tr.filters,
        filterMode: tr.filterMode || Ze.filterMode || "all",
        legacyTableFilter: tr.recognized ? "" : Zr.legacyTableFilter || "",
        formulaExpression: Zr.formulaExpression,
        defaultValue: Mr.defaultValue || "",
        required: Mr.required || false
      });
    }, sr = () => {
      if (Ae.type === "table" ? Ae.tableFilters.find((Zr) => docxFilterNeedsValue(Zr.operator) && String(Zr.value ?? "").trim() === "") : null) {
        alert("\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0438\u0442\u0435 \u043D\u0435\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u043E\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u0435.");
        return;
      }
      const gr = buildSystemKeyFromBuilder(Ae);
      let Hr = Ae.docxKey;
      !Hr && Ae.type === "simple" && Ae.simpleKey ? Hr = Ae.simpleKey.split(".").pop() || Ae.simpleKey : !Hr && Ae.type === "table" && (Hr = `${Ae.tableSource}_${Ae.tableField}`);
      const Mr = {
        systemKey: gr,
        docxKey: Hr,
        defaultValue: Ae.defaultValue,
        required: Ae.required,
        filters: Ae.type === "table" ? normalizeDocxTableFilters(Ae.tableFilters) : [],
        filterMode: Ae.filterMode === "any" ? "any" : "all"
      };
      Ae.type === "table" ? A((Zr) => {
        const rr = [
          ...Zr.variants
        ], Ze = rr[Ae.variantIndex], Ft = {
          filters: Mr.filters,
          filterMode: Mr.filterMode
        }, tr = (Ze.keys || []).map((mr, jr) => {
          if (jr === Ae.keyIndex) return {
            ...mr,
            ...Mr
          };
          const bn = parseSystemKeyForBuilder(normalizeDocxKeyMapping(mr).systemKey);
          return bn.type === "table" && bn.tableSource === Ae.tableSource ? {
            ...mr,
            ...Ft
          } : mr;
        });
        return rr[Ae.variantIndex] = {
          ...Ze,
          keys: tr
        }, {
          ...Zr,
          variants: rr
        };
      }) : or(Ae.variantIndex, Ae.keyIndex, Mr), ye((Zr) => ({
        ...Zr,
        isOpen: false
      }));
    }, Cr = () => {
      const Bt = getTableFilterFields(Ae.tableSource)[0];
      Bt && ye((gr) => ({
        ...gr,
        legacyTableFilter: "",
        tableFilters: [
          ...gr.tableFilters,
          createDocxTableFilter(Bt.value, Bt.type)
        ]
      }));
    }, Ht = (Bt, gr) => {
      ye((Hr) => ({
        ...Hr,
        legacyTableFilter: "",
        tableFilters: Hr.tableFilters.map((Mr) => Mr.id === Bt ? {
          ...Mr,
          ...gr
        } : Mr)
      }));
    }, wr = (Bt) => {
      ye((gr) => ({
        ...gr,
        legacyTableFilter: "",
        tableFilters: gr.tableFilters.filter((Hr) => Hr.id !== Bt)
      }));
    }, cr = (Bt) => {
      var _a;
      const gr = (_a = v == null ? void 0 : v.variants) == null ? void 0 : _a[Bt];
      if (!gr) return;
      const Hr = (gr.keys || []).map((Mr) => ({
        ...Mr
      }));
      A((Mr) => ({
        ...Mr,
        variants: [
          ...Mr.variants,
          {
            name: `${gr.name} (\u043A\u043E\u043F\u0438\u044F)`,
            description: gr.description || "",
            outputFileName: gr.outputFileName ? `${gr.outputFileName}_copy` : "",
            templatePath: gr.templatePath || "",
            language: gr.language || "",
            keys: Hr
          }
        ]
      }));
    }, _r = async () => {
      m(true);
      try {
        const Bt = localStorage.getItem("token") || localStorage.getItem("access_token"), gr = await axios.get(`${API_URL$6}/api/docx/templates`, {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        u(Array.isArray(gr.data) ? gr.data : []);
      } catch (Bt) {
        console.error(Bt), alert("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u044B");
      } finally {
        m(false);
      }
    };
    reactExports.useEffect(() => {
      _r();
    }, []), reactExports.useEffect(() => {
      h === null && we((Bt) => ({
        ...Bt,
        isOpen: false,
        variantIndex: null
      }));
    }, [
      h
    ]);
    const lr = reactExports.useMemo(() => i.map((Bt) => ({
      ...Bt,
      parsedRoles: normalizeDocxRoles(Bt.roles),
      parsedVariants: normalizeDocxVariants(Bt.variants)
    })), [
      i
    ]), dr = reactExports.useMemo(() => {
      const Bt = b.trim().toLowerCase();
      return lr.filter((gr) => {
        const Hr = !Bt || [
          gr.name,
          gr.description,
          gr.page,
          gr.section
        ].filter(Boolean).some((Ze) => String(Ze).toLowerCase().includes(Bt)), Mr = j === "all" || gr.page === j, Zr = S === "all" || gr.parsedRoles.length === 0 || gr.parsedRoles.includes(Number(S));
        return (d === "banking" ? !!gr.internetBanking : !gr.internetBanking) && Hr && Mr && Zr;
      });
    }, [
      lr,
      j,
      S,
      b,
      d
    ]), mn = lr.filter((Bt) => d === "banking" ? !!Bt.internetBanking : !Bt.internetBanking), Rr = mn.reduce((Bt, gr) => Bt + gr.parsedVariants.length, 0), Nr = mn.reduce((Bt, gr) => Bt + gr.parsedVariants.reduce((Hr, Mr) => {
      var _a;
      return Hr + (((_a = Mr.keys) == null ? void 0 : _a.length) || 0);
    }, 0), 0), Wr = reactExports.useMemo(() => {
      const Bt = D.trim().toLowerCase();
      return Bt ? docxDictionary.map((gr) => ({
        ...gr,
        keys: gr.keys.filter((Hr) => [
          Hr.key,
          Hr.description,
          gr.category
        ].filter(Boolean).some((Mr) => String(Mr).toLowerCase().includes(Bt)))
      })).filter((gr) => gr.keys.length > 0) : docxDictionary;
    }, [
      D
    ]), Pr = () => {
      A(d === "banking" ? {
        ...getInitialFormState(),
        page: "InternetBanking",
        section: "overview",
        internetBanking: initialBankingDocx(),
        roles: [],
        pdfRoles: [],
        docxRoles: []
      } : getInitialFormState()), be({}), g("add");
    }, Ir = (Bt) => {
      const gr = normalizeDocxVariants(Bt.variants), Hr = parseDocxJsonField(Bt.conditions || Bt.Conditions, []);
      A({
        ...Bt,
        uniqueIdFormat: Bt.uniqueIdFormat || Bt.UniqueIdFormat || "",
        mobileDocumentType: Bt.mobileDocumentType || Bt.MobileDocumentType || "",
        mobileEnabled: !!(Bt.mobileEnabled ?? Bt.MobileEnabled),
        roles: normalizeDocxRoles(Bt.roles),
        pdfRoles: normalizeDocxRoles(Bt.pdfRoles || Bt.PdfRoles),
        docxRoles: normalizeDocxRoles(Bt.docxRoles || Bt.DocxRoles),
        variants: gr.length > 0 ? gr : [
          getInitialVariant()
        ],
        conditions: Array.isArray(Hr) ? Hr : []
      }), be({}), g("edit");
    }, zr = (Bt, gr) => {
      A((Hr) => {
        const Mr = [
          ...Hr.variants
        ];
        return Mr[Bt] = {
          ...Mr[Bt],
          ...gr
        }, {
          ...Hr,
          variants: Mr
        };
      });
    }, or = (Bt, gr, Hr) => {
      A((Mr) => {
        const Zr = [
          ...Mr.variants
        ], rr = [
          ...Zr[Bt].keys || []
        ];
        return rr[gr] = {
          ...rr[gr],
          ...Hr
        }, Zr[Bt] = {
          ...Zr[Bt],
          keys: rr
        }, {
          ...Mr,
          variants: Zr
        };
      });
    }, Ar = async (Bt) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u0448\u0430\u0431\u043B\u043E\u043D?")) try {
        const gr = localStorage.getItem("token") || localStorage.getItem("access_token");
        await axios.delete(`${API_URL$6}/api/docx/templates/${Bt}`, {
          headers: {
            Authorization: `Bearer ${gr}`
          }
        }), _r();
      } catch (gr) {
        console.error(gr), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0430");
      }
    }, ar = async (Bt, gr) => {
      if (!gr) return;
      const Hr = new FormData();
      Hr.append("template", gr);
      try {
        const Mr = localStorage.getItem("token") || localStorage.getItem("access_token"), Zr = await axios.post(`${API_URL$6}/api/docx/templates/upload`, Hr, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${Mr}`
          }
        });
        zr(Bt, {
          templatePath: Zr.data.url
        }), br(Bt, Zr.data.url, gr);
      } catch (Mr) {
        console.error(Mr), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0444\u0430\u0439\u043B\u0430");
      }
    }, br = async (Bt, gr, Hr) => {
      if (_e.isOpen && _e.variantIndex === Bt && !Hr) {
        we((Mr) => ({
          ...Mr,
          isOpen: false,
          variantIndex: null
        }));
        return;
      }
      we({
        isOpen: true,
        html: "",
        isLoading: true,
        error: "",
        variantIndex: Bt,
        fileName: Hr ? Hr.name : gr ? gr.split("/").pop() : "\u0424\u0430\u0439\u043B"
      });
      try {
        const Mr = localStorage.getItem("token") || localStorage.getItem("access_token");
        let Zr;
        if (Hr) {
          const rr = new FormData();
          rr.append("template", Hr), Zr = await axios.post(`${API_URL$6}/api/docx/templates/preview`, rr, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${Mr}`
            }
          });
        } else Zr = await axios.post(`${API_URL$6}/api/docx/templates/preview`, {
          templatePath: gr
        }, {
          headers: {
            Authorization: `Bearer ${Mr}`
          }
        });
        we((rr) => ({
          ...rr,
          html: Zr.data.html,
          isLoading: false
        }));
      } catch (Mr) {
        console.error("Preview fetch error", Mr), we((Zr) => ({
          ...Zr,
          isLoading: false,
          error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u0435\u0432\u044C\u044E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
        }));
      }
    }, rn = () => {
      A((Bt) => ({
        ...Bt,
        variants: [
          ...Bt.variants,
          {
            ...getInitialVariant(),
            name: `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${Bt.variants.length + 1}`
          }
        ]
      }));
    }, pn = (Bt) => {
      if (v.variants.length <= 1) {
        alert("\u0428\u0430\u0431\u043B\u043E\u043D \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043A\u0430\u043A \u043C\u0438\u043D\u0438\u043C\u0443\u043C \u043E\u0434\u0438\u043D \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438");
        return;
      }
      A((gr) => ({
        ...gr,
        variants: gr.variants.filter((Hr, Mr) => Mr !== Bt)
      }));
    }, Yn = (Bt) => {
      A((gr) => {
        const Hr = [
          ...gr.variants
        ];
        return Hr[Bt] = {
          ...Hr[Bt],
          keys: [
            ...Hr[Bt].keys || [],
            {
              docxKey: "",
              systemKey: "",
              defaultValue: "",
              required: false
            }
          ]
        }, {
          ...gr,
          variants: Hr
        };
      });
    }, Jn = (Bt, gr) => {
      A((Hr) => {
        const Mr = [
          ...Hr.variants
        ];
        return Mr[Bt] = {
          ...Mr[Bt],
          keys: Mr[Bt].keys.filter((Zr, rr) => rr !== gr)
        }, {
          ...Hr,
          variants: Mr
        };
      });
    }, vn = (Bt) => {
      T(Bt), O(""), R(true);
    }, na = (Bt) => {
      M !== null && A((gr) => {
        const Hr = [
          ...gr.variants
        ], Mr = Hr[M], Zr = Mr.keys || [];
        return Zr.some((rr) => normalizeDocxKeyMapping(rr).docxKey === Bt.key) ? (alert("\u042D\u0442\u043E\u0442 DOCX-\u043A\u043B\u044E\u0447 \u0443\u0436\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0434\u0430\u043D\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442"), gr) : (Hr[M] = {
          ...Mr,
          keys: [
            ...Zr,
            {
              docxKey: Bt.key,
              systemKey: Bt.key,
              defaultValue: "",
              required: false
            }
          ]
        }, {
          ...gr,
          variants: Hr
        });
      });
    }, ea = async () => {
      var _a, _b;
      if (!v.name.trim()) {
        alert("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043D\u043E\u043F\u043A\u0438/\u0448\u0430\u0431\u043B\u043E\u043D\u0430");
        return;
      }
      if (!v.page.trim() || !v.section.trim()) {
        alert("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0438 \u0440\u0430\u0437\u0434\u0435\u043B, \u0433\u0434\u0435 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u044C\u0441\u044F \u043A\u043D\u043E\u043F\u043A\u0430");
        return;
      }
      const Bt = [];
      for (let Mr = 0; Mr < v.variants.length; Mr += 1) {
        const Zr = v.variants[Mr];
        if (!Zr.name.trim()) {
          alert(`\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 #${Mr + 1}`);
          return;
        }
        if (!Zr.templatePath) {
          alert(`\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 DOCX-\u0444\u0430\u0439\u043B \u0434\u043B\u044F \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 "${Zr.name}"`);
          return;
        }
        const rr = Array.isArray(Zr.keys) ? Zr.keys : [], Ze = [];
        for (let Ft = 0; Ft < rr.length; Ft += 1) {
          const tr = normalizeDocxKeyMapping(rr[Ft]);
          if (tr.docxKey || tr.systemKey || tr.defaultValue || rr[Ft].required) {
            if (!tr.docxKey || !tr.systemKey) {
              alert(`\u0412 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 "${Zr.name}" \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0438 DOCX-\u043A\u043B\u044E\u0447, \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0432 \u0441\u0442\u0440\u043E\u043A\u0435 #${Ft + 1}`);
              return;
            }
            Ze.push(tr);
          }
        }
        Bt.push({
          ...normalizeDocxVariant({
            ...Zr,
            keys: Ze
          }, Mr)
        });
      }
      if (v.mobileEnabled) {
        if (!v.mobileDocumentType) {
          alert("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F");
          return;
        }
        const Mr = Bt.map((Zr) => String(Zr.language || "").trim().toLowerCase());
        if (Mr.some((Zr) => !Zr)) {
          alert("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u044F\u0437\u044B\u043A \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430");
          return;
        }
        if (new Set(Mr).size !== Mr.length) {
          alert("\u0414\u043B\u044F \u043E\u0434\u043D\u043E\u0433\u043E \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u043B\u044C\u0437\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0434\u0432\u0430 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u0441 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u043C \u044F\u0437\u044B\u043A\u043E\u043C");
          return;
        }
      }
      const Hr = (Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, [])).map((Mr) => ({
        key: String(Mr.key || "").trim(),
        operator: String(Mr.operator || "=").trim(),
        value: String(Mr.value || "").trim()
      })).filter((Mr) => Mr.key);
      try {
        const Mr = localStorage.getItem("token") || localStorage.getItem("access_token"), Zr = {
          ...v,
          roles: v.roles,
          variants: Bt,
          conditions: Hr
        };
        h === "add" ? await axios.post(`${API_URL$6}/api/docx/templates`, Zr, {
          headers: {
            Authorization: `Bearer ${Mr}`
          }
        }) : await axios.put(`${API_URL$6}/api/docx/templates/${v.ID || v.id}`, Zr, {
          headers: {
            Authorization: `Bearer ${Mr}`
          }
        }), g(null), A(null), _r();
      } catch (Mr) {
        console.error(Mr), alert(((_b = (_a = Mr.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0448\u0430\u0431\u043B\u043E\u043D\u0430");
      }
    }, Jr = async (Bt) => {
      it(Bt), $e(true), jt(true), $t(null);
      try {
        const gr = localStorage.getItem("token") || localStorage.getItem("access_token"), Hr = await axios.get(`${API_URL$6}/api/docx/audit?templateId=${Bt.ID || Bt.id}`, {
          headers: {
            Authorization: `Bearer ${gr}`
          }
        });
        Te(Hr.data || []);
      } catch (gr) {
        console.error(gr), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0430\u0443\u0434\u0438\u0442\u0430"), Te([]);
      } finally {
        jt(false);
      }
    }, xn = (Bt) => {
      const gr = Bt.parsedVariants || normalizeDocxVariants(Bt.variants);
      if (gr.length === 0) {
        alert("\u0423 \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u043D\u0435\u0442 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0445 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432 \u0434\u043B\u044F \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438");
        return;
      }
      ne({
        ...Bt,
        parsedVariants: gr
      }), ce(0), ue(createTestInputs(gr[0])), oe(createExternalDocxTestInputs(gr[0])), me(Bt.internetBanking ? "manual" : "external"), Y(true);
    }, ya = (Bt) => {
      const gr = te.parsedVariants || normalizeDocxVariants(te.variants);
      ce(Bt), ue(createTestInputs(gr[Bt])), oe(createExternalDocxTestInputs(gr[Bt]));
    }, Br = async () => {
      var _a, _b, _c, _d, _e2;
      const gr = (te.parsedVariants || normalizeDocxVariants(te.variants))[le];
      if (gr) try {
        const Hr = localStorage.getItem("token") || localStorage.getItem("access_token"), Mr = getVariantDynamicRequirements(gr), Zr = ge === "external" ? buildExternalDocxApiPayload({
          templateId: te.ID || te.id,
          templatePath: gr.templatePath,
          format: "pdf",
          documentType: te.mobileDocumentType || te.MobileDocumentType || "",
          language: gr.language || "ru",
          variantName: gr.name || "",
          inputs: se,
          requirements: Mr
        }) : {
          templatePath: gr.templatePath,
          data: buildDocxPayload(gr, {}, fe, te.uniqueIdFormat || te.UniqueIdFormat),
          format: "pdf"
        };
        if (ge === "external") {
          const jr = validateExternalDocxInputs(Mr, se);
          if (jr.length > 0) {
            alert(`\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F: ${jr.join(", ")}`);
            return;
          }
        }
        xe(true);
        const rr = ge === "external" ? `${API_URL$6}/api/docx/external/generate` : `${API_URL$6}/api/docx/generate`, Ze = await axios.post(rr, Zr, {
          headers: {
            Authorization: `Bearer ${Hr}`,
            "Content-Type": "application/json"
          },
          responseType: "blob"
        }), Ft = window.URL.createObjectURL(new Blob([
          Ze.data
        ])), tr = document.createElement("a"), mr = sanitizeDocxFileName(gr.outputFileName || `${te.name}_${gr.name}`, "generated");
        tr.href = Ft, tr.setAttribute("download", `${mr}.pdf`), document.body.appendChild(tr), tr.click(), tr.remove(), window.URL.revokeObjectURL(Ft);
      } catch (Hr) {
        console.error(Hr);
        let Mr = "\u041E\u0448\u0438\u0431\u043A\u0430 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438 \u0442\u0435\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430";
        if (((_a = Hr.response) == null ? void 0 : _a.data) instanceof Blob) try {
          const Zr = await Hr.response.data.text(), rr = JSON.parse(Zr);
          Mr = rr.error || rr.message || Mr;
        } catch {
        }
        else (((_c = (_b = Hr.response) == null ? void 0 : _b.data) == null ? void 0 : _c.error) || ((_e2 = (_d = Hr.response) == null ? void 0 : _d.data) == null ? void 0 : _e2.message)) && (Mr = Hr.response.data.error || Hr.response.data.message);
        alert(Mr);
      } finally {
        xe(false);
      }
    }, Tn = (Bt) => !Bt || Bt.length === 0 ? jsxRuntimeExports.jsx("span", {
      className: "docx-chip docx-chip--muted",
      children: "\u0412\u0441\u0435 \u0440\u043E\u043B\u0438"
    }) : Bt.map((gr) => jsxRuntimeExports.jsx("span", {
      className: "docx-chip",
      children: getRoleName(gr)
    }, gr)), yr = reactExports.useMemo(() => _e.isOpen ? jsxRuntimeExports.jsxs("aside", {
      className: "docx-preview-aside",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "docx-preview-header",
          children: [
            jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "8px"
              },
              children: [
                jsxRuntimeExports.jsx(Eye, {
                  size: 18,
                  style: {
                    color: "#c8102e"
                  }
                }),
                jsxRuntimeExports.jsxs("span", {
                  style: {
                    fontWeight: "600",
                    fontSize: "14px",
                    color: "var(--text-color)"
                  },
                  children: [
                    "\u041F\u0440\u0435\u0432\u044C\u044E: ",
                    _e.fileName
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("button", {
              type: "button",
              className: "docx-icon-btn",
              onClick: () => we((Bt) => ({
                ...Bt,
                isOpen: false
              })),
              title: "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0440\u0435\u0432\u044C\u044E",
              children: jsxRuntimeExports.jsx(X$1, {
                size: 16
              })
            })
          ]
        }),
        jsxRuntimeExports.jsx("div", {
          className: "docx-preview-body",
          children: _e.isLoading ? jsxRuntimeExports.jsxs("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              minHeight: "300px",
              gap: "12px",
              color: "#6b7280"
            },
            children: [
              jsxRuntimeExports.jsx("div", {
                className: "docx-spinner"
              }),
              jsxRuntimeExports.jsx("span", {
                children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u0440\u0435\u0432\u044C\u044E..."
              })
            ]
          }) : _e.error ? jsxRuntimeExports.jsxs("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              minHeight: "300px",
              gap: "8px",
              color: "var(--error-color)"
            },
            children: [
              jsxRuntimeExports.jsx(TriangleAlert, {
                size: 32
              }),
              jsxRuntimeExports.jsx("span", {
                children: _e.error
              })
            ]
          }) : jsxRuntimeExports.jsx("div", {
            className: "docx-html-container",
            dangerouslySetInnerHTML: {
              __html: _e.html
            }
          })
        })
      ]
    }) : null, [
      _e.isOpen,
      _e.isLoading,
      _e.error,
      _e.html,
      _e.fileName
    ]);
    return jsxRuntimeExports.jsxs("div", {
      className: "docx-page",
      children: [
        jsxRuntimeExports.jsx("datalist", {
          id: "docx-system-keys",
          children: dictionaryItems.map((Bt) => jsxRuntimeExports.jsx("option", {
            value: Bt.key,
            children: Bt.description
          }, Bt.key))
        }),
        h === null && jsxRuntimeExports.jsxs("div", {
          className: "docx-page__container",
          children: [
            jsxRuntimeExports.jsxs("section", {
              className: "docx-toolbar",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-toolbar__copy",
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      className: "docx-eyebrow",
                      children: "DOCX generator"
                    }),
                    jsxRuntimeExports.jsx("h1", {
                      children: "\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438 \u0444\u0430\u0439\u043B\u043E\u0432"
                    }),
                    jsxRuntimeExports.jsx("p", {
                      children: "\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0439\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438, \u0440\u043E\u043B\u044F\u043C\u0438, \u043C\u0435\u0441\u0442\u043E\u043C \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F, DOCX-\u0444\u0430\u0439\u043B\u0430\u043C\u0438 \u0438 \u043A\u043B\u044E\u0447\u0430\u043C\u0438 \u043F\u043E\u0434\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0438\u0437 \u0441\u0438\u0441\u0442\u0435\u043C\u044B."
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "docx-btn docx-btn--primary",
                  onClick: Pr,
                  children: [
                    jsxRuntimeExports.jsx(Plus$1, {
                      size: 18
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              role: "tablist",
              "aria-label": "\u041A\u0430\u043D\u0430\u043B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432",
              style: {
                display: "flex",
                gap: 8,
                marginBottom: 16
              },
              children: [
                [
                  "daily",
                  "Activ Daily"
                ],
                [
                  "banking",
                  "\u0418\u043D\u0442\u0435\u0440\u043D\u0435\u0442-\u0431\u0430\u043D\u043A\u0438\u043D\u0433"
                ]
              ].map(([Bt, gr]) => jsxRuntimeExports.jsx("button", {
                type: "button",
                role: "tab",
                "aria-selected": d === Bt,
                className: `docx-btn ${d === Bt ? "docx-btn--primary" : "docx-btn--secondary"}`,
                onClick: () => {
                  f(Bt), w("all"), C("all");
                },
                children: gr
              }, Bt))
            }),
            jsxRuntimeExports.jsxs("section", {
              className: "docx-stats-grid",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-stat-card",
                  children: [
                    jsxRuntimeExports.jsx(FileText, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0428\u0430\u0431\u043B\u043E\u043D\u044B"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: mn.length
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-stat-card",
                  children: [
                    jsxRuntimeExports.jsx(Layers, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0412\u0430\u0440\u0438\u0430\u043D\u0442\u044B \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: Rr
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-stat-card",
                  children: [
                    jsxRuntimeExports.jsx(MousePointerClick, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u041C\u0435\u0441\u0442\u0430 \u043F\u043E\u043A\u0430\u0437\u0430"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: d === "banking" ? IB_DOCX_PLACEMENTS.length : BUTTON_PLACEMENTS.length - 1
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-stat-card",
                  children: [
                    jsxRuntimeExports.jsx(FileJson, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "JSON \u043A\u043B\u044E\u0447\u0438"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: dictionaryItems.length
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-stat-card",
                  children: [
                    jsxRuntimeExports.jsx(Database, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u041C\u0430\u043F\u043F\u0438\u043D\u0433\u0438"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: Nr
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("section", {
              className: "docx-controls-card",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-search-field",
                  children: [
                    jsxRuntimeExports.jsx(Search$1, {
                      size: 18
                    }),
                    jsxRuntimeExports.jsx("input", {
                      type: "text",
                      placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044E, \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435, \u0440\u0430\u0437\u0434\u0435\u043B\u0443 \u0438\u043B\u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044E",
                      value: b,
                      onChange: (Bt) => E(Bt.target.value)
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(CustomSelect$1, {
                  value: j,
                  onChange: (Bt) => w(Bt),
                  options: [
                    {
                      value: "all",
                      label: "\u0412\u0441\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"
                    },
                    ...[
                      ...new Set((d === "banking" ? IB_DOCX_PLACEMENTS : BUTTON_PLACEMENTS).filter((Bt) => Bt.page).map((Bt) => Bt.page))
                    ].map((Bt) => ({
                      value: Bt,
                      label: Bt
                    }))
                  ]
                }),
                d === "daily" && jsxRuntimeExports.jsx(CustomSelect$1, {
                  value: S,
                  onChange: (Bt) => C(Bt),
                  options: [
                    {
                      value: "all",
                      label: "\u0412\u0441\u0435 \u0440\u043E\u043B\u0438"
                    },
                    ...SYSTEM_ROLES.map((Bt) => ({
                      value: String(Bt.id),
                      label: Bt.name
                    }))
                  ]
                })
              ]
            }),
            p ? jsxRuntimeExports.jsxs("div", {
              className: "docx-empty-state",
              children: [
                jsxRuntimeExports.jsx(LoaderCircle, {
                  className: "docx-spin",
                  size: 34
                }),
                jsxRuntimeExports.jsx("strong", {
                  children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432"
                }),
                jsxRuntimeExports.jsx("span", {
                  children: "\u041F\u043E\u043B\u0443\u0447\u0430\u0435\u043C \u0440\u0430\u043D\u0435\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438."
                })
              ]
            }) : dr.length === 0 ? jsxRuntimeExports.jsxs("div", {
              className: "docx-empty-state",
              children: [
                jsxRuntimeExports.jsx(FileText, {
                  size: 42
                }),
                jsxRuntimeExports.jsx("strong", {
                  children: "\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
                }),
                jsxRuntimeExports.jsx("span", {
                  children: "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043D\u043E\u0432\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D \u0438\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u0444\u0438\u043B\u044C\u0442\u0440\u044B \u043F\u043E\u0438\u0441\u043A\u0430."
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "docx-btn docx-btn--primary",
                  onClick: Pr,
                  children: [
                    jsxRuntimeExports.jsx(Plus$1, {
                      size: 18
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D"
                    })
                  ]
                })
              ]
            }) : jsxRuntimeExports.jsx("section", {
              className: "docx-template-grid",
              children: dr.map((Bt) => {
                const gr = getPlacement(Bt.page, Bt.section);
                return jsxRuntimeExports.jsxs(motion.article, {
                  layout: true,
                  initial: {
                    opacity: 0,
                    y: 10
                  },
                  animate: {
                    opacity: 1,
                    y: 0
                  },
                  className: "docx-template-card",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "docx-template-card__head",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "docx-card-kicker",
                              children: gr.group
                            }),
                            jsxRuntimeExports.jsx("h2", {
                              children: Bt.name
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("span", {
                          className: "docx-count-badge",
                          children: [
                            Bt.parsedVariants.length,
                            " ",
                            Bt.parsedVariants.length === 1 ? "\u0432\u0430\u0440\u0438\u0430\u043D\u0442" : "\u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430"
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("p", {
                      className: "docx-template-description",
                      children: Bt.description || "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E"
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "docx-placement-preview",
                      children: [
                        jsxRuntimeExports.jsx(MapPin, {
                          size: 16
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsx("strong", {
                              children: gr.title
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: gr.hint
                            }),
                            jsxRuntimeExports.jsxs("code", {
                              children: [
                                Bt.page,
                                " / ",
                                Bt.section
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "docx-card-meta",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "docx-meta-label",
                              children: Bt.internetBanking ? "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044F \u0432 \u0418\u0411" : "\u0420\u043E\u043B\u0438"
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-chip-list",
                              children: Bt.internetBanking ? Bt.internetBanking.enabled ? "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \xB7 \u043F\u043E \u043F\u0440\u0430\u0432\u0430\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u0430" : "\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430" : Tn(Bt.parsedRoles)
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "docx-meta-label",
                              children: "\u0412\u0430\u0440\u0438\u0430\u043D\u0442\u044B"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-variant-mini-list",
                              children: [
                                Bt.parsedVariants.slice(0, 3).map((Hr, Mr) => {
                                  var _a;
                                  return jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      Hr.name,
                                      " \xB7 ",
                                      ((_a = Hr.keys) == null ? void 0 : _a.length) || 0,
                                      " \u043A\u043B\u044E\u0447."
                                    ]
                                  }, `${Hr.name}-${Mr}`);
                                }),
                                Bt.parsedVariants.length > 3 && jsxRuntimeExports.jsxs("span", {
                                  children: [
                                    "+",
                                    Bt.parsedVariants.length - 3,
                                    " \u0435\u0449\u0435"
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        Bt.conditions && parseDocxJsonField(Bt.conditions, []).length > 0 && jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsxs("span", {
                              className: "docx-meta-label",
                              children: [
                                "\u0423\u0441\u043B\u043E\u0432\u0438\u044F (",
                                parseDocxJsonField(Bt.conditions, []).length,
                                ")"
                              ]
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-variant-mini-list",
                              children: parseDocxJsonField(Bt.conditions, []).map((Hr, Mr) => jsxRuntimeExports.jsxs("span", {
                                children: [
                                  jsxRuntimeExports.jsx("code", {
                                    children: Hr.key
                                  }),
                                  " ",
                                  Hr.operator,
                                  " ",
                                  jsxRuntimeExports.jsx("code", {
                                    children: Hr.value
                                  })
                                ]
                              }, Mr))
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "docx-card-actions",
                      children: [
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          className: "docx-btn docx-btn--secondary",
                          onClick: () => Ir(Bt),
                          children: [
                            jsxRuntimeExports.jsx(Pen, {
                              size: 16
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          className: "docx-btn docx-btn--accent",
                          onClick: () => xn(Bt),
                          children: [
                            jsxRuntimeExports.jsx(Play, {
                              size: 16
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0422\u0435\u0441\u0442"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          className: "docx-btn docx-btn--primary",
                          onClick: () => Se(Bt),
                          children: [
                            jsxRuntimeExports.jsx(FileJson, {
                              size: 16
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: "API Docs"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          className: "docx-btn docx-btn--secondary",
                          onClick: () => Jr(Bt),
                          children: [
                            jsxRuntimeExports.jsx(Clock, {
                              size: 16
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("button", {
                          type: "button",
                          className: "docx-icon-btn docx-icon-btn--danger",
                          onClick: () => Ar(Bt.ID || Bt.id),
                          title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",
                          children: jsxRuntimeExports.jsx(Trash2, {
                            size: 16
                          })
                        })
                      ]
                    })
                  ]
                }, Bt.ID || Bt.id);
              })
            })
          ]
        }),
        h !== null && v && jsxRuntimeExports.jsxs("div", {
          className: "docx-builder-shell",
          children: [
            jsxRuntimeExports.jsxs("button", {
              type: "button",
              className: "docx-back-btn",
              onClick: () => g(null),
              children: [
                jsxRuntimeExports.jsx(ArrowLeft, {
                  size: 18
                }),
                jsxRuntimeExports.jsx("span", {
                  children: "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0448\u0430\u0431\u043B\u043E\u043D\u0430\u043C"
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "docx-builder-header",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      className: "docx-eyebrow",
                      children: h === "add" ? "\u041D\u043E\u0432\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D" : "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"
                    }),
                    jsxRuntimeExports.jsx("h1", {
                      children: h === "add" ? "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438 DOCX" : v.name
                    }),
                    jsxRuntimeExports.jsx("p", {
                      children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443, \u0440\u043E\u043B\u0438, \u043C\u0435\u0441\u0442\u043E \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0432\u043E\u0439 DOCX \u0438 \u0437\u0430\u0434\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u043A\u043B\u044E\u0447\u0438."
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "docx-btn docx-btn--primary",
                  onClick: ea,
                  children: [
                    jsxRuntimeExports.jsx(Save, {
                      size: 18
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "docx-builder-layout",
              style: {
                gridTemplateColumns: _e.isOpen ? "minmax(0, 1.15fr) minmax(0, 0.85fr) 320px" : "minmax(0, 1fr) 320px",
                transition: "grid-template-columns 0.3s ease"
              },
              children: [
                jsxRuntimeExports.jsxs("main", {
                  className: "docx-builder-main",
                  children: [
                    jsxRuntimeExports.jsxs("section", {
                      className: "docx-editor-card",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-section-title",
                          children: [
                            jsxRuntimeExports.jsx(Info, {
                              size: 18
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              children: [
                                jsxRuntimeExports.jsx("h2", {
                                  children: "\u041A\u043D\u043E\u043F\u043A\u0430 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"
                                }),
                                jsxRuntimeExports.jsx("p", {
                                  children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0431\u0443\u0434\u0435\u0442 \u0432\u0438\u0434\u043D\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u043A\u0430\u043D\u0430\u043B\u0430."
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-form-grid",
                          children: [
                            jsxRuntimeExports.jsxs("label", {
                              className: "docx-field",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043D\u043E\u043F\u043A\u0438 *"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "text",
                                  value: v.name,
                                  onChange: (Bt) => A({
                                    ...v,
                                    name: Bt.target.value
                                  }),
                                  placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0421\u043F\u0440\u0430\u0432\u043A\u0430 \u043E \u043A\u0440\u0435\u0434\u0438\u0442\u0435"
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsxs("label", {
                              className: "docx-field",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 / \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "text",
                                  value: v.description,
                                  onChange: (Bt) => A({
                                    ...v,
                                    description: Bt.target.value
                                  }),
                                  placeholder: "\u041F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430"
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsxs("label", {
                              className: "docx-field",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u0424\u043E\u0440\u043C\u0430\u0442 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043D\u043E\u043C\u0435\u0440\u0430 (uniqueId)"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "text",
                                  value: v.uniqueIdFormat || "",
                                  onChange: (Bt) => A({
                                    ...v,
                                    uniqueIdFormat: Bt.target.value
                                  }),
                                  placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: YYYYMMDD-RAND-SEQ"
                                }),
                                jsxRuntimeExports.jsxs("small", {
                                  style: {
                                    color: "#6b7280",
                                    marginTop: "4px",
                                    fontSize: "11px"
                                  },
                                  children: [
                                    "\u0424\u043E\u0440\u043C\u0430\u0442 \u0434\u043B\u044F system.uniqueId. \u0422\u043E\u043A\u0435\u043D\u044B: ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "YYYY"
                                    }),
                                    " (\u0433\u043E\u0434), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "YY"
                                    }),
                                    " (\u0433\u043E\u0434 2 \u0437\u043D\u0430\u043A\u0430), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "MM"
                                    }),
                                    " (\u043C\u0435\u0441\u044F\u0446), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "DD"
                                    }),
                                    " (\u0434\u0435\u043D\u044C), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "HH"
                                    }),
                                    " (\u0447\u0430\u0441\u044B), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "mm"
                                    }),
                                    " (\u043C\u0438\u043D\u0443\u0442\u044B), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "ss"
                                    }),
                                    " (\u0441\u0435\u043A\u0443\u043D\u0434\u044B), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "RAND"
                                    }),
                                    " (\u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 4 \u0446\u0438\u0444\u0440\u044B), ",
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "SEQ"
                                    }),
                                    " (\u0445\u0432\u043E\u0441\u0442 \u0442\u0430\u0439\u043C\u0441\u0442\u0430\u043C\u043F\u0430 6 \u0446\u0438\u0444\u0440)."
                                  ]
                                })
                              ]
                            }),
                            !v.internetBanking && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                              children: [
                                jsxRuntimeExports.jsxs("label", {
                                  className: "docx-field",
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      children: "\u0422\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F"
                                    }),
                                    jsxRuntimeExports.jsx(CustomSelect$1, {
                                      value: v.mobileDocumentType || "",
                                      onChange: (Bt) => A({
                                        ...v,
                                        mobileDocumentType: Bt,
                                        mobileEnabled: !!Bt
                                      }),
                                      options: MOBILE_DOCUMENT_TYPES,
                                      placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                                    }),
                                    jsxRuntimeExports.jsx("small", {
                                      style: {
                                        color: "#6b7280",
                                        marginTop: "4px",
                                        fontSize: "11px"
                                      },
                                      children: "\u041E\u0434\u0438\u043D \u0442\u0438\u043F \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u043A \u043E\u0434\u043D\u043E\u043C\u0443 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u043C\u0443 \u0448\u0430\u0431\u043B\u043E\u043D\u0443."
                                    })
                                  ]
                                }),
                                jsxRuntimeExports.jsxs("label", {
                                  className: "docx-field",
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      children: "\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u043C\u0443 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044E"
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      style: {
                                        minHeight: "42px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "10px"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsx("input", {
                                          type: "checkbox",
                                          checked: !!v.mobileEnabled,
                                          disabled: !v.mobileDocumentType,
                                          onChange: (Bt) => A({
                                            ...v,
                                            mobileEnabled: Bt.target.checked
                                          }),
                                          style: {
                                            width: "18px",
                                            height: "18px"
                                          }
                                        }),
                                        jsxRuntimeExports.jsx("span", {
                                          style: {
                                            color: "#475569",
                                            fontSize: "13px"
                                          },
                                          children: v.mobileEnabled ? "\u0412\u043A\u043B\u044E\u0447\u0435\u043D \u0432 \u0443\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u043E\u043C API" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D"
                                        })
                                      ]
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    v.internetBanking ? jsxRuntimeExports.jsx(InternetBankingDocxSettings, {
                      template: v,
                      onChange: A
                    }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsxs("section", {
                          className: "docx-editor-card",
                          children: [
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-section-title",
                              children: [
                                jsxRuntimeExports.jsx(MousePointerClick, {
                                  size: 18
                                }),
                                jsxRuntimeExports.jsxs("div", {
                                  children: [
                                    jsxRuntimeExports.jsx("h2", {
                                      children: "\u0413\u0434\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0443"
                                    }),
                                    jsxRuntimeExports.jsx("p", {
                                      children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0438 \u0440\u0430\u0437\u0434\u0435\u043B. \u042D\u0442\u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0434\u043E\u043B\u0436\u043D\u044B \u0441\u043E\u0432\u043F\u0430\u0441\u0442\u044C \u0441 DynamicDocxButtons."
                                    })
                                  ]
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-placement-grid",
                              children: BUTTON_PLACEMENTS.map((Bt) => {
                                const gr = Bt.id === "custom" ? !BUTTON_PLACEMENTS.some((Hr) => Hr.id !== "custom" && Hr.page === v.page && Hr.section === v.section) : Bt.page === v.page && Bt.section === v.section;
                                return jsxRuntimeExports.jsxs("button", {
                                  type: "button",
                                  className: `docx-placement-option ${gr ? "is-active" : ""}`,
                                  onClick: () => A({
                                    ...v,
                                    page: Bt.page || v.page,
                                    section: Bt.section || v.section
                                  }),
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      children: Bt.group
                                    }),
                                    jsxRuntimeExports.jsx("strong", {
                                      children: Bt.title
                                    }),
                                    jsxRuntimeExports.jsx("small", {
                                      children: Bt.hint
                                    })
                                  ]
                                }, Bt.id);
                              })
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-form-grid docx-form-grid--compact",
                              children: [
                                jsxRuntimeExports.jsxs("label", {
                                  className: "docx-field",
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      children: "Page *"
                                    }),
                                    jsxRuntimeExports.jsx("input", {
                                      type: "text",
                                      value: v.page,
                                      onChange: (Bt) => A({
                                        ...v,
                                        page: Bt.target.value
                                      }),
                                      placeholder: "CreditDetails"
                                    })
                                  ]
                                }),
                                jsxRuntimeExports.jsxs("label", {
                                  className: "docx-field",
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      children: "Section *"
                                    }),
                                    jsxRuntimeExports.jsx("input", {
                                      type: "text",
                                      value: v.section,
                                      onChange: (Bt) => A({
                                        ...v,
                                        section: Bt.target.value
                                      }),
                                      placeholder: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u0438 \u0433\u0440\u0430\u0444\u0438\u043A \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439"
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("section", {
                          className: "docx-editor-card",
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-section-title docx-section-title--with-action",
                              style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "16px",
                                alignItems: "stretch"
                              },
                              children: jsxRuntimeExports.jsxs("div", {
                                style: {
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center"
                                },
                                children: [
                                  jsxRuntimeExports.jsxs("div", {
                                    className: "docx-section-title__copy",
                                    children: [
                                      jsxRuntimeExports.jsx(Settings2, {
                                        size: 18
                                      }),
                                      jsxRuntimeExports.jsxs("div", {
                                        children: [
                                          jsxRuntimeExports.jsx("h2", {
                                            children: "\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430 \u043A\u043D\u043E\u043F\u043A\u0438"
                                          }),
                                          jsxRuntimeExports.jsx("p", {
                                            children: "\u041A\u043D\u043E\u043F\u043A\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0435\u0441\u043B\u0438 \u0432\u0441\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F (\u043D\u0430 \u043E\u0441\u043D\u043E\u0432\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u044B)."
                                          })
                                        ]
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("button", {
                                    type: "button",
                                    className: "docx-btn docx-btn--secondary",
                                    onClick: () => {
                                      const Bt = Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, []);
                                      A({
                                        ...v,
                                        conditions: [
                                          ...Bt,
                                          {
                                            key: "",
                                            operator: "=",
                                            value: ""
                                          }
                                        ]
                                      });
                                    },
                                    children: [
                                      jsxRuntimeExports.jsx(Plus$1, {
                                        size: 16
                                      }),
                                      jsxRuntimeExports.jsx("span", {
                                        children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435"
                                      })
                                    ]
                                  })
                                ]
                              })
                            }),
                            (() => {
                              const Bt = Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, []);
                              return Bt.length === 0 ? jsxRuntimeExports.jsxs("div", {
                                className: "docx-mapping-empty",
                                style: {
                                  padding: "20px 0"
                                },
                                children: [
                                  jsxRuntimeExports.jsx(Info, {
                                    size: 20
                                  }),
                                  jsxRuntimeExports.jsx("span", {
                                    children: "\u041D\u0435\u0442 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0445 \u0443\u0441\u043B\u043E\u0432\u0438\u0439. \u041A\u043D\u043E\u043F\u043A\u0430 \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C\u0441\u044F \u0432\u0441\u0435\u0433\u0434\u0430."
                                  })
                                ]
                              }) : jsxRuntimeExports.jsxs("div", {
                                className: "docx-mapping-table",
                                style: {
                                  marginTop: "12px"
                                },
                                children: [
                                  jsxRuntimeExports.jsxs("div", {
                                    className: "docx-mapping-row docx-mapping-row--head",
                                    style: {
                                      gridTemplateColumns: "1fr 120px 1fr 50px"
                                    },
                                    children: [
                                      jsxRuntimeExports.jsx("span", {
                                        children: "\u0421\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439/JSON \u043A\u043B\u044E\u0447"
                                      }),
                                      jsxRuntimeExports.jsx("span", {
                                        children: "\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435"
                                      }),
                                      jsxRuntimeExports.jsx("span", {
                                        children: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435"
                                      }),
                                      jsxRuntimeExports.jsx("span", {})
                                    ]
                                  }),
                                  Bt.map((gr, Hr) => {
                                    const Mr = getDictionaryItem(gr.key);
                                    return jsxRuntimeExports.jsxs("div", {
                                      className: "docx-mapping-row",
                                      style: {
                                        gridTemplateColumns: "1fr 120px 1fr 50px"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsxs("label", {
                                          className: "docx-field docx-field--small",
                                          children: [
                                            jsxRuntimeExports.jsx("input", {
                                              type: "text",
                                              list: "docx-system-keys",
                                              value: gr.key || "",
                                              onChange: (Zr) => {
                                                const rr = [
                                                  ...Bt
                                                ];
                                                rr[Hr] = {
                                                  ...rr[Hr],
                                                  key: Zr.target.value
                                                }, A({
                                                  ...v,
                                                  conditions: rr
                                                });
                                              },
                                              placeholder: "client.fullName \u0438\u043B\u0438 system.currentYear"
                                            }),
                                            Mr && jsxRuntimeExports.jsx("small", {
                                              children: Mr.description
                                            })
                                          ]
                                        }),
                                        jsxRuntimeExports.jsx("div", {
                                          className: "docx-field docx-field--small",
                                          children: jsxRuntimeExports.jsx(CustomSelect$1, {
                                            value: gr.operator || "=",
                                            onChange: (Zr) => {
                                              const rr = [
                                                ...Bt
                                              ];
                                              rr[Hr] = {
                                                ...rr[Hr],
                                                operator: Zr
                                              }, A({
                                                ...v,
                                                conditions: rr
                                              });
                                            },
                                            options: [
                                              {
                                                value: "=",
                                                label: "="
                                              },
                                              {
                                                value: "!=",
                                                label: "!="
                                              },
                                              {
                                                value: ">",
                                                label: ">"
                                              },
                                              {
                                                value: "<",
                                                label: "<"
                                              },
                                              {
                                                value: ">=",
                                                label: ">="
                                              },
                                              {
                                                value: "<=",
                                                label: "<="
                                              }
                                            ],
                                            style: {
                                              width: "100%"
                                            }
                                          })
                                        }),
                                        jsxRuntimeExports.jsx("label", {
                                          className: "docx-field docx-field--small",
                                          children: jsxRuntimeExports.jsx("input", {
                                            type: "text",
                                            value: gr.value || "",
                                            onChange: (Zr) => {
                                              const rr = [
                                                ...Bt
                                              ];
                                              rr[Hr] = {
                                                ...rr[Hr],
                                                value: Zr.target.value
                                              }, A({
                                                ...v,
                                                conditions: rr
                                              });
                                            },
                                            placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 2026"
                                          })
                                        }),
                                        jsxRuntimeExports.jsx("div", {
                                          style: {
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center"
                                          },
                                          children: jsxRuntimeExports.jsx("button", {
                                            type: "button",
                                            className: "docx-icon-btn docx-icon-btn--danger",
                                            onClick: () => {
                                              const Zr = Bt.filter((rr, Ze) => Ze !== Hr);
                                              A({
                                                ...v,
                                                conditions: Zr
                                              });
                                            },
                                            title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435",
                                            children: jsxRuntimeExports.jsx(X$1, {
                                              size: 16
                                            })
                                          })
                                        })
                                      ]
                                    }, Hr);
                                  })
                                ]
                              });
                            })()
                          ]
                        }),
                        jsxRuntimeExports.jsxs("section", {
                          className: "docx-editor-card",
                          children: [
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-section-title",
                              children: [
                                jsxRuntimeExports.jsx(Shield, {
                                  size: 18
                                }),
                                jsxRuntimeExports.jsxs("div", {
                                  children: [
                                    jsxRuntimeExports.jsx("h2", {
                                      children: "\u041A\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u043A\u043D\u043E\u043F\u043A\u0443"
                                    }),
                                    jsxRuntimeExports.jsx("p", {
                                      children: "\u0415\u0441\u043B\u0438 \u0440\u043E\u043B\u0438 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u0442\u044C, \u043A\u043D\u043E\u043F\u043A\u0430 \u0431\u0443\u0434\u0435\u0442 \u0441\u0447\u0438\u0442\u0430\u0442\u044C\u0441\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0439 \u0432\u0441\u0435\u043C \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u043E\u0432\u0430\u043D\u043D\u044B\u043C."
                                    })
                                  ]
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-roles-grid",
                              children: SYSTEM_ROLES.map((Bt) => {
                                const gr = v.roles.includes(Bt.id);
                                return jsxRuntimeExports.jsxs("button", {
                                  type: "button",
                                  className: `docx-role-toggle ${gr ? "is-active" : ""}`,
                                  onClick: () => {
                                    const Hr = gr ? v.roles.filter((Mr) => Mr !== Bt.id) : [
                                      ...v.roles,
                                      Bt.id
                                    ];
                                    A({
                                      ...v,
                                      roles: Hr
                                    });
                                  },
                                  children: [
                                    gr && jsxRuntimeExports.jsx(Check, {
                                      size: 14
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      children: Bt.name
                                    })
                                  ]
                                }, Bt.id);
                              })
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("section", {
                      className: "docx-editor-card",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-section-title docx-section-title--with-action",
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            alignItems: "stretch"
                          },
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              style: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                              },
                              children: jsxRuntimeExports.jsxs("div", {
                                className: "docx-section-title__copy",
                                children: [
                                  jsxRuntimeExports.jsx(Layers, {
                                    size: 18
                                  }),
                                  jsxRuntimeExports.jsxs("div", {
                                    children: [
                                      jsxRuntimeExports.jsx("h2", {
                                        children: "\u0412\u0430\u0440\u0438\u0430\u043D\u0442\u044B \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"
                                      }),
                                      jsxRuntimeExports.jsx("p", {
                                        children: "\u041E\u0434\u0438\u043D \u0448\u0430\u0431\u043B\u043E\u043D-\u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E DOCX-\u0444\u0430\u0439\u043B\u043E\u0432 \u043D\u0430 \u0432\u044B\u0431\u043E\u0440."
                                      })
                                    ]
                                  })
                                ]
                              })
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-mapping-actions",
                              style: {
                                display: "flex",
                                gap: "12px",
                                flexWrap: "wrap",
                                alignItems: "center",
                                borderTop: "1px solid #f3f4f6",
                                paddingTop: "12px"
                              },
                              children: [
                                jsxRuntimeExports.jsx("button", {
                                  type: "button",
                                  className: "docx-btn docx-btn--secondary",
                                  onClick: () => {
                                    const Bt = {};
                                    v.variants.forEach((gr, Hr) => {
                                      Bt[Hr] = true;
                                    }), be(Bt);
                                  },
                                  children: "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0441\u0435"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  type: "button",
                                  className: "docx-btn docx-btn--secondary",
                                  onClick: () => be({}),
                                  children: "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0441\u0435"
                                }),
                                jsxRuntimeExports.jsxs("button", {
                                  type: "button",
                                  className: "docx-btn docx-btn--secondary",
                                  onClick: rn,
                                  children: [
                                    jsxRuntimeExports.jsx(CirclePlus, {
                                      size: 16
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442"
                                    })
                                  ]
                                }),
                                v.variants.length > 0 && jsxRuntimeExports.jsxs("div", {
                                  className: "docx-inherit-selector",
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    marginLeft: "auto"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      style: {
                                        fontSize: "13px",
                                        color: "#6b7280"
                                      },
                                      children: "\u041D\u0430\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u044C \u0438\u0437:"
                                    }),
                                    jsxRuntimeExports.jsx(CustomSelect$1, {
                                      value: "",
                                      placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442...",
                                      onChange: (Bt) => {
                                        Bt !== "" && cr(Number(Bt));
                                      },
                                      options: [
                                        {
                                          value: "",
                                          label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442..."
                                        },
                                        ...v.variants.map((Bt, gr) => ({
                                          value: String(gr),
                                          label: `${gr + 1}. ${Bt.name || `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${gr + 1}`}`
                                        }))
                                      ],
                                      style: {
                                        minWidth: "200px"
                                      }
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("div", {
                          className: "docx-variant-list",
                          children: v.variants.map((Bt, gr) => {
                            var _a;
                            return jsxRuntimeExports.jsxs("article", {
                              className: "docx-variant-card",
                              children: [
                                jsxRuntimeExports.jsxs("div", {
                                  className: "docx-variant-card__header",
                                  style: {
                                    marginBottom: ie[gr] ? "0px" : "16px"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsx("div", {
                                      className: "docx-variant-number",
                                      children: gr + 1
                                    }),
                                    ie[gr] ? jsxRuntimeExports.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        flex: 1,
                                        alignItems: "center",
                                        gap: "12px",
                                        marginLeft: "12px"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsx("strong", {
                                          style: {
                                            fontSize: "16px"
                                          },
                                          children: Bt.name || `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${gr + 1}`
                                        }),
                                        jsxRuntimeExports.jsxs("span", {
                                          style: {
                                            color: "#6b7280",
                                            fontSize: "13px"
                                          },
                                          children: [
                                            Bt.templatePath ? Bt.templatePath.split("/").pop() : "\u0424\u0430\u0439\u043B \u043D\u0435 \u043F\u0440\u0438\u043A\u0440\u0435\u043F\u043B\u0435\u043D",
                                            " \xB7 ",
                                            ((_a = Bt.keys) == null ? void 0 : _a.length) || 0,
                                            " \u043A\u043B\u044E\u0447\u0435\u0439"
                                          ]
                                        })
                                      ]
                                    }) : jsxRuntimeExports.jsxs("div", {
                                      className: "docx-variant-title-fields",
                                      children: [
                                        jsxRuntimeExports.jsxs("label", {
                                          className: "docx-field",
                                          children: [
                                            jsxRuntimeExports.jsx("span", {
                                              children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 *"
                                            }),
                                            jsxRuntimeExports.jsx("input", {
                                              type: "text",
                                              value: Bt.name,
                                              onChange: (Hr) => zr(gr, {
                                                name: Hr.target.value
                                              }),
                                              placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0414\u043B\u044F \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043B\u0438\u0446\u0430"
                                            })
                                          ]
                                        }),
                                        jsxRuntimeExports.jsxs("label", {
                                          className: "docx-field",
                                          children: [
                                            jsxRuntimeExports.jsx("span", {
                                              children: "\u0418\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u043F\u0440\u0438 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0438"
                                            }),
                                            jsxRuntimeExports.jsx("input", {
                                              type: "text",
                                              value: Bt.outputFileName || "",
                                              onChange: (Hr) => zr(gr, {
                                                outputFileName: Hr.target.value
                                              }),
                                              placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: credit_certificate"
                                            })
                                          ]
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsx("button", {
                                      type: "button",
                                      className: "docx-btn docx-btn--secondary",
                                      onClick: () => be((Hr) => ({
                                        ...Hr,
                                        [gr]: !Hr[gr]
                                      })),
                                      style: {
                                        marginLeft: "auto",
                                        marginRight: "8px",
                                        padding: "6px 12px",
                                        minWidth: "100px"
                                      },
                                      children: ie[gr] ? "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C" : "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"
                                    }),
                                    v.variants.length > 1 && jsxRuntimeExports.jsx("button", {
                                      type: "button",
                                      className: "docx-icon-btn docx-icon-btn--danger",
                                      onClick: () => pn(gr),
                                      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442",
                                      children: jsxRuntimeExports.jsx(Trash2, {
                                        size: 16
                                      })
                                    })
                                  ]
                                }),
                                !ie[gr] && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                  children: [
                                    jsxRuntimeExports.jsxs("label", {
                                      className: "docx-field",
                                      children: [
                                        jsxRuntimeExports.jsx("span", {
                                          children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430"
                                        }),
                                        jsxRuntimeExports.jsx("input", {
                                          type: "text",
                                          value: Bt.description || "",
                                          onChange: (Hr) => zr(gr, {
                                            description: Hr.target.value
                                          }),
                                          placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u041F\u0435\u0447\u0430\u0442\u043D\u0430\u044F \u0444\u043E\u0440\u043C\u0430 \u0441 \u043F\u043E\u0434\u043F\u0438\u0441\u044C\u044E \u0444\u0438\u043B\u0438\u0430\u043B\u0430"
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("label", {
                                      className: "docx-field",
                                      style: {
                                        marginTop: "12px"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsx("span", {
                                          children: "\u042F\u0437\u044B\u043A \u0434\u043B\u044F \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F"
                                        }),
                                        jsxRuntimeExports.jsx(CustomSelect$1, {
                                          value: Bt.language || "",
                                          onChange: (Hr) => zr(gr, {
                                            language: Hr
                                          }),
                                          options: MOBILE_DOCUMENT_LANGUAGES,
                                          placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044F\u0437\u044B\u043A"
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      className: "docx-upload-box",
                                      children: [
                                        jsxRuntimeExports.jsxs("div", {
                                          className: "docx-upload-box__file",
                                          children: [
                                            jsxRuntimeExports.jsx(FileText, {
                                              size: 26
                                            }),
                                            jsxRuntimeExports.jsxs("div", {
                                              children: [
                                                jsxRuntimeExports.jsx("strong", {
                                                  children: "DOCX-\u0444\u0430\u0439\u043B \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430"
                                                }),
                                                jsxRuntimeExports.jsx("span", {
                                                  children: Bt.templatePath ? Bt.templatePath.split("/").pop() : "\u0424\u0430\u0439\u043B \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u0440\u0438\u043A\u0440\u0435\u043F\u043B\u0435\u043D"
                                                })
                                              ]
                                            })
                                          ]
                                        }),
                                        jsxRuntimeExports.jsxs("div", {
                                          className: "docx-upload-actions",
                                          children: [
                                            Bt.templatePath && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                              children: [
                                                jsxRuntimeExports.jsxs("button", {
                                                  type: "button",
                                                  className: `docx-btn ${_e.isOpen && _e.variantIndex === gr ? "docx-btn--primary" : "docx-btn--secondary"}`,
                                                  onClick: () => br(gr, Bt.templatePath, null),
                                                  style: {
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "6px"
                                                  },
                                                  children: [
                                                    jsxRuntimeExports.jsx(Eye, {
                                                      size: 16
                                                    }),
                                                    jsxRuntimeExports.jsxs("span", {
                                                      children: [
                                                        _e.isOpen && _e.variantIndex === gr ? "\u0421\u043A\u0440\u044B\u0442\u044C" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",
                                                        " \u043F\u0440\u0435\u0432\u044C\u044E"
                                                      ]
                                                    })
                                                  ]
                                                }),
                                                jsxRuntimeExports.jsxs("a", {
                                                  href: `${API_URL$6}${Bt.templatePath}`,
                                                  target: "_blank",
                                                  rel: "noopener noreferrer",
                                                  className: "docx-btn docx-btn--secondary",
                                                  children: [
                                                    jsxRuntimeExports.jsx(Download, {
                                                      size: 16
                                                    }),
                                                    jsxRuntimeExports.jsx("span", {
                                                      children: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C"
                                                    })
                                                  ]
                                                })
                                              ]
                                            }),
                                            jsxRuntimeExports.jsxs("label", {
                                              className: "docx-btn docx-btn--dark",
                                              children: [
                                                jsxRuntimeExports.jsx(Upload, {
                                                  size: 16
                                                }),
                                                jsxRuntimeExports.jsx("span", {
                                                  children: Bt.templatePath ? "\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0444\u0430\u0439\u043B" : "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C DOCX"
                                                }),
                                                jsxRuntimeExports.jsx("input", {
                                                  type: "file",
                                                  accept: ".docx",
                                                  onChange: (Hr) => {
                                                    var _a2;
                                                    return ar(gr, (_a2 = Hr.target.files) == null ? void 0 : _a2[0]);
                                                  }
                                                })
                                              ]
                                            })
                                          ]
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      className: "docx-mapping-head",
                                      children: [
                                        jsxRuntimeExports.jsxs("div", {
                                          children: [
                                            jsxRuntimeExports.jsx("strong", {
                                              children: "\u041A\u043B\u044E\u0447\u0438 \u043F\u043E\u0434\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"
                                            }),
                                            jsxRuntimeExports.jsx("span", {
                                              children: "DOCX-\u043A\u043B\u044E\u0447 \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0442\u044C \u0441 \u043F\u043B\u0435\u0439\u0441\u0445\u043E\u043B\u0434\u0435\u0440\u043E\u043C \u0432 \u0444\u0430\u0439\u043B\u0435."
                                            })
                                          ]
                                        }),
                                        jsxRuntimeExports.jsxs("div", {
                                          className: "docx-mapping-actions",
                                          children: [
                                            jsxRuntimeExports.jsxs("button", {
                                              type: "button",
                                              className: "docx-btn docx-btn--secondary",
                                              onClick: () => Yn(gr),
                                              children: [
                                                jsxRuntimeExports.jsx(Plus$1, {
                                                  size: 16
                                                }),
                                                jsxRuntimeExports.jsx("span", {
                                                  children: "\u041F\u0443\u0441\u0442\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430"
                                                })
                                              ]
                                            }),
                                            jsxRuntimeExports.jsxs("button", {
                                              type: "button",
                                              className: "docx-btn docx-btn--accent",
                                              onClick: () => vn(gr),
                                              children: [
                                                jsxRuntimeExports.jsx(FileJson, {
                                                  size: 16
                                                }),
                                                jsxRuntimeExports.jsx("span", {
                                                  children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0438\u0437 docxDictionary"
                                                })
                                              ]
                                            })
                                          ]
                                        })
                                      ]
                                    }),
                                    (Bt.keys || []).length === 0 ? jsxRuntimeExports.jsxs("div", {
                                      className: "docx-mapping-empty",
                                      children: [
                                        jsxRuntimeExports.jsx(FileJson, {
                                          size: 24
                                        }),
                                        jsxRuntimeExports.jsx("span", {
                                          children: "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043A\u043B\u044E\u0447\u0438 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430. \u0421\u043F\u0438\u0441\u043E\u043A JSON-\u043A\u043B\u044E\u0447\u0435\u0439 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0438 \u0438\u043B\u0438 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0430."
                                        })
                                      ]
                                    }) : jsxRuntimeExports.jsxs("div", {
                                      className: "docx-mapping-table",
                                      children: [
                                        jsxRuntimeExports.jsxs("div", {
                                          className: "docx-mapping-row docx-mapping-row--head",
                                          children: [
                                            jsxRuntimeExports.jsx("span", {
                                              children: "\u041A\u043B\u044E\u0447 \u0432 DOCX"
                                            }),
                                            jsxRuntimeExports.jsx("span", {
                                              children: "\u041A\u043B\u044E\u0447 \u0438\u0437 \u0441\u0438\u0441\u0442\u0435\u043C\u044B"
                                            }),
                                            jsxRuntimeExports.jsx("span", {
                                              children: "\u0415\u0441\u043B\u0438 \u043F\u0443\u0441\u0442\u043E"
                                            }),
                                            jsxRuntimeExports.jsx("span", {
                                              children: "\u041E\u043F\u0446\u0438\u0438"
                                            })
                                          ]
                                        }),
                                        Bt.keys.map((Hr, Mr) => {
                                          const Zr = normalizeDocxKeyMapping(Hr), rr = getDictionaryItem(Zr.systemKey);
                                          return jsxRuntimeExports.jsxs("div", {
                                            className: "docx-mapping-row",
                                            children: [
                                              jsxRuntimeExports.jsx("label", {
                                                className: "docx-field docx-field--small",
                                                children: jsxRuntimeExports.jsx("input", {
                                                  type: "text",
                                                  value: Zr.docxKey,
                                                  onChange: (Ze) => or(gr, Mr, {
                                                    docxKey: Ze.target.value
                                                  }),
                                                  placeholder: "client.fullName"
                                                })
                                              }),
                                              jsxRuntimeExports.jsxs("label", {
                                                className: "docx-field docx-field--small",
                                                children: [
                                                  jsxRuntimeExports.jsxs("div", {
                                                    style: {
                                                      display: "flex",
                                                      gap: "6px",
                                                      alignItems: "center"
                                                    },
                                                    children: [
                                                      jsxRuntimeExports.jsx("input", {
                                                        type: "text",
                                                        list: "docx-system-keys",
                                                        value: Zr.systemKey,
                                                        onChange: (Ze) => or(gr, Mr, {
                                                          systemKey: Ze.target.value,
                                                          key: Ze.target.value
                                                        }),
                                                        placeholder: "credit.amount",
                                                        style: {
                                                          flex: 1
                                                        }
                                                      }),
                                                      jsxRuntimeExports.jsx("button", {
                                                        type: "button",
                                                        className: "docx-btn docx-btn--secondary",
                                                        onClick: () => kt(gr, Mr, Zr),
                                                        title: "\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439",
                                                        style: {
                                                          padding: "6px",
                                                          height: "34px",
                                                          width: "34px",
                                                          display: "flex",
                                                          alignItems: "center",
                                                          justifyContent: "center",
                                                          minWidth: "auto",
                                                          border: "1px solid #d1d5db"
                                                        },
                                                        children: jsxRuntimeExports.jsx(Settings2, {
                                                          size: 16
                                                        })
                                                      })
                                                    ]
                                                  }),
                                                  rr && jsxRuntimeExports.jsx("small", {
                                                    children: rr.description
                                                  })
                                                ]
                                              }),
                                              jsxRuntimeExports.jsx("label", {
                                                className: "docx-field docx-field--small",
                                                children: jsxRuntimeExports.jsx("input", {
                                                  type: "text",
                                                  value: Zr.defaultValue,
                                                  onChange: (Ze) => or(gr, Mr, {
                                                    defaultValue: Ze.target.value
                                                  }),
                                                  placeholder: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
                                                })
                                              }),
                                              jsxRuntimeExports.jsxs("div", {
                                                className: "docx-mapping-options",
                                                children: [
                                                  jsxRuntimeExports.jsxs("label", {
                                                    className: "docx-check",
                                                    children: [
                                                      jsxRuntimeExports.jsx("input", {
                                                        type: "checkbox",
                                                        checked: Zr.required,
                                                        onChange: (Ze) => or(gr, Mr, {
                                                          required: Ze.target.checked
                                                        })
                                                      }),
                                                      jsxRuntimeExports.jsx("span", {
                                                        children: "\u0432\u0430\u0436\u043D\u043E"
                                                      })
                                                    ]
                                                  }),
                                                  jsxRuntimeExports.jsx("button", {
                                                    type: "button",
                                                    className: "docx-icon-btn docx-icon-btn--danger",
                                                    onClick: () => Jn(gr, Mr),
                                                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u043B\u044E\u0447",
                                                    children: jsxRuntimeExports.jsx(X$1, {
                                                      size: 16
                                                    })
                                                  })
                                                ]
                                              })
                                            ]
                                          }, Mr);
                                        })
                                      ]
                                    })
                                  ]
                                })
                              ]
                            }, gr);
                          })
                        })
                      ]
                    })
                  ]
                }),
                yr,
                jsxRuntimeExports.jsxs("aside", {
                  className: "docx-builder-aside",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "docx-preview-card",
                      children: [
                        jsxRuntimeExports.jsx("div", {
                          className: "docx-preview-card__icon",
                          children: jsxRuntimeExports.jsx(Settings2, {
                            size: 20
                          })
                        }),
                        jsxRuntimeExports.jsx("h2", {
                          children: "\u041A\u0430\u043A \u044D\u0442\u043E \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F"
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: "\u041D\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u0443\u0432\u0438\u0434\u0438\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \u0441 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435\u043C \u0448\u0430\u0431\u043B\u043E\u043D\u0430."
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-preview-button",
                          children: [
                            jsxRuntimeExports.jsx(FileText, {
                              size: 16
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: v.name || "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043D\u043E\u043F\u043A\u0438"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-preview-meta",
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430"
                            }),
                            jsxRuntimeExports.jsx("code", {
                              children: v.page || "page"
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0420\u0430\u0437\u0434\u0435\u043B"
                            }),
                            jsxRuntimeExports.jsx("code", {
                              children: v.section || "section"
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0420\u043E\u043B\u0438"
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-chip-list",
                              children: Tn(v.roles)
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0423\u0441\u043B\u043E\u0432\u0438\u044F"
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-variant-mini-list",
                              style: {
                                marginTop: "4px"
                              },
                              children: (() => {
                                const Bt = Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, []);
                                return Bt.length === 0 ? jsxRuntimeExports.jsx("span", {
                                  style: {
                                    color: "#9ca3af"
                                  },
                                  children: "\u0411\u0435\u0437 \u0443\u0441\u043B\u043E\u0432\u0438\u0439 (\u0432\u0441\u0435\u0433\u0434\u0430)"
                                }) : Bt.map((gr, Hr) => jsxRuntimeExports.jsxs("span", {
                                  children: [
                                    jsxRuntimeExports.jsx("code", {
                                      children: gr.key || "?"
                                    }),
                                    " ",
                                    gr.operator,
                                    " ",
                                    jsxRuntimeExports.jsx("code", {
                                      children: gr.value || "?"
                                    })
                                  ]
                                }, Hr));
                              })()
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "docx-preview-card",
                      children: [
                        jsxRuntimeExports.jsx("h2", {
                          children: "\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430 \u043F\u043E \u043A\u043B\u044E\u0447\u0430\u043C"
                        }),
                        jsxRuntimeExports.jsxs("p", {
                          children: [
                            "\u0412 DOCX \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043F\u043B\u0435\u0439\u0441\u0445\u043E\u043B\u0434\u0435\u0440\u044B \u0432\u0438\u0434\u0430 ",
                            jsxRuntimeExports.jsx("code", {
                              children: "{client.fullName}"
                            }),
                            ". \u0412 \u0441\u0442\u0440\u043E\u043A\u0435 \u043C\u0430\u043F\u043F\u0438\u043D\u0433\u0430 \u043C\u043E\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0442\u0430\u043A\u043E\u0439 \u0436\u0435 \u043A\u043B\u044E\u0447 \u0438\u043B\u0438 \u0443\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0439 DOCX-\u043A\u043B\u044E\u0447 \u0438 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0441\u0438\u0441\u0442\u0435\u043C\u044B."
                          ]
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: _ && jsxRuntimeExports.jsxs(motion.aside, {
            className: "docx-drawer",
            initial: {
              x: "100%"
            },
            animate: {
              x: 0
            },
            exit: {
              x: "100%"
            },
            transition: {
              type: "spring",
              damping: 26,
              stiffness: 220
            },
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "docx-drawer__header",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("span", {
                        className: "docx-eyebrow",
                        children: "docxDictionary"
                      }),
                      jsxRuntimeExports.jsx("h2", {
                        children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447"
                      }),
                      jsxRuntimeExports.jsx("p", {
                        children: "\u041E\u043D \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u0441\u044F \u043A\u0430\u043A \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0438 \u043A\u0430\u043A DOCX-\u043A\u043B\u044E\u0447, \u043D\u043E DOCX-\u043A\u043B\u044E\u0447 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C."
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: "docx-icon-btn",
                    onClick: () => R(false),
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 18
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "docx-search-field docx-search-field--drawer",
                children: [
                  jsxRuntimeExports.jsx(Search$1, {
                    size: 18
                  }),
                  jsxRuntimeExports.jsx("input", {
                    type: "text",
                    value: D,
                    onChange: (Bt) => O(Bt.target.value),
                    placeholder: "\u041D\u0430\u0439\u0442\u0438 JSON-\u043A\u043B\u044E\u0447"
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                className: "docx-dictionary-list",
                children: Wr.map((Bt) => jsxRuntimeExports.jsxs("section", {
                  className: "docx-dictionary-section",
                  children: [
                    jsxRuntimeExports.jsx("h3", {
                      children: Bt.category
                    }),
                    jsxRuntimeExports.jsx("div", {
                      children: Bt.keys.map((gr) => jsxRuntimeExports.jsxs("button", {
                        type: "button",
                        className: "docx-dictionary-item",
                        onClick: () => na(gr),
                        children: [
                          jsxRuntimeExports.jsxs("span", {
                            children: [
                              jsxRuntimeExports.jsx("code", {
                                children: gr.key
                              }),
                              jsxRuntimeExports.jsx("small", {
                                children: gr.description
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx(ChevronRight, {
                            size: 16
                          })
                        ]
                      }, gr.key))
                    })
                  ]
                }, Bt.category))
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: q && te && jsxRuntimeExports.jsx("div", {
            className: "docx-modal-layer",
            children: jsxRuntimeExports.jsxs(motion.div, {
              className: "docx-modal",
              initial: {
                opacity: 0,
                scale: 0.96,
                y: 16
              },
              animate: {
                opacity: 1,
                scale: 1,
                y: 0
              },
              exit: {
                opacity: 0,
                scale: 0.96,
                y: 16
              },
              transition: {
                type: "spring",
                duration: 0.35
              },
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-modal__header",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "docx-eyebrow",
                          children: "\u0413\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F \u0444\u0430\u0439\u043B\u0430"
                        }),
                        jsxRuntimeExports.jsx("h2", {
                          children: te.name
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0438 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F. \u041F\u0443\u0441\u0442\u044B\u0435 \u043F\u043E\u043B\u044F \u0432\u043E\u0437\u044C\u043C\u0443\u0442 default."
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-icon-btn",
                      onClick: () => Y(false),
                      children: jsxRuntimeExports.jsx(X$1, {
                        size: 18
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-modal__body",
                  children: [
                    jsxRuntimeExports.jsxs("label", {
                      className: "docx-field",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0412\u0430\u0440\u0438\u0430\u043D\u0442 \u0444\u0430\u0439\u043B\u0430"
                        }),
                        jsxRuntimeExports.jsx(CustomSelect$1, {
                          value: String(le),
                          onChange: (Bt) => ya(Number(Bt)),
                          options: (te.parsedVariants || []).map((Bt, gr) => ({
                            value: String(gr),
                            label: Bt.name
                          }))
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("div", {
                      className: "docx-test-mode-switch",
                      children: [
                        {
                          value: "external",
                          label: "\u0412\u043D\u0435\u0448\u043D\u0438\u0439 API-\u0442\u0435\u0441\u0442"
                        },
                        {
                          value: "manual",
                          label: "\u0420\u0443\u0447\u043D\u043E\u0439 \u0442\u0435\u0441\u0442 \u043F\u043B\u0435\u0439\u0441\u0445\u043E\u043B\u0434\u0435\u0440\u043E\u0432"
                        }
                      ].map((Bt) => jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: ge === Bt.value ? "active" : "",
                        onClick: () => me(Bt.value),
                        children: Bt.label
                      }, Bt.value))
                    }),
                    (() => {
                      const Bt = (te.parsedVariants || [])[le], gr = getVariantDynamicRequirements(Bt || {}), Hr = (Bt == null ? void 0 : Bt.keys) || [];
                      return ge === "external" ? jsxRuntimeExports.jsxs("div", {
                        className: "docx-external-test",
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "docx-test-mode-note",
                            children: [
                              jsxRuntimeExports.jsx(Database, {
                                size: 18
                              }),
                              jsxRuntimeExports.jsxs("div", {
                                children: [
                                  jsxRuntimeExports.jsx("strong", {
                                    children: "\u0412\u043D\u0435\u0448\u043D\u0438\u0439 API-\u0442\u0435\u0441\u0442"
                                  }),
                                  jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 payload \u0432\u043E \u0432\u043D\u0435\u0448\u043D\u0438\u0439 endpoint ",
                                      jsxRuntimeExports.jsx("code", {
                                        children: "/api/docx/external/generate"
                                      }),
                                      ": \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u044B \u0434\u043B\u044F \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0448\u0430\u0431\u043B\u043E\u043D\u0430. \u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u044B \u0434\u043E\u043B\u0436\u043D\u044B \u043F\u0435\u0440\u0435\u0434\u0430\u0432\u0430\u0442\u044C \u043A\u043B\u044E\u0447 \u0432 ",
                                      jsxRuntimeExports.jsx("code", {
                                        children: "X-Mobile-Documents-Key"
                                      }),
                                      ", ",
                                      jsxRuntimeExports.jsx("code", {
                                        children: "X-API-Key"
                                      }),
                                      " \u0438\u043B\u0438 ",
                                      jsxRuntimeExports.jsx("code", {
                                        children: "Authorization: Bearer service-key"
                                      }),
                                      "."
                                    ]
                                  })
                                ]
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("div", {
                            className: "docx-external-fields",
                            children: gr.map((Mr) => Mr.fields.map((Zr) => jsxRuntimeExports.jsxs("label", {
                              className: "docx-test-key",
                              children: [
                                jsxRuntimeExports.jsxs("span", {
                                  children: [
                                    jsxRuntimeExports.jsxs("code", {
                                      children: [
                                        Zr.key,
                                        Zr.required ? " *" : ""
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("small", {
                                      children: [
                                        Mr.title,
                                        Zr.dataAliases ? ` \xB7 data: ${Zr.dataAliases.join(", ")}` : " \xB7 root request field"
                                      ]
                                    })
                                  ]
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: Zr.type || "text",
                                  value: se[Zr.key] ?? "",
                                  onChange: (rr) => oe({
                                    ...se,
                                    [Zr.key]: rr.target.value
                                  }),
                                  placeholder: Zr.placeholder || ""
                                })
                              ]
                            }, `${Mr.source}-${Zr.key}`)))
                          }),
                          gr.length > 0 ? jsxRuntimeExports.jsx("div", {
                            className: "docx-required-source-list",
                            children: gr.map((Mr) => jsxRuntimeExports.jsxs("div", {
                              className: "docx-required-source",
                              children: [
                                jsxRuntimeExports.jsx("strong", {
                                  children: Mr.title
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  children: Mr.description
                                }),
                                Mr.oneOf && jsxRuntimeExports.jsxs("small", {
                                  children: [
                                    "Required: one of ",
                                    Mr.oneOf.join(" / ")
                                  ]
                                })
                              ]
                            }, Mr.source))
                          }) : jsxRuntimeExports.jsxs("div", {
                            className: "docx-mapping-empty",
                            children: [
                              jsxRuntimeExports.jsx(Info, {
                                size: 24
                              }),
                              jsxRuntimeExports.jsx("span", {
                                children: "\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0442\u0430\u0431\u043B\u0438\u0447\u043D\u044B\u0435 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B. \u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D."
                              })
                            ]
                          })
                        ]
                      }) : Hr.length === 0 ? jsxRuntimeExports.jsxs("div", {
                        className: "docx-mapping-empty",
                        children: [
                          jsxRuntimeExports.jsx(FileJson, {
                            size: 24
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: "\u0412 \u044D\u0442\u043E\u043C \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 \u043D\u0435\u0442 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0445 \u043A\u043B\u044E\u0447\u0435\u0439, \u0444\u0430\u0439\u043B \u0431\u0443\u0434\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u043D \u0431\u0435\u0437 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0445 \u043F\u043E\u0434\u0441\u0442\u0430\u043D\u043E\u0432\u043E\u043A."
                          })
                        ]
                      }) : jsxRuntimeExports.jsx("div", {
                        className: "docx-test-key-list",
                        children: Hr.map((Mr) => {
                          const Zr = normalizeDocxKeyMapping(Mr), rr = getDictionaryItem(Zr.systemKey);
                          return jsxRuntimeExports.jsxs("label", {
                            className: "docx-test-key",
                            children: [
                              jsxRuntimeExports.jsxs("span", {
                                children: [
                                  jsxRuntimeExports.jsx("code", {
                                    children: Zr.docxKey
                                  }),
                                  jsxRuntimeExports.jsxs("small", {
                                    children: [
                                      Zr.systemKey,
                                      rr ? ` \xB7 ${rr.description}` : ""
                                    ]
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: fe[Zr.docxKey] ?? "",
                                onChange: (Ze) => ue({
                                  ...fe,
                                  [Zr.docxKey]: Ze.target.value
                                }),
                                placeholder: Zr.defaultValue || "\u041F\u0443\u0441\u0442\u043E = default"
                              })
                            ]
                          }, Zr.docxKey);
                        })
                      });
                    })()
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-modal__footer",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-btn docx-btn--secondary",
                      onClick: () => Y(false),
                      children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      className: "docx-btn docx-btn--primary",
                      onClick: Br,
                      disabled: pe,
                      children: [
                        pe ? jsxRuntimeExports.jsx(LoaderCircle, {
                          className: "docx-spin",
                          size: 16
                        }) : jsxRuntimeExports.jsx(Download, {
                          size: 16
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: pe ? "\u0413\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F..." : "\u0421\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438 \u0441\u043A\u0430\u0447\u0430\u0442\u044C"
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          })
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: Ae.isOpen && jsxRuntimeExports.jsx("div", {
            className: "docx-modal-layer",
            style: {
              zIndex: 1e5
            },
            children: jsxRuntimeExports.jsxs(motion.div, {
              className: "docx-modal",
              style: {
                maxWidth: "860px"
              },
              initial: {
                opacity: 0,
                scale: 0.96,
                y: 16
              },
              animate: {
                opacity: 1,
                scale: 1,
                y: 0
              },
              exit: {
                opacity: 0,
                scale: 0.96,
                y: 16
              },
              transition: {
                type: "spring",
                duration: 0.35
              },
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-modal__header",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "docx-eyebrow",
                          children: "\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439"
                        }),
                        jsxRuntimeExports.jsx("h2", {
                          children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u043A\u043B\u044E\u0447\u0430 \u043F\u043E\u0434\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: "\u0421\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0430\u0431\u043B\u0438\u0446\u0443, \u0444\u043E\u0440\u043C\u0443\u043B\u0443 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447."
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-icon-btn",
                      onClick: () => ye((Bt) => ({
                        ...Bt,
                        isOpen: false
                      })),
                      children: jsxRuntimeExports.jsx(X$1, {
                        size: 18
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-modal__body",
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px"
                  },
                  children: [
                    jsxRuntimeExports.jsx("div", {
                      style: {
                        display: "flex",
                        background: "#f3f4f6",
                        padding: "4px",
                        borderRadius: "8px",
                        gap: "4px"
                      },
                      children: [
                        {
                          type: "simple",
                          label: "\u041F\u0440\u043E\u0441\u0442\u043E\u0439 \u043A\u043B\u044E\u0447",
                          desc: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u044F \u0438\u0437 \u0411\u0414",
                          icon: Database
                        },
                        {
                          type: "table",
                          label: "\u041A\u043E\u043B\u043E\u043D\u043A\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044B",
                          desc: "\u0421\u043F\u0438\u0441\u043E\u043A (\u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438/\u0433\u0440\u0430\u0444\u0438\u043A)",
                          icon: Layers
                        },
                        {
                          type: "formula",
                          label: "\u0412\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 / \u0424\u0443\u043D\u043A\u0446\u0438\u044F",
                          desc: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 JS \u043A\u043E\u0434",
                          icon: Settings2
                        }
                      ].map((Bt) => {
                        const gr = Bt.icon, Hr = Ae.type === Bt.type;
                        return jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: () => ye((Mr) => ({
                            ...Mr,
                            type: Bt.type
                          })),
                          style: {
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            padding: "8px 12px",
                            borderRadius: "6px",
                            border: "none",
                            background: Hr ? "white" : "transparent",
                            color: Hr ? "#4f46e5" : "#4b5563",
                            boxShadow: Hr ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                            cursor: "pointer",
                            transition: "all 0.2s"
                          },
                          children: [
                            jsxRuntimeExports.jsx(gr, {
                              size: 18,
                              style: {
                                marginBottom: "4px"
                              }
                            }),
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "13px",
                                fontWeight: "600"
                              },
                              children: Bt.label
                            }),
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "10px",
                                opacity: 0.8,
                                textAlign: "center",
                                display: "block",
                                marginTop: "2px"
                              },
                              children: Bt.desc
                            })
                          ]
                        }, Bt.type);
                      })
                    }),
                    Ae.type === "simple" && jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px"
                      },
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-field",
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0421\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447"
                            }),
                            jsxRuntimeExports.jsx("input", {
                              type: "text",
                              list: "docx-system-keys",
                              value: Ae.simpleKey,
                              onChange: (Bt) => {
                                const gr = Bt.target.value;
                                ye((Hr) => ({
                                  ...Hr,
                                  simpleKey: gr
                                }));
                              },
                              placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: client.fullName"
                            }),
                            jsxRuntimeExports.jsx("small", {
                              style: {
                                color: "#6b7280"
                              },
                              children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0438\u043B\u0438 \u0432\u043E\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435\u0441\u044C \u0431\u044B\u0441\u0442\u0440\u044B\u043C \u043F\u043E\u0438\u0441\u043A\u043E\u043C \u043D\u0438\u0436\u0435:"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("div", {
                          style: {
                            maxHeight: "200px",
                            overflowY: "auto",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                            padding: "8px",
                            background: "#f9fafb"
                          },
                          children: dictionaryItems.filter((Bt) => !Bt.key.startsWith("transactions.") && !Bt.key.startsWith("schedule.") && !Bt.key.startsWith("processing_transactions.")).map((Bt) => jsxRuntimeExports.jsxs("button", {
                            type: "button",
                            onClick: () => ye((gr) => ({
                              ...gr,
                              simpleKey: Bt.key
                            })),
                            style: {
                              display: "flex",
                              width: "100%",
                              justifyContent: "space-between",
                              padding: "6px 8px",
                              border: "none",
                              background: Ae.simpleKey === Bt.key ? "#e0e7ff" : "transparent",
                              borderRadius: "4px",
                              cursor: "pointer",
                              textAlign: "left",
                              fontSize: "12px",
                              color: Ae.simpleKey === Bt.key ? "#4338ca" : "#1f2937",
                              marginBottom: "2px"
                            },
                            children: [
                              jsxRuntimeExports.jsx("code", {
                                children: Bt.key
                              }),
                              jsxRuntimeExports.jsx("span", {
                                style: {
                                  color: "#6b7280"
                                },
                                children: Bt.description
                              })
                            ]
                          }, Bt.key))
                        })
                      ]
                    }),
                    Ae.type === "table" && jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px"
                      },
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          style: {
                            display: "flex",
                            gap: "12px"
                          },
                          children: [
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-field",
                              style: {
                                flex: 1
                              },
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u041A\u0430\u043A\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C"
                                }),
                                jsxRuntimeExports.jsx(CustomSelect$1, {
                                  value: Ae.tableSource,
                                  onChange: (Bt) => {
                                    const gr = getTableFilterFields(Bt)[0];
                                    ye((Hr) => ({
                                      ...Hr,
                                      tableSource: Bt,
                                      tableField: (gr == null ? void 0 : gr.value) || "date",
                                      tableFilters: [],
                                      legacyTableFilter: ""
                                    }));
                                  },
                                  options: TABLE_SOURCE_OPTIONS,
                                  autoSelectFirst: false
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-field",
                              style: {
                                flex: 1
                              },
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u041A\u043E\u043B\u043E\u043D\u043A\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044B"
                                }),
                                jsxRuntimeExports.jsx(CustomSelect$1, {
                                  value: Ae.tableField,
                                  onChange: (Bt) => ye((gr) => ({
                                    ...gr,
                                    tableField: Bt
                                  })),
                                  options: TABLE_SOURCE_FIELDS[Ae.tableSource] || [],
                                  autoSelectFirst: false
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-field",
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0424\u043E\u0440\u043C\u0430\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 \u0432 \u043A\u043E\u043B\u043E\u043D\u043A\u0435"
                            }),
                            jsxRuntimeExports.jsx(CustomSelect$1, {
                              value: Ae.tableFormat,
                              onChange: (Bt) => ye((gr) => ({
                                ...gr,
                                tableFormat: Bt
                              })),
                              options: [
                                {
                                  value: "none",
                                  label: "\u0411\u0435\u0437 \u0444\u043E\u0440\u043C\u0430\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F (\u043A\u0430\u043A \u0435\u0441\u0442\u044C)"
                                },
                                {
                                  value: "date",
                                  label: "\u041E\u0431\u0440\u0435\u0437\u0430\u0442\u044C \u0434\u043E \u0434\u0430\u0442\u044B (\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414)"
                                },
                                {
                                  value: "time",
                                  label: "\u041E\u0431\u0440\u0435\u0437\u0430\u0442\u044C \u0434\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 (\u0427\u0427:\u041C\u041C:\u0421\u0421)"
                                },
                                {
                                  value: "currency",
                                  label: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C ' UZS'"
                                },
                                {
                                  value: "custom",
                                  label: "\u0421\u0432\u043E\u0439 JS-\u043A\u043E\u0434 \u0442\u0440\u0430\u043D\u0441\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438"
                                }
                              ]
                            })
                          ]
                        }),
                        Ae.tableFormat === "custom" && jsxRuntimeExports.jsxs("div", {
                          className: "docx-field",
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "JS-\u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0442\u0440\u0430\u043D\u0441\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438"
                            }),
                            jsxRuntimeExports.jsx("input", {
                              type: "text",
                              value: Ae.tableFormatCustom,
                              onChange: (Bt) => {
                                const gr = Bt.target.value;
                                ye((Hr) => ({
                                  ...Hr,
                                  tableFormatCustom: gr
                                }));
                              },
                              placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: t.amount + ' \u0441\u0443\u043C'"
                            }),
                            jsxRuntimeExports.jsxs("small", {
                              style: {
                                color: "#6b7280"
                              },
                              children: [
                                "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E ",
                                jsxRuntimeExports.jsx("strong", {
                                  children: "t"
                                }),
                                " (\u0434\u043B\u044F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439), ",
                                jsxRuntimeExports.jsx("strong", {
                                  children: "s"
                                }),
                                " (\u0434\u043B\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430) \u0438\u043B\u0438 ",
                                jsxRuntimeExports.jsx("strong", {
                                  children: "pt"
                                }),
                                " (\u0434\u043B\u044F \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0438\u043D\u0433\u0430)."
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("section", {
                          className: "docx-filter-builder",
                          children: [
                            jsxRuntimeExports.jsxs("div", {
                              className: "docx-filter-builder__header",
                              children: [
                                jsxRuntimeExports.jsxs("div", {
                                  children: [
                                    jsxRuntimeExports.jsxs("span", {
                                      className: "docx-filter-builder__eyebrow",
                                      children: [
                                        jsxRuntimeExports.jsx(Funnel, {
                                          size: 14
                                        }),
                                        " \u041E\u0442\u0431\u043E\u0440 \u0441\u0442\u0440\u043E\u043A"
                                      ]
                                    }),
                                    jsxRuntimeExports.jsx("strong", {
                                      children: "\u041A\u0430\u043A\u0438\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 \u043F\u043E\u043F\u0430\u0434\u0443\u0442 \u0432 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                                    }),
                                    jsxRuntimeExports.jsx("small", {
                                      children: "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u0441\u044F \u043A\u043E \u0432\u0441\u0435\u043C \u043A\u043E\u043B\u043E\u043D\u043A\u0430\u043C \u044D\u0442\u043E\u0439 \u0442\u0430\u0431\u043B\u0438\u0446\u044B. \u041F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0443\u0436\u043D\u043E."
                                    })
                                  ]
                                }),
                                jsxRuntimeExports.jsxs("button", {
                                  type: "button",
                                  className: "docx-btn docx-btn--secondary",
                                  onClick: Cr,
                                  children: [
                                    jsxRuntimeExports.jsx(Plus$1, {
                                      size: 16
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435"
                                    })
                                  ]
                                })
                              ]
                            }),
                            Ae.tableFilters.length > 1 && jsxRuntimeExports.jsxs("div", {
                              className: "docx-filter-mode",
                              role: "group",
                              "aria-label": "\u0421\u043F\u043E\u0441\u043E\u0431 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0443\u0441\u043B\u043E\u0432\u0438\u0439",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u041E\u0441\u0442\u0430\u0432\u043B\u044F\u0442\u044C \u0441\u0442\u0440\u043E\u043A\u0443, \u0435\u0441\u043B\u0438:"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  type: "button",
                                  className: Ae.filterMode === "all" ? "is-active" : "",
                                  onClick: () => ye((Bt) => ({
                                    ...Bt,
                                    filterMode: "all"
                                  })),
                                  children: "\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u044B \u0432\u0441\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  type: "button",
                                  className: Ae.filterMode === "any" ? "is-active" : "",
                                  onClick: () => ye((Bt) => ({
                                    ...Bt,
                                    filterMode: "any"
                                  })),
                                  children: "\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E"
                                })
                              ]
                            }),
                            Ae.tableFilters.length === 0 ? jsxRuntimeExports.jsxs("button", {
                              type: "button",
                              className: "docx-filter-empty",
                              onClick: Cr,
                              children: [
                                jsxRuntimeExports.jsx(Funnel, {
                                  size: 24
                                }),
                                jsxRuntimeExports.jsx("strong", {
                                  children: "\u0421\u0435\u0439\u0447\u0430\u0441 \u043F\u043E\u043F\u0430\u0434\u0443\u0442 \u0432\u0441\u0435 \u0441\u0442\u0440\u043E\u043A\u0438"
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043C\u043E\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u0441 \u0441\u0443\u043C\u043C\u043E\u0439 \u0431\u043E\u043B\u044C\u0448\u0435 200."
                                })
                              ]
                            }) : jsxRuntimeExports.jsx("div", {
                              className: "docx-filter-list",
                              children: Ae.tableFilters.map((Bt, gr) => {
                                const Hr = getTableFilterFields(Ae.tableSource), Mr = DOCX_FILTER_OPERATORS[Bt.type] || DOCX_FILTER_OPERATORS.text;
                                return jsxRuntimeExports.jsxs("div", {
                                  className: "docx-filter-row",
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      className: "docx-filter-row__number",
                                      children: gr + 1
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      className: "docx-filter-row__field",
                                      children: [
                                        jsxRuntimeExports.jsx("small", {
                                          children: "\u041F\u043E\u043B\u0435"
                                        }),
                                        jsxRuntimeExports.jsx(CustomSelect$1, {
                                          value: Bt.field,
                                          options: Hr,
                                          searchable: true,
                                          autoSelectFirst: false,
                                          onChange: (Zr) => {
                                            var _a;
                                            const Ze = ((_a = Hr.find((Ft) => Ft.value === Zr)) == null ? void 0 : _a.type) || "text";
                                            Ht(Bt.id, {
                                              field: Zr,
                                              type: Ze,
                                              operator: Ze === "number" ? "gt" : "eq",
                                              value: ""
                                            });
                                          }
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      className: "docx-filter-row__operator",
                                      children: [
                                        jsxRuntimeExports.jsx("small", {
                                          children: "\u0423\u0441\u043B\u043E\u0432\u0438\u0435"
                                        }),
                                        jsxRuntimeExports.jsx(CustomSelect$1, {
                                          value: Bt.operator,
                                          options: Mr,
                                          autoSelectFirst: false,
                                          onChange: (Zr) => Ht(Bt.id, {
                                            operator: Zr
                                          })
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("label", {
                                      className: `docx-filter-row__value ${docxFilterNeedsValue(Bt.operator) ? "" : "is-disabled"}`,
                                      children: [
                                        jsxRuntimeExports.jsx("small", {
                                          children: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435"
                                        }),
                                        jsxRuntimeExports.jsx("input", {
                                          type: Bt.type === "date" ? "date" : "text",
                                          inputMode: Bt.type === "number" ? "decimal" : void 0,
                                          value: Bt.value,
                                          disabled: !docxFilterNeedsValue(Bt.operator),
                                          onChange: (Zr) => Ht(Bt.id, {
                                            value: Zr.target.value
                                          }),
                                          placeholder: Bt.type === "number" ? "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, 200" : "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsx("button", {
                                      type: "button",
                                      className: "docx-filter-row__remove",
                                      onClick: () => wr(Bt.id),
                                      "aria-label": `\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435 ${gr + 1}`,
                                      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435",
                                      children: jsxRuntimeExports.jsx(Trash2, {
                                        size: 17
                                      })
                                    })
                                  ]
                                }, Bt.id);
                              })
                            }),
                            Ae.legacyTableFilter && jsxRuntimeExports.jsxs("div", {
                              className: "docx-filter-legacy",
                              children: [
                                jsxRuntimeExports.jsx(TriangleAlert, {
                                  size: 17
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u0412 \u0448\u0430\u0431\u043B\u043E\u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0441\u0442\u0430\u0440\u043E\u0435 \u0441\u043B\u043E\u0436\u043D\u043E\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u0435. \u041E\u043D\u043E \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C. \u0427\u0442\u043E\u0431\u044B \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0435\u0433\u043E, \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043D\u043E\u0432\u043E\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u0435 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0432\u044B\u0448\u0435."
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    Ae.type === "formula" && jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px"
                      },
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-field",
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "JS \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435"
                            }),
                            jsxRuntimeExports.jsx("textarea", {
                              value: Ae.formulaExpression,
                              onChange: (Bt) => {
                                const gr = Bt.target.value;
                                ye((Hr) => ({
                                  ...Hr,
                                  formulaExpression: gr
                                }));
                              },
                              placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: client.firstName + ' ' + client.lastName",
                              rows: 3,
                              style: {
                                width: "100%",
                                padding: "10px",
                                borderRadius: "8px",
                                border: "1px solid #d1d5db",
                                fontFamily: "monospace",
                                fontSize: "13px"
                              }
                            }),
                            jsxRuntimeExports.jsx("small", {
                              style: {
                                color: "#6b7280"
                              },
                              children: "\u041B\u044E\u0431\u043E\u0439 \u0432\u0430\u043B\u0438\u0434\u043D\u044B\u0439 Javascript-\u043A\u043E\u0434. \u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0438\u0437 docxDictionary \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0432 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0432\u0438\u0434\u0438\u043C\u043E\u0441\u0442\u0438."
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px"
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "11px",
                                fontWeight: "600",
                                color: "#4b5563"
                              },
                              children: "\u041A\u043B\u0438\u043A\u043D\u0438\u0442\u0435 \u043F\u043E \u043A\u043B\u044E\u0447\u0443 \u0434\u043B\u044F \u0432\u0441\u0442\u0430\u0432\u043A\u0438 \u0432 \u0444\u043E\u0440\u043C\u0443\u043B\u0443:"
                            }),
                            jsxRuntimeExports.jsx("div", {
                              style: {
                                maxHeight: "140px",
                                overflowY: "auto",
                                border: "1px solid #e5e7eb",
                                borderRadius: "8px",
                                padding: "8px",
                                background: "#f9fafb"
                              },
                              children: dictionaryItems.map((Bt) => jsxRuntimeExports.jsx("button", {
                                type: "button",
                                onClick: () => {
                                  ye((gr) => ({
                                    ...gr,
                                    formulaExpression: gr.formulaExpression + " " + Bt.key
                                  }));
                                },
                                style: {
                                  display: "inline-flex",
                                  padding: "4px 8px",
                                  border: "1px solid #e5e7eb",
                                  background: "white",
                                  borderRadius: "4px",
                                  cursor: "pointer",
                                  fontSize: "11px",
                                  margin: "2px",
                                  color: "#4f46e5"
                                },
                                children: Bt.key
                              }, Bt.key))
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          style: {
                            background: "#f3f4f6",
                            padding: "12px",
                            borderRadius: "8px"
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "11px",
                                textTransform: "uppercase",
                                color: "#6b7280",
                                fontWeight: "600",
                                display: "block",
                                marginBottom: "4px"
                              },
                              children: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0441\u0431\u043E\u0440\u043A\u0438 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447:"
                            }),
                            jsxRuntimeExports.jsx("code", {
                              style: {
                                fontSize: "12px",
                                color: "#111827",
                                wordBreak: "break-all"
                              },
                              children: buildSystemKeyFromBuilder(Ae)
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        borderTop: "1px solid #f3f4f6",
                        paddingTop: "16px",
                        display: "flex",
                        gap: "12px"
                      },
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-field",
                          style: {
                            flex: 2
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "\u041A\u043B\u044E\u0447 \u0432 DOCX \u0448\u0430\u0431\u043B\u043E\u043D\u0435 (placeholder)"
                            }),
                            jsxRuntimeExports.jsx("input", {
                              type: "text",
                              value: Ae.docxKey,
                              onChange: (Bt) => {
                                const gr = Bt.target.value;
                                ye((Hr) => ({
                                  ...Hr,
                                  docxKey: gr
                                }));
                              },
                              placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: clientFullName"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "docx-field",
                          style: {
                            flex: 2
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E"
                            }),
                            jsxRuntimeExports.jsx("input", {
                              type: "text",
                              value: Ae.defaultValue,
                              onChange: (Bt) => {
                                const gr = Bt.target.value;
                                ye((Hr) => ({
                                  ...Hr,
                                  defaultValue: gr
                                }));
                              },
                              placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: - "
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("div", {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            alignSelf: "flex-end",
                            height: "38px"
                          },
                          children: jsxRuntimeExports.jsxs("label", {
                            className: "docx-check",
                            children: [
                              jsxRuntimeExports.jsx("input", {
                                type: "checkbox",
                                checked: Ae.required,
                                onChange: (Bt) => {
                                  const gr = Bt.target.checked;
                                  ye((Hr) => ({
                                    ...Hr,
                                    required: gr
                                  }));
                                }
                              }),
                              jsxRuntimeExports.jsx("span", {
                                children: "\u0432\u0430\u0436\u043D\u043E"
                              })
                            ]
                          })
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-modal__footer",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-btn docx-btn--secondary",
                      onClick: () => ye((Bt) => ({
                        ...Bt,
                        isOpen: false
                      })),
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-btn docx-btn--primary",
                      onClick: sr,
                      children: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C"
                    })
                  ]
                })
              ]
            })
          })
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: Re && jsxRuntimeExports.jsx("div", {
            className: "docx-modal-layer",
            children: jsxRuntimeExports.jsxs(motion.div, {
              className: "docx-modal docx-audit-modal",
              initial: {
                scale: 0.9,
                opacity: 0
              },
              animate: {
                scale: 1,
                opacity: 1
              },
              exit: {
                scale: 0.9,
                opacity: 0
              },
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "docx-modal__header docx-audit-modal__header",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "docx-eyebrow",
                          children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439"
                        }),
                        jsxRuntimeExports.jsx("h2", {
                          children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0439"
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: (ut == null ? void 0 : ut.name) || "\u0428\u0430\u0431\u043B\u043E\u043D \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-icon-btn",
                      onClick: () => $e(false),
                      children: jsxRuntimeExports.jsx(X$1, {
                        size: 20
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "docx-modal__body docx-audit-modal__body",
                  children: Ie ? jsxRuntimeExports.jsxs("div", {
                    className: "docx-audit-loading",
                    children: [
                      jsxRuntimeExports.jsx(LoaderCircle, {
                        className: "docx-spin",
                        size: 34
                      }),
                      jsxRuntimeExports.jsx("p", {
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u0438..."
                      })
                    ]
                  }) : Pe.length === 0 ? jsxRuntimeExports.jsxs("div", {
                    className: "docx-empty-state",
                    children: [
                      jsxRuntimeExports.jsx(Clock, {
                        size: 48
                      }),
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u0418\u0441\u0442\u043E\u0440\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442"
                      }),
                      jsxRuntimeExports.jsx("p", {
                        children: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0435\u0449\u0435 \u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043B\u0441\u044F."
                      })
                    ]
                  }) : jsxRuntimeExports.jsx("div", {
                    className: "docx-audit-list",
                    children: Pe.map((Bt, gr) => {
                      const Hr = parseAuditPayload(Bt), Mr = Bt.id || Bt._id || `${Bt.timestamp || "audit"}-${gr}`, Zr = Je === Mr, rr = String(Bt.format || "docx").toLowerCase();
                      return jsxRuntimeExports.jsxs("article", {
                        className: `docx-audit-card ${Zr ? "is-open" : ""}`,
                        children: [
                          jsxRuntimeExports.jsx("div", {
                            className: "docx-audit-card__timeline",
                            children: jsxRuntimeExports.jsx("span", {})
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "docx-audit-card__main",
                            children: [
                              jsxRuntimeExports.jsxs("div", {
                                className: "docx-audit-card__top",
                                children: [
                                  jsxRuntimeExports.jsxs("div", {
                                    children: [
                                      jsxRuntimeExports.jsx("strong", {
                                        children: formatAuditTimestamp(Bt.timestamp)
                                      }),
                                      jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          Bt.username || "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
                                          Bt.userId ? ` \xB7 ID ${Bt.userId}` : ""
                                        ]
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsx("span", {
                                    className: `docx-badge ${rr === "pdf" ? "docx-badge--danger" : "docx-badge--primary"}`,
                                    children: rr.toUpperCase()
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("div", {
                                className: "docx-audit-meta",
                                children: [
                                  jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      jsxRuntimeExports.jsx("small", {
                                        children: "Template ID"
                                      }),
                                      jsxRuntimeExports.jsx("b", {
                                        children: Bt.templateId || (ut == null ? void 0 : ut.ID) || (ut == null ? void 0 : ut.id) || "\u2014"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      jsxRuntimeExports.jsx("small", {
                                        children: "Template"
                                      }),
                                      jsxRuntimeExports.jsx("b", {
                                        children: Bt.templateName || (ut == null ? void 0 : ut.name) || "\u2014"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      jsxRuntimeExports.jsx("small", {
                                        children: "Payload"
                                      }),
                                      jsxRuntimeExports.jsx("b", {
                                        children: Hr ? "\u0415\u0441\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435" : "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
                                      })
                                    ]
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                className: "docx-audit-data-toggle",
                                onClick: () => $t(Zr ? null : Mr),
                                children: [
                                  jsxRuntimeExports.jsx(FileJson, {
                                    size: 16
                                  }),
                                  jsxRuntimeExports.jsx("span", {
                                    children: Zr ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435" : "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435"
                                  }),
                                  jsxRuntimeExports.jsx(ChevronRight, {
                                    size: 16
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsx(AnimatePresence, {
                                initial: false,
                                children: Zr && jsxRuntimeExports.jsx(motion.div, {
                                  className: "docx-audit-payload",
                                  initial: {
                                    opacity: 0,
                                    height: 0
                                  },
                                  animate: {
                                    opacity: 1,
                                    height: "auto"
                                  },
                                  exit: {
                                    opacity: 0,
                                    height: 0
                                  },
                                  transition: {
                                    duration: 0.22
                                  },
                                  children: Hr ? jsxRuntimeExports.jsx("pre", {
                                    children: typeof Hr == "string" ? Hr : JSON.stringify(Hr, null, 2)
                                  }) : jsxRuntimeExports.jsxs("div", {
                                    className: "docx-audit-payload__empty",
                                    children: [
                                      jsxRuntimeExports.jsx(Info, {
                                        size: 18
                                      }),
                                      jsxRuntimeExports.jsx("span", {
                                        children: "\u0412 \u044D\u0442\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438 \u043D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043D\u043E\u0433\u043E payload."
                                      })
                                    ]
                                  })
                                })
                              })
                            ]
                          })
                        ]
                      }, Mr);
                    })
                  })
                })
              ]
            })
          })
        }),
        jsxRuntimeExports.jsx(ApiDocsModal, {
          isOpen: !!ve,
          template: ve,
          onClose: () => Se(null)
        })
      ]
    });
  };
}
