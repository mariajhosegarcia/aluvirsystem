// Editar Metodo de Pago

$("#registros").on("click", ".editarMetodopago", function () {
    $("#codigoE").val($(this).attr("cod"));
    $("#nombreE").val($(this).attr("nombre"));
    $("#detalleE").val($(this).attr("detalle"));
  });
  
  
  // Eliminar Metodo de Pago
  
  $("#registros").on("click", ".eliminarMetodopago", function () {
    $("#codigoB").val($(this).attr("cod"));
  });
  