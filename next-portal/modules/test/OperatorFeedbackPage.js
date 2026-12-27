// Recovered from the test release. Shared dependencies are bound once.
export default function bindOperatorFeedbackPage({
  API_URL$9,
  AnimatePresence,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  AudioPlayer,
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
  EMOJI_FONT_STACK,
  EmojiPicker$1,
  GroupMembersModal,
  HelmetExport,
  ImageModal,
  Info,
  LiveWorkflowInvitationCard,
  LoadingSkeleton,
  Megaphone,
  MessageSquare,
  MessageSquareText,
  Mic,
  POPULAR_EMOJIS,
  Paperclip,
  PasteFileModal,
  PenLine,
  Pin,
  ReorderGroup,
  ReorderItem,
  Search$1,
  Shield,
  Smile,
  Sparkles,
  Spinner,
  Square,
  SquareCheckBig,
  Trash2,
  User,
  UserPlus,
  UserProfileLink,
  X$1,
  areChatItemsSame,
  axios,
  filePng,
  formatChatDayLabel,
  formatMessageText,
  getLiveWorkflowMessagePreview,
  getMessageDayKey,
  getReactionGroups,
  isLiveWorkflowInvitationMessage,
  jsxRuntimeExports,
  motion,
  parseForwardedMessage,
  parseMessageReactions,
  reactExports,
  useThemeStore
}) {
  return function OperatorFeedbackPage() {
    const i = localStorage.getItem("access_token"), d = (() => {
      try {
        const zt = localStorage.getItem("access_token");
        if (!zt) return 0;
        const Dr = JSON.parse(atob(zt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return Number(Dr.user_id || 0);
      } catch {
        return 0;
      }
    })(), { theme: f } = useThemeStore(), [p, m] = reactExports.useState(0), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(null), [j, w] = reactExports.useState([]), [S, C] = reactExports.useState([]), [_, R] = reactExports.useState(null), [M, T] = reactExports.useState(false), [D, O] = reactExports.useState(false), [q, Y] = reactExports.useState([]), [te, ne] = reactExports.useState(null), [le, ce] = reactExports.useState(null), [fe, ue] = reactExports.useState(""), [ge, me] = reactExports.useState(""), [se, oe] = reactExports.useState(false), [pe, xe] = reactExports.useState(false), ie = reactExports.useRef(null), [be, Ae] = reactExports.useState(null), [ye, _e] = reactExports.useState(""), [we, ve] = reactExports.useState("support"), [Se, Re] = reactExports.useState([]), [$e, Pe] = reactExports.useState(""), [Te, Ie] = reactExports.useState(false), [jt, ut] = reactExports.useState(false), [it, Je] = reactExports.useState(false), [$t, kt] = reactExports.useState(false), [sr, Cr] = reactExports.useState(null), [Ht, wr] = reactExports.useState(null), [cr, _r] = reactExports.useState(false), [lr, dr] = reactExports.useState({
      visible: false,
      x: 0,
      y: 0,
      target: null,
      type: ""
    }), mn = reactExports.useRef(null), [Rr, Nr] = reactExports.useState(false), [Wr, Pr] = reactExports.useState(null), [Ir, zr] = reactExports.useState(null), [or, Ar] = reactExports.useState(false), [ar, br] = reactExports.useState(0), rn = reactExports.useRef(null), pn = reactExports.useRef([]), Yn = reactExports.useRef(null), [Jn, vn] = reactExports.useState([]), [na, ea] = reactExports.useState([]), [Jr, xn] = reactExports.useState([]), [ya, Br] = reactExports.useState(0), [Tn, yr] = reactExports.useState(true), [Bt, gr] = reactExports.useState(false), [Hr, Mr] = reactExports.useState([]), [Zr, rr] = reactExports.useState(false), [Ze, Ft] = reactExports.useState(false), [tr, mr] = reactExports.useState(""), [jr, bn] = reactExports.useState(false), [nn, Cn] = reactExports.useState(null), [Ln, ir] = reactExports.useState(null), [vr, er] = reactExports.useState([]), [Er, Gr] = reactExports.useState(-1), [dn, kn] = reactExports.useState(-1), In = (zt) => {
      Mr((Dr) => {
        const ta = Dr.includes(zt) ? Dr.filter((sa) => sa !== zt) : [
          ...Dr,
          zt
        ];
        return ta.length === 0 && rr(false), ta;
      });
    }, Ma = () => {
      rr(false), Mr([]);
    }, [es, Ba] = reactExports.useState([]), [Oa, Za] = reactExports.useState(false), js = (zt) => {
      Ba((Dr) => {
        const ta = Dr.includes(zt) ? Dr.filter((sa) => sa !== zt) : [
          ...Dr,
          zt
        ];
        return ta.length === 0 && Za(false), ta;
      });
    }, _s = () => {
      Za(false), Ba([]);
    }, os = (zt, Dr = "success") => {
      Cn({
        message: zt,
        type: Dr
      }), setTimeout(() => Cn(null), 3e3);
    };
    reactExports.useEffect(() => {
      Gr(-1);
    }, [
      tr,
      Ze
    ]), reactExports.useEffect(() => {
      if (Er >= 0) {
        const zt = document.getElementById(`fwd-thread-${Er}`);
        zt && zt.scrollIntoView({
          block: "nearest"
        });
      }
    }, [
      Er
    ]), reactExports.useEffect(() => {
      kn(-1);
    }, [
      $e,
      Te
    ]), reactExports.useEffect(() => {
      if (dn >= 0) {
        const zt = document.getElementById(`new-chat-user-${dn}`);
        zt && zt.scrollIntoView({
          block: "nearest"
        });
      }
    }, [
      dn
    ]), reactExports.useEffect(() => {
      if (nn) {
        const zt = setTimeout(() => {
          Cn(null);
        }, 4500);
        return () => clearTimeout(zt);
      }
    }, [
      nn
    ]), reactExports.useEffect(() => {
      Te || (Pe(""), kn(-1));
    }, [
      Te
    ]);
    const Ds = (zt) => {
      er((Dr) => Dr.some((ta) => ta.id === zt.id && ta.chatType === zt.chatType) ? Dr.filter((ta) => !(ta.id === zt.id && ta.chatType === zt.chatType)) : [
        ...Dr,
        zt
      ]);
    }, On = (zt) => {
      ca.length !== 0 && (zt.key === "ArrowDown" ? (zt.preventDefault(), Gr((Dr) => (Dr + 1) % ca.length)) : zt.key === "ArrowUp" ? (zt.preventDefault(), Gr((Dr) => (Dr - 1 + ca.length) % ca.length)) : zt.key === "Enter" && (zt.preventDefault(), Er >= 0 && Er < ca.length && Ds(ca[Er])));
    }, Aa = (zt) => {
      qn.length !== 0 && (zt.key === "ArrowDown" ? (zt.preventDefault(), kn((Dr) => (Dr + 1) % qn.length)) : zt.key === "ArrowUp" ? (zt.preventDefault(), kn((Dr) => (Dr - 1 + qn.length) % qn.length)) : zt.key === "Enter" && (zt.preventDefault(), dn >= 0 && dn < qn.length && un(qn[dn])));
    }, Ta = async () => {
      if (vr.length === 0) return;
      const zt = {
        headers: {
          Authorization: `Bearer ${i}`
        }
      }, Dr = [
        ...Hr
      ].sort((gn, ta) => gn - ta);
      kt(true);
      try {
        for (const gn of vr) for (const ta of Dr) {
          const sa = h.find((Ca) => Ca.id === ta);
          if (!sa) continue;
          let ja = "";
          if (sa.message) if (sa.message.startsWith("<!--fwd:") || sa.message.startsWith("\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ")) ja = sa.message;
          else {
            let rs = sa.username || (sa.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C");
            ja = `${`${`<!--fwd:${sa.user_id || 0}:${rs}-->`}\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ${rs}:
`}${sa.message}`;
          }
          else {
            let Ca = sa.username || (sa.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C");
            ja = `${`<!--fwd:${sa.user_id || 0}:${Ca}-->`}\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ${Ca}`;
          }
          const Kr = {
            message: ja,
            attachment_url: sa.attachment_url || "",
            recipient_id: gn.chatType === "direct" ? gn.id : 0,
            reply_to_id: null
          };
          await axios.post(`${API_URL$9}/api/feedback`, Kr, zt);
        }
        rr(false), Mr([]), Ft(false), er([]), vr.length === 1 && vr[0].chatType === "direct" && Ur(vr[0].id, vr[0].name);
      } catch (gn) {
        console.error(gn);
      } finally {
        kt(false);
      }
    }, oa = reactExports.useMemo(() => {
      const zt = [];
      return j.forEach((Dr) => {
        zt.push({
          id: Dr.user_id,
          name: Dr.username || "\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438",
          chatType: "support"
        });
      }), q.forEach((Dr) => {
        zt.push({
          id: Dr.user_id,
          name: Dr.username || "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
          chatType: "direct"
        });
      }), zt;
    }, [
      j,
      q
    ]), ca = reactExports.useMemo(() => oa.filter((zt) => zt.name.toLowerCase().includes(tr.toLowerCase())), [
      oa,
      tr
    ]), pa = async () => {
      ir({
        message: `\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C ${Hr.length} \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439?`,
        onConfirm: async () => {
          ir(null);
          const zt = {
            headers: {
              Authorization: `Bearer ${i}`
            }
          };
          kt(true);
          let Dr = 0, gn = 0;
          try {
            for (const ta of Hr) try {
              await axios.delete(`${API_URL$9}/api/feedback/${ta}`, zt), Dr++;
            } catch (sa) {
              sa.response && sa.response.status === 403 && gn++;
            }
            rr(false), Mr([]), Ne(te, le), te === "support" ? fr() : te === "direct" && Fr(), gn > 0 ? os(`\u0423\u0434\u0430\u043B\u0435\u043D\u043E ${Dr} \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439. ${gn} \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439 \u0434\u0440\u0443\u0433\u0438\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u043D\u0435\u043B\u044C\u0437\u044F \u0443\u0434\u0430\u043B\u0438\u0442\u044C.`, "error") : os("\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B");
          } catch (ta) {
            console.error("Error bulk deleting messages:", ta), os("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439", "error");
          } finally {
            kt(false);
          }
        }
      });
    }, Sa = () => {
      const Dr = h.filter((gn) => Hr.includes(gn.id)).sort((gn, ta) => gn.id - ta.id).map((gn) => gn.message || "").filter(Boolean).join(`
`);
      navigator.clipboard.writeText(Dr), Ma();
    }, [Fa, za] = reactExports.useState(false), [ss, qa] = reactExports.useState(""), [cs, ks] = reactExports.useState(null), [ri, zs] = reactExports.useState(false), Ms = reactExports.useRef(null), Ys = reactExports.useRef(null), Ls = reactExports.useRef(null), [Xa, gs] = reactExports.useState(false), Dn = reactExports.useRef(null), Ue = (zt) => {
      zt && (zt.style.height = "auto", zt.style.height = `${Math.min(zt.scrollHeight, 120)}px`);
    };
    reactExports.useEffect(() => {
      Dn.current && Ue(Dn.current);
    }, [
      ge
    ]);
    const ct = (zt) => {
      zt.key === "Enter" && !zt.shiftKey && (zt.preventDefault(), qe(zt));
    }, ft = reactExports.useMemo(() => ({
      headers: {
        Authorization: `Bearer ${i}`
      }
    }), [
      i
    ]);
    reactExports.useEffect(() => {
      const zt = (Dr) => {
        mn.current && mn.current.contains(Dr.target) || (dr((gn) => gn.visible ? {
          visible: false,
          x: 0,
          y: 0,
          target: null,
          type: ""
        } : gn), Nr(false));
      };
      return window.addEventListener("mousedown", zt), () => window.removeEventListener("mousedown", zt);
    }, []), reactExports.useEffect(() => {
      try {
        const zt = JSON.parse(localStorage.getItem("pinned_chats") || "[]"), Dr = JSON.parse(localStorage.getItem("muted_chats") || "[]");
        vn(zt), ea(Dr);
      } catch (zt) {
        console.error(zt);
      }
    }, []);
    const Be = reactExports.useCallback(async () => {
      if (i) try {
        const Dr = (await axios.get(`${API_URL$9}/api/groups`, ft)).data || [];
        C((gn) => areChatItemsSame(gn, Dr) ? gn : Dr);
      } catch (zt) {
        console.error("Error fetching groups:", zt);
      }
    }, [
      ft,
      i
    ]), ze = reactExports.useCallback(async (zt) => {
      if (!(!zt || !i)) try {
        const Dr = await axios.get(`${API_URL$9}/api/groups/${zt}`, ft);
        R(Dr.data);
      } catch (Dr) {
        console.error("Error loading group details:", Dr);
      }
    }, [
      ft,
      i
    ]), ot = reactExports.useCallback(async () => {
      try {
        const Dr = (await axios.get(`${API_URL$9}/users/emails`, ft)).data.users || [];
        Re((gn) => areChatItemsSame(gn, Dr) ? gn : Dr);
      } catch (zt) {
        console.error("Error fetching users:", zt);
      }
    }, [
      ft
    ]), Ut = reactExports.useCallback(async () => {
      try {
        const zt = await axios.get(`${API_URL$9}/api/feedback/unread-count`, ft);
        m(zt.data.unread_count || 0);
      } catch (zt) {
        console.error("Error fetching total unread:", zt);
      }
    }, [
      ft
    ]), fr = reactExports.useCallback(async (zt = false) => {
      zt && Je(true);
      try {
        const gn = (await axios.get(`${API_URL$9}/api/feedback/threads`, ft)).data || [];
        w((ta) => areChatItemsSame(ta, gn) ? ta : gn);
      } catch (Dr) {
        console.error("Error fetching support threads:", Dr);
      } finally {
        zt && Je(false);
      }
    }, [
      ft
    ]), Fr = reactExports.useCallback(async (zt = false) => {
      zt && Je(true);
      try {
        const gn = (await axios.get(`${API_URL$9}/api/feedback/direct-threads`, ft)).data || [];
        Y((ta) => areChatItemsSame(ta, gn) ? ta : gn);
      } catch (Dr) {
        console.error("Error fetching direct threads:", Dr);
      } finally {
        zt && Je(false);
      }
    }, [
      ft
    ]), jn = reactExports.useCallback(async (zt, Dr) => {
      if (!(!Dr || !i)) try {
        const gn = zt === "group" ? `${API_URL$9}/api/groups/${Dr}/pins` : zt === "support" ? `${API_URL$9}/api/feedback/pins?userId=${Dr}` : `${API_URL$9}/api/feedback/pins?chatWith=${Dr}`, sa = (await axios.get(gn, ft)).data || [];
        xn((ja) => areChatItemsSame(ja, sa) ? ja : sa);
      } catch (gn) {
        console.error("Error fetching pinned messages:", gn);
      }
    }, [
      ft,
      i
    ]), ke = async (zt) => {
      var _a, _b;
      try {
        te === "group" ? await axios.post(`${API_URL$9}/api/groups/${le}/messages/${zt}/pin`, {}, ft) : await axios.post(`${API_URL$9}/api/feedback/${zt}/pin`, {}, ft), Ne(te, le), jn(te, le), Br(0), yr(true);
      } catch (Dr) {
        const gn = ((_b = (_a = Dr.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435";
        os(gn, "error");
      }
    }, he = async (zt) => {
      var _a, _b;
      try {
        te === "group" ? await axios.post(`${API_URL$9}/api/groups/${le}/messages/${zt}/unpin`, {}, ft) : await axios.post(`${API_URL$9}/api/feedback/${zt}/unpin`, {}, ft), Ne(te, le), jn(te, le);
      } catch (Dr) {
        const gn = ((_b = (_a = Dr.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435";
        os(gn, "error");
      }
    }, je = (zt) => {
      ir({
        message: "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u044D\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435?",
        onConfirm: () => {
          ir(null), ke(zt);
        }
      });
    }, Ne = reactExports.useCallback(async (zt, Dr, gn = false) => {
      if (Dr) {
        gn && ut(true);
        try {
          let ta = zt === "group" ? `${API_URL$9}/api/groups/${Dr}/messages` : zt === "support" ? `${API_URL$9}/api/feedback?userId=${Dr}` : `${API_URL$9}/api/feedback?chatWith=${Dr}`;
          const ja = (await axios.get(ta, ft)).data || [];
          g((Kr) => {
            if (Kr.length > 0 && ja.length > Kr.length) {
              const Ca = ja[ja.length - 1];
              if (!na.includes(Dr) && (zt === "support" && !Ca.is_operator || zt === "direct" && Ca.user_id !== d) && "Notification" in window) if (Notification.permission === "granted") {
                const is = new Notification(`\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043E\u0442 ${Ca.username || "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F"}`, {
                  body: getLiveWorkflowMessagePreview(Ca.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435")
                });
                is.onclick = () => window.focus();
              } else Notification.permission !== "denied" && Notification.requestPermission();
            }
            return areChatItemsSame(Kr, ja) ? Kr : ja;
          });
        } catch (ta) {
          console.error("Error fetching messages:", ta);
        } finally {
          gn && ut(false);
        }
      }
    }, [
      ft,
      na,
      d
    ]), Oe = reactExports.useCallback(async (zt, Dr) => {
      if (Dr) try {
        if (zt === "group") await axios.post(`${API_URL$9}/api/groups/${Dr}/mark-read`, {}, ft), Be();
        else {
          const gn = zt === "direct" ? {
            chat_with: Dr
          } : {
            user_id: Dr
          };
          await axios.post(`${API_URL$9}/api/feedback/mark-read`, gn, ft), zt === "support" ? fr() : zt === "direct" && Fr();
        }
        Ut();
      } catch (gn) {
        console.error("Error marking read:", gn);
      }
    }, [
      fr,
      Fr,
      Ut
    ]), He = (zt = "smooth") => {
      var _a;
      !Fa && !cs && ((_a = Ms.current) == null ? void 0 : _a.scrollIntoView({
        behavior: zt
      }));
    };
    reactExports.useEffect(() => {
      const Dr = new URLSearchParams(window.location.search).get("tab");
      ve(Dr === "groups" ? "groups" : Dr === "direct" ? "direct" : "support"), ot(), fr(true), Fr(false), Be(), Ut(), axios.get(`${API_URL$9}/users/id-by-username?username=mbarotov`, ft).then((gn) => {
        if (gn.data && gn.data.id) {
          const ta = gn.data.id, sa = gn.data.full_name || gn.data.username || "mbarotov";
          w((ja) => ja.some((Kr) => Kr.user_id === ta) ? ja : [
            ...ja,
            {
              user_id: ta,
              username: sa,
              message: "\u0427\u0430\u0442 \u0441 \u0442\u0435\u0445. \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u043E\u0439",
              unread_count: 0,
              last_message_at: (/* @__PURE__ */ new Date()).toISOString()
            }
          ]);
        }
      }).catch((gn) => console.error("Could not fetch mbarotov ID:", gn));
    }, [
      fr,
      Fr,
      ot,
      Ut
    ]), reactExports.useEffect(() => {
      const zt = setInterval(() => {
        document.hidden || te && le && (Ne(te, le), jn(te, le), te === "group" && ze(le));
      }, 9e3), Dr = setInterval(() => {
        document.hidden || (fr(), Fr(), Be(), Ut());
      }, 18e3);
      return () => {
        clearInterval(zt), clearInterval(Dr);
      };
    }, [
      te,
      le,
      Ne,
      jn,
      ze,
      Be,
      fr,
      Fr,
      Ut
    ]), reactExports.useEffect(() => {
      te && le && (He("auto"), jn(te, le)), Ma(), _s(), ks(null), zs(false), Dn.current && Dn.current.focus();
    }, [
      te,
      le,
      cr
    ]), reactExports.useEffect(() => {
      const zt = (Dr) => {
        var _a;
        !le && !te || ((_a = window.getSelection()) == null ? void 0 : _a.toString()) || Dr.target.closest('input, textarea, button, select, option, a, [role="button"], .reaction-picker, .reaction-btn, .context-menu, .modal, .chat-selection-checkbox, .sidebar, .menu-item, .modal-overlay, .emoji-picker-container, .emoji-picker-container *') || Dn.current && Dn.current.focus();
      };
      return document.addEventListener("click", zt), () => document.removeEventListener("click", zt);
    }, [
      le,
      te
    ]), reactExports.useEffect(() => {
      if (!$t && !or && Dn.current) {
        const zt = setTimeout(() => {
          var _a;
          (_a = Dn.current) == null ? void 0 : _a.focus();
        }, 30);
        return () => clearTimeout(zt);
      }
    }, [
      $t,
      or
    ]), reactExports.useEffect(() => {
      te && le && (Oe(te, le), setTimeout(() => He("smooth"), 50));
    }, [
      h.length,
      Oe,
      cs,
      Fa
    ]);
    const Ye = (zt) => {
      const { scrollTop: Dr, scrollHeight: gn, clientHeight: ta } = zt.target;
      bn(gn - Dr - ta > 300), gs(true), Ls.current && clearTimeout(Ls.current), Ls.current = setTimeout(() => {
        gs(false);
      }, 1400);
    };
    reactExports.useEffect(() => () => {
      Ls.current && clearTimeout(Ls.current);
    }, []);
    const qe = async (zt) => {
      if (zt.preventDefault(), !ge.trim() && !be || !le || !te) return;
      if (kt(true), Ir) {
        try {
          te === "group" ? await axios.put(`${API_URL$9}/api/groups/${le}/messages/${Ir.id}`, {
            message: ge.trim()
          }, ft) : await axios.put(`${API_URL$9}/api/feedback/${Ir.id}`, {
            message: ge.trim()
          }, ft), zr(null), me(""), Ne(te, le);
        } catch (gn) {
          console.error("Error editing message:", gn);
        } finally {
          kt(false), Dn.current && (Dn.current.style.height = "36px");
        }
        return;
      }
      let Dr = "";
      try {
        if (be) {
          const ja = new FormData();
          ja.append("file", be), Dr = (await axios.post(`${API_URL$9}/api/feedback/upload`, ja, {
            headers: {
              Authorization: `Bearer ${i}`,
              "Content-Type": "multipart/form-data"
            }
          })).data.url;
        }
        let gn = te === "direct" ? {
          message: ge.trim(),
          attachment_url: Dr,
          recipient_id: le,
          reply_to_id: Wr ? Wr.id : null
        } : te === "group" ? {
          message: ge.trim(),
          attachment_url: Dr,
          reply_to_id: Wr ? Wr.id : null
        } : {
          message: ge.trim(),
          attachment_url: Dr,
          user_id: le,
          reply_to_id: Wr ? Wr.id : null
        }, ta = te === "group" ? `${API_URL$9}/api/groups/${le}/messages` : `${API_URL$9}/api/feedback`;
        const sa = await axios.post(ta, gn, ft);
        g((ja) => [
          ...ja,
          sa.data
        ]), me(""), Ae(null), Pr(null), oe(false), setTimeout(He, 50), te === "support" ? fr() : te === "direct" ? Fr() : te === "group" && Be();
      } catch (gn) {
        console.error("Error sending message:", gn);
      } finally {
        kt(false), Dn.current && (Dn.current.style.height = "36px");
      }
    }, Xe = (zt) => {
      zt.clipboardData.files && zt.clipboardData.files.length > 0 && (zt.preventDefault(), E(zt.clipboardData.files[0]), A(true));
    }, Rt = async (zt, Dr) => {
      if (A(false), !!zt) {
        kt(true);
        try {
          const gn = new FormData();
          gn.append("file", zt);
          const sa = (await axios.post(`${API_URL$9}/api/feedback/upload`, gn, {
            headers: {
              Authorization: `Bearer ${i}`,
              "Content-Type": "multipart/form-data"
            }
          })).data.url;
          let ja = te === "direct" ? {
            message: Dr.trim(),
            attachment_url: sa,
            recipient_id: le,
            reply_to_id: Wr ? Wr.id : null
          } : te === "group" ? {
            message: Dr.trim(),
            attachment_url: sa,
            reply_to_id: Wr ? Wr.id : null
          } : {
            message: Dr.trim(),
            attachment_url: sa,
            user_id: le,
            reply_to_id: Wr ? Wr.id : null
          }, Kr = te === "group" ? `${API_URL$9}/api/groups/${le}/messages` : `${API_URL$9}/api/feedback`;
          const Ca = await axios.post(Kr, ja, ft);
          g((rs) => [
            ...rs,
            Ca.data
          ]), Pr(null), setTimeout(He, 50), te === "support" ? fr() : te === "direct" ? Fr() : te === "group" && Be();
        } catch (gn) {
          console.error("Error sending pasted file:", gn);
        } finally {
          kt(false), E(null);
        }
      }
    }, nr = async (zt) => {
      try {
        te === "group" ? await axios.delete(`${API_URL$9}/api/groups/${le}/messages/${zt}`, ft) : await axios.delete(`${API_URL$9}/api/feedback/${zt}`, ft), Ne(te, le), te === "support" ? fr() : te === "direct" ? Fr() : te === "group" && Be();
      } catch (Dr) {
        console.error("Error deleting message:", Dr);
      }
    }, ur = async (zt, Dr) => {
      try {
        const gn = h.find((Ca) => Ca.id === zt);
        if (!gn) return;
        const sa = parseMessageReactions(gn.reactions)[d];
        let ja = Dr;
        sa === Dr && (ja = "");
        let Kr;
        te === "group" ? Kr = await axios.post(`${API_URL$9}/api/groups/${le}/messages/${zt}/react`, {
          emoji: ja
        }, ft) : Kr = await axios.post(`${API_URL$9}/api/feedback/${zt}/react`, {
          emoji: ja
        }, ft), g((Ca) => Ca.map((rs) => rs.id === zt ? {
          ...rs,
          reactions: Kr.data.reactions
        } : rs));
      } catch (gn) {
        console.error("Error setting reaction:", gn);
      }
    }, Or = async (zt) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u0447\u0430\u0442?")) try {
        let Dr = `${API_URL$9}/api/feedback/chat`;
        we === "direct" ? Dr += `?chatWith=${zt}` : Dr += `?userId=${zt}`, await axios.delete(Dr, ft), le === zt && (ce(null), ne(null), g([])), fr(), Fr(), Ut();
      } catch (Dr) {
        console.error("Error deleting chat:", Dr);
      }
    }, Jt = async (zt) => {
      const gn = (_ == null ? void 0 : _.is_announcement) && Number(le) === Number(zt) ? "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u043D\u0430\u043B \xAB\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\xBB? \u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0443\u0442 \u0441\u0442\u0435\u0440\u0442\u044B \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430!" : "\u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: \u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443? \u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0443\u0442 \u0441\u0442\u0435\u0440\u0442\u044B \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430!";
      if (window.confirm(gn)) try {
        const ta = localStorage.getItem("access_token");
        await axios.delete(`${API_URL$9}/api/groups/${zt}`, {
          headers: {
            Authorization: `Bearer ${ta}`
          }
        }), le === zt && (ce(null), ne(null), g([])), typeof Be == "function" && Be();
      } catch (ta) {
        console.error("Error deleting group:", ta);
      }
    }, qr = reactExports.useCallback((zt) => {
      Oa ? js(zt.id) : (ne(zt.chatType), ce(zt.id), ue(zt.name), Pr(null), zr(null), za(false), qa(""), Ne(zt.chatType, zt.id, true), _r(true));
    }, [
      Oa,
      js,
      Ne
    ]), Ur = (zt, Dr) => {
      if (zt === 0) return;
      ve("direct"), ne("direct"), ce(zt), ue(Dr), Pr(null), zr(null), za(false), qa(""), Ne("direct", zt, true), _r(true), q.some((ta) => ta.user_id === zt) || Y((ta) => [
        {
          id: zt,
          user_id: zt,
          username: Dr,
          name: Dr,
          message: "",
          last_message_at: (/* @__PURE__ */ new Date()).toISOString(),
          unread_count: 0,
          chatType: "direct"
        },
        ...ta
      ]);
    }, un = (zt) => {
      ve("direct"), ne("direct"), ce(zt.id), ue(zt.full_name || zt.username), Pr(null), zr(null), za(false), qa(""), Ne("direct", zt.id, true), Ie(false), _r(true), q.some((gn) => gn.user_id === zt.id) || Y((gn) => [
        {
          user_id: zt.id,
          username: zt.full_name || zt.username,
          message: "",
          unread_count: 0,
          last_message_at: (/* @__PURE__ */ new Date()).toISOString()
        },
        ...gn
      ]);
    }, $r = (zt, Dr, gn) => {
      zt.preventDefault(), zt.stopPropagation();
      const ta = 240, sa = gn === "message" ? 320 : 150;
      let ja = zt.clientX, Kr = zt.clientY;
      ja + ta > window.innerWidth && (ja = window.innerWidth - ta - 10), Kr + sa > window.innerHeight && (Kr = window.innerHeight - sa - 10), dr({
        visible: true,
        x: ja,
        y: Kr,
        target: Dr,
        type: gn
      });
    }, Fn = (zt) => {
      vn((Dr) => {
        const gn = Dr.includes(zt) ? Dr.filter((ta) => ta !== zt) : [
          ...Dr,
          zt
        ];
        return localStorage.setItem("pinned_chats", JSON.stringify(gn)), gn;
      });
    }, Zn = (zt, Dr) => {
      const gn = Number(zt);
      vn((ta) => {
        const sa = ta.findIndex((Kr) => Number(Kr) === gn);
        if (sa === -1) return ta;
        const ja = [
          ...ta
        ];
        return Dr === "up" && sa > 0 ? [ja[sa], ja[sa - 1]] = [
          ja[sa - 1],
          ja[sa]
        ] : Dr === "down" && sa < ja.length - 1 && ([ja[sa], ja[sa + 1]] = [
          ja[sa + 1],
          ja[sa]
        ]), localStorage.setItem("pinned_chats", JSON.stringify(ja)), ja;
      });
    }, Nn = (zt) => {
      ea((Dr) => {
        const gn = Dr.includes(zt) ? Dr.filter((ta) => ta !== zt) : [
          ...Dr,
          zt
        ];
        return localStorage.setItem("muted_chats", JSON.stringify(gn)), gn;
      });
    }, Xr = (zt) => {
      const Dr = document.getElementById(`msg-bubble-${zt}`);
      if (Dr) {
        Dr.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        const gn = Dr.querySelector(".msg-bubble");
        if (gn) {
          const ta = gn.style.background, sa = gn.style.border;
          gn.style.transition = "background 0.2s, border-color 0.2s", gn.style.background = "#FFF9C4", gn.style.color = "#1e293b", gn.style.border = "1.5px solid #FFA726", setTimeout(() => {
            gn.style.transition = "background 2s, border-color 2s", gn.style.background = ta, gn.style.color = "", gn.style.border = sa;
          }, 200);
        }
      }
    }, Vn = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("\u0417\u0430\u043F\u0438\u0441\u044C \u0430\u0443\u0434\u0438\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u043C \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435 (HTTPS \u0438\u043B\u0438 localhost).");
        return;
      }
      try {
        const zt = await navigator.mediaDevices.getUserMedia({
          audio: true
        });
        pn.current = [];
        let Dr = {};
        typeof MediaRecorder.isTypeSupported == "function" && (MediaRecorder.isTypeSupported("audio/webm") ? Dr = {
          mimeType: "audio/webm"
        } : MediaRecorder.isTypeSupported("audio/ogg") ? Dr = {
          mimeType: "audio/ogg"
        } : MediaRecorder.isTypeSupported("audio/mp4") ? Dr = {
          mimeType: "audio/mp4"
        } : MediaRecorder.isTypeSupported("audio/aac") && (Dr = {
          mimeType: "audio/aac"
        }));
        const gn = new MediaRecorder(zt, Dr);
        rn.current = gn, gn.ondataavailable = (ta) => {
          ta.data.size > 0 && pn.current.push(ta.data);
        }, gn.onstop = async () => {
          const ta = gn.mimeType || "audio/webm", sa = ta.split(";")[0].split("/")[1] || "webm", ja = new Blob(pn.current, {
            type: ta
          }), Kr = new File([
            ja
          ], `voice_${Date.now()}.${sa}`, {
            type: ta
          }), Ca = new FormData();
          Ca.append("file", Kr), kt(true);
          try {
            const is = (await axios.post(`${API_URL$9}/api/feedback/upload`, Ca, {
              headers: {
                Authorization: `Bearer ${i}`,
                "Content-Type": "multipart/form-data"
              }
            })).data.url;
            let Sn = te === "direct" ? {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: is,
              recipient_id: le,
              reply_to_id: Wr ? Wr.id : null
            } : te === "group" ? {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: is,
              reply_to_id: Wr ? Wr.id : null
            } : {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: is,
              user_id: le,
              reply_to_id: Wr ? Wr.id : null
            }, $s = te === "group" ? `${API_URL$9}/api/groups/${le}/messages` : `${API_URL$9}/api/feedback`;
            const Ps = await axios.post($s, Sn, ft);
            g((ns) => [
              ...ns,
              Ps.data
            ]), Pr(null), te === "support" ? fr() : te === "direct" ? Fr() : te === "group" && Be();
          } catch (rs) {
            console.error("Error sending voice message:", rs);
          } finally {
            kt(false);
          }
          zt.getTracks().forEach((rs) => rs.stop());
        }, gn.start(), Ar(true), br(0), Yn.current = setInterval(() => {
          br((ta) => ta + 1);
        }, 1e3);
      } catch (zt) {
        console.error("Voice media error:", zt), zt.name === "NotFoundError" || zt.name === "DevicesNotFoundError" ? os("\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.", "error") : zt.name === "NotAllowedError" || zt.name === "PermissionDeniedError" ? os("\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443 \u0437\u0430\u043F\u0440\u0435\u0449\u0451\u043D. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.", "warning") : os("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.", "error");
      }
    }, ha = () => {
      rn.current && or && (rn.current.stop(), Ar(false), clearInterval(Yn.current));
    }, aa = () => {
      rn.current && or && (rn.current.onstop = () => {
        rn.current.stream.getTracks().forEach((zt) => zt.stop());
      }, rn.current.stop(), Ar(false), clearInterval(Yn.current));
    }, qn = reactExports.useMemo(() => Se.filter((zt) => {
      var _a, _b, _c, _d, _e2;
      if (zt.id === d) return false;
      const Dr = $e.toLowerCase().trim();
      return Dr ? ((_a = zt.full_name) == null ? void 0 : _a.toLowerCase().includes(Dr)) || ((_b = zt.username) == null ? void 0 : _b.toLowerCase().includes(Dr)) || ((_c = zt.email) == null ? void 0 : _c.toLowerCase().includes(Dr)) || ((_d = zt.first_name) == null ? void 0 : _d.toLowerCase().includes(Dr)) || ((_e2 = zt.last_name) == null ? void 0 : _e2.toLowerCase().includes(Dr)) : true;
    }), [
      Se,
      d,
      $e
    ]), ga = reactExports.useMemo(() => Jn.map(Number), [
      Jn
    ]), sn = reactExports.useMemo(() => new Set(ga), [
      ga
    ]), En = reactExports.useMemo(() => {
      const zt = /* @__PURE__ */ new Map();
      return ga.forEach((Dr, gn) => zt.set(Dr, gn)), zt;
    }, [
      ga
    ]), Zt = reactExports.useMemo(() => {
      const gn = (we === "support" ? j : q).map((ja) => ({
        chatType: we,
        id: ja.user_id,
        name: ja.username,
        message: ja.message,
        unread_count: ja.unread_count,
        last_message_at: ja.last_message_at,
        isSupportTicket: we === "support"
      })).filter((ja) => {
        var _a;
        return (_a = ja.name) == null ? void 0 : _a.toLowerCase().includes(ye.toLowerCase());
      }), ta = /* @__PURE__ */ new Set(), sa = [];
      for (const ja of gn) {
        const Kr = Number(ja.id);
        ta.has(Kr) || (ta.add(Kr), sa.push(ja));
      }
      return sa.sort((ja, Kr) => {
        const Ca = sn.has(Number(ja.id)), rs = sn.has(Number(Kr.id));
        if (Ca && rs) {
          const $s = En.get(Number(ja.id)) ?? 0, Ps = En.get(Number(Kr.id)) ?? 0;
          return $s - Ps;
        }
        if (Ca && !rs) return -1;
        if (!Ca && rs) return 1;
        const is = new Date(ja.last_message_at || 0).getTime();
        return new Date(Kr.last_message_at || 0).getTime() - is;
      });
    }, [
      we,
      j,
      q,
      ye,
      sn,
      En
    ]), dt = reactExports.useMemo(() => Zt.filter((zt) => sn.has(Number(zt.id))), [
      Zt,
      sn
    ]), hr = reactExports.useMemo(() => Zt.filter((zt) => !sn.has(Number(zt.id))), [
      Zt,
      sn
    ]), on = (zt) => {
      const Dr = zt.map((gn) => Number(gn.id));
      vn(Dr), localStorage.setItem("pinned_chats", JSON.stringify(Dr));
    }, hn = reactExports.useMemo(() => {
      let zt = h;
      if (cs && (zt = zt.filter((gn) => getMessageDayKey(gn.created_at) === cs)), !Fa || !ss.trim()) return zt;
      const Dr = ss.toLowerCase().trim();
      return zt.filter((gn) => {
        var _a;
        return (_a = gn.message) == null ? void 0 : _a.toLowerCase().includes(Dr);
      });
    }, [
      h,
      Fa,
      ss,
      cs
    ]), cn = reactExports.useMemo(() => {
      const zt = [];
      let Dr = null, gn = null;
      const ta = () => {
        Dr && (zt.push(Dr), Dr = null);
      };
      return hn.forEach((sa) => {
        const ja = getMessageDayKey(sa.created_at);
        ja && ja !== gn && (ta(), gn = ja, zt.push({
          type: "date",
          id: `date-${ja}`,
          dayKey: ja,
          label: formatChatDayLabel(sa.created_at)
        }));
        const Kr = sa.attachment_url && sa.attachment_url.match(/\.(jpeg|jpg|gif|png)$/i), Ca = !!sa.message;
        if (Kr && !Ca && !sa.reply_to_id && !sa.is_system) if (!Dr) Dr = {
          type: "album",
          id: `album-${sa.id}`,
          user_id: sa.user_id,
          is_operator: sa.is_operator,
          created_at: sa.created_at,
          messages: [
            sa
          ]
        };
        else {
          const rs = new Date(sa.created_at) - new Date(Dr.messages[Dr.messages.length - 1].created_at);
          sa.user_id === Dr.user_id && sa.is_operator === Dr.is_operator && rs < 6e4 ? Dr.messages.push(sa) : (zt.push(Dr), Dr = {
            type: "album",
            id: `album-${sa.id}`,
            user_id: sa.user_id,
            is_operator: sa.is_operator,
            created_at: sa.created_at,
            messages: [
              sa
            ]
          });
        }
        else ta(), zt.push({
          type: "single",
          ...sa
        });
      }), ta(), zt;
    }, [
      hn
    ]), Kn = reactExports.useMemo(() => {
      const zt = /* @__PURE__ */ new Map();
      return h.forEach((Dr) => zt.set(Dr.id, Dr)), zt;
    }, [
      h
    ]), xa = reactExports.useMemo(() => [
      ...new Set(h.map((zt) => getMessageDayKey(zt.created_at)).filter(Boolean))
    ].sort(), [
      h
    ]), ba = (zt) => {
      const Dr = zt;
      ks(Dr), Dr && requestAnimationFrame(() => {
        var _a;
        (_a = Ys.current) == null ? void 0 : _a.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });
    }, Yr = (zt) => {
      if (!zt) return "";
      try {
        return new Date(zt).toLocaleString("ru-RU", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
      } catch {
        return "";
      }
    }, Mn = (zt) => {
      navigator.clipboard.writeText(zt);
    }, Rn = ge.trim() !== "" || be !== null, [Wn, da] = reactExports.useState({
      isOnline: false,
      lastSeen: null
    });
    reactExports.useEffect(() => {
      if (!le || !i || te === "group") return;
      const zt = async () => {
        try {
          const gn = await axios.get(`${API_URL$9}/users/${le}/presence`, {
            headers: {
              Authorization: `Bearer ${i}`
            }
          });
          da({
            isOnline: gn.data.is_online,
            lastSeen: gn.data.last_seen ? new Date(gn.data.last_seen) : null
          });
        } catch {
        }
      };
      zt();
      const Dr = setInterval(zt, 3e4);
      return () => clearInterval(Dr);
    }, [
      le,
      i
    ]);
    const Xn = ({ isOnline: zt, lastSeen: Dr }) => {
      if (zt) return {
        label: "\u0412 \u0441\u0435\u0442\u0438",
        color: "#22c55e"
      };
      if (!Dr) return {
        label: "",
        color: "transparent"
      };
      const gn = Math.floor((Date.now() - new Date(Dr).getTime()) / 1e3);
      return gn < 60 ? {
        label: "\u0411\u044B\u043B(\u0430) \u043D\u0435\u0434\u0430\u0432\u043D\u043E",
        color: "#94a3b8"
      } : gn < 3600 ? {
        label: `\u0411\u044B\u043B(\u0430) ${Math.floor(gn / 60)} \u043C\u0438\u043D. \u043D\u0430\u0437\u0430\u0434`,
        color: "#94a3b8"
      } : gn < 86400 ? {
        label: `\u0411\u044B\u043B(\u0430) ${Math.floor(gn / 3600)} \u0447. \u043D\u0430\u0437\u0430\u0434`,
        color: "#94a3b8"
      } : {
        label: `\u0411\u044B\u043B(\u0430) ${new Date(Dr).toLocaleDateString("ru-RU", {
          day: "numeric",
          month: "short"
        })}`,
        color: "#94a3b8"
      };
    }, fa = (zt) => {
      me(zt.target.value);
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "feedback-container",
      style: {
        fontFamily: EMOJI_FONT_STACK
      },
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041F\u0430\u043D\u0435\u043B\u044C \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0439 \u0441\u0432\u044F\u0437\u0438"
          })
        }),
        jsxRuntimeExports.jsx(ImageModal, {
          isOpen: !!Ht,
          imageUrl: Ht,
          onClose: () => wr(null)
        }),
        jsxRuntimeExports.jsx(PasteFileModal, {
          isOpen: v,
          file: b,
          onClose: () => {
            A(false), E(null);
          },
          onSend: Rt
        }),
        jsxRuntimeExports.jsxs(AnimatePresence, {
          children: [
            nn && jsxRuntimeExports.jsxs(motion.div, {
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
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: nn.type === "error" ? "1px solid rgba(239, 68, 68, 0.2)" : nn.type === "warning" ? "1px solid rgba(245, 158, 11, 0.2)" : "1px solid rgba(16, 185, 129, 0.2)",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.05), 0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                color: "var(--text-color, #1e293b)",
                minWidth: "280px",
                maxWidth: "400px",
                fontFamily: EMOJI_FONT_STACK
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
                    background: nn.type === "error" ? "rgba(239, 68, 68, 0.1)" : nn.type === "warning" ? "rgba(245, 158, 11, 0.1)" : "rgba(16, 185, 129, 0.1)",
                    color: nn.type === "error" ? "#ef4444" : nn.type === "warning" ? "#f59e0b" : "#10b981",
                    flexShrink: 0
                  },
                  children: nn.type === "error" ? jsxRuntimeExports.jsx(CircleAlert, {
                    size: 16
                  }) : nn.type === "warning" ? jsxRuntimeExports.jsx(Info, {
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
                  children: nn.message
                }),
                jsxRuntimeExports.jsx("button", {
                  onClick: () => Cn(null),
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
                  onMouseEnter: (zt) => zt.currentTarget.style.color = "var(--text-color, #1e293b)",
                  onMouseLeave: (zt) => zt.currentTarget.style.color = "var(--text-secondary, #94a3b8)",
                  children: jsxRuntimeExports.jsx(X$1, {
                    size: 16
                  })
                })
              ]
            }, "notification-toast"),
            Ln && jsxRuntimeExports.jsx("div", {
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
              onClick: () => ir(null),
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
                  fontFamily: EMOJI_FONT_STACK
                },
                onClick: (zt) => zt.stopPropagation(),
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
                    children: Ln.message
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
                        onClick: () => ir(null),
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
                        onClick: Ln.onConfirm,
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
            Ze && jsxRuntimeExports.jsx("div", {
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
                  height: "450px",
                  minHeight: "400px",
                  background: "var(--bg-surface, white)",
                  borderRadius: "16px",
                  boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -10px rgba(0,0,0,0.1)",
                  border: "1px solid var(--border-color, #e2e8f0)",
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
                          color: "var(--text-color, #1e293b)"
                        },
                        children: "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: () => Ft(false),
                        style: {
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "var(--text-secondary, #64748b)"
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
                    value: tr,
                    onChange: (zt) => mr(zt.target.value),
                    onKeyDown: On,
                    style: {
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: "10px",
                      border: "1px solid var(--border-color, #e2e8f0)",
                      fontSize: "14px",
                      background: "var(--bg-color, #f8fafc)",
                      color: "var(--text-color, #1e293b)",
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
                      oa.filter((zt) => zt.name.toLowerCase().includes(tr.toLowerCase())).map((zt, Dr) => {
                        const gn = vr.some((sa) => sa.id === zt.id && sa.chatType === zt.chatType), ta = Dr === Er;
                        return jsxRuntimeExports.jsxs("button", {
                          id: `fwd-thread-${Dr}`,
                          onClick: () => Ds(zt),
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            width: "100%",
                            padding: "10px 12px",
                            border: ta ? "1.5px solid #3b82f6" : "1.5px solid transparent",
                            borderRadius: "10px",
                            background: ta ? "rgba(59, 130, 246, 0.08)" : gn ? "rgba(59, 130, 246, 0.03)" : "transparent",
                            cursor: "pointer",
                            textAlign: "left",
                            color: "var(--text-color, #1e293b)",
                            transition: "background 0.15s"
                          },
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              style: {
                                flexShrink: 0,
                                marginRight: "4px"
                              },
                              children: gn ? jsxRuntimeExports.jsx(CircleCheck, {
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
                                background: zt.chatType === "support" ? "#eb2525" : "#3b82f6",
                                color: "white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "12px",
                                fontWeight: 600
                              },
                              children: zt.chatType === "support" ? jsxRuntimeExports.jsx(Shield, {
                                size: 14
                              }) : zt.name.substring(0, 2).toUpperCase()
                            }),
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "14px",
                                fontWeight: 550,
                                flex: 1
                              },
                              children: zt.name
                            })
                          ]
                        }, `${zt.chatType}-${zt.id}`);
                      }),
                      oa.filter((zt) => zt.name.toLowerCase().includes(tr.toLowerCase())).length === 0 && jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          color: "var(--text-secondary, #64748b)",
                          fontSize: "13px",
                          padding: "10px 0"
                        },
                        children: "\u0427\u0430\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      borderTop: "1px solid var(--border-color, #e2e8f0)",
                      paddingTop: "12px"
                    },
                    children: jsxRuntimeExports.jsxs("button", {
                      onClick: Ta,
                      disabled: vr.length === 0,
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
                        opacity: vr.length === 0 ? 0.6 : 1,
                        transition: "opacity 0.2s"
                      },
                      children: [
                        "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C (",
                        vr.length,
                        ")"
                      ]
                    })
                  })
                ]
              })
            })
          ]
        }),
        jsxRuntimeExports.jsx(AnimatePresence, {
          children: lr.visible && jsxRuntimeExports.jsxs(motion.div, {
            ref: mn,
            onMouseDown: (zt) => zt.stopPropagation(),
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
              top: `${lr.y}px`,
              left: `${lr.x}px`,
              zIndex: 100005,
              background: "rgba(255, 255, 255, 0.85)",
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
              fontFamily: EMOJI_FONT_STACK
            },
            children: [
              lr.type === "message" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    style: {
                      display: "flex",
                      gap: "6px",
                      padding: "6px 8px",
                      borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      background: "rgba(248, 250, 252, 0.5)",
                      borderRadius: "999px"
                    },
                    children: [
                      POPULAR_EMOJIS.map((zt) => {
                        const gn = parseMessageReactions(lr.target.reactions)[d] === zt;
                        return jsxRuntimeExports.jsx("button", {
                          onClick: () => {
                            ur(lr.target.id, zt), dr({
                              ...lr,
                              visible: false
                            });
                          },
                          style: {
                            background: gn ? "rgba(235, 37, 37, 0.15)" : "transparent",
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
                          onMouseEnter: (ta) => ta.currentTarget.style.transform = "scale(1.35)",
                          onMouseLeave: (ta) => ta.currentTarget.style.transform = "scale(1)",
                          children: jsxRuntimeExports.jsx("img", {
                            src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(zt).map((ta) => ta.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                            alt: zt,
                            style: {
                              width: "20px",
                              height: "20px",
                              display: "block"
                            },
                            onError: (ta) => {
                              ta.currentTarget.style.display = "none", ta.currentTarget.outerHTML = zt;
                            }
                          })
                        }, zt);
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: (zt) => {
                          zt.stopPropagation(), Nr(!Rr);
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
                  Rr ? jsxRuntimeExports.jsx("div", {
                    style: {
                      padding: "4px"
                    },
                    children: jsxRuntimeExports.jsx(EmojiPicker$1, {
                      onEmojiClick: (zt) => {
                        ur(lr.target.id, zt.emoji), dr({
                          ...lr,
                          visible: false
                        }), Nr(false);
                      },
                      theme: f,
                      emojiStyle: "apple",
                      width: 250,
                      height: 280
                    })
                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          Pr(lr.target), zr(null), dr({
                            ...lr,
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
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          const zt = lr.target;
                          dr({
                            ...lr,
                            visible: false
                          }), zt.is_pinned ? he(zt.id) : je(zt.id);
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
                          lr.target.is_pinned ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C"
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          Mn(lr.target.message), dr({
                            ...lr,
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
                          rr(true), Mr([
                            lr.target.id
                          ]), dr({
                            ...lr,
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
                          rr(true), Mr([
                            lr.target.id
                          ]), Ft(true), dr({
                            ...lr,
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
                      (te === "direct" && lr.target.user_id === d || te === "group" && (_ == null ? void 0 : _.is_announcement) || te === "support" && lr.target.is_operator) && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          jsxRuntimeExports.jsxs("button", {
                            onClick: () => {
                              zr(lr.target), me(lr.target.message || ""), Pr(null), dr({
                                ...lr,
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
                              nr(lr.target.id), dr({
                                ...lr,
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
                  })
                ]
              }),
              lr.type === "chatArea" && jsxRuntimeExports.jsxs("button", {
                onClick: () => {
                  rr(true), dr({
                    ...lr,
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
              [
                "thread",
                "group"
              ].includes(lr.type) && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs("button", {
                    onClick: () => {
                      Za(true), Ba([
                        lr.target.id
                      ]), dr({
                        ...lr,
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
                      Fn(lr.target.id), dr({
                        ...lr,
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
                      jsxRuntimeExports.jsx(Pin, {
                        size: 14
                      }),
                      " ",
                      sn.has(Number(lr.target.id)) ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C"
                    ]
                  }),
                  sn.has(Number(lr.target.id)) && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          Zn(lr.target.id, "up"), dr({
                            ...lr,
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
                          jsxRuntimeExports.jsx(ArrowUp, {
                            size: 14
                          }),
                          " \u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0432\u044B\u0448\u0435"
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          Zn(lr.target.id, "down"), dr({
                            ...lr,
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
                          jsxRuntimeExports.jsx(ArrowDown, {
                            size: 14
                          }),
                          " \u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0438\u0436\u0435"
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    onClick: () => {
                      Nn(lr.target.id), dr({
                        ...lr,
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
                      na.map(Number).includes(Number(lr.target.id)) ? jsxRuntimeExports.jsx(Bell, {
                        size: 14
                      }) : jsxRuntimeExports.jsx(BellOff, {
                        size: 14
                      }),
                      na.map(Number).includes(Number(lr.target.id)) ? "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A" : "\u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0430"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    onClick: () => {
                      lr.type === "group" ? Jt(lr.target.id) : Or(lr.target.id), dr({
                        ...lr,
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
                      " \u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0447\u0430\u0442"
                    ]
                  })
                ]
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx("style", {
          children: `
        .feedback-container {
          display: flex;
          height: calc(100vh - 64px);
          background: var(--bg-color);
          color: var(--text-color);
          overflow: hidden;
          padding: 24px;
          gap: 20px;
        }

        /* Sidebar */
        .feedback-sidebar {
          width: 340px;
          background: var(--bg-surface, var(--bg-sidebar));
          border: 1px solid var(--border-color);
          border-radius: 18px;
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.06);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          transition: all 0.3s;
          overflow: hidden;
          height: 100%;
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
          font-family: ${EMOJI_FONT_STACK};
        }
        .search-wrapper input:focus {
          border-color: var(--primary-color);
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
          color: var(--primary-color);
          border-bottom-color: var(--primary-color);
          font-weight: 600;
        }

        /* Threads List */
        .threads-list {
          flex: 1;
          overflow-y: auto;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 8px;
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
          background: var(--bg-secondary);
        }
        .thread-item.active {
          background: rgba(235, 37, 37, 0.08);
          border-color: rgba(235, 37, 37, 0.15);
        }
        .thread-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(var(--primary-rgb), 0.1);
          color: var(--primary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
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
          font-size: 14px;
          color: var(--text-color);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .thread-time {
          font-size: 11px;
          color: var(--text-secondary);
        }
        .thread-msg {
          font-size: 12px;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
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

        /* Chat Pane */
        .feedback-chat {
          position: relative;
          flex: 1;
          background: var(--bg-surface, var(--bg-sidebar));
          border: 1px solid var(--border-color);
          border-radius: 18px;
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.06);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          height: 100%;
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
        .chat-title-info h3 {
          margin: 0;
          font-size: 16px;
          font-weight: 700;
          color: var(--text-color);
        }
        .chat-title-info span {
          font-size: 11px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 2px;
        }
        .btn-back-list {
          display: none;
          background: none;
          border: none;
          color: var(--text-color);
          cursor: pointer;
          padding: 4px;
        }
        
        .chat-instructions-banner {
          background: rgba(59, 130, 246, 0.08);
          border-bottom: 1px solid rgba(59, 130, 246, 0.15);
          padding: 8px 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #2563eb;
          font-size: 12px;
        }

        .chat-messages {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          background: var(--bg-color);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .msg-bubble-wrapper {
          display: flex;
          flex-direction: column;
          max-width: 75%;
        }
        .msg-bubble-wrapper.outgoing {
          align-self: flex-end;
        }
        .msg-bubble-wrapper.incoming {
          align-self: flex-start;
        }
        .msg-sender {
          font-size: 11px;
          color: var(--text-secondary);
          margin-bottom: 4px;
          margin-left: 12px;
        }
        .msg-bubble {
          min-width: 80px;
          padding: 10px 14px;
          border-radius: 16px;
          font-size: 14.5px;
          line-height: 1.4;
          word-break: break-word;
          position: relative;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
          transition: background 0.5s, border-color 0.5s;
        }
        .outgoing .msg-bubble {
          background: #eb2525 !important;
          color: #ffffff !important;
          border-bottom-right-radius: 4px;
        }
        .incoming .msg-bubble {
          background: var(--bg-surface, #ffffff) !important;
          color: var(--text-color, #1e293b) !important;
          border: 1px solid var(--border-color, #e2e8f0) !important;
          border-bottom-left-radius: 4px;
        }
        .msg-attachment img {
          max-width: 100%;
          border-radius: 8px;
          margin-top: 8px;
        }
        .msg-meta {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
          font-size: 9px;
          opacity: 0.7;
          margin-top: 4px;
        }

        .chat-input-bar {
          padding: 8px 16px 16px 16px;
          background: transparent;
          position: relative;
        }
        .chat-input-form {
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
        .chat-input-form:focus-within {
          border-color: var(--primary-color, #eb2525);
          box-shadow: 0 4px 20px rgba(235,37,37,0.12);
        }
        .chat-input-form input, .chat-input-form textarea {
          flex: 1;
          background: transparent !important;
          border: none !important;
          padding: 6px 0 !important;
          color: var(--text-color);
          font-size: 15px;
          outline: none !important;
          font-family: inherit !important;
          resize: none;
          max-height: 120px;
          line-height: 1.4;
          overflowY: auto;
          box-shadow: none !important;
        }
        .chat-input-form input:focus, .chat-input-form textarea:focus {
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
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
        .chat-send-btn {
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
        
        .chat-empty-state {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          padding: 30px;
          text-align: center;
        }
        .chat-empty-state svg {
          margin-bottom: 16px;
          color: var(--primary-color);
          opacity: 0.8;
        }
        .chat-empty-state h3 {
          color: var(--text-color);
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .threads-list::-webkit-scrollbar,
        .chat-messages::-webkit-scrollbar {
          width: 6px;
        }
        .threads-list::-webkit-scrollbar-thumb,
        .chat-messages::-webkit-scrollbar-thumb {
          background: var(--border-color);
          border-radius: 3px;
        }

        @media (max-width: 768px) {
          .btn-back-list { display: block; }
          .feedback-sidebar { width: 100%; display: ${cr ? "none" : "flex"}; }
          .feedback-chat { display: ${cr ? "flex" : "none"}; }
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2147481000;
          animation: fadeIn 0.2s ease-out;
        }
        .new-chat-modal {
          background: var(--bg-sidebar);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          width: 100%;
          max-width: 460px;
          height: 500px;
          min-height: 400px;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-2xl);
          animation: slideUp 0.2s ease-out;
          overflow: hidden;
        }
        .modal-header {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .modal-header h3 {
          margin: 0;
          font-size: 16px;
          font-weight: 700;
          color: var(--text-color);
        }
        .modal-close-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }
        .modal-close-btn:hover {
          background: var(--bg-secondary);
          color: var(--text-color);
        }
        .modal-search-area {
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          background: var(--bg-sidebar);
        }
        .modal-users-list {
          flex: 1;
          overflow-y: auto;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .modal-user-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
        }
        .modal-user-item:hover {
          background: var(--bg-secondary);
        }
        .modal-user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(var(--primary-rgb), 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-color);
          font-weight: 700;
          font-size: 13px;
        }
        .modal-user-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }
        .modal-user-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-color);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .modal-user-details {
          font-size: 11px;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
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
          background: var(--primary-color);
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 12px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .new-chat-trigger-btn:hover {
          opacity: 0.9;
        }

        /* Telegram-style operator chat redesign */
        .feedback-container {
          background-color: #f6f7fb !important;
          background-image:
            radial-gradient(circle at 12% 8%, rgba(235, 37, 37, 0.08), transparent 26%),
            radial-gradient(circle at 84% 18%, rgba(248, 113, 113, 0.08), transparent 30%) !important;
          padding: 18px !important;
          gap: 16px !important;
        }

        .feedback-container button {
          min-height: 34px !important;
          box-sizing: border-box !important;
          flex-shrink: 0 !important;
          line-height: 1 !important;
        }

        .feedback-container .chat-header button,
        .feedback-container .chat-input-form button {
          min-width: 36px !important;
          width: 36px;
          height: 36px;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          border-radius: 12px !important;
          transition: transform 0.18s ease, background 0.18s ease, color 0.18s ease !important;
        }

        .feedback-container .chat-header button:hover,
        .feedback-container .chat-input-form button:hover {
          background: rgba(235, 37, 37, 0.09) !important;
          color: #eb2525 !important;
          transform: translateY(-1px);
        }

        .feedback-sidebar {
          background: rgba(255, 255, 255, 0.84) !important;
          border: 1px solid rgba(255, 255, 255, 0.72) !important;
          border-radius: 28px !important;
          box-shadow: 0 22px 60px rgba(15, 23, 42, 0.12) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .sidebar-header {
          padding: 20px 20px 0 20px !important;
        }

        .sidebar-header h2 {
          font-size: 22px !important;
          font-weight: 850 !important;
          margin-bottom: 16px !important;
        }

        .search-wrapper input {
          padding: 11px 14px 11px 38px !important;
          background: rgba(248, 250, 252, 0.92) !important;
          border: 1px solid rgba(226, 232, 240, 0.9) !important;
          border-radius: 999px !important;
          transition: border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .search-wrapper input:focus {
          border-color: rgba(235, 37, 37, 0.55) !important;
          box-shadow: 0 0 0 4px rgba(235, 37, 37, 0.10) !important;
        }

        .tabs-container {
          gap: 6px !important;
          padding: 4px !important;
          border: 1px solid rgba(226, 232, 240, 0.86) !important;
          border-radius: 16px !important;
          background: rgba(248, 250, 252, 0.72) !important;
          margin-bottom: 10px !important;
        }

        .tab-btn {
          min-height: 38px !important;
          padding: 10px 8px !important;
          border-radius: 12px !important;
          border-bottom: 0 !important;
          font-weight: 750 !important;
          transition: background 0.18s ease, color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease !important;
        }

        .tab-btn.active {
          color: #eb2525 !important;
          background: #ffffff !important;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08) !important;
        }

        .thread-item {
          min-height: 68px !important;
          padding: 12px !important;
          border-radius: 18px !important;
          transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease !important;
          position: relative;
        }

        .thread-item:hover {
          background: rgba(255, 255, 255, 0.72) !important;
          transform: translateY(-1px);
          box-shadow: 0 10px 26px rgba(15, 23, 42, 0.08);
        }

        .thread-item.active {
          background: rgba(254, 242, 242, 0.94) !important;
          border-color: rgba(235, 37, 37, 0.22) !important;
          box-shadow: inset 4px 0 0 #eb2525, 0 12px 30px rgba(235, 37, 37, 0.10) !important;
        }

        .thread-avatar {
          width: 46px !important;
          height: 46px !important;
          border-radius: 16px !important;
          background: #fee2e2 !important;
          color: #eb2525 !important;
        }

        .thread-avatar--announcement {
          background: #eb2525 !important;
          color: #ffffff !important;
          box-shadow: 0 10px 24px rgba(200, 16, 46, 0.24);
        }

        .announcement-badge {
          display: inline-flex !important;
          align-items: center;
          min-height: 18px;
          padding: 2px 7px !important;
          border-radius: 999px !important;
          background: rgba(239, 68, 68, 0.12) !important;
          color: #b91c1c !important;
          font-weight: 800;
        }

        .unread-badge {
          min-height: 18px;
          background: #eb2525 !important;
          box-shadow: 0 6px 14px rgba(185, 28, 28, 0.22);
        }

        .feedback-chat {
          background: rgba(255, 255, 255, 0.76) !important;
          border: 1px solid rgba(255, 255, 255, 0.72) !important;
          border-radius: 30px !important;
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.14) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .chat-header {
          padding: 15px 18px !important;
          border-bottom: 1px solid rgba(226, 232, 240, 0.72) !important;
          background: rgba(255, 255, 255, 0.88) !important;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }

        .chat-title-info h3 {
          font-size: 18px !important;
          font-weight: 850 !important;
        }

        .chat-instructions-banner {
          background: rgba(254, 242, 242, 0.76) !important;
          border-bottom: 1px solid rgba(235, 37, 37, 0.10) !important;
          padding: 8px 18px !important;
          color: #991b1b !important;
        }

        .chat-messages {
          padding: 22px 24px !important;
          background-color: rgba(248,250,252,0.92) !important;
          background-image:
            radial-gradient(circle at 20px 20px, rgba(235,37,37,0.07) 0 1px, transparent 1.5px),
            radial-gradient(circle at 66px 54px, rgba(15,23,42,0.045) 0 1px, transparent 1.5px) !important;
          background-size: 94px 94px, 94px 94px !important;
        }

        .msg-bubble-wrapper {
          max-width: 72% !important;
        }

        .msg-bubble {
          min-width: 92px !important;
          padding: 10px 14px 8px !important;
          border-radius: 18px !important;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.07) !important;
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.18s ease !important;
        }

        .msg-bubble:hover {
          transform: translateY(-1px);
        }

        .outgoing .msg-bubble {
          background: #eb2525 !important;
          border-bottom-right-radius: 7px !important;
          box-shadow: 0 10px 26px rgba(200, 16, 46, 0.24) !important;
        }

        .incoming .msg-bubble {
          background: rgba(255, 255, 255, 0.96) !important;
          border-bottom-left-radius: 7px !important;
        }

        .msg-sender {
          margin-left: 14px !important;
          font-weight: 700;
        }

        .chat-input-bar {
          padding: 12px 18px 18px 18px !important;
          background: rgba(255, 255, 255, 0.78) !important;
          border-top: 1px solid rgba(226, 232, 240, 0.72);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }

        .chat-input-form {
          gap: 10px !important;
          background: #ffffff !important;
          border: 1px solid rgba(226, 232, 240, 0.92) !important;
          border-radius: 24px !important;
          padding: 8px 10px 8px 14px !important;
          box-shadow: 0 12px 34px rgba(15,23,42,0.10) !important;
        }

        .chat-input-form:focus-within {
          border-color: rgba(235, 37, 37, 0.45) !important;
          box-shadow: 0 12px 36px rgba(235,37,37,0.14) !important;
        }

        .icon-btn {
          width: 38px !important;
          height: 38px !important;
          min-width: 38px !important;
          min-height: 38px !important;
          background: rgba(248, 250, 252, 0.9) !important;
          border-radius: 14px !important;
        }

        .chat-send-btn {
          width: 42px !important;
          height: 42px !important;
          min-width: 42px !important;
          min-height: 42px !important;
          border-radius: 15px !important;
          background: #eb2525 !important;
          box-shadow: 0 10px 22px rgba(200, 16, 46, 0.25) !important;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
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
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "sidebar-header",
              children: [
                jsxRuntimeExports.jsxs("h2", {
                  children: [
                    jsxRuntimeExports.jsx(MessageSquareText, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u041F\u0430\u043D\u0435\u043B\u044C \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0439"
                    }),
                    jsxRuntimeExports.jsx(Sparkles, {
                      size: 16,
                      style: {
                        color: "#eb2525"
                      }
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
                      placeholder: "\u041F\u043E\u0438\u0441\u043A \u0434\u0438\u0430\u043B\u043E\u0433\u0430...",
                      value: ye,
                      onChange: (zt) => _e(zt.target.value)
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "tabs-container",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${we === "support" ? "active" : ""}`,
                      onClick: () => ve("support"),
                      children: "\u041E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${we === "direct" ? "active" : ""}`,
                      onClick: () => ve("direct"),
                      children: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${we === "groups" ? "active" : ""}`,
                      onClick: () => ve("groups"),
                      children: "\u0413\u0440\u0443\u043F\u043F\u044B"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "threads-list",
              children: it ? jsxRuntimeExports.jsx("div", {
                style: {
                  padding: "40px 0"
                },
                children: jsxRuntimeExports.jsx(Spinner, {
                  size: "medium",
                  label: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0447\u0430\u0442\u043E\u0432..."
                })
              }) : we === "groups" ? S.filter((zt) => zt.name.toLowerCase().includes(ye.toLowerCase())).map((zt) => {
                const Dr = te === "group" && le === zt.id, gn = zt.name.charAt(0);
                return jsxRuntimeExports.jsxs("div", {
                  className: `thread-item ${Dr ? "active" : ""}`,
                  onContextMenu: (ta) => $r(ta, zt, "group"),
                  onClick: () => {
                    if (Oa) {
                      js(zt.id);
                      return;
                    }
                    ne("group"), ce(zt.id), ue(zt.name), Pr(null), zr(null), za(false), qa(""), Ne("group", zt.id, true), ze(zt.id), _r(true);
                  },
                  style: {
                    border: "1.5px solid transparent",
                    position: "relative",
                    cursor: "pointer"
                  },
                  children: [
                    Oa && jsxRuntimeExports.jsx("div", {
                      className: "chat-selection-checkbox",
                      onClick: (ta) => {
                        ta.stopPropagation(), js(zt.id);
                      },
                      children: es.includes(zt.id) ? jsxRuntimeExports.jsx(SquareCheckBig, {
                        size: 20,
                        color: "#3b82f6",
                        fill: "rgba(59, 130, 246, 0.1)"
                      }) : jsxRuntimeExports.jsx(Square, {
                        size: 20,
                        color: "#cbd5e1"
                      })
                    }),
                    zt.is_announcement ? jsxRuntimeExports.jsx("div", {
                      className: "thread-avatar thread-avatar--announcement",
                      children: jsxRuntimeExports.jsx(Megaphone, {
                        size: 20
                      })
                    }) : zt.avatar_url ? jsxRuntimeExports.jsx("img", {
                      src: `${API_URL$9}${zt.avatar_url}`,
                      alt: zt.name,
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
                        ][zt.id % 7],
                        color: "white"
                      },
                      children: gn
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
                                zt.name,
                                zt.is_announcement && jsxRuntimeExports.jsx("span", {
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
                            zt.last_message_at && jsxRuntimeExports.jsx("span", {
                              className: "thread-time",
                              children: Yr(zt.last_message_at)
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
                                __html: formatMessageText(getLiveWorkflowMessagePreview(zt.last_message, "\u041D\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439"))
                              }
                            }),
                            zt.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                              className: "unread-badge",
                              children: zt.unread_count
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }, `group-${zt.id}`);
              }) : Zt.length === 0 ? jsxRuntimeExports.jsx("div", {
                style: {
                  textAlign: "center",
                  color: "var(--text-secondary)",
                  padding: "20px",
                  fontSize: "13px"
                },
                children: "\u041D\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u0434\u0438\u0430\u043B\u043E\u0433\u043E\u0432."
              }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  dt.length > 0 && jsxRuntimeExports.jsx(ReorderGroup, {
                    axis: "y",
                    values: dt,
                    onReorder: on,
                    style: {
                      listStyle: "none",
                      padding: 0,
                      margin: 0
                    },
                    children: dt.map((zt) => {
                      const Dr = te === zt.chatType && le === zt.id, gn = zt.name ? zt.name.substring(0, 2).toUpperCase() : "?", ta = na.map(Number).includes(Number(zt.id));
                      return jsxRuntimeExports.jsx(ReorderItem, {
                        value: zt,
                        as: "div",
                        style: {
                          listStyle: "none",
                          padding: 0,
                          margin: 0
                        },
                        children: jsxRuntimeExports.jsxs("div", {
                          className: `thread-item ${Dr ? "active" : ""}`,
                          onClick: () => qr(zt),
                          onContextMenu: (sa) => $r(sa, zt, "thread"),
                          style: {
                            border: "1.5px solid #3b82f6",
                            position: "relative",
                            background: "var(--bg-secondary, rgba(59, 130, 246, 0.04))",
                            cursor: "grab"
                          },
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              className: "thread-avatar",
                              children: zt.isSupportTicket ? jsxRuntimeExports.jsx(Shield, {
                                size: 18
                              }) : gn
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
                                        zt.name,
                                        jsxRuntimeExports.jsx(Pin, {
                                          size: 10,
                                          style: {
                                            transform: "rotate(45deg)",
                                            color: "#3b82f6"
                                          }
                                        }),
                                        ta && jsxRuntimeExports.jsx(BellOff, {
                                          size: 10,
                                          style: {
                                            color: "#f59e0b"
                                          }
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      className: "thread-time",
                                      children: Yr(zt.last_message_at)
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
                                        __html: formatMessageText(getLiveWorkflowMessagePreview(zt.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435/\u0414\u0438\u0430\u043B\u043E\u0433 \u043D\u0430\u0447\u0430\u0442"))
                                      }
                                    }),
                                    zt.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                                      className: "unread-badge",
                                      children: zt.unread_count
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      }, `${zt.chatType}-${zt.id}`);
                    })
                  }),
                  hr.map((zt) => {
                    const Dr = te === zt.chatType && le === zt.id, gn = zt.name ? zt.name.substring(0, 2).toUpperCase() : "?", ta = na.map(Number).includes(Number(zt.id));
                    return jsxRuntimeExports.jsxs("div", {
                      className: `thread-item ${Dr ? "active" : ""}`,
                      onClick: () => qr(zt),
                      onContextMenu: (sa) => $r(sa, zt, "thread"),
                      style: {
                        border: "1.5px solid transparent",
                        position: "relative",
                        cursor: "pointer"
                      },
                      children: [
                        jsxRuntimeExports.jsx("div", {
                          className: "thread-avatar",
                          children: zt.isSupportTicket ? jsxRuntimeExports.jsx(Shield, {
                            size: 18
                          }) : gn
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
                                    zt.name,
                                    ta && jsxRuntimeExports.jsx(BellOff, {
                                      size: 10,
                                      style: {
                                        color: "#f59e0b"
                                      }
                                    })
                                  ]
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  className: "thread-time",
                                  children: Yr(zt.last_message_at)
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
                                    __html: formatMessageText(getLiveWorkflowMessagePreview(zt.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435/\u0414\u0438\u0430\u043B\u043E\u0433 \u043D\u0430\u0447\u0430\u0442"))
                                  }
                                }),
                                zt.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                                  className: "unread-badge",
                                  children: zt.unread_count
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }, `${zt.chatType}-${zt.id}`);
                  })
                ]
              })
            }),
            jsxRuntimeExports.jsx("div", {
              className: "new-chat-trigger-container",
              children: we === "groups" ? jsxRuntimeExports.jsxs("button", {
                className: "new-chat-trigger-btn",
                onClick: () => T(true),
                children: [
                  jsxRuntimeExports.jsx(CirclePlus, {
                    size: 18
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443"
                  })
                ]
              }) : jsxRuntimeExports.jsxs("button", {
                className: "new-chat-trigger-btn",
                onClick: () => {
                  Pe(""), Ie(true);
                },
                children: [
                  jsxRuntimeExports.jsx(UserPlus, {
                    size: 18
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u041D\u0430\u0447\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0447\u0430\u0442"
                  })
                ]
              })
            })
          ]
        }),
        jsxRuntimeExports.jsx("div", {
          className: "feedback-chat",
          children: le ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                      jsxRuntimeExports.jsx("button", {
                        className: "btn-back-list",
                        onClick: () => _r(false),
                        children: jsxRuntimeExports.jsx(ArrowLeft, {
                          size: 20
                        })
                      }),
                      te === "group" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          (_ == null ? void 0 : _.avatar_url) ? jsxRuntimeExports.jsx("img", {
                            src: `${API_URL$9}${_.avatar_url}`,
                            alt: fe,
                            className: "thread-avatar",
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
                              ][le % 7]
                            },
                            children: fe.charAt(0)
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "chat-title-info",
                            children: [
                              jsxRuntimeExports.jsxs("h3", {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px"
                                },
                                children: [
                                  fe,
                                  (_ == null ? void 0 : _.is_announcement) && jsxRuntimeExports.jsx("span", {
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
                                children: (_ == null ? void 0 : _.is_announcement) ? "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439" : `${(_ == null ? void 0 : _.member_count) || 1} \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432`
                              })
                            ]
                          })
                        ]
                      }) : jsxRuntimeExports.jsxs("div", {
                        className: "chat-title-info",
                        children: [
                          jsxRuntimeExports.jsx("h3", {
                            children: fe
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              gap: "1px"
                            },
                            children: [
                              jsxRuntimeExports.jsxs("span", {
                                children: [
                                  jsxRuntimeExports.jsx(Shield, {
                                    size: 12
                                  }),
                                  " ",
                                  te === "support" ? "\u041E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435" : "\u041B\u0438\u0447\u043D\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
                                ]
                              }),
                              (() => {
                                const zt = Xn(Wn);
                                return zt.label ? jsxRuntimeExports.jsxs("span", {
                                  style: {
                                    fontSize: "11px",
                                    color: zt.color,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "4px"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsx("span", {
                                      style: {
                                        width: "6px",
                                        height: "6px",
                                        borderRadius: "50%",
                                        background: zt.color,
                                        display: "inline-block"
                                      }
                                    }),
                                    zt.label
                                  ]
                                }) : null;
                              })()
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "14px"
                    },
                    children: [
                      te === "group" && jsxRuntimeExports.jsxs("button", {
                        onClick: () => O(true),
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
                          jsxRuntimeExports.jsx(User, {
                            size: 14
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438"
                          })
                        ]
                      }),
                      te === "group" && (_ == null ? void 0 : _.is_announcement) && jsxRuntimeExports.jsxs("button", {
                        onClick: () => Jt(le),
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
                        onClick: () => za(!Fa),
                        style: {
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: Fa ? "#eb2525" : "var(--text-secondary)"
                        },
                        children: jsxRuntimeExports.jsx(Search$1, {
                          size: 18
                        })
                      }),
                      te !== "group" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => Nn(le),
                            style: {
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              color: "var(--text-secondary)"
                            },
                            children: na.map(Number).includes(Number(le)) ? jsxRuntimeExports.jsx(BellOff, {
                              size: 18,
                              style: {
                                color: "#f59e0b"
                              }
                            }) : jsxRuntimeExports.jsx(Bell, {
                              size: 18
                            })
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => Fn(le),
                            style: {
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              color: "var(--text-secondary)"
                            },
                            children: jsxRuntimeExports.jsx(Pin, {
                              size: 18,
                              style: {
                                transform: sn.has(Number(le)) ? "rotate(45deg)" : "none",
                                color: sn.has(Number(le)) ? "#3b82f6" : "inherit"
                              }
                            })
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => Or(le),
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
              jsxRuntimeExports.jsxs("div", {
                className: "chat-instructions-banner",
                children: [
                  jsxRuntimeExports.jsx(Info, {
                    size: 16
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: te === "support" ? "\u042D\u0442\u043E \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043E\u0442 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435. \u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442." : te === "group" ? "\u0413\u0440\u0443\u043F\u043F\u043E\u0432\u043E\u0439 \u0447\u0430\u0442 \u0434\u043B\u044F \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u043D\u043E\u0433\u043E \u043E\u0431\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432." : `\u041B\u0438\u0447\u043D\u0430\u044F \u0431\u0435\u0441\u0435\u0434\u0430. \u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043C\u0435\u0436\u0434\u0443 \u0432\u0430\u043C\u0438 \u0438 ${fe} \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u044B.`
                  })
                ]
              }),
              Fa && jsxRuntimeExports.jsx("div", {
                style: {
                  padding: "8px 16px",
                  borderBottom: "1px solid var(--border-color)",
                  background: "var(--bg-sidebar)"
                },
                children: jsxRuntimeExports.jsx("input", {
                  type: "text",
                  placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C...",
                  value: ss,
                  onChange: (zt) => qa(zt.target.value),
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
              cs && jsxRuntimeExports.jsxs(motion.div, {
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
                    onClick: (zt) => {
                      zt.stopPropagation(), zs((Dr) => !Dr);
                    },
                    title: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C",
                    children: jsxRuntimeExports.jsx(CalendarDays, {
                      size: 14
                    })
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0437\u0430 ",
                      formatChatDayLabel(`${cs}T12:00:00`)
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: (zt) => {
                      zt.stopPropagation(), ks(null), zs(false);
                    },
                    title: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440",
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 13
                    })
                  }),
                  jsxRuntimeExports.jsx(ChatDatePicker, {
                    isOpen: ri,
                    availableDayKeys: xa,
                    selectedDay: cs,
                    onSelect: ba,
                    onClose: () => zs(false)
                  })
                ]
              }),
              !cs && ri && jsxRuntimeExports.jsx("div", {
                className: "chat-date-filter-standalone",
                children: jsxRuntimeExports.jsx(ChatDatePicker, {
                  isOpen: ri,
                  availableDayKeys: xa,
                  selectedDay: cs,
                  onSelect: ba,
                  onClose: () => zs(false)
                })
              }),
              Jr.length > 0 && Tn && jsxRuntimeExports.jsxs("div", {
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
                  fontFamily: EMOJI_FONT_STACK
                },
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    onClick: () => {
                      const zt = Jr[ya];
                      zt && Xr(zt.id);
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
                              Jr.length,
                              ")"
                            ]
                          }),
                          jsxRuntimeExports.jsx("span", {
                            onClick: (zt) => {
                              zt.stopPropagation(), gr(true);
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
                        const zt = Jr[ya];
                        if (!zt) return null;
                        const Dr = getLiveWorkflowMessagePreview(zt.message, zt.attachment_url ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435" : ""), gn = Dr.length > 60 ? Dr.substring(0, 60) + "..." : Dr;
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
                                zt.username || (zt.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C"),
                                ":"
                              ]
                            }),
                            " ",
                            gn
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
                          ya + 1,
                          "/",
                          Jr.length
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
                              Br((zt) => (zt - 1 + Jr.length) % Jr.length);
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
                            onMouseEnter: (zt) => zt.currentTarget.style.color = "#eb2525",
                            onMouseLeave: (zt) => zt.currentTarget.style.color = "var(--text-secondary)",
                            children: "\u276E"
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => {
                              Br((zt) => (zt + 1) % Jr.length);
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
                            onMouseEnter: (zt) => zt.currentTarget.style.color = "#eb2525",
                            onMouseLeave: (zt) => zt.currentTarget.style.color = "var(--text-secondary)",
                            children: "\u276F"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: () => yr(false),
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
                        onMouseEnter: (zt) => zt.currentTarget.style.color = "#ef4444",
                        onMouseLeave: (zt) => zt.currentTarget.style.color = "var(--text-secondary)",
                        children: jsxRuntimeExports.jsx(X$1, {
                          size: 14
                        })
                      })
                    ]
                  })
                ]
              }),
              jt ? jsxRuntimeExports.jsx(LoadingSkeleton, {}) : jsxRuntimeExports.jsxs("div", {
                className: `chat-messages chat-background-animated ${Xa ? "is-user-scrolling" : ""}`,
                ref: Ys,
                onScroll: Ye,
                onContextMenu: (zt) => {
                  (zt.target === zt.currentTarget || zt.target.closest("[data-msg-bubble]") === null) && (zt.preventDefault(), zt.stopPropagation(), $r(zt, null, "chatArea"));
                },
                children: [
                  hn.length === 0 ? jsxRuntimeExports.jsxs("div", {
                    className: "chat-empty-state",
                    children: [
                      jsxRuntimeExports.jsx(MessageSquare, {
                        size: 48
                      }),
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u041E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u0443\u0441\u0442\u043E"
                      })
                    ]
                  }) : jsxRuntimeExports.jsx(AnimatePresence, {
                    initial: false,
                    children: cn.map((zt) => {
                      var _a, _b;
                      if (zt.type === "date") {
                        const Ca = cs === zt.dayKey;
                        return jsxRuntimeExports.jsxs(motion.button, {
                          type: "button",
                          className: `main-chat-date-divider ${Ca ? "active" : ""}`,
                          onClick: (rs) => {
                            rs.preventDefault(), rs.stopPropagation(), zs((is) => !is);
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
                              children: zt.label
                            })
                          ]
                        }, zt.id);
                      }
                      if (zt.type === "album") {
                        const Ca = te === "support" ? zt.is_operator : zt.user_id === d;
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
                          className: `msg-bubble-wrapper ${Ca ? "outgoing" : "incoming"} ${te === "direct" ? "direct-msg" : ""}`,
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: Ca ? "flex-end" : "flex-start",
                            marginBottom: "8px"
                          },
                          children: [
                            !Ca && te === "support" && jsxRuntimeExports.jsx("span", {
                              className: "msg-sender",
                              style: {
                                alignSelf: "flex-start",
                                marginBottom: "4px"
                              },
                              children: jsxRuntimeExports.jsx(UserProfileLink, {
                                userId: zt.messages[0].sender_id || zt.messages[0].user_id,
                                username: zt.messages[0].username,
                                displayName: zt.messages[0].username
                              })
                            }),
                            jsxRuntimeExports.jsx("div", {
                              style: {
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "4px",
                                justifyContent: Ca ? "flex-end" : "flex-start",
                                maxWidth: "80%"
                              },
                              children: zt.messages.map((rs) => {
                                const is = Hr.includes(rs.id), Sn = getReactionGroups(rs.reactions, d);
                                return jsxRuntimeExports.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: Ca ? "flex-end" : "flex-start"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsxs("div", {
                                      id: `msg-bubble-${rs.id}`,
                                      "data-msg-bubble": "true",
                                      onContextMenu: ($s) => {
                                        $s.stopPropagation(), $r($s, rs, "message");
                                      },
                                      style: {
                                        position: "relative"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsx("img", {
                                          src: `${API_URL$9}${rs.attachment_url}`,
                                          style: {
                                            width: zt.messages.length > 1 ? "140px" : "200px",
                                            height: zt.messages.length > 1 ? "140px" : "auto",
                                            objectFit: "cover",
                                            borderRadius: "12px",
                                            cursor: "pointer",
                                            border: is ? "2px solid #3b82f6" : Ca ? "none" : "1px solid var(--border-color, #e2e8f0)",
                                            boxShadow: "0 2px 5px rgba(0,0,0,0.04)",
                                            display: "block"
                                          },
                                          alt: "img",
                                          onClick: () => {
                                            Zr ? In(rs.id) : wr(`${API_URL$9}${rs.attachment_url}`);
                                          }
                                        }),
                                        Zr && jsxRuntimeExports.jsx("div", {
                                          onClick: () => In(rs.id),
                                          style: {
                                            position: "absolute",
                                            top: "6px",
                                            left: "6px",
                                            zIndex: 10,
                                            cursor: "pointer"
                                          },
                                          children: is ? jsxRuntimeExports.jsx(CircleCheck, {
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
                                              children: Yr(rs.created_at)
                                            }),
                                            Ca && jsxRuntimeExports.jsx("span", {
                                              children: rs.is_read ? jsxRuntimeExports.jsx(CheckCheck, {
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
                                    Sn.length > 0 && jsxRuntimeExports.jsx("div", {
                                      style: {
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "4px",
                                        marginTop: "4px",
                                        justifyContent: Ca ? "flex-end" : "flex-start"
                                      },
                                      children: Sn.map(({ emoji: $s, count: Ps, hasMyReaction: ns }) => jsxRuntimeExports.jsxs("button", {
                                        onClick: (Ts) => {
                                          Ts.stopPropagation(), ur(rs.id, $s);
                                        },
                                        style: {
                                          background: Ca ? ns ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.12)" : ns ? "rgba(235,37,37,0.08)" : "rgba(0,0,0,0.04)",
                                          border: ns ? Ca ? "1px solid rgba(255,255,255,0.4)" : "1px solid rgba(235,37,37,0.3)" : "1px solid transparent",
                                          borderRadius: "999px",
                                          padding: "2px 7px",
                                          fontSize: "11px",
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "3px",
                                          cursor: "pointer",
                                          color: Ca ? "#ffffff" : ns ? "#eb2525" : "inherit",
                                          fontWeight: 600
                                        },
                                        children: [
                                          jsxRuntimeExports.jsx("img", {
                                            src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from($s).map((Ts) => Ts.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                                            alt: $s,
                                            style: {
                                              width: "14px",
                                              height: "14px",
                                              verticalAlign: "middle"
                                            },
                                            onError: (Ts) => {
                                              Ts.currentTarget.style.display = "none", Ts.currentTarget.outerHTML = $s;
                                            }
                                          }),
                                          Ps > 1 && jsxRuntimeExports.jsx("span", {
                                            children: Ps
                                          })
                                        ]
                                      }, $s))
                                    })
                                  ]
                                }, rs.id);
                              })
                            })
                          ]
                        }, zt.id);
                      }
                      const Dr = zt;
                      if (Dr.is_system) return jsxRuntimeExports.jsx("div", {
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
                                Dr.system_type === "pin" ? jsxRuntimeExports.jsx(Pin, {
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
                                        userId: Dr.sender_id || Dr.user_id,
                                        username: Dr.username,
                                        displayName: Dr.username
                                      })
                                    }),
                                    " ",
                                    Dr.message
                                  ]
                                })
                              ]
                            }),
                            Dr.system_type === "pin" && Dr.target_msg_id && jsxRuntimeExports.jsx("button", {
                              onClick: () => Xr(Dr.target_msg_id),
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
                      }, Dr.id);
                      const gn = parseForwardedMessage(Dr.message), ta = isLiveWorkflowInvitationMessage(gn.cleanText), sa = te === "support" ? Dr.is_operator : Dr.user_id === d, ja = Dr.attachment_url && Dr.attachment_url.match(/\.(webm|wav|ogg|mp3|m4a|caf)$/i), Kr = Hr.includes(Dr.id);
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
                        onClick: Zr ? () => In(Dr.id) : void 0,
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          width: "100%",
                          background: Zr && Kr ? "rgba(235, 37, 37, 0.08)" : "transparent",
                          padding: Zr ? "6px 12px" : "0",
                          borderRadius: Zr ? "8px" : "0",
                          transition: "background 0.2s",
                          cursor: Zr ? "pointer" : "default"
                        },
                        children: [
                          Zr && jsxRuntimeExports.jsx("div", {
                            style: {
                              cursor: "pointer",
                              flexShrink: 0,
                              paddingRight: "4px"
                            },
                            children: Kr ? jsxRuntimeExports.jsx(CircleCheck, {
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
                              justifyContent: sa ? "flex-end" : "flex-start",
                              minWidth: 0
                            },
                            children: jsxRuntimeExports.jsxs("div", {
                              id: `msg-bubble-${Dr.id}`,
                              className: `msg-bubble-wrapper ${sa ? "outgoing" : "incoming"} ${te === "direct" ? "direct-msg" : ""}`,
                              onContextMenu: (Ca) => $r(Ca, Dr, "message"),
                              style: {
                                cursor: Zr ? "pointer" : "default",
                                alignSelf: "auto"
                              },
                              children: [
                                !sa && (te === "support" || te === "group") && jsxRuntimeExports.jsx("span", {
                                  className: "msg-sender",
                                  children: jsxRuntimeExports.jsx(UserProfileLink, {
                                    userId: Dr.sender_id || Dr.user_id,
                                    username: Dr.username,
                                    displayName: Dr.username
                                  })
                                }),
                                jsxRuntimeExports.jsxs("div", {
                                  className: "msg-bubble",
                                  style: {
                                    position: "relative",
                                    paddingRight: Dr.is_pinned ? "30px" : "16px"
                                  },
                                  children: [
                                    Dr.is_pinned && jsxRuntimeExports.jsx("span", {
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
                                          color: sa ? "rgba(255, 255, 255, 0.75)" : "#94a3b8"
                                        }
                                      })
                                    }),
                                    gn.isForwarded && jsxRuntimeExports.jsxs("div", {
                                      onClick: gn.fwdId ? (Ca) => {
                                        Ca.stopPropagation(), Ur(gn.fwdId, gn.fwdName);
                                      } : void 0,
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "6px",
                                        background: sa ? "rgba(255,255,255,0.15)" : "rgba(235,37,37,0.08)",
                                        borderLeft: sa ? "3px solid white" : "3px solid #eb2525",
                                        padding: "6px 10px",
                                        borderRadius: "6px",
                                        marginBottom: "6px",
                                        cursor: gn.fwdId ? "pointer" : "default",
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        color: sa ? "white" : "var(--text-color, #1e293b)",
                                        transition: "opacity 0.2s"
                                      },
                                      onMouseEnter: gn.fwdId ? (Ca) => Ca.currentTarget.style.opacity = 0.8 : void 0,
                                      onMouseLeave: gn.fwdId ? (Ca) => Ca.currentTarget.style.opacity = 1 : void 0,
                                      children: [
                                        jsxRuntimeExports.jsx(CornerUpRight, {
                                          size: 12
                                        }),
                                        jsxRuntimeExports.jsxs("span", {
                                          children: [
                                            "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ",
                                            gn.fwdName
                                          ]
                                        })
                                      ]
                                    }),
                                    Dr.reply_to_id && jsxRuntimeExports.jsxs("div", {
                                      onClick: () => Xr(Dr.reply_to_id),
                                      style: {
                                        padding: "6px 8px",
                                        background: sa ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.05)",
                                        borderLeft: sa ? "3px solid white" : "3px solid #eb2525",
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
                                          children: ((_a = Kn.get(Dr.reply_to_id)) == null ? void 0 : _a.username) || "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
                                        }),
                                        jsxRuntimeExports.jsx("div", {
                                          style: {
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                          },
                                          dangerouslySetInnerHTML: {
                                            __html: formatMessageText(getLiveWorkflowMessagePreview((_b = Kn.get(Dr.reply_to_id)) == null ? void 0 : _b.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435"))
                                          }
                                        })
                                      ]
                                    }),
                                    ja && jsxRuntimeExports.jsx(AudioPlayer, {
                                      src: `${API_URL$9}${Dr.attachment_url}`,
                                      isOut: sa
                                    }),
                                    Dr.attachment_url && !ja && jsxRuntimeExports.jsx("div", {
                                      style: {
                                        marginBottom: Dr.message ? "8px" : "0",
                                        marginTop: Dr.reply_to_id ? "8px" : "0"
                                      },
                                      children: Dr.attachment_url.match(/\.(jpeg|jpg|gif|png)$/i) ? jsxRuntimeExports.jsx("img", {
                                        src: `${API_URL$9}${Dr.attachment_url}`,
                                        style: {
                                          maxWidth: "100%",
                                          borderRadius: "8px",
                                          cursor: "pointer"
                                        },
                                        alt: "img",
                                        onClick: () => wr(`${API_URL$9}${Dr.attachment_url}`)
                                      }) : jsxRuntimeExports.jsxs("a", {
                                        href: `${API_URL$9}${Dr.attachment_url}`,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        style: {
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "10px",
                                          textDecoration: "none",
                                          color: "inherit",
                                          background: sa ? "rgba(255,255,255,0.15)" : "var(--bg-color, #f1f5f9)",
                                          padding: "8px 12px",
                                          borderRadius: "10px",
                                          border: sa ? "none" : "1px solid var(--border-color, #e2e8f0)",
                                          transition: "opacity 0.2s"
                                        },
                                        onMouseEnter: (Ca) => Ca.currentTarget.style.opacity = 0.8,
                                        onMouseLeave: (Ca) => Ca.currentTarget.style.opacity = 1,
                                        children: [
                                          jsxRuntimeExports.jsx("div", {
                                            style: {
                                              width: "36px",
                                              height: "36px",
                                              flexShrink: 0,
                                              background: sa ? "rgba(255,255,255,0.2)" : "white",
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
                                                  color: sa ? "white" : "var(--text-color, #1e293b)"
                                                },
                                                children: Dr.attachment_url.split("/").pop() || "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                                              }),
                                              jsxRuntimeExports.jsx("div", {
                                                style: {
                                                  fontSize: "11px",
                                                  color: sa ? "rgba(255,255,255,0.8)" : "var(--text-secondary, #64748b)",
                                                  marginTop: "2px"
                                                },
                                                children: "\u0424\u0430\u0439\u043B"
                                              })
                                            ]
                                          })
                                        ]
                                      })
                                    }),
                                    ta && !ja && jsxRuntimeExports.jsx(LiveWorkflowInvitationCard, {
                                      message: gn.cleanText
                                    }),
                                    gn.cleanText && !ja && !ta && jsxRuntimeExports.jsx(motion.div, {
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
                                      style: {
                                        whiteSpace: "pre-wrap",
                                        wordBreak: "break-word"
                                      },
                                      dangerouslySetInnerHTML: {
                                        __html: formatMessageText(gn.cleanText)
                                      }
                                    }, gn.cleanText),
                                    Dr.reactions && jsxRuntimeExports.jsx("div", {
                                      style: {
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "4px",
                                        marginTop: "6px",
                                        marginBottom: "2px"
                                      },
                                      children: getReactionGroups(Dr.reactions, d).map(({ emoji: Ca, count: rs, hasMyReaction: is }) => jsxRuntimeExports.jsxs("button", {
                                        onClick: (Sn) => {
                                          Sn.stopPropagation(), ur(Dr.id, Ca);
                                        },
                                        style: {
                                          display: "inline-flex",
                                          alignItems: "center",
                                          gap: "4px",
                                          background: sa ? is ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.12)" : is ? "rgba(235, 37, 37, 0.08)" : "rgba(0, 0, 0, 0.04)",
                                          border: "none",
                                          borderRadius: "999px",
                                          padding: "2px 6px",
                                          fontSize: "11px",
                                          color: sa ? "#ffffff" : is ? "#eb2525" : "inherit",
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
                                              src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(Ca).map((Sn) => Sn.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                                              alt: Ca,
                                              style: {
                                                width: "16px",
                                                height: "16px",
                                                verticalAlign: "middle"
                                              },
                                              onError: (Sn) => {
                                                Sn.currentTarget.style.display = "none", Sn.currentTarget.outerHTML = Ca;
                                              }
                                            })
                                          }),
                                          rs > 1 && jsxRuntimeExports.jsx("span", {
                                            children: rs
                                          })
                                        ]
                                      }, Ca))
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      className: "msg-meta",
                                      children: [
                                        jsxRuntimeExports.jsx("span", {
                                          children: Yr(Dr.created_at)
                                        }),
                                        sa && jsxRuntimeExports.jsx("span", {
                                          style: {
                                            marginLeft: 4
                                          },
                                          children: Dr.is_read ? jsxRuntimeExports.jsx(CheckCheck, {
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
                              ]
                            })
                          }, "bubble-container")
                        ]
                      }, Dr.id);
                    })
                  }),
                  jsxRuntimeExports.jsx("div", {
                    ref: Ms
                  }),
                  jsxRuntimeExports.jsx(AnimatePresence, {
                    children: jr && jsxRuntimeExports.jsx(motion.button, {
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
                        var _a;
                        return (_a = Ms.current) == null ? void 0 : _a.scrollIntoView({
                          behavior: "smooth"
                        });
                      },
                      style: {
                        position: "absolute",
                        bottom: Zr ? "130px" : "76px",
                        right: "20px",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        background: "rgba(255, 255, 255, 0.9)",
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
                      onMouseEnter: (zt) => {
                        zt.currentTarget.style.background = "#ffffff", zt.currentTarget.style.transform = "scale(1.05)";
                      },
                      onMouseLeave: (zt) => {
                        zt.currentTarget.style.background = "rgba(255, 255, 255, 0.9)", zt.currentTarget.style.transform = "scale(1)";
                      },
                      children: jsxRuntimeExports.jsx(ArrowDown, {
                        size: 20
                      })
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                className: "chat-input-bar",
                children: Zr ? jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    padding: "6px 8px"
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
                        Hr.length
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
                          onClick: Sa,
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
                          onMouseEnter: (zt) => zt.currentTarget.style.opacity = 0.9,
                          onMouseLeave: (zt) => zt.currentTarget.style.opacity = 1,
                          children: [
                            jsxRuntimeExports.jsx(Copy, {
                              size: 14
                            }),
                            " \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: () => Ft(true),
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
                          onMouseEnter: (zt) => zt.currentTarget.style.opacity = 0.9,
                          onMouseLeave: (zt) => zt.currentTarget.style.opacity = 1,
                          children: [
                            jsxRuntimeExports.jsx(CornerUpRight, {
                              size: 14
                            }),
                            " \u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C"
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: pa,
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
                          onMouseEnter: (zt) => zt.currentTarget.style.opacity = 0.9,
                          onMouseLeave: (zt) => zt.currentTarget.style.opacity = 1,
                          children: [
                            jsxRuntimeExports.jsx(Trash2, {
                              size: 14
                            }),
                            " \u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: Ma,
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
                            fontWeight: 600,
                            transition: "background 0.2s"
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
                }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                  children: [
                    Wr && jsxRuntimeExports.jsxs("div", {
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
                                __html: formatMessageText(getLiveWorkflowMessagePreview(Wr.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435"))
                              }
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: () => Pr(null),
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
                    Ir && jsxRuntimeExports.jsxs("div", {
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
                                __html: formatMessageText(getLiveWorkflowMessagePreview(Ir.message, ""))
                              }
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: () => {
                            zr(null), me("");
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
                    be && jsxRuntimeExports.jsxs("div", {
                      className: "file-preview",
                      children: [
                        jsxRuntimeExports.jsx(Paperclip, {
                          size: 14
                        }),
                        " \u0412\u044B\u0431\u0440\u0430\u043D \u0444\u0430\u0439\u043B: ",
                        be.name,
                        jsxRuntimeExports.jsx("button", {
                          onClick: () => Ae(null),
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
                    se && !or && jsxRuntimeExports.jsx("div", {
                      className: "emoji-picker-container",
                      children: jsxRuntimeExports.jsx(EmojiPicker$1, {
                        onEmojiClick: (zt) => {
                          var _a;
                          me((Dr) => Dr + zt.emoji), (_a = Dn.current) == null ? void 0 : _a.focus();
                        },
                        theme: f,
                        emojiStyle: "apple"
                      })
                    }),
                    or ? jsxRuntimeExports.jsxs("div", {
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
                            ar,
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
                              onClick: aa,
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
                              onClick: ha,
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
                        onSubmit: qe,
                        className: "chat-input-form",
                        children: [
                          jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "icon-btn",
                            onClick: () => oe(!se),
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
                                onChange: (zt) => {
                                  zt.target.files && zt.target.files.length > 0 && (E(zt.target.files[0]), A(true), zt.target.value = null);
                                }
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("textarea", {
                            ref: Dn,
                            placeholder: "\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043E\u0442\u0432\u0435\u0442...",
                            value: ge,
                            onChange: fa,
                            onKeyDown: ct,
                            onPaste: Xe,
                            disabled: $t,
                            style: {
                              flex: 1,
                              background: "transparent",
                              border: "none",
                              color: "var(--text-color)",
                              fontSize: "15px",
                              outline: "none",
                              fontFamily: EMOJI_FONT_STACK,
                              resize: "none",
                              height: "36px",
                              minHeight: "36px",
                              maxHeight: "120px",
                              lineHeight: "1.4",
                              overflowY: "auto",
                              padding: "6px 4px 6px 0",
                              boxShadow: "none"
                            }
                          }),
                          jsxRuntimeExports.jsx(AnimatePresence, {
                            mode: "wait",
                            children: Rn ? jsxRuntimeExports.jsx(motion.button, {
                              type: "submit",
                              className: "chat-send-btn",
                              disabled: $t,
                              onPointerDown: (zt) => {
                                ie.current = setTimeout(() => {
                                  xe(true);
                                }, 500);
                              },
                              onPointerUp: () => clearTimeout(ie.current),
                              onPointerLeave: () => clearTimeout(ie.current),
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
                              onClick: Vn,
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
              })
            ]
          }) : jsxRuntimeExports.jsxs("div", {
            className: "chat-empty-state",
            children: [
              jsxRuntimeExports.jsx(MessageSquare, {
                size: 64
              }),
              jsxRuntimeExports.jsx("h3", {
                children: "\u041F\u0430\u043D\u0435\u043B\u044C \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430 \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0439 \u0441\u0432\u044F\u0437\u0438"
              }),
              jsxRuntimeExports.jsx("p", {
                children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0441\u043B\u0435\u0432\u0430, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u0438 \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044E."
              })
            ]
          })
        }),
        Te && jsxRuntimeExports.jsx("div", {
          className: "modal-overlay",
          onClick: () => Ie(false),
          children: jsxRuntimeExports.jsxs("div", {
            className: "new-chat-modal",
            onClick: (zt) => zt.stopPropagation(),
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "modal-header",
                children: [
                  jsxRuntimeExports.jsx("h3", {
                    children: "\u041D\u0430\u0447\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0447\u0430\u0442"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: "modal-close-btn",
                    onClick: () => Ie(false),
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 18
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                className: "modal-search-area",
                children: jsxRuntimeExports.jsxs("div", {
                  className: "search-wrapper",
                  children: [
                    jsxRuntimeExports.jsx(Search$1, {
                      size: 14
                    }),
                    jsxRuntimeExports.jsx("input", {
                      type: "text",
                      placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E email, \u0438\u043C\u0435\u043D\u0438, \u0444\u0430\u043C\u0438\u043B\u0438\u0438...",
                      value: $e,
                      onChange: (zt) => Pe(zt.target.value),
                      onKeyDown: Aa,
                      autoFocus: true
                    })
                  ]
                })
              }),
              jsxRuntimeExports.jsx("div", {
                className: "modal-users-list",
                children: qn.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    color: "var(--text-secondary)",
                    padding: "20px",
                    fontSize: "13px"
                  },
                  children: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B."
                }) : qn.map((zt, Dr) => {
                  const gn = zt.full_name ? zt.full_name.substring(0, 2).toUpperCase() : zt.username ? zt.username.substring(0, 2).toUpperCase() : "?", ta = [
                    zt.email,
                    zt.first_name || zt.last_name ? `${zt.first_name || ""} ${zt.last_name || ""}`.trim() : null
                  ].filter(Boolean).join(" \u2022 ") || `@${zt.username}`, sa = Dr === dn;
                  return jsxRuntimeExports.jsxs("button", {
                    id: `new-chat-user-${Dr}`,
                    className: `modal-user-item ${sa ? "focused" : ""}`,
                    onClick: () => un(zt),
                    style: sa ? {
                      background: "rgba(59, 130, 246, 0.08)",
                      border: "1.5px solid #3b82f6"
                    } : {},
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "modal-user-avatar",
                        children: gn
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "modal-user-info",
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            className: "modal-user-name",
                            children: jsxRuntimeExports.jsx(UserProfileLink, {
                              userId: zt.id,
                              username: zt.username,
                              displayName: zt.full_name || zt.username
                            })
                          }),
                          jsxRuntimeExports.jsx("span", {
                            className: "modal-user-details",
                            children: ta
                          })
                        ]
                      })
                    ]
                  }, zt.id);
                })
              })
            ]
          })
        }),
        M && jsxRuntimeExports.jsx(CreateGroupModal, {
          isOpen: M,
          onClose: () => T(false),
          onCreated: (zt) => {
            T(false), Be(), ne("group"), ce(zt.id), ue(zt.name), Ne("group", zt.id, true);
          }
        }),
        D && le && jsxRuntimeExports.jsx(GroupMembersModal, {
          isOpen: D,
          onClose: () => O(false),
          groupId: le,
          onGroupDeleted: () => {
            O(false), ce(null), ne(null), g([]), Be();
          },
          onLeave: () => {
            O(false), ce(null), ne(null), g([]), Be();
          }
        }),
        Bt && jsxRuntimeExports.jsx("div", {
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
          onClick: () => gr(false),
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
              fontFamily: EMOJI_FONT_STACK
            },
            onClick: (zt) => zt.stopPropagation(),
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
                      Jr.length,
                      ")"
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    onClick: () => gr(false),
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
                children: Jr.map((zt) => {
                  const Dr = getLiveWorkflowMessagePreview(zt.message, zt.attachment_url ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435" : "");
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
                            children: zt.username || (zt.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C")
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: new Date(zt.created_at).toLocaleString("ru-RU", {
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
                          __html: formatMessageText(Dr)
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
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => he(zt.id),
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
                              gr(false), Xr(zt.id);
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
                  }, zt.id);
                })
              })
            ]
          })
        })
      ]
    });
  };
}
