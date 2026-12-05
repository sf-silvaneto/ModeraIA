import React, { useState } from 'react'
import { Upload, FileText, CheckCircle, XCircle, AlertCircle, Lock as LockIcon, Layers, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { analisarLote } from '../services/api'
import { useTheme } from '../context/ThemeContext'

export default function BatchAnalysis() {
  const [files, setFiles] = useState([])
  const [mensagens, setMensagens] = useState([])
  const [resultados, setResultados] = useState([])
  const [carregando, setCarregando] = useState(false)
  const { isDark } = useTheme()

  const handleFileUpload = (e) => {
    const uploadedFiles = Array.from(e.target.files)
    if (!uploadedFiles || uploadedFiles.length === 0) return

    if (uploadedFiles.length > 5) {
      toast.error('Máximo de 5 arquivos permitidos')
      return
    }

    const invalidFiles = uploadedFiles.filter(f => f.type !== 'text/plain')
    if (invalidFiles.length > 0) {
      toast.error('Por favor, envie apenas arquivos .txt')
      return
    }

    setFiles(uploadedFiles)

    // Ler todos os arquivos
    const allMessages = []
    let loadedCount = 0

    uploadedFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = (event) => {
        const text = event.target.result
        const lines = text.split('\n').filter(line => line.trim())
        lines.forEach(line => {
          allMessages.push({ texto: line, arquivo: file.name })
        })
        loadedCount++

        if (loadedCount === uploadedFiles.length) {
          setMensagens(allMessages)
          toast.success(`${allMessages.length} mensagens carregadas de ${uploadedFiles.length} arquivo(s)`)
        }
      }
      reader.readAsText(file)
    })
  }

  const handleAnalyze = async () => {
    if (mensagens.length === 0) {
      toast.error('Nenhuma mensagem para analisar')
      return
    }

    if (mensagens.length > 50) {
      toast.error('Máximo de 50 mensagens por lote')
      return
    }

    setCarregando(true)
    try {
      const requests = mensagens.map(msg => ({ texto: msg.texto, persona: 'neutro' }))
      const response = await analisarLote(requests)
      setResultados(response.resultados || [])
      toast.success(`Análise concluída: ${response.analisadas}/${response.total}`)
    } catch (error) {
      toast.error(error.message || 'Erro ao analisar lote')
    } finally {
      setCarregando(false)
    }
  }

  const getStatusIcon = (status) => {
    if (status === 'Aprovado') return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
    if (status === 'Alerta de Tom') return <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
    if (status === 'Ofensivo') return <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
    return null
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aprovado':
        return isDark ? 'bg-green-900/20 border-green-600' : 'bg-green-50 border-green-500'
      case 'Alerta de Tom':
        return isDark ? 'bg-yellow-900/20 border-yellow-600' : 'bg-yellow-50 border-yellow-500'
      case 'Ofensivo':
        return isDark ? 'bg-red-900/20 border-red-600' : 'bg-red-50 border-red-500'
      default:
        return isDark ? 'bg-gray-800 border-gray-600' : 'bg-gray-50 border-gray-500'
    }
  }

  const estatisticas = {
    total: resultados.length,
    aprovadas: resultados.filter(r => r.sucesso && r.dados?.status === 'Aprovado').length,
    alertas: resultados.filter(r => r.sucesso && r.dados?.status === 'Alerta de Tom').length,
    ofensivas: resultados.filter(r => r.sucesso && r.dados?.status === 'Ofensivo').length,
    erros: resultados.filter(r => !r.sucesso).length
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="space-y-6">
        {/* Upload */}
        <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-300">
          <div className="flex flex-col items-center">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-4">
              <Upload className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <label className="cursor-pointer">
              <span className="text-blue-600 dark:text-blue-400 font-semibold hover:underline transition">
                Clique para enviar até 5 arquivos .txt
              </span>
              <input
                type="file"
                accept=".txt"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
              Cada linha de cada arquivo será uma mensagem separada
            </p>
          </div>
        </div>

        {/* Arquivos carregados */}
        {files.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500 dark:bg-blue-600 rounded-lg">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-blue-900 dark:text-blue-100">
                {files.length} arquivo(s) carregado(s)
              </span>
            </div>
            {files.map((file, index) => (
              <div key={index} className="p-3 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                  {file.name}
                </p>
              </div>
            ))}
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total: {mensagens.length} mensagens
            </p>
          </div>
        )}

        {/* Botão analisar */}
        {mensagens.length > 0 && (
          <button
            onClick={handleAnalyze}
            disabled={carregando}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white font-semibold rounded-xl
                     hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-blue-700 disabled:from-gray-400 dark:disabled:from-gray-600 disabled:to-gray-400 dark:disabled:to-gray-600
                     transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:shadow-sm"
          >
            {carregando ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analisando...
              </>
            ) : (
              <>
                <Layers className="w-5 h-5" />
                Analisar Lote
              </>
            )}
          </button>
        )}

        {/* Estatísticas */}
        {resultados.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="p-5 bg-gray-100 dark:bg-slate-800 rounded-xl text-center shadow-sm">
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{estatisticas.total}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Total</p>
            </div>
            <div className="p-5 bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900/20 dark:to-green-800/20 rounded-xl text-center shadow-sm">
              <p className="text-3xl font-bold text-green-900 dark:text-green-100">{estatisticas.aprovadas}</p>
              <p className="text-xs text-green-700 dark:text-green-300 font-medium">Aprovadas</p>
            </div>
            <div className="p-5 bg-gradient-to-br from-yellow-100 to-yellow-50 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl text-center shadow-sm">
              <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100">{estatisticas.alertas}</p>
              <p className="text-xs text-yellow-700 dark:text-yellow-300 font-medium">Alertas</p>
            </div>
            <div className="p-5 bg-gradient-to-br from-red-100 to-red-50 dark:from-red-900/20 dark:to-red-800/20 rounded-xl text-center shadow-sm">
              <p className="text-3xl font-bold text-red-900 dark:text-red-100">{estatisticas.ofensivas}</p>
              <p className="text-xs text-red-700 dark:text-red-300 font-medium">Ofensivas</p>
            </div>
            <div className="p-5 bg-gray-200 dark:bg-slate-700 rounded-xl text-center shadow-sm">
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{estatisticas.erros}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Erros</p>
            </div>
          </div>
        )}

        {/* Resultados */}
        {resultados.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Resultados</h3>
            {resultados.map((r, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border-l-4 shadow-lg ${r.sucesso ? getStatusColor(r.dados?.status) : 'bg-gray-100 dark:bg-slate-800 border-gray-400'}`}
              >
                <div className="flex items-start gap-3 mb-4">
                  {r.sucesso && getStatusIcon(r.dados?.status)}
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">
                      Mensagem {index + 1}
                      {mensagens[index]?.arquivo && (
                        <span className="ml-2 text-xs text-blue-600 dark:text-blue-400">
                          ({mensagens[index].arquivo})
                        </span>
                      )}
                    </p>
                    {r.sucesso ? (
                      <>
                        <p className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {r.dados.status}
                        </p>
                      </>
                    ) : (
                      <p className="text-red-600 dark:text-red-400 text-sm font-medium">
                        Erro: {r.erro}
                      </p>
                    )}
                  </div>
                </div>
                {r.sucesso && (
                  <div className="space-y-4">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        Categoria
                      </p>
                      <p className="font-bold text-lg text-gray-900 dark:text-white">
                        {r.dados.categoria}
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                        Diagnóstico
                      </p>
                      <p className="font-bold text-lg text-gray-900 dark:text-white">
                        {r.dados.diagnostico === 'Sim'
                          ? '❌ Sim, há problemas'
                          : r.dados.diagnostico === 'Não'
                          ? '✅ Não, está OK'
                          : '⚠️ Alerta - Pode haver problemas'}
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        Justificativa
                      </p>
                      <p className="text-gray-900 dark:text-white leading-relaxed">
                        {r.dados.justificativa}
                      </p>
                    </div>

                    {r.dados.acao && (
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 p-5 rounded-xl shadow-xl border border-blue-400 dark:border-blue-500">
                        <p className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                          <Zap className="w-5 h-5" />
                          Sugestão de Reescrita
                        </p>
                        <p className="text-white italic text-lg leading-relaxed">
                          "{r.dados.acao}"
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
