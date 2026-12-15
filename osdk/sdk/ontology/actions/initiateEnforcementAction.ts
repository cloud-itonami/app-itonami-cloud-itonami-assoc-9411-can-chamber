import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEnforcementAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionDate: {
      displayName: 'ActionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    actionId: {
      displayName: 'ActionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actionType: {
      displayName: 'ActionType';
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
    isAppealable: {
      displayName: 'IsAppealable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    penaltyAmount: {
      displayName: 'PenaltyAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Opens an enforcement action against a member organization based on a compliance event.
   */
  export interface Params {
    readonly actionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly actionId: ActionParam.PrimitiveType<'string'>;

    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAppealable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly penaltyAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens an enforcement action against a member organization based on a compliance event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEnforcementAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEnforcementAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens an enforcement action against a member organization based on a compliance event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} actionDate
 * @param {ActionParam.PrimitiveType<"string">} actionId
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAppealable]
 * @param {ActionParam.PrimitiveType<"double">} [penaltyAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEnforcementAction extends ActionDefinition<initiateEnforcementAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEnforcementAction';
    description: 'Opens an enforcement action against a member organization based on a compliance event.';
    displayName: 'Initiate Enforcement Action';
    modifiedEntities: {
      EnforcementAction: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEnforcementAction.ParamsDefinition;
    rid: 'ri.action.initiate-enforcement-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-enforcement-action';

    signatures: initiateEnforcementAction.Signatures;
  };
  apiName: 'initiateEnforcementAction';
  type: 'action';
  unsanitizedApiName: 'initiate-enforcement-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEnforcementAction: initiateEnforcementAction = {
  apiName: 'initiateEnforcementAction',
  type: 'action',
  unsanitizedApiName: 'initiate-enforcement-action',
  osdkMetadata: $osdkMetadata,
};
