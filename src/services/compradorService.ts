import { api } from './api';
import type { Comprador, CreateCompradorDTO, UpdateCompradorDTO } from '../types';

export const compradorService = {
  // Criar comprador
  create: async (data: CreateCompradorDTO): Promise<Comprador> => {
    const response = await api.post<{ data: Comprador }>('/compradores', data);
    return response.data;
  },

  // Listar todos compradores
  getAll: async (): Promise<Comprador[]> => {
    const response = await api.get<{ data: Comprador[] }>('/compradores');
    return response.data;
  },

  // Buscar comprador por ID
  getById: async (id: number): Promise<Comprador> => {
    const response = await api.get<{ data: Comprador }>(`/compradores/${id}`);
    return response.data;
  },

  // Atualizar comprador
  update: async (id: number, data: UpdateCompradorDTO): Promise<Comprador> => {
    const response = await api.put<{ data: Comprador }>(`/compradores/${id}`, data);
    return response.data;
  },

  // Deletar comprador
  delete: async (id: number): Promise<void> => {
    await api.delete(`/compradores/${id}`);
  },
};