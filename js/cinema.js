document.getElementById("submitButton").addEventListener("click", (e) => {
    e.preventDefault();

    // Resetando estilos
    document.getElementById("movieName").style.borderColor = "#000";
    document.getElementById("duration").style.borderColor = "#000";

    const movieName = document.getElementById("movieName").value
    const duration = Number(document.getElementById("duration").value)

    if ( ! duration ){
        document.getElementById("duration").style.borderColor = "red";
        return;
    }

    let hours = duration;
    let minutes = 0;

    if ( duration > 60 ){
        hours = Math.floor(duration / 60);
        minutes = duration % 60;
    } else {
        hours = 0;
        minutes = duration;
    }

    const nomeFilme = document.createElement("h2");
    const valor = document.createElement("p");

    const conversao = `O filme possui ${hours > 0 ? `${hours} hora${hours > 1 ? "s": ""}`: ""} ${minutes > 0 && hours > 0 ? "e ": "" } ${ minutes > 0 ? `${minutes} minuto${minutes > 1 ? "s": ""}`: ""}`

    nomeFilme.innerText = movieName;
    valor.innerText = conversao;

    document.getElementById("movies").append(nomeFilme)
    document.getElementById("movies").append(valor)
    document.getElementById("movies").append( document.createElement("hr"))

    document.getElementById("movieName").value = "";
    document.getElementById("duration").value = "";
})
