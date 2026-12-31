// GENERATED — typed chained surface. Regenerate with the sdk-generator.
import type { JsonValue } from "../validator.js";

export interface SendPulseServices {
  "a360": {
    "autoresponders": {
      autorespondersConversions(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      autorespondersConversionsGroupStatFiltered(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      autorespondersGroupStatFiltered(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      autorespondersIndex(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      autorespondersList(params?: Record<string, unknown>): Promise<JsonValue>;
      autorespondersTotalStats(params: { "id": string | number; "flow_type"?: string; "deleted"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "autorespondersConversions": {
      autorespondersConversionsAll(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      autorespondersConversionsGoal(params: { "id": string | number; "goalId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      autorespondersConversionsGoals(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      autorespondersConversionsMainTrigger(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      conversionsAllGroupStatFiltered(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      conversionsGoalGroupStatFiltered(params: { "id": string | number; "goalId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      conversionsGoalsGroupStatFiltered(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      conversionsMainTriggerGroupStatFiltered(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "events": {
      eventsDeleteLog(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "statsAction": {
      statsActionGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsActionGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsCondition": {
      statsTriggerGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsTriggerGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsEmail": {
      statsEmailAddresses(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsEmailGroupStat(params: { "emails[]"?: unknown[]; "sent_date_from"?: string; "sent_date_to"?: string; "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsEmailGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsFilter": {
      statsFilterGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsFilterGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsFlowOperator": {
      statsFlowOperatorAddresses(params: { "sortField"?: string; "sortDirection"?: string; "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsGoal": {
      statsGoalGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsGoalGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsMainTrigger": {
      statsMainTriggerAddresses(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsMainTriggerGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsMainTriggerGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsMessenger": {
      statsMessengerAddresses(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsMessengerGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsMessengerGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsPause": {
      statsPauseAddresses(params: { "limit": string | number; "sortField"?: string; "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsPauseGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsPauseGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsPush": {
      statsPushAddresses(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsPushGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsPushGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsSMS": {
      statsSmsAddresses(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsSmsGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsSmsGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "statsViber": {
      statsViberAddresses(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsViberGroupStat(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
      statsViberGroupStatFiltered(params: { "elementId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "chatbot": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "dialogLabels": {
      assignDialogLabels(params?: Record<string, unknown>): Promise<JsonValue>;
      createDialogLabel(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteDialogLabel(params: { "dialog_label": string } & Record<string, unknown>): Promise<JsonValue>;
      getDialogLabels(params?: Record<string, unknown>): Promise<JsonValue>;
      updateDialogLabel(params: { "dialog_label": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "dialogs": {
      filterDialogs(params?: Record<string, unknown>): Promise<JsonValue>;
      getDialogs(params: { "search_after"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "operatorGroups": {
      addOperatorGroupMembers(params: { "operator_group": string } & Record<string, unknown>): Promise<JsonValue>;
      createOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteOperatorGroup(params: { "operator_group": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteOperatorGroupMember(params: { "operator_group": string; "operator_group_member": string } & Record<string, unknown>): Promise<JsonValue>;
      getOperatorGroupMembers(params: { "operator_group": string } & Record<string, unknown>): Promise<JsonValue>;
      getOperatorGroups(params?: Record<string, unknown>): Promise<JsonValue>;
      updateOperatorGroup(params: { "operator_group": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "operators": {
      getOperatorCurrentStatistics(params: { "operator": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getOperatorPeriodStatistics(params: { "operator": string | number; "from"?: string; "to"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getOperators(params?: Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "crm": {
    "attachments": {
      batchCreateAttachments(params?: Record<string, unknown>): Promise<JsonValue>;
      createAttachment(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteAttachment(params: { "attachmentId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateAttachment(params: { "attachmentId": string } & Record<string, unknown>): Promise<JsonValue>;
      uploadFiles(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "boards": {
      createBoard(params?: Record<string, unknown>): Promise<JsonValue>;
      createBoardAttribute(params: { "boardId": string } & Record<string, unknown>): Promise<JsonValue>;
      createBoardStep(params: { "boardId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getBoard(params: { "boardId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listBoardAttributes(params: { "boardId": string } & Record<string, unknown>): Promise<JsonValue>;
      listBoards(params?: Record<string, unknown>): Promise<JsonValue>;
      updateBoard(params: { "boardId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateBoardAttribute(params: { "boardId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateBoardStep(params: { "boardId": string; "stepId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "comments": {
      createCompanyComment(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      createContactComment(params: { "contactId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createDealComment(params: { "dealId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createTaskComment(params: { "taskId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteCompanyComment(params: { "companyId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteContactComment(params: { "contactId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteDealComment(params: { "dealId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteTaskComment(params: { "taskId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCompanyComments(params: { "message"?: string; "limit"?: string | number; "offset"?: string | number; "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      listContactComments(params: { "message"?: string; "limit"?: string | number; "offset"?: string | number; "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealComments(params: { "message"?: string; "limit"?: string | number; "offset"?: string | number; "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      listTaskComments(params: { "message"?: string; "limit"?: string | number; "offset"?: string | number; "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateCompanyComment(params: { "companyId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateContactComment(params: { "contactId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateDealComment(params: { "dealId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateTaskComment(params: { "taskId": string; "commentId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "companies": {
      batchDeleteCompanies(params?: Record<string, unknown>): Promise<JsonValue>;
      createCompany(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteCompany(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      getCompany(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      getCompanyHistory(params: { "dateFrom"?: string; "dateTo"?: string; "limit"?: string | number; "offset"?: string | number; "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      searchCompanies(params?: Record<string, unknown>): Promise<JsonValue>;
      searchCompaniesShort(params?: Record<string, unknown>): Promise<JsonValue>;
      updateCompany(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "companyAttributes": {
      batchSetCompanyAttributeValues(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      createCompanyAttribute(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteCompanyAttribute(params: { "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteCompanyAttributeValue(params: { "companyId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCompanyAttributeValues(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCompanyAttributes(params?: Record<string, unknown>): Promise<JsonValue>;
      setCompanyAttributeValue(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateCompanyAttribute(params: { "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateCompanyAttributeValue(params: { "companyId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "companyChannels": {
      addCompanyEmail(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      addCompanyMessenger(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      addCompanyPhone(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      batchAddCompanyEmails(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      batchAddCompanyMessengers(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      batchAddCompanyPhones(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteCompanyEmail(params: { "companyId": string; "emailId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteCompanyMessenger(params: { "companyId": string; "messengerId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteCompanyPhone(params: { "companyId": string; "phoneId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCompanyEmails(params: { "email"?: string; "limit"?: string | number; "offset"?: string | number; "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCompanyMessengers(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCompanyPhones(params: { "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateCompanyEmail(params: { "companyId": string; "emailId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateCompanyMessenger(params: { "companyId": string; "messengerId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateCompanyPhone(params: { "companyId": string; "phoneId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contactAttributes": {
      batchSetContactAttributeValues(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      createContactAttribute(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactAttribute(params: { "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteContactAttributeValue(params: { "contactId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      listContactAttributeValues(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      listContactAttributes(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactAttributeValue(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateContactAttribute(params: { "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateContactAttributeValue(params: { "contactId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contactChannels": {
      addContactEmails(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      addContactMessenger(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      addContactPhone(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteContactEmail(params: { "contactId": string; "emailId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteContactMessenger(params: { "contactId": string; "messengerId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteContactPhone(params: { "contactId": string; "phoneId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateContactEmail(params: { "contactId": string; "emailId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateContactMessenger(params: { "contactId": string; "messengerId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateContactPhone(params: { "contactId": string; "phoneId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      attachContactToCompany(params: { "contactId": string; "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      createContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      detachContactFromCompany(params: { "contactId": string; "companyId": string } & Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "contactId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getContactByExternalId(params: { "externalContactId": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactByMessengerContactId(params: { "messengerContactId": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactEduStatistics(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactHistory(params: { "fromDate": string; "toDate": string; "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      listContactDeals(params: { "contactId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listContactEduPayments(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      searchContacts(params?: Record<string, unknown>): Promise<JsonValue>;
      searchContactsByEmail(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContact(params: { "contactId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "customTabs": {
      addCustomTabAttributes(params: { "customTabId": string } & Record<string, unknown>): Promise<JsonValue>;
      createCustomTab(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteCustomTab(params: { "customTabId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCustomTabs(params?: Record<string, unknown>): Promise<JsonValue>;
      removeCustomTabAttributes(params: { "customTabId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateCustomTab(params: { "customTabId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "dealAttributes": {
      createDealAttribute(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteDealAttribute(params: { "pipelineId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteDealAttributeValue(params: { "dealId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealAttributeValues(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealAttributes(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealAttributesByPipeline(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
      setDealAttributeValue(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateDealAttribute(params: { "pipelineId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateDealAttributeValue(params: { "dealId": string; "attributeId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "dealContacts": {
      attachContactToDeal(params: { "dealId": string; "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      detachContactFromDeal(params: { "dealId": string; "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealContacts(params: { "dealId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "dealExpenses": {
      createDealExpense(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteDealExpense(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getDealExpense(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealExpenses(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateDealExpense(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "dealProducts": {
      addProductToDeal(params?: Record<string, unknown>): Promise<JsonValue>;
      listContactDealProducts(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealProducts(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      removeProductFromDeal(params: { "headId": string | number; "categoryId": string; "productId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateDealProduct(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "deals": {
      changeDealPipeline(params: { "dealId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createDeal(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteDeal(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteDealExpiration(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      getDeal(params: { "dealId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getDealHistory(params: { "fromDate": string; "toDate": string; "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      searchDeals(params?: Record<string, unknown>): Promise<JsonValue>;
      setDealExpiration(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateDeal(params: { "dealId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "failReasons": {
      createFailReason(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteFailReason(params: { "pipelineId": string; "reasonId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealFailReasonEntries(params: { "limit": string | number; "offset": string | number; "fromDate": string; "toDate": string; "pipelineId": string; "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      listFailReasons(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateFailReason(params: { "pipelineId": string; "reasonId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "managerSettings": {
      createManagerSettings(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteManagerSettings(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getManagerSettingsBySection(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listManagerSettingSections(params?: Record<string, unknown>): Promise<JsonValue>;
      listManagerSettings(params?: Record<string, unknown>): Promise<JsonValue>;
      updateManagerSettings(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "messengerTypes": {
      listMessengerTypes(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "payments": {
      approvePayment(params: { "paymentId": string } & Record<string, unknown>): Promise<JsonValue>;
      cancelPayment(params: { "paymentId": string } & Record<string, unknown>): Promise<JsonValue>;
      createPayment(params?: Record<string, unknown>): Promise<JsonValue>;
      generateContactPaymentLink(params?: Record<string, unknown>): Promise<JsonValue>;
      generateDealPaymentLink(params?: Record<string, unknown>): Promise<JsonValue>;
      listContactPayments(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealPayments(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      listPaymentMethods(params?: Record<string, unknown>): Promise<JsonValue>;
      listPayments(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "pipelineSteps": {
      createPipelineStep(params: { "pipelineId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deletePipelineStep(params: { "pipelineId": string; "stepId": string } & Record<string, unknown>): Promise<JsonValue>;
      listPipelineSteps(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
      updatePipelineStep(params: { "pipelineId": string; "stepId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "pipelines": {
      createPipeline(params?: Record<string, unknown>): Promise<JsonValue>;
      getPipeline(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
      listPipelines(params?: Record<string, unknown>): Promise<JsonValue>;
      updatePipeline(params: { "pipelineId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "productCategories": {
      createProductCategory(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteProductCategory(params: { "categoryId": string } & Record<string, unknown>): Promise<JsonValue>;
      listProductCategories(params?: Record<string, unknown>): Promise<JsonValue>;
      updateProductCategory(params: { "categoryId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "products": {
      addProductSections(params: { "productId": string } & Record<string, unknown>): Promise<JsonValue>;
      createProduct(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteProduct(params: { "productId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteProductSection(params: { "sectionId": string | number; "productId": string } & Record<string, unknown>): Promise<JsonValue>;
      getProduct(params: { "productId": string } & Record<string, unknown>): Promise<JsonValue>;
      searchProducts(params?: Record<string, unknown>): Promise<JsonValue>;
      updateProduct(params: { "productId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateProductPrices(params: { "productId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateProductSections(params: { "productId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      attachTagToContact(params: { "tagId": string; "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      createContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      createTaskTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params: { "tagId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteTaskTag(params: { "tagId": string } & Record<string, unknown>): Promise<JsonValue>;
      detachTagFromContact(params: { "tagId": string; "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      detachTagFromTask(params: { "tagId": string; "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      listContactTags(params: { "name"?: string; "search"?: string } & Record<string, unknown>): Promise<JsonValue>;
      listTaskTags(params: { "name"?: string; "search"?: string } & Record<string, unknown>): Promise<JsonValue>;
      updateContactTag(params: { "tagId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateTaskTag(params: { "tagId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "taskChecklists": {
      changeChecklistItemOrder(params: { "checklistId": string; "itemId": string } & Record<string, unknown>): Promise<JsonValue>;
      createChecklistItem(params: { "checklistId": string } & Record<string, unknown>): Promise<JsonValue>;
      createTaskChecklist(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      createTaskChecklists(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteChecklistItem(params: { "checklistId": string; "itemId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteTaskChecklist(params: { "taskId": string; "checklistId": string } & Record<string, unknown>): Promise<JsonValue>;
      listTaskChecklists(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateChecklistItem(params: { "checklistId": string; "itemId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateTaskChecklist(params: { "taskId": string; "checklistId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateTaskChecklists(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "tasks": {
      attachEntitiesToTask(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      changeTaskOrder(params: { "taskId": string; "stepId": string } & Record<string, unknown>): Promise<JsonValue>;
      createTask(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteTask(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      deleteTaskAttributeValue(params: { "boardId": string; "attributeId": string; "valueId": string } & Record<string, unknown>): Promise<JsonValue>;
      detachContactFromTask(params: { "taskId": string; "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      detachDealFromTask(params: { "taskId": string; "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      detachTaskFromTask(params: { "taskHeadId": string | number; "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      getTask(params: { "taskId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getTaskHistory(params: { "fromDate": string; "toDate": string; "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      searchTasks(params?: Record<string, unknown>): Promise<JsonValue>;
      setTaskAttributeValue(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      setTaskParent(params: { "taskId": string } & Record<string, unknown>): Promise<JsonValue>;
      updateTask(params: { "taskId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTaskAttributeValue(params: { "boardId": string; "attributeId": string; "valueId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "telephony": {
      attachCallToDeal(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
      listCalls(params?: Record<string, unknown>): Promise<JsonValue>;
      listContactCalls(params: { "contactId": string } & Record<string, unknown>): Promise<JsonValue>;
      listDealCalls(params: { "dealId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "users": {
      listUsers(params?: Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "edu": {
    "certificateSections": {
      createCertificateSection(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteCertificateSection(params: { "schoolId": string | number; "courseId": string | number; "certificateSectionId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateCertificateSection(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "courseTariffs": {
      createCourseTariff(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createPaymentMethod(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createTariffRenewal(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteCourseTariff(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deletePaymentMethod(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number; "paymentId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteTariffAdvertisingText(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteTariffRenewal(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number; "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      duplicateCourseTariff(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listCourseTariffs(params: { "courseId": string | number; "ids[]"?: unknown[]; "excludeIds[]"?: unknown[]; "status"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      reorderCourseTariffs(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateCourseTariff(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateCourseTariffSettings(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updatePaymentMethod(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number; "paymentId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTariffAccessRestriction(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTariffContentAccess(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTariffFunctionalityAccess(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTariffRenewal(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number; "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTariffsEntityAccess(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      upsertTariffAdvertisingText(params: { "schoolId": string | number; "courseId": string | number; "courseTariffId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "courses": {
      batchCopyCourseContent(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      batchDeleteCourseContent(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      batchUpdateCourseContentAccess(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createCourse(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteCourse(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      duplicateCourse(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listCourses(params?: Record<string, unknown>): Promise<JsonValue>;
      updateCourse(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "domains": {
      checkSubdomainName(params: { "name": string; "systemDomainId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listDomains(params?: Record<string, unknown>): Promise<JsonValue>;
      listSystemDomains(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "forms": {
      createForm(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteForm(params: { "schoolId": string | number; "courseId": string | number; "formId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      saveFormQuestions(params: { "schoolId": string | number; "courseId": string | number; "formId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateForm(params: { "schoolId": string | number; "courseId": string | number; "formId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "homeworkTasks": {
      createHomework(params: { "schoolId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteHomework(params: { "schoolId": string | number; "courseId": string | number; "homeworkId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateHomework(params: { "schoolId": string | number; "homeworkId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "homeworks": {
      getStudentHomework(params: { "studentHomeworkId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listHomeworksForChecking(params: { "limit": string | number; "offset": string | number; "status"?: string; "courseId"?: string | number; "schoolId"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      rateStudentHomework(params: { "studentHomeworkId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "lessons": {
      createLesson(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteLesson(params: { "schoolId": string | number; "courseId": string | number; "lessonId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listCourseLessonsContent(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listCourseSectionsWithLessons(params: { "schoolId": string | number; "courseId": string | number; "dateFrom"?: string; "dateTo"?: string; "rating"?: string | number; "access"?: string; "module"?: string } & Record<string, unknown>): Promise<JsonValue>;
      updateLesson(params: { "schoolId": string | number; "courseId": string | number; "lessonId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "schools": {
      createSchool(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteSchool(params: { "schoolId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listSchools(params?: Record<string, unknown>): Promise<JsonValue>;
      reorderSchools(params?: Record<string, unknown>): Promise<JsonValue>;
      updateSchool(params: { "schoolId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "sections": {
      createSection(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteSection(params: { "schoolId": string | number; "courseId": string | number; "sectionId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listSections(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateSection(params: { "schoolId": string | number; "courseId": string | number; "sectionId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "students": {
      changeStudentCourseProgress(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      changeStudentCourseStatus(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createStudent(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteStudent(params: { "studentId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getStudentCourseStatistics(params: { "studentId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      markStudentsAsPaid(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      removeStudentFromCourse(params: { "studentId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      searchAuditory(params?: Record<string, unknown>): Promise<JsonValue>;
      searchCourseStudents(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateStudentsAvailabilityDate(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "studentsGroups": {
      listCourseGroups(params: { "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      listTags(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tests": {
      createTest(params: { "schoolId": string | number; "courseId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteTest(params: { "schoolId": string | number; "courseId": string | number; "testId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      saveTestQuestions(params: { "schoolId": string | number; "courseId": string | number; "testId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTest(params: { "schoolId": string | number; "courseId": string | number; "testId": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "email": {
    "account": {
      getUserInfo(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "balance": {
      getBalance(params?: Record<string, unknown>): Promise<JsonValue>;
      getBalanceByCurrency(params: { "currency": string } & Record<string, unknown>): Promise<JsonValue>;
      getDetailedBalance(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "blacklist": {
      addToBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
      getBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
      removeFromBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "campaigns": {
      cancelCampaign(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      getCampaignById(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignCountryStats(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignReferralStats(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getCampaigns(params: { "limit"?: string | number; "offset"?: string | number; "order"?: string; "status"?: unknown[]; "planed"?: boolean } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignsByList(params: { "id": string | number; "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateCampaign(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "emailAddress": {
      deleteEmailGlobally(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
      getEmailCampaignInfo(params: { "id": string | number; "email": string } & Record<string, unknown>): Promise<JsonValue>;
      getEmailCampaignStats(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
      getEmailDetails(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
      getEmailFromList(params: { "id": string | number; "email": string } & Record<string, unknown>): Promise<JsonValue>;
      getEmailInfo(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
      getMultipleEmailsCampaignStats(params?: Record<string, unknown>): Promise<JsonValue>;
      getMultipleEmailsInfo(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactVariables(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "mailingLists": {
      addEmailsToMailingList(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      createMailingList(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteEmailsFromMailingList(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      deleteMailingList(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignCostByList(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "id": string | number; "variableName": string; "searchValue": string } & Record<string, unknown>): Promise<JsonValue>;
      getEmailsFromMailingList(params: { "id": string | number; "limit"?: string | number; "offset"?: string | number; "order"?: string; "active"?: boolean; "not_active"?: boolean } & Record<string, unknown>): Promise<JsonValue>;
      getEmailsTotalCount(params: { "id": string | number; "active"?: boolean } & Record<string, unknown>): Promise<JsonValue>;
      getMailingListById(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getMailingListVariables(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getMailingLists(params: { "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      unsubscribeEmailsFromMailingList(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateContactPhone(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateMailingList(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "senders": {
      activateSender(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
      addSender(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteSender(params?: Record<string, unknown>): Promise<JsonValue>;
      getSenders(params?: Record<string, unknown>): Promise<JsonValue>;
      requestSenderActivationCode(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      createTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteTag(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getTags(params?: Record<string, unknown>): Promise<JsonValue>;
      pinTagToEmail(params?: Record<string, unknown>): Promise<JsonValue>;
      pinTagToPhone(params?: Record<string, unknown>): Promise<JsonValue>;
      unpinTagFromEmail(params?: Record<string, unknown>): Promise<JsonValue>;
      unpinTagFromPhone(params?: Record<string, unknown>): Promise<JsonValue>;
      updateTag(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "templates": {
      createTemplate(params?: Record<string, unknown>): Promise<JsonValue>;
      getTemplateById(params: { "template_id": string; "owner"?: string; "lang"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getTemplateBySlug(params: { "name_slug": string; "owner"?: string; "lang"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getTemplates(params: { "owner"?: string; "only_active"?: boolean; "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateTemplate(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "facebook": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBotStatistics(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "campaigns": {
      estimateCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      filterCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      getCampaignRecipients(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignReport(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      sendCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "chats": {
      getChatMessages(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getChats(params: { "bot_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      assignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      assignContactOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      closeContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      createContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      disableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      enableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactNotes(params: { "bot_id": string; "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactPauseAutomation(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByTag(params: { "tag": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "variable_id"?: string; "variable_name"?: string; "bot_id"?: string; "variable_value": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesRead(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesUnread(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      openContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      reactToMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTextMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTyping(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactTags(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      unassignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "flows": {
      createFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      getFlow(params: { "bot_id": string; "flow_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getFlowBlockSchema(params: { "type": string; "kinds"?: string; "action"?: string; "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlowSchema(params: { "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlows(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      runFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      runFlowByTrigger(params?: Record<string, unknown>): Promise<JsonValue>;
      updateFlow(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      getTags(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "templates": {
      createTemplate(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteTemplate(params: { "id": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getTemplates(params: { "bot_id": string; "name"?: string; "locale"?: string; "status"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "triggers": {
      getTriggers(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "variables": {
      createVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      getVariables(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "file-manager": {
    "directory": {
      createDirectory(params?: Record<string, unknown>): Promise<JsonValue>;
      getDirectoryContents(params: { "path": string } & Record<string, unknown>): Promise<JsonValue>;
      getDirectoryTree(params?: Record<string, unknown>): Promise<JsonValue>;
      getStorageStats(params?: Record<string, unknown>): Promise<JsonValue>;
      searchFiles(params: { "search": string; "path": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "file": {
      checkFileExists(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteFile(params?: Record<string, unknown>): Promise<JsonValue>;
      filterFiles(params?: Record<string, unknown>): Promise<JsonValue>;
      uploadFile(params?: Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "instagram": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBotStatistics(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "campaigns": {
      estimateCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      filterCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      getCampaignRecipients(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignReport(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      sendCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "chats": {
      getChatMessages(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getChats(params: { "bot_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      assignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      assignContactOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      closeContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      createContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      disableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      enableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactNotes(params: { "bot_id": string; "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactPauseAutomation(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByTag(params: { "tag": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "variable_id"?: string; "variable_name"?: string; "bot_id"?: string; "variable_value": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesRead(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesUnread(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      openContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      reactToMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessages(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTyping(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactTags(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      unassignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "flows": {
      createFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      getFlow(params: { "bot_id": string; "flow_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getFlowBlockSchema(params: { "type": string; "kinds"?: string; "action"?: string; "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlowSchema(params: { "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlows(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      runFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      runFlowByTrigger(params?: Record<string, unknown>): Promise<JsonValue>;
      updateFlow(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      getTags(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "triggers": {
      getTriggers(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "variables": {
      createVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      getVariables(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "live-chat": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBotStatistics(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "chats": {
      getChatMessages(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getChats(params: { "bot_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      assignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      assignContactOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      closeContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      createContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      disableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      enableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactNotes(params: { "bot_id": string; "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactPauseAutomation(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByTag(params: { "tag": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "variable_id"?: string; "variable_name"?: string; "bot_id"?: string; "variable_value": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesRead(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesUnread(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      openContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessages(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactName(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactTags(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      unassignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "flows": {
      createFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      getFlow(params: { "bot_id": string; "flow_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getFlowBlockSchema(params: { "type": string; "kinds"?: string; "action"?: string; "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlowSchema(params: { "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlows(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      runFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      runFlowByTrigger(params?: Record<string, unknown>): Promise<JsonValue>;
      updateFlow(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      getTags(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "triggers": {
      getTriggers(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "variables": {
      createVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      getVariables(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "popups": {
    "popup": {
      deletePopup(params: { "popupId": string } & Record<string, unknown>): Promise<JsonValue>;
      listPopupConditions(params?: Record<string, unknown>): Promise<JsonValue>;
      listPopups(params: { "projectId": string } & Record<string, unknown>): Promise<JsonValue>;
      listQuizPopups(params: { "projectId": string } & Record<string, unknown>): Promise<JsonValue>;
      setPopupState(params: { "popupId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "popupStatistic": {
      getAggregatedNpsStatistics(params: { "popupId": string } & Record<string, unknown>): Promise<JsonValue>;
      getNpsStatistics(params: { "popupId": string } & Record<string, unknown>): Promise<JsonValue>;
      getPopupStatistics(params: { "popupId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "project": {
      createProject(params?: Record<string, unknown>): Promise<JsonValue>;
      listProjects(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "projectStatistic": {
      getProjectStatistics(params: { "projectId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "subscribers": {
      getSubscriber(params: { "subscriberId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      listSubscribersByPopup(params: { "popupId": string } & Record<string, unknown>): Promise<JsonValue>;
      listSubscribersByProject(params: { "projectId": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "tariff": {
      getTariffLimits(params?: Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "sms": {
    "campaigns": {
      calculateSmsCost(params: { "addressBookId"?: string | number; "phones"?: unknown[]; "body": string; "sender": string; "route"?: unknown; "unsubscribe_link"?: boolean; "unsubscribe_lang"?: string } & Record<string, unknown>): Promise<JsonValue>;
      cancelSmsCampaign(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      checkSmsBalanceForCampaign(params: { "sender": string; "body": string; "addressBookId"?: string | number; "phones"?: unknown[] } & Record<string, unknown>): Promise<JsonValue>;
      createSmsCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteSmsCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmsCampaignInfo(params: { "id": string | number; "cur"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getSmsCampaigns(params: { "dateFrom"?: string; "dateTo"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getSmsCampaignsByPhone(params: { "phone": string; "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      sendSmsToNumbers(params?: Record<string, unknown>): Promise<JsonValue>;
      sendSmsTransactional(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "compliance": {
      addSmsBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmsBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmsBlacklistByNumbers(params: { "phones": unknown[] } & Record<string, unknown>): Promise<JsonValue>;
      removeSmsBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "configuration": {
      getSmsSenders(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      addSmsNumbers(params?: Record<string, unknown>): Promise<JsonValue>;
      addSmsNumbersWithVariables(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmsNumberInfo(params: { "addressBookId": string | number; "phoneNumber": string } & Record<string, unknown>): Promise<JsonValue>;
      removeSmsNumbers(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactPhone(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      updateSmsVariablesBatch(params?: Record<string, unknown>): Promise<JsonValue>;
      updateSmsVariablesSingle(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "smtp": {
    "bounces": {
      getSmtpBouncesDay(params: { "date"?: string; "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getSmtpBouncesTotal(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "configuration": {
      addSmtpDomain(params: { "domain": string } & Record<string, unknown>): Promise<JsonValue>;
      addSmtpSender(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmtpAllowedDomains(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmtpIps(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmtpSenders(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "emails": {
      getSmtpEmailInfo(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getSmtpEmails(params: { "limit"?: string | number; "offset"?: string | number; "from"?: string; "to"?: string; "sender"?: string; "recipient"?: string; "country"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getSmtpEmailsBatchInfo(params?: Record<string, unknown>): Promise<JsonValue>;
      getSmtpEmailsTotal(params?: Record<string, unknown>): Promise<JsonValue>;
      sendSmtpEmail(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "unsubscribe": {
      getSmtpUnsubscribed(params: { "date"?: string; "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      removeSmtpUnsubscribe(params?: Record<string, unknown>): Promise<JsonValue>;
      resubscribeSmtpRecipient(params?: Record<string, unknown>): Promise<JsonValue>;
      searchSmtpUnsubscribe(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
      unsubscribeSmtpRecipients(params?: Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "telegram": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBotStatistics(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "campaigns": {
      estimateCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      filterCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      getCampaignRecipients(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignReport(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      sendCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "chats": {
      getChatMessages(params: { "contact_id": string; "size"?: string | number; "skip"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getChats(params: { "bot_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      assignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      assignContactOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      closeContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      createContact(params?: Record<string, unknown>): Promise<JsonValue>;
      createContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      disableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      enableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactByTelegramId(params: { "bot_id": string; "telegram_id": string | number; "business_connection_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getContactNotes(params: { "bot_id": string; "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactPauseAutomation(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByTag(params: { "tag": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "variable_id"?: string; "variable_name"?: string; "bot_id"?: string; "variable_value": string; "size"?: string | number; "skip"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesRead(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesUnread(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      openContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      reactToMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTextMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactTags(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      unassignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "flows": {
      createFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      getFlow(params: { "bot_id": string; "flow_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getFlowBlockSchema(params: { "type": string; "kinds"?: string; "buttons"?: string; "action"?: string; "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlowSchema(params: { "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlows(params: { "bot_id": string; "size"?: string | number; "skip"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      runFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      runFlowByTrigger(params?: Record<string, unknown>): Promise<JsonValue>;
      updateFlow(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      getTags(params: { "bot_id": string; "size"?: string | number; "skip"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "triggers": {
      getTriggers(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "variables": {
      createVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      getVariables(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "tiktok": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBotStatistics(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "campaigns": {
      estimateCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      filterCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      getCampaignRecipients(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignReport(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      sendCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "chats": {
      getChatMessages(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getChats(params: { "bot_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      assignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      assignContactOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      closeContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      createContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      disableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      enableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactNotes(params: { "bot_id": string; "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactPauseAutomation(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByTag(params: { "tag": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "variable_id"?: string; "variable_name"?: string; "bot_id"?: string; "variable_value": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesRead(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesUnread(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      openContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessages(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactTags(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      unassignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "flows": {
      createFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      getFlow(params: { "bot_id": string; "flow_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getFlowBlockSchema(params: { "type": string; "kinds"?: string; "action"?: string; "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlowSchema(params: { "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlows(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      runFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      runFlowByTrigger(params?: Record<string, unknown>): Promise<JsonValue>;
      updateFlow(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      getTags(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "triggers": {
      getTriggers(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "variables": {
      createVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      getVariables(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "verifier": {
    "mailingListVerification": {
      getVerificationProgress(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getVerificationResults(params: { "id": string | number; "start"?: string | number; "count"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getVerifiedLists(params: { "start"?: string | number; "count"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      verifyMailingList(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "reports": {
      createVerificationReport(params?: Record<string, unknown>): Promise<JsonValue>;
      downloadVerificationReport(params: { "id": string | number; "format"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      viewVerificationReport(params: { "id": string | number; "format"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "singleEmailVerification": {
      getSingleVerificationResult(params: { "email": string } & Record<string, unknown>): Promise<JsonValue>;
      verifySingleEmail(params?: Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "viber": {
    "campaigns": {
      createViberCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      getViberAbTest(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getViberAbTestByCampaign(params: { "taskId": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getViberCampaignStats(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getViberCampaigns(params: { "limit"?: string | number; "offset"?: string | number; "order_by"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getViberRecipients(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      setViberAbTestWinner(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "compliance": {
      addViberBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
      getViberBlacklist(params: { "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      removeViberBlacklist(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "configuration": {
      getViberSenderProfile(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getViberSenders(params: { "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getViberTemplates(params: { "sender_id"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "viber-chatbot": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBotStatistics(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "campaigns": {
      estimateCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      filterCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      getCampaignRecipients(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignReport(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      sendCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "chats": {
      getChatMessages(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getChats(params: { "bot_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      assignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      assignContactOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      closeContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      createContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      disableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      enableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactNotes(params: { "bot_id": string; "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactPauseAutomation(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByTag(params: { "tag": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "variable_id"?: string; "variable_name"?: string; "bot_id"?: string; "variable_value": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesRead(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesUnread(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      openContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessages(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactTags(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      unassignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "flows": {
      createFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      getFlow(params: { "bot_id": string; "flow_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getFlowBlockSchema(params: { "type": string; "kinds"?: string; "action"?: string; "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlowSchema(params: { "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlows(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      runFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      runFlowByTrigger(params?: Record<string, unknown>): Promise<JsonValue>;
      updateFlow(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      getTags(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "triggers": {
      getTriggers(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "variables": {
      createVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      getVariables(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "web-push": {
    "campaigns": {
      createWebPushCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      getWebPushCampaignStats(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getWebPushCampaigns(params: { "limit"?: string | number; "offset"?: string | number; "from"?: string; "to"?: string; "website_id"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "configuration": {
      getWebPushCode(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
    };
    "subscribers": {
      getWebPushSubscribersTotal(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getWebPushSubscriptions(params: { "id": string | number; "limit"?: string | number; "offset"?: string | number; "subscription_date_from"?: string; "subscription_date_to"?: string } & Record<string, unknown>): Promise<JsonValue>;
      setWebPushSubscriberState(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "websites": {
      getWebPushVariables(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getWebPushWebsiteInfo(params: { "id": string | number } & Record<string, unknown>): Promise<JsonValue>;
      getWebPushWebsites(params: { "limit"?: string | number; "offset"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getWebPushWebsitesTotal(params?: Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "webhook": {
    "actions": {
      getActionEvents(params?: Record<string, unknown>): Promise<JsonValue>;
      getActions(params: { "scope"?: string; "event"?: string; "order"?: string; "order_by"?: string } & Record<string, unknown>): Promise<JsonValue>;
      getPaymentOrderStatuses(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "webhooks": {
      addWebhookEvent(params: { "webhook": string; "action": string } & Record<string, unknown>): Promise<JsonValue>;
      createWebhook(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteWebhook(params: { "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
      getWebhookById(params: { "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
      getWebhookLogs(params: { "limit"?: string | number; "cursor"?: string; "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
      getWebhooks(params: { "status"?: string | number; "search"?: string; "order"?: string; "order_by"?: string } & Record<string, unknown>): Promise<JsonValue>;
      regenerateWebhookSecret(params: { "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
      removeWebhookEvent(params: { "webhook": string; "action": string } & Record<string, unknown>): Promise<JsonValue>;
      retryWebhookDelivery(params: { "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
      testWebhook(params: { "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
      updateWebhook(params: { "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
      updateWebhookStatus(params: { "webhook": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
  "whatsapp": {
    "account": {
      getAccount(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "bots": {
      getBotRoutingRoles(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBotStatistics(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getBots(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "campaigns": {
      estimateCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      filterCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      getCampaignRecipients(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaignReport(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getCampaigns(params?: Record<string, unknown>): Promise<JsonValue>;
      sendCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTemplateCampaign(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "chats": {
      getChatMessages(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getChats(params: { "bot_id"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "contacts": {
      assignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      assignContactOperatorGroup(params?: Record<string, unknown>): Promise<JsonValue>;
      closeContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      createContact(params?: Record<string, unknown>): Promise<JsonValue>;
      createContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContact(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactTag(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      disableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      enableContact(params?: Record<string, unknown>): Promise<JsonValue>;
      getContact(params: { "id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactByPhone(params: { "phone": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactNotes(params: { "bot_id": string; "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactPauseAutomation(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByTag(params: { "tag": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getContactsByVariable(params: { "variable_id"?: string; "variable_name"?: string; "bot_id"?: string; "variable_value": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesRead(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      markContactMessagesUnread(params: { "contact_id": string } & Record<string, unknown>): Promise<JsonValue>;
      openContactChat(params?: Record<string, unknown>): Promise<JsonValue>;
      passContactThread(params?: Record<string, unknown>): Promise<JsonValue>;
      reactToMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      releaseContactThread(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendMessageByPhone(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTemplateMessage(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTemplateMessageByPhone(params?: Record<string, unknown>): Promise<JsonValue>;
      sendTyping(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactName(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactPauseAutomation(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactTags(params?: Record<string, unknown>): Promise<JsonValue>;
      setContactVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      unassignContactOperator(params?: Record<string, unknown>): Promise<JsonValue>;
      updateContactNote(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "flows": {
      createFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      getFlow(params: { "bot_id": string; "flow_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getFlowBlockSchema(params: { "type": string; "kinds"?: string; "action"?: string; "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlowSchema(params: { "v"?: string | number } & Record<string, unknown>): Promise<JsonValue>;
      getFlows(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      runFlow(params?: Record<string, unknown>): Promise<JsonValue>;
      runFlowByTrigger(params?: Record<string, unknown>): Promise<JsonValue>;
      updateFlow(params?: Record<string, unknown>): Promise<JsonValue>;
    };
    "tags": {
      getTags(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "templates": {
      createTemplate(params?: Record<string, unknown>): Promise<JsonValue>;
      deleteTemplate(params: { "id": string; "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
      getTemplates(params: { "bot_id": string; "name"?: string; "locale"?: string; "status"?: string; "category"?: string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "triggers": {
      getTriggers(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
    "variables": {
      createVariable(params?: Record<string, unknown>): Promise<JsonValue>;
      getVariables(params: { "bot_id": string } & Record<string, unknown>): Promise<JsonValue>;
    };
  };
}
