import {Navigate,Outlet,Route,Routes} from '../client/Navigation';
import LoginPage from '../client/Login';
import PCMonitoring from '../client/PCMonitoring';
import {AutoPush} from '../client/extensions';
import {Fragment} from 'react';

export default function DailyRoutes({screens}) {
  const {
    ATMCommissionsPage,
    AbsWithdrawSettings,
    AbsWithdrawsList,
    AccessRequestsPage,
    AccountReconciliation,
    AddressMvdDirectory,
    AgentClientPinPage,
    ApplicationsList,
    ApplicationsListCredit,
    ApplicationsListDipozit,
    AtmPage,
    AuditLogsPage,
    BankCataloguePage,
    BulkAbsSearchPage,
    CardBalance,
    CardCashbackTable,
    CardCataloguePage,
    CardMonthlyCashbackTable,
    CardTable,
    CashByCodeATMHome,
    CashByCodePage,
    Checkout,
    ClientChangeApprovals,
    ClientDepartmentAccessPage,
    ComplianceCodeGuard,
    ComplianceListPage,
    ComplianceRequests,
    ComplianceScoreOptions,
    ComplianceSettings,
    CreditTable,
    CurrentAccountTable,
    CustomerDirectory,
    DailyTasksPage,
    DashboardAccountOperations,
    DashboardAgentKB,
    DashboardAgentKBCredit,
    DashboardAgentSMSKnowledgeBase,
    DashboardChairmanKnowledgeBase,
    DashboardChairmanReports,
    DashboardClientDocuments,
    DashboardDipozitKnowledgeBase,
    DashboardDirectorKnowledgeBase,
    DashboardDirectorReports,
    DashboardFrontovikAbsSearch,
    DashboardOperatorDatas,
    DashboardOperatorKnowledgeBase,
    DashboardOperatorPremies,
    DashboardOperatorProcessing,
    DashboardOperatorProcessingTransactionUniversal,
    DashboardOperatorProcessingTransactions,
    DashboardOperatorReports,
    DashboardOperatorTests,
    DashboardQRKnowledgeBase,
    DashboardWorkerCards,
    DashboardWorkerCredits,
    DashboardWorkerKB,
    DashboardWorkerPremies,
    DashboardWorkerReports,
    DashboardWorkerTests,
    DeclineManagementPage,
    DepositTable,
    DirectorSanctions,
    DocxGenerator,
    EQMSList,
    EmbosserPage,
    FeedbackPage,
    FrontovikComplianceRequests,
    GiftCard,
    GiftCardCredit,
    GiftCardDipozit,
    GroupsPage,
    InternetBankingPage,
    LiveWorkflowJoinPage,
    LogsPage,
    MailAgentPage,
    MainLayout,
    MassIssuancePage,
    MobileMainAccountsPage,
    MoneyTransferTable,
    MyApplications,
    MyApplicationsDipozit,
    OperatorFeedbackPage,
    OperatorGroupsPage,
    PVNSettings,
    PVNTransactionsList,
    PageNotFound,
    PaymentsTable,
    ProductLayout,
    ProxyPayPage,
    PushHistory,
    PushSender,
    QRMerchants,
    QRRewardsWorkspace,
    RedirectDashboard,
    RegisterPage,
    RequestAccessPage,
    RequireAuth,
    RequireRole,
    RohatPage,
    SMSHistory,
    SendSmsForm,
    SettingsPage,
    StudentCertificatesBulkPage,
    SubmitFeedbackPage,
    TableCashbackSettings,
    TerminalNames,
    TransactionTypes,
    TransactionsQR,
    Tsp,
    UnderDevelopmentPage,
    UsersPage
  } = screens;
  return (
      <Routes>
        <Route path={"/login"} element={<LoginPage />} />
        <Route path={"/auth/register"} element={<RequireAuth>
          <RequireRole allowedRoles={[3]}>
            <RegisterPage />
          </RequireRole>
        </RequireAuth>} />
        <Route element={<RequireAuth>
          <MainLayout />
        </RequireAuth>}>
          <Route path={"/"} element={<RedirectDashboard />} />
          <Route path={"/user/knowledge-base"} element={<DashboardAgentKB />} />
          <Route path={"/feedback"} element={<FeedbackPage />} />
          <Route path={"/submit-feedback"} element={<SubmitFeedbackPage />} />
          <Route path={"/groups"} element={<GroupsPage />} />
          <Route path={"/settings"} element={<SettingsPage />} />
          <Route path={"/live-session/:token"} element={<LiveWorkflowJoinPage />} />
          <Route path={"/under/development"} element={<UnderDevelopmentPage />} />
          <Route path={"/request-access"} element={<RequestAccessPage />} />
          <Fragment>
            <Route element={<RequireRole allowedRoles={[3]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/operator/premies/*"} element={<DashboardOperatorPremies />} />
              <Route path={"/operator/reports"} element={<DashboardOperatorReports />} />
              <Route path={"/operator/data"} element={<DashboardOperatorDatas />} />
              <Route path={"/operator/knowledge-base"} element={<DashboardOperatorKnowledgeBase />} />
              <Route path={"/operator/tests"} element={<DashboardOperatorTests />} />
              <Route path={"/operator/access-requests"} element={<AccessRequestsPage />} />
              <Route path={"/operator/client-access-requests"} element={<ClientDepartmentAccessPage />} />
              <Route path={"/operator/users"} element={<UsersPage />} />
              <Route path={"/operator/feedback"} element={<OperatorFeedbackPage />} />
              <Route path={"/operator/docx-generator"} element={<DocxGenerator />} />
              <Route path={"/operator/student-certificates"} element={<StudentCertificatesBulkPage />} />
              <Route path={"/operator/groups"} element={<OperatorGroupsPage />} />
              <Route path={"/operator/mobile-main-accounts"} element={<MobileMainAccountsPage />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[53]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/operator/proxy-pay"} element={<ProxyPayPage />} />
              <Route path={"/operator/proxy-pay/statement"} element={<DashboardAccountOperations proxyPayMode={true} />} />
            </Route>
          </Fragment>
          <Route element={<RequireRole allowedRoles={[6, 8]}>
            <Outlet />
          </RequireRole>}>
            <Route path={"/worker/premies"} element={<DashboardWorkerPremies />} />
            <Route path={"/worker/cards"} element={<DashboardWorkerCards />} />
            <Route path={"/worker/credits"} element={<DashboardWorkerCredits />} />
            <Route path={"/worker/tests"} element={<DashboardWorkerTests />} />
            <Route path={"/worker/knowledge-base"} element={<DashboardWorkerKB />} />
            <Route path={"/worker/reports"} element={<DashboardWorkerReports />} />
          </Route>
          <Fragment>
            <Route element={<RequireRole allowedRoles={[10]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/agent/card"} element={<GiftCard />} />
              <Route path={"/agent/card/:id"} element={<GiftCard edit={true} />} />
              <Route path={"/agent/my-applications"} element={<MyApplications />} />
              <Route path={"/agent/knowledge-base"} element={<DashboardAgentKB />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[10, 39]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/agent/applications-list"} element={<ApplicationsList />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[12]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/agent/dipozit/card"} element={<GiftCardDipozit />} />
              <Route path={"/agent/dipozit/card/:id"} element={<GiftCardDipozit edit={true} />} />
              <Route path={"/agent/dipozit/my-applications"} element={<MyApplicationsDipozit />} />
              <Route path={"/agent/dipozit/applications-list"} element={<ApplicationsListDipozit />} />
              <Route path={"/agent/dipozit/knowledge-base"} element={<DashboardDipozitKnowledgeBase />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[11]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/credit/card"} element={<GiftCardCredit />} />
              <Route path={"/credit/card/:id"} element={<GiftCardCredit edit={true} />} />
              <Route path={"/credit/applications-list"} element={<ApplicationsListCredit />} />
              <Route path={"/credit/knowledge-base"} element={<DashboardAgentKBCredit />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[13]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"agent-qr/transactions/list"} element={<TransactionsQR />} />
              <Route path={"agent-qr/merchants"} element={<QRMerchants />} />
              <Route path={"agent-qr/tsp"} element={<Tsp />} />
              <Route path={"agent-qr/knowledge-base"} element={<DashboardQRKnowledgeBase />} />
              <Route path={"accounts-qr/operations"} element={<AbsWithdrawsList />} />
              <Route path={"accounts-qr/settings"} element={<AbsWithdrawSettings />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[14]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"agent-sms/sms-sender"} element={<SendSmsForm />} />
              <Route path={"agent-sms/push-sender"} element={<PushSender />} />
          <Route path={"agent-sms/auto-push"} element={<AutoPush />} />
              <Route path={"agent-sms/knowledge-base"} element={<DashboardAgentSMSKnowledgeBase />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[3]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"agent-sms/sms-history"} element={<SMSHistory />} />
              <Route path={"agent-sms/push-history"} element={<PushHistory />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[15]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"agent-transaction/update-transaction"} element={<TransactionTypes />} />
              <Route path={"/agent-transaction/terminal-names"} element={<TerminalNames />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[16]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"agent-custom/eqms"} element={<EQMSList />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[23]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"cashback/settings"} element={<TableCashbackSettings />} />
              <Route path={"cashback/card-list"} element={<CardCashbackTable />} />
              <Route path={"cashback/monthly-limits"} element={<CardMonthlyCashbackTable />} />
              <Route path={"cashback/qr-list"} element={<QRRewardsWorkspace />} />
              <Route path={"cashback/qr-list/settings"} element={<QRRewardsWorkspace />} />
              <Route path={"cashback/qr-list/limits"} element={<QRRewardsWorkspace />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[24]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"agent-payments/list"} element={<PaymentsTable />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[25]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"pvn/transactions/list"} element={<PVNTransactionsList />} />
              <Route path={"pvn/settings/list"} element={<PVNSettings />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[26]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"accounts-qr/operations"} element={<AbsWithdrawsList />} />
              <Route path={"accounts-qr/settings"} element={<AbsWithdrawSettings />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[36]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/agent/client-pins"} element={<AgentClientPinPage />} />
            </Route>
          </Fragment>
          <Fragment>
            <Route path={"/embosser"} element={<RequireRole allowedRoles={[54]}>
              <EmbosserPage />
            </RequireRole>} />
            <Route path={"frontovik/change-approvals"} element={<RequireRole allowedRoles={[17, 35, 39, 49]}>
              <ClientChangeApprovals />
            </RequireRole>} />
            <Route element={<RequireRole allowedRoles={[42]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/declines"} element={<DeclineManagementPage />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[9]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/chairman/reports"} element={<DashboardChairmanReports />} />
              <Route path={"/chairman/knowledge-base"} element={<DashboardChairmanKnowledgeBase />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[17]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"frontovik/compliance-requests"} element={<FrontovikComplianceRequests />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[5]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/director/sanctions"} element={<DirectorSanctions />} />
              <Route path={"/director/reports"} element={<DashboardDirectorReports />} />
              <Route path={"/director/knowledge-base"} element={<DashboardDirectorKnowledgeBase />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[17, 35, 39, 50]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"frontovik/abs-search"} element={<DashboardFrontovikAbsSearch />} />
              <Route path={"frontovik/client-history"} element={<DashboardFrontovikAbsSearch historyPage={true} />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[3, 39]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/customers"} element={<CustomerDirectory />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[18, 17]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/processing/limits"} element={<DashboardOperatorProcessing />} />
              <Route path={"/processing/transactions"} element={<DashboardOperatorProcessingTransactions />} />
              <Route path={"/processing/transactions/:id"} element={<DashboardOperatorProcessingTransactions />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[13, 21, 53]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/processing-search/transactions"} element={<DashboardOperatorProcessingTransactionUniversal />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[61, 62, 63, 64, 65]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/pc-monitoring"} element={<PCMonitoring />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[27]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/client-documents"} element={<DashboardClientDocuments />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[28]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/card-balance"} element={<CardBalance />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[20, 17]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"accounts/account-operations"} element={<DashboardAccountOperations />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[31]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/admin/logs"} element={<LogsPage />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[32]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/admin/daily-tasks"} element={<DailyTasksPage />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[34]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/mail-agent"} element={<MailAgentPage />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[35]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/admin/audit-logs"} element={<AuditLogsPage />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[40]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/account-reconciliation"} element={<AccountReconciliation />} />
            </Route>
            <Route element={<RequireRole allowedRoles={[41]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/rohat"} element={<RohatPage />} />
            </Route>
          </Fragment>
          <Fragment>
            <Route element={<RequireRole allowedRoles={[56]}>
              <Outlet />
            </RequireRole>}>
              <Fragment>
                <Route path={"/atm/commissions"} element={<ATMCommissionsPage />} />
                <Route path={"/atm"} element={<CashByCodeATMHome />} />
                <Route path={"/atm/cashbycode"} element={<CashByCodePage />} />
              </Fragment>
            </Route>
            <Route element={<RequireRole allowedRoles={[19]}>
              <Outlet />
            </RequireRole>}>
              <Route path={"/atm/table"} element={<AtmPage />} />
              <Route path={"/atm/:id/report"} element={<Checkout />} />
            </Route>
          </Fragment>
          <Route path={"/product"} element={<RequireRole allowedRoles={[22]}>
            <ProductLayout />
          </RequireRole>}>
            <Route index={true} element={<Navigate to={"cards"} replace={true} />} />
            <Route path={"cards"} element={<CardTable />} />
            <Route path={"credits"} element={<CreditTable />} />
            <Route path={"accounts"} element={<CurrentAccountTable />} />
            <Route path={"deposits"} element={<DepositTable />} />
            <Route path={"transfers"} element={<MoneyTransferTable />} />
          </Route>
          <Route path={"/card-product-catalogue"} element={<RequireRole allowedRoles={[3, 57]}>
            <CardCataloguePage />
          </RequireRole>} />
          <Route path={"/loan-product-catalogue"} element={<RequireRole allowedRoles={[3, 58]}>
            <BankCataloguePage kind={"loan"} />
          </RequireRole>} />
          <Route path={"/deposit-product-catalogue"} element={<RequireRole allowedRoles={[3, 59]}>
            <BankCataloguePage kind={"deposit"} />
          </RequireRole>} />
          <Route>
            <Route path={"/mass-issuance"} element={<RequireRole allowedRoles={[60]}>
              <Navigate to={"/mass-issuance/clients"} replace={true} />
            </RequireRole>} />
            <Route path={"/mass-issuance/clients"} element={<RequireRole allowedRoles={[60]}>
              <MassIssuancePage kind={"clients"} key={"clients"} />
            </RequireRole>} />
            <Route path={"/mass-issuance/cards"} element={<RequireRole allowedRoles={[60]}>
              <MassIssuancePage kind={"cards"} key={"cards"} />
            </RequireRole>} />
            <Route path={"/mass-issuance/history"} element={<RequireRole allowedRoles={[60]}>
              <MassIssuancePage kind={"history"} key={"history"} />
            </RequireRole>} />
            <Route path={"/mass-issuance/notifications"} element={<RequireRole allowedRoles={[60]}>
              <MassIssuancePage kind={"notifications"} key={"notifications"} />
            </RequireRole>} />
          </Route>
          <Route element={<RequireRole allowedRoles={[33]}>
            <ComplianceCodeGuard>
              <Outlet />
            </ComplianceCodeGuard>
          </RequireRole>}>
            <Route path={"/compliance"} element={<Navigate to={"/compliance/white-list"} replace={true} />} />
            <Route path={"/compliance/white-list"} element={<ComplianceListPage listType={"white"} />} />
            <Route path={"/compliance/black-list"} element={<ComplianceListPage listType={"black"} />} />
            <Route path={"/compliance/settings"} element={<ComplianceSettings />} />
            <Route path={"/compliance/requests"} element={<ComplianceRequests />} />
            <Route path={"/compliance/score-options"} element={<ComplianceScoreOptions />} />
            <Route path={"/compliance/address-mvd-directory"} element={<AddressMvdDirectory />} />
            <Route path={"/compliance/bulk-abs-search"} element={<BulkAbsSearchPage />} />
          </Route>
          <Route path={"/internet-bank"} element={<RequireRole allowedRoles={[43]}>
            <InternetBankingPage />
          </RequireRole>} />
        </Route>
        <Route path={"*"} element={<PageNotFound />} />
      </Routes>
  );
}
