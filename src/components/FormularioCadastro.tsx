import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface FormularioCadastroProps {
  compradorAtual: { id: number; nome: string } | undefined;
  onSubmit: (cor: string, espessura: string, quantidade: string, valor: string) => Promise<void>;
  loading?: boolean;
}

export function FormularioCadastro({ compradorAtual, onSubmit, loading }: FormularioCadastroProps) {
  const [cor, setCor] = useState("");
  const [espessura, setEspessura] = useState("1mm");
  const [quantidade, setQuantidade] = useState("");
  const [valor, setValor] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cor || !espessura || !quantidade || !valor) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(cor, espessura, quantidade, valor);
      setCor("");
      setEspessura("1mm");
      setQuantidade("");
      setValor("");
    } finally {
      setSubmitting(false);
    }
  };

  const disabled = !compradorAtual || submitting || loading;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {compradorAtual ? `Cadastro de Linhas - ${compradorAtual.nome}` : "Selecione um comprador"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[150px]">
            <Label htmlFor="cor" className="sr-only">Cor/Código</Label>
            <Input
              id="cor"
              type="text"
              value={cor}
              onChange={(e) => setCor(e.target.value)}
              disabled={disabled}
              placeholder="Cor/Código:"
            />
          </div>

          <div className="w-32">
            <Label htmlFor="espessura" className="sr-only">Espessura</Label>
            <Select value={espessura} onValueChange={setEspessura} disabled={disabled}>
              <SelectTrigger id="espessura">
                <SelectValue placeholder="Espessura" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1mm">1mm</SelectItem>
                <SelectItem value="0,75mm">0,75mm</SelectItem>
                <SelectItem value="0,5mm">0,5mm</SelectItem>
                <SelectItem value="0,35mm">0,35mm</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-32">
            <Label htmlFor="quantidade" className="sr-only">Quantidade</Label>
            <Input
              id="quantidade"
              type="number"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              disabled={disabled}
              placeholder="Qtd:"
            />
          </div>

          <div className="w-32">
            <Label htmlFor="valor" className="sr-only">Valor</Label>
            <Input
              id="valor"
              type="number"
              step="0.01"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              disabled={disabled}
              placeholder="Valor:"
            />
          </div>

          <Button type="submit" disabled={disabled}>
            Adicionar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}