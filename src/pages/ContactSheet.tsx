import { useNavigate } from 'react-router-dom'

function ContactSheet() {
    const navigate = useNavigate()

    return (
        <div>
            <h1>
                Contact Sheet
            </h1>
            <button className="backbutton" onClick={() => navigate('/')}>
                ←
            </button>
            <button onClick={() => navigate('/active-list')}>
                Active-Brothers
            </button>
        </div>
    )
}

export default ContactSheet