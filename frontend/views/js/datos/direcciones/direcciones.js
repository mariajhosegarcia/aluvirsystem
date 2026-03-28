// Editar Direccion

$("#registros").on("click", ".editarDireccion", function () {
    $("#codigoE").val($(this).attr("cod"));
    $("#cod_clienteE").val($(this).attr("cod_cliente"));
    $("#departamentoE").val($(this).attr("departamento"));
    $("#municipioE").val($(this).attr("municipio"));
    $("#ciudadE").val($(this).attr("ciudad"));
    $("#coloniaE").val($(this).attr("colonia"));
    $("#detalleE").val($(this).attr("detalle"));
  });
  
  
  // Eliminar Direccion
  
  $("#registros").on("click", ".eliminarDireccion", function () {
    $("#codigoB").val($(this).attr("cod"));
  });
  