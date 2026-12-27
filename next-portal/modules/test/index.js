import dynamic from 'next/dynamic';
import {LoadingScreen} from '../../client/LoadingScreen';
import {bindRequireAuth,bindRequireRole} from '../../client/Access';
import bindMainLayout from './MainLayout';
import bindRedirectDashboard from './RedirectDashboard';
import bindDocxGenerator from './DocxGenerator';
import bindAbsWithdrawSettings from './AbsWithdrawSettings';
import bindTableCashbackSettings from './TableCashbackSettings';
import bindCardCashbackTable from './CardCashbackTable';
import bindCardMonthlyCashbackTable from './CardMonthlyCashbackTable';
import bindQRCashbackTable from './QRCashbackTable';
import bindPaymentsTable from './PaymentsTable';
import bindPVNSettings from './PVNSettings';
import bindAgentClientPinManagement from './AgentClientPinManagement';
import bindLogsPage from './LogsPage';
import bindDailyTasksPage from './DailyTasksPage';
import bindAuditLogsPage from './AuditLogsPage';
import bindAccountReconciliation from './AccountReconciliation';
import bindRohatPage from './RohatPage';
import bindProductLayout from './ProductLayout';
import bindCardTable from './CardTable';
import bindCreditTable from './CreditTable';
import bindCurrentAccountTable from './CurrentAccountTable';
import bindDepositTable from './DepositTable';
import bindMoneyTransferTable from './MoneyTransferTable';
import bindComplianceSettings from './ComplianceSettings';
import bindPageNotFound from './PageNotFound';

export function createScreens(){
  let services;
  const bound={};
  const screens={
    RequireAuth(...args){return bound.RequireAuth(...args);},
    RequireRole(...args){return bound.RequireRole(...args);},
    MainLayout(...args){return bound.MainLayout(...args);},
    RedirectDashboard(...args){return bound.RedirectDashboard(...args);},
    DocxGenerator(...args){return bound.DocxGenerator(...args);},
    AbsWithdrawSettings(...args){return bound.AbsWithdrawSettings(...args);},
    TableCashbackSettings(...args){return bound.TableCashbackSettings(...args);},
    CardCashbackTable(...args){return bound.CardCashbackTable(...args);},
    CardMonthlyCashbackTable(...args){return bound.CardMonthlyCashbackTable(...args);},
    QRCashbackTable(...args){return bound.QRCashbackTable(...args);},
    PaymentsTable(...args){return bound.PaymentsTable(...args);},
    PVNSettings(...args){return bound.PVNSettings(...args);},
    AgentClientPinManagement(...args){return bound.AgentClientPinManagement(...args);},
    LogsPage(...args){return bound.LogsPage(...args);},
    DailyTasksPage(...args){return bound.DailyTasksPage(...args);},
    AuditLogsPage(...args){return bound.AuditLogsPage(...args);},
    AccountReconciliation(...args){return bound.AccountReconciliation(...args);},
    RohatPage(...args){return bound.RohatPage(...args);},
    ProductLayout(...args){return bound.ProductLayout(...args);},
    CardTable(...args){return bound.CardTable(...args);},
    CreditTable(...args){return bound.CreditTable(...args);},
    CurrentAccountTable(...args){return bound.CurrentAccountTable(...args);},
    DepositTable(...args){return bound.DepositTable(...args);},
    MoneyTransferTable(...args){return bound.MoneyTransferTable(...args);},
    ComplianceSettings(...args){return bound.ComplianceSettings(...args);},
    PageNotFound(...args){return bound.PageNotFound(...args);},
    RegisterPage: dynamic(()=>import('./RegisterPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardAgentKB: dynamic(()=>import('./DashboardAgentKB').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    FeedbackPage: dynamic(()=>import('./FeedbackPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    SubmitFeedbackPage: dynamic(()=>import('./SubmitFeedbackPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    GroupsPage: dynamic(()=>import('./GroupsPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    SettingsPage: dynamic(()=>import('./SettingsPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    LiveWorkflowJoinPage: dynamic(()=>import('./LiveWorkflowJoinPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    UnderDevelopmentPage: dynamic(()=>import('./UnderDevelopmentPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    RequestAccessPage: dynamic(()=>import('./RequestAccessPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorPremies: dynamic(()=>import('./DashboardOperatorPremies').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorReports: dynamic(()=>import('./DashboardOperatorReports').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorDatas: dynamic(()=>import('./DashboardOperatorDatas').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorKnowledgeBase: dynamic(()=>import('./DashboardOperatorKnowledgeBase').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorTests: dynamic(()=>import('./DashboardOperatorTests').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    AccessRequestsPage: dynamic(()=>import('./AccessRequestsPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    UsersPage: dynamic(()=>import('./UsersPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    OperatorFeedbackPage: dynamic(()=>import('./OperatorFeedbackPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    StudentCertificatesBulkPage: dynamic(()=>import('./StudentCertificatesBulkPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    BulkAbsSearchPage: dynamic(()=>import('./BulkAbsSearchPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    OperatorGroupsPage: dynamic(()=>import('./OperatorGroupsPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    RohatABSPage: dynamic(()=>import('./RohatABSPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardWorkerPremies: dynamic(()=>import('./DashboardWorkerPremies').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardWorkerCards: dynamic(()=>import('./DashboardWorkerCards').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardWorkerCredits: dynamic(()=>import('./DashboardWorkerCredits').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardWorkerTests: dynamic(()=>import('./DashboardWorkerTests').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardWorkerKB: dynamic(()=>import('./DashboardWorkerKB').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardWorkerReports: dynamic(()=>import('./DashboardWorkerReports').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    GiftCard: dynamic(()=>import('./GiftCard').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    MyApplications: dynamic(()=>import('./MyApplications').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ApplicationsList: dynamic(()=>import('./ApplicationsList').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    GiftCardDipozit: dynamic(()=>import('./GiftCardDipozit').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    MyApplicationsDipozit: dynamic(()=>import('./MyApplicationsDipozit').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ApplicationsListDipozit: dynamic(()=>import('./ApplicationsListDipozit').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardDipozitKnowledgeBase: dynamic(()=>import('./DashboardDipozitKnowledgeBase').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    GiftCardCredit: dynamic(()=>import('./GiftCardCredit').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ApplicationsListCredit: dynamic(()=>import('./ApplicationsListCredit').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardAgentKBCredit: dynamic(()=>import('./DashboardAgentKBCredit').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    TransactionsQR: dynamic(()=>import('./TransactionsQR').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardQRKnowledgeBase: dynamic(()=>import('./DashboardQRKnowledgeBase').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    AbsWithdrawsList: dynamic(()=>import('./AbsWithdrawsList').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    SendSmsForm: dynamic(()=>import('./SendSmsForm').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardAgentSMSKnowledgeBase: dynamic(()=>import('./DashboardAgentSMSKnowledgeBase').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    SMSHistory: dynamic(()=>import('./SMSHistory').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    TransactionTypes: dynamic(()=>import('./TransactionTypes').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    TerminalNames: dynamic(()=>import('./TerminalNames').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    EQMSList: dynamic(()=>import('./EQMSList').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    PVNTransactionsList: dynamic(()=>import('./PVNTransactionsList').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ClientChangeApprovals: dynamic(()=>import('./ClientChangeApprovals').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DeclineManagementPage: dynamic(()=>import('./DeclineManagementPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardChairmanReports: dynamic(()=>import('./DashboardChairmanReports').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardChairmanKnowledgeBase: dynamic(()=>import('./DashboardChairmanKnowledgeBase').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    FrontovikComplianceRequests: dynamic(()=>import('./FrontovikComplianceRequests').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DirectorSanctions: dynamic(()=>import('./DirectorSanctions').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardDirectorReports: dynamic(()=>import('./DashboardDirectorReports').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardDirectorKnowledgeBase: dynamic(()=>import('./DashboardDirectorKnowledgeBase').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardFrontovikAbsSearch: dynamic(()=>import('./DashboardFrontovikAbsSearch').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    CustomerDirectory: dynamic(()=>import('./CustomerDirectory').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorProcessing: dynamic(()=>import('./DashboardOperatorProcessing').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorProcessingTransactions: dynamic(()=>import('./DashboardOperatorProcessingTransactions').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardOperatorProcessingTransactionUniversal: dynamic(()=>import('./DashboardOperatorProcessingTransactionUniversal').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardClientDocuments: dynamic(()=>import('./DashboardClientDocuments').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    CardBalance: dynamic(()=>import('./CardBalance').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    DashboardAccountOperations: dynamic(()=>import('./DashboardAccountOperations').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    MailAgentPage: dynamic(()=>import('./MailAgentPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    AtmPage: dynamic(()=>import('./AtmPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    Checkout: dynamic(()=>import('./Checkout').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ComplianceCodeGuard: dynamic(()=>import('./ComplianceCodeGuard').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ComplianceListPage: dynamic(()=>import('./ComplianceListPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ComplianceRequests: dynamic(()=>import('./ComplianceRequests').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    ComplianceScoreOptions: dynamic(()=>import('./ComplianceScoreOptions').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
    InternetBankingPage: dynamic(()=>import('./InternetBankingPage').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),
  };
  return {screens, initialize(context){
    services=context;
    bound.RequireAuth=bindRequireAuth(services);
    bound.RequireRole=bindRequireRole(services);
    bound.MainLayout=bindMainLayout(services);
    bound.RedirectDashboard=bindRedirectDashboard(services);
    bound.DocxGenerator=bindDocxGenerator(services);
    bound.AbsWithdrawSettings=bindAbsWithdrawSettings(services);
    bound.TableCashbackSettings=bindTableCashbackSettings(services);
    bound.CardCashbackTable=bindCardCashbackTable(services);
    bound.CardMonthlyCashbackTable=bindCardMonthlyCashbackTable(services);
    bound.QRCashbackTable=bindQRCashbackTable(services);
    bound.PaymentsTable=bindPaymentsTable(services);
    bound.PVNSettings=bindPVNSettings(services);
    bound.AgentClientPinManagement=bindAgentClientPinManagement(services);
    bound.LogsPage=bindLogsPage(services);
    bound.DailyTasksPage=bindDailyTasksPage(services);
    bound.AuditLogsPage=bindAuditLogsPage(services);
    bound.AccountReconciliation=bindAccountReconciliation(services);
    bound.RohatPage=bindRohatPage(services);
    bound.ProductLayout=bindProductLayout(services);
    bound.CardTable=bindCardTable(services);
    bound.CreditTable=bindCreditTable(services);
    bound.CurrentAccountTable=bindCurrentAccountTable(services);
    bound.DepositTable=bindDepositTable(services);
    bound.MoneyTransferTable=bindMoneyTransferTable(services);
    bound.ComplianceSettings=bindComplianceSettings(services);
    bound.PageNotFound=bindPageNotFound(services);
  }};
}
