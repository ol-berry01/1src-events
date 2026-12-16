'use client'

import { useQRCode } from 'next-qrcode'

const EventQRCode = ( { url } : { url : string } ) => {
  const { SVG } = useQRCode()

  return (
    <SVG 
      text={ url }
      options={ {
        width: 319,
        color: {
          dark: '#b1e831',
          light: '#171717'
        }
      } }
    />
  )
}

export default EventQRCode