import { useState, useEffect } from 'react';
import {useParams, useNavigate} from 'react-router-dom'


import Popup from 'reactjs-popup'

const apiStatus = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    inProgress: 'IN_PROGRESS',
    failure: 'FAILURE'
}

const DoctorProfilePage = () => {
    const {id} = useParams()
    const navigate = useNavigate()

    const [responseData, setResponseData] = useState({})
    const [apiResponseStatus, setApiResponseStatus] = useState(apiStatus.initial)

    const apiResponse = async () => {
        setApiResponseStatus(apiStatus.inProgress)
        const url = `https://doctor-appointment-booking-tjzi.onrender.com/doctors/${id}`
        const response = await fetch(url)
            
        if(response.ok === true){
            const data = await response.json()
            console.log(data)
            const formattedData = {
                id: data.id,
                name: data.name,
                specialization: data.specialization,
                profileImage: data.profile_image,
                availability: data.availability,
                monday: data.monday,
                tuesday: data.tuesday,
                wednesday: data.wednesday,
                thursday: data.thursday,
                friday: data.friday,
                saturday: data.saturday,
                sunday: data.sunday
            }
            setResponseData(formattedData)
            setApiResponseStatus(apiStatus.success)
            console.log(data.saturday)
        }else{
            setApiResponseStatus(apiStatus.failure)
        }
    }

        
    useEffect(() => {
        apiResponse()
    }, [id])

    const checkAvailability = () => {
        let date = new Date()
        let day = date.getDay()
        
        switch(day){
            case 0:
                return 'sunday';
            case 1:
                return 'monday';
            case 2:
                return 'tuesday';
            case 3:
                return 'wednesday';
            case 4:
                return 'thursday';
            case 5:
                return 'friday';
            case 6:
                return 'saturday';
            default:
                return 'Invalid day';
        }

    }

    let today = checkAvailability()
    let isAvailable = responseData[today] !== '' ? true : false;
    let timings = isAvailable && responseData[today] 


    const onClickBookAppointment = () => {
        navigate('/doctors/booking/form/', {state: {
            doctorId: id,
        }})
    }

    return(
        <div>
            {apiResponseStatus === apiStatus.success && 
                <div className="profile-page-container">
                    <img src={responseData.profileImage} className="img-url" alt={responseData.name} />
                    <h1 className="doctor-name">{responseData.name}</h1>
                    <p className="doctor-specialization">{responseData.specialization}</p>
                    <p>{isAvailable ? `Available Today: ${timings}`: 'Doctor is on leave today'}</p>
                    <button type="button" onClick={onClickBookAppointment}>Book Appointment</button>                   
                </div>
            }
        </div>
    )


}

export default DoctorProfilePage