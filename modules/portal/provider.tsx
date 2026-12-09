"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { deploymentFixtures } from "@/modules/deployments/lib/fixtures";
import {
  createDeployment,
  type Deployment,
} from "@/modules/deployments/lib/state";
import { evaluationFixtures } from "@/modules/evaluations/lib/fixtures";
import {
  createEvaluation,
  type Evaluation,
  simulateScores,
} from "@/modules/evaluations/lib/state";
import { modelFixtures } from "@/modules/models/lib/fixtures";
import type { ModelRecord } from "@/modules/models/lib/state";
import {
  type Connection,
  connectionFixtures,
  createConnection,
  createInvitedMember,
  type Member,
  memberFixtures,
  projectFixture,
} from "@/modules/projects/lib/project";

import { PortalContext, type PortalValue } from "./context";

/** Signed-in user shown on records created in this session. */
const CURRENT_USER = "You";

/** Simulated provisioning time before a new deployment succeeds. */
export const PROVISIONING_MS = 4000;
/** Simulated evaluation timeline: queued → running → completed. */
export const EVALUATION_START_MS = 1000;
export const EVALUATION_RUN_MS = 6000;

/**
 * In-memory records for the session. Seeded from fixtures; changes reset on
 * reload. Pass collections in tests to start from a specific state.
 */
export function PortalProvider({
  children,
  deployments: initialDeployments = deploymentFixtures,
  evaluations: initialEvaluations = evaluationFixtures,
  models = modelFixtures,
}: {
  children: ReactNode;
  deployments?: readonly Deployment[];
  evaluations?: readonly Evaluation[];
  models?: readonly ModelRecord[];
}) {
  const [project, setProject] = useState(projectFixture);
  const [deployments, setDeployments] =
    useState<readonly Deployment[]>(initialDeployments);
  const [evaluations, setEvaluations] =
    useState<readonly Evaluation[]>(initialEvaluations);
  const [members, setMembers] = useState<readonly Member[]>(memberFixtures);
  const [connections, setConnections] =
    useState<readonly Connection[]>(connectionFixtures);
  const [playgroundUsed, setPlaygroundUsed] = useState(false);
  const timers = useRef(new Set<number>());
  const counter = useRef(0);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const timer of pending) window.clearTimeout(timer);
    };
  }, []);

  const value = useMemo<PortalValue>(() => {
    function later(ms: number, run: () => void) {
      const timer = window.setTimeout(() => {
        timers.current.delete(timer);
        run();
      }, ms);
      timers.current.add(timer);
    }

    function setEvaluationStatus(
      id: string,
      update: (evaluation: Evaluation) => Evaluation,
    ) {
      setEvaluations((current) =>
        current.map((item) => (item.id === id ? update(item) : item)),
      );
    }

    return {
      project,
      updateProject: setProject,

      models,

      deployments,
      addDeployment(input) {
        const model = models.find((item) => item.id === input.modelId);
        const deployment = createDeployment(input, {
          modelName: model?.name ?? input.modelId,
          now: new Date(),
          createdBy: CURRENT_USER,
        });
        setDeployments((current) => [deployment, ...current]);
        later(PROVISIONING_MS, () =>
          setDeployments((current) =>
            current.map((item) =>
              item.id === deployment.id && item.status === "creating"
                ? { ...item, status: "succeeded" }
                : item,
            ),
          ),
        );
        return deployment;
      },
      updateDeployment(id, settings) {
        setDeployments((current) =>
          current.map((item) =>
            item.id === id ? { ...item, ...settings } : item,
          ),
        );
      },
      removeDeployments(ids) {
        const removed = new Set(ids);
        setDeployments((current) =>
          current.filter((deployment) => !removed.has(deployment.id)),
        );
      },

      evaluations,
      addEvaluation(input) {
        counter.current += 1;
        const deployment = deployments.find(
          (item) => item.id === input.deploymentId,
        );
        const evaluation = createEvaluation(input, {
          id: `eval-${Date.now().toString(36)}-${counter.current}`,
          deploymentName: deployment?.name ?? input.deploymentId,
          now: new Date(),
          createdBy: CURRENT_USER,
        });
        setEvaluations((current) => [evaluation, ...current]);
        later(EVALUATION_START_MS, () =>
          setEvaluationStatus(evaluation.id, (item) => ({
            ...item,
            status: "running",
          })),
        );
        later(EVALUATION_START_MS + EVALUATION_RUN_MS, () =>
          setEvaluationStatus(evaluation.id, (item) => ({
            ...item,
            status: "completed",
            scores: simulateScores(item.id, item.metrics),
          })),
        );
        return evaluation;
      },

      members,
      inviteMembers(emails, role) {
        setMembers((current) => [
          ...current,
          ...emails.map((email) => createInvitedMember(email, role)),
        ]);
      },
      updateMemberRole(id, role) {
        setMembers((current) =>
          current.map((member) =>
            member.id === id ? { ...member, role } : member,
          ),
        );
      },
      removeMember(id) {
        setMembers((current) => current.filter((member) => member.id !== id));
      },

      connections,
      addConnection(input) {
        const connection = createConnection(input);
        setConnections((current) => [...current, connection]);
        return connection;
      },
      removeConnection(id) {
        setConnections((current) => current.filter((item) => item.id !== id));
      },

      playgroundUsed,
      markPlaygroundUsed() {
        setPlaygroundUsed(true);
      },

      reset() {
        for (const timer of timers.current) window.clearTimeout(timer);
        timers.current.clear();
        setProject(projectFixture);
        setDeployments(initialDeployments);
        setEvaluations(initialEvaluations);
        setMembers(memberFixtures);
        setConnections(connectionFixtures);
        setPlaygroundUsed(false);
      },
    };
  }, [
    project,
    models,
    deployments,
    evaluations,
    members,
    connections,
    playgroundUsed,
    initialDeployments,
    initialEvaluations,
  ]);

  return (
    <PortalContext.Provider value={value}>{children}</PortalContext.Provider>
  );
}
