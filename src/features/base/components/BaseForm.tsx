import { useEffect } from 'react';
import { useForm } from '@mantine/form';
import { Button, Checkbox, Group, Loader, Select, Stack, Textarea, TextInput } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import type { CreateBaseInput, Base } from '../types';
import { getBaseArea } from '../api/get-base-area';
import { getBaseType } from '../api/get-base-type';

interface Props {
  initialValues: Base | null;
  isSubmitting: boolean;
  onSubmit: (values: CreateBaseInput) => void;
  onCancel: () => void;
}



export function BaseForm({ initialValues, isSubmitting, onSubmit, onCancel }: Props) {

  const { data: areaData, isLoading: areaLoading } = useQuery({
    queryKey: ['base-area'],
    queryFn: getBaseArea,
  });

  const { data: typeData, isLoading: typeLoading } = useQuery({
    queryKey: ['base-type'],
    queryFn: getBaseType,
  });

  const areaOptions = areaData?.data.map(item => ({ value: String(item.id), label: item.name })) ?? [];
  const typeOptions = typeData?.data.map(item => ({ value: String(item.id), label: item.name })) ?? [];

  const form = useForm<CreateBaseInput>({
    initialValues:
    {
      base_name: '',
      contact_person: "",
      telephone: "",
      base_type: [],
      area: 0,
      position: ['', ''],
      visit_form: "",
      is_charge: '',
      opening_date: '',
      opening_time: '',
      intro: '',
      thumb: []
    },
  });

  useEffect(() => {
    if (initialValues) {
      form.reset();
    }
  }, [initialValues]);

  const handleSubmit = (values: CreateBaseInput) => {
    console.log(values)
    onSubmit({
      ...values,
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="基地名称" key={form.key('base_name')} {...form.getInputProps('base_name')} />
        <TextInput label="联系人员" key={form.key('contact_person')} {...form.getInputProps('contact_person')} />
        <TextInput label="联系电话" key={form.key('telephone')} {...form.getInputProps('telephone')} />
        <Checkbox.Group
          label="基地类型"
          key={form.key('base_type')}
          {...form.getInputProps('base_type')}
        >
          <Group mt="xs">
            {typeLoading ? <Loader size="xs" /> : typeOptions.map(opt => (
              <Checkbox key={opt.value} value={opt.value} label={opt.label} />
            ))}
          </Group>
        </Checkbox.Group>
        <Select
          label="所在区域"
          data={areaOptions}
          disabled={areaLoading}
          rightSection={areaLoading ? <Loader size="xs" /> : null}
          key={form.key('area')}
          {...form.getInputProps('area')}
        />
        <TextInput label="基地经度" key={form.key('position.0')} {...form.getInputProps('position.0')} />
        <TextInput label="基地纬度" key={form.key('position.1')} {...form.getInputProps('position.1')} />
        <TextInput label="参观形式" key={form.key('visit_form')} {...form.getInputProps('visit_form')} />
        <TextInput label="是否收费" key={form.key('is_charge')} {...form.getInputProps('is_charge')} />
        <TextInput label="开放日期" key={form.key('opening_date')} {...form.getInputProps('opening_date')} />
        <TextInput label="开放时长" key={form.key('opening_time')} {...form.getInputProps('opening_time')} />

        <Textarea
          label="基地简介"
          key={form.key('intro')}
          {...form.getInputProps('meintrossage')}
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
