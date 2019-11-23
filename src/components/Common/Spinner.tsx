import React, {InputHTMLAttributes, HTMLAttributes, useState, Fragment, useEffect, ReactNode} from 'react';

export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  loaded: boolean;
  // child: ReactNode
  color?: string;

}

export const Spinner: React.FC<SpinnerProps> = props => {
  const child = props.children;
  const [loaded, setLoaded]= useState(props.loaded)
  const classNameAttr = typeof props.className !== 'undefined' ? 'sk-spinner-wave ' +props.className : 'sk-spinner sk-spinner-wave';
  const color = typeof props.color !== 'undefined' ? props.color : false;
  useEffect(()=>{
    setLoaded(props.loaded)
  },[props.loaded])
  return (
    <>
      {!loaded &&
        <div className={classNameAttr}>
          <div className="sk-rect1 ml-1" style={color ? {color:color} : {}}/>
          <div className="sk-rect2 ml-1" style={color ? {color:color} : {}}/>
          <div className="sk-rect3 ml-1" style={color ? {color:color} : {}}/>
          <div className="sk-rect4 ml-1" style={color ? {color:color} : {}}/>
          <div className="sk-rect5 ml-1" style={color ? {color:color} : {}}/>
        </div>
      }
      {loaded &&
      child
      }
    </>
  );
};
