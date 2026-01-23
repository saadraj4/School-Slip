import { useState } from "react";


export default function FeeSlipForm() {
  const [students, setStudents] = useState([]);
  const [currentStudent, setCurrentStudent] = useState({
    name: "",
    className: "",
    baseFee: "",
    charges: []
  });
  const [feeMonth, setFeeMonth] = useState("");

  const updateCurrentStudent = (field, value) => {
    setCurrentStudent({ ...currentStudent, [field]: value });
  };

  const addCharge = () => {
    setCurrentStudent({
      ...currentStudent,
      charges: [...currentStudent.charges, { title: "", amount: "" }]
    });
  };

  const updateCharge = (index, field, value) => {
    const charges = [...currentStudent.charges];
    charges[index][field] = value;
    setCurrentStudent({ ...currentStudent, charges });
  };

  const removeCharge = (index) => {
    const charges = currentStudent.charges.filter((_, i) => i !== index);
    setCurrentStudent({ ...currentStudent, charges });
  };

  const addStudentToList = () => {
    if (currentStudent.name && currentStudent.className) {
      setStudents([...students, { ...currentStudent }]);
      setCurrentStudent({
        name: "",
        className: "",
        baseFee: "",
        charges: []
      });
    }
  };

  const removeStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  const calculateTotal = (student) => {
    const base = Number(student.baseFee || 0);
    const chargesTotal = student.charges.reduce(
      (sum, c) => sum + Number(c.amount || 0),
      0
    );
    return base + chargesTotal;
  };

  const currentTotal = calculateTotal(currentStudent);

  const generatePDF = () => {
    if (students.length > 0 && feeMonth) {
      window.electron.generatePDF(students, feeMonth);
      alert("PDF generated successfully");
    } else if (!feeMonth) {
      alert("Please enter the fee month");
    } else {
      alert("Please add at least one student");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* Header */}
      {/* <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "30px",
          // borderBottom: "2px solid #333",
          paddingBottom: "15px"
        }}
      >
        <div
          style={{
            width: "300px",
            height: "250px",
            
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "12px",
            color: "#666"
          }}
        >
          <img src="src/assets/logo.png" alt="logo" style={{ width: "100%", height: "100%" }} />
        </div>
        <div style={{ flex: 1, textAlign: "right" }}>
          <h1 style={{ margin: 0, fontSize: "24px" }}>
            Pakistan Higher Secondary School
          </h1>
          
        </div>
      </div> */}

      <div style={{ display: "flex", gap: "150px" }}>
        {/* Left Section - Student Details Form */}
        <div
          style={{
            flex: "0 0 400px",
            border: "2px solid #333",
            padding: "20px",
            borderRadius: "5px"
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: "20px" }}>Student details</h2>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Name:
            </label>
            <input
              type="text"
              value={currentStudent.name}
              onChange={(e) => updateCurrentStudent("name", e.target.value)}
              style={{
                width: "100%",
                padding: "8px",
                fontSize: "14px",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Class:
            </label>
            <input
              type="text"
              value={currentStudent.className}
              onChange={(e) =>
                updateCurrentStudent("className", e.target.value)
              }
              style={{
                width: "100%",
                padding: "8px",
                fontSize: "14px",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Basic Fee:
            </label>
            <input
              type="number"
              value={currentStudent.baseFee}
              onChange={(e) => updateCurrentStudent("baseFee", e.target.value)}
              style={{
                width: "100%",
                padding: "8px",
                fontSize: "14px",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "10px" }}>
              Charges:
            </label>
            {currentStudent.charges.map((charge, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  gap: "10px",
                  marginBottom: "10px",
                  alignItems: "center"
                }}
              >
                <input
                  type="text"
                  placeholder="Title"
                  value={charge.title}
                  onChange={(e) =>
                    updateCharge(index, "title", e.target.value)
                  }
                  style={{
                    flex: 1,
                    padding: "8px",
                    fontSize: "14px"
                  }}
                />
                <input
                  type="number"
                  placeholder="Amount"
                  value={charge.amount}
                  onChange={(e) =>
                    updateCharge(index, "amount", e.target.value)
                  }
                  style={{
                    flex: 1,
                    padding: "8px",
                    fontSize: "14px"
                  }}
                />
                <button
                  onClick={() => removeCharge(index)}
                  style={{
                    padding: "8px 12px",
                    cursor: "pointer",
                    fontSize: "16px",
                    backgroundColor: "#ff4444",
                    color: "white",
                    border: "none",
                    borderRadius: "3px"
                  }}
                >
                  X
                </button>
              </div>
            ))}
            <button
              onClick={addCharge}
              style={{
                padding: "8px 15px",
                cursor: "pointer",
                fontSize: "14px",
                marginTop: "5px"
              }}
            >
              Add Charge
            </button>
          </div>

          <div
            style={{
              marginBottom: "15px",
              padding: "10px",
              borderRadius: "3px"
            }}
          >
            <strong>Total: {currentTotal}</strong>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={addStudentToList}
              style={{
                flex: 1,
                padding: "10px",
                cursor: "pointer",
                fontSize: "14px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "3px"
              }}
            >
              Add
            </button>
          </div>
        </div>

        {/* Right Section - Student Table */}
        <div style={{ flex: 1 }}>
          {students.length > 0 && (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                border: "2px solid #333"
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      border: "1px solid #333",
                      padding: "10px",
                      textAlign: "left"
                    }}
                  >
                    #
                  </th>
                  <th
                    style={{
                      border: "1px solid #333",
                      padding: "10px",
                      textAlign: "left"
                    }}
                  >
                    Name
                  </th>
                  <th
                    style={{
                      border: "1px solid #333",
                      padding: "10px",
                      textAlign: "left"
                    }}
                  >
                    Class
                  </th>
                  <th
                    style={{
                      border: "1px solid #333",
                      padding: "10px",
                      textAlign: "left"
                    }}
                  >
                    Basic Fee
                  </th>
                  <th
                    style={{
                      border: "1px solid #333",
                      padding: "10px",
                      textAlign: "left"
                    }}
                  >
                    Charges
                  </th>
                  <th
                    style={{
                      border: "1px solid #333",
                      padding: "10px",
                      textAlign: "left"
                    }}
                  >
                    Total Amount
                  </th>
                  <th
                    style={{
                      border: "1px solid #333",
                      padding: "10px",
                      textAlign: "center"
                    }}
                  >
                    Delete
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => {
                  const chargesTotal = student.charges.reduce(
                    (sum, c) => sum + Number(c.amount || 0),
                    0
                  );
                  const total = calculateTotal(student);
                  return (
                    <tr key={index}>
                      <td
                        style={{
                          border: "1px solid #333",
                          padding: "10px"
                        }}
                      >
                        {index + 1}
                      </td>
                      <td
                        style={{
                          border: "1px solid #333",
                          padding: "10px"
                        }}
                      >
                        {student.name}
                      </td>
                      <td
                        style={{
                          border: "1px solid #333",
                          padding: "10px"
                        }}
                      >
                        {student.className}
                      </td>
                      <td
                        style={{
                          border: "1px solid #333",
                          padding: "10px"
                        }}
                      >
                        {student.baseFee || 0}
                      </td>
                      <td
                        style={{
                          border: "1px solid #333",
                          padding: "10px"
                        }}
                      >
                        {chargesTotal}
                      </td>
                      <td
                        style={{
                          border: "1px solid #333",
                          padding: "10px"
                        }}
                      >
                        {total}
                      </td>
                      <td
                        style={{
                          border: "1px solid #333",
                          padding: "10px",
                          textAlign: "center"
                        }}
                      >
                        <button
                          onClick={() => removeStudent(index)}
                          style={{
                            padding: "5px 10px",
                            cursor: "pointer",
                            backgroundColor: "#ff4444",
                            color: "white",
                            border: "none",
                            borderRadius: "3px"
                          }}
                        >
                          X
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* Fee Month and Generate PDF Section */}
          {students.length > 0 && (
            <div
              style={{
                marginTop: "20px",
                padding: "15px",
                border: "2px solid #333",
                borderRadius: "5px",
                display: "flex",
                alignItems: "center",
                gap: "15px"
              }}
            >
              <label style={{ fontSize: "14px", fontWeight: "bold" }}>
                Fee Month:
              </label>
              <input
                type="text"
                value={feeMonth}
                onChange={(e) => setFeeMonth(e.target.value)}
                placeholder="e.g., January 2026"
                style={{
                  padding: "8px",
                  fontSize: "14px",
                  flex: "0 0 200px"
                }}
              />
              <button
                onClick={generatePDF}
                style={{
                  padding: "10px 20px",
                  fontSize: "16px",
                  cursor: "pointer",
                  backgroundColor: "#2196F3",
                  color: "white",
                  border: "none",
                  borderRadius: "3px",
                  fontWeight: "bold"
                }}
              >
                Generate PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
