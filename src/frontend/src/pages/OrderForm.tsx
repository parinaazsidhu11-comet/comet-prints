import { ExternalBlob } from "@caffeineai/object-storage";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  FileText,
  Minus,
  Package,
  Plus,
  Sparkles,
  User,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { Button } from "../components/Button";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { useListProducts, usePlaceOrder } from "../hooks/useBackend";
import { SAMPLE_PRODUCTS } from "../types";
import type { Product, ProductWithWeight } from "../types";

// ── Types ──────────────────────────────────────────────────────────────────────

interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
}

const TOTAL_STEPS = 4;
const STEP_LABELS = ["Your Details", "Choose Paper", "Upload & Qty", "Summary"];

// ── Step Progress Indicator ────────────────────────────────────────────────────

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEP_LABELS.map((label, i) => {
        const step = i + 1;
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-display font-bold transition-smooth ${
                  isCompleted
                    ? "bg-primary text-primary-foreground"
                    : isActive
                      ? "bg-accent text-accent-foreground shadow-premium ring-4 ring-accent/20"
                      : "bg-muted text-muted-foreground"
                }`}
                aria-current={isActive ? "step" : undefined}
              >
                {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : step}
              </div>
              <span
                className={`text-xs font-semibold whitespace-nowrap hidden sm:block ${isActive ? "text-accent" : isCompleted ? "text-primary" : "text-muted-foreground"}`}
              >
                {label}
              </span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div
                className={`h-0.5 w-10 sm:w-14 mx-1 sm:mx-2 mb-5 transition-smooth ${isCompleted ? "bg-primary" : "bg-border"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Step 1 — Customer Details ──────────────────────────────────────────────────

function StepDetails({
  data,
  onChange,
}: {
  data: CustomerDetails;
  onChange: (d: CustomerDetails) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-foreground mb-1">
          Your Details
        </h2>
        <p className="text-sm text-muted-foreground">
          Tell us where to deliver your prints.
        </p>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="input-name"
          className="text-sm font-semibold text-foreground flex items-center gap-1.5"
        >
          <User className="h-3.5 w-3.5 text-accent" />
          Full Name
        </label>
        <input
          id="input-name"
          type="text"
          value={data.name}
          placeholder="Rahul Sharma"
          onChange={(e) => onChange({ ...data, name: e.target.value })}
          className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          data-ocid="form-input-name"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="input-phone"
          className="text-sm font-semibold text-foreground flex items-center gap-1.5"
        >
          <Zap className="h-3.5 w-3.5 text-accent" />
          Phone Number
        </label>
        <input
          id="input-phone"
          type="tel"
          value={data.phone}
          placeholder="+91 98765 43210"
          onChange={(e) => onChange({ ...data, phone: e.target.value })}
          className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          data-ocid="form-input-phone"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="input-address"
          className="text-sm font-semibold text-foreground flex items-center gap-1.5"
        >
          <Package className="h-3.5 w-3.5 text-accent" />
          Delivery Address
        </label>
        <input
          id="input-address"
          type="text"
          value={data.address}
          placeholder="12 MG Road, Bengaluru, Karnataka 560001"
          onChange={(e) => onChange({ ...data, address: e.target.value })}
          className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          data-ocid="form-input-address"
          required
        />
      </div>
    </div>
  );
}

// ── Step 2 — Choose Paper ──────────────────────────────────────────────────────

const CATEGORY_EMOJI: Record<string, string> = {
  standard: "📄",
  premium: "✨",
  photo: "🖼️",
  specialty: "🎨",
  eco: "🌿",
};

function PaperCard({
  product,
  selected,
  onSelect,
}: {
  product: ProductWithWeight;
  selected: boolean;
  onSelect: () => void;
}) {
  const catKey = product.category.toString().toLowerCase();
  const emoji = CATEGORY_EMOJI[catKey] ?? "📄";
  const gsm = product.weight;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      data-ocid={`paper-card-${catKey}`}
      className={`relative w-full text-left rounded-2xl p-4 border-2 transition-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        selected
          ? "border-accent bg-accent/5 shadow-premium"
          : "border-border bg-card hover:border-primary/40 hover:shadow-subtle"
      }`}
    >
      {selected && (
        <span className="absolute top-2.5 right-2.5 h-6 w-6 rounded-full bg-accent flex items-center justify-center">
          <CheckCircle2 className="h-4 w-4 text-accent-foreground" />
        </span>
      )}
      <div className="text-2xl mb-2">{emoji}</div>
      <div className="flex items-center gap-1.5 flex-wrap mb-0.5 pr-6">
        <h3 className="font-display font-bold text-sm text-foreground">
          {product.name}
        </h3>
        {gsm != null && (
          <span
            className="inline-flex items-center text-xs font-bold px-1.5 py-0.5 rounded-full border leading-none"
            style={{
              background: "oklch(0.72 0.18 70 / 0.15)",
              color: "oklch(0.52 0.2 65)",
              borderColor: "oklch(0.72 0.18 70 / 0.4)",
            }}
          >
            {gsm} GSM
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
        {product.description}
      </p>
      <p className="font-display font-bold text-accent text-sm">
        ₹{(Number(product.pricePerSheet) / 100).toFixed(0)}
        <span className="text-xs font-normal text-muted-foreground">
          {" "}
          / sheet
        </span>
      </p>
    </button>
  );
}

function StepChoosePaper({
  products,
  selectedId,
  onSelect,
}: {
  products: ProductWithWeight[];
  selectedId: bigint | null;
  onSelect: (p: ProductWithWeight) => void;
}) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-foreground mb-1">
          Choose Your Paper
        </h2>
        <p className="text-sm text-muted-foreground">
          Premium paper for every print need.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-1">
        {products.map((p) => (
          <PaperCard
            key={p.id.toString()}
            product={p}
            selected={selectedId === p.id}
            onSelect={() => onSelect(p)}
          />
        ))}
      </div>
    </div>
  );
}

// ── Step 3 — Upload & Quantity ─────────────────────────────────────────────────

function UploadZone({
  file,
  onFile,
  uploadProgress,
}: {
  file: File | null;
  onFile: (f: File) => void;
  uploadProgress: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) onFile(dropped);
    },
    [onFile],
  );

  return (
    <label
      htmlFor="file-upload"
      className={`flex flex-col items-center justify-center gap-3 w-full h-44 rounded-2xl border-2 border-dashed cursor-pointer transition-smooth ${
        dragging
          ? "border-accent bg-accent/10"
          : file
            ? "border-primary bg-primary/5"
            : "border-border bg-muted/30 hover:border-primary/60 hover:bg-muted/50"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      data-ocid="file-upload-zone"
    >
      <input
        id="file-upload"
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
      {file ? (
        <>
          <FileText className="h-10 w-10 text-primary" />
          <div className="text-center px-4">
            <p className="font-semibold text-foreground text-sm truncate max-w-[200px]">
              {file.name}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {(file.size / 1024).toFixed(1)} KB · tap to change
            </p>
          </div>
          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="w-full max-w-[180px] bg-border rounded-full h-1.5">
              <div
                className="bg-accent h-1.5 rounded-full transition-smooth"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}
        </>
      ) : (
        <>
          <CloudUpload className="h-10 w-10 text-muted-foreground" />
          <div className="text-center px-4">
            <p className="font-semibold text-foreground text-sm">
              Drop your file here
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              PDF, JPG or PNG · up to 20 MB
            </p>
          </div>
        </>
      )}
    </label>
  );
}

function QuantityStepper({
  quantity,
  onChange,
}: {
  quantity: number;
  onChange: (q: number) => void;
}) {
  return (
    <div className="flex items-center gap-4 mt-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
        data-ocid="qty-decrease"
        className="h-10 w-10 rounded-xl border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 transition-smooth"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className="font-display font-bold text-2xl text-foreground min-w-[2.5rem] text-center tabular-nums"
        data-ocid="qty-display"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(500, quantity + 1))}
        aria-label="Increase quantity"
        data-ocid="qty-increase"
        className="h-10 w-10 rounded-xl border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted transition-smooth"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function StepUpload({
  file,
  onFile,
  quantity,
  onQuantity,
  uploadProgress,
}: {
  file: File | null;
  onFile: (f: File) => void;
  quantity: number;
  onQuantity: (q: number) => void;
  uploadProgress: number;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-1">
          Upload &amp; Quantity
        </h2>
        <p className="text-sm text-muted-foreground">
          Upload your file and choose how many copies.
        </p>
      </div>

      <UploadZone file={file} onFile={onFile} uploadProgress={uploadProgress} />

      <fieldset className="space-y-2 border-0 p-0 m-0">
        <legend className="text-sm font-semibold text-foreground">
          Number of Copies
        </legend>
        <QuantityStepper quantity={quantity} onChange={onQuantity} />
      </fieldset>

      <div className="flex items-center gap-3 bg-accent/10 border border-accent/30 rounded-2xl px-5 py-4">
        <Zap className="h-5 w-5 text-accent fill-accent flex-shrink-0" />
        <div>
          <p className="font-display font-bold text-foreground text-sm">
            Estimated delivery: 15–30 min
          </p>
          <p className="text-xs text-muted-foreground">
            Your order will be printed and delivered lightning-fast.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Step 4 — Order Summary ─────────────────────────────────────────────────────

function SummaryRow({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex justify-between items-start gap-4 py-2.5 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground shrink-0">{label}</span>
      <span
        className={`text-sm font-semibold text-right break-words min-w-0 ${accent ? "text-accent font-bold text-base" : "text-foreground"}`}
      >
        {value}
      </span>
    </div>
  );
}

function StepSummary({
  details,
  product,
  quantity,
  file,
  submitting,
  onSubmit,
}: {
  details: CustomerDetails;
  product: ProductWithWeight | null;
  quantity: number;
  file: File | null;
  submitting: boolean;
  onSubmit: () => void;
}) {
  const total = product ? Number(product.pricePerSheet) * quantity : 0;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-1">
          Order Summary
        </h2>
        <p className="text-sm text-muted-foreground">
          Review your order before confirming.
        </p>
      </div>

      <div className="bg-muted/40 rounded-2xl border border-border px-5 py-1">
        <SummaryRow label="Name" value={details.name} />
        <SummaryRow label="Phone" value={details.phone} />
        <SummaryRow label="Deliver to" value={details.address} />
        <SummaryRow label="Paper" value={product?.name ?? "—"} />
        <SummaryRow label="File" value={file?.name ?? "—"} />
        <SummaryRow label="Copies" value={`${quantity} sheets`} />
        <SummaryRow
          label="Total"
          value={`₹${(total / 100).toFixed(2)}`}
          accent
        />
      </div>

      <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-2xl px-5 py-4">
        <Zap className="h-5 w-5 text-accent fill-accent flex-shrink-0" />
        <p className="text-sm font-semibold text-foreground">
          Estimated delivery: <span className="text-accent">15–30 minutes</span>
        </p>
      </div>

      <Button
        variant="hero"
        size="lg"
        className="w-full"
        onClick={onSubmit}
        disabled={submitting}
        loading={submitting}
        data-ocid="order-confirm-btn"
      >
        <Sparkles className="h-4 w-4" />
        Confirm Order
      </Button>
    </div>
  );
}

// ── Login Prompt ───────────────────────────────────────────────────────────────

function LoginPrompt({
  onLogin,
  loading,
}: {
  onLogin: () => void;
  loading: boolean;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-sm"
      >
        <div className="h-16 w-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
          <User className="h-8 w-8 text-accent" />
        </div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-2">
          Sign in to continue
        </h2>
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
          You need to be signed in to place an order. It only takes a second.
        </p>
        <Button
          variant="cta"
          size="lg"
          className="w-full"
          onClick={onLogin}
          loading={loading}
          data-ocid="login-prompt-btn"
        >
          <Zap className="h-4 w-4" />
          Sign In with Internet Identity
        </Button>
      </motion.div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function OrderForm() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const { data: backendProducts, isLoading: productsLoading } =
    useListProducts();
  const placeOrder = usePlaceOrder();

  const [step, setStep] = useState(1);
  const [details, setDetails] = useState<CustomerDetails>({
    name: "",
    phone: "",
    address: "",
  });
  const [selectedProduct, setSelectedProduct] =
    useState<ProductWithWeight | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Use backend products or fall back to sample data
  const allProducts: ProductWithWeight[] =
    backendProducts && backendProducts.length > 0
      ? (backendProducts as ProductWithWeight[])
      : SAMPLE_PRODUCTS.map((p, i) => ({ ...p, id: BigInt(i + 1) }));

  const canAdvance = (): boolean => {
    if (step === 1)
      return !!(
        details.name.trim() &&
        details.phone.trim() &&
        details.address.trim()
      );
    if (step === 2) return selectedProduct !== null;
    if (step === 3) return file !== null;
    return true;
  };

  const handleNext = () => {
    setError(null);
    if (!canAdvance()) {
      if (step === 1) setError("Please fill in all required fields.");
      else if (step === 2) setError("Please select a paper type.");
      else if (step === 3) setError("Please upload your print file.");
      return;
    }
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    if (!selectedProduct || !file) return;
    setError(null);
    setSubmitting(true);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });
      const printFileRef = blob.getDirectURL();

      const result = await placeOrder.mutateAsync({
        customerName: details.name.trim(),
        phone: details.phone.trim(),
        deliveryAddress: details.address.trim(),
        productId: selectedProduct.id,
        quantity: BigInt(quantity),
        printFileRef,
      });

      navigate({
        to: "/orders/$id",
        params: { id: result.id.toString() },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return <LoginPrompt onLogin={login} loading={isLoggingIn} />;
  }

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-background py-10 px-4">
      <div className="max-w-xl mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-widest">
            <Zap className="h-3 w-3 fill-accent" />
            Delivered in minutes
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground tracking-tight">
            Place Your Order
          </h1>
          <p className="text-muted-foreground text-sm mt-2">
            Premium prints. Lightning speed. Right to your door.
          </p>
        </motion.div>

        <StepIndicator currentStep={step} />

        {/* Form card */}
        <div className="bg-card rounded-3xl border border-border shadow-premium p-6 sm:p-8">
          {productsLoading && step === 2 ? (
            <div className="flex items-center justify-center h-48">
              <LoadingSpinner />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -28 }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              >
                {step === 1 && (
                  <StepDetails data={details} onChange={setDetails} />
                )}
                {step === 2 && (
                  <StepChoosePaper
                    products={allProducts}
                    selectedId={selectedProduct?.id ?? null}
                    onSelect={setSelectedProduct}
                  />
                )}
                {step === 3 && (
                  <StepUpload
                    file={file}
                    onFile={setFile}
                    quantity={quantity}
                    onQuantity={setQuantity}
                    uploadProgress={uploadProgress}
                  />
                )}
                {step === 4 && (
                  <StepSummary
                    details={details}
                    product={selectedProduct}
                    quantity={quantity}
                    file={file}
                    submitting={submitting}
                    onSubmit={handleSubmit}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Error message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-start gap-3 bg-destructive/10 border border-destructive/30 text-destructive rounded-xl px-4 py-3 text-sm"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Navigation buttons */}
          <div
            className={`mt-8 flex gap-3 ${step === 1 ? "justify-end" : "justify-between"}`}
          >
            {step > 1 && (
              <Button
                variant="outline"
                size="md"
                onClick={handleBack}
                disabled={submitting}
                data-ocid="form-back-btn"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}
            {step < TOTAL_STEPS && (
              <Button
                variant="cta"
                size="md"
                onClick={handleNext}
                data-ocid="form-next-btn"
              >
                Continue
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-5">
          Step {step} of {TOTAL_STEPS}
        </p>
      </div>
    </section>
  );
}
