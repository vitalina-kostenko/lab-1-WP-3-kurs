import React from 'react';
import CITY from "../../city";


export const CardsInfo = () => {
    return (
        <div className='container'>
            {CITY.map((desc) => (
                <div key={desc.id}>
                    <p className='cards-info-name'>{desc.name}</p>
                    <p className='cards-info-description'>{desc.description}</p>
                </div>
            ))}
        </div>
    );
};
