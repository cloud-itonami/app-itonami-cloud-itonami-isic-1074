import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logExtrusionThroughput {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dieConfiguration: {
      displayName: 'DieConfiguration';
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
    materialTemperatureCelsius: {
      displayName: 'MaterialTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    runEndTimestamp: {
      displayName: 'RunEndTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStartTimestamp: {
      displayName: 'RunStartTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    throughputKgPerHour: {
      displayName: 'ThroughputKgPerHour';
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
   * Record measured throughput and material temperature data for an extrusion run, appending to the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dieConfiguration: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly runEndTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly runStartTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly throughputKgPerHour: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record measured throughput and material temperature data for an extrusion run, appending to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logExtrusionThroughput.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logExtrusionThroughput.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record measured throughput and material temperature data for an extrusion run, appending to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dieConfiguration
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [materialTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"timestamp">} [runEndTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} [runStartTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} throughputKgPerHour
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logExtrusionThroughput extends ActionDefinition<logExtrusionThroughput.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logExtrusionThroughput';
    description: 'Record measured throughput and material temperature data for an extrusion run, appending to the audit ledger.';
    displayName: 'Log Extrusion Throughput';
    modifiedEntities: {
      ExtrusionRun: {
        created: true;
        modified: false;
      };
    };
    parameters: logExtrusionThroughput.ParamsDefinition;
    rid: 'ri.action.log-extrusion-throughput';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-extrusion-throughput';

    signatures: logExtrusionThroughput.Signatures;
  };
  apiName: 'logExtrusionThroughput';
  type: 'action';
  unsanitizedApiName: 'log-extrusion-throughput';
  osdkMetadata: typeof $osdkMetadata;
}

export const logExtrusionThroughput: logExtrusionThroughput = {
  apiName: 'logExtrusionThroughput',
  type: 'action',
  unsanitizedApiName: 'log-extrusion-throughput',
  osdkMetadata: $osdkMetadata,
};
