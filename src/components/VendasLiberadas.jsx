import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

// Envolve a tela Novo Pedido: com as vendas bloqueadas, quem não é Admin vê só o aviso.
// A trava definitiva é no backend; se a consulta falhar, a tela abre e o servidor decide.
export default function VendasLiberadas({ children }) {
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [bloqueado, setBloqueado] = useState(null)

  useEffect(() => {
    if (isAdmin) return
    api.get('/configuracoes')
      .then((res) => setBloqueado(res.data.vendas_bloqueadas === 'true'))
      .catch(() => setBloqueado(false))
  }, [isAdmin])

  if (isAdmin || bloqueado === false) return children
  if (bloqueado === null) return <div className="p-6 text-center">Carregando...</div>

  return (
    <div className="p-6 max-w-2xl mx-auto text-center">
      <div className="bg-white rounded-lg shadow p-8">
        <div className="text-5xl mb-4">⏸️</div>
        <h1 className="text-xl font-bold mb-6 font-display">Vendas interrompidas momentaneamente.</h1>
        <button onClick={() => navigate('/dashboard')} className="bg-onforge-black text-white px-4 py-2 rounded hover:bg-black/80">
          Voltar ao Menu
        </button>
      </div>
    </div>
  )
}
