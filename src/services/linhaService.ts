import { api } from './api';
import type { Linha, CreateLinhaDTO, UpdateLinhaDTO } from '../types';

export const linhaService = {
  // Criar linha
  create: async (data: CreateLinhaDTO): Promise<Linha> => {
    const response = await api.post<Linha>('/linhas', data);
    return response;
  },

  // Listar todas linhas
  getAll: async (): Promise<Linha[]> => {
    const linhas = await api.get<Linha[]>('/linhas');
    return linhas;
  },

  // Buscar linha por ID
  getById: async (id: number): Promise<Linha> => {
    const linha = await api.get<Linha>(`/linhas/${id}`);
    return linha;
  },

  // Atualizar linha
  update: async (id: number, data: UpdateLinhaDTO): Promise<Linha> => {
    const linha = await api.put<Linha>(`/linhas/${id}`, data);
    return linha;
  },

  // Deletar linha
  delete: async (id: number): Promise<void> => {
    await api.delete(`/linhas/${id}`);
  },
};