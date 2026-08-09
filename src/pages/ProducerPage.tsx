import React, { useState } from 'react';
import { 
  Building2, 
  Mic, 
  Sliders, 
  Radio, 
  Sparkles, 
  CheckCircle2, 
  Send, 
  Disc, 
  Clock, 
  Headphones, 
  ShieldCheck, 
  Zap,
  PhoneCall,
  Mail,
  MapPin
} from 'lucide-react';

export const ProducerPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Gravacao',
    genre: 'Kuduro',
    details: ''
  });

  const servicesList = [
    {
      title: 'Gravação em Estúdio',
      icon: <Mic className="w-6 h-6 text-[#ffd700]" />,
      desc: 'Salas com tratamento acústico de alto nível, microfones condensadores Neumann e pré-amplificadores valvulados.',
      price: 'A partir de R$ 120/hora'
    },
    {
      title: 'Produção Exclusiva de Beats',
      icon: <Radio className="w-6 h-6 text-[#ffd700]" />,
      desc: 'Criação de instrumentais sob medida nos ritmos Kuduro, Kizomba, Semba, Tarrachinha, Amapiano, Afro House, Trap e R&B.',
      price: 'A partir de R$ 450/beat'
    },
    {
      title: 'Mixagem & Masterização',
      icon: <Sliders className="w-6 h-6 text-[#ffd700]" />,
      desc: 'Engenharia de áudio profissional voltada ao peso dos graves e clareza vocal para lançamento nas plataformas digitais.',
      price: 'A partir de R$ 250/faixa'
    },
    {
      title: 'Distribuição Digital e Selo',
      icon: <Disc className="w-6 h-6 text-[#ffd700]" />,
      desc: 'Lançamento oficial com registro ISRC e distribuição para Spotify, Apple Music, Deezer e YouTube.',
      price: 'Sob Consulta'
    }
  ];

  const studioSpecs = [
    'Microfone Neumann U87 Ai & Shure SM7B',
    'Interface Apollo x8p Heritage Edition',
    'Monitores de Áudio Focal Trio6 Be & Yamaha NS-10',
    'Tratamento Acústico de Precisão Vicoustic',
    'Sintetizadores e Samplers Akai MPC Live II & Roland'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Gravacao',
        genre: 'Kuduro',
        details: ''
      });
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-['Outfit'] space-y-12">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1a1b26] p-8 sm:p-12 rounded-3xl border-2 border-[#ffd700]/30 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/40 text-[#ffd700] text-xs font-black uppercase mb-4">
            <Building2 className="w-4 h-4" />
            <span>Melo Music Record • Produtora & Estúdio</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-none font-['Montserrat'] mb-4">
            A Produtora do <span className="text-[#ffd700]">Som do Gueto</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Estrutura profissional de produção musical, gravação, mixagem, masterização e beatmaking. Especialistas em transformar a vivência e o ritmo do gueto em obras de alta qualidade para o mercado global.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[#ffd700] text-xs font-black uppercase tracking-widest block mb-1">
            Nossos Serviços
          </span>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">
            Soluções para <span className="text-[#ffd700]">Artistas e MCs</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((srv, idx) => (
            <div 
              key={idx}
              className="bg-[#141520] border border-gray-800 hover:border-[#ffd700]/50 p-6 rounded-2xl shadow-xl flex flex-col justify-between transition-all hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#ffd700]/10 border border-[#ffd700]/30 flex items-center justify-center mb-4">
                  {srv.icon}
                </div>
                <h3 className="font-extrabold text-xl text-white mb-2">
                  {srv.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {srv.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-800 text-xs font-extrabold text-[#ffd700]">
                {srv.price}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Studio Specs & Technical Gear */}
      <div className="bg-[#12131c] border border-gray-800 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
            <Zap className="w-4 h-4" />
            <span>Engenharia de Som</span>
          </div>
          <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-4">
            Equipamentos de <span className="text-[#ffd700]">Ponta</span>
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed mb-6">
            O estúdio da Melo Music Record alia a calidez dos equipamentos analógicos valvulados com a precisão dos softwares digitais modernos para garantir o peso dos graves do Amapiano, Kuduro e Trap, e a doçura vocal do Kizomba e R&B.
          </p>

          <ul className="space-y-3">
            {studioSpecs.map((spec, idx) => (
              <li key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-gray-200 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#ffd700] flex-shrink-0" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#181924] p-6 rounded-2xl border border-gray-800 space-y-4">
          <h4 className="text-lg font-black text-white uppercase border-b border-gray-800 pb-2">
            Horário de Funcionamento
          </h4>
          <div className="space-y-2 text-xs text-gray-300">
            <div className="flex justify-between">
              <span>Segunda a Sexta-feira:</span>
              <span className="font-bold text-[#ffd700]">09h00 às 22h00</span>
            </div>
            <div className="flex justify-between">
              <span>Sábados e Domingos:</span>
              <span className="font-bold text-[#ffd700]">10h00 às 20h00</span>
            </div>
            <div className="flex justify-between">
              <span>Sessões Noturnas (Corujão):</span>
              <span className="font-bold text-[#ffd700]">Mediante Agendamento</span>
            </div>
          </div>

          <div className="p-4 bg-[#111218] rounded-xl border border-[#ffd700]/20 space-y-2">
            <p className="text-xs text-gray-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#ffd700]" />
              <span>Estúdio Principal: ZN • São Paulo, SP</span>
            </p>
            <p className="text-xs text-gray-300 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[#ffd700]" />
              <span>WhatsApp Estúdio: (11) 99999-8888</span>
            </p>
          </div>
        </div>
      </div>

      {/* Booking Quote Form */}
      <div className="bg-[#12131c] border-2 border-[#ffd700]/40 p-8 rounded-3xl max-w-3xl mx-auto">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-black text-white uppercase">
            Agende uma <span className="text-[#ffd700]">Sessão de Gravação</span>
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Preencha os dados abaixo e nossa equipe entrará em contato em até 24 horas para confirmar seu horário.
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Seu Nome / Nome Artístico:</label>
                <input 
                  type="text"
                  required
                  placeholder="Ex: MC Ktrua"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">WhatsApp / Telefone:</label>
                <input 
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Serviço Desejado:</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                >
                  <option value="Gravacao">Gravação de Voz/Vocal</option>
                  <option value="ProducaoBeat">Produção de Beat Exclusivo</option>
                  <option value="MixMaster">Mixagem e Masterização</option>
                  <option value="PacoteCompleto">Pacote Completo (Beat + Voz + Mix)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Gênero Principal:</label>
                <select
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                >
                  <option value="Kuduro">Kuduro</option>
                  <option value="Kizomba">Kizomba</option>
                  <option value="Semba">Semba</option>
                  <option value="Tarrachinha">Tarrachinha</option>
                  <option value="Afro House">Afro House</option>
                  <option value="Afrobeats">Afrobeats</option>
                  <option value="Amapiano">Amapiano</option>
                  <option value="Trap">Trap</option>
                  <option value="Hip-Hop / Rap">Hip-Hop / Rap</option>
                  <option value="R&B">R&B</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Detalhes do Projeto:</label>
              <textarea
                rows={3}
                placeholder="Conte sobre sua ideia, número de faixas ou referências musicais..."
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-[#ffd700] via-[#f59e0b] to-[#d97706] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-transform hover:scale-[1.01] shadow-lg shadow-[#ffd700]/20"
            >
              Enviar Solicitação de Orçamento
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-16 h-16 text-[#ffd700] mx-auto animate-bounce" />
            <h4 className="text-xl font-extrabold text-white">Solicitação Enviada!</h4>
            <p className="text-xs text-gray-300">
              Recebemos seu pedido. A produção da Melo Music Record entrará em contato via WhatsApp.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
