export interface Comprador {
  id: number;
  nome: string;
  cep: string;
  address: string;
  num: string;
  comp: string | null;
  nbr: string;
  city: string;
  state: string;
  created_at?: string;
  updated_at?: string;
  total_linhas?: number;
  linhas?: Linha[];
}

export interface Linha {
  id: number;
  comprador_id: number;
  comprador?: string;
  cor: string;
  espessura: string;
  quantidade: number;
  valor: number;
  created_at?: string;
  updated_at?: string;
}

export interface CreateCompradorDTO {
  nome: string;
  cep: string;
  address: string;
  num: string;
  comp?: string;
  nbr: string;
  city: string;
  state: string;
}

export interface UpdateCompradorDTO extends Partial<CreateCompradorDTO> {}

export interface CreateLinhaDTO {
  comprador_id: number;
  cor: string;
  espessura: string;
  quantidade: number;
  valor: number;
}

export interface UpdateLinhaDTO extends Partial<CreateLinhaDTO> {}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export interface ErrorResponse {
  message: string;
}