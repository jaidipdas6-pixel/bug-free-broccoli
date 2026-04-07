import './Locations.css';

function Locations() {
  const locations = [
    {
      name: 'Karannagar',
      address: '123 Main Street, Karannagar',
      phone: '+91-9876543210',
      hours: '9:00 AM - 9:00 PM',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Pirbag',
      address: '456 Central Road, Pirbag',
      phone: '+91-9876543211',
      hours: '8:00 AM - 10:00 PM',
      image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Regal Chawk',
      address: '789 Market Square, Regal Chawk',
      phone: '+91-9876543212',
      hours: '10:00 AM - 8:00 PM',
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Factory',
      address: '321 Industrial Area, Factory Complex',
      phone: '+91-9876543213',
      hours: '24/7 Production',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="locations">
      <h1>Our Locations</h1>
      <div className="locations-grid">
        {locations.map((location, index) => (
          <div key={index} className="location-card">
            <img src={location.image} alt={`${location.name} location`} className="location-image" />
            <h3>{location.name}</h3>
            <p><strong>Address:</strong> {location.address}</p>
            <p><strong>Phone:</strong> {location.phone}</p>
            <p><strong>Hours:</strong> {location.hours}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Locations;