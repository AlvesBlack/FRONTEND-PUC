import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { Toaster } from "sonner";
import { useCompradores } from "../hooks/useCompradores";
import { useLinhas } from "../hooks/useLinhas";
import { FormularioCadastro } from "./FormularioCadastro";
import { ListaCompras } from "./ListaCompras";
import { Input } from "./ui/input";

export function Inicio() {
  const { compradores, loading: loadingCompradores } = useCompradores();
  const [compradorSelecionado, setCompradorSelecionado] = useState<number | null>(null);
  const [pesquisa, setPesquisa] = useState("");
  
  const { linhas, criarLinha, atualizarLinha, excluirLinha, loading: loadingLinhas } = useLinhas(
    compradorSelecionado || undefined
  );

  const compradoresFiltrados = compradores.filter((comprador) =>
    comprador.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  const compradorAtual = compradores.find((c) => c.id === compradorSelecionado);

  const adicionarCompra = async (cor: string, espessura: string, quantidade: string, valor: string) => {
    if (!compradorSelecionado) return;
    
    await criarLinha({
      comprador_id: compradorSelecionado,
      cor,
      espessura,
      quantidade: parseInt(quantidade),
      valor: parseFloat(valor),
    });
  };

  const editarCompra = async (id: number, cor: string, espessura: string, quantidade: string, valor: string) => {
    await atualizarLinha(id, {
      cor,
      espessura,
      quantidade: parseInt(quantidade),
      valor: parseFloat(valor),
    });
  };

  const excluirCompra = async (id: number) => {
    await excluirLinha(id);
  };

  if (loadingCompradores) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="flex gap-0 min-h-[calc(100vh-8rem)]">
        <aside className="w-80 bg-card border-r p-6">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Pesquisar comprador"
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-2">
            <h3 className="text-sm text-muted-foreground mb-3">Compradores Cadastrados</h3>
            {compradoresFiltrados.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Nenhum comprador encontrado
              </p>
            ) : (
              compradoresFiltrados.map((comprador) => (
                <button
                  key={comprador.id}
                  onClick={() => setCompradorSelecionado(comprador.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    compradorSelecionado === comprador.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  }`}
                >
                  {comprador.nome}
                </button>
              ))
            )}
          </div>
        </aside>

        <div className="flex-1 p-6 space-y-6 bg-muted/30">
          <FormularioCadastro
            compradorAtual={compradorAtual}
            onSubmit={adicionarCompra}
            loading={loadingLinhas}
          />

          <ListaCompras
            compras={linhas}
            onEdit={editarCompra}
            onDelete={excluirCompra}
            loading={loadingLinhas}
          />
        </div>
      </div>
    </>
  );
}

