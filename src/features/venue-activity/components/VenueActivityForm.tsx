import { useEffect } from 'react';
import { useForm, isUrl, isNotEmpty } from '@mantine/form';
import { Button, Group, Stack, TextInput, FileInput } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import type { CreateVenueActivityInput, VenueActivity } from '../types';
import { uploadFile } from '@/api/upload';

interface Props {
  initialValues: VenueActivity | null;
  isSubmitting: boolean;
  onSubmit: (values: CreateVenueActivityInput) => void;
  onCancel: () => void;
}



export function VenueActivityForm({ initialValues, isSubmitting, onSubmit, onCancel }: Props) {

  const form = useForm<CreateVenueActivityInput>({
    initialValues:
    {
      title: '',
      from: '',
      link: '',
      apply_time: [],
      activity_time: [],
      thumb: [],
    },
    validate: {
      title: isNotEmpty('请输入活动标题'),
      from: isNotEmpty('请输入活动来源'),
      apply_time: isNotEmpty('请输入报名时间'),
      activity_time: isNotEmpty('请输入活动时间'),
      link: isUrl('请输入正确的链接'),
    },
  });

  useEffect(() => {
    if (initialValues) {
      form.setInitialValues({
        title: initialValues.title,
        from: initialValues.from,
        link: initialValues.link,
        apply_time: initialValues.apply_time,
        activity_time: initialValues.activity_time,
        thumb: initialValues.thumb,
      });
      form.reset();
    }
  }, [initialValues]);

  const handleSubmit = (values: CreateVenueActivityInput) => {
    console.log(values)
    onSubmit({
      ...values,
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="标题" key={form.key('title')} {...form.getInputProps('title')} />
        <TextInput label="来源" key={form.key('from')} {...form.getInputProps('from')} />
        <TextInput label="链接" key={form.key('link')} {...form.getInputProps('link')} />
        <DatePickerInput
          locale="zh-cn"
          type="range"
          label="报名时间"
          valueFormat="YYYY/MM/DD"
          key={form.key('apply_time')}
          {...form.getInputProps('apply_time')}
        />
        <DatePickerInput
          locale="zh-cn"
          type="range"
          label="活动时间"
          valueFormat="YYYY/MM/DD"
          key={form.key('activity_time')}
          {...form.getInputProps('activity_time')}
        />
        <FileInput
          label="图片"
          key={form.key('thumb')}
          onChange={async (file) => {
            if (!file) return;
            const res = await uploadFile({ file });
            form.setFieldValue('thumb', [{ file: res.data.url }] as any);
          }}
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
