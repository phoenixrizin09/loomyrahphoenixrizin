import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function About() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)',
    }}>
      <Header active="/about" />
      <SEO
        title="About"
        description="Lissa's story — injured worker, advocate, maker of 3mpwrapr. The LOOMYRAH origin, mission, vision, and core values."
        image="/images/og-about.png"
        url="/about"
      />

      <div style={{ maxWidth: '100%', width: '100%' }} id="main-content">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>ℹ️</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '900',
            marginBottom: '0.5rem',
            background: 'linear-gradient(90deg, #7b1fa2 0%, #1565c0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            About LOOMYRAH
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '0.5rem' }}>
            A sister project of 3mpwrapp
          </p>
          <p style={{ fontSize: '0.9rem', color: '#B99AEF', fontStyle: 'italic', fontWeight: 'bold' }}>
            One moment. That's all it took.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🩹 What Happened
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            I was a PSW (Personal Support Worker). It was my passion — I gave it my everything. I loved being
            with my clients and advocating for them. Nursing school was in my books; my goal was to become a
            nurse.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Then, <strong>in one moment</strong>, I was severely injured from my neck to my tailbone. My mobility
            became limited. My entire life changed that day. Becoming an injured worker was never in my plan.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            It will be <strong>6 years in February 2027</strong>. This unknown, foreign life has been a roller
            coaster — a nightmare that never ends. Adjusting to a new life, to accommodations and limitations,
            to rehabilitation — and on top of that, advocating for myself for the help I truly need to continue.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            I was unable to continue my return-to-work plan. I was deemed to have reached <strong>MMR</strong> —
            Max Medical Recovery. Everything got cut off: no treatments, zero payments. Despite all the
            denials — [X denials, [Y] months without treatment, [Z] appeals — I'm still pushing my way through life.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            My memes are my creative outlet — funny, satirical, real. <strong>3mpwrapp is my precious</strong>: all
            of my lived experiences, real-time data, turned into accountability and true justice.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🏛️ Why This Site Exists
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            <strong>LOOMYRAH</strong> — like the phoenix, we rize from the ashes. Personal
            advocacy, activism, creative outlet — and a sister project of 3mpwrapp.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            The numerology: <strong>1 + 3 = 4</strong> (stability, foundation) — or read as <strong>13</strong>
            (transformation). We are unsilenced, and we are rising.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            ⚖️ What I Believe
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Justice, accountability, and accessibility must be at the forefront — not stigma, not bashing the
            most vulnerable.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left', fontWeight: 'bold' }}>
            At the end of the day, we are all one moment away from life-altering circumstances.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.8', marginBottom: '1rem', textAlign: 'left' }}>
            Every person in every 3mpwrapp user base — injured workers, persons with disabilities,
            Indigenous peoples, families, veterans, seniors, the public, allies, advocates,
            creative resistance — deserves way better.
          </p>
          <div style={{
            background: 'rgba(255,255,255,0.08)',
            borderLeft: '4px solid #7b1fa2',
            padding: '1.5rem',
            margin: '1.5rem 0',
            borderRadius: '0 8px 8px 0',
          }}>
            <p style={{ color: '#e0e0e0', fontSize: '1.1rem', lineHeight: '1.8', margin: 0, fontStyle: 'italic' }}>
              "We are all the backbone of our communities — locally, provincially, Canada-wide, worldwide."
            </p>
          </div>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            This is about humanity, bringing us closer together, reconnecting with nature and each other.
            A world with dignity and compassion. Accessibility, accommodations, accountability, justice —
            at the forefront, always.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🗣️ Breaking the Silence
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            As a disabled injured worker, I shut down. People didn't listen. I didn't feel heard.
            But I can no longer remain silent.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            I'm using the tools I learned at <strong>New Directions Speakers School</strong> —
            channeling them through 3mpwrapp, finding my voice, speaking up. This site is that voice.
            Not asking permission. Not waiting to be heard. Speaking.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🎨 Why Memes Matter
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            My memes are my funny, creative, satirical outlet. They say what words sometimes can't — about
            the injustice, the resilience, the humour of navigating systems that weren't built for us.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#7b1fa2', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🤝 What You Can Do
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Be inspired to take action. Speak up. Join communities and organisations. Help empower each other
            — every single one of us. Actions louder than words, but bigger numbers of people coming together
            have a big impact that can bring change.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1.5rem', textAlign: 'left', fontWeight: 'bold' }}>
            We all deserve better.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}>
            <a href="https://3mpwrapp.ca" style={{
              padding: '0.8rem 1.5rem',
              background: 'linear-gradient(135deg, #56328A 0%, #42C8C1 100%)',
              border: '2px solid #56328A',
              borderRadius: '8px',
              color: 'white',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '0.95rem',
              transition: 'all 0.2s'
            }}>
              🔗 Visit 3mpwrapp
            </a>
            <a href="mailto:Injuredworker34@gmail.com" style={{
              padding: '0.8rem 1.5rem',
              background: 'transparent',
              border: '2px solid #56328A',
              borderRadius: '8px',
              color: '#B99AEF',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '0.95rem',
              transition: 'all 0.2s'
            }}>
              ✉️ Share Your Story
            </a>
          </div>
          <p style={{ color: '#B99AEF', fontSize: '0.9rem', textAlign: 'left' }}>
            File an appeal · Contact your MPP · Join a community organisation · Support someone who's been
            denied. Every action counts.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🌌 LOOMYRAH — Brand Foundation
          </h2>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Official Description</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              LOOMYRAH — A Universe Beyond the Expected.
            </p>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              LOOMYRAH is an independent platform and evolving universe of compassion, justice, accountability,
              accessibility and perspectives without limits. It is a space for uncomfortable truths, overlooked
              voices, unconventional thinkers and conversations that challenge the status quo. We explore the
              realities society often ignores, the stigmas people are expected to silently carry, the injustices
              that become normalized and the systems that too often escape scrutiny. We believe compassion and
              accountability belong in the same conversation. That accessibility is a human right. That truth
              deserves to be examined. That different perspectives should be welcomed. And that no individual,
              institution or authority should be beyond accountability. Through advocacy, research, lived
              experiences, creative expression, open dialogue and collective action, LOOMYRAH seeks to encourage
              a more compassionate, equitable, accessible and accountable world. We aren't here to protect
              comfortable narratives. We're here to ask questions, challenge assumptions, expose uncomfortable
              realities and create room for meaningful conversations and meaningful change. Illuminate Truth.
              Challenge Power. Break Stigmas. Empower Humanity.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Mission</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              To challenge stigmas, question accepted narratives, amplify overlooked voices and encourage
              accountability through compassion, critical thinking, accessible information and open
              perspectives. LOOMYRAH exists to create space for conversations that matter, confront
              uncomfortable realities and help turn awareness into understanding, advocacy and meaningful change.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Vision</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              A world where compassion is not mistaken for weakness, justice is not determined by status or
              privilege, accessibility is not an afterthought, and accountability applies to everyone. A world
              where people can question, speak, learn, disagree and participate without being silenced by stigma,
              discrimination or institutional barriers. We envision a more informed, inclusive and compassionate
              society where different perspectives contribute to meaningful progress and humanity comes before
              convenience, bureaucracy or power.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Core Values — What We Stand For</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Compassion</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Humanity, dignity and understanding should be at the centre of how we treat one another.</p>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Justice</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Fairness, equality, human rights and dignity should not depend on someone's circumstances, influence or social position.</p>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Accountability</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Power, authority and institutions must be open to scrutiny. Responsibility should never disappear behind titles, policies or bureaucracy.</p>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Accessibility</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Everyone deserves the opportunity to participate, contribute and access information without unnecessary barriers.</p>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Truth</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Question assumptions, examine evidence, seek transparency and remain willing to reconsider what we believe.</p>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Open Perspectives</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Different experiences and viewpoints matter. Critical thinking requires curiosity, listening and the willingness to challenge our own assumptions.</p>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Courage</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Uncomfortable conversations are sometimes necessary. Silence should not be the price of acceptance.</p>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ color: '#B99AEF', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>Transformation</p>
                <p style={{ color: '#B99AEF', fontSize: '0.85rem', margin: '0.5rem 0 0', lineHeight: '1.5' }}>Awareness should lead to understanding, and understanding should create opportunities for meaningful action.</p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🔍 About LOOMYRAH — More Than a Name
          </h2>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>A Different Way of Seeing the World</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              LOOMYRAH represents a belief that the world can be better when people are willing to question what they have been taught to accept.
            </p>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              It was created from a desire to explore uncomfortable truths, challenge stigma, confront injustice and create space for perspectives that are often ignored, dismissed or misunderstood. Its foundations are rooted in lived experience, advocacy, creative resistance, curiosity and the belief that meaningful change requires both compassion and accountability.
            </p>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              LOOMYRAH is not restricted to one cause, one community or one perspective. Its universe encompasses human rights, disability, accessibility, poverty, employment, healthcare, social inequality, institutional accountability, discrimination, systemic barriers and the many realities that shape people's lives.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Why LOOMYRAH?</h3>
            <div style={{ lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              <p style={{ color: '#B99AEF', marginBottom: '0.75rem' }}><strong>Because uncomfortable doesn't mean unimportant.</strong></p>
              <p style={{ color: '#B99AEF', marginBottom: '0.75rem' }}><strong>Because different doesn't mean wrong.</strong></p>
              <p style={{ color: '#B99AEF', marginBottom: '0.75rem' }}><strong>Because questioning doesn't mean disrespecting.</strong></p>
              <p style={{ color: '#B99AEF', marginBottom: '0.75rem' }}><strong>Because compassion doesn't mean accepting injustice.</strong></p>
              <p style={{ color: '#B99AEF', marginBottom: '0.75rem' }}><strong>Because accountability should never be optional.</strong></p>
              <p style={{ color: '#B99AEF', marginBottom: '0' }}><strong>Because silence is not always neutrality.</strong></p>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>What We Hope to Create</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              A platform where people can explore ideas, question assumptions, share experiences, discover information, challenge stigma and participate in conversations that encourage awareness and change.
            </p>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              A space that welcomes curiosity, encourages critical thinking and recognizes the importance of different perspectives.
            </p>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
              LOOMYRAH is an evolving universe. Its purpose is not to tell people what to think, but to encourage people to think for themselves.
            </p>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left', fontWeight: 'bold' }}>
              A universe beyond the expected.
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            📜 Editorial Principles
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            Independent Thinking. Responsible Expression.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            LOOMYRAH encourages open discussion, independent thinking and the exploration of difficult subjects.
            With that comes a responsibility to communicate honestly, fairly and thoughtfully.
          </p>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Facts and Sources</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              We aim to use reliable sources and provide links to supporting information whenever possible.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Fact, Opinion and Experience</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              We distinguish documented facts, personal experiences, allegations, analysis and opinion.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Corrections</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              If an error is identified, we welcome credible information and will review corrections where appropriate.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Fairness</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              Criticism should be based on information and evidence. We do not present unverified allegations as established facts.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Privacy and Consent</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              We respect the privacy of contributors and take care when publishing personal stories or identifying information.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Accessibility</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              We aim to make content understandable and accessible through clear language, appropriate formatting,
              image descriptions, captions and transcripts where possible.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Independence</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              We aim to maintain editorial independence and disclose relevant affiliations, sponsorships and conflicts of interest.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#42C8C1', marginBottom: '0.5rem' }}>Open Perspectives</h3>
            <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '0', textAlign: 'left' }}>
              We welcome respectful disagreement, constructive criticism and different interpretations.
              Accountability applies to us, too.
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🌌 Three Projects, Three Identities
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            LOOMYRAH is the independent platform. PhoenixRizin09 is the personal creator identity.
            3mpwrApp remains a separate initiative with aligned values.
          </p>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left' }}>
            That gives each project room to grow without confusing the audience.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '1rem'
          }}>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(86, 50, 138, 0.2)',
              borderRadius: '12px'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>LOOMYRAH</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                The independent platform for uncomfortable truths, stigma-breaking, systemic accountability, and amplified voices.
              </p>
            </div>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(66, 200, 193, 0.2)',
              borderRadius: '12px'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.1rem' }}>PhoenixRizin09</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                The personal creator identity — the activist voice, creative work, and lived experience behind LOOMYRAH.
              </p>
            </div>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(217, 182, 111, 0.2)',
              borderRadius: '12px'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>3mpwrApp</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                A separate initiative with aligned values — justice workflow tools for injured workers and persons with disabilities.
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🖤 Core Philosophy
          </h2>
          <p style={{ color: '#B99AEF', lineHeight: '1.9', marginBottom: '1rem', textAlign: 'left', fontSize: '1.1rem' }}>
            LOOMYRAH isn't a universe where everyone thinks alike.<br />
            It's a universe where people are encouraged to think beyond what they've always been told.
          </p>
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '2rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(86, 50, 138, 0.2)',
            borderRadius: '15px',
            textAlign: 'left',
            lineHeight: 1.9,
            color: '#B99AEF'
          }}>
            <p style={{ marginBottom: '0.75rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
              Compassion without conditions.
            </p>
            <p style={{ marginBottom: '0.75rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
              Justice without barriers.
            </p>
            <p style={{ marginBottom: '0.75rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
              Accountability without exceptions.
            </p>
            <p style={{ marginBottom: '0', fontWeight: 'bold', fontSize: '1.1rem' }}>
              Perspectives without limits.
            </p>
          </div>
          <p style={{ color: '#D9B66F', marginTop: '1.5rem', marginBottom: '0', textAlign: 'center', fontWeight: '600' }}>
            Illuminate Truth. Challenge Power. Break Stigmas. Empower Humanity.
          </p>
        </div>
      </div>
    </div>
  );
}
