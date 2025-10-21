
async function getProperties() {
  // In un ambiente reale, questo URL verrebbe da una variabile d'ambiente
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  
  try {
    const res = await fetch(`${API_URL}/api/properties`, { 
      cache: 'no-store' // Per ora, non mettiamo in cache per vedere sempre i dati più recenti
    });

    if (!res.ok) {
      throw new Error('Failed to fetch properties');
    }
    return res.json();
  } catch (error) {
    console.error('API Error:', error);
    return []; // Restituisci un array vuoto in caso di errore per non far crashare la pagina
  }
}

export default async function HomePage() {
  const properties = await getProperties();

  const propertyCardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    margin: '1rem',
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    width: '300px'
  };

  const gridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Investment Opportunities</h1>
      {properties.length > 0 ? (
        <div style={gridStyle}>
          {properties.map((prop) => (
            <div key={prop.id} style={propertyCardStyle}>
              <h2>{prop.title_en || prop.title_ar}</h2>
              <p>{prop.city}, {prop.governorate}</p>
              <p><strong>Funding Goal:</strong> EGP {prop.funding_goal.toLocaleString()}</p>
              <p><strong>Status:</strong> {prop.status}</p>
              <a href={`/properties/${prop.id}`}>View Details</a>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center' }}>No properties available for investment at the moment.</p>
      )}
    </div>
  );
}
