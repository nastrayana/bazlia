import React, { useState, useEffect, HTMLProps, Fragment } from 'react';

import 'styles/general.scss';

import CategoryItemComponent from '../../components/Pim/CategoryItemComponent';
import { PageComponentProps } from '../../api/datalist';
import {Category, CategoryItem, useCategory, useItem} from '../../api/category';
import { getId, Item } from '../../api/Lib/Item';
import { Redirect } from 'react-router';
import ProductItemComponent from '../../components/Pim/ProductItemComponent';

export default function CreateCategory({ match }: PageComponentProps) {

  const { item, setItem, data } = useItem<CategoryItem>(Category, match);

  return (
    <Fragment>
      {/*{redirect && <Redirect to={redirect} />}*/}
      <div className="container"></div>
      {/*<CategoryItemComponent*/}
      {/*  item={item.data}*/}
      {/*  loaded={loaded}*/}
      {/*  created={created}*/}
      {/*  onChange={e => {}}*/}
      {/*  onCancel={e => {}}*/}
      {/*  onError={e => {}}*/}
      {/*  onSave={e => {*/}
      {/*    // created ? Manager.Update(e) : Manager.Create(e);*/}
      {/*  }}*/}
      {/*  errors={null}*/}
      {/*/>*/}

      <CategoryItemComponent {...data} />
    </Fragment>
  );
}
