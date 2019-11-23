import axios from 'axios';
import React, { Component, useState, useEffect, ChangeEventHandler, InputHTMLAttributes, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Button, Modal } from 'react-bootstrap';
import { ItemStatus, ModalSingleInterface, ModalSingleSelectListInterface, Notify } from '../../api/datalist';
import { AttributeSet } from '../../api/attribute-set';
import { Attribute, AttributeItem } from '../../api/attribute';
import GeneralListComponent from './GeneralListComponent';
import { Data, Item } from '../../api/Lib/Item';
import ImageInput from '../Input/ImageInput';
import Dropzone from 'react-dropzone';
import { func } from 'prop-types';
import { useDropzone } from 'react-dropzone';

import instance from '../../api/index';
import { Jobs, JobsItem } from '../../api/jobs';
import JobsItemComponent from './JobsItemComponent';

interface CSVImporterModalSingleInterface extends ModalSingleInterface<Data, object> {
  csvType: 'brand' | 'product' | 'attribute' | 'attributeSet' | 'category';
}

const CSVImporterModal: React.FC<CSVImporterModalSingleInterface> = props => {
  const [show, setShow] = useState(props.show);
  const [loaded, setLoaded] = useState(false);
  const [item, setItem] = useState(Jobs.entity.getItem());

  const { onShow, ...rest } = props;

  const csvType = props.csvType;

  // useEffect(() => {
  //   if (props.show) {
  //     const response = Attribute.request.list({ page: 1, perPage: 5 });
  //
  //     response
  //       .then(function(result) {
  //         console.log(result.data.content);
  //         // setData(result.data.content);
  //       })
  //       .catch(function(reason) {
  //         console.log(reason);
  //       })
  //
  //       .finally(function() {});
  //   }
  // }, [props.show]);

  const handleClose = function() {
    setShow(false);
    onShow(false);
  };
  const onDrop = useCallback((acceptedFiles, event) => {
    console.log(acceptedFiles);
    const uploaders = acceptedFiles.map((file: any) => {
      // Initial FormData
      const formData = new FormData();
      formData.append('csvFile', file);
      // formData.append("tags", `codeinfuse, medium, gist`);
      // formData.append("upload_preset", "pvhilzh7"); // Replace the preset name with your own
      // formData.append("api_key", "1234567"); // Replace API key with your own Cloudinary key
      // formData.append("timestamp", (Date.now() / 1000) | 0);

      // Make an AJAX upload request using Axios (replace Cloudinary URL below with your own)

      const response = Jobs.request[csvType](formData as any)
        .then(function(result) {
          console.log(result.data.content);
          Notify.Success('File Uploaded!');
          setItem(Jobs.entity.getItem(result));
          setLoaded(true);
          // setData(result.data.content);
        })
        .catch(function(reason) {
          console.log(reason);
        });

      // instance.request({
      //   method: 'POST',
      //   url: `/pim/product/csv/import`,
      //   data: formData,
      //   headers: { "X-Requested-With": "XMLHttpRequest" },
      // }).then(response => {
      //   const data = response.data;
      //   const fileURL = data.secure_url // You should store this URL for future references in your app
      //   console.log(data);
      // });

      //
      // return axios.post("pim/product/csv/import", formData, {
      //   headers: { "X-Requested-With": "XMLHttpRequest" },
      // }).then(response => {
      //   const data = response.data;
      //   const fileURL = data.secure_url // You should store this URL for future references in your app
      //   console.log(data);
      // })
    });

    // Once all the files are uploaded
    // axios.all(uploaders).then(() => {
    //   // ... perform after upload is successful operation
    // });
    // setImages(fl);
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  useEffect(() => {
    setShow(props.show);
  }, [props.show]);

  return (
    <Modal show={show} onHide={handleClose} size={'xl'}>
      <Modal.Header closeButton>
        <Modal.Title>CSV Importer</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!loaded && (
          <>
            <h3>Details</h3>
            <p>Please fill the required fields. Key and Name are required.</p>
            <div className="d-flex " {...getRootProps()}>
              {isDragActive ? (
                <div className="border w-150 h-150 d-flex justify-content-center align-items-center rounded-lg bg-light">
                  <i className="fa fa-plus fa-p text-black-50" />
                </div>
              ) : (
                <div className="border w-150 h-150 d-flex justify-content-center align-items-center rounded-lg bg-muted">
                  <i className="fa fa-plus fa-p text-black-50" />
                </div>
              )}
            </div>
            <input {...getInputProps()} />
          </>
        )}
        {loaded && (
          <JobsItemComponent
            onChange={e => {}}
            created={true}
            errors={false}
            loaded={loaded}
            item={item.data}
            onSave={e => {}}
            onError={e => {}}
            onCancel={e => {}}
          />
        )}

        {/*<ImageInput value={true} onChange={e=>{}} />*/}
        {/*<Dropzone*/}

        {/*    getUploadParams={getUploadParams}*/}
        {/*    onChangeStatus={handleChangeStatus}*/}
        {/*    onSubmit={handleSubmit}*/}
        {/*    styles={{ dropzone: { minHeight: 200, maxHeight: 250 } }}*/}
        {/*/>*/}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CSVImporterModal;
