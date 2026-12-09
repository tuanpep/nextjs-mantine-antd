"use client";

import {
  ActionIcon,
  Button,
  Card,
  Code,
  EmptyState,
  Group,
  Modal,
  PasswordInput,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import {
  type Icon,
  IconDatabase,
  IconPlugConnected,
  IconPlus,
  IconSearch,
  IconShieldCheck,
  IconTrash,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { ConfirmDialog } from "@/modules/ui/components/confirm-dialog";

import {
  type Connection,
  type ConnectionInput,
  connectionSchema,
  connectionTypes,
  type ConnectionType,
} from "../lib/project";

const resolveSchema = schemaResolver(connectionSchema, { sync: true });

const typeIcons: Record<ConnectionType, Icon> = {
  search: IconSearch,
  storage: IconDatabase,
  safety: IconShieldCheck,
};

function AddConnectionDialog({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("Settings.connections");
  const { connections, addConnection } = usePortal();
  const form = useForm<ConnectionInput>({
    mode: "controlled",
    initialValues: { name: "", type: "search", endpoint: "", key: "" },
    validate: (values) => {
      const errors: Record<string, string | null> = Object.fromEntries(
        Object.entries(resolveSchema(values)).map(([field, code]) => [
          field,
          code ? t(`errors.${String(code)}`) : null,
        ]),
      );
      if (
        !errors.name &&
        connections.some((item) => item.name === values.name.trim())
      ) {
        errors.name = t("errors.taken");
      }
      return errors;
    },
  });

  function close() {
    form.reset();
    onClose();
  }

  return (
    <Modal opened={opened} onClose={close} title={t("addTitle")} size={520}>
      <form
        noValidate
        onSubmit={form.onSubmit((values) => {
          addConnection(values);
          close();
        })}
      >
        <Stack gap="md">
          <SegmentedControl
            aria-label={t("type")}
            fullWidth
            data={connectionTypes.map((type) => ({
              value: type,
              label: t(`types.${type}`),
            }))}
            {...form.getInputProps("type")}
          />
          <TextInput
            label={t("name")}
            description={t("nameHint")}
            withAsterisk
            data-autofocus
            {...form.getInputProps("name")}
          />
          <TextInput
            label={t("endpoint")}
            placeholder="https://"
            withAsterisk
            {...form.getInputProps("endpoint")}
          />
          <PasswordInput
            label={t("key")}
            description={t("keyHint")}
            withAsterisk
            autoComplete="off"
            {...form.getInputProps("key")}
          />
          <Group justify="flex-end" gap="xs">
            <Button variant="default" onClick={close}>
              {t("cancel")}
            </Button>
            <Button type="submit" variant="filled">
              {t("add")}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}

export function ConnectionSettings() {
  const t = useTranslations("Settings.connections");
  const { connections, removeConnection } = usePortal();
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<Connection | null>(null);

  return (
    <Stack gap="md">
      <Group justify="flex-end">
        <Button
          variant="filled"
          leftSection={<IconPlus size={16} aria-hidden />}
          onClick={() => setAdding(true)}
        >
          {t("add")}
        </Button>
      </Group>

      {connections.length === 0 ? (
        <EmptyState
          icon={<IconPlugConnected size={24} aria-hidden />}
          title={t("empty")}
          py="xl"
        />
      ) : (
        <SimpleGrid cols={{ base: 1, md: 2, xl: 3 }} spacing="md">
          {connections.map((connection) => {
            const TypeIcon = typeIcons[connection.type];
            return (
              <Card key={connection.id} component="article" padding="md">
                <Group justify="space-between" wrap="nowrap" align="start">
                  <Group gap="sm" wrap="nowrap" miw={0}>
                    <ThemeIcon variant="light" size={36} radius="md">
                      <TypeIcon size={18} aria-hidden />
                    </ThemeIcon>
                    <div style={{ minWidth: 0 }}>
                      <Text size="sm" fw={600} truncate>
                        {connection.name}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {t(`types.${connection.type}`)}
                      </Text>
                    </div>
                  </Group>
                  <ActionIcon
                    variant="subtle"
                    color="gray"
                    aria-label={t("removeConnection", {
                      name: connection.name,
                    })}
                    onClick={() => setRemoving(connection)}
                  >
                    <IconTrash size={16} aria-hidden />
                  </ActionIcon>
                </Group>
                <Stack gap={4} mt="sm">
                  <Text size="xs" c="dimmed" truncate>
                    {connection.endpoint}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {t("keyEnding")} <Code>••••{connection.keyHint}</Code>
                  </Text>
                </Stack>
              </Card>
            );
          })}
        </SimpleGrid>
      )}

      <AddConnectionDialog opened={adding} onClose={() => setAdding(false)} />
      <ConfirmDialog
        opened={removing !== null}
        title={t("removeTitle")}
        confirmLabel={t("remove")}
        cancelLabel={t("cancel")}
        onConfirm={() => removing && removeConnection(removing.id)}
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
