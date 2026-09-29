import { ResumenMovimientos } from "../components/ResumenMovimientos";
import { MovimientoForm } from "../components/MovimientoForm";
import { BuscadorMovimiento } from "../components/BuscadorMovimiento";
import { MovimientoTable } from "../components/MovimientoTable";
import { useMovimientos } from "../hooks/useMovimientos";
import { useEffect, useState } from "react";
import { useFormularioMovimiento } from "../hooks/useFormularioMovimiento";

export const Movimientos = () => {

  const categorias = {
  ingresos: [{id:1, nombre: "Salario"}, {id:2, nombre: "Freelance"}, {id:3, nombre: "Inversiones"}, {id:4, nombre: "Ventas"}, {id:5, nombre: "Otros ingresos"}],
  gastos: [
    {id: 6, nombre: "Vivienda"},
    {id: 7, nombre: "Comida"},
    {id: 8, nombre: "Pasaje"},
    {id: 9, nombre: "Salud"},
    {id: 10, nombre: "Otros gastos"},
  ],
};

  const {
    listaMovimientos,
    editarMovimiento,
    eliminarMovimiento,
    agregarMovimiento,
  } = useMovimientos();
  const { form, setForm, handleInputChange } = useFormularioMovimiento();

  const [buscarDescripcion, setBuscarDescripcion] = useState("")
  const [buscarcategoria, setBuscarcategoria] = useState("")
  const [buscarFecha, setBuscarFecha] = useState("")
  const listaFiltrada = listaMovimientos.filter(valor =>{
    const descripcion = valor.descripcion.toLowerCase()
    const categoria = valor.categoria.toLowerCase()
    const fecha = valor.fecha


    console.log("valor local",typeof(descripcion), "valor input", typeof(buscarDescripcion))

    const cumpleDes = 
    !buscarDescripcion || descripcion.includes(buscarDescripcion.toLowerCase())
    
    const cumpleCat  =
    !buscarcategoria || categoria.includes(buscarcategoria.toLowerCase())
    
    const cumpleFecha = 
    !buscarFecha || fecha === buscarFecha
    return cumpleDes && cumpleCat && cumpleFecha
  })

  const handleBuscarDescripcion = (e) =>{
    setBuscarDescripcion(e.target.value)
  }
  const handleBuscarcategoria = (e) =>{
    setBuscarcategoria(e.target.value)
  }
  const handleBuscarFecha = (e) =>{
    setBuscarFecha(e.target.value)
  }
  

  const [idEditando, setIdEditando] = useState(null);

  const handleGuardarDatos = (e) => {
    e.preventDefault();
    console.log(form);
    if (idEditando) {
      editarMovimiento(form);
    } else {
      agregarMovimiento(form);
    }
    setIdEditando(null);
    setForm({
      tipo: "ingreso",
      categoria: "",
      descripcion: "",
      monto: "",
      fecha: "",
    });
  };

  const handleEditarMovimiento = (id) => {
    setIdEditando(id);
    const edit = listaMovimientos.find((valor) => valor.id === id);
    if (edit) {
      setForm(edit);
    }
  };

  useEffect(() => {
    localStorage.setItem("movimiento", JSON.stringify(listaMovimientos));
  }, [listaMovimientos]);

  return (
    <div className="flex flex-col justify-between gap-10 w-full md:mr-20 md:ml-50 pb-20 md:pb-0">
      <ResumenMovimientos
        listaMovimientos={listaMovimientos}
      ></ResumenMovimientos>
      <div className="flex flex-col lg:flex-row justify-between w-full gap-2 xl:gap-10 ">
        <MovimientoForm
          form={form}
          handleGuardarDatos={handleGuardarDatos} 
          handleInputChange={handleInputChange}
          categorias = {categorias}
        ></MovimientoForm>
        <div className="flex flex-col w-full">
          <BuscadorMovimiento 
          buscarDescripcion= {buscarDescripcion}
          buscarcategoria = {buscarcategoria}
          buscarFecha = {buscarFecha}
          handleBuscarDescripcion= {handleBuscarDescripcion}
          handleBuscarcategoria = {handleBuscarcategoria}
          handleBuscarFecha = { handleBuscarFecha}
          listaFiltrada = {listaFiltrada}
          categorias ={categorias}
          ></BuscadorMovimiento>
          <MovimientoTable
            listaMovimientos={listaMovimientos}
            editarMovimientos={editarMovimiento}
            eliminarMovimiento={eliminarMovimiento}
            handleEditarMovimiento = {handleEditarMovimiento}
            listaFiltrada = {listaFiltrada}
          ></MovimientoTable>
        </div>
      </div>
    </div>
  );
};
