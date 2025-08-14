interface SpacerComponentProps {
  height?: string;
}

export function SpacerComponent({ height = '20px' }: SpacerComponentProps) {
  return (
    <div 
      style={{ height }}
      className="w-full bg-transparent"
      data-testid="spacer-component"
    />
  );
}
