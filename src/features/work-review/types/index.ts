// 单个作品记录
export interface Work {
  id: number;
  user_id: number;
  openid: string;
  paths: {
    url: string;
    mime: string;
  }[];
  description: string;
  verify_status: number;
  is_payed: number;
  user: {
    user_id: number;
    openid: string;
    telephone: string;
    username: string;
    is_payed: number;
  };
}
