// Recovered from the production release. Shared dependencies are bound once.
export default function bindTsp({
  Alert,
  Button$2,
  Checkbox,
  DatePicker,
  ForwardTable,
  Input$1,
  Modal$2,
  Space$1,
  Typography,
  dayjs,
  exportTspReport,
  fetchMerchantPosTerminalList,
  groupPosCustomers,
  loadAllPos,
  reactExports,
  staticMethods,
  useNavigate
}) {
  return function Tsp() {
  const React = reactExports, Button = Button$2, Space = Space$1, Input = Input$1, Table = ForwardTable, Modal = Modal$2, message = staticMethods;
  const [items, setItems] = React.useState([]), [loading, setLoading] = React.useState(false), [search, setSearch] = React.useState("");
  const [selected, setSelected] = React.useState(null), [period, setPeriod] = React.useState([dayjs().subtract(1, "day"), dayjs().subtract(1, "day")]), [building, setBuilding] = React.useState(false);
  const [chosen, setChosen] = React.useState([]), [expanded, setExpanded] = React.useState({});
  const request = React.useRef(null), loadRequest = React.useRef(null);
  const navigate = useNavigate();
  const terminalType = (id) => String(id ?? "").trim().startsWith("300") ? "pos" : String(id ?? "").trim().startsWith("400") ? "ecom" : "";
  const typeLabel = (type) => type === "pos" ? "Пос" : type === "ecom" ? "Е-COM" : "";
  async function refresh() {
    loadRequest.current?.abort();
    const controller = new AbortController();
    loadRequest.current = controller;
    setLoading(true);
    try {
      const all = await loadAllPos(fetchMerchantPosTerminalList, controller.signal);
      if (!controller.signal.aborted) setItems(groupPosCustomers(all));
    } catch (e) {
      if (!controller.signal.aborted) message.error(e.message || "Не удалось загрузить ТСП");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }
  React.useEffect(() => {
    refresh();
    return () => {
      loadRequest.current?.abort();
      request.current?.abort();
    };
  }, []);
  const filtered = React.useMemo(() => items.filter((item) => JSON.stringify(item).toLowerCase().includes(search.trim().toLowerCase())), [items, search]);
  function openReport(item, type) {
    const terminals = item.terminals.filter((t) => terminalType(t.atm_id) === type);
    setSelected({ ...item, terminals, terminal_type: type });
    setChosen(terminals.map((t) => t.atm_id));
  }
  function closeReport() {
    request.current?.abort();
    setBuilding(false);
    setSelected(null);
    setChosen([]);
  }
  async function download() {
    if (building || !selected) return;
    if (!period?.[0] || !period?.[1]) return message.warning("Укажите период");
    if (!chosen.length) return message.warning("Выберите хотя бы один терминал");
    const controller = new AbortController();
    request.current = controller;
    setBuilding(true);
    try {
      const file = await exportTspReport({ clientCode: selected.client_code, terminalType: selected.terminal_type, atmIds: chosen, fromDate: period[0].format("YYYY-MM-DD"), toDate: period[1].format("YYYY-MM-DD") }, controller.signal);
      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ТСП_${typeLabel(selected.terminal_type) || "Терминалы"}_${selected.client_code}_${period[0].format("YYYY-MM-DD")}_${period[1].format("YYYY-MM-DD")}.xlsx`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1e3);
      setSelected(null);
      setChosen([]);
    } catch (e) {
      if (!controller.signal.aborted) message.error(e.message || "Не удалось сформировать отчет");
    } finally {
      if (request.current === controller) setBuilding(false);
    }
  }
  const columns = [
    { title: "Название мерчанта", dataIndex: "merchant_name", render: (value) => value || "Не заполнено" },
    { title: "Код клиента", dataIndex: "client_code" },
    { title: "ИНН", dataIndex: "inn" },
    { title: "Терминалов", render: (_, item) => item.terminals.length },
    { title: "ATMID и адреса", render: (_, item) => {
      const all = Boolean(expanded[item.client_code]);
      const terminals = all ? item.terminals : item.terminals.slice(0, 3);
      return /* @__PURE__ */ React.createElement(Space, { direction: "vertical", size: 6 }, terminals.map((t) => /* @__PURE__ */ React.createElement("span", { key: t.atm_id }, /* @__PURE__ */ React.createElement("b", null, t.atm_id), " · ", t.address || "Адрес не заполнен")), item.terminals.length > 3 && /* @__PURE__ */ React.createElement(Button, { type: "text", size: "small", "aria-expanded": all, "aria-label": `${all ? "Скрыть" : "Показать"} остальные терминалы ${item.client_code}`, onClick: () => setExpanded((old) => ({ ...old, [item.client_code]: !old[item.client_code] })), style: { fontSize: 12, padding: "0 4px", height: 24 } }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, all ? "▴" : "▾"), all ? "Свернуть" : `Ещё ${item.terminals.length - 3}`));
    } },
    { title: "Действия", render: (_, item) => {
      const types = ["pos", "ecom"].filter((type) => item.terminals.some((t) => terminalType(t.atm_id) === type));
      if (item.terminals.some((t) => !terminalType(t.atm_id))) types.push("");
      return /* @__PURE__ */ React.createElement(Space, { wrap: true }, /* @__PURE__ */ React.createElement(Button, { onClick: () => navigate(`/processing-search/transactions?${new URLSearchParams({ tsp: "1", clientCode: item.client_code, atmIds: item.terminals.map((t) => t.atm_id).join(",") })}`) }, "Обороты клиента"), types.map((type) => /* @__PURE__ */ React.createElement(Button, { key: type || "other", type: "primary", disabled: building, onClick: () => openReport(item, type) }, type ? `Отчет по ТСП - ${typeLabel(type)}` : "Отчет по ТСП")));
    } }
  ];
  const count = selected?.terminals.length || 0;
  return /* @__PURE__ */ React.createElement("section", { className: "content-page qr-merchants-page" }, /* @__PURE__ */ React.createElement(Typography.Title, { level: 2 }, "ТСП"), /* @__PURE__ */ React.createElement(Space, { wrap: true, style: { marginBottom: 20 } }, /* @__PURE__ */ React.createElement(Input.Search, { "aria-label": "Поиск ТСП", placeholder: "Название, ИНН, код клиента, ATMID или адрес", value: search, onChange: (e) => setSearch(e.target.value), allowClear: true, style: { width: 450, maxWidth: "100%" } }), /* @__PURE__ */ React.createElement(Button, { onClick: refresh, loading }, "Обновить")), /* @__PURE__ */ React.createElement(Table, { rowKey: "client_code", loading, columns, dataSource: filtered, pagination: { pageSize: 20, showSizeChanger: true }, scroll: { x: 1100 } }), /* @__PURE__ */ React.createElement(Modal, { title: /* @__PURE__ */ React.createElement("span", { style: { display: "block", paddingRight: 24 } }, `Отчет по ТСП${selected?.terminal_type ? " - " + typeLabel(selected.terminal_type) : ""} · ${selected?.merchant_name || selected?.client_code || ""}`), open: Boolean(selected), okText: "Сформировать отчет", cancelText: building ? "Отменить формирование" : "Отмена", confirmLoading: building, okButtonProps: { disabled: chosen.length === 0 }, onOk: download, onCancel: closeReport, width: 620 }, /* @__PURE__ */ React.createElement(Typography.Paragraph, null, "Успешные операции без отмен. Комиссия округляется по каждой операции; итоги разделены по валютам."), /* @__PURE__ */ React.createElement(DatePicker.RangePicker, { format: "DD.MM.YYYY", value: period, onChange: setPeriod, disabled: building, style: { width: "100%" } }), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 20 } }, /* @__PURE__ */ React.createElement(Space, { wrap: true, style: { display: "flex", justifyContent: "space-between", marginBottom: 10 } }, /* @__PURE__ */ React.createElement(Typography.Text, { strong: true }, "Терминалы · выбрано ", chosen.length, " из ", count), /* @__PURE__ */ React.createElement(Space, { size: 4 }, /* @__PURE__ */ React.createElement(Button, { size: "small", disabled: building || chosen.length === count, onClick: () => setChosen(selected.terminals.map((t) => t.atm_id)) }, "Выбрать все"), /* @__PURE__ */ React.createElement(Button, { size: "small", type: "text", disabled: building || !chosen.length, onClick: () => setChosen([]) }, "Снять выбор"))), /* @__PURE__ */ React.createElement("div", { role: "group", "aria-label": "Выбор терминалов для отчета", style: { maxHeight: 240, overflowY: "auto", border: "1px solid rgba(128,128,128,.25)", borderRadius: 8, padding: "4px 12px" } }, selected?.terminals.map((t) => /* @__PURE__ */ React.createElement("div", { key: t.atm_id, style: { padding: "10px 0", borderBottom: "1px solid rgba(128,128,128,.12)" } }, /* @__PURE__ */ React.createElement(Checkbox, { "aria-label": `Терминал ${t.atm_id}`, checked: chosen.includes(t.atm_id), disabled: building, style: { width: "100%", alignItems: "flex-start" }, onChange: (e) => {
    const checked = e.target.checked;
    setChosen((old) => checked ? [...old, t.atm_id] : old.filter((id) => id !== t.atm_id));
  } }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, t.atm_id), /* @__PURE__ */ React.createElement("span", { style: { display: "block", opacity: 0.75, fontSize: 12, marginTop: 2 } }, t.address || "Адрес не заполнен")))))), !chosen.length && /* @__PURE__ */ React.createElement(Typography.Text, { type: "warning" }, "Выберите хотя бы один терминал.")), building && /* @__PURE__ */ React.createElement(Alert, { style: { marginTop: 16 }, type: "info", showIcon: true, message: "Формируется отчет по выбранным терминалам. Можно отменить формирование." })));
};
}
