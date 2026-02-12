
export enum MemberRole {
  PASTOR = 'Pastor',
  DIACONO = 'Diácono',
  DIRIGENTE = 'Dirigente',
  CORISTA = 'Corista',
  MEMBRO = 'Membro',
  APOIO = 'Membros do Apoio',
  COMITE_7 = 'Comité de 7',
  COMITE_12 = 'Comité de 12',
  PROTOCOLO = 'Membro do Protocolo',
  ORGANIZACAO = 'Comité da Organização',
  IMPRENSA = 'Membros da Imprensa',
  COMITE_COROS = 'Membros do Comité dos Coros',
  CRIANCAS = 'Departamento das Crianças'
}

export enum ChoirGroup {
  NONE = 'Nenhum',
  GROUP_A = 'Grupo Coral A',
  GROUP_B = 'Grupo Coral B',
  GROUP_C = 'Grupo Coral C',
  GROUP_D = 'Grupo Coral D',
  GROUP_E = 'Grupo Coral E'
}

export interface User {
  id: string;
  username: string;
  role: MemberRole;
  password: string;
  choirGroup?: ChoirGroup;
}

export interface Member {
  id: string;
  name: string;
  role: MemberRole;
  choirGroup?: ChoirGroup;
  phone: string;
  joinDate: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface WeeklyReport {
  id: string;
  date: string;
  offerings: number;
  tithes: number;
  specialDonations: number;
  total: number;
  notes: string;
}
