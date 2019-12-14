import {
  Attribute,
  AttributeInterface,
  AttributeOverrideModel,
  MetaModel
} from "../../api/attribute";
import React, { useEffect, useState } from "react";
import {
  Convert,
  ItemStatus,
  MainListComponentInterface,
  Notify
} from "../../api/datalist";

import GeneralListComponent from "./GeneralListComponent";
import { handleChange, handleChangeResult } from "../../api/utils";
import { EditableBooleanCell } from "../Common/DataTable/EditableCells";
import AttributeListModal from "./AttributeListModal";
import {
  CategoryAttributeInterface,
  CategoryAttributeModel,
  CategoryAttributePayloadModel,
  CategoryEventAddAttribute
} from "../../api/category";
import { BooleanCell } from "../Common/DataTable/Cells";

interface CategoryAttributesComponentInterface
  extends MainListComponentInterface<CategoryAttributeInterface, object> {
  value: CategoryAttributeInterface[];
  onChange: { (item: CategoryAttributeInterface[]): void };
  disabled: boolean;
}
// const EditableCell = ({
//     cell: { value: initialValue },
//     row: { index },
//     column: { id },
//     updateMyData, // This is a custom function that we supplied to our table instance
// })

const CategoryAttributesComponent: React.FC<
  CategoryAttributesComponentInterface & CategoryEventAddAttribute
> = props => {
  const {
    onChange,
    onAddAttribute,
    onEditAttribute,
    onDeleteAttribute,
    ...rest
  } = props;

  // item.data.attributes

  const [value, setValue] = useState(props.value);

  const [disabled, setDisabled] = useState<boolean>(props.disabled);

  const [show, setShow] = useState(false);

  const setter = function(index: any, id: any, val: any) {
    handleChange(val, setValue, value, index, id);
  };
  const columns = [
    BooleanCell("Mandatory", "mandatory"),
    BooleanCell("Variation Allowed", "variationAllowed"),
    BooleanCell("Filterable", "filterable"),
    BooleanCell("Displayable", "displayable")
  ];
  const editableColumns = [
    EditableBooleanCell("Mandatory", "mandatory", setter),
    EditableBooleanCell("Variation Allowed", "variationAllowed", setter),
    EditableBooleanCell("Filterable", "filterable", setter),
    EditableBooleanCell("Displayable", "displayable", setter)
  ];

  useEffect(() => {
    setDisabled(props.disabled);
  }, [props.disabled]);

  useEffect(() => {
    setValue(
      Convert.toArrayObject<CategoryAttributeInterface>(
        CategoryAttributeModel,
        props.value
      )
    );
    // onChange(ov)
  }, [props.value]);

  return (
    <>
      <AttributeListModal
        errors={[]}
        loaded={true}
        onSelect={(e, it) => it && onAddAttribute(it)}
        show={show}
        onShow={setShow}
      />
      <button
        disabled={disabled}
        className="btn btn-primary"
        onClick={e =>
          onEditAttribute(
            Convert.toArrayObject(CategoryAttributePayloadModel, value)
          )
        }
      >
        Apply Attributes
      </button>{" "}
      <button
        disabled={disabled}
        className="btn btn-primary"
        onClick={e => setShow(true)}
      >
        Add Attribute
      </button>
      {/*<pre>{JSON.stringify(*/}
      {/*    Convert.toArrayObject(CategoryAttributePayloadModel ,value),*/}
      {/*    null, 2)}</pre>*/}
      <hr />
      <GeneralListComponent
        link={id => `/pim/attribute/${id}`}
        selectable={false}
        title="Attributes"
        columns={disabled ? columns : editableColumns}
        items={value}
        nameField="nameTranslations"
        errors={null}
        loaded={true}
        btnDelete={true}
        onDelete={e => onDeleteAttribute(e as string)}
        meta={MetaModel({} as any)}
        pagination={false}
        header={false}
      />
    </>
  );
};
export default CategoryAttributesComponent;
