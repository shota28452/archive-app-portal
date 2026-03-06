import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center border-b border-gray-100">
        <div className="serif text-2xl font-semibold tracking-widest text-gray-800">
          THE ARCHIVE
        </div>
        <nav className="hidden md:flex space-x-12 text-sm tracking-widest font-light">
          <Link href="#about" className="hover:text-amber-600 transition">
            CONCEPT
          </Link>
          <Link href="#apps" className="hover:text-amber-600 transition">
            APPLICATIONS
          </Link>
          <Link href="#contact" className="hover:text-amber-600 transition">
            CONTACT
          </Link>
        </nav>
        <div className="md:hidden text-xs tracking-widest">MENU</div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-40 pb-20 px-8 overflow-hidden">
        <div className="hero-bg">
          <div className="mesh-gradient" />
          <div className="geo-shape w-96 h-96 -top-20 -right-20" />
          <div
            className="geo-shape w-64 h-64 bottom-20 -left-20"
            style={{ animationDelay: "-5s" }}
          />
        </div>

        <div className="max-w-4xl w-full text-center z-10">
          <span className="block text-amber-700 text-sm tracking-[0.4em] mb-6 opacity-70 serif italic">
            CRAFTING DIGITAL ELEGANCE
          </span>
          <h1 className="serif text-5xl md:text-8xl leading-tight mb-8 font-light">
            ひらめきを、
            <br />
            仕組みにする。
          </h1>
          <p className="text-gray-500 font-light leading-loose max-w-2xl mx-auto mb-16">
            一瞬の直感を、永続的な価値へ。
            <br />
            「思考の解像度」を高めるための、洗練されたデジタルアーカイブ。
          </p>

          {/* Hero Visual (Image below headline) */}
          <div className="relative max-w-3xl mx-auto">
            <div className="w-full aspect-video bg-white shadow-2xl rounded-sm p-4 rotate-1 border border-gray-100 overflow-hidden">
              <div className="w-full h-full bg-slate-50 flex items-center justify-center border border-gray-100 overflow-hidden">
                <span className="serif italic text-gray-200 text-4xl md:text-6xl tracking-widest">
                  Inspiration Flow
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section
        id="about"
        className="section-padding bg-white relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center gap-20">
            <div className="w-full md:w-1/2">
              <h2 className="serif text-4xl mb-8 font-light">
                余白が思考を深める
              </h2>
              <p className="text-gray-500 leading-loose font-light mb-6 text-sm">
                私たちのアプリケーションは、単なるツールの集合体ではありません。画面上の適切な余白、滑らかな動き、そして論理的な導線が、あなたの脳のノイズを取り除き、新しいアイデアを呼び込みます。
              </p>
              <div className="mt-12 h-[1px] w-20 bg-amber-200" />
            </div>
            <div className="w-full md:w-1/2">
              <div className="relative w-4/5 aspect-[16/9] bg-gray-50 mx-auto md:mr-0 overflow-hidden shadow-lg border border-gray-100">
                <div className="w-full h-full bg-gradient-to-br from-amber-50 to-blue-50 flex items-center justify-center">
                  <span className="serif text-xs tracking-widest text-gray-400">
                    Design Philosophy
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apps Showcase (Horizontal Grid Layout) */}
      <section
        id="apps"
        className="section-padding"
        style={{ backgroundColor: "var(--soft-blue)" }}
      >
        <div className="max-w-6xl mx-auto px-8">
          <div className="mb-24 text-center md:text-left">
            <span className="serif italic text-amber-700 opacity-60 block mb-2">
              Portfolio
            </span>
            <h2 className="serif text-4xl md:text-5xl mb-4 font-light">
              Application Suite
            </h2>
            <div className="w-20 h-[1px] bg-amber-400 opacity-30 mt-6 hidden md:block" />
          </div>

          {/* Grid Container: 3 Columns on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-24">
            {/* App 01: Mind Clarity */}
            <div className="app-card-minimal bg-white/50 backdrop-blur-sm p-10 flex flex-col justify-between h-full border border-white/80 md:mt-0">
              <div>
                <span className="text-[9px] tracking-[0.4em] text-amber-600 block mb-6 uppercase">
                  01 / SELF ANALYSIS
                </span>
                <h3 className="serif text-2xl mb-6 font-semibold tracking-wide">
                  Mind Clarity
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 font-light">
                  簡易性格診断アプリ。深層心理を紐解き、あなたの思考の癖や潜在的な強みを明らかにします。
                </p>
              </div>
              <Link
                href="https://mind-clarity-quiz4853.vercel.app/"
                className="btn-launch uppercase"
                target="_blank"
                rel="noopener noreferrer"
              >
                Launch App
              </Link>
            </div>

            {/* App 02: Insight Mapper */}
            <div className="app-card-minimal bg-white/50 backdrop-blur-sm p-10 flex flex-col justify-between h-full border border-white/80 md:mt-12">
              <div>
                <span className="text-[9px] tracking-[0.4em] text-amber-600 block mb-6 uppercase">
                  02 / VISUALIZE
                </span>
                <h3 className="serif text-2xl mb-6 font-semibold tracking-wide">
                  Insight Mapper
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 font-light">
                  断片的なアイデアをネットワーク状に可視化。意外な結びつきから、新しいコンセプトの種を見つけ出します。
                </p>
              </div>
              <Link
                href="https://example.com/insight-mapper"
                className="btn-launch uppercase"
                target="_blank"
                rel="noopener noreferrer"
              >
                Launch App
              </Link>
            </div>

            {/* App 03: Socratic AI */}
            <div className="app-card-minimal bg-white/50 backdrop-blur-sm p-10 flex flex-col justify-between h-full border border-white/80 md:mt-4">
              <div>
                <span className="text-[9px] tracking-[0.4em] text-amber-600 block mb-6 uppercase">
                  03 / DIALOGUE
                </span>
                <h3 className="serif text-2xl mb-6 font-semibold tracking-wide">
                  Socratic AI
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 font-light">
                  AIとのソクラテス式対話を通じて自分自身の「無知の知」を体験。核心を突く問いが思考を深めます。
                </p>
              </div>
              <Link
                href="https://example.com/socratic-ai"
                className="btn-launch uppercase"
                target="_blank"
                rel="noopener noreferrer"
              >
                Launch App
              </Link>
            </div>

            {/* App 04: Perspective Shifter */}
            <div className="app-card-minimal bg-white/50 backdrop-blur-sm p-10 flex flex-col justify-between h-full border border-white/80 md:mt-0">
              <div>
                <span className="text-[9px] tracking-[0.4em] text-amber-600 block mb-6 uppercase">
                  04 / CREATIVE
                </span>
                <h3 className="serif text-2xl mb-6 font-semibold tracking-wide">
                  Perspective Shifter
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 font-light">
                  既存の視点を強制的にずらすためのフレームワーク。膠着した状況を打破する新しい切り口を提供します。
                </p>
              </div>
              <Link
                href="https://example.com/shifter"
                className="btn-launch uppercase"
                target="_blank"
                rel="noopener noreferrer"
              >
                Launch App
              </Link>
            </div>

            {/* App 05: Flash Archive */}
            <div className="app-card-minimal bg-white/50 backdrop-blur-sm p-10 flex flex-col justify-between h-full border border-white/80 md:mt-12">
              <div>
                <span className="text-[9px] tracking-[0.4em] text-amber-600 block mb-6 uppercase">
                  05 / STOCK
                </span>
                <h3 className="serif text-2xl mb-6 font-semibold tracking-wide">
                  Flash Archive
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 font-light">
                  一瞬で消えてしまう「ひらめき」を最速でストック。独自のタグシステムで知の資産へと変換します。
                </p>
              </div>
              <Link
                href="https://example.com/flash-archive"
                className="btn-launch uppercase"
                target="_blank"
                rel="noopener noreferrer"
              >
                Launch App
              </Link>
            </div>

            {/* (Empty slot for future app or balance) */}
            <div className="hidden md:flex items-center justify-center p-10 opacity-30">
              <div className="serif italic text-amber-900/40 text-sm tracking-widest">
                More coming soon...
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="section-padding bg-stone-900 text-stone-400"
      >
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-3 gap-16">
          <div className="col-span-2">
            <h2 className="serif text-3xl text-white mb-8 font-light italic">
              Let&apos;s craft something beautiful.
            </h2>
            <p className="max-w-md font-light leading-loose text-sm">
              新しいプロジェクトの提案、コラボレーション、または単なる挨拶でも、お気軽にお問い合わせください。あなたの想像力を形にするお手伝いをします。
            </p>
          </div>
          <div>
            <div className="serif text-white text-xl mb-6">Navigation</div>
            <ul className="space-y-4 text-xs tracking-widest font-light">
              <li>
                <Link href="#" className="hover:text-amber-500 transition">
                  HOME
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="hover:text-amber-500 transition"
                >
                  CONCEPT
                </Link>
              </li>
              <li>
                <Link href="#apps" className="hover:text-amber-500 transition">
                  APPLICATIONS
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-amber-500 transition">
                  CONTACT
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-8 mt-20 pt-10 border-t border-stone-800 flex justify-between items-center text-[10px] tracking-widest">
          <div>©️結彩</div>
          <div>PRIVACY POLICY / TERMS</div>
        </div>
      </footer>
    </>
  );
}
