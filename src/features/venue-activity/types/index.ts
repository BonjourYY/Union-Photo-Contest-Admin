// 场馆活动实体
export interface VenueActivity {
  id: number
  activity_type: number
  from: string
  title: string
  link: string
  address: string
  participant: string
  content: string
  desc: string
  thumb: Thumb[]
  contacts: string
  telephone: string
  apply_start_time: string
  apply_end_time: string
  activity_start_time: string
  activity_end_time: string
  apply_time: string[]
  activity_time: string[]
  activity_attribute: string
  applicant_type: any[]
  age_group: any[]
  applicant_type_ids: any[]
  age_group_ids: any[]
  juvenile_max_count: number
  volunteer_max_count: number
  juvenile_count: number
  volunteer_count: number
  juvenile_is_full: boolean
  volunteer_is_full: boolean
  isProgress: number
  isStart: number
  is_progress: number
  is_start: number
  state: boolean
  created_at: string
  updated_at: string
  institution_id: number
  institution: any
}

export interface Thumb {
  name: string
  percentage: number
  status: string
  url: string
  type: string
  fallPath: string
  batchId: string
  file: any[]
}

// 新增类型
export type CreateVenueActivityInput = Pick<VenueActivity, 'title' | 'from' | 'link' | 'apply_time' | 'activity_time' | 'thumb'>

// 修改类型
export type UpdateVenueActivityInput = Partial<CreateVenueActivityInput> & { id: number }
