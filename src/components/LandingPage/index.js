import {useState, useEffect} from 'react'
import { IoSearch } from "react-icons/io5";

import DoctorsCart from '../DoctorsCart'
import './index.css'

const apiStatus = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    in_progress: 'INPROGRESS',
    failed: 'FAILED'
}


const LandingPage = () => {
    const [doctorsList, setDoctorsList] = useState()
    const [apiResponse, setApiResponse] = useState(apiStatus.initial)
    const [searchText, setSearch] = useState('');


    const apiIntigration = async () => {
        setApiResponse(apiStatus.in_progress)
        const url = `https://doctor-appointment-booking-tjzi.onrender.com/?search_q=${searchText}`;
        const response = await fetch(url);
        if(response.ok === true){
            const data = await response.json();
            const formattedData = data.map(eachData => ({
                id: eachData.id,
                name: eachData.name,
                specialization: eachData.specialization,
                profileImage: eachData.profile_image,
                availability: eachData.availability,
                monday: eachData.monday,
                tuesday: eachData.tuesday,
                wednesday: eachData.wednesday,
                thursday: eachData.thursday,
                friday: eachData.friday,
                saturday: eachData.saturday,
                sunday: eachData.sunday
            }))
            setDoctorsList(formattedData)
            setApiResponse(apiStatus.success)
        }else{
            setApiResponse(apiStatus.failed)
        }
    }

    useEffect(() => {
        apiIntigration()
    }, [])

    const onChangeInput = event => {
        setSearch(event.target.value)
    }

    const onClickSearchButton = () => {
        apiIntigration()
        setSearch('')
    }

    return(
        <div className="landing-page-container">
            <h1 className="doctors-list-heading">Doctors</h1>
            <div className="search-container">
                <input type="search" value={searchText} className='search-input' placeholder='Search Doctors' onChange={onChangeInput} />
                <button type="button" className="search-button" onClick={onClickSearchButton}>
                    <IoSearch className="search-icon" />
                </button>
            </div>
            {apiResponse === apiStatus.success && 
                <ul className="doctors-ul-container">
                {doctorsList.map(eachDoctor => 
                    <DoctorsCart doctorDetails={eachDoctor} key={eachDoctor.id} />
                )}
            </ul>
            }
        </div>
    )
}

export default LandingPage