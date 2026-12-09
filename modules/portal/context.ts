"use client";

import { createContext } from "react";

import type {
  Deployment,
  DeploymentInput,
  DeploymentSettings,
} from "@/modules/deployments/lib/state";
import type {
  Evaluation,
  EvaluationInput,
} from "@/modules/evaluations/lib/state";
import type { ModelRecord } from "@/modules/models/lib/state";
import type {
  Connection,
  ConnectionInput,
  Member,
  MemberRole,
  ProjectSettings,
} from "@/modules/projects/lib/project";

export type PortalValue = {
  project: ProjectSettings;
  updateProject: (settings: ProjectSettings) => void;

  models: readonly ModelRecord[];

  deployments: readonly Deployment[];
  addDeployment: (input: DeploymentInput) => Deployment;
  updateDeployment: (id: string, settings: DeploymentSettings) => void;
  removeDeployments: (ids: readonly string[]) => void;

  evaluations: readonly Evaluation[];
  addEvaluation: (input: EvaluationInput) => Evaluation;

  members: readonly Member[];
  inviteMembers: (emails: readonly string[], role: MemberRole) => void;
  updateMemberRole: (id: string, role: MemberRole) => void;
  removeMember: (id: string) => void;

  connections: readonly Connection[];
  addConnection: (input: ConnectionInput) => Connection;
  removeConnection: (id: string) => void;

  /** True once a message was sent in the playground this session. */
  playgroundUsed: boolean;
  markPlaygroundUsed: () => void;

  /** Restores every collection to its fixtures. */
  reset: () => void;
};

export const PortalContext = createContext<PortalValue | null>(null);
