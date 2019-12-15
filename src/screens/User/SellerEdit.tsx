import React, {
  useState,
  useEffect,
  HTMLProps,
  Fragment,
  useContext
} from "react";

import "styles/general.scss";

import { PageComponentProps } from "../../api/datalist";
import { useItem } from "../../api/category";
import { BamanContext } from "../../App";
import { Spinner } from "../../components/Common/Spinner";
import UserItemComponent from "../../components/Pim/UserItemComponent";
import { User, UserItem } from "../../api/user";
import CreateSellerItemComponent from "../../components/Pim/CreateSellerItemComponent";
import { Seller, SellerItem } from "../../api/User/seller";
import EditSellerItemComponent from "../../components/Pim/EditSellerItemComponent";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import { Tab } from "react-bootstrap";
import {getId} from "../../api/Lib/Item";
import {SellerInfoInterface} from "../../api/User/Seller/seller";

export default function EditSellerUser({ match }: PageComponentProps) {
  // const { item, setItem, data } = useProduct<ProductItem>(match);
  const { item, setItem, data, loaded, Manager } = useItem<SellerItem>(
    Seller,
    match
  );
  const [redirect, setRedirect] = useState("");
  // useEffect(() => {
  //   if (loaded && !created && getId(item.data.id)) {
  //     const id = getId(item.data.id);
  //     setRedirect(`/pim/product/${id}`);
  //     console.log(created);
  //   }
  // }, [item]);
  return (
    <Fragment>
      {/*<Tab.Container id="left-tabs-example" defaultActiveKey="first">*/}
      {/*    <Row>*/}
      {/*        <Col sm={3}>*/}
      {/*            <Nav variant="tabs"  className="flex-column">*/}
      {/*                <Nav.Item>*/}
      {/*                    <Nav.Link eventKey="first">Tab 1</Nav.Link>*/}
      {/*                </Nav.Item>*/}
      {/*                <Nav.Item>*/}
      {/*                    <Nav.Link eventKey="second">Tab 2</Nav.Link>*/}
      {/*                </Nav.Item>*/}
      {/*            </Nav>*/}
      {/*        </Col>*/}
      {/*        <Col sm={9}>*/}
      {/*            <Tab.Content>*/}
      {/*                <Tab.Pane eventKey="first">*/}
      {/*                    test*/}
      {/*                </Tab.Pane>*/}
      {/*                <Tab.Pane eventKey="second">*/}
      {/*                    test2*/}
      {/*                </Tab.Pane>*/}
      {/*            </Tab.Content>*/}
      {/*        </Col>*/}
      {/*    </Row>*/}
      {/*</Tab.Container>*/}

      <Spinner loaded={loaded}>
        <EditSellerItemComponent
            {...data}
            onSaveSellerProfile={e => Manager.Map<SellerInfoInterface>(e.seller, getId(data.item.id), 'setSellerProfile')}
        />
      </Spinner>
    </Fragment>
  );
}
