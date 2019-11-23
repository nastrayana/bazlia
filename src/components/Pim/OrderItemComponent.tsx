import { Tab, Tabs } from 'react-bootstrap';
import InputText from '../Input/Text';
import { handleChange, handleEvent, TParams } from '../../api/utils';
import MultiLingualTextBox from '../Input/MultiLingualTextBox';
import BooleanInput from '../Input/BooleanInput';
import { Order, OrderItem } from '../../api/order';
import React, { useEffect, useState } from 'react';
import { ItemStatus, MainComponentInterface } from '../../api/datalist';
const OrderItemComponent: React.FC<MainComponentInterface<OrderItem>> = props => {
  const { onChange, onSave, onError, onCancel, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(props.loaded);
  const [created, setCreated] = useState(props.created);
  const [tab, setTab] = useState('basic');

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);
  useEffect(() => {
    setLoaded(props.loaded);
  }, [props.loaded]);
  return (
    <>
      {!loaded && <div>Loading...</div>}
      {loaded && (
        <div className="panel-body ">
          <div className="row">
            <div className="col-12">
              <fieldset>
                <h3>Details</h3>
                <p>Please fill the required fields. Key and Name are required.</p>
                <InputText label="Name" value={item.name} readOnly={true} />
                <InputText label="Status" value={item.status} readOnly={true} />
                {/*<InputText label="Rows Count" value={item.info.rowsCount} readOnly={true} />*/}
                {/*<InputText label="Successful Rows" value={item.info.successfulRows} readOnly={true} />*/}
                {/*<InputText label="Type" value={item.info.type} readOnly={true} />*/}

                {/*{item.info.errors.map(error => (*/}
                {/*  <InputText label="Error" value={error} readOnly={true} />*/}
                {/*))}*/}
                {/*{JSON.stringify(item.info.errors)}*/}
              </fieldset>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default OrderItemComponent;
