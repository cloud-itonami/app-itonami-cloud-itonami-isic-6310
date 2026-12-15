import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TaxComplianceEvidence } from './TaxComplianceEvidence.js';
import type { ComputeServiceAgreement } from './ComputeServiceAgreement.js';
import type { VendorRegistryEntry } from './VendorRegistryEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GpuAsset {
  export type PropertyKeys =
    | 'acquisitionCost'
    | 'agreementId'
    | 'assetId'
    | 'commissioningDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationalStatus'
    | 'serialNumber'
    | 'updatedAt'
    | 'validationDigest'
    | 'vendorId'
    | 'vendorName';

  export interface Links {
    readonly computeServiceAgreements: $SingleLinkAccessor<ComputeServiceAgreement>;
    readonly taxComplianceEvidences: TaxComplianceEvidence.ObjectSet;
    readonly vendorRegistryEntries: $SingleLinkAccessor<VendorRegistryEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcquisitionCost'
     */
    readonly acquisitionCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AgreementId'
     */
    readonly agreementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommissioningDate'
     */
    readonly commissioningDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SerialNumber'
     */
    readonly serialNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VendorId'
     */
    readonly vendorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VendorName'
     */
    readonly vendorName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GpuAsset, GpuAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GpuAsset.Props = keyof GpuAsset.Props,
  > = $Osdk.Instance<GpuAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GpuAsset.Props = keyof GpuAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GpuAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GpuAsset';
  primaryKeyApiName: 'assetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GpuAsset.ObjectSet;
    props: GpuAsset.Props;
    linksType: GpuAsset.Links;
    strictProps: GpuAsset.StrictProps;
    requiredProps: 'assetId';
    apiName: 'GpuAsset';
    description: 'A physical GPU compute unit acquired through the procurement lane and tracked through installation, commissioning and operational lifecycle.';
    displayName: 'GPU Asset';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      computeServiceAgreements: $ObjectMetadata.Link<ComputeServiceAgreement, false>;
      taxComplianceEvidences: $ObjectMetadata.Link<TaxComplianceEvidence, true>;
      vendorRegistryEntries: $ObjectMetadata.Link<VendorRegistryEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcquisitionCost'
       */
      acquisitionCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AgreementId'
       */
      agreementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommissioningDate'
       */
      commissioningDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SerialNumber'
       */
      serialNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VendorId'
       */
      vendorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VendorName'
       */
      vendorName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GpuAsset';
    status: 'ACTIVE';
    titleProperty: 'assetId';
    type: 'object';
    visibility: undefined;
  };
}

export const GpuAsset = {
  type: 'object',
  apiName: 'GpuAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GpuAsset',
  },
} satisfies GpuAsset & { internalDoNotUseMetadata: { rid: string } } as GpuAsset;
