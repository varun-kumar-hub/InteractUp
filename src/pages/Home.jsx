import HomeHero from '../components/home/HomeHero'
import HomeSections from '../components/home/HomeSections'

export default function Home({
  introActive = false,
  onReplayIntro,
  onOpenPalette,
  onStartTour,
}) {
  return (
    <>
      <HomeHero
        introActive={introActive}
        onReplayIntro={onReplayIntro}
        onOpenPalette={onOpenPalette}
        onStartTour={onStartTour}
      />
      <HomeSections />
    </>
  )
}
