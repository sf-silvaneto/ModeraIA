import React, { useState } from 'react'
import { AlertCircle, CheckCircle, XCircle, Zap, Copy, Share2, Download, Lock as LockIcon, Shield, ClipboardCopy } from 'lucide-react'
import toast from 'react-hot-toast'
import { analisarMensagem } from '../services/api'
import { useTheme } from '../context/ThemeContext'

export default function AnaliseForm() {
  const [texto, setTexto] = useState('')
  const [persona, setPersona] = useState('neutro')
  const [resultado, setResultado] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const { isDark } = useTheme

  const handleCopy = () => {
    if (!resultado?.dados.acao) return
    navigator.clipboard.writeText(resultado.dados.acao)
    toast.success('Sugestão copiada!')
  }

  const handleShare = async () => {
    if (!resultado) return
    const text = `Análise ModeraIA:\n\nStatus: ${resultado.dados.status}\nCategoria: ${resultado.dados.categoria}\nJustificativa: ${resultado.dados.justificativa}\n\nSugestão: ${resultado.dados.acao || 'Nenhuma'}`
    try {
      await navigator.share({ text })
      toast.success('Compartilhado!')
    } catch {
      toast.error('Não foi possível compartilhar')
    }
  }

  const handleDownloadPDF = () => {
    if (!resultado) return
    const text = `=== Análise ModeraIA ===\n\nStatus: ${resultado.dados.status}\nCategoria: ${resultado.dados.categoria}\nDiagnóstico: ${resultado.dados.diagnostico}\n\nJustificativa:\n${resultado.dados.justificativa}\n\nSugestão de Reescrita:\n${resultado.dados.acao || 'Nenhuma'}\n\n=== Fim do Relatório ===`
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'analise-moderia.txt'
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Relatório baixado!')
  }

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText()
      const newText = texto + clipboardText

      if (newText.length > 5000) {
        const remaining = 5000 - texto.length
        if (remaining > 0) {
          setTexto(prev => prev + clipboardText.substring(0, remaining))
          toast.success(`Texto colado! (${remaining} caracteres adicionados)`)
        } else {
          toast.error('Limite de 5.000 caracteres atingido. Use a análise em lote para textos maiores.')
        }
      } else {
        setTexto(prev => prev + clipboardText)
        toast.success('Texto colado!')
      }
    } catch (error) {
      toast.error('Não foi possível colar do clipboard')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!texto.trim()) {
      toast.error('Por favor, insira uma mensagem')
      return
    }

    if (texto.length > 5000) {
      toast.error('Mensagem muito longa (máximo 5000 caracteres)')
      return
    }

    setCarregando(true)

    try {
      const data = await analisarMensagem(texto, persona)
      setResultado(data)
      toast.success('Análise concluída!')
    } catch (error) {
      toast.error(error.message || 'Erro ao analisar')
      setResultado(null)
    } finally {
      setCarregando(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aprovado':
        return isDark
          ? 'bg-gradient-to-br from-green-900 to-green-800 border-green-500 shadow-green-500/20'
          : 'bg-gradient-to-br from-green-50 to-emerald-100 border-green-500 shadow-green-500/20'
      case 'Alerta de Tom':
        return isDark
          ? 'bg-gradient-to-br from-amber-900 to-amber-800 border-amber-500 shadow-amber-500/20'
          : 'bg-gradient-to-br from-amber-50 to-yellow-100 border-amber-500 shadow-amber-500/20'
      case 'Ofensivo':
        return isDark
          ? 'bg-gradient-to-br from-red-900 to-red-800 border-red-500 shadow-red-500/20'
          : 'bg-gradient-to-br from-red-50 to-rose-100 border-red-500 shadow-red-500/20'
      default:
        return isDark
          ? 'bg-gradient-to-br from-slate-800 to-slate-700 border-slate-500 shadow-slate-500/20'
          : 'bg-gradient-to-br from-gray-50 to-gray-100 border-gray-500 shadow-gray-500/20'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Aprovado':
        return <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
      case 'Alerta de Tom':
        return <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
      case 'Ofensivo':
        return <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
      default:
        return <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
    }
  }

  const LoadingSkeleton = () => (
    <div className="mt-8 p-6 rounded-xl border-2 border-gray-200 dark:border-slate-700">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-6 h-6 bg-gray-300 dark:bg-slate-600 rounded-full animate-shimmer" />
        <div className="h-6 bg-gray-300 dark:bg-slate-600 rounded w-32 animate-shimmer" />
      </div>
      <div className="space-y-4">
        <div className="h-4 bg-gray-300 dark:bg-slate-600 rounded w-24 animate-shimmer" />
        <div className="h-4 bg-gray-300 dark:bg-slate-600 rounded w-48 animate-shimmer" />
        <div className="h-4 bg-gray-300 dark:bg-slate-600 rounded w-full animate-shimmer" />
        <div className="h-4 bg-gray-300 dark:bg-slate-600 rounded w-3/4 animate-shimmer" />
      </div>
    </div>
  )

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6" role="form" aria-label="Formulário de análise de mensagem">
        {/* Input */}
        <div className="space-y-2">
          <label htmlFor="mensagem-input" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            Mensagem a Analisar
          </label>
          <div className="relative">
            <textarea
              id="mensagem-input"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Digite ou cole sua mensagem aqui..."
              className="w-full h-36 p-4 pr-12 border-2 border-gray-200 dark:border-slate-700 rounded-xl
                       bg-white dark:bg-slate-800 text-gray-900 dark:text-white
                       focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20
                       resize-none transition-all duration-300 shadow-sm"
              maxLength={5000}
              aria-describedby="char-count"
              aria-required="true"
            />
            <button
              type="button"
              onClick={handlePaste}
              className="absolute right-3 top-3 p-2 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
              title="Colar do clipboard"
              aria-label="Colar do clipboard"
            >
              <ClipboardCopy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
          <div className="flex justify-between items-center">
            <p id="char-count" className="text-xs text-gray-500 dark:text-gray-400" aria-live="polite">
              {texto.length}/5000 caracteres
            </p>
          </div>
        </div>

        {/* Persona */}
        <div className="space-y-2">
          <label htmlFor="persona-select" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            Contexto (Persona)
          </label>
          <select
            id="persona-select"
            value={persona}
            onChange={(e) => setPersona(e.target.value)}
            className="w-full p-4 border-2 border-gray-200 dark:border-slate-700 rounded-xl
                     bg-white dark:bg-slate-800 text-gray-900 dark:text-white
                     focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20
                     transition cursor-pointer shadow-sm"
            aria-label="Selecione o contexto da análise"
          >
            <option value="neutro">Neutro</option>
            <option value="formal">Formal (Profissional)</option>
            <option value="casual">Casual (Amigável)</option>
          </select>
        </div>

        {/* Botão */}
        <button
          type="submit"
          disabled={carregando}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white font-semibold rounded-xl
                   hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-blue-700 disabled:from-gray-400 dark:disabled:from-gray-600 disabled:to-gray-400 dark:disabled:to-gray-600
                   transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:shadow-sm"
          aria-label={carregando ? 'Analisando mensagem...' : 'Analisar mensagem'}
        >
          {carregando ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analisando...
            </>
          ) : (
            <>
              <Shield className="w-5 h-5" />
              Analisar Mensagem
            </>
          )}
        </button>
      </form>

      {/* Loading Skeleton */}
      {carregando && <LoadingSkeleton />}

      {/* Resultado */}
      {resultado && !carregando && (
        <div className={`mt-8 p-6 rounded-2xl border-l-4 shadow-2xl animate-slide-up ${getStatusColor(resultado.dados.status)}`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/20 dark:bg-black/20 backdrop-blur-sm">
                {getStatusIcon(resultado.dados.status)}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-900 drop-shadow-md">
                  {resultado.dados.status}
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Análise concluída com sucesso
                </p>
              </div>
            </div>

            {/* Ações */}
            <div className="flex gap-2">
              {resultado.dados.acao && (
                <button
                  onClick={handleCopy}
                  className="p-3 rounded-xl bg-white/90 dark:bg-slate-700/90 hover:bg-white dark:hover:bg-slate-600 transition-all duration-200 hover:scale-105 shadow-md backdrop-blur-sm"
                  title="Copiar sugestão"
                  aria-label="Copiar sugestão"
                >
                  <Copy className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </button>
              )}
              <button
                onClick={handleShare}
                className="p-3 rounded-xl bg-white/90 dark:bg-slate-700/90 hover:bg-white dark:hover:bg-slate-600 transition-all duration-200 hover:scale-105 shadow-md backdrop-blur-sm"
                title="Compartilhar"
                aria-label="Compartilhar análise"
              >
                <Share2 className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
              <button
                onClick={handleDownloadPDF}
                className="p-3 rounded-xl bg-white/90 dark:bg-slate-700/90 hover:bg-white dark:hover:bg-slate-600 transition-all duration-200 hover:scale-105 shadow-md backdrop-blur-sm"
                title="Baixar relatório"
                aria-label="Baixar relatório"
              >
                <Download className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md border border-gray-200 dark:border-slate-700">
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Categoria
              </p>
              <p className="font-bold text-lg text-gray-900 dark:text-white">
                {resultado.dados.categoria}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md border border-gray-200 dark:border-slate-700">
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                Diagnóstico
              </p>
              <p className="font-bold text-lg text-gray-900 dark:text-white">
                {resultado.dados.diagnostico === 'Sim'
                  ? '❌ Sim, há problemas'
                  : resultado.dados.diagnostico === 'Não'
                  ? '✅ Não, está OK'
                  : '⚠️ Alerta - Pode haver problemas'}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md border border-gray-200 dark:border-slate-700">
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                Justificativa
              </p>
              <p className="text-gray-900 dark:text-white leading-relaxed">
                {resultado.dados.justificativa}
              </p>
            </div>

            {resultado.dados.acao && (
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 p-6 rounded-xl shadow-xl border border-blue-400 dark:border-blue-500">
                <p className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Sugestão de Reescrita
                </p>
                <p className="text-white italic text-lg leading-relaxed">
                  "{resultado.dados.acao}"
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
