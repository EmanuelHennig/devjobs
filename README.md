# DevJobs — Portal de Vagas de Tecnologia

![CI/CD](https://github.com/EmanuelHennig/devjobs/actions/workflows/ci-cd.yml/badge.svg?branch=main)
![Monitoring](https://github.com/EmanuelHennig/devjobs/actions/workflows/monitoring.yml/badge.svg?branch=main)

## 1. Sobre o projeto

O DevJobs é uma Single Page Application (SPA) desenvolvida como trabalho prático da disciplina de Integração Contínua do curso de Engenharia de Software da Universidade Tecnológica Federal do Paraná (UTFPR).

O projeto tem como objetivo aplicar práticas de desenvolvimento de software, versionamento, integração contínua, entrega contínua, testes automatizados, qualidade de código, segurança, monitoramento e containerização.

- **Autor:** Emanuel de Souza Hennig
- **Versão atual:** 1.0.0
- **Repositório:** https://github.com/EmanuelHennig/devjobs
- **Aplicação publicada:** https://emanuelhennig.github.io/devjobs/
- **Imagem Docker:** ghcr.io/emanuelhennig/devjobs:latest

## 2. Serviço proposto

O DevJobs é um portal destinado à divulgação e consulta de oportunidades de emprego na área de tecnologia.

A aplicação permite que profissionais encontrem vagas de acordo com seus interesses, tecnologias, nível de experiência e modalidade de trabalho.

Como possibilidade de monetização, o portal disponibiliza um espaço destinado à divulgação de conteúdos patrocinados e anúncios de empresas.

Os dados utilizados são fictícios e possuem finalidade demonstrativa. A aplicação não depende de um backend ou banco de dados externo.

## 3. Funcionalidades

- Listagem de vagas de tecnologia.
- Pesquisa por cargo, empresa ou tecnologia.
- Filtragem por modalidade de trabalho.
- Filtragem por senioridade.
- Visualização dos detalhes das vagas.
- Adição e remoção de vagas favoritas.
- Persistência dos favoritos por meio do LocalStorage.
- Limpeza dos filtros de pesquisa.
- Contagem de vagas encontradas.
- Interface responsiva.
- Espaço destinado a anúncios patrocinados.

## 4. Tecnologias utilizadas

| Tecnologia                | Finalidade                                  |
| ------------------------- | ------------------------------------------- |
| React                     | Desenvolvimento da interface                |
| TypeScript                | Tipagem estática                            |
| Vite                      | Ambiente de desenvolvimento e build         |
| CSS                       | Estilização e responsividade                |
| Git                       | Controle de versão                          |
| GitHub                    | Hospedagem do repositório                   |
| GitHub Actions            | Automação de CI/CD                          |
| Vitest                    | Testes unitários e de componentes           |
| React Testing Library     | Testes de componentes React                 |
| Playwright                | Testes end-to-end                           |
| V8 Coverage               | Cobertura de código                         |
| ESLint                    | Análise estática e qualidade de código      |
| Prettier                  | Padronização da formatação                  |
| npm audit                 | Análise de vulnerabilidades em dependências |
| Semgrep                   | Análise estática de segurança (SAST)        |
| Gitleaks                  | Detecção de credenciais e segredos          |
| Dependabot                | Monitoramento e atualização de dependências |
| GitHub Pages              | Hospedagem da aplicação                     |
| Docker                    | Containerização                             |
| Nginx                     | Servidor HTTP                               |
| GitHub Container Registry | Distribuição de imagens Docker              |

## 5. Arquitetura da aplicação

A aplicação utiliza uma arquitetura baseada em componentes, separando a interface, os dados, as regras de filtragem e o gerenciamento de estado.

A estrutura principal do projeto é organizada da seguinte forma:

| Diretório ou arquivo   | Responsabilidade                         |
| ---------------------- | ---------------------------------------- |
| src/components/        | Componentes reutilizáveis da interface   |
| src/data/              | Dados das vagas                          |
| src/hooks/             | Hooks personalizados                     |
| src/types/             | Definições de tipos TypeScript           |
| src/utils/             | Funções auxiliares e regras de filtragem |
| src/App.tsx            | Componente principal da aplicação        |
| tests/unit/            | Testes unitários                         |
| tests/components/      | Testes de componentes                    |
| tests/e2e/             | Testes end-to-end                        |
| .github/workflows/     | Workflows automatizados                  |
| .github/dependabot.yml | Configuração do Dependabot               |
| Dockerfile             | Construção da imagem Docker              |
| nginx.conf             | Configuração do servidor HTTP            |
| .dockerignore          | Exclusão de arquivos do contexto Docker  |

A aplicação utiliza arquivos JSON como fonte de dados e o LocalStorage do navegador para persistência dos favoritos.

Essa abordagem permite que a aplicação seja executada e publicada sem a necessidade de infraestrutura de backend.

## 6. Execução local

### Pré-requisitos

- Node.js 22.
- npm.
- Git.
- Docker, opcionalmente.

### Clonagem do repositório

```bash
git clone https://github.com/EmanuelHennig/devjobs.git
cd devjobs
```

### Instalação das dependências

```bash
npm ci
```

### Execução da aplicação

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:5173

## 7. Estratégia de branches e versionamento

O projeto utiliza uma estratégia simplificada inspirada no Git Flow, com separação entre desenvolvimento, funcionalidades e produção.

| Branch    | Finalidade                         |
| --------- | ---------------------------------- |
| main      | Versão estável e publicada         |
| develop   | Integração das alterações          |
| feature/* | Desenvolvimento de funcionalidades |
| fix/*     | Correção de problemas              |
| docs/*    | Alterações na documentação         |

O fluxo de desenvolvimento consiste na criação de branches específicas a partir da develop, implementação das alterações, realização de commits e abertura de Pull Requests.

Após a execução das verificações automatizadas, as alterações são integradas à develop e posteriormente à main.

Os commits utilizam prefixos que identificam a natureza das alterações, como:

- feat: implementação de funcionalidades.
- fix: correção de problemas.
- test: implementação ou alteração de testes.
- chore: configurações e manutenção.
- docs: alterações na documentação.
- release: preparação de versões.

O versionamento segue o padrão Semantic Versioning, utilizando a estrutura MAJOR.MINOR.PATCH.

## 8. Pipeline de CI/CD

O pipeline foi implementado utilizando GitHub Actions e está definido no arquivo .github/workflows/ci-cd.yml.

Sua execução ocorre automaticamente em eventos de push e Pull Requests configurados no workflow, além da possibilidade de execução manual.

O pipeline é dividido nos seguintes jobs:

### 8.1. Code Quality

Responsável pelas verificações de qualidade:

- Instalação das dependências.
- Análise com ESLint.
- Verificação da formatação com Prettier.
- Verificação da tipagem TypeScript.

### 8.2. Automated Tests

Responsável pela execução dos testes automatizados:

- Testes unitários.
- Testes de componentes.
- Geração do relatório de cobertura.
- Instalação do navegador Chromium.
- Testes end-to-end com Playwright.
- Armazenamento dos relatórios como artefatos.

### 8.3. Security Analysis

Responsável pelas verificações de segurança:

- Análise de vulnerabilidades nas dependências.
- Análise estática de segurança com Semgrep.
- Detecção de segredos com Gitleaks.

### 8.4. Build and Artifacts

Responsável pela geração da versão de produção:

- Instalação das dependências.
- Compilação da aplicação.
- Geração do diretório dist.
- Armazenamento do build como artefato.
- Preparação do artefato para publicação no GitHub Pages.

### 8.5. Deploy to GitHub Pages

Responsável pela publicação automatizada da aplicação.

O deploy ocorre na branch main após a aprovação das etapas anteriores.

### 8.6. Docker Build and Publish

Responsável pela containerização e distribuição da aplicação:

- Construção da imagem Docker.
- Inicialização do container.
- Validação da resposta HTTP.
- Verificação do conteúdo retornado.
- Publicação da imagem no GitHub Container Registry em execuções elegíveis da main.

### Fluxo do pipeline

```mermaid
flowchart TD
    A[Push ou Pull Request] --> B[Code Quality]
    B --> C[Automated Tests]
    C --> D[Security Analysis]
    D --> E[Build and Artifacts]
    E --> F[Deploy to GitHub Pages]
    E --> G[Docker Build and Publish]
    F --> H[Aplicação publicada]
    G --> I[GitHub Container Registry]
```

As etapas possuem dependências entre si, impedindo que falhas nas verificações obrigatórias permitam a publicação de uma versão inválida.

O deploy no GitHub Pages e a publicação no registro de containers são destinados à branch main, enquanto as demais branches são utilizadas para validação das alterações.

## 9. Testes automatizados

O projeto possui três níveis de testes automatizados.

### 9.1. Testes unitários

Validam individualmente as regras de negócio e funções auxiliares da aplicação.

São testados aspectos como:

- Pesquisa de vagas.
- Filtragem por modalidade.
- Filtragem por senioridade.
- Combinação de filtros.
- Gerenciamento dos favoritos.
- Persistência dos favoritos.
- Tratamento de dados inválidos.

### 9.2. Testes de componentes

Validam o comportamento dos componentes React e suas interações.

São verificadas funcionalidades como:

- Renderização das vagas.
- Interação com filtros.
- Visualização dos detalhes.
- Adição e remoção de favoritos.
- Exibição de mensagens quando não existem resultados.

### 9.3. Testes end-to-end

Utilizam Playwright para simular a interação de um usuário real com a aplicação no navegador Chromium.

Os cenários incluem pesquisa, filtragem, favoritos, persistência de dados, detalhes das vagas e responsividade.

### 9.4. Resultados obtidos

| Categoria             | Testes aprovados |
| --------------------- | ---------------: |
| Testes unitários      |               24 |
| Testes de componentes |               15 |
| Testes end-to-end     |               11 |
| Total                 |               50 |

### 9.5. Execução dos testes

Testes unitários e de componentes:

```bash
npm test
```

Testes com relatório de cobertura:

```bash
npm run test:coverage
```

Instalação do navegador utilizado pelo Playwright:

```bash
npx playwright install chromium
```

Testes end-to-end:

```bash
npm run test:e2e
```

Visualização do relatório do Playwright:

```bash
npm run test:e2e:report
```

## 10. Cobertura de código

A cobertura é analisada utilizando Vitest com o provedor V8.

Foram definidos limites mínimos obrigatórios para aprovação:

| Mé
