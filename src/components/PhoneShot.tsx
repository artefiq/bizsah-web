/** Screenshot aplikasi (WebP dari /public/screens) di dalam bingkai iPhone yang digambar dengan CSS. */
export function PhoneShot({ name, label, className = "", eager = false }: { name: string; label: string; className?: string; eager?: boolean }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative rounded-[2.6rem] bg-[#1a1012] p-[9px] shadow-[0_30px_60px_-20px_var(--shadow),0_0_0_1px_rgba(255,255,255,0.08)_inset]">
        <div className="relative aspect-[1206/2622] overflow-hidden rounded-[2.1rem] bg-blush">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/screens/${name}.webp`}
            alt={label}
            width={600}
            height={1305}
            className="absolute inset-0 h-full w-full object-cover"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
