/* Activ Daily audit hooks (prepended to the main bundle).
 * Writes Frontovik audit events (frontovik-audit-logs, page /admin/audit-logs)
 * for opening a client's dossier and for creating a dossier / opening a card.
 * Final results are logged only by the browser that sent the request. */
(function () {
  if (globalThis.__activAudit) return;
  var URL_ = "http://10.65.10.20:7575/audit/log", KEY = "activ-audit-requests", lastClient = null;
  function send(payload) {
    var token = localStorage.getItem("access_token");
    if (!token || !payload || !payload.action) return;
    try {
      fetch(URL_, { method: "POST", keepalive: true, headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify(payload) }).catch(function () {});
    } catch (e) {}
  }
  function clientFields(code, fallback) {
    var c = lastClient && String(lastClient.client_code || "").trim() === String(code || "").trim() ? lastClient : (fallback || {});
    return {
      client_name: c.long_name || c.name_full || [c.surname || c.last_name, c.name || c.first_name, c.patronymic || c.middle_name].filter(Boolean).join(" ") || "",
      client_phone: c.phone || "",
      client_inn: c.tax_code || c.inn || ""
    };
  }
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function write(map) {
    var ids = Object.keys(map).sort(function (a, b) { return map[a].at - map[b].at; });
    while (ids.length > 300) delete map[ids.shift()];
    try { localStorage.setItem(KEY, JSON.stringify(map)); } catch (e) {}
  }
  function remember(id, meta) { if (!id) return; var map = read(); if (!map[id]) { meta.at = Date.now(); map[id] = meta; write(map); } }
  function settle(id) { var map = read(), meta = map[id]; if (!meta || meta.done) return null; meta.done = true; write(map); return meta; }
  function currencyText(value) { return value === "MULTI" ? "мультивалютная (TJS, USD, EUR)" : value || "—"; }
  function errorText(error) { var r = error && error.response; return (r && r.data && (r.data.error || r.data.message)) || (error && error.message) || "ошибка"; }

  var api = {
    log: send,
    // Remember the client open in the Frontovik for later card operations.
    client: function (client) { if (client && client.client_code) lastClient = client; },
    cardOpen: async function (code, request, call) {
      var data = (request && request.data) || {}, base = clientFields(code), id = request && request.request_id;
      var what = "продукт " + (data.product || "—") + ", валюта " + currencyText(data.currency);
      try {
        var result = await call();
        remember((result && result.request_id) || id, { kind: "card", code: code, what: what, client: base });
        send(Object.assign({ action: "Открытие карты клиенту", details: "client=" + code + " Заявка на открытие карты: " + what + ", заявка " + ((result && result.request_id) || id || "—") + ", статус " + ((result && result.status) || "—") }, base));
        return result;
      } catch (error) {
        var status = error && error.response && error.response.status;
        if (status !== 409) send(Object.assign({ action: "Открытие карты клиенту не выполнено", details: "client=" + code + " " + what + ": " + errorText(error) }, base));
        throw error;
      }
    },
    cardStatus: function (code, job) {
      if (!job || !job.request_id || ["completed", "failed", "needs_review"].indexOf(job.status) < 0) return job;
      var meta = settle(job.request_id);
      if (!meta) return job;
      var card = job.card || {}, done = job.status === "completed";
      send(Object.assign({
        action: done ? "Карта открыта клиенту" : "Открытие карты клиенту не завершено",
        card_number: card.card_id || "",
        account_number: (card.main_card_account && card.main_card_account.account_number) || "",
        details: "client=" + code + " " + meta.what + ", заявка " + job.request_id + (done ? ", ID карты " + (card.card_id || "—") + ", договор " + (card.card_agreement || "—") : ", статус " + job.status + (job.message ? ": " + job.message : ""))
      }, meta.client || clientFields(code)));
      return job;
    },
    creation: async function (request, call) {
      var data = (request && request.data) || {};
      var person = { client_name: [data.last_name, data.first_name, data.middle_name].filter(Boolean).join(" "), client_phone: data.phone || "", client_inn: data.inn || "" };
      try {
        var result = await call();
        if (result && !("service_allowed" in result)) {
          remember((result && result.request_id) || (request && request.request_id), { kind: "client", client: person });
          send(Object.assign({ action: "Создание картотеки клиента", details: "Заявка " + ((result && result.request_id) || request.request_id) + " отправлена в АБС, статус " + ((result && result.status) || "—") }, person));
        }
        return result;
      } catch (error) {
        var status = error && error.response && error.response.status;
        if (status !== 409) send(Object.assign({ action: "Создание картотеки клиента не выполнено", details: errorText(error) }, person));
        throw error;
      }
    },
    creationStatus: function (job) {
      if (!job || !job.request_id || ["completed", "failed", "partial"].indexOf(job.status) < 0) return job;
      var meta = settle(job.request_id);
      if (!meta) return job;
      var done = job.status === "completed";
      send(Object.assign({
        action: done ? "Картотека клиента создана" : "Создание картотеки клиента не завершено",
        details: (job.client_code ? "client=" + job.client_code + " " : "") + "Заявка " + job.request_id + (done ? ", код клиента " + (job.client_code || "—") : ", статус " + job.status + (job.message ? ": " + job.message : ""))
      }, meta.client || {}));
      return job;
    }
  };
  globalThis.__activAudit = api;
})();
