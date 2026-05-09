let latitude = "";
function atualizarLista(){

    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    coletas.forEach((item, index)=>{

        lista.innerHTML += `
        <div class="item">
        <b>${item.amostra}</b><br>
        Ponto: ${item.ponto}<br>
        Profundidade: ${item.profundidade} cm<br>
        Lat: ${item.latitude}<br>
        Lon: ${item.longitude}<br>
        ${item.data}
        </div>
        `;

    });
}

function limparCampos(){

    document.getElementById("codigo").value = "";
    document.getElementById("amostra").value = "";
    document.getElementById("ponto").value = "";
    document.getElementById("profundidade").value = "";
    document.getElementById("salinidade").value = "";
    document.getElementById("temperatura").value = "";
    document.getElementById("observacao").value = "";

}

function exportarCSV(){

    let csv = "Amostra,Ponto,Profundidade,Salinidade,Temperatura,Latitude,Longitude,Data,Observacao\n";

    coletas.forEach((item)=>{

        csv += `${item.amostra},${item.ponto},${item.profundidade},${item.salinidade},${item.temperatura},${item.latitude},${item.longitude},${item.data},${item.observacao}\n`;

    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "coletas_manguezal.csv";

    link.click();
}

if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js');
}

atualizarLista();