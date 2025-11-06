# 🏥 Saúde Pública App

Sistema mobile para agendamento de consultas médicas desenvolvido como parte do checkpoint de Mobile Development.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 👨‍💻 Desenvolvedor

Este projeto foi desenvolvido por:

- **Matheus Barbosa Mariotto** - RM560276

## 📱 Sobre o Projeto

O Saúde Pública App nasceu da necessidade de facilitar o acesso da população aos serviços públicos de saúde. Com uma interface simples e intuitiva, o aplicativo permite que qualquer pessoa possa agendar consultas médicas de forma rápida, sem precisar enfrentar filas ou complicações burocráticas.

O app foi pensado especialmente para atender a população que depende do sistema público de saúde, tornando o processo de agendamento mais acessível e democrático.

## ✨ Funcionalidades

O aplicativo conta com as seguintes funcionalidades:

- **Agendamento de Consultas**: Permite marcar consultas em diferentes especialidades médicas
- **Seleção de Especialidades**: Oferece 6 especialidades diferentes (Clínico Geral, Cardiologia, Ortopedia, Pediatria, Neurologia e Oftalmologia)
- **Visualização de Consultas**: Lista todas as consultas agendadas pelo usuário
- **Cancelamento de Consultas**: Possibilita cancelar agendamentos quando necessário
- **Validação de Formulários**: Garante que todos os campos obrigatórios sejam preenchidos
- **Feedback Visual**: Alertas e mensagens confirmando as ações do usuário
- **Navegação Intuitiva**: Sistema de navegação fluido entre as telas

## 🛠️ Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias e ferramentas:

- **React Native**: Framework para desenvolvimento mobile multiplataforma
- **Expo**: Plataforma para facilitar o desenvolvimento e deploy de apps React Native
- **Expo Router**: Sistema de roteamento file-based para navegação entre telas
- **JavaScript (ES6+)**: Linguagem de programação principal do projeto
- **React Hooks**: Para gerenciamento de estado (useState, useContext)
- **Context API**: Para compartilhamento de dados entre componentes

## 📂 Estrutura do Projeto
```
saude-app/
│
├── app/
│   ├── _layout.js              # Configuração principal do Expo Router
│   ├── index.js                # Tela inicial do aplicativo
│   ├── agendamento.js          # Tela de agendamento de consultas
│   ├── consultas.js            # Tela de visualização de consultas
│   ├── sobre.js                # Tela com informações do projeto
│   └── ConsultasContext.js     # Context API para gerenciar estado
│
├── assets/
│   ├── matheus.jpg             # Foto do desenvolvedor
│   ├── icon.png                # Ícone do aplicativo
│   └── splash.png              # Tela de splash
│
├── .gitignore                  # Arquivos ignorados pelo Git
├── babel.config.js             # Configuração do Babel
├── package.json                # Dependências do projeto
└── README.md                   # Este arquivo
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [Expo Go](https://expo.dev/client) instalado no seu celular (Android ou iOS)

### Instalação

1. Clone este repositório:
```bash
git clone https://github.com/seu-usuario/saude-publica-app.git
```

2. Entre na pasta do projeto:
```bash
cd saude-publica-app
```

3. Instale as dependências:
```bash
npm install
```

4. Inicie o projeto:
```bash
npx expo start
```

5. Escaneie o QR Code com o aplicativo Expo Go:
   - **Android**: Abra o Expo Go e use a opção "Scan QR Code"
   - **iOS**: Abra a câmera do iPhone e aponte para o QR Code

## 📱 Telas do Aplicativo

### Tela Inicial
A tela inicial apresenta as principais opções do aplicativo de forma clara e acessível, com três botões principais:
- Agendar Consulta
- Minhas Consultas
- Sobre o Projeto

### Tela de Agendamento
Nesta tela o usuário pode:
- Inserir seu nome completo
- Escolher a data desejada para a consulta
- Selecionar uma das 6 especialidades disponíveis
- Confirmar o agendamento

### Tela de Consultas
Exibe todas as consultas agendadas pelo usuário, permitindo:
- Visualizar detalhes de cada consulta (nome, especialidade, data, horário)
- Verificar o status da consulta (Confirmada/Aguardando)
- Cancelar consultas se necessário

### Tela Sobre
Apresenta informações sobre o projeto, incluindo:
- Descrição do aplicativo e seus objetivos
- Lista de funcionalidades
- Dados do desenvolvedor (nome, RM e foto)
- Tecnologias utilizadas no desenvolvimento


##📹 Demonstração em Vídeo

   Assista ao vídeo demonstrando o funcionamento completo do aplicativo:
   🎬 Clique aqui https://youtu.be/abH6Y0avQ3U
    O vídeo apresenta todas as telas, transições e funcionalidades implementadas no Saúde Pública App.

## 🎯 Requisitos Atendidos

Este projeto foi desenvolvido para atender os seguintes requisitos do checkpoint:

- ✅ **Até 03 integrantes**: 1 integrante
- ✅ **Mínimo 03 telas**: 4 telas implementadas (inicial, agendamento, consultas, sobre)
- ✅ **Tela com nome e foto do integrante**: Implementada na tela "Sobre"
- ✅ **Transições entre telas**: Configuradas com animações suaves
- ✅ **Expo Router**: Utilizado para toda a navegação do app
- ✅ **Tema Serviços Públicos**: Aplicativo voltado para saúde pública

## 💡 Aprendizados

Durante o desenvolvimento deste projeto, aprendi e aprofundei conhecimentos em:

- Desenvolvimento de aplicativos mobile com React Native
- Implementação de navegação com Expo Router
- Gerenciamento de estado com Context API
- Validação de formulários e feedback ao usuário
- Organização e estruturação de projetos mobile
- Boas práticas de versionamento com Git



## 📄 Licença

Este projeto foi desenvolvido para fins educacionais como parte da avaliação de Mobile Development.

---

## 📞 Contato

**Matheus Barbosa Mariotto**
- RM: 560276
- Projeto desenvolvido em Novembro de 2024

