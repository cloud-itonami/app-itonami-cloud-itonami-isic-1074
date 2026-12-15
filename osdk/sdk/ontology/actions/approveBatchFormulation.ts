import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBatchFormulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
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
    formulationTimestamp: {
      displayName: 'FormulationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    semolinaGrade: {
      displayName: 'SemolinaGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetWeightKg: {
      displayName: 'TargetWeightKg';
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
   * Governor-approved action to mark a batch formulation as approved for production, enforcing ingredient ratio and semolina grade compliance.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formulationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly semolinaGrade: ActionParam.PrimitiveType<'string'>;

    readonly targetWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Governor-approved action to mark a batch formulation as approved for production, enforcing ingredient ratio and semolina grade compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBatchFormulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBatchFormulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Governor-approved action to mark a batch formulation as approved for production, enforcing ingredient ratio and semolina grade compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [formulationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"string">} semolinaGrade
 * @param {ActionParam.PrimitiveType<"double">} [targetWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveBatchFormulation extends ActionDefinition<approveBatchFormulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBatchFormulation';
    description: 'Governor-approved action to mark a batch formulation as approved for production, enforcing ingredient ratio and semolina grade compliance.';
    displayName: 'Approve Batch Formulation';
    modifiedEntities: {
      BatchFormulation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBatchFormulation.ParamsDefinition;
    rid: 'ri.action.approve-batch-formulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-batch-formulation';

    signatures: approveBatchFormulation.Signatures;
  };
  apiName: 'approveBatchFormulation';
  type: 'action';
  unsanitizedApiName: 'approve-batch-formulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBatchFormulation: approveBatchFormulation = {
  apiName: 'approveBatchFormulation',
  type: 'action',
  unsanitizedApiName: 'approve-batch-formulation',
  osdkMetadata: $osdkMetadata,
};
