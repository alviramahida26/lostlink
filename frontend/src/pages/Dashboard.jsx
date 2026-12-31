import './Dashboard.css'
import Navbar from '../components/Navbar'
import Button from '../components/Button'

function Dashboard() {
  return (
    <div className="dashboard-page">

      <Navbar />

      <header className="dashboard-header">
        <div>
          <h1>Welcome to LostLink</h1>
          <p>Your personal lost and found dashboard</p>
        </div>

        <div className="dashboard-profile">
          My Account
        </div>
      </header>

      <section className="dashboard-stats">
        <div className="stat-card">
          <h3>Lost Items</h3>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <h3>Found Items</h3>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <h3>Active Claims</h3>
          <h2>0</h2>
        </div>
      </section>

      <section className="dashboard-actions">
        <h2>Quick Actions</h2>

        <div className="action-grid">

          <div className="action-card">
            <h3>Report Lost Item</h3>
            <p>Report something you have lost and help us find it.</p>
            <Button>Report Lost Item</Button>
          </div>

          <div className="action-card">
            <h3>Report Found Item</h3>
            <p>Report an item you have found to help its owner.</p>
            <Button>Report Found Item</Button>
          </div>

          <div className="action-card">
            <h3>Search Items</h3>
            <p>Browse reported lost and found belongings.</p>
          </div>

          <div className="action-card">
            <h3>My Reports</h3>
            <p>View and manage your submitted reports.</p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Dashboard