/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ShieldCheck, UserCheck, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className}
    fill="currentColor"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function App() {
  const whatsappUrl = "https://wa.me/5513981428784"; // Volks Garage WhatsApp

  return (
    <div className="min-h-screen bg-[#090c11] text-white p-4 pb-12 flex flex-col items-center">
      {/* 1. CARD PRINCIPAL (TOPO) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[#11161d] rounded-[30px] border border-white/5 shadow-2xl overflow-hidden mb-6"
      >
        {/* A) IMAGEM HERO */}
        <div className="relative h-[220px] w-full">
          <img 
            src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=1000&auto=format&fit=crop" 
            alt="Car detailing" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#11161d]"></div>
        </div>

        {/* B) LOGO SOBREPOSTA */}
        <div className="relative flex justify-center -mt-20 mb-4">
          <div className="w-40 h-40 flex items-center justify-center">
             <img 
               src="https://i.ibb.co/3ZdTYFr/Chat-GPT-Image-19-de-mar-de-2026-07-29-08.png" 
               alt="Volks Garage Logo" 
               className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(112,183,255,0.4)]"
               referrerPolicy="no-referrer"
             />
          </div>
        </div>

        {/* C) TEXTO */}
        <div className="px-6 pb-8 text-center">
          <h1 className="text-[#70B7FF] text-xl font-medium tracking-[0.25em] uppercase mb-4 block">
            VOLKS GARAGE
          </h1>
          <h2 className="text-base font-bold leading-tight mb-6 text-white/90">
            Seu carro limpo com acabamento impecável
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Agende sua lavagem de forma rápida e prática pelo WhatsApp.
          </p>

          {/* D) BOTÃO */}
          <motion.a 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-[#22c55e] hover:bg-[#1eb054] transition-all py-4 rounded-[20px] font-bold text-lg shadow-[0_0_25px_rgba(34,197,94,0.4)] hover:shadow-[0_0_35px_rgba(34,197,94,0.6)]"
          >
            <WhatsAppIcon className="w-6 h-6" />
            Agendar no WhatsApp
          </motion.a>
        </div>
      </motion.div>

      {/* 2. SERVIÇOS */}
      <div className="w-full max-w-md mb-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col items-center mb-8"
        >
          <span className="text-[#70B7FF] text-[10px] font-black tracking-[0.4em] uppercase mb-2 opacity-80">TABELA DE PREÇOS</span>
          <h2 className="text-3xl font-extrabold tracking-tight">Serviços e preços</h2>
        </motion.div>

        <div className="space-y-5">
          {/* CARD 1: Lavagem Simples */}
          <motion.a 
            href={`https://wa.me/5513981428784?text=${encodeURIComponent("Olá! Gostaria de agendar uma Lavagem Simples para o meu veículo. Vocês possuem horários disponíveis?")}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.01 }}
            className="block bg-[#11161d] p-6 rounded-[28px] border border-white/5 relative overflow-hidden group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Lavagem Simples</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-gray-400 border border-white/10 uppercase tracking-wider">
                  Essencial
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest">A PARTIR DE</span>
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-[#70B7FF] text-sm font-bold">R$</span>
                  <span className="text-3xl font-black text-white">60</span>
                </div>
              </div>
            </div>
            
            <p className="text-gray-400 text-xs mb-5 leading-relaxed">
              Ideal para manutenção semanal e limpeza rápida da carroceria.
            </p>

            <div className="grid grid-cols-1 gap-2">
              {['Lavagem externa detalhada', 'Limpeza de vidros e espelhos', 'Aplicação de pretinho nos pneus'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#090c11]/50 p-3 rounded-xl border border-white/5">
                  <ShieldCheck size={16} className="text-[#70B7FF] shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex items-center justify-center gap-2 text-[#22c55e] font-bold text-xs uppercase tracking-widest opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
              <WhatsAppIcon className="w-4 h-4" />
              Agendar este serviço
            </div>
          </motion.a>

          {/* CARD 2: Lavagem + Interno (DESTAQUE) */}
          <motion.a 
            href={`https://wa.me/5513981428784?text=${encodeURIComponent("Olá! Vi o serviço de Lavagem + Interno e gostaria de agendar. Qual a disponibilidade de vocês?")}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.01 }}
            className="block bg-[#11161d] p-6 rounded-[28px] border-2 border-[#70B7FF]/40 relative overflow-hidden shadow-[0_0_30px_rgba(112,183,255,0.1)] group cursor-pointer"
          >
            {/* Glow effect background */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#70B7FF]/10 blur-[60px] rounded-full pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Lavagem + Interno</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#70B7FF] text-[#090c11] uppercase tracking-wider shadow-lg shadow-[#70B7FF]/20">
                  Mais Pedido
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-[#70B7FF] font-bold uppercase tracking-widest">MELHOR VALOR</span>
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-[#70B7FF] text-sm font-bold">R$</span>
                  <span className="text-4xl font-black text-white">100</span>
                </div>
              </div>
            </div>
            
            <p className="text-gray-400 text-xs mb-5 leading-relaxed relative z-10">
              Limpeza completa que renova o visual externo e o conforto interno.
            </p>

            <div className="grid grid-cols-1 gap-2 relative z-10">
              {['Lavagem externa completa', 'Aspiração profunda e painel', 'Limpeza de portas e soleiras'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#70B7FF]/5 p-3 rounded-xl border border-[#70B7FF]/10">
                  <Sparkles size={16} className="text-[#70B7FF] shrink-0" />
                  <span className="text-sm text-gray-200 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 relative z-10 flex items-center justify-center gap-2 text-[#22c55e] font-bold text-xs uppercase tracking-widest opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
              <WhatsAppIcon className="w-4 h-4" />
              Agendar este serviço
            </div>
          </motion.a>

          {/* CARD 3: Lavagem Premium */}
          <motion.a 
            href={`https://wa.me/5513981428784?text=${encodeURIComponent("Olá! Tenho interesse na Lavagem Premium (VIP). Gostaria de verificar os horários disponíveis para agendamento.")}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.01 }}
            className="block bg-[#11161d] p-6 rounded-[28px] border border-white/5 relative overflow-hidden group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Lavagem Premium</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-wider">
                  Completo
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest">EXPERIÊNCIA VIP</span>
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-[#70B7FF] text-sm font-bold">R$</span>
                  <span className="text-3xl font-black text-white">160</span>
                </div>
              </div>
            </div>
            
            <p className="text-gray-400 text-xs mb-5 leading-relaxed">
              O cuidado definitivo com proteção de pintura e detalhamento de motor.
            </p>

            <div className="grid grid-cols-1 gap-2">
              {['Lavagem externa + Cera líquida', 'Detalhamento interno premium', 'Limpeza e selante de motor'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#090c11]/50 p-3 rounded-xl border border-white/5">
                  <ShieldCheck size={16} className="text-[#70B7FF] shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-[#22c55e] font-bold text-xs uppercase tracking-widest opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
              <WhatsAppIcon className="w-4 h-4" />
              Agendar este serviço
            </div>
          </motion.a>
        </div>
      </div>

      {/* 4. DIFERENCIAIS */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-[#11161d] p-8 rounded-[30px] border border-white/5 mb-8"
      >
        <div className="flex flex-col items-center mb-6">
          <span className="text-[#70B7FF] text-[10px] font-bold tracking-[0.3em] uppercase mb-1">DIFERENCIAIS</span>
          <h2 className="text-2xl font-bold text-center">Por que escolher a Volks Garage?</h2>
        </div>

        <div className="space-y-4">
          {[
            { icon: <Sparkles size={20} />, text: "Produtos de alta qualidade" },
            { icon: <ShieldCheck size={20} />, text: "Cuidado com cada detalhe" },
            { icon: <UserCheck size={20} />, text: "Atendimento personalizado" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#70B7FF]/10 flex items-center justify-center text-[#70B7FF]">
                {item.icon}
              </div>
              <span className="font-medium text-gray-200">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 5. CTA FINAL */}
      <div className="w-full max-w-md bg-[#11161d] p-8 rounded-[30px] border border-white/5 mb-12 text-center">
        <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Agende sua lavagem</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          Clique no botão abaixo e fale agora com a Volks Garage no WhatsApp.
        </p>
        <motion.a 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-[#22c55e] hover:bg-[#1eb054] transition-all py-4 rounded-[20px] font-bold text-lg shadow-[0_0_25px_rgba(34,197,94,0.4)] hover:shadow-[0_0_35px_rgba(34,197,94,0.6)]"
        >
          <WhatsAppIcon className="w-6 h-6" />
          Agendar no WhatsApp
        </motion.a>
        
        <div className="space-y-3 mt-8">
          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 text-gray-400 text-sm">
            <MapPin size={18} className="text-[#70B7FF]" />
            <span>Localização disponível no WhatsApp</span>
          </div>
          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 text-gray-400 text-sm">
            <Clock size={18} className="text-[#70B7FF]" />
            <span>Todos os dias • 8h às 19h</span>
          </div>
        </div>
      </div>

      {/* 6. RODAPÉ */}
      <footer className="text-center text-gray-600 text-xs tracking-wide">
        © 2026 Volks Garage • Todos os direitos reservados
      </footer>
    </div>
  );
}
