import '../styles/footer.css';

export default function Footer() {
  return (
    <footer id="homePage-footer">
      <p id="homePage-footer-p">Designed for designers and home lovers</p>
      <div id="homePage-footer-box">
        <div className="homePage-footer-box-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
          >
            <rect x="1" y="1" width="14" height="14" rx="1" ry="1" />
            <line x1="1" y1="8" x2="15" y2="8" />
            <line x1="8" y1="8" x2="8" y2="15" />
          </svg>
          <div>
            <p className="homePage-footer-box-item-pb">Build moodboards</p>
            <p className="homePage-footer-box-item-p">Arrange items freely</p>
          </div>
        </div>
        <div className="homePage-footer-box-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g transform="rotate(135 12 8)">
              <path d="M22 2H8L2 8l6 6h14z" />
              <circle cx="8" cy="8" r="1" />
            </g>
          </svg>
          <div>
            <p className="homePage-footer-box-item-pb">Track you budget</p>
            <p className="homePage-footer-box-item-p">
              See the the total cost instantly
            </p>
          </div>
        </div>
        <div className="homePage-footer-box-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 7v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7" />
            <path d="M8 10V1" />
            <path d="M5 4l3-3 3 3" />
          </svg>
          <div>
            <p className="homePage-footer-box-item-pb">Share and export</p>
            <p className="homePage-footer-box-item-p">
              Present your ideas beautifully
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
