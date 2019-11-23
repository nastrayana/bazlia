import { Tab, Tabs } from 'react-bootstrap';
import InputText from '../Input/Text';
import { handleChange, handleEvent, TParams } from '../../api/utils';
import MultiLingualTextBox from '../Input/MultiLingualTextBox';
import BooleanInput from '../Input/BooleanInput';
import { Inventory, InventoryInterface } from '../../api/inventory';
import React, { useEffect, useState } from 'react';
import { ItemStatus, MainComponentInterface } from '../../api/datalist';
import InputRelation from '../Input/InputRelation';
import AttributeListModal from './AttributeListModal';
import AttributeSetListModal from './AttributeSetListModal';
import { AttributeSet, AttributeSetItem } from '../../api/attribute-set';
import InputManyRelation from '../Input/InputManyRelation';
import CategoryListModal from './CategoryListModal';
import { Category } from '../../api/category';
import ImageInput from '../Input/ImageInput';
import { Attribute } from '../../api/attribute';
import AttributeFormValues from "../Input/AttributeFormValues";
import PriceComponent from "./PriceComponent";
import AttributeOverridesComponent from "./AttributeOverridesComponent";
const InventoryInterfaceComponent: React.FC<MainComponentInterface<InventoryInterface>> = props => {
  const { onChange, onSave, onError, onCancel, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(props.loaded);
  const [created, setCreated] = useState(props.created);
  const [tab, setTab] = useState('variations');

  // useEffect(() => {
  //   setItem(props.item);
  // }, [props.item]);
  // useEffect(() => {
  //   onChange(item);
  // }, [item]);
  useEffect(() => {
    setItem(props.item);
  }, [props.item]);
  useEffect(() => {
    setLoaded(props.loaded);
  }, [props.loaded]);
  return (
    <div>
      {!loaded && <div>Loading...</div>}
      {loaded && (
        <div className="tabs-container">
          {/*<Inventorys value={inventorys} ></Inventorys>*/}
          <Tabs activeKey={tab} id={'inventory'} onSelect={(k: any) => setTab(k)}>
            <Tab eventKey="basic" title="Basic">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Details</h3>
                      <p>Please fill the required fields. Key and Name are required.</p>
                      <InputText
                        label="Name"
                        placeholder="Name"
                        value={item.name}
                        onChange={
                          e => handleEvent(e, setItem, item, 'name')
                          // e=> setItem(setPartialState(item, "name", e.target.value))
                        }
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>


          </Tabs>
          <div className="panel-body no-top-border">
            {/*<hr/>*/}

            <button className="btn btn-primary mr-1" onClick={e => onSave(item)}>
              <i className="fa fa-save"></i> <span>Save</span>
            </button>
            <button className="btn btn-default mr-1">
              <i className="fa fa-close"></i> <span>Cancel</span>
            </button>
          </div>
        </div>
      )}
      {/*<pre>{JSON.stringify(item, null, 2)}</pre>*/}
    </div>
  );
};
export default InventoryInterfaceComponent;
