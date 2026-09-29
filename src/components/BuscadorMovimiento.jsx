export const BuscadorMovimiento = ({
  buscarDescripcion,
  buscarcategoria,
  buscarFecha,
  handleBuscarDescripcion,
  handleBuscarcategoria,
  handleBuscarFecha,
  categorias
}) => {
  const todasCategorias = [
    ...categorias.ingresos,
    ...categorias.gastos
  ]
  console.log("todasCategorias", todasCategorias)
  return (
    <div className="flex flex-col px-2 xl:flex-row lg:gap-2 lg:px-5 bg-zinc-800 h-fit justify-between  border-solid border-1 border-zinc-600  rounded-md   py-4">
      <div className="flex flex-col ">
        <label className="text-zinc-400 text-xs " htmlFor="descripcion">
          Buscar descripcion
        </label>
        <input
          className="border-solid border-1 border-zinc-600  rounded-md mt-2 py-1 px-1"
          type="text"
          placeholder="🔎 Escribe para buscar"
          name="descripcion"
          value={buscarDescripcion}
          onChange={handleBuscarDescripcion}
        />
      </div>
      <div className="flex flex-col ">
        <label className="text-zinc-400 text-xs" htmlFor="categoria">
          Categoria
        </label>
        <select
          className="border-solid border-1 border-zinc-600  rounded-md mt-2 py-1 w-35 bg-zinc-800"
          name="categoria"
          value={buscarcategoria}
          onChange={handleBuscarcategoria}
        >
          <option value="">Seleccione</option>
          {
            todasCategorias.map( valor => 
              <option key={valor.id} value={valor.nombre}>
                {valor.nombre}
              </option>
            ) 
          }

        </select>
      </div>
      <div className="flex flex-col ">
        <label className="text-zinc-400 text-xs" htmlFor="fecha">
          Fecha
        </label>
        <input
          className="border-solid border-1 border-zinc-600  rounded-md mt-2 py-1 w-35"
          type="date"
          placeholder="Seleccionar"
          name="fecha"
          value={buscarFecha}
          onChange={handleBuscarFecha}
        />
      </div>
    </div>
  );
};
