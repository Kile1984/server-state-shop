import { validateInput } from "../../utils/validateInput";

export function PhoneFields({
  setFormData,
  phones,
  touched,
  setTouched,
  errors,
  setErrors,
}) {
  const addPhone = function (phone) {
    setFormData((prev) => ({ ...prev, phones: [...prev.phones, phone] }));
  };

  const updatePhone = function (id, value) {
    setFormData((prev) => {
      return {
        ...prev,
        phones: prev.phones.map((phone) =>
          phone.id === id ? { ...phone, value } : phone,
        ),
      };
    });
  };

  const removePhone = function (id) {
    setFormData((prev) => ({
      ...prev,
      phones: prev.phones.filter((p) => p.id !== id),
    }));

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
      {phones.map((phone, i) => (
        <div key={phone.id}>
          <span>{i + 1}</span>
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
