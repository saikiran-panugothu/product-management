## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd product-management
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run start:dev
```
# Product Management REST API

A complete CRUD REST API built with NestJS and TypeScript for managing products.

## API Endpoints

| GET | `/product` | Get all products 
| GET | `/product/:id` | Get product by ID 
| POST | `/product` | Create new product 
| PUT | `/product/:id` | Update product 
| DELETE | `/product/:id` | Delete product 

The API will be available at `http://localhost:3000`


## Architecture Diagram

```
┌─────────────┐    ┌──────────────┐    ┌─────────────┐    ┌─────────────┐
│   Client    │───▶│   Controller │───▶│   Service   │───▶│ In-Memory   │
│             │    │              │    │             │    │   Storage   │
└─────────────┘    └──────────────┘    └─────────────┘    └─────────────┘
                        │                       │
                        ▼                       ▼
                   Validation              Business Logic
                   (DTOs)                 (CRUD Operations)
```
