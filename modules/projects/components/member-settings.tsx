"use client";

import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Group,
  Modal,
  Paper,
  Select,
  Stack,
  Table,
  TagsInput,
  Text,
  Tooltip,
} from "@mantine/core";
import { IconTrash, IconUserPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { ConfirmDialog } from "@/modules/ui/components/confirm-dialog";

import {
  CURRENT_USER_ID,
  type Member,
  type MemberRole,
  memberRoles,
  partitionInvites,
} from "../lib/project";

function InviteDialog({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("Settings.members");
  const { members, inviteMembers } = usePortal();
  const [emails, setEmails] = useState<string[]>([]);
  const [role, setRole] = useState<MemberRole>("contributor");
  const [submitted, setSubmitted] = useState(false);
  const { valid, invalid } = partitionInvites(emails, members);
  const error = !submitted
    ? null
    : invalid.length > 0
      ? t("invalidEmails", { emails: invalid.join(", ") })
      : valid.length === 0
        ? t("emailsRequired")
        : null;

  function close() {
    setEmails([]);
    setRole("contributor");
    setSubmitted(false);
    onClose();
  }

  return (
    <Modal opened={opened} onClose={close} title={t("inviteTitle")} size={520}>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          if (invalid.length > 0 || valid.length === 0) return;
          inviteMembers(valid, role);
          close();
        }}
      >
        <Stack gap="md">
          <TagsInput
            label={t("emails")}
            description={t("emailsHint")}
            placeholder="name@example.com"
            splitChars={[",", " ", ";"]}
            acceptValueOnBlur
            withAsterisk
            value={emails}
            onChange={setEmails}
            error={error}
            data-autofocus
          />
          <Select
            label={t("role")}
            allowDeselect={false}
            value={role}
            onChange={(value) => value && setRole(value as MemberRole)}
            data={memberRoles.map((item) => ({
              value: item,
              label: t(`roles.${item}`),
            }))}
          />
          <Group justify="flex-end" gap="xs">
            <Button variant="default" onClick={close}>
              {t("cancel")}
            </Button>
            <Button type="submit" variant="filled">
              {t("sendInvites", { count: valid.length })}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}

export function MemberSettings() {
  const t = useTranslations("Settings.members");
  const { members, updateMemberRole, removeMember } = usePortal();
  const [inviting, setInviting] = useState(false);
  const [removing, setRemoving] = useState<Member | null>(null);
  const owners = members.filter((member) => member.role === "owner").length;

  return (
    <Stack gap="md">
      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          {t("count", { count: members.length })}
        </Text>
        <Button
          variant="filled"
          leftSection={<IconUserPlus size={16} aria-hidden />}
          onClick={() => setInviting(true)}
        >
          {t("invite")}
        </Button>
      </Group>

      <Paper p={0}>
        <Table.ScrollContainer minWidth={620} type="native">
          <Table highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th scope="col">{t("name")}</Table.Th>
                <Table.Th scope="col" w={200}>
                  {t("role")}
                </Table.Th>
                <Table.Th scope="col" w={48} aria-label={t("actions")} />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {members.map((member) => {
                const me = member.id === CURRENT_USER_ID;
                const lastOwner = member.role === "owner" && owners === 1;
                return (
                  <Table.Tr key={member.id}>
                    <Table.Td>
                      <Group gap="sm" wrap="nowrap">
                        <Avatar name={member.name} color="initials" size={32} />
                        <div>
                          <Group gap={6}>
                            <Text size="sm" fw={600}>
                              {member.name}
                            </Text>
                            {me && (
                              <Badge size="sm" variant="light" color="gray">
                                {t("you")}
                              </Badge>
                            )}
                            {member.pending && (
                              <Badge size="sm" variant="light" color="orange">
                                {t("pending")}
                              </Badge>
                            )}
                          </Group>
                          <Text size="xs" c="dimmed">
                            {member.email}
                          </Text>
                        </div>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Select
                        aria-label={t("roleFor", { name: member.name })}
                        size="xs"
                        allowDeselect={false}
                        disabled={me || lastOwner}
                        value={member.role}
                        onChange={(value) =>
                          value &&
                          updateMemberRole(member.id, value as MemberRole)
                        }
                        data={memberRoles.map((role) => ({
                          value: role,
                          label: t(`roles.${role}`),
                        }))}
                      />
                    </Table.Td>
                    <Table.Td>
                      <Tooltip label={me ? t("cannotRemoveSelf") : t("remove")}>
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          disabled={me || lastOwner}
                          aria-label={t("removeMember", { name: member.name })}
                          onClick={() => setRemoving(member)}
                        >
                          <IconTrash size={16} aria-hidden />
                        </ActionIcon>
                      </Tooltip>
                    </Table.Td>
                  </Table.Tr>
                );
              })}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Paper>

      <InviteDialog opened={inviting} onClose={() => setInviting(false)} />
      <ConfirmDialog
        opened={removing !== null}
        title={t("removeTitle")}
        confirmLabel={t("remove")}
        cancelLabel={t("cancel")}
        onConfirm={() => removing && removeMember(removing.id)}
        onClose={() => setRemoving(null)}
      >
        {t.rich("removeBody", {
          name: removing?.name ?? "",
          strong: (chunks) => <strong>{chunks}</strong>,
        })}
      </ConfirmDialog>
    </Stack>
  );
}
