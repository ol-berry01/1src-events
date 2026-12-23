const Container = ( { children, bgColour, yPadding } : { children: React.ReactNode, bgColour?: string, yPadding?: string } ) => {
  const backgroundColour = bgColour ?? 'bg-background'
  const vertPadding = yPadding ?? 'py-0'

  return (
    <section
      className={ `w-full min-h-[calc(100vh-96px)] ${ backgroundColour} ${ vertPadding }` }
    >
      <div 
        className={ `max-w-6xl mx-auto px-4` }>
        { children }
      </div>
    </section>
  )
}

export default Container
