import { Tab, Tabs } from "react-bootstrap";
import InputText from "../Input/Text";
import { handleChange, handleEvent, TParams } from "../../api/utils";
import React, { useEffect, useMemo, useState } from "react";
import { ItemStatus, MainComponentInterface } from "../../api/datalist";
import {
  UserGenderArray,
} from "../../api/user";
import { SellerItem } from "../../api/User/seller";
import InputSelect from "../Input/Select";
import SellerInfoComponent from "../User/Seller/SellerInfoComponent";
const EditSellerItemComponent: React.FC<
  MainComponentInterface<SellerItem> & {
  onSaveSellerProfile: {(item:SellerItem):void}
}
> = props => {
  const { onChange, onSave, onError, onCancel, onSaveSellerProfile, ...rest } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(false);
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
                        disabled={true}
                      />
                      <InputText
                        label="First Name"
                        value={item.firstName}
                        onChange={e =>
                          handleEvent(e, setItem, item, "firstName")
                        }
                      />
                      <InputText
                        label="Last Name"
                        value={item.lastName}
                        onChange={e =>
                          handleEvent(e, setItem, item, "lastName")
                        }
                      />
                      <InputText
                        label="Email"
                        value={item.email}
                        onChange={e => handleEvent(e, setItem, item, "email")}
                      />
                      <InputSelect
                        label="Gender"
                        options={UserGenderArray}
                        onChange={e => handleEvent(e, setItem, item, "gender")}
                        value={item.gender}
                      />
                      <InputText
                        label="National Code"
                        value={item.nationalCode}
                        onChange={e =>
                          handleEvent(e, setItem, item, "nationalCode")
                        }
                      />
                      <InputText
                        label="Card Number"
                        value={item.cardNumber}
                        onChange={e =>
                          handleEvent(e, setItem, item, "cardNumber")
                        }
                      />
                      <InputText
                        label="Iban"
                        value={item.iban}
                        onChange={e => handleEvent(e, setItem, item, "iban")}
                      />

                      {/*<pre>{JSON.stringify(item, null, 2)}</pre>*/}

                      {/*firstName: string;*/}
                      {/*lastName: string;*/}
                      {/*mobile: string;*/}
                      {/*password: string;*/}
                      {/*userType: UserType.seller;*/}
                      {/*email?: string;*/}
                      {/*gender?: UserGender;*/}
                      {/*nationalCode?: string;*/}
                      {/*birthDate?: string;*/}
                      {/*cardNumber?: string;*/}
                      {/*iban?: string;*/}

                      {/*<InputText value={item.icon} label="icon" onChange={e => handleEvent(e, setItem, item, 'icon')} />*/}
                    </fieldset>
                  </div>
                </div>
              </div>
              <div className="panel-body no-top-border">
                {/*<hr/>*/}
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
            </Tab>

            <Tab eventKey="seller" title="Seller">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Details</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      {typeof item.seller !== "undefined" && (
                        <SellerInfoComponent
                          onChange={e =>
                            handleChange(e, setItem, item, "seller")
                          }
                          item={item.seller}
                          errors={[]}
                          loaded={loaded}
                        />
                      )}
                    </fieldset>
                  </div>
                </div>
              </div>
              <div className="panel-body no-top-border">
                {/*<hr/>*/}

            {/*    <pre style={{ height: "500px" }}>*/}
            {/*  {JSON.stringify(item, null, 1)}*/}
            {/*</pre>*/}
                <button
                    className="btn btn-primary mr-1"
                    onClick={e => {
                      onSaveSellerProfile(item);
                    }}
                >
                  <i className="fa fa-save"></i> <span>Save</span>
                </button>
                <button className="btn btn-default mr-1">
                  <i className="fa fa-close"></i> <span>Cancel</span>
                </button>
              </div>
            </Tab>
          </Tabs>
        </div>
      )}
    </div>
  );
};
export default EditSellerItemComponent;
