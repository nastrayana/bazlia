import React, { useState, useEffect, HTMLProps, Fragment } from "react";

import "styles/general.scss";

import CategoryItemComponent from "../../components/Pim/CategoryItemComponent";
import { PageComponentProps } from "../../api/datalist";
import {
  Category,
  CategoryItem,
  CategoryAttributePayloadInterface,
  useItem
} from "../../api/category";
import { getId, Item } from "../../api/Lib/Item";
import { Redirect } from "react-router";
import { Spinner } from "../../components/Common/Spinner";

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
          onEditAttribute={v => {
            console.log(v);
            Manager.Map<CategoryAttributePayloadInterface[]>(
              v,
              getId(item.data._id),
              "addAttribute"
            );
          }}
          onDeleteAttribute={v => {
            Manager.Map<string>(v, getId(item.data._id), "deleteAttribute");
          }}
        />
      </Spinner>
    </Fragment>
  );
}
