import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateComputeAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementId: {
      displayName: 'AgreementId';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    hostingScheduleRef: {
      displayName: 'HostingScheduleRef';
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
    serviceLevelTier: {
      displayName: 'ServiceLevelTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementPeriod: {
      displayName: 'SettlementPeriod';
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
   * Sets the compute service agreement to active status, linking commissioned GPU assets to the hosting and settlement schedule.
   */
  export interface Params {
    readonly agreementId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostingScheduleRef: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly serviceLevelTier: ActionParam.PrimitiveType<'string'>;

    readonly settlementPeriod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the compute service agreement to active status, linking commissioned GPU assets to the hosting and settlement schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateComputeAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateComputeAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the compute service agreement to active status, linking commissioned GPU assets to the hosting and settlement schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agreementId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostingScheduleRef
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} serviceLevelTier
 * @param {ActionParam.PrimitiveType<"string">} settlementPeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateComputeAgreement extends ActionDefinition<activateComputeAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateComputeAgreement';
    description: 'Sets the compute service agreement to active status, linking commissioned GPU assets to the hosting and settlement schedule.';
    displayName: 'Activate Compute Agreement';
    modifiedEntities: {
      ComputeServiceAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: activateComputeAgreement.ParamsDefinition;
    rid: 'ri.action.activate-compute-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-compute-agreement';

    signatures: activateComputeAgreement.Signatures;
  };
  apiName: 'activateComputeAgreement';
  type: 'action';
  unsanitizedApiName: 'activate-compute-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateComputeAgreement: activateComputeAgreement = {
  apiName: 'activateComputeAgreement',
  type: 'action',
  unsanitizedApiName: 'activate-compute-agreement',
  osdkMetadata: $osdkMetadata,
};
