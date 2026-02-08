export default function Cancel() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 p-10">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h2 className="text-3xl font-bold text-red-600 mb-4">
          Payment Cancelled ❌
        </h2>
        <p className="text-gray-700">
          لم يتم إتمام الدفع، يمكنك العودة وإعادة المحاولة.
        </p>
      </div>
    </div>
  );
}
