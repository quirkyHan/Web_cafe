function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-xs bg-espresso-800 text-latte-100 px-4 py-3 rounded-lg shadow-lg">
      <p className="">{message}</p>
    </div>
  );
}

export default Toast;
