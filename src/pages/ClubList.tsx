import { useNavigate } from 'react-router-dom'

function ClubList() {
    const navigate = useNavigate()

    return (
        <div>
            <h1>
                Club List
            </h1>
            <button className="backbutton" onClick={() => navigate('/')}>
                ←
            </button>
        </div>
    )
}

export default ClubList