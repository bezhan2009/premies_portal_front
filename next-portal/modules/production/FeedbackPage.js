// Recovered from the production release. Shared dependencies are bound once.
export default function bindFeedbackPage({
  API_URL$b,
  AnimatePresence,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  AudioPlayer$1,
  Bell,
  BellOff,
  CalendarDays,
  ChatDatePicker,
  Check,
  CheckCheck,
  CircleAlert,
  CircleCheck,
  CircleCheckBig,
  CirclePlus,
  Copy,
  CornerUpLeft,
  CornerUpRight,
  CreateGroupModal,
  EMOJI_FONT_STACK$1,
  EmojiPicker$1,
  GroupMembersModal,
  HelmetExport,
  ImageModal,
  Info,
  LiveWorkflowInvitationCard,
  LoadingSkeleton$1,
  MessageSquare,
  Mic,
  POPULAR_EMOJIS$1,
  Paperclip,
  PasteFileModal,
  PenLine,
  Pin,
  Search$1,
  Shield,
  Smile,
  SquareCheckBig,
  Trash2,
  UserProfileLink,
  Users,
  X$1,
  __activPhotoCompress,
  areChatItemsSame$1,
  axios,
  filePng,
  formatChatDayLabel,
  formatMessageText$1,
  getLiveWorkflowMessagePreview,
  getMessageDayKey,
  getReactionGroups$1,
  isLiveWorkflowInvitationMessage,
  jsxRuntimeExports,
  motion,
  parseForwardedMessage$1,
  parseMessageReactions$1,
  reactExports,
  useLocation,
  useNavigate,
  useThemeStore
}) {
  return function FeedbackPage() {
    var _a;
    const i = useNavigate(), u = useLocation(), d = localStorage.getItem("access_token"), { theme: f } = useThemeStore(), [p, m] = reactExports.useState([]), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState([]), [b, E] = reactExports.useState([]), [j, w] = reactExports.useState(null), [S, C] = reactExports.useState(null), [_, R] = reactExports.useState("support"), [D, T] = reactExports.useState(""), [O, M] = reactExports.useState(""), [H, Y] = reactExports.useState(false), [ee, ne] = reactExports.useState(false), [ie, se] = reactExports.useState(false), [fe, de] = reactExports.useState(false), [he, Ae] = reactExports.useState("support"), [ce, oe] = reactExports.useState("\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438"), [pe, ue] = reactExports.useState(false), [le, ve] = reactExports.useState(""), [ge, be] = reactExports.useState(false), [Ee, _e] = reactExports.useState(true), [xe, Se] = reactExports.useState(""), [je, Te] = reactExports.useState(false), [Ie, ke] = reactExports.useState(false);
    reactExports.useRef(null);
    const [$e, ct] = reactExports.useState(null), [jt, St] = reactExports.useState(0), [it, Ft] = reactExports.useState(null), [kt, pr] = reactExports.useState(null), [Ir, vr] = reactExports.useState(false), [zt, or] = reactExports.useState(null), [_r, $t] = reactExports.useState({
      isOnline: false,
      lastSeen: null
    }), [ir, Pr] = reactExports.useState(false), rr = reactExports.useRef(null), wr = (Zt) => {
      Zt && (Zt.style.height = "auto", Zt.style.height = `${Math.min(Zt.scrollHeight, 120)}px`);
    };
    reactExports.useEffect(() => {
      rr.current && wr(rr.current);
    }, [
      le
    ]);
    const Tr = (Zt) => {
      Zt.key === "Enter" && !Zt.shiftKey && (Zt.preventDefault(), Ne(Zt));
    }, [cr, xr] = reactExports.useState({
      visible: false,
      x: 0,
      y: 0,
      target: null,
      type: ""
    }), Ur = reactExports.useRef(null), [er, mr] = reactExports.useState(false), [nr, yr] = reactExports.useState(null), [rn, mn] = reactExports.useState(null), [Gn, Qn] = reactExports.useState([]), [bn, ta] = reactExports.useState(false), [ia, la] = reactExports.useState(false), [oa, Ja] = reactExports.useState([]), [Va, Ca] = reactExports.useState(""), [wa, Xe] = reactExports.useState(false), [Sr, Yr] = reactExports.useState(null), [Fr, xn] = reactExports.useState(null), [lr, Nr] = reactExports.useState([]), [Yt, ar] = reactExports.useState(-1), [Rr, Mr] = reactExports.useState([]), [Cn, Rn] = reactExports.useState(0), [jr, dr] = reactExports.useState(true), [Hr, sr] = reactExports.useState(false), Zr = (Zt) => {
      Qn((ut) => {
        const an = ut.includes(Zt) ? ut.filter((hn) => hn !== Zt) : [
          ...ut,
          Zt
        ];
        return an.length === 0 && ta(false), an;
      });
    }, fn = () => {
      ta(false), Qn([]);
    }, tr = async () => {
      const Zt = [
        {
          id: 0,
          name: "\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438",
          chatType: "support"
        }
      ], ut = localStorage.getItem("access_token");
      if (!ut) {
        Ja(Zt);
        return;
      }
      try {
        const an = ((await axios.get(`${API_URL$b}/api/feedback/direct-threads`, {
          headers: {
            Authorization: `Bearer ${ut}`
          }
        })).data || []).map((hn) => ({
          id: hn.user_id,
          name: hn.username,
          chatType: "direct"
        }));
        Ja([
          ...Zt,
          ...an
        ]);
      } catch {
        Ja(Zt);
      }
    }, fr = (Zt) => {
      Nr((ut) => ut.some((an) => an.id === Zt.id && an.chatType === Zt.chatType) ? ut.filter((an) => !(an.id === Zt.id && an.chatType === Zt.chatType)) : [
        ...ut,
        Zt
      ]);
    }, tn = async () => {
      if (lr.length === 0) return;
      const Zt = localStorage.getItem("access_token");
      if (!Zt) return;
      const ut = [
        ...Gn
      ].sort((br, an) => br - an);
      be(true);
      try {
        for (const br of lr) for (const an of ut) {
          const hn = p.find((Ea) => Ea.id === an);
          if (!hn) continue;
          let sn = "";
          if (hn.message) if (hn.message.startsWith("<!--fwd:") || hn.message.startsWith("\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ")) sn = hn.message;
          else {
            let aa = hn.username || (hn.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C");
            sn = `${`${`<!--fwd:${hn.user_id || 0}:${aa}-->`}\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ${aa}:
`}${hn.message}`;
          }
          else {
            let Ea = hn.username || (hn.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C");
            sn = `${`<!--fwd:${hn.user_id || 0}:${Ea}-->`}\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ${Ea}`;
          }
          const Hn = {
            message: sn,
            attachment_url: hn.attachment_url || "",
            recipient_id: br.chatType === "direct" ? br.id : 0,
            reply_to_id: null
          };
          await axios.post(`${API_URL$b}/api/feedback`, Hn, {
            headers: {
              Authorization: `Bearer ${Zt}`
            }
          });
        }
        ta(false), Qn([]), la(false), Nr([]), ze();
      } catch (br) {
        console.error("Error forwarding messages:", br), Se("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F.");
      } finally {
        be(false);
      }
    }, pn = (Zt) => {
      const ut = oa.filter((br) => br.name.toLowerCase().includes(Va.toLowerCase()));
      ut.length !== 0 && (Zt.key === "ArrowDown" ? (Zt.preventDefault(), ar((br) => (br + 1) % ut.length)) : Zt.key === "ArrowUp" ? (Zt.preventDefault(), ar((br) => (br - 1 + ut.length) % ut.length)) : Zt.key === "Enter" && (Zt.preventDefault(), Yt >= 0 && Yt < ut.length && fr(ut[Yt])));
    };
    reactExports.useEffect(() => {
      ar(-1);
    }, [
      Va,
      ia
    ]), reactExports.useEffect(() => {
      if (Yt >= 0) {
        const Zt = document.getElementById(`fwd-thread-${Yt}`);
        Zt && Zt.scrollIntoView({
          block: "nearest"
        });
      }
    }, [
      Yt
    ]);
    const zr = async () => {
      if (!window.confirm(`\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C ${Gn.length} \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439?`)) return;
      const Zt = localStorage.getItem("access_token");
      if (Zt) {
        be(true);
        try {
          for (const ut of Gn) {
            const br = p.find((an) => an.id === ut);
            br && !br.is_operator && br.user_id === Ln && await axios.delete(`${API_URL$b}/api/feedback/${ut}`, {
              headers: {
                Authorization: `Bearer ${Zt}`
              }
            });
          }
          ta(false), Qn([]), ze();
        } catch (ut) {
          console.error("Error bulk deleting messages:", ut), Se("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439.");
        } finally {
          be(false);
        }
      }
    }, wn = () => {
      const ut = p.filter((br) => Gn.includes(br.id)).sort((br, an) => br.id - an.id).map((br) => br.message || "").filter(Boolean).join(`
`);
      navigator.clipboard.writeText(ut), fn();
    }, [ea, fa] = reactExports.useState(false), [Pa, ns] = reactExports.useState(0), ts = reactExports.useRef(null), ls = reactExports.useRef([]), $s = reactExports.useRef(null), [Sn, pa] = reactExports.useState([]), [ga, Yn] = reactExports.useState([]), [ra, ca] = reactExports.useState(false), [da, La] = reactExports.useState(""), [Ta, Xa] = reactExports.useState(null), [Wa, as] = reactExports.useState(false), As = reactExports.useRef(null), qs = reactExports.useRef(null), Ws = reactExports.useRef(null), [ri, Us] = reactExports.useState(false), rs = (() => {
      try {
        return JSON.parse(localStorage.getItem("role_ids") || "[]");
      } catch {
        return [];
      }
    })().includes(3), Ln = (() => {
      try {
        const Zt = localStorage.getItem("access_token");
        if (!Zt) return 0;
        const ut = JSON.parse(atob(Zt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return Number(ut.user_id || 0);
      } catch {
        return 0;
      }
    })();
    reactExports.useEffect(() => {
      rs && i("/operator/feedback");
    }, [
      rs,
      i
    ]), reactExports.useEffect(() => {
      try {
        const Zt = JSON.parse(localStorage.getItem("pinned_chats") || "[]"), ut = JSON.parse(localStorage.getItem("muted_chats") || "[]");
        pa(Zt), Yn(ut);
      } catch (Zt) {
        console.error(Zt);
      }
    }, []), reactExports.useEffect(() => {
      const Zt = (ut) => {
        Ur.current && Ur.current.contains(ut.target) || (xr((br) => br.visible ? {
          visible: false,
          x: 0,
          y: 0,
          target: null,
          type: ""
        } : br), mr(false));
      };
      return window.addEventListener("mousedown", Zt), () => window.removeEventListener("mousedown", Zt);
    }, []), reactExports.useEffect(() => {
      axios.get(`${API_URL$b}/users/id-by-username?username=mbarotov`, {
        headers: {
          Authorization: `Bearer ${d}`
        }
      }).then((an) => {
        an.data && an.data.id && St(an.data.id);
      }).catch((an) => console.error("Could not fetch mbarotov ID:", an));
      const Zt = new URLSearchParams(u.search), ut = Zt.get("errorMsg"), br = Zt.get("page");
      ut && ve(`\u041E\u0448\u0438\u0431\u043A\u0430: ${ut}
\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430: ${br || "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E"}

`);
    }, [
      u,
      d
    ]);
    const Ue = async () => {
      if (d) try {
        const ut = (await axios.get(`${API_URL$b}/api/groups`, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        })).data || [];
        if (g((br) => areChatItemsSame$1(br, ut) ? br : ut), j) {
          const br = ut.find((an) => an.id === j.id);
          br && w(br);
        }
      } catch (Zt) {
        console.error("Error loading groups:", Zt);
      }
    }, ot = async (Zt) => {
      if (!(!Zt || !d)) try {
        const ut = await axios.get(`${API_URL$b}/api/groups/${Zt}`, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        });
        C(ut.data);
      } catch (ut) {
        console.error("Error loading group details:", ut);
      }
    }, dt = async (Zt = false) => {
      if (d) {
        Zt && ne(true);
        try {
          const br = (await axios.get(`${API_URL$b}/api/feedback/direct-threads`, {
            headers: {
              Authorization: `Bearer ${d}`
            }
          })).data || [];
          A((an) => areChatItemsSame$1(an, br) ? an : br);
        } catch (ut) {
          console.error("Error fetching direct threads:", ut);
        } finally {
          Zt && ne(false);
        }
      }
    }, Be = async () => {
      if (d) try {
        const Zt = await axios.get(`${API_URL$b}/users/emails`, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        });
        E(Zt.data.users || []);
      } catch (Zt) {
        console.error("Error fetching users:", Zt);
      }
    }, ze = async () => {
      if (d) try {
        let Zt = "";
        if (he === "group") {
          if (!j) return;
          Zt = `${API_URL$b}/api/groups/${j.id}/messages`;
        } else {
          if (jt === 0) return;
          Zt = `${API_URL$b}/api/feedback?chatWith=${jt}`;
        }
        const br = (await axios.get(Zt, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        })).data || [];
        m((an) => {
          if (an.length > 0 && br.length > an.length) {
            const hn = br[br.length - 1], sn = ga.includes(jt);
            if (hn.user_id !== Ln && "Notification" in window && !sn) if (Notification.permission === "granted") {
              const Hn = new Notification("\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043E\u0442 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438", {
                body: getLiveWorkflowMessagePreview(hn.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435")
              });
              Hn.onclick = () => window.focus();
            } else Notification.permission !== "denied" && Notification.requestPermission();
          }
          return areChatItemsSame$1(an, br) ? an : br;
        }), Se("");
      } catch (Zt) {
        console.error("Error fetching messages:", Zt);
      } finally {
        _e(false);
      }
    }, et = async () => {
      if (d) try {
        if (he === "group") {
          if (!j) return;
          await axios.post(`${API_URL$b}/api/groups/${j.id}/mark-read`, {}, {
            headers: {
              Authorization: `Bearer ${d}`
            }
          }), Ue();
        } else {
          const Zt = he === "direct" ? {
            chat_with: jt
          } : {};
          await axios.post(`${API_URL$b}/api/feedback/mark-read`, Zt, {
            headers: {
              Authorization: `Bearer ${d}`
            }
          }), he === "direct" && dt();
        }
      } catch (Zt) {
        console.error("Error marking as read:", Zt);
      }
    }, Bt = async () => {
      if (d) try {
        let Zt = "";
        if (he === "group") {
          if (!j) return;
          Zt = `${API_URL$b}/api/groups/${j.id}/pins`;
        } else {
          if (jt === 0) return;
          Zt = `${API_URL$b}/api/feedback/pins?chatWith=${jt}`;
        }
        const br = (await axios.get(Zt, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        })).data || [];
        Mr((an) => areChatItemsSame$1(an, br) ? an : br);
      } catch (Zt) {
        console.error("Error fetching pinned messages:", Zt);
      }
    }, hr = async (Zt) => {
      var _a2, _b;
      try {
        he === "group" ? await axios.post(`${API_URL$b}/api/groups/${j.id}/messages/${Zt}/pin`, {}, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }) : await axios.post(`${API_URL$b}/api/feedback/${Zt}/pin`, {}, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }), ze(), Bt(), Rn(0), dr(true);
      } catch (ut) {
        const br = ((_b = (_a2 = ut.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435";
        Yr({
          type: "error",
          message: br
        });
      }
    }, Wr = async (Zt) => {
      var _a2, _b;
      try {
        he === "group" ? await axios.post(`${API_URL$b}/api/groups/${j.id}/messages/${Zt}/unpin`, {}, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }) : await axios.post(`${API_URL$b}/api/feedback/${Zt}/unpin`, {}, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }), ze(), Bt();
      } catch (ut) {
        const br = ((_b = (_a2 = ut.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435";
        Yr({
          type: "error",
          message: br
        });
      }
    }, jn = (Zt) => {
      xn({
        message: "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u044D\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435?",
        onConfirm: () => {
          xn(null), hr(Zt);
        }
      });
    };
    reactExports.useEffect(() => {
      const ut = new URLSearchParams(window.location.search).get("tab");
      ut === "groups" ? R("groups") : ut === "direct" ? (R("direct"), Ae("direct")) : R("support"), Ue(), dt(true), Be();
      const br = setInterval(() => {
        document.hidden || (Ue(), dt());
      }, 18e3);
      return () => clearInterval(br);
    }, []), reactExports.useEffect(() => {
      ze(), Bt(), he === "group" && j && ot(j.id);
      const Zt = setInterval(() => {
        document.hidden || (ze(), Bt(), he === "group" && j && ot(j.id));
      }, 9e3);
      return () => clearInterval(Zt);
    }, [
      jt,
      he,
      j == null ? void 0 : j.id
    ]), reactExports.useEffect(() => {
      if (!jt || jt === 0 || !d || he === "group") return;
      const Zt = async () => {
        try {
          const br = await axios.get(`${API_URL$b}/users/${jt}/presence`, {
            headers: {
              Authorization: `Bearer ${d}`
            }
          });
          $t({
            isOnline: br.data.is_online,
            lastSeen: br.data.last_seen ? new Date(br.data.last_seen) : null
          });
        } catch {
        }
      };
      Zt();
      const ut = setInterval(Zt, 3e4);
      return () => clearInterval(ut);
    }, [
      jt,
      d
    ]);
    const Me = ({ isOnline: Zt, lastSeen: ut }) => {
      if (Zt) return {
        label: "\u0412 \u0441\u0435\u0442\u0438",
        color: "#22c55e"
      };
      if (!ut) return {
        label: "",
        color: "transparent"
      };
      const br = Math.floor((Date.now() - new Date(ut).getTime()) / 1e3);
      return br < 60 ? {
        label: "\u0411\u044B\u043B(\u0430) \u043D\u0435\u0434\u0430\u0432\u043D\u043E",
        color: "#94a3b8"
      } : br < 3600 ? {
        label: `\u0411\u044B\u043B(\u0430) ${Math.floor(br / 60)} \u043C\u0438\u043D. \u043D\u0430\u0437\u0430\u0434`,
        color: "#94a3b8"
      } : br < 86400 ? {
        label: `\u0411\u044B\u043B(\u0430) ${Math.floor(br / 3600)} \u0447. \u043D\u0430\u0437\u0430\u0434`,
        color: "#94a3b8"
      } : {
        label: `\u0411\u044B\u043B(\u0430) ${new Date(ut).toLocaleDateString("ru-RU", {
          day: "numeric",
          month: "short"
        })}`,
        color: "#94a3b8"
      };
    }, ye = (Zt) => {
      ve(Zt.target.value);
    };
    reactExports.useEffect(() => {
      var _a2;
      (_a2 = As.current) == null ? void 0 : _a2.scrollIntoView({
        behavior: "auto"
      }), fn(), rr.current && rr.current.focus();
    }, [
      jt
    ]), reactExports.useEffect(() => {
      const Zt = (ut) => {
        var _a2;
        !jt && !j || ((_a2 = window.getSelection()) == null ? void 0 : _a2.toString()) || ut.target.closest('input, textarea, button, select, option, a, [role="button"], .reaction-picker, .reaction-btn, .context-menu, .modal, .chat-selection-checkbox, .sidebar, .menu-item, .modal-overlay, .emoji-picker-container, .emoji-picker-container *') || rr.current && rr.current.focus();
      };
      return document.addEventListener("click", Zt), () => document.removeEventListener("click", Zt);
    }, [
      jt,
      j
    ]), reactExports.useEffect(() => {
      if (!ge && !ea && rr.current) {
        const Zt = setTimeout(() => {
          var _a2;
          (_a2 = rr.current) == null ? void 0 : _a2.focus();
        }, 30);
        return () => clearTimeout(Zt);
      }
    }, [
      ge,
      ea
    ]), reactExports.useEffect(() => {
      if (Sr) {
        const Zt = setTimeout(() => {
          Yr(null);
        }, 4500);
        return () => clearTimeout(Zt);
      }
    }, [
      Sr
    ]), reactExports.useEffect(() => {
      var _a2;
      p.length > 0 && et(), !ra && !Ta && ((_a2 = As.current) == null ? void 0 : _a2.scrollIntoView({
        behavior: "smooth"
      }));
    }, [
      p.length,
      ra,
      Ta
    ]), reactExports.useEffect(() => {
      Xa(null), as(false);
    }, [
      jt,
      he,
      j == null ? void 0 : j.id
    ]);
    const Ce = (Zt) => {
      const { scrollTop: ut, scrollHeight: br, clientHeight: an } = Zt.target;
      Xe(br - ut - an > 300), Us(true), Ws.current && clearTimeout(Ws.current), Ws.current = setTimeout(() => {
        Us(false);
      }, 1400);
    };
    reactExports.useEffect(() => () => {
      Ws.current && clearTimeout(Ws.current);
    }, []);
    const Ne = async (Zt) => {
      if (Zt.preventDefault(), !le.trim() && !$e) return;
      if (he === "direct" && !jt) {
        Y(true);
        return;
      }
      if (be(true), rn) {
        try {
          he === "group" ? await axios.put(`${API_URL$b}/api/groups/${j.id}/messages/${rn.id}`, {
            message: le.trim()
          }, {
            headers: {
              Authorization: `Bearer ${d}`
            }
          }) : await axios.put(`${API_URL$b}/api/feedback/${rn.id}`, {
            message: le.trim()
          }, {
            headers: {
              Authorization: `Bearer ${d}`
            }
          }), mn(null), ve(""), ze();
        } catch {
          Se("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435.");
        } finally {
          be(false), rr.current && (rr.current.style.height = "36px");
        }
        return;
      }
      let ut = "";
      try {
        if ($e) {
          const hn = new FormData();
          hn.append("file", (await __activPhotoCompress($e))), ut = (await axios.post(`${API_URL$b}/api/feedback/upload`, hn, {
            headers: {
              Authorization: `Bearer ${d}`,
              "Content-Type": "multipart/form-data"
            }
          })).data.url;
        }
        let br = he === "group" ? {
          message: le.trim(),
          attachment_url: ut,
          reply_to_id: nr ? nr.id : null
        } : {
          message: le.trim(),
          attachment_url: ut,
          recipient_id: jt,
          reply_to_id: nr ? nr.id : null
        }, an = he === "group" ? `${API_URL$b}/api/groups/${j.id}/messages` : `${API_URL$b}/api/feedback`;
        await axios.post(an, br, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }), ve(""), ct(null), yr(null), Te(false), ze(), he === "direct" && dt();
      } catch {
        Se("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437.");
      } finally {
        be(false), rr.current && (rr.current.style.height = "36px");
      }
    }, De = (Zt) => {
      Zt.clipboardData.files && Zt.clipboardData.files.length > 0 && (Zt.preventDefault(), or(Zt.clipboardData.files[0]), vr(true));
    }, Ve = async (Zt, ut) => {
      if (vr(false), !!Zt) {
        if (he === "direct" && !jt) {
          Y(true);
          return;
        }
        be(true);
        try {
          const br = new FormData();
          br.append("file", (await __activPhotoCompress(Zt)));
          const hn = (await axios.post(`${API_URL$b}/api/feedback/upload`, br, {
            headers: {
              Authorization: `Bearer ${d}`,
              "Content-Type": "multipart/form-data"
            }
          })).data.url, sn = he === "group" ? {
            message: ut.trim(),
            attachment_url: hn,
            reply_to_id: nr ? nr.id : null
          } : {
            message: ut.trim(),
            attachment_url: hn,
            recipient_id: jt,
            reply_to_id: nr ? nr.id : null
          }, Hn = he === "group" ? `${API_URL$b}/api/groups/${j.id}/messages` : `${API_URL$b}/api/feedback`;
          await axios.post(Hn, sn, {
            headers: {
              Authorization: `Bearer ${d}`
            }
          }), yr(null), ze(), he === "direct" && dt();
        } catch (br) {
          console.error("Error sending pasted file:", br), Se("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0444\u0430\u0439\u043B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437.");
        } finally {
          be(false), or(null);
        }
      }
    }, Ze = async (Zt) => {
      try {
        he === "group" ? await axios.delete(`${API_URL$b}/api/groups/${j.id}/messages/${Zt}`, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }) : await axios.delete(`${API_URL$b}/api/feedback/${Zt}`, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }), ze(), he === "direct" && dt();
      } catch {
        Se("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435.");
      }
    }, Ge = async (Zt, ut) => {
      try {
        const br = p.find((Ea) => Ea.id === Zt);
        if (!br) return;
        const hn = parseMessageReactions$1(br.reactions)[Ln];
        let sn = ut;
        hn === ut && (sn = "");
        let Hn;
        he === "group" ? Hn = await axios.post(`${API_URL$b}/api/groups/${j.id}/messages/${Zt}/react`, {
          emoji: sn
        }, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }) : Hn = await axios.post(`${API_URL$b}/api/feedback/${Zt}/react`, {
          emoji: sn
        }, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }), m((Ea) => Ea.map((aa) => aa.id === Zt ? {
          ...aa,
          reactions: Hn.data.reactions
        } : aa));
      } catch (br) {
        console.error("Error setting reaction:", br);
      }
    }, Ye = async () => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0441\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439?")) try {
        const Zt = he === "direct" ? `${API_URL$b}/api/feedback/chat?chatWith=${jt}` : `${API_URL$b}/api/feedback/chat`;
        await axios.delete(Zt, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }), m([]), ze(), he === "direct" && dt();
      } catch {
        Se("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439.");
      }
    }, Rt = async () => {
      if ((j == null ? void 0 : j.id) && window.confirm("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u043D\u0430\u043B \xAB\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\xBB? \u042D\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u0443\u0434\u0430\u043B\u0438\u0442 \u043A\u0430\u043D\u0430\u043B \u0438 \u0435\u0433\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F.")) try {
        await axios.delete(`${API_URL$b}/api/groups/${j.id}`, {
          headers: {
            Authorization: `Bearer ${d}`
          }
        }), w(null), C(null), m([]), Ae("support"), Ue();
      } catch {
        Se("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u043D\u0430\u043B \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439.");
      }
    }, ur = (Zt) => {
      const ut = Zt.user_id || Zt.id;
      ut && (R("direct"), Ae("direct"), St(ut), oe(Zt.username || Zt.name || "\u041B\u0438\u0447\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"), w(null), C(null), yr(null), mn(null), ca(false), La(""), ue(true));
    }, gr = (Zt) => {
      if (!(Zt == null ? void 0 : Zt.id)) return;
      const ut = Zt.full_name || Zt.username || Zt.email || "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A";
      R("direct"), Ae("direct"), St(Zt.id), oe(ut), w(null), C(null), yr(null), mn(null), ca(false), La(""), Y(false), ue(true), A((br) => br.some((an) => Number(an.user_id) === Number(Zt.id)) ? br : [
        {
          user_id: Zt.id,
          username: ut,
          message: "",
          unread_count: 0,
          last_message_at: (/* @__PURE__ */ new Date()).toISOString()
        },
        ...br
      ]);
    }, Or = (Zt) => {
      ve((ut) => ut + Zt.emoji), rr.current && rr.current.focus();
    }, Jt = (Zt) => Zt ? new Date(Zt).toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }) : "", qr = (Zt) => {
      navigator.clipboard.writeText(Zt);
    }, Vr = (Zt, ut, br) => {
      Zt.preventDefault(), Zt.stopPropagation();
      const an = 240, hn = br === "message" ? 320 : 120;
      let sn = Zt.clientX, Hn = Zt.clientY;
      sn + an > window.innerWidth && (sn = window.innerWidth - an - 10), Hn + hn > window.innerHeight && (Hn = window.innerHeight - hn - 10), xr({
        visible: true,
        x: sn,
        y: Hn,
        target: ut,
        type: br
      });
    }, un = (Zt) => {
      pa((ut) => {
        const br = ut.includes(Zt) ? ut.filter((an) => an !== Zt) : [
          ...ut,
          Zt
        ];
        return localStorage.setItem("pinned_chats", JSON.stringify(br)), br;
      });
    }, Lr = (Zt) => {
      Yn((ut) => {
        const br = ut.includes(Zt) ? ut.filter((an) => an !== Zt) : [
          ...ut,
          Zt
        ];
        return localStorage.setItem("muted_chats", JSON.stringify(br)), br;
      });
    }, Mn = (Zt) => {
      const ut = document.getElementById(`msg-bubble-${Zt}`);
      if (ut) {
        ut.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        const br = ut.style.background, an = ut.style.border;
        ut.style.transition = "background 0.2s, border-color 0.2s", ut.style.background = "#FFF9C4", ut.style.color = "#1e293b", ut.style.border = "1px solid #FFA726", setTimeout(() => {
          ut.style.transition = "background 2s, border-color 2s", ut.style.background = br, ut.style.color = "", ut.style.border = an;
        }, 200);
      }
    }, Xn = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("\u0417\u0430\u043F\u0438\u0441\u044C \u0430\u0443\u0434\u0438\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u043C \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435 (HTTPS \u0438\u043B\u0438 localhost).");
        return;
      }
      try {
        const Zt = await navigator.mediaDevices.getUserMedia({
          audio: true
        });
        ls.current = [];
        let ut = {};
        typeof MediaRecorder.isTypeSupported == "function" && (MediaRecorder.isTypeSupported("audio/webm") ? ut = {
          mimeType: "audio/webm"
        } : MediaRecorder.isTypeSupported("audio/ogg") ? ut = {
          mimeType: "audio/ogg"
        } : MediaRecorder.isTypeSupported("audio/mp4") ? ut = {
          mimeType: "audio/mp4"
        } : MediaRecorder.isTypeSupported("audio/aac") && (ut = {
          mimeType: "audio/aac"
        }));
        const br = new MediaRecorder(Zt, ut);
        ts.current = br, br.ondataavailable = (an) => {
          an.data.size > 0 && ls.current.push(an.data);
        }, br.onstop = async () => {
          const an = br.mimeType || "audio/webm", hn = an.split(";")[0].split("/")[1] || "webm", sn = new Blob(ls.current, {
            type: an
          }), Hn = new File([
            sn
          ], `voice_${Date.now()}.${hn}`, {
            type: an
          }), Ea = new FormData();
          Ea.append("file", (await __activPhotoCompress(Hn))), be(true);
          try {
            const Jr = (await axios.post(`${API_URL$b}/api/feedback/upload`, Ea, {
              headers: {
                Authorization: `Bearer ${d}`,
                "Content-Type": "multipart/form-data"
              }
            })).data.url, kn = he === "group" ? {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: Jr,
              reply_to_id: nr ? nr.id : null
            } : {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: Jr,
              recipient_id: jt,
              reply_to_id: nr ? nr.id : null
            }, Tn = he === "group" ? `${API_URL$b}/api/groups/${j.id}/messages` : `${API_URL$b}/api/feedback`;
            await axios.post(Tn, kn, {
              headers: {
                Authorization: `Bearer ${d}`
              }
            }), yr(null), ze();
          } catch (aa) {
            console.error("Error sending voice message:", aa);
          } finally {
            be(false);
          }
          Zt.getTracks().forEach((aa) => aa.stop());
        }, br.start(), fa(true), ns(0), $s.current = setInterval(() => {
          ns((an) => an + 1);
        }, 1e3);
      } catch (Zt) {
        console.error("Voice media error:", Zt), Zt.name === "NotFoundError" || Zt.name === "DevicesNotFoundError" ? Yr({
          type: "error",
          message: "\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."
        }) : Zt.name === "NotAllowedError" || Zt.name === "PermissionDeniedError" ? Yr({
          type: "warning",
          message: "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443 \u0437\u0430\u043F\u0440\u0435\u0449\u0451\u043D. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."
        }) : Yr({
          type: "error",
          message: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430."
        });
      }
    }, $n = () => {
      ts.current && ea && (ts.current.stop(), fa(false), clearInterval($s.current));
    }, en = () => {
      ts.current && ea && (ts.current.onstop = () => {
        ts.current.stream.getTracks().forEach((Zt) => Zt.stop());
      }, ts.current.stop(), fa(false), clearInterval($s.current));
    }, Un = reactExports.useMemo(() => {
      let Zt = p;
      if (Ta && (Zt = Zt.filter((br) => getMessageDayKey(br.created_at) === Ta)), !ra || !da.trim()) return Zt;
      const ut = da.toLowerCase().trim();
      return Zt.filter((br) => {
        var _a2;
        return (_a2 = br.message) == null ? void 0 : _a2.toLowerCase().includes(ut);
      });
    }, [
      p,
      ra,
      da,
      Ta
    ]), ya = reactExports.useMemo(() => {
      const Zt = /* @__PURE__ */ new Map();
      return p.forEach((ut) => Zt.set(ut.id, ut)), Zt;
    }, [
      p
    ]), na = reactExports.useMemo(() => [
      ...new Set(p.map((Zt) => getMessageDayKey(Zt.created_at)).filter(Boolean))
    ].sort(), [
      p
    ]), Wn = (Zt) => {
      const ut = Zt;
      Xa(ut), ut && requestAnimationFrame(() => {
        var _a2;
        (_a2 = qs.current) == null ? void 0 : _a2.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });
    }, va = reactExports.useMemo(() => {
      const Zt = D.toLowerCase().trim();
      return v.filter((ut) => !Zt || [
        ut.username,
        ut.name,
        ut.message
      ].filter(Boolean).join(" ").toLowerCase().includes(Zt)).sort((ut, br) => new Date(br.last_message_at || 0).getTime() - new Date(ut.last_message_at || 0).getTime());
    }, [
      v,
      D
    ]), cn = reactExports.useMemo(() => {
      const Zt = O.toLowerCase().trim();
      return b.filter((ut) => Number(ut.id) !== Number(Ln)).filter((ut) => !Zt || [
        ut.full_name,
        ut.username,
        ut.email
      ].filter(Boolean).join(" ").toLowerCase().includes(Zt)).slice(0, 40);
    }, [
      Ln,
      O,
      b
    ]), vn = le.trim() !== "" || $e !== null;
    return jsxRuntimeExports.jsxs("div", {
      className: "feedback-chat-container",
      style: {
        fontFamily: EMOJI_FONT_STACK$1
      },
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C"
          })
        }),
        jsxRuntimeExports.jsx(ImageModal, {
          isOpen: !!kt,
          imageUrl: kt,
          onClose: () => pr(null)
        }),
        jsxRuntimeExports.jsx(PasteFileModal, {
          isOpen: Ir,
          file: zt,
          onClose: () => {
            vr(false), or(null);
          },
          onSend: Ve
        }),
        H && jsxRuntimeExports.jsx("div", {
          className: "modal-overlay",
          onClick: () => Y(false),
          children: jsxRuntimeExports.jsxs("div", {
            className: "modal-content",
            style: {
              maxWidth: 480
            },
            onClick: (Zt) => Zt.stopPropagation(),
            children: [
              jsxRuntimeExports.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  marginBottom: 14
                },
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        style: {
                          margin: 0
                        },
                        children: "\u041D\u043E\u0432\u044B\u0439 \u043B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442"
                      }),
                      jsxRuntimeExports.jsx("p", {
                        style: {
                          margin: "4px 0 0",
                          color: "var(--text-secondary)",
                          fontSize: 13
                        },
                        children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430, \u043A\u043E\u0442\u043E\u0440\u043E\u043C\u0443 \u0445\u043E\u0442\u0438\u0442\u0435 \u043D\u0430\u043F\u0438\u0441\u0430\u0442\u044C."
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: "icon-btn",
                    onClick: () => Y(false),
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 18
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "search-wrapper",
                style: {
                  marginBottom: 12
                },
                children: [
                  jsxRuntimeExports.jsx(Search$1, {
                    size: 16
                  }),
                  jsxRuntimeExports.jsx("input", {
                    type: "text",
                    placeholder: "\u0424\u0418\u041E, username \u0438\u043B\u0438 email",
                    value: O,
                    onChange: (Zt) => M(Zt.target.value),
                    autoFocus: true
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  maxHeight: 360,
                  overflowY: "auto"
                },
                children: cn.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    color: "var(--text-secondary)",
                    fontSize: 13,
                    textAlign: "center",
                    padding: 18
                  },
                  children: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
                }) : cn.map((Zt) => {
                  const ut = Zt.full_name || Zt.username || Zt.email || "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A";
                  return jsxRuntimeExports.jsxs("button", {
                    type: "button",
                    onClick: () => gr(Zt),
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid var(--border-color)",
                      borderRadius: 12,
                      background: "var(--bg-surface)",
                      color: "var(--text-color)",
                      cursor: "pointer",
                      textAlign: "left"
                    },
                    children: [
                      jsxRuntimeExports.jsx("span", {
                        className: "thread-avatar",
                        style: {
                          width: 34,
                          height: 34,
                          background: "#f1f5f9",
                          color: "#475569"
                        },
                        children: ut.slice(0, 2).toUpperCase()
                      }),
                      jsxRuntimeExports.jsxs("span", {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0
                        },
                        children: [
                          jsxRuntimeExports.jsx("strong", {
                            style: {
                              fontSize: 13,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap"
                            },
                            children: ut
                          }),
                          Zt.email && jsxRuntimeExports.jsx("small", {
                            style: {
                              color: "var(--text-secondary)"
                            },
                            children: Zt.email
                          })
                        ]
                      })
                    ]
                  }, Zt.id);
                })
              })
            ]
          })
        }),
        jsxRuntimeExports.jsxs(AnimatePresence, {
          children: [
            Sr && jsxRuntimeExports.jsxs(motion.div, {
              initial: {
                opacity: 0,
                y: -20,
                x: 20,
                scale: 0.9
              },
              animate: {
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1
              },
              exit: {
                opacity: 0,
                scale: 0.85,
                transition: {
                  duration: 0.15
                }
              },
              style: {
                position: "fixed",
                top: "24px",
                right: "24px",
                zIndex: 999999,
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 18px",
                borderRadius: "12px",
                background: "var(--bg-surface, #ffffff)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: Sr.type === "error" ? "1px solid rgba(239, 68, 68, 0.2)" : Sr.type === "warning" ? "1px solid rgba(245, 158, 11, 0.2)" : "1px solid rgba(16, 185, 129, 0.2)",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.05), 0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                color: "var(--text-color, #1e293b)",
                minWidth: "280px",
                maxWidth: "400px",
                fontFamily: EMOJI_FONT_STACK$1
              },
              children: [
                jsxRuntimeExports.jsx("div", {
                  style: {
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: Sr.type === "error" ? "rgba(239, 68, 68, 0.1)" : Sr.type === "warning" ? "rgba(245, 158, 11, 0.1)" : "rgba(16, 185, 129, 0.1)",
                    color: Sr.type === "error" ? "#ef4444" : Sr.type === "warning" ? "#f59e0b" : "#10b981",
                    flexShrink: 0
                  },
                  children: Sr.type === "error" ? jsxRuntimeExports.jsx(CircleAlert, {
                    size: 16
                  }) : Sr.type === "warning" ? jsxRuntimeExports.jsx(Info, {
                    size: 16
                  }) : jsxRuntimeExports.jsx(CircleCheckBig, {
                    size: 16
                  })
                }),
                jsxRuntimeExports.jsx("div", {
                  style: {
                    flex: 1,
                    fontSize: "13px",
                    fontWeight: 600,
                    lineHeight: 1.4
                  },
                  children: Sr.message
                }),
                jsxRuntimeExports.jsx("button", {
                  onClick: () => Yr(null),
                  style: {
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "2px",
                    color: "var(--text-secondary, #94a3b8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "color 0.2s"
                  },
                  onMouseEnter: (Zt) => Zt.currentTarget.style.color = "var(--text-color, #1e293b)",
                  onMouseLeave: (Zt) => Zt.currentTarget.style.color = "var(--text-secondary, #94a3b8)",
                  children: jsxRuntimeExports.jsx(X$1, {
                    size: 16
                  })
                })
              ]
            }, "notification-toast"),
            Fr && jsxRuntimeExports.jsx("div", {
              style: {
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 36e3,
                backdropFilter: "blur(3px)"
              },
              onClick: () => xn(null),
              children: jsxRuntimeExports.jsxs("div", {
                style: {
                  background: "var(--bg-surface, #ffffff)",
                  borderRadius: "16px",
                  padding: "20px",
                  width: "320px",
                  boxShadow: "0 16px 48px rgba(0,0,0,0.2)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  fontFamily: EMOJI_FONT_STACK$1
                },
                onClick: (Zt) => Zt.stopPropagation(),
                children: [
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      fontWeight: 700,
                      fontSize: "16px",
                      color: "var(--text-color)"
                    },
                    children: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435"
                  }),
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5
                    },
                    children: Fr.message
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    style: {
                      display: "flex",
                      gap: "10px",
                      justifyContent: "flex-end",
                      marginTop: "4px"
                    },
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        onClick: () => xn(null),
                        style: {
                          padding: "8px 16px",
                          borderRadius: "8px",
                          border: "1px solid var(--border-color, #e2e8f0)",
                          background: "transparent",
                          cursor: "pointer",
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "var(--text-secondary)"
                        },
                        children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: Fr.onConfirm,
                        style: {
                          padding: "8px 16px",
                          borderRadius: "8px",
                          border: "none",
                          background: "#eb2525",
                          color: "white",
                          cursor: "pointer",
                          fontSize: "13px",
                          fontWeight: 600
                        },
                        children: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C"
                      })
                    ]
                  })
                ]
              })
            }),
            ia && jsxRuntimeExports.jsx("div", {
              style: {
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(15, 23, 42, 0.3)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 100009
              },
              children: jsxRuntimeExports.jsxs(motion.div, {
                initial: {
                  scale: 0.95,
                  opacity: 0
                },
                animate: {
                  scale: 1,
                  opacity: 1
                },
                exit: {
                  scale: 0.95,
                  opacity: 0
                },
                transition: {
                  duration: 0.15
                },
                style: {
                  width: "100%",
                  maxWidth: "400px",
                  height: "480px",
                  minHeight: "400px",
                  background: "var(--bg-surface, white)",
                  borderRadius: "16px",
                  boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -10px rgba(0,0,0,0.1)",
                  border: "1px solid var(--border-color)",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px"
                },
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    },
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        style: {
                          margin: 0,
                          fontSize: "16px",
                          fontWeight: 700,
                          color: "var(--text-color)"
                        },
                        children: "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: () => la(false),
                        style: {
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "var(--text-secondary)"
                        },
                        children: jsxRuntimeExports.jsx(X$1, {
                          size: 20
                        })
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("input", {
                    type: "text",
                    placeholder: "\u041F\u043E\u0438\u0441\u043A \u0447\u0430\u0442\u0430...",
                    value: Va,
                    onChange: (Zt) => Ca(Zt.target.value),
                    onKeyDown: pn,
                    style: {
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: "10px",
                      border: "1px solid var(--border-color)",
                      fontSize: "14px",
                      background: "var(--bg-color)",
                      color: "var(--text-color)",
                      outline: "none"
                    }
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    style: {
                      flex: 1,
                      overflowY: "auto",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px"
                    },
                    children: [
                      oa.filter((Zt) => Zt.name.toLowerCase().includes(Va.toLowerCase())).map((Zt, ut) => {
                        const br = lr.some((hn) => hn.id === Zt.id && hn.chatType === Zt.chatType), an = ut === Yt;
                        return jsxRuntimeExports.jsxs("button", {
                          id: `fwd-thread-${ut}`,
                          onClick: () => fr(Zt),
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            width: "100%",
                            padding: "10px 12px",
                            border: an ? "1.5px solid #3b82f6" : "1.5px solid transparent",
                            borderRadius: "10px",
                            background: an ? "rgba(59, 130, 246, 0.08)" : br ? "rgba(59, 130, 246, 0.03)" : "transparent",
                            cursor: "pointer",
                            textAlign: "left",
                            color: "var(--text-color)",
                            transition: "background 0.15s"
                          },
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              style: {
                                flexShrink: 0,
                                marginRight: "4px"
                              },
                              children: br ? jsxRuntimeExports.jsx(CircleCheck, {
                                size: 16,
                                style: {
                                  color: "#3b82f6",
                                  fill: "#3b82f6",
                                  stroke: "white"
                                }
                              }) : jsxRuntimeExports.jsx("div", {
                                style: {
                                  width: "16px",
                                  height: "16px",
                                  borderRadius: "50%",
                                  border: "2px solid #cbd5e1"
                                }
                              })
                            }),
                            jsxRuntimeExports.jsx("div", {
                              style: {
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                background: Zt.chatType === "support" ? "#eb2525" : "#3b82f6",
                                color: "white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "12px",
                                fontWeight: 600
                              },
                              children: Zt.chatType === "support" ? jsxRuntimeExports.jsx(Shield, {
                                size: 14
                              }) : Zt.name.substring(0, 2).toUpperCase()
                            }),
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "14px",
                                fontWeight: 550,
                                flex: 1
                              },
                              children: Zt.name
                            })
                          ]
                        }, `${Zt.chatType}-${Zt.id}`);
                      }),
                      oa.filter((Zt) => Zt.name.toLowerCase().includes(Va.toLowerCase())).length === 0 && jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          color: "var(--text-secondary)",
                          fontSize: "13px",
                          padding: "10px 0"
                        },
                        children: "\u0427\u0430\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      borderTop: "1px solid var(--border-color)",
                      paddingTop: "12px"
                    },
                    children: jsxRuntimeExports.jsxs("button", {
                      onClick: tn,
                      disabled: lr.length === 0,
                      style: {
                        width: "100%",
                        padding: "10px",
                        borderRadius: "10px",
                        background: "#eb2525",
                        color: "white",
                        fontWeight: 600,
                        fontSize: "14px",
                        border: "none",
                        cursor: "pointer",
                        opacity: lr.length === 0 ? 0.6 : 1,
                        transition: "opacity 0.2s"
                      },
                      children: [
                        "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C (",
                        lr.length,
                        ")"
                      ]
                    })
                  })
                ]
              })
            })
          ]
        }),
        ie && jsxRuntimeExports.jsx(CreateGroupModal, {
          isOpen: ie,
          onClose: () => se(false),
          onCreated: (Zt) => {
            se(false), Ue(), Ae("group"), w(Zt), yr(null), mn(null), ze();
          }
        }),
        fe && j && jsxRuntimeExports.jsx(GroupMembersModal, {
          isOpen: fe,
          onClose: () => de(false),
          groupId: j.id,
          onGroupDeleted: () => {
            de(false), w(null), Ae("support"), m([]), Ue();
          },
          onLeave: () => {
            de(false), w(null), Ae("support"), m([]), Ue();
          }
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: cr.visible && jsxRuntimeExports.jsxs(motion.div, {
            ref: Ur,
            onMouseDown: (Zt) => Zt.stopPropagation(),
            initial: {
              opacity: 0,
              scale: 0.7,
              y: -10,
              filter: "blur(5px)"
            },
            animate: {
              opacity: 1,
              scale: 1,
              y: 0,
              filter: "blur(0px)"
            },
            exit: {
              opacity: 0,
              scale: 0.95
            },
            transition: {
              type: "spring",
              stiffness: 350,
              damping: 25
            },
            style: {
              position: "fixed",
              transformOrigin: "top left",
              top: `${cr.y}px`,
              left: `${cr.x}px`,
              zIndex: 100005,
              background: "var(--bg-surface, #ffffff)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(226, 232, 240, 0.8)",
              borderRadius: "12px",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
              padding: "6px",
              minWidth: "260px",
              display: "flex",
              flexDirection: "column",
              gap: "2px",
              fontFamily: EMOJI_FONT_STACK$1
            },
            children: [
              cr.type === "message" && jsxRuntimeExports.jsxs("div", {
                style: {
                  display: "flex",
                  gap: "6px",
                  padding: "6px 8px",
                  borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  background: "var(--bg-secondary, #f1f5f9)",
                  borderRadius: "999px"
                },
                children: [
                  POPULAR_EMOJIS$1.map((Zt) => {
                    const br = parseMessageReactions$1(cr.target.reactions)[Ln] === Zt;
                    return jsxRuntimeExports.jsx("button", {
                      onClick: () => {
                        Ge(cr.target.id, Zt), xr({
                          ...cr,
                          visible: false
                        });
                      },
                      style: {
                        background: br ? "rgba(235, 37, 37, 0.15)" : "transparent",
                        border: "none",
                        borderRadius: "50%",
                        padding: "0",
                        width: "24px",
                        height: "24px",
                        flexShrink: 0,
                        cursor: "pointer",
                        transition: "transform 0.1s",
                        outline: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      onMouseEnter: (an) => an.currentTarget.style.transform = "scale(1.35)",
                      onMouseLeave: (an) => an.currentTarget.style.transform = "scale(1)",
                      children: jsxRuntimeExports.jsx("img", {
                        src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(Zt).map((an) => an.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                        alt: Zt,
                        style: {
                          width: "20px",
                          height: "20px",
                          display: "block"
                        },
                        onError: (an) => {
                          an.currentTarget.style.display = "none", an.currentTarget.outerHTML = Zt;
                        }
                      })
                    }, Zt);
                  }),
                  jsxRuntimeExports.jsx("button", {
                    onClick: (Zt) => {
                      Zt.stopPropagation(), mr(!er);
                    },
                    style: {
                      background: "transparent",
                      border: "none",
                      borderRadius: "50%",
                      width: "24px",
                      height: "24px",
                      flexShrink: 0,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#64748b"
                    },
                    children: jsxRuntimeExports.jsx(CirclePlus, {
                      size: 18
                    })
                  })
                ]
              }),
              er ? jsxRuntimeExports.jsx("div", {
                style: {
                  padding: "4px"
                },
                children: jsxRuntimeExports.jsx(EmojiPicker$1, {
                  onEmojiClick: (Zt) => {
                    Ge(cr.target.id, Zt.emoji), xr({
                      ...cr,
                      visible: false
                    }), mr(false);
                  },
                  theme: f,
                  emojiStyle: "apple",
                  width: 250,
                  height: 280
                })
              }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  cr.type === "message" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          yr(cr.target), mn(null), xr({
                            ...cr,
                            visible: false
                          });
                        },
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "8px 10px",
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#1e293b",
                          background: "transparent",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          textAlign: "left"
                        },
                        children: [
                          jsxRuntimeExports.jsx(CornerUpLeft, {
                            size: 14
                          }),
                          " \u041E\u0442\u0432\u0435\u0442\u0438\u0442\u044C"
                        ]
                      }),
                      (cr.target.user_id === Ln && !cr.target.is_operator || rs) && jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          const Zt = cr.target;
                          xr({
                            ...cr,
                            visible: false
                          }), Zt.is_pinned ? Wr(Zt.id) : jn(Zt.id);
                        },
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "8px 10px",
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#1e293b",
                          background: "transparent",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          textAlign: "left"
                        },
                        children: [
                          jsxRuntimeExports.jsx(Pin, {
                            size: 14,
                            style: {
                              transform: "rotate(45deg)"
                            }
                          }),
                          " ",
                          cr.target.is_pinned ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C"
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          qr(cr.target.message), xr({
                            ...cr,
                            visible: false
                          });
                        },
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "8px 10px",
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#1e293b",
                          background: "transparent",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          textAlign: "left"
                        },
                        children: [
                          jsxRuntimeExports.jsx(Check, {
                            size: 14
                          }),
                          " \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          ta(true), Qn([
                            cr.target.id
                          ]), xr({
                            ...cr,
                            visible: false
                          });
                        },
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "8px 10px",
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#1e293b",
                          background: "transparent",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          textAlign: "left"
                        },
                        children: [
                          jsxRuntimeExports.jsx(SquareCheckBig, {
                            size: 14
                          }),
                          " \u0412\u044B\u0431\u0440\u0430\u0442\u044C"
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          ta(true), Qn([
                            cr.target.id
                          ]), tr(), la(true), xr({
                            ...cr,
                            visible: false
                          });
                        },
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "8px 10px",
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#3b82f6",
                          background: "transparent",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          textAlign: "left"
                        },
                        children: [
                          jsxRuntimeExports.jsx(CornerUpRight, {
                            size: 14
                          }),
                          " \u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C"
                        ]
                      }),
                      (!cr.target.is_operator && cr.target.user_id === Ln || he === "group" && (j == null ? void 0 : j.is_announcement) && rs) && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          jsxRuntimeExports.jsxs("button", {
                            onClick: () => {
                              mn(cr.target), ve(cr.target.message || ""), yr(null), xr({
                                ...cr,
                                visible: false
                              });
                            },
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 10px",
                              fontSize: "13px",
                              fontWeight: 500,
                              color: "#1e293b",
                              background: "transparent",
                              border: "none",
                              borderRadius: "8px",
                              cursor: "pointer",
                              textAlign: "left"
                            },
                            children: [
                              jsxRuntimeExports.jsx(PenLine, {
                                size: 14
                              }),
                              " \u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                            ]
                          }),
                          jsxRuntimeExports.jsxs("button", {
                            onClick: () => {
                              Ze(cr.target.id), xr({
                                ...cr,
                                visible: false
                              });
                            },
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 10px",
                              fontSize: "13px",
                              fontWeight: 500,
                              color: "#ef4444",
                              background: "transparent",
                              border: "none",
                              borderRadius: "8px",
                              cursor: "pointer",
                              textAlign: "left"
                            },
                            children: [
                              jsxRuntimeExports.jsx(Trash2, {
                                size: 14
                              }),
                              " \u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  cr.type === "chatArea" && jsxRuntimeExports.jsxs("button", {
                    onClick: () => {
                      ta(true), xr({
                        ...cr,
                        visible: false
                      });
                    },
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 10px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#1e293b",
                      background: "transparent",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      textAlign: "left"
                    },
                    children: [
                      jsxRuntimeExports.jsx(SquareCheckBig, {
                        size: 14
                      }),
                      " \u0412\u044B\u0431\u0440\u0430\u0442\u044C"
                    ]
                  })
                ]
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx("style", {
          children: `
        .feedback-chat-container {
          display: flex;
          height: calc(100vh - 64px);
          background: var(--bg-color);
          padding: 24px;
          gap: 20px;
        }
        
        .feedback-sidebar {
          width: 320px;
          background: var(--bg-surface, var(--bg-sidebar));
          border: 1px solid var(--border-color);
          border-radius: 18px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.06);
          overflow: hidden;
          height: 100%;
          flex-shrink: 0;
        }
        
        .sidebar-header {
          padding: 16px 20px 0 20px;
        }
        
        .sidebar-header h2 {
          font-size: 18px;
          font-weight: 700;
          margin: 0 0 12px 0;
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-color);
        }
        
        .search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          margin-bottom: 12px;
        }
        
        .search-wrapper svg {
          position: absolute;
          left: 12px;
          color: var(--text-secondary);
        }
        
        .search-wrapper input {
          width: 100%;
          padding: 8px 12px 8px 36px;
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          color: var(--text-color);
          font-size: 13.5px;
          outline: none;
          font-family: inherit;
        }
        
        .search-wrapper input:focus {
          border-color: var(--primary-color, #eb2525);
        }
        
        .tabs-container {
          display: flex;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 8px;
        }
        
        .tab-btn {
          flex: 1;
          background: none;
          border: none;
          padding: 8px 4px;
          font-size: 13px;
          color: var(--text-secondary);
          cursor: pointer;
          border-bottom: 2px solid transparent;
          font-weight: 500;
        }
        
        .tab-btn.active {
          color: var(--primary-color, #eb2525);
          border-bottom-color: var(--primary-color, #eb2525);
          font-weight: 600;
        }
        
        .threads-list {
          flex: 1;
          overflow-y: auto;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .thread-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
          border: 1px solid transparent;
        }
        
        .thread-item:hover {
          background: var(--bg-secondary, rgba(0,0,0,0.03));
        }
        
        .thread-item.active {
          background: rgba(235, 37, 37, 0.08);
          border-color: rgba(235, 37, 37, 0.15);
        }
        
        .thread-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(235, 37, 37, 0.1);
          color: var(--primary-color, #eb2525);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 13px;
          flex-shrink: 0;
        }
        
        .thread-info {
          flex: 1;
          min-width: 0;
        }
        
        .thread-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }
        
        .thread-name {
          font-weight: 600;
          font-size: 13.5px;
          color: var(--text-color);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .thread-time {
          font-size: 10px;
          color: var(--text-secondary);
        }
        
        .thread-msg {
          font-size: 11.5px;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .thread-empty-state {
          margin: 12px;
          padding: 18px 14px;
          border: 1px dashed var(--border-color);
          border-radius: 14px;
          color: var(--text-secondary);
          text-align: center;
          font-size: 13px;
        }

        .thread-empty-state p {
          margin: 0 0 10px;
        }

        .thread-empty-state button,
        .new-direct-chat-btn {
          border: none;
          border-radius: 999px;
          background: #eb2525;
          color: #fff;
          padding: 8px 14px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }
        
        .unread-badge {
          background: #ef4444;
          color: white;
          font-size: 10px;
          font-weight: 700;
          border-radius: 10px;
          padding: 2px 6px;
          min-width: 18px;
          text-align: center;
        }
        
        .new-chat-trigger-container {
          padding: 12px 16px;
          border-top: 1px solid var(--border-color);
          background: var(--bg-sidebar);
        }
        
        .new-chat-trigger-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: var(--primary-color, #eb2525);
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        
        .new-chat-trigger-btn:hover {
          opacity: 0.9;
        }

        .feedback-chat {
          position: relative;
          flex: 1;
          height: 100%;
          background: var(--bg-surface, var(--bg-sidebar));
          border: 1px solid var(--border-color);
          border-radius: 18px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.06);
          overflow: hidden;
        }
        .chat-header {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--bg-sidebar);
          z-index: 10;
        }
        .chat-header h2 {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          color: var(--text-color);
        }
        .chat-messages {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: var(--bg-color);
        }
        @keyframes messageAppear {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .message-bubble {
          min-width: 80px;
          max-width: 75%;
          padding: 12px 16px;
          border-radius: 16px;
          font-size: 14.5px;
          line-height: 1.4;
          position: relative;
          word-break: break-word;
          transition: background 0.5s, border-color 0.5s;
        }
        .message-outgoing {
          align-self: flex-end;
          background: #eb2525 !important;
          color: #ffffff !important;
          border-bottom-right-radius: 4px;
        }
        .message-incoming {
          align-self: flex-start;
          background: var(--bg-surface, #ffffff) !important;
          color: var(--text-color, #1e293b) !important;
          border: 1px solid var(--border-color, #e2e8f0) !important;
          border-bottom-left-radius: 4px;
        }
        .message-attachment img {
          max-width: 100%;
          border-radius: 8px;
          margin-top: 8px;
        }
        .message-time {
          font-size: 10px;
          opacity: 0.7;
          margin-top: 4px;
          text-align: right;
        }
        .chat-input-area {
          padding: 8px 16px 16px 16px;
          background: transparent;
          position: relative;
        }
        .chat-form {
          display: flex;
          gap: 8px;
          align-items: flex-end;
          background: var(--bg-sidebar, #ffffff);
          border: 1px solid var(--border-color, rgba(0,0,0,0.08));
          border-radius: 26px;
          padding: 6px 10px 6px 14px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.08);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .chat-form:focus-within {
          border-color: var(--primary-color, #eb2525);
          box-shadow: 0 4px 20px rgba(235,37,37,0.12);
        }
        .chat-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 6px 0;
          color: var(--text-color);
          font-size: 15px;
          outline: none;
          font-family: inherit;
          resize: none;
          max-height: 120px;
          line-height: 1.4;
          overflowY: auto;
        }
        .chat-input:focus {
          border: none;
          outline: none;
        }
        .icon-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s;
          height: 34px;
          width: 34px;
          flex-shrink: 0;
          margin-bottom: 2px;
        }
        .icon-btn:hover {
          color: var(--primary-color);
        }
        .chat-submit-btn {
          background: #eb2525;
          color: white;
          border: none;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          flex-shrink: 0;
          margin-bottom: 2px;
        }
        .chat-submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .error-banner {
          background: rgba(235,37,37,0.1);
          color: #eb2525;
          padding: 12px;
          margin: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
        }
        .emoji-picker-container {
          position: absolute;
          bottom: 70px;
          left: 16px;
          z-index: 100;
        }
        .file-preview {
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        @keyframes pulse {
          0% { opacity: 0.4; }
          50% { opacity: 1; }
          100% { opacity: 0.4; }
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "feedback-sidebar",
          style: {
            display: pe && window.innerWidth <= 768 ? "none" : "flex"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "sidebar-header",
              children: [
                jsxRuntimeExports.jsxs("h2", {
                  children: [
                    jsxRuntimeExports.jsx(MessageSquare, {
                      size: 20
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "search-wrapper",
                  children: [
                    jsxRuntimeExports.jsx(Search$1, {
                      size: 16
                    }),
                    jsxRuntimeExports.jsx("input", {
                      type: "text",
                      placeholder: "\u041F\u043E\u0438\u0441\u043A...",
                      value: D,
                      onChange: (Zt) => T(Zt.target.value)
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "tabs-container",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${_ === "support" ? "active" : ""}`,
                      onClick: () => {
                        R("support"), Ae("support");
                      },
                      children: "\u041E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${_ === "direct" ? "active" : ""}`,
                      onClick: () => {
                        R("direct");
                        const Zt = va[0];
                        Zt ? ur(Zt) : (Ae("direct"), St(0), oe("\u041B\u0438\u0447\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"), m([]));
                      },
                      children: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${_ === "groups" ? "active" : ""}`,
                      onClick: () => {
                        R("groups"), j && Ae("group");
                      },
                      children: "\u0413\u0440\u0443\u043F\u043F\u044B"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "threads-list",
              children: _ === "support" ? jsxRuntimeExports.jsxs("div", {
                className: `thread-item ${he === "support" ? "active" : ""}`,
                onClick: () => {
                  Ae("support"), oe("\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438"), w(null), ue(true);
                },
                children: [
                  jsxRuntimeExports.jsx("div", {
                    className: "thread-avatar",
                    children: jsxRuntimeExports.jsx(Shield, {
                      size: 18
                    })
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "thread-info",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "thread-meta",
                        children: jsxRuntimeExports.jsx("span", {
                          className: "thread-name",
                          children: "\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438"
                        })
                      }),
                      jsxRuntimeExports.jsx("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        },
                        children: jsxRuntimeExports.jsx("span", {
                          className: "thread-msg",
                          children: "\u0427\u0430\u0442 \u0441 \u0442\u0435\u0445. \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u043E\u0439"
                        })
                      })
                    ]
                  })
                ]
              }) : _ === "direct" ? ee ? jsxRuntimeExports.jsx("div", {
                className: "thread-empty-state",
                children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439..."
              }) : va.length === 0 ? jsxRuntimeExports.jsxs("div", {
                className: "thread-empty-state",
                children: [
                  jsxRuntimeExports.jsx("p", {
                    children: "\u041B\u0438\u0447\u043D\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: () => {
                      Be(), Y(true);
                    },
                    children: "\u041D\u0430\u0447\u0430\u0442\u044C \u0447\u0430\u0442"
                  })
                ]
              }) : va.map((Zt) => {
                const ut = Zt.user_id || Zt.id, br = he === "direct" && Number(jt) === Number(ut), an = (Zt.username || "\u041B\u0421").slice(0, 2).toUpperCase();
                return jsxRuntimeExports.jsxs("div", {
                  className: `thread-item ${br ? "active" : ""}`,
                  onClick: () => ur(Zt),
                  children: [
                    jsxRuntimeExports.jsx("div", {
                      className: "thread-avatar",
                      style: {
                        background: "#f1f5f9",
                        color: "#475569"
                      },
                      children: an
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "thread-info",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "thread-meta",
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "thread-name",
                              children: jsxRuntimeExports.jsx(UserProfileLink, {
                                userId: Zt.user_id,
                                username: Zt.username,
                                displayName: Zt.username || Zt.name || "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A"
                              })
                            }),
                            Zt.last_message_at && jsxRuntimeExports.jsx("span", {
                              className: "thread-time",
                              children: Jt(Zt.last_message_at)
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "thread-msg",
                              dangerouslySetInnerHTML: {
                                __html: formatMessageText$1(getLiveWorkflowMessagePreview(Zt.message, Zt.attachment_url ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435" : "\u0414\u0438\u0430\u043B\u043E\u0433 \u043D\u0430\u0447\u0430\u0442"))
                              }
                            }),
                            Zt.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                              className: "unread-badge",
                              children: Zt.unread_count
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }, `direct-${ut}`);
              }) : h.filter((Zt) => Zt.name.toLowerCase().includes(D.toLowerCase())).map((Zt) => {
                const ut = he === "group" && (j == null ? void 0 : j.id) === Zt.id, br = Zt.name.charAt(0);
                return jsxRuntimeExports.jsxs("div", {
                  className: `thread-item ${ut ? "active" : ""}`,
                  onClick: () => {
                    Ae("group"), w(Zt), yr(null), mn(null), ca(false), La(""), ue(true);
                  },
                  children: [
                    Zt.avatar_url ? jsxRuntimeExports.jsx("img", {
                      src: `${API_URL$b}${Zt.avatar_url}`,
                      alt: Zt.name,
                      className: "thread-avatar",
                      style: {
                        objectFit: "cover"
                      }
                    }) : jsxRuntimeExports.jsx("div", {
                      className: "thread-avatar",
                      style: {
                        backgroundColor: [
                          "#ef4444",
                          "#3b82f6",
                          "#10b981",
                          "#f59e0b",
                          "#8b5cf6",
                          "#ec4899",
                          "#14b8a6"
                        ][Zt.id % 7],
                        color: "white"
                      },
                      children: br
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "thread-info",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "thread-meta",
                          children: [
                            jsxRuntimeExports.jsxs("span", {
                              className: "thread-name",
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "4px"
                              },
                              children: [
                                Zt.name,
                                Zt.is_announcement && jsxRuntimeExports.jsx("span", {
                                  className: "announcement-badge",
                                  style: {
                                    fontSize: "9px",
                                    background: "#ef4444",
                                    color: "white",
                                    padding: "1px 4px",
                                    borderRadius: "4px"
                                  },
                                  children: "\u{1F4E2} \u041A\u0430\u043D\u0430\u043B"
                                })
                              ]
                            }),
                            Zt.last_message_at && jsxRuntimeExports.jsx("span", {
                              className: "thread-time",
                              children: Jt(Zt.last_message_at)
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "thread-msg",
                              dangerouslySetInnerHTML: {
                                __html: formatMessageText$1(getLiveWorkflowMessagePreview(Zt.last_message, "\u041D\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439"))
                              }
                            }),
                            Zt.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                              className: "unread-badge",
                              children: Zt.unread_count
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }, `group-${Zt.id}`);
              })
            }),
            _ === "direct" && jsxRuntimeExports.jsx("div", {
              className: "new-chat-trigger-container",
              children: jsxRuntimeExports.jsxs("button", {
                className: "new-chat-trigger-btn",
                onClick: () => {
                  Be(), Y(true);
                },
                children: [
                  jsxRuntimeExports.jsx(CirclePlus, {
                    size: 18
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u041D\u043E\u0432\u044B\u0439 \u043B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442"
                  })
                ]
              })
            }),
            _ === "groups" && jsxRuntimeExports.jsx("div", {
              className: "new-chat-trigger-container",
              children: jsxRuntimeExports.jsxs("button", {
                className: "new-chat-trigger-btn",
                onClick: () => se(true),
                children: [
                  jsxRuntimeExports.jsx(CirclePlus, {
                    size: 18
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443"
                  })
                ]
              })
            })
          ]
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "feedback-chat",
          style: {
            display: pe || window.innerWidth > 768 ? "flex" : "none"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "chat-header",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  },
                  children: [
                    window.innerWidth <= 768 && jsxRuntimeExports.jsx("button", {
                      onClick: () => ue(false),
                      style: {
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "var(--text-color)",
                        marginRight: "4px"
                      },
                      children: jsxRuntimeExports.jsx(ArrowLeft, {
                        size: 20
                      })
                    }),
                    he === "group" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        (j == null ? void 0 : j.avatar_url) ? jsxRuntimeExports.jsx("img", {
                          src: `${API_URL$b}${j.avatar_url}`,
                          alt: j.name,
                          style: {
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            objectFit: "cover"
                          }
                        }) : jsxRuntimeExports.jsx("div", {
                          className: "thread-avatar",
                          style: {
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            fontSize: "13px",
                            backgroundColor: [
                              "#ef4444",
                              "#3b82f6",
                              "#10b981",
                              "#f59e0b",
                              "#8b5cf6",
                              "#ec4899",
                              "#14b8a6"
                            ][(j == null ? void 0 : j.id) % 7]
                          },
                          children: (_a = j == null ? void 0 : j.name) == null ? void 0 : _a.charAt(0)
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          style: {
                            display: "flex",
                            flexDirection: "column"
                          },
                          children: [
                            jsxRuntimeExports.jsxs("h2", {
                              style: {
                                margin: 0,
                                fontSize: "16px",
                                fontWeight: 700,
                                color: "var(--text-color)",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px"
                              },
                              children: [
                                j == null ? void 0 : j.name,
                                (j == null ? void 0 : j.is_announcement) && jsxRuntimeExports.jsx("span", {
                                  className: "announcement-badge",
                                  style: {
                                    fontSize: "9px",
                                    background: "#ef4444",
                                    color: "white",
                                    padding: "1px 4px",
                                    borderRadius: "4px"
                                  },
                                  children: "\u{1F4E2} \u041A\u0430\u043D\u0430\u043B"
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "11px",
                                color: "var(--text-secondary)"
                              },
                              children: (j == null ? void 0 : j.is_announcement) ? "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439" : `${(S == null ? void 0 : S.member_count) || 1} \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432`
                            })
                          ]
                        })
                      ]
                    }) : jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: "1px"
                      },
                      children: [
                        jsxRuntimeExports.jsx("h2", {
                          style: {
                            margin: 0
                          },
                          children: he === "direct" ? ce : "\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438"
                        }),
                        (() => {
                          const Zt = Me(_r);
                          return Zt.label ? jsxRuntimeExports.jsxs("span", {
                            style: {
                              fontSize: "11px",
                              color: Zt.color,
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              lineHeight: 1
                            },
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                style: {
                                  width: "7px",
                                  height: "7px",
                                  borderRadius: "50%",
                                  background: Zt.color,
                                  display: "inline-block",
                                  flexShrink: 0
                                }
                              }),
                              Zt.label
                            ]
                          }) : null;
                        })()
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "12px"
                  },
                  children: [
                    he === "group" && jsxRuntimeExports.jsxs("button", {
                      onClick: () => de(true),
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        background: "rgba(0,0,0,0.05)",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "14px",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--text-color)"
                      },
                      children: [
                        jsxRuntimeExports.jsx(Users, {
                          size: 14
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438"
                        })
                      ]
                    }),
                    he === "group" && (j == null ? void 0 : j.is_announcement) && jsxRuntimeExports.jsxs("button", {
                      onClick: Rt,
                      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u043D\u0430\u043B \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        background: "rgba(239, 68, 68, 0.1)",
                        border: "1px solid rgba(239, 68, 68, 0.16)",
                        padding: "6px 12px",
                        borderRadius: "14px",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#ef4444"
                      },
                      children: [
                        jsxRuntimeExports.jsx(Trash2, {
                          size: 14
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u043D\u0430\u043B"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      onClick: () => ca(!ra),
                      style: {
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: ra ? "#eb2525" : "var(--text-secondary)"
                      },
                      children: jsxRuntimeExports.jsx(Search$1, {
                        size: 18
                      })
                    }),
                    he !== "group" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsx("button", {
                          onClick: () => Lr(jt),
                          style: {
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "var(--text-secondary)"
                          },
                          children: ga.includes(jt) ? jsxRuntimeExports.jsx(BellOff, {
                            size: 18,
                            style: {
                              color: "#f59e0b"
                            }
                          }) : jsxRuntimeExports.jsx(Bell, {
                            size: 18
                          })
                        }),
                        jsxRuntimeExports.jsx("button", {
                          onClick: () => un(jt),
                          style: {
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "var(--text-secondary)"
                          },
                          children: jsxRuntimeExports.jsx(Pin, {
                            size: 18,
                            style: {
                              transform: Sn.includes(jt) ? "rotate(45deg)" : "none",
                              color: Sn.includes(jt) ? "#3b82f6" : "inherit"
                            }
                          })
                        }),
                        jsxRuntimeExports.jsx("button", {
                          onClick: Ye,
                          title: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439",
                          style: {
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "var(--text-secondary)"
                          },
                          children: jsxRuntimeExports.jsx(Trash2, {
                            size: 18
                          })
                        })
                      ]
                    })
                  ]
                })
              ]
            }),
            xe && jsxRuntimeExports.jsxs("div", {
              className: "error-banner",
              children: [
                jsxRuntimeExports.jsx(CircleAlert, {
                  size: 18
                }),
                jsxRuntimeExports.jsx("span", {
                  children: xe
                })
              ]
            }),
            ra && jsxRuntimeExports.jsx("div", {
              style: {
                padding: "8px 16px",
                borderBottom: "1px solid var(--border-color)",
                background: "var(--bg-sidebar)"
              },
              children: jsxRuntimeExports.jsx("input", {
                type: "text",
                placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C...",
                value: da,
                onChange: (Zt) => La(Zt.target.value),
                style: {
                  width: "100%",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  border: "1px solid var(--border-color)",
                  fontSize: "13px",
                  background: "var(--bg-color)",
                  color: "var(--text-color)",
                  outline: "none"
                }
              })
            }),
            Ta && jsxRuntimeExports.jsxs(motion.div, {
              className: "main-chat-date-filter mini-chat-date-filter",
              initial: {
                opacity: 0,
                y: -8
              },
              animate: {
                opacity: 1,
                y: 0
              },
              exit: {
                opacity: 0,
                y: -8
              },
              children: [
                jsxRuntimeExports.jsx("button", {
                  type: "button",
                  className: "chat-date-filter__calendar-btn",
                  onClick: (Zt) => {
                    Zt.stopPropagation(), as((ut) => !ut);
                  },
                  title: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C",
                  children: jsxRuntimeExports.jsx(CalendarDays, {
                    size: 14
                  })
                }),
                jsxRuntimeExports.jsxs("span", {
                  children: [
                    "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0437\u0430 ",
                    formatChatDayLabel(`${Ta}T12:00:00`)
                  ]
                }),
                jsxRuntimeExports.jsx("button", {
                  type: "button",
                  onClick: (Zt) => {
                    Zt.stopPropagation(), Xa(null), as(false);
                  },
                  title: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440",
                  children: jsxRuntimeExports.jsx(X$1, {
                    size: 13
                  })
                }),
                jsxRuntimeExports.jsx(ChatDatePicker, {
                  isOpen: Wa,
                  availableDayKeys: na,
                  selectedDay: Ta,
                  onSelect: Wn,
                  onClose: () => as(false)
                })
              ]
            }),
            !Ta && Wa && jsxRuntimeExports.jsx("div", {
              className: "chat-date-filter-standalone",
              children: jsxRuntimeExports.jsx(ChatDatePicker, {
                isOpen: Wa,
                availableDayKeys: na,
                selectedDay: Ta,
                onSelect: Wn,
                onClose: () => as(false)
              })
            }),
            Rr.length > 0 && jr && jsxRuntimeExports.jsxs("div", {
              style: {
                background: f === "dark" ? "#3E2C1A" : "#FFF8E1",
                borderBottom: "1px solid var(--border-color)",
                padding: "8px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                zIndex: 9,
                position: "relative",
                fontFamily: EMOJI_FONT_STACK$1
              },
              children: [
                jsxRuntimeExports.jsxs("div", {
                  onClick: () => {
                    const Zt = Rr[Cn];
                    Zt && Mn(Zt.id);
                  },
                  style: {
                    flex: 1,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    overflow: "hidden"
                  },
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#FFA726"
                      },
                      children: [
                        jsxRuntimeExports.jsxs("span", {
                          style: {
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px"
                          },
                          children: [
                            jsxRuntimeExports.jsx(Pin, {
                              size: 12,
                              style: {
                                transform: "rotate(45deg)"
                              }
                            }),
                            "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D\u043D\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 (",
                            Rr.length,
                            ")"
                          ]
                        }),
                        jsxRuntimeExports.jsx("span", {
                          onClick: (Zt) => {
                            Zt.stopPropagation(), sr(true);
                          },
                          style: {
                            color: "#eb2525",
                            cursor: "pointer",
                            textDecoration: "underline",
                            marginLeft: "8px",
                            fontWeight: 600
                          },
                          children: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435"
                        })
                      ]
                    }),
                    (() => {
                      const Zt = Rr[Cn];
                      if (!Zt) return null;
                      const ut = getLiveWorkflowMessagePreview(Zt.message, Zt.attachment_url ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435" : ""), br = ut.length > 60 ? ut.substring(0, 60) + "..." : ut;
                      return jsxRuntimeExports.jsxs("div", {
                        style: {
                          fontSize: "12px",
                          color: f === "dark" ? "#e2e8f0" : "#1e293b",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis"
                        },
                        children: [
                          jsxRuntimeExports.jsxs("strong", {
                            children: [
                              Zt.username || (Zt.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C"),
                              ":"
                            ]
                          }),
                          " ",
                          br
                        ]
                      });
                    })()
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flexShrink: 0
                  },
                  children: [
                    jsxRuntimeExports.jsxs("span", {
                      style: {
                        fontSize: "11px",
                        color: "var(--text-secondary)",
                        fontWeight: 550
                      },
                      children: [
                        Cn + 1,
                        "/",
                        Rr.length
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      },
                      children: [
                        jsxRuntimeExports.jsx("button", {
                          onClick: () => {
                            Rn((Zt) => (Zt - 1 + Rr.length) % Rr.length);
                          },
                          style: {
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "var(--text-secondary)",
                            padding: "2px 6px",
                            fontSize: "14px",
                            fontWeight: "bold",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          },
                          onMouseEnter: (Zt) => Zt.currentTarget.style.color = "#eb2525",
                          onMouseLeave: (Zt) => Zt.currentTarget.style.color = "var(--text-secondary)",
                          children: "\u276E"
                        }),
                        jsxRuntimeExports.jsx("button", {
                          onClick: () => {
                            Rn((Zt) => (Zt + 1) % Rr.length);
                          },
                          style: {
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "var(--text-secondary)",
                            padding: "2px 6px",
                            fontSize: "14px",
                            fontWeight: "bold",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          },
                          onMouseEnter: (Zt) => Zt.currentTarget.style.color = "#eb2525",
                          onMouseLeave: (Zt) => Zt.currentTarget.style.color = "var(--text-secondary)",
                          children: "\u276F"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      onClick: () => dr(false),
                      style: {
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "var(--text-secondary)",
                        padding: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      onMouseEnter: (Zt) => Zt.currentTarget.style.color = "#ef4444",
                      onMouseLeave: (Zt) => Zt.currentTarget.style.color = "var(--text-secondary)",
                      children: jsxRuntimeExports.jsx(X$1, {
                        size: 14
                      })
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: `chat-messages chat-background-animated ${ri ? "is-user-scrolling" : ""}`,
              ref: qs,
              onScroll: Ce,
              onContextMenu: (Zt) => {
                (Zt.target === Zt.currentTarget || Zt.target.closest("[data-msg-bubble]") === null) && (Zt.preventDefault(), Zt.stopPropagation(), Vr(Zt, null, "chatArea"));
              },
              children: [
                Ee ? jsxRuntimeExports.jsx(LoadingSkeleton$1, {}) : Un.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    color: "var(--text-secondary)",
                    marginTop: "40px"
                  },
                  children: "\u041D\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439."
                }) : jsxRuntimeExports.jsx(AnimatePresence, {
                  initial: false,
                  children: (() => {
                    const Zt = [];
                    let ut = null, br = null;
                    const an = () => {
                      ut && (Zt.push(ut), ut = null);
                    };
                    return Un.forEach((hn) => {
                      const sn = getMessageDayKey(hn.created_at);
                      sn && sn !== br && (an(), br = sn, Zt.push({
                        type: "date",
                        id: `date-${sn}`,
                        dayKey: sn,
                        label: formatChatDayLabel(hn.created_at)
                      }));
                      const Hn = hn.attachment_url && hn.attachment_url.match(/\.(jpeg|jpg|gif|png)$/i), Ea = !!hn.message;
                      if (Hn && !Ea && !hn.reply_to_id && !hn.is_system) if (!ut) ut = {
                        type: "album",
                        id: `album-${hn.id}`,
                        user_id: hn.user_id,
                        is_operator: hn.is_operator,
                        created_at: hn.created_at,
                        messages: [
                          hn
                        ]
                      };
                      else {
                        const aa = new Date(hn.created_at) - new Date(ut.messages[ut.messages.length - 1].created_at);
                        hn.user_id === ut.user_id && hn.is_operator === ut.is_operator && aa < 6e4 ? ut.messages.push(hn) : (Zt.push(ut), ut = {
                          type: "album",
                          id: `album-${hn.id}`,
                          user_id: hn.user_id,
                          is_operator: hn.is_operator,
                          created_at: hn.created_at,
                          messages: [
                            hn
                          ]
                        });
                      }
                      else an(), Zt.push({
                        type: "single",
                        ...hn
                      });
                    }), an(), Zt.map((hn) => {
                      var _a2, _b;
                      if (hn.type === "date") {
                        const Tn = Ta === hn.dayKey;
                        return jsxRuntimeExports.jsxs(motion.button, {
                          type: "button",
                          className: `main-chat-date-divider ${Tn ? "active" : ""}`,
                          onClick: (zn) => {
                            zn.preventDefault(), zn.stopPropagation(), as((ha) => !ha);
                          },
                          initial: {
                            opacity: 0,
                            y: 8,
                            scale: 0.96
                          },
                          animate: {
                            opacity: 1,
                            y: 0,
                            scale: 1
                          },
                          exit: {
                            opacity: 0,
                            y: -6,
                            scale: 0.96
                          },
                          transition: {
                            duration: 0.2
                          },
                          children: [
                            jsxRuntimeExports.jsx(CalendarDays, {
                              size: 13
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: hn.label
                            })
                          ]
                        }, hn.id);
                      }
                      if (hn.type === "album") {
                        const Tn = hn.user_id === Ln && !hn.is_operator;
                        return jsxRuntimeExports.jsx(motion.div, {
                          layout: true,
                          initial: {
                            opacity: 0,
                            y: 20,
                            scale: 0.9
                          },
                          animate: {
                            opacity: 1,
                            y: 0,
                            scale: 1
                          },
                          exit: {
                            opacity: 0,
                            scale: 0.9,
                            height: 0,
                            overflow: "hidden",
                            margin: 0,
                            padding: 0
                          },
                          transition: {
                            type: "spring",
                            stiffness: 400,
                            damping: 28
                          },
                          style: {
                            alignSelf: Tn ? "flex-end" : "flex-start",
                            maxWidth: "80%",
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "4px",
                            justifyContent: Tn ? "flex-end" : "flex-start",
                            marginBottom: "8px"
                          },
                          children: hn.messages.map((zn) => {
                            const ha = Gn.includes(zn.id), qn = getReactionGroups$1(zn.reactions, Ln);
                            return jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: Tn ? "flex-end" : "flex-start"
                              },
                              children: [
                                jsxRuntimeExports.jsxs("div", {
                                  id: `msg-bubble-${zn.id}`,
                                  "data-msg-bubble": "true",
                                  onContextMenu: (xa) => Vr(xa, zn, "message"),
                                  style: {
                                    position: "relative"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsx("img", {
                                      src: `${API_URL$b}${zn.attachment_url}`,
                                      style: {
                                        width: hn.messages.length > 1 ? "140px" : "200px",
                                        height: hn.messages.length > 1 ? "140px" : "auto",
                                        objectFit: "cover",
                                        borderRadius: "12px",
                                        cursor: "pointer",
                                        border: ha ? "2px solid #3b82f6" : Tn ? "none" : "1px solid var(--border-color, #e2e8f0)",
                                        boxShadow: "0 2px 5px rgba(0,0,0,0.04)",
                                        display: "block"
                                      },
                                      alt: "img",
                                      onClick: () => {
                                        bn ? Zr(zn.id) : pr(`${API_URL$b}${zn.attachment_url}`);
                                      }
                                    }),
                                    bn && jsxRuntimeExports.jsx("div", {
                                      onClick: () => Zr(zn.id),
                                      style: {
                                        position: "absolute",
                                        top: "6px",
                                        left: "6px",
                                        zIndex: 10,
                                        cursor: "pointer"
                                      },
                                      children: ha ? jsxRuntimeExports.jsx(CircleCheck, {
                                        size: 18,
                                        style: {
                                          color: "#3b82f6",
                                          fill: "#3b82f6",
                                          stroke: "white"
                                        }
                                      }) : jsxRuntimeExports.jsx("div", {
                                        style: {
                                          width: "18px",
                                          height: "18px",
                                          borderRadius: "50%",
                                          border: "2px solid rgba(255,255,255,0.8)",
                                          background: "rgba(0,0,0,0.2)"
                                        }
                                      })
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      style: {
                                        position: "absolute",
                                        bottom: "6px",
                                        right: "6px",
                                        background: "rgba(0,0,0,0.4)",
                                        borderRadius: "12px",
                                        padding: "2px 6px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "4px"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsx("span", {
                                          style: {
                                            fontSize: "9px",
                                            color: "white"
                                          },
                                          children: Jt(zn.created_at)
                                        }),
                                        Tn && jsxRuntimeExports.jsx("span", {
                                          children: zn.is_read ? jsxRuntimeExports.jsx(CheckCheck, {
                                            size: 10,
                                            color: "white"
                                          }) : jsxRuntimeExports.jsx(Check, {
                                            size: 10,
                                            color: "white"
                                          })
                                        })
                                      ]
                                    })
                                  ]
                                }),
                                qn.length > 0 && jsxRuntimeExports.jsx("div", {
                                  style: {
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "4px",
                                    marginTop: "4px",
                                    justifyContent: Tn ? "flex-end" : "flex-start"
                                  },
                                  children: qn.map(({ emoji: xa, count: Ut, hasMyReaction: Br }) => jsxRuntimeExports.jsxs("button", {
                                    onClick: (gn) => {
                                      gn.stopPropagation(), Ge(zn.id, xa);
                                    },
                                    style: {
                                      background: Tn ? Br ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.12)" : Br ? "rgba(235,37,37,0.08)" : "rgba(0,0,0,0.04)",
                                      border: Br ? Tn ? "1px solid rgba(255,255,255,0.4)" : "1px solid rgba(235,37,37,0.3)" : "1px solid transparent",
                                      borderRadius: "999px",
                                      padding: "2px 7px",
                                      fontSize: "11px",
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "3px",
                                      cursor: "pointer",
                                      color: Tn ? "#ffffff" : Br ? "#eb2525" : "inherit",
                                      fontWeight: 600
                                    },
                                    children: [
                                      jsxRuntimeExports.jsx("img", {
                                        src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(xa).map((gn) => gn.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                                        alt: xa,
                                        style: {
                                          width: "14px",
                                          height: "14px",
                                          verticalAlign: "middle"
                                        },
                                        onError: (gn) => {
                                          gn.currentTarget.style.display = "none", gn.currentTarget.outerHTML = xa;
                                        }
                                      }),
                                      Ut > 1 && jsxRuntimeExports.jsx("span", {
                                        children: Ut
                                      })
                                    ]
                                  }, xa))
                                })
                              ]
                            }, zn.id);
                          })
                        }, hn.id);
                      }
                      const sn = hn;
                      if (sn.is_system) return jsxRuntimeExports.jsx("div", {
                        style: {
                          display: "flex",
                          justifyContent: "center",
                          margin: "8px 0",
                          width: "100%"
                        },
                        children: jsxRuntimeExports.jsxs("div", {
                          style: {
                            background: f === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
                            color: f === "dark" ? "#cbd5e1" : "#64748b",
                            padding: "6px 14px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.02)"
                          },
                          children: [
                            jsxRuntimeExports.jsxs("span", {
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px"
                              },
                              children: [
                                sn.system_type === "pin" ? jsxRuntimeExports.jsx(Pin, {
                                  size: 12,
                                  style: {
                                    transform: "rotate(45deg)"
                                  }
                                }) : jsxRuntimeExports.jsx(Pin, {
                                  size: 12,
                                  style: {
                                    opacity: 0.5
                                  }
                                }),
                                jsxRuntimeExports.jsxs("span", {
                                  children: [
                                    jsxRuntimeExports.jsx("strong", {
                                      children: jsxRuntimeExports.jsx(UserProfileLink, {
                                        userId: sn.sender_id || sn.user_id,
                                        username: sn.username,
                                        displayName: sn.username
                                      })
                                    }),
                                    " ",
                                    sn.message
                                  ]
                                })
                              ]
                            }),
                            sn.system_type === "pin" && sn.target_msg_id && jsxRuntimeExports.jsx("button", {
                              onClick: () => Mn(sn.target_msg_id),
                              style: {
                                background: "transparent",
                                border: "none",
                                color: "#eb2525",
                                cursor: "pointer",
                                fontSize: "12px",
                                fontWeight: 600,
                                padding: "0 4px",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "2px"
                              },
                              children: "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u279C"
                            })
                          ]
                        })
                      }, sn.id);
                      const Hn = parseForwardedMessage$1(sn.message), Ea = isLiveWorkflowInvitationMessage(Hn.cleanText), aa = sn.user_id === Ln && !sn.is_operator, Jr = sn.attachment_url && sn.attachment_url.match(/\.(webm|wav|ogg|mp3|m4a|caf)$/i), kn = Gn.includes(sn.id);
                      return jsxRuntimeExports.jsxs(motion.div, {
                        layout: true,
                        initial: {
                          opacity: 0,
                          y: 20,
                          scale: 0.9
                        },
                        animate: {
                          opacity: 1,
                          y: 0,
                          scale: 1
                        },
                        exit: {
                          opacity: 0,
                          scale: 0.9,
                          height: 0,
                          overflow: "hidden",
                          margin: 0,
                          padding: 0
                        },
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 28
                        },
                        onClick: bn ? () => Zr(sn.id) : void 0,
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          width: "100%",
                          background: bn && kn ? "rgba(235, 37, 37, 0.08)" : "transparent",
                          padding: bn ? "6px 12px" : "0",
                          borderRadius: bn ? "8px" : "0",
                          transition: "background 0.2s",
                          cursor: bn ? "pointer" : "default"
                        },
                        children: [
                          bn && jsxRuntimeExports.jsx("div", {
                            style: {
                              cursor: "pointer",
                              flexShrink: 0,
                              paddingRight: "4px"
                            },
                            children: kn ? jsxRuntimeExports.jsx(CircleCheck, {
                              size: 20,
                              style: {
                                color: "#eb2525",
                                fill: "#eb2525",
                                stroke: "white"
                              }
                            }) : jsxRuntimeExports.jsx("div", {
                              style: {
                                width: "20px",
                                height: "20px",
                                borderRadius: "50%",
                                border: "2px solid #cbd5e1"
                              }
                            })
                          }, "selection-checkbox"),
                          jsxRuntimeExports.jsx("div", {
                            style: {
                              flex: 1,
                              display: "flex",
                              justifyContent: aa ? "flex-end" : "flex-start",
                              minWidth: 0
                            },
                            children: jsxRuntimeExports.jsxs("div", {
                              id: `msg-bubble-${sn.id}`,
                              className: `message-bubble ${aa ? "message-outgoing" : "message-incoming"}`,
                              onContextMenu: (Tn) => Vr(Tn, sn, "message"),
                              style: {
                                cursor: bn ? "pointer" : "default",
                                paddingRight: sn.is_pinned ? "30px" : "16px"
                              },
                              children: [
                                !aa && he === "group" && jsxRuntimeExports.jsx("div", {
                                  style: {
                                    fontSize: "11px",
                                    fontWeight: "bold",
                                    color: "var(--primary-color, #eb2525)",
                                    marginBottom: "4px"
                                  },
                                  children: jsxRuntimeExports.jsx(UserProfileLink, {
                                    userId: sn.sender_id || sn.user_id,
                                    username: sn.username,
                                    displayName: sn.username
                                  })
                                }),
                                sn.is_pinned && jsxRuntimeExports.jsx("span", {
                                  title: "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E",
                                  style: {
                                    position: "absolute",
                                    top: "10px",
                                    right: "10px",
                                    fontSize: "10px",
                                    zIndex: 5
                                  },
                                  children: jsxRuntimeExports.jsx(Pin, {
                                    size: 10,
                                    style: {
                                      transform: "rotate(45deg)",
                                      color: aa ? "rgba(255, 255, 255, 0.75)" : "#94a3b8"
                                    }
                                  })
                                }),
                                Hn.isForwarded && jsxRuntimeExports.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    background: aa ? "rgba(255,255,255,0.15)" : "rgba(235,37,37,0.08)",
                                    borderLeft: aa ? "3px solid white" : "3px solid #eb2525",
                                    padding: "6px 10px",
                                    borderRadius: "6px",
                                    marginBottom: "6px",
                                    fontSize: "11px",
                                    fontWeight: 600,
                                    color: aa ? "white" : "var(--text-color, #1e293b)"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsx(CornerUpRight, {
                                      size: 12
                                    }),
                                    jsxRuntimeExports.jsxs("span", {
                                      children: [
                                        "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ",
                                        Hn.fwdName
                                      ]
                                    })
                                  ]
                                }),
                                sn.reply_to_id && jsxRuntimeExports.jsxs("div", {
                                  onClick: () => Mn(sn.reply_to_id),
                                  style: {
                                    padding: "6px 8px",
                                    background: aa ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.05)",
                                    borderLeft: aa ? "3px solid white" : "3px solid #eb2525",
                                    fontSize: "11px",
                                    borderRadius: "4px",
                                    marginBottom: "6px",
                                    cursor: "pointer",
                                    opacity: 0.95
                                  },
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      style: {
                                        fontWeight: 600
                                      },
                                      children: ((_a2 = ya.get(sn.reply_to_id)) == null ? void 0 : _a2.username) || "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
                                    }),
                                    jsxRuntimeExports.jsx("div", {
                                      style: {
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis"
                                      },
                                      dangerouslySetInnerHTML: {
                                        __html: formatMessageText$1(getLiveWorkflowMessagePreview((_b = ya.get(sn.reply_to_id)) == null ? void 0 : _b.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435"))
                                      }
                                    })
                                  ]
                                }),
                                Jr && jsxRuntimeExports.jsx(AudioPlayer$1, {
                                  src: `${API_URL$b}${sn.attachment_url}`,
                                  isOut: aa
                                }),
                                sn.attachment_url && !Jr && jsxRuntimeExports.jsx("div", {
                                  style: {
                                    marginBottom: sn.message ? "8px" : "0",
                                    marginTop: sn.reply_to_id ? "8px" : "0"
                                  },
                                  children: sn.attachment_url.match(/\.(jpeg|jpg|gif|png)$/i) ? jsxRuntimeExports.jsx("img", {
                                    src: `${API_URL$b}${sn.attachment_url}`,
                                    style: {
                                      maxWidth: "100%",
                                      borderRadius: "8px",
                                      cursor: "pointer"
                                    },
                                    alt: "img",
                                    onClick: () => {
                                      bn ? Zr(sn.id) : pr(`${API_URL$b}${sn.attachment_url}`);
                                    }
                                  }) : jsxRuntimeExports.jsxs("a", {
                                    href: `${API_URL$b}${sn.attachment_url}`,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "10px",
                                      textDecoration: "none",
                                      color: "inherit",
                                      background: aa ? "rgba(255,255,255,0.15)" : "var(--bg-color, #f1f5f9)",
                                      padding: "8px 12px",
                                      borderRadius: "10px",
                                      border: aa ? "none" : "1px solid var(--border-color, #e2e8f0)",
                                      transition: "opacity 0.2s"
                                    },
                                    onMouseEnter: (Tn) => Tn.currentTarget.style.opacity = 0.8,
                                    onMouseLeave: (Tn) => Tn.currentTarget.style.opacity = 1,
                                    children: [
                                      jsxRuntimeExports.jsx("div", {
                                        style: {
                                          width: "36px",
                                          height: "36px",
                                          flexShrink: 0,
                                          background: aa ? "rgba(255,255,255,0.2)" : "white",
                                          borderRadius: "8px",
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center"
                                        },
                                        children: jsxRuntimeExports.jsx("img", {
                                          src: filePng,
                                          alt: "file",
                                          style: {
                                            width: "24px",
                                            height: "24px",
                                            objectFit: "contain"
                                          }
                                        })
                                      }),
                                      jsxRuntimeExports.jsxs("div", {
                                        style: {
                                          overflow: "hidden",
                                          flex: 1
                                        },
                                        children: [
                                          jsxRuntimeExports.jsx("div", {
                                            style: {
                                              fontSize: "13px",
                                              fontWeight: 600,
                                              whiteSpace: "nowrap",
                                              overflow: "hidden",
                                              textOverflow: "ellipsis",
                                              color: aa ? "white" : "var(--text-color, #1e293b)"
                                            },
                                            children: sn.attachment_url.split("/").pop() || "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                                          }),
                                          jsxRuntimeExports.jsx("div", {
                                            style: {
                                              fontSize: "11px",
                                              color: aa ? "rgba(255,255,255,0.8)" : "var(--text-secondary, #64748b)",
                                              marginTop: "2px"
                                            },
                                            children: "\u0424\u0430\u0439\u043B"
                                          })
                                        ]
                                      })
                                    ]
                                  })
                                }),
                                Ea && !Jr && jsxRuntimeExports.jsx(LiveWorkflowInvitationCard, {
                                  message: Hn.cleanText
                                }),
                                Hn.cleanText && !Jr && !Ea && jsxRuntimeExports.jsx(motion.div, {
                                  initial: {
                                    scale: 0.97,
                                    opacity: 0.9
                                  },
                                  animate: {
                                    scale: 1,
                                    opacity: 1
                                  },
                                  transition: {
                                    duration: 0.15
                                  },
                                  className: "message-text",
                                  style: {
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word"
                                  },
                                  dangerouslySetInnerHTML: {
                                    __html: formatMessageText$1(Hn.cleanText)
                                  }
                                }, Hn.cleanText),
                                sn.reactions && jsxRuntimeExports.jsx("div", {
                                  style: {
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "4px",
                                    marginTop: "6px",
                                    marginBottom: "2px"
                                  },
                                  children: getReactionGroups$1(sn.reactions, Ln).map(({ emoji: Tn, count: zn, hasMyReaction: ha }) => jsxRuntimeExports.jsxs("button", {
                                    onClick: (qn) => {
                                      qn.stopPropagation(), Ge(sn.id, Tn);
                                    },
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "4px",
                                      background: aa ? ha ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.12)" : ha ? "rgba(235, 37, 37, 0.08)" : "rgba(0, 0, 0, 0.04)",
                                      border: "none",
                                      borderRadius: "999px",
                                      padding: "2px 6px",
                                      fontSize: "11px",
                                      color: aa ? "#ffffff" : ha ? "#eb2525" : "inherit",
                                      cursor: "pointer",
                                      fontWeight: 600,
                                      transition: "all 0.15s"
                                    },
                                    children: [
                                      jsxRuntimeExports.jsx("span", {
                                        style: {
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "2px"
                                        },
                                        children: jsxRuntimeExports.jsx("img", {
                                          src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(Tn).map((qn) => qn.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                                          alt: Tn,
                                          style: {
                                            width: "16px",
                                            height: "16px",
                                            verticalAlign: "middle"
                                          },
                                          onError: (qn) => {
                                            qn.currentTarget.style.display = "none", qn.currentTarget.outerHTML = Tn;
                                          }
                                        })
                                      }),
                                      zn > 1 && jsxRuntimeExports.jsx("span", {
                                        children: zn
                                      })
                                    ]
                                  }, Tn))
                                }),
                                jsxRuntimeExports.jsxs("div", {
                                  className: "message-time",
                                  children: [
                                    Jt(sn.created_at),
                                    aa && jsxRuntimeExports.jsx("span", {
                                      style: {
                                        marginLeft: 4,
                                        display: "inline-flex",
                                        verticalAlign: "middle"
                                      },
                                      children: sn.is_read ? jsxRuntimeExports.jsx(CheckCheck, {
                                        size: 14,
                                        color: "#4ade80"
                                      }) : jsxRuntimeExports.jsx(Check, {
                                        size: 14,
                                        opacity: 0.7
                                      })
                                    })
                                  ]
                                })
                              ]
                            })
                          }, "bubble-container")
                        ]
                      }, sn.id);
                    });
                  })()
                }),
                jsxRuntimeExports.jsx("div", {
                  ref: As
                })
              ]
            }),
            jsxRuntimeExports.jsx(AnimatePresence, {
              children: wa && jsxRuntimeExports.jsx(motion.button, {
                type: "button",
                initial: {
                  opacity: 0,
                  scale: 0.8,
                  y: 10
                },
                animate: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  filter: "blur(0px)"
                },
                exit: {
                  opacity: 0,
                  scale: 0.8,
                  y: 10
                },
                onClick: () => {
                  var _a2;
                  return (_a2 = As.current) == null ? void 0 : _a2.scrollIntoView({
                    behavior: "smooth"
                  });
                },
                style: {
                  position: "absolute",
                  bottom: bn ? "130px" : "76px",
                  right: "20px",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "var(--bg-surface, #ffffff)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "#eb2525",
                  zIndex: 99,
                  transition: "background 0.2s, transform 0.1s"
                },
                onMouseEnter: (Zt) => {
                  Zt.currentTarget.style.background = "#ffffff", Zt.currentTarget.style.transform = "scale(1.05)";
                },
                onMouseLeave: (Zt) => {
                  Zt.currentTarget.style.background = "rgba(255, 255, 255, 0.9)", Zt.currentTarget.style.transform = "scale(1)";
                },
                children: jsxRuntimeExports.jsx(ArrowDown, {
                  size: 20
                })
              })
            }),
            bn ? jsxRuntimeExports.jsxs("div", {
              className: "chat-input-area",
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                background: "var(--bg-sidebar)",
                borderTop: "1px solid var(--border-color)",
                boxShadow: "0 -4px 12px rgba(0,0,0,0.03)"
              },
              children: [
                jsxRuntimeExports.jsxs("span", {
                  style: {
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--text-color)"
                  },
                  children: [
                    "\u0412\u044B\u0431\u0440\u0430\u043D\u043E: ",
                    Gn.length
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    gap: "10px"
                  },
                  children: [
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      onClick: wn,
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "#10b981",
                        color: "white",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "20px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 600,
                        transition: "opacity 0.2s"
                      },
                      onMouseEnter: (Zt) => Zt.currentTarget.style.opacity = 0.9,
                      onMouseLeave: (Zt) => Zt.currentTarget.style.opacity = 1,
                      children: [
                        jsxRuntimeExports.jsx(Copy, {
                          size: 14
                        }),
                        " \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      onClick: () => {
                        tr(), la(true);
                      },
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "#3b82f6",
                        color: "white",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "20px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 600,
                        transition: "opacity 0.2s"
                      },
                      onMouseEnter: (Zt) => Zt.currentTarget.style.opacity = 0.9,
                      onMouseLeave: (Zt) => Zt.currentTarget.style.opacity = 1,
                      children: [
                        jsxRuntimeExports.jsx(CornerUpRight, {
                          size: 14
                        }),
                        " \u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C"
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      onClick: zr,
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "20px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 600,
                        transition: "opacity 0.2s"
                      },
                      onMouseEnter: (Zt) => Zt.currentTarget.style.opacity = 0.9,
                      onMouseLeave: (Zt) => Zt.currentTarget.style.opacity = 1,
                      children: [
                        jsxRuntimeExports.jsx(Trash2, {
                          size: 14
                        }),
                        " \u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                      ]
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      onClick: fn,
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "rgba(0,0,0,0.05)",
                        color: "var(--text-color)",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "20px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 600
                      },
                      children: [
                        jsxRuntimeExports.jsx(X$1, {
                          size: 14
                        }),
                        " \u041E\u0442\u043C\u0435\u043D\u0430"
                      ]
                    })
                  ]
                })
              ]
            }) : jsxRuntimeExports.jsxs("div", {
              className: "chat-input-area",
              children: [
                nr && jsxRuntimeExports.jsxs("div", {
                  style: {
                    padding: "8px 12px",
                    background: "var(--bg-color, #f1f5f9)",
                    borderLeft: "3px solid #eb2525",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12px",
                    borderRadius: "4px",
                    marginBottom: "8px"
                  },
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      },
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          style: {
                            fontWeight: 600
                          },
                          children: "\u041E\u0442\u0432\u0435\u0442 \u043D\u0430: "
                        }),
                        jsxRuntimeExports.jsx("span", {
                          dangerouslySetInnerHTML: {
                            __html: formatMessageText$1(getLiveWorkflowMessagePreview(nr.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435"))
                          }
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      onClick: () => yr(null),
                      style: {
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "red"
                      },
                      children: jsxRuntimeExports.jsx(X$1, {
                        size: 14
                      })
                    })
                  ]
                }),
                rn && jsxRuntimeExports.jsxs("div", {
                  style: {
                    padding: "8px 12px",
                    background: "var(--bg-color, #f1f5f9)",
                    borderLeft: "3px solid #f59e0b",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12px",
                    borderRadius: "4px",
                    marginBottom: "8px"
                  },
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      },
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          style: {
                            fontWeight: 600
                          },
                          children: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435: "
                        }),
                        jsxRuntimeExports.jsx("span", {
                          dangerouslySetInnerHTML: {
                            __html: formatMessageText$1(getLiveWorkflowMessagePreview(rn.message, ""))
                          }
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      onClick: () => {
                        mn(null), ve("");
                      },
                      style: {
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "red"
                      },
                      children: jsxRuntimeExports.jsx(X$1, {
                        size: 14
                      })
                    })
                  ]
                }),
                $e && jsxRuntimeExports.jsxs("div", {
                  className: "file-preview",
                  children: [
                    jsxRuntimeExports.jsx(Paperclip, {
                      size: 14
                    }),
                    " \u0412\u044B\u0431\u0440\u0430\u043D \u0444\u0430\u0439\u043B: ",
                    $e.name,
                    jsxRuntimeExports.jsx("button", {
                      onClick: () => ct(null),
                      style: {
                        background: "none",
                        border: "none",
                        color: "red",
                        cursor: "pointer"
                      },
                      children: "x"
                    })
                  ]
                }),
                je && !ea && jsxRuntimeExports.jsx("div", {
                  className: "emoji-picker-container",
                  children: jsxRuntimeExports.jsx(EmojiPicker$1, {
                    onEmojiClick: Or,
                    theme: f,
                    emojiStyle: "apple"
                  })
                }),
                ea ? jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px 8px"
                  },
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        color: "red",
                        fontSize: "14px",
                        fontWeight: 600
                      },
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          style: {
                            width: "8px",
                            height: "8px",
                            background: "red",
                            borderRadius: "50%",
                            display: "inline-block",
                            animation: "pulse 1s infinite"
                          }
                        }),
                        "\u0417\u0430\u043F\u0438\u0441\u044C: ",
                        Pa,
                        " \u0441\u0435\u043A."
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        gap: "10px"
                      },
                      children: [
                        jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: en,
                          style: {
                            background: "rgba(0,0,0,0.05)",
                            border: "none",
                            padding: "8px 16px",
                            borderRadius: "20px",
                            cursor: "pointer",
                            fontSize: "13px",
                            color: "#64748b"
                          },
                          children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                        }),
                        jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: $n,
                          style: {
                            background: "#eb2525",
                            border: "none",
                            padding: "8px 16px",
                            borderRadius: "20px",
                            cursor: "pointer",
                            fontSize: "13px",
                            color: "white",
                            fontWeight: 650
                          },
                          children: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C"
                        })
                      ]
                    })
                  ]
                }) : jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                  children: jsxRuntimeExports.jsxs("form", {
                    className: "chat-form",
                    onSubmit: Ne,
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: "icon-btn",
                        onClick: () => Te(!je),
                        children: jsxRuntimeExports.jsx(Smile, {
                          size: 22
                        })
                      }),
                      jsxRuntimeExports.jsxs("label", {
                        className: "icon-btn",
                        children: [
                          jsxRuntimeExports.jsx(Paperclip, {
                            size: 22
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "file",
                            style: {
                              display: "none"
                            },
                            onChange: (Zt) => {
                              Zt.target.files && Zt.target.files.length > 0 && (or(Zt.target.files[0]), vr(true), Zt.target.value = null);
                            }
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("textarea", {
                        ref: rr,
                        className: "chat-input",
                        placeholder: "\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435...",
                        value: le,
                        onChange: ye,
                        onKeyDown: Tr,
                        onPaste: De,
                        disabled: ge,
                        style: {
                          resize: "none",
                          height: "36px",
                          minHeight: "36px",
                          maxHeight: "120px",
                          lineHeight: "1.4",
                          overflowY: "auto",
                          padding: "6px 4px 6px 0",
                          border: "none",
                          background: "transparent",
                          boxShadow: "none"
                        }
                      }),
                      jsxRuntimeExports.jsx(AnimatePresence, {
                        mode: "wait",
                        children: vn ? jsxRuntimeExports.jsx(motion.button, {
                          type: "submit",
                          className: "chat-submit-btn",
                          disabled: ge,
                          initial: {
                            scale: 0.8,
                            opacity: 0
                          },
                          animate: {
                            scale: 1,
                            opacity: 1
                          },
                          exit: {
                            scale: 0.8,
                            opacity: 0
                          },
                          transition: {
                            duration: 0.15
                          },
                          children: jsxRuntimeExports.jsx(ArrowUp, {
                            size: 18,
                            strokeWidth: 2.5
                          })
                        }, "send-btn") : jsxRuntimeExports.jsx(motion.button, {
                          type: "button",
                          className: "icon-btn",
                          onClick: Xn,
                          initial: {
                            scale: 0.8,
                            opacity: 0
                          },
                          animate: {
                            scale: 1,
                            opacity: 1
                          },
                          exit: {
                            scale: 0.8,
                            opacity: 0
                          },
                          transition: {
                            duration: 0.15
                          },
                          children: jsxRuntimeExports.jsx(Mic, {
                            size: 22
                          })
                        }, "mic-btn")
                      })
                    ]
                  })
                })
              ]
            })
          ]
        }),
        Hr && jsxRuntimeExports.jsx("div", {
          style: {
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100010
          },
          onClick: () => sr(false),
          children: jsxRuntimeExports.jsxs("div", {
            style: {
              background: "var(--bg-surface, white)",
              borderRadius: "16px",
              border: "1px solid var(--border-color)",
              padding: "20px",
              width: "100%",
              maxWidth: "500px",
              maxHeight: "80vh",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              boxShadow: "0 20px 25px -5px rgba(0,0,0,0.15)",
              fontFamily: EMOJI_FONT_STACK$1
            },
            onClick: (Zt) => Zt.stopPropagation(),
            children: [
              jsxRuntimeExports.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                },
                children: [
                  jsxRuntimeExports.jsxs("h3", {
                    style: {
                      margin: 0,
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "var(--text-color)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px"
                    },
                    children: [
                      jsxRuntimeExports.jsx(Pin, {
                        size: 16,
                        style: {
                          transform: "rotate(45deg)"
                        }
                      }),
                      " \u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F (",
                      Rr.length,
                      ")"
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    onClick: () => sr(false),
                    style: {
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--text-secondary)"
                    },
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 20
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                style: {
                  flex: 1,
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  paddingRight: "4px"
                },
                children: Rr.map((Zt) => {
                  const ut = getLiveWorkflowMessagePreview(Zt.message, Zt.attachment_url ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435" : "");
                  return jsxRuntimeExports.jsxs("div", {
                    style: {
                      border: "1px solid var(--border-color)",
                      borderRadius: "12px",
                      padding: "12px",
                      background: "var(--bg-color, #f1f5f9)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px"
                    },
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          fontSize: "11px",
                          color: "var(--text-secondary)"
                        },
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            style: {
                              fontWeight: 650,
                              color: "var(--text-color)"
                            },
                            children: Zt.username || (Zt.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C")
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: new Date(Zt.created_at).toLocaleString("ru-RU", {
                              day: "numeric",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit"
                            })
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("div", {
                        style: {
                          fontSize: "13px",
                          color: "var(--text-color)",
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word"
                        },
                        dangerouslySetInnerHTML: {
                          __html: formatMessageText$1(ut)
                        }
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "flex-end",
                          gap: "8px",
                          marginTop: "4px"
                        },
                        children: [
                          (Zt.user_id === Ln && !Zt.is_operator || rs) && jsxRuntimeExports.jsx("button", {
                            onClick: () => Wr(Zt.id),
                            style: {
                              background: "transparent",
                              border: "none",
                              color: "#ef4444",
                              fontSize: "12px",
                              cursor: "pointer",
                              fontWeight: 550
                            },
                            children: "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C"
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => {
                              sr(false), Mn(Zt.id);
                            },
                            style: {
                              background: "#eb2525",
                              border: "none",
                              color: "white",
                              borderRadius: "6px",
                              padding: "4px 10px",
                              fontSize: "12px",
                              cursor: "pointer",
                              fontWeight: 600,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px"
                            },
                            children: "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u279C"
                          })
                        ]
                      })
                    ]
                  }, Zt.id);
                })
              })
            ]
          })
        })
      ]
    });
  };
}
