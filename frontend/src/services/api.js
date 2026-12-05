import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const analisarMensagem = async (texto, persona = 'neutro') => {
  try {
    const response = await api.post('/analise', {
      texto,
      persona
    })

    if (!response.data.sucesso) {
      throw new Error(response.data.mensagem || 'Erro na análise')
    }

    return response.data
  } catch (error) {
    if (error.response?.status === 400) {
      throw new Error(error.response.data.detail || 'Entrada inválida')
    }
    if (error.response?.status === 500) {
      throw new Error('Erro no servidor. Tente novamente.')
    }
    throw new Error(error.message || 'Erro ao conectar com a API')
  }
}

export const verificarSaude = async () => {
  try {
    const response = await api.get('/health')
    return response.data
  } catch (error) {
    throw new Error('API indisponível')
  }
}

export const analisarLote = async (mensagens) => {
  try {
    const response = await api.post('/analise/lote', mensagens)
    return response.data
  } catch (error) {
    throw new Error(error.message || 'Erro ao analisar lote')
  }
}
