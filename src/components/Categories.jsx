import React, { useState } from 'react';

export default function Categories({ value, onClickCategory }) {
  const categories = ['Все', 'Мясные', 'Вегетарианская', 'Гриль', 'Острые', 'Закрытые'];
  return (
    <div class="categories">
      <ul>
        {categories.map((valueCategory, index) => (
          <li
            key={index}
            onClick={() => onClickCategory(index)}
            className={value === index ? 'active' : ''}
          >
            {valueCategory}
          </li>
        ))}
      </ul>
    </div>
  );
}
