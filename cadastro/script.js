var nome, classe, categoria, plu;
var lista = [];

const resultado = document.getElementById("resultado");
const divisao = document.getElementById("divisao");

document.getElementById("startBtn").addEventListener("click", function () {
    iniciarLeitor();
});

function iniciarLeitor() {
    Quagga.init({
        inputStream: {
            name: "Live",
            type: "LiveStream",
            target: document.querySelector('#camera'),
            constraints: {
                facingMode: "environment" // Câmera traseira do celular
            }
        },
        decoder: {
            readers: [
                //"code_128_reader",
                "ean_reader",
                //"ean_8_reader",
                //"upc_reader",
                //"upc_e_reader",
                //"code_39_reader"
            ]
        }
    }, function (erro) {
        if (erro) {
            console.error(erro);
            alert("Erro ao iniciar câmera.");
            return;
        }
        Quagga.start();
    });

    // Quando detectar o código
    Quagga.onDetected(function (data) {
        const codigo = data.codeResult.code;
        console.log("Código detectado:", codigo);

        resultado.value = codigo;

        // Para evitar múltiplas leituras repetidas
        Quagga.stop();
    });
}

document.getElementById("mercearia").addEventListener("change", () => {
    divisao.innerHTML = `<option value="" disabled selected>Selecione a divisão</option>`;
    divisao.innerHTML += `
        <optgroup id="mercearia-group">
            <option value="liquida">Líquida</option>
            <option value="limpeza">Limpeza/Descartáveis</option>
            <option value="complementar">Merc. Complementar</option>
            <option value="perfumaria">Perfumaria</option>
            <option value="basica">Mercearia Básica</option>
        </optgroup>
    `;
});

document.getElementById("pereciveis").addEventListener("change", () => {
    divisao.innerHTML = `<option value="" disabled selected>Selecione a divisão</option>`;
    divisao.innerHTML += `
        <optgroup id="pereciveis-group">
            <option value="flv">FLV</option>
            <option value="carnes">Carnes</option>
            <option value="complementar">Perec. complementar</option>
            <option value="padaria">Padaria e Rotisserie</option>
            <option value="peixaria">Peixaria</option>
        </optgroup>
    `;
});

document.getElementById("enviar").addEventListener("click", () => {
    plu = resultado.value;
    classe = document.querySelector('input[name="modo"]:checked').value;
    categoria = divisao.value;

    if (plu.trim() === "") {
        alert("Passe um produto primeiro.");
    } else {
        nome = prompt("Digite o nome do produto.");

        lista.push([nome, plu, classe, categoria]);
        resultado.value = "";
    }
});

document.getElementById("salvar").addEventListener("click", () => {
    const destinatario = "teamofpeas@gmail.com";
    const assunto = "Add novos produtos";
    let corpo = "";

    for (let i = 0; i < lista.length; i++) {
        corpo += `${lista[i][0]};${lista[i][1]};${lista[i][2]};${lista[i][3]}\n`;
    }

    const link = `mailto:${destinatario}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    window.location.href = link;
});