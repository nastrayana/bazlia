import { ChangeEvent, ChangeEventHandler, EventHandler, HTMLAttributes } from 'react';

export type RadioChange<T = boolean> = { (T: boolean): void };
export type ChangeString<T = string> = void;

export default interface InputHTMLAttributes<T> extends HTMLAttributes<T> {
  accept?: string;
  alt?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  capture?: boolean | string; // https://www.w3.org/TR/html-media-capture/#the-capture-attribute
  checked?: boolean;
  crossOrigin?: string;
  disabled?: boolean;
  form?: string;
  formAction?: string;
  formEncType?: string;
  formMethod?: string;
  formNoValidate?: boolean;
  formTarget?: string;
  height?: number | string;
  list?: string;
  max?: number | string;
  maxLength?: number;
  min?: number | string;
  minLength?: number;
  multiple?: boolean;
  name?: string;
  pattern?: string;
  placeholder?: string;
  readOnly?: boolean;
  required?: boolean;
  size?: number;
  src?: string;
  step?: number | string;
  type?: string;
  value?: string | string[] | number | boolean;
  width?: number | string;
  onChange?: any;
  defaultValue?: any;
}

export interface SelectHTMLAttributes<T> extends HTMLAttributes<T> {
  autoComplete?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  form?: string;
  multiple?: boolean;
  name?: string;
  required?: boolean;
  size?: number;
  value?: string | string[] | number |any;
  onChange: any;
}

export interface RadioInputHTMLAttributes<T> extends InputHTMLAttributes<T> {
  onChange: { (v: boolean | string | number): void };
  defaultValue?: boolean | string | number;
}

export interface RelationInputHTMLAttributes<T> extends InputHTMLAttributes<T> {
  onChange: any;
  value: any;
}

export interface MultipleRelationInputHTMLAttributes<T> extends InputHTMLAttributes<T> {
  value?: any;
  onChange: any;
}
