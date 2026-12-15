export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6310" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-631-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aidatacenter6310" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6310" as const;
export const ONTOLOGY_DISPLAY_NAME = "AI Data-Center Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 6310 computing-infrastructure operations covering GPU asset procurement, tax/compliance evidence, installation, commissioning, compute-service operation and realised-p" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ai-datacenter-6310-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GpuAsset": "assetId",
  "ProcurementOrder": "orderId",
  "VendorRegistryEntry": "vendorId",
  "TaxComplianceEvidence": "evidenceId",
  "ComputeServiceAgreement": "agreementId",
  "PolicyGovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "generate-rfq-draft": {
    "objectType": "ProcurementOrder",
    "primaryKey": "orderId"
  },
  "approve-procurement-order": {
    "objectType": "ProcurementOrder",
    "primaryKey": "orderId"
  },
  "record-commissioning-event": {
    "objectType": "GpuAsset",
    "primaryKey": "assetId"
  },
  "verify-tax-evidence": {
    "objectType": "TaxComplianceEvidence",
    "primaryKey": "evidenceId"
  },
  "escalate-governor-decision": {
    "objectType": "PolicyGovernorDecision",
    "primaryKey": "decisionId"
  },
  "activate-compute-agreement": {
    "objectType": "ComputeServiceAgreement",
    "primaryKey": "agreementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
