import { Tab, Tabs } from 'react-bootstrap';
import InputText from '../Input/Text';
import { handleChange, handleEvent, TParams } from '../../api/utils';
import MultiLingualTextBox from '../Input/MultiLingualTextBox';
import BooleanInput from '../Input/BooleanInput';
import { AttributeSet, AttributeSetItem } from '../../api/attribute-set';
import React, { useEffect, useState } from 'react';
import { ItemStatus, MainComponentInterface } from '../../api/datalist';
import AttributeListComponent from './AttributeListComponent';
import AttributeListModal from './AttributeListModal';

interface AttributeSetItemComponentInterface extends MainComponentInterface<AttributeSetItem> {
  onAttributeAdd: { (item: string): void };
  onAttributeDelete: { (item: string): void };
}
const AttributeSetItemComponent: React.FC<AttributeSetItemComponentInterface> = props => {
  const { onChange, onSave, onError, onCancel, onAttributeAdd, onAttributeDelete, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(props.loaded);
  const [tab, setTab] = useState('basic');
  const [created, setCreated] = useState(props.created);
  const [attributeModal, setAttributeModal] = useState(false);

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
          {/*<AttributeSets value={attributeSets} ></AttributeSets>*/}
          <Tabs activeKey={tab} id={'attributeSet'} onSelect={(k: any) => setTab(k)}>
            <Tab eventKey="basic" title="Basic">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Details</h3>
                      <p>Please fill the required fields. Key and Name are required.</p>
                      <InputText
                        label="Name"
                        value={item.name}
                        onChange={
                          e => handleEvent(e, setItem, item, 'name')
                          // e=> setItem(setPartialState(item, "name", e.target.value))
                        }
                      />
                      <InputText value={item.key} label="Key" onChange={e => handleEvent(e, setItem, item, 'key')} />

                      <MultiLingualTextBox
                        label="Name"
                        value={item.nameTranslations}
                        onChange={e => handleChange(e, setItem, item, 'nameTranslations')}
                      />

                      <BooleanInput
                        label="Status"
                        value={item.status as any}
                        trueValue={ItemStatus.active as any}
                        falseValue={ItemStatus.inactive as any}
                        onChange={e => handleChange(e, setItem, item, 'status')}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>

            <Tab eventKey="attributes" title="Attributes" disabled={!created}>
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <h3>Details</h3>
                    <p>Please fill the required fields. Key and Name are required.</p>
                    <button className="btn btn-primary btn-mini" onClick={e => setAttributeModal(true)}>
                      <i className="fa fa-plus" /> <span>Add Attribute</span>
                    </button>
                    &nbsp;
                    <div className="mt-3" />
                    <AttributeListComponent
                      items={item.attributes}
                      errors={() => {}}
                      loaded={true}
                      onDelete={e => onAttributeDelete(e as string)}
                    />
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

      <AttributeListModal
        show={attributeModal}
        onShow={setAttributeModal}
        loaded={true}
        onSelect={e => {
          onAttributeAdd(e as string);
        }}
        items={item.attributes}
        errors={null}
      />
    </div>
  );
};
export default AttributeSetItemComponent;
