import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementOrder } from './ProcurementOrder.js';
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

export namespace PolicyGovernorDecision {
  export type PropertyKeys =
    | 'actorIdentity'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'evaluatedAt'
    | 'executionMode'
    | 'fairnessScore'
    | 'governanceStatus'
    | 'policyCheckResult'
    | 'requiresHumanReview'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly procurementOrders: ProcurementOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorIdentity'
     */
    readonly actorIdentity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FairnessScore'
     */
    readonly fairnessScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyCheckResult'
     */
    readonly policyCheckResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHumanReview'
     */
    readonly requiresHumanReview: $PropType['boolean'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PolicyGovernorDecision, PolicyGovernorDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PolicyGovernorDecision.Props = keyof PolicyGovernorDecision.Props,
  > = $Osdk.Instance<PolicyGovernorDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PolicyGovernorDecision.Props = keyof PolicyGovernorDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PolicyGovernorDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PolicyGovernorDecision';
  primaryKeyApiName: 'decisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PolicyGovernorDecision.ObjectSet;
    props: PolicyGovernorDecision.Props;
    linksType: PolicyGovernorDecision.Links;
    strictProps: PolicyGovernorDecision.StrictProps;
    requiredProps: 'decisionId';
    apiName: 'PolicyGovernorDecision';
    description: 'An append-only audit record of a policy-governor evaluation covering RBAC, purpose-limitation, fairness and minimal-disclosure checks.';
    displayName: 'Policy Governor Decision';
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
      procurementOrders: $ObjectMetadata.Link<ProcurementOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'decisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorIdentity'
       */
      actorIdentity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FairnessScore'
       */
      fairnessScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyCheckResult'
       */
      policyCheckResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHumanReview'
       */
      requiresHumanReview: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    };
    rid: 'ri.PolicyGovernorDecision';
    status: 'ACTIVE';
    titleProperty: 'decisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const PolicyGovernorDecision = {
  type: 'object',
  apiName: 'PolicyGovernorDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'decisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PolicyGovernorDecision',
  },
} satisfies PolicyGovernorDecision & { internalDoNotUseMetadata: { rid: string } } as PolicyGovernorDecision;
