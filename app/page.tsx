import Link from 'next/link';

export default function Home() {
  const pages = [
    { href: '/indicacoes', title: 'Top 3 Indicações do Dia', icon: '🎰' },
    { href: '/estrategias', title: 'Estratégias Matadoras', icon: '📊' },
    { href: '/alavancagem', title: 'Alavancagem', icon: '🚀' },
    { href: '/vip', title: 'Grupo LIVE VIP', icon: '👑' },
    { href: '/live-aberta', title: 'Live Aberta', icon: '📹' },
    { href: '/comunidade', title: 'Comunidade', icon: '👥' },
  ];

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 uppercase">
            Padrinho <span className="text-accent-blue">Hub</span>
          </h1>
          <p className="text-muted text-lg">
            Selecione uma área para acessar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group bg-card hover:bg-card/80 rounded-xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent-blue/20 border border-accent-blue/20"
            >
              <div className="text-5xl mb-4">{page.icon}</div>
              <h2 className="text-xl font-bold uppercase tracking-wide group-hover:text-accent-blue transition-colors">
                {page.title}
              </h2>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

