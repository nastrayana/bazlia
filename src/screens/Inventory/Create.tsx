import React, {useState, useEffect, HTMLProps, Fragment, useContext} from 'react';

import 'styles/general.scss';

import InventoryItemComponent from '../../components/Pim/InventoryItemComponent';
import { PageComponentProps } from '../../api/datalist';
import {Inventory, InventoryInterface, InventoryModel} from '../../api/inventory';
import { getId, Item } from '../../api/Lib/Item';
import { Redirect } from 'react-router';
import {BamanContext} from "../../App";
import {useItem} from "../../api/category";

export default function CreateInventory({ match }: PageComponentProps) {
  const { item, setItem, data } = useItem<InventoryInterface>(Inventory, match);
  const [redirect, setRedirect] = useState('');
  // useEffect(() => {
  //   if (loaded && !created && getId(item.data.id)) {
  //     const id = getId(item.data.id);
  //     setRedirect(`/pim/inventory/${id}`);
  //     console.log(created);
  //   }
  // }, [item]);
  const user = useContext(BamanContext);

  const ThemedButton = () => (
      <BamanContext.Consumer>
        {value => (
            <p>asdsad</p>
        )}
      </BamanContext.Consumer>
  );

  return (
    <Fragment>
      <div className="container"></div>
      <InventoryItemComponent
          {...data}
      />
    </Fragment>
  );
}
