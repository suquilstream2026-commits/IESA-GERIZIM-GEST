export enum Dept {
  DCIESA = "DCIESA",
  JIESA = "JIESA",
  DEBOS = "DEBOS",
  SHIESA = "SHIESA",
  SOSIESA = "SOSIESA",
  EVANGELIZACAO = "Evangelização",
  OUVINTE = "Ouvinte"
}

export enum Subgroup {
  PEQUENOS = "Pequenos (0-7)",
  CRESCIDOS = "Crescidos (8-11)",
  ADOLESCENTES = "Adolescentes (12-17)",
  NONE = "Nenhum"
}

export enum Area {
  CENTRO = "Centro",
  ALVIARIO = "Alviário",
  KALONGOMBE = "Kalongombe",
  RUA_11 = "Rua 11",
  SICAR = "Sicar",
  BEREIA = "Bereia"
}

export interface Member {
  id: string;
  fullName: string;
  fatherName?: string;
  motherName?: string;
  photo?: string;
  gender: "M" | "F";
  birthDate: string;
  maritalStatus: string;
  contact: string;
  address: string;
  dept: Dept;
  subgroup: Subgroup;
  area: Area;
  entryDate: string;
  baptismDate?: string;
  talents: string[];
  responsibleLeader?: string;
  status: "Ativo" | "Visitante" | "Ouvinte" | "Afastado";
  familyId?: string;
}

export type TransactionType = "Dízimo" | "Donativo Voluntário" | "Oferta da Construção" | "Outro";

export interface Transaction {
  id: string;
  memberId?: string;
  memberName?: string;
  amount: number;
  date: string;
  type: TransactionType;
  description?: string;
}

export interface HistoryEntry {
  id: string;
  memberId: string;
  date: string;
  type: "TRANSFER" | "SUBGROUP_CHANGE" | "STATUS_CHANGE";
  description: string;
}

export interface Commission {
  dept: Dept;
  responsible: string;
  viceResponsible: string;
  members: { memberId: string; role: string }[];
}

export interface Meeting {
  id: string;
  dept: Dept;
  date: string;
  title: string;
  decisions: string;
  attendees: string[];
}

export interface Stats {
  total: number;
  byDept: Record<string, number>;
  byArea: Record<string, number>;
  byAgeGroup: {
    crianças: number;
    jovens: number;
    adultos: number;
  };
  transfers: number;
}
