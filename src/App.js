// App.jsx
import React from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import SectionHeader from './components/SectionHeader';
import InteractionCard from './components/InteractionCard';
import ContactCard from './components/ContactCard';
import './App.css';
import Login from './components/Login';
import Signup from './components/signup';
import ContactMain from './components/ContactMain';

const interactions = [
  {
    img: 'https://i.pravatar.cc/100?img=30',
    title: 'Call Elle',
    subtitle: 'Today',
    time: '11:21 AM',
  },
  {
    img: 'https://i.pravatar.cc/100?img=40',
    title: 'Call Mom',
    subtitle: 'Today',
    time: '02:23 PM',
  },
  {
    img: 'https://i.pravatar.cc/100?img=50',
    title: 'Meeting with Ethan',
    subtitle: 'Today',
    time: '04:23 PM',
  },
];

function App() {
  return (
    <div className='app-container'>
      {/* <Login/> */}
      {/* <Signup/> */}
      <Header name='Jessica' status='How are you doing?' />
      <SearchBar placeholder='Search contacts or reminders...' />
      <SectionHeader title='Your Upcoming interactions' linkText='See all' />
      <h3>Contacts</h3>
      <ContactMain />

      {/* {interactions.map((item, index) => (
        <InteractionCard
          key={index}
          img={item.img}
          title={item.title}
          subtitle={item.subtitle}
          time={item.time}
        />
      ))} */}
    </div>
  );
}

export default App;
