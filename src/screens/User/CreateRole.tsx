import React, { useState, useEffect, HTMLProps, Fragment } from "react";

import "styles/general.scss";
import { PageComponentProps } from "../../api/datalist";
import { Redirect } from "react-router";
import { Spinner } from "../../components/Common/Spinner";
import {useItem} from "../../api/category";
import {Role, RoleItem} from "../../api/User/role";
import RoleItemComponent from "../../components/User/RoleItemComponent";

export default function CreateRole({ match }: PageComponentProps) {

  const { item, setItem, loaded, data, redirect } = useItem<RoleItem>(
      Role,
      match
  );

  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}
      <Spinner loaded={loaded}>
        <RoleItemComponent
            {...data}
        />
      </Spinner>
    </Fragment>
  );
}
