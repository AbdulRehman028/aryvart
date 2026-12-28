"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";

/** A styled listbox that follows the ARIA select-only combobox pattern. */
export function Select({
  label,
  name,
  placeholder,
  hint,
  options,
  initial = "",
}: {
  label: string;
  name: string;
  placeholder: string;
  hint: string;
  options: { value: string; label: string }[];
  initial?: string;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(initial);
  const [open, setOpen] = useState(false);
  const [asked, setMissing] = useState(false);
  const missing = asked && !value;
  const chosen = options.findIndex((item) => item.value === value);
  const [marked, setMarked] = useState(Math.max(0, chosen));

  useEffect(() => {
    const form = field.current?.form;
    const reset = () => {
      setValue(initial);
      setMissing(false);
    };
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [initial]);
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const show = (index = Math.max(0, chosen)) => {
    setMarked(index);
    setOpen(true);
  };
  const choose = (index: number) => {
    setValue(options[index].value);
    setMissing(false);
    setOpen(false);
    button.current?.focus();
  };
  const keys = (event: React.KeyboardEvent) => {
    const last = options.length - 1;
    const { key } = event;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) show();
      else if (key === "Home") show(0);
      else if (key === "End") show(last);
      else return;
    } else if (key === "ArrowDown") setMarked(Math.min(last, marked + 1));
    else if (key === "ArrowUp") setMarked(Math.max(0, marked - 1));
    else if (key === "Home") setMarked(0);
    else if (key === "End") setMarked(last);
    else if (key === "Enter" || key === " ") choose(marked);
    else if (key === "Escape") setOpen(false);
    else {
      if (key === "Tab") setValue(options[marked].value);
      if (key === "Tab") setOpen(false);
      if (key === "Tab" || key.length > 1) return;
      const found = options.findIndex((item) =>
        item.label.toLowerCase().startsWith(key.toLowerCase()),
      );
      if (found >= 0) setMarked(found);
    }
    event.preventDefault();
  };
  return (
    <div className="select" ref={root}>
      <span id={`${id}-label`} onClick={() => button.current?.focus()}>
        {label}
      </span>
      <button
        ref={button}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? `${id}-${marked}` : undefined}
        aria-invalid={missing || undefined}
        aria-describedby={missing ? `${id}-hint` : undefined}
        aria-required="true"
        className={value ? "" : "is-empty"}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={keys}
      >
        {options[chosen]?.label ?? placeholder}
        <Icon name="chevron" />
      </button>
      {/* Carries the value, and lets the browser enforce the choice. */}
      <input
        ref={field}
        className="select-value"
        name={name}
        value={value}
        onChange={() => {}}
        onInvalid={(event) => {
          event.preventDefault();
          setMissing(true);
          const first = field.current?.form?.querySelector(
            ":invalid:not(fieldset)",
          );
          // The browser focuses the next empty field after this event, so wait.
          if (first === field.current)
            requestAnimationFrame(() => button.current?.focus());
        }}
        required
        tabIndex={-1}
        aria-hidden="true"
      />
      <ul
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        hidden={!open}
      >
        {options.map((item, index) => (
          <li
            key={item.value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === chosen}
            className={index === marked ? "is-marked" : ""}
            onPointerMove={() => setMarked(index)}
            onClick={() => choose(index)}
          >
            {item.label}
            {index === chosen && <Icon name="check" />}
          </li>
        ))}
      </ul>
      {missing && (
        <small id={`${id}-hint`} role="status">
          {hint}
        </small>
      )}
    </div>
  );
}
