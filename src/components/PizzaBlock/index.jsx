import { useState } from 'react';

export default function PizzaBlock({ ...prop }) {
  const [value, setvalue] = useState(0);

  const [activeTypePizza, setActiveTypePizza] = useState(0);
  const [activeSize, setActiveSize] = useState(0);

  const typePizza = ['тонкое', 'традиционное'];

  return (
    <div className="pizza-block-wrapper">
      <div class="pizza-block">
        <img class="pizza-block__image" src={prop.imageUrl} alt="Pizza" />
        <h4 class="pizza-block__title">{prop.title}</h4>
        <div class="pizza-block__selector">
          <ul>
            {prop.types.map((type, i) => (
              <li
                key={i}
                className={i === activeTypePizza ? 'active' : ''}
                onClick={() => setActiveTypePizza(i)}
              >
                {typePizza[type]}
              </li>
            ))}
          </ul>
          <ul>
            {prop.sizes.map((size, i) => (
              <li
                key={i}
                className={i === activeSize ? 'active' : ''}
                onClick={() => setActiveSize(i)}
              >
                {size} см.
              </li>
            ))}
          </ul>
        </div>
        <div
          onClick={() => {
            setvalue(value + 1);
          }}
          class="pizza-block__bottom"
        >
          <div class="pizza-block__price">{prop.price}</div>
          <div class="button button--outline button--add">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.8 4.8H7.2V1.2C7.2 0.5373 6.6627 0 6 0C5.3373 0 4.8 0.5373 4.8 1.2V4.8H1.2C0.5373 4.8 0 5.3373 0 6C0 6.6627 0.5373 7.2 1.2 7.2H4.8V10.8C4.8 11.4627 5.3373 12 6 12C6.6627 12 7.2 11.4627 7.2 10.8V7.2H10.8C11.4627 7.2 12 6.6627 12 6C12 5.3373 11.4627 4.8 10.8 4.8Z"
                fill="white"
              />
            </svg>
            <span>Добавить</span>
            <i>{value}</i>
          </div>
        </div>
      </div>
    </div>
  );
}
