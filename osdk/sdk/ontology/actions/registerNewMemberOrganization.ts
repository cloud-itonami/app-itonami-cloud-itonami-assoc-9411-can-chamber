import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerNewMemberOrganization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualDues: {
      displayName: 'AnnualDues';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinedDate: {
      displayName: 'JoinedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orgName: {
      displayName: 'OrgName';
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
   * Creates a new member organization record and assigns initial membership tier.
   */
  export interface Params {
    readonly annualDues?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly orgName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new member organization record and assigns initial membership tier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerNewMemberOrganization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerNewMemberOrganization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new member organization record and assigns initial membership tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualDues]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedDate]
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} orgName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerNewMemberOrganization extends ActionDefinition<registerNewMemberOrganization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerNewMemberOrganization';
    description: 'Creates a new member organization record and assigns initial membership tier.';
    displayName: 'Register New Member Organization';
    modifiedEntities: {
      MemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: registerNewMemberOrganization.ParamsDefinition;
    rid: 'ri.action.register-new-member-organization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-new-member-organization';

    signatures: registerNewMemberOrganization.Signatures;
  };
  apiName: 'registerNewMemberOrganization';
  type: 'action';
  unsanitizedApiName: 'register-new-member-organization';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerNewMemberOrganization: registerNewMemberOrganization = {
  apiName: 'registerNewMemberOrganization',
  type: 'action',
  unsanitizedApiName: 'register-new-member-organization',
  osdkMetadata: $osdkMetadata,
};
