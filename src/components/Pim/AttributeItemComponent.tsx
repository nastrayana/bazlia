import { Tab, Tabs } from "react-bootstrap";
import InputText from "../Input/Text";
import { handleChange, handleEvent, TParams } from "../../api/utils";
import MultiLingualTextBox from "../Input/MultiLingualTextBox";
import BooleanInput from "../Input/BooleanInput";
import {
  Attribute,
  AttributeInterface,
  AttributeType,
  AttributeTypeArray,
  ItemScope
} from "../../api/attribute";
import React, { useEffect, useState } from "react";
import { ItemStatus, MainComponentInterface } from "../../api/datalist";
import InputSelect from "../Input/Select";
import FormOptions from "../Common/Form/Generator/FormOptions";
import FormValue from "../Common/Form/Generator/FormValue";
const AttributeItemComponent: React.FC<
  MainComponentInterface<AttributeInterface>
> = props => {
  const { onChange, onSave, onError, onCancel, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(props.loaded);
  const [created, setCreated] = useState(props.created);
  const [tab, setTab] = useState("options");
  const [tempItem, setTempItem] = useState(item.options);

  const [defaultValue, setDefaultValue] = useState<any>("asdsa");

  const [defaultType, setDefaultType] = useState(AttributeType.list);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);
  useEffect(() => {
    setLoaded(props.loaded);
  }, [props.loaded]);
  useEffect(() => {
    const _item = { ...item };
    setItem(_item);
  }, [defaultValue, defaultType, item]);
  return (
    <div>
      {!loaded && <div>Loading...</div>}
      {loaded && (
        <div className="tabs-container">
          {/*<Attributes value={attributes} ></Attributes>*/}
          <Tabs
            activeKey={tab}
            id={"attribute"}
            onSelect={(k: any) => setTab(k)}
          >
            <Tab eventKey="basic" title="Basic">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Details</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      {/*<InputText*/}
                      {/*  label="Name"*/}
                      {/*  value={item.name}*/}
                      {/*  onChange={*/}
                      {/*    e => handleEvent(e, setItem, item, 'name')*/}
                      {/*    // e=> setItem(setPartialState(item, "name", e.target.value))*/}
                      {/*  }*/}
                      {/*/>*/}
                      <InputText
                        value={item.key}
                        label="Key"
                        onChange={e => handleEvent(e, setItem, item, "key")}
                      />

                      <MultiLingualTextBox
                        label="Name"
                        value={item.nameTranslations}
                        onChange={e =>
                          handleChange(e, setItem, item, "nameTranslations")
                        }
                      />

                      {/*<InputText value={item.group} label="Group" onChange={e => handleEvent(e, setItem, item, 'group')} />*/}

                      <MultiLingualTextBox
                        label="Seo Text"
                        value={item.seoTexts}
                        textarea={false}
                        onChange={e =>
                          handleChange(e, setItem, item, "seoTexts")
                        }
                      />
                      <MultiLingualTextBox
                        label="Printer Format"
                        value={item.printerFormat}
                        textarea={false}
                        onChange={e =>
                          handleChange(e, setItem, item, "printerFormat")
                        }
                      />
                      <MultiLingualTextBox
                        label="Hover Text"
                        value={item.hoverTexts}
                        onChange={e =>
                          handleChange(e, setItem, item, "hoverTexts")
                        }
                      />

                      <BooleanInput
                        label="Mandatory"
                        value={item.mandatory}
                        trueValue={true}
                        falseValue={false}
                        onChange={e =>
                          handleChange(e, setItem, item, "mandatory")
                        }
                      />

                      <BooleanInput
                        label="Status"
                        value={item.status as any}
                        trueValue={ItemStatus.active as any}
                        falseValue={ItemStatus.inactive as any}
                        onChange={e => handleChange(e, setItem, item, "status")}
                      />

                      <BooleanInput
                        label="Is Global"
                        value={item.scope as any}
                        trueValue={ItemScope.global as any}
                        falseValue={ItemScope.specific as any}
                        onChange={e => handleChange(e, setItem, item, "scope")}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>

            <Tab eventKey="options" title="Options">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    {/*<InputText value={item.defaultValue} label="Default Value" onChange={e => handleEvent(e, setItem, item, 'defaultValue')} />*/}

                    <fieldset>
                      <h3>Options</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>

                      <InputSelect
                        value={item.attrType}
                        label="Type"
                        options={AttributeTypeArray}
                        onChange={e =>
                          handleEvent(e, setItem, item, "attrType")
                        }
                        disabled={created}
                      />

                      <FormOptions
                        type={item.attrType}
                        value={item.options}
                        onChangeValues={v =>
                          handleChange(v, setItem, item, "options")
                        }
                        label="Options"
                      />
                      <FormValue
                        type={item.attrType}
                        value={item.defaultValue}
                        options={item.options}
                        onChangeValues={v =>
                          handleChange(v, setItem, item, "defaultValue")
                        }
                        label="Default Value"
                      />
                      {/*<div className="row">*/}

                      {/*  <pre className="col-6">*/}
                      {/*    {JSON.stringify(item.options,null,2)}*/}
                      {/*  </pre>*/}
                      {/*  <pre className="col-6">*/}
                      {/*    {JSON.stringify(item.value,null,2)}*/}
                      {/*  </pre>*/}
                      {/*</div>*/}

                      {/*<MultiLingualTextBox*/}
                      {/*  label="Default Value"*/}
                      {/*  value={item.defaultValue}*/}
                      {/*  textarea={false}*/}
                      {/*  onChange={e => handleChange(e, setItem, item, 'defaultValue')}*/}
                      {/*/>*/}
                      {/*<pre>*/}
                      {/*  {JSON.stringify(item,null,2)}*/}
                      {/*</pre>*/}
                    </fieldset>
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

            <button
              className="btn btn-primary mr-1"
              onClick={e => onSave(item)}
            >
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
export default AttributeItemComponent;
