import { useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icons";

interface Step {
  title: string;
  content: ReactNode;
  action: string;
  disabled?: boolean;
}

function Walkthrough({ theme, steps, reset }: { theme: "night" | "day"; steps: Step[]; reset: () => void }) {
  const [step, setStep] = useState(0);
  const next = useRef<HTMLButtonElement>(null);
  const { title, content, action, disabled } = steps[step];
  const last = step === steps.length - 1;
  function restart() {
    reset();
    setStep(0);
  }
  return (
    <section className={"work-example " + theme} aria-label="Interactive example">
      <div className="example-line">
        Interactive demo{" "}
        <span className="counter">
          {step + 1} / {steps.length}
        </span>
        <button className="reset-step" onClick={restart} aria-label="Restart demo">
          <Icon name="reset" />
        </button>
      </div>
      <h3 className="step-title" aria-live="polite">
        {title}
      </h3>
      <div className="step-window" key={step}>
        <div className={step === 0 ? "demo-step" : "demo-step changed"}>{content}</div>
      </div>
      <div className="step-controls">
        <button
          className="back-step"
          hidden={step === 0 || last}
          aria-label="Previous step"
          onClick={() => {
            setStep(step - 1);
            if (step === 1) next.current?.focus({ preventScroll: true });
          }}
        >
          <Icon name="go-work" />
        </button>
        <button
          className="work-action"
          ref={next}
          disabled={disabled}
          onClick={() => (last ? restart() : setStep(step + 1))}
        >
          {action}
        </button>
      </div>
      <div className="work-disclaimer">Simulated with sample data</div>
    </section>
  );
}

const guests = [
  {
    name: "Mayha",
    message: "My train gets in at 10. Could I check in at noon instead of 3?",
    request: "Early check-in at noon.",
  },
  {
    name: "Leo",
    message: "I’m a light sleeper. Is there a room away from the elevators?",
    request: "A quiet room away from the elevators.",
  },
];
const initialRequests = guests.map((guest) => guest.request);

export function GuestRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [editedEmail, setEditedEmail] = useState<string | null>(null);
  const draft =
    editedEmail ??
    `Hi, could you arrange the following?\n\n${guests.map(({ name }, i) => name + ": " + requests[i].trim()).join("\n")}\n\nThanks!`;
  return (
    <Walkthrough
      theme="night"
      reset={() => {
        setRequests(initialRequests);
        setEditedEmail(null);
      }}
      steps={[
        {
          title: "Two guest requests",
          action: "Extract requests with AI",
          content: guests.map((guest) => (
            <div className="paper" key={guest.name}>
              <b>{guest.name}</b>
              <p>{guest.message}</p>
            </div>
          )),
        },
        {
          title: "Check the requests",
          action: "Preview email",
          disabled: requests.some((value) => !value.trim()),
          content: guests.map(({ name }, i) => (
            <label className="paper" key={name}>
              {name}
              <textarea
                rows={2}
                maxLength={120}
                value={requests[i]}
                onChange={(event) => {
                  setRequests(requests.map((current, j) => (j === i ? event.target.value : current)));
                  setEditedEmail(null);
                }}
              />
            </label>
          )),
        },
        {
          title: "Review supplier email",
          action: "Simulate send",
          disabled: !draft.trim(),
          content: (
            <label className="paper mail-preview">
              To: Hotel reservations
              <textarea
                aria-label="Email to the hotel"
                rows={7}
                maxLength={650}
                value={draft}
                onChange={(event) => setEditedEmail(event.target.value)}
              />
            </label>
          ),
        },
        {
          title: "Send simulated",
          action: "Start over",
          content: (
            <div className="paper">
              <b>Requests reviewed</b>
              <p>In Planned, the hotel would receive the requests you reviewed. No email was sent in this demo.</p>
            </div>
          ),
        },
      ]}
    />
  );
}

const services = [
  {
    name: "Pipedrive",
    category: "Sales",
    icon: "P",
    question: "What’s the latest deal for Maple Studio?",
    answer: "Maple Studio · $4,800 · Proposal sent",
  },
  {
    name: "Chatwoot",
    category: "Support",
    icon: (
      <svg viewBox="0 0 24 24">
        <path fill="currentColor" stroke="none" d="M21 12a9 9 0 1 0-9 9h9Z" />
      </svg>
    ),
    question: "What did Maple Studio last ask us?",
    answer: "“Could you send us a quote for 12 seats?”",
  },
  {
    name: "Apify",
    category: "Web data",
    icon: (
      <svg viewBox="0 0 24 24" stroke="none">
        <path fill="#f66f38" d="M3 3h17l-6 8H3z" />
        <path fill="#78cd9a" d="M3 13h10l-5 8H3z" />
        <path fill="#6c9ff8" d="M21 6v15H10z" />
      </svg>
    ),
    question: "Find the ticket prices on the event page.",
    answer: "Early bird · $35  /  General admission · $50",
  },
];

export function IntegrationsHub() {
  const [selected, select] = useState(services[0]);
  return (
    <Walkthrough
      theme="day"
      reset={() => select(services[0])}
      steps={[
        {
          title: "Integrations Hub",
          action: "Add " + selected.name + " to agent",
          content: (
            <div className="paper hub-list" role="group" aria-label="Choose an integration">
              {services.map((service) => (
                <button key={service.name} aria-pressed={service === selected} onClick={() => select(service)}>
                  <i aria-hidden="true">{service.icon}</i>
                  {service.name}
                  <small>{service.category}</small>
                </button>
              ))}
            </div>
          ),
        },
        {
          title: "Ask your agent",
          action: "Run agent",
          content: (
            <div className="paper">
              <b>{selected.name} added</b>
              <p>{selected.question}</p>
            </div>
          ),
        },
        {
          title: "Agent response",
          action: "Try another tool",
          content: (
            <>
              <div className="paper">
                <b>You</b>
                <p>{selected.question}</p>
              </div>
              <div className="paper">
                <b>Agent · {selected.name}</b>
                <p>{selected.answer}</p>
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
