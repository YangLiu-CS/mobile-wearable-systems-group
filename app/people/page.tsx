import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "People | Mobile and Wearable Systems Group" };
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Student = {
  name: string;
  institution?: string;
  photo?: string;
  website?: string;
  interests?: string;
};

type StudentGroup = {
  id: string;
  title: string;
  role: string;
  students: Student[];
};

const studentGroups: StudentGroup[] = [
  {
    id: "phd-students",
    title: "PhD students",
    role: "PhD Student",
    students: [
      {
        name: "Linlu (Nancy) Gao",
        photo: "/people/linlu-gao.jpg",
        website: "https://nancy-gaoo.github.io/",
        interests: "Mobile health · HCI · Ubiquitous computing",
      },
      {
        name: "Runze Liu",
        website: "https://1137625029qq-web.github.io/RunzeLiu/",
        interests: "Embedded systems · Sensing · Real-time signal processing",
      },
    ],
  },
  {
    id: "masters-students",
    title: "Master’s students",
    role: "Master’s Student",
    students: [{ name: "Ryan Nageer", photo: "/people/ryan-nageer.jpg" }, { name: "Sriman Reddy Betha" }],
  },
  {
    id: "undergraduate-students",
    title: "Undergraduate students",
    role: "Undergraduate Student",
    students: [
      { name: "Filip Kaczmarczyk", photo: "/people/filip-kaczmarczyk.jpg" },
      { name: "Juan Pablo Pastrana" },
      { name: "Katelyna Pastrana" },
      { name: "Mohammad Rubayet Islam", photo: "/people/mohammad-rubayet-islam.jpg" },
    ],
  },
  {
    id: "visiting-students",
    title: "Visiting students",
    role: "Visiting Student",
    students: [{ name: "Xin Gao", institution: "Tokyo University of Science, Japan", photo: "/people/xin-gao.jpg" }],
  },
];

function StudentCard({ student, role }: { student: Student; role: string }) {
  const content = <>
    <div className={`student-photo${student.photo ? "" : " student-photo-placeholder"}`}>
      <img
        src={`${basePath}${student.photo ?? "/people/photo-placeholder.svg"}`}
        alt={student.photo ? student.name : `${student.name} — photo forthcoming`}
      />
    </div>
    <div className="student-details">
      <p>{role}</p>
      <h3>{student.name}</h3>
      <span className="student-institution">{student.institution ?? "Florida State University"}</span>
      {student.interests && <span>{student.interests}</span>}
      {student.website && <b>Personal website ↗</b>}
    </div>
  </>;

  return student.website
    ? <a className="student-card" href={student.website} target="_blank" rel="noreferrer">{content}</a>
    : <article className="student-card">{content}</article>;
}

export default function PeoplePage() {
  return <>
    <section className="page-hero page-width">
      <p className="section-label">People</p>
      <h1>Meet the group.</h1>
      <p>We are building a collaborative team around mobile systems, wearable sensing, and human-centered computing.</p>
    </section>
    <section className="people-page page-width">
      <article className="director-card">
        <div className="director-photo"><img src={`${basePath}/yang-liu.jpg`} alt="Yang Liu" /></div>
        <div className="director-info">
          <p className="section-label">Principal Investigator</p>
          <h2>Yang Liu</h2>
          <p className="role">Assistant Professor · Department of Computer Science<br />Florida State University</p>
          <p>Yang&apos;s research sits at the intersection of wearable sensing, mobile computing, and artificial intelligence. Before joining FSU, he was a Senior Research Associate and Affiliated Lecturer at the University of Cambridge.</p>
          <div className="profile-links">
            <a href="https://yangliu-cs.github.io/" target="_blank" rel="noreferrer">Personal website ↗</a>
            <a href="https://scholar.google.com.sg/citations?hl=en&amp;user=prIwSokAAAAJ" target="_blank" rel="noreferrer">Google Scholar ↗</a>
            <a href="mailto:yl25r@fsu.edu">Email ↗</a>
          </div>
        </div>
      </article>
      {studentGroups.map((group, index) => <section className="students-section" aria-labelledby={group.id} key={group.id}>
        <div className="section-top"><div>
          {index === 0 && <p className="section-label">Students</p>}
          <h2 id={group.id}>{group.title}</h2>
        </div></div>
        <div className="student-grid">
          {group.students.map(student => <StudentCard student={student} role={group.role} key={student.name} />)}
        </div>
      </section>)}
      <div className="team-note">
        <span>Growing the team</span>
        <div>
          <h2>Work with us</h2>
          <p>We welcome people who care about strong systems research and meaningful real-world impact.</p>
          <Link className="button button-dark" href="/join">View openings <span>→</span></Link>
        </div>
      </div>
    </section>
  </>;
}
