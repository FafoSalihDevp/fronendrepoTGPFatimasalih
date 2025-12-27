
// export interface ProjectData {
//   id: number;
//   name: string;
//   users: {
//     id: number;
//     username: string;
//   }[];
//   created_at?: string;
//   updated_at?: string;
// }

export interface ProjectUser {
  id: number;
  username: string;
}

export interface ProjectData {
  id: number;
  name: string;
  users: ProjectUser[];
  created_at?: string;
  updated_at?: string;
}
