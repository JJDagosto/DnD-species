import React from 'react';
import './Card.css';

const Card = ({ title, image, descripcion, traits }) => {

    const link = `https://dnd5e.wikidot.com/lineage:${title}`;

    return (
        <div className="col-12 col-sm-6 col-lg-4 col-xl-3 my-3">
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', color: 'inherit' }}
            >
                <div className="species-card">

                    <div className="species-front">
                        <h2 className="species-card-title mt-2">{title}</h2>
                        <img
                            src={image}
                            alt={title}
                            className="species-card-image"
                        />
                    </div>

                    <div className="species-back">
                        <h2>{title}</h2>

                        <p>{descripcion}</p>
                        <br />

                        <span className="traits-title">Traits:</span>

                        <p>{traits}</p>
                    </div>

                </div>
            </a>
        </div>
    );
};

export default Card;