import {
    UseFiltersColumnOptions,
    UseFiltersColumnProps,
    UseFiltersInstanceProps,
    UseFiltersOptions, UseFiltersState, UsePaginationInstanceProps,
    UsePaginationOptions, UsePaginationState, UseRowStateInstanceProps,
    UseRowStateOptions, UseRowStateState, UseSortByColumnOptions, UseSortByColumnProps, UseSortByInstanceProps,
    UseSortByOptions, UseSortByState, UseTableColumnOptions, UseTableColumnProps, UseTableInstanceProps,
    UseTableOptions
} from "react-table";
declare module "react-table" {

    export type TableOptionsType<D extends object> =
        UsePaginationOptions<D> &
        UseFiltersOptions<D> &
        UseRowStateOptions<D> &
        UseTableOptions<D> &
        UseSortByOptions<D>;


    export type TableInstanceType<D extends object> =
        UsePaginationInstanceProps<D> &
        UseFiltersInstanceProps<D> &
        UseRowStateInstanceProps<D> &
        UseSortByInstanceProps<D>&
        UseTableInstanceProps<D>;

    export type TableStateType<D extends object> =
        UsePaginationState<D> &
        UseFiltersState<D> &
        UseRowStateState<D> &
        UseSortByState<D>;

    export type TableColumnPropsType<D extends object> =
        UseFiltersColumnProps<D>&
        UseSortByColumnProps<D>;

    export type TableColumnOptionsType<D extends object> =
        UseFiltersColumnOptions<D>&
        UseSortByColumnOptions<D>;

    export interface TableOptions<D extends object>
        extends TableOptionsType<D> {}

    export interface TableInstance<D extends object = {}>
        extends TableInstanceType<D> {}

    export interface ColumnInstance<D extends object = {}>
        extends Omit<Column<D>, 'id'>,
            UseTableColumnProps<D> ,
            TableColumnPropsType<D>
    {}

    export interface Column<D extends object = {}>
        extends UseTableColumnOptions<D>,
            Partial<TableColumnOptionsType<D>>
    {}

    export interface TableState<D extends object = {}>
        extends TableStateType<D> {}

}
