import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { compradorService } from '../services/compradorService';
import type { Comprador, CreateCompradorDTO, UpdateCompradorDTO } from '../types';

export function useCompradores() {
  const [compradores, setCompradores] = useState<Comprador[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const carregarCompradores = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await compradorService.getAll();
      setCompradores(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao carregar compradores';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const criarComprador = useCallback(async (data: CreateCompradorDTO) => {
    try {
      const novoComprador = await compradorService.create(data);
      setCompradores(prev => [...prev, novoComprador]);
      toast.success('Comprador cadastrado com sucesso!');
      return novoComprador;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao cadastrar comprador';
      toast.error(message);
      throw err;
    }
  }, []);

  const atualizarComprador = useCallback(async (id: number, data: UpdateCompradorDTO) => {
    try {
      const compradorAtualizado = await compradorService.update(id, data);
      setCompradores(prev =>
        prev.map(c => (c.id === id ? compradorAtualizado : c))
      );
      toast.success('Comprador atualizado com sucesso!');
      return compradorAtualizado;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar comprador';
      toast.error(message);
      throw err;
    }
  }, []);

  const excluirComprador = useCallback(async (id: number) => {
    try {
      await compradorService.delete(id);
      setCompradores(prev => prev.filter(c => c.id !== id));
      toast.success('Comprador excluído com sucesso!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao excluir comprador';
      toast.error(message);
      throw err;
    }
  }, []);

  useEffect(() => {
    carregarCompradores();
  }, [carregarCompradores]);

  return {
    compradores,
    loading,
    error,
    carregarCompradores,
    criarComprador,
    atualizarComprador,
    excluirComprador,
  };
}