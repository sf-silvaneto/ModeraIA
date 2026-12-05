import React, { useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { Shield, Moon, Sun, Layers, Lock as LockIcon } from 'lucide-react'
import AnaliseForm from './components/AnaliseForm'
import BatchAnalysis from './components/BatchAnalysis'
import TermosDeUso from './components/TermosDeUso'
import PoliticaPrivacidade from './components/PoliticaPrivacidade'
import Sobre from './components/Sobre'
import { verificarSaude } from './services/api'
import { useTheme } from './context/ThemeContext'
import './styles/globals.css'

function App() {
  const [apiStatus, setApiStatus] = useState('🟢 Online')
  const [apiOnline, setApiOnline] = useState(true)
  const [initialCheckDone, setInitialCheckDone] = useState(true)
  const [modo, setModo] = useState('individual') // 'individual' ou 'lote'
  const [modalAberto, setModalAberto] = useState(null) // 'termos', 'privacidade', 'sobre', null
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const checkApi = async () => {
      try {
        await verificarSaude()
        setApiStatus('🟢 Online')
        setApiOnline(true)
      } catch {
        setApiStatus('🔴 Offline')
        setApiOnline(false)
      } finally {
        setInitialCheckDone(true)
      }
    }

    checkApi()
    const interval = setInterval(checkApi, 30000)
    return () => clearInterval(interval)
  }, [])

  const abrirModal = (modal) => setModalAberto(modal)
  const fecharModal = () => setModalAberto(null)

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <div className="min-h-screen bg-white dark:bg-slate-950 text-gray-900 dark:text-white transition-colors">
        <Toaster position="top-right" />

        {/* Header */}
        <header className="border-b border-gray-200 dark:border-slate-700 sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg">
          <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
            <button
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 sm:gap-3 group cursor-pointer"
              aria-label="Recarregar página"
            >
              <div className="p-2 sm:p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-blue-900 dark:group-hover:from-blue-300 dark:group-hover:to-blue-500 transition-all duration-300">
                ModeraIA
              </h1>
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 sm:p-3 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md"
                aria-label="Toggle theme"
                title={isDark ? 'Light Mode' : 'Dark Mode'}
              >
                {isDark ? (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6">
          {/* Os 3 Pilares */}
          <section className="mb-6">
            <h2 className="text-xl font-bold text-center mb-4 text-gray-900 dark:text-white animate-slide-up stagger-1">Como Funciona</h2>

            <div className="grid md:grid-cols-3 gap-4 sm:gap-6 mb-6">
              <div className="p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-700 rounded-xl border border-blue-200 dark:border-blue-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-slide-up stagger-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-blue-900 dark:text-blue-100 mb-2">
                  Diagnóstico
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
                  Identifica se é ofensivo (Sim/Não/Alerta)
                </p>
              </div>

              <div className="p-4 sm:p-6 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-slate-800 dark:to-slate-700 rounded-xl border border-amber-200 dark:border-amber-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-slide-up stagger-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-500 dark:bg-amber-600 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-amber-900 dark:text-amber-100 mb-2">
                  Justificativa
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
                  Explica por que é problema (educação, não punição)
                </p>
              </div>

              <div className="p-4 sm:p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-slate-800 dark:to-slate-700 rounded-xl border border-green-200 dark:border-green-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-slide-up stagger-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-green-900 dark:text-green-100 mb-2">
                  Ação
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
                  Oferece reescrita construtiva
                </p>
              </div>
            </div>
          </section>

          {/* Description */}
          <section className="text-center mb-4 animate-slide-up">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Assistente de Comunicação Respeitosa
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-3 max-w-2xl mx-auto px-4">
              Analise suas mensagens com IA para garantir uma comunicação mais respeitosa e construtiva
            </p>

            {!apiOnline && initialCheckDone && (
              <div className="mt-3 p-3 sm:p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl text-xs sm:text-sm">
                ⚠️ Backend não está disponível em http://localhost:8000
              </div>
            )}
          </section>

          {/* Form */}
          {apiOnline && (
            <>
              {/* Toggle Modo */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex bg-gray-100 dark:bg-slate-800 rounded-2xl p-1.5 shadow-sm">
                  <button
                    onClick={() => setModo('individual')}
                    className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
                      modo === 'individual'
                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    <Shield className="w-4 h-4 inline mr-2" />
                    Individual
                  </button>
                  <button
                    onClick={() => setModo('lote')}
                    className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
                      modo === 'lote'
                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    <Layers className="w-4 h-4 inline mr-2" />
                    Análise em Lote
                  </button>
                </div>
              </div>

              {modo === 'individual' ? (
                <div className="animate-fade-in">
                  <AnaliseForm />
                </div>
              ) : (
                <div className="animate-fade-in">
                  <BatchAnalysis />
                </div>
              )}
            </>
          )}

          {/* Footer */}
          <footer className="mt-16 text-center text-gray-600 dark:text-gray-400 text-sm">
            <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
              <button
                onClick={() => abrirModal('termos')}
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Termos de Uso
              </button>
              <span className="text-gray-400">•</span>
              <button
                onClick={() => abrirModal('privacidade')}
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Política de Privacidade
              </button>
              <span className="text-gray-400">•</span>
              <button
                onClick={() => abrirModal('sobre')}
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Sobre
              </button>
            </div>
            <div className="w-full max-w-md mx-auto h-px bg-gray-300 dark:bg-slate-700 mb-4"></div>
            <div className="flex items-center justify-center gap-2">
              <div className={`w-2 h-2 rounded-full ${apiOnline ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className={`font-medium ${apiOnline ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {apiStatus}
              </span>
            </div>
          </footer>
        </main>

        {/* Modais */}
        {modalAberto === 'termos' && <TermosDeUso onClose={fecharModal} />}
        {modalAberto === 'privacidade' && <PoliticaPrivacidade onClose={fecharModal} />}
        {modalAberto === 'sobre' && <Sobre onClose={fecharModal} />}
      </div>
    </div>
  )
}

export default App
