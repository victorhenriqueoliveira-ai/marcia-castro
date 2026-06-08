'use client'

export default function SearchBar() {
  return (
    <div className="bg-dark px-6 md:px-24 py-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row">
        <select className="flex-1 bg-white/10 border-r border-white/10 text-white/60 font-jost text-sm px-5 py-4 appearance-none focus:outline-none focus:bg-white/15 transition-colors">
          <option>Tipo de Imóvel</option>
          <option>Apartamento</option>
          <option>Casa</option>
          <option>Comercial</option>
          <option>Terreno</option>
        </select>

        <select className="flex-1 bg-white/10 border-r border-white/10 text-white/60 font-jost text-sm px-5 py-4 appearance-none focus:outline-none focus:bg-white/15 transition-colors">
          <option>Finalidade</option>
          <option>Comprar</option>
          <option>Alugar</option>
        </select>

        <input
          type="text"
          placeholder="Bairro, cidade ou referência..."
          className="flex-[2] bg-white/10 border-r border-white/10 text-white placeholder-white/35 font-jost text-sm px-5 py-4 focus:outline-none focus:bg-white/15 transition-colors"
        />

        <select className="flex-1 bg-white/10 border-r border-white/10 text-white/60 font-jost text-sm px-5 py-4 appearance-none focus:outline-none focus:bg-white/15 transition-colors">
          <option>Faixa de Preço</option>
          <option>Até R$ 300 mil</option>
          <option>R$ 300k – 600k</option>
          <option>R$ 600k – 1 mi</option>
          <option>Acima de R$ 1 mi</option>
        </select>

        <button className="bg-gold text-white font-jost text-xs tracking-widest uppercase px-8 py-4 hover:bg-gold-light transition-colors duration-200 whitespace-nowrap">
          Buscar Imóveis
        </button>
      </div>
    </div>
  )
}
