// @ts-ignore
import React, { useState, useEffect, HTMLProps } from "react";
import "styles/general.scss";
import { Jobs, JobsItem, JobType } from "../../api/jobs";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import { useItemList } from "../../api/category";

export default function JobsList(): any {
  // const response = Jobs.request.list({ page: 1, perPage: 5 });

  const columns = [
    {
      Header: "Title",
      accessor: "title"
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: ({ ...cell }) => {
        const value = cell.row.original.status;
        return (
          <div>
            {value === "inProgress" && (
              <span className="badge badge-info">
                <i className="fa fa-spinner" /> {value}
              </span>
            )}
            {value === "pending" && (
              <span className="badge badge-success">
                <i className="fa fa-clock-o" /> {value}
              </span>
            )}
            {value === "cancelled" && (
              <span className="badge badge-danger">
                <i className="fa fa-remove" /> {value}
              </span>
            )}
            {value === "success" && (
              <span className="badge badge-primary">
                <i className="fa fa-check" /> {value}
              </span>
            )}
            {value === "failed" && (
              <span className="badge badge-danger">
                <i className="fa fa-remove" /> {value}
              </span>
            )}
          </div>
        );
      }
    },
    {
      Header: "File",
      accessor: "type",
      Cell: ({ ...cell }) => {
        const value = cell.row.original.type;
        return (
          <div>
            {value === JobType["category.csv.import"] && (
              <span className="badge badge-info">
                <i className="fa fa-arrow-circle-right" /> {value}
              </span>
            )}
          </div>
        );
      }
    },
    {
      Header: "Type",
      accessor: "type"
    },
    {
      Header: "Rows",
      accessor: "info.rowsCount"
    },
    {
      Header: "Successful Rows",
      accessor: "info.successfulRows"
    },
    {
      Header: "Created By",
      accessor: "createdBy"
    },
    {
      Header: "Created At",
      accessor: "createdAt"
    }
  ];

  const attr = {
    link: (id: any) => `/pim/jobs/${id}`,
    selectable: false,
    title: "Jobs",
    columns: columns,
    btnDelete: false,
    nameField: "nameTranslations",
    iconField: "icon"
  };

  const { data, reload, loaded } = useItemList(attr, Jobs);

  const [timer, setTimer] = useState(true);
  useEffect(() => {
    if (timer && loaded) {
      const interval = setInterval(() => {
        loaded && reload();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [timer, loaded, reload]);

  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Jobs Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <button
        onClick={e => setTimer(!timer)}
        className="btn btn-primary btn-mini btn-delete"
      >
        <i className={"fa " + (timer ? "fa-pause" : "fa-play")} />
        <span className="p-2">Auto Refresh</span>
      </button>
      <hr />
      <GeneralListComponent {...data} />
    </div>
  );
}
