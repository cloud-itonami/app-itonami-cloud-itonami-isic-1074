import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objBatchFormulation = defineObject({
  apiName: "BatchFormulation",
  displayName: "Batch Formulation",
  pluralDisplayName: "Batch Formulations",
  description: "A single production batch specification for macaroni, noodles, or couscous including ingredient ratios, semolina sourcing, and target output weight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    productType: str(),
    semolinaGrade: str(),
    targetWeightKg: dbl(),
    formulationTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtrusionRun = defineObject({
  apiName: "ExtrusionRun",
  displayName: "Extrusion Run",
  pluralDisplayName: "Extrusion Runs",
  description: "A tracked extrusion pass through the pasta extruder line, recording die configuration, throughput, and material state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    dieConfiguration: str(),
    throughputKgPerHour: dbl(),
    materialTemperatureCelsius: dbl(),
    runStartTimestamp: ts(),
    runEndTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDryingPhase = defineObject({
  apiName: "DryingPhase",
  displayName: "Drying Phase",
  pluralDisplayName: "Drying Phases",
  description: "A drying cycle applied to extruded pasta to reduce moisture to target levels while preserving structural integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    targetMoisturePercent: dbl(),
    actualMoisturePercent: dbl(),
    dryingDurationMinutes: int(),
    phaseStartTimestamp: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A moisture and weight inspection record performed on finished pasta batches to verify conformance to specifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    measuredWeightKg: dbl(),
    measuredMoisturePercent: dbl(),
    allergenScreenResult: str(),
    inspectionTimestamp: ts(),
    isConforming: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllergenLabel = defineObject({
  apiName: "AllergenLabel",
  displayName: "Allergen Label",
  pluralDisplayName: "Allergen Labels",
  description: "A regulatory-compliant allergen labeling record generated for a finished pasta product batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    labelId: str(),
    labelText: str(),
    regulatoryStandard: str(),
    generatedTimestamp: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsShipment = defineObject({
  apiName: "LogisticsShipment",
  displayName: "Logistics Shipment",
  pluralDisplayName: "Logistics Shipments",
  description: "A finished-product shipment record tracking dispatch, routing, and delivery status for a pasta batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentId: str(),
    destinationRegion: str(),
    totalWeightKg: dbl(),
    dispatchTimestamp: ts(),
    deliveryTimestamp: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsExtrusionRun = defineLink({
  apiName: "batchContainsExtrusionRun",
  one: {
    object: objBatchFormulation,
    metadata: {
      apiName: "extrusionRuns",
      displayName: "extrusionRuns",
      pluralDisplayName: "extrusionRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtrusionRun,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExtrusionRunFeedsDryingPhase = defineLink({
  apiName: "extrusionRunFeedsDryingPhase",
  one: {
    object: objExtrusionRun,
    metadata: {
      apiName: "dryingPhases",
      displayName: "dryingPhases",
      pluralDisplayName: "dryingPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDryingPhase,
    metadata: {
      apiName: "sourceExtrusionRun",
      displayName: "sourceExtrusionRun",
      pluralDisplayName: "sourceExtrusionRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDryingPhaseYieldsQualityInspection = defineLink({
  apiName: "dryingPhaseYieldsQualityInspection",
  one: {
    object: objDryingPhase,
    metadata: {
      apiName: "qualityInspections",
      displayName: "qualityInspections",
      pluralDisplayName: "qualityInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "sourceDryingPhase",
      displayName: "sourceDryingPhase",
      pluralDisplayName: "sourceDryingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualityInspectionTriggersAllergenLabel = defineLink({
  apiName: "qualityInspectionTriggersAllergenLabel",
  one: {
    object: objQualityInspection,
    metadata: {
      apiName: "allergenLabels",
      displayName: "allergenLabels",
      pluralDisplayName: "allergenLabels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllergenLabel,
    metadata: {
      apiName: "sourceQualityInspection",
      displayName: "sourceQualityInspection",
      pluralDisplayName: "sourceQualityInspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAllergenLabelAssignedToShipment = defineLink({
  apiName: "allergenLabelAssignedToShipment",
  one: {
    object: objAllergenLabel,
    metadata: {
      apiName: "logisticsShipments",
      displayName: "logisticsShipments",
      pluralDisplayName: "logisticsShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsShipment,
    metadata: {
      apiName: "sourceAllergenLabel",
      displayName: "sourceAllergenLabel",
      pluralDisplayName: "sourceAllergenLabel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveBatchFormulation = defineCreateObjectAction({
  objectType: objBatchFormulation,
  apiName: "approve-batch-formulation",
  displayName: "Approve Batch Formulation",
  description: "Governor-approved action to mark a batch formulation as approved for production, enforcing ingredient ratio and semolina grade compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productType: reqStr(),
    semolinaGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogExtrusionThroughput = defineCreateObjectAction({
  objectType: objExtrusionRun,
  apiName: "log-extrusion-throughput",
  displayName: "Log Extrusion Throughput",
  description: "Record measured throughput and material temperature data for an extrusion run, appending to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    dieConfiguration: reqStr(),
    throughputKgPerHour: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDryingPhase = defineCreateObjectAction({
  objectType: objDryingPhase,
  apiName: "complete-drying-phase",
  displayName: "Complete Drying Phase",
  description: "Mark a drying phase as complete after verifying that actual moisture content meets the target specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    targetMoisturePercent: reqDbl(),
    actualMoisturePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagNonconformingInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "flag-nonconforming-inspection",
  displayName: "Flag Nonconforming Inspection",
  description: "Flag a quality inspection as nonconforming, triggering a hold in the operation graph and preventing downstream labeling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    measuredWeightKg: reqDbl(),
    measuredMoisturePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLogisticsShipment = defineCreateObjectAction({
  objectType: objLogisticsShipment,
  apiName: "dispatch-logistics-shipment",
  displayName: "Dispatch Logistics Shipment",
  description: "Dispatch a finished-product shipment after all upstream phases have been completed and the allergen label is compliant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentId: reqStr(),
    destinationRegion: reqStr(),
    totalWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
