import React from 'react';
import './EventPlanner.css';



function App() {
  return (
<div className="event-planner-container">

  <header>
    <h1>Welcome to Event Planner</h1>
  </header>


  <section className="description">
   
    <p>
      Plan and organize your events effortlessly with Event Planner.From birthdays to corporate meetings,
      we've got you covered.
    </p>
    <button className='get-started-button'>Get Started</button>
  </section>

 
  <section className="events_categories">
    <ul>
      <h2>Social Events</h2>
      <li>Birthday Parties</li>
      <li>Anniversay Celebrations</li>
      <li>Wedding Receptions</li>
      <li>Baby Showers</li>
      <li>Graduation Parties</li>
      <li>Family Reunions</li>
    </ul>

    <ul>
     <h2>Entertainment Events</h2>
      <li>Concerts</li>
      <li>Music</li>
      <li>Films</li>
      <li>Comedy Show</li>
      <li>Art Exhibitions</li>
      <li>Cultural Events</li>
    </ul>

    <ul>
     <h2>Community Events</h2>
      <li>Fundraising Events</li>
      <li>Charity Galas</li>
      <li>Volunteer Drives</li>
      <li>Neighborhood Block Parties</li>
      <li>Community Festivals</li>
      <li>Cultural Celebrations</li>
    </ul>
   
  </section>

  
  <section className="features">
    
    <h2>Features</h2>

    <ul>
    <li>Easy Event creation and management</li>
    <li>customizable event templates</li>
    <li>Guest list management</li>
    <li>Real-Time Collaboration</li>
    <li>Reminders and Notifications</li>
    </ul>
 
  </section>


  <section className="testimonials">
    <h2>Testimonials</h2>

    <div className='Testimonial'></div>

    <p>"Event Planner made organizing my wedding a breeze.Highly Recommend!"</p>
    <p className='author'>E-mily Johnson</p>

    <div className='Testimonial'></div>

    
  </section>

 
  <section className="contact">
    <h2>Contact Us</h2>

    <form>
      <input type='text'placeholder='Name'></input>
      <input type='email'placeholder='email'></input>
      <textarea placeholder='message'></textarea>
      <button className='Submit Button'>Send</button>
    </form>
   
  </section>
</div>

  )
    
}

export default App
