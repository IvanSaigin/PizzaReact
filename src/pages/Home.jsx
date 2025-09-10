import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';

import Categories from '../components/Categories';
import Sort from '../components/Sort';
import PizzaBlock from '../components/PizzaBlock';
import Skeleton from '../components/PizzaBlock/Skeleton';
import { contextInput } from '../App';
import { setCategoryId } from '../redux/Slice/filterSlice';

const Home = () => {
  const categoryId = useSelector((state) => state.filter.categoryId);
  const sortType = useSelector((state) => state.filter.sort.sortProperty);
  const dispath = useDispatch();

  const [items, setItems] = useState([]);

  const [load, setLoad] = useState(true);
  const [loadButton, setLoadButton] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 4;
  const { searchValue } = React.useContext(contextInput);

  useEffect(() => {
    setLoad(true);

    let urlParams = new URLSearchParams({
      category: categoryId > 0 ? categoryId : '',
      sortBy: sortType.replace('-', ''),
      order: sortType.includes('-') ? 'desc' : 'asc',
      page: page,
      limit: limit,
      search: searchValue ? searchValue : '',
    });

    axios
      .get(`https://68b57b6de5dc090291af2e54.mockapi.io/items?${urlParams.toString()}`)
      .then((res) => {
        console.log(res.data);
        setItems((prev) => [...prev, ...res.data]);
        if (res.data.length < limit) {
          setLoadButton(false);
        } else {
          setLoadButton(true);
        }
        setLoad(false);
      });
  }, [page, categoryId, sortType, searchValue]);

  return (
    <div className="container">
      <div className="content__top">
        <Categories onClickCategory={(i) => dispath(setCategoryId(i))} value={categoryId} />
        <Sort />
      </div>
      <h2 className="content__title">Все пиццы</h2>
      <div className="content__items">
        {load
          ? [...new Array(3)].map((_, i) => <Skeleton key={i} />)
          : items.map((obj) => <PizzaBlock key={obj.id} {...obj} />)}
      </div>
      {loadButton && (
        <button
          style={{
            color: '#fff',
            backgroundColor: '#ff6600',
            border: 'none',
            padding: '10px 16px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '20px',
            display: 'block',
            margin: '20px auto',
          }}
          onClick={() => setPage((page) => page + 1)}
        >
          Показать еще
        </button>
      )}
    </div>
  );
};

export default Home;
