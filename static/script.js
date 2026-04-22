const form = document.getElementById("formulaire");
const galerie = document.getElementById("contenu");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const titre = document.getElementById("titre").value;
  const fichier = document.getElementById("fichier").files[0];

  if (!fichier) return;

  const url = URL.createObjectURL(fichier);

  const carte = document.createElement("div");
  carte.classList.add("carte");

  const h3 = document.createElement("h3");
  h3.textContent = titre;
  carte.appendChild(h3);

  if (fichier.type.startsWith("image")) {
    const img = document.createElement("img");
    img.src = url;
    carte.appendChild(img);
  } else if (fichier.type.startsWith("video")) {
    const video = document.createElement("video");
    video.src = url;
    video.controls = true;
    carte.appendChild(video);
  }

  galerie.prepend(carte);
  form.reset();
});