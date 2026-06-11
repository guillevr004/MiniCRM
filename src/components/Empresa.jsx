
function Empresa({ nombre, empresa, correo, eliminar }) {
  return (
    <div className="empresa">
      <h3>Familia Vergara & Asociados</h3>

      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Empresa:</strong> {empresa}</p>
      <p><strong>Correo:</strong> {correo}</p>

      <button onClick={eliminar}>
        Eliminar Registro
      </button>
    </div>
  )
}

export default Empresa