"use client";

export default function StudentForm({
  form,
  setForm,
  handleSubmit,
  editingId,
}) {
  return (
    <div className="table-data">
      <div className="order">
        <div className="head">
          <h3>{editingId ? "แก้ไขนักศึกษา" : "เพิ่มนักศึกษา"}</h3>
        </div>

        <form onSubmit={handleSubmit} className="form">

          {/* Name */}
          <input
            type="text"
            placeholder="ชื่อ-นามสกุล"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          {/* Student ID */}
          <input
            type="text"
            placeholder="รหัสนักศึกษา"
            value={form.student_id}
            onChange={(e) =>
              setForm({ ...form, student_id: e.target.value })
            }
            required
          />

          {/* Year */}
          <input
            type="number"
            placeholder="ชั้นปี (1-4)"
            value={form.year}
            onChange={(e) =>
              setForm({ ...form, year: e.target.value })
            }
            min="1"
            max="4"
            required
          />

          {/* Gender */}
          <select
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value })
            }
            required
          >
            <option value="">เลือกเพศ</option>
            <option value="ชาย">ชาย</option>
            <option value="หญิง">หญิง</option>
            <option value="อื่นๆ">อื่นๆ</option>
          </select>

          {/* Age */}
          <input
            type="number"
            placeholder="อายุ"
            value={form.age}
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
            min="15"
            max="100"
            required
          />

          {/* Image Upload */}
          <input
            type="file"
            onChange={(e) =>
              setForm({ ...form, image: e.target.files[0] })
            }
          />

          {/* Submit */}
          <button type="submit" className="btn btn-add">
            {editingId ? "อัปเดต" : "เพิ่ม"}
          </button>
        </form>
      </div>
    </div>
  );
}