import { useState } from "react";
import { validateInput } from "../../utils/validateInput";

export function PhoneFields() {
  const [phones, setPhones] = useState([
    {
      id: crypto.randomUUID(),
      value: "",
    },
  ]);

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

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

    setErrors((prev) => {
      const { [id]: removed, ...rest } = prev;
      return rest;
    });

    setTouched((prev) => {
      const { [id]: removed, ...rest } = prev;
      return rest;
    });
  };

  const handleChangePhone = function (e) {
    const { id, value } = e.target;
    updatePhone(id, value);

    if (touched[id]) {
      const errorMessage = validateInput(value);

      setErrors((prev) => ({
        ...prev,
        [id]: errorMessage,
      }));
    }
  };

  const handleBlur = function (id, value) {
    setTouched((prev) => ({
      ...prev,
      [id]: true,
    }));

    const errorMessage = validateInput(value);

    setErrors((prev) => ({
      ...prev,
      [id]: errorMessage,
    }));
  };

  return (
    <div className="phone-fields">
      <h3>Telefonski brojevi</h3>
      {phones.map((phone) => (
        <div key={phone.id}>
          <input
            type="tel"
            id={phone.id}
            name="phone"
            value={phone.value}
            placeholder="Unesi telefonski broj"
            onChange={handleChangePhone}
            onBlur={() => handleBlur(phone.id, phone.value)}
          />

          <button
            type="button"
            disabled={phones.length === 1}
            onClick={() => removePhone(phone.id)}
          >
            X
          </button>
          <p>{touched[phone.id] && errors[phone.id]}</p>
        </div>
      ))}

      <button
        type="button"
        onClick={() => addPhone({ id: crypto.randomUUID(), value: "" })}
      >
        ADD
      </button>
      <p>{phones.map((p) => p.value)}</p>
    </div>
  );
}
