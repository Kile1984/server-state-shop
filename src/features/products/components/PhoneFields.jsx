import { useState } from "react";

export function PhoneFields() {
  const [phones, setPhones] = useState([
    {
      id: crypto.randomUUID(),
      value: "",
    },
  ]);

  const updatePhone = function (id, value) {
    setPhones((prev) =>
      prev.map((phone) => (phone.id === id ? { ...phone, value } : phone)),
    );
  };

  const addPhone = function (phone) {
    setPhones((prev) => [...prev, phone]);
  };

  const removePhone = function (id) {
    setPhones((prev) => prev.filter((phone) => phone.id !== id));
  };

  const handleChangePhone = function (e) {
    const { id, value } = e.target;
    updatePhone(id, value);
  };

  return (
    <div className="phone-fields">
      {phones.map((phone) => (
        <div key={phone.id}>
          <input
            type="tel"
            id={phone.id}
            name="phone"
            value={phone.value}
            onChange={handleChangePhone}
          />

          <button type="button" onClick={() => removePhone(phone.id)}>
            X
          </button>
        </div>
      ))}

      {/* Ovde smo stali – još nismo dodali ADD dugme */}
    </div>
  );
}
