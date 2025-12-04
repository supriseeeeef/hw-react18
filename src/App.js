import { useState, useRef } from "react";
import { ContactsContext } from "./Context";
import ContactsList from "./ContactsList";

function App() {
  const [contacts, setContacts] = useState([
    { name: "Sergey", number: "776731213" },
    { name: "Dima", number: "123413" },
    { name: "Nastya", number: "312399213" },
  ]);

  const [findContact, setFindContact] = useState("");

  const nameRef = useRef();
  const numberRef = useRef();

  function handleSubmit(evt) {
    evt.preventDefault();

    const nameClient = nameRef.current.value;
    const numberClient = numberRef.current.value;

    setContacts([...contacts, { name: nameClient, number: numberClient }]);

    nameRef.current.value = "";
    numberRef.current.value = "";
  }

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(findContact.toLowerCase())
  );

  return (
    <ContactsContext.Provider value={{ filteredContacts, setFindContact }}>
      <h2 className="title">Phonebook</h2>

      <form onSubmit={handleSubmit} className="form">
        <label className="form-title">Name</label>
        <input type="text" className="form-input" ref={nameRef} />

        <label className="form-title">Number</label>
        <input className="form-input" type="tel" ref={numberRef} />

        <button className="form-send">Add contact</button>
      </form>

      <h2 className="title">Contacts</h2>
      <p className="title-find">Find contacts by name</p>

      <input
        type="text"
        className="title-input"
        onChange={(e) => setFindContact(e.target.value)}
      />

      <ContactsList />
    </ContactsContext.Provider>
  );
}

export default App;
