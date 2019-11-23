import React, { BaseSyntheticEvent, HTMLAttributes, useEffect, useState } from 'react';
import { Data, Item, ItemManager } from '../../../api/Lib/Item';
import {useRelation} from "../../../api/category";

export interface InputRelationProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  placeholder?: string;
  className?: string;
  entity: ItemManager<any>;
  key?: number;
}

const ProductAttributeRelation: React.FC<InputRelationProps> = props => {
  const { entity, value, ...rest } = props;

  const placeholder = typeof props.placeholder !== 'undefined' ? props.placeholder : '';

  const className = typeof props.className !== 'undefined' ? props.className : 'form-control';


  const {data} = useRelation(entity,props.value);


  // const [value, setValue] = useState(props.value);

  const [loaded, setLoaded] = useState(false);

  const [errors, setErrors] = useState({});

  // const [item, setItem] = useState(entity.entity.getItem());

  // useEffect(() => {
  //   if (value && !loaded) {
  //     // Manager.Get(props.value);
  //     setLoaded(true);
  //   }
  //   // setValue(props.value as string);
  // }, [props.value]);
  useEffect(() => {

  }, [value]);
  return (
    <div className={className} placeholder={placeholder} {...rest}>
      {data.item.name}
    </div>
  );
};

export default ProductAttributeRelation;
