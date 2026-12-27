// Recovered from the production release. Shared dependencies are bound once.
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
  DOCX_ROW_FILTER_OPERATORS,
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
  buildDocxPayloadWithOperator,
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
  getDocxTableFilterGroups,
  getInitialFormState,
  getInitialVariant,
  getPlacement,
  getRoleName,
  getTableFilterFields,
  getVariantDynamicRequirements,
  initialBankingDocx,
  isDocxRowFilterSource,
  jsxRuntimeExports,
  mergeDocxTableFilterGroups,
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
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState("daily"), [p, m] = reactExports.useState(true), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState("all"), [S, C] = reactExports.useState("all"), [_, R] = reactExports.useState(false), [D, T] = reactExports.useState(null), [O, M] = reactExports.useState(""), [H, Y] = reactExports.useState(false), [ee, ne] = reactExports.useState(null), [ie, se] = reactExports.useState(0), [fe, de] = reactExports.useState({}), [he, Ae] = reactExports.useState("external"), [ce, oe] = reactExports.useState({}), [pe, ue] = reactExports.useState(false), [le, ve] = reactExports.useState({}), [ge, be] = reactExports.useState({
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
    }), [Ee, _e] = reactExports.useState({
      isOpen: false,
      html: "",
      isLoading: false,
      error: "",
      variantIndex: null,
      fileName: ""
    }), [xe, Se] = reactExports.useState(null), [je, Te] = reactExports.useState(false), [Ie, ke] = reactExports.useState([]), [$e, ct] = reactExports.useState(false), [jt, St] = reactExports.useState(null), [it, Ft] = reactExports.useState(null), kt = (Xe, Sr, Yr) => {
      var _a, _b, _c, _d, _e2, _f;
      const Fr = normalizeDocxKeyMapping(Yr), xn = parseSystemKeyForBuilder(Fr.systemKey), lr = xn.type === "table" ? (_c = (_b = (_a = v == null ? void 0 : v.variants) == null ? void 0 : _a[Xe]) == null ? void 0 : _b.keys) == null ? void 0 : _c.map(normalizeDocxKeyMapping).find((Mr, Cn) => {
        if (Cn === Sr || normalizeDocxTableFilters(Mr.filters).length === 0) return false;
        const Rn = parseSystemKeyForBuilder(Mr.systemKey);
        return Rn.type === "table" && Rn.tableSource === xn.tableSource;
      }) : null, Nr = normalizeDocxTableFilters(Fr.filters).length > 0 ? Fr : lr || Fr, Yt = xn.type === "table" && isDocxRowFilterSource(xn.tableSource) ? mergeDocxTableFilterGroups(getDocxTableFilterGroups(((_f = (_e2 = (_d = v == null ? void 0 : v.variants) == null ? void 0 : _d[Xe]) == null ? void 0 : _e2.keys) == null ? void 0 : _f.map(normalizeDocxKeyMapping)) || [], xn.tableSource, {
        includeIncomplete: true
      })) : null, ar = (Yt == null ? void 0 : Yt.filters) || normalizeDocxTableFilters(Nr.filters), Rr = ar.length === 0 ? parseLegacyTableFilters(xn.legacyTableFilter, xn.tableSource) : {
        filters: ar,
        filterMode: (Yt == null ? void 0 : Yt.filterMode) || Nr.filterMode,
        recognized: true
      };
      be({
        isOpen: true,
        variantIndex: Xe,
        keyIndex: Sr,
        docxKey: Fr.docxKey,
        type: xn.type,
        simpleKey: xn.simpleKey,
        tableSource: xn.tableSource,
        tableField: xn.tableField,
        tableFormat: xn.tableFormat,
        tableFormatCustom: xn.tableFormatCustom,
        tableFilters: Rr.filters,
        filterMode: Rr.filterMode || Nr.filterMode || "all",
        legacyTableFilter: Rr.recognized ? "" : xn.legacyTableFilter || "",
        formulaExpression: xn.formulaExpression,
        defaultValue: Fr.defaultValue || "",
        required: Fr.required || false
      });
    }, pr = () => {
      if (ge.type === "table" ? ge.tableFilters.find((xn) => docxFilterNeedsValue(xn.operator) && String(xn.value ?? "").trim() === "") : null) {
        alert("\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0438\u0442\u0435 \u043D\u0435\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u043E\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u0435.");
        return;
      }
      const Sr = buildSystemKeyFromBuilder(ge);
      let Yr = ge.docxKey;
      !Yr && ge.type === "simple" && ge.simpleKey ? Yr = ge.simpleKey.split(".").pop() || ge.simpleKey : !Yr && ge.type === "table" && (Yr = `${ge.tableSource}_${ge.tableField}`);
      const Fr = {
        systemKey: Sr,
        docxKey: Yr,
        defaultValue: ge.defaultValue,
        required: ge.required,
        filters: ge.type === "table" ? normalizeDocxTableFilters(ge.tableFilters) : [],
        filterMode: ge.filterMode === "any" ? "any" : "all"
      };
      ge.type === "table" ? A((xn) => {
        const lr = [
          ...xn.variants
        ], Nr = lr[ge.variantIndex], Yt = {
          filters: Fr.filters,
          filterMode: Fr.filterMode
        }, ar = (Nr.keys || []).map((Rr, Mr) => {
          if (Mr === ge.keyIndex) return {
            ...Rr,
            ...Fr
          };
          const Cn = parseSystemKeyForBuilder(normalizeDocxKeyMapping(Rr).systemKey);
          return Cn.type === "table" && Cn.tableSource === ge.tableSource ? {
            ...Rr,
            ...Yt
          } : Rr;
        });
        return lr[ge.variantIndex] = {
          ...Nr,
          keys: ar
        }, {
          ...xn,
          variants: lr
        };
      }) : er(ge.variantIndex, ge.keyIndex, Fr), be((xn) => ({
        ...xn,
        isOpen: false
      }));
    }, Ir = () => {
      const Xe = getTableFilterFields(ge.tableSource), Sr = isDocxRowFilterSource(ge.tableSource) && Xe.find((Yr) => Yr.value === ge.tableField) || Xe[0];
      Sr && be((Yr) => ({
        ...Yr,
        legacyTableFilter: "",
        tableFilters: [
          ...Yr.tableFilters,
          createDocxTableFilter(Sr.value, Sr.type)
        ]
      }));
    }, vr = (Xe, Sr) => {
      be((Yr) => ({
        ...Yr,
        legacyTableFilter: "",
        tableFilters: Yr.tableFilters.map((Fr) => Fr.id === Xe ? {
          ...Fr,
          ...Sr
        } : Fr)
      }));
    }, zt = (Xe) => {
      be((Sr) => ({
        ...Sr,
        legacyTableFilter: "",
        tableFilters: Sr.tableFilters.filter((Yr) => Yr.id !== Xe)
      }));
    }, or = (Xe) => {
      var _a;
      const Sr = (_a = v == null ? void 0 : v.variants) == null ? void 0 : _a[Xe];
      if (!Sr) return;
      const Yr = (Sr.keys || []).map((Fr) => ({
        ...Fr
      }));
      A((Fr) => ({
        ...Fr,
        variants: [
          ...Fr.variants,
          {
            name: `${Sr.name} (\u043A\u043E\u043F\u0438\u044F)`,
            description: Sr.description || "",
            outputFileName: Sr.outputFileName ? `${Sr.outputFileName}_copy` : "",
            templatePath: Sr.templatePath || "",
            language: Sr.language || "",
            keys: Yr
          }
        ]
      }));
    }, _r = async () => {
      m(true);
      try {
        const Xe = localStorage.getItem("token") || localStorage.getItem("access_token"), Sr = await axios.get(`${API_URL$6}/api/docx/templates`, {
          headers: {
            Authorization: `Bearer ${Xe}`
          }
        });
        u(Array.isArray(Sr.data) ? Sr.data : []);
      } catch (Xe) {
        console.error(Xe), alert("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u044B");
      } finally {
        m(false);
      }
    };
    reactExports.useEffect(() => {
      _r();
    }, []), reactExports.useEffect(() => {
      h === null && _e((Xe) => ({
        ...Xe,
        isOpen: false,
        variantIndex: null
      }));
    }, [
      h
    ]);
    const $t = reactExports.useMemo(() => i.map((Xe) => ({
      ...Xe,
      parsedRoles: normalizeDocxRoles(Xe.roles),
      parsedVariants: normalizeDocxVariants(Xe.variants)
    })), [
      i
    ]), ir = reactExports.useMemo(() => {
      const Xe = b.trim().toLowerCase();
      return $t.filter((Sr) => {
        const Yr = !Xe || [
          Sr.name,
          Sr.description,
          Sr.page,
          Sr.section
        ].filter(Boolean).some((Nr) => String(Nr).toLowerCase().includes(Xe)), Fr = j === "all" || Sr.page === j, xn = S === "all" || Sr.parsedRoles.length === 0 || Sr.parsedRoles.includes(Number(S));
        return (d === "banking" ? !!Sr.internetBanking : !Sr.internetBanking) && Yr && Fr && xn;
      });
    }, [
      $t,
      j,
      S,
      b,
      d
    ]), Pr = $t.filter((Xe) => d === "banking" ? !!Xe.internetBanking : !Xe.internetBanking), rr = Pr.reduce((Xe, Sr) => Xe + Sr.parsedVariants.length, 0), wr = Pr.reduce((Xe, Sr) => Xe + Sr.parsedVariants.reduce((Yr, Fr) => {
      var _a;
      return Yr + (((_a = Fr.keys) == null ? void 0 : _a.length) || 0);
    }, 0), 0), Tr = reactExports.useMemo(() => {
      const Xe = O.trim().toLowerCase();
      return Xe ? docxDictionary.map((Sr) => ({
        ...Sr,
        keys: Sr.keys.filter((Yr) => [
          Yr.key,
          Yr.description,
          Sr.category
        ].filter(Boolean).some((Fr) => String(Fr).toLowerCase().includes(Xe)))
      })).filter((Sr) => Sr.keys.length > 0) : docxDictionary;
    }, [
      O
    ]), cr = () => {
      A(d === "banking" ? {
        ...getInitialFormState(),
        page: "InternetBanking",
        section: "overview",
        internetBanking: initialBankingDocx(),
        roles: [],
        pdfRoles: [],
        docxRoles: []
      } : getInitialFormState()), ve({}), g("add");
    }, xr = (Xe) => {
      const Sr = normalizeDocxVariants(Xe.variants), Yr = parseDocxJsonField(Xe.conditions || Xe.Conditions, []);
      A({
        ...Xe,
        uniqueIdFormat: Xe.uniqueIdFormat || Xe.UniqueIdFormat || "",
        mobileDocumentType: Xe.mobileDocumentType || Xe.MobileDocumentType || "",
        mobileEnabled: !!(Xe.mobileEnabled ?? Xe.MobileEnabled),
        roles: normalizeDocxRoles(Xe.roles),
        pdfRoles: normalizeDocxRoles(Xe.pdfRoles || Xe.PdfRoles),
        docxRoles: normalizeDocxRoles(Xe.docxRoles || Xe.DocxRoles),
        variants: Sr.length > 0 ? Sr : [
          getInitialVariant()
        ],
        conditions: Array.isArray(Yr) ? Yr : []
      }), ve({}), g("edit");
    }, Ur = (Xe, Sr) => {
      A((Yr) => {
        const Fr = [
          ...Yr.variants
        ];
        return Fr[Xe] = {
          ...Fr[Xe],
          ...Sr
        }, {
          ...Yr,
          variants: Fr
        };
      });
    }, er = (Xe, Sr, Yr) => {
      A((Fr) => {
        const xn = [
          ...Fr.variants
        ], lr = [
          ...xn[Xe].keys || []
        ];
        return lr[Sr] = {
          ...lr[Sr],
          ...Yr
        }, xn[Xe] = {
          ...xn[Xe],
          keys: lr
        }, {
          ...Fr,
          variants: xn
        };
      });
    }, mr = async (Xe) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u0448\u0430\u0431\u043B\u043E\u043D?")) try {
        const Sr = localStorage.getItem("token") || localStorage.getItem("access_token");
        await axios.delete(`${API_URL$6}/api/docx/templates/${Xe}`, {
          headers: {
            Authorization: `Bearer ${Sr}`
          }
        }), _r();
      } catch (Sr) {
        console.error(Sr), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0430");
      }
    }, nr = async (Xe, Sr) => {
      if (!Sr) return;
      const Yr = new FormData();
      Yr.append("template", Sr);
      try {
        const Fr = localStorage.getItem("token") || localStorage.getItem("access_token"), xn = await axios.post(`${API_URL$6}/api/docx/templates/upload`, Yr, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${Fr}`
          }
        });
        Ur(Xe, {
          templatePath: xn.data.url
        }), yr(Xe, xn.data.url, Sr);
      } catch (Fr) {
        console.error(Fr), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0444\u0430\u0439\u043B\u0430");
      }
    }, yr = async (Xe, Sr, Yr) => {
      if (Ee.isOpen && Ee.variantIndex === Xe && !Yr) {
        _e((Fr) => ({
          ...Fr,
          isOpen: false,
          variantIndex: null
        }));
        return;
      }
      _e({
        isOpen: true,
        html: "",
        isLoading: true,
        error: "",
        variantIndex: Xe,
        fileName: Yr ? Yr.name : Sr ? Sr.split("/").pop() : "\u0424\u0430\u0439\u043B"
      });
      try {
        const Fr = localStorage.getItem("token") || localStorage.getItem("access_token");
        let xn;
        if (Yr) {
          const lr = new FormData();
          lr.append("template", Yr), xn = await axios.post(`${API_URL$6}/api/docx/templates/preview`, lr, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${Fr}`
            }
          });
        } else xn = await axios.post(`${API_URL$6}/api/docx/templates/preview`, {
          templatePath: Sr
        }, {
          headers: {
            Authorization: `Bearer ${Fr}`
          }
        });
        _e((lr) => ({
          ...lr,
          html: xn.data.html,
          isLoading: false
        }));
      } catch (Fr) {
        console.error("Preview fetch error", Fr), _e((xn) => ({
          ...xn,
          isLoading: false,
          error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u0435\u0432\u044C\u044E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
        }));
      }
    }, rn = () => {
      A((Xe) => ({
        ...Xe,
        variants: [
          ...Xe.variants,
          {
            ...getInitialVariant(),
            name: `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${Xe.variants.length + 1}`
          }
        ]
      }));
    }, mn = (Xe) => {
      if (v.variants.length <= 1) {
        alert("\u0428\u0430\u0431\u043B\u043E\u043D \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043A\u0430\u043A \u043C\u0438\u043D\u0438\u043C\u0443\u043C \u043E\u0434\u0438\u043D \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438");
        return;
      }
      A((Sr) => ({
        ...Sr,
        variants: Sr.variants.filter((Yr, Fr) => Fr !== Xe)
      }));
    }, Gn = (Xe) => {
      A((Sr) => {
        const Yr = [
          ...Sr.variants
        ];
        return Yr[Xe] = {
          ...Yr[Xe],
          keys: [
            ...Yr[Xe].keys || [],
            {
              docxKey: "",
              systemKey: "",
              defaultValue: "",
              required: false
            }
          ]
        }, {
          ...Sr,
          variants: Yr
        };
      });
    }, Qn = (Xe, Sr) => {
      A((Yr) => {
        const Fr = [
          ...Yr.variants
        ];
        return Fr[Xe] = {
          ...Fr[Xe],
          keys: Fr[Xe].keys.filter((xn, lr) => lr !== Sr)
        }, {
          ...Yr,
          variants: Fr
        };
      });
    }, bn = (Xe) => {
      T(Xe), M(""), R(true);
    }, ta = (Xe) => {
      D !== null && A((Sr) => {
        const Yr = [
          ...Sr.variants
        ], Fr = Yr[D], xn = Fr.keys || [];
        return xn.some((lr) => normalizeDocxKeyMapping(lr).docxKey === Xe.key) ? (alert("\u042D\u0442\u043E\u0442 DOCX-\u043A\u043B\u044E\u0447 \u0443\u0436\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0434\u0430\u043D\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442"), Sr) : (Yr[D] = {
          ...Fr,
          keys: [
            ...xn,
            {
              docxKey: Xe.key,
              systemKey: Xe.key,
              defaultValue: "",
              required: false
            }
          ]
        }, {
          ...Sr,
          variants: Yr
        });
      });
    }, ia = async () => {
      var _a, _b;
      if (!v.name.trim()) {
        alert("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043D\u043E\u043F\u043A\u0438/\u0448\u0430\u0431\u043B\u043E\u043D\u0430");
        return;
      }
      if (!v.page.trim() || !v.section.trim()) {
        alert("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0438 \u0440\u0430\u0437\u0434\u0435\u043B, \u0433\u0434\u0435 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u044C\u0441\u044F \u043A\u043D\u043E\u043F\u043A\u0430");
        return;
      }
      const Xe = [];
      for (let Fr = 0; Fr < v.variants.length; Fr += 1) {
        const xn = v.variants[Fr];
        if (!xn.name.trim()) {
          alert(`\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 #${Fr + 1}`);
          return;
        }
        if (!xn.templatePath) {
          alert(`\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 DOCX-\u0444\u0430\u0439\u043B \u0434\u043B\u044F \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 "${xn.name}"`);
          return;
        }
        const lr = Array.isArray(xn.keys) ? xn.keys : [], Nr = [];
        for (let Yt = 0; Yt < lr.length; Yt += 1) {
          const ar = normalizeDocxKeyMapping(lr[Yt]);
          if (ar.docxKey || ar.systemKey || ar.defaultValue || lr[Yt].required) {
            if (!ar.docxKey || !ar.systemKey) {
              alert(`\u0412 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 "${xn.name}" \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0438 DOCX-\u043A\u043B\u044E\u0447, \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0432 \u0441\u0442\u0440\u043E\u043A\u0435 #${Yt + 1}`);
              return;
            }
            Nr.push(ar);
          }
        }
        Xe.push({
          ...normalizeDocxVariant({
            ...xn,
            keys: Nr
          }, Fr)
        });
      }
      if (v.mobileEnabled) {
        if (!v.mobileDocumentType) {
          alert("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F");
          return;
        }
        const Fr = Xe.map((xn) => String(xn.language || "").trim().toLowerCase());
        if (Fr.some((xn) => !xn)) {
          alert("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u044F\u0437\u044B\u043A \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430");
          return;
        }
        if (new Set(Fr).size !== Fr.length) {
          alert("\u0414\u043B\u044F \u043E\u0434\u043D\u043E\u0433\u043E \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u043B\u044C\u0437\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0434\u0432\u0430 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u0441 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u043C \u044F\u0437\u044B\u043A\u043E\u043C");
          return;
        }
      }
      const Yr = (Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, [])).map((Fr) => ({
        key: String(Fr.key || "").trim(),
        operator: String(Fr.operator || "=").trim(),
        value: String(Fr.value || "").trim()
      })).filter((Fr) => Fr.key);
      try {
        const Fr = localStorage.getItem("token") || localStorage.getItem("access_token"), xn = {
          ...v,
          roles: v.roles,
          variants: Xe,
          conditions: Yr
        };
        h === "add" ? await axios.post(`${API_URL$6}/api/docx/templates`, xn, {
          headers: {
            Authorization: `Bearer ${Fr}`
          }
        }) : await axios.put(`${API_URL$6}/api/docx/templates/${v.ID || v.id}`, xn, {
          headers: {
            Authorization: `Bearer ${Fr}`
          }
        }), g(null), A(null), _r();
      } catch (Fr) {
        console.error(Fr), alert(((_b = (_a = Fr.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0448\u0430\u0431\u043B\u043E\u043D\u0430");
      }
    }, la = async (Xe) => {
      St(Xe), Te(true), ct(true), Ft(null);
      try {
        const Sr = localStorage.getItem("token") || localStorage.getItem("access_token"), Yr = await axios.get(`${API_URL$6}/api/docx/audit?templateId=${Xe.ID || Xe.id}`, {
          headers: {
            Authorization: `Bearer ${Sr}`
          }
        });
        ke(Yr.data || []);
      } catch (Sr) {
        console.error(Sr), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0430\u0443\u0434\u0438\u0442\u0430"), ke([]);
      } finally {
        ct(false);
      }
    }, oa = (Xe) => {
      const Sr = Xe.parsedVariants || normalizeDocxVariants(Xe.variants);
      if (Sr.length === 0) {
        alert("\u0423 \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u043D\u0435\u0442 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0445 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432 \u0434\u043B\u044F \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438");
        return;
      }
      ne({
        ...Xe,
        parsedVariants: Sr
      }), se(0), de(createTestInputs(Sr[0])), oe(createExternalDocxTestInputs(Sr[0])), Ae(Xe.internetBanking ? "manual" : "external"), Y(true);
    }, Ja = (Xe) => {
      const Sr = ee.parsedVariants || normalizeDocxVariants(ee.variants);
      se(Xe), de(createTestInputs(Sr[Xe])), oe(createExternalDocxTestInputs(Sr[Xe]));
    }, Va = async () => {
      var _a, _b, _c, _d, _e2;
      const Sr = (ee.parsedVariants || normalizeDocxVariants(ee.variants))[ie];
      if (Sr) try {
        const Yr = localStorage.getItem("token") || localStorage.getItem("access_token"), Fr = getVariantDynamicRequirements(Sr), xn = he === "external" ? buildExternalDocxApiPayload({
          templateId: ee.ID || ee.id,
          templatePath: Sr.templatePath,
          format: "pdf",
          documentType: ee.mobileDocumentType || ee.MobileDocumentType || "",
          language: Sr.language || "ru",
          variantName: Sr.name || "",
          inputs: ce,
          requirements: Fr
        }) : {
          templatePath: Sr.templatePath,
          data: await buildDocxPayloadWithOperator(Sr, {}, fe, ee.uniqueIdFormat || ee.UniqueIdFormat, () => axios.get(`${API_URL$6}/user`, {
            headers: {
              Authorization: `Bearer ${Yr}`
            },
            timeout: 15e3
          })),
          format: "pdf"
        };
        if (he === "external") {
          const Mr = validateExternalDocxInputs(Fr, ce);
          if (Mr.length > 0) {
            alert(`\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F: ${Mr.join(", ")}`);
            return;
          }
        }
        ue(true);
        const lr = he === "external" ? `${API_URL$6}/api/docx/external/generate` : `${API_URL$6}/api/docx/generate`, Nr = await axios.post(lr, {
          ...xn,
          auditSource: "generator"
        }, {
          headers: {
            Authorization: `Bearer ${Yr}`,
            "Content-Type": "application/json"
          },
          responseType: "blob"
        }), Yt = window.URL.createObjectURL(new Blob([
          Nr.data
        ])), ar = document.createElement("a"), Rr = sanitizeDocxFileName(Sr.outputFileName || `${ee.name}_${Sr.name}`, "generated");
        ar.href = Yt, ar.setAttribute("download", `${Rr}.pdf`), document.body.appendChild(ar), ar.click(), ar.remove(), window.URL.revokeObjectURL(Yt);
      } catch (Yr) {
        console.error(Yr);
        let Fr = "\u041E\u0448\u0438\u0431\u043A\u0430 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438 \u0442\u0435\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430";
        if (((_a = Yr.response) == null ? void 0 : _a.data) instanceof Blob) try {
          const xn = await Yr.response.data.text(), lr = JSON.parse(xn);
          Fr = lr.error || lr.message || Fr;
        } catch {
        }
        else (((_c = (_b = Yr.response) == null ? void 0 : _b.data) == null ? void 0 : _c.error) || ((_e2 = (_d = Yr.response) == null ? void 0 : _d.data) == null ? void 0 : _e2.message)) && (Fr = Yr.response.data.error || Yr.response.data.message);
        alert(Fr);
      } finally {
        ue(false);
      }
    }, Ca = (Xe) => !Xe || Xe.length === 0 ? jsxRuntimeExports.jsx("span", {
      className: "docx-chip docx-chip--muted",
      children: "\u0412\u0441\u0435 \u0440\u043E\u043B\u0438"
    }) : Xe.map((Sr) => jsxRuntimeExports.jsx("span", {
      className: "docx-chip",
      children: getRoleName(Sr)
    }, Sr)), wa = reactExports.useMemo(() => Ee.isOpen ? jsxRuntimeExports.jsxs("aside", {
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
                    Ee.fileName
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("button", {
              type: "button",
              className: "docx-icon-btn",
              onClick: () => _e((Xe) => ({
                ...Xe,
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
          children: Ee.isLoading ? jsxRuntimeExports.jsxs("div", {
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
          }) : Ee.error ? jsxRuntimeExports.jsxs("div", {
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
                children: Ee.error
              })
            ]
          }) : jsxRuntimeExports.jsx("div", {
            className: "docx-html-container",
            dangerouslySetInnerHTML: {
              __html: Ee.html
            }
          })
        })
      ]
    }) : null, [
      Ee.isOpen,
      Ee.isLoading,
      Ee.error,
      Ee.html,
      Ee.fileName
    ]);
    return jsxRuntimeExports.jsxs("div", {
      className: "docx-page",
      children: [
        jsxRuntimeExports.jsx("datalist", {
          id: "docx-system-keys",
          children: dictionaryItems.map((Xe) => jsxRuntimeExports.jsx("option", {
            value: Xe.key,
            children: Xe.description
          }, Xe.key))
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
                  onClick: cr,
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
              ].map(([Xe, Sr]) => jsxRuntimeExports.jsx("button", {
                type: "button",
                role: "tab",
                "aria-selected": d === Xe,
                className: `docx-btn ${d === Xe ? "docx-btn--primary" : "docx-btn--secondary"}`,
                onClick: () => {
                  f(Xe), w("all"), C("all");
                },
                children: Sr
              }, Xe))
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
                      children: Pr.length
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
                      children: rr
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
                      children: wr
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
                      onChange: (Xe) => E(Xe.target.value)
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(CustomSelect$1, {
                  value: j,
                  onChange: (Xe) => w(Xe),
                  options: [
                    {
                      value: "all",
                      label: "\u0412\u0441\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"
                    },
                    ...[
                      ...new Set((d === "banking" ? IB_DOCX_PLACEMENTS : BUTTON_PLACEMENTS).filter((Xe) => Xe.page).map((Xe) => Xe.page))
                    ].map((Xe) => ({
                      value: Xe,
                      label: Xe
                    }))
                  ]
                }),
                d === "daily" && jsxRuntimeExports.jsx(CustomSelect$1, {
                  value: S,
                  onChange: (Xe) => C(Xe),
                  options: [
                    {
                      value: "all",
                      label: "\u0412\u0441\u0435 \u0440\u043E\u043B\u0438"
                    },
                    ...SYSTEM_ROLES.map((Xe) => ({
                      value: String(Xe.id),
                      label: Xe.name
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
            }) : ir.length === 0 ? jsxRuntimeExports.jsxs("div", {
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
                  onClick: cr,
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
              children: ir.map((Xe) => {
                const Sr = getPlacement(Xe.page, Xe.section);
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
                              children: Sr.group
                            }),
                            jsxRuntimeExports.jsx("h2", {
                              children: Xe.name
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("span", {
                          className: "docx-count-badge",
                          children: [
                            Xe.parsedVariants.length,
                            " ",
                            Xe.parsedVariants.length === 1 ? "\u0432\u0430\u0440\u0438\u0430\u043D\u0442" : "\u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430"
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("p", {
                      className: "docx-template-description",
                      children: Xe.description || "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E"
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
                              children: Sr.title
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: Sr.hint
                            }),
                            jsxRuntimeExports.jsxs("code", {
                              children: [
                                Xe.page,
                                " / ",
                                Xe.section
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
                              children: Xe.internetBanking ? "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044F \u0432 \u0418\u0411" : "\u0420\u043E\u043B\u0438"
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-chip-list",
                              children: Xe.internetBanking ? Xe.internetBanking.enabled ? "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \xB7 \u043F\u043E \u043F\u0440\u0430\u0432\u0430\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u0430" : "\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430" : Ca(Xe.parsedRoles)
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
                                Xe.parsedVariants.slice(0, 3).map((Yr, Fr) => {
                                  var _a;
                                  return jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      Yr.name,
                                      " \xB7 ",
                                      ((_a = Yr.keys) == null ? void 0 : _a.length) || 0,
                                      " \u043A\u043B\u044E\u0447."
                                    ]
                                  }, `${Yr.name}-${Fr}`);
                                }),
                                Xe.parsedVariants.length > 3 && jsxRuntimeExports.jsxs("span", {
                                  children: [
                                    "+",
                                    Xe.parsedVariants.length - 3,
                                    " \u0435\u0449\u0435"
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        Xe.conditions && parseDocxJsonField(Xe.conditions, []).length > 0 && jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsxs("span", {
                              className: "docx-meta-label",
                              children: [
                                "\u0423\u0441\u043B\u043E\u0432\u0438\u044F (",
                                parseDocxJsonField(Xe.conditions, []).length,
                                ")"
                              ]
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "docx-variant-mini-list",
                              children: parseDocxJsonField(Xe.conditions, []).map((Yr, Fr) => jsxRuntimeExports.jsxs("span", {
                                children: [
                                  jsxRuntimeExports.jsx("code", {
                                    children: Yr.key
                                  }),
                                  " ",
                                  Yr.operator,
                                  " ",
                                  jsxRuntimeExports.jsx("code", {
                                    children: Yr.value
                                  })
                                ]
                              }, Fr))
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
                          onClick: () => xr(Xe),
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
                          onClick: () => oa(Xe),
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
                          onClick: () => Se(Xe),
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
                          onClick: () => la(Xe),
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
                          onClick: () => mr(Xe.ID || Xe.id),
                          title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",
                          children: jsxRuntimeExports.jsx(Trash2, {
                            size: 16
                          })
                        })
                      ]
                    })
                  ]
                }, Xe.ID || Xe.id);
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
                  onClick: ia,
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
                gridTemplateColumns: Ee.isOpen ? "minmax(0, 1.15fr) minmax(0, 0.85fr) 320px" : "minmax(0, 1fr) 320px",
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
                                  onChange: (Xe) => A({
                                    ...v,
                                    name: Xe.target.value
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
                                  onChange: (Xe) => A({
                                    ...v,
                                    description: Xe.target.value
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
                                  onChange: (Xe) => A({
                                    ...v,
                                    uniqueIdFormat: Xe.target.value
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
                                      onChange: (Xe) => A({
                                        ...v,
                                        mobileDocumentType: Xe,
                                        mobileEnabled: !!Xe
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
                                          onChange: (Xe) => A({
                                            ...v,
                                            mobileEnabled: Xe.target.checked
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
                              children: BUTTON_PLACEMENTS.map((Xe) => {
                                const Sr = Xe.id === "custom" ? !BUTTON_PLACEMENTS.some((Yr) => Yr.id !== "custom" && Yr.page === v.page && Yr.section === v.section) : Xe.page === v.page && Xe.section === v.section;
                                return jsxRuntimeExports.jsxs("button", {
                                  type: "button",
                                  className: `docx-placement-option ${Sr ? "is-active" : ""}`,
                                  onClick: () => A({
                                    ...v,
                                    page: Xe.page || v.page,
                                    section: Xe.section || v.section
                                  }),
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      children: Xe.group
                                    }),
                                    jsxRuntimeExports.jsx("strong", {
                                      children: Xe.title
                                    }),
                                    jsxRuntimeExports.jsx("small", {
                                      children: Xe.hint
                                    })
                                  ]
                                }, Xe.id);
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
                                      onChange: (Xe) => A({
                                        ...v,
                                        page: Xe.target.value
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
                                      onChange: (Xe) => A({
                                        ...v,
                                        section: Xe.target.value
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
                                      const Xe = Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, []);
                                      A({
                                        ...v,
                                        conditions: [
                                          ...Xe,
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
                              const Xe = Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, []);
                              return Xe.length === 0 ? jsxRuntimeExports.jsxs("div", {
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
                                  Xe.map((Sr, Yr) => {
                                    const Fr = getDictionaryItem(Sr.key);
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
                                              value: Sr.key || "",
                                              onChange: (xn) => {
                                                const lr = [
                                                  ...Xe
                                                ];
                                                lr[Yr] = {
                                                  ...lr[Yr],
                                                  key: xn.target.value
                                                }, A({
                                                  ...v,
                                                  conditions: lr
                                                });
                                              },
                                              placeholder: "client.fullName \u0438\u043B\u0438 system.currentYear"
                                            }),
                                            Fr && jsxRuntimeExports.jsx("small", {
                                              children: Fr.description
                                            })
                                          ]
                                        }),
                                        jsxRuntimeExports.jsx("div", {
                                          className: "docx-field docx-field--small",
                                          children: jsxRuntimeExports.jsx(CustomSelect$1, {
                                            value: Sr.operator || "=",
                                            onChange: (xn) => {
                                              const lr = [
                                                ...Xe
                                              ];
                                              lr[Yr] = {
                                                ...lr[Yr],
                                                operator: xn
                                              }, A({
                                                ...v,
                                                conditions: lr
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
                                            value: Sr.value || "",
                                            onChange: (xn) => {
                                              const lr = [
                                                ...Xe
                                              ];
                                              lr[Yr] = {
                                                ...lr[Yr],
                                                value: xn.target.value
                                              }, A({
                                                ...v,
                                                conditions: lr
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
                                              const xn = Xe.filter((lr, Nr) => Nr !== Yr);
                                              A({
                                                ...v,
                                                conditions: xn
                                              });
                                            },
                                            title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435",
                                            children: jsxRuntimeExports.jsx(X$1, {
                                              size: 16
                                            })
                                          })
                                        })
                                      ]
                                    }, Yr);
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
                              children: SYSTEM_ROLES.map((Xe) => {
                                const Sr = v.roles.includes(Xe.id);
                                return jsxRuntimeExports.jsxs("button", {
                                  type: "button",
                                  className: `docx-role-toggle ${Sr ? "is-active" : ""}`,
                                  onClick: () => {
                                    const Yr = Sr ? v.roles.filter((Fr) => Fr !== Xe.id) : [
                                      ...v.roles,
                                      Xe.id
                                    ];
                                    A({
                                      ...v,
                                      roles: Yr
                                    });
                                  },
                                  children: [
                                    Sr && jsxRuntimeExports.jsx(Check, {
                                      size: 14
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      children: Xe.name
                                    })
                                  ]
                                }, Xe.id);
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
                                    const Xe = {};
                                    v.variants.forEach((Sr, Yr) => {
                                      Xe[Yr] = true;
                                    }), ve(Xe);
                                  },
                                  children: "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0441\u0435"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  type: "button",
                                  className: "docx-btn docx-btn--secondary",
                                  onClick: () => ve({}),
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
                                      onChange: (Xe) => {
                                        Xe !== "" && or(Number(Xe));
                                      },
                                      options: [
                                        {
                                          value: "",
                                          label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442..."
                                        },
                                        ...v.variants.map((Xe, Sr) => ({
                                          value: String(Sr),
                                          label: `${Sr + 1}. ${Xe.name || `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${Sr + 1}`}`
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
                          children: v.variants.map((Xe, Sr) => {
                            var _a;
                            return jsxRuntimeExports.jsxs("article", {
                              className: "docx-variant-card",
                              children: [
                                jsxRuntimeExports.jsxs("div", {
                                  className: "docx-variant-card__header",
                                  style: {
                                    marginBottom: le[Sr] ? "0px" : "16px"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsx("div", {
                                      className: "docx-variant-number",
                                      children: Sr + 1
                                    }),
                                    le[Sr] ? jsxRuntimeExports.jsxs("div", {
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
                                          children: Xe.name || `\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${Sr + 1}`
                                        }),
                                        jsxRuntimeExports.jsxs("span", {
                                          style: {
                                            color: "#6b7280",
                                            fontSize: "13px"
                                          },
                                          children: [
                                            Xe.templatePath ? Xe.templatePath.split("/").pop() : "\u0424\u0430\u0439\u043B \u043D\u0435 \u043F\u0440\u0438\u043A\u0440\u0435\u043F\u043B\u0435\u043D",
                                            " \xB7 ",
                                            ((_a = Xe.keys) == null ? void 0 : _a.length) || 0,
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
                                              value: Xe.name,
                                              onChange: (Yr) => Ur(Sr, {
                                                name: Yr.target.value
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
                                              value: Xe.outputFileName || "",
                                              onChange: (Yr) => Ur(Sr, {
                                                outputFileName: Yr.target.value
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
                                      onClick: () => ve((Yr) => ({
                                        ...Yr,
                                        [Sr]: !Yr[Sr]
                                      })),
                                      style: {
                                        marginLeft: "auto",
                                        marginRight: "8px",
                                        padding: "6px 12px",
                                        minWidth: "100px"
                                      },
                                      children: le[Sr] ? "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C" : "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"
                                    }),
                                    v.variants.length > 1 && jsxRuntimeExports.jsx("button", {
                                      type: "button",
                                      className: "docx-icon-btn docx-icon-btn--danger",
                                      onClick: () => mn(Sr),
                                      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442",
                                      children: jsxRuntimeExports.jsx(Trash2, {
                                        size: 16
                                      })
                                    })
                                  ]
                                }),
                                !le[Sr] && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                  children: [
                                    jsxRuntimeExports.jsxs("label", {
                                      className: "docx-field",
                                      children: [
                                        jsxRuntimeExports.jsx("span", {
                                          children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430"
                                        }),
                                        jsxRuntimeExports.jsx("input", {
                                          type: "text",
                                          value: Xe.description || "",
                                          onChange: (Yr) => Ur(Sr, {
                                            description: Yr.target.value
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
                                          value: Xe.language || "",
                                          onChange: (Yr) => Ur(Sr, {
                                            language: Yr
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
                                                  children: Xe.templatePath ? Xe.templatePath.split("/").pop() : "\u0424\u0430\u0439\u043B \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u0440\u0438\u043A\u0440\u0435\u043F\u043B\u0435\u043D"
                                                })
                                              ]
                                            })
                                          ]
                                        }),
                                        jsxRuntimeExports.jsxs("div", {
                                          className: "docx-upload-actions",
                                          children: [
                                            Xe.templatePath && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                              children: [
                                                jsxRuntimeExports.jsxs("button", {
                                                  type: "button",
                                                  className: `docx-btn ${Ee.isOpen && Ee.variantIndex === Sr ? "docx-btn--primary" : "docx-btn--secondary"}`,
                                                  onClick: () => yr(Sr, Xe.templatePath, null),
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
                                                        Ee.isOpen && Ee.variantIndex === Sr ? "\u0421\u043A\u0440\u044B\u0442\u044C" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",
                                                        " \u043F\u0440\u0435\u0432\u044C\u044E"
                                                      ]
                                                    })
                                                  ]
                                                }),
                                                jsxRuntimeExports.jsxs("a", {
                                                  href: `${API_URL$6}${Xe.templatePath}`,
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
                                                  children: Xe.templatePath ? "\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0444\u0430\u0439\u043B" : "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C DOCX"
                                                }),
                                                jsxRuntimeExports.jsx("input", {
                                                  type: "file",
                                                  accept: ".docx",
                                                  onChange: (Yr) => {
                                                    var _a2;
                                                    return nr(Sr, (_a2 = Yr.target.files) == null ? void 0 : _a2[0]);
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
                                              onClick: () => Gn(Sr),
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
                                              onClick: () => bn(Sr),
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
                                    (Xe.keys || []).length === 0 ? jsxRuntimeExports.jsxs("div", {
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
                                        Xe.keys.map((Yr, Fr) => {
                                          const xn = normalizeDocxKeyMapping(Yr), lr = getDictionaryItem(xn.systemKey);
                                          return jsxRuntimeExports.jsxs("div", {
                                            className: "docx-mapping-row",
                                            children: [
                                              jsxRuntimeExports.jsx("label", {
                                                className: "docx-field docx-field--small",
                                                children: jsxRuntimeExports.jsx("input", {
                                                  type: "text",
                                                  value: xn.docxKey,
                                                  onChange: (Nr) => er(Sr, Fr, {
                                                    docxKey: Nr.target.value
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
                                                        value: xn.systemKey,
                                                        onChange: (Nr) => er(Sr, Fr, {
                                                          systemKey: Nr.target.value,
                                                          key: Nr.target.value
                                                        }),
                                                        placeholder: "credit.amount",
                                                        style: {
                                                          flex: 1
                                                        }
                                                      }),
                                                      jsxRuntimeExports.jsx("button", {
                                                        type: "button",
                                                        className: "docx-btn docx-btn--secondary",
                                                        onClick: () => kt(Sr, Fr, xn),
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
                                                  lr && jsxRuntimeExports.jsx("small", {
                                                    children: lr.description
                                                  })
                                                ]
                                              }),
                                              jsxRuntimeExports.jsx("label", {
                                                className: "docx-field docx-field--small",
                                                children: jsxRuntimeExports.jsx("input", {
                                                  type: "text",
                                                  value: xn.defaultValue,
                                                  onChange: (Nr) => er(Sr, Fr, {
                                                    defaultValue: Nr.target.value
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
                                                        checked: xn.required,
                                                        onChange: (Nr) => er(Sr, Fr, {
                                                          required: Nr.target.checked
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
                                                    onClick: () => Qn(Sr, Fr),
                                                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u043B\u044E\u0447",
                                                    children: jsxRuntimeExports.jsx(X$1, {
                                                      size: 16
                                                    })
                                                  })
                                                ]
                                              })
                                            ]
                                          }, Fr);
                                        })
                                      ]
                                    })
                                  ]
                                })
                              ]
                            }, Sr);
                          })
                        })
                      ]
                    })
                  ]
                }),
                wa,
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
                              children: Ca(v.roles)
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
                                const Xe = Array.isArray(v.conditions) ? v.conditions : parseDocxJsonField(v.conditions, []);
                                return Xe.length === 0 ? jsxRuntimeExports.jsx("span", {
                                  style: {
                                    color: "#9ca3af"
                                  },
                                  children: "\u0411\u0435\u0437 \u0443\u0441\u043B\u043E\u0432\u0438\u0439 (\u0432\u0441\u0435\u0433\u0434\u0430)"
                                }) : Xe.map((Sr, Yr) => jsxRuntimeExports.jsxs("span", {
                                  children: [
                                    jsxRuntimeExports.jsx("code", {
                                      children: Sr.key || "?"
                                    }),
                                    " ",
                                    Sr.operator,
                                    " ",
                                    jsxRuntimeExports.jsx("code", {
                                      children: Sr.value || "?"
                                    })
                                  ]
                                }, Yr));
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
                    value: O,
                    onChange: (Xe) => M(Xe.target.value),
                    placeholder: "\u041D\u0430\u0439\u0442\u0438 JSON-\u043A\u043B\u044E\u0447"
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                className: "docx-dictionary-list",
                children: Tr.map((Xe) => jsxRuntimeExports.jsxs("section", {
                  className: "docx-dictionary-section",
                  children: [
                    jsxRuntimeExports.jsx("h3", {
                      children: Xe.category
                    }),
                    jsxRuntimeExports.jsx("div", {
                      children: Xe.keys.map((Sr) => jsxRuntimeExports.jsxs("button", {
                        type: "button",
                        className: "docx-dictionary-item",
                        onClick: () => ta(Sr),
                        children: [
                          jsxRuntimeExports.jsxs("span", {
                            children: [
                              jsxRuntimeExports.jsx("code", {
                                children: Sr.key
                              }),
                              jsxRuntimeExports.jsx("small", {
                                children: Sr.description
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx(ChevronRight, {
                            size: 16
                          })
                        ]
                      }, Sr.key))
                    })
                  ]
                }, Xe.category))
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: H && ee && jsxRuntimeExports.jsx("div", {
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
                          children: ee.name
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
                          value: String(ie),
                          onChange: (Xe) => Ja(Number(Xe)),
                          options: (ee.parsedVariants || []).map((Xe, Sr) => ({
                            value: String(Sr),
                            label: Xe.name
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
                      ].map((Xe) => jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: he === Xe.value ? "active" : "",
                        onClick: () => Ae(Xe.value),
                        children: Xe.label
                      }, Xe.value))
                    }),
                    (() => {
                      const Xe = (ee.parsedVariants || [])[ie], Sr = getVariantDynamicRequirements(Xe || {}), Yr = (Xe == null ? void 0 : Xe.keys) || [];
                      return he === "external" ? jsxRuntimeExports.jsxs("div", {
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
                            children: Sr.map((Fr) => Fr.fields.map((xn) => jsxRuntimeExports.jsxs("label", {
                              className: "docx-test-key",
                              children: [
                                jsxRuntimeExports.jsxs("span", {
                                  children: [
                                    jsxRuntimeExports.jsxs("code", {
                                      children: [
                                        xn.key,
                                        xn.required ? " *" : ""
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("small", {
                                      children: [
                                        Fr.title,
                                        xn.dataAliases ? ` \xB7 data: ${xn.dataAliases.join(", ")}` : " \xB7 root request field"
                                      ]
                                    })
                                  ]
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: xn.type || "text",
                                  value: ce[xn.key] ?? "",
                                  onChange: (lr) => oe({
                                    ...ce,
                                    [xn.key]: lr.target.value
                                  }),
                                  placeholder: xn.placeholder || ""
                                })
                              ]
                            }, `${Fr.source}-${xn.key}`)))
                          }),
                          Sr.length > 0 ? jsxRuntimeExports.jsx("div", {
                            className: "docx-required-source-list",
                            children: Sr.map((Fr) => jsxRuntimeExports.jsxs("div", {
                              className: "docx-required-source",
                              children: [
                                jsxRuntimeExports.jsx("strong", {
                                  children: Fr.title
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  children: Fr.description
                                }),
                                Fr.oneOf && jsxRuntimeExports.jsxs("small", {
                                  children: [
                                    "Required: one of ",
                                    Fr.oneOf.join(" / ")
                                  ]
                                })
                              ]
                            }, Fr.source))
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
                      }) : Yr.length === 0 ? jsxRuntimeExports.jsxs("div", {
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
                        children: Yr.map((Fr) => {
                          const xn = normalizeDocxKeyMapping(Fr), lr = getDictionaryItem(xn.systemKey);
                          return jsxRuntimeExports.jsxs("label", {
                            className: "docx-test-key",
                            children: [
                              jsxRuntimeExports.jsxs("span", {
                                children: [
                                  jsxRuntimeExports.jsx("code", {
                                    children: xn.docxKey
                                  }),
                                  jsxRuntimeExports.jsxs("small", {
                                    children: [
                                      xn.systemKey,
                                      lr ? ` \xB7 ${lr.description}` : ""
                                    ]
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: fe[xn.docxKey] ?? "",
                                onChange: (Nr) => de({
                                  ...fe,
                                  [xn.docxKey]: Nr.target.value
                                }),
                                placeholder: xn.defaultValue || "\u041F\u0443\u0441\u0442\u043E = default"
                              })
                            ]
                          }, xn.docxKey);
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
                      onClick: Va,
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
          children: ge.isOpen && jsxRuntimeExports.jsx("div", {
            className: "docx-modal-layer",
            style: {
              zIndex: 1e5
            },
            children: jsxRuntimeExports.jsxs(motion.div, {
              className: "docx-modal",
              style: {
                width: "min(860px, 100%)"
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
                      onClick: () => be((Xe) => ({
                        ...Xe,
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
                      ].map((Xe) => {
                        const Sr = Xe.icon, Yr = ge.type === Xe.type;
                        return jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: () => be((Fr) => ({
                            ...Fr,
                            type: Xe.type
                          })),
                          style: {
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            padding: "8px 12px",
                            borderRadius: "6px",
                            border: "none",
                            background: Yr ? "white" : "transparent",
                            color: Yr ? "#4f46e5" : "#4b5563",
                            boxShadow: Yr ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                            cursor: "pointer",
                            transition: "all 0.2s"
                          },
                          children: [
                            jsxRuntimeExports.jsx(Sr, {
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
                              children: Xe.label
                            }),
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "10px",
                                opacity: 0.8,
                                textAlign: "center",
                                display: "block",
                                marginTop: "2px"
                              },
                              children: Xe.desc
                            })
                          ]
                        }, Xe.type);
                      })
                    }),
                    ge.type === "simple" && jsxRuntimeExports.jsxs("div", {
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
                              value: ge.simpleKey,
                              onChange: (Xe) => {
                                const Sr = Xe.target.value;
                                be((Yr) => ({
                                  ...Yr,
                                  simpleKey: Sr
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
                          children: dictionaryItems.filter((Xe) => !Xe.key.startsWith("transactions.") && !Xe.key.startsWith("schedule.") && !Xe.key.startsWith("processing_transactions.")).map((Xe) => jsxRuntimeExports.jsxs("button", {
                            type: "button",
                            onClick: () => be((Sr) => ({
                              ...Sr,
                              simpleKey: Xe.key
                            })),
                            style: {
                              display: "flex",
                              width: "100%",
                              justifyContent: "space-between",
                              padding: "6px 8px",
                              border: "none",
                              background: ge.simpleKey === Xe.key ? "#e0e7ff" : "transparent",
                              borderRadius: "4px",
                              cursor: "pointer",
                              textAlign: "left",
                              fontSize: "12px",
                              color: ge.simpleKey === Xe.key ? "#4338ca" : "#1f2937",
                              marginBottom: "2px"
                            },
                            children: [
                              jsxRuntimeExports.jsx("code", {
                                children: Xe.key
                              }),
                              jsxRuntimeExports.jsx("span", {
                                style: {
                                  color: "#6b7280"
                                },
                                children: Xe.description
                              })
                            ]
                          }, Xe.key))
                        })
                      ]
                    }),
                    ge.type === "table" && jsxRuntimeExports.jsxs("div", {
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
                                  value: ge.tableSource,
                                  onChange: (Xe) => {
                                    const Sr = getTableFilterFields(Xe)[0];
                                    be((Yr) => ({
                                      ...Yr,
                                      tableSource: Xe,
                                      tableField: (Sr == null ? void 0 : Sr.value) || "date",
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
                                  value: ge.tableField,
                                  onChange: (Xe) => be((Sr) => ({
                                    ...Sr,
                                    tableField: Xe
                                  })),
                                  options: TABLE_SOURCE_FIELDS[ge.tableSource] || [],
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
                              value: ge.tableFormat,
                              onChange: (Xe) => be((Sr) => ({
                                ...Sr,
                                tableFormat: Xe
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
                        ge.tableFormat === "custom" && jsxRuntimeExports.jsxs("div", {
                          className: "docx-field",
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: "JS-\u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0442\u0440\u0430\u043D\u0441\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438"
                            }),
                            jsxRuntimeExports.jsx("input", {
                              type: "text",
                              value: ge.tableFormatCustom,
                              onChange: (Xe) => {
                                const Sr = Xe.target.value;
                                be((Yr) => ({
                                  ...Yr,
                                  tableFormatCustom: Sr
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
                                  onClick: Ir,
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
                            ge.tableFilters.length > 1 && jsxRuntimeExports.jsxs("div", {
                              className: "docx-filter-mode",
                              role: "group",
                              "aria-label": "\u0421\u043F\u043E\u0441\u043E\u0431 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0443\u0441\u043B\u043E\u0432\u0438\u0439",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  children: "\u041E\u0441\u0442\u0430\u0432\u043B\u044F\u0442\u044C \u0441\u0442\u0440\u043E\u043A\u0443, \u0435\u0441\u043B\u0438:"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  type: "button",
                                  className: ge.filterMode === "all" ? "is-active" : "",
                                  onClick: () => be((Xe) => ({
                                    ...Xe,
                                    filterMode: "all"
                                  })),
                                  children: "\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u044B \u0432\u0441\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  type: "button",
                                  className: ge.filterMode === "any" ? "is-active" : "",
                                  onClick: () => be((Xe) => ({
                                    ...Xe,
                                    filterMode: "any"
                                  })),
                                  children: "\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E"
                                })
                              ]
                            }),
                            ge.tableFilters.length === 0 ? jsxRuntimeExports.jsxs("button", {
                              type: "button",
                              className: "docx-filter-empty",
                              onClick: Ir,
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
                              children: ge.tableFilters.map((Xe, Sr) => {
                                const Yr = getTableFilterFields(ge.tableSource), Fr = DOCX_FILTER_OPERATORS[Xe.type] || DOCX_FILTER_OPERATORS.text, xn = isDocxRowFilterSource(ge.tableSource), lr = xn ? [
                                  ...DOCX_ROW_FILTER_OPERATORS,
                                  ...Fr.filter((Yt) => Yt.value === Xe.operator && !DOCX_ROW_FILTER_OPERATORS.some((ar) => ar.value === Yt.value))
                                ] : Fr, Nr = Xe.type === "date" && (!xn || ![
                                  "contains",
                                  "not_contains",
                                  "starts_with",
                                  "ends_with"
                                ].includes(Xe.operator));
                                return jsxRuntimeExports.jsxs("div", {
                                  className: "docx-filter-row",
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      className: "docx-filter-row__number",
                                      children: Sr + 1
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      className: "docx-filter-row__field",
                                      children: [
                                        jsxRuntimeExports.jsx("small", {
                                          children: "\u041F\u043E\u043B\u0435"
                                        }),
                                        jsxRuntimeExports.jsx(CustomSelect$1, {
                                          value: Xe.field,
                                          options: Yr,
                                          searchable: true,
                                          autoSelectFirst: false,
                                          onChange: (Yt) => {
                                            var _a;
                                            const Rr = ((_a = Yr.find((Mr) => Mr.value === Yt)) == null ? void 0 : _a.type) || "text";
                                            vr(Xe.id, {
                                              field: Yt,
                                              type: Rr,
                                              operator: Rr === "number" ? "gt" : "eq",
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
                                          value: Xe.operator,
                                          options: lr,
                                          autoSelectFirst: false,
                                          onChange: (Yt) => vr(Xe.id, {
                                            operator: Yt
                                          })
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsxs("label", {
                                      className: `docx-filter-row__value ${docxFilterNeedsValue(Xe.operator) ? "" : "is-disabled"}`,
                                      children: [
                                        jsxRuntimeExports.jsx("small", {
                                          children: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435"
                                        }),
                                        jsxRuntimeExports.jsx("input", {
                                          type: Nr ? "date" : "text",
                                          inputMode: Xe.type === "number" ? "decimal" : void 0,
                                          value: Xe.value,
                                          disabled: !docxFilterNeedsValue(Xe.operator),
                                          onChange: (Yt) => vr(Xe.id, {
                                            value: Yt.target.value
                                          }),
                                          placeholder: Xe.type === "number" ? "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, 200" : "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsx("button", {
                                      type: "button",
                                      className: "docx-filter-row__remove",
                                      onClick: () => zt(Xe.id),
                                      "aria-label": `\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435 ${Sr + 1}`,
                                      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435",
                                      children: jsxRuntimeExports.jsx(Trash2, {
                                        size: 17
                                      })
                                    })
                                  ]
                                }, Xe.id);
                              })
                            }),
                            ge.legacyTableFilter && jsxRuntimeExports.jsxs("div", {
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
                    ge.type === "formula" && jsxRuntimeExports.jsxs("div", {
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
                              value: ge.formulaExpression,
                              onChange: (Xe) => {
                                const Sr = Xe.target.value;
                                be((Yr) => ({
                                  ...Yr,
                                  formulaExpression: Sr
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
                              children: dictionaryItems.map((Xe) => jsxRuntimeExports.jsx("button", {
                                type: "button",
                                onClick: () => {
                                  be((Sr) => ({
                                    ...Sr,
                                    formulaExpression: Sr.formulaExpression + " " + Xe.key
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
                                children: Xe.key
                              }, Xe.key))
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
                              children: buildSystemKeyFromBuilder(ge)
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
                              value: ge.docxKey,
                              onChange: (Xe) => {
                                const Sr = Xe.target.value;
                                be((Yr) => ({
                                  ...Yr,
                                  docxKey: Sr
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
                              value: ge.defaultValue,
                              onChange: (Xe) => {
                                const Sr = Xe.target.value;
                                be((Yr) => ({
                                  ...Yr,
                                  defaultValue: Sr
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
                                checked: ge.required,
                                onChange: (Xe) => {
                                  const Sr = Xe.target.checked;
                                  be((Yr) => ({
                                    ...Yr,
                                    required: Sr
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
                      onClick: () => be((Xe) => ({
                        ...Xe,
                        isOpen: false
                      })),
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-btn docx-btn--primary",
                      onClick: pr,
                      children: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C"
                    })
                  ]
                })
              ]
            })
          })
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: je && jsxRuntimeExports.jsx("div", {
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
                          children: (jt == null ? void 0 : jt.name) || "\u0428\u0430\u0431\u043B\u043E\u043D \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "docx-icon-btn",
                      onClick: () => Te(false),
                      children: jsxRuntimeExports.jsx(X$1, {
                        size: 20
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "docx-modal__body docx-audit-modal__body",
                  children: $e ? jsxRuntimeExports.jsxs("div", {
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
                  }) : Ie.length === 0 ? jsxRuntimeExports.jsxs("div", {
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
                    children: Ie.map((Xe, Sr) => {
                      const Yr = parseAuditPayload(Xe), Fr = Xe.id || Xe._id || `${Xe.timestamp || "audit"}-${Sr}`, xn = it === Fr, lr = String(Xe.format || "docx").toLowerCase();
                      return jsxRuntimeExports.jsxs("article", {
                        className: `docx-audit-card ${xn ? "is-open" : ""}`,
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
                                        children: formatAuditTimestamp(Xe.timestamp)
                                      }),
                                      jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          Xe.username || "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
                                          Xe.userId ? ` \xB7 ID ${Xe.userId}` : ""
                                        ]
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsx("span", {
                                    className: `docx-badge ${lr === "pdf" ? "docx-badge--danger" : "docx-badge--primary"}`,
                                    children: lr.toUpperCase()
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
                                        children: Xe.templateId || (jt == null ? void 0 : jt.ID) || (jt == null ? void 0 : jt.id) || "\u2014"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      jsxRuntimeExports.jsx("small", {
                                        children: "Template"
                                      }),
                                      jsxRuntimeExports.jsx("b", {
                                        children: Xe.templateName || (jt == null ? void 0 : jt.name) || "\u2014"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("span", {
                                    children: [
                                      jsxRuntimeExports.jsx("small", {
                                        children: "Payload"
                                      }),
                                      jsxRuntimeExports.jsx("b", {
                                        children: Yr ? "\u0415\u0441\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435" : "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
                                      })
                                    ]
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                className: "docx-audit-data-toggle",
                                onClick: () => Ft(xn ? null : Fr),
                                children: [
                                  jsxRuntimeExports.jsx(FileJson, {
                                    size: 16
                                  }),
                                  jsxRuntimeExports.jsx("span", {
                                    children: xn ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435" : "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435"
                                  }),
                                  jsxRuntimeExports.jsx(ChevronRight, {
                                    size: 16
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsx(AnimatePresence, {
                                initial: false,
                                children: xn && jsxRuntimeExports.jsx(motion.div, {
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
                                  children: Yr ? jsxRuntimeExports.jsx("pre", {
                                    children: typeof Yr == "string" ? Yr : JSON.stringify(Yr, null, 2)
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
                      }, Fr);
                    })
                  })
                })
              ]
            })
          })
        }),
        jsxRuntimeExports.jsx(ApiDocsModal, {
          isOpen: !!xe,
          template: xe,
          onClose: () => Se(null)
        })
      ]
    });
  };
}
