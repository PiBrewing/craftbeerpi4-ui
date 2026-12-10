import { describe, expect, it } from "vitest";
import { renderWithTheme, screen } from "../../test-utils";
import PropsEdit, { initialProps } from "./PropsEdit";

describe("PropsEdit and initialProps", () => {
  it("seeds initialProps from default_value including explicit 0", () => {
    const config = [
      { label: "Power", type: "number", default_value: 0 },
      { label: "Temp", type: "number", default_value: 65 },
      { label: "Note", type: "text" },
      { label: "Blank", type: "number", default_value: null },
    ];
    expect(initialProps(config)).toEqual({ Power: 0, Temp: 65 });
  });

  it("renders controlled numeric values including 0 from data prop", () => {
    const config = [
      { label: "Power", type: "number", description: "Power Setting [0-100]" },
    ];
    renderWithTheme(
      <PropsEdit config={config} data={{ Power: 0 }} onChange={() => {}} />
    );
    const input = screen.getByLabelText("Power");
    expect(input).toHaveValue(0);
  });

  it("renders blank controlled input when value is omitted", () => {
    const config = [
      { label: "Power", type: "number", description: "Power Setting [0-100]" },
    ];
    renderWithTheme(
      <PropsEdit config={config} data={{}} onChange={() => {}} />
    );
    const input = screen.getByLabelText("Power");
    expect(input).toHaveValue(null);
  });
});
