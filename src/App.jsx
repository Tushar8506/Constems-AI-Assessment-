import React, { useState } from "react";
import Papa from "papaparse";

export default function App() {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [filters, setFilters] = useState({});
  const [fileName, setFileName] = useState("");

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setData(results.data);
        setColumns(results.meta.fields);
      },
    });
  };


  // Remove file
  const handleRemoveFile = () => {
    setData([]);
    setColumns([]);
    setFilters({});
    setFileName("");
    document.getElementById("csvInput").value = ""; // reset input
  };

  
  //  Handle filter input
  const handleFilterChange = (col, value) => {
    setFilters({ ...filters, [col]: value });
  };

  //  Apply filters
  const filteredData = data.filter((row) => {
    return Object.keys(filters).every((col) => {
      if (!filters[col]) return true;
      return row[col]
        ?.toString()
        .toLowerCase()
        .includes(filters[col].toLowerCase());
    });
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>CSV Viewer with Filters</h2>

      {/* Upload */}
      <input
        id="csvInput"
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
      />

      {/* File info + remove */}
      {fileName && (
        <div style={{ marginTop: "10px" }}>
          <span>📄 {fileName}</span>
          <button
            onClick={handleRemoveFile}
            style={{ marginLeft: "10px" }}
          >
            ❌ Remove File
          </button>
        </div>
      )}

      {/* Filters */}
      {columns.length > 0 && (
        <div style={{ margin: "20px 0" }}>
          <h4>🔍 Filters</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {columns.map((col) => (
              <input
                key={col}
                placeholder={`Filter ${col}`}
                value={filters[col] || ""}
                onChange={(e) => handleFilterChange(col, e.target.value)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      {filteredData.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table border="1" cellPadding="5">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredData.map((row, i) => (
                <tr key={i}>
                  {columns.map((col) => (
                    <td key={col}>{row[col]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* No results */}
      {data.length > 0 && filteredData.length === 0 && (
        <p style={{ color: "red" }}>No matching data found</p>
      )}
    </div>
  );
}