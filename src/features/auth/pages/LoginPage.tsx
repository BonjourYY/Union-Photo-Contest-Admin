import { Button, Center, Paper, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { login } from '../api/login';

export function LoginPage() {
  const form = useForm({
    initialValues: { username: '', password: '' },
    validate: {
      username: (v) => (v.trim() ? null : '请输入用户名'),
      password: (v) => (v.trim() ? null : '请输入密码'),
    },
  });

  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: () => navigate('/'),
  });

  return (
    <Center h="100vh">
      <Paper w={360} p="xl" withBorder shadow="md">
        <Stack>
          <Title order={3} ta="center">
            管理员登录
          </Title>
          <form onSubmit={form.onSubmit((values) => mutation.mutate(values))}>
            <Stack>
              <TextInput label="用户名" placeholder="请输入用户名" {...form.getInputProps('username')} />
              <PasswordInput label="密码" placeholder="请输入密码" {...form.getInputProps('password')} />
              <Button type="submit" loading={mutation.isPending} fullWidth mt="xs">
                登录
              </Button>
            </Stack>
          </form>
        </Stack>
      </Paper>
    </Center>
  );
}
