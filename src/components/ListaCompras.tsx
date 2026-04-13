import { useState } from "react";
import { Pencil, Trash2, X, Check, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface Linha {
  id: number;
  comprador_id: number;
  comprador?: string;
  cor: string;
  espessura: string;
  quantidade: number;
  valor: number;
  created_at?: string;
}

interface ListaComprasProps {
  compras: Linha[];
  onEdit: (id: number, cor: string, espessura: string, quantidade: string, valor: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  loading?: boolean;
}

export function ListaCompras({ compras, onEdit, onDelete, loading }: ListaComprasProps) {
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [deletandoId, setDeletandoId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [corEdicao, setCorEdicao] = useState("");
  const [espessuraEdicao, setEspessuraEdicao] = useState("1mm");
  const [quantidadeEdicao, setQuantidadeEdicao] = useState("");
  const [valorEdicao, setValorEdicao] = useState("");

  const iniciarEdicao = (compra: Linha) => {
    setEditandoId(compra.id);
    setCorEdicao(compra.cor);
    setEspessuraEdicao(compra.espessura);
    setQuantidadeEdicao(compra.quantidade.toString());
    setValorEdicao(compra.valor.toString());
  };

  const salvarEdicao = async (id: number) => {
    if (!corEdicao || !espessuraEdicao || !quantidadeEdicao || !valorEdicao) return;
    
    setSubmitting(true);
    try {
      await onEdit(id, corEdicao, espessuraEdicao, quantidadeEdicao, valorEdicao);
      setEditandoId(null);
    } finally {
      setSubmitting(false);
    }
  };

  const confirmarExclusao = (id: number) => {
    setDeletandoId(id);
  };

  const excluirConfirmado = async () => {
    if (!deletandoId) return;
    
    setSubmitting(true);
    try {
      await onDelete(deletandoId);
      setDeletandoId(null);
    } finally {
      setSubmitting(false);
    }
  };

  const formatarData = (dataISO?: string) => {
    if (!dataISO) return "";
    const data = new Date(dataISO);
    return data.toLocaleDateString("pt-BR");
  };

  const calcularTotal = () => {
    return compras.reduce((acc, compra) => acc + compra.valor, 0).toFixed(2);
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Linhas Cadastradas</CardTitle>
          {compras.length > 0 && (
            <div className="text-lg">
              Total: <span className="text-green-600 font-semibold">R$ {calcularTotal()}</span>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {compras.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              Nenhuma linha cadastrada para este comprador
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {compras.map((compra) => (
                <div
                  key={compra.id}
                  className="border rounded-lg p-5 hover:shadow-lg transition-shadow"
                >
                  {editandoId === compra.id ? (
                    <div className="space-y-3">
                      <Input
                        type="text"
                        value={corEdicao}
                        onChange={(e) => setCorEdicao(e.target.value)}
                        placeholder="Cor/Código:"
                        disabled={submitting}
                      />
                      <Select value={espessuraEdicao} onValueChange={setEspessuraEdicao} disabled={submitting}>
                        <SelectTrigger>
                          <SelectValue placeholder="Espessura" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1mm">1mm</SelectItem>
                          <SelectItem value="0,75mm">0,75mm</SelectItem>
                          <SelectItem value="0,5mm">0,5mm</SelectItem>
                          <SelectItem value="0,35mm">0,35mm</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        type="number"
                        value={quantidadeEdicao}
                        onChange={(e) => setQuantidadeEdicao(e.target.value)}
                        placeholder="Quantidade:"
                        disabled={submitting}
                      />
                      <Input
                        type="number"
                        step="0.01"
                        value={valorEdicao}
                        onChange={(e) => setValorEdicao(e.target.value)}
                        placeholder="Valor:"
                        disabled={submitting}
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => salvarEdicao(compra.id)}
                          disabled={submitting}
                          className="flex-1"
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditandoId(null)}
                          disabled={submitting}
                          className="flex-1"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="space-y-3 mb-4">
                        <div>
                          <div className="text-xs text-muted-foreground">Cor/Código</div>
                          <div className="font-medium">{compra.cor}</div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="text-xs text-muted-foreground">Espessura</div>
                            <div>{compra.espessura}</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground">Quantidade</div>
                            <div>{compra.quantidade}</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground">Valor</div>
                          <div className="font-semibold text-green-600">
                            R$ {compra.valor.toFixed(2)}
                          </div>
                        </div>
                        {compra.created_at && (
                          <div>
                            <div className="text-xs text-muted-foreground">Data</div>
                            <div className="text-sm">{formatarData(compra.created_at)}</div>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 pt-3 border-t">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => iniciarEdicao(compra)}
                          disabled={submitting}
                          className="flex-1"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="flex-1 text-destructive hover:text-destructive"
                          onClick={() => confirmarExclusao(compra.id)}
                          disabled={submitting}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de confirmação de exclusão */}
      <Dialog open={!!deletandoId} onOpenChange={() => setDeletandoId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir esta linha?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletandoId(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={excluirConfirmado} disabled={submitting}>
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Excluir"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}