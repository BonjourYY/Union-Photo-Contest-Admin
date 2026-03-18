import { useState } from 'react';
import { useForm } from '@mantine/form';
import { Button, Group, Stack, TextInput } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import type { CreateVenueActivityInput, VenueActivity } from '../types';

interface Props {
  initialValues: VenueActivity | null;
  isSubmitting: boolean;
  onSubmit: (values: CreateVenueActivityInput) => void;
  onCancel: () => void;
}

export function VenueActivityForm({ initialValues, isSubmitting, onSubmit, onCancel }: Props) {
  const [applyRange, setApplyRange] = useState<[string | null, string | null]>([
    initialValues?.apply_time?.[0] ?? null,
    initialValues?.apply_time?.[1] ?? null,
  ]);
  const [activityRange, setActivityRange] = useState<[string | null, string | null]>([
    initialValues?.activity_time?.[0] ?? null,
    initialValues?.activity_time?.[1] ?? null,
  ]);

  const form = useForm<CreateVenueActivityInput>({
    initialValues: {
      title: initialValues?.title ?? '',
      from: initialValues?.from ?? '',
      link: initialValues?.link ?? '',
      apply_time: initialValues?.apply_time ?? ['', ''],
      activity_time: initialValues?.activity_time ?? ['', ''],
      thumb: initialValues?.thumb ?? [],
    },
  });

  const handleSubmit = (values: CreateVenueActivityInput) => {
    onSubmit({
      ...values,
      apply_time: [applyRange[0] ?? '', applyRange[1] ?? ''],
      activity_time: [activityRange[0] ?? '', activityRange[1] ?? ''],
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="标题" required {...form.getInputProps('title')} />
        <TextInput label="来源" {...form.getInputProps('from')} />
        <TextInput label="链接" {...form.getInputProps('link')} />
        <DatePickerInput
          locale="zh-cn"
          type="range"
          label="报名时间"
          placeholder="选择报名时间范围"
          valueFormat="YYYY/MM/DD"
          value={applyRange}
          onChange={setApplyRange}
        />
        <DatePickerInput
          locale="zh-cn"
          type="range"
          label="活动时间"
          placeholder="选择活动时间范围"
          valueFormat="YYYY/MM/DD"
          value={activityRange}
          onChange={setActivityRange}
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={onCancel}>
            取消
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {initialValues ? '保存' : '创建'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
