import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6310 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGpuAsset = defineObject({
  apiName: "GpuAsset",
  displayName: "GPU Asset",
  pluralDisplayName: "GPU Assets",
  description: "A physical GPU compute unit acquired through the procurement lane and tracked through installation, commissioning and operational lifecycle.",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    vendorName: str(),
    serialNumber: str(),
    acquisitionCost: dbl(),
    commissioningDate: ts(),
    operationalStatus: str(),
    agreementId: str(),
    vendorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOrder = defineObject({
  apiName: "ProcurementOrder",
  displayName: "Procurement Order",
  pluralDisplayName: "Procurement Orders",
  description: "An approval-required draft purchase order generated from an RFQ, encoding vendor selection, pricing and delivery terms.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    rfqReference: str(),
    vendorId: str(),
    totalAmount: dbl(),
    approvalStatus: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorRegistryEntry = defineObject({
  apiName: "VendorRegistryEntry",
  displayName: "Vendor Registry Entry",
  pluralDisplayName: "Vendor Registry Entrys",
  description: "A vetted supplier record in the public-source vendor seed, used for procurement qualification and international supply-chain gating.",
  primaryKeyPropertyApiName: "vendorId",
  titlePropertyApiName: "vendorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vendorId: str(),
    legalEntityName: str(),
    jurisdictionCode: str(),
    supplyChainGateStatus: str(),
    certificationExpiry: ts(),
    isApproved: bool(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxComplianceEvidence = defineObject({
  apiName: "TaxComplianceEvidence",
  displayName: "Tax Compliance Evidence",
  pluralDisplayName: "Tax Compliance Evidences",
  description: "External tax and compliance documentation that records but never self-certifies eligibility for tax treatment under applicable jurisdictions.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    jurisdictionCode: str(),
    documentType: str(),
    issuedAt: ts(),
    verificationStatus: str(),
    relatedAssetId: str(),
    assetId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputeServiceAgreement = defineObject({
  apiName: "ComputeServiceAgreement",
  displayName: "Compute Service Agreement",
  pluralDisplayName: "Compute Service Agreements",
  description: "A contract governing compute-service operation including hosting schedules, service-level commitments and realised-period settlement terms.",
  primaryKeyPropertyApiName: "agreementId",
  titlePropertyApiName: "agreementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agreementId: str(),
    hostingScheduleRef: str(),
    serviceLevelTier: str(),
    settlementPeriod: str(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyGovernorDecision = defineObject({
  apiName: "PolicyGovernorDecision",
  displayName: "Policy Governor Decision",
  pluralDisplayName: "Policy Governor Decisions",
  description: "An append-only audit record of a policy-governor evaluation covering RBAC, purpose-limitation, fairness and minimal-disclosure checks.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    actorIdentity: str(),
    policyCheckResult: str(),
    fairnessScore: dbl(),
    evaluatedAt: ts(),
    requiresHumanReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcurementOrderTargetsVendor = defineLink({
  apiName: "procurementOrderTargetsVendor",
  one: {
    object: objProcurementOrder,
    metadata: {
      apiName: "vendorRegistryEntries",
      displayName: "vendorRegistryEntries",
      pluralDisplayName: "vendorRegistryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendorRegistryEntry,
    metadata: {
      apiName: "procurementOrders",
      displayName: "procurementOrders",
      pluralDisplayName: "procurementOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkGpuAssetHasTaxEvidence = defineLink({
  apiName: "gpuAssetHasTaxEvidence",
  one: {
    object: objGpuAsset,
    metadata: {
      apiName: "taxComplianceEvidences",
      displayName: "taxComplianceEvidences",
      pluralDisplayName: "taxComplianceEvidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxComplianceEvidence,
    metadata: {
      apiName: "gpuAsset",
      displayName: "gpuAsset",
      pluralDisplayName: "gpuAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assetId",
});

export const linkComputeServiceCoversGpuAssets = defineLink({
  apiName: "computeServiceCoversGpuAssets",
  one: {
    object: objComputeServiceAgreement,
    metadata: {
      apiName: "gpuAssets",
      displayName: "gpuAssets",
      pluralDisplayName: "gpuAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGpuAsset,
    metadata: {
      apiName: "computeServiceAgreements",
      displayName: "computeServiceAgreements",
      pluralDisplayName: "computeServiceAgreements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "agreementId",
});

export const linkPolicyGovernorDecisionGovernsProcurement = defineLink({
  apiName: "policyGovernorDecisionGovernsProcurement",
  one: {
    object: objPolicyGovernorDecision,
    metadata: {
      apiName: "procurementOrders",
      displayName: "procurementOrders",
      pluralDisplayName: "procurementOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementOrder,
    metadata: {
      apiName: "policyGovernorDecisions",
      displayName: "policyGovernorDecisions",
      pluralDisplayName: "policyGovernorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkVendorRegistryEntrySuppliesGpuAsset = defineLink({
  apiName: "vendorRegistryEntrySuppliesGpuAsset",
  one: {
    object: objVendorRegistryEntry,
    metadata: {
      apiName: "gpuAssets",
      displayName: "gpuAssets",
      pluralDisplayName: "gpuAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGpuAsset,
    metadata: {
      apiName: "vendorRegistryEntries",
      displayName: "vendorRegistryEntries",
      pluralDisplayName: "vendorRegistryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vendorId",
});

export const actionGenerateRfqDraft = defineCreateObjectAction({
  objectType: objProcurementOrder,
  apiName: "generate-rfq-draft",
  displayName: "Generate RFQ Draft",
  description: "Creates an approval-required procurement order draft from a vendor selection and item specification. Never silently sends or accepts the inquiry.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    rfqReference: reqStr(),
    vendorId: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveProcurementOrder = defineCreateObjectAction({
  objectType: objProcurementOrder,
  apiName: "approve-procurement-order",
  displayName: "Approve Procurement Order",
  description: "Transitions a pending-review procurement order to approved status after human operator review and policy-governor clearance.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    rfqReference: reqStr(),
    vendorId: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCommissioningEvent = defineCreateObjectAction({
  objectType: objGpuAsset,
  apiName: "record-commissioning-event",
  displayName: "Record Commissioning Event",
  description: "Logs the commissioning date and transitions the GPU asset lifecycle state to commissioned, enabling compute-service activation.",
  status: "active",
  parameterConfiguration: {
    assetId: reqStr(),
    vendorName: reqStr(),
    serialNumber: reqStr(),
    acquisitionCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTaxEvidence = defineCreateObjectAction({
  objectType: objTaxComplianceEvidence,
  apiName: "verify-tax-evidence",
  displayName: "Verify Tax Evidence",
  description: "Marks an external tax or compliance document as verified against the applicable jurisdiction, recording but never self-certifying eligibility.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    jurisdictionCode: reqStr(),
    documentType: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objPolicyGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags a policy-governor decision for mandatory human review when fairness, purpose-limitation or minimal-disclosure checks fail.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    actorIdentity: reqStr(),
    policyCheckResult: reqStr(),
    fairnessScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComputeAgreement = defineCreateObjectAction({
  objectType: objComputeServiceAgreement,
  apiName: "activate-compute-agreement",
  displayName: "Activate Compute Agreement",
  description: "Sets the compute service agreement to active status, linking commissioned GPU assets to the hosting and settlement schedule.",
  status: "active",
  parameterConfiguration: {
    agreementId: reqStr(),
    hostingScheduleRef: reqStr(),
    serviceLevelTier: reqStr(),
    settlementPeriod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
