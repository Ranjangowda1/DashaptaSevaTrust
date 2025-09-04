// HealthCardForm.jsx
import React, { useState, useEffect } from "react";

const MAROON = "#7C1125";

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const maritalStatusOptions = ["Single", "Married", "Divorced", "Widowed"];
const idTypes = ["Aadhar", "PAN", "Voter ID", "Driving License", "Other"];

export default function HealthCardForm() {
  const [form, setForm] = useState({
    fullName: "",
    gender: "",
    dob: "",
    age: "",
    bloodGroup: "",
    maritalStatus: "",
    mobile: "",
    altMobile: "",
    email: "",
    city: "",
    state: "",
    pincode: "",
    address: "",
    idType: "",
    idNumber: "",
    idProof: null,
    passportPhoto: null,
    emergencyName: "",
    emergencyRelation: "",
    emergencyMobile: "",
    hasMedicalCondition: null, // true/false/null
    medicalCondition: "",
    onMedication: null, // true/false/null
    medication: "",
    signature: null,
    paymentScreenshot: null,
    utrId: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [fileNames, setFileNames] = useState({
    idProof: "",
    passportPhoto: "",
    signature: "",
    paymentScreenshot: "",
  });

  // Helpers
  const baseInputClass =
    "border rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-[#7C1125]";

  // Auto calculate age when dob changes
  useEffect(() => {
    if (!form.dob) {
      setForm((p) => ({ ...p, age: "" }));
      return;
    }
    const calc = (dobStr) => {
      const dob = new Date(dobStr);
      if (isNaN(dob)) return "";
      const now = new Date();
      let age = now.getFullYear() - dob.getFullYear();
      const m = now.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
      return age >= 0 ? age.toString() : "";
    };
    setForm((p) => ({ ...p, age: calc(form.dob) }));
    // eslint-disable-next-line
  }, [form.dob]);

  // Input handlers with digit-only restrictions for phone & pincode
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setForm((p) => ({ ...p, [name]: checked }));
      return;
    }
    if (type === "file") {
      const f = files && files[0] ? files[0] : null;
      if (f) {
        // limit size 5MB
        if (f.size > 5 * 1024 * 1024) {
          setErrors((err) => ({
            ...err,
            [name]: "File must be < 5 MB",
          }));
        } else {
          setErrors((err) => {
            const copy = { ...err };
            delete copy[name];
            return copy;
          });
        }
      }
      setForm((p) => ({ ...p, [name]: f }));
      setFileNames((prev) => ({ ...prev, [name]: f ? f.name : "" }));
      return;
    }

    if (name === "mobile" || name === "altMobile" || name === "emergencyMobile") {
      // allow digits only and max length 10
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setForm((p) => ({ ...p, [name]: digits }));
      return;
    }

    if (name === "pincode") {
      const digits = value.replace(/\D/g, "").slice(0, 6);
      setForm((p) => ({ ...p, [name]: digits }));
      return;
    }

    setForm((p) => ({ ...p, [name]: value }));
  };

  // Toggle large yes/no controls
  const setYesNo = (field, bool) => {
    if (field === "hasMedicalCondition") {
      setForm((p) => ({ ...p, hasMedicalCondition: bool }));
      // clear dependent field if set to false
      if (!bool) setForm((p) => ({ ...p, medicalCondition: "" }));
    } else if (field === "onMedication") {
      setForm((p) => ({ ...p, onMedication: bool }));
      if (!bool) setForm((p) => ({ ...p, medication: "" }));
    }
  };

  // Basic email validation
  const isValidEmail = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  // Validate before submit
  const validateForm = () => {
    const e = {};

    // required fields
    const required = [
      "fullName",
      "gender",
      "dob",
      "age",
      "bloodGroup",
      "maritalStatus",
      "mobile",
      "altMobile",
      "email",
      "city",
      "state",
      "pincode",
      "address",
      "idType",
      "idNumber",
      "idProof",
      "passportPhoto",
      "emergencyName",
      "emergencyRelation",
      "emergencyMobile",
      "signature",
      "paymentScreenshot",
      "utrId",
    ];

    required.forEach((k) => {
      if (!form[k] || (typeof form[k] === "string" && form[k].trim() === "")) {
        e[k] = "This field is required";
      }
    });

    // phone checks
    if (form.mobile && !/^\d{10}$/.test(form.mobile))
      e.mobile = "Mobile number must be exactly 10 digits";
    if (form.altMobile && !/^\d{10}$/.test(form.altMobile))
      e.altMobile = "Alternate number must be exactly 10 digits";
    if (form.emergencyMobile && !/^\d{10}$/.test(form.emergencyMobile))
      e.emergencyMobile = "Emergency number must be exactly 10 digits";

    // pincode
    if (form.pincode && !/^\d{6}$/.test(form.pincode))
      e.pincode = "Pincode must be exactly 6 digits";

    // email
    if (form.email && !isValidEmail(form.email))
      e.email = "Please enter a valid email address";

    // conditional medical fields
    if (form.hasMedicalCondition === true && !form.medicalCondition)
      e.medicalCondition = "Please describe your medical condition";

    if (form.onMedication === true && !form.medication)
      e.medication = "Please specify your medication";

    // file sizes already partly validated on change, ensure presence
    ["idProof", "passportPhoto", "signature", "paymentScreenshot"].forEach(
      (f) => {
        const val = form[f];
        if (!val) e[f] = "File is required";
        else if (val.size > 5 * 1024 * 1024) e[f] = "File must be < 5 MB";
      }
    );

    if (!form.agree) e.agree = "You must agree to the terms";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Prepare form data for backend (example)
    const payload = new FormData();
    Object.keys(form).forEach((k) => {
      if (form[k] !== null && form[k] !== undefined) {
        payload.append(k, form[k]);
      }
    });

    // TODO: submit payload to backend via fetch/axios
    console.log(payload ,"Submitting...", form);
    alert("Form validated! (implement backend submission)");
  };

  // small UI helper for large Yes/No buttons
  const YesNo = ({ value, onChange }) => {
    return (
      <div className="flex gap-3 items-center">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`px-5 py-2 rounded-md text-lg font-semibold border transition ${
            value === true
              ? `bg-[${MAROON}] text-white border-[${MAROON}]`
              : "bg-white text-gray-700"
          }`}
          style={value === true ? { backgroundColor: MAROON, color: "#fff" } : {}}
        >
          Yes
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`px-5 py-2 rounded-md text-lg font-semibold border transition ${
            value === false
              ? `bg-[${MAROON}] text-white border-[${MAROON}]`
              : "bg-white text-gray-700"
          }`}
          style={value === false ? { backgroundColor: MAROON, color: "#fff" } : {}}
        >
          No
        </button>
      </div>
    );
  };

  // file input custom button renderer
 const FileInput = ({ name, label }) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">
        {label} <span style={{ color: MAROON }}>*</span>
      </label>

      <div className="flex items-center w-full">
        {/* Maroon button */}
        <label
          htmlFor={name}
          className="px-4 py-2 rounded-l-md font-medium cursor-pointer"
          style={{ backgroundColor: MAROON, color: "#fff" }}
        >
          Choose File
        </label>

        {/* Hidden input */}
        <input
          id={name}
          name={name}
          type="file"
          accept="image/*,application/pdf"
          onChange={handleChange}
          className="hidden"
        />

        {/* Gray filename area */}
        <div className="bg-gray-200 px-4 py-2 rounded-r-md text-sm text-gray-700 flex-1">
          {fileNames[name] ? fileNames[name] : "No file chosen"}
        </div>
      </div>

      {/* Error message */}
      {errors[name] && (
        <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
      )}

      {/* Note */}
      <p className="text-xs text-gray-500 mt-1">PNG or JPG (Max 5MB)</p>
    </div>
  );
};


  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto p-6 bg-white space-y-8"
    >
      {/* Header */}
      <div className="bg-[#7C1125] text-white text-center py-4 text-2xl font-bold uppercase rounded">
        HEALTH CARD APPLICATION FORM
      </div>
      <p className="text-center text-gray-700">
        (Please fill in BLOCK letters. All fields marked with{" "}
        <span style={{ color: MAROON }}>*</span> are mandatory.)
      </p>

      {/* 1. Personal Details */}
      <section>
        <h3 className="text-2xl font-bold">1. PERSONAL DETAILS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium">
              Full Name <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your Name"
            />
            {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Gender <span style={{ color: MAROON }}>*</span>
            </label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className={baseInputClass}
            >
              <option value="">Select Your Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Date of Birth <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="dob"
              type="date"
              value={form.dob}
              onChange={handleChange}
              className={baseInputClass}
            />
            {errors.dob && <p className="text-red-500 text-sm">{errors.dob}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Age <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="age"
              value={form.age}
              readOnly
              className={baseInputClass + " bg-gray-50"}
              placeholder="Auto-calculated from DOB"
            />
            {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Blood Group <span style={{ color: MAROON }}>*</span>
            </label>
            <select
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
              className={baseInputClass}
            >
              <option value="">Select Blood Group</option>
              {bloodGroups.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            {errors.bloodGroup && (
              <p className="text-red-500 text-sm">{errors.bloodGroup}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Marital Status <span style={{ color: MAROON }}>*</span>
            </label>
            <select
              name="maritalStatus"
              value={form.maritalStatus}
              onChange={handleChange}
              className={baseInputClass}
            >
              <option value="">Select Marital Status</option>
              {maritalStatusOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            {errors.maritalStatus && (
              <p className="text-red-500 text-sm">{errors.maritalStatus}</p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Contact Details */}
      <section>
        <h3 className="text-2xl font-bold">2. CONTACT DETAILS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium">
              Mobile Number <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your Mobile Number"
            />
            {errors.mobile && <p className="text-red-500 text-sm">{errors.mobile}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Alternate Contact Number <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="altMobile"
              value={form.altMobile}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your Alternate Number"
            />
            {errors.altMobile && <p className="text-red-500 text-sm">{errors.altMobile}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Email Address <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your Email Address"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              City <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your City"
            />
            {errors.city && <p className="text-red-500 text-sm">{errors.city}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              State <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your State"
            />
            {errors.state && <p className="text-red-500 text-sm">{errors.state}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              Pincode <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your Pincode"
            />
            {errors.pincode && <p className="text-red-500 text-sm">{errors.pincode}</p>}
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium">
            Current Address <span style={{ color: MAROON }}>*</span>
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            className={baseInputClass + " h-28"}
            placeholder="Enter Your Address"
          />
          {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
        </div>
      </section>

      {/* 3. Identification Details */}
      <section>
        <h3 className="text-2xl font-bold">3. IDENTIFICATION DETAILS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium">
              Select Your ID <span style={{ color: MAROON }}>*</span>
            </label>
            <select
              name="idType"
              value={form.idType}
              onChange={handleChange}
              className={baseInputClass}
            >
              <option value="">Select Your ID</option>
              {idTypes.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
            {errors.idType && <p className="text-red-500 text-sm">{errors.idType}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">
              ID Number <span style={{ color: MAROON }}>*</span>
            </label>
            <input
              name="idNumber"
              value={form.idNumber}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your ID Number"
            />
            {errors.idNumber && <p className="text-red-500 text-sm">{errors.idNumber}</p>}
          </div>

          <div>
            <FileInput name="idProof" label="Upload ID Proof" />
          </div>

          <div>
            <FileInput name="passportPhoto" label="Upload Passport Size Photo" />
          </div>
        </div>
      </section>

      {/* 4. Emergency Contact */}
      <section>
        <h3 className="text-2xl font-bold">4. EMERGENCY CONTACT</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium">Name <span style={{ color: MAROON }}>*</span></label>
            <input
              name="emergencyName"
              value={form.emergencyName}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Your Name"
            />
            {errors.emergencyName && <p className="text-red-500 text-sm">{errors.emergencyName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Relationship <span style={{ color: MAROON }}>*</span></label>
            <input
              name="emergencyRelation"
              value={form.emergencyRelation}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Relationship"
            />
            {errors.emergencyRelation && <p className="text-red-500 text-sm">{errors.emergencyRelation}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Mobile Number <span style={{ color: MAROON }}>*</span></label>
            <input
              name="emergencyMobile"
              value={form.emergencyMobile}
              onChange={handleChange}
              className={baseInputClass}
              placeholder="Enter Emergency Mobile Number"
            />
            {errors.emergencyMobile && <p className="text-red-500 text-sm">{errors.emergencyMobile}</p>}
          </div>
        </div>
      </section>

      {/* 5. Medical Details */}
      <section>
        <h3 className="text-2xl font-bold">5. MEDICAL DETAILS</h3>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <div className="text-lg">Do you have any existing medical conditions?</div>
            <YesNo
              value={form.hasMedicalCondition}
              onChange={(v) => setYesNo("hasMedicalCondition", v)}
            />
          </div>
          {errors.hasMedicalCondition && (
            <p className="text-red-500 text-sm">{errors.hasMedicalCondition}</p>
          )}

          {form.hasMedicalCondition === true && (
            <div className="mt-3">
              <input
                name="medicalCondition"
                value={form.medicalCondition}
                onChange={handleChange}
                className={baseInputClass}
                placeholder="Please specify your medical condition"
              />
              {errors.medicalCondition && <p className="text-red-500 text-sm">{errors.medicalCondition}</p>}
            </div>
          )}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <div className="text-lg">Are you currently on any medication?</div>
            <YesNo value={form.onMedication} onChange={(v) => setYesNo("onMedication", v)} />
          </div>

          {form.onMedication === true && (
            <div className="mt-3">
              <input
                name="medication"
                value={form.medication}
                onChange={handleChange}
                className={baseInputClass}
                placeholder="Please specify your medication"
              />
              {errors.medication && <p className="text-red-500 text-sm">{errors.medication}</p>}
            </div>
          )}
        </div>
      </section>

      {/* 6. Declaration */}
      <section>
        <h3 className="text-2xl font-bold">6. DECLARATION</h3>
        <p className="text-lg mt-2">
          I hereby declare that the information provided above is true and correct to the best of my knowledge.
          I understand that providing false information may result in rejection or cancellation of my health card.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 items-start">
          <div>
            <label className="block text-sm font-medium">Date</label>
            <input
              name="declarationDate"
              type="date"
              onChange={(e) => setForm((p) => ({ ...p, declarationDate: e.target.value }))}
              className={baseInputClass}
            />
          </div>

          <div>
            <FileInput name="signature" label="Applicant's Signature Photo" />
          </div>

          <div className="flex flex-col items-center">
            {/* Placeholder QR code */}
            <div className="border rounded-md p-4 inline-block">
              <div className="w-32 h-32 bg-gray-100 flex items-center justify-center text-xs text-gray-600">
                QR Code
              </div>
              <div className="text-center mt-3 font-semibold">Application Fees<br />Rs.400/-</div>
            </div>
          </div>

          <div>
            <FileInput name="paymentScreenshot" label="Attach Payment Screenshot" />
            {errors.paymentScreenshot && <p className="text-red-500 text-sm">{errors.paymentScreenshot}</p>}
            <div className="mt-3">
              <label className="block text-sm font-medium">
                UTR Transaction ID <span style={{ color: MAROON }}>*</span>
              </label>
              <input
                name="utrId"
                value={form.utrId}
                onChange={handleChange}
                className={baseInputClass}
                placeholder="Enter Your UTR Transaction ID"
              />
              {errors.utrId && <p className="text-red-500 text-sm">{errors.utrId}</p>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
            id="agree"
            className="w-4 h-4"
          />
          <label htmlFor="agree" className="text-sm">
            I agree to the <span className="text-[#2563EB] underline">terms and conditions</span> and{" "}
            <span className="text-[#2563EB] underline">Privacy Policy</span>
            {errors.agree && <span className="text-red-500 ml-2"> — {errors.agree}</span>}
          </label>
        </div>

        <div className="mt-6">
          <button
            type="submit"
            className="bg-[#7C1125] text-white px-6 py-3 rounded-md font-semibold shadow hover:bg-red-900"
          >
            Submit Now
          </button>
        </div>
      </section>
    </form>
  );
}
