import LogoImageComponent from "../Logo.jsx";
import LogoutButton from "./Logout.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useWebSocket } from "../../api/application/wsnotifications.js";
import { FaChevronDown, FaEye, FaEyeSlash } from "react-icons/fa";
import { MdPassword } from "react-icons/md";
import AlertMessage from "./AlertMessage.jsx";
import Spinner from "../Spinner.jsx";
import {
    Settings,
    BookOpen,
    GraduationCap,
    Award,
    BarChart2,
    PieChart,
    UserCog,
    Trophy,
    FileText,
    Database,
    CheckSquare,
    Settings2,
    CreditCard,
    PlusCircle,
    ListChecks,
    Briefcase,
    DollarSign,
    Wallet,
    PiggyBank,
    ArrowLeftRight,
    Landmark,
    Coins,
    ClipboardList,
    Banknote,
    Vault,
    History,
    QrCode,
    Activity,
    Receipt,
    Monitor,
    List,
    Sliders,
    MessageSquare,
    Send,
    Zap,
    RefreshCw,
    Type,
    Ship,
    Anchor,
    Users,
    Search,
    Cpu,
    ShieldAlert,
    ShieldCheck,
    ShieldX,
    Repeat,
    ZoomIn,
    Folder,
    Layers,
    HardDrive,
    Table,
    FileSpreadsheet,
    Eye,
    Gift,
    Wrench,
    Clock,
    User
} from "lucide-react";
import ProfileModal from "./ProfileModal.jsx";
import useChatStore from "../../store/useChatStore.js";
import useNavigationStore from "../../store/useNavigationStore.js";
import useNotificationStore from "../../store/useNotificationStore.js";
import { Tooltip, Dropdown, Menu, Input } from "antd";
import { AnimatePresence, motion as Motion } from "framer-motion";

// Motion of the SmartVision menu: folding groups and a highlight that slides.
const MENU_FOLD = {
    initial: { opacity: 0, height: 0 },
    animate: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
    transition: { duration: 0.2, ease: [0.2, 0.8, 0.2, 1] },
};
const ActiveHighlight = () => (
    <Motion.span
        aria-hidden="true"
        className="nav-active-highlight"
        layoutId="daily-nav-active"
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
    />
);

export default function Sidebar({ activeLink = "reports", isOpen: menuOpen, toggle }) {
    // A closed menu is fully hidden, so it keeps its contents: they can then
    // slide out with the panel instead of vanishing at once (MenuMotion.scss).
    const isOpen = true;
    const navigate = useNavigate();
    const [displayName, setDisplayName] = useState(
        localStorage.getItem("full_name") || localStorage.getItem("username") || "Неизвестное имя"
    );
    const [hasNewApplications, setHasNewApplications] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [modalError, setModalError] = useState("");
    const [loading, setLoading] = useState(false);
    const prevUnreadCountRef = useRef(0);
    const prevGroupsUnreadCountRef = useRef(0);
    const [alert, setAlert] = useState({
        show: false,
        message: "",
        type: "info",
        onClick: null,
    });
    const [roles, setRoles] = useState([]);
    const [ws, setWs] = useState(null);
    const [forcePasswordChange, setForcePasswordChange] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const setChatStoreUnreadCount = useChatStore(state => state.setUnreadCount);
    const setChatStoreGroupsUnreadCount = useChatStore(state => state.setGroupsUnreadCount);
    const muteUntil = useChatStore(state => state.muteUntil);
    const [unreadFeedbackCount, setUnreadFeedbackCount] = useState(0);
    const [unreadGroupsCount, setUnreadGroupsCount] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");
    const addNotification = useNotificationStore((state) => state.addNotification);

    const notifyLatestUnreadChat = useCallback(async (kind) => {
        const token = localStorage.getItem("access_token");
        if (!token) return;
        try {
            const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
            let candidates = [];
            if (kind === "group") {
                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/groups`, { headers });
                if (response.ok) {
                    candidates = (await response.json()).map((group) => ({
                        user_id: group.id,
                        username: group.name || "Группа",
                        unread_count: group.unread_count || 0,
                        last_message_at: group.last_message_at || group.updated_at,
                        chatType: "group",
                    }));
                }
            } else {
                const endpoints = roles.includes(3)
                    ? [["/api/feedback/threads", "support"], ["/api/feedback/direct-threads", "direct"]]
                    : [["/api/feedback/direct-threads", "direct"]];
                const responses = await Promise.all(endpoints.map(async ([endpoint, chatType]) => {
                    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}${endpoint}`, { headers });
                    if (!response.ok) return [];
                    return (await response.json()).map((thread) => ({ ...thread, chatType }));
                }));
                candidates = responses.flat();
            }
            const latest = candidates
                .filter((item) => Number(item.unread_count || 0) > 0)
                .sort((a, b) => new Date(b.last_message_at || 0) - new Date(a.last_message_at || 0))[0];
            if (!latest) return;
            addNotification({
                id: `chat-${latest.chatType}-${latest.user_id}-${latest.last_message_at || Date.now()}`,
                type: "chat",
                title: kind === "group" ? `Новое сообщение в «${latest.username}»` : `Сообщение от ${latest.username || "пользователя"}`,
                message: latest.message || "Нажмите, чтобы открыть диалог в мини-чате",
                action: { kind: "chat", chatType: latest.chatType, userId: Number(latest.user_id), name: latest.username || "Чат" },
            });
        } catch (error) {
            console.error("Не удалось определить чат с новым сообщением:", error);
        }
    }, [addNotification, roles]);

    const fetchUnreadFeedbackCount = useCallback(async () => {
        const token = localStorage.getItem("access_token");
        if (!token) return;

        try {
            const response = await fetch(
                `${import.meta.env.VITE_BACKEND_URL}/api/feedback/unread-count`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                },
            );

            if (response.ok) {
                const data = await response.json();
                setUnreadFeedbackCount(data.unread_count || 0);
                setChatStoreUnreadCount(data.unread_count || 0);
            }
        } catch (error) {
            console.error("Ошибка при получении непрочитанных сообщений фидбека:", error);
        }
    }, [setChatStoreUnreadCount]);

    const fetchGroupsUnreadCount = useCallback(async () => {
        const token = localStorage.getItem("access_token");
        if (!token) return;

        try {
            const response = await fetch(
                `${import.meta.env.VITE_BACKEND_URL}/api/groups/unread-count`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                },
            );

            if (response.ok) {
                const data = await response.json();
                setUnreadGroupsCount(data.unread_count || 0);
                setChatStoreGroupsUnreadCount(data.unread_count || 0);
            }
        } catch (error) {
            console.error("Ошибка при получении непрочитанных сообщений групп:", error);
        }
    }, [setChatStoreGroupsUnreadCount]);

    useEffect(() => {
        fetchUnreadFeedbackCount();
        fetchGroupsUnreadCount();
        const interval = setInterval(() => {
            fetchUnreadFeedbackCount();
            fetchGroupsUnreadCount();
        }, 15000);
        return () => clearInterval(interval);
    }, [fetchUnreadFeedbackCount, fetchGroupsUnreadCount]);

    useEffect(() => {
        if (unreadFeedbackCount > prevUnreadCountRef.current) {
            const isChatPage = window.location.pathname.includes("/feedback") || window.location.pathname.includes("/operator/feedback");
            const isMuted = muteUntil && new Date() < new Date(muteUntil);
            
            if (!isChatPage && !isMuted) {
                notifyLatestUnreadChat("chat");
            }
        }
        prevUnreadCountRef.current = unreadFeedbackCount;
    }, [unreadFeedbackCount, muteUntil, notifyLatestUnreadChat]);

    useEffect(() => {
        const handleOpenProfile = () => setIsProfileOpen(true);
        window.addEventListener('open-profile', handleOpenProfile);
        return () => {
            window.removeEventListener('open-profile', handleOpenProfile);
        };
    }, []);

    useEffect(() => {
        if (unreadGroupsCount > prevGroupsUnreadCountRef.current) {
            const isGroupsPage = (window.location.pathname.includes("/feedback") || window.location.pathname.includes("/operator/feedback")) && window.location.search.includes("tab=groups");
            const isMuted = muteUntil && new Date() < new Date(muteUntil);
            
            if (!isGroupsPage && !isMuted) {
                notifyLatestUnreadChat("group");
            }
        }
        prevGroupsUnreadCountRef.current = unreadGroupsCount;
    }, [unreadGroupsCount, muteUntil, notifyLatestUnreadChat]);



    // Проверка при монтировании компонента (отключена по требованию)
    useEffect(() => {
        // Автоматическая проверка смены пароля отключена
    }, []);

    // Функция для очистки localStorage и перенаправления на логин
    const clearStorageAndRedirect = useCallback(() => {
        localStorage.removeItem("role_ids");
        navigate("/login");
    }, [navigate]);

    // Функция для получения ролей пользователя
    const fetchUserRoles = useCallback(async () => {
        const token = localStorage.getItem("access_token");
        if (!token) {
            console.warn("Access token not found in localStorage");
            return [];
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_BACKEND_URL}/roles/user/my`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                },
            );

            if (!response.ok) {
                if (response.status === 403) {
                    clearStorageAndRedirect();
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const rolesData = await response.json();
            const roleIds = rolesData.map((role) => role.ID);

            console.log("Получены роли пользователя:", roleIds);
            return roleIds;
        } catch (error) {
            console.error("Ошибка при получении ролей пользователя:", error);
            return [];
        }
    }, [clearStorageAndRedirect]);

    // Загрузка ролей пользователя при монтировании компонента
    useEffect(() => {
        const loadRoles = async () => {
            try {
                const roleIds = await fetchUserRoles();

                if (roleIds.length > 0) {
                    localStorage.setItem("role_ids", JSON.stringify(roleIds));
                    setRoles(roleIds);
                    console.log("Роли успешно загружены и сохранены:", roleIds);
                } else {
                    console.log("Роли пользователя не найдены или пусты");
                }
            } catch (error) {
                console.error("Ошибка при загрузке ролей:", error);
            }
        };

        loadRoles();
    }, [fetchUserRoles]);

    // WebSocket для обновления ролей
    useEffect(() => {
        const token = localStorage.getItem("access_token");
        if (!token) return;

        const wsUrl = `${
            import.meta.env.VITE_BACKEND_URL_WS
        }/listen/roles?Authorization=${encodeURIComponent(token)}`;

        const websocket = new WebSocket(wsUrl);

        websocket.onopen = () => {
            console.log("WebSocket for roles connected");
        };

        websocket.onmessage = async (event) => {
            try {
                const data = JSON.parse(event.data);
                console.log("Received roles update via WebSocket:", data);

                if (data.type === "roles_updated" || data.role_ids) {
                    const freshRoleIds = await fetchUserRoles();

                    if (freshRoleIds.length > 0) {
                        localStorage.setItem("role_ids", JSON.stringify(freshRoleIds));
                        setRoles(freshRoleIds);

                        setAlert({
                            show: true,
                            message: "Роли пользователя были обновлены",
                            type: "success",
                        });
                    }
                }
            } catch (error) {
                console.error("Error parsing WebSocket message:", error);
            }
        };

        websocket.onerror = (error) => {
            console.error("WebSocket error:", error);

            const errorMessage = error?.message || "";
            if (errorMessage.includes("403") || errorMessage.includes("Forbidden")) {
                console.log("Обнаружена ошибка 403 в WebSocket, очищаем хранилище...");
                clearStorageAndRedirect();
            }
        };

        websocket.onclose = (event) => {
            console.log("WebSocket for roles closed", event.code, event.reason);

            if (
                event.code === 4003 ||
                event.reason?.includes("403") ||
                event.reason?.includes("Forbidden")
            ) {
                console.log("WebSocket закрыт с кодом 403, очищаем хранилище...");
                clearStorageAndRedirect();
                return;
            }

            if (event.code !== 1000 && event.code !== 1001) {
                console.log("WebSocket connection lost. Attempting to reconnect...");
                setTimeout(() => {
                    if (localStorage.getItem("access_token")) {
                        const newWebsocket = new WebSocket(
                            `${
                                import.meta.env.VITE_BACKEND_URL_WS
                            }/listen/roles?Authorization=${encodeURIComponent(
                                localStorage.getItem("access_token"),
                            )}`,
                        );
                        setWs(newWebsocket);
                    }
                }, 3000);
            }
        };

        setWs(websocket);

        return () => {
            if (websocket && websocket.readyState === WebSocket.OPEN) {
                websocket.close(1000, "Component unmounting");
            }
        };
    }, [fetchUserRoles, clearStorageAndRedirect]);

    // WebSocket для новых заявок
    const getWsUrl = () => {
        const envUrl = import.meta.env.VITE_BACKEND_APPLICATION_URL_WS;
        if (envUrl && !envUrl.includes("localhost") && !envUrl.includes("127.0.0.1")) {
            return envUrl + "/applications/portal";
        }
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        return `${protocol}//${window.location.hostname}:7676/applications/portal`;
    };
    const wsUrl = getWsUrl();
    const handleNewApplication = useCallback(
        (newApplication) => {
            console.log("Новая заявка в хедере:", newApplication);

            setHasNewApplications(true);
            if (activeLink !== "applications") {
                setAlert({
                    show: true,
                    message: `Новая заявка #${newApplication.ID} от ${newApplication.request_сreator}`,
                    type: "info",
                });
            }
        },
        [activeLink],
    );
    useWebSocket(wsUrl, handleNewApplication, [activeLink]);

    // Базовые ссылки меню (доступны всем) и дополнительные в зависимости от ролей
    const links = useMemo(() => {
        const baseLinks = [
            { name: "База знаний", href: "/user/knowledge-base", key: "knowledge", icon: BookOpen },
        ];

        if (!roles.includes(3)) {
            baseLinks.push({ 
                name: "Актив чат", 
                href: "/feedback", 
                key: "feedback", 
                icon: MessageSquare, 
                hasNotification: unreadFeedbackCount > 0 
            });
        }

        baseLinks.push({
            name: "Обратная связь",
            href: "/submit-feedback",
            key: "submit_feedback",
            icon: Send
        });

        const additionalLinks = [];

        if (roles.includes(6) || roles.includes(8)) {
            additionalLinks.push(
                { name: "Тесты", href: "/worker/tests", key: "tests", icon: GraduationCap },
                { name: "Моя премия", href: "/worker/premies", key: "worker_premies", icon: Award },
            );
        }

        if (roles.includes(5)) {
            additionalLinks.push({
                name: "Статистика моего офиса",
                href: "/director/reports",
                key: "director",
                icon: BarChart2
            });
        }

        if (roles.includes(9)) {
            additionalLinks.push({
                name: "Статистика банка",
                href: "/chairman/reports",
                key: "chairman",
                icon: PieChart
            });
        }

        if (roles.includes(3)) {
            additionalLinks.push({
                name: "Оператор",
                key: "operator",
                icon: UserCog,
                children: [
                    { name: "Премии", href: "/operator/premies", key: "premi", icon: Trophy },
                    {
                        name: "Отчеты",
                        href: "/operator/reports",
                        key: "reports_operator",
                        icon: FileText
                    },
                    { name: "Данные", href: "/operator/data", key: "data", icon: Database },
                    { name: "Тесты", href: "/operator/tests", key: "tests_operator", icon: CheckSquare },
                    {
                        name: "Управление Базой знаний",
                        href: "/operator/knowledge-base",
                        key: "kb_operator",
                        icon: Settings2
                    },
                    {
                        name: "Заявки на доступы",
                        href: "/operator/access-requests",
                        key: "access_requests_operator",
                        icon: Users
                    },
                    {
                        name: "Управление пользователями",
                        href: "/operator/users",
                        key: "users_operator",
                        icon: Users
                    },
                    {
                        name: "Генератор DOCX",
                        href: "/operator/docx-generator",
                        key: "docx_generator",
                        icon: FileText
                    },
                    {
                        name: "Справки студентам",
                        href: "/operator/student-certificates",
                        key: "student_certificates",
                        icon: FileSpreadsheet
                    },
                    {
                        name: "Пакетный поиск АБС",
                        href: "/operator/bulk-abs-search",
                        key: "bulk_abs_search",
                        icon: Search
                    },
                    {
                        name: "Актив чат (Оператор)",
                        href: "/operator/feedback",
                        key: "feedback_operator",
                        icon: MessageSquare,
                        hasNotification: unreadFeedbackCount > 0
                    },
                ],
            });
        }

        if (roles.includes(39)) {
            additionalLinks.push({
                name: "Клиенты",
                href: "/customers",
                key: "customers",
                icon: Users,
            });
        }

        if (roles.includes(42)) {
            additionalLinks.push({
                name: "Управление деклайнами",
                href: "/declines",
                key: "declines_management",
                icon: ShieldX,
            });
        }

        if (roles.includes(43)) {
            additionalLinks.push({
                name: "Интернет банк",
                href: "/internet-bank",
                key: "internet_bank",
                icon: Landmark,
            });
        }

        if (roles.includes(10)) {
            additionalLinks.push({
                name: "Заявки на карты",
                key: "application",
                icon: CreditCard,
                children: [
                    { name: "Карта", href: "/agent/card", key: "gift_card", icon: PlusCircle },
                    {
                        name: "Заявки",
                        href: "/agent/applications-list",
                        key: "applications",
                        icon: ListChecks,
                        hasNotification: hasNewApplications,
                    },
                ],
            });
        }

        if (roles.includes(22)) {
            additionalLinks.push({
                name: "Продукты банка",
                key: "products",
                icon: Briefcase,
                children: [
                    {
                        name: "Карты",
                        href: "/product/cards",
                        key: "product_cards",
                        icon: CreditCard
                    },
                    {
                        name: "Кредиты",
                        href: "/product/credits",
                        key: "product_credits",
                        icon: DollarSign
                    },
                    {
                        name: "Счета",
                        href: "/product/accounts",
                        key: "product_accounts",
                        icon: Wallet
                    },
                    {
                        name: "Депозиты",
                        href: "/product/deposits",
                        key: "product_deposits",
                        icon: PiggyBank
                    },
                    {
                        name: "Переводы",
                        href: "/product/transfers",
                        key: "product_transfers",
                        icon: ArrowLeftRight
                    },
                ],
            });
        }

        if (roles.includes(11)) {
            additionalLinks.push({
                name: "Заявки на кредиты",
                key: "credit",
                icon: Landmark,
                children: [
                    { name: "Кредит", href: "/credit/card", key: "gift_credit", icon: Coins },
                    { name: "Заявки", href: "/credit/applications-list", key: "credits", icon: ClipboardList },
                ],
            });
        }

        if (roles.includes(12)) {
            additionalLinks.push({
                name: "Заявки на депозиты",
                key: "deposit",
                icon: Banknote,
                children: [
                    { name: "Депозит", href: "/agent/dipozit/card", key: "gift_deposit", icon: Vault },
                    {
                        name: "Заявки",
                        href: "/agent/dipozit/applications-list",
                        key: "deposits",
                        icon: History
                    },
                ],
            });
        }

        if (roles.includes(13)) {
            additionalLinks.push({
                name: "Агент по QR-ам",
                key: "qr",
                icon: QrCode,
                children: [
                    {
                        name: "Транзакции",
                        href: "/agent-qr/transactions/list",
                        key: "list_qr",
                        icon: Activity
                    },
                    {
                        name: "QR другого банка выписки",
                        href: "/accounts-qr/operations",
                        key: "qr_another_bank_transactions",
                        icon: Receipt
                    },
                    {
                        name: "QR другого банка настройки",
                        href: "/accounts-qr/settings",
                        key: "qr_another_bank_settings",
                        icon: Settings
                    },
                ],
            });
        }

        if (roles.includes(25)) {
            additionalLinks.push({
                name: "Управления ПВН",
                key: "pvn",
                icon: Monitor,
                children: [
                    {
                        name: "ПВН транзакций",
                        href: "/pvn/transactions/list",
                        key: "pvn_transactions",
                        icon: List
                    },
                    {
                        name: "ПВН настройки",
                        href: "/pvn/settings/list",
                        key: "pvn_settings",
                        icon: Sliders
                    },
                ],
            });
        }

        if (roles.includes(14) || roles.includes(3)) {
            additionalLinks.push({
                name: "Агент по SMS",
                key: "sms",
                icon: MessageSquare,
                children: [
                    ...(roles.includes(14) ? [{
                        name: "Отправка SMS",
                        href: "/agent-sms/sms-sender",
                        key: "sms_send",
                        icon: Send
                    }] : []),
                    ...(roles.includes(3) ? [{
                        name: "История SMS",
                        href: "/agent-sms/sms-history",
                        key: "sms_history",
                        icon: History
                    }] : []),
                ],
            });
        }

        if (roles.includes(15)) {
            additionalLinks.push({
                name: "Агент по транзакциям",
                key: "transactions",
                icon: Zap,
                children: [
                    {
                        name: "Обновление типа транзакции",
                        href: "/agent-transaction/update-transaction",
                        key: "update_transaction",
                        icon: RefreshCw
                    },
                    {
                        name: "Названия терминалов",
                        href: "/agent-transaction/terminal-names",
                        key: "terminal_names",
                        icon: Type
                    },
                ],
            });
        }

        if (roles.includes(16)) {
            additionalLinks.push({
                name: "Агент по таможне",
                key: "customs",
                icon: Ship,
                children: [
                    {
                        name: "Просмотр/Оплата таможни",
                        href: "/agent-custom/eqms",
                        key: "eqms_list",
                        icon: Anchor
                    },
                ],
            });
        }

        if (roles.includes(17) || roles.includes(35)) {
            additionalLinks.push({
                name: "Фронтовик",
                key: "frontovik",
                icon: Users,
                children: [
                    {
                        name: "Поиск клиентов в АБС",
                        href: "/frontovik/abs-search",
                        key: "abs_search",
                        icon: Search
                    },
                    ...(roles.includes(17) ? [{
                        name: "Заявки на Compliance",
                        href: "/frontovik/compliance-requests",
                        key: "frontovik_compliance_requests",
                        icon: FileText
                    }] : []),
                ],
            });
        }

        if (roles.includes(18)) {
            additionalLinks.push({
                name: "Процессинг",
                key: "processing",
                icon: Cpu,
                children: [
                    {
                        name: "Лимиты",
                        href: "/processing/limits",
                        key: "limits",
                        icon: ShieldAlert,
                        description: "Управление лимитами карт",
                    },
                    {
                        name: "Транзакции",
                        href: "/processing/transactions",
                        key: "transactions",
                        icon: Repeat,
                        description: "Мониторинг транзакций",
                    },
                ],
            });
        }

        if (roles.includes(21)) {
            additionalLinks.push({
                name: "Поиск по процессингу",
                key: "processing_search",
                icon: Search,
                children: [
                    {
                        name: "Поиск транзакций",
                        href: "/processing-search/transactions",
                        key: "transactions_search",
                        icon: ZoomIn,
                        description: "Мониторинг транзакций универсальный поиск",
                    },
                ],
            });
        }

        if (roles.includes(27)) {
            additionalLinks.push({
                name: "База документов клиентов",
                href: "/client-documents",
                key: "client_documents",
                icon: Folder
            });
        }

        if (roles.includes(28)) {
            additionalLinks.push({
                name: "Остатки по картам",
                href: "/card-balance",
                key: "card_balance",
                icon: Layers
            });
        }

        if (roles.includes(19)) {
            additionalLinks.push({
                name: "Банкоматы",
                key: "atms",
                icon: HardDrive,
                children: [
                    {
                        name: "Таблица банкоматов",
                        href: "/atm/table",
                        key: "atm_table",
                        icon: Table,
                        description: "Таблица ATM",
                    },
                ],
            });
        }

        if (roles.includes(20)) {
            additionalLinks.push({
                name: "Выписки со счетов",
                key: "acc_operations",
                icon: FileSpreadsheet,
                children: [
                    {
                        name: "Просмотр выписки со счетов",
                        href: "/accounts/account-operations",
                        key: "account_operations",
                        icon: Eye
                    },
                ],
            });
        }

        if (roles.includes(40)) {
            additionalLinks.push({
                name: "Сверка отчетов",
                key: "account_reconciliation_group",
                icon: FileSpreadsheet,
                children: [
                    {
                        name: "Сверка счетов",
                        href: "/account-reconciliation",
                        key: "account_reconciliation",
                        icon: CheckSquare,
                        description: "Сверка операций по счету с процессингом",
                    },
                ],
            });
        }

        if (roles.includes(41)) {
            additionalLinks.push({
                name: "Управление Рохат",
                href: "/rohat",
                key: "rohat",
                icon: Wallet,
                description: "Лимиты, задолженность и комиссии Рохат",
            });
        }

        if (roles.includes(23)) {
            additionalLinks.push({
                name: "Кэшбэк",
                key: "cashbacks",
                icon: Gift,
                children: [
                    {
                        name: "Настройки кэшбэк-ов",
                        href: "/cashback/settings",
                        key: "cashbacks_settings",
                        icon: Wrench
                    },
                    {
                        name: "Кэшбэк по картам",
                        href: "/cashback/card-list",
                        key: "card_cashback_list",
                        icon: CreditCard
                    },
                    {
                        name: "Месячные лимиты",
                        href: "/cashback/monthly-limits",
                        key: "cashback_monthly_limits",
                        icon: Activity
                    },
                    {
                        name: "Кэшбэк по QR",
                        href: "/cashback/qr-list",
                        key: "qr_cashback_list",
                        icon: QrCode
                    },
                ],
            });
        }

        if (roles.includes(24)) {
            additionalLinks.push({
                name: "Платежи",
                key: "payments",
                icon: CreditCard,
                children: [
                    {
                        name: "Список платежей",
                        href: "/agent-payments/list",
                        key: "payments_list",
                        icon: List
                    },
                ],
            });
        }

        if (roles.includes(31)) {
            additionalLinks.push({
                name: "Логи",
                key: "logs",
                icon: FileText,
                children: [
                    {
                        name: "Просмотр логов",
                        href: "/admin/logs",
                        key: "logs_viewer",
                        icon: List
                    },
                ],
            });
        }

        if (roles.includes(32)) {
            additionalLinks.push({
                name: "Фоновые задачи",
                key: "daily_tasks",
                icon: Clock,
                children: [
                    {
                        name: "Управление джобами",
                        href: "/admin/daily-tasks",
                        key: "dt_management",
                        icon: Sliders
                    },
                ],
            });
        }

        if (roles.includes(33)) {
            additionalLinks.push({
                name: "Комплайнс",
                key: "compliance",
                icon: ShieldAlert,
                children: [
                    {
                        name: "Белые списки",
                        href: "/compliance/white-list",
                        key: "compliance_white_list",
                        icon: ShieldCheck
                    },
                    {
                        name: "Черные списки",
                        href: "/compliance/black-list",
                        key: "compliance_black_list",
                        icon: ShieldX
                    },
                    {
                        name: "Настройки сходства",
                        href: "/compliance/settings",
                        key: "compliance_settings",
                        icon: Sliders
                    },
                    {
                        name: "Справочник баллов",
                        href: "/compliance/score-options",
                        key: "compliance_score_options",
                        icon: Table
                    },
                    {
                        name: "Заявки на проверку",
                        href: "/compliance/requests",
                        key: "compliance_requests",
                        icon: FileText
                    },
                ],
            });
        }

        if (roles.includes(34)) {
            additionalLinks.push({
                name: "Почтовый агент",
                key: "mail_agent",
                icon: Send,
                children: [
                    {
                        name: "Отправка почты",
                        href: "/mail-agent",
                        key: "mail_agent_send",
                        icon: Send
                    },
                ],
            });
        }

        if (roles.includes(35)) {
            additionalLinks.push({
                name: "Аудит",
                key: "audit",
                icon: ClipboardList,
                children: [
                    {
                        name: "Логи фронтовиков",
                        href: "/admin/audit-logs",
                        key: "audit_logs_viewer",
                        icon: List
                    },
                ],
            });
        }

        if (roles.includes(36)) {
            additionalLinks.push({
                name: "Управление PIN-кодами",
                key: "agent_client_pins",
                icon: ShieldAlert,
                children: [
                    {
                        name: "Список PIN-кодов",
                        href: "/agent/client-pins",
                        key: "client_pins_list",
                        icon: List
                    },
                ],
            });
        }

        return [...baseLinks, ...additionalLinks];
    }, [roles, hasNewApplications, unreadFeedbackCount, unreadGroupsCount]);

    const setNavigationLinks = useNavigationStore(state => state.setLinks);
    useEffect(() => {
        setNavigationLinks(links);
    }, [links, setNavigationLinks]);

    const filteredLinks = useMemo(() => {
        if (!searchQuery.trim()) return links;

        const query = searchQuery.toLowerCase();
        return links
            .map((link) => {
                if (link.children) {
                    const parentMatches = link.name.toLowerCase().includes(query);
                    const matchingChildren = link.children.filter((child) =>
                        child.name.toLowerCase().includes(query)
                    );

                    if (parentMatches || matchingChildren.length > 0) {
                        return {
                            ...link,
                            children: parentMatches ? link.children : matchingChildren,
                        };
                    }
                    return null;
                }

                if (link.name.toLowerCase().includes(query)) {
                    return link;
                }

                return null;
            })
            .filter(Boolean);
    }, [links, searchQuery]);

    const [openDropdowns, setOpenDropdowns] = useState({});

    useEffect(() => {
        const newOpen = {};
        links.forEach((link) => {
            if (
                link.children &&
                link.children.some((child) => child.key === activeLink)
            ) {
                newOpen[link.key] = true;
            }
        });
        setOpenDropdowns((prev) => ({
            ...prev,
            ...newOpen,
        }));
    }, [links, activeLink]);

    const toggleDropdown = (key) => {
        setOpenDropdowns((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const createRipple = (event) => {
        const element = event.currentTarget;
        const circle = document.createElement("span");
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;
        const rect = element.getBoundingClientRect();

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add("ripple-effect");

        const existingRipple = element.querySelector(".ripple-effect");
        if (existingRipple) existingRipple.remove();

        element.appendChild(circle);
        window.setTimeout(() => circle.remove(), 600);
    };

    const handleChangePassword = () => {
        setIsModalOpen(true);
        setModalError("");
        setNewPassword("");
        setConfirmNewPassword("");
        setShowNewPassword(false);
        setShowConfirmPassword(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setModalError("");

        if (newPassword !== confirmNewPassword) {
            setModalError("Пароли не совпадают");
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem("access_token");
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/user`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    new_password: newPassword,
                }),
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(
                    errorData?.detail || "Не удалось изменить пароль",
                );
            }

            // Обновляем дату последней смены пароля
            localStorage.setItem("last_password_change", new Date().toISOString());
            // Помечаем проверку дефолтного пароля как выполненную
            localStorage.setItem("password_check_done", "true");

            setIsModalOpen(false);
            setForcePasswordChange(false);
            alert("Пароль успешно изменен!");
        } catch (err) {
            setModalError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleApplicationsClick = () => {
        setHasNewApplications(false);
        if (window.innerWidth <= 768) {
            toggle();
        }
    };

    const handleLinkClick = () => {
        if (window.innerWidth <= 768) {
            toggle();
        }
    };

    // Блокируем взаимодействие с sidebar, если требуется смена пароля
    const sidebarStyle = forcePasswordChange
        ? { pointerEvents: "none", opacity: 0.5 }
        : {};

    return (
        <>
            {alert.show && (
                <AlertMessage
                    message={alert.message}
                    type={alert.type}
                    onClick={alert.onClick}
                    onClose={() => setAlert({ ...alert, show: false })}
                    duration={5000}
                />
            )}
            <aside
                className={`sidebar ${menuOpen ? "open" : "collapsed"}`}
                inert={!menuOpen}
                style={sidebarStyle}
            >

                {isOpen && (
                    <div className="sidebar-search-container">
                        <Input
                            placeholder="Поиск по меню..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            allowClear
                            prefix={<Search size={16} />}
                        />
                    </div>
                )}
                <nav className={`nav-links ${isOpen ? "visible" : "collapsed-nav"}`}>
                    {filteredLinks.map((link) => {
                        if (link.children) {
                            const isDropdownOpen = searchQuery.trim()
                                ? true
                                : (openDropdowns[link.key] || false);
                            const isActive = link.children.some(
                                (child) => child.key === activeLink,
                            );

                            const content = (
                                <div key={link.key} className="dropdown-wrapper">
                                    <button
                                        className={`dropdown-toggle ${isActive ? "active" : ""} ${!isOpen ? "collapsed-btn" : ""}`}
                                        onClick={(e) => {
                                            createRipple(e);
                                            toggleDropdown(link.key);
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: isOpen ? 'flex-start' : 'center', width: '100%' }}>
                                            {link.icon && <link.icon size={20} style={{ marginRight: isOpen ? '12px' : '0' }} />}
                                            {isOpen && link.name}
                                        </div>
                                        {isOpen && (
                                            <span
                                                className={`dropdown-arrow ${
                                                    isDropdownOpen ? "open" : ""
                                                }`}
                                            >
                                                <FaChevronDown size={16} />
                                            </span>
                                        )}
                                    </button>
                                    <AnimatePresence initial={false}>
                                    {isDropdownOpen && isOpen && (
                                        <Motion.div key="group" className="sub-menu-fold" {...MENU_FOLD}>
                                        <div className="sub-menu">
                                            {link.children.map((child) => (
                                                <Link
                                                    key={child.key}
                                                    to={child.href}
                                                    className={`sub-link ${
                                                        child.key === activeLink ? "active" : ""
                                                    }`}
                                                    onClick={(e) => {
                                                        createRipple(e);
                                                        handleLinkClick();
                                                    }}
                                                >
                                                    {child.key === activeLink && <ActiveHighlight />}
                                                    {child.icon && <child.icon size={18} style={{ marginRight: '10px' }} />}
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                        </Motion.div>
                                    )}
                                    </AnimatePresence>
                                </div>
                            );

                            if (!isOpen) {
                                const dropdownMenuItems = {
                                    items: [
                                        {
                                            key: `group-${link.key}`,
                                            type: 'group',
                                            label: link.name,
                                            children: link.children.map((child) => ({
                                                key: child.key,
                                                icon: child.icon ? <child.icon size={16} /> : null,
                                                label: (
                                                    <Link to={child.href} onClick={handleLinkClick}>
                                                        {child.name}
                                                    </Link>
                                                ),
                                            })),
                                        },
                                    ],
                                };
                                return (
                                    <Dropdown
                                        key={link.key}
                                        trigger={['click', 'hover']}
                                        placement="rightTop"
                                        menu={dropdownMenuItems}
                                        overlayClassName="collapsed-flyout-menu"
                                    >
                                        <div className="collapsed-dropdown-trigger">
                                            {content}
                                        </div>
                                    </Dropdown>
                                );
                            }

                            return content;
                        }

                        const linkContent = (
                            <Link
                                key={link.key}
                                to={link.href}
                                className={`${link.key === activeLink ? "active" : ""} ${!isOpen ? "collapsed-link" : ""}`}
                                style={{ justifyContent: isOpen ? 'flex-start' : 'center' }}
                                onClick={(e) => {
                                    createRipple(e);
                                    if (link.key === "applications") {
                                        handleApplicationsClick();
                                    } else {
                                        handleLinkClick();
                                    }
                                }}
                            >
                                {link.key === activeLink && <ActiveHighlight />}
                                {link.icon && <link.icon size={20} style={{ marginRight: isOpen ? '12px' : '0' }} />}
                                {isOpen && link.name}
                                {link.hasNotification && (
                                    <span className="notification-dot"></span>
                                )}
                            </Link>
                        );

                        return !isOpen ? (
                            <Tooltip key={link.key} title={link.name} placement="right">
                                {linkContent}
                            </Tooltip>
                        ) : linkContent;
                    })}
                </nav>
                <div className={`sidebar-quick-actions ${isOpen ? "" : "collapsed"}`}>
                    <button type="button" className={activeLink === "settings" ? "active" : ""} onClick={() => navigate("/settings")} title="Настройки">
                        <Settings size={19} />
                        {isOpen && <span>Настройки</span>}
                    </button>
                    <button type="button" onClick={() => setIsProfileOpen(true)} title="Профиль">
                        <User size={19} />
                        {isOpen && <span>Профиль</span>}
                    </button>
                </div>
            </aside>
            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>
                            {forcePasswordChange ? "Требуется смена пароля" : "Смена пароля"}
                        </h3>
                        {forcePasswordChange && (
                            <p style={{ color: "#ff6b6b", marginBottom: "15px" }}>
                                Вы должны сменить пароль, чтобы продолжить работу с системой.
                            </p>
                        )}
                        <form onSubmit={handleSubmit}>
                            <label>
                                Новый пароль:
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            padding: '4px',
                                        }}
                                    >
                                        {showNewPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                    </button>
                                </div>
                            </label>
                            <label>
                                Подтвердите новый пароль:
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmNewPassword}
                                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            padding: '4px',
                                        }}
                                    >
                                        {showConfirmPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                    </button>
                                </div>
                            </label>
                            {modalError && <div className="modal-error">{modalError}</div>}
                            <div className="modal-buttons">
                                <button type="submit" disabled={loading}>
                                    {loading ? "Сохраняю..." : "Сменить пароль"}
                                </button>
                                {!forcePasswordChange && (
                                    <button type="button" onClick={() => setIsModalOpen(false)}>
                                        Отмена
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ProfileModal
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
                onProfileUpdated={(newName) => {
                    if (newName) {
                        setDisplayName(newName);
                    }
                }}
            />
        </>
    );
}
