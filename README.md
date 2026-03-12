# Películas y Actores con Sequelize

Aplicación web desarrollada con **Node.js, Express, Sequelize y PostgreSQL** que implementa una relación **Muchos a Muchos (N–N)** entre películas y actores mediante una tabla intermedia.

Permite crear películas, crear actores, asignar actores a películas usando transacciones y visualizar la información desde un frontend simple.

---

## Tecnologías

- Node.js
- Express
- Sequelize
- PostgreSQL
- HTML
- CSS
- JavaScript (Fetch)

---

## Estructura del proyecto

```
peliculas-actores
│
├── db.js
├── models.js
├── server.js
│
└── public
    ├── index.html
    ├── styles.css
    └── app.js
```

---

## Instalación

1. Clonar el repositorio

```
git clone <url-del-repositorio>
```

2. Instalar dependencias

```
npm install
```

3. Configurar conexión a PostgreSQL en `db.js`

```
postgres://usuario:password@localhost:5432/base_datos
```

4. Ejecutar el servidor

```
nodemon server.js
```

o

```
npm start
```

---

## Endpoints

### Obtener películas con actores

```
GET /peliculas
```

### Crear película

```
POST /peliculas
```

### Obtener actores con películas

```
GET /actores
```

### Crear actor

```
POST /actores
```

### Asignar actor a película

```
POST /asignar-actor
```

Body ejemplo:

```
{
 "pelicula_id": 1,
 "actor_id": 2
}
```

---

## Funcionalidades

- Crear películas
- Crear actores
- Relacionar actores con películas
- Visualizar relaciones N–N
- Uso de transacciones con Sequelize
- Frontend simple con fetch()

---
