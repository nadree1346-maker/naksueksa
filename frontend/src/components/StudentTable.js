"use client";

export default function StudentTable({
  students,
  setSelectedStudent,
  setForm,
  setEditingId,
  handleDelete,
}) {
  return (
    <div className="table-data">
      <div className="order">
        <div className="head">
          <h3>รายการนักศึกษา</h3>
        </div>

        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Student ID</th>
              <th>Name</th>
              <th>Year</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                {/* Image */}
                <td>
                  {s.image && (
                    <img
                      src={`http://localhost:3001/uploads/${s.image}`}
                      width="60"
                      height="60"
                      style={{
                        borderRadius: "10px",
                        objectFit: "cover",
                      }}
                    />
                  )}
                </td>

                {/* Data */}
                <td>{s.student_id}</td>
                <td>{s.name}</td>
                <td>ปี {s.year}</td>
                <td>{s.gender}</td>
                <td>{s.age}</td>

                {/* Action */}
                <td>
                  <button
                    className="btn btn-view"
                    onClick={() => setSelectedStudent(s)}
                  >
                    ดูข้อมูล
                  </button>

                  <button
                    className="btn btn-edit"
                    onClick={() => {
                      setForm({
                        name: s.name,
                        student_id: s.student_id,
                        year: s.year,
                        gender: s.gender,
                        age: s.age,
                        image: null,
                      });
                      setEditingId(s.id);
                    }}
                  >
                    แก้ไข
                  </button>

                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(s.id)}
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}