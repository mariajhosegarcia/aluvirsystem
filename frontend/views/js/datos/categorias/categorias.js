// Editar Categoria

$("#registros").on("click", ".editarCategoria", function () {
  $("#codigoE").val($(this).attr("cod"));
  $("#nombreE").val($(this).attr("nombre"));
  $("#detalleE").val($(this).attr("detalle"));
});


// Eliminar Categoria

$("#registros").on("click", ".eliminarCategoria", function () {
  $("#codigoB").val($(this).attr("cod"));
});
