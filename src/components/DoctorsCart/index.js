import {Link} from 'react-router-dom'
import './index.css'

// id: eachData.id,
//                 name: eachData.name,
//                 specialization: eachData.specialization,
//                 profileImage: eachData.profile_image,
//                 availability: eachData.availability,
//                 monday: eachData.monday,
//                 tuesday: eachData.tuesday,
//                 wednesday: eachData.wednesday,
//                 thursday: eachData.thursday,
//                 friday: eachData.friday,
//                 saturday: eachData.saturday,
//                 sunday: eachData.sunday

const DoctorsCart = (props) => {
    const {doctorDetails} = props
    const {id, name, specialization, profileImage, monday, tuesday, wednesday, thursday, friday, saturday, sunday} = doctorDetails

    return(
        <li className="doctors-list">
            <Link to={`doctor/${id}`} className='resposive-list'>
                <img src={profileImage} className='doctors-image' alt={name} />
                <h1 className="name">{name}</h1>
                <p className="specialization">{specialization}</p>
            </Link>
        </li>
    )
}

export default DoctorsCart