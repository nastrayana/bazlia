import React, {useState, useEffect, HTMLProps, Fragment, useContext} from 'react';

import 'styles/general.scss';

import ProductItemComponent from '../../components/Pim/ProductItemComponent';
import { PageComponentProps } from '../../api/datalist';
import {Product, ProductItem, ProductVariationInterface} from '../../api/product';
import { getId, Item } from '../../api/Lib/Item';
import { Redirect } from 'react-router';
import {CategoryItem, useCategory, useItem, useProduct} from "../../api/category";
import {BamanContext} from "../../App";
import {Spinner} from "../../components/Common/Spinner";

export default function CreateProduct({ match }: PageComponentProps) {
  // const { item, setItem, data } = useProduct<ProductItem>(match);
  const { item, setItem, data, loaded, Manager } = useItem<ProductItem>(Product, match);
  const [redirect, setRedirect] = useState('');
  // useEffect(() => {
  //   if (loaded && !created && getId(item.data.id)) {
  //     const id = getId(item.data.id);
  //     setRedirect(`/pim/product/${id}`);
  //     console.log(created);
  //   }
  // }, [item]);
  const user = useContext(BamanContext);

  const ThemedButton = () => (
      <BamanContext.Consumer>
        {value => (
            <p>asdsad</p>
        )}
      </BamanContext.Consumer>
  );
  return (
      <Spinner loaded={loaded}>
          <ProductItemComponent  {...data}
                                 onAddVariation={
                                     v=>Manager.Map<ProductVariationInterface>(v, item.id, 'addVariation')
                                 }
                                 onDeleteVariation={e=>{}}
                                 onEditVariation={e=>{}}
                                 onAddMedia={e=>{}}
                                 onSetDefaultMedia={e=>{}}
          />
      </Spinner>
  );
}
