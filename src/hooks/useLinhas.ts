import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { linhaService } from '../services/linhaService';
import type { Linha, CreateLinhaDTO, UpdateLinhaDTO } from '../types';

export function useLinhas(compradorId?: number) {
  const [linhas, setLinhas] = useState<Linha[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const carregarLinhas = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const todasLinhas = await linhaService.getAll();
      const linhasFiltradas = compradorId
        ? todasLinhas.filter(l => l.comprador_id === compradorId)
        : todasLinhas;
      setLinhas(linhasFiltradas);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao carregar linhas';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [compradorId]);

  const criarLinha = useCallback(async (data: CreateLinhaDTO) => {
    try {
      const novaLinha = await linhaService.create(data);
      setLinhas(prev => [...prev, novaLinha]);
      toast.success('Linha cadastrada com sucesso!');
      return novaLinha;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao cadastrar linha';
      toast.error(message);
      throw err;
    }
  }, []);

  const atualizarLinha = useCallback(async (id: number, data: UpdateLinhaDTO) => {
    try {
      const linhaAtualizada = await linhaService.update(id, data);
      setLinhas(prev =>
        prev.map(l => (l.id === id ? linhaAtualizada : l))
      );
      toast.success('Linha atualizada com sucesso!');
      return linhaAtualizada;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar linha';
      toast.error(message);
      throw err;
    }
  }, []);

  const excluirLinha = useCallback(async (id: number) => {
    try {
      await linhaService.delete(id);
      setLinhas(prev => prev.filter(l => l.id !== id));
      toast.success('Linha excluída com sucesso!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao excluir linha';
      toast.error(message);
      throw err;
    }
  }, []);

  useEffect(() => {
    carregarLinhas();
  }, [carregarLinhas]);

  return {
    linhas,
    loading,
    error,
    carregarLinhas,
    criarLinha,
    atualizarLinha,
    excluirLinha,
  };
}