function fazerlogin() {

 const usuario = document.getElementById("usuario").value.trim();
 const senha = document.getElementById("senha").value.trim();

 

 if (usuario === "1" && senha === "2") {

  window.location.href = "/menu";

 } else {

  Swal.fire({
   icon: "error",
   title: "Erro",
   text: "Usuário ou senha incorretos"
  });

 }

}

function Excluir() {
    Swal.fire({
        title: "Tem certeza?",
        text: "Você não poderá reverter isso!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sim, excluir!",
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: "Excluído!",
                text: "O item foi removido com sucesso.",
                icon: "success"
            });
        }
    });
}

function adicionaritem(){

Swal.fire({
  title: "Item Adicionado!",
  icon: "success",
  draggable: true
});

}




