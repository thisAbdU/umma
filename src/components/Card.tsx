import type { Offering } from '../data'
import { Icon } from './Icon'

export function Card({ offering, onOpen }: { offering: Offering; onOpen: (o: Offering) => void }) {
  return (
    <button class="card" data-reveal onClick={() => onOpen(offering)}>
      <span class="card__icon"><Icon name={offering.icon} size={24} /></span>
      <h3>{offering.title}</h3>
      <p>{offering.summary}</p>
      <span class="card__more">Learn more <Icon name="arrow" size={16} /></span>
    </button>
  )
}
