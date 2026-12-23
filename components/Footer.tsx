import Image from 'next/image'
import Link from 'next/link'

import { FaInstagram, FaWhatsapp, FaStrava } from 'react-icons/fa6'

const Footer = () => {
  return (
    <footer
      className={ 'bg-black border-t !border-primary' }
    >
      <div
        className={ 'w-full max-w-6xl mx-auto px-4 pt-20 pb-8 flex flex-1 flex-col items-center' }
      >
        <Image 
          src={ '/club-logo.jpg' }
          alt={ 'One Stride Run Club' }
          width={ 96 }
          height={ 96 }
        />
        <h2 
          className={ 'text-3xl text-text font-bold uppercase' }
        >
          One Stride Run Club
        </h2>
        <p
          className={ 'text-muted-foreground text-sm uppercase' }
        >
          New chapter. Same purpose
        </p>

        {/* footer - social links */}
      <nav
        className={ 'my-8 flex gap-12' }
      >
        <Link
          href={ 'https://www.instagram.com/onestride.run.club/' }
          target={ '_blank' }
          className={ 'text-foreground-muted transition duraction-300 hover:text-primary hover:scale-125' }
        >
          <FaInstagram
            size={ 24 }
          />
        </Link>
        <Link
          href={ 'https://l.instagram.com/?u=https%3A%2F%2Fchat.whatsapp.com%2FLllFKY6zcBvK3ni0AKNDda%3Fs%3Dcl%26p%3Da%26mlu%3D4%26ilr%3D4%26utm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio%26fbclid%3DPAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaesJ5oJq_IlHvbWXLifiisqi2P9U_HA7hJaL225ji3CBdauP7qvxDBn5gW99Q_aem_dEuKAD2jKsvu-2fecbq5PA&e=AUB67ER13Ncgp78GKsKn6qtBJi3PoNPeJB-K-o3F9LrVDMbKD0sfXJ8Hv0xB0Ntpnk0S4Fn2oNwZPjqZvW3TxC-5hY075xtXjUZDCvxAKfWODy25F-TNwLyVwgg59DCztzbnwypkjU0W' }
          target={ '_blank' }
          className={ 'text-foreground-muted transition duraction-300 hover:text-primary hover:scale-125' }
        >
          <FaWhatsapp
            size={ 24 }
          />
        </Link>
        <Link
          href={ 'https://www.strava.com/clubs/1235690' }
          target={ '_blank' }
          className={ 'text-foreground-muted transition duraction-300 hover:text-primary hover:scale-125' }
        >
          <FaStrava
            size={ 24 }
          />
        </Link>
      </nav>
      </div>
      <div 
        className={ 'bg-primary text-background w-full' }
      >
        <div 
          className={ 'w-full max-w-6xl mx-auto px-4 py-4 flex flex-1 flex-col md:flex-row justify-center md:justify-between items-center gap-2' }
        >
          <p
            className={ 'text-xs font-medium' }
          >
            &copy;{ `${ new Date().getFullYear() } One Stride Run Club` }
          </p>
          <p
            className={ 'text-xs font-medium' }
          >
            Made by <Link href={ 'https://littlemonsterdigital.co.uk' } target={ '_blank' }>Little Monster Digital</Link>
          </p>
        </div>
      </div>
        
    </footer>
  )
}

export default Footer
