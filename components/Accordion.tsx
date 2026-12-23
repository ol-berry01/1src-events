import { Badge } from './ui/badge'

const Accordion = () => {
  return (
    <section
      className={ 'bg-[#f7f3eb] py-24 flex flex-col items-center' }
    >
      <Badge
        variant={ 'outlinealt' }
        className={ 'mb-2' }
      >
        FAQ&apos;s
      </Badge>
      <h3 
        className={ 'text-background text-3xl font-semibold' }
      >
        Common questions
      </h3>
    </section>
  )
}

export default Accordion
