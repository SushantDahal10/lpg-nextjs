'use client'
import { useEffect, useState } from 'react'
import styles from '../dealer.module.css'
import { api } from '../../../utils/api'

export default function DealerProfile() {
  const [dealer, setDealer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  })
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    const fetchDealer = async () => {
      try {
        const res = await api.get('/dealer/profile')
        setDealer(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchDealer()
  }, [])

  const handleChange = (e) => {
    setDealer({ ...dealer, [e.target.name]: e.target.value })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await api.put('/dealer/profile', dealer)
      alert('Profile updated successfully!')
      setEditing(false)
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className={styles.profileContainer}>
      <h1>My Profile</h1>

      <div className={styles.profileCard}>
        <div className={styles.profileLeft}>
          <img
            src='/assets/icons/profile-avatar.png'
            alt='Dealer Avatar'
            className={styles.profileAvatar}
          />
          <h3>{dealer.name}</h3>
          <p>{dealer.email}</p>
          <p>{dealer.phone}</p>
        </div>

        <div className={styles.profileRight}>
          <form onSubmit={handleUpdate}>
            <div className={styles.formGroup}>
              <label>Name</label>
              <input
                type='text'
                name='name'
                value={dealer.name}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Email</label>
              <input
                type='email'
                name='email'
                value={dealer.email}
                onChange={handleChange}
                disabled
              />
            </div>

            <div className={styles.formGroup}>
              <label>Phone</label>
              <input
                type='text'
                name='phone'
                value={dealer.phone}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Address</label>
              <textarea
                name='address'
                value={dealer.address}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            {editing && (
              <div className={styles.formGroup}>
                <label>Change Password</label>
                <input
                  type='password'
                  name='password'
                  placeholder='Enter new password'
                  value={dealer.password}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className={styles.profileActions}>
              {editing ? (
                <>
                  <button type='submit' className={styles.saveBtn}>
                    Save Changes
                  </button>
                  <button
                    type='button'
                    onClick={() => setEditing(false)}
                    className={styles.cancelBtn}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type='button'
                  onClick={() => setEditing(true)}
                  className={styles.editProfileBtn}
                >
                  Edit Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
