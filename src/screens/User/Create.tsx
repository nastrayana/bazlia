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

export default function CreateUser({ match }: PageComponentProps) {
  // const { item, setItem, data } = useProduct<ProductItem>(match);
  const { item, setItem, data, loaded, Manager } = useItem<UserItem>(
    User,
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
  const user = useContext(BamanContext);

  const ThemedButton = () => (
    <BamanContext.Consumer>{value => <p>asdsad</p>}</BamanContext.Consumer>
  );
  return (
    <Spinner loaded={loaded}>
      <UserItemComponent {...data} />
    </Spinner>
  );
}
