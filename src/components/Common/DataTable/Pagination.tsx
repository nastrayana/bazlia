
import React, {useEffect, useState} from "react";
import {MainListComponentInterface} from "../../../api/datalist";
import {AttributeInterface} from "../../../api/attribute";
const Pagination : React.FC<{
    canPreviousPage: boolean;
    pageIndex: number;
    pageOptions: number[];
    canNextPage: boolean;
    pageCount: number | undefined;
    handlePageChange: {(page_number: number):void};
}> = props => {

    const [canPreviousPage, setCanPreviousPage] = useState(props.canPreviousPage);
    const [pageIndex, setPageIndex] = useState(props.pageIndex);
    const [pageOptions, setPageOptions] = useState(props.pageOptions);
    const [canNextPage, setCanNextPage] = useState(props.canNextPage);
    const [pageCount, setPageCount] = useState(props.pageCount);

    const handlePageChange = props.handlePageChange;

    useEffect(()=>{
        setCanPreviousPage(props.canPreviousPage);
        setPageIndex(props.pageIndex);
        setPageOptions(props.pageOptions);
        setCanNextPage(props.canNextPage);
        setPageCount(props.pageCount);
    }, [props])

    return (
        <div className="d-inline-block">
            <ul className="pagination mb-0 ">
                <li
                    className={
                        "footable-page-arrow" && !canPreviousPage
                            ? " disabled"
                            : ""
                    }
                >
                    <a
                        data-page="first"
                        onClick={() => handlePageChange(0)}
                    >
                        «
                    </a>
                </li>
                <li
                    className={
                        "footable-page-arrow" && !canPreviousPage
                            ? " disabled"
                            : ""
                    }
                >
                    <a
                        data-page="prev"
                        onClick={() => handlePageChange(pageIndex)}
                    >
                        ‹
                    </a>
                </li>

                {pageIndex < pageOptions.length && pageIndex > 2 && (
                    <li className={"footable-page"}>
                        <a
                            data-page="next"
                            onClick={() => handlePageChange(pageIndex - 1)}
                        >
                            {pageIndex - 1}
                        </a>
                    </li>
                )}

                {pageIndex < pageOptions.length && pageIndex > 0 && (
                    <li className={"footable-page"}>
                        <a
                            data-page="next"
                            onClick={() => handlePageChange(pageIndex)}
                        >
                            {pageIndex}
                        </a>
                    </li>
                )}

                {/*Current*/}
                <li className={"footable-page active"}>
                    <a onClick={() => {}}>
                        {pageIndex < pageOptions.length
                            ? pageIndex + 1
                            : pageOptions.length > 0
                                ? pageOptions.length
                                : 1}
                    </a>
                </li>

                {pageIndex <= pageOptions.length &&
                pageIndex < pageOptions.length - 1 && (
                    <li className={"footable-page"}>
                        <a
                            data-page="next"
                            onClick={() =>
                                handlePageChange(pageIndex + 2)
                            }
                        >
                            {pageIndex + 2}
                        </a>
                    </li>
                )}

                {pageIndex <= pageOptions.length &&
                pageIndex < pageOptions.length - 2 && (
                    <li className={"footable-page"}>
                        <a
                            data-page="next"
                            onClick={() =>
                                handlePageChange(pageIndex + 3)
                            }
                        >
                            {pageIndex + 3}
                        </a>
                    </li>
                )}

                <li
                    className={
                        "footable-page-arrow" && !canNextPage
                            ? " disabled"
                            : ""
                    }
                >
                    <a
                        data-page="next"
                        onClick={() => handlePageChange(pageIndex + 2)}
                    >
                        {/*<a data-page="next" onClick={() => nextPage()}>*/}
                        ›
                    </a>
                </li>
                <li
                    className={
                        "footable-page-arrow" && !canNextPage
                            ? " disabled"
                            : ""
                    }
                >
                    <a
                        data-page="last"
                        onClick={() => handlePageChange(pageCount!)}
                    >
                        »
                    </a>
                </li>
            </ul>
        </div>

    );
}
export default Pagination;
