import { useContext } from "react";
import { ContactsContext } from "./Context";

export default function ContactsList() {
  const { filteredContacts } = useContext(ContactsContext);

  return (
    <ul className="contacts">
      {filteredContacts.map((contact, index) => (
        <li key={index} className="contacts-item">
          {contact.name}: {contact.number}
        </li>
      ))}
    </ul>
  );
}
