let sistemaBloqueado = false;
let tempoSuperaquecido = 0;
let loopSensor = null;

function validarAcesso() {
    if (sistemaBloqueado) return;

    const inputNome = document.getElementById("operador-nome").value.trim();
    const msgLogin = document.getElementById("login-msg");
    const painelPrincipal = document.getElementById("main-panel");

    if (inputNome === "") {
        msgLogin.className = "error-msg";
        msgLogin.innerText = "ERRO: O nome do operador não pode estar vazio.";
        painelPrincipal.classList.add("disabled-panel"); 
    } else {
        msgLogin.className = "success-msg";
        msgLogin.innerText = `Acesso Liberado. Operador: ${inputNome}`;
        painelPrincipal.classList.remove("disabled-panel"); 
        
        gerarListaMaquinas();
        ligarSensorTermico();
    }
}

function gerarListaMaquinas() {
    const select = document.getElementById("select-maquinas");
    
    select.innerHTML = '<option value="">-- Escolha uma Máquina --</option>';

    const tiposMaquinas = ["Prensa Industrial", "Torno Mecânico", "Centro de Usinagem CNC", "Braço Robotizado", "Injetora de Plástico"];

    for (let i = 0; i < tiposMaquinas.length; i++) {
        let option = document.createElement("option");
        option.value = `maq_${i + 1}`;
        option.innerText = `${tiposMaquinas[i]} ${i + 1}`;
        select.appendChild(option);
    }
}

function verificarStatus(maquina) {
    switch (maquina) {
        case "maq_1":
            return "Em operação normal - Carga de trabalho a 75%.";
        case "maq_2":
            return "Manutenção necessária - Troca de fluido agendada.";
        case "maq_3":
            return "Em operação normal - Aguardando próximo lote de peças.";
        case "maq_4":
            return "Desligada - Aguardando comandos da central de montagem.";
        case "maq_5":
            return "ALERTA: Calibração pendente no eixo de pressão.";
        default:
            return "Aguardando seleção de máquina...";
    }
}

function atualizarStatusMaquina() {
    const codMaquina = document.getElementById("select-maquinas").value;
    const campoStatus = document.getElementById("maquina-status");
    campoStatus.innerText = verificarStatus(codMaquina);
}

function ligarSensorTermico() {
    if (loopSensor) clearInterval(loopSensor);

    loopSensor = setInterval(() => {
        if (sistemaBloqueado) return;

        const temperatura = Math.floor(Math.random() * (110 - 30 + 1)) + 30;
        
        const visorTemp = document.getElementById("temp-valor");
        const statusSensor = document.getElementById("sensor-status");

        visorTemp.innerText = temperatura;

        if (temperatura < 50) {
            statusSensor.innerText = "Status: Normal";
            statusSensor.className = "status-msg normal";
            visorTemp.className = "normal";
            tempoSuperaquecido = 0; 
        } 
        else if (temperatura >= 50 && temperatura <= 80) {
            statusSensor.innerText = "Status: Alerta de Aquecimento";
            statusSensor.className = "status-msg alerta";
            visorTemp.className = "alerta";
            tempoSuperaquecido = 0; 
        } 
        else {
            statusSensor.innerText = "STATUS: PERIGO - SUPERAQUECIMENTO!";
            statusSensor.className = "status-msg perigo";
            visorTemp.className = "perigo";

            if (temperatura > 95) {
                tempoSuperaquecido += 1; 
                if (tempoSuperaquecido >= 5) {
                    dispararParadaEmergencia();
                }
            } else {
                tempoSuperaquecido = 0; 
            }
        }
    }, 1000); 
}

function dispararParadaEmergencia() {
    sistemaBloqueado = true;
    clearInterval(loopSensor);
    
    alert("🚨 PARADA DE EMERGÊNCIA ATIVADA! O sistema superaqueceu por mais de 5 segundos.");
    
    document.getElementById("main-panel").classList.add("disabled-panel");
    document.getElementById("login-section").classList.add("disabled-panel");
    
    const statusSensor = document.getElementById("sensor-status");
    statusSensor.innerText = "SISTEMA BLOQUEADO TOTALMENTE. REINICIE A PÁGINA.";
    statusSensor.className = "status-msg perigo";
}

function paradaManual() {
    dispararParadaEmergencia();
}