import HomeHero from '../components/home/HomeHero'
import HomeSections from '../components/home/HomeSections'

export default function Home({
  introActive = false,
  onOpenPalette,
  onStartTour,
}) {
  return (
    <>
      <HomeHero
        introActive={introActive}
        onOpenPalette={onOpenPalette}
        onStartTour={onStartTour}
      />
      <HomeSections />
    </>
  )
}
