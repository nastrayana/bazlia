import React, { useState, useEffect, HTMLProps, Fragment } from "react";

import "styles/general.scss";

import { Brand, BrandItem } from "../../api/brand";

import BrandItemComponent from "../../components/Pim/BrandItemComponent";
import { PageComponentProps } from "../../api/datalist";
import { getId, Item } from "../../api/Lib/Item";
import { Category, CategoryItem, useItem } from "../../api/category";
import { Redirect } from "react-router";
import CategoryItemComponent from "../../components/Pim/CategoryItemComponent";
import ProductItemComponent from "../../components/Pim/ProductItemComponent";
import { Spinner } from "../../components/Common/Spinner";

export default function CreateBrand({ match }: PageComponentProps) {
  // const [created, setCreated] = useState(typeof match.params.id !== 'undefined');
  //
  // const [item, setItem] = useState(Brand.entity.getItem());
  //
  // const [loaded, setLoaded] = useState(false);
  //
  // const [errors, setErrors] = useState({});
  //
  // const onChange = function<T>(item: T): void {};
  //
  // const Manager = new Item<BrandItem>(Brand, setErrors, setLoaded, loaded, setItem, created, setCreated);
  //
  // useEffect(() => {
  //   Manager.Get(match.params.id);
  // }, [match]);
  //
  // const [redirect, setRedirect] = useState('');
  // useEffect(() => {
  //   if (loaded && !created && getId(item.data.id)) {
  //     const id = getId(item.data.id);
  //     setRedirect(`/pim/brand/${id}`);
  //     console.log(created);
  //   }
  // }, [item]);
  //

  const { item, setItem, loaded, data, redirect } = useItem<BrandItem>(
    Brand,
    match
  );
  // useEffect(() => {
  //   setId(match.params.id);
  // }, [match]);
  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}

      <Spinner loaded={loaded}>
        <BrandItemComponent {...data} />
      </Spinner>
      {/*<BrandItemComponent {...data} />*/}
      {/*{redirect && <Redirect to={redirect} />}*/}
      {/*<BrandItemComponent*/}
      {/*  item={item.data}*/}
      {/*  loaded={loaded}*/}
      {/*  created={created}*/}
      {/*  onChange={e => {}}*/}
      {/*  onCancel={e => {}}*/}
      {/*  onError={e => {}}*/}
      {/*  onSave={e => {*/}
      {/*    created ? Manager.Update(e) : Manager.Create(e);*/}
      {/*  }}*/}
      {/*  errors={null}*/}
      {/*/>*/}
    </Fragment>
  );
}
