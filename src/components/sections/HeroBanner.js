import Button from "@/components/Button";
import Image from "next/image";

const COLORS = {
  background: "#EF7F1B38",
  panel: "#9D750361",
};

export default function HeroBanner() {
  return (
    <section className="py-16" style={{ backgroundColor: COLORS.background }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-6 items-stretch min-h-[600px]">
          {/* Left Panel */}
          <div
            className="px-16 py-20 flex flex-col justify-center"
            style={{ backgroundColor: COLORS.panel }}
          >
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-6xl lg:text-5xl font-bold text-gray-900 tracking-wide leading-tight">
                  LINEN SAREE
                </h1>
                <h2 className="text-5xl font-bold text-gray-900 tracking-wide leading-tight">
                  IKAT PRINT
                </h2>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed max-w-lg">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis.
              </p>
              <div className="pt-8">
                <Button
                  className="border-2 border-gray-900 text-white hover:bg-gray-900 hover:text-white hover:scale-105 hover:shadow-xl px-12 py-4 text-xl font-semibold rounded-lg transition-all duration-300 ease-in-out transform"
                  style={{ backgroundColor: COLORS.panel }}
                >
                  Shop Now
                </Button>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="relative bg-white">
            <Image
              src="/Banner14.jpg"
              alt="Linen Saree with Ikat Print"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
