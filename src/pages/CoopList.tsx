import { useNavigate } from 'react-router-dom'

function CoopList() {
    const navigate = useNavigate()

    return (
        <div>
            <h1>
                Co-op List
            </h1>
            <button className="backbutton" onClick={() => navigate('/')}>
                ←
            </button>
        </div>
    )
}

export default CoopList