import React, {
  useState,
  useEffect,
  HTMLProps,
  Fragment,
  useContext
} from "react";

import "styles/general.scss";

import { PageComponentProps } from "../../api/datalist";
import { Category, CategoryItem, useItem } from "../../api/category";
import { BamanContext } from "../../App";
import { Spinner } from "../../components/Common/Spinner";
import UserItemComponent from "../../components/Pim/UserItemComponent";
import { User, UserItem } from "../../api/user";
import CreateSellerItemComponent from "../../components/Pim/CreateSellerItemComponent";
import { Redirect } from "react-router";
import { Seller, SellerItem } from "../../api/User/seller";

export default function CreateSellerUser({ match }: PageComponentProps) {
  // const { item, setItem, data } = useProduct<ProductItem>(match);
  const { item, setItem, loaded, data, created, redirect, Manager } = useItem<
    SellerItem
  >(Seller, match);

  return (
    <>
      {redirect && <Redirect to={redirect} />}
      <Spinner loaded={loaded}>
        <CreateSellerItemComponent {...data} />
      </Spinner>
    </>
  );
}
