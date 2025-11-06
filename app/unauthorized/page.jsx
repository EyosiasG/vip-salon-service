export default function Unauthorized() {
  return (
    <div className="unauthorized-container">
      <div className="unauthorized-content">
        <h1>🚫 Access Denied</h1>
        <p>Unauthorized access. Your role does not permit this action.</p>
        <p className="sub-text">This system is only accessible from authorized networks:</p>
        <ul className="network-list">
          <li>Ethiopian Embassies</li>
          <li>MFA Headquarters</li>
          <li>Selected Ministries</li>
          <li>International Institutions Approved by MFA</li>
        </ul>
        <p className="sub-text">Eligible Requesters:</p>
        <ul className="network-list">
          <li>Prime Minister</li>
          <li>Former Prime Ministers</li>
          <li>First Ladies</li>
          <li>Ministers</li>
          <li>Ambassadors</li>
          <li>Country Directors</li>
        </ul>
        <a href="/" className="back-link">Return Home</a>
      </div>
    </div>
  );
}