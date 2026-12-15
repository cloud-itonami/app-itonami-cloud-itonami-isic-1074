export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1074" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-107-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pastamanufacturingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1074" as const;
export const ONTOLOGY_DISPLAY_NAME = "Macaroni & Noodles Production Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of ISIC Rev.5 1074 macaroni/noodle/couscous manufacturing operations from batch formulation through extrusion, drying, inspection, labeling, and logisti" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pasta-manufacturing-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BatchFormulation": "entityId",
  "ExtrusionRun": "entityId",
  "DryingPhase": "entityId",
  "QualityInspection": "entityId",
  "AllergenLabel": "entityId",
  "LogisticsShipment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-batch-formulation": {
    "objectType": "BatchFormulation",
    "primaryKey": "entityId"
  },
  "log-extrusion-throughput": {
    "objectType": "ExtrusionRun",
    "primaryKey": "entityId"
  },
  "complete-drying-phase": {
    "objectType": "DryingPhase",
    "primaryKey": "entityId"
  },
  "flag-nonconforming-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "entityId"
  },
  "dispatch-logistics-shipment": {
    "objectType": "LogisticsShipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
