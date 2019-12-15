import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import SellerGeneralInfoComponent from "./SellerGeneralInfoComponent";
import SellerIndivInfoComponent from "./SellerIndivInfoComponent";
import SellerShipmentInfoComponent from "./SellerShipmentInfoComponent";
import { SellerInfoInterface } from "../../../api/User/Seller/seller";
import {handleChange} from "../../../api/utils";
import SellerCorpInfoComponent from "./SellerCorpInfoComponent";
import SellerReturnInfoComponent from "./SellerReturnInfoComponent";
import SellerContactPersonComponent from "./SellerContactPersonComponent";
import SellerFinanceDataComponent from "./SellerFinanceDataComponent";
import {Tab, Tabs} from "react-bootstrap";

const SellerInfoComponent: React.FC<
  GeneralComponent<SellerInfoInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

    useEffect(() => {
        onChange(item)
    }, [item]);
    const [tab, setTab] = useState("generalInfo");
  return (
    <>
        <Tabs
            activeKey={tab}
            id={"category"}
            onSelect={(k: any) => setTab(k)}
            unmountOnExit={true}
        >
            <Tab eventKey="generalInfo" title="General Info">
                <div className="panel-body ibox-content">
                    <div className="row">
                        <div className="col-12">
                            <h3>General Info</h3>
                            <SellerGeneralInfoComponent
                                onChange={e => handleChange(e, setItem, item, 'generalInfo')}
                                loaded={true}
                                errors={[]}
                                item={item.generalInfo}
                            />
                        </div>
                    </div>
                </div>
            </Tab>
            <Tab eventKey="indivInfo" title="Individual Info">
                <div className="panel-body ibox-content">
                    <div className="row">
                        <div className="col-12">
                            <h3>Individual Info</h3>
                            <SellerIndivInfoComponent
                                onChange={e => handleChange(e, setItem, item, 'indivInfo')}
                                loaded={true}
                                errors={[]}
                                item={item.indivInfo}
                            />
                        </div>
                    </div>
                </div>
            </Tab>
            <Tab eventKey="shipmentInfo" title="Shipment Info">
                <div className="panel-body ibox-content">
                    <div className="row">
                        <div className="col-12">
                            <h3>Shipment Info</h3>
                            <SellerShipmentInfoComponent
                                onChange={e => handleChange(e, setItem, item, 'shipmentInfo')}
                                loaded={true}
                                errors={[]}
                                item={item.shipmentInfo}
                            />
                        </div>
                    </div>
                </div>
            </Tab>
            <Tab eventKey="corpInfo" title="Corp Info">
                <div className="panel-body ibox-content">
                    <div className="row">
                        <div className="col-12">
                            <h3>Corp Info</h3>
                            <SellerCorpInfoComponent
                                onChange={e => handleChange(e, setItem, item, 'corpInfo')}
                                loaded={true}
                                errors={[]}
                                item={item.corpInfo}
                            />
                        </div>
                    </div>
                </div>
            </Tab>
            <Tab eventKey="financeData" title="Finance Info">
                <div className="panel-body ibox-content">
                    <div className="row">
                        <div className="col-12">
                            <h3>Finance Data</h3>
                            <SellerFinanceDataComponent
                                onChange={e => handleChange(e, setItem, item, 'financeData')}
                                loaded={true}
                                errors={[]}
                                item={item.financeData}
                            />
                        </div>
                    </div>
                </div>
            </Tab>
            <Tab eventKey="contactPerson" title="Contact Info">
                <div className="panel-body ibox-content">
                    <div className="row">
                        <div className="col-12">
                            <h3>Contact Person</h3>
                            <SellerContactPersonComponent
                                onChange={e => handleChange(e, setItem, item, 'contactPerson')}
                                loaded={true}
                                errors={[]}
                                item={item.contactPerson}
                            />
                        </div>
                    </div>
                </div>
            </Tab>
            <Tab eventKey="returnInfo" title="Contact Info">
                <div className="panel-body ibox-content">
                    <div className="row">
                        <div className="col-12">
                            <h3>Return Info</h3>
                            <SellerReturnInfoComponent
                                onChange={e => handleChange(e, setItem, item, 'returnInfo')}
                                loaded={true}
                                errors={[]}
                                item={item.returnInfo}
                            />
                        </div>
                    </div>
                </div>
            </Tab>
        </Tabs>
    </>
  );
};

export default SellerInfoComponent;
