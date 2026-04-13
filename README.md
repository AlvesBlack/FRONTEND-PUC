# Minha API front 🧵 Compra Coletiva de Linhas

Este é o front-end do sistema para gerenciamento de compras coletivas de linhas para artesanato. O projeto foi pensado para substituir tabelas de excel,
que necessitavam ser criadas manualmente a cada novo integrante da compra coletiva.
Essa é a segunda versão

- Essa versão ainda permanece a cargo de uma única pessoa o cadastro de todos os participantes e as suas escolhas, porém com melhoias de usabilidade.

## Funcionalidades

**Compradores**

✅ CRUD compradores

✅ Busca automática de endereço por CEP (ViaCEP)

**Linhas**

✅ CRUD linhas

✅ Cadastro por comprador selecionado

✅ Listagem em cards

✅ Edição individual

# Melhorias futuras

- Incluir página de cadastro de usuário, para que cada participante seja responsavel por suas escolhas, aliviando o trabalho
  dos organizadores.
- Ranking de cores mais escolhidas.
- Incluir controle e vizualização de lotes.
- Cálculo total do pedido.
  ...

## 🚀 Demonstração

![Inicialmente cadastre um comprador.](public/demo1.png)
![Ao preencher o CEP será realizada uma chamada a API viaCEP que preenchera os campos básicos automaticamneto.](public/demo2.png)

## Informações sobre a API ViaCEP API

**URL**
https://viacep.com.br/
**Licença**
Gratuita
**Cadastro**
Não necessário
Limites de 5 requisições por segundo
**Site**
https://viacep.com.br/

Como funciona a integração:

- Usuário digita o CEP no campo correspondente
- Sistema faz uma requisição GET para:

https://viacep.com.br/ws/{CEP}/json/

- Os campos de endereço são preenchidos automaticamente:

Logradouro → Endereço
Bairro → Bairro
Localidade → Cidade
UF → Estado

![Em seguida será possível selecionalo na aba 'compradores cadastrados.'](public/demo3.png)
![Preencha o código ou a cor.](public/demo4.png)
![Selecione a espessura.](public/demo5.png)
![INforme a quantidade e o valor e então adicione a linha ao comprador.](public/demo6.png)
![Abaixo as cores cadastradas seram listadas em cards.](public/demo7.png)

## Fluxograma

![fluxograma.](public/fluxograma.png)

## 📋 Sobre

Sistema web para organizar compras coletivas de linhas, permitindo:

- Cadastro de compradores
- Controle de pedidos por cor e espessura
- Cálculo automático de valores
- Interface responsiva em andamento...

## 🛠️ Stack Tecnológica

### Frontend

- **React** (v18.3.1)
- **TypeScript** - Tipagem estática
- **Vite** - Build tool
- **TailwindCSS** - Estilização
- **shadcn/ui** - Componentes
- **React Router** - Navegação
- **Sonner** - Toasts/notificações
- **Lucide React** - Ícones

## 📋 Pré-requisitos

- Node.js 18 ou superior
- npm ou yarn
- API Backend rodando (ver README da API)

## 1. Instale as dependências

npm install

# 2. Configure as variáveis de ambiente

cp .env.example .env

**Edite o arquivo .env:**

env
**API Configuration**
VITE_API_URL=http://localhost:3000/api

**Server**
VITE_PORT=5173

# 4. Inicie o servidor de desenvolvimento

npm run dev

O frontend estará rodando em http://localhost:5173

Certifique-se que a API backend está rodando em http://localhost:3000 antes de iniciar o frontend.

🚀 Execução Docker

# Build criar imagem

docker build -t frontend-compra-coletiva .

# Rodar o frontend

docker run -d --name frontend-compra-coletiva -p 5173:5173 -e VITE_API_URL=http://localhost:3000/api frontend-compra-coletiva

# Acessar a aplicação

Frontend: http://localhost:5173

API: http://localhost:3000

Swagger: http://localhost:3000/api-docs

# Parar o frontend

docker stop frontend-compra-coletiva
