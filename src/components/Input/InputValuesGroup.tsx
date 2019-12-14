import React, {
  ChangeEvent,
  ChangeEventHandler,
  EventHandler,
  InputHTMLAttributes,
  MouseEventHandler,
  useEffect,
  useState
} from "react";
import Bootstrap from "react-bootstrap";
import styles from "./styles.module.scss";
import { SelectHTMLAttributes } from "./InputHTMLAttributes";

export interface InputValuesGroupProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  values: KeyValueDeleted[];
  defaultValue: string;
  type: string;
  error?: string;
  onChangeValues?: (e: any, lastName?: any) => void;
}

export interface KeyValueDeleted {
  key: string;
  value: string | boolean;
  deleted?: boolean;
  selected?: boolean;
}

class OptionManager {
  options: KeyValueDeleted[];

  constructor(values: any[], selected: string) {
    const options: KeyValueDeleted[] = [];

    values.forEach(function(v, i, kv) {
      options.push({ deleted: false, selected: v.key === selected, ...v });
    });

    this.options = options;
  }

  deleteOption = function(option: string) {};

  getFirst = function(option: string) {};

  selectFirst = function(option: string) {};

  selectOption = function(option: string) {};

  get = function(option: string) {};
}

const InputValuesGroup: React.FC<InputValuesGroupProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    onChangeValues,
    message,
    label,
    required,
    example,
    error,
    ...rest
  } = props;

  const [value, setValue] = useState(defaultValue);

  const containerClassName = status
    ? [styles["input-container"], styles[status]].join(" ")
    : styles["input-container"];

  const [hasError, setHasError] = useState(false);

  const [optionValues, setOptionValues] = useState(getOptions(props.values));

  reselect();

  function handleChangeInput(event: any) {
    if (event.target.checked) {
      onChange(event.target.value);
    }
  }

  function getOptions(data: KeyValueDeleted[]) {
    const values = new Map();

    if (typeof data !== "undefined") {
      data.forEach(function(v, k) {
        const option = getOption(v);
        values.set(v.key, option);
        console.log("forEach v", v);
        console.log("forEach k", k);
      });
      // console.log(Array.from( values.values() ));
    }

    return values;
  }

  function getOption(option: KeyValueDeleted) {
    const object: any = {};
    object.key = typeof option.key !== "undefined" ? option.key : false;
    object.value = typeof option.value !== "undefined" ? option.value : false;
    object.deleted =
      typeof option.deleted !== "undefined" ? option.deleted : false;
    object.deleted =
      typeof option.deleted !== "undefined" ? option.deleted : false;
    return object;
  }

  function addOption() {
    const values = new Map(optionValues);
    // values.
  }

  function deleteOption(event: any, id?: string) {
    // if(optionValues.)

    console.log("deleteOption", id);
    const item = optionValues.get(id);

    const values = new Map(optionValues);

    item.deleted = true;

    values.set(id, item);

    setOptionValues(values);
    // event.target.value = values;

    console.log("deleteOption");
    console.log(optionValues);
    const vakues = Array.from(optionValues.values());
    console.log(["a", "b"]);
    console.log(vakues);
    console.log(JSON.parse(JSON.stringify(vakues)));
    fireChangeValueEvent();

    // setValue(e.target.value);
  }

  function recoverOption(event: any, id: string) {
    const item = optionValues.get(id);

    const values = new Map(optionValues);

    item.deleted = false;

    values.set(id, item);

    setOptionValues(values);
    const vakues = Array.from(optionValues.values());
    console.log(["a", "b"]);
    console.log(vakues);
    console.log(JSON.parse(JSON.stringify(vakues)));
    fireChangeValueEvent();
  }

  function changeText(event: any, id: string) {
    const item = optionValues.get(id);

    const values = new Map(optionValues);

    item.value = event.target.value;

    values.set(id, item);

    setOptionValues(values);

    fireChangeValueEvent();
  }

  function fireChangeValueEvent() {
    const values: any = [];

    optionValues.forEach(function(v, i, kv) {
      if (typeof v.deleted === "undefined") {
        v.deleted = false;
      }

      if (!v.deleted) {
        values.push({ key: v.key, value: v.value });
      }
    });

    onChangeValues && onChangeValues(values);

    reselect();

    // reselect(values);
  }

  function reselect() {
    let selected = false;
    let first = false;

    if (typeof optionValues !== "undefined") {
      optionValues.forEach(function(option, k) {
        if (!option.deleted) {
          if (option.key === defaultValue) {
            selected = true;
          }
          if (!first) {
            first = option.key;
          }
        }
      });
      // console.log(Array.from( values.values() ));
    }

    if (!selected && first) {
      // setValue(first);
      onChange && onChange(first);
    }
    console.log("Selected", selected, first);
  }

  useEffect(() => {
    console.log("value changed!");
    setOptionValues(getOptions(props.values));
  }, [getOptions, props.values]);

  return (
    <div
      className={"form-group row " + (hasError === true ? " has-error" : "")}
    >
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <fieldset className="col-sm-10">
        {Array.from(optionValues.values()).map((item: any) => (
          <div key={item.key}>
            <div className="input-group m-b ">
              <div className="input-group-prepend">
                <span className="input-group-addon">
                  <input
                    type="radio"
                    key={item.key}
                    value={item.key}
                    checked={item.key == defaultValue}
                    onChange={handleChangeInput}
                  />
                </span>
              </div>
              <input
                type="text"
                className={
                  "form-control " +
                  (item.deleted === true ? "todo-completed" : "")
                }
                value={item.value}
                onChange={event => changeText(event, item.key)}
                disabled={item.deleted === true}
              />

              <div className="input-group-append">
                {item.deleted === false && (
                  <button
                    className="btn btn-danger btn-mini"
                    key={item.key}
                    onClick={event => deleteOption(event, item.key)}
                    type="button"
                  >
                    <i className="fa fa-trash" key={item.key}></i>
                  </button>
                )}
                {item.deleted === true && (
                  <button
                    className="btn btn-primary btn-mini"
                    key={item.key}
                    onClick={event => recoverOption(event, item.key)}
                    type="button"
                  >
                    <i className="fa fa-repeat" key={item.key}></i>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </fieldset>
    </div>
  );
};

// const FZInputRadioBox  = function (props) {
//
//   const [error,setError] = useState(new Map(props.error));
//
//   const [placeHolder,setPlaceHolder] = useState(props.placeHolder);
//
//   const [name,setName] = useState(props.name);
//
//   const [hasError,setHasError] = useState(false);
//
//   const [value,setValue] = useState(props.value);
//
//   const [defaultValue,setDefaultValue] = useState(props.defaultValue);
//
//   const [label,setLabel] = useState(props.label);
//
//   const [loaded,setLoaded] = useState(props.loaded);
//
//   const [example,setExample] = useState(props.example);
//
//   const [hasExample,setHasExample] = useState(false);
//
//   const [optionValues,setOptionValues] = useState(getOptions(props.options) );
//
//   function handleChangeInput(event){
//     console.log(event.target.value)
//
//     setDefaultValue(event.target.value)
//     console.log(defaultValue)
//   }
//
//   function getOptions(data){
//
//     let values = new Map();
//
//     if(typeof data !== 'undefined'){
//
//       data.forEach(function(v,k){
//         values.set(v.key,getOption(v));
//         console.log('forEach v',v);
//         console.log('forEach k',k);
//       })
//       // console.log(Array.from( values.values() ));
//
//     }
//
//
//     console.log('values',values);
//     return values;
//
//   }
//
//   function getOption( option) {
//
//     let object = {};
//     object.key = typeof option.key !== 'undefined' ? option.key : false;
//     object.value = typeof option.value !== 'undefined' ? option.value : false;
//     object.deleted = typeof option.deleted !== 'undefined' ? option.deleted : false;
//     object.deleted = typeof option.deleted !== 'undefined' ? option.deleted : false;
//     return object;
//   }
//
//   function deleteOption(event,id){
//
//     console.log(id);
//     let item = optionValues.get(id);
//
//     let values = new Map(optionValues);
//
//
//     item.deleted = true;
//
//     values.set(id,item);
//
//     setOptionValues(values);
//
//   }
//
//   function recoverOption(event,id){
//
//
//     let item = optionValues.get(id);
//
//     let values = new Map(optionValues);
//
//
//     item.deleted = false;
//
//     values.set(id,item);
//
//     setOptionValues(values);
//
//   }
//
//   useEffect(() => {
//     console.log('value changed!');
//     setOptionValues(getOptions(props.options));
//   }, [props.options]);
//
//   return(
//       <div className={'form-group row ' + (hasError ? 'has-error' : '')}>
//         <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
//         <fieldset className="col-sm-10">
//           {Array.from(optionValues.values()).map(item =>
//               <div key={item.key}>
//
//                 <div className="input-group m-b " >
//                   <div className="input-group-prepend">
//                         <span className="input-group-addon">
//                                         <input type="radio" key={item.key}
//                                                value={item.key}
//                                                checked={item.key == defaultValue}
//                                                onChange={handleChangeInput}
//                                         />
//                         </span>
//                   </div>
//                   <input type="text"
//                          className={"form-control " + (item.deleted === true ? 'todo-completed' : '')}
//                          value={item.value} onChange={handleChangeInput}
//                          disabled={item.deleted === true}
//                   />
//
//                   <div className="input-group-append">
//                     {item.deleted === false &&
//                     <button className="btn btn-danger btn-mini" key={item.key} onClick={(event)=>deleteOption(event,item.key)}
//                             type="button" ><i className="fa fa-trash" key={item.key}></i>
//                     </button>
//                     }
//                     {item.deleted === true &&
//                     <button className="btn btn-primary btn-mini" key={item.key} onClick={(event)=>recoverOption(event,item.key)}
//                             type="button" ><i className="fa fa-repeat" key={item.key}></i>
//                     </button>
//                     }
//                   </div>
//                 </div>
//
//               </div>
//           )}
//         </fieldset>
//         {hasExample > 0 &&
//         <span className="form-text">{example}</span>
//         }
//         <span className="form-text">
//                     {hasError &&
//                     <span className="text-danger">{error}</span>
//                     }
//                 </span>
//       </div>
//   );
// }

InputValuesGroup.defaultProps = {
  defaultValue: ""
};

export default InputValuesGroup;
