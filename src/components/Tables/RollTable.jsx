// import * as React from 'react';
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import PropTypes from "prop-types";

const columns = [
  // { field: "id", headerName: "S.No" },
  { field: "rollNo", headerName: "Roll No" },
  { field: "name", headerName: "Name", width: 200 },
  { field: "counsellor", headerName: "Counsellor", width: 200 },
];

export default function DataGridDemo({ rows }) {
  const sortedRows = rows.sort((a, b) => a.rollNo - b.rollNo);
  const updatedRows = sortedRows.map((row, index) => ({
    ...row,
    id: index + 1,
  }));

  return (
    <div className="">
      <Box sx={{ height: "100%", width: "100%" }}>
        <DataGrid
          rows={updatedRows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 13,
              },
            },
          }}
          pageSizeOptions={[5]}
          // checkboxSelection
          disableRowSelectionOnClick
        />
      </Box>
    </div>
  );
}

DataGridDemo.propTypes = {
  rows: PropTypes.array.isRequired,
};
