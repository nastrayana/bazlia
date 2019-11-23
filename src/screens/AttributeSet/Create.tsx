import React, { useState, useEffect, HTMLProps, Fragment } from 'react';

import 'styles/general.scss';

import { AttributeSet, AttributeSetItem } from '../../api/attribute-set';

import AttributeSetItemComponent from '../../components/Pim/AttributeSetItemComponent';
import { Notify, PageComponentProps } from '../../api/datalist';
import { Item } from '../../api/Lib/Item';
import { Attribute, AttributeItem } from '../../api/attribute';
import ProductItemComponent from '../../components/Pim/ProductItemComponent';
import {Spinner} from "../../components/Common/Spinner";
import {useItem} from "../../api/category";

export default function CreateAttributeSet({ match }: PageComponentProps) {
  // const [created, setCreated] = useState(typeof match.params.id !== 'undefined');

  // const [item, setItem] = useState(AttributeSet.entity.getItem());

  // const [loaded, setLoaded] = useState(false);

  // const [errors, setErrors] = useState({});

  // const Manager = new Item<AttributeSetItem>(AttributeSet, setErrors, setLoaded, loaded, setItem, created, setCreated);

   const {item, data, Manager, loaded, created} = useItem<AttributeSetItem>(AttributeSet,match)

  // useEffect(() => {
  //   if (created) {
  //     const response = AttributeSet.request.get(match.params.id);
  //
  //     response
  //       .then(function(result) {
  //         console.log(result.data);
  //
  //         const attributeset = AttributeSet.entity.getItem(result);
  //
  //         console.log(attributeset);
  //
  //         setItem(result.data.content);
  //       })
  //       .catch(function(reason) {
  //         console.log(reason);
  //       })
  //       .finally(function() {
  //         setLoaded(true);
  //       });
  //   } else {
  //     setLoaded(true);
  //   }
  // }, [match, created]);
  // useEffect(() => {
  //   setCreated(typeof match.params.id !== 'undefined');
  // }, [match]);
  return (
    <Fragment>
        <Spinner loaded={loaded}>
      <AttributeSetItemComponent
        item={item.data}
        loaded={loaded}
        created={created}
        onChange={e => {}}
        onCancel={e => {}}
        onError={e => {}}
        onAttributeAdd={e => {
          Manager.Map<string>(e, item.data._id as string, 'addAttribute');
          // addAttributeToAttributeSetRequest(item.data._id as string, e).then(function (response) {
          //
          //     setItem(getAttributeSet(response) )
          //     Notify('Saved!');
          //
          //
          // })
        }}
        onAttributeDelete={e => {
          // deleteAttributeToAttributeSetRequest(item.data._id as string, e).then(function (response) {
          //
          //     setItem(getAttributeSet(response) )
          //     Notify('Saved!');
          //
          // })
        }}
        onSave={e => {
          created ? Manager.Update(e) : Manager.Create(e);
        }}
        errors={null}
      />
        </Spinner>
    </Fragment>
  );
}
