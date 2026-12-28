import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function AppPromo() {
  return (
    <section className="block" id="app">
      <div className="wrap split">
        <Reveal><div>
          <span className="tag">Mind Wallet app · Free</span>
          <h2 style={{ marginTop: '12px' }}>Put your lessons into action</h2>
          <p className="lead" style={{ marginTop: '14px' }}>Track spending, set goals and watch your progress on all your devices.</p>
          <ul className="ticks">
            <li><Icon name="check" />Budget tracking</li>
            <li><Icon name="check" />Savings goals</li>
            <li><Icon name="check" />Investment monitoring</li>
            <li><Icon name="check" />Cloud sync</li>
          </ul>
          <a className="btn btn-p" href="https://www.mindwalletedu.com/mind-wallet-web.html">Open the finance app</a>
        </div></Reveal>
        <Reveal delay={0.15}><div className="phone" role="img" aria-label="Example app screen showing a balance, a savings goal and recent spending">
          <div className="small">Total balance (sample)</div>
          <div className="big">$3,800</div>
          <div className="bar"><i style={{ width: '70%' }}></i></div>
          <div className="small">Emergency fund: 70% of goal</div>
          <div style={{ marginTop: '18px' }}>
            <div className="row"><span>Groceries</span><b>$142</b></div>
            <div className="row"><span>Transport</span><b>$48</b></div>
            <div className="row"><span>Rent</span><b>$900</b></div>
            <div className="row"><span>Saved this month</span><b style={{ color: 'var(--accent)' }}>$250</b></div>
          </div>
        </div>
      </Reveal>
      </div>
    </section>
  )
}
