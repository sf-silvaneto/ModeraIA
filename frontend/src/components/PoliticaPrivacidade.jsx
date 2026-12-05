import React from 'react'
import { X, Lock, Shield, Database } from 'lucide-react'

export default function PoliticaPrivacidade({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Política de Privacidade</h2>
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">1. Compromisso com a Privacidade</h3>
            <p className="text-sm leading-relaxed">
              O ModeraIA leva sua privacidade muito a sério. Esta política descreve como tratamos seus dados e protegemos suas informações.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Lock className="w-5 h-5 text-green-600" />
              2. Dados que NÃO Coletamos
            </h3>
            <p className="text-sm leading-relaxed">
              Nós <strong>NÃO</strong> salvamos, armazenamos ou compartilhamos:
            </p>
            <ul className="list-disc list-inside text-sm mt-2 space-y-1">
              <li>O conteúdo das mensagens que você analisa</li>
              <li>Seus dados pessoais ou informações identificáveis</li>
              <li>Histórico de análises</li>
              <li>Informações sobre sua identidade</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              3. Como Funciona o Processamento
            </h3>
            <p className="text-sm leading-relaxed">
              Quando você envia uma mensagem para análise:
            </p>
            <ul className="list-disc list-inside text-sm mt-2 space-y-1">
              <li>O texto é enviado para nossa API</li>
              <li>A IA processa o texto em tempo real</li>
              <li>O resultado é retornado para você</li>
              <li>O texto é <strong>imediatamente descartado</strong> da memória</li>
              <li>Nenhum dado é persistido em banco de dados</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-600" />
              4. Tecnologia Utilizada
            </h3>
            <p className="text-sm leading-relaxed">
              Utilizamos a API do Google Gemini para processamento de linguagem natural. O Google pode processar temporariamente o texto para fornecer a análise, mas não armazena seus dados em seus servidores de forma persistente.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">5. Cookies e Tecnologias Similares</h3>
            <p className="text-sm leading-relaxed">
              Utilizamos cookies apenas para funcionalidades essenciais do site, como manter suas preferências de tema (claro/escuro). Não utilizamos cookies de rastreamento ou publicidade.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">6. Segurança</h3>
            <p className="text-sm leading-relaxed">
              Implementamos medidas de segurança para proteger suas informações durante o trânsito, incluindo criptografia HTTPS. No entanto, como não armazenamos dados, não há dados para serem comprometidos em caso de violação.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">7. Seus Direitos</h3>
            <p className="text-sm leading-relaxed">
              Como não coletamos dados pessoais, não há dados para você solicitar acesso, correção ou exclusão. Se você tiver alguma dúvida sobre como seus dados são processados, entre em contato conosco.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">8. Alterações nesta Política</h3>
            <p className="text-sm leading-relaxed">
              Reservamo-nos o direito de atualizar esta política de privacidade. Quaisquer alterações serão publicadas nesta página com a data da última atualização.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">9. Contato</h3>
            <p className="text-sm leading-relaxed">
              Para dúvidas sobre esta política de privacidade, entre em contato conosco através dos canais disponíveis na página Sobre.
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
