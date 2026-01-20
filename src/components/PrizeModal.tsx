import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  title: string;
  subtitle?: string;
  percentOff: number;
  onClose: () => void;
  onApply: () => void;
};

export default function PrizeModal({
  open,
  title,
  subtitle,
  percentOff,
  onClose,
  onApply,
}: Props) {
  const canApply = percentOff > 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            initial={{ scale: 0.9, y: 10, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 10, opacity: 0 }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-semibold text-gray-900">Result</h2>
            <p className="mt-2 text-lg font-bold text-gray-900">{title}</p>
            {subtitle && <p className="mt-1 text-gray-600">{subtitle}</p>}

            <div className="mt-6 flex gap-3">
              <button
                className="flex-1 rounded-xl bg-gray-100 px-4 py-2 font-semibold text-gray-900 hover:bg-gray-200"
                onClick={onClose}
              >
                Close
              </button>

              <button
                className="flex-1 rounded-xl bg-black px-4 py-2 font-semibold text-white disabled:opacity-50"
                onClick={onApply}
                disabled={!canApply}
              >
                Apply to cart
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
