# ✅ Todo List com React + TypeScript + Vite

Aplicação web de lista de tarefas (*to-do list*) desenvolvida durante as aulas de **React** e **TypeScript** do curso de front-end. O projeto foi criado com **Vite** e serviu para praticar componentes, estado, tipagem e organização de código em uma aplicação real, mas pequena.

---

## 📌 Sobre o projeto

Uma lista de tarefas é um exercício clássico para aprender React, porque reúne quase tudo o que uma interface precisa: **receber dados do usuário, guardar esses dados em estado e atualizar a tela quando eles mudam**.

Aqui, o TypeScript acompanha tudo isso, garantindo que cada pedaço de dado (uma tarefa, uma função, uma propriedade de componente) tenha um formato definido e que erros apareçam durante o desenvolvimento, antes de o código rodar no navegador.

## ✨ Funcionalidades

- Adicionar novas tarefas.
- Marcar tarefas como concluídas.
- Remover tarefas da lista.
- Interface atualizada automaticamente a cada mudança, graças ao estado do React.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Para que serve no projeto |
|---|---|
| **React** | Biblioteca para construir a interface com componentes reutilizáveis |
| **TypeScript** | Adiciona tipos ao JavaScript, deixando o código mais seguro e fácil de entender |
| **Vite** | Ferramenta de build e servidor de desenvolvimento, rápida e com configuração mínima |
| **Oxlint** | Linter que verifica o código e aponta erros e más práticas |

## ⚡ Sobre o template do Vite

Este projeto parte do template do Vite para React com TypeScript. Esse modelo fornece uma configuração mínima para fazer o React funcionar no Vite com **HMR** e algumas regras do **Oxlint**.

- **HMR (Hot Module Replacement)** atualiza a página no navegador assim que você salva um arquivo, sem recarregar tudo e sem perder o estado da aplicação. Isso deixa o desenvolvimento bem mais ágil.
- **Oxlint** roda regras de qualidade de código, ajudando a encontrar problemas logo cedo.

---

## 🧠 Conceitos praticados

### React
- **Componentes:** a interface é dividida em pedaços independentes e reutilizáveis.
- **JSX:** escrita de HTML dentro do JavaScript/TypeScript.
- **Props:** forma de passar dados e funções de um componente pai para um filho.
- **`useState`:** guarda o estado da aplicação (por exemplo, a lista de tarefas e o texto digitado) e faz a tela atualizar quando ele muda.
- **Eventos:** reagir a cliques, digitação e envio de formulário (`onClick`, `onChange`, `onSubmit`).
- **Renderização de listas:** uso de `map()` para exibir cada tarefa, com a propriedade `key` para identificar cada item.
- **Renderização condicional:** mostrar ou mudar elementos conforme o estado (por exemplo, o estilo de uma tarefa concluída).

### TypeScript
- **Tipagem de dados:** uso de `interface` ou `type` para descrever o formato de uma tarefa (por exemplo, `id`, `texto` e `concluida`).
- **Tipagem de props:** garante que cada componente receba exatamente o que espera.
- **Tipagem de estado:** `useState<Tarefa[]>([])` indica que o estado guarda uma lista de tarefas.
- **Tipagem de eventos:** como `React.ChangeEvent<HTMLInputElement>` e `React.FormEvent`.

---

## 📚 O que este projeto me ensinou

- Como pensar uma interface em **componentes**.
- Como o **estado** controla o que aparece na tela.
- Como o **TypeScript** previne erros ao descrever o formato dos dados.
- Como o **Vite** acelera o desenvolvimento com configuração mínima.
- Como organizar um projeto front-end moderno do zero.
<br/>

Projeto desenvolvido como atividade prática do curso de front-end. 🧡
