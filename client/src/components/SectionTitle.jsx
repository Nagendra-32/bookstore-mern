function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-5">
      <h2 className="fw-bold">{title}</h2>

      <p className="text-muted">
        {subtitle}
      </p>

      <hr
        style={{
          width: "120px",
          margin: "auto",
          border: "3px solid #0d6efd",
          opacity: 1,
        }}
      />
    </div>
  );
}

export default SectionTitle;