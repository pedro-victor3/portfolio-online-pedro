/*
========================================
VALIDAÇÃO DO FORMULÁRIO
========================================
*/


// Pegando o formulário pelo ID

const formulario = document.getElementById("formContato");



/*
Só executa se existir formulário
Evita erro nas outras páginas
*/

if(formulario){



formulario.addEventListener("submit", function(event){



// Impede atualização da página

event.preventDefault();



let nome =
document.getElementById("nome").value;



let email =
document.getElementById("email").value;



let mensagem =
document.getElementById("mensagem").value;



let resultado =
document.getElementById("resultado");





/*
Validação dos campos vazios
*/


if(nome === "" || email === "" || mensagem === ""){


resultado.innerHTML =
"❌ Preencha todos os campos!";


resultado.style.color="red";


return;

}





/*
Validação do formato do email

Exemplo válido:

usuario@gmail.com

*/

let formatoEmail =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;



if(!formatoEmail.test(email)){


resultado.innerHTML =
"❌ Digite um email válido!";


resultado.style.color="red";


return;

}





/*
SIMULAÇÃO DE ENVIO

Aqui futuramente entraria
uma API ou servidor.

*/

alert(
"Mensagem enviada com sucesso!"
);





// Limpa os campos

formulario.reset();



resultado.innerHTML =
"✅ Obrigado pelo contato!";



resultado.style.color="green";



});

}



/*
========================================
TEMA CLARO E ESCURO
========================================
*/


const botaoTema =
document.getElementById("tema");



if(botaoTema){



botaoTema.addEventListener("click", function(){



document.body.classList.toggle("claro");



});


}







/*
========================================
MENU RESPONSIVO
========================================
*/


const botaoMenu =
document.getElementById("btnMenu");


const menu =
document.getElementById("menu");



if(botaoMenu){



botaoMenu.addEventListener("click", function(){


menu.classList.toggle("mostrar");


});


}