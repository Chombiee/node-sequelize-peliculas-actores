import express from "express";
import cors from "cors";
import { sequelize } from "./db.js";
import { Pelicula, Actor, PeliculasActores } from "./models.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

sequelize.sync().then(() => {
  console.log("Base de datos sincronizada");
});

app.get("/peliculas", async (req, res) => {

  const peliculas = await Pelicula.findAll({
    include: {
      model: Actor,
      through: { attributes: [] }
    }
  });

  res.json(peliculas);
});

app.post("/peliculas", async (req, res) => {

  const { titulo, anio } = req.body;

  const pelicula = await Pelicula.create({
    titulo,
    anio
  });

  res.json(pelicula);
});

app.get("/actores", async (req, res) => {

  const actores = await Actor.findAll({
    include: {
      model: Pelicula,
      through: { attributes: [] }
    }
  });

  res.json(actores);
});

app.post("/actores", async (req, res) => {

  const { nombre, fecha_nacimiento } = req.body;

  const actor = await Actor.create({
    nombre,
    fecha_nacimiento
  });

  res.json(actor);
});

app.post("/asignar-actor", async (req, res) => {

  const { pelicula_id, actor_id } = req.body;

  try {

    await sequelize.transaction(async (t) => {

      await PeliculasActores.create(
        { pelicula_id, actor_id },
        { transaction: t }
      );

    });

    res.json({ mensaje: "Actor asignado correctamente" });

  } catch (error) {

    res.status(500).json({ error: "Error en la asignación" });

  }
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});