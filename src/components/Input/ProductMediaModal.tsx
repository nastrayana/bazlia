import React, {Fragment, InputHTMLAttributes, useCallback, useEffect, useState} from 'react';
import {Convert, LanguagesKey, ModalSingleSelectListInterface, MultiLingualText, Notify} from '../../api/datalist';
import {
    Attribute,
    AttributeInterface, AttributeModel,
    AttributeType, ImageFileInterface,
} from '../../api/attribute';
import RelationSelect, {RelationSelectInput} from "./Elemenet/RelationSelect";
import {Button, Modal} from "react-bootstrap";
import {
    ProductVariation,
    ProductVariationAttributeObject,
    ProductVariationAttributeObjectModel,
    ProductVariationInterface,
    ProductVariationPayloadInterface,
    ProductVariationPayloadModel
} from "../../api/Product/variation";
import {useDropzone} from "react-dropzone";
import {Jobs} from "../../api/jobs";
import {instanceOf} from "prop-types";
import api from "../../api";
import {Redirect, useHistory, withRouter} from "react-router";
import {Product} from "../../api/product";

export interface ProductMediaModalProps extends Omit<ModalSingleSelectListInterface<ProductVariationInterface, object>, 'onSelect'> {
    status?: 'success' | 'danger' | 'warning';
    iconName?: string;
    message?: string;
    label?: string;
    required?: boolean;
    example?: string;
    // categoryId: string;
    value: ProductVariationInterface;
    productId: number;
    // attributes: ProductAttributeInterface[];
    onChange: { (item: ProductVariationInterface): void };
    key?: number;
    onSelect: { (item: ImageFileInterface): void }
    variation: ProductVariationInterface[];
}

const ProductMediaModal: React.FC<ProductMediaModalProps> = props => {
  const {
    status,
    iconName,
    onChange,
    onSelect,
    message,
    label,
    required,
    example,
      onShow,
      productId,

    // modal,
    // entity,
    ...rest
  } = props;


  const [value, setValue] = useState<ProductVariationPayloadInterface>( ProductVariationPayloadModel(props.value));


  const [variation, setVariation] = useState<ProductVariationInterface[]>( Convert.toArrayObject(ProductVariation, props.variation));
  const [variationId, setVariationId] = useState<string>();

  const [hasError, setHasError] = useState(false);
  const [redirect, setRedirect] = useState('');

  const [showModal, setShowModal] = useState<boolean>(props.show);
    useEffect(()=>{
        setShowModal(props.show)
    },[props.show])


  useEffect(()=>{

      if(typeof props.variation[0] !== "undefined"){
          setVariationId(Convert.toString(props.variation[0].variationId))
      }
     setVariation( Convert.toArrayObject(ProductVariation, props.variation));
  },[props.variation])

    const [queue, setQueue] = useState<{base64?: string} &File[]>([]);

    const onDrop = useCallback((acceptedFiles:any[], event) => {

        setPreview(preview.concat(new Array(acceptedFiles.length)));
        setQueue(queue.concat(acceptedFiles));
    }, []);
    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });


    // const preview = function (file:File) {
    //     // let bf = new Buffer(file, 'binary');
    //     let base64data:string = '';
    // }
    const [preview, setPreview] = useState<string[]>([])
    useEffect(()=>{
        queue.map((f:any,index)=>{
                let reader = new FileReader();
                reader.readAsDataURL(f);
                reader.onloadend = function() {
                    // let pr:string = f.t reader.result ? reader.result  : '';
                    // handleChange(pr, setPreview, preview, index);
                    // handleChange(pr, setQueue, queue, index, 'base64');
                    // if(typeof preview[index] !== "undefined"){
                    // }else{
                    //
                    //     preview[index] = pr;
                    //     setPreview(preview);
                    // }
                }
            }
        )
    },[queue])


    const sendRequest = function () {

        if(typeof variationId !== "undefined"){

            queue.map((file:any)=>{
                // Initial FormData
                const formData = new FormData();
                formData.append('media', file as File );

                formData.append("variationId", variationId as string);
                formData.append("setDefault", 'false');

                // Make an AJAX upload request using Axios (replace Cloudinary URL below with your own)

                // const response = Jobs.request[csvType](formData as any)
                //     .then(function(result) {
                //         console.log(result.data.content);
                //         Notify.Success('File Uploaded!');
                //         // setItem(Jobs.entity.getItem(result));
                //         // setLoaded(true);
                //         // setData(result.data.content);
                //     })
                //     .catch(function(reason) {
                //         console.log(reason);
                //     });


                api.request({
                  method: 'POST',
                  url: `/pim/product/${productId}/media/add`,
                  data: formData,
                  headers: { "X-Requested-With": "XMLHttpRequest" },
                }).then((response:any) => {
                  // const data = response.data;
                  // const fileURL = data.secure_url // You should store this URL for future references in your app
                  console.log(response);
                  Notify.Success("Images Uploaded!");

                  setTimeout(function () {
                      window.location.reload()
                  }, 3000);

                });

                //
                // return axios.post("pim/product/csv/import", formData, {
                //   headers: { "X-Requested-With": "XMLHttpRequest" },
                // }).then(response => {
                //   const data = response.data;
                //   const fileURL = data.secure_url // You should store this URL for future references in your app
                //   console.log(data);
                // })
            })

            setRedirect('/')
            setRedirect(Product.entity.getLink({productId:productId} as any))

            // eslint-disable-next-line no-restricted-globals
            history.pushState(null, '/');
            // eslint-disable-next-line no-restricted-globals
            // history.pushState(null, '/messages');
        }

    }


  return (<Modal show={showModal} onHide={()=>onShow(false)} size={'xl'}>

      <Modal.Header closeButton>
          <Modal.Title>Add Media to product</Modal.Title>
      </Modal.Header>
      <Modal.Body>


          {/*<Button*/}
          {/*    variant="primary"*/}
          {/*    onClick={*/}
          {/*        (e:any) => {*/}

          {/*            let allItems: AttributeInterface[] = item.data.attributes.filter(function (v: any, i) {*/}
          {/*                return v.variationAllowed;*/}
          {/*            });*/}

          {/*            if(allItems.length){*/}


          {/*                let newItem:ProductVariationAttributeObject = ProductVariationAttributeObjectModel(allItems[0]);*/}
          {/*                let newAttribute:AttributeInterface = AttributeModel(allItems[0]);*/}
          {/*                setValue({...value, ...{attributes: value.attributes.concat([newItem])}});*/}
          {/*                model.push(newAttribute)*/}
          {/*                setAttributes(model);*/}
          {/*            }*/}
          {/*        }*/}
          {/*    }*/}
          {/*>*/}
          {/*    Select*/}
          {/*</Button>*/}


          {/*<pre>{JSON.stringify(preview,null,2)}</pre>*/}
          {/*<pre>{JSON.stringify(queue,null,2)}</pre>*/}

          {/*<pre>{JSON.stringify(value)}</pre>*/}
          {/*<pre>{JSON.stringify(attributes)}</pre>*/}


          <RelationSelectInput multiple={false}
                               label="Variation"
                               options={variation}
                               value=""
                               onChange={(e)=>{
                                   // value.mergeWith.attributeId
                                    setVariationId(e.variationId)
                               }}
                               optionKey="variationId"
                               optionValue="name" />


          <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
              <label className="col-sm-2 col-sm-2 col-form-label">Images</label>
              <div className="col-sm-10">
                  <div className="input-group m-b">
                      <div className="d-flex " {...getRootProps()}>
                          {queue.map((im:any,index)=>
                              <div key={index} className="border w-150 h-150 d-flex justify-content-center align-items-center rounded-lg bg-light mr-2">
                                  {/*<img src={im.base64} alt={im.type}/>*/}
                                  <i className="fa fa-image fa-p text-black-50" />
                                  {/*image/png;base64,*/}
                              </div>
                          )}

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
                  </div>
              </div>
          </div>
          {redirect && <Redirect to={redirect} />}



              {/*// onChange={e => value.title = Convert.toMLText(e)}*/}
          {/*/>*/}
          {/*<InputText*/}
          {/*    label="Value"*/}
          {/*    placeholder="Value"*/}
          {/*    value={value.}*/}
          {/*    onChange={*/}
          {/*        e => handleEvent(e, setValue, value, 'value')*/}
          {/*        // e=> setItem(setPartialState(item, "name", e.target.value))*/}
          {/*    }*/}
          {/*/>*/}

          {/*<PriceInput value={model.price} onChange={e => model.price = e} label="Price" />*/}

          {/*<p>*/}
          {/*    <button className="btn btn-primary mr-1" onClick={e=>onChange(value)}>*/}
          {/*        <i className="fa fa-plus" /> <span>Add Variation</span>*/}
          {/*    </button>*/}
          {/*</p>*/}
          {/*<ProductVariationList onChange={e=>{}} value={item.variation} />*/}
      </Modal.Body>
      <Modal.Footer>
          <Button variant="secondary" onClick={(e:any) => onShow(false)}>
              Close
          </Button>
          <Button
              variant="primary"
              onClick={
                  (e:any) => {
                        sendRequest();
                        // onShow(false);

                  }
              }
          >
              Select
          </Button>
      </Modal.Footer>
  </Modal>
  )
};

ProductMediaModal.defaultProps = {};

export default ProductMediaModal;
