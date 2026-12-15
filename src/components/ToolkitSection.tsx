import React, { useState } from 'react';
import { PROFILE_CONFIG, type TechItem } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';
import './ToolkitSection.css';

export const ToolkitSection: React.FC = () => {
  const { toolkitGroups, toolkitItems } = PROFILE_CONFIG;
  const [selectedId, setSelectedId] = useState<string>(toolkitItems[0]?.id ?? 'java');
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);

  const selectedItem =
    toolkitItems.find((item) => item.id === selectedId) ?? toolkitItems[0];

  const itemsById = new Map<string, TechItem>(toolkitItems.map((item) => [item.id, item]));

  const renderTechButton = (item: TechItem) => {
    const isSelected = item.id === selectedItem?.id;
    return (
      <button
        key={item.id}
        type="button"
        className={`toolkit-node ${isSelected ? 'is-selected' : ''}`}
        aria-pressed={isSelected}
        onClick={() => setSelectedId(item.id)}
      >
        <span className="toolkit-node__name">{item.name}</span>
        <span className="toolkit-node__dot" aria-hidden="true" />
      </button>
    );
  };

  return (
    <section id="toolkit" className="section" aria-labelledby="toolkit-heading">
      <div className="container">
        <SectionHeader
          number="05"
          eyebrow="Technical Landscape"
          headingId="toolkit-heading"
          title={
            <>
              My Engineering <span className="editorial-serif">Toolkit</span>
            </>
          }
          subtitle="An interactive map of languages, frameworks, databases, and operational tools—select any item to inspect where and how it fits."
        />

        <div ref={ref} className={`toolkit-layout reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Interactive Map Grid */}
          <div className="toolkit-map">
            {toolkitGroups.map((group) => {
              const groupItems = toolkitItems.filter((item) => item.group === group.id);

              return (
                <section
                  key={group.id}
                  className="surface-card toolkit-group"
                  aria-labelledby={`toolkit-group-${group.id}`}
                >
                  <div className="toolkit-group__head">
                    <h3 id={`toolkit-group-${group.id}`} className="toolkit-group__title">
                      {group.label}
                    </h3>
                    <span className="toolkit-group__count">{groupItems.length}</span>
                  </div>
                  <p className="toolkit-group__desc">{group.description}</p>

                  {group.subgroups ? (
                    <div className="toolkit-subgroups">
                      {group.subgroups.map((sub) => (
                        <div key={sub.label} className="toolkit-subgroup">
                          <h4 className="toolkit-subgroup__label">{sub.label}</h4>
                          <div className="toolkit-nodes">
                            {sub.itemIds
                              .map((id) => itemsById.get(id))
                              .filter((item): item is TechItem => Boolean(item))
                              .map(renderTechButton)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="toolkit-nodes">{groupItems.map(renderTechButton)}</div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Sticky Inspector Panel */}
          {selectedItem && (
            <aside className="surface-card toolkit-inspector" aria-live="polite">
              <div className="toolkit-inspector__eyebrow">
                <span>Selected Technology</span>
                <span className="toolkit-inspector__badge">{selectedItem.contextTag}</span>
              </div>

              <h3 className="toolkit-inspector__name">{selectedItem.name}</h3>
              <p className="toolkit-inspector__summary">{selectedItem.summary}</p>

              <div className="toolkit-inspector__context">
                <span className="toolkit-inspector__context-label">Role & Context</span>
                <p className="toolkit-inspector__context-text">{selectedItem.usageContext}</p>
              </div>

              <div className="toolkit-inspector__meta">
                <span>
                  Group:{' '}
                  <strong>
                    {toolkitGroups.find((g) => g.id === selectedItem.group)?.label}
                  </strong>
                </span>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
};
