export default function StudentCard({
    student,
    index,
    updateStudent,
    removeStudent
  }) {
    const total =
      Number(student.baseFee || 0) +
      student.charges.reduce((sum, c) => sum + Number(c.amount || 0), 0);
  
    const addCharge = () => {
      updateStudent(index, "charges", [
        ...student.charges,
        { title: "", amount: "" }
      ]);
    };
  
    const updateCharge = (i, field, value) => {
      const charges = [...student.charges];
      charges[i][field] = value;
      updateStudent(index, "charges", charges);
    };
  
    const removeCharge = (i) => {
      const charges = student.charges.filter((_, x) => x !== i);
      updateStudent(index, "charges", charges);
    };
  
    return (
      <div style={{ border: "1px solid #ccc", padding: 15, marginTop: 20 }}>
        <h4>Student #{index + 1}</h4>
  
        <input
          placeholder="Student Name"
          value={student.name}
          onChange={(e) =>
            updateStudent(index, "name", e.target.value)
          }
        />
  
        <br /><br />
  
        <input
          placeholder="Class"
          value={student.className}
          onChange={(e) =>
            updateStudent(index, "className", e.target.value)
          }
        />
  
        <br /><br />
  
        <input
          type="number"
          placeholder="Base Fee"
          value={student.baseFee}
          onChange={(e) =>
            updateStudent(index, "baseFee", e.target.value)
          }
        />
  
        <h5>Charges</h5>
  
        {student.charges.map((c, i) => (
          <div key={i}>
            <input
              placeholder="Title"
              value={c.title}
              onChange={(e) =>
                updateCharge(i, "title", e.target.value)
              }
            />
            <input
              type="number"
              placeholder="Amount"
              value={c.amount}
              onChange={(e) =>
                updateCharge(i, "amount", e.target.value)
              }
            />
            <button onClick={() => removeCharge(i)}>x</button>
          </div>
        ))}
  
        <button onClick={addCharge}>+ Add Charge</button>
  
        <h4>Total: {total}</h4>
  
        <button onClick={() => removeStudent(index)}>
          Remove Student
        </button>
      </div>
    );
  }
  