"use client";

import {
  Accordion,
  Alert,
  Badge,
  Button,
  Checkbox,
  Divider,
  Group,
  Modal,
  Progress,
  Radio,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Table,
  Tabs,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

export function ComponentPreview() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Stack gap="xl">
        <Title order={1}>Components</Title>

        <Stack gap="sm">
          <Title order={2} size="h4">
            Buttons
          </Title>
          <Group>
            <Button>Default</Button>
            <Button variant="filled">Primary</Button>
            <Button disabled>Disabled</Button>
            <Button variant="default" onClick={open}>
              Open dialog
            </Button>
          </Group>
        </Stack>

        <Divider />

        <Stack gap="sm">
          <Title order={2} size="h4">
            Form controls
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <TextInput label="Project name" placeholder="Enter project name" />
            <Select
              label="Status"
              data={["Open", "Closed"]}
              defaultValue="Open"
            />
          </SimpleGrid>
          <Group>
            <Checkbox label="Email updates" />
            <Switch label="Public link" />
          </Group>
          <Radio.Group label="Visibility" defaultValue="team">
            <Group mt="xs">
              <Radio value="team" label="Team" />
              <Radio value="private" label="Private" />
            </Group>
          </Radio.Group>
          <SegmentedControl aria-label="View" data={["List", "Board"]} />
        </Stack>

        <Divider />

        <Stack gap="sm">
          <Title order={2} size="h4">
            Feedback
          </Title>
          <Alert color="green" title="Project ready">
            All required settings are complete.
          </Alert>
          <Progress value={75} aria-label="Project completion" />
          <Accordion>
            <Accordion.Item value="details">
              <Accordion.Control>Project details</Accordion.Control>
              <Accordion.Panel>Visible to all team members.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Stack>

        <Divider />

        <Stack gap="sm">
          <Title order={2} size="h4">
            Projects
          </Title>
          <Tabs defaultValue="active">
            <Tabs.List>
              <Tabs.Tab value="active">Active</Tabs.Tab>
              <Tabs.Tab value="archived">Archived</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="active" pt="sm">
              <Table.ScrollContainer minWidth={400}>
                <Table highlightOnHover>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Project</Table.Th>
                      <Table.Th>Status</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Td>Website refresh</Table.Td>
                      <Table.Td>
                        <Badge>Open</Badge>
                      </Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Td>Design review</Table.Td>
                      <Table.Td>
                        <Badge color="gray">Closed</Badge>
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            </Tabs.Panel>
            <Tabs.Panel value="archived" pt="sm">
              <Text c="dimmed" size="sm">
                No archived projects.
              </Text>
            </Tabs.Panel>
          </Tabs>
        </Stack>
      </Stack>
      <Modal
        opened={opened}
        onClose={close}
        title="Project settings"
        closeButtonProps={{ "aria-label": "Close" }}
      >
        <Group justify="flex-end">
          <Button variant="filled" onClick={close}>
            Done
          </Button>
        </Group>
      </Modal>
    </>
  );
}
