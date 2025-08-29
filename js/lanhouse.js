document.getElementById("submitButton").addEventListener("click", (e) => {
    e.preventDefault();

    // Resetando estilos
    document.getElementById("result").innerText = ""
    document.getElementById("usePrice").style.borderColor = "#000";
    document.getElementById("time").style.borderColor = "#000";

    const usePrice = Number(document.getElementById("usePrice").value);
    const time = Number(document.getElementById("time").value)

    if ( ! usePrice ){
        document.getElementById("usePrice").style.borderColor = "red";
    }

    if ( ! time ){
        document.getElementById("time").style.borderColor = "red";
    }

    if ( ! usePrice || ! time ){
        return;
    }

    document.getElementById("result").innerText = `O valor total por ${time} ${time > 1 ? "minutos": "minuto"} é de R$ ${ (usePrice * Math.ceil( time / 15)).toFixed(2)}`
})