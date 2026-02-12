import styles from "./ContactForm.module.css";
import { contact } from "@/data/site";

export const ContactForm = () => {
  return (
    <form
      className={styles.form}
      action={`mailto:${contact.email}`}
      method="post"
      encType="text/plain"
    >
      {contact.formFields.map((field) => (
        <label key={field.name} className={styles.field}>
          <span>{field.label}</span>
          {field.type === "textarea" ? (
            <textarea name={field.name} rows={5} />
          ) : (
            <input type={field.type} name={field.name} />
          )}
        </label>
      ))}
      <button type="submit" className={styles.submit}>
        Send inquiry
      </button>
    </form>
  );
};
