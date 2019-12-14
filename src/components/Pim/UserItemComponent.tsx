import { Tab, Tabs } from "react-bootstrap";
import InputText from "../Input/Text";
import { handleChange, handleEvent, TParams } from "../../api/utils";
import MultiLingualTextBox from "../Input/MultiLingualTextBox";
import BooleanInput from "../Input/BooleanInput";
import {
  Category,
  CategoryAttributeInterface,
  CategoryEventAddAttribute,
  CategoryItem
} from "../../api/category";
import React, { useEffect, useMemo, useState } from "react";
import { ItemStatus, MainComponentInterface } from "../../api/datalist";
import InputRelation from "../Input/InputRelation";
import AttributeListModal from "./AttributeListModal";
import CategoryAttributesComponent from "./CategoryAttributesComponent";
import CategoryListModal from "./CategoryListModal";
import { UserItem } from "../../api/user";
const UserItemComponent: React.FC<MainComponentInterface<UserItem>> = props => {
  const { onChange, onSave, onError, onCancel, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(false);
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
          {/*<Categorys value={categorys} ></Categorys>*/}
          {/*<pre>{JSON.stringify(item, null, 2)}</pre>*/}
          <Tabs
            activeKey={tab}
            id={"category"}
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

                      <InputText
                        label="Mobile"
                        value={item.mobile}
                        onChange={e => handleEvent(e, setItem, item, "mobile")}
                      />
                      <InputText
                        label="firstName"
                        value={item.firstName}
                        onChange={e =>
                          handleEvent(e, setItem, item, "firstName")
                        }
                      />
                      <InputText
                        label="lastName"
                        value={item.lastName}
                        onChange={e =>
                          handleEvent(e, setItem, item, "lastName")
                        }
                      />
                      <InputText
                        label="email"
                        value={item.email}
                        onChange={e => handleEvent(e, setItem, item, "email")}
                      />
                      <InputText
                        label="password"
                        value={item.password}
                        onChange={e =>
                          handleEvent(e, setItem, item, "password")
                        }
                      />
                      <InputText
                        label="nationalCode"
                        value={item.nationalCode}
                        onChange={e =>
                          handleEvent(e, setItem, item, "nationalCode")
                        }
                      />

                      {/*<InputText value={item.icon} label="icon" onChange={e => handleEvent(e, setItem, item, 'icon')} />*/}
                    </fieldset>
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
            <button
              className="btn btn-primary mr-1"
              onClick={e => {
                console.log(item);
                onSave(item);
              }}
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
export default UserItemComponent;
