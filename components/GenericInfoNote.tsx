export function GenericInfoNote({ message }: { message: string }) {
  return (
    <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
      <p className="text-sm text-blue-800">
        <strong>Note:</strong> {message}
      </p>
    </div>
  );
}
