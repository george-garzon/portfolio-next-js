"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { DemoFrame } from "../demo-frame";
import styles from "../concepts.module.css";

export function OpeningEnvelope() {
  const progress = useMotionValue(0);
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const playback = useRef<ReturnType<typeof animate> | null>(null);
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => () => playback.current?.stop(), []);
  const turn = useTransform(progress, [0, .1 / 4.1, 1.1 / 4.1, 1], [0, 0, 180, 180]);
  const turnOpacity = useTransform(progress, [0, 1.099 / 4.1, 1.1 / 4.1, 1], [1, 1, 0, 0]);
  const insideOpacity = useTransform(progress, [0, 1.099 / 4.1, 1.1 / 4.1, 1], [0, 0, 1, 1]);
  const flap = useTransform(progress, [0, 1.15 / 4.1, 1.95 / 4.1, 1], [0, 0, -180, -180]);
  const shadowOpacity = useTransform(progress, [0, 1.15 / 4.1, 1.75 / 4.1, 1], [1, 1, 0, 0]);
  const cardY = useTransform(progress, [0, 1.9 / 4.1, 2.9 / 4.1, 1], [30, 30, -105, -65]);
  const cardOpacity = useTransform(progress, [0, 1.89 / 4.1, 1.9 / 4.1, 1], [0, 0, 1, 1]);
  const cardScale = useTransform(progress, [0, 2.9 / 4.1, 1], [.75, .75, 1]);
  const envelopeY = useTransform(progress, [0, 2.9 / 4.1, 1], [0, 0, 80]);
  const envelopeOpacity = useTransform(progress, [0, 2.9 / 4.1, 1], [1, 1, .2]);
  const cardZ = useTransform(progress, value => value >= 2.9 / 4.1 ? 4 : 2);
  function finish() { playback.current?.stop(); progress.set(1); setPlaying(false); setOpened(true); requestAnimationFrame(() => card.current?.focus({ preventScroll: true })); }
  function open() {
    if (reduced) { finish(); return; }
    setPlaying(true);
    playback.current = animate(progress, 1, { duration: 4.1, ease: "linear", onComplete: finish });
  }
  function replay() { playback.current?.stop(); progress.set(0); setOpened(false); setPlaying(false); }
  return <DemoFrame height={430} caption="Wedding Services adaptation · original layered envelope artwork; button playback replaces the pinned scroll timeline." controls={<div className={styles.envelopeControls}>{opened ? <button type="button" onClick={replay}>Replay envelope ↺</button> : playing ? <button type="button" onClick={finish}>Skip animation & open invitation →</button> : <button type="button" onClick={open}>Open the envelope →</button>}</div>}>
    <div className={styles.envelopeScene}>
      <motion.div className={styles.envelopeBody} style={{ y: envelopeY, opacity: envelopeOpacity }} aria-hidden="true">
        <motion.div className={styles.envelopeTurn} style={{ rotateY: turn, opacity: turnOpacity }}><div className={styles.envelopeAddress}><span>a.</span><em>Your next beautiful chapter.</em><small>AN INVITATION TO BEGIN</small></div><div className={styles.envelopeBack}/></motion.div>
        <motion.div className={styles.envelopeInside} style={{ opacity: insideOpacity }}><div className={styles.envelopeLining}/><motion.div className={styles.envelopeFlap} style={{ rotateX: flap }}/></motion.div>
      </motion.div>
      <motion.div ref={card} tabIndex={-1} inert={!opened} className={styles.invitationCard} style={{ y: cardY, opacity: cardOpacity, scale: cardScale, zIndex: cardZ }}><span>✳</span><small>THE START OF SOMETHING BEAUTIFUL</small><h2>Let’s create something<br/><em>unforgettable.</em></h2><p>Every extraordinary celebration starts with a conversation.</p><a href="https://wedding.garzn.com/#inquiry">View Wedding Services ↗</a></motion.div>
      <motion.div className={styles.envelopePocket} style={{ y: envelopeY, opacity: insideOpacity }} aria-hidden="true"><motion.div className={styles.envelopeShadow} style={{ opacity: shadowOpacity }}/></motion.div>
    </div>
  </DemoFrame>;
}
