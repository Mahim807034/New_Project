import React from "react";
import { GraduationCap } from "lucide-react";

export default function CoverPageGenerator() {
  const [form, setForm] = React.useState({
    university: "",
    department: "",
    assignment: "",
    courseCode: "",
    courseTitle: "",
    submittedTo: "",
    teacherDesignation: "",
    submittedBy: "",
    semester: "",
    studentId: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const printPage = () => {
    window.print();
  };

  const fields = [
    {
      name: "department",
      label: "Department",
      placeholder: "Enter department name",
    },
    {
      name: "university",
      label: "University",
      placeholder: "Enter university name",
    },
    {
      name: "assignment",
      label: "Assignment Topic",
      placeholder: "Enter assignment topic",
    },
    {
      name: "courseCode",
      label: "Course Code",
      placeholder: "Enter course code",
    },
    {
      name: "courseTitle",
      label: "Course Title",
      placeholder: "Enter course title",
    },
    {
      name: "submittedTo",
      label: "Teacher Name",
      placeholder: "Enter teacher name",
    },
    {
      name: "teacherDesignation",
      label: "Teacher Designation",
      placeholder: "Enter designation",
    },
    {
      name: "submittedBy",
      label: "Student Name",
      placeholder: "Enter your name",
    },
    {
      name: "semester",
      label: "Semester",
      placeholder: "Enter semester",
    },
    {
      name: "studentId",
      label: "Student ID",
      placeholder: "Enter student ID",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 print:bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Section */}
        <div className="bg-white rounded-3xl shadow-xl p-6 print:hidden">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Assignment Cover Page Generator
          </h1>

          <div className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="block mb-2 font-medium text-gray-700">
                  {field.label}
                </label>

                <input
                  type="text"
                  name={field.name}
                  value={form[field.name]}
                  placeholder={field.placeholder}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-black transition-all duration-200"
                />
              </div>
            ))}
          </div>

          <button
            onClick={printPage}
            className="mt-6 w-full bg-black text-white py-3 rounded-2xl text-lg font-semibold hover:opacity-90 transition"
          >
            Print / Download PDF
          </button>
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 flex items-center justify-center print:shadow-none print:p-0">
          <div className="w-full max-w-[800px] min-h-[1000px] bg-white p-16 text-black font-serif leading-9 border border-gray-300 print:border-none">
            <div className="text-center mt-10">
              <div className="flex justify-center mb-6">
                <div className="w-52 h-52 flex items-center justify-center">
                  <img
                    src="/public/logo.png"
                    alt="University Logo"
                  />
                </div>
              </div>
              <h2 className="text-3xl font-bold uppercase">
                {form.department || "Department Name"}
              </h2>

              <h3 className="text-2xl mt-4">{form.university || "University Name"}</h3>
            </div>

            <div className="text-center mt-28">
              <h1 className="text-4xl font-bold">
                Assignment on {form.assignment || "Assignment Topic"}
              </h1>
            </div>

            <div className="mt-24 text-xl space-y-4">
              <p>
                <span className="font-bold">Course Code:</span>{" "}
                {form.courseCode || "Course Code"}
              </p>

              <p>
                <span className="font-bold">Course Title:</span>{" "}
                {form.courseTitle || "Course Title"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-16 mt-28 text-lg">
              <div>
                <h3 className="font-bold underline text-2xl mb-6">
                  Submitted to
                </h3>

                <div className="space-y-2">
                  <p>{form.submittedTo || "Teacher Name"}</p>
                  <p>{form.teacherDesignation || "Designation"}</p>
                  <p>{form.department || "Department Name"}</p>
                  <p>{form.university || "University Name"}</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold underline text-2xl mb-6">
                  Submitted by
                </h3>

                <div className="space-y-2">
                  <p>{form.submittedBy || "Student Name"}</p>
                  <p>{form.department || "Department Name"}</p>
                  <p>Semester: {form.semester || "Semester"}</p>
                  <p>Student Id: {form.studentId || "Student ID"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body {
            background: white;
          }
        }
      `}</style>
    </div>
  );
}
