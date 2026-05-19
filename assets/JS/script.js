/*
  REGOLE
  - Continua quello che hai iniziato stamani in classe.
  - Niente eventi (li vediamo domani): chiama le funzioni dalla console o all'avvio.
  - Solo const/let, mai var. Solo querySelector/querySelectorAll per il DOM.
*/

const buttonElimina = document.createElement("button");
buttonElimina.textContent = "Elimina"

const lista = document.querySelector("#lista-task");
const contatore = document.querySelector("#contatore");

function aggiungiTask(testo, priorita) {
    const li = document.createElement("li");
    li.textContent = testo + "";
    li.classList.add(priorita);
    lista.appendChild(li);
    aggiornaContatore();
    li.innerHTML += '<button class="elimina">Elimina</button>'
    const badge = document.createElement("span");
    badge.classList.add("badge");
    badge.textContent = priorita;

}

function aggiornaContatore() {
    const tasks = lista.querySelectorAll("li");
    contatore.textContent = tasks.length;
}

aggiungiTask("Pagare bollette", "priorita-alta");
aggiungiTask("Studiare JavaScript", "priorita-media");
aggiungiTask("Comprare il pane", "priorita-bassa");
aggiungiTask("Chiamare il dentista", "priorita-alta");
aggiungiTask("Riposarsi", "priorita-bassa");


/* SCRIVI QUI LE TUE FUNZIONI:
   1. Modifica aggiungiTask per accettare priorita
   2. Aggiungi bottone Elimina su ogni task
   6. evidenzia(indice) / togliEvidenza(indice)
   7. data automatica nel task
   8. contaPerPriorita()
*/
