import { useCallback, useRef } from 'react'
import MusicToggle from './components/MusicToggle'
import PageTransition from './components/PageTransition'
import Barat from './pages/Barat'
import DateReveal from './pages/DateReveal'
import Dua from './pages/Dua'
import Location from './pages/Location'
import Mehndi from './pages/Mehndi'
import Walima from './pages/Walima'
import Welcome from './pages/Welcome'

const PAGES = ['welcome', 'date', 'dua', 'mehndi', 'barat', 'walima', 'venues']

export default function App() {
  const pageRefs = useRef([])

  const scrollToPage = useCallback((index) => {
    pageRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const goNext = useCallback((currentIndex) => {
    scrollToPage(Math.min(currentIndex + 1, PAGES.length - 1))
  }, [scrollToPage])

  const goBack = useCallback((currentIndex) => {
    scrollToPage(Math.max(currentIndex - 1, 0))
  }, [scrollToPage])

  return (
    <div className="relative min-h-[100dvh] w-full bg-ivory">
      <MusicToggle />

      <main className="scroll-snap-y scroll-snap-mandatory h-[100dvh] overflow-y-auto">
        <section
          ref={(el) => {
            pageRefs.current[0] = el
          }}
          className="scroll-snap-align-start h-[100dvh]"
        >
          <PageTransition>
            <Welcome onNext={() => goNext(0)} />
          </PageTransition>
        </section>

        <section
          ref={(el) => {
            pageRefs.current[1] = el
          }}
          className="scroll-snap-align-start h-[100dvh]"
        >
          <PageTransition>
            <DateReveal onNext={() => goNext(1)} onBack={() => goBack(1)} />
          </PageTransition>
        </section>

        <section
          ref={(el) => {
            pageRefs.current[2] = el
          }}
          className="scroll-snap-align-start h-[100dvh]"
        >
          <PageTransition>
            <Dua onNext={() => goNext(2)} />
          </PageTransition>
        </section>

        <section
          ref={(el) => {
            pageRefs.current[3] = el
          }}
          className="scroll-snap-align-start h-[100dvh]"
        >
          <PageTransition>
            <Mehndi onNext={() => goNext(3)} />
          </PageTransition>
        </section>

        <section
          ref={(el) => {
            pageRefs.current[4] = el
          }}
          className="scroll-snap-align-start h-[100dvh]"
        >
          <PageTransition>
            <Barat onNext={() => goNext(4)} />
          </PageTransition>
        </section>

        <section
          ref={(el) => {
            pageRefs.current[5] = el
          }}
          className="scroll-snap-align-start h-[100dvh]"
        >
          <PageTransition>
            <Walima onNext={() => goNext(5)} />
          </PageTransition>
        </section>

        <section
          ref={(el) => {
            pageRefs.current[6] = el
          }}
          className="scroll-snap-align-start min-h-[100dvh]"
        >
          <PageTransition>
            <Location />
          </PageTransition>
        </section>
      </main>
    </div>
  )
}
