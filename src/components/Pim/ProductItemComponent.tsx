import { Tab, Tabs } from "react-bootstrap";
import InputText from "../Input/Text";
import { handleChange, handleEvent } from "../../api/utils";
import MultiLingualTextBox from "../Input/MultiLingualTextBox";
import BooleanInput from "../Input/BooleanInput";
import {
  ProductItem,
  ProductItemAttributePayload,
  ProductItemAttributePayloadModel,
  ProductItemPayload,
  ProductItemPayloadModel,
  ProductVariationInterface
} from "../../api/product";
import React, { useEffect, useState } from "react";
import {
  Convert,
  ItemStatus,
  MainComponentInterface
} from "../../api/datalist";
import InputRelation from "../Input/InputRelation";
import CategoryListModal from "./CategoryListModal";
import { Category } from "../../api/category";
import {
  AttributeInterface,
  ImageFileInterface,
  ItemScope,
  ProductAttributeInterface,
  ProductAttributeModel
} from "../../api/attribute";
import PriceComponent from "./PriceComponent";
import ProductAttributesComponent from "./ProductAttributesComponent";
import ProductVariationsComponent from "../Input/ProductVariationsComponent";
import ProductMediaComponent from "../Input/ProductMediaComponent";
import BrandListModal from "./BrandListModal";
import { Brand } from "../../api/brand";
import { IdObject } from "../../api/Lib/Item";
import ProductInventoriesComponent from "../Input/ProductInventoriesComponent";

export interface ProductItemComponent
  extends MainComponentInterface<ProductItem> {
  onAddVariation: { (item: ProductVariationInterface): void };
  onEditVariation: { (item: ProductVariationInterface): void };
  onDeleteVariation: { (item: IdObject): void };
  onAddMedia: { (item: ImageFileInterface): void };
  onSetDefaultMedia: { (item: ImageFileInterface): void };
}

const ProductItemComponent: React.FC<ProductItemComponent> = props => {
  const {
    onChange,
    onAddVariation,
    onEditVariation,
    onDeleteVariation,
    onAddMedia,
    onSetDefaultMedia,
    onSave,
    onError,
    onCancel,
    ...rest
  } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(props.loaded);
  const [created, setCreated] = useState(props.created);
  const [tab, setTab] = useState("basic");

  const [primaryAttributes, setPrimaryAttributes] = useState<
    AttributeInterface[]
  >([]);

  const [globalAttributes, setGlobalAttributes] = useState<
    AttributeInterface[]
  >([]);

  // useEffect(() => {
  // useEffect(() => {
  //   setItem(props.item);
  // }, [props.item]);
  // useEffect(() => {
  //   onChange(item);
  // }, [item]);
  let k;
  useEffect(() => {
    setItem(props.item);
  }, [props.item]);
  useEffect(() => {
    setLoaded(props.loaded);
  }, [props.loaded]);
  return (
    <div>
      {!loaded && <div>Loading...</div>}
      {loaded && (
        <div className="tabs-container">
          {/*<Products value={products} ></Products>*/}
          <Tabs activeKey={tab} id={"product"} onSelect={(k: any) => setTab(k)}>
            <Tab eventKey="basic" title="Basic">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Details</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      {/*<InputText*/}
                      {/*  label="Name"*/}
                      {/*  placeholder="Name"*/}
                      {/*  value={item.name}*/}
                      {/*  onChange={*/}
                      {/*    e => handleEvent(e, setItem, item, "name")*/}
                      {/*    // e=> setItem(setPartialState(item, "name", e.target.value))*/}
                      {/*  }*/}
                      {/*/>*/}
                      <MultiLingualTextBox
                        label="Title"
                        value={item.title}
                        placeholder="Title"
                        onChange={e => {
                          console.log("asdasdads");
                          handleChange(e, setItem, item, "title");
                        }}
                      />
                      <MultiLingualTextBox
                        label="Description"
                        value={item.description}
                        placeholder="Description"
                        onChange={e =>
                          handleChange(e, setItem, item, "description")
                        }
                      />
                      <MultiLingualTextBox
                        label="Short Description"
                        value={item.description}
                        placeholder="Short Description"
                        onChange={e =>
                          handleChange(e, setItem, item, "shortDescription")
                        }
                      />

                      {/*<InputText*/}
                      {/*  value={item.price.original}*/}
                      {/*  label="Original Price"*/}
                      {/*  onChange={e => handleEvent(e, setItem, item, 'price', 'original')}*/}
                      {/*/>*/}

                      <hr className="mb-5 mt-5" />
                      <h3>Brand</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      <InputRelation
                        onDelete={e => {}}
                        disabled={false}
                        label="Brand"
                        value={item.brandId as string}
                        onChange={e =>
                          handleChange(e, setItem, item, "brandId")
                        }
                        modal={BrandListModal}
                        entity={Brand}
                      />
                      <hr className="mb-5 mt-5" />
                      <h3>Categories</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      {/*<InputRelation*/}
                      {/*    onDelete={e => handleChange('', setItem, item, 'primaryCategory')}*/}
                      {/*    // onDelete={e => {}}*/}
                      {/*    disabled={false}*/}
                      {/*    label="Primary Category"*/}
                      {/*    value={item.primaryCategory as string}*/}
                      {/*    onChange={e => handleChange(e, setItem, item, 'primaryCategory')}*/}
                      {/*    modal={CategoryListModal}*/}
                      {/*    entity={Category}*/}
                      {/*/>*/}
                      <InputRelation
                        onDelete={e => (item.primaryCategory = e)}
                        // onDelete={e => {}}
                        disabled={false}
                        label="Primary Category"
                        value={item.primaryCategory as string}
                        onChange={e =>
                          handleChange(e, setItem, item, "primaryCategory")
                        }
                        modal={CategoryListModal}
                        entity={Category}
                      />

                      {/*<InputRelation*/}
                      {/*    onDelete={e => handleChange('', setItem, item, 'secondaryCategory')}*/}
                      {/*    disabled={false}*/}
                      {/*    label="Secondary Category"*/}
                      {/*    value={item.secondaryCategory as string}*/}
                      {/*    onChange={e => handleChange(e, setItem, item, 'secondaryCategory')}*/}
                      {/*    modal={CategoryListModal}*/}
                      {/*    entity={Category}*/}
                      {/*/>*/}
                      <hr className="mb-5 mt-5" />

                      <h3>Price</h3>

                      <PriceComponent
                        item={item.price}
                        errors={[]}
                        onChange={e => handleChange(e, setItem, item, "price")}
                        loaded={true}
                      />

                      {/*<InputManyRelation*/}
                      {/*  disabled={false}*/}
                      {/*  label="Primary Attributes"*/}
                      {/*  value={item.primaryAttributes}*/}
                      {/*  onChange={items => handleChange(items, setItem, item, 'primaryAttributes')}*/}
                      {/*  modal={AttributeListModal}*/}
                      {/*  entity={Attribute}*/}
                      {/*/>*/}

                      {/*{false &&*/}

                      {/*  <ProductAttributeManyRelation*/}
                      {/*      disabled={false}*/}
                      {/*      label="Primary Attributes"*/}
                      {/*      value={item.primaryAttributes}*/}
                      {/*      onChange={items => handleChange(items, setItem, item, 'primaryAttributes')}*/}
                      {/*      modal={AttributeListModal}*/}
                      {/*      entity={Attribute}*/}

                      {/*  />*/}

                      {/*}*/}
                      {/*{false &&*/}
                      {/*  <ProductAttributeManyRelation*/}
                      {/*      disabled={false}*/}
                      {/*      label="Secondary Attributes"*/}
                      {/*      value={item.secondaryAttributes}*/}
                      {/*      onChange={items => handleChange(items, setItem, item, 'secondaryAttributes')}*/}
                      {/*      modal={AttributeListModal}*/}
                      {/*      entity={Attribute}*/}
                      {/*  />*/}

                      {/*}*/}

                      {/*<ImageInput value={item.status} onChange={e => {}} />*/}
                      {/*{typeof item.attributeSets !=='undefined' && item.attributeSets.map((attributes_set,index )=>*/}
                      {/*    <>*/}
                      {/*        <InputRelation
                          onDelete={e=>{}} disabled={false}*/}
                      {/*                       label="Attribute Set"*/}
                      {/*                       value={attributes_set._id as string}*/}
                      {/*                       onChange={e => handleChange(e, setItem, item, 'attributeSetId')}*/}
                      {/*                       modal={AttributeSetListModal}*/}
                      {/*                       key={index}*/}
                      {/*        />*/}
                      {/*        <InputText*/}
                      {/*            value={attributes_set.group}*/}
                      {/*            label="Attribute Set Group"*/}
                      {/*            onChange={*/}
                      {/*                e => handleEvent(e, setItem, item, 'attributeSetGroup')*/}
                      {/*            }*/}
                      {/*        />*/}
                      {/*    </>*/}

                      {/*)}*/}
                      <hr className="mb-5 mt-5" />

                      <BooleanInput
                        label="Status"
                        value={item.status as any}
                        trueValue={ItemStatus.active as any}
                        falseValue={ItemStatus.inactive as any}
                        onChange={e => handleChange(e, setItem, item, "status")}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>

            <Tab eventKey="global-attributes" title="Global Attributes">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Global Attributes</h3>

                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      <ProductAttributesComponent
                        loaded={loaded}
                        errors={[]}
                        value={item.primaryAttributes}
                        categoryId={item.primaryCategory as string}
                        onChange={e => setPrimaryAttributes(e)}
                        filter={v => {
                          return v.scope === ItemScope.global;
                        }}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>

            <Tab eventKey="primary-attributes" title="Primary Attributes">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Primary Attributes</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      <ProductAttributesComponent
                        loaded={loaded}
                        errors={[]}
                        value={item.primaryAttributes}
                        categoryId={item.primaryCategory as string}
                        onChange={e => setPrimaryAttributes(e)}
                        filter={v => {
                          return v.scope === ItemScope.specific;
                        }}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>

            {/*<Tab eventKey="secondary-attributes" title="Secondary Attributes" disabled={true}>*/}
            {/*  <div className="panel-body ibox-content">*/}
            {/*    <div className="row">*/}
            {/*      <div className="col-12">*/}
            {/*        <fieldset>*/}
            {/*          /!*<pre>{JSON.stringify(item.secondaryAttributes)}</pre>*!/*/}
            {/*          <h3>Secondary Attributes</h3>*/}
            {/*          <p>Please fill the required fields. Key and Name are required.</p>*/}
            {/*          /!*<ProductAttributesComponent loaded={loaded} errors={[]}  value={item.secondaryAttributes} categoryId={item.secondaryCategory as string}*!/*/}
            {/*          /!*                            onChange={e => handleChange(e, setItem, item, 'secondaryAttributes')} />*!/*/}

            {/*          /!*<ProductAttributesComponent loaded={loaded} errors={[]}  value={item.secondaryAttributes} categoryId={item.secondaryCategory as string}*!/*/}
            {/*          /!*                            onChange={e => handleChange(e, setItem, item, 'secondaryAttributes')} />*!/*/}
            {/*        </fieldset>*/}
            {/*      </div>*/}
            {/*    </div>*/}
            {/*  </div>*/}
            {/*</Tab>*/}
            <Tab eventKey="variations" title="Variations">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Variations</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      {/*<AttributeOverridesComponent loaded={loaded} errors={[]}  value={item.attributesOverride} attributeSet={item.attributeSetId}*/}
                      {/*                             onChange={e => handleChange(e, setItem, item, 'attributesOverride')} />*/}
                    </fieldset>
                    {/*{JSON.stringify(Object.values(item.variations))}*/}
                    <ProductVariationsComponent
                      onChange={e => {}}
                      onEditVariation={onEditVariation}
                      onAddVariation={onAddVariation}
                      onDeleteVariation={onDeleteVariation}
                      value={Object.values(item.variations)}
                      categoryId={item.primaryCategory as string}
                    />
                  </div>
                </div>
              </div>
            </Tab>
            <Tab eventKey="media" title="Media">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Media</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      <ProductMediaComponent
                        value={item.media}
                        onChange={e => {}}
                      />
                      {/*<AttributeOverridesComponent loaded={loaded} errors={[]}  value={item.attributesOverride} attributeSet={item.attributeSetId}*/}
                      {/*                             onChange={e => handleChange(e, setItem, item, 'attributesOverride')} />*/}
                      {/*<ProductInventoryComponent  onChange={e=>{}} value={item.primaryAttributes}  />*/}
                    </fieldset>
                    {/*<ProductVariationsComponent onChange={e=>{}} value={item.variation} categoryId={item.primaryCategory as string} />*/}
                  </div>
                </div>
              </div>
            </Tab>
            <Tab eventKey="inventory" title="Inventory">
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Inventory</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>
                      <ProductInventoriesComponent
                        value={item.productId}
                        onChange={(e: any) => {}}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>
          </Tabs>
          <div className="panel-body no-top-border">
            {/*<hr/>*/}

            <button
              className="btn btn-primary mr-1"
              onClick={e => {
                let payload = ProductItemPayloadModel(item);
                payload.primaryAttributes = Convert.toArrayObject<
                  ProductItemAttributePayload,
                  AttributeInterface
                >(
                  ProductItemAttributePayloadModel,
                  globalAttributes.concat(primaryAttributes)
                );
                onSave(payload);
              }}
            >
              <i className="fa fa-save"></i> <span>Save</span>
            </button>
            <button className="btn btn-default mr-1">
              <i className="fa fa-close"></i> <span>Cancel</span>
            </button>
          </div>
        </div>
      )}
      {/*<pre>{JSON.stringify(item, null, 2)}</pre>*/}
    </div>
  );
};
export default ProductItemComponent;
