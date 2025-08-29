document.getElementById("submitButton").addEventListener("click", (e) => {
    e.preventDefault();

    // Resetando estilos
    document.getElementById("result").innerText = ""
    document.getElementById("resultMedia").innerText = ""
    document.getElementById("firstGrade").style.borderColor = "#000";
    document.getElementById("secondGrade").style.borderColor = "#000";

    const firstGrade = Number(document.getElementById("firstGrade").value);
    const secondGrade = Number(document.getElementById("secondGrade").value)

    if ( ! firstGrade ){
        document.getElementById("firstGrade").style.borderColor = "red";
    }

    if ( ! secondGrade ){
        document.getElementById("secondGrade").style.borderColor = "red";
    }

    if ( ! firstGrade || ! secondGrade ){
        return;
    }

    const media = ( ( firstGrade + secondGrade) / 2 ).toFixed(2);

    document.getElementById("resultMedia").innerText = `A média calculada é ${ media }`
    document.getElementById("result").innerText = `O aluno está ${ media >= 7 ? "Aprovado": media >= 5 ? "Em Recuperação": "Reprovado"}`
    document.getElementById("result").style.color = media >= 7 ? "green": media >= 4 ? "blue": "red"
})