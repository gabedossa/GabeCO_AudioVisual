import Card from "../src/component/card";
import Footer from "../src/component/Footer";
import Hero from "../src/component/Hero";

export default function Portfolio() {
  const colaboradores = [
    { img: `/images/servicos/edicao-video.webp`, nome: 'Edição de Vídeo', descricao: 'Edição de vídeos profissionais para diversos segmentos' },
    { img: `/images/servicos/coloracao-video.webp`, nome: 'Coloração de Vídeo', descricao: 'Coloração e correção de vídeos para melhor qualidade visual' },
    { img: `/images/servicos/gravacao-audio.webp`, nome: 'Gravação de Áudio', descricao: 'Análise e processamento de áudio para produção audiovisual' },
    { img: `/images/servicos/edicao-audio.webp`, nome: 'Edição de Audio', descricao: 'Edição e processamento de áudio para produção audiovisual' },
    { img: `/images/servicos/gravacao-audiovisual.webp`, nome: 'Gravação de material', descricao: 'Gravação de material para produção audiovisual' },
    { img: `/images/servicos/criacao-web.webp`, nome: 'Criação de Páginas Web', descricao: 'Criação de páginas web e aplicativos'},
  ]
  return (
    <>
    {/* Pagina Servicos */}
      <div className="absolute inset-0 bg-black/70"></div>
      
       <Hero titulo="Serviços prestados" subtitulo="Conheça os serviços oferecidos pela Gabe Audiovisual" image={"/images/servicos/gravacao-audiovisual.webp"} />
     

    <section id="servicos" className="py-20 px-4 bg-secondary relative">
  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 pointer-events-none"></div>
  
  <div className="max-w-7xl mx-auto relative z-10">
    <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 
                   text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
      Servicos
    </h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {colaboradores.map((colaborador, index) => (
        <Card 
          key={index} 
          img={colaborador.img}
          imageOverlay="soft"
          cargo={"serviços"}
          nome={colaborador.nome} 
          descricao={colaborador.descricao} 
        />
      ))}
    </div>
  </div>
</section>
<Footer />
    </>
    
  )
}