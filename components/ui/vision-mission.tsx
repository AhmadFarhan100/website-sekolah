"use client";

import { motion } from "framer-motion";

const missions = [
  {
    number: "01",
    title: "Pendidikan Berkualitas",
    description:
      "Menyelenggarakan pendidikan berkualitas yang mengintegrasikan ilmu pengetahuan umum dengan nilai-nilai Islam.",
  },
  {
    number: "02",
    title: "Pembinaan Akhlak",
    description:
      "Membina peserta didik agar memiliki akhlak mulia, berbudi pekerti luhur, dan berkepribadian Islam.",
  },
  {
    number: "03",
    title: "Pengembangan Potensi",
    description:
      "Mengembangkan potensi peserta didik dalam bidang akademik, keagamaan, dan keterampilan hidup.",
  },
  {
    number: "04",
    title: "Lingkungan Islami",
    description:
      "Menciptakan lingkungan pendidikan yang Islami, kondusif, dan menyenangkan bagi proses pembelajaran.",
  },
];

export function VisionMission() {
  return (
    <section id="vision" className="py-16 sm:py-20 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Visi & Misi
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Membentuk Generasi Islam yang Unggul
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Kami berkomitmen untuk mewujudkan pendidikan Islam berkualitas yang
            menghasilkan generasi berakhlak mulia
          </p>
        </motion.div>

        {/* Vision Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-primary rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 mb-8 sm:mb-12 shadow-xl"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-foreground/10 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
              <svg
                className="w-7 h-7 sm:w-8 sm:h-8 text-primary-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary-foreground mb-2">
                Visi Kami
              </h3>
              <p className="text-primary-foreground/90 text-sm sm:text-base lg:text-lg leading-relaxed">
                Menjadi lembaga pendidikan Islam terkemuka yang menghasilkan
                generasi Qurani, berakhlak mulia, cerdas, kreatif, dan mampu
                bersaing di era global dengan tetap berpegang teguh pada
                nilai-nilai Islam.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {missions.map((mission, index) => (
            <motion.div
              key={mission.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-card p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-lg border border-border hover:shadow-xl transition-shadow duration-300"
            >
              <span className="text-3xl sm:text-4xl font-bold text-primary/20 mb-3 sm:mb-4 block">
                {mission.number}
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3">
                {mission.title}
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {mission.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
