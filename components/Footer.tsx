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
          href={ '#' }
        >
          <FaInstagram
            size={ 24 }
            className={ 'text-foreground-muted transition duraction-300 hover:text-primary hover:scale-104' }
          />
        </Link>
        <Link
          href={ '#' }
          className={ 'text-foreground-muted transition duraction-300 hover:text-primary hover:scale-104' }
        >
          <FaWhatsapp
            size={ 24 }
          />
        </Link>
        <Link
          href={ '#' }
          className={ 'text-foreground-muted transition duraction-300 hover:text-primary hover:scale-104' }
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
