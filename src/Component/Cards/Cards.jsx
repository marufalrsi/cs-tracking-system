import 'react';
import { use } from 'react';
import Card from '../Card/Card';

const Cards = ({ cardsData, removecards, inProgress, setInProgress }) => {
    var cards = use(cardsData);
    cards = cards.filter(card => !removecards.includes(card));
    return (
        <div>
            <h1 className='font-semibold text-2xl my-4'>Customer Tickets</h1>
            <div className='sm:block md:grid grid-cols-2 gap-4'>
                {cards.map((card) => (
                    <Card key={card.id} card={card}  inProgress={inProgress} setInProgress={setInProgress} />
                ))}
            </div>
        </div>
    );
};

export default Cards;