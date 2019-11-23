import React, { BaseSyntheticEvent, HTMLAttributes, useEffect, useState } from 'react';
import InputSelect from './Select';
import InputText, { InputProps } from './Text';
import { Attribute, AttributeItem, AttributeType } from '../../api/attribute';
import MultiLingualAttributeOptions from './MultiLingualAttributeOptions';
import styles from './styles.module.scss';
import { ModalSingleSelectListInterface } from '../../api/datalist';
import { Data, getId, Item, ItemManager } from '../../api/Lib/Item';
import AttributeListModal from '../Pim/AttributeListModal';
import { Category, CategoryItem } from '../../api/category';
import { AttributeSet, AttributeSetItem } from '../../api/attribute-set';
import InputHTMLAttributes, {
  MultipleRelationInputHTMLAttributes,
  RelationInputHTMLAttributes,
} from './InputHTMLAttributes';
import { handleChange } from '../../api/utils';
import InputRelation from './InputRelation';
import AttributeSetListModal from '../Pim/AttributeSetListModal';
import ProductAttributeRelation from './ProductAttributeRelation';

export interface InputManyRelationProps extends MultipleRelationInputHTMLAttributes<Data> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  value: Data[];
  onChange: { (items: Data[]): void };
  modal: React.FC<ModalSingleSelectListInterface<any, object>>;
  entity: ItemManager<any>;
}

const InputManyRelation: React.FC<InputManyRelationProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    message,
    label,
    required,
    example,
    modal,
    entity,
    ...rest
  } = props;
  const [value, setValue] = useState(props.value);
  const [name, setName] = useState('');
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];
  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);
  // const Manager = new Item<CategoryItem>(Category, setErrors, setLoaded, loaded, setItem, created, setCreated);

  const [loaded, setLoaded] = useState(false);

  const [errors, setErrors] = useState({});

  const [item, setItem] = useState(props.value.length > 0 ? props.value : [entity.entity.getItem()['data']]);

  useEffect(() => {
    onChange(item);
  }, [item]);
  return (
    <>
      <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
        <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>

        {/*<pre>{Array.isArray(item) && 'a'}</pre>*/}
        {/*<pre>{JSON.stringify(item,null,2)}</pre>*/}
        <div className="col-sm-10">
          {item.map((v: Data, k: number) => (
            <InputRelation
              onDelete={id => {
                setItem(
                  item.filter(function(v, i) {
                    return k !== i;
                  }),
                );
              }}
              disabled={false}
              label=""
              value={v._id as string}
              // onChange={e => handleChange(e, setItem, item, 'attributeSetId')}
              onChange={(id, data) => handleChange(data, setItem, item, k)}
              modal={modal}
              entity={entity}
            />
          ))}
        </div>
        <div className="col-sm-10 offset-2">
          <div className="input-group m-b">
            <button
              className="btn btn-primary btn-sm"
              onClick={e => {
                console.log(entity.entity.getItem()['data']);
                console.log(item);
                const newItem = entity.entity.getItem()['data'];
                if (item.length == 0) {
                  setItem([newItem]);
                } else {
                  handleChange(newItem, setItem, item, item.length);
                }
                console.log(item);
              }}
            >
              <i className="fa fa-plus" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

InputManyRelation.defaultProps = {};

export default InputManyRelation;
