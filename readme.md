```md
project-management-system/
├── src/
│   ├── core/                          # Core/shared functionality
│   │   ├── config/
│   │   │   ├── database.config.ts
│   │   │   ├── logger.config.ts
│   │   │   └── app.config.ts
│   │   ├── database/
│   │   │   ├── client.ts
│   │   │   ├── migrations/
│   │   │   └── seeds/
│   │   ├── middleware/
│   │   │   ├── error-handler.middleware.ts
│   │   │   ├── logger.middleware.ts
│   │   │   ├── validation.middleware.ts
│   │   │   └── auth.middleware.ts      # For future
│   │   └── utils/
│   │       ├── response.util.ts
│   │       └── date.util.ts
│   │
│   ├── shared/                        # Shared across modules
│   │   ├── types/
│   │   │   ├── base.types.ts
│   │   │   └── api.types.ts
│   │   ├── enums/
│   │   │   └── project-role.enum.ts
│   │   ├── exceptions/
│   │   │   └── app.exception.ts
│   │   └── interfaces/
│   │       └── repository.interface.ts
│   │
│   ├── modules/                       # Business domains
│   │   ├── users/
│   │   │   ├── controllers/
│   │   │   │   └── users.controller.ts
│   │   │   ├── services/
│   │   │   │   └── users.service.ts
│   │   │   ├── repositories/
│   │   │   │   └── users.repository.ts
│   │   │   ├── dto/
│   │   │   │   ├── requests/
│   │   │   │   │   ├── create-user.dto.ts
│   │   │   │   │   └── update-user.dto.ts
│   │   │   │   └── responses/
│   │   │   │       └── user-response.dto.ts
│   │   │   ├── mappers/
│   │   │   │   └── user.mapper.ts
│   │   │   ├── entities/              # Database entities
│   │   │   │   └── user.entity.ts
│   │   │   ├── routes/
│   │   │   │   └── users.routes.ts
│   │   │   └── index.ts               # Module barrel export
│   │   │
│   │   ├── projects/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── repositories/
│   │   │   ├── dto/
│   │   │   │   ├── requests/
│   │   │   │   └── responses/
│   │   │   ├── mappers/
│   │   │   ├── entities/
│   │   │   ├── routes/
│   │   │   └── index.ts
│   │   │
│   │   └── project-members/
│   │       ├── controllers/
│   │       ├── services/
│   │       ├── repositories/
│   │       ├── dto/
│   │       │   ├── requests/
│   │       │   └── responses/
│   │       ├── mappers/
│   │       ├── entities/
│   │       ├── routes/
│   │       └── index.ts
│   │
│   ├── api/                           # API layer
│   │   ├── routes/
│   │   │   └── index.ts               # Combines all module routes
│   │   └── swagger/                   # API documentation (future)
│   │       └── swagger.config.ts
│   │
│   ├── app.ts                         # Express app setup
│   └── server.ts                      # Entry point
│
├── tests/                             # Tests (mirror src structure)
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── logs/                              # Generated logs
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
