export default function TransferModal({
  isDark,
  recipient,
  setRecipient,
  transferAmount,
  setTransferAmount,
  handleTransfer,
  setShowTransferModal
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div
        className={`p-8 rounded-3xl w-full max-w-md ${
          isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}
      >
        <h3 className="text-xl font-bold mb-6 text-center">Send Money</h3>

        {/* Recipient Input */}
        <input
          value={recipient}
          onChange={e => setRecipient(e.target.value)}
          placeholder="Recipient"
          className={`w-full mb-4 p-3 rounded-lg outline-none border
            ${isDark
              ? 'bg-gray-900 text-white placeholder-gray-400 border-gray-600'
              : 'bg-white text-black placeholder-gray-500 border-gray-300'
            }`}
        />

        {/* Amount Input */}
        <input
          type="number"
          value={transferAmount}
          onChange={e => setTransferAmount(e.target.value)}
          placeholder="Amount"
          className={`w-full mb-6 p-3 rounded-lg outline-none border
            ${isDark
              ? 'bg-gray-900 text-white placeholder-gray-400 border-gray-600'
              : 'bg-white text-black placeholder-gray-500 border-gray-300'
            }`}
        />

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => setShowTransferModal(false)}
            className="px-4 py-2 rounded-lg border border-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            Cancel
          </button>

          <button
            onClick={handleTransfer}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
