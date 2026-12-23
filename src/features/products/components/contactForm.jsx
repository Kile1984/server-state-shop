import { useState } from "react";
import { validateForm } from "../../utils/validation";
import { FormErrors } from "./FormErrors";
import { PhoneFields } from "./PhoneFields";

export function ContactForm() {
  // STATE
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phones: [
      {
        id: crypto.randomUUID(),
        value: "",
      },
    ],
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    subject: false,
    message: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // HANDLERS
  const handleChange = function (e) {
    setIsSubmitted(false);

    const { name, value } = e.target;

    const updatedFormData = {
      ...formData,
      [name]: value,
    };

    setFormData(updatedFormData);

    if (touched[name]) {
      const validationErrors = validateForm(updatedFormData);
      setErrors(validationErrors);
    }
  };

  const handleSubmit = async function (e) {
    e.preventDefault();

    try {
      const validationErrors = validateForm(formData);

      setErrors(validationErrors);

      const hasErrors = Object.values(validationErrors).some(
        (error) => error !== "",
      );

      console.log(hasErrors);

      if (hasErrors) return;

      setIsSubmitting(true);

      await new Promise((resolve) => {
        setTimeout(resolve, 1500);
      });

      setIsSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        phones: [],
      });

      setErrors({});

      setTouched({
        name: false,
        email: false,
        subject: false,
        message: false,
      });
    } catch (err) {
      console.log("Error" + err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBlur = function (e) {
    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    const validationErrors = validateForm(formData);

    setErrors(validationErrors);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.name && errors.name && <FormErrors error={errors.name} />}
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.email && errors.email && <FormErrors error={errors.email} />}
        </div>

        <div>
          <label htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.subject && errors.subject && (
            <FormErrors error={errors.subject} />
          )}
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Enter your message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.message && errors.message && (
            <FormErrors error={errors.message} />
          )}
        </div>

        <PhoneFields
          setFormData={setFormData}
          phones={formData.phones}
          touched={touched}
          setTouched={setTouched}
          errors={errors}
          setErrors={setErrors}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send message"}
        </button>

        <p>{isSubmitted ? "Uspesno slanje forme" : ""}</p>
      </form>
    </>
  );
}
