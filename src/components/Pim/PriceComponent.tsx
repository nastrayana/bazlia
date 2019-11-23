import { Tab, Tabs } from 'react-bootstrap';
import InputText from '../Input/Text';
import { handleChange, handleEvent, TParams } from '../../api/utils';
import MultiLingualTextBox from '../Input/MultiLingualTextBox';
import BooleanInput from '../Input/BooleanInput';
import { Jobs, JobsItem } from '../../api/jobs';
import React, { useEffect, useState } from 'react';
import {GeneralComponent, ItemStatus, MainComponentInterface} from '../../api/datalist';
import {Price} from "../../api/product";


const PriceComponent: React.FC<GeneralComponent<Price>> = props => {
  const { onChange, onSave, onError, onCancel, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(props.loaded);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

  useEffect(() => {
    onChange(item);
  }, [item]);

  useEffect(() => {
    setLoaded(props.loaded);
  }, [props.loaded]);

  return (
    <>
      {!loaded && <div>Loading...</div>}
      {loaded && (
          <>
            <InputText label="Original" placeholder="Original Price" value={item.original} onChange={e=>handleEvent(e, setItem, item, 'original')}/>
            <InputText label="Currency" placeholder="Currency" value={item.currency} onChange={e=>handleEvent(e, setItem, item, 'currency')} />
            <InputText label="Special" placeholder="Special Price" value={item.special} onChange={e=>handleEvent(e, setItem, item, 'special')} />
          </>
      )}
    </>
  );
};
export default PriceComponent;
