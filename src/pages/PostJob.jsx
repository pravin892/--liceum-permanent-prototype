
import { useState } from "react";
import Header from "../components/Header.jsx";

const steps = [
  "Title", "Skills", "Scope", "Budget", "Experience",
  "Description", "Location", "Assessment", "Review"
];

const popularSkills = [
  "Microsoft Excel", "Google Sheets", "Google Docs",
  "Accuracy Verification"
];

const categories = [
  "Data Science & Analytics",
  "Web, Mobile & Software Dev"
];

const initialForm = {
  title: "",
  skills: ["Natural Language Processing (NLP)", "Artificial Intelligence", "Product Development"],
  category: "Data Science & Analytics",
  scope: "Mid-term",
  paymentType: "Hourly",
  minRate: "15",
  maxRate: "25",
  fixedAmount: "",
  experience: "Mid-level",
  description: "",
  workType: "Remote",
  country: "",
  timezone: "",
  assessment: false,
  collaboration: false
};

const demoForm = {
  ...initialForm,
  title: "AI/ML Engineer for RAG Chatbot Development",
  skills: ["Python", "Machine Learning", "Artificial Intelligence", "Natural Language Processing (NLP)", "LangChain"],
  category: "Data Science & Analytics",
  scope: "Mid-term",
  paymentType: "Hourly",
  minRate: "15",
  maxRate: "25",
  experience: "Mid-level",
  description:
    "Build a RAG-based AI chatbot using Python, LangChain and vector databases. The freelancer will develop the retrieval pipeline, integrate an LLM, and deliver a tested chatbot.",
  workType: "Remote"
};

export default function PostJob({ user, onNavigate, onLogout }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [skillSearch, setSkillSearch] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const [fileNames, setFileNames] = useState([]);
  const [error, setError] = useState("");
  const [published, setPublished] = useState(false);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const toggleSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const addCustomSkill = () => {
    const skill = customSkill.trim();
    if (skill && !form.skills.includes(skill)) {
      update("skills", [...form.skills, skill]);
    }
    setCustomSkill("");
  };

  const validate = () => {
    if (step === 0 && !form.title.trim()) return "Please enter a project title.";
    if (step === 1 && form.skills.length === 0) return "Please select at least one skill.";
    if (step === 2 && !form.scope) return "Please choose a project size.";
    if (step === 3) {
      if (!form.paymentType) return "Please choose a payment type.";
      if (form.paymentType === "Hourly") {
        if (!form.minRate || !form.maxRate || Number(form.minRate) <= 0 ||
            Number(form.maxRate) < Number(form.minRate)) {
          return "Enter valid minimum and maximum hourly rates.";
        }
      }
      if (form.paymentType === "Fixed budget" &&
          (!form.fixedAmount || Number(form.fixedAmount) <= 0)) {
        return "Please enter a valid project amount.";
      }
    }
    if (step === 4 && !form.experience) return "Please select an experience level.";
    if (step === 5 && !form.description.trim()) return "Please describe your project.";
    return "";
  };

  const next = () => {
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    setStep((current) => Math.min(current + 1, 8));
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setStep((current) => Math.max(current - 1, 0));
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const publishJob = () => {
    const existing = JSON.parse(localStorage.getItem("liceumProjects") || "[]");

    const budget =
      form.paymentType === "Hourly"
        ? `$${form.minRate} - $${form.maxRate}/hr`
        : form.paymentType === "Fixed budget"
          ? `$${form.fixedAmount}`
          : "Pay not yet set";

    const newProject = {
      id: `PRJ-${Date.now()}`,
      title: form.title,
      status: "active",
      posted: "Posted just now",
      type: form.paymentType === "I'm not sure yet" ? "Pay Not Yet Set" : form.paymentType,
      level: form.experience,
      budget,
      description: form.description,
      skills: form.skills,
      scope: form.scope,
      category: form.category,
      workType: form.workType,
      country: form.country,
      timezone: form.timezone,
      assessment: form.assessment,
      collaboration: form.collaboration,
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(
      "liceumProjects",
      JSON.stringify([newProject, ...existing])
    );

    setPublished(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const loadDemo = () => {
    setForm(demoForm);
    setError("");
  };

  const selectOptions = (key, options) => (
    <div className="job-options">
      {options.map((option) => (
        <button
          type="button"
          key={option.value || option}
          className={`job-option ${
            form[key] === (option.value || option) ? "active" : ""
          }`}
          onClick={() => update(key, option.value || option)}
        >
          <span className="job-radio">
            {form[key] === (option.value || option) ? "✓" : ""}
          </span>
          <span>
            <strong>{option.label || option}</strong>
            {option.description && <small>{option.description}</small>}
          </span>
        </button>
      ))}
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <>
            <h2>Give your project a clear title.</h2>
            <p className="job-subtitle">
              This is the first thing freelancers will see — make it specific and descriptive
            </p>
            <label>Project title <b>*</b></label>
            <input
              className="job-input"
              maxLength={100}
              placeholder="Ex: Cloud engineer"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
            />
            <div className="job-counter">{form.title.length}/100</div>
            <div className="job-inspiration">
              <strong>Need inspiration?</strong>
              <ul>
                <li>Build responsive WordPress site with booking/payment functionality</li>
                <li>AR experience needed for virtual product demos (ARCore)</li>
                <li>Developer needed to update Android app UI for new OS/device specs</li>
              </ul>
            </div>
          </>
        );

      case 1:
        return (
          <>
            <h2>What skills should the ideal candidate have?</h2>
            <label>Search or add a skill <b>*</b></label>
            <input
              className="job-input"
              placeholder="Search skills..."
              value={skillSearch}
              onChange={(e) => setSkillSearch(e.target.value)}
            />
            {skillSearch && (
              <div className="job-skill-results">
                <button type="button" onClick={() => toggleSkill(skillSearch.trim())}>
                  + Add "{skillSearch.trim()}"
                </button>
              </div>
            )}

            <div className="job-section-label">Popular skills for this role</div>
            <div className="job-chips">
              {popularSkills.map((skill) => (
                <button type="button" key={skill} onClick={() => toggleSkill(skill)}>
                  {skill} +
                </button>
              ))}
            </div>

            <div className="job-section-label">Add your own skill</div>
            <div className="job-add-skill">
              <input
                className="job-input"
                placeholder="Enter a skill"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCustomSkill()}
              />
              <button type="button" onClick={addCustomSkill}>Add</button>
            </div>

            <div className="job-section-label">Your selected skills</div>
            <div className="job-chips selected">
              {form.skills.map((skill) => (
                <button type="button" key={skill} onClick={() => toggleSkill(skill)}>
                  {skill} ×
                </button>
              ))}
            </div>

            <div className="job-section-label">Category (Optional)</div>
            <p className="job-hint">
              Tagging a category helps match your project with workers specializing in that domain.
            </p>
            <div className="job-chips">
              {categories.map((category) => (
                <button
                  type="button"
                  className={form.category === category ? "chosen" : ""}
                  key={category}
                  onClick={() => update("category", category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </>
        );

      case 2:
        return (
          <>
            <h2>How big is this project?</h2>
            <label>Choose the project size <b>*</b></label>
            {selectOptions("scope", [
              { value: "Long-term", label: "Long-term", description: "Ongoing or complex work lasting several months or more" },
              { value: "Mid-term", label: "Mid-term", description: "A few months of focused work" },
              { value: "Short-term", label: "Short-term", description: "A single task or quick turnaround" }
            ])}
          </>
        );

      case 3:
        return (
          <>
            <h2>How would you like to pay for this project?</h2>
            <label>Choose a payment type <b>*</b></label>
            {selectOptions("paymentType", ["Hourly", "Fixed budget", "I'm not sure yet"])}
            {form.paymentType === "Hourly" && (
              <div className="job-two-columns">
                <div>
                  <label>Min ($/hr) <b>*</b></label>
                  <input className="job-input" type="number" min="1" value={form.minRate}
                    onChange={(e) => update("minRate", e.target.value)} />
                </div>
                <div>
                  <label>Max ($/hr) <b>*</b></label>
                  <input className="job-input" type="number" min="1" value={form.maxRate}
                    onChange={(e) => update("maxRate", e.target.value)} />
                </div>
              </div>
            )}
            {form.paymentType === "Fixed budget" && (
              <div className="job-field">
                <label>Amount <b>*</b></label>
                <input className="job-input" type="number" min="1"
                  placeholder="Enter project budget"
                  value={form.fixedAmount}
                  onChange={(e) => update("fixedAmount", e.target.value)} />
              </div>
            )}
          </>
        );

      case 4:
        return (
          <>
            <h2>What experience level are you looking for?</h2>
            <label>Choose the required experience level <b>*</b></label>
            {selectOptions("experience", [
              { value: "Beginner", label: "Beginner", description: "Little to no prior experience needed" },
              { value: "Mid-level", label: "Mid-level", description: "Some hands-on experience in this area" },
              { value: "Senior", label: "Senior", description: "Deep expertise and a strong track record required" }
            ])}
          </>
        );

      case 5:
        return (
          <>
            <h2>Tell us about your project</h2>
            <p className="job-subtitle">
              Describe what you need, including goals, deliverables, and any specific requirements.
            </p>
            <label>Project description <b>*</b></label>
            <div className="job-editor">
              <div className="job-toolbar">
                <button type="button" onClick={() => update("description", form.description + " **Bold text** ")}>B</button>
                <button type="button" onClick={() => update("description", form.description + " *Italic text* ")}>I</button>
                <button type="button" onClick={() => update("description", form.description + "\n- ")}>• List</button>
              </div>
              <textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe the work you need done, including requirements, deliverables, timeline, and any other important details..."
              />
            </div>
            <div className="job-field">
              <label>Supporting files (Optional)</label>
              <p className="job-hint">Share any files that will help freelancers better understand the project.</p>
              <label className="job-upload">
                <span>⇧</span>
                <strong>Drag & drop or click to upload</strong>
                <small>Maximum 10 files. Documents, archives, audio, videos and images.</small>
                <input
                  type="file"
                  multiple
                  onChange={(e) => setFileNames(Array.from(e.target.files || []).map((f) => f.name))}
                />
              </label>
              {fileNames.map((name) => <p className="job-file" key={name}>📎 {name}</p>)}
              <p className="job-hint">Prototype only: selected file names are shown; files are not uploaded to a server.</p>
            </div>
          </>
        );

      case 6:
        return (
          <>
            <h2>Where should your worker be located?</h2>
            <p className="job-subtitle">
              Set location and work-type preferences to help match you with the right talent. All fields are optional.
            </p>
            <label>Work type</label>
            {selectOptions("workType", [
              { value: "Remote", label: "Remote", description: "Worker can be anywhere in the world" },
              { value: "On-site", label: "On-site", description: "Worker must be physically present at a location" },
              { value: "Hybrid", label: "Hybrid", description: "Mix of remote and on-site work" }
            ])}
            <div className="job-field">
              <label>Country / Region (Optional)</label>
              <select className="job-input" value={form.country}
                onChange={(e) => update("country", e.target.value)}>
                <option value="">Select a country</option>
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Australia</option>
              </select>
              <p className="job-hint">Preferred country for the worker</p>
            </div>
            <div className="job-field">
              <label>Timezone preference (Optional)</label>
              <select className="job-input" value={form.timezone}
                onChange={(e) => update("timezone", e.target.value)}>
                <option value="">Select preferred timezone</option>
                <option>Asia/Kolkata (IST)</option>
                <option>America/New_York (EST)</option>
                <option>Europe/London (GMT)</option>
                <option>Australia/Sydney (AEST)</option>
                <option>UTC</option>
              </select>
              <p className="job-hint">Preferred timezone for overlap and meetings</p>
            </div>
          </>
        );

      case 7:
        return (
          <>
            <h2>Assessment Configuration (Optional)</h2>
            <p className="job-subtitle">
              Configure a skill assessment for applicants to demonstrate their capabilities.
            </p>
            <label className="job-checkbox">
              <input type="checkbox" checked={form.assessment}
                onChange={(e) => update("assessment", e.target.checked)} />
              Require assessment for this project
            </label>
            {form.assessment && (
              <div className="job-assessment-note">
                Applicants will be asked to complete an assessment. Assessment setup is a demo option in this prototype.
              </div>
            )}
          </>
        );

      case 8:
        return (
          <>
            <h2>Review your project listing</h2>
            <div className="job-review">
              <p><strong>Project Title:</strong> {form.title}</p>
              <p><strong>Required Skills:</strong></p>
              <div className="job-chips selected">
                {form.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
              <p><strong>Category:</strong> {form.category || "Not selected"}</p>
              <p><strong>Project Size:</strong> {form.scope}</p>
              <p><strong>Pay Rate:</strong> {
                form.paymentType === "Hourly"
                  ? `$${form.minRate} - $${form.maxRate}/hr`
                  : form.paymentType === "Fixed budget"
                    ? `$${form.fixedAmount} fixed`
                    : "Not yet set"
              }</p>
              <p><strong>Experience Required:</strong> {form.experience}</p>
              <p><strong>Project Description:</strong></p>
              <div className="job-review-description">{form.description}</div>
              <p><strong>Location & Work Preferences:</strong></p>
              <p>Work type: {form.workType}</p>
              {form.country && <p>Country: {form.country}</p>}
              {form.timezone && <p>Timezone: {form.timezone}</p>}
              <p><strong>Assessment:</strong> {form.assessment ? "Required" : "Disabled"}</p>
              <div className="job-collaboration">
                <div>
                  <strong>Enable Collaboration Mode</strong>
                  <small>Allow other admins to manage timesheets for this project. You can invite admins after posting.</small>
                </div>
                <input type="checkbox" checked={form.collaboration}
                  onChange={(e) => update("collaboration", e.target.checked)} />
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  if (published) {
    return (
      <div className="app">
        <Header user={user} onNavigate={onNavigate} onLogout={onLogout} />
        <div className="job-success">
          <div className="job-success-toast">✓ Your job post has been created successfully!</div>
          <h1>{form.title}</h1>
          <p>Job Post · Posted just now</p>
          <div className="job-pipeline">
            <span>View job post</span><span>Invite freelancers</span>
            <span>Review proposals</span><span>Hire</span>
          </div>
          <section className="job-success-card">
            <h2>Project Details</h2>
            <h3>{form.title}</h3>
            <p>{form.description}</p>
            <hr />
            <h3>Budget</h3>
            <p>{form.paymentType} · {form.paymentType === "Hourly" ? `$${form.minRate} - $${form.maxRate}/hr` : form.paymentType === "Fixed budget" ? `$${form.fixedAmount}` : "Not yet set"}</p>
            <hr />
            <h3>Required skills</h3>
            <div className="job-chips selected">{form.skills.map((s) => <span key={s}>{s}</span>)}</div>
            <hr />
            <h3>Location & Work Preferences</h3>
            <p>{form.workType}{form.country ? ` · ${form.country}` : ""}</p>
          </section>
          <button className="job-publish" onClick={() => onNavigate("projects")}>Back to Projects</button>
        </div>
        <button className="help">?</button>
      </div>
    );
  }

  return (
    <div className="app">
      <Header user={user} onNavigate={onNavigate} onLogout={onLogout} />

      <main className="job-wizard">
        <div className="job-progress-heading">
          <strong>{step + 1}/9</strong> <span>{steps[step]}</span>
        </div>
        <div className="job-progress">
          {steps.map((item, index) => (
            <span key={item} className={index <= step ? "done" : ""} />
          ))}
        </div>

        {step === 1 && (
          <button type="button" className="job-demo" onClick={loadDemo}>
            Load demo job
          </button>
        )}

        <section className="job-step-content">
          {renderStep()}
          {error && <p className="job-error">{error}</p>}
        </section>

        <div className="job-footer">
          <button type="button" className="job-back" onClick={step === 0 ? () => onNavigate("projects") : back}>
            Back
          </button>
          {step < 8 ? (
            <button type="button" className="job-continue" onClick={next}>
              Continue: {steps[step + 1]}
            </button>
          ) : (
            <button type="button" className="job-continue" onClick={publishJob}>
              Publish Listing
            </button>
          )}
        </div>
      </main>
      <button className="help">?</button>
    </div>
  );
}
