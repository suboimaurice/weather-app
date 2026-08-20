function Loading() {
  return (
    <div className="skeleton">
      <div className="skeleton-circle"></div>
      <div className="skeleton-temp"></div>
      <div className="skeleton-line" style={{ width: '60%', margin: '0 auto 1.5rem' }}></div>

      <div className="skeleton-details">
        <div className="skeleton-detail"></div>
        <div className="skeleton-detail"></div>
        <div className="skeleton-detail"></div>
      </div>
    </div>
  )
}

export default Loading