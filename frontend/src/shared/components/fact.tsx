import type { ReactNode } from "react";

type FactProps = {
  label: string;
  children: ReactNode;
};

export function Fact({ label, children }: FactProps) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </>
  );
}
