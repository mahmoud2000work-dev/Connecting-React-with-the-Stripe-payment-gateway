export default function Success() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-10">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          Payment Successful ✅
        </h2>
        <p className="text-gray-700">
          شكراً على الشراء! سيتم إرسال تفاصيل الطلب إلى بريدك الإلكتروني.
        </p>
      </div>
    </div>
  );
}
