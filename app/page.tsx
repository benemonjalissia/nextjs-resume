export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <section className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-10">
        
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Jalissia Benemon</h1>
          <p className="text-gray-700 mt-2">
            (813) 842-3846 • benemonj@gmail.com • 
            <a 
              href="https://www.linkedin.com/in/jalissia-benemon" 
              className="text-blue-600 underline ml-1"
            >
              linkedin.com/in/jalissia-benemon
            </a>
          </p>
        </header>

        {/* Objective */}
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Objective</h2>
          <p className="text-gray-800 leading-relaxed">
            Motivated and diligent finance student seeking an internship opportunity in Corporate Finance 
            to develop and apply foundational skills in financial modeling, data interpretation, and market 
            research. Committed to delivering actionable insights and supporting strategic decisions through 
            precision and continuous learning in a dynamic finance environment.
          </p>
        </section>

        {/* Education */}
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Education</h2>
          <p className="text-gray-800 font-medium">
            Bachelor of Science, Finance (Fintech Concentration), University of South Florida — GPA: 3.77
          </p>
          <p className="text-gray-600 mb-2">Expected Graduation: Dec 2026</p>

          <h3 className="text-xl font-semibold text-gray-900 mt-4 mb-2">Relevant Coursework</h3>
          <ul className="list-disc ml-6 text-gray-800">
            <li>Financial Modeling and Analytics</li>
            <li>Data Analytics for Business</li>
            <li>Financial & Managerial Accounting</li>
            <li>Corporate Finance</li>
            <li>Principles of Investments</li>
            <li>Programming for Fintech</li>
          </ul>
        </section>

        {/* Certifications */}
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Certifications</h2>
          <ul className="list-disc ml-6 text-gray-800">
            <li>Bloomberg Finance Fundamentals — <span className="italic">In Progress</span></li>
            <li>Citizen Data Science Certificate, University of South Florida — <span className="italic">In Progress</span></li>
          </ul>
        </section>

        {/* Experience */}
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Experience</h2>

          {/* McKinsey */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Recruiting Administrator, McKinsey & Company
            </h3>
            <p className="text-gray-600 mb-2">June 2022 – Mar 2023</p>
            <ul className="list-disc ml-6 text-gray-800">
              <li>
                Planned recruiting operations across 20+ events, optimizing processes and implementing 
                scheduling systems, resulting in a 30% increase in onboarding efficiency.
              </li>
              <li>
                Maintained applicant tracking records and generated reports supporting HR and development 
                initiatives, ensuring 100% adherence to employee growth standards.
              </li>
              <li>
                Led candidate interview days and resolved technical and scheduling conflicts for 200+ candidates.
              </li>
            </ul>
          </div>

          {/* Sierra 7 */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Appointment Scheduling Representative, Sierra 7, Inc.
            </h3>
            <p className="text-gray-600 mb-2">Oct 2020 – May 2022</p>
            <ul className="list-disc ml-6 text-gray-800">
              <li>
                Ensured HIPAA compliance while handling confidential patient information and built detailed 
                Excel spreadsheets to reduce backlogged queues.
              </li>
              <li>
                Supported healthcare access for 300+ Veterans through effective communication and coordination.
              </li>
              <li>
                Conducted pre‑ and post‑referral assessments and optimized research processes, improving 
                scheduling efficiency by 15%.
              </li>
            </ul>
          </div>

          {/* GEICO */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Licensed Auto Insurance Agent, GEICO
            </h3>
            <p className="text-gray-600 mb-2">Nov 2017 – June 2020</p>
            <ul className="list-disc ml-6 text-gray-800">
              <li>
                Obtained Florida 4‑40 Auto Insurance license and managed 50+ policies per day while maintaining 
                a 90% client satisfaction rate.
              </li>
              <li>
                Acted as liaison between customers, DMV, and law enforcement to resolve compliance issues.
              </li>
              <li>
                Conducted financial needs assessments and delivered personalized policy recommendations to 
                improve client decision‑making and company revenue.
              </li>
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Skills</h2>

          <h3 className="text-xl font-semibold text-gray-900 mt-4 mb-2">Technical Skills</h3>
          <ul className="list-disc ml-6 text-gray-800">
            <li>RStudio</li>
            <li>Tableau</li>
            <li>Microsoft Excel</li>
            <li>Google Colab (Python)</li>
            <li>Data Entry & Documentation</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-4 mb-2">Soft Skills</h3>
          <ul className="list-disc ml-6 text-gray-800">
            <li>Time Management</li>
            <li>Verbal & Written Communication</li>
            <li>Problem‑Solving</li>
            <li>Critical Thinking</li>
          </ul>
        </section>

      </section>
    </main>
  );
}

