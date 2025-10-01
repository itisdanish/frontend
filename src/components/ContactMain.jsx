// App.jsx
import React, { useEffect, useState } from 'react';
import ContactCard from './ContactCard';

const contacts = [
  {
    img: 'https://i.pravatar.cc/100?img=15',
    name: 'Alice',
    contactNo: '+91 9876543210',
  },
  {
    img: 'https://i.pravatar.cc/100?img=25',
    name: 'Bob',
    contactNo: '+91 9123456789',
  },
];

function ContactMain() {
  const [contData, setContData] = useState(null);

  useEffect(() => {
    fetchContact();
  }, []);

  const fetchContact = async () => {
    const data = await fetch('http://localhost:5000/api/contact/');
    const json = await data.json();
    setContData(json);
  };
  if (contData === null) return <h4>Loading....</h4>;
  return (
    <section id='Contact-main'>
      {contData.map((c, index) => (
        <ContactCard
          key={index}
          img={c.photo}
          name={c.name}
          contactNo={c.contact}
          onCall={() => alert(`Calling ${c.name}...`)}
          onMenu={() => alert(`Menu for ${c.name}`)}
        />
      ))}
    </section>
  );
}

export default ContactMain;
