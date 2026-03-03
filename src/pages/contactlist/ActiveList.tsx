import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from '../../supabaseClient'

function ActiveList() {
    const navigate = useNavigate()
    const [contacts, setContacts] = useState<any[]>(([]))

    useEffect(() => {
        async function fetchContacts() {
            const { data, error } = await supabase
                .from('Contacts')
                .select('*')

            if (error) {
                console.error(error)
            } else {
                setContacts(data)
            }
        }

        fetchContacts()
    }, [])

    return (
        <div>
            <h1>
                Active List
            </h1>
            <button className="backbutton" onClick={() => navigate('/contact-sheet')}>
                ←
            </button>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Pledge Class</th>
                        <th>Expected Graduation Semester</th>
                        <th>Major</th>
                        <th>Phone Number</th>
                        <th>Hometown</th>
                        <th>Resume</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((contact) => (
                        <tr key={contact.id}>
                            <td>{contact.full_name}</td>
                            <td>{contact.pledge_class}</td>
                            <td>{contact.expected_graduation}</td>
                            <td>{contact.major}</td>
                            <td>{contact.phone_number}</td>
                            <td>{contact.hometown}</td>
                            <td>{contact.resume_link}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ActiveList