import React, { useState, useEffect, HTMLProps, Fragment } from 'react';

import 'styles/general.scss';

import { Brand, BrandItem } from '../../api/brand';

import BrandItemComponent from '../../components/Pim/BrandItemComponent';
import { PageComponentProps } from '../../api/datalist';

export default function CreateBrand({ match }: PageComponentProps) {
  const [item, setItem] = useState(Brand.entity.getItem());

  const [loaded, setLoaded] = useState(false);

  const [errors, setErrors] = useState({});

  const onChange = function<T>(item: T): void {};

  useEffect(() => {
    const response = Brand.request.get(match.params.id);

    response
      .then(function(result) {
        console.log(result.data);

        const attributeset = Brand.entity.getItem(result);

        console.log(attributeset);

        setItem(result.data.content);
      })
      .catch(function(reason) {
        console.log(reason);
      })
      .finally(function() {
        setLoaded(true);
      });
  }, [match]);

  return (
    <Fragment>
      <div className="container"></div>
      {/*<BrandItemComponent*/}
      {/*    item={item.data}*/}
      {/*    loaded={loaded}*/}
      {/*    onChange={e=>{}}*/}
      {/*    onCancel={e=>{}}*/}
      {/*    onError={e=>{}}*/}
      {/*    onSave={item=>{CreateOrUpdateItem<BrandItem>({*/}
      {/*        item,*/}
      {/*        setItem,*/}
      {/*        getter:Brand.entity.getItem,*/}
      {/*        setErrors,*/}
      {/*        update:Brand.request.update,*/}
      {/*        create:Brand.request.create*/}
      {/*    })*/}
      {/*    }}*/}
      {/*    errors={null}*/}
      {/*/>*/}
    </Fragment>
  );
}
