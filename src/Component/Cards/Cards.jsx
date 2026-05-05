import 'react';
import { use } from 'react';
import Card from '../Card/Card';

const Cards = ({ cardsData, inProgress, setInProgress }) => {
    const cardData = use(cardsData);
    return (
        <div>
            <h1 className='font-semibold text-2xl my-4'>Customer Tickets</h1>
            <div className='grid grid-cols-2 gap-4'>
                {cardData.map((card) => (
                    <Card key={card.id} card={card} inProgress={inProgress} setInProgress={setInProgress} />
                ))}
            </div>
        </div>
    );
};

export default Cards;