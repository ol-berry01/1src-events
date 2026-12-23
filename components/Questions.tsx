import { Badge } from './ui/badge'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion"

const faqs = [
  {
    value: 'faq-1',
    trigger: 'How do I join a run?',
    content:
      'Simply check our evemts page and show up at the meeting point! We recommend joining our WhatsApp group for any updates on meeting location.',
  },
  {
    value: 'faq-2',
    trigger: 'What is the club philosophy?',
    content:
      'We believe in \'Social First, Running Second.\' It\'s about community, mental health and shared experiences. We never leave anyone behind.',
  },
  {
    value: 'faq-3',
    trigger: 'Is there a membership fee?',
    content:
      'One Stride is a free community driven initiative. We run for the love of the sport and the company. Occasionally we host special events that might have a small cost for logistics.',
  },
  {
    value: 'faq-4',
    trigger: 'Do I need to be fast?',
    content:
      'Absolutely not. Our 5km sessions are where you can run at your own speed or chill with friends. Our monthly weekend \'Knead For Speed\' & \'Long Stride\' group runs are for those looking for a bit more community at an easy pace.',
  },
]

const Questions = () => {
  return (
    <section
      id={ 'faq' }
      className={ 'bg-alt text-text py-24 flex flex-col items-center' }
    >
      <Badge
        className={ 'mb-2' }
      >
        FAQ&apos;s
      </Badge>
      <h3 
        className={ 'mb-6 text-3xl font-semibold' }
      >
        Common questions
      </h3>

      <Accordion 
        type={ 'single' } 
        collapsible
        className={ 'max-w-2xl flex flex-col gap-4' }
      >
        { faqs.map( (faq ) => (
        <AccordionItem 
          key={ faq.value } 
          value={ faq.value }
          className={ 'bg-text text-background rounded-[14px] overflow-hidden transition duration-300  hover:shadow-lg/15 hover:shadow-text hover:scale-102' }
        >
          <AccordionTrigger
            className={ 'p-4 rounded-0 text-xl font-semibold hover:no-underline hover:cursor-pointer' }
          >
            { faq.trigger }
          </AccordionTrigger>
          <AccordionContent
            className={ 'p-4 pt-0 text-lg' }
          >
            { faq.content }
          </AccordionContent>
        </AccordionItem>
      ))}
      </Accordion>
    </section>
  )
}

export default Questions
