const Container = ( { children, bgColour } : { children: React.ReactNode, bgColour?: string } ) => {
  const backgroundColour = bgColour ?? 'bg-background'

  return (
    <section
      className={ `w-full ${ backgroundColour }` }
    >
      <div 
        className={ 'max-w-6xl mx-auto' }>
        { children }
      </div>
    </section>
  )
}

export default Container
