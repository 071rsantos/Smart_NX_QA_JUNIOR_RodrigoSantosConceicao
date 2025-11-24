# Desafio Técnico - Testes Automatizados com Cypress

Este repositório contém uma suíte de testes automatizados de ponta a ponta (E2E) desenvolvida com Cypress para a plataforma de demonstração do OrangeHRM. O objetivo deste projeto é demonstrar a aplicação de boas práticas em automação de testes, incluindo a organização do projeto, o uso de comandos customizados e a gestão de dados de teste com fixtures.

## 🚀 Tecnologias Utilizadas

- **[Cypress](https://www.cypress.io/):** Framework principal para a escrita e execução dos testes E2E.
- **[Node.js](https://nodejs.org/):** Ambiente de execução para o Cypress e gerenciamento de pacotes.
- **JavaScript:** Linguagem de programação utilizada para escrever os testes.

## 📂 Arquitetura do Projeto

A estrutura de diretórios foi organizada para garantir a escalabilidade e manutenibilidade dos testes, separando claramente as responsabilidades:

```
desafio_cypress/
├── cypress/                # Diretório principal do Cypress
│   ├── e2e/                # Contém os arquivos de especificação dos testes
│   │   ├── employee/       # Testes relacionados à entidade Funcionário
│   │   ├── login/          # Testes da funcionalidade de Login
│   │   └── moduloPim/      # Testes do módulo PIM (Personal Information Management)
│   ├── fixtures/           # Arquivos com massa de dados para os testes (JSON)
│   └── support/            # Arquivos de suporte, como comandos customizados
│       └── commands.js     # Define comandos reutilizáveis do Cypress
├── cypress.config.js       # Arquivo de configuração global do Cypress
└── package.json            # Define as dependências e scripts do projeto
```

## ⚙️ Como Executar os Testes

Siga os passos abaixo para configurar e executar os testes em seu ambiente local.

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.

### Instalação

1. Clone este repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```
2. Navegue até o diretório do projeto:
   ```bash
   cd desafio_cypress
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

### Execução

Para executar os testes em modo interativo (com a interface do Cypress), utilize o comando:

```bash
npm run cypress:open
```

Para executar os testes em modo headless (sem interface, via terminal), utilize:

```bash
npm run cypress:run
```

## 🧪 Cenários de Teste

A suíte de testes cobre as seguintes funcionalidades e cenários:

| Módulo          | Cenário                                               | Descrição                                                                                             |
| :-------------- | :---------------------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| **Login**       | Login com sucesso                                     | Valida o acesso à plataforma com credenciais corretas, redirecionando para o dashboard.                |
|                 | Tentativa de login com campos em branco               | Verifica se mensagens de erro são exibidas quando os campos de usuário e senha não são preenchidos. |
|                 | Tentativa de login com credenciais inválidas         | Garante que uma mensagem de "Invalid credentials" seja mostrada ao usar dados incorretos.             |
| **Menu Lateral**  | Pesquisa e navegação                                  | Testa a funcionalidade de busca do menu lateral e o acesso aos módulos, como o PIM.                   |
| **Módulo PIM**  | Adicionar novo funcionário                            | Cobre o fluxo de adição de um novo funcionário, validando o sucesso da operação.                     |
|                 | Validar campos obrigatórios no cadastro               | Assegura que o sistema exibe erros ao tentar salvar um novo funcionário sem preencher campos essenciais. |
|                 | Validar ID de funcionário duplicado                   | Verifica se o sistema impede o cadastro de um funcionário com um ID que já existe.                    |
| **Funcionários**| Pesquisar funcionário por nome e ID                   | Valida a busca de funcionários existentes e a correta exibição dos resultados.                        |
|                 | Pesquisar funcionário inexistente                     | Confirma que o sistema exibe uma mensagem de "No Records Found" ao buscar por dados não cadastrados. |
|                 | Excluir funcionário                                   | Testa o fluxo completo de exclusão de um funcionário, incluindo a confirmação e o cancelamento da ação. |

## 🛠️ Comandos Customizados

Para promover o reuso de código e a legibilidade dos testes, foram criados os seguintes comandos customizados em `cypress/support/commands.js`:

- `cy.login(userType)`: Realiza o processo de login utilizando um tipo de usuário (`validUser` ou `invalidUser`) definido no arquivo de fixtures.
- `cy.search(componentKey)`: Pesquisa por um componente específico no menu lateral.
- `cy.listComponent(componentKey)`: Valida se todos os componentes do menu lateral são exibidos.
- `cy.addEmployee(employeeType)`: Preenche e submete o formulário de adição de funcionário.
- `cy.searchEmployeeById(employeeType, shouldExist)`: Realiza a busca de um funcionário pelo seu ID.
- `cy.searchEmployeeByName(employeeType, shouldExist)`: Realiza a busca de um funcionário pelo seu nome.

## 🗂️ Fixtures

Os dados utilizados nos testes são gerenciados através de arquivos JSON na pasta `cypress/fixtures`, permitindo a fácil manutenção da massa de dados sem a necessidade de alterar o código dos testes.

- **`users.json`**: Armazena as credenciais para cenários de login válido e inválido.
- **`employees.json`**: Contém dados de funcionários para testes de cadastro, busca e exclusão.
- **`side_bar_components.json`**: Lista os nomes dos componentes do menu lateral para validações de busca e validação.

# 🧩 Desafio de Gherkin

## 📂 Estrutura do desafio
O desafio para testar as habilidades com **Gherkin** está disponível no diretório **`desafio_gherkin`**, composto por **dois arquivos**:  
- `desafio_gherkin.txt`  
- `desafio_gherkin.feature`  

Neles foi desenvolvida a **criação de cenários de teste** com base nas instruções abaixo.

---

## 📝 História de Usuário

**Título:** Gravação e Envio de Áudio pelo Operador na Tela de Atendimento  

**Descrição:**  
> Como operador da Smart Nx, desejo gravar e enviar áudios diretamente pela tela de atendimento, no formato compatível com o WhatsApp, para melhorar a comunicação com o cliente e garantir uma experiência fluida e satisfatória.

---

## ✅ Critérios de Aceitação

### **1. Gravação do Áudio**
- O operador deve visualizar um **botão de gravação** com o ícone de **microfone** na tela de atendimento.  
- Ao clicar no botão de gravação, o sistema deve:
  - Solicitar **permissão para acessar o microfone**, caso ainda não tenha sido concedida.  
  - Iniciar a gravação e exibir um **indicador de tempo decorrido**.

---

### **2. Pré-visualização e Ações**
- Após finalizar a gravação, o operador deve poder:
  - **Ouvir o áudio gravado** (pré-visualização).  
  - **Escolher entre enviar, regravar ou cancelar** o áudio.

---

### 💡 Observação
Os cenários de teste foram escritos seguindo o **padrão Gherkin (.feature)**, garantindo legibilidade e padronização para futura automação em frameworks como **Cucumber**.
