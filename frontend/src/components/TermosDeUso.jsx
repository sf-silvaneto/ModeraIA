import React from 'react'
import { X } from 'lucide-react'

export default function TermosDeUso({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Termos de Uso</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">1. Aceitação dos Termos</h3>
            <p className="text-sm leading-relaxed">
              Ao usar o ModeraIA, você concorda com estes Termos de Uso. Se você não concordar com estes termos, por favor, não use nosso serviço.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">2. Descrição do Serviço</h3>
            <p className="text-sm leading-relaxed">
              O ModeraIA é um assistente de comunicação baseado em inteligência artificial que analisa mensagens para ajudar os usuários a manter uma comunicação mais respeitosa e construtiva. O serviço fornece análises de tom, sugestões de reescrita e feedback educativo.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">3. Uso Responsável</h3>
            <p className="text-sm leading-relaxed">
              Você concorda em usar o ModeraIA de forma responsável e ética. Você não deve usar o serviço para:
            </p>
            <ul className="list-disc list-inside text-sm mt-2 space-y-1">
              <li>Gerar conteúdo ilegal, ofensivo ou prejudicial</li>
              <li>Violar direitos de terceiros</li>
              <li>Enganar ou manipular outras pessoas</li>
              <li>Usar o serviço para fins comerciais sem autorização</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">4. Privacidade</h3>
            <p className="text-sm leading-relaxed">
              Respeitamos sua privacidade. Seus textos são processados em tempo real e não são salvos, armazenados ou compartilhados. Para mais informações, consulte nossa Política de Privacidade.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">5. Limitação de Responsabilidade</h3>
            <p className="text-sm leading-relaxed">
              O ModeraIA é fornecido "como está" e "como disponível". Não garantimos que o serviço será ininterrupto, seguro ou livre de erros. Não somos responsáveis por quaisquer danos decorrentes do uso do serviço.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">6. Alterações nos Termos</h3>
            <p className="text-sm leading-relaxed">
              Reservamo-nos o direito de modificar estes termos a qualquer momento. As alterações entrarão em vigor imediatamente após a publicação. É sua responsabilidade revisar estes termos periodicamente.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">7. Contato</h3>
            <p className="text-sm leading-relaxed">
              Para dúvidas sobre estes Termos de Uso, entre em contato conosco através dos canais disponíveis na página Sobre.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  )
}
