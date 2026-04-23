import { useState } from 'react';
import { Button, Group, Image, Menu, Pagination, Stack, Table, Title } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { distributePrize } from '../api/distribute-prize';
import { getWorks } from '../api/get-works';
import { reviewWork } from '../api/review-work';

const PER_PAGE = '10';

export function WorkReviewPage() {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['works', page],
    queryFn: () => getWorks({ c: 'admin', page: String(page), limit: PER_PAGE }),
    placeholderData: (prev) => prev,
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['works'] });

  const reviewMutation = useMutation({
    mutationFn: (vars: { id: number; status: '-1' | '1' }) =>
      reviewWork({ c: 'admin', m: 'verify', id: String(vars.id), status: vars.status }),
    onSuccess: () => {
      notifications.show({ message: '审核已提交', color: 'green' });
      invalidate();
    },
  });

  const prizeMutation = useMutation({
    mutationFn: (vars: { id: number; amount: '5' | '10' }) =>
      distributePrize({ c: 'admin', m: 'pay', id: String(vars.id), amount: vars.amount }),
    onSuccess: () => {
      notifications.show({ message: '红包已发放', color: 'green' });
      invalidate();
    },
  });

  const confirmReview = (id: number, status: '-1' | '1') => {
    const label = status === '1' ? '通过' : '拒绝';
    if (window.confirm(`确认${label}作品 ${id}？`)) {
      reviewMutation.mutate({ id, status });
    }
  };

  const confirmPrize = (id: number, amount: '5' | '10') => {
    if (window.confirm(`确认向作品 ${id} 发放 ${amount} 元红包？`)) {
      prizeMutation.mutate({ id, amount });
    }
  };

  const works = data?.data.data ?? [];
  const totalPages = data?.data.last_page ?? 1;

  return (
    <Stack gap="lg">
      <Title order={2}>作品审核</Title>

      <Table striped withTableBorder>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>ID</Table.Th>
            <Table.Th>用户名</Table.Th>
            <Table.Th>手机号</Table.Th>
            <Table.Th>图片</Table.Th>
            <Table.Th>描述</Table.Th>
            <Table.Th>审核状态</Table.Th>
            <Table.Th>是否付款</Table.Th>
            <Table.Th>操作</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {works.map((work) => (
            <Table.Tr key={work.id}>
              <Table.Td>{work.id}</Table.Td>
              <Table.Td>{work.user.username}</Table.Td>
              <Table.Td>{work.user.telephone}</Table.Td>
              <Table.Td>
                <Group gap="xs">
                  {work.paths.map((p, i) => (
                    <Image key={i} src={p.url} w={60} h={60} fit="cover" radius="sm" />
                  ))}
                </Group>
              </Table.Td>
              <Table.Td>{work.description}</Table.Td>
              <Table.Td>{work.verify_status}</Table.Td>
              <Table.Td>{work.is_payed === 1 ? '是' : '否'}</Table.Td>
              <Table.Td>
                <Group gap="xs">
                  <Menu shadow="md" width={120}>
                    <Menu.Target>
                      <Button size="xs" variant="light" loading={reviewMutation.isPending}>
                        审核
                      </Button>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item onClick={() => confirmReview(work.id, '1')}>
                        通过
                      </Menu.Item>
                      <Menu.Item color="red" onClick={() => confirmReview(work.id, '-1')}>
                        拒绝
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>

                  <Menu shadow="md" width={120}>
                    <Menu.Target>
                      <Button size="xs" variant="light" color="orange" loading={prizeMutation.isPending}>
                        发红包
                      </Button>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item onClick={() => confirmPrize(work.id, '5')}>
                        5 元
                      </Menu.Item>
                      <Menu.Item onClick={() => confirmPrize(work.id, '10')}>
                        10 元
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <Group justify="center">
        <Pagination value={page} onChange={setPage} total={totalPages} />
      </Group>
    </Stack>
  );
}
