import { Tab, Tabs } from 'react-bootstrap';
import InputText from '../Input/Text';
import { handleChange, handleEvent, TParams } from '../../api/utils';
import MultiLingualTextBox from '../Input/MultiLingualTextBox';
import BooleanInput from '../Input/BooleanInput';
import { Category, CategoryItem } from '../../api/category';
import React, {useEffect, useMemo, useState} from 'react';
import { ItemStatus, MainComponentInterface } from '../../api/datalist';
import InputRelation from '../Input/InputRelation';
import AttributeListModal from './AttributeListModal';
import AttributeSetListModal from './AttributeSetListModal';
import CategoryListModal from './CategoryListModal';
import { AttributeSet } from '../../api/attribute-set';
import CategoryAttributeListComponent from "./AttributeOverridesComponent";
import CategoryAttributeListArrayComponent from "./CategoryAttributeListArrayComponent";
import AttributeOverridesComponent from "./AttributeOverridesComponent";
const CategoryItemComponent: React.FC<MainComponentInterface<CategoryItem>> = props => {
  const { onChange, onSave, onError, onCancel, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(false);
  const [created, setCreated] = useState(props.created);
  const [tab, setTab] = useState('basic');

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
          {/*<Categorys value={categorys} ></Categorys>*/}
          <Tabs activeKey={tab} id={'category'} onSelect={(k: any) => setTab(k)}>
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

                      <MultiLingualTextBox
                        label="Seo Text"
                        value={item.seoTexts}
                        onChange={e => handleChange(e, setItem, item, 'seoTexts')}
                      />

                      <MultiLingualTextBox
                        label="Hover Text"
                        value={item.hoverTexts}
                        onChange={e => handleChange(e, setItem, item, 'hoverTexts')}
                      />

                      <InputText
                        value={item.commission}
                        label="Commission"
                        onChange={e => handleEvent(e, setItem, item, 'commission')}
                      />
                      <MultiLingualTextBox
                        label="Sort"
                        value={item.sort}
                        onChange={e => handleChange(e, setItem, item, 'sort')}
                      />

                      <InputRelation
                          onDelete={e => {}}
                          disabled={false}
                          label="Parent Category"
                          value={item.parentId as string}
                          onChange={e => handleChange(e, setItem, item, 'parentId')}
                          modal={CategoryListModal}
                          entity={Category}
                      />

                      {/*{item.attributeSets.map((attributes_set, index) => (*/}
                      {/*<>*/}
                      {/*  <InputRelation*/}
                      {/*      onDelete={e => {}}*/}
                      {/*      disabled={false}*/}
                      {/*      label="Attribute Set"*/}
                      {/*      value={attributes_set._id as string}*/}
                      {/*      onChange={e => handleChange(e, setItem, item, 'attributeSetId')}*/}
                      {/*      modal={AttributeSetListModal}*/}
                      {/*      key={index}*/}
                      {/*      entity={AttributeSet}*/}
                      {/*  />*/}
                      {/*  <InputText*/}
                      {/*      value={attributes_set.group}*/}
                      {/*      label="Attribute Set Group"*/}
                      {/*      onChange={e => handleEvent(e, setItem, item, 'attributeSetGroup')}*/}
                      {/*  />*/}
                      {/*</>*/}
                      {/*))}*/}

                      {/*{typeof item.attributeSets !== 'undefined' &&*/}
                      {/*  }*/}
                      {/*{!item._id && (*/}
                      {/*  <>*/}
                          <InputRelation
                            onDelete={e => {}}
                            disabled={false}
                            label="Attribute Set"
                            value={item.attributeSetId}
                            onChange={e => handleChange(e, setItem, item, 'attributeSetId')}
                            modal={AttributeSetListModal}
                            entity={AttributeSet}
                          />
                          <InputText
                            value={item.attributeSetGroup}
                            label="Attribute Set Group"
                            onChange={e => handleEvent(e, setItem, item, 'attributeSetGroup')}
                          />
                        {/*</>*/}
                      {/*)}*/}
                      <hr />

                      <InputText value={item.icon} label="icon" onChange={e => handleEvent(e, setItem, item, 'icon')} />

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

            <Tab eventKey="attributes" title="Attributes">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Attributes</h3>
                      <p>Please fill the required fields. Key and Name are required.</p>


                      <AttributeOverridesComponent loaded={loaded} errors={[]}  value={item.attributesOverride} attributeSet={item.attributeSetId}
                                                   onChange={e => handleChange(e, setItem, item, 'attributesOverride')} />

                      {/*{Object.keys(item.attributesOverride).map(attributeset => (*/}
                      {/*    <>*/}
                      {/*      {typeof item.attributesProcessed !== 'undefined' &&*/}
                      {/*        typeof item.attributesProcessed[attributeset] !== 'undefined' && (*/}
                      {/*          <p>*/}
                      {/*            <InputText*/}
                      {/*              value={item.attributesProcessed[attributeset]['defaultValue']['fa']}*/}
                      {/*              label={item.attributesProcessed[attributeset]['name']}*/}
                      {/*              onChange={e=>{*/}
                      {/*                handleChange(e, setItem, item, 'status')*/}
                      {/*              }}*/}
                      {/*            />*/}
                      {/*          </p>*/}
                      {/*        )}*/}
                      {/*    </>*/}
                      {/*  ))}*/}
                    </fieldset>
                    {/*<CategoryForm*/}
                    {/*    type={item.attrType  as CategoryType}*/}
                    {/*    values={item.options}*/}
                    {/*    disabled={false}*/}
                    {/*    defaultValue={defaultValue}*/}
                    {/*    onChangeDefault={v => setDefaultValue(v)}*/}
                    {/*    onChangeValues={v => handleChange(v, setItem, item, 'values')}*/}
                    {/*    onChangeType={v => handleChange(v, setItem, item, 'type')}*/}
                    {/*    // on={}*/}
                    {/*    // onChange={e => setDefaultType(e.target.value)}*/}
                    {/*/>*/}
                    {/*<fieldset>*/}
                    {/*  <h3>Options</h3>*/}
                    {/*  <p>Please fill the required fields. Key and Name are required.</p>*/}
                    {/*  <InputSelect*/}
                    {/*    defaultValue={defaultType}*/}
                    {/*    label="Type"*/}
                    {/*    values={configTypes}*/}
                    {/*    onChange={e => setDefaultType(e.target.value)}*/}
                    {/*  />*/}

                    {/*  /!* Dropdown*!/*/}
                    {/*  {defaultType === 'dropdown' && (*/}
                    {/*      <InputValuesGroup*/}
                    {/*          defaultValue={defaultType}*/}
                    {/*          values={tempItem}*/}
                    {/*          onChangeValues={(e, values) => {*/}
                    {/*            console.log(e.target);*/}
                    {/*            console.log('InputValuesGroup');*/}
                    {/*            setTempItem(values);*/}
                    {/*          }}*/}
                    {/*          type={defaultType}*/}
                    {/*      />*/}
                    {/*  )}*/}
                    {/*  {defaultType === 'dropdown' && (*/}
                    {/*      <InputSelect*/}
                    {/*          defaultValue={defaultValue}*/}
                    {/*          values={item.values}*/}
                    {/*          label="Default Value"*/}
                    {/*          onChange={e => setDefaultValue(e.target.value)}*/}
                    {/*      />*/}
                    {/*  )}*/}

                    {/*  /!* Radio*!/*/}
                    {/*  {defaultType === 'radio' && (*/}
                    {/*      <InputValuesGroup*/}
                    {/*          defaultValue={defaultType}*/}
                    {/*          values={tempItem}*/}
                    {/*          onChangeValues={(e, values) => {*/}
                    {/*            console.log(e.target);*/}
                    {/*            console.log('InputValuesGroup');*/}
                    {/*            setTempItem(values);*/}
                    {/*          }}*/}
                    {/*          type={defaultType}*/}
                    {/*      />*/}
                    {/*  )}*/}
                    {/*  {defaultType === 'radio' && (*/}
                    {/*      <InputRadio*/}
                    {/*          defaultValue={defaultValue}*/}
                    {/*          values={item.values}*/}
                    {/*          label="Default Value"*/}
                    {/*          onChange={e => setDefaultValue(e.target.value)}*/}
                    {/*      />*/}
                    {/*  )}*/}

                    {/*  /!* String*!/*/}
                    {/*  {defaultType === 'string' && <InputText value={item.value} label="Default Value" />}*/}

                    {/*  /!* Boolean*!/*/}
                    {/*  {defaultType === 'bool' && (*/}
                    {/*    <BooleanInput onChange={v => setDefaultValue(v)} defaultValue={defaultValue} />*/}

                    {/*  )}*/}

                    {/*  {defaultType === 'string' && (*/}
                    {/*      <InputCheckBox*/}
                    {/*          defaultValue={defaultValue}*/}
                    {/*          values={item.values}*/}
                    {/*          label="Default Value"*/}
                    {/*          onChange={e => setDefaultValue(e.target.value)}*/}
                    {/*      />*/}

                    {/*  )}*/}

                    {/*</fieldset>*/}
                  </div>
                </div>
              </div>
            </Tab>
          </Tabs>
          <div className="panel-body no-top-border">
            {/*<hr/>*/}


            {/*<pre style={{height:"500px"}}>*/}
            {/*              {JSON.stringify(item, null, 1)}*/}
            {/*          </pre>*/}
            <button className="btn btn-primary mr-1" onClick={e => {
              console.log(item)
              onSave(item);
            }}>
              <i className="fa fa-save"></i> <span>Save</span>
            </button>
            <button className="btn btn-default mr-1">
              <i className="fa fa-close"></i> <span>Cancel</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default CategoryItemComponent;
