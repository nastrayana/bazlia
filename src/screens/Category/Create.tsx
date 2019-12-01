import React, { useState, useEffect, HTMLProps, Fragment } from "react";

import "styles/general.scss";

import CategoryItemComponent from "../../components/Pim/CategoryItemComponent";
import { PageComponentProps } from "../../api/datalist";
import {
  Category,
  CategoryItem,
  CategoryAttributePayloadInterface,
  useCategory,
  useItem
} from "../../api/category";
import { getId, Item } from "../../api/Lib/Item";
import { Redirect } from "react-router";
import ProductItemComponent from "../../components/Pim/ProductItemComponent";
import { ProductVariationInterface } from "../../api/product";
import { Spinner } from "../../components/Common/Spinner";
import AttributeItemComponent from "../../components/Pim/AttributeItemComponent";

export default function CreateCategory({ match }: PageComponentProps) {
  const { item, setItem, loaded, data, created, redirect, Manager } = useItem<
    CategoryItem
  >(Category, match);

  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}
      <Spinner loaded={loaded}>
        <CategoryItemComponent
          {...data}
          onAddAttribute={v => {
            console.log(v);
            Manager.Map<CategoryAttributePayloadInterface>(
              v,
              getId(item.data._id),
              "addAttribute"
            );
          }}
        />
      </Spinner>
    </Fragment>
  );
}
