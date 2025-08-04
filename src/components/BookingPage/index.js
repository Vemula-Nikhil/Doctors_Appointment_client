
import { useState, useEffect } from 'react';
import {useLocation} from 'react-router-dom';

const BookingPage = () => {
  const location = useLocation();
  const doctorId = location.state?.doctorId;
  const [doctorData, setDoctorData] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [message, setMessage] = useState('');
  console.log(doctorId)

  const daysMap = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  useEffect(() => {
    const fetchDoctorData = async () => {
      const res = await fetch(`https://doctor-appointment-booking-tjzi.onrender.com/doctor/${doctorId}`);
      const data = await res.json();
      setDoctorData(data);
    };

    fetchDoctorData();
  }, [doctorId]);

  const isDateAvailable = (dateString) => {
    if (!doctorData) return false;
    console.log("hiii")
    const dayName = daysMap[new Date(dateString).getDay()];
    return doctorData[dayName] !== '';
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!isDateAvailable(dateTime)) {
      setMessage('Doctor is not available on selected date');
    }

    const appointmentData = {
      doctorId,
      patientName,
      email,
      dateTime,
    };

    try {
      const response = await fetch('https://doctor-appointment-booking-tjzi.onrender.com/doctors/booking/form/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      });

      if (response.ok) {
        const result = await response.text();
        setMessage(result);
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || 'Something went wrong');
      }
    } catch (error) {
      setMessage('Failed to connect to the server');
    }
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <h2>Book Appointment</h2>

      <div>
        <label>Patient Name</label>
        <input
          type="text"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Date and Time</label>
        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          required
        />
      </div>

      <button type="submit">Book Appointment</button>

      {message && <p>{message}</p>}
    </form>
  );
};

export default BookingPage

