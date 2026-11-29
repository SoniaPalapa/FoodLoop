import { CheckCircle2, HeartHandshake, Store } from 'lucide-react';
import './RoleSelector.css';

const ROLE_OPTIONS = [
  {
    value: 'Donor',
    title: 'Donor',
    description: 'Restaurants, grocers & individuals sharing surplus food',
    icon: Store,
  },
  {
    value: 'Receiver',
    title: 'Receiver',
    description: 'NGOs & community members claiming available food',
    icon: HeartHandshake,
  },
];

function RoleSelector({ selectedRole, onChange, error, idPrefix = 'role' }) {
  return (
    <fieldset className="role-fieldset">
      <legend className="role-legend">Select Your Role</legend>

      <div className="role-grid">
        {ROLE_OPTIONS.map((option) => {
          const IconComponent = option.icon;
          const isSelected = selectedRole === option.value;
          const inputId = `${idPrefix}-${option.value.toLowerCase()}`;

          return (
            <label
              key={option.value}
              htmlFor={inputId}
              className={`role-card ${isSelected ? 'is-selected' : ''}`}
            >
              <input
                id={inputId}
                type="radio"
                name={`${idPrefix}-selection`}
                value={option.value}
                checked={isSelected}
                onChange={() => onChange(option.value)}
                className="role-radio-input"
              />

              <div className="role-card-header">
                <span className="role-card-icon" aria-hidden="true">
                  <IconComponent size={19} />
                </span>
                <span className="role-card-title">{option.title}</span>
                {isSelected && (
                  <CheckCircle2
                    size={18}
                    className="role-card-check"
                    aria-hidden="true"
                  />
                )}
              </div>

              <span className="role-card-desc">{option.description}</span>
            </label>
          );
        })}
      </div>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default RoleSelector;