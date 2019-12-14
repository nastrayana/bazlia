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
  const { item, setItem, loaded, data, redirect } = useItem<BrandItem>(
    Brand,
    match
  );
  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}

      <Spinner loaded={loaded}>
        <BrandItemComponent {...data} />
      </Spinner>
    </Fragment>
  );
}
