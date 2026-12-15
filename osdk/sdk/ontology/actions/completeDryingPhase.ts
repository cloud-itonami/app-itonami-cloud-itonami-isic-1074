import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeDryingPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualMoisturePercent: {
      displayName: 'ActualMoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dryingDurationMinutes: {
      displayName: 'DryingDurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseStartTimestamp: {
      displayName: 'PhaseStartTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetMoisturePercent: {
      displayName: 'TargetMoisturePercent';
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
   * Mark a drying phase as complete after verifying that actual moisture content meets the target specification.
   */
  export interface Params {
    readonly actualMoisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dryingDurationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseStartTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetMoisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a drying phase as complete after verifying that actual moisture content meets the target specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeDryingPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeDryingPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a drying phase as complete after verifying that actual moisture content meets the target specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} actualMoisturePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [dryingDurationMinutes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"timestamp">} [phaseStartTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} targetMoisturePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeDryingPhase extends ActionDefinition<completeDryingPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeDryingPhase';
    description: 'Mark a drying phase as complete after verifying that actual moisture content meets the target specification.';
    displayName: 'Complete Drying Phase';
    modifiedEntities: {
      DryingPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: completeDryingPhase.ParamsDefinition;
    rid: 'ri.action.complete-drying-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-drying-phase';

    signatures: completeDryingPhase.Signatures;
  };
  apiName: 'completeDryingPhase';
  type: 'action';
  unsanitizedApiName: 'complete-drying-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeDryingPhase: completeDryingPhase = {
  apiName: 'completeDryingPhase',
  type: 'action',
  unsanitizedApiName: 'complete-drying-phase',
  osdkMetadata: $osdkMetadata,
};
