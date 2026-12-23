const Container = ( { children } : { children : React.ReactNode } ) => {
  return (
    <section>
      <div className="container">
        { children }
      </div>
    </section>
  )
}

export default Container
