import type { Metadata } from "next";

import { PageArt } from "@/components/page-art";
import { profile } from "@/content/profile";
import { getPublishedCredentials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Education",
  description: "Education, relevant coursework, and academic credentials of Abhishek Chavan.",
};

export default function CredentialsPage() {
  const { education } = profile;
  const credentials = getPublishedCredentials();
  const degree = credentials.find((credential) => credential.id === education.credentialId);
  const otherCredentials = credentials.filter((credential) => credential.id !== education.credentialId);

  return (
    <main id="main-content" className="shell portfolio-page">
      <header className="portfolio-page-header art-page-header">
        <h1 className="heading-1">Education</h1>
        <PageArt motif="education" />
      </header>

      {degree && (
        <>
          <div className="education-overview">
            <section className="card education-degree" aria-labelledby="degree-title">
              <p className="home-role">{education.status}</p>
              <h2 className="heading-2" id="degree-title">{degree.title}</h2>
              <dl className="education-facts">
                <div><dt>Started</dt><dd>{education.started}</dd></div>
                <div><dt>Expected graduation</dt><dd>{education.expectedYear}</dd></div>
                <div><dt>CGPA</dt><dd>{education.cgpa}</dd></div>
              </dl>
            </section>

            <section className="card education-institute" aria-labelledby="institute-title">
              <h2 className="heading-3" id="institute-title">{degree.issuer}</h2>
              <p>{education.institutionLocation} · Affiliated with the University of Mumbai</p>
              <ul className="education-links">
                <li><a className="text-link" href={education.institutionUrl}>Institute website</a></li>
                <li><a className="text-link" href={education.departmentUrl}>Biomedical Engineering department</a></li>
              </ul>
            </section>
          </div>

          <section className="education-coursework" aria-labelledby="coursework-title">
            <h2 className="heading-2" id="coursework-title">Relevant coursework</h2>
            <ul>
              {education.coursework.map((course) => <li key={course}>{course}</li>)}
            </ul>
          </section>
        </>
      )}

      {otherCredentials.length > 0 && (
        <section className="education-coursework" aria-labelledby="credentials-title">
          <h2 className="heading-2" id="credentials-title">Additional credentials</h2>
          <div className="archive-grid mt-5">
            {otherCredentials.map((credential) => (
              <article className="card" key={credential.id}>
                <p className="home-role">{credential.category}</p>
                <h3 className="heading-3">{credential.title}</h3>
                <p>{credential.issuer}</p>
                <p className="meta">
                  {credential.issued}{credential.status ? ` · ${credential.status}` : ""}
                </p>
                {credential.skills.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Credential topics">
                    {credential.skills.map((skill) => <li className="pill" key={skill}>{skill}</li>)}
                  </ul>
                )}
                {credential.verifyUrl && (
                  <a className="text-link mt-4" href={credential.verifyUrl}>
                    Verify {credential.title}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
