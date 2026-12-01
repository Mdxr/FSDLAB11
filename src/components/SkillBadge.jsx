// Styled ONLY with inline styles: the colour comes from a prop (default forest emerald).
function SkillBadge({ text, color = '#065f46' }) {
  const badgeStyle = {
    display: 'inline-block',
    padding: '2px 10px',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#ffffff',
    backgroundColor: color, // dynamic value from props
  };

  return <span style={badgeStyle}>{text}</span>;
}

export default SkillBadge;
