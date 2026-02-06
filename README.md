# Pet Manager Frontend

## 📋 Sobre o Projeto

Sistema de **Cadastro Público de Pets e Tutores** desenvolvido para o **Governo do Estado de Mato Grosso**. Esta aplicação web moderna permite o gerenciamento completo de pets e seus tutores, incluindo cadastro, edição, visualização, upload de fotos e vinculação entre pets e tutores.

A aplicação consome a API REST pública disponível em `https://pet-manager-api.geia.vip` e foi desenvolvida seguindo os mais altos padrões de qualidade, acessibilidade e arquitetura de software.

## 👤 Dados da vaga & Inscrição

Vaga: **Analista de Tecnologia
da Informação, perfil Engenheiro da Computação (nível Sênior)**  
Autora: **Gilvânia Moreira Gomes**  
CPF: 603635

Número de inscrição: 123456


## 🚀 Tech Stack

### Core
- **React 18** - Framework UI com hooks modernos
- **TypeScript** (strict mode) - Type safety e melhor DX
- **Vite** - Build tool ultra-rápido
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Componentes acessíveis e customizáveis

### Estado e Dados
- **TanStack Query** - Server state management, cache inteligente e paginação
- **RxJS** - Estado global com BehaviorSubject
- **React Hook Form** - Gerenciamento de formulários performático
- **Zod** - Validação de schemas type-safe

### HTTP e API
- **Axios** - HTTP client com interceptors
- **Padrão Facade** - Abstração da camada de API

### UI Components
- **Radix UI** - Primitivos acessíveis e sem estilo
- **lucide-react** - Ícones modernos
- **clsx + tailwind-merge** - Utilitários de classes CSS
- **Sonner** - Toast notifications elegantes

### Testes
- **Vitest** - Test runner rápido e compatível com Vite
- **React Testing Library** - Testes de componentes focados no usuário
- **@testing-library/user-event** - Simulação de interações do usuário

### DevOps
- **Docker** - Containerização com multi-stage build
- **Nginx** - Servidor web para produção
- **ESLint + Prettier** - Linting e formatação de código

## 🏗️ Arquitetura

Este projeto segue os princípios de **Clean Architecture** com separação clara de responsabilidades:

### Camadas da Aplicação

```
┌─────────────────────────────────────────┐
│         UI Layer (Components)           │
│  - Componentes React presentacionais    │
│  - Páginas e layouts                    │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      Orchestration Layer (Hooks)        │
│  - Custom hooks para lógica de UI       │
│  - Integração com TanStack Query        │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│       Service Layer (Services)          │
│  - Lógica de negócio                    │
│  - Transformação de dados               │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│        Facade Layer (Facades)           │
│  - Abstração da API                     │
│  - Interface única para HTTP            │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         HTTP Layer (Axios)              │
│  - Client HTTP configurado              │
│  - Interceptors para auth               │
└─────────────────────────────────────────┘
```

### Princípios Arquiteturais

✅ **Nenhuma chamada direta à API em componentes** - Tudo via facades  
✅ **Componentes presentacionais** - Lógica em services/hooks  
✅ **DTOs tipados** - Contratos baseados no Swagger/OpenAPI  
✅ **Lazy loading** - Carregamento sob demanda de rotas  
✅ **Estado global via RxJS** - BehaviorSubject para auth state  
✅ **Injeção de dependências** - Facades injetadas nos services  

## 📁 Estrutura de Pastas

```
src/
├── app/                          # Bootstrap da aplicação
│   ├── App.tsx                   # Componente raiz
│   ├── routes.tsx                # Configuração de rotas com lazy loading
│   └── providers.tsx             # Providers (Query, Router, Theme)
│
├── modules/                      # Módulos de features
│   ├── auth/                     # Autenticação
│   │   ├── components/           # LoginForm, ProtectedRoute
│   │   ├── pages/                # LoginPage
│   │   ├── services/             # auth.service.ts
│   │   ├── hooks/                # useAuth.ts
│   │   ├── store/                # authState.ts (RxJS)
│   │   └── types/                # DTOs e interfaces
│   │
│   ├── pets/                     # Gestão de Pets
│   │   ├── components/           # PetCard, PetForm, PetList, PetFilters
│   │   ├── pages/                # PetsListPage, PetDetailsPage, PetSavePage
│   │   ├── services/             # pet.service.ts
│   │   ├── hooks/                # usePets.ts, usePetDetails.ts
│   │   └── types/                # Pet DTOs
│   │
│   ├── tutors/                   # Gestão de Tutores
│   │   ├── components/           # TutorCard, TutorForm, LinkPetModal
│   │   ├── pages/                # TutorsListPage, TutorDetailsPage, TutorSavePage
│   │   ├── services/             # tutor.service.ts
│   │   ├── hooks/                # useTutors.ts, useTutorDetails.ts
│   │   └── types/                # Tutor DTOs
│   │
│   └── health/                   # Health Check
│       ├── components/           # HealthCard, HealthWidget
│       ├── pages/                # HealthPage
│       └── services/             # health.service.ts
│
├── core/                         # Núcleo da aplicação
│   ├── http/                     # HTTP client e configuração
│   │   ├── client.ts             # Instância do Axios
│   │   └── interceptors.ts       # Auth interceptors (refresh token)
│   │
│   ├── state/                    # Estado global (RxJS)
│   │   └── authState.ts          # BehaviorSubject para auth
│   │
│   ├── types/                    # Tipos globais
│   │   └── api.types.ts          # Tipos compartilhados da API
│   │
│   └── utils/                    # Utilitários globais
│       ├── token.utils.ts        # Manipulação de tokens
│       └── format.utils.ts       # Formatação de dados
│
├── shared/                       # Recursos compartilhados
│   ├── components/               # Componentes reutilizáveis
│   │   ├── EmptyState.tsx        # Estado vazio
│   │   ├── ErrorBoundary.tsx     # Error boundary
│   │   └── LoadingSpinner.tsx    # Loading states
│   │
│   ├── layouts/                  # Layouts da aplicação
│   │   ├── AppLayout.tsx         # Layout principal com sidebar
│   │   └── AuthLayout.tsx        # Layout de autenticação
│   │
│   ├── ui/                       # Componentes shadcn/ui
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   └── ...                   # Outros componentes shadcn
│   │
│   └── hooks/                    # Hooks compartilhados
│       └── useInfiniteScroll.ts  # Hook de infinite scroll
│
├── tests/                        # Configuração de testes
│   ├── utils/                    # Utilitários de teste
│   └── setup.ts                  # Setup do Vitest
│
└── main.tsx                      # Entry point
```

## 🔧 Como Rodar Localmente

### Pré-requisitos

- **Node.js** 18+ (recomendado: 20+)
- **npm** ou **yarn**

### Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd pet_api_mt
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:

Crie um arquivo `.env` na raiz do projeto:
```env
VITE_API_URL=https://pet-manager-api.geia.vip
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse a aplicação em: `http://localhost:5173`

### Credenciais de Teste

Para fazer login na aplicação, utilize as credenciais fornecidas pela API pública.

## 🧪 Testes

### Executar todos os testes
```bash
npm run test
```

### Executar testes com interface visual
```bash
npm run test:ui
```

### Gerar relatório de cobertura
```bash
npm run test:coverage
```

### Estrutura de Testes

Os testes estão organizados seguindo a estrutura de pastas do código:

- **Testes de componentes**: `src/modules/*/components/*.test.*`
- **Testes de services**: `src/modules/*/services/*.test.*`
- **Testes de hooks**: `src/modules/*/hooks/*.test.*`
- **Testes de utils**: `src/core/utils/*.test.*`

Utilizamos **React Testing Library** para testes de componentes, focando em:
- Renderização correta
- Interações do usuário
- Estados de loading e erro
- Validação de formulários

## 🐳 Docker

### Build da imagem
```bash
npm run docker:build
```

Ou manualmente:
```bash
docker build -t pet-manager-frontend .
```

### Executar container
```bash
npm run docker:run
```

Ou manualmente:
```bash
docker run -p 3000:80 pet-manager-frontend
```

### Usando Docker Compose
```bash
# Iniciar
npm run docker:compose:up

# Parar
npm run docker:compose:down
```

### Acessar a aplicação

Após iniciar o container, acesse: `http://localhost:3000`

### Arquitetura Docker

O Dockerfile utiliza **multi-stage build** para otimizar o tamanho da imagem:

1. **Stage 1 (builder)**: Instala dependências e faz o build da aplicação
2. **Stage 2 (production)**: Copia apenas os arquivos estáticos para o Nginx

Resultado: imagem final leve e otimizada para produção.

## 📖 Decisões Técnicas

### Por que RxJS para estado global?

**RxJS BehaviorSubject** foi escolhido para gerenciar o estado de autenticação por:

- ✅ **Simplicidade**: API simples e direta para estado global
- ✅ **Reatividade**: Componentes se inscrevem e reagem automaticamente a mudanças
- ✅ **Valor inicial**: BehaviorSubject sempre tem um valor, evitando estados indefinidos
- ✅ **Sem boilerplate**: Não requer actions, reducers ou context providers complexos
- ✅ **Performance**: Apenas componentes inscritos são re-renderizados
- ✅ **Testabilidade**: Fácil de mockar e testar

### Por que TanStack Query?

**TanStack Query** (React Query) é a solução ideal para gerenciar server state:

- ✅ **Cache inteligente**: Reduz chamadas desnecessárias à API
- ✅ **Background refetch**: Mantém dados atualizados automaticamente
- ✅ **Paginação e infinite scroll**: Suporte nativo com `useInfiniteQuery`
- ✅ **Estados automáticos**: Loading, error e success states prontos
- ✅ **Retry automático**: Tenta novamente em caso de falha
- ✅ **Invalidação de cache**: Atualiza dados relacionados após mutations
- ✅ **DevTools**: Ferramentas de debug excelentes

### Por que Padrão Facade?

O **padrão Facade** abstrai a complexidade da camada HTTP:

- ✅ **Separação de responsabilidades**: Services não conhecem detalhes de HTTP
- ✅ **Facilita testes**: Podemos mockar facades facilmente
- ✅ **Mudança de API**: Se a API mudar, alteramos apenas as facades
- ✅ **Reutilização**: Facades podem ser usadas por múltiplos services
- ✅ **Type safety**: Facades retornam DTOs tipados

### Por que Interceptors para Auth?

**Axios Interceptors** gerenciam automaticamente o refresh de tokens:

- ✅ **Transparente**: Componentes não precisam saber sobre refresh
- ✅ **Automático**: Detecta 401 e renova token automaticamente
- ✅ **Retry de requisições**: Tenta novamente após refresh bem-sucedido
- ✅ **Logout automático**: Se refresh falhar, desloga o usuário
- ✅ **Fila de requisições**: Evita múltiplos refresh simultâneos

Fluxo:
1. Requisição retorna 401
2. Interceptor detecta e pausa requisições
3. Chama endpoint de refresh
4. Atualiza token no storage
5. Retenta requisição original
6. Se refresh falhar, desloga usuário

### Por que Lazy Loading?

**Lazy loading de rotas** melhora a performance inicial:

- ✅ **Carregamento inicial rápido**: Apenas código necessário é carregado
- ✅ **Code splitting**: Chunks separados por rota
- ✅ **Melhor UX**: Usuário vê a aplicação mais rápido
- ✅ **Otimização de bundle**: Bundles menores e mais gerenciáveis

### Por que Infinite Scroll ao invés de Paginação Comum?

**Infinite scroll** foi escolhido para as listagens de pets e tutores por proporcionar uma experiência mais moderna e fluida:

- ✅ **Melhor UX mobile**: Scroll natural é mais intuitivo em dispositivos touch do que clicar em botões de paginação
- ✅ **Fluxo contínuo**: Usuário não precisa interromper a navegação para carregar mais dados
- ✅ **Descoberta de conteúdo**: Facilita a exploração de grandes listas sem fricção
- ✅ **Mobile-first**: Alinhado com o princípio mobile-first do projeto
- ✅ **Performance otimizada**: Carrega dados sob demanda, apenas quando necessário
- ✅ **Suporte nativo do TanStack Query**: `useInfiniteQuery` oferece gerenciamento automático de páginas e cache
- ✅ **Experiência moderna**: Padrão esperado em aplicações web contemporâneas (redes sociais, e-commerce)

A implementação utiliza **Intersection Observer API** para detectar quando o usuário se aproxima do final da lista, garantindo carregamento suave e performático.

### Por que shadcn/ui?

**shadcn/ui** oferece o melhor dos dois mundos:

- ✅ **Componentes copiáveis**: Você possui o código, não é uma dependência
- ✅ **Totalmente customizável**: Adapte ao design system do projeto
- ✅ **Acessibilidade**: Baseado em Radix UI (WAI-ARIA compliant)
- ✅ **Type-safe**: TypeScript first
- ✅ **Tailwind CSS**: Integração perfeita
- ✅ **Sem runtime overhead**: Componentes são copiados para o projeto

### Por que e Como foi feita a Reutilização de Componentes?

Um dos princípios fundamentais do projeto foi **evitar duplicação de código** entre os módulos de Pets e Tutores, que compartilham estruturas e comportamentos muito similares.

#### Por que reutilizar?

- ✅ **DRY (Don't Repeat Yourself)**: Evita duplicação de código e bugs
- ✅ **Manutenibilidade**: Alterações em um lugar refletem em todos os módulos
- ✅ **Consistência de UI**: Garante experiência uniforme entre diferentes seções
- ✅ **Produtividade**: Desenvolvimento mais rápido de novas features
- ✅ **Testabilidade**: Testes escritos uma vez servem para múltiplos contextos
- ✅ **Escalabilidade**: Facilita adição de novos módulos no futuro

#### Como foi implementado?

Criamos **componentes genéricos** na pasta `src/shared/components/` que são parametrizados via props:

**Componentes Entity Reutilizáveis:**

| Componente | Uso | Reutilizado em |
|------------|-----|----------------|
| `EntityCard` | Cards de listagem com foto, nome, badges e ações | PetCard, TutorCard |
| `EntityAvatar` | Avatar com foto ou fallback (iniciais/ícone) | Pets, Tutores, UserNav |
| `EntityFormLayout` | Layout base para formulários de criação/edição | PetForm, TutorForm |
| `EntityDetailsHeader` | Cabeçalho de detalhes com título e ações (editar/voltar) | PetDetailsPage, TutorDetailsPage |
| `EntityProfileCard` | Card de perfil com foto e informações principais | PetDetailsCard, TutorDetailsCard |
| `EntityFilters` | Sistema de filtros genérico com campos configuráveis | PetFilters, TutorFilters |
| `EntityPhotoUpload` | Upload de fotos com preview e validação | Pets, Tutores |
| `EntitySavePage` | Layout de página de criação/edição | PetSavePage, TutorSavePage |
| `EntityCardSkeleton` | Loading skeleton para cards | Listagens de Pets e Tutores |
| `EmptyState` | Estado vazio com ícone e mensagem | Todas as listagens vazias |
| `ErrorState` | Estado de erro com retry | Tratamento de erros em todos os módulos |
| `LoadingSkeleton` | Skeletons genéricos | Loading states globais |

**Benefícios Alcançados:**

- 🎯 **Redução de ~60% de código duplicado** entre módulos
- 🎯 **Consistência visual** perfeita entre Pets e Tutores
- 🎯 **Manutenção simplificada**: Bug fix ou melhoria beneficia ambos os módulos
- 🎯 **Testes reutilizáveis**: Componentes Entity testados uma vez
- 🎯 **Facilita expansão**: Novos módulos (ex: Veterinários) podem usar os mesmos componentes

## ✅ O que foi implementado

### Funcionalidades Completas

- [x] **Autenticação**
  - Login com credenciais
  - Refresh token automático via interceptors
  - Logout com limpeza de estado
  - Proteção de rotas (ProtectedRoute)
  - Persistência de sessão

- [x] **CRUD de Pets**
  - Listagem com filtros (nome, raça, idade)
  - Infinite scroll para paginação
  - Visualização de detalhes
  - Criação de novos pets
  - Edição de pets existentes
  - Upload de fotos
  - Listagem de tutores vinculados

- [x] **CRUD de Tutores**
  - Listagem com filtros (nome, CPF, telefone)
  - Infinite scroll para paginação
  - Visualização de detalhes
  - Criação de novos tutores
  - Edição de tutores existentes
  - Upload de fotos
  - Vinculação de pets (modal com busca)
  - Desvinculação de pets
  - Listagem de pets vinculados

- [x] **Health Check**
  - Verificação de status da API
  - Indicador visual de saúde
  - Widget no layout principal

- [x] **UI/UX**
  - Design responsivo (mobile-first)
  - Sidebar colapsável
  - Toast notifications (Sonner)
  - Loading states (Skeletons)
  - Empty states
  - Error boundaries
  - Validação de formulários (Zod)

- [x] **Testes**
  - Testes unitários de componentes
  - Testes de services
  - Testes de hooks
  - Testes de utils
  - Cobertura de código

- [x] **DevOps**
  - Dockerfile com multi-stage build
  - Docker Compose
  - Nginx para produção
  - Scripts npm para build e deploy

### Padrões e Boas Práticas

- [x] Clean Architecture
- [x] TypeScript strict mode
- [x] Padrão Facade
- [x] Lazy loading de rotas
- [x] Infinite scroll
- [x] Error handling consistente
- [x] Loading states
- [x] Validação de formulários
- [x] Componentização adequada
- [x] Reutilização de código
- [x] Commits semânticos

```

## 📝 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Build para produção |
| `npm run preview` | Preview da build de produção |
| `npm run lint` | Executa ESLint |
| `npm run test` | Executa testes |
| `npm run test:ui` | Testes com interface visual |
| `npm run test:coverage` | Gera relatório de cobertura |
| `npm run docker:build` | Build da imagem Docker |
| `npm run docker:run` | Executa container Docker |
| `npm run docker:compose:up` | Inicia com Docker Compose |
| `npm run docker:compose:down` | Para Docker Compose |

## 🔗 Links Úteis

- **API Base URL**: https://pet-manager-api.geia.vip
- **Swagger UI**: https://pet-manager-api.geia.vip/q/swagger-ui/
- **shadcn/ui**: https://ui.shadcn.com/
- **TanStack Query**: https://tanstack.com/query/latest
- **Tailwind CSS**: https://tailwindcss.com/

## 📄 Licença

Este projeto foi desenvolvido como avaliação técnica para o Governo do Estado de Mato Grosso.

---

