document.getElementById("submitButton").addEventListener("click", (e) => {
    e.preventDefault();

    // Resetando estilos
    document.getElementById("result").innerText = ""
    document.getElementById("product").style.borderColor = "#000";
    document.getElementById("price").style.borderColor = "#000";

    const productName = document.getElementById("product").value
    const price = Number(document.getElementById("price").value)

    if ( ! price ){
        document.getElementById("price").style.borderColor = "red";
        return;
    }

    document.getElementById("result").innerText = `Leve ${ ! productName ? "duas unidades" : `duas unidades de ${productName}`} por apenas R$ ${Math.floor(price * 2)}`
})