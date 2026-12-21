import Link from 'next/link'

const Footer = () => {
  return (
    <footer
      className={ 'bg-black border-t !border-primary' }
    >
      <div
        className={ 'w-full max-w-6xl mx-auto px-4 py-8 flex flex-1 flex-col' }
      >
        Footer
      </div>
      <div className="bg-primary text-background w-full">
        <div className="w-full max-w-6xl mx-auto px-4 py-4 flex flex-1 flex-col md:flex-row justify-center md:justify-between items-center gap-2">
          <p
            className={ 'text-xs font-medium' }
          >
            &copy;{ `${ new Date().getFullYear() } One Stride Run Club` }
          </p>
          <p
            className={ 'text-xs font-medium' }
          >
            Made by <Link href={ 'https://littlemonsterdigital.co.uk' }>Little Monster Digital</Link>
          </p>
        </div>
      </div>
        
    </footer>
  )
}

export default Footer
