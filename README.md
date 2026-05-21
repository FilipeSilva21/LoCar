# LoCar - P2P Carsharing Platform 🚗💨

**LoCar** é uma plataforma inovadora de compartilhamento de veículos *peer-to-peer* (P2P). O aplicativo conecta proprietários de carros ociosos a usuários que precisam de uma locação rápida, atuando como um intermediário seguro para buscar veículos no mapa, realizar pagamentos, combinar detalhes no chat e fazer a vistoria do veículo de forma 100% digital.

O projeto foi construído utilizando um **Backend** robusto em Java e um **Aplicativo Mobile** ágil em React Native (Expo), feito para atender a locatários (motoristas) e locadores (donos) no mesmo ecossistema.

---

## 🛠 Tecnologias e Stack

### Backend
*   **Java 21 & Spring Boot 3.3**
*   **PostgreSQL & PostGIS:** Banco de dados relacional com extensão geoespacial para busca de veículos por raio.
*   **Flyway:** Controle de versionamento do banco de dados (Migrations).
*   **Spring Security & JWT:** Autenticação e proteção dos endpoints.
*   **WebSockets (STOMP):** Mensageria em tempo real para o chat de reservas.
*   **Integrações Simuladas (Mock):** AWS S3 para fotos de vistoria e Mercado Pago para Checkout/PIX.

### Mobile (Frontend)
*   **React Native & Expo (SDK 55):** Desenvolvimento híbrido para iOS e Android.
*   **React Navigation:** Estrutura de rotas baseadas em papéis (*role-based navigation*) - alterne entre modo Motorista e Proprietário com 1 clique.
*   **Zustand:** Gerenciamento de estado global extremamente leve.
*   **React Native Maps:** Visualização geoespacial com marcadores.
*   **Expo Camera:** Captura de fotos para a vistoria (*Check-in/Check-out*).
*   **Axios & SecureStore:** Consumo de APIs e persistência segura do token JWT.

---

## 🚀 Funcionalidades (MVP)

1. **Busca Geoespacial Inteligente:** O aplicativo filtra veículos próximos usando coordenadas reais (latitude/longitude) e `ST_DistanceSphere` direto no banco de dados.
2. **Reserva e Checkout Automatizado:** Calcula diárias e a taxa da plataforma (variável por categoria) e simula a geração de pagamentos PIX/Cartão via Webhook Mercado Pago.
3. **Vistoria Física via App:** O motorista tira fotos dos 6 ângulos do veículo pelo app. Os dados são enviados via *Multipart FormData* ao backend.
4. **Chat Pós-Reserva:** Chat em tempo real utilizando WebSockets que é ativado apenas quando o pagamento da reserva está aprovado.
5. **Avaliações Bilaterais:** Sistema de nota (Rating 0-5) no término da reserva que atualiza a média do locador, do locatário e do veículo assincronamente.
6. **Autenticação e Simulação de KYC:** Upload e verificação simulada de CNH/CRLV.

---

## 💻 Como Rodar o Projeto

### 1. Requisitos
*   Java 21
*   Maven 3.8+
*   Node.js 18+ e npm
*   PostgreSQL (na porta 5432) com a extensão PostGIS habilitada.
*   (Opcional) Ngrok para tunelamento se for usar celular físico.

### 2. Rodando o Backend (Spring Boot)
O projeto contém um `docker-compose.yml` que sobe o PostgreSQL (com PostGIS) e o Redis automaticamente, poupando o trabalho de instalação manual.

1. Acesse a pasta do backend:
   ```bash
   cd backend
   ```
2. Inicie os containers do banco de dados e do Redis:
   ```bash
   docker-compose up -d
   ```
3. Compile e inicie o projeto:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
O servidor estará rodando em `http://localhost:8080`. O Flyway criará todas as tabelas automaticamente assim que a aplicação iniciar.

### 3. Rodando o Mobile (Expo)
1. Acesse a pasta do app:
   ```bash
   cd mobile
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o Expo:
   ```bash
   npm start
   ```
> Pressione `a` no terminal para abrir no Android Emulator, ou escaneie o QR Code no seu celular através do app **Expo Go**.

### 📱 Acessando de um Celular Físico (Via Ngrok)
Se você for testar o app direto no seu celular físico, o localhost do celular não é o mesmo do computador. Utilize o Ngrok para redirecionar o tráfego:

1. No seu computador, abra um novo terminal e rode:
   ```bash
   ngrok http 8080
   ```
2. Copie a URL gerada (ex: `https://abcd-1234.ngrok-free.app`).
3. Acesse a pasta do aplicativo mobile:
   ```bash
   cd mobile
   ```
4. Inicie o Expo injetando a variável de ambiente (substitua a URL abaixo pela sua):

**Windows (PowerShell):**
```powershell
$env:EXPO_PUBLIC_API_URL="https://abcd-1234.ngrok-free.app/api"; npx expo start
```
**Mac / Linux / GitBash:**
```bash
EXPO_PUBLIC_API_URL=https://abcd-1234.ngrok-free.app/api npx expo start
```

---

## 📄 Estrutura de Pastas

```
LoCar/
├── backend/                  # Projeto Spring Boot 3.3
│   ├── src/main/java         # Controllers, Services, Repositories, Entities
│   └── src/main/resources    # application.properties e Migrations (Flyway)
├── mobile/                   # App React Native (Expo)
│   ├── src/api/              # Cliente Axios
│   ├── src/components/       # UI (Botões, Inputs, etc)
│   ├── src/navigation/       # Roteadores Role-Based
│   ├── src/screens/          # Telas (Auth, Locador, Locatário, Vistoria)
│   └── src/store/            # Zustand para controle de Login/Role
└── README.md
```
