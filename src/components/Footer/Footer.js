export default function Footer() {
  return (
    <footer style={footerStyle}>
      <p>© {new Date().getFullYear()} LPG Delivery System | All Rights Reserved</p>
    </footer>
  )
}

const footerStyle = {
  backgroundColor: '#f2f2f2',
  textAlign: 'center',
  padding: '10px 0',
  fontSize: '14px',
  color: '#333',
}
