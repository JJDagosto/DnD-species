import React from 'react';
import Card from './Card';
import species from "../data/especies.json";


const CardContainer = ({  }) => (
    <div className="container">
         <div className="row">
            
            {species.map((specie) => (
                <Card key={specie.id} title={specie.nombre} image={specie.imagen} traits={specie.traits} descripcion={specie.descripcion} />
            ))}
              </div>
    </div>
);

export default CardContainer;