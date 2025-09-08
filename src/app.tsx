import React, { useState, useEffect } from 'react';
import { persistence } from './utils/persistence';
import './App.css';

function App() {
  const [deploymentInfo, setDeploymentInfo] = useState({
    lastSaved: '',
    currentUrl: window.location.href,
    projectName: 'My React App'
  });

  useEffect(() => {
    loadDeploymentInfo();
  }, []);

  const loadDeploymentInfo = async () => {
    try {
      const saved = await persistence.getItem('deploymentInfo');
      if (saved) {
        setDeploymentInfo(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading deployment info:', error);
    }
  };

  const saveProject = async () => {
    const info = {
      ...deploymentInfo,
      lastSaved: new Date().toISOString(),
      currentUrl: window.location.href
    };
    
    try {
      await persistence.setItem('deploymentInfo', JSON.stringify(info));
      setDeploymentInfo(info);
      alert('Project saved successfully!');
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Error saving project');
    }
  };

  const downloadProject = () => {
    const projectData = {
      ...deploymentInfo,
      timestamp: new Date().toISOString(),
      note: 'This is your React project data. For full deployment, see DEPLOYMENT_GUIDE.md'
    };
    
    const blob = new Blob([JSON.stringify(projectData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'react-project-info.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const hostingOptions = [
    {
      name: 'Firebase Hosting',
      provider: 'Google',
      price: 'Free',
      features: ['10GB storage', 'Custom domains', 'HTTPS', 'Global CDN'],
      recommended: true,
      steps: [
        'npm install -g firebase-tools',
        'npm run build',
        'firebase login',
        'firebase init hosting',
        'firebase deploy'
      ]
    },
    {
      name: 'Netlify',
      provider: 'Netlify',
      price: 'Free',
      features: ['100GB bandwidth', 'Drag & drop deploy', 'Auto builds', 'HTTPS'],
      recommended: true,
      steps: [
        'Build your app',
        'Go to netlify.com',
        'Drag & drop build folder',
        'Get instant URL'
      ]
    },
    {
      name: 'Vercel',
      provider: 'Vercel',
      price: 'Free',
      features: ['GitHub integration', 'Serverless functions', 'Custom domains'],
      recommended: false,
      steps: [
        'Connect GitHub repo',
        'Auto-deploy on push',
        'Custom domain setup'
      ]
    },
    {
      name: 'GitHub Pages',
      provider: 'GitHub',
      price: 'Free',
      features: ['GitHub integration', 'Custom domains', 'Version control'],
      recommended: false,
      steps: [
        'Push to GitHub',
        'Enable Pages in settings',
        'Deploy from branch'
      ]
    }
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 Deploy Your React App</h1>
        <p>Free hosting options for your amazing project</p>
      </header>

      <main className="main-content">
        <section className="project-info">
          <h2>📁 Project Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Project Name:</label>
              <input
                type="text"
                value={deploymentInfo.projectName}
                onChange={(e) => setDeploymentInfo({...deploymentInfo, projectName: e.target.value})}
              />
            </div>
            <div className="info-item">
              <label>Current URL:</label>
              <span>{deploymentInfo.currentUrl}</span>
            </div>
            <div className="info-item">
              <label>Last Saved:</label>
              <span>{deploymentInfo.lastSaved ? new Date(deploymentInfo.lastSaved).toLocaleString() : 'Never'}</span>
            </div>
          </div>
          
          <div className="action-buttons">
            <button onClick={saveProject} className="btn btn-primary">
              💾 Save Project
            </button>
            <button onClick={downloadProject} className="btn btn-secondary">
              📥 Download Info
            </button>
          </div>
        </section>

        <section className="hosting-options">
          <h2>🌐 Free Hosting Options</h2>
          <div className="hosting-grid">
            {hostingOptions.map((option, index) => (
              <div key={index} className={`hosting-card ${option.recommended ? 'recommended' : ''}`}>
                {option.recommended && <div className="recommended-badge">Recommended</div>}
                
                <h3>{option.name}</h3>
                <div className="provider">by {option.provider}</div>
                <div className="price">{option.price}</div>
                
                <div className="features">
                  <h4>Features:</h4>
                  <ul>
                    {option.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="steps">
                  <h4>Quick Setup:</h4>
                  <ol>
                    {option.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
                
                {option.name === 'Firebase Hosting' && (
                  <div className="google-note">
                    ✨ This is Google's modern hosting solution - perfect for React apps!
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="deployment-tips">
          <h2>💡 Deployment Tips</h2>
          <div className="tips-grid">
            <div className="tip">
              <h3>🔥 Firebase (Google)</h3>
              <p>Best for React apps. Google's reliable infrastructure with generous free tier.</p>
            </div>
            <div className="tip">
              <h3>⚡ Netlify</h3>
              <p>Easiest deployment - just drag and drop your build folder!</p>
            </div>
            <div className="tip">
              <h3>📱 Mobile-Ready</h3>
              <p>All these platforms serve your app with HTTPS and mobile optimization.</p>
            </div>
            <div className="tip">
              <h3>🔄 Auto-Updates</h3>
              <p>Connect to GitHub for automatic deployments when you update your code.</p>
            </div>
          </div>
        </section>

        <section className="next-steps">
          <h2>🎯 Next Steps</h2>
          <div className="steps-list">
            <div className="step">
              <span className="step-number">1</span>
              <div>
                <h3>Build Your App</h3>
                <p>Run <code>npm run build</code> to create production files</p>
              </div>
            </div>
            <div className="step">
              <span className="step-number">2</span>
              <div>
                <h3>Choose a Platform</h3>
                <p>Firebase or Netlify are recommended for beginners</p>
              </div>
            </div>
            <div className="step">
              <span className="step-number">3</span>
              <div>
                <h3>Deploy</h3>
                <p>Follow the platform-specific steps above</p>
              </div>
            </div>
            <div className="step">
              <span className="step-number">4</span>
              <div>
                <h3>Share Your URL</h3>
                <p>Your app will be live and accessible worldwide!</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>💻 Your React app is ready to be shared with the world!</p>
        <p>📚 Check the DEPLOYMENT_GUIDE.md file for detailed instructions</p>
      </footer>
    </div>
  );
}

export default App;