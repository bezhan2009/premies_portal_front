// Recovered from the production release. Shared dependencies are bound once.
export default function bindAddressMvdDirectory({
  Alert,
  Button$2,
  Form$1,
  ForwardTable,
  Input$1,
  Modal$2,
  PenLine,
  Plus$1,
  Popconfirm,
  RefreshCw,
  Space$1,
  Switch,
  Tabs,
  Trash2,
  addressFields,
  apiClientABS_Frontovik,
  directories,
  directoryAction,
  directoryError,
  directoryQuery,
  displayAuthor,
  displayDate,
  jsxRuntimeExports,
  reactExports,
  sourceLabel,
  staticMethods
}) {
  return function AddressMvdDirectory() {
const codedDirectory = kind => ({list:async(params={},options={})=>(await apiClientABS_Frontovik.get('/compliance/creation-directories/'+encodeURIComponent(kind),{params,signal:options.signal})).data,create:async payload=>(await apiClientABS_Frontovik.post('/compliance/creation-directories/'+encodeURIComponent(kind),payload)).data,update:async(id,payload)=>(await apiClientABS_Frontovik.put('/compliance/creation-directories/'+encodeURIComponent(kind)+'/'+encodeURIComponent(id),payload)).data,remove:async id=>(await apiClientABS_Frontovik.delete('/compliance/creation-directories/'+encodeURIComponent(kind)+'/'+encodeURIComponent(id))).data,payload:values=>({code:String(values.code||'').trim(),name:String(values.name||'').trim(),is_active:values.is_active===true})}); const directoryDefinitions={...directories,departments:codedDirectory('department'),service_groups:codedDirectory('service_group')};

  const [tab, setTab] = reactExports.useState("addresses");
  const [search, setSearch] = reactExports.useState("");
  const [query, setQuery] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [pageSize, setPageSize] = reactExports.useState(20);
  const [data, setData] = reactExports.useState({ items: [], total: 0, tab: "addresses" });
  const [loading, setLoading] = reactExports.useState(true);
  const [loadError, setLoadError] = reactExports.useState("");
  const [actionError, setActionError] = reactExports.useState("");
  const [revision, setRevision] = reactExports.useState(0);
  const [modal, setModal] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(null);
  const [form] = Form$1.useForm();
  const [messageApi, messageContext] = staticMethods.useMessage();
  reactExports.useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);
  reactExports.useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError("");
    directoryDefinitions[tab].list(directoryQuery({ search: query, page, pageSize }), { signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      const lastPage = Math.max(1, Math.ceil(result.total / pageSize));
      if (page > lastPage) {
        setPage(lastPage);
        return;
      }
      setData({ items: result.items || [], total: result.total, tab });
    }).catch((error) => {
      if (controller.signal.aborted) return;
      setLoadError(directoryError(error, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A"));
      setData({ items: [], total: 0, tab });
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [tab, query, page, pageSize, revision]);
  const openModal = (record = null) => {
    setActionError("");
    setModal({ record });
    form.resetFields();
    form.setFieldsValue(record || { is_active: true });
  };
  const save = async () => {
    if (busy !== null) return;
    try {
      const values = await form.validateFields();
      const payload = directoryDefinitions[tab].payload(values);
      setBusy("save");
      setActionError("");
      if (modal.record) await directoryDefinitions[tab].update(directoryAction("update", modal.record).id, payload);
      else await directoryDefinitions[tab].create(payload);
      messageApi.success(modal.record ? "\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430" : "\u0417\u0430\u043F\u0438\u0441\u044C \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430");
      setModal(null);
      setRevision((value) => value + 1);
    } catch (error) {
      if (!error.errorFields) setActionError(directoryError(error, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C"));
    } finally {
      setBusy(null);
    }
  };
  const mutate = async (action, record) => {
    if (busy !== null) return;
    setBusy(record.id);
    setActionError("");
    try {
      const target = directoryAction(action, record);
      if (action === "delete") await directoryDefinitions[tab].remove(target.id);
      else await directoryDefinitions[tab].update(target.id, target.payload);
      messageApi.success(action === "delete" ? "\u0417\u0430\u043F\u0438\u0441\u044C \u0443\u0434\u0430\u043B\u0435\u043D\u0430" : "\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430");
      setRevision((value) => value + 1);
    } catch (error) {
      setActionError(directoryError(error));
    } finally {
      setBusy(null);
    }
  };
  const coded = tab === "departments" || tab === "service_groups";
  const columns = [
    ...coded ? [{ title: "\u041A\u043E\u0434", dataIndex: "code", width: 130 }] : [],
    ...tab === "addresses" ? addressFields.map(([dataIndex, title]) => ({ title, dataIndex, width: dataIndex === "settlement" ? 210 : 160, render: displayAuthor })) : [{ title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435", dataIndex: "name", width: 350 }],
    { title: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A", dataIndex: "source", width: 130, render: (value) => value === "initial" ? "\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A" : sourceLabel(value) },
    { title: "\u0410\u0432\u0442\u043E\u0440", dataIndex: "created_by_username", width: 160, render: displayAuthor },
    { title: "\u0414\u0430\u0442\u0430", dataIndex: "created_at", width: 120, render: displayDate },
    { title: "\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C", dataIndex: "is_active", width: 140, render: (active, record) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Switch,
      {
        checked: active === true,
        checkedChildren: "\u0414\u0430",
        unCheckedChildren: "\u041D\u0435\u0442",
        "aria-label": `\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0438 ${record.id}`,
        disabled: busy !== null || loading,
        loading: busy === record.id,
        onChange: () => mutate("toggle", record)
      }
    ) },
    { title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F", key: "actions", width: 110, fixed: "right", render: (_, record) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Space$1, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button$2,
        {
          type: "text",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 16 }),
          "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",
          title: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",
          disabled: busy !== null || loading,
          onClick: () => openModal(record)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Popconfirm,
        {
          title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430?",
          description: "\u0417\u0430\u043F\u0438\u0441\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430.",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          okButtonProps: { danger: true },
          onConfirm: () => mutate("delete", record),
          disabled: busy !== null || loading,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button$2, { type: "text", danger: true, icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }), "aria-label": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", disabled: busy !== null || loading })
        }
      )
    ] }) }
  ];
  const fields = tab === "addresses" ? addressFields : [...coded ? [["code", "\u041A\u043E\u0434", 32, true]] : [], ["name", "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435", 512, true]];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-content-wrapper content-page client-reference-directory", children: [
    messageContext,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "client-reference-directory__header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u0430\u0434\u0440\u0435\u0441\u043E\u0432 \u0438 \u041C\u0412\u0414" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Space$1, { wrap: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button$2, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 16 }), loading, disabled: busy !== null, onClick: () => setRevision((value) => value + 1), children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button$2, { type: "primary", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus$1, { size: 16 }), disabled: busy !== null, onClick: () => openModal(), children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tabs,
      {
        activeKey: tab,
        onChange: (key) => {
          setTab(key);
          setPage(1);
          setActionError("");
          setModal(null);
          setSearch("");
          setQuery("");
        },
        items: [{ key: "addresses", label: "\u0410\u0434\u0440\u0435\u0441\u0430", disabled: busy !== null }, { key: "issuers", label: "\u041C\u0435\u0441\u0442\u043E \u0432\u044B\u0434\u0430\u0447\u0438 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430", disabled: busy !== null }, { key: "departments", label: "\u0424\u0438\u043B\u0438\u0430\u043B", disabled: busy !== null }, { key: "service_groups", label: "\u0413\u0440\u0443\u043F\u043F\u0430 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F", disabled: busy !== null }]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input$1.Search,
      {
        className: "client-reference-directory__search",
        allowClear: true,
        value: search,
        placeholder: tab === "addresses" ? "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0430\u0434\u0440\u0435\u0441\u0443, \u0438\u043D\u0434\u0435\u043A\u0441\u0443 \u0438\u043B\u0438 \u041E\u041A\u0410\u0422\u041E" : coded ? "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043A\u043E\u0434\u0443 \u0438\u043B\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044E" : "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044E",
        "aria-label": "\u041F\u043E\u0438\u0441\u043A \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435",
        onChange: (event) => setSearch(event.target.value)
      }
    ),
    loadError && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { type: "error", showIcon: true, message: loadError }),
    actionError && !modal && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { type: "error", showIcon: true, message: actionError }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ForwardTable,
      {
        rowKey: "id",
        columns,
        dataSource: data.tab === tab ? data.items : [],
        loading,
        scroll: { x: tab === "addresses" ? 1680 : 1e3 },
        locale: { emptyText: loadError ? "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0438" : "\u0417\u0430\u043F\u0438\u0441\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B" },
        pagination: {
          current: page,
          pageSize,
          total: data.tab === tab ? data.total : 0,
          showSizeChanger: true,
          pageSizeOptions: [20, 50, 100],
          showTotal: (total) => `\u0412\u0441\u0435\u0433\u043E: ${total}`,
          onChange: (nextPage, nextSize) => {
            setPage(nextSize === pageSize ? nextPage : 1);
            setPageSize(nextSize);
          }
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Modal$2,
      {
        title: modal?.record ? "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C" : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C",
        open: modal !== null,
        onOk: save,
        onCancel: () => {
          if (busy !== "save") setModal(null);
        },
        confirmLoading: busy === "save",
        cancelButtonProps: { disabled: busy === "save" },
        closable: busy !== "save",
        maskClosable: false,
        okText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
        cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
        forceRender: true,
        children: [
          actionError && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { type: "error", showIcon: true, message: actionError, className: "client-reference-directory__modal-error" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Form$1, { form, layout: "vertical", disabled: busy === "save", children: [
            fields.map(([name, label, maxLength, required]) => /* @__PURE__ */ jsxRuntimeExports.jsx(Form$1.Item, { name, label, rules: required ? [{ required: true, whitespace: true, message: `\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043F\u043E\u043B\u0435 \xAB${label}\xBB` }] : [], children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input$1, { maxLength }) }, name)),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Form$1.Item, { name: "is_active", label: "\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C", valuePropName: "checked", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checkedChildren: "\u0414\u0430", unCheckedChildren: "\u041D\u0435\u0442" }) })
          ] })
        ]
      }
    )
  ] });
};
}
