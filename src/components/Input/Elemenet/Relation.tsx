import React, {
  BaseSyntheticEvent,
  HTMLAttributes,
  useEffect,
  useState
} from "react";
import { Data, Item, ItemManager } from "../../../api/Lib/Item";
import { useRelation } from "../../../api/category";
import { Spinner } from "../../Common/Spinner";

export interface InputRelationProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  placeholder?: string;
  className?: string;
  entity: ItemManager<any>;
  key?: number;
  onClick?: { (e: any): void };
}

const Relation: React.FC<InputRelationProps> = props => {
  const { entity, value, className, ...rest } = props;

  const placeholder =
    typeof props.placeholder !== "undefined" ? props.placeholder : "...";

  const classNameAttr =
    typeof props.className !== "undefined"
      ? "form-control " + props.className
      : "form-control";

  const { data, loaded, created, setId, setLoaded } = useRelation(
    entity,
    props.value
  );

  // const [value, setValue] = useState(props.value);

  // const [loaded, setLoaded] = useState(false);

  const [errors, setErrors] = useState({});

  // const [item, setItem] = useState(entity.entity.getItem());

  // useEffect(() => {
  //   if (value && !loaded) {
  //     // Manager.Get(props.value);
  //     setLoaded(true);
  //   }
  //   // setValue(props.value as string);
  // }, [props.value]);
  useEffect(() => {
    setLoaded(false);
    setId(props.value);
  }, [props.value, setId, setLoaded]);
  return (
    <div
      className={classNameAttr}
      placeholder={placeholder}
      {...rest}
      style={{ cursor: "pointer" }}
    >
      {/*<pre>{JSON.stringify(data.item, null, 2)}</pre>*/}
      {data.item.name && <span>{data.item.name}</span>}
      {!data.item.name && <span className="text-muted">{placeholder}</span>}
    </div>
  );
};

export default Relation;
