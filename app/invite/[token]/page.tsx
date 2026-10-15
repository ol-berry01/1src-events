const EventInvite = async ( 
  { 
    params,
    searchParams
  } : 
  { 
    params : Promise<{ token : string }> 
    searchParams: Promise<{ submitted? : string }>
  } ) => {
  const { token } = await params
  const { submitted } = await searchParams

  return (
    <p>EventInvite</p>
  )
}

export default EventInvite