import { Tab, Tabs } from "react-bootstrap";
import InputText from "../Input/Text";
import { handleChange, handleEvent, TParams } from "../../api/utils";
import MultiLingualTextBox from "../Input/MultiLingualTextBox";
import BooleanInput from "../Input/BooleanInput";
import {
  Category,
  CategoryAttributeInterface,
  CategoryEventAddAttribute,
  CategoryItem,
  CategoryItemKey
} from "../../api/category";
import React, { useEffect, useMemo, useState } from "react";
import { ItemStatus, MainComponentInterface } from "../../api/datalist";
import InputRelation from "../Input/InputRelation";
import AttributeListModal from "./AttributeListModal";
import CategoryAttributesComponent from "./CategoryAttributesComponent";
import CategoryListModal from "./CategoryListModal";
const CategoryItemComponent: React.FC<
  MainComponentInterface<CategoryItem> & CategoryEventAddAttribute
> = props => {
  const {
    onChange,
    onSave,
    onError,
    onCancel,
    onAddAttribute,
    onEditAttribute,
    onDeleteAttribute,
    ...rest
  } = props;
  const [item, setItem] = useState(props.item);
  const [loaded, setLoaded] = useState(false);
  const [created, setCreated] = useState(props.created);
  const [tab, setTab] = useState("basic");

  const checkInherited = function(k: CategoryItemKey) {
    return item.inheritedProperties.indexOf(k) > -1;
  };
  const setInherited = function(k: CategoryItemKey, e: boolean) {
    let inherited = item.inheritedProperties;
    if (e) {
      if (inherited.indexOf(k) === -1) {
        inherited.push(k);
      } else {
        return;
      }
    } else {
      if (inherited.indexOf(k) > -1) {
        inherited = inherited.filter(function(i) {
          return i !== k;
        });
      } else {
        return;
      }
    }
    handleChange(inherited, setItem, item, "inheritedProperties");
  };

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
          {/*<Categorys value={categorys} ></Categorys>*/}
          <Tabs
            activeKey={tab}
            id={"category"}
            onSelect={(k: any) => setTab(k)}
          >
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
                      <InputText
                        label="Key"
                        value={item.key}
                        onChange={
                          e => handleEvent(e, setItem, item, "key")
                          // e=> setItem(setPartialState(item, "name", e.target.value))
                        }
                      />
                      {/*<InputText value={item.key} label="Key" onChange={e => handleEvent(e, setItem, item, 'key')} />*/}

                      <MultiLingualTextBox
                        label="Name"
                        value={item.nameTranslations}
                        onChange={e => {
                          handleChange(e, setItem, item, "nameTranslations");
                        }}
                      />

                      {item.parentId && (
                        <BooleanInput
                          label="Inherit Commission from the parent"
                          value={checkInherited("commission")}
                          trueValue={true}
                          falseValue={false}
                          onChange={e =>
                            setInherited("commission", e as boolean)
                          }
                        />
                      )}
                      <InputText
                        value={item.commission}
                        label="Commission"
                        onChange={e =>
                          handleEvent(e, setItem, item, "commission")
                        }
                        disabled={checkInherited("commission")}
                      />
                      {/*<MultiLingualTextBox*/}
                      {/*  label="Sort"*/}
                      {/*  value={item.sort}*/}
                      {/*  onChange={e => handleChange(e, setItem, item, 'sort')}*/}
                      {/*/>*/}

                      <InputRelation
                        onDelete={e =>
                          handleChange("", setItem, item, "parentId")
                        }
                        disabled={false}
                        label="Parent Category"
                        value={item.parentId}
                        onChange={e =>
                          handleChange(e, setItem, item, "parentId")
                        }
                        modal={CategoryListModal}
                        entity={Category}
                      />

                      <hr />
                      <h3>Seo Meta</h3>
                      <InputText
                        value={item.meta.title}
                        label="Title"
                        onChange={e =>
                          handleEvent(e, setItem, item, "meta", "title")
                        }
                      />
                      <InputText
                        value={item.meta.description}
                        label="Description"
                        onChange={e =>
                          handleEvent(e, setItem, item, "meta", "description")
                        }
                      />
                      <InputText
                        value={item.meta.keyword}
                        label="Keyword"
                        onChange={e =>
                          handleEvent(e, setItem, item, "meta", "keyword")
                        }
                      />
                      <hr />

                      {/*<InputText value={item.icon} label="icon" onChange={e => handleEvent(e, setItem, item, 'icon')} />*/}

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

            <Tab eventKey="attributes" title="Attributes" disabled={!created}>
              <div className="panel-body ibox-content">
                <div className="row">
                  <div className="col-12">
                    <fieldset>
                      <h3>Attributes</h3>
                      <p>
                        Please fill the required fields. Key and Name are
                        required.
                      </p>

                      {/*<BooleanInput*/}
                      {/*    label="Inherit"*/}
                      {/*    value={checkInherited('attributes')}*/}
                      {/*    trueValue={true}*/}
                      {/*    falseValue={false}*/}
                      {/*    onChange={e =>setInherited('attributes',e as boolean)}*/}
                      {/*/>*/}

                      <CategoryAttributesComponent
                        loaded={loaded}
                        errors={[]}
                        value={item.attributes}
                        onChange={e =>
                          handleChange(e, setItem, item, "attributes")
                        }
                        onAddAttribute={onAddAttribute}
                        onEditAttribute={onEditAttribute}
                        onDeleteAttribute={onDeleteAttribute}
                        disabled={false}
                      />
                    </fieldset>
                  </div>
                </div>
              </div>
            </Tab>
          </Tabs>
          <div className="panel-body no-top-border">
            {/*<hr/>*/}

            {/*<pre style={{height:"500px"}}>*/}
            {/*              {JSON.stringify(item, null, 1)}*/}
            {/*          </pre>*/}
            <button
              className="btn btn-primary mr-1"
              onClick={e => {
                console.log(item);
                onSave(item);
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
    </div>
  );
};
export default CategoryItemComponent;
