import React from 'react'
import { X, Shield, Zap, Heart, Github, Mail } from 'lucide-react'

export default function Sobre({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Sobre o ModeraIA</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <section className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">ModeraIA</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Assistente de Comunicação Respeitosa</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-600" />
              Nossa Missão
            </h3>
            <p className="text-sm leading-relaxed">
              O ModeraIA foi criado com o objetivo de promover uma comunicação mais respeitosa e construtiva. Utilizamos inteligência artificial para ajudar as pessoas a entenderem o impacto de suas palavras e oferecer sugestões para melhorar a forma como se comunicam.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-600" />
              Valores
            </h3>
            <ul className="list-disc list-inside text-sm mt-2 space-y-2">
              <li><strong>Educação, não censura:</strong> Acreditamos em ensinar, não em bloquear</li>
              <li><strong>Privacidade total:</strong> Seus dados não são salvos ou compartilhados</li>
              <li><strong>Transparência:</strong> Explicamos claramente como funcionamos</li>
              <li><strong>Respeito:</strong> Valorizamos todas as formas de comunicação</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Tecnologia</h3>
            <p className="text-sm leading-relaxed">
              O ModeraIA utiliza:
            </p>
            <ul className="list-disc list-inside text-sm mt-2 space-y-1">
              <li><strong>Backend:</strong> FastAPI (Python)</li>
              <li><strong>Frontend:</strong> React + Vite + Tailwind CSS</li>
              <li><strong>IA:</strong> Google Gemini API</li>
              <li><strong>Processamento:</strong> Tempo real, sem armazenamento de dados</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Como Funciona</h3>
            <p className="text-sm leading-relaxed">
              O ModeraIA analisa suas mensagens usando inteligência artificial para identificar:
            </p>
            <ul className="list-disc list-inside text-sm mt-2 space-y-1">
              <li>Tone e tom da comunicação</li>
              <li>Potencial ofensivo ou construtivo</li>
              <li>Sugestões de reescrita mais respeitosas</li>
              <li>Educação sobre impacto das palavras</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Contato</h3>
            <p className="text-sm leading-relaxed">
              Para dúvidas, sugestões ou feedback, entre em contato:
            </p>
            <div className="flex items-center gap-4 mt-3">
              <a href="https://github.com/sf-silvaneto" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline">
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a href="mailto:silvaneto.cc@gmail.com" className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline">
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Licença</h3>
            <p className="text-sm leading-relaxed">
              Este projeto é open-source e está disponível sob licença MIT. Sinta-se livre para usar, modificar e distribuir conforme necessário.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Versão 1.0.0 • {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  )
}
