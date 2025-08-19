const inputPreco = document.getElementById("number");
const inputPrecoTotal = document.getElementById("total");

function mudarPreco(opcao) {
    let y = parseInt(inputPreco.value);
    switch (opcao) {
        case "sobe":
            y++;
            inputPreco.value = y;
            break;

        case "desce":
            if (y > 0) {
                y--;
                inputPreco.value = y;
            }
            break;

        default:
            break;
    }
    let total = y * 300;
    inputPrecoTotal.innerHTML = "US$ " + total.toFixed(2);
}