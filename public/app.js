const API = "http://localhost:3000";

window.onload = () =>{
cargarPeliculas();
cargarActores();
cargarSelects();
};



async function cargarPeliculas(){

const res = await fetch(`${API}/peliculas`);
const data = await res.json();

const lista = document.getElementById("listaPeliculas");

lista.innerHTML="";

data.forEach(p=>{

const li = document.createElement("li");

li.innerHTML = `
<strong>${p.titulo} (${p.anio})</strong>
<br>
Actores:
<ul>
${p.Actors?.map(a=>`<li>${a.nombre}</li>`).join("") || "Sin actores"}
</ul>
`;

lista.appendChild(li);

});

}



async function cargarActores(){

const res = await fetch(`${API}/actores`);
const data = await res.json();

const lista = document.getElementById("listaActores");

lista.innerHTML="";

data.forEach(a=>{

const li = document.createElement("li");

li.innerHTML = `
<strong>${a.nombre}</strong>
<br>
Películas:
<ul>
${a.Peliculas?.map(p=>`<li>${p.titulo}</li>`).join("") || "Sin películas"}
</ul>
`;

lista.appendChild(li);

});

}



async function cargarSelects(){

const peliculas = await fetch(`${API}/peliculas`).then(r=>r.json());
const actores = await fetch(`${API}/actores`).then(r=>r.json());

const selectPeliculas = document.getElementById("peliculaSelect");
const selectActores = document.getElementById("actorSelect");

selectPeliculas.innerHTML="";
selectActores.innerHTML="";

peliculas.forEach(p=>{

const option = document.createElement("option");

option.value = p.id;
option.textContent = p.titulo;

selectPeliculas.appendChild(option);

});

actores.forEach(a=>{

const option = document.createElement("option");

option.value = a.id;
option.textContent = a.nombre;

selectActores.appendChild(option);

});

}



async function crearPelicula(){

const titulo = document.getElementById("titulo").value;
const anio = document.getElementById("anio").value;

await fetch(`${API}/peliculas`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({titulo, anio})
});

alert("Película creada");

cargarPeliculas();
cargarSelects();

}



async function crearActor(){

const nombre = document.getElementById("nombre").value;
const fecha = document.getElementById("fecha").value;

await fetch(`${API}/actores`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
nombre,
fecha_nacimiento: fecha
})
});

alert("Actor creado");

cargarActores();
cargarSelects();

}



async function asignarActor(){

const pelicula_id = document.getElementById("peliculaSelect").value;
const actor_id = document.getElementById("actorSelect").value;

await fetch(`${API}/asignar-actor`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
pelicula_id,
actor_id
})
});

alert("Actor asignado correctamente");

cargarPeliculas();
cargarActores();

}