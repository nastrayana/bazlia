import React, { useState, useEffect, HTMLProps, Fragment } from "react";

import "styles/general.scss";

import AttributeItemComponent from "../../components/Pim/AttributeItemComponent";
import { PageComponentProps } from "../../api/datalist";
import { Attribute, AttributeInterface } from "../../api/attribute";
import { getId, Item } from "../../api/Lib/Item";
import { Redirect } from "react-router";
import { Spinner } from "../../components/Common/Spinner";

export default function CreateAttribute({ match }: PageComponentProps) {
  const [created, setCreated] = useState(
    typeof match.params.id !== "undefined"
  );

  const [item, setItem] = useState(Attribute.entity.getItem());

  const [loaded, setLoaded] = useState(false);

  const [errors, setErrors] = useState({});

  const Manager = new Item<AttributeInterface>(
    Attribute,
    setErrors,
    setLoaded,
    loaded,
    setItem,
    created,
    setCreated
  );

  useEffect(() => {
    // const response = Attribute.request.get(match.params.id);

    Manager.Get(match.params.id);

    // response.then(function (result) {
    //
    //   console.log(result.data);
    //
    //   let attribute = Attribute.entity.getItem(result);
    //
    //   console.log(attribute);
    //
    //   setItem(result.data.content);

    // })
    // .catch(function (reason) {
    //
    //   console.log(reason);
    // })
    // .finally(function () {
    //   setLoaded(true);
    // })
  }, [Manager, match]);

  const [redirect, setRedirect] = useState("");
  useEffect(() => {
    if (loaded && !created && getId(item.data.id)) {
      const id = getId(item.data.key);
      setRedirect(`/pim/attribute/${id}/edit`);
      console.log(created);
    }
  }, [created, item, loaded]);

  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}
      <Spinner loaded={loaded}>
        <AttributeItemComponent
          item={item.data}
          loaded={loaded}
          created={created}
          onChange={e => {}}
          onCancel={e => {}}
          onError={e => {}}
          onSave={e => {
            created ? Manager.Update(e) : Manager.Create(e);
          }}
          errors={null}
        />
      </Spinner>
    </Fragment>
  );
}
