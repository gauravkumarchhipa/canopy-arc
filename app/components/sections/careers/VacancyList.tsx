"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Heading from "../../ui/Heading";
import Button from "../../ui/Button";
import ArrowIcon from "../../ui/ArrowIcon";
import type { Vacancy } from "../../../content/pages/careers/vacancies";

type Props = {
  vacancies: Vacancy[];
  onApply: (roleId: string) => void;
};

export default function VacancyList({ vacancies, onApply }: Props) {
  const [expanded, setExpanded] = useState<string | null>(vacancies[0]?.id ?? null);

  if (vacancies.length === 0) return <p className="careers-empty">There are no open roles at the moment.</p>;

  return (
    <ul className="careers-roles">
      {vacancies.map((role) => {
        const isOpen = expanded === role.id;
        const detailsId = `career-details-${role.id}`;

        return (
          <li key={role.id} className="careers-role" data-open={isOpen}>
            <Heading level={3}>
              <Button
                id={`career-role-${role.id}`}
                aria-expanded={isOpen}
                aria-controls={detailsId}
                variant="unstyled"
                className="careers-role-toggle"
                onClick={() => setExpanded(isOpen ? null : role.id)}
              >
                <span>
                  <span className="careers-role-title">{role.title}</span>
                  <span className="careers-role-meta">{role.department} · {role.type} · {role.location}</span>
                </span>
                <span className="careers-role-icon" aria-hidden="true">
                  {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </Button>
            </Heading>

            <div id={detailsId} className="careers-role-detail" hidden={!isOpen}>
              <p>{role.description}</p>
              {role.tags.length > 0 && (
                <ul className="careers-role-tags" aria-label="Relevant skills">
                  {role.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              )}
              <Button variant="unstyled" className="careers-text-link" onClick={() => onApply(role.id)}>
                Apply for this role <ArrowIcon />
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
