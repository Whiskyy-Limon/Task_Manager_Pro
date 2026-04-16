# Task Manager Pro

Aplicacion full stack para gestionar tareas de forma clara y productiva. Permite registrar usuarios, organizar tareas por estado y prioridad, y visualizar un dashboard con estadisticas en una UI moderna tipo SaaS.

## Vista general
Task Manager Pro ayuda a planificar, ejecutar y dar seguimiento a tareas personales o de equipo. Incluye autenticacion segura con JWT, filtros avanzados y panel de control para tomar decisiones rapidas.

## Tecnologias
- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Base de datos: MySQL (Prisma)
- Autenticacion: JWT

## Funcionalidades principales
- Registro y login de usuarios
- Autenticacion con JWT y proteccion de rutas
- CRUD completo de tareas
- Filtros por estado y prioridad
- Dashboard con estadisticas y actividad reciente
- UI moderna tipo SaaS, responsive

## Estructura del proyecto
```
Task-Manager-Pro/
├── backend/   # API REST, modelos, controladores y middleware
└── frontend/  # UI en React + Vite + Tailwind
```

## Instalacion paso a paso
1. Clonar repositorio
```
git clone https://github.com/Whiskyy-Limon/Task_Manager_Pro.git
cd Task-Manager-Pro
```

2. Instalar dependencias
```
cd backend
npm install

cd ../frontend
npm install
```

3. Configurar variables de entorno
- Crear `.env` en `backend/` y `frontend/` usando los ejemplos de abajo.

4. Ejecutar el proyecto
```
# backend
cd backend
npm run dev

# frontend (en otra terminal)
cd frontend
npm run dev
```

## Variables de entorno
### Backend (`backend/.env`)
```
PORT=5000
DATABASE_URL="mysql://usuario:password@localhost:3306/task_manager_pro"
JWT_SECRET=tu_secreto_seguro
JWT_EXPIRES_IN=7d
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=http://localhost:5000/api
```

## Capturas
- Dashboard
  - ![alt text](image-1.png)
- Login
  - ![alt text](image.png)
- Tasks
  - ![alt text](image-2.png)

## Mejores practicas aplicadas
- Arquitectura modular y escalable
- Separacion de responsabilidades (routes, controllers, services, middleware)
- Manejo de errores centralizado
- Validaciones y seguridad basica en endpoints
- Codigo limpio y componentes reutilizables

## Futuras mejoras
- Notificaciones en tiempo real
- Dark mode
- Drag & drop para ordenar tareas
- Tests (unitarios e integracion)

## Autor
Proyecto de portafolio para desarrollador full stack junior.
