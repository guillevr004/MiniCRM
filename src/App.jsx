import {useState} from 'react'
import Empresa from './components/Empresa.jsx'
import './App.css'

function App() {
  const [nombre, setNombre] = useState("")
  const [empresa, setEmpresa] = useState("")
  const [correo, setCorreo] = useState("")
  const [empresas, setEmpresas] = useState([])

  function agregar(e){
    e.preventDefault()
    if (nombre.trim() === "" || empresa.trim() === "" || correo.trim() === "") return

    setEmpresas((prev)=>[...prev, {nombre, empresa, correo}])
    setNombre("")
    setEmpresa("")
    setCorreo("")
  }

  function eliminar(index){
    setEmpresas((prev)=>prev.filter((_, i)=>i!==index))
  }

  return (
    <div>
      <form onSubmit={agregar}>
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" />
        <input type="text" value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Empresa" />
        <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="Correo" />
        <button>🏦</button>
      </form>

      {empresas.map((emp, index) => (
        <Empresa
          key={index}
          nombre={emp.nombre}
          empresa={emp.empresa}
          correo={emp.correo}
          eliminar={() => eliminar(index)}
        />
      ))}
    </div>
  )
}

export default App