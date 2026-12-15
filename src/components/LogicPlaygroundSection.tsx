import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import {
  ALGORITHMS,
  type AlgorithmId,
  generateRandomArray,
  generateSortSteps,
} from '../utils/sorting';
import { PauseIcon, PlayIcon, RotateCcwIcon, ShuffleIcon } from './Icons';
import { SectionHeader } from './SectionHeader';
import './LogicPlaygroundSection.css';

const BAR_COUNT = 20;

export const LogicPlaygroundSection: React.FC = () => {
  const [algorithm, setAlgorithm] = useState<AlgorithmId>('bubble');
  const [baseArray, setBaseArray] = useState<number[]>(() => generateRandomArray(BAR_COUNT));
  const [stepIndex, setStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [speedLevel, setSpeedLevel] = useState(55); // 10 (slow) to 100 (fast)
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);

  const steps = useMemo(() => generateSortSteps(algorithm, baseArray), [algorithm, baseArray]);
  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];
  const meta = ALGORITHMS[algorithm];
  const isFinished = stepIndex >= steps.length - 1;
  const activeRunning = isRunning && !isFinished;

  // Map speed slider (10..100) to step delay in ms (340ms down to 25ms)
  const stepDelayMs = Math.round(365 - speedLevel * 3.4);

  useEffect(() => {
    if (!activeRunning) return;

    const timer = window.setTimeout(() => {
      const nextIndex = Math.min(stepIndex + 1, steps.length - 1);
      setStepIndex(nextIndex);
      if (nextIndex >= steps.length - 1) {
        setIsRunning(false);
      }
    }, stepDelayMs);

    return () => window.clearTimeout(timer);
  }, [activeRunning, stepIndex, steps.length, stepDelayMs]);

  const handleAlgorithmChange = (nextAlgo: AlgorithmId) => {
    setIsRunning(false);
    setAlgorithm(nextAlgo);
    setStepIndex(0);
  };

  const handleGenerateNew = useCallback(() => {
    setIsRunning(false);
    setBaseArray(generateRandomArray(BAR_COUNT));
    setStepIndex(0);
  }, []);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setStepIndex(0);
  }, []);

  const handleRunPause = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    if (isFinished) {
      setStepIndex(0);
    }
    setIsRunning(true);
  };

  const comparingSet = new Set(currentStep.comparing);
  const swappingSet = new Set(currentStep.swapping);
  const sortedSet = new Set(currentStep.sorted);

  return (
    <section id="logic-playground" className="section" aria-labelledby="playground-heading">
      <div className="container">
        <SectionHeader
          number="06"
          eyebrow="Algorithmic Execution"
          headingId="playground-heading"
          title={
            <>
              The Logic <span className="editorial-serif">Playground</span>
            </>
          }
          subtitle="A real sorting visualizer executing actual step-by-step comparisons, partitions, and array mutations with live telemetry."
        />

        <div ref={ref} className={`surface-card playground reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Top Bar: Algorithm Selector + Action Controls */}
          <div className="playground__toolbar">
            <div className="playground__algo-tabs" role="tablist" aria-label="Sorting algorithm">
              {(Object.keys(ALGORITHMS) as AlgorithmId[]).map((id) => {
                const active = algorithm === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`playground__algo-tab ${active ? 'is-active' : ''}`}
                    onClick={() => handleAlgorithmChange(id)}
                  >
                    {ALGORITHMS[id].name}
                  </button>
                );
              })}
            </div>

            <div className="playground__controls">
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={handleRunPause}
              >
                {isRunning ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
                <span>{isRunning ? 'Pause' : isFinished ? 'Replay' : 'Run'}</span>
              </button>

              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={handleReset}
                disabled={stepIndex === 0 && !isRunning}
              >
                <RotateCcwIcon size={14} />
                <span>Reset</span>
              </button>

              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={handleGenerateNew}
              >
                <ShuffleIcon size={14} />
                <span>New Array</span>
              </button>
            </div>
          </div>

          {/* Speed + Description Strip */}
          <div className="playground__subbar">
            <p className="playground__algo-desc">{meta.description}</p>

            <label className="playground__speed" htmlFor="sort-speed-range">
              <span className="playground__speed-label">Speed</span>
              <input
                id="sort-speed-range"
                type="range"
                min={10}
                max={100}
                step={5}
                value={speedLevel}
                onChange={(e) => setSpeedLevel(Number(e.target.value))}
              />
              <span className="playground__speed-value">{stepDelayMs}ms</span>
            </label>
          </div>

          {/* Visualizer Stage */}
          <div className="playground__stage" aria-label="Sorting bars visualization">
            <div className="playground__bars">
              {currentStep.array.map((value, idx) => {
                let stateClass = 'is-default';
                if (swappingSet.has(idx)) {
                  stateClass = 'is-swap';
                } else if (comparingSet.has(idx)) {
                  stateClass = 'is-compare';
                } else if (currentStep.pivot === idx) {
                  stateClass = 'is-pivot';
                } else if (sortedSet.has(idx)) {
                  stateClass = 'is-sorted';
                }

                return (
                  <div key={idx} className="playground__bar-col">
                    <div
                      className={`playground__bar ${stateClass}`}
                      style={{ height: `${value}%` }}
                      title={`Index ${idx}: ${value}`}
                    />
                    <span className="playground__bar-val" aria-hidden="true">
                      {value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="playground__stage-footer">
              <div className="playground__legend" aria-label="Color legend">
                <span className="legend-item">
                  <span className="legend-swatch legend-swatch--compare" /> Comparing
                </span>
                <span className="legend-item">
                  <span className="legend-swatch legend-swatch--swap" />{' '}
                  {algorithm === 'merge' ? 'Writing' : 'Swapping'}
                </span>
                {algorithm === 'quick' && (
                  <span className="legend-item">
                    <span className="legend-swatch legend-swatch--pivot" /> Pivot
                  </span>
                )}
                <span className="legend-item">
                  <span className="legend-swatch legend-swatch--sorted" /> Sorted
                </span>
              </div>

              <p className="playground__step-note" aria-live="polite">
                {currentStep.note}
              </p>
            </div>
          </div>

          {/* Live Counters & Complexity */}
          <div className="playground__metrics">
            <div className="metric-box">
              <span className="metric-box__label">Comparisons</span>
              <span className="metric-box__value" data-testid="comparisons-count">
                {currentStep.comparisons}
              </span>
            </div>

            <div className="metric-box">
              <span className="metric-box__label">{meta.operationLabel}</span>
              <span className="metric-box__value" data-testid="operations-count">
                {currentStep.operations}
              </span>
            </div>

            <div className="metric-box">
              <span className="metric-box__label">Time Complexity</span>
              <span className="metric-box__value metric-box__value--mono">
                {meta.timeComplexity}
              </span>
            </div>

            <div className="metric-box">
              <span className="metric-box__label">Space Complexity</span>
              <span className="metric-box__value metric-box__value--mono">
                {meta.spaceComplexity}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
