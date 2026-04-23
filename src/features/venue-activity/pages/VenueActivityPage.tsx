import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Group,
  Image,
  Modal,
  Pagination,
  Stack,
  Table,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { Pencil, Plus } from 'lucide-react';
import {
  createVenueActivity,
  getVenueActivities,
  updateVenueActivity,
} from '../api';
import type { VenueActivity } from '../types';
import { VenueActivityForm } from '../components/VenueActivityForm';

export function VenueActivityPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [editTarget, setEditTarget] = useState<VenueActivity | null>(null);

  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure(false);

  const { data, isFetching } = useQuery({
    queryKey: ['venue-activities', page],
    queryFn: () => getVenueActivities({ page }),
  });

  const createMutation = useMutation({
    mutationFn: createVenueActivity,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venue-activities'] });
      notifications.show({ message: '创建成功', color: 'green' });
      closeForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateVenueActivity,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venue-activities'] });
      notifications.show({ message: '更新成功', color: 'green' });
      closeForm();
    },
  });

  function handleCreate() {
    setEditTarget(null);
    openForm();
  }

  function handleEdit(activity: VenueActivity) {
    setEditTarget(activity);
    openForm();
  }

  function handleFormSubmit(values: Parameters<typeof createVenueActivity>[0]) {
    if (editTarget) {
      updateMutation.mutate({ ...values, id: editTarget.id });
    } else {
      createMutation.mutate(values);
    }
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const activities = data?.data?.data ?? [];
  const totalPages = data?.data?.last_page ?? 1;

  return (
    <Stack gap="md">
      <Group justify="space-between">
        <Title order={3}>场馆活动</Title>
        <Button leftSection={<Plus size={16} />} onClick={handleCreate}>新增活动</Button>
      </Group>

      <Box opacity={isFetching ? 0.5 : 1}>
        <Table striped highlightOnHover withTableBorder tabularNums>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>ID</Table.Th>
              <Table.Th>标题</Table.Th>
              <Table.Th>来源</Table.Th>
              <Table.Th>报名时间</Table.Th>
              <Table.Th>活动时间</Table.Th>
              <Table.Th>状态</Table.Th>
              <Table.Th>图片</Table.Th>
              <Table.Th>操作</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {activities.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={7} ta="center" c="dimmed">
                  暂无数据
                </Table.Td>
              </Table.Tr>
            )}
            {activities.map((activity) => (
              <Table.Tr key={activity.id}>
                <Table.Td>{activity.id}</Table.Td>
                <Table.Td>{activity.title}</Table.Td>
                <Table.Td>{activity.from}</Table.Td>
                <Table.Td>
                  {activity.apply_time?.join(' ~ ')}
                </Table.Td>
                <Table.Td>
                  {activity.activity_time?.join(' ~ ')}
                </Table.Td>
                <Table.Td>
                  <Badge color={activity.state ? 'green' : 'gray'} radius={'sm'} size='lg'>
                    {activity.state ? '进行中' : '已结束'}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Image
                    h={30}
                    w={60}
                    radius="sm"
                    src={activity.thumb[0]?.file}
                  />
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <ActionIcon variant="subtle" onClick={() => handleEdit(activity)} title="编辑">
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
        title={editTarget ? '编辑活动' : '新增活动'}
        size="lg"
      >
        <VenueActivityForm
          initialValues={editTarget}
          isSubmitting={isSubmitting}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
        />
      </Modal>
    </Stack>
  );
}
