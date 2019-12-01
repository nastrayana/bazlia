import { Tab, Tabs } from "react-bootstrap";
import InputText from "../Input/Text";
import { handleChange, handleEvent, TParams } from "../../api/utils";
import MultiLingualTextBox from "../Input/MultiLingualTextBox";
import BooleanInput from "../Input/BooleanInput";
import { Brand, BrandItem } from "../../api/brand";
import React, { useEffect, useState } from "react";
import { ItemStatus, MainComponentInterface } from "../../api/datalist";
import { Simulate } from "react-dom/test-utils";
const BrandItemComponent: React.FC<
  MainComponentInterface<BrandItem>
> = props => {
  const { onChange, onSave, onError, onCancel, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(props.loaded);
  const [created, setCreated] = useState(props.created);
  const [tab, setTab] = useState("basic");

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
          {/*<Brands value={brands} ></Brands>*/}
          <Tabs activeKey={tab} id={"brand"} onSelect={(k: any) => setTab(k)}>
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

                      <MultiLingualTextBox
                        label="Description"
                        value={item.description}
                        textarea={false}
                        onChange={e =>
                          handleChange(e, setItem, item, "description")
                        }
                      />

                      <BooleanInput
                        label="Status"
                        value={item.status}
                        trueValue={ItemStatus.active as any}
                        falseValue={ItemStatus.inactive as any}
                        onChange={e => handleChange(e, setItem, item, "status")}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>

            {/*<Tab eventKey="options" title="Options">*/}
            {/*  <div className="panel-body ibox-content">*/}
            {/*    <div className="row">*/}
            {/*      <div className="col-12"></div>*/}
            {/*    </div>*/}
            {/*  </div>*/}
            {/*</Tab>*/}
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
export default BrandItemComponent;
