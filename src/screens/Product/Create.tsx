import React, { Fragment } from "react";

import "styles/general.scss";

import ProductItemComponent from "../../components/Pim/ProductItemComponent";
import { PageComponentProps } from "../../api/datalist";
import { Product, ProductItem } from "../../api/product";
import { IdObject } from "../../api/Lib/Item";
import { Redirect } from "react-router";
import { useItem } from "../../api/category";
import { ProductVariationPayloadInterface } from "../../api/Product/variation";

export default function CreateProduct({ match }: PageComponentProps) {
  // const { item, setItem, data } = useProduct<ProductItem>(match);
  const { item, setItem, data, loaded, redirect, Manager } = useItem<
    ProductItem
  >(Product, match);

  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}
      <ProductItemComponent
        {...data}
        onAddVariation={v =>
          Manager.Map<ProductVariationPayloadInterface>(
            v,
            item.data.productId as string,
            "addVariation"
          )
        }
        onDeleteVariation={e => {
          Manager.Map<IdObject>(
            e,
            item.data.productId as string,
            "deleteVariation"
          );
        }}
        onEditVariation={e => {}}
        onAddMedia={e => {}}
        onSetDefaultMedia={e => {}}
      />
    </Fragment>
  );
}
