import React, { createRef, EventHandler, SelectHTMLAttributes, useCallback, useEffect, useState } from 'react';

import styles from './styles.module.scss';
import Switch from 'react-switchery';
import InputHTMLAttributes, { RadioInputHTMLAttributes } from './InputHTMLAttributes';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import instance from '../../api';
import { getId } from '../../api/Lib/Item';

export interface ImageInputProps extends RadioInputHTMLAttributes<HTMLInputElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  values?: any[];
  error?: string;
  value: boolean | string;
  // trueValue: string | boolean;
  // falseValue: string | boolean;
}

const ImageInput: React.FC<ImageInputProps> = props => {
  const {
    status,
    placeholder,
    iconName,
    onChange,
    message,
    label,
    required,
    example,
    error,
    disabled,
    ...rest
  } = props;

  const sendFile = function(file: any) {
    const data = new FormData();

    data.append('csvFile', file);
    instance
      .post(
        'pim/brand/csv/import',
        {
          data,
        },
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        },
      )
      .then(response => {
        console.log(response);
      })
      .catch(error => {
        console.log(error);
      });
  };
  // return instance.request({
  //   method: 'POST',
  //   url: `/pim/jobs/${getId(item._id)}/edit`,
  //   data: Jobs.mapper(item),
  // });

  const onDrop = useCallback((acceptedFiles, event) => {
    // setImages(fl);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const dropzoneRef = createRef();
  const [images, setImages] = useState();

  const [hasError, setHasError] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
  };

  // useEffect(() => {
  //   setValue(props.value === trueValue);
  // }, [props.value]);
  return (
    <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <div className="col-sm-10">
        <div className="input-group">
          <div className="d-flex " {...getRootProps()}>
            {/*<div className="mr-1 border w-150 h-150 d-flex justify-content-center align-items-center rounded-lg bg-muted">*/}
            {/*  <i className="fa fa-plus fa-p text-black-50" />*/}
            {/*</div>*/}
            {isDragActive ? (
              <div className="border w-150 h-150 d-flex justify-content-center align-items-center rounded-lg bg-light">
                <i className="fa fa-plus fa-p text-black-50" />
              </div>
            ) : (
              <div className="border w-150 h-150 d-flex justify-content-center align-items-center rounded-lg bg-muted">
                <i className="fa fa-plus fa-p text-black-50" />
              </div>
            )}
            <input {...getInputProps()} />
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
  );
};

ImageInput.defaultProps = {
  defaultValue: false,
  // trueValue: true,
  // falseValue: false,
};

export default ImageInput;
