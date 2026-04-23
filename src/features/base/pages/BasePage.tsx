import { ActionIcon, Box, Button, Group, Modal, Pagination, Stack, Table, Title } from "@mantine/core";
import { Pencil, Plus } from "lucide-react";
import { useState } from "react";
import type { Base } from "../types";
import { useDisclosure } from "@mantine/hooks";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getBases } from "../api/get-bases";
import { BaseForm } from "../components/BaseForm";
import { createBase } from "../api/create-base";
import { updateBase } from "../api/update-base";
import { notifications } from "@mantine/notifications";


export function BasePage() {
  const queryClient = useQueryClient();


  const [page, setPage] = useState(1);
  const [editTarget, setEditTarget] = useState<Base | null>(null);
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure(false);



  const { data, isFetching } = useQuery({
    queryKey: ['bases', page],
    queryFn: () => getBases({ page }),
  });

  const bases = data?.data?.data ?? [];
  const totalPages = data?.data?.last_page ?? 1;


  function handleCreate() {
    setEditTarget(null);
    openForm();
  }


  function handleEdit(base: Base) {
    setEditTarget(base);
    openForm();
  }

  const createMutation = useMutation({
    mutationFn: createBase,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venue-activities'] });
      notifications.show({ message: '创建成功', color: 'green' });
      closeForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateBase,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venue-activities'] });
      notifications.show({ message: '更新成功', color: 'green' });
      closeForm();
    },
  });


  function handleFormSubmit(values: Parameters<typeof createBase>[0]) {
    if (editTarget) {
      updateMutation.mutate({ ...values, id: editTarget.id });
    } else {
      createMutation.mutate(values);
    }
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending;


  return (
    <Stack gap='md'>
      <Group justify='space-between'>
        <Title order={3}>基地列表</Title>
        <Button leftSection={<Plus size={16} />} onClick={handleCreate}>新增基地</Button>
      </Group>

      <Box opacity={isFetching ? 0.5 : 1}>
        <Table striped highlightOnHover withTableBorder tabularNums>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>ID</Table.Th>
              <Table.Th>基地名称</Table.Th>
              <Table.Th>联系人</Table.Th>
              <Table.Th>联系电话</Table.Th>
              <Table.Th>基地类型</Table.Th>
              <Table.Th>所在区域</Table.Th>
              <Table.Th>基地地址</Table.Th>
              <Table.Th>参观形式</Table.Th>
              <Table.Th>是否收费</Table.Th>
              <Table.Th>开放日期</Table.Th>
              <Table.Th>操作</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {bases.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={7} ta="center" c="dimmed">
                  暂无数据
                </Table.Td>
              </Table.Tr>
            )}
            {bases.map((base) => (
              <Table.Tr key={base.id}>
                <Table.Td>{base.id}</Table.Td>
                <Table.Td>{base.base_name}</Table.Td>
                <Table.Td>{base.contact_person}</Table.Td>
                <Table.Td>{base.telephone}</Table.Td>
                <Table.Td>{base.base_type}</Table.Td>
                <Table.Td>{base.area_name}</Table.Td>
                <Table.Td>{base.address}</Table.Td>
                <Table.Td>{base.visit_form}</Table.Td>
                <Table.Td>{base.is_charge}</Table.Td>
                <Table.Td>{base.opening_date}</Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <ActionIcon variant="subtle" onClick={() => handleEdit(base)} title="编辑">
                      <Pencil size={16} />
                    </ActionIcon>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Box>

      <Group justify="end" align="center">
        <Pagination total={totalPages} value={page} onChange={setPage} />
      </Group>

      {/* 新增 / 编辑 Modal */}
      <Modal
        opened={formOpened}
        onClose={closeForm}
        title={editTarget ? '编辑基地' : '新增基地'}
        size="lg"
      >
        <BaseForm
          initialValues={editTarget}
          isSubmitting={isSubmitting}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
        />
      </Modal>
    </Stack>
  )
}