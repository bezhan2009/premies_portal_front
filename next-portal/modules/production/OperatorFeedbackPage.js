// Recovered from the production release. Shared dependencies are bound once.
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
  __activPhotoCompress,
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
        const Ut = localStorage.getItem("access_token");
        if (!Ut) return 0;
        const Br = JSON.parse(atob(Ut.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return Number(Br.user_id || 0);
      } catch {
        return 0;
      }
    })(), { theme: f } = useThemeStore(), [p, m] = reactExports.useState(0), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(null), [j, w] = reactExports.useState([]), [S, C] = reactExports.useState([]), [_, R] = reactExports.useState(null), [D, T] = reactExports.useState(false), [O, M] = reactExports.useState(false), [H, Y] = reactExports.useState([]), [ee, ne] = reactExports.useState(null), [ie, se] = reactExports.useState(null), [fe, de] = reactExports.useState(""), [he, Ae] = reactExports.useState(""), [ce, oe] = reactExports.useState(false), [pe, ue] = reactExports.useState(false), le = reactExports.useRef(null), [ve, ge] = reactExports.useState(null), [be, Ee] = reactExports.useState(""), [_e, xe] = reactExports.useState("support"), [Se, je] = reactExports.useState([]), [Te, Ie] = reactExports.useState(""), [ke, $e] = reactExports.useState(false), [ct, jt] = reactExports.useState(false), [St, it] = reactExports.useState(false), [Ft, kt] = reactExports.useState(false), [pr, Ir] = reactExports.useState(null), [vr, zt] = reactExports.useState(null), [or, _r] = reactExports.useState(false), [$t, ir] = reactExports.useState({
      visible: false,
      x: 0,
      y: 0,
      target: null,
      type: ""
    }), Pr = reactExports.useRef(null), [rr, wr] = reactExports.useState(false), [Tr, cr] = reactExports.useState(null), [xr, Ur] = reactExports.useState(null), [er, mr] = reactExports.useState(false), [nr, yr] = reactExports.useState(0), rn = reactExports.useRef(null), mn = reactExports.useRef([]), Gn = reactExports.useRef(null), [Qn, bn] = reactExports.useState([]), [ta, ia] = reactExports.useState([]), [la, oa] = reactExports.useState([]), [Ja, Va] = reactExports.useState(0), [Ca, wa] = reactExports.useState(true), [Xe, Sr] = reactExports.useState(false), [Yr, Fr] = reactExports.useState([]), [xn, lr] = reactExports.useState(false), [Nr, Yt] = reactExports.useState(false), [ar, Rr] = reactExports.useState(""), [Mr, Cn] = reactExports.useState(false), [Rn, jr] = reactExports.useState(null), [dr, Hr] = reactExports.useState(null), [sr, Zr] = reactExports.useState([]), [fn, tr] = reactExports.useState(-1), [fr, tn] = reactExports.useState(-1), pn = (Ut) => {
      Fr((Br) => {
        const Jn = Br.includes(Ut) ? Br.filter((Zn) => Zn !== Ut) : [
          ...Br,
          Ut
        ];
        return Jn.length === 0 && lr(false), Jn;
      });
    }, zr = () => {
      lr(false), Fr([]);
    }, [wn, ea] = reactExports.useState([]), [fa, Pa] = reactExports.useState(false), ns = (Ut) => {
      ea((Br) => {
        const Jn = Br.includes(Ut) ? Br.filter((Zn) => Zn !== Ut) : [
          ...Br,
          Ut
        ];
        return Jn.length === 0 && Pa(false), Jn;
      });
    }, ts = () => {
      Pa(false), ea([]);
    }, ls = (Ut, Br = "success") => {
      jr({
        message: Ut,
        type: Br
      }), setTimeout(() => jr(null), 3e3);
    };
    reactExports.useEffect(() => {
      tr(-1);
    }, [
      ar,
      Nr
    ]), reactExports.useEffect(() => {
      if (fn >= 0) {
        const Ut = document.getElementById(`fwd-thread-${fn}`);
        Ut && Ut.scrollIntoView({
          block: "nearest"
        });
      }
    }, [
      fn
    ]), reactExports.useEffect(() => {
      tn(-1);
    }, [
      Te,
      ke
    ]), reactExports.useEffect(() => {
      if (fr >= 0) {
        const Ut = document.getElementById(`new-chat-user-${fr}`);
        Ut && Ut.scrollIntoView({
          block: "nearest"
        });
      }
    }, [
      fr
    ]), reactExports.useEffect(() => {
      if (Rn) {
        const Ut = setTimeout(() => {
          jr(null);
        }, 4500);
        return () => clearTimeout(Ut);
      }
    }, [
      Rn
    ]), reactExports.useEffect(() => {
      ke || (Ie(""), tn(-1));
    }, [
      ke
    ]);
    const $s = (Ut) => {
      Zr((Br) => Br.some((Jn) => Jn.id === Ut.id && Jn.chatType === Ut.chatType) ? Br.filter((Jn) => !(Jn.id === Ut.id && Jn.chatType === Ut.chatType)) : [
        ...Br,
        Ut
      ]);
    }, Sn = (Ut) => {
      ra.length !== 0 && (Ut.key === "ArrowDown" ? (Ut.preventDefault(), tr((Br) => (Br + 1) % ra.length)) : Ut.key === "ArrowUp" ? (Ut.preventDefault(), tr((Br) => (Br - 1 + ra.length) % ra.length)) : Ut.key === "Enter" && (Ut.preventDefault(), fn >= 0 && fn < ra.length && $s(ra[fn])));
    }, pa = (Ut) => {
      Wn.length !== 0 && (Ut.key === "ArrowDown" ? (Ut.preventDefault(), tn((Br) => (Br + 1) % Wn.length)) : Ut.key === "ArrowUp" ? (Ut.preventDefault(), tn((Br) => (Br - 1 + Wn.length) % Wn.length)) : Ut.key === "Enter" && (Ut.preventDefault(), fr >= 0 && fr < Wn.length && un(Wn[fr])));
    }, ga = async () => {
      if (sr.length === 0) return;
      const Ut = {
        headers: {
          Authorization: `Bearer ${i}`
        }
      }, Br = [
        ...Yr
      ].sort((gn, Jn) => gn - Jn);
      kt(true);
      try {
        for (const gn of sr) for (const Jn of Br) {
          const Zn = h.find((Na) => Na.id === Jn);
          if (!Zn) continue;
          let Ra = "";
          if (Zn.message) if (Zn.message.startsWith("<!--fwd:") || Zn.message.startsWith("\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ")) Ra = Zn.message;
          else {
            let os = Zn.username || (Zn.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C");
            Ra = `${`${`<!--fwd:${Zn.user_id || 0}:${os}-->`}\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ${os}:
`}${Zn.message}`;
          }
          else {
            let Na = Zn.username || (Zn.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C");
            Ra = `${`<!--fwd:${Zn.user_id || 0}:${Na}-->`}\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E \u043E\u0442 ${Na}`;
          }
          const Xr = {
            message: Ra,
            attachment_url: Zn.attachment_url || "",
            recipient_id: gn.chatType === "direct" ? gn.id : 0,
            reply_to_id: null
          };
          await axios.post(`${API_URL$9}/api/feedback`, Xr, Ut);
        }
        lr(false), Fr([]), Yt(false), Zr([]), sr.length === 1 && sr[0].chatType === "direct" && Vr(sr[0].id, sr[0].name);
      } catch (gn) {
        console.error(gn);
      } finally {
        kt(false);
      }
    }, Yn = reactExports.useMemo(() => {
      const Ut = [];
      return j.forEach((Br) => {
        Ut.push({
          id: Br.user_id,
          name: Br.username || "\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438",
          chatType: "support"
        });
      }), H.forEach((Br) => {
        Ut.push({
          id: Br.user_id,
          name: Br.username || "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
          chatType: "direct"
        });
      }), Ut;
    }, [
      j,
      H
    ]), ra = reactExports.useMemo(() => Yn.filter((Ut) => Ut.name.toLowerCase().includes(ar.toLowerCase())), [
      Yn,
      ar
    ]), ca = async () => {
      Hr({
        message: `\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C ${Yr.length} \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439?`,
        onConfirm: async () => {
          Hr(null);
          const Ut = {
            headers: {
              Authorization: `Bearer ${i}`
            }
          };
          kt(true);
          let Br = 0, gn = 0;
          try {
            for (const Jn of Yr) try {
              await axios.delete(`${API_URL$9}/api/feedback/${Jn}`, Ut), Br++;
            } catch (Zn) {
              Zn.response && Zn.response.status === 403 && gn++;
            }
            lr(false), Fr([]), Ne(ee, ie), ee === "support" ? hr() : ee === "direct" && Wr(), gn > 0 ? ls(`\u0423\u0434\u0430\u043B\u0435\u043D\u043E ${Br} \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439. ${gn} \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439 \u0434\u0440\u0443\u0433\u0438\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u043D\u0435\u043B\u044C\u0437\u044F \u0443\u0434\u0430\u043B\u0438\u0442\u044C.`, "error") : ls("\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B");
          } catch (Jn) {
            console.error("Error bulk deleting messages:", Jn), ls("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439", "error");
          } finally {
            kt(false);
          }
        }
      });
    }, da = () => {
      const Br = h.filter((gn) => Yr.includes(gn.id)).sort((gn, Jn) => gn.id - Jn.id).map((gn) => gn.message || "").filter(Boolean).join(`
`);
      navigator.clipboard.writeText(Br), zr();
    }, [La, Ta] = reactExports.useState(false), [Xa, Wa] = reactExports.useState(""), [as, As] = reactExports.useState(null), [qs, Ws] = reactExports.useState(false), ri = reactExports.useRef(null), Us = reactExports.useRef(null), Ts = reactExports.useRef(null), [rs, ys] = reactExports.useState(false), Ln = reactExports.useRef(null), Ue = (Ut) => {
      Ut && (Ut.style.height = "auto", Ut.style.height = `${Math.min(Ut.scrollHeight, 120)}px`);
    };
    reactExports.useEffect(() => {
      Ln.current && Ue(Ln.current);
    }, [
      he
    ]);
    const ot = (Ut) => {
      Ut.key === "Enter" && !Ut.shiftKey && (Ut.preventDefault(), Ge(Ut));
    }, dt = reactExports.useMemo(() => ({
      headers: {
        Authorization: `Bearer ${i}`
      }
    }), [
      i
    ]);
    reactExports.useEffect(() => {
      const Ut = (Br) => {
        Pr.current && Pr.current.contains(Br.target) || (ir((gn) => gn.visible ? {
          visible: false,
          x: 0,
          y: 0,
          target: null,
          type: ""
        } : gn), wr(false));
      };
      return window.addEventListener("mousedown", Ut), () => window.removeEventListener("mousedown", Ut);
    }, []), reactExports.useEffect(() => {
      try {
        const Ut = JSON.parse(localStorage.getItem("pinned_chats") || "[]"), Br = JSON.parse(localStorage.getItem("muted_chats") || "[]");
        bn(Ut), ia(Br);
      } catch (Ut) {
        console.error(Ut);
      }
    }, []);
    const Be = reactExports.useCallback(async () => {
      if (i) try {
        const Br = (await axios.get(`${API_URL$9}/api/groups`, dt)).data || [];
        C((gn) => areChatItemsSame(gn, Br) ? gn : Br);
      } catch (Ut) {
        console.error("Error fetching groups:", Ut);
      }
    }, [
      dt,
      i
    ]), ze = reactExports.useCallback(async (Ut) => {
      if (!(!Ut || !i)) try {
        const Br = await axios.get(`${API_URL$9}/api/groups/${Ut}`, dt);
        R(Br.data);
      } catch (Br) {
        console.error("Error loading group details:", Br);
      }
    }, [
      dt,
      i
    ]), et = reactExports.useCallback(async () => {
      try {
        const Br = (await axios.get(`${API_URL$9}/users/emails`, dt)).data.users || [];
        je((gn) => areChatItemsSame(gn, Br) ? gn : Br);
      } catch (Ut) {
        console.error("Error fetching users:", Ut);
      }
    }, [
      dt
    ]), Bt = reactExports.useCallback(async () => {
      try {
        const Ut = await axios.get(`${API_URL$9}/api/feedback/unread-count`, dt);
        m(Ut.data.unread_count || 0);
      } catch (Ut) {
        console.error("Error fetching total unread:", Ut);
      }
    }, [
      dt
    ]), hr = reactExports.useCallback(async (Ut = false) => {
      Ut && it(true);
      try {
        const gn = (await axios.get(`${API_URL$9}/api/feedback/threads`, dt)).data || [];
        w((Jn) => areChatItemsSame(Jn, gn) ? Jn : gn);
      } catch (Br) {
        console.error("Error fetching support threads:", Br);
      } finally {
        Ut && it(false);
      }
    }, [
      dt
    ]), Wr = reactExports.useCallback(async (Ut = false) => {
      Ut && it(true);
      try {
        const gn = (await axios.get(`${API_URL$9}/api/feedback/direct-threads`, dt)).data || [];
        Y((Jn) => areChatItemsSame(Jn, gn) ? Jn : gn);
      } catch (Br) {
        console.error("Error fetching direct threads:", Br);
      } finally {
        Ut && it(false);
      }
    }, [
      dt
    ]), jn = reactExports.useCallback(async (Ut, Br) => {
      if (!(!Br || !i)) try {
        const gn = Ut === "group" ? `${API_URL$9}/api/groups/${Br}/pins` : Ut === "support" ? `${API_URL$9}/api/feedback/pins?userId=${Br}` : `${API_URL$9}/api/feedback/pins?chatWith=${Br}`, Zn = (await axios.get(gn, dt)).data || [];
        oa((Ra) => areChatItemsSame(Ra, Zn) ? Ra : Zn);
      } catch (gn) {
        console.error("Error fetching pinned messages:", gn);
      }
    }, [
      dt,
      i
    ]), Me = async (Ut) => {
      var _a, _b;
      try {
        ee === "group" ? await axios.post(`${API_URL$9}/api/groups/${ie}/messages/${Ut}/pin`, {}, dt) : await axios.post(`${API_URL$9}/api/feedback/${Ut}/pin`, {}, dt), Ne(ee, ie), jn(ee, ie), Va(0), wa(true);
      } catch (Br) {
        const gn = ((_b = (_a = Br.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435";
        ls(gn, "error");
      }
    }, ye = async (Ut) => {
      var _a, _b;
      try {
        ee === "group" ? await axios.post(`${API_URL$9}/api/groups/${ie}/messages/${Ut}/unpin`, {}, dt) : await axios.post(`${API_URL$9}/api/feedback/${Ut}/unpin`, {}, dt), Ne(ee, ie), jn(ee, ie);
      } catch (Br) {
        const gn = ((_b = (_a = Br.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435";
        ls(gn, "error");
      }
    }, Ce = (Ut) => {
      Hr({
        message: "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u044D\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435?",
        onConfirm: () => {
          Hr(null), Me(Ut);
        }
      });
    }, Ne = reactExports.useCallback(async (Ut, Br, gn = false) => {
      if (Br) {
        gn && jt(true);
        try {
          let Jn = Ut === "group" ? `${API_URL$9}/api/groups/${Br}/messages` : Ut === "support" ? `${API_URL$9}/api/feedback?userId=${Br}` : `${API_URL$9}/api/feedback?chatWith=${Br}`;
          const Ra = (await axios.get(Jn, dt)).data || [];
          g((Xr) => {
            if (Xr.length > 0 && Ra.length > Xr.length) {
              const Na = Ra[Ra.length - 1];
              if (!ta.includes(Br) && (Ut === "support" && !Na.is_operator || Ut === "direct" && Na.user_id !== d) && "Notification" in window) if (Notification.permission === "granted") {
                const us = new Notification(`\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043E\u0442 ${Na.username || "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F"}`, {
                  body: getLiveWorkflowMessagePreview(Na.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435")
                });
                us.onclick = () => window.focus();
              } else Notification.permission !== "denied" && Notification.requestPermission();
            }
            return areChatItemsSame(Xr, Ra) ? Xr : Ra;
          });
        } catch (Jn) {
          console.error("Error fetching messages:", Jn);
        } finally {
          gn && jt(false);
        }
      }
    }, [
      dt,
      ta,
      d
    ]), De = reactExports.useCallback(async (Ut, Br) => {
      if (Br) try {
        if (Ut === "group") await axios.post(`${API_URL$9}/api/groups/${Br}/mark-read`, {}, dt), Be();
        else {
          const gn = Ut === "direct" ? {
            chat_with: Br
          } : {
            user_id: Br
          };
          await axios.post(`${API_URL$9}/api/feedback/mark-read`, gn, dt), Ut === "support" ? hr() : Ut === "direct" && Wr();
        }
        Bt();
      } catch (gn) {
        console.error("Error marking read:", gn);
      }
    }, [
      hr,
      Wr,
      Bt
    ]), Ve = (Ut = "smooth") => {
      var _a;
      !La && !as && ((_a = ri.current) == null ? void 0 : _a.scrollIntoView({
        behavior: Ut
      }));
    };
    reactExports.useEffect(() => {
      const Br = new URLSearchParams(window.location.search).get("tab");
      xe(Br === "groups" ? "groups" : Br === "direct" ? "direct" : "support"), et(), hr(true), Wr(false), Be(), Bt(), axios.get(`${API_URL$9}/users/id-by-username?username=mbarotov`, dt).then((gn) => {
        if (gn.data && gn.data.id) {
          const Jn = gn.data.id, Zn = gn.data.full_name || gn.data.username || "mbarotov";
          w((Ra) => Ra.some((Xr) => Xr.user_id === Jn) ? Ra : [
            ...Ra,
            {
              user_id: Jn,
              username: Zn,
              message: "\u0427\u0430\u0442 \u0441 \u0442\u0435\u0445. \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u043E\u0439",
              unread_count: 0,
              last_message_at: (/* @__PURE__ */ new Date()).toISOString()
            }
          ]);
        }
      }).catch((gn) => console.error("Could not fetch mbarotov ID:", gn));
    }, [
      hr,
      Wr,
      et,
      Bt
    ]), reactExports.useEffect(() => {
      const Ut = setInterval(() => {
        document.hidden || ee && ie && (Ne(ee, ie), jn(ee, ie), ee === "group" && ze(ie));
      }, 9e3), Br = setInterval(() => {
        document.hidden || (hr(), Wr(), Be(), Bt());
      }, 18e3);
      return () => {
        clearInterval(Ut), clearInterval(Br);
      };
    }, [
      ee,
      ie,
      Ne,
      jn,
      ze,
      Be,
      hr,
      Wr,
      Bt
    ]), reactExports.useEffect(() => {
      ee && ie && (Ve("auto"), jn(ee, ie)), zr(), ts(), As(null), Ws(false), Ln.current && Ln.current.focus();
    }, [
      ee,
      ie,
      or
    ]), reactExports.useEffect(() => {
      const Ut = (Br) => {
        var _a;
        !ie && !ee || ((_a = window.getSelection()) == null ? void 0 : _a.toString()) || Br.target.closest('input, textarea, button, select, option, a, [role="button"], .reaction-picker, .reaction-btn, .context-menu, .modal, .chat-selection-checkbox, .sidebar, .menu-item, .modal-overlay, .emoji-picker-container, .emoji-picker-container *') || Ln.current && Ln.current.focus();
      };
      return document.addEventListener("click", Ut), () => document.removeEventListener("click", Ut);
    }, [
      ie,
      ee
    ]), reactExports.useEffect(() => {
      if (!Ft && !er && Ln.current) {
        const Ut = setTimeout(() => {
          var _a;
          (_a = Ln.current) == null ? void 0 : _a.focus();
        }, 30);
        return () => clearTimeout(Ut);
      }
    }, [
      Ft,
      er
    ]), reactExports.useEffect(() => {
      ee && ie && (De(ee, ie), setTimeout(() => Ve("smooth"), 50));
    }, [
      h.length,
      De,
      as,
      La
    ]);
    const Ze = (Ut) => {
      const { scrollTop: Br, scrollHeight: gn, clientHeight: Jn } = Ut.target;
      Cn(gn - Br - Jn > 300), ys(true), Ts.current && clearTimeout(Ts.current), Ts.current = setTimeout(() => {
        ys(false);
      }, 1400);
    };
    reactExports.useEffect(() => () => {
      Ts.current && clearTimeout(Ts.current);
    }, []);
    const Ge = async (Ut) => {
      if (Ut.preventDefault(), !he.trim() && !ve || !ie || !ee) return;
      if (kt(true), xr) {
        try {
          ee === "group" ? await axios.put(`${API_URL$9}/api/groups/${ie}/messages/${xr.id}`, {
            message: he.trim()
          }, dt) : await axios.put(`${API_URL$9}/api/feedback/${xr.id}`, {
            message: he.trim()
          }, dt), Ur(null), Ae(""), Ne(ee, ie);
        } catch (gn) {
          console.error("Error editing message:", gn);
        } finally {
          kt(false), Ln.current && (Ln.current.style.height = "36px");
        }
        return;
      }
      let Br = "";
      try {
        if (ve) {
          const Ra = new FormData();
          Ra.append("file", (await __activPhotoCompress(ve))), Br = (await axios.post(`${API_URL$9}/api/feedback/upload`, Ra, {
            headers: {
              Authorization: `Bearer ${i}`,
              "Content-Type": "multipart/form-data"
            }
          })).data.url;
        }
        let gn = ee === "direct" ? {
          message: he.trim(),
          attachment_url: Br,
          recipient_id: ie,
          reply_to_id: Tr ? Tr.id : null
        } : ee === "group" ? {
          message: he.trim(),
          attachment_url: Br,
          reply_to_id: Tr ? Tr.id : null
        } : {
          message: he.trim(),
          attachment_url: Br,
          user_id: ie,
          reply_to_id: Tr ? Tr.id : null
        }, Jn = ee === "group" ? `${API_URL$9}/api/groups/${ie}/messages` : `${API_URL$9}/api/feedback`;
        const Zn = await axios.post(Jn, gn, dt);
        g((Ra) => [
          ...Ra,
          Zn.data
        ]), Ae(""), ge(null), cr(null), oe(false), setTimeout(Ve, 50), ee === "support" ? hr() : ee === "direct" ? Wr() : ee === "group" && Be();
      } catch (gn) {
        console.error("Error sending message:", gn);
      } finally {
        kt(false), Ln.current && (Ln.current.style.height = "36px");
      }
    }, Ye = (Ut) => {
      Ut.clipboardData.files && Ut.clipboardData.files.length > 0 && (Ut.preventDefault(), E(Ut.clipboardData.files[0]), A(true));
    }, Rt = async (Ut, Br) => {
      if (A(false), !!Ut) {
        kt(true);
        try {
          const gn = new FormData();
          gn.append("file", (await __activPhotoCompress(Ut)));
          const Zn = (await axios.post(`${API_URL$9}/api/feedback/upload`, gn, {
            headers: {
              Authorization: `Bearer ${i}`,
              "Content-Type": "multipart/form-data"
            }
          })).data.url;
          let Ra = ee === "direct" ? {
            message: Br.trim(),
            attachment_url: Zn,
            recipient_id: ie,
            reply_to_id: Tr ? Tr.id : null
          } : ee === "group" ? {
            message: Br.trim(),
            attachment_url: Zn,
            reply_to_id: Tr ? Tr.id : null
          } : {
            message: Br.trim(),
            attachment_url: Zn,
            user_id: ie,
            reply_to_id: Tr ? Tr.id : null
          }, Xr = ee === "group" ? `${API_URL$9}/api/groups/${ie}/messages` : `${API_URL$9}/api/feedback`;
          const Na = await axios.post(Xr, Ra, dt);
          g((os) => [
            ...os,
            Na.data
          ]), cr(null), setTimeout(Ve, 50), ee === "support" ? hr() : ee === "direct" ? Wr() : ee === "group" && Be();
        } catch (gn) {
          console.error("Error sending pasted file:", gn);
        } finally {
          kt(false), E(null);
        }
      }
    }, ur = async (Ut) => {
      try {
        ee === "group" ? await axios.delete(`${API_URL$9}/api/groups/${ie}/messages/${Ut}`, dt) : await axios.delete(`${API_URL$9}/api/feedback/${Ut}`, dt), Ne(ee, ie), ee === "support" ? hr() : ee === "direct" ? Wr() : ee === "group" && Be();
      } catch (Br) {
        console.error("Error deleting message:", Br);
      }
    }, gr = async (Ut, Br) => {
      try {
        const gn = h.find((Na) => Na.id === Ut);
        if (!gn) return;
        const Zn = parseMessageReactions(gn.reactions)[d];
        let Ra = Br;
        Zn === Br && (Ra = "");
        let Xr;
        ee === "group" ? Xr = await axios.post(`${API_URL$9}/api/groups/${ie}/messages/${Ut}/react`, {
          emoji: Ra
        }, dt) : Xr = await axios.post(`${API_URL$9}/api/feedback/${Ut}/react`, {
          emoji: Ra
        }, dt), g((Na) => Na.map((os) => os.id === Ut ? {
          ...os,
          reactions: Xr.data.reactions
        } : os));
      } catch (gn) {
        console.error("Error setting reaction:", gn);
      }
    }, Or = async (Ut) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u0447\u0430\u0442?")) try {
        let Br = `${API_URL$9}/api/feedback/chat`;
        _e === "direct" ? Br += `?chatWith=${Ut}` : Br += `?userId=${Ut}`, await axios.delete(Br, dt), ie === Ut && (se(null), ne(null), g([])), hr(), Wr(), Bt();
      } catch (Br) {
        console.error("Error deleting chat:", Br);
      }
    }, Jt = async (Ut) => {
      const gn = (_ == null ? void 0 : _.is_announcement) && Number(ie) === Number(Ut) ? "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u043D\u0430\u043B \xAB\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\xBB? \u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0443\u0442 \u0441\u0442\u0435\u0440\u0442\u044B \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430!" : "\u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: \u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443? \u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0443\u0442 \u0441\u0442\u0435\u0440\u0442\u044B \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430!";
      if (window.confirm(gn)) try {
        const Jn = localStorage.getItem("access_token");
        await axios.delete(`${API_URL$9}/api/groups/${Ut}`, {
          headers: {
            Authorization: `Bearer ${Jn}`
          }
        }), ie === Ut && (se(null), ne(null), g([])), typeof Be == "function" && Be();
      } catch (Jn) {
        console.error("Error deleting group:", Jn);
      }
    }, qr = reactExports.useCallback((Ut) => {
      fa ? ns(Ut.id) : (ne(Ut.chatType), se(Ut.id), de(Ut.name), cr(null), Ur(null), Ta(false), Wa(""), Ne(Ut.chatType, Ut.id, true), _r(true));
    }, [
      fa,
      ns,
      Ne
    ]), Vr = (Ut, Br) => {
      if (Ut === 0) return;
      xe("direct"), ne("direct"), se(Ut), de(Br), cr(null), Ur(null), Ta(false), Wa(""), Ne("direct", Ut, true), _r(true), H.some((Jn) => Jn.user_id === Ut) || Y((Jn) => [
        {
          id: Ut,
          user_id: Ut,
          username: Br,
          name: Br,
          message: "",
          last_message_at: (/* @__PURE__ */ new Date()).toISOString(),
          unread_count: 0,
          chatType: "direct"
        },
        ...Jn
      ]);
    }, un = (Ut) => {
      xe("direct"), ne("direct"), se(Ut.id), de(Ut.full_name || Ut.username), cr(null), Ur(null), Ta(false), Wa(""), Ne("direct", Ut.id, true), $e(false), _r(true), H.some((gn) => gn.user_id === Ut.id) || Y((gn) => [
        {
          user_id: Ut.id,
          username: Ut.full_name || Ut.username,
          message: "",
          unread_count: 0,
          last_message_at: (/* @__PURE__ */ new Date()).toISOString()
        },
        ...gn
      ]);
    }, Lr = (Ut, Br, gn) => {
      Ut.preventDefault(), Ut.stopPropagation();
      const Jn = 240, Zn = gn === "message" ? 320 : 150;
      let Ra = Ut.clientX, Xr = Ut.clientY;
      Ra + Jn > window.innerWidth && (Ra = window.innerWidth - Jn - 10), Xr + Zn > window.innerHeight && (Xr = window.innerHeight - Zn - 10), ir({
        visible: true,
        x: Ra,
        y: Xr,
        target: Br,
        type: gn
      });
    }, Mn = (Ut) => {
      bn((Br) => {
        const gn = Br.includes(Ut) ? Br.filter((Jn) => Jn !== Ut) : [
          ...Br,
          Ut
        ];
        return localStorage.setItem("pinned_chats", JSON.stringify(gn)), gn;
      });
    }, Xn = (Ut, Br) => {
      const gn = Number(Ut);
      bn((Jn) => {
        const Zn = Jn.findIndex((Xr) => Number(Xr) === gn);
        if (Zn === -1) return Jn;
        const Ra = [
          ...Jn
        ];
        return Br === "up" && Zn > 0 ? [Ra[Zn], Ra[Zn - 1]] = [
          Ra[Zn - 1],
          Ra[Zn]
        ] : Br === "down" && Zn < Ra.length - 1 && ([Ra[Zn], Ra[Zn + 1]] = [
          Ra[Zn + 1],
          Ra[Zn]
        ]), localStorage.setItem("pinned_chats", JSON.stringify(Ra)), Ra;
      });
    }, $n = (Ut) => {
      ia((Br) => {
        const gn = Br.includes(Ut) ? Br.filter((Jn) => Jn !== Ut) : [
          ...Br,
          Ut
        ];
        return localStorage.setItem("muted_chats", JSON.stringify(gn)), gn;
      });
    }, en = (Ut) => {
      const Br = document.getElementById(`msg-bubble-${Ut}`);
      if (Br) {
        Br.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        const gn = Br.querySelector(".msg-bubble");
        if (gn) {
          const Jn = gn.style.background, Zn = gn.style.border;
          gn.style.transition = "background 0.2s, border-color 0.2s", gn.style.background = "#FFF9C4", gn.style.color = "#1e293b", gn.style.border = "1.5px solid #FFA726", setTimeout(() => {
            gn.style.transition = "background 2s, border-color 2s", gn.style.background = Jn, gn.style.color = "", gn.style.border = Zn;
          }, 200);
        }
      }
    }, Un = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("\u0417\u0430\u043F\u0438\u0441\u044C \u0430\u0443\u0434\u0438\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u043C \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435 (HTTPS \u0438\u043B\u0438 localhost).");
        return;
      }
      try {
        const Ut = await navigator.mediaDevices.getUserMedia({
          audio: true
        });
        mn.current = [];
        let Br = {};
        typeof MediaRecorder.isTypeSupported == "function" && (MediaRecorder.isTypeSupported("audio/webm") ? Br = {
          mimeType: "audio/webm"
        } : MediaRecorder.isTypeSupported("audio/ogg") ? Br = {
          mimeType: "audio/ogg"
        } : MediaRecorder.isTypeSupported("audio/mp4") ? Br = {
          mimeType: "audio/mp4"
        } : MediaRecorder.isTypeSupported("audio/aac") && (Br = {
          mimeType: "audio/aac"
        }));
        const gn = new MediaRecorder(Ut, Br);
        rn.current = gn, gn.ondataavailable = (Jn) => {
          Jn.data.size > 0 && mn.current.push(Jn.data);
        }, gn.onstop = async () => {
          const Jn = gn.mimeType || "audio/webm", Zn = Jn.split(";")[0].split("/")[1] || "webm", Ra = new Blob(mn.current, {
            type: Jn
          }), Xr = new File([
            Ra
          ], `voice_${Date.now()}.${Zn}`, {
            type: Jn
          }), Na = new FormData();
          Na.append("file", (await __activPhotoCompress(Xr))), kt(true);
          try {
            const us = (await axios.post(`${API_URL$9}/api/feedback/upload`, Na, {
              headers: {
                Authorization: `Bearer ${i}`,
                "Content-Type": "multipart/form-data"
              }
            })).data.url;
            let Za = ee === "direct" ? {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: us,
              recipient_id: ie,
              reply_to_id: Tr ? Tr.id : null
            } : ee === "group" ? {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: us,
              reply_to_id: Tr ? Tr.id : null
            } : {
              message: "[\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435]",
              attachment_url: us,
              user_id: ie,
              reply_to_id: Tr ? Tr.id : null
            }, Ds = ee === "group" ? `${API_URL$9}/api/groups/${ie}/messages` : `${API_URL$9}/api/feedback`;
            const Os = await axios.post(Ds, Za, dt);
            g((ps) => [
              ...ps,
              Os.data
            ]), cr(null), ee === "support" ? hr() : ee === "direct" ? Wr() : ee === "group" && Be();
          } catch (os) {
            console.error("Error sending voice message:", os);
          } finally {
            kt(false);
          }
          Ut.getTracks().forEach((os) => os.stop());
        }, gn.start(), mr(true), yr(0), Gn.current = setInterval(() => {
          yr((Jn) => Jn + 1);
        }, 1e3);
      } catch (Ut) {
        console.error("Voice media error:", Ut), Ut.name === "NotFoundError" || Ut.name === "DevicesNotFoundError" ? ls("\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.", "error") : Ut.name === "NotAllowedError" || Ut.name === "PermissionDeniedError" ? ls("\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443 \u0437\u0430\u043F\u0440\u0435\u0449\u0451\u043D. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.", "warning") : ls("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.", "error");
      }
    }, ya = () => {
      rn.current && er && (rn.current.stop(), mr(false), clearInterval(Gn.current));
    }, na = () => {
      rn.current && er && (rn.current.onstop = () => {
        rn.current.stream.getTracks().forEach((Ut) => Ut.stop());
      }, rn.current.stop(), mr(false), clearInterval(Gn.current));
    }, Wn = reactExports.useMemo(() => Se.filter((Ut) => {
      var _a, _b, _c, _d, _e2;
      if (Ut.id === d) return false;
      const Br = Te.toLowerCase().trim();
      return Br ? ((_a = Ut.full_name) == null ? void 0 : _a.toLowerCase().includes(Br)) || ((_b = Ut.username) == null ? void 0 : _b.toLowerCase().includes(Br)) || ((_c = Ut.email) == null ? void 0 : _c.toLowerCase().includes(Br)) || ((_d = Ut.first_name) == null ? void 0 : _d.toLowerCase().includes(Br)) || ((_e2 = Ut.last_name) == null ? void 0 : _e2.toLowerCase().includes(Br)) : true;
    }), [
      Se,
      d,
      Te
    ]), va = reactExports.useMemo(() => Qn.map(Number), [
      Qn
    ]), cn = reactExports.useMemo(() => new Set(va), [
      va
    ]), vn = reactExports.useMemo(() => {
      const Ut = /* @__PURE__ */ new Map();
      return va.forEach((Br, gn) => Ut.set(Br, gn)), Ut;
    }, [
      va
    ]), Zt = reactExports.useMemo(() => {
      const gn = (_e === "support" ? j : H).map((Ra) => ({
        chatType: _e,
        id: Ra.user_id,
        name: Ra.username,
        message: Ra.message,
        unread_count: Ra.unread_count,
        last_message_at: Ra.last_message_at,
        isSupportTicket: _e === "support"
      })).filter((Ra) => {
        var _a;
        return (_a = Ra.name) == null ? void 0 : _a.toLowerCase().includes(be.toLowerCase());
      }), Jn = /* @__PURE__ */ new Set(), Zn = [];
      for (const Ra of gn) {
        const Xr = Number(Ra.id);
        Jn.has(Xr) || (Jn.add(Xr), Zn.push(Ra));
      }
      return Zn.sort((Ra, Xr) => {
        const Na = cn.has(Number(Ra.id)), os = cn.has(Number(Xr.id));
        if (Na && os) {
          const Ds = vn.get(Number(Ra.id)) ?? 0, Os = vn.get(Number(Xr.id)) ?? 0;
          return Ds - Os;
        }
        if (Na && !os) return -1;
        if (!Na && os) return 1;
        const us = new Date(Ra.last_message_at || 0).getTime();
        return new Date(Xr.last_message_at || 0).getTime() - us;
      });
    }, [
      _e,
      j,
      H,
      be,
      cn,
      vn
    ]), ut = reactExports.useMemo(() => Zt.filter((Ut) => cn.has(Number(Ut.id))), [
      Zt,
      cn
    ]), br = reactExports.useMemo(() => Zt.filter((Ut) => !cn.has(Number(Ut.id))), [
      Zt,
      cn
    ]), an = (Ut) => {
      const Br = Ut.map((gn) => Number(gn.id));
      bn(Br), localStorage.setItem("pinned_chats", JSON.stringify(Br));
    }, hn = reactExports.useMemo(() => {
      let Ut = h;
      if (as && (Ut = Ut.filter((gn) => getMessageDayKey(gn.created_at) === as)), !La || !Xa.trim()) return Ut;
      const Br = Xa.toLowerCase().trim();
      return Ut.filter((gn) => {
        var _a;
        return (_a = gn.message) == null ? void 0 : _a.toLowerCase().includes(Br);
      });
    }, [
      h,
      La,
      Xa,
      as
    ]), sn = reactExports.useMemo(() => {
      const Ut = [];
      let Br = null, gn = null;
      const Jn = () => {
        Br && (Ut.push(Br), Br = null);
      };
      return hn.forEach((Zn) => {
        const Ra = getMessageDayKey(Zn.created_at);
        Ra && Ra !== gn && (Jn(), gn = Ra, Ut.push({
          type: "date",
          id: `date-${Ra}`,
          dayKey: Ra,
          label: formatChatDayLabel(Zn.created_at)
        }));
        const Xr = Zn.attachment_url && Zn.attachment_url.match(/\.(jpeg|jpg|gif|png)$/i), Na = !!Zn.message;
        if (Xr && !Na && !Zn.reply_to_id && !Zn.is_system) if (!Br) Br = {
          type: "album",
          id: `album-${Zn.id}`,
          user_id: Zn.user_id,
          is_operator: Zn.is_operator,
          created_at: Zn.created_at,
          messages: [
            Zn
          ]
        };
        else {
          const os = new Date(Zn.created_at) - new Date(Br.messages[Br.messages.length - 1].created_at);
          Zn.user_id === Br.user_id && Zn.is_operator === Br.is_operator && os < 6e4 ? Br.messages.push(Zn) : (Ut.push(Br), Br = {
            type: "album",
            id: `album-${Zn.id}`,
            user_id: Zn.user_id,
            is_operator: Zn.is_operator,
            created_at: Zn.created_at,
            messages: [
              Zn
            ]
          });
        }
        else Jn(), Ut.push({
          type: "single",
          ...Zn
        });
      }), Jn(), Ut;
    }, [
      hn
    ]), Hn = reactExports.useMemo(() => {
      const Ut = /* @__PURE__ */ new Map();
      return h.forEach((Br) => Ut.set(Br.id, Br)), Ut;
    }, [
      h
    ]), Ea = reactExports.useMemo(() => [
      ...new Set(h.map((Ut) => getMessageDayKey(Ut.created_at)).filter(Boolean))
    ].sort(), [
      h
    ]), aa = (Ut) => {
      const Br = Ut;
      As(Br), Br && requestAnimationFrame(() => {
        var _a;
        (_a = Us.current) == null ? void 0 : _a.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });
    }, Jr = (Ut) => {
      if (!Ut) return "";
      try {
        return new Date(Ut).toLocaleString("ru-RU", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
      } catch {
        return "";
      }
    }, kn = (Ut) => {
      navigator.clipboard.writeText(Ut);
    }, Tn = he.trim() !== "" || ve !== null, [zn, ha] = reactExports.useState({
      isOnline: false,
      lastSeen: null
    });
    reactExports.useEffect(() => {
      if (!ie || !i || ee === "group") return;
      const Ut = async () => {
        try {
          const gn = await axios.get(`${API_URL$9}/users/${ie}/presence`, {
            headers: {
              Authorization: `Bearer ${i}`
            }
          });
          ha({
            isOnline: gn.data.is_online,
            lastSeen: gn.data.last_seen ? new Date(gn.data.last_seen) : null
          });
        } catch {
        }
      };
      Ut();
      const Br = setInterval(Ut, 3e4);
      return () => clearInterval(Br);
    }, [
      ie,
      i
    ]);
    const qn = ({ isOnline: Ut, lastSeen: Br }) => {
      if (Ut) return {
        label: "\u0412 \u0441\u0435\u0442\u0438",
        color: "#22c55e"
      };
      if (!Br) return {
        label: "",
        color: "transparent"
      };
      const gn = Math.floor((Date.now() - new Date(Br).getTime()) / 1e3);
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
        label: `\u0411\u044B\u043B(\u0430) ${new Date(Br).toLocaleDateString("ru-RU", {
          day: "numeric",
          month: "short"
        })}`,
        color: "#94a3b8"
      };
    }, xa = (Ut) => {
      Ae(Ut.target.value);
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
          isOpen: !!vr,
          imageUrl: vr,
          onClose: () => zt(null)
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
            Rn && jsxRuntimeExports.jsxs(motion.div, {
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
                border: Rn.type === "error" ? "1px solid rgba(239, 68, 68, 0.2)" : Rn.type === "warning" ? "1px solid rgba(245, 158, 11, 0.2)" : "1px solid rgba(16, 185, 129, 0.2)",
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
                    background: Rn.type === "error" ? "rgba(239, 68, 68, 0.1)" : Rn.type === "warning" ? "rgba(245, 158, 11, 0.1)" : "rgba(16, 185, 129, 0.1)",
                    color: Rn.type === "error" ? "#ef4444" : Rn.type === "warning" ? "#f59e0b" : "#10b981",
                    flexShrink: 0
                  },
                  children: Rn.type === "error" ? jsxRuntimeExports.jsx(CircleAlert, {
                    size: 16
                  }) : Rn.type === "warning" ? jsxRuntimeExports.jsx(Info, {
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
                  children: Rn.message
                }),
                jsxRuntimeExports.jsx("button", {
                  onClick: () => jr(null),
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
                  onMouseEnter: (Ut) => Ut.currentTarget.style.color = "var(--text-color, #1e293b)",
                  onMouseLeave: (Ut) => Ut.currentTarget.style.color = "var(--text-secondary, #94a3b8)",
                  children: jsxRuntimeExports.jsx(X$1, {
                    size: 16
                  })
                })
              ]
            }, "notification-toast"),
            dr && jsxRuntimeExports.jsx("div", {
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
              onClick: () => Hr(null),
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
                onClick: (Ut) => Ut.stopPropagation(),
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
                    children: dr.message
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
                        onClick: () => Hr(null),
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
                        onClick: dr.onConfirm,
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
            Nr && jsxRuntimeExports.jsx("div", {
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
                        onClick: () => Yt(false),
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
                    value: ar,
                    onChange: (Ut) => Rr(Ut.target.value),
                    onKeyDown: Sn,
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
                      Yn.filter((Ut) => Ut.name.toLowerCase().includes(ar.toLowerCase())).map((Ut, Br) => {
                        const gn = sr.some((Zn) => Zn.id === Ut.id && Zn.chatType === Ut.chatType), Jn = Br === fn;
                        return jsxRuntimeExports.jsxs("button", {
                          id: `fwd-thread-${Br}`,
                          onClick: () => $s(Ut),
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            width: "100%",
                            padding: "10px 12px",
                            border: Jn ? "1.5px solid #3b82f6" : "1.5px solid transparent",
                            borderRadius: "10px",
                            background: Jn ? "rgba(59, 130, 246, 0.08)" : gn ? "rgba(59, 130, 246, 0.03)" : "transparent",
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
                                background: Ut.chatType === "support" ? "#eb2525" : "#3b82f6",
                                color: "white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "12px",
                                fontWeight: 600
                              },
                              children: Ut.chatType === "support" ? jsxRuntimeExports.jsx(Shield, {
                                size: 14
                              }) : Ut.name.substring(0, 2).toUpperCase()
                            }),
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "14px",
                                fontWeight: 550,
                                flex: 1
                              },
                              children: Ut.name
                            })
                          ]
                        }, `${Ut.chatType}-${Ut.id}`);
                      }),
                      Yn.filter((Ut) => Ut.name.toLowerCase().includes(ar.toLowerCase())).length === 0 && jsxRuntimeExports.jsx("div", {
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
                      onClick: ga,
                      disabled: sr.length === 0,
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
                        opacity: sr.length === 0 ? 0.6 : 1,
                        transition: "opacity 0.2s"
                      },
                      children: [
                        "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C (",
                        sr.length,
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
          children: $t.visible && jsxRuntimeExports.jsxs(motion.div, {
            ref: Pr,
            onMouseDown: (Ut) => Ut.stopPropagation(),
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
              top: `${$t.y}px`,
              left: `${$t.x}px`,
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
              fontFamily: EMOJI_FONT_STACK
            },
            children: [
              $t.type === "message" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                      background: "var(--bg-secondary, #f1f5f9)",
                      borderRadius: "999px"
                    },
                    children: [
                      POPULAR_EMOJIS.map((Ut) => {
                        const gn = parseMessageReactions($t.target.reactions)[d] === Ut;
                        return jsxRuntimeExports.jsx("button", {
                          onClick: () => {
                            gr($t.target.id, Ut), ir({
                              ...$t,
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
                          onMouseEnter: (Jn) => Jn.currentTarget.style.transform = "scale(1.35)",
                          onMouseLeave: (Jn) => Jn.currentTarget.style.transform = "scale(1)",
                          children: jsxRuntimeExports.jsx("img", {
                            src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(Ut).map((Jn) => Jn.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                            alt: Ut,
                            style: {
                              width: "20px",
                              height: "20px",
                              display: "block"
                            },
                            onError: (Jn) => {
                              Jn.currentTarget.style.display = "none", Jn.currentTarget.outerHTML = Ut;
                            }
                          })
                        }, Ut);
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: (Ut) => {
                          Ut.stopPropagation(), wr(!rr);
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
                  rr ? jsxRuntimeExports.jsx("div", {
                    style: {
                      padding: "4px"
                    },
                    children: jsxRuntimeExports.jsx(EmojiPicker$1, {
                      onEmojiClick: (Ut) => {
                        gr($t.target.id, Ut.emoji), ir({
                          ...$t,
                          visible: false
                        }), wr(false);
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
                          cr($t.target), Ur(null), ir({
                            ...$t,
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
                          const Ut = $t.target;
                          ir({
                            ...$t,
                            visible: false
                          }), Ut.is_pinned ? ye(Ut.id) : Ce(Ut.id);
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
                          $t.target.is_pinned ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C"
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          kn($t.target.message), ir({
                            ...$t,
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
                          lr(true), Fr([
                            $t.target.id
                          ]), ir({
                            ...$t,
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
                          lr(true), Fr([
                            $t.target.id
                          ]), Yt(true), ir({
                            ...$t,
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
                      (ee === "direct" && $t.target.user_id === d || ee === "group" && (_ == null ? void 0 : _.is_announcement) || ee === "support" && $t.target.is_operator) && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          jsxRuntimeExports.jsxs("button", {
                            onClick: () => {
                              Ur($t.target), Ae($t.target.message || ""), cr(null), ir({
                                ...$t,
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
                              ur($t.target.id), ir({
                                ...$t,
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
              $t.type === "chatArea" && jsxRuntimeExports.jsxs("button", {
                onClick: () => {
                  lr(true), ir({
                    ...$t,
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
              ].includes($t.type) && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs("button", {
                    onClick: () => {
                      Pa(true), ea([
                        $t.target.id
                      ]), ir({
                        ...$t,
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
                      Mn($t.target.id), ir({
                        ...$t,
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
                      cn.has(Number($t.target.id)) ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C"
                    ]
                  }),
                  cn.has(Number($t.target.id)) && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => {
                          Xn($t.target.id, "up"), ir({
                            ...$t,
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
                          Xn($t.target.id, "down"), ir({
                            ...$t,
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
                      $n($t.target.id), ir({
                        ...$t,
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
                      ta.map(Number).includes(Number($t.target.id)) ? jsxRuntimeExports.jsx(Bell, {
                        size: 14
                      }) : jsxRuntimeExports.jsx(BellOff, {
                        size: 14
                      }),
                      ta.map(Number).includes(Number($t.target.id)) ? "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A" : "\u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0430"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    onClick: () => {
                      $t.type === "group" ? Jt($t.target.id) : Or($t.target.id), ir({
                        ...$t,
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
          .feedback-sidebar { width: 100%; display: ${or ? "none" : "flex"}; }
          .feedback-chat { display: ${or ? "flex" : "none"}; }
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
                      value: be,
                      onChange: (Ut) => Ee(Ut.target.value)
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "tabs-container",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${_e === "support" ? "active" : ""}`,
                      onClick: () => xe("support"),
                      children: "\u041E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${_e === "direct" ? "active" : ""}`,
                      onClick: () => xe("direct"),
                      children: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `tab-btn ${_e === "groups" ? "active" : ""}`,
                      onClick: () => xe("groups"),
                      children: "\u0413\u0440\u0443\u043F\u043F\u044B"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "threads-list",
              children: St ? jsxRuntimeExports.jsx("div", {
                style: {
                  padding: "40px 0"
                },
                children: jsxRuntimeExports.jsx(Spinner, {
                  size: "medium",
                  label: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0447\u0430\u0442\u043E\u0432..."
                })
              }) : _e === "groups" ? S.filter((Ut) => Ut.name.toLowerCase().includes(be.toLowerCase())).map((Ut) => {
                const Br = ee === "group" && ie === Ut.id, gn = Ut.name.charAt(0);
                return jsxRuntimeExports.jsxs("div", {
                  className: `thread-item ${Br ? "active" : ""}`,
                  onContextMenu: (Jn) => Lr(Jn, Ut, "group"),
                  onClick: () => {
                    if (fa) {
                      ns(Ut.id);
                      return;
                    }
                    ne("group"), se(Ut.id), de(Ut.name), cr(null), Ur(null), Ta(false), Wa(""), Ne("group", Ut.id, true), ze(Ut.id), _r(true);
                  },
                  style: {
                    border: "1.5px solid transparent",
                    position: "relative",
                    cursor: "pointer"
                  },
                  children: [
                    fa && jsxRuntimeExports.jsx("div", {
                      className: "chat-selection-checkbox",
                      onClick: (Jn) => {
                        Jn.stopPropagation(), ns(Ut.id);
                      },
                      children: wn.includes(Ut.id) ? jsxRuntimeExports.jsx(SquareCheckBig, {
                        size: 20,
                        color: "#3b82f6",
                        fill: "rgba(59, 130, 246, 0.1)"
                      }) : jsxRuntimeExports.jsx(Square, {
                        size: 20,
                        color: "#cbd5e1"
                      })
                    }),
                    Ut.is_announcement ? jsxRuntimeExports.jsx("div", {
                      className: "thread-avatar thread-avatar--announcement",
                      children: jsxRuntimeExports.jsx(Megaphone, {
                        size: 20
                      })
                    }) : Ut.avatar_url ? jsxRuntimeExports.jsx("img", {
                      src: `${API_URL$9}${Ut.avatar_url}`,
                      alt: Ut.name,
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
                        ][Ut.id % 7],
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
                                Ut.name,
                                Ut.is_announcement && jsxRuntimeExports.jsx("span", {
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
                            Ut.last_message_at && jsxRuntimeExports.jsx("span", {
                              className: "thread-time",
                              children: Jr(Ut.last_message_at)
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
                                __html: formatMessageText(getLiveWorkflowMessagePreview(Ut.last_message, "\u041D\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439"))
                              }
                            }),
                            Ut.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                              className: "unread-badge",
                              children: Ut.unread_count
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }, `group-${Ut.id}`);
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
                  ut.length > 0 && jsxRuntimeExports.jsx(ReorderGroup, {
                    axis: "y",
                    values: ut,
                    onReorder: an,
                    style: {
                      listStyle: "none",
                      padding: 0,
                      margin: 0
                    },
                    children: ut.map((Ut) => {
                      const Br = ee === Ut.chatType && ie === Ut.id, gn = Ut.name ? Ut.name.substring(0, 2).toUpperCase() : "?", Jn = ta.map(Number).includes(Number(Ut.id));
                      return jsxRuntimeExports.jsx(ReorderItem, {
                        value: Ut,
                        as: "div",
                        style: {
                          listStyle: "none",
                          padding: 0,
                          margin: 0
                        },
                        children: jsxRuntimeExports.jsxs("div", {
                          className: `thread-item ${Br ? "active" : ""}`,
                          onClick: () => qr(Ut),
                          onContextMenu: (Zn) => Lr(Zn, Ut, "thread"),
                          style: {
                            border: "1.5px solid #3b82f6",
                            position: "relative",
                            background: "var(--bg-secondary, rgba(59, 130, 246, 0.04))",
                            cursor: "grab"
                          },
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              className: "thread-avatar",
                              children: Ut.isSupportTicket ? jsxRuntimeExports.jsx(Shield, {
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
                                        Ut.name,
                                        jsxRuntimeExports.jsx(Pin, {
                                          size: 10,
                                          style: {
                                            transform: "rotate(45deg)",
                                            color: "#3b82f6"
                                          }
                                        }),
                                        Jn && jsxRuntimeExports.jsx(BellOff, {
                                          size: 10,
                                          style: {
                                            color: "#f59e0b"
                                          }
                                        })
                                      ]
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      className: "thread-time",
                                      children: Jr(Ut.last_message_at)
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
                                        __html: formatMessageText(getLiveWorkflowMessagePreview(Ut.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435/\u0414\u0438\u0430\u043B\u043E\u0433 \u043D\u0430\u0447\u0430\u0442"))
                                      }
                                    }),
                                    Ut.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                                      className: "unread-badge",
                                      children: Ut.unread_count
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      }, `${Ut.chatType}-${Ut.id}`);
                    })
                  }),
                  br.map((Ut) => {
                    const Br = ee === Ut.chatType && ie === Ut.id, gn = Ut.name ? Ut.name.substring(0, 2).toUpperCase() : "?", Jn = ta.map(Number).includes(Number(Ut.id));
                    return jsxRuntimeExports.jsxs("div", {
                      className: `thread-item ${Br ? "active" : ""}`,
                      onClick: () => qr(Ut),
                      onContextMenu: (Zn) => Lr(Zn, Ut, "thread"),
                      style: {
                        border: "1.5px solid transparent",
                        position: "relative",
                        cursor: "pointer"
                      },
                      children: [
                        jsxRuntimeExports.jsx("div", {
                          className: "thread-avatar",
                          children: Ut.isSupportTicket ? jsxRuntimeExports.jsx(Shield, {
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
                                    Ut.name,
                                    Jn && jsxRuntimeExports.jsx(BellOff, {
                                      size: 10,
                                      style: {
                                        color: "#f59e0b"
                                      }
                                    })
                                  ]
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  className: "thread-time",
                                  children: Jr(Ut.last_message_at)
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
                                    __html: formatMessageText(getLiveWorkflowMessagePreview(Ut.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435/\u0414\u0438\u0430\u043B\u043E\u0433 \u043D\u0430\u0447\u0430\u0442"))
                                  }
                                }),
                                Ut.unread_count > 0 && jsxRuntimeExports.jsx("span", {
                                  className: "unread-badge",
                                  children: Ut.unread_count
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }, `${Ut.chatType}-${Ut.id}`);
                  })
                ]
              })
            }),
            jsxRuntimeExports.jsx("div", {
              className: "new-chat-trigger-container",
              children: _e === "groups" ? jsxRuntimeExports.jsxs("button", {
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
                  Ie(""), $e(true);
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
          children: ie ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                      ee === "group" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                              ][ie % 7]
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
                                  ee === "support" ? "\u041E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435" : "\u041B\u0438\u0447\u043D\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
                                ]
                              }),
                              (() => {
                                const Ut = qn(zn);
                                return Ut.label ? jsxRuntimeExports.jsxs("span", {
                                  style: {
                                    fontSize: "11px",
                                    color: Ut.color,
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
                                        background: Ut.color,
                                        display: "inline-block"
                                      }
                                    }),
                                    Ut.label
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
                      ee === "group" && jsxRuntimeExports.jsxs("button", {
                        onClick: () => M(true),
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
                      ee === "group" && (_ == null ? void 0 : _.is_announcement) && jsxRuntimeExports.jsxs("button", {
                        onClick: () => Jt(ie),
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
                        onClick: () => Ta(!La),
                        style: {
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: La ? "#eb2525" : "var(--text-secondary)"
                        },
                        children: jsxRuntimeExports.jsx(Search$1, {
                          size: 18
                        })
                      }),
                      ee !== "group" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => $n(ie),
                            style: {
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              color: "var(--text-secondary)"
                            },
                            children: ta.map(Number).includes(Number(ie)) ? jsxRuntimeExports.jsx(BellOff, {
                              size: 18,
                              style: {
                                color: "#f59e0b"
                              }
                            }) : jsxRuntimeExports.jsx(Bell, {
                              size: 18
                            })
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => Mn(ie),
                            style: {
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              color: "var(--text-secondary)"
                            },
                            children: jsxRuntimeExports.jsx(Pin, {
                              size: 18,
                              style: {
                                transform: cn.has(Number(ie)) ? "rotate(45deg)" : "none",
                                color: cn.has(Number(ie)) ? "#3b82f6" : "inherit"
                              }
                            })
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => Or(ie),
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
                    children: ee === "support" ? "\u042D\u0442\u043E \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043E\u0442 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435. \u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442." : ee === "group" ? "\u0413\u0440\u0443\u043F\u043F\u043E\u0432\u043E\u0439 \u0447\u0430\u0442 \u0434\u043B\u044F \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u043D\u043E\u0433\u043E \u043E\u0431\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432." : `\u041B\u0438\u0447\u043D\u0430\u044F \u0431\u0435\u0441\u0435\u0434\u0430. \u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043C\u0435\u0436\u0434\u0443 \u0432\u0430\u043C\u0438 \u0438 ${fe} \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u044B.`
                  })
                ]
              }),
              La && jsxRuntimeExports.jsx("div", {
                style: {
                  padding: "8px 16px",
                  borderBottom: "1px solid var(--border-color)",
                  background: "var(--bg-sidebar)"
                },
                children: jsxRuntimeExports.jsx("input", {
                  type: "text",
                  placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C...",
                  value: Xa,
                  onChange: (Ut) => Wa(Ut.target.value),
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
              as && jsxRuntimeExports.jsxs(motion.div, {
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
                    onClick: (Ut) => {
                      Ut.stopPropagation(), Ws((Br) => !Br);
                    },
                    title: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C",
                    children: jsxRuntimeExports.jsx(CalendarDays, {
                      size: 14
                    })
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0437\u0430 ",
                      formatChatDayLabel(`${as}T12:00:00`)
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: (Ut) => {
                      Ut.stopPropagation(), As(null), Ws(false);
                    },
                    title: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440",
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 13
                    })
                  }),
                  jsxRuntimeExports.jsx(ChatDatePicker, {
                    isOpen: qs,
                    availableDayKeys: Ea,
                    selectedDay: as,
                    onSelect: aa,
                    onClose: () => Ws(false)
                  })
                ]
              }),
              !as && qs && jsxRuntimeExports.jsx("div", {
                className: "chat-date-filter-standalone",
                children: jsxRuntimeExports.jsx(ChatDatePicker, {
                  isOpen: qs,
                  availableDayKeys: Ea,
                  selectedDay: as,
                  onSelect: aa,
                  onClose: () => Ws(false)
                })
              }),
              la.length > 0 && Ca && jsxRuntimeExports.jsxs("div", {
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
                      const Ut = la[Ja];
                      Ut && en(Ut.id);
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
                              la.length,
                              ")"
                            ]
                          }),
                          jsxRuntimeExports.jsx("span", {
                            onClick: (Ut) => {
                              Ut.stopPropagation(), Sr(true);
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
                        const Ut = la[Ja];
                        if (!Ut) return null;
                        const Br = getLiveWorkflowMessagePreview(Ut.message, Ut.attachment_url ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435" : ""), gn = Br.length > 60 ? Br.substring(0, 60) + "..." : Br;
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
                                Ut.username || (Ut.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C"),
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
                          Ja + 1,
                          "/",
                          la.length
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
                              Va((Ut) => (Ut - 1 + la.length) % la.length);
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
                            onMouseEnter: (Ut) => Ut.currentTarget.style.color = "#eb2525",
                            onMouseLeave: (Ut) => Ut.currentTarget.style.color = "var(--text-secondary)",
                            children: "\u276E"
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => {
                              Va((Ut) => (Ut + 1) % la.length);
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
                            onMouseEnter: (Ut) => Ut.currentTarget.style.color = "#eb2525",
                            onMouseLeave: (Ut) => Ut.currentTarget.style.color = "var(--text-secondary)",
                            children: "\u276F"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: () => wa(false),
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
                        onMouseEnter: (Ut) => Ut.currentTarget.style.color = "#ef4444",
                        onMouseLeave: (Ut) => Ut.currentTarget.style.color = "var(--text-secondary)",
                        children: jsxRuntimeExports.jsx(X$1, {
                          size: 14
                        })
                      })
                    ]
                  })
                ]
              }),
              ct ? jsxRuntimeExports.jsx(LoadingSkeleton, {}) : jsxRuntimeExports.jsxs("div", {
                className: `chat-messages chat-background-animated ${rs ? "is-user-scrolling" : ""}`,
                ref: Us,
                onScroll: Ze,
                onContextMenu: (Ut) => {
                  (Ut.target === Ut.currentTarget || Ut.target.closest("[data-msg-bubble]") === null) && (Ut.preventDefault(), Ut.stopPropagation(), Lr(Ut, null, "chatArea"));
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
                    children: sn.map((Ut) => {
                      var _a, _b;
                      if (Ut.type === "date") {
                        const Na = as === Ut.dayKey;
                        return jsxRuntimeExports.jsxs(motion.button, {
                          type: "button",
                          className: `main-chat-date-divider ${Na ? "active" : ""}`,
                          onClick: (os) => {
                            os.preventDefault(), os.stopPropagation(), Ws((us) => !us);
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
                              children: Ut.label
                            })
                          ]
                        }, Ut.id);
                      }
                      if (Ut.type === "album") {
                        const Na = ee === "support" ? Ut.is_operator : Ut.user_id === d;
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
                          className: `msg-bubble-wrapper ${Na ? "outgoing" : "incoming"} ${ee === "direct" ? "direct-msg" : ""}`,
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: Na ? "flex-end" : "flex-start",
                            marginBottom: "8px"
                          },
                          children: [
                            !Na && ee === "support" && jsxRuntimeExports.jsx("span", {
                              className: "msg-sender",
                              style: {
                                alignSelf: "flex-start",
                                marginBottom: "4px"
                              },
                              children: jsxRuntimeExports.jsx(UserProfileLink, {
                                userId: Ut.messages[0].sender_id || Ut.messages[0].user_id,
                                username: Ut.messages[0].username,
                                displayName: Ut.messages[0].username
                              })
                            }),
                            jsxRuntimeExports.jsx("div", {
                              style: {
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "4px",
                                justifyContent: Na ? "flex-end" : "flex-start",
                                maxWidth: "80%"
                              },
                              children: Ut.messages.map((os) => {
                                const us = Yr.includes(os.id), Za = getReactionGroups(os.reactions, d);
                                return jsxRuntimeExports.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: Na ? "flex-end" : "flex-start"
                                  },
                                  children: [
                                    jsxRuntimeExports.jsxs("div", {
                                      id: `msg-bubble-${os.id}`,
                                      "data-msg-bubble": "true",
                                      onContextMenu: (Ds) => {
                                        Ds.stopPropagation(), Lr(Ds, os, "message");
                                      },
                                      style: {
                                        position: "relative"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsx("img", {
                                          src: `${API_URL$9}${os.attachment_url}`,
                                          style: {
                                            width: Ut.messages.length > 1 ? "140px" : "200px",
                                            height: Ut.messages.length > 1 ? "140px" : "auto",
                                            objectFit: "cover",
                                            borderRadius: "12px",
                                            cursor: "pointer",
                                            border: us ? "2px solid #3b82f6" : Na ? "none" : "1px solid var(--border-color, #e2e8f0)",
                                            boxShadow: "0 2px 5px rgba(0,0,0,0.04)",
                                            display: "block"
                                          },
                                          alt: "img",
                                          onClick: () => {
                                            xn ? pn(os.id) : zt(`${API_URL$9}${os.attachment_url}`);
                                          }
                                        }),
                                        xn && jsxRuntimeExports.jsx("div", {
                                          onClick: () => pn(os.id),
                                          style: {
                                            position: "absolute",
                                            top: "6px",
                                            left: "6px",
                                            zIndex: 10,
                                            cursor: "pointer"
                                          },
                                          children: us ? jsxRuntimeExports.jsx(CircleCheck, {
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
                                              children: Jr(os.created_at)
                                            }),
                                            Na && jsxRuntimeExports.jsx("span", {
                                              children: os.is_read ? jsxRuntimeExports.jsx(CheckCheck, {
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
                                    Za.length > 0 && jsxRuntimeExports.jsx("div", {
                                      style: {
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "4px",
                                        marginTop: "4px",
                                        justifyContent: Na ? "flex-end" : "flex-start"
                                      },
                                      children: Za.map(({ emoji: Ds, count: Os, hasMyReaction: ps }) => jsxRuntimeExports.jsxs("button", {
                                        onClick: (Is) => {
                                          Is.stopPropagation(), gr(os.id, Ds);
                                        },
                                        style: {
                                          background: Na ? ps ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.12)" : ps ? "rgba(235,37,37,0.08)" : "rgba(0,0,0,0.04)",
                                          border: ps ? Na ? "1px solid rgba(255,255,255,0.4)" : "1px solid rgba(235,37,37,0.3)" : "1px solid transparent",
                                          borderRadius: "999px",
                                          padding: "2px 7px",
                                          fontSize: "11px",
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "3px",
                                          cursor: "pointer",
                                          color: Na ? "#ffffff" : ps ? "#eb2525" : "inherit",
                                          fontWeight: 600
                                        },
                                        children: [
                                          jsxRuntimeExports.jsx("img", {
                                            src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(Ds).map((Is) => Is.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                                            alt: Ds,
                                            style: {
                                              width: "14px",
                                              height: "14px",
                                              verticalAlign: "middle"
                                            },
                                            onError: (Is) => {
                                              Is.currentTarget.style.display = "none", Is.currentTarget.outerHTML = Ds;
                                            }
                                          }),
                                          Os > 1 && jsxRuntimeExports.jsx("span", {
                                            children: Os
                                          })
                                        ]
                                      }, Ds))
                                    })
                                  ]
                                }, os.id);
                              })
                            })
                          ]
                        }, Ut.id);
                      }
                      const Br = Ut;
                      if (Br.is_system) return jsxRuntimeExports.jsx("div", {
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
                                Br.system_type === "pin" ? jsxRuntimeExports.jsx(Pin, {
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
                                        userId: Br.sender_id || Br.user_id,
                                        username: Br.username,
                                        displayName: Br.username
                                      })
                                    }),
                                    " ",
                                    Br.message
                                  ]
                                })
                              ]
                            }),
                            Br.system_type === "pin" && Br.target_msg_id && jsxRuntimeExports.jsx("button", {
                              onClick: () => en(Br.target_msg_id),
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
                      }, Br.id);
                      const gn = parseForwardedMessage(Br.message), Jn = isLiveWorkflowInvitationMessage(gn.cleanText), Zn = ee === "support" ? Br.is_operator : Br.user_id === d, Ra = Br.attachment_url && Br.attachment_url.match(/\.(webm|wav|ogg|mp3|m4a|caf)$/i), Xr = Yr.includes(Br.id);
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
                        onClick: xn ? () => pn(Br.id) : void 0,
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          width: "100%",
                          background: xn && Xr ? "rgba(235, 37, 37, 0.08)" : "transparent",
                          padding: xn ? "6px 12px" : "0",
                          borderRadius: xn ? "8px" : "0",
                          transition: "background 0.2s",
                          cursor: xn ? "pointer" : "default"
                        },
                        children: [
                          xn && jsxRuntimeExports.jsx("div", {
                            style: {
                              cursor: "pointer",
                              flexShrink: 0,
                              paddingRight: "4px"
                            },
                            children: Xr ? jsxRuntimeExports.jsx(CircleCheck, {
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
                              justifyContent: Zn ? "flex-end" : "flex-start",
                              minWidth: 0
                            },
                            children: jsxRuntimeExports.jsxs("div", {
                              id: `msg-bubble-${Br.id}`,
                              className: `msg-bubble-wrapper ${Zn ? "outgoing" : "incoming"} ${ee === "direct" ? "direct-msg" : ""}`,
                              onContextMenu: (Na) => Lr(Na, Br, "message"),
                              style: {
                                cursor: xn ? "pointer" : "default",
                                alignSelf: "auto"
                              },
                              children: [
                                !Zn && (ee === "support" || ee === "group") && jsxRuntimeExports.jsx("span", {
                                  className: "msg-sender",
                                  children: jsxRuntimeExports.jsx(UserProfileLink, {
                                    userId: Br.sender_id || Br.user_id,
                                    username: Br.username,
                                    displayName: Br.username
                                  })
                                }),
                                jsxRuntimeExports.jsxs("div", {
                                  className: "msg-bubble",
                                  style: {
                                    position: "relative",
                                    paddingRight: Br.is_pinned ? "30px" : "16px"
                                  },
                                  children: [
                                    Br.is_pinned && jsxRuntimeExports.jsx("span", {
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
                                          color: Zn ? "rgba(255, 255, 255, 0.75)" : "#94a3b8"
                                        }
                                      })
                                    }),
                                    gn.isForwarded && jsxRuntimeExports.jsxs("div", {
                                      onClick: gn.fwdId ? (Na) => {
                                        Na.stopPropagation(), Vr(gn.fwdId, gn.fwdName);
                                      } : void 0,
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "6px",
                                        background: Zn ? "rgba(255,255,255,0.15)" : "rgba(235,37,37,0.08)",
                                        borderLeft: Zn ? "3px solid white" : "3px solid #eb2525",
                                        padding: "6px 10px",
                                        borderRadius: "6px",
                                        marginBottom: "6px",
                                        cursor: gn.fwdId ? "pointer" : "default",
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        color: Zn ? "white" : "var(--text-color, #1e293b)",
                                        transition: "opacity 0.2s"
                                      },
                                      onMouseEnter: gn.fwdId ? (Na) => Na.currentTarget.style.opacity = 0.8 : void 0,
                                      onMouseLeave: gn.fwdId ? (Na) => Na.currentTarget.style.opacity = 1 : void 0,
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
                                    Br.reply_to_id && jsxRuntimeExports.jsxs("div", {
                                      onClick: () => en(Br.reply_to_id),
                                      style: {
                                        padding: "6px 8px",
                                        background: Zn ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.05)",
                                        borderLeft: Zn ? "3px solid white" : "3px solid #eb2525",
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
                                          children: ((_a = Hn.get(Br.reply_to_id)) == null ? void 0 : _a.username) || "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
                                        }),
                                        jsxRuntimeExports.jsx("div", {
                                          style: {
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                          },
                                          dangerouslySetInnerHTML: {
                                            __html: formatMessageText(getLiveWorkflowMessagePreview((_b = Hn.get(Br.reply_to_id)) == null ? void 0 : _b.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435"))
                                          }
                                        })
                                      ]
                                    }),
                                    Ra && jsxRuntimeExports.jsx(AudioPlayer, {
                                      src: `${API_URL$9}${Br.attachment_url}`,
                                      isOut: Zn
                                    }),
                                    Br.attachment_url && !Ra && jsxRuntimeExports.jsx("div", {
                                      style: {
                                        marginBottom: Br.message ? "8px" : "0",
                                        marginTop: Br.reply_to_id ? "8px" : "0"
                                      },
                                      children: Br.attachment_url.match(/\.(jpeg|jpg|gif|png)$/i) ? jsxRuntimeExports.jsx("img", {
                                        src: `${API_URL$9}${Br.attachment_url}`,
                                        style: {
                                          maxWidth: "100%",
                                          borderRadius: "8px",
                                          cursor: "pointer"
                                        },
                                        alt: "img",
                                        onClick: () => zt(`${API_URL$9}${Br.attachment_url}`)
                                      }) : jsxRuntimeExports.jsxs("a", {
                                        href: `${API_URL$9}${Br.attachment_url}`,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        style: {
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "10px",
                                          textDecoration: "none",
                                          color: "inherit",
                                          background: Zn ? "rgba(255,255,255,0.15)" : "var(--bg-color, #f1f5f9)",
                                          padding: "8px 12px",
                                          borderRadius: "10px",
                                          border: Zn ? "none" : "1px solid var(--border-color, #e2e8f0)",
                                          transition: "opacity 0.2s"
                                        },
                                        onMouseEnter: (Na) => Na.currentTarget.style.opacity = 0.8,
                                        onMouseLeave: (Na) => Na.currentTarget.style.opacity = 1,
                                        children: [
                                          jsxRuntimeExports.jsx("div", {
                                            style: {
                                              width: "36px",
                                              height: "36px",
                                              flexShrink: 0,
                                              background: Zn ? "rgba(255,255,255,0.2)" : "white",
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
                                                  color: Zn ? "white" : "var(--text-color, #1e293b)"
                                                },
                                                children: Br.attachment_url.split("/").pop() || "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                                              }),
                                              jsxRuntimeExports.jsx("div", {
                                                style: {
                                                  fontSize: "11px",
                                                  color: Zn ? "rgba(255,255,255,0.8)" : "var(--text-secondary, #64748b)",
                                                  marginTop: "2px"
                                                },
                                                children: "\u0424\u0430\u0439\u043B"
                                              })
                                            ]
                                          })
                                        ]
                                      })
                                    }),
                                    Jn && !Ra && jsxRuntimeExports.jsx(LiveWorkflowInvitationCard, {
                                      message: gn.cleanText
                                    }),
                                    gn.cleanText && !Ra && !Jn && jsxRuntimeExports.jsx(motion.div, {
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
                                    Br.reactions && jsxRuntimeExports.jsx("div", {
                                      style: {
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "4px",
                                        marginTop: "6px",
                                        marginBottom: "2px"
                                      },
                                      children: getReactionGroups(Br.reactions, d).map(({ emoji: Na, count: os, hasMyReaction: us }) => jsxRuntimeExports.jsxs("button", {
                                        onClick: (Za) => {
                                          Za.stopPropagation(), gr(Br.id, Na);
                                        },
                                        style: {
                                          display: "inline-flex",
                                          alignItems: "center",
                                          gap: "4px",
                                          background: Zn ? us ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.12)" : us ? "rgba(235, 37, 37, 0.08)" : "rgba(0, 0, 0, 0.04)",
                                          border: "none",
                                          borderRadius: "999px",
                                          padding: "2px 6px",
                                          fontSize: "11px",
                                          color: Zn ? "#ffffff" : us ? "#eb2525" : "inherit",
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
                                              src: `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/${Array.from(Na).map((Za) => Za.codePointAt(0).toString(16).padStart(4, "0")).join("-")}.png`,
                                              alt: Na,
                                              style: {
                                                width: "16px",
                                                height: "16px",
                                                verticalAlign: "middle"
                                              },
                                              onError: (Za) => {
                                                Za.currentTarget.style.display = "none", Za.currentTarget.outerHTML = Na;
                                              }
                                            })
                                          }),
                                          os > 1 && jsxRuntimeExports.jsx("span", {
                                            children: os
                                          })
                                        ]
                                      }, Na))
                                    }),
                                    jsxRuntimeExports.jsxs("div", {
                                      className: "msg-meta",
                                      children: [
                                        jsxRuntimeExports.jsx("span", {
                                          children: Jr(Br.created_at)
                                        }),
                                        Zn && jsxRuntimeExports.jsx("span", {
                                          style: {
                                            marginLeft: 4
                                          },
                                          children: Br.is_read ? jsxRuntimeExports.jsx(CheckCheck, {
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
                      }, Br.id);
                    })
                  }),
                  jsxRuntimeExports.jsx("div", {
                    ref: ri
                  }),
                  jsxRuntimeExports.jsx(AnimatePresence, {
                    children: Mr && jsxRuntimeExports.jsx(motion.button, {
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
                        return (_a = ri.current) == null ? void 0 : _a.scrollIntoView({
                          behavior: "smooth"
                        });
                      },
                      style: {
                        position: "absolute",
                        bottom: xn ? "130px" : "76px",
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
                      onMouseEnter: (Ut) => {
                        Ut.currentTarget.style.background = "#ffffff", Ut.currentTarget.style.transform = "scale(1.05)";
                      },
                      onMouseLeave: (Ut) => {
                        Ut.currentTarget.style.background = "rgba(255, 255, 255, 0.9)", Ut.currentTarget.style.transform = "scale(1)";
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
                children: xn ? jsxRuntimeExports.jsxs("div", {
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
                        Yr.length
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
                          onClick: da,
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
                          onMouseEnter: (Ut) => Ut.currentTarget.style.opacity = 0.9,
                          onMouseLeave: (Ut) => Ut.currentTarget.style.opacity = 1,
                          children: [
                            jsxRuntimeExports.jsx(Copy, {
                              size: 14
                            }),
                            " \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: () => Yt(true),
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
                          onMouseEnter: (Ut) => Ut.currentTarget.style.opacity = 0.9,
                          onMouseLeave: (Ut) => Ut.currentTarget.style.opacity = 1,
                          children: [
                            jsxRuntimeExports.jsx(CornerUpRight, {
                              size: 14
                            }),
                            " \u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C"
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: ca,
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
                          onMouseEnter: (Ut) => Ut.currentTarget.style.opacity = 0.9,
                          onMouseLeave: (Ut) => Ut.currentTarget.style.opacity = 1,
                          children: [
                            jsxRuntimeExports.jsx(Trash2, {
                              size: 14
                            }),
                            " \u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          onClick: zr,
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
                    Tr && jsxRuntimeExports.jsxs("div", {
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
                                __html: formatMessageText(getLiveWorkflowMessagePreview(Tr.message, "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435"))
                              }
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: () => cr(null),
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
                    xr && jsxRuntimeExports.jsxs("div", {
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
                                __html: formatMessageText(getLiveWorkflowMessagePreview(xr.message, ""))
                              }
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: () => {
                            Ur(null), Ae("");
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
                    ve && jsxRuntimeExports.jsxs("div", {
                      className: "file-preview",
                      children: [
                        jsxRuntimeExports.jsx(Paperclip, {
                          size: 14
                        }),
                        " \u0412\u044B\u0431\u0440\u0430\u043D \u0444\u0430\u0439\u043B: ",
                        ve.name,
                        jsxRuntimeExports.jsx("button", {
                          onClick: () => ge(null),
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
                    ce && !er && jsxRuntimeExports.jsx("div", {
                      className: "emoji-picker-container",
                      children: jsxRuntimeExports.jsx(EmojiPicker$1, {
                        onEmojiClick: (Ut) => {
                          var _a;
                          Ae((Br) => Br + Ut.emoji), (_a = Ln.current) == null ? void 0 : _a.focus();
                        },
                        theme: f,
                        emojiStyle: "apple"
                      })
                    }),
                    er ? jsxRuntimeExports.jsxs("div", {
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
                            nr,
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
                              onClick: na,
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
                              onClick: ya,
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
                        onSubmit: Ge,
                        className: "chat-input-form",
                        children: [
                          jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "icon-btn",
                            onClick: () => oe(!ce),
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
                                onChange: (Ut) => {
                                  Ut.target.files && Ut.target.files.length > 0 && (E(Ut.target.files[0]), A(true), Ut.target.value = null);
                                }
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("textarea", {
                            ref: Ln,
                            placeholder: "\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043E\u0442\u0432\u0435\u0442...",
                            value: he,
                            onChange: xa,
                            onKeyDown: ot,
                            onPaste: Ye,
                            disabled: Ft,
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
                            children: Tn ? jsxRuntimeExports.jsx(motion.button, {
                              type: "submit",
                              className: "chat-send-btn",
                              disabled: Ft,
                              onPointerDown: (Ut) => {
                                le.current = setTimeout(() => {
                                  ue(true);
                                }, 500);
                              },
                              onPointerUp: () => clearTimeout(le.current),
                              onPointerLeave: () => clearTimeout(le.current),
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
                              onClick: Un,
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
        ke && jsxRuntimeExports.jsx("div", {
          className: "modal-overlay",
          onClick: () => $e(false),
          children: jsxRuntimeExports.jsxs("div", {
            className: "new-chat-modal",
            onClick: (Ut) => Ut.stopPropagation(),
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "modal-header",
                children: [
                  jsxRuntimeExports.jsx("h3", {
                    children: "\u041D\u0430\u0447\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0447\u0430\u0442"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: "modal-close-btn",
                    onClick: () => $e(false),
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
                      value: Te,
                      onChange: (Ut) => Ie(Ut.target.value),
                      onKeyDown: pa,
                      autoFocus: true
                    })
                  ]
                })
              }),
              jsxRuntimeExports.jsx("div", {
                className: "modal-users-list",
                children: Wn.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    color: "var(--text-secondary)",
                    padding: "20px",
                    fontSize: "13px"
                  },
                  children: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B."
                }) : Wn.map((Ut, Br) => {
                  const gn = Ut.full_name ? Ut.full_name.substring(0, 2).toUpperCase() : Ut.username ? Ut.username.substring(0, 2).toUpperCase() : "?", Jn = [
                    Ut.email,
                    Ut.first_name || Ut.last_name ? `${Ut.first_name || ""} ${Ut.last_name || ""}`.trim() : null
                  ].filter(Boolean).join(" \u2022 ") || `@${Ut.username}`, Zn = Br === fr;
                  return jsxRuntimeExports.jsxs("button", {
                    id: `new-chat-user-${Br}`,
                    className: `modal-user-item ${Zn ? "focused" : ""}`,
                    onClick: () => un(Ut),
                    style: Zn ? {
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
                              userId: Ut.id,
                              username: Ut.username,
                              displayName: Ut.full_name || Ut.username
                            })
                          }),
                          jsxRuntimeExports.jsx("span", {
                            className: "modal-user-details",
                            children: Jn
                          })
                        ]
                      })
                    ]
                  }, Ut.id);
                })
              })
            ]
          })
        }),
        D && jsxRuntimeExports.jsx(CreateGroupModal, {
          isOpen: D,
          onClose: () => T(false),
          onCreated: (Ut) => {
            T(false), Be(), ne("group"), se(Ut.id), de(Ut.name), Ne("group", Ut.id, true);
          }
        }),
        O && ie && jsxRuntimeExports.jsx(GroupMembersModal, {
          isOpen: O,
          onClose: () => M(false),
          groupId: ie,
          onGroupDeleted: () => {
            M(false), se(null), ne(null), g([]), Be();
          },
          onLeave: () => {
            M(false), se(null), ne(null), g([]), Be();
          }
        }),
        Xe && jsxRuntimeExports.jsx("div", {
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
          onClick: () => Sr(false),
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
            onClick: (Ut) => Ut.stopPropagation(),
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
                      la.length,
                      ")"
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    onClick: () => Sr(false),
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
                children: la.map((Ut) => {
                  const Br = getLiveWorkflowMessagePreview(Ut.message, Ut.attachment_url ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435" : "");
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
                            children: Ut.username || (Ut.is_operator ? "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440" : "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C")
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: new Date(Ut.created_at).toLocaleString("ru-RU", {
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
                          __html: formatMessageText(Br)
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
                            onClick: () => ye(Ut.id),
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
                              Sr(false), en(Ut.id);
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
                  }, Ut.id);
                })
              })
            ]
          })
        })
      ]
    });
  };
}
