$("#registros").on("click", ".agregarProductoExistente", function () {
  $("#codigoProducto").val($(this).attr("cod"));
});

$(".registros").on("click", ".eliminarProducto", function () {
  $("#codigoProductoE").val($(this).attr("codigo"));
});
