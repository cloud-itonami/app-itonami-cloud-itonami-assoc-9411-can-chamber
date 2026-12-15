import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishChamberRuleRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedByBoard: {
      displayName: 'ApprovedByBoard';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    changeSummary: {
      displayName: 'ChangeSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revisionDate: {
      displayName: 'RevisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revisionId: {
      displayName: 'RevisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a new revision against an existing chamber rule with board approval status.
   */
  export interface Params {
    readonly approvedByBoard?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly changeSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly revisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly revisionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new revision against an existing chamber rule with board approval status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishChamberRuleRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishChamberRuleRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new revision against an existing chamber rule with board approval status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approvedByBoard]
 * @param {ActionParam.PrimitiveType<"string">} changeSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} revisionDate
 * @param {ActionParam.PrimitiveType<"string">} revisionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishChamberRuleRevision extends ActionDefinition<publishChamberRuleRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishChamberRuleRevision';
    description: 'Records a new revision against an existing chamber rule with board approval status.';
    displayName: 'Publish Chamber Rule Revision';
    modifiedEntities: {
      RuleRevision: {
        created: true;
        modified: false;
      };
    };
    parameters: publishChamberRuleRevision.ParamsDefinition;
    rid: 'ri.action.publish-chamber-rule-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-chamber-rule-revision';

    signatures: publishChamberRuleRevision.Signatures;
  };
  apiName: 'publishChamberRuleRevision';
  type: 'action';
  unsanitizedApiName: 'publish-chamber-rule-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishChamberRuleRevision: publishChamberRuleRevision = {
  apiName: 'publishChamberRuleRevision',
  type: 'action',
  unsanitizedApiName: 'publish-chamber-rule-revision',
  osdkMetadata: $osdkMetadata,
};
