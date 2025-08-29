document.getElementById("submitButton").addEventListener("click", (e) => {
    e.preventDefault();

    // Resetando estilos
    document.getElementById("result").innerText = ""
    document.getElementById("resultPow").innerText = ""
    document.getElementById("firstNumber").style.borderColor = "#000";
    document.getElementById("secondNumber").style.borderColor = "#000";

    const firstNumber = Number(document.getElementById("firstNumber").value)
    const secondNumber = Number(document.getElementById("secondNumber").value)

    if ( ! firstNumber ){
        document.getElementById("firstNumber").style.borderColor = "red";
    }

    if ( ! secondNumber ){
        document.getElementById("secondNumber").style.borderColor = "red";
    }

    if ( ! firstNumber || ! secondNumber ){
        return;
    }

    const resultado = firstNumber + secondNumber;
    document.getElementById("result").innerText = `O resultado é ${resultado}`
    document.getElementById("resultPow").innerText = `O resultado da potência é ${Math.pow(firstNumber, secondNumber)}`
})