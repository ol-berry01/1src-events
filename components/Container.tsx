const Container = ( { children, bgColour, yPadding } : { children: React.ReactNode, bgColour?: string, yPadding?: string } ) => {
  const backgroundColour = bgColour ?? 'bg-background'
  const vertPadding = yPadding ?? 'py-0'

  return (
    <section
      className={ `w-full ${ backgroundColour} ${ vertPadding }` }
    >
      <div 
        className={ 'max-w-6xl mx-auto' }>
        { children }
      </div>
    </section>
  )
}

export default Container
