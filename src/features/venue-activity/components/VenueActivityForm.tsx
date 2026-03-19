import { useState } from 'react';
import { useForm } from '@mantine/form';
import { Button, Group, Image, InputLabel, Loader, Stack, Text, TextInput } from '@mantine/core';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { DatePickerInput } from '@mantine/dates';
import { uploadFile } from '@/api/upload';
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
  const [uploading, setUploading] = useState(false);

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

  const thumbUrl = form.values.thumb?.[0]?.url;

  const handleDrop = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadFile({ file });
      form.setFieldValue('thumb', [{ url: res.data.data.url, name: file.name, percentage: 0, status: '', type: file.type, fallPath: '', batchId: '', file: [] }]);
    } finally {
      setUploading(false);
    }
  };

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
        <div>
          <InputLabel mb={4}>封面图片</InputLabel>
          {thumbUrl ? (
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <Image src={thumbUrl} w={160} h={100} fit="cover" radius="sm" />
              <Dropzone
                onDrop={handleDrop}
                accept={IMAGE_MIME_TYPE}
                loading={uploading}
                maxFiles={1}
                styles={{ root: { position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' } }}
              >
                <div />
              </Dropzone>
            </div>
          ) : (
            <Dropzone
              onDrop={handleDrop}
              accept={IMAGE_MIME_TYPE}
              loading={uploading}
              maxFiles={1}
              h={100}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Group gap="sm" style={{ pointerEvents: 'none' }}>
                {uploading ? <Loader size="sm" /> : <Text size="xl">📷</Text>}
                <Text size="sm" c="dimmed">点击或拖拽图片上传</Text>
              </Group>
            </Dropzone>
          )}
        </div>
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
