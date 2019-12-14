import React, {
  BaseSyntheticEvent,
  Fragment,
  HTMLAttributes,
  useEffect,
  useMemo,
  useState
} from "react";
import styles from "./styles.module.scss";
import { ModalSingleSelectListInterface } from "../../api/datalist";
import { Data, DataItem, getId, Item, ItemManager } from "../../api/Lib/Item";
import InputHTMLAttributes, {
  RelationInputHTMLAttributes
} from "./InputHTMLAttributes";
import Relation from "./Elemenet/Relation";
import { useRelation } from "../../api/category";
import { Spinner } from "../Common/Spinner";

export interface InputRelationProps extends RelationInputHTMLAttributes<Data> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  value: string;
  modal: React.FC<ModalSingleSelectListInterface<any, object>>;
  onChange: { (id: string, item?: Data): void };
  onDelete: { (id: string, item?: Data, key?: any): void };
  entity: ItemManager<any>;
  key?: number;
}

const InputRelationProps = function<T>() {};

const InputRelation: React.FC<InputRelationProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    onDelete,
    message,
    label,
    required,
    example,
    modal,
    entity,
    ...rest
  } = props;

  const [value, setValue] = useState(props.value);

  // const {item} = useRelation(entity,value);

  const [key, setKey] = useState(
    typeof props.key !== "undefined" ? props.key : -1
  );
  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);

  // const [errors, setErrors] = useState({});

  // const [item, setItem] = useState(entity.entity.getItem());

  //
  // const getIt:DataItem<any> = useMemo(function gets(value:string){
  //
  //   // let test = function(value:string):DataItem<any>{
  //
  //     const [loaded, setLoaded] = useState(false);
  //
  //     const [errors, setErrors] = useState({});
  //
  //     const [item, setItem] = useState(entity.entity.getItem());
  //
  //     const Manager = new Item<any>(entity, setErrors, setLoaded, loaded, setItem);
  //
  //     Manager.Get(value);
  //
  //     return item;
  //   // }
  //
  //   // return test(value);
  //
  // },[value])

  // useEffect(() => {
  //   if (value) {
  //     setItem(getIt);
  //   }
  //   // setValue(props.value as string);
  // }, [props.value]);
  // useEffect(() => {
  //   if (value) {
  //     // Manager.Get(value);
  //     setItem(getIt);
  //   }
  // }, [value]);
  // useEffect(() => {
  //   onChange(getId(item.data._id), item.data);
  // }, [item]);
  useEffect(() => {
    if (typeof value !== "undefined") {
      onChange(getId(value));
    }
  }, [onChange, value]);
  useEffect(() => {
    setValue(props.value);
  }, [props.value]);
  useEffect(() => {
    console.log("line:70", props.key);
    setKey(typeof props.key !== "undefined" ? props.key : -1);
  }, [props.key]);

  const RelationType = () => {
    return (
      <div>
        <div className="input-group m-b">
          <div className="input-group-prepend">
            <button
              className="btn btn-primary"
              onClick={e => setShowModal(true)}
            >
              <i className="fa fa-list" />
            </button>
          </div>
          <Relation entity={entity} value={value} />
          <div className="input-group-append">
            <button
              className="btn btn-danger"
              onClick={e => onDelete(value as string)}
            >
              <i className="fa fa-trash" />
            </button>
          </div>
        </div>
        {example && <span className="form-text">{example}</span>}
        {hasError && (
          <span className="form-text">
            <span className="text-danger">{message}</span>
          </span>
        )}
      </div>
    );
  };
  return (
    <>
      {label && (
        <div
          className={
            "form-group row " + (hasError === true ? " has-error" : "")
          }
        >
          <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
          <div className="col-sm-10">
            {/*<RelationType />*/}
            <div>
              <div className="input-group m-b">
                <div className="input-group-prepend">
                  <button
                    className="btn btn-primary"
                    onClick={e => setShowModal(true)}
                  >
                    <i className="fa fa-list" />
                  </button>
                </div>
                <Relation
                  entity={entity}
                  value={value}
                  onClick={e => setShowModal(true)}
                />
                <div className="input-group-append">
                  <button
                    className="btn btn-danger"
                    onClick={e => onDelete(value as string)}
                  >
                    <i className="fa fa-trash" />
                  </button>
                </div>
              </div>
              {example && <span className="form-text">{example}</span>}
              {hasError && (
                <span className="form-text">
                  <span className="text-danger">{message}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
      {/*{!label && <RelationType />}*/}
      {modal({
        show: showModal,
        onShow: setShowModal,
        onSelect: e => {
          setValue(e as string);
        },
        errors: null,
        loaded: true
      })}
    </>
  );
};

export default InputRelation;
