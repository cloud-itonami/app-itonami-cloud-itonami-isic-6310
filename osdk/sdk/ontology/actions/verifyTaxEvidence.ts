import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyTaxEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceId: {
      displayName: 'EvidenceId';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relatedAssetId: {
      displayName: 'RelatedAssetId';
      multiplicity: false;
      nullable: true;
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Marks an external tax or compliance document as verified against the applicable jurisdiction, recording but never self-certifying eligibility.
   */
  export interface Params {
    readonly assetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly relatedAssetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an external tax or compliance document as verified against the applicable jurisdiction, recording but never self-certifying eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyTaxEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyTaxEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an external tax or compliance document as verified against the applicable jurisdiction, recording but never self-certifying eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} [relatedAssetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface verifyTaxEvidence extends ActionDefinition<verifyTaxEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyTaxEvidence';
    description: 'Marks an external tax or compliance document as verified against the applicable jurisdiction, recording but never self-certifying eligibility.';
    displayName: 'Verify Tax Evidence';
    modifiedEntities: {
      TaxComplianceEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyTaxEvidence.ParamsDefinition;
    rid: 'ri.action.verify-tax-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-tax-evidence';

    signatures: verifyTaxEvidence.Signatures;
  };
  apiName: 'verifyTaxEvidence';
  type: 'action';
  unsanitizedApiName: 'verify-tax-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyTaxEvidence: verifyTaxEvidence = {
  apiName: 'verifyTaxEvidence',
  type: 'action',
  unsanitizedApiName: 'verify-tax-evidence',
  osdkMetadata: $osdkMetadata,
};
