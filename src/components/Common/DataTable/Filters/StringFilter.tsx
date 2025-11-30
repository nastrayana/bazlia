import {CellProps, ColumnInstance, UseFiltersColumnProps, UseTableCellProps} from "react-table";
import React, {useEffect, useState} from "react";
import {Convert, getDefaultLanguage} from "../../../../api/datalist";
import {LangFlags} from "../../../../api/utils";


let interval:NodeJS.Timeout;
// let intervalLocked:boolean = false;
// let intervalTyping:boolean = false;
export const StringFilter = function<T extends object>({column: {filterValue, setFilter}, clearFilter}:UseTableCellProps<T>&{clearFilter:any}) {

    const [value, setValue] = useState(filterValue || '');

    const [locked, setLocked] = useState(false);

    const [typing, setTyping] = useState(false);

    let interval:any;

    // const changeFilter = function () {
    //
    //     if(!typing){
    //         console.log('Event:test interval');
    //         setFilter(value);
    //         clearInterval(interval);
    //     }
    //     setTyping(false);
    // }
    // console.log('Event:test render')
    // const handleChange = function () {
    //     if(!typing){
    //         console.log('Event:set interval');
    //         interval = setInterval(changeFilter, 2000);
    //         return ()=>clearInterval(interval);
    //     }
    //
    // }

    // const onChange = function(val:string){
    //
    //     setValue(val)
    //
    //     if(!val){
    //         console.log('Event: onClear');
    //         onClear()
    //     }else{
    //         console.log('Event: handleChange');
    //         setTyping(true);
    //         return ()=>handleChange();
    //     }
    //     // clearInterval(interval);
    //     // setLocked(true);
    // }

    const onClear = function(){

        setTyping(false)
        setValue("")
        // setLocked(true);
        setFilter(undefined);
        clearFilter();
        // clearInterval(interval);
        // setLocked(true);
    }

    useEffect(()=>{
    }, [value])



    return <div className="input-group">
        <div className="input-group-prepend">
          <span className="input-group-addon" onClick={e=>setFilter(value)}>
              <i className="fa fa-filter" />
          </span>
        </div>
        {/*<input*/}
        {/*        placeholder={placeholder}*/}
        {/*        required={required}*/}
        {/*        value={value}*/}
        {/*        onChange={e => {*/}
        {/*            setValue(e.target.value);*/}
        {/*            // setValue(Object.assign(value, { fa: e.target.value }));*/}
        {/*            onChange && onChange(value);*/}
        {/*        }}*/}
        {/*    />*/}
        <input value={value}
               className="form-control"
               onChange={e=>setValue(e.target.value)}
               // onKeyUp={e=>handleChange()}
               onKeyDown={e=>e.keyCode === 13 &&  (value ? setFilter(value) : onClear())}
               // onKeyDown={e=>e.keyCode === 13 &&  setFilter(value)}
               // onBlur={e => {setLocked(true)  // Set undefined to remove the filter entirely
               //
               // }}
               // }}
               // onKeyPress={e => }
               // onKeyPressCapture={e => console.log("Event:onKeyPressCapture")}
               // onKeyUp={e => console.log("Event:onKeyUp")}
               // onKeyUpCapture={e => console.log("Event:onKeyUpCapture")}
               // onKeyDownCapture={e => console.log("Event:onKeyDownCapture")}
               // onKeyDown={e => console.log("Event:onKeyDown")}
        />
        <div className="input-group-append">
            <button
                className={
                    "btn "
                }
                onClick={e => {
                    console.log("EventOnClick")
                    onClear();
                }}
            >
                <i className="fa fa-eraser mr-1" />
            </button>
        </div>
    </div>
};
