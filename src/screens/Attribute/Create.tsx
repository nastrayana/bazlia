import React, { useState, useEffect, HTMLProps, Fragment } from "react";

import "styles/general.scss";

import AttributeItemComponent from "../../components/Pim/AttributeItemComponent";
import { PageComponentProps } from "../../api/datalist";
import { Attribute, AttributeInterface } from "../../api/attribute";
import { getId, Item } from "../../api/Lib/Item";
import { Redirect } from "react-router";
import { Spinner } from "../../components/Common/Spinner";
import {useItem} from "../../api/category";

export default function CreateAttribute({ match }: PageComponentProps) {

  const { item, setItem, loaded, data, redirect } = useItem<AttributeInterface>(
      Attribute,
      match
  );

  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}
      <Spinner loaded={loaded}>
        <AttributeItemComponent
            {...data}
        />
      </Spinner>
    </Fragment>
  );
}
