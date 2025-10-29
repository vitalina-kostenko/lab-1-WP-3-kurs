import React, {useState} from 'react';

interface Image {
    id: number;
    src: string;
    alt: string;
    name: string;
}

function ImageCards() {
    const initialImages: Image[] = [
        {id: 1, src: '/photo/krarow.jpg', alt: 'Karow', name: 'Karow'},
        {id: 2, src: '/photo/potsdam.jpg', alt: 'Potsdam', name: 'Potsdam'},
        {id: 3, src: '/photo/prague.jpg', alt: 'Prague', name: 'Prague'},
        {id: 4, src: '/photo/rome.jpg', alt: 'Rome', name: 'Rome'},
    ]

    return (
        <>
            <div className='container'>
                {initialImages.map((image) => (
                    <div
                        key={image.id}
                        className='img-card'
                        // onClick={() => setSelectImg(image)}
                    >
                        <img
                            src={image.src}
                            alt={image.alt}
                            className='img-fill'
                        />
                        <div className='img-name'>
                            {image.name}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

export default ImageCards;