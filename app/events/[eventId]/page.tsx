const EventDetailsPage = async ( { params } : { params : Promise<{ eventId : string }> } ) => {
  const { eventId } = await params

  return (
    <div>EventDetailsPage</div>
  )
}

export default EventDetailsPage