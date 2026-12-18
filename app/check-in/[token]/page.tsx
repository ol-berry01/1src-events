import { notFound } from 'next/navigation'

import { prisma } from '@/lib/prisma'

const CheckInPage = async ( { params } : { params : Promise<{ token : string }> }) => {
  const { token } = await params
  const event = await prisma.event.findUnique( {
    where: {
      checkInToken: token
    },
    select: {
      id: true,
      title: true
    }
  } )

  if ( ! event ) {
    notFound()
  }

  return (
    <div>CheckInPage</div>
  )
}

export default CheckInPage