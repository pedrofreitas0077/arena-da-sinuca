import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-arena">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-700/30 border border-emerald-600/50 group-hover:glow-emerald transition-shadow">
              <span className="text-xl font-bold text-gold-500">🎱</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold tracking-tight text-white">
                Arena da <span className="text-emerald-400">Sinuca</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted">
                Multiplayer Pro
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <Link href="#como-funciona" className="hover:text-emerald-400 transition-colors">
              Como funciona
            </Link>
            <Link href="#torneios" className="hover:text-emerald-400 transition-colors">
              Torneios
            </Link>
            <Link href="#ranking" className="hover:text-emerald-400 transition-colors">
              Ranking
            </Link>
            <Link href="/jogo-responsavel" className="hover:text-emerald-400 transition-colors">
              Jogo Responsável
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-zinc-200 hover:text-white transition-colors"
            >
              Entrar
            </Link>
            <Link
              href="/cadastro"
              className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-900/40 hover:bg-emerald-500 transition-all hover:shadow-emerald-700/50"
            >
              Criar conta
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-felt opacity-40" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-600/20 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-700/50 bg-emerald-950/50 px-4 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Ambiente de demonstração • Sem dinheiro real
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                A mesa está{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-gold-500 bg-clip-text text-transparent">
                  pronta
                </span>
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-zinc-300 sm:text-xl">
                Sinuca online multiplayer com física realista, matchmaking, torneios
                e ranking nacional. Controle total da tacada, regras oficiais de bola 8
                e validação 100% no servidor.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/cadastro"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-emerald-900/50 hover:bg-emerald-500 transition-all sm:w-auto"
                >
                  Começar a jogar
                </Link>
                <Link
                  href="/treino"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-zinc-700 bg-surface-2/80 px-8 py-3.5 text-base font-semibold text-zinc-200 hover:border-emerald-600 hover:text-white transition-all sm:w-auto"
                >
                  Modo treino gratuito
                </Link>
              </div>

              <p className="mt-6 text-sm text-zinc-500">
                +18 anos • Jogo responsável • LGPD
              </p>
            </div>

            <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Física realista",
                  desc: "Colisões, rotação e mesa com acabamento profissional.",
                  icon: "⚡",
                },
                {
                  title: "Multiplayer ao vivo",
                  desc: "Partidas em tempo real com reconexão automática.",
                  icon: "🌐",
                },
                {
                  title: "Torneios & Ranking",
                  desc: "Campeonatos diários, semanais e ranking nacional.",
                  icon: "🏆",
                },
                {
                  title: "Carteira digital",
                  desc: "Saldo demo, extrato completo e preparado para PIX.",
                  icon: "💳",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface/80 p-6 backdrop-blur-sm transition-all hover:border-emerald-700/60 hover:glow-emerald"
                >
                  <div className="mb-3 text-2xl">{item.icon}</div>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-surface py-16">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Pronto para a próxima tacada?
            </h2>
            <p className="mt-3 text-zinc-400">
              Crie sua conta em menos de 2 minutos e entre na arena.
            </p>
            <Link
              href="/cadastro"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-gold-600 px-8 py-3.5 text-base font-semibold text-black shadow-lg shadow-gold-900/30 hover:bg-gold-500 transition-all"
            >
              Criar conta gratuita
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-black py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎱</span>
              <span className="font-semibold text-white">
                Arena da <span className="text-emerald-400">Sinuca</span>
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
              <Link href="/termos" className="hover:text-zinc-300">
                Termos de Uso
              </Link>
              <Link href="/privacidade" className="hover:text-zinc-300">
                Privacidade (LGPD)
              </Link>
              <Link href="/jogo-responsavel" className="hover:text-zinc-300">
                Jogo Responsável
              </Link>
              <Link href="/suporte" className="hover:text-zinc-300">
                Suporte
              </Link>
            </div>
            <p className="text-xs text-zinc-600">
              © {new Date().getFullYear()} Arena da Sinuca. Ambiente de demonstração.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
