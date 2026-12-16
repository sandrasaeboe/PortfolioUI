import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CivicIdentity } from '../components/CivicLogo';
import RawYogaCover from '../components/RawYogaCover';
import CaseLayout, { StorySection } from '../components/CaseLayout';
const cases = {
  'civic-watch': {
    title:'Civic Watch',category:'School project · Critical & interaction design · 2025',
    deck:'A concept exploring crime reporting, local awareness and the social implications of digital safety tools.',
    facts:[['Context','School project'],['Approach','Critical & Disruptive Design'],['Concept','Community incident reporting'],['Original presentation','March 2025']],
    image:'/images/civic-watch/logo.svg',imageAlt:'Civic Watch — original visual identity.',next:{title:'RawYogaOlivia',slug:'rawyogaolivia'},
    sections:[
      ['The concept',['Civic Watch is an app concept for reporting crimes and viewing incidents in a local area. The original project presents a real-time, community-driven safety tool under the message “Stay aware, stay safe.”','The concept sits within a school exploration of Critical and Disruptive Design: using design to question assumptions and consider the social consequences of digital technology.']],
      ['The design question',['The project considers what happens when a familiar product promise — greater awareness and safety — is translated into an interface for community reporting.','Its critical design framing invites questions about whose reports shape an area’s perceived safety, how information is interpreted and what assumptions are built into the experience.']],
      ['Visual identity',['The original identity combines an eye-like circular symbol with a red ribbon form. The rotating presentation brings movement to the identity.','The app screens below are the original school-project artifacts. They present the concept rather than a released service.']]
    ]
  },
  rawyogaolivia: {
    title:'RawYogaOlivia', category:'Client project · Brand identity & web development · 2026',
    deck:'An inclusive yoga brand and responsive website built around a direct, human visual language.',
    facts:[['My role','Brand identity, web design & frontend development'],['Client','Olivia · Yoga teacher'],['Built with','React, Vite & CSS'],['Focus','Visual identity, classes & private booking']],
    image:'/images/covers/rawyogaolivia-intro.jpg', imageAlt:'RawYogaOlivia introduction, with the original yoga mark and wordmark.', live:'https://rawyoga.vercel.app', next:{title:'Motion',slug:'motion'},
    sections:[
      ['The brief', ['Olivia needed a visual identity and website for a yoga practice that welcomes people of different bodies, moods and experience levels. The direction centred on making yoga feel approachable and human.','I developed the brand direction and built the responsive website, from the logo and palette to the page layouts and navigation.']],
      ['Visual identity', ['The identity combines bold, raw display typography with a muted palette of stone, earth and deep green. An abstract yoga figure connects the logo to the practice.','Coastal photography and generous spacing give the website a grounded feel. The strong type and simple navigation carry the same visual language across the experience.']],
      ['Website experience', ['The site introduces Olivia’s philosophy, presents Aroma Therapy Yoga, Hatha and Power classes, and provides a direct route to book a private class.','I built the experience in React and Vite, refining image crops, typography and layouts for both mobile and desktop.']],
      ['What I delivered', ['The result includes a logo and mascot, a colour palette, an introduction screen and a responsive website. The content and visual direction reflect the client’s emphasis on authenticity and inclusion.']]
    ]
  },
  motion: {
    title:'Motion',category:'Independent project · Interaction & component design · 2026',
    deck:'Exploring how interfaces can feel responsive, physical and alive.',
    facts:[['My role','Interaction design & development'],['Context','Independent component library'],['Built with','React & JavaScript'],['Focus','Spring physics & reusable components']],
    image:'/images/covers/motion.jpg',imageAlt:'Motion’s component library, with interactive examples and a restrained interface.',live:'https://motion-ui-that-moves.vercel.app',next:{title:'Spiral',slug:'spiral'},
    sections:[
      ['The exploration', ['Motion is a physics-based UI component library. I built it to explore the relationship between an interaction’s behaviour and the way it feels to use.','The project connects design with implementation: the movement is part of the component itself, with working examples that can be tried in the browser.']],
      ['A shared behaviour', ['The components use a custom spring-physics hook. A common motion foundation creates a relationship between otherwise different interface elements.','Spring motion gives an interaction a sense of mass and response. The design question is how to make that movement support the action and remain understandable.']],
      ['Making it usable', ['Live demonstrations let visitors experience the behaviour directly. A props reference accompanies each component so the exploration can also be understood as a reusable development tool.','The combination of examples and reference material makes both sides of the work visible: interaction craft and the structure needed to implement it.']],
      ['What this demonstrates', ['A working collection of React components, a shared animation approach and supporting documentation. It shows how I investigate an interaction through code and think beyond a single static screen.','A next iteration could examine how the motion settings work across different components and how to make the library easier for another developer to adopt.']]
    ]
  },
  spiral: {
    title:'Spiral',category:'Independent project · Interface design & development · 2026',
    deck:'A personal exploration of journaling, reflection and moments of pause.',
    facts:[['My role','Interface design & full stack development'],['Context','Independent wellbeing concept'],['Built with','React, Groq API & serverless functions'],['Focus','Check-ins, journaling & breathing']],
    image:'/images/covers/spiral.jpg',imageAlt:'Spiral’s web interface for journaling and daily wellbeing check-ins.',live:'https://spiral-app-ss.vercel.app',next:{title:'Civic Watch',slug:'civic-watch'},
    sections:[
      ['The idea', ['Spiral explores how a digital experience could create space for reflection. It brings together written entries, daily check-ins and a guided breathing interaction.','I designed and built the app as an independent project, exploring both the interface and the technical connections behind it.']],
      ['The experience', ['Daily check-ins record energy, sleep and mood. Visualizations bring those entries together so a person can look back over their own records.','The journaling flow connects written input to AI-generated responses. A separate breathing interaction provides a simple activity to focus on in the moment.']],
      ['Connecting the pieces', ['The React interface connects to a Groq API through serverless functions. This gave me a way to explore a complete flow, from writing an entry to displaying a generated response.','The project combines several kinds of interaction: written input, daily data entry, visualization and a paced breathing activity. The design challenge is to keep the relationship between them clear.']],
      ['What I would evaluate next', ['The next design step would be to test whether people understand what is stored, where their writing is processed and what the AI response can and cannot offer.','I would also evaluate the clarity of the check-in flow and whether the visualizations help people interpret their own entries without implying conclusions the data cannot support.']]
    ]
  }
};
export default function ProjectCase() {
  const { slug } = useParams();
  if (slug === 'emelinn') return <Navigate to="/work/rawyogaolivia" replace />;
  const project = cases[slug];
  if (!project) return <main className="not-found" id="main-content"><h1>Project not found.</h1><Link to="/#work" className="text-link">Back to selected work</Link></main>;
  return <CaseLayout {...project} coverContent={slug==='civic-watch'?<CivicIdentity/>:slug==='rawyogaolivia'?<RawYogaCover/>:undefined}>{slug==='civic-watch'&&<><div className="civic-screens">{[1,2,3,4].map(n=><img key={n} src={`/images/civic-watch/screen-${n}.png`} alt={`Original Civic Watch app concept, screen ${n}`} loading="lazy"/>)}</div></>}{project.sections.map(([title, paragraphs]) => <StorySection key={title} title={title}>{paragraphs.map(text => <p key={text}>{text}</p>)}</StorySection>)}</CaseLayout>;
}
