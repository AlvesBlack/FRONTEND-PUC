import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { toast, Toaster } from "sonner";
import { Pencil, Trash2, X, Check, Loader2, MapPin, Mail, Home, Building, MapPinned } from "lucide-react";
import { useCompradores } from "../hooks/useCompradores";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface CompradorCompleto {
  id: number;
  nome: string;
  cep: string;
  address: string;
  num: string;
  comp: string | null;
  nbr: string;
  city: string;
  state: string;
}

interface EnderecoViaCEP {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

export function CadastrarComprador() {
  const navigate = useNavigate();
  const { compradores, loading, criarComprador, atualizarComprador, excluirComprador } = useCompradores();
  
  // Form state
  const [nome, setNome] = useState("");
  const [cep, setCep] = useState("");
  const [address, setAddress] = useState("");
  const [num, setNum] = useState("");
  const [comp, setComp] = useState("");
  const [nbr, setNbr] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  
  // UI state
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [editandoData, setEditandoData] = useState<CompradorCompleto | null>(null);
  const [deletandoId, setDeletandoId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [buscandoCep, setBuscandoCep] = useState(false);

  // Buscar endereço pelo CEP
  const buscarEnderecoPorCep = async (cepValue: string) => {
    const cepLimpo = cepValue.replace(/\D/g, "");
    
    if (cepLimpo.length !== 8) {
      return;
    }

    setBuscandoCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data: EnderecoViaCEP = await response.json();
      
      if (data.erro) {
        toast.error("CEP não encontrado");
        return;
      }
      
      setAddress(data.logradouro || "");
      setComp(data.complemento || "");
      setNbr(data.bairro || "");
      setCity(data.localidade || "");
      setState(data.uf || "");
      
      toast.success("Endereço preenchido automaticamente");
    } catch (error) {
      console.error("Erro ao buscar CEP:", error);
      toast.error("Erro ao buscar CEP. Tente novamente.");
    } finally {
      setBuscandoCep(false);
    }
  };

  // Auto-busca quando CEP é digitado (após 3 dígitos ou com delay)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (cep && cep.replace(/\D/g, "").length === 8) {
        buscarEnderecoPorCep(cep);
      }
    }, 500);
    
    return () => clearTimeout(timeoutId);
  }, [cep]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!nome.trim()) {
      toast.error("Por favor, insira o nome do comprador");
      return;
    }
    
    if (!cep.trim() || cep.replace(/\D/g, "").length !== 8) {
      toast.error("Por favor, insira um CEP válido");
      return;
    }
    
    if (!address.trim()) {
      toast.error("Endereço não encontrado. Verifique o CEP ou preencha manualmente");
      return;
    }

    setSubmitting(true);
    try {
      await criarComprador({
        nome: nome.trim(),
        cep: cep.trim(),
        address: address.trim(),
        num: num.trim(),
        comp: comp.trim() || undefined,
        nbr: nbr.trim(),
        city: city.trim(),
        state: state.trim(),
      });
      
      // Reset form
      setNome("");
      setCep("");
      setAddress("");
      setNum("");
      setComp("");
      setNbr("");
      setCity("");
      setState("");
    } finally {
      setSubmitting(false);
    }
  };

  const iniciarEdicao = (comprador: CompradorCompleto) => {
    setEditandoId(comprador.id);
    setEditandoData({
      id: comprador.id,
      nome: comprador.nome,
      cep: comprador.cep,
      address: comprador.address,
      num: comprador.num,
      comp: comprador.comp,
      nbr: comprador.nbr,
      city: comprador.city,
      state: comprador.state,
    });
  };

  const salvarEdicao = async () => {
    if (!editandoId || !editandoData) return;
    if (!editandoData.nome.trim()) {
      toast.error("Por favor, insira o nome do comprador");
      return;
    }
    
    setSubmitting(true);
    try {
      await atualizarComprador(editandoId, {
        nome: editandoData.nome.trim(),
        cep: editandoData.cep,
        address: editandoData.address,
        num: editandoData.num,
        comp: editandoData.comp || undefined,
        nbr: editandoData.nbr,
        city: editandoData.city,
        state: editandoData.state,
      });
      setEditandoId(null);
      setEditandoData(null);
    } finally {
      setSubmitting(false);
    }
  };

  const atualizarCampoEdicao = (campo: keyof CompradorCompleto, valor: string) => {
    if (editandoData) {
      setEditandoData({ ...editandoData, [campo]: valor });
      
      // Se o CEP foi alterado, buscar endereço automaticamente
      if (campo === 'cep' && valor.replace(/\D/g, "").length === 8) {
        buscarEnderecoEdicao(valor);
      }
    }
  };

  const buscarEnderecoEdicao = async (cepValue: string) => {
    const cepLimpo = cepValue.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;
    
    setBuscandoCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data: EnderecoViaCEP = await response.json();
      
      if (!data.erro && editandoData) {
        setEditandoData({
          ...editandoData,
          address: data.logradouro || "",
          comp: data.complemento || "",
          nbr: data.bairro || "",
          city: data.localidade || "",
          state: data.uf || "",
        });
        toast.success("Endereço atualizado automaticamente");
      }
    } catch (error) {
      console.error("Erro ao buscar CEP:", error);
    } finally {
      setBuscandoCep(false);
    }
  };

  const confirmarExclusao = (id: number) => {
    setDeletandoId(id);
  };

  const excluirConfirmado = async () => {
    if (!deletandoId) return;
    
    setSubmitting(true);
    try {
      await excluirComprador(deletandoId);
      setDeletandoId(null);
    } finally {
      setSubmitting(false);
    }
  };

  const formatarCep = (valor: string) => {
    const cepLimpo = valor.replace(/\D/g, "");
    if (cepLimpo.length <= 5) return cepLimpo;
    return `${cepLimpo.slice(0, 5)}-${cepLimpo.slice(5, 8)}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="max-w-6xl mx-auto p-8">
        {/* Formulário de Cadastro */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Cadastrar Novo Comprador
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome */}
              <div className="space-y-2">
                <Label htmlFor="nome" className="flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Nome do Comprador *
                </Label>
                <Input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite o nome completo"
                  disabled={submitting}
                  required
                />
              </div>

              {/* CEP e Busca */}
              <div className="space-y-2">
                <Label htmlFor="cep" className="flex items-center gap-2">
                  <MapPinned className="w-4 h-4" />
                  CEP *
                </Label>
                <div className="relative">
                  <Input
                    id="cep"
                    type="text"
                    value={cep}
                    onChange={(e) => setCep(formatarCep(e.target.value))}
                    placeholder="00000-000"
                    maxLength={9}
                    disabled={submitting || buscandoCep}
                    className={buscandoCep ? "pr-10" : ""}
                    required
                  />
                  {buscandoCep && (
                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-muted-foreground" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Digite o CEP para preenchimento automático do endereço
                </p>
              </div>

              {/* Endereço */}
              <div className="space-y-2">
                <Label htmlFor="address">Endereço *</Label>
                <Input
                  id="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rua, Av, etc"
                  disabled={submitting}
                  required
                />
              </div>

              {/* Número e Complemento */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="num">Número *</Label>
                  <Input
                    id="num"
                    type="text"
                    value={num}
                    onChange={(e) => setNum(e.target.value)}
                    placeholder="123"
                    disabled={submitting}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="comp">Complemento</Label>
                  <Input
                    id="comp"
                    type="text"
                    value={comp}
                    onChange={(e) => setComp(e.target.value)}
                    placeholder="Apto, Bloco, etc"
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Bairro */}
              <div className="space-y-2">
                <Label htmlFor="nbr">Bairro *</Label>
                <Input
                  id="nbr"
                  type="text"
                  value={nbr}
                  onChange={(e) => setNbr(e.target.value)}
                  placeholder="Centro"
                  disabled={submitting}
                  required
                />
              </div>

              {/* Cidade e Estado */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="city">Cidade *</Label>
                  <Input
                    id="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="São Paulo"
                    disabled={submitting}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">Estado *</Label>
                  <Input
                    id="state"
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value.toUpperCase())}
                    placeholder="SP"
                    maxLength={2}
                    disabled={submitting}
                    required
                  />
                </div>
              </div>

              {/* Botões */}
              <div className="flex gap-4 pt-4">
                <Button type="submit" disabled={submitting}>
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Cadastrar"}
                </Button>
                <Button type="button" variant="outline" onClick={() => navigate("/")}>
                  Voltar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Lista de Compradores Cadastrados */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Compradores Cadastrados</CardTitle>
          </CardHeader>
          <CardContent>
            {compradores.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Nenhum comprador cadastrado
              </p>
            ) : (
              <div className="space-y-4">
                {compradores.map((comprador) => (
                  <div
                    key={comprador.id}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    {editandoId === comprador.id && editandoData ? (
                      // Modo edição
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Nome *</Label>
                          <Input
                            type="text"
                            value={editandoData.nome}
                            onChange={(e) => atualizarCampoEdicao("nome", e.target.value)}
                            disabled={submitting}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label>CEP *</Label>
                          <div className="relative">
                            <Input
                              type="text"
                              value={editandoData.cep}
                              onChange={(e) => atualizarCampoEdicao("cep", formatarCep(e.target.value))}
                              maxLength={9}
                              disabled={submitting || buscandoCep}
                            />
                            {buscandoCep && (
                              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin" />
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Endereço *</Label>
                          <Input
                            type="text"
                            value={editandoData.address}
                            onChange={(e) => atualizarCampoEdicao("address", e.target.value)}
                            disabled={submitting}
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Número *</Label>
                            <Input
                              type="text"
                              value={editandoData.num}
                              onChange={(e) => atualizarCampoEdicao("num", e.target.value)}
                              disabled={submitting}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Complemento</Label>
                            <Input
                              type="text"
                              value={editandoData.comp || ""}
                              onChange={(e) => atualizarCampoEdicao("comp", e.target.value)}
                              disabled={submitting}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Bairro *</Label>
                          <Input
                            type="text"
                            value={editandoData.nbr}
                            onChange={(e) => atualizarCampoEdicao("nbr", e.target.value)}
                            disabled={submitting}
                          />
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div className="col-span-2 space-y-2">
                            <Label>Cidade *</Label>
                            <Input
                              type="text"
                              value={editandoData.city}
                              onChange={(e) => atualizarCampoEdicao("city", e.target.value)}
                              disabled={submitting}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Estado *</Label>
                            <Input
                              type="text"
                              value={editandoData.state}
                              onChange={(e) => atualizarCampoEdicao("state", e.target.value.toUpperCase())}
                              maxLength={2}
                              disabled={submitting}
                            />
                          </div>
                        </div>
                        
                        <div className="flex gap-2 pt-4">
                          <Button onClick={salvarEdicao} disabled={submitting}>
                            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Salvar"}
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => {
                              setEditandoId(null);
                              setEditandoData(null);
                            }}
                            disabled={submitting}
                          >
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    ) : (
                      // Modo visualização
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-lg font-semibold">{comprador.nome}</h3>
                          <div className="flex gap-2">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => iniciarEdicao(comprador as CompradorCompleto)}
                              disabled={submitting}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="text-destructive hover:text-destructive"
                              onClick={() => confirmarExclusao(comprador.id)}
                              disabled={submitting}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPinned className="w-3 h-3 text-muted-foreground" />
                            <span className="text-muted-foreground">CEP:</span>
                            <span>{comprador.cep}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 text-muted-foreground" />
                            <span className="text-muted-foreground">Endereço:</span>
                            <span>{comprador.address}, {comprador.num}</span>
                            {comprador.comp && <span>- {comprador.comp}</span>}
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="w-3 h-3 text-muted-foreground" />
                            <span className="text-muted-foreground">Bairro:</span>
                            <span>{comprador.nbr}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3 text-muted-foreground" />
                            <span className="text-muted-foreground">Cidade/UF:</span>
                            <span>{comprador.city}/{comprador.state}</span>
                          </div>
                        </div>
                        
                        {comprador.total_linhas !== undefined && (
                          <div className="mt-3 pt-3 border-t text-sm">
                            <span className="text-muted-foreground">Total de linhas:</span>
                            <span className="ml-2 font-medium">{comprador.total_linhas}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Dialog de confirmação de exclusão */}
      <Dialog open={!!deletandoId} onOpenChange={() => setDeletandoId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir este comprador?
              Todas as linhas associadas também serão removidas.
              Esta ação não pode ser desfeita.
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