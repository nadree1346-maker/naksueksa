"use client";

export default function StudentModal({
  selectedStudent,
  setSelectedStudent,
}) {
  if (!selectedStudent) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>ข้อมูลนักศึกษา</h2>

        {selectedStudent.image && (
          <img
            src={`http://localhost:3001/uploads/${selectedStudent.image}`}
            className="modal-img"
          />
        )}

        <p><b>ID:</b> {selectedStudent.id}</p>
        <p><b>Name:</b> {selectedStudent.name}</p>
        <p><b>Student ID:</b> {selectedStudent.student_id}</p>
        <p><b>Year:</b> ปี {selectedStudent.year}</p>
        <p><b>Gender:</b> {selectedStudent.gender}</p>
        <p><b>Age:</b> {selectedStudent.age}</p>

        <button
          className="btn btn-delete"
          onClick={() => setSelectedStudent(null)}
        >
          ปิด
        </button>
      </div>
    </div>
  );
}