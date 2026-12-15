import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagNonconformingInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allergenScreenResult: {
      displayName: 'AllergenScreenResult';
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
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isConforming: {
      displayName: 'IsConforming';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredMoisturePercent: {
      displayName: 'MeasuredMoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measuredWeightKg: {
      displayName: 'MeasuredWeightKg';
      multiplicity: false;
      nullable: false;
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
   * Flag a quality inspection as nonconforming, triggering a hold in the operation graph and preventing downstream labeling.
   */
  export interface Params {
    readonly allergenScreenResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly inspectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isConforming?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredMoisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly measuredWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a quality inspection as nonconforming, triggering a hold in the operation graph and preventing downstream labeling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagNonconformingInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagNonconformingInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a quality inspection as nonconforming, triggering a hold in the operation graph and preventing downstream labeling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [allergenScreenResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isConforming]
 * @param {ActionParam.PrimitiveType<"double">} measuredMoisturePercent
 * @param {ActionParam.PrimitiveType<"double">} measuredWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagNonconformingInspection extends ActionDefinition<flagNonconformingInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagNonconformingInspection';
    description: 'Flag a quality inspection as nonconforming, triggering a hold in the operation graph and preventing downstream labeling.';
    displayName: 'Flag Nonconforming Inspection';
    modifiedEntities: {
      QualityInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: flagNonconformingInspection.ParamsDefinition;
    rid: 'ri.action.flag-nonconforming-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-nonconforming-inspection';

    signatures: flagNonconformingInspection.Signatures;
  };
  apiName: 'flagNonconformingInspection';
  type: 'action';
  unsanitizedApiName: 'flag-nonconforming-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagNonconformingInspection: flagNonconformingInspection = {
  apiName: 'flagNonconformingInspection',
  type: 'action',
  unsanitizedApiName: 'flag-nonconforming-inspection',
  osdkMetadata: $osdkMetadata,
};
