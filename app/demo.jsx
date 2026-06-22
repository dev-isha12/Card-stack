"use client";

import { useState } from "react";
import { motion, useAnimationControls } from "motion/react";

const Items = [
  {
    title: "Tyler Durden",
    image:
      "https://images.unsplash.com/photo-1732310216648-603c0255c000?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "The Narrator",
    image:
      "https://images.unsplash.com/photo-1697909623564-3dae17f6c20b?q=80&w=2667&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Iceland",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Japan",
    image:
      "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=3648&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Norway",
    image:
      "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?q=80&w=3542&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "New Zealand",
    image:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=3070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Canada",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const StackedCards = ({ item, index, total, sendBack }) => {
  const controls = useAnimationControls();
  const isTopCard = index === 0;
  const stackPosition = Math.min(index, 4);

  async function handleDragEnd(_, info) {
    const draggedFarEnough = Math.abs(info.offset.x) > 100;

    if (!draggedFarEnough) {
      controls.start({
        x: 0,
        rotate: 0,
        transition: {
          type: "spring",
          stiffness: 350,
          damping: 25,
        },
      });

      return;
    }

    const direction = info.offset.x > 0 ? 1 : -1;

    // Move slightly to the side.
    await controls.start({
      x: direction * 220,
      rotate: direction * 12,
      transition: {
        duration: 0.2,
      },
    });

    // Place the card behind the stack.
    sendBack();

    // Wait for React to update its stack position.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Animate it back into the stack.
        controls.start({
          x: 0,
          rotate: 0,
          transition: {
            type: "spring",
            stiffness: 260,
            damping: 24,
          },
        });
      });
    });
  }

  return (
    <motion.div
      className="absolute inset-0"
      style={{
        zIndex: total - index,
        pointerEvents: isTopCard ? "auto" : "none",
      }}
      animate={{
        y: stackPosition * -12,
        scale: 1 - stackPosition * 0.02,
        opacity: index > 4 ? 0 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 28,
      }}
    >
      <motion.div
        className="relative h-full w-full cursor-grab overflow-hidden rounded-2xl shadow-xl active:cursor-grabbing"
        style={{ touchAction: "none" }}
        animate={controls}
        drag={isTopCard ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.8}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
      >
        <img
          src={item.image}
          alt={item.title}
          draggable={false}
          className="pointer-events-none h-full w-full select-none object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <h2 className="pointer-events-none absolute bottom-5 left-5 text-xl font-bold text-white">
          {item.title}
        </h2>
      </motion.div>
    </motion.div>
  );
};
export function Cards() {
  const [stack, setStack] = useState(Items);

  function sendBack(index) {
    setStack((currentStack) => {
      const selectedCard = currentStack[index];

      return [
        ...currentStack.filter(
          (_, currentIndex) => currentIndex !== index
        ),
        selectedCard,
      ];
    });
  }

  return (
    <div className="relative mt-16 h-96 w-80">
      {stack.map((item, index) => (
        <StackedCards
          key={item.title}
          item={item}
          index={index}
          total={stack.length}
          sendBack={() => sendBack(index)}
        />
      ))}
    </div>
  );
}

export default Cards;