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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-can-chamber under ADR-2608130100 and ADR-0093.",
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

export const objChamberRule = defineObject({
  apiName: "ChamberRule",
  displayName: "Chamber Rule",
  pluralDisplayName: "Chamber Rules",
  description: "A self-regulatory rule or policy issued by the Canadian Chamber of Commerce governing member conduct.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberOrganization = defineObject({
  apiName: "MemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "An entity holding membership in the Canadian Chamber of Commerce.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberId: str(),
    orgName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualDues: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceEvent = defineObject({
  apiName: "ComplianceEvent",
  displayName: "Compliance Event",
  pluralDisplayName: "Compliance Events",
  description: "A recorded instance of a member organization's compliance or non-compliance with a chamber rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventId: str(),
    eventDate: ts(),
    eventDescription: str(),
    severityLevel: int(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleRevision = defineObject({
  apiName: "RuleRevision",
  displayName: "Rule Revision",
  pluralDisplayName: "Rule Revisions",
  description: "A historical revision record for a chamber rule, capturing changes and rationale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionId: str(),
    revisionDate: ts(),
    changeSummary: str(),
    rationale: str(),
    approvedByBoard: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementAction = defineObject({
  apiName: "EnforcementAction",
  displayName: "Enforcement Action",
  pluralDisplayName: "Enforcement Actions",
  description: "An enforcement measure taken against a member organization for rule non-compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionId: str(),
    actionDate: ts(),
    actionType: str(),
    penaltyAmount: dbl(),
    isAppealable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChamberRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceEventReferencesRule = defineLink({
  apiName: "complianceEventReferencesRule",
  one: {
    object: objComplianceEvent,
    metadata: {
      apiName: "relatedRules",
      displayName: "relatedRules",
      pluralDisplayName: "relatedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChamberRule,
    metadata: {
      apiName: "triggeringEvents",
      displayName: "triggeringEvents",
      pluralDisplayName: "triggeringEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceEventInvolvesMember = defineLink({
  apiName: "complianceEventInvolvesMember",
  one: {
    object: objComplianceEvent,
    metadata: {
      apiName: "involvedMembers",
      displayName: "involvedMembers",
      pluralDisplayName: "involvedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberOrganization,
    metadata: {
      apiName: "complianceEvents",
      displayName: "complianceEvents",
      pluralDisplayName: "complianceEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnforcementActionFollowsEvent = defineLink({
  apiName: "enforcementActionFollowsEvent",
  one: {
    object: objEnforcementAction,
    metadata: {
      apiName: "resultingEvents",
      displayName: "resultingEvents",
      pluralDisplayName: "resultingEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceEvent,
    metadata: {
      apiName: "enforcementActions",
      displayName: "enforcementActions",
      pluralDisplayName: "enforcementActions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleRevisionAmendsRule = defineLink({
  apiName: "ruleRevisionAmendsRule",
  one: {
    object: objRuleRevision,
    metadata: {
      apiName: "amendedRules",
      displayName: "amendedRules",
      pluralDisplayName: "amendedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChamberRule,
    metadata: {
      apiName: "revisionHistory",
      displayName: "revisionHistory",
      pluralDisplayName: "revisionHistory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewMemberOrganization = defineCreateObjectAction({
  objectType: objMemberOrganization,
  apiName: "register-new-member-organization",
  displayName: "Register New Member Organization",
  description: "Creates a new member organization record and assigns initial membership tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberId: reqStr(),
    orgName: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishChamberRuleRevision = defineCreateObjectAction({
  objectType: objRuleRevision,
  apiName: "publish-chamber-rule-revision",
  displayName: "Publish Chamber Rule Revision",
  description: "Records a new revision against an existing chamber rule with board approval status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionId: reqStr(),
    revisionDate: reqTs(),
    changeSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "log-compliance-event",
  displayName: "Log Compliance Event",
  description: "Records a compliance or non-compliance event linked to a member and rule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventId: reqStr(),
    eventDate: reqTs(),
    eventDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateEnforcementAction = defineCreateObjectAction({
  objectType: objEnforcementAction,
  apiName: "initiate-enforcement-action",
  displayName: "Initiate Enforcement Action",
  description: "Opens an enforcement action against a member organization based on a compliance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionId: reqStr(),
    actionDate: reqTs(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "resolve-compliance-event",
  displayName: "Resolve Compliance Event",
  description: "Marks a compliance event as resolved after remediation or enforcement completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventId: reqStr(),
    eventDate: reqTs(),
    eventDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
