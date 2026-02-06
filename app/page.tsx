"use client";

import { cn } from "@/lib/utils";
import {
  BringToFront,
  ChevronDown,
  Database,
  LineChart,
  MonitorCloudIcon,
  TabletSmartphoneIcon,
} from "lucide-react";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const data = [
  {
    label: "Web Design",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
    icon: MonitorCloudIcon,
  },
  {
    label: "Design System",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
    icon: BringToFront,
  },
  {
    label: "Mobile & Web Application Design",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
    icon: TabletSmartphoneIcon,
  },
  {
    label: "SEO Optimization",
    description:
      "Boosting visibility and driving organic traffic to your digital presence.",
    icon: LineChart,
  },
  {
    label: "Cloud Architecture",
    description:
      "Scalable and secure cloud infrastructure solutions for modern applications.",
    icon: Database,
  },
];

const Page = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className=" mx-auto w-full p-2 bg-zinc-50 flex items-center justify-center h-screen shadow">
      <motion.div layout className="max-w-xl mx-auto w-full  p-4">
        {data.map((item, idx) => (
          <motion.div
            key={idx}
            onClick={() => {
              setActiveIndex(idx === activeIndex ? null : idx);
            }}
            className={cn(
              "p-4 cursor-pointer bg-white first:rounded-t-2xl last:rounded-b-2xl shadow-sm",
              {
                "rounded-2xl my-4": activeIndex === idx,
                "rounded-b-2xl":
                  activeIndex !== null && activeIndex - 1 === idx,
                "rounded-t-2xl":
                  activeIndex !== null && activeIndex + 1 === idx,
              },
            )}
            transition={{
              type: "spring",
              damping: 20,
              stiffness: 300,
            }}
          >
            <motion.div
              layout="position"
              className=" flex items-center justify-between"
            >
              <div className={cn("flex items-center gap-2")}>
                <item.icon size={23} className="text-muted-foreground" />
                <h1 className="text-md font-medium">{item.label}</h1>
              </div>

              <motion.div
                animate={{
                  rotate: activeIndex === idx ? 180 : 0,
                }}
                transition={{ duration: 0.15, ease: "linear" }}
              >
                <ChevronDown size={18} />
              </motion.div>
            </motion.div>
            <AnimatePresence>
              {activeIndex === idx && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                  }}
                  className="text-sm text-muted-foreground"
                >
                  {item.description}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Page;
