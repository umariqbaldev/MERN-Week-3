import { useState, useRef } from "react";
import { Button, Card, Input, Spinner } from "./kit";

/**
 * KitShowcase — Interactive demo of all four kit components
 * with their variant props and Tailwind hover/focus states.
 */
export function KitShowcase() {
  const [inputValue, setInputValue] = useState("");
  const [inputError, setInputError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleValidate = () => {
    if (!inputValue.trim()) {
      setInputError("This field is required");
    } else if (inputValue.length < 3) {
      setInputError("Must be at least 3 characters");
    } else {
      setInputError("");
    }
  };

  return (
    <div className="space-y-8">
      {/* ── BUTTONS ── */}
      <Card variant="bordered" title="Button Variants">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Hover over buttons to see color transitions. Tab to see focus ring states.
          </p>
        </div>
      </Card>

      {/* ── CARDS ── */}
      <div>
        <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
          Card Variants
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card variant="default" title="Default">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              No border, no shadow. Clean flat look.
            </p>
          </Card>
          <Card variant="bordered" title="Bordered">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              2px border for clear separation.
            </p>
          </Card>
          <Card variant="elevated" title="Elevated">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Shadow on hover for depth. Try hovering!
            </p>
          </Card>
        </div>
      </div>

      {/* ── INPUTS ── */}
      <Card variant="bordered" title="Input Variants">
        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            variant="default"
            label="Default"
            placeholder="Type here…"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            error={inputError}
            ref={inputRef}
          />
          <Input
            variant="filled"
            label="Filled"
            placeholder="Filled variant"
          />
          <Input
            variant="flushed"
            label="Flushed"
            placeholder="Bottom border only"
          />
        </div>
        <div className="mt-3 flex gap-3">
          <Button variant="primary" size="sm" onClick={handleValidate}>
            Validate first input
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => inputRef.current?.focus()}
          >
            Focus first input (via ref)
          </Button>
        </div>
      </Card>

      {/* ── SPINNERS ── */}
      <Card variant="bordered" title="Spinner Variants">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <Spinner size="sm" color="blue" />
            <span className="text-xs text-gray-500">sm / blue</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Spinner size="md" color="blue" />
            <span className="text-xs text-gray-500">md / blue</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Spinner size="lg" color="blue" />
            <span className="text-xs text-gray-500">lg / blue</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Spinner size="md" color="gray" />
            <span className="text-xs text-gray-500">md / gray</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-lg bg-gray-800 p-3">
            <Spinner size="md" color="white" />
            <span className="text-xs text-gray-400">md / white</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
