# Desafio Técnico – Front-end Angular (Projeto Piloto)

## 1. Contexto e Objetivo

Este documento descreve os requisitos de um **desafio técnico** a ser utilizado como **teste prático** no processo de contratação de um(a) desenvolvedor(a) Front-end.

O objetivo do desafio é avaliar a capacidade do candidato de:

* Desenvolver uma aplicação **Angular moderna**
* Consumir uma **API REST** já existente
* Implementar **autenticação com JWT**
* Desenvolver um **CRUD simples**
* Aplicar **boas práticas de código, arquitetura e organização**
* Demonstrar clareza, simplicidade e maturidade técnica

Trata-se de um **projeto piloto**, não produtivo, com escopo controlado.

---

## 2. Escopo Geral

### 2.1 Backend

* O **back-end será fornecido** pelo contratante
* Disponível em um **repositório Git**
* Contém:

  * Código-fonte
  * Instruções claras para execução local
  * Endpoints REST necessários para autenticação e CRUD

> ⚠️ O candidato **não deve alterar o backend**, apenas consumi-lo.

---

### 2.2 Front-end

O candidato deverá desenvolver uma aplicação **Front-end em Angular** com os seguintes requisitos obrigatórios:

* **Angular**: última versão estável disponível
* **Node.js**: última versão LTS ou estável
* Gerenciador de pacotes: npm ou yarn
* Aplicação SPA (Single Page Application)

#### Framework Visual

* **Tailwind CSS (obrigatório)**
* ❌ **Não é permitido** o uso de bibliotecas de UI prontas, como:

  * Angular Material
  * PrimeNG
  * Bootstrap
  * Qualquer outro framework de componentes visuais

> Toda a interface deve ser construída com **componentes puros Angular** e estilização via **Tailwind CSS**.

---

## 3. Funcionalidades Requeridas

### 3.1 Tela de Login

A aplicação deve iniciar em uma **tela de login**, implementada como um **componente independente**.

#### Requisitos funcionais

* Campos:

  * Usuário (username ou email, conforme backend)
  * Senha
* Botão de login
* Validação básica de campos obrigatórios
* Envio das credenciais para o endpoint de autenticação
* Em caso de sucesso:

  * Receber **JWT**
  * Armazenar o token
  * Redirecionar o usuário para a página principal
* Em caso de erro:

  * Exibir mensagem de erro amigável

#### Requisitos técnicos de autenticação

* O endpoint de login:

  * Retorna **200 (OK) + JWT** quando credenciais são válidas
  * Retorna **401 (Unauthorized)** quando inválidas
* O JWT deve:

  * Ser armazenado no front-end
  * Ser enviado em **todas as requisições subsequentes** à API
* Implementar **Http Interceptor** para anexar o JWT automaticamente
* Tratar respostas **401** globalmente
* Redirecionar o usuário para o login quando necessário

> A implementação deve ser **funcional e simples**, sem soluções de segurança avançadas.

---

### 3.2 Página Principal – Listagem de Comunicados

Após o login, o usuário será direcionado para a **página principal**, que atua como **componente container**.

#### Responsabilidades

* Carregar os comunicados
* Gerenciar o estado da tela
* Orquestrar ações de CRUD

#### Requisitos funcionais

* Listar comunicados retornados pelo backend
* Cada item deve exibir:

  * Título
  * Conteúdo ou resumo
  * Status (ativo / desabilitado)
  * Ações disponíveis

---

### 3.3 Cadastro / Edição de Comunicado

A criação e edição devem ocorrer em um **modal**.

#### Requisitos

* Botão **“Novo Comunicado”**
* Modal com formulário contendo:

  * Título
  * Conteúdo
* Botões:

  * Salvar
  * Cancelar

#### Comportamento

* Criar comunicado (POST)
* Editar comunicado (PUT/PATCH)
* Atualizar a listagem após salvar
* Exibir mensagens de sucesso ou erro

---

### 3.4 Exclusão e Desabilitação

* **Excluir**

  * Remove definitivamente o registro
  * Exigir confirmação
* **Desabilitar**

  * Mantém o registro no sistema
  * Reflete visualmente na listagem

---

### 3.5 Requisitos de Componentização

A aplicação deve seguir uma **componentização simples e objetiva**.

O foco é avaliar **clareza de responsabilidades**, e não fragmentação excessiva.

#### Componentes mínimos esperados

* **LoginComponent**

  * Tela de login
* **LoginPageComponent ou AppComponent**

  * Hospeda o login e controla navegação
* **MainPageComponent**

  * Página principal autenticada
* **ComunicadosPageComponent**

  * Listagem e manutenção dos comunicados
* **ComunicadoFormComponent**

  * Formulário de criação/edição

> Componentes adicionais são permitidos, desde que **justificados** e sem **overengineering**.

---

## 4. Qualidade de Código e Boas Práticas

### 4.1 Clean Code

O código deve ser:

* Legível e fácil de entender
* Bem nomeado (componentes, métodos e variáveis)
* Com responsabilidades claras
* Sem duplicação desnecessária

**Clean Code** significa escrever código fácil de ler, entender e manter.

---

### 4.2 Princípios SOLID

O candidato deve demonstrar conhecimento prático dos princípios **SOLID**:

* **S – Single Responsibility Principle**
  Cada classe ou componente deve ter **um único motivo para mudar**.

* **O – Open/Closed Principle**
  O código deve estar **aberto para extensão** e **fechado para modificação**.

* **L – Liskov Substitution Principle**
  Substituições de classes não devem quebrar o comportamento esperado.

* **I – Interface Segregation Principle**
  Interfaces devem ser específicas e coesas.

* **D – Dependency Inversion Principle**
  Componentes devem depender de **abstrações**, não de implementações concretas.

---

### 4.3 Outros Princípios

* **KISS – Keep It Simple, Stupid**
  Soluções simples são preferíveis a soluções complexas sem necessidade.

* **DRY – Don’t Repeat Yourself**
  Evitar duplicação de código e lógica.

* **YAGNI – You Aren’t Gonna Need It**
  Não implementar o que não foi solicitado.

> **Simplicidade, clareza e coerência** terão mais peso do que arquiteturas complexas.

---

## 5. Entrega

* Repositório Git com o código do front-end
* README com instruções para execução local
* Commits claros e organizados

---

## 6. Considerações Finais

Este desafio não busca um produto perfeito, mas sim avaliar:

* Capacidade técnica
* Organização e clareza
* Boas decisões de engenharia
* Aderência a boas práticas