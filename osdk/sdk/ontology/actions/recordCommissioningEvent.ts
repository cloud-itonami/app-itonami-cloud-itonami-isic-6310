import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCommissioningEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acquisitionCost: {
      displayName: 'AcquisitionCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    agreementId: {
      displayName: 'AgreementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commissioningDate: {
      displayName: 'CommissioningDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serialNumber: {
      displayName: 'SerialNumber';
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
    vendorId: {
      displayName: 'VendorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs the commissioning date and transitions the GPU asset lifecycle state to commissioned, enabling compute-service activation.
   */
  export interface Params {
    readonly acquisitionCost: ActionParam.PrimitiveType<'double'>;

    readonly agreementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly commissioningDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the commissioning date and transitions the GPU asset lifecycle state to commissioned, enabling compute-service activation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCommissioningEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCommissioningEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the commissioning date and transitions the GPU asset lifecycle state to commissioned, enabling compute-service activation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} acquisitionCost
 * @param {ActionParam.PrimitiveType<"string">} [agreementId]
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissioningDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vendorId]
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface recordCommissioningEvent extends ActionDefinition<recordCommissioningEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCommissioningEvent';
    description: 'Logs the commissioning date and transitions the GPU asset lifecycle state to commissioned, enabling compute-service activation.';
    displayName: 'Record Commissioning Event';
    modifiedEntities: {
      GpuAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCommissioningEvent.ParamsDefinition;
    rid: 'ri.action.record-commissioning-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-commissioning-event';

    signatures: recordCommissioningEvent.Signatures;
  };
  apiName: 'recordCommissioningEvent';
  type: 'action';
  unsanitizedApiName: 'record-commissioning-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCommissioningEvent: recordCommissioningEvent = {
  apiName: 'recordCommissioningEvent',
  type: 'action',
  unsanitizedApiName: 'record-commissioning-event',
  osdkMetadata: $osdkMetadata,
};
