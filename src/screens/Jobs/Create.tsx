import React, { useState, useEffect, HTMLProps, Fragment } from "react";

import "styles/general.scss";

import { Jobs, JobsItem } from "../../api/jobs";

import JobsItemComponent from "../../components/Pim/JobsItemComponent";
import { PageComponentProps } from "../../api/datalist";
import { getId, Item } from "../../api/Lib/Item";
import { Category, CategoryItem } from "../../api/category";
import { Redirect } from "react-router";
import CategoryItemComponent from "../../components/Pim/CategoryItemComponent";
import ProductItemComponent from "../../components/Pim/ProductItemComponent";
import { Spinner } from "../../components/Common/Spinner";

export default function CreateJobs({ match }: PageComponentProps) {
  const [created, setCreated] = useState(
    typeof match.params.id !== "undefined"
  );

  const [item, setItem] = useState(Jobs.entity.getItem());

  const [loaded, setLoaded] = useState(false);

  const [errors, setErrors] = useState({});

  const onChange = function<T>(item: T): void {};

  const Manager = new Item<JobsItem>(
    Jobs,
    setErrors,
    setLoaded,
    loaded,
    setItem,
    created,
    setCreated
  );

  useEffect(() => {
    Manager.Get(match.params.id);
  }, [Manager, match]);

  const [redirect, setRedirect] = useState("");
  useEffect(() => {
    if (loaded && !created && getId(item.data.id)) {
      const id = getId(item.data.id);
      setRedirect(`/pim/jobs/${id}`);
      console.log(created);
    }
  }, [created, item, loaded]);

  return (
    <Fragment>
      {redirect && <Redirect to={redirect} />}
      <Spinner loaded={loaded}>
        <JobsItemComponent
          item={item.data}
          loaded={loaded}
          created={created}
          onChange={e => {}}
          onCancel={e => {}}
          onError={e => {}}
          onSave={e => {
            // created ? Manager.Update(e) : Manager.Create(e);
          }}
          errors={null}
        />
      </Spinner>
    </Fragment>
  );
}
