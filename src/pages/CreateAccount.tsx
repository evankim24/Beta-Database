import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { supabase } from '../supabaseClient'

function CreateAccount() {
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [major, setMajor] = useState('')
    const [hometown, setHometown] = useState('')
    const [number, setNumber] = useState('')
    const [clubs, setClubs] = useState([{ name: '', role: '', referral: '' }])
    const [coops, setCoops] = useState([{ name: '', role: '', referral: '' }])
    const [futureField, setFutureField] = useState('')
    const [resume, setResume] = useState('')

    return (
        <div>
            <button className="backbutton" onClick={() => navigate('/')}>
                ← Back to Home
            </button>

            <h1>
                Create Account Page
            </h1>

            <div className="form-container">
                <div className="input-wrapper">
                    <span className="required-asterisk">*</span>
                    <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                    <span className="input-example">e.g. Evan Kim</span>
                </div>
                <div className="input-wrapper">
                    <span className="required-asterisk">*</span>
                    <input type="text" placeholder="Major" value={major} onChange={(e) => setMajor(e.target.value)} />
                    <span className="input-example">e.g. Computer Science and Finance</span>
                </div>
                <div className="input-wrapper">
                    <span className="required-asterisk">*</span>
                    <input type="text" placeholder="Hometown" value={hometown} onChange={(e) => setHometown(e.target.value)} />
                    <span className="input-example">e.g. Lansdale, PA</span>
                </div>
                <div className="input-wrapper">
                    <span className="required-asterisk">*</span>
                    <input type="text" placeholder="Phone number" value={number} onChange={(e) => setNumber(e.target.value)} />
                    <span className="input-example">e.g. 2676388067</span>
                </div>
                <h3>Clubs</h3>
                {clubs.map((club, index) => (
                    <div key={index} className="entry-group">
                        {clubs.length > 1 && (
                            <button className="remove-button" onClick={() => setClubs(clubs.filter((_, i) => i !== index))}>
                                Remove
                            </button>
                        )}
                        <div className="input-wrapper">
                            <input type="text" placeholder="Club name" value={club.name} onChange={(e) => {
                                const updated = [...clubs]
                                updated[index] = { ...club, name: e.target.value }
                                setClubs(updated)
                            }} />
                            <span className="input-example">e.g. PEVC</span>
                        </div>
                        <div className="input-wrapper">
                            <input type="text" placeholder="Role" value={club.role} onChange={(e) => {
                                const updated = [...clubs]
                                updated[index] = { ...club, role: e.target.value }
                                setClubs(updated)
                            }} />
                            <span className="input-example">e.g. President</span>
                        </div>
                        <div className="input-wrapper">
                            <input type="text" placeholder="Referral" value={club.referral} onChange={(e) => {
                                const updated = [...clubs]
                                updated[index] = { ...club, referral: e.target.value }
                                setClubs(updated)
                            }} />
                            <span className="input-example">Yes or No</span>
                        </div>
                    </div>
                ))}
                <button className="add-button" onClick={() => setClubs([...clubs, { name: '', role: '', referral: '' }])}>
                    + Add Club
                </button>

                <h3>Co-ops / Internships</h3>
                {coops.map((coop, index) => (
                    <div key={index} className="entry-group">
                        {coops.length > 1 && (
                            <button className="remove-button" onClick={() => setCoops(coops.filter((_, i) => i !== index))}>
                                Remove
                            </button>
                        )}
                        <div className="input-wrapper">
                            <input type="text" placeholder="Company" value={coop.name} onChange={(e) => {
                                const updated = [...coops]
                                updated[index] = { ...coop, name: e.target.value }
                                setCoops(updated)
                            }} />
                            <span className="input-example">e.g. Swapt</span>
                        </div>
                        <div className="input-wrapper">
                            <input type="text" placeholder="Role" value={coop.role} onChange={(e) => {
                                const updated = [...coops]
                                updated[index] = { ...coop, role: e.target.value }
                                setCoops(updated)
                            }} />
                            <span className="input-example">e.g. Software Engineer</span>
                        </div>
                        <div className="input-wrapper">
                            <input type="text" placeholder="Referral" value={coop.referral} onChange={(e) => {
                                const updated = [...coops]
                                updated[index] = { ...coop, referral: e.target.value }
                                setCoops(updated)
                            }} />
                            <span className="input-example">Yes or No</span>
                        </div>
                    </div>
                ))}
                <button className="add-button" onClick={() => setCoops([...coops, { name: '', role: '', referral: '' }])}>
                    + Add Co-op
                </button>
                <div className="input-wrapper">
                    <span className="required-asterisk">*</span>
                    <input type="text" placeholder="Future field of interest" value={futureField} onChange={(e) => setFutureField(e.target.value)} />
                    <span className="input-example">e.g. ML Engineer</span>
                </div>
                <div className="input-wrapper">
                    <span className="required-asterisk">*</span>
                    <input type="text" placeholder="Resume link" value={resume} onChange={(e) => setResume(e.target.value)} />
                    <span className="input-example">e.g. drive.google.com/...</span>
                </div>

                <button className="submit-button" onClick={async () => {
                    const { data, error } = await supabase
                        .from('Contacts')
                        .insert({
                            full_name: name,
                            major: major,
                            hometown: hometown,
                            phone_number: number,
                            future_field: futureField,
                            resume_link: resume
                        })
                        .select('id')
                        .single()

                    if (error) {
                        alert('Error creating contact: ' + error.message)
                        return
                    }

                    await supabase.from('Clubs').insert(
                        clubs.map(club => ({
                            contact_id: data.id,
                            club_name: club.name,
                            role: club.role,
                            referral: club.referral
                        }))
                    )

                    await supabase.from('Coops').insert(
                        coops.map(coop => ({
                            contact_id: data.id,
                            company: coop.name,
                            role: coop.role,
                            referral: coop.referral
                        }))
                    )

                    alert('Contact submitted!')
                    navigate('/')


                }}>
                    Submit Contact
                </button>
            </div>
        </div>
    )
}

export default CreateAccount