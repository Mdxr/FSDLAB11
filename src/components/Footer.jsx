// Inline style object defined outside the component
const footerStyle = {
  textAlign: 'center',
  padding: '16px',
  color: '#a3a8a4',
  fontSize: '0.85rem',
};

// Computed once, outside the component (a component should stay pure while rendering)
const year = new Date().getFullYear();

function Footer() {
  return (
    <footer style={footerStyle}>
      &copy; {year} Developer Profiles | CS-301L Lab 11
    </footer>
  );
}

export default Footer;
