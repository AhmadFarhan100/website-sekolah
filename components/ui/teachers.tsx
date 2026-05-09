"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const teachers = [
  {
    name: "Ustadz Ahmad Fauzi, M.Pd.I",
    role: "Kepala Sekolah",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    specialty: "Pendidikan Agama Islam",
  },
  {
    name: "Ustadzah Siti Aminah, S.Pd",
    role: "Guru Tahfidz",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    specialty: "Tahfidz Al-Quran",
  },
  {
    name: "Ustadz Muhammad Rizki, S.Ag",
    role: "Guru Fiqih",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    specialty: "Fiqih & Aqidah",
  },
  {
    name: "Ibu Nur Hidayah, S.Pd",
    role: "Guru Matematika",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    specialty: "Matematika & IPA",
  },
  {
    name: "Ustadz Hasan Abdullah, Lc",
    role: "Guru Bahasa Arab",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    specialty: "Bahasa Arab",
  },
  {
    name: "Ibu Fatimah Zahra, S.Pd",
    role: "Guru Bahasa Indonesia",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    specialty: "Bahasa Indonesia & Sastra",
  },
];

export function Teachers() {
  return (
    <section id="teachers" className="py-16 sm:py-20 lg:py-24 bg-background">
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
            Tim Pengajar
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Guru-Guru Berkualitas Kami
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Didukung oleh tenaga pengajar yang berpengalaman dan berkompeten di
            bidangnya masing-masing
          </p>
        </motion.div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {teachers.map((teacher, index) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-card rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    {teacher.specialty}
                  </span>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-foreground text-base sm:text-lg mb-1">
                  {teacher.name}
                </h3>
                <p className="text-muted-foreground text-sm">{teacher.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
