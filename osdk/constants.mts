export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-can-chamber" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.canchamberassociationcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411CanCh" as const;
export const ONTOLOGY_DISPLAY_NAME = "Canadian Chamber of Commerce Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking industry self-regulatory rules, membership obligations, and compliance events within the Canadian Chamber of Commerce under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/can-chamber-association-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChamberRule": "entityId",
  "MemberOrganization": "entityId",
  "ComplianceEvent": "entityId",
  "RuleRevision": "entityId",
  "EnforcementAction": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-member-organization": {
    "objectType": "MemberOrganization",
    "primaryKey": "entityId"
  },
  "publish-chamber-rule-revision": {
    "objectType": "RuleRevision",
    "primaryKey": "entityId"
  },
  "log-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "entityId"
  },
  "initiate-enforcement-action": {
    "objectType": "EnforcementAction",
    "primaryKey": "entityId"
  },
  "resolve-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
