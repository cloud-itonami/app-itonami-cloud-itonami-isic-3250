export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3250" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-325-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.medicaldentalinstrumentplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3250" as const;
export const ONTOLOGY_DISPLAY_NAME = "Medical & Dental Instrument Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ontology for coordinating back-office plant operations in ISIC 3250 medical and dental instrument manufacturing, covering production batches, equipment maintenance, safety concerns, and shipment co" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/medical-dental-instrument-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "EquipmentMaintenanceRecord": "entityId",
  "SafetyConcernFlag": "entityId",
  "ShipmentOrder": "entityId",
  "AuditLedgerEntry": "entityId",
  "SterilityValidationTest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "record-sterility-validation": {
    "objectType": "SterilityValidationTest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
