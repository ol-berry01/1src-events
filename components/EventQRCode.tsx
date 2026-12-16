import { useQRCode } from 'next-qrcode'

const EventQRCode = ( { url } : { url : string } ) => {
  const { SVG } = useQRCode()

  return (
    <SVG 
      text={ url }
      options={ {
        width: 360,
        color: {
          dark: '#111111',
          light: '#b1e831'
        }
      } }
    />
  )
}

export default EventQRCode