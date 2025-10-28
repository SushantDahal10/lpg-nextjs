'use client'
import { useEffect, useState } from 'react'
import styles from '../dealer.module.css'
import { api } from '../../../utils/api'

export default function DeliverBoysPage() {
  const [boys, setBoys] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    phone: '',
    status: 'Active'
  })

  // Fetch delivery boys
  useEffect(() => {
    const fetchBoys = async () => {
      try {
        const res = await api.get('/dealer/delivery-boys')
        setBoys(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchBoys()
  }, [])

  // Add or update delivery boy
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editMode) {
        await api.put(`/dealer/delivery-boys/${formData.id}`, formData)
      } else {
        await api.post('/dealer/delivery-boys', formData)
      }
      window.location.reload()
    } catch (err) {
      console.error(err)
    }
  }

  // Handle edit
  const handleEdit = (boy) => {
    setFormData(boy)
    setEditMode(true)
    setShowForm(true)
  }

  // Handle delete or deactivate
  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this delivery boy?')) {
      try {
        await api.delete(`/dealer/delivery-boys/${id}`)
        setBoys(boys.filter((b) => b.id !== id))
      } catch (err) {
        console.error(err)
      }
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className={styles.deliverBoysContainer}>
      <div className={styles.topSection}>
        <h1>Delivery Boys</h1>
        <button
          className={styles.addButton}
          onClick={() => {
            setFormData({ id: '', name: '', phone: '', status: 'Active' })
            setEditMode(false)
            setShowForm(true)
          }}
        >
          + Add Delivery Boy
        </button>
      </div>

      {/* Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {boys.length > 0 ? (
            boys.map((boy, index) => (
              <tr key={boy.id}>
                <td>{index + 1}</td>
                <td>{boy.name}</td>
                <td>{boy.phone}</td>
                <td>
                  <span
                    className={
                      boy.status === 'Active'
                        ? styles.statusActive
                        : styles.statusInactive
                    }
                  >
                    {boy.status}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => handleEdit(boy)}
                    className={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(boy.id)}
                    className={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan='5' style={{ textAlign: 'center' }}>
                No delivery boys found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal Form */}
      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2>{editMode ? 'Edit Delivery Boy' : 'Add Delivery Boy'}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type='text'
                placeholder='Full Name'
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type='text'
                placeholder='Phone Number'
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
              />
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
              <div className={styles.modalActions}>
                <button type='submit' className={styles.saveBtn}>
                  {editMode ? 'Update' : 'Save'}
                </button>
                <button
                  type='button'
                  onClick={() => setShowForm(false)}
                  className={styles.cancelBtn}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
