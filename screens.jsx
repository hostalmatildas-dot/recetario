// screens.jsx — recipe app screens, themed via tokens
// Both directions render the same screens; tokens flip palette/type/treatment.

const ICONS = {
  recetas: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M7 2v7c0 1.1.9 2 2 2v11M11 2v7c0 1.1-.9 2-2 2M15 2v8c0 1 .5 2 2 2v9M17 12V2" stroke={c} strokeWidth="1.6" strokeLinecap="round"/></svg>,
  libros: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4V4zM20 4h-7a3 3 0 00-3 3v13a2 2 0 012-2h8V4z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  plan: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke={c} strokeWidth="1.5"/><path d="M3 9h18M8 3v4M16 3v4" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  lista: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 4h2l2.5 11h11l2-8H7" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="20" r="1.5" stroke={c} strokeWidth="1.5"/><circle cx="17" cy="20" r="1.5" stroke={c} strokeWidth="1.5"/></svg>,
  perfil: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke={c} strokeWidth="1.5"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  search: (c) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke={c} strokeWidth="2"/><path d="M16.5 16.5L21 21" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>,
  plus: (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke={c} strokeWidth="2.2" strokeLinecap="round"/></svg>,
  filter: (c) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M6 12h12M10 18h4" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>,
  clock: (c) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8"/><path d="M12 7v5l3 2" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  flame: (c) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 3c1 4 5 5 5 10a5 5 0 11-10 0c0-2 1-3 2-4-1 3 1 4 1 4-1-3 1-7 2-10z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  share: (c) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3v12M8 7l4-4 4 4M5 14v5a2 2 0 002 2h10a2 2 0 002-2v-5" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  check: (c) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  back: (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  scan: (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 8V5a2 2 0 012-2h3M21 8V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3M21 16v3a2 2 0 01-2 2h-3M7 12h10" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  link: (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  ai: (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3zM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  timer: (c) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="13" r="8" stroke={c} strokeWidth="1.8"/><path d="M9 2h6M12 9v4l2.5 2.5" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  edit: (c) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M16 4l4 4-12 12H4v-4L16 4z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
};

// ─────────────────────────────────────────────────────────────
// Visual placeholder for food photo. Renders as a stylized
// "plate" composition based on the recipe id — never SVG drawn food.
function FoodArt({ recipe, h, t }) {
  const id = recipe.id;
  // hash id → angle
  const a = (id.charCodeAt(1) || 0) * 47;
  return (
    <div style={{
      width: '100%', height: h, position: 'relative', overflow: 'hidden',
      background: recipe.img,
      borderRadius: 'inherit',
    }}>
      {/* subtle grain */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at ${30 + (a%40)}% ${40+(a%30)}%, rgba(255,255,255,0.18), transparent 60%), radial-gradient(circle at ${70-(a%30)}% ${65+(a%20)}%, rgba(0,0,0,0.35), transparent 55%)`,
        mixBlendMode: 'overlay',
      }}/>
      {/* mono label */}
      <div style={{
        position: 'absolute', bottom: 8, left: 10,
        fontFamily: t.mono, fontSize: 9, letterSpacing: 0.8,
        color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase',
      }}>foto · {recipe.id}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Tab bar
function TabBar({ tab, setTab, t }) {
  const tabs = [
    ['recetas', 'Recetas'],
    ['libros', 'Recetarios'],
    ['plan', 'Plan'],
    ['lista', 'Lista'],
    ['perfil', 'Perfil'],
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      paddingBottom: 28, paddingTop: 10,
      display: 'flex', justifyContent: 'space-around',
      background: t.tabBg,
      borderTop: `0.5px solid ${t.hairline}`,
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      zIndex: 10,
    }}>
      {tabs.map(([k, label]) => {
        const active = tab === k;
        const c = active ? t.accent : t.muted;
        return (
          <div key={k} onClick={() => setTab(k)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              padding: '4px 8px', cursor: 'pointer',
            }}>
            {ICONS[k](c)}
            <div style={{
              fontFamily: t.uiFont, fontSize: 10, fontWeight: 500,
              color: c, letterSpacing: t.tabLetter,
              textTransform: t.tabCase,
            }}>{label}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Status bar (clean, not full ios-frame)
function MiniStatus({ t }) {
  return (
    <div style={{
      height: 54, display: 'flex', alignItems: 'flex-end',
      justifyContent: 'space-between', padding: '0 28px 8px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 15, fontWeight: 600, color: t.text,
    }}>
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <svg width="16" height="10" viewBox="0 0 16 10"><rect x="0" y="6" width="3" height="4" rx="0.6" fill={t.text}/><rect x="4" y="4" width="3" height="6" rx="0.6" fill={t.text}/><rect x="8" y="2" width="3" height="8" rx="0.6" fill={t.text}/><rect x="12" y="0" width="3" height="10" rx="0.6" fill={t.text}/></svg>
        <svg width="22" height="10" viewBox="0 0 22 10"><rect x="0.5" y="0.5" width="19" height="9" rx="2.5" stroke={t.text} strokeOpacity="0.4" fill="none"/><rect x="2" y="2" width="16" height="6" rx="1.5" fill={t.text}/></svg>
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// HOME — Mis recetas
function HomeScreen({ t, density, openRecipe, setTab }) {
  const cardH = density === 'compact' ? 96 : density === 'comfy' ? 196 : 144;
  const showStrip = density !== 'compact';
  return (
    <div style={{ paddingBottom: 100 }}>
      <MiniStatus t={t}/>
      {/* header */}
      <div style={{ padding: '4px 24px 16px' }}>
        <div style={{
          fontFamily: t.mono, fontSize: 10, letterSpacing: 1.6,
          color: t.muted, textTransform: 'uppercase', marginBottom: 6,
        }}>{t.brand}</div>
        <div style={{
          fontFamily: t.displayFont, fontSize: 38,
          fontWeight: t.displayWeight, lineHeight: 1.05, color: t.text,
          letterSpacing: t.displayLetter,
        }}>
          <span style={{ fontStyle: t.italic }}>Mis</span> recetas
        </div>
        <div style={{
          fontFamily: t.uiFont, fontSize: 13, color: t.muted, marginTop: 6,
        }}>{window.RECIPES.length * 7 + 12} recetas · 6 recetarios</div>
      </div>

      {/* search */}
      <div style={{ padding: '0 24px 14px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: t.fieldBg, border: `1px solid ${t.hairline}`,
          borderRadius: t.fieldRadius, padding: '12px 14px',
        }}>
          {ICONS.search(t.muted)}
          <span style={{ fontFamily: t.uiFont, fontSize: 14, color: t.muted, flex: 1 }}>
            Título, ingredientes, autor…
          </span>
          {ICONS.filter(t.muted)}
        </div>
      </div>

      {/* filter chips */}
      <div style={{
        display: 'flex', gap: 8, padding: '0 24px 18px', overflowX: 'auto',
      }}>
        {['Todas', 'Domingo', 'Rápido', 'Italiana', 'Postre', 'Panadería'].map((c, i) => (
          <div key={c} style={{
            padding: '7px 14px', borderRadius: 999,
            background: i === 0 ? t.accent : 'transparent',
            color: i === 0 ? t.onAccent : t.text,
            border: i === 0 ? 'none' : `1px solid ${t.hairline}`,
            fontFamily: t.uiFont, fontSize: 12, fontWeight: 500,
            whiteSpace: 'nowrap',
          }}>{c}</div>
        ))}
      </div>

      {/* cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '0 24px' }}>
        {window.RECIPES.map(r => (
          <div key={r.id} onClick={() => openRecipe(r)}
            style={{
              background: t.card, borderRadius: t.cardRadius,
              overflow: 'hidden', border: `1px solid ${t.hairline}`,
              boxShadow: t.cardShadow, cursor: 'pointer',
            }}>
            <FoodArt recipe={r} h={cardH} t={t}/>
            <div style={{ padding: '14px 16px 16px' }}>
              <div style={{
                fontFamily: t.mono, fontSize: 9, letterSpacing: 1.4,
                color: t.accent, textTransform: 'uppercase', marginBottom: 4,
              }}>{r.book}</div>
              <div style={{
                fontFamily: t.cardTitleFont, fontSize: 18,
                fontWeight: t.cardTitleWeight, color: t.text, lineHeight: 1.2,
                letterSpacing: t.cardTitleLetter,
              }}>{r.title}</div>
              {showStrip && (
                <div style={{
                  display: 'flex', gap: 14, marginTop: 10, alignItems: 'center',
                  fontFamily: t.uiFont, fontSize: 12, color: t.muted,
                }}>
                  <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    {ICONS.clock(t.muted)} {r.time}
                  </span>
                  <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    {ICONS.flame(t.muted)} {r.cal} kcal
                  </span>
                  <span style={{ marginLeft: 'auto', fontStyle: t.italic, fontFamily: t.displayFont, color: t.text }}>
                    {r.author}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <FAB t={t} onClick={() => setTab('crear')}/>
    </div>
  );
}

function FAB({ t, onClick }) {
  return (
    <div onClick={onClick} style={{
      position: 'absolute', right: 22, bottom: 110, zIndex: 9,
      width: 56, height: 56, borderRadius: t.fabRadius,
      background: t.accent, color: t.onAccent,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: t.fabShadow, cursor: 'pointer',
    }}>
      {ICONS.plus(t.onAccent)}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// DETAIL
function DetailScreen({ t, recipe, back }) {
  const [portions, setPortions] = React.useState(recipe.portions);
  const [tab, setLocalTab] = React.useState('ing');
  const ratio = portions / recipe.portions;
  return (
    <div style={{ paddingBottom: 110 }}>
      <div style={{ position: 'relative', height: 300 }}>
        <FoodArt recipe={recipe} h={300} t={t}/>
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to bottom, ${t.heroFade1} 0%, transparent 30%, ${t.heroFade2} 100%)`,
        }}/>
        <div style={{
          position: 'absolute', top: 50, left: 18, right: 18,
          display: 'flex', justifyContent: 'space-between',
        }}>
          <div onClick={back} style={{
            width: 38, height: 38, borderRadius: 19,
            background: t.glassBg, backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `0.5px solid ${t.glassBorder}`,
          }}>{ICONS.back('#fff')}</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 19,
              background: t.glassBg, backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `0.5px solid ${t.glassBorder}`,
            }}>{ICONS.share('#fff')}</div>
          </div>
        </div>
        {/* title overlay */}
        <div style={{ position: 'absolute', left: 24, right: 24, bottom: 22 }}>
          <div style={{
            fontFamily: t.mono, fontSize: 10, letterSpacing: 1.6,
            color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: 6,
          }}>{recipe.book} · {recipe.tags.join(' · ')}</div>
          <div style={{
            fontFamily: t.displayFont, fontSize: 28, fontWeight: t.displayWeight,
            color: '#fff', lineHeight: 1.1, letterSpacing: t.displayLetter,
          }}>{recipe.title}</div>
        </div>
      </div>

      {/* meta strip */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
        padding: '18px 24px', gap: 0,
        borderBottom: `0.5px solid ${t.hairline}`,
      }}>
        {[
          ['TIEMPO', recipe.time],
          ['PORCIONES', recipe.portions],
          ['CALORÍAS', `${recipe.cal} kcal`],
        ].map(([k, v], i) => (
          <div key={k} style={{
            textAlign: 'center', borderLeft: i ? `0.5px solid ${t.hairline}` : 'none',
          }}>
            <div style={{
              fontFamily: t.mono, fontSize: 9, letterSpacing: 1.4,
              color: t.muted, marginBottom: 4,
            }}>{k}</div>
            <div style={{
              fontFamily: t.displayFont, fontSize: 18, fontWeight: t.displayWeight,
              color: t.text,
            }}>{v}</div>
          </div>
        ))}
      </div>

      {/* AI cook assist */}
      <div style={{ padding: '16px 24px 6px' }}>
        <div style={{
          background: t.aiBg, border: `1px solid ${t.aiBorder}`,
          borderRadius: 14, padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          {ICONS.ai(t.accent)}
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: t.uiFont, fontSize: 13, color: t.text, fontWeight: 600 }}>
              Modo cocinero
            </div>
            <div style={{ fontFamily: t.uiFont, fontSize: 11, color: t.muted, marginTop: 1 }}>
              Manos libres · timers · voz
            </div>
          </div>
          <div style={{
            background: t.accent, color: t.onAccent,
            padding: '8px 14px', borderRadius: 999,
            fontFamily: t.uiFont, fontSize: 12, fontWeight: 600,
          }}>Empezar</div>
        </div>
      </div>

      {/* portion stepper */}
      <div style={{ padding: '14px 24px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 14px', borderRadius: 12,
          background: t.fieldBg, border: `1px solid ${t.hairline}`,
        }}>
          <div>
            <div style={{ fontFamily: t.mono, fontSize: 9, letterSpacing: 1.4, color: t.muted }}>PORCIONES</div>
            <div style={{ fontFamily: t.displayFont, fontSize: 16, color: t.text, fontWeight: t.displayWeight }}>{portions} comensales</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button onClick={() => setPortions(Math.max(1, portions - 1))} style={{
              width: 34, height: 34, borderRadius: 17, border: `1px solid ${t.hairline}`,
              background: t.card, color: t.text, fontSize: 18, cursor: 'pointer',
            }}>−</button>
            <button onClick={() => setPortions(portions + 1)} style={{
              width: 34, height: 34, borderRadius: 17, border: 'none',
              background: t.accent, color: t.onAccent, fontSize: 18, cursor: 'pointer',
            }}>+</button>
          </div>
        </div>
      </div>

      {/* tabs */}
      <div style={{ padding: '6px 24px', display: 'flex', gap: 24, borderBottom: `0.5px solid ${t.hairline}` }}>
        {[['ing', 'Ingredientes'], ['steps', 'Pasos'], ['nut', 'Nutrición'], ['note', 'Notas']].map(([k, l]) => (
          <div key={k} onClick={() => setLocalTab(k)} style={{
            padding: '10px 0', cursor: 'pointer',
            fontFamily: t.uiFont, fontSize: 13, fontWeight: tab === k ? 600 : 500,
            color: tab === k ? t.text : t.muted,
            borderBottom: tab === k ? `2px solid ${t.accent}` : '2px solid transparent',
          }}>{l}</div>
        ))}
      </div>

      {tab === 'ing' && (
        <div style={{ padding: '14px 24px', display: 'flex', flexDirection: 'column' }}>
          {recipe.ingredients.map(([n, q], i) => {
            // scale numeric quantities by ratio
            const scaled = q.replace(/(\d+(?:\.\d+)?)/, (m) => {
              const v = parseFloat(m) * ratio;
              return v % 1 === 0 ? v : v.toFixed(1);
            });
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
                padding: '12px 0', borderBottom: `0.5px solid ${t.hairline}`,
              }}>
                <span style={{ fontFamily: t.bodyFont, fontSize: 15, color: t.text }}>{n}</span>
                <span style={{ fontFamily: t.mono, fontSize: 13, color: t.accent, fontWeight: 600 }}>{scaled}</span>
              </div>
            );
          })}
        </div>
      )}
      {tab === 'steps' && (
        <div style={{ padding: '14px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {recipe.steps.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 14 }}>
              <div style={{
                fontFamily: t.displayFont, fontSize: 32, fontWeight: t.displayWeight,
                color: t.accent, lineHeight: 1, fontStyle: t.italic, minWidth: 38,
              }}>{String(i+1).padStart(2,'0')}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: t.bodyFont, fontSize: 14, color: t.text, lineHeight: 1.55 }}>{s}</div>
                {i === 4 && (
                  <div style={{
                    marginTop: 8, display: 'inline-flex', gap: 6, alignItems: 'center',
                    background: t.fieldBg, border: `1px solid ${t.hairline}`,
                    padding: '6px 11px', borderRadius: 999,
                  }}>
                    {ICONS.timer(t.accent)}
                    <span style={{ fontFamily: t.mono, fontSize: 11, color: t.text, fontWeight: 600 }}>15:00</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === 'nut' && (
        <div style={{ padding: '14px 24px' }}>
          <div style={{ fontFamily: t.uiFont, fontSize: 12, color: t.muted, marginBottom: 12 }}>
            Por porción · ajustado a {portions}
          </div>
          {[['Energía', `${Math.round(recipe.cal*ratio)} kcal`, recipe.cal/8],
            ['Proteínas', `${Math.round(recipe.prot*ratio)} g`, recipe.prot*2],
            ['Carbohidratos', `${Math.round(recipe.carb*ratio)} g`, recipe.carb*1.5],
            ['Grasas', `${Math.round(recipe.fat*ratio)} g`, recipe.fat*2.5]].map(([l, v, p]) => (
              <div key={l} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontFamily: t.uiFont, fontSize: 13, color: t.text }}>{l}</span>
                  <span style={{ fontFamily: t.mono, fontSize: 12, color: t.text, fontWeight: 600 }}>{v}</span>
                </div>
                <div style={{ height: 4, borderRadius: 2, background: t.hairline, overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min(100, p)}%`, height: '100%', background: t.accent }}/>
                </div>
              </div>
            ))}
        </div>
      )}
      {tab === 'note' && (
        <div style={{ padding: '14px 24px' }}>
          <div style={{
            fontFamily: t.bodyFont, fontSize: 14, color: t.text, lineHeight: 1.6,
            fontStyle: t.italic,
            padding: 18, borderRadius: 14,
            background: t.aiBg, border: `1px solid ${t.aiBorder}`,
          }}>"{recipe.note}"</div>
          <div style={{
            display: 'flex', gap: 6, alignItems: 'center', marginTop: 14,
            fontFamily: t.mono, fontSize: 10, color: t.muted, letterSpacing: 1.2,
          }}>{ICONS.edit(t.muted)} EDITADO HACE 3 DÍAS</div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// RECETARIOS
function LibrosScreen({ t, density }) {
  return (
    <div style={{ paddingBottom: 100 }}>
      <MiniStatus t={t}/>
      <div style={{ padding: '4px 24px 16px' }}>
        <div style={{ fontFamily: t.mono, fontSize: 10, letterSpacing: 1.6, color: t.muted, textTransform: 'uppercase', marginBottom: 6 }}>Colecciones</div>
        <div style={{ fontFamily: t.displayFont, fontSize: 38, fontWeight: t.displayWeight, color: t.text, letterSpacing: t.displayLetter }}>
          <span style={{ fontStyle: t.italic }}>Mis</span> recetarios
        </div>
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 24px',
      }}>
        {window.RECETARIOS.map(b => (
          <div key={b.id} style={{
            background: t.card, border: `1px solid ${t.hairline}`,
            borderRadius: t.cardRadius, overflow: 'hidden',
            boxShadow: t.cardShadow,
          }}>
            <div style={{
              height: 130, background: `linear-gradient(135deg, ${b.accent}, ${b.accent}88)`,
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: `radial-gradient(circle at 70% 30%, rgba(255,255,255,0.18), transparent 50%)`,
              }}/>
              <div style={{
                position: 'absolute', bottom: 8, left: 10,
                fontFamily: t.mono, fontSize: 9, letterSpacing: 0.8,
                color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase',
              }}>portada · {b.id}</div>
            </div>
            <div style={{ padding: 14 }}>
              <div style={{ fontFamily: t.cardTitleFont, fontWeight: t.cardTitleWeight, fontSize: 16, color: t.text, letterSpacing: t.cardTitleLetter }}>{b.name}</div>
              <div style={{ fontFamily: t.uiFont, fontSize: 11, color: t.muted, marginTop: 2 }}>{b.subtitle}</div>
              <div style={{ fontFamily: t.mono, fontSize: 10, color: t.accent, marginTop: 8, letterSpacing: 1, fontWeight: 600 }}>{b.count} RECETAS</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PLAN
function PlanScreen({ t }) {
  const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const [active, setActive] = React.useState('Mié');
  const plan = window.WEEK_PLAN[active];
  return (
    <div style={{ paddingBottom: 100 }}>
      <MiniStatus t={t}/>
      <div style={{ padding: '4px 24px 16px' }}>
        <div style={{ fontFamily: t.mono, fontSize: 10, letterSpacing: 1.6, color: t.muted, textTransform: 'uppercase', marginBottom: 6 }}>Semana 14</div>
        <div style={{ fontFamily: t.displayFont, fontSize: 38, fontWeight: t.displayWeight, color: t.text, letterSpacing: t.displayLetter }}>
          <span style={{ fontStyle: t.italic }}>Plan</span> semanal
        </div>
      </div>
      {/* day strip */}
      <div style={{ display: 'flex', gap: 6, padding: '0 24px 18px', overflowX: 'auto' }}>
        {days.map((d, i) => {
          const isActive = d === active;
          return (
            <div key={d} onClick={() => setActive(d)} style={{
              flex: 1, minWidth: 44, textAlign: 'center',
              padding: '10px 6px', borderRadius: 12,
              background: isActive ? t.accent : 'transparent',
              border: isActive ? 'none' : `1px solid ${t.hairline}`,
              color: isActive ? t.onAccent : t.text,
              cursor: 'pointer',
            }}>
              <div style={{ fontFamily: t.mono, fontSize: 9, letterSpacing: 1, opacity: 0.7 }}>{d.toUpperCase()}</div>
              <div style={{ fontFamily: t.displayFont, fontSize: 18, fontWeight: t.displayWeight, marginTop: 2 }}>{i+13}</div>
            </div>
          );
        })}
      </div>
      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[['DESAYUNO', plan.d, '08:00'], ['ALMUERZO', plan.a, '14:00'], ['CENA', plan.c, '21:00']].map(([k, v, h]) => (
          <div key={k} style={{
            background: t.card, border: `1px solid ${t.hairline}`,
            borderRadius: 14, padding: '14px 16px',
            display: 'flex', gap: 14, alignItems: 'center',
            boxShadow: t.cardShadow,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 12,
              background: 'linear-gradient(135deg, #6a4828, #2a1810)',
            }}/>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontFamily: t.mono, fontSize: 9, letterSpacing: 1.4, color: t.accent, fontWeight: 600 }}>{k}</div>
                <div style={{ fontFamily: t.mono, fontSize: 10, color: t.muted }}>{h}</div>
              </div>
              <div style={{ fontFamily: t.cardTitleFont, fontSize: 15, fontWeight: t.cardTitleWeight, color: t.text, marginTop: 2, letterSpacing: t.cardTitleLetter }}>{v}</div>
            </div>
          </div>
        ))}
        <div style={{
          padding: 14, borderRadius: 14, border: `1.5px dashed ${t.hairline}`,
          textAlign: 'center', cursor: 'pointer',
          fontFamily: t.uiFont, fontSize: 13, color: t.muted, fontWeight: 500,
        }}>+ Sugerir con IA según despensa</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// LISTA
function ListaScreen({ t }) {
  const [items, setItems] = React.useState(window.SHOPPING);
  const toggle = (ci, ii) => {
    setItems(items.map((c, i) => i !== ci ? c : {
      ...c, items: c.items.map((it, j) => j !== ii ? it : { ...it, done: !it.done })
    }));
  };
  const total = items.reduce((s, c) => s + c.items.length, 0);
  const done = items.reduce((s, c) => s + c.items.filter(i => i.done).length, 0);
  return (
    <div style={{ paddingBottom: 100 }}>
      <MiniStatus t={t}/>
      <div style={{ padding: '4px 24px 16px' }}>
        <div style={{ fontFamily: t.mono, fontSize: 10, letterSpacing: 1.6, color: t.muted, textTransform: 'uppercase', marginBottom: 6 }}>{done}/{total} marcados</div>
        <div style={{ fontFamily: t.displayFont, fontSize: 38, fontWeight: t.displayWeight, color: t.text, letterSpacing: t.displayLetter }}>
          <span style={{ fontStyle: t.italic }}>La</span> compra
        </div>
      </div>
      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {items.map((cat, ci) => (
          <div key={cat.cat}>
            <div style={{
              fontFamily: t.mono, fontSize: 10, letterSpacing: 1.6,
              color: t.accent, fontWeight: 600, textTransform: 'uppercase',
              marginBottom: 10, paddingBottom: 6, borderBottom: `0.5px solid ${t.hairline}`,
            }}>{cat.cat}</div>
            {cat.items.map((it, ii) => (
              <div key={ii} onClick={() => toggle(ci, ii)} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '11px 0', cursor: 'pointer',
              }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 6,
                  border: `1.5px solid ${it.done ? t.accent : t.hairlineStrong}`,
                  background: it.done ? t.accent : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{it.done && ICONS.check(t.onAccent)}</div>
                <span style={{
                  flex: 1, fontFamily: t.bodyFont, fontSize: 15,
                  color: it.done ? t.muted : t.text,
                  textDecoration: it.done ? 'line-through' : 'none',
                }}>{it.n}</span>
                <span style={{ fontFamily: t.mono, fontSize: 12, color: t.muted, fontWeight: 500 }}>{it.q}</span>
              </div>
            ))}
          </div>
        ))}
        <div style={{
          padding: '14px 16px', borderRadius: 12,
          background: t.fieldBg, border: `1px solid ${t.hairline}`,
          display: 'flex', alignItems: 'center', gap: 10,
          fontFamily: t.uiFont, fontSize: 14, color: t.muted,
        }}>
          {ICONS.plus(t.muted)} Añadir producto
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CREAR — import sources
function CrearScreen({ t, back }) {
  return (
    <div style={{ paddingBottom: 100 }}>
      <MiniStatus t={t}/>
      <div style={{ padding: '0 24px 16px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div onClick={back} style={{
          width: 38, height: 38, borderRadius: 19,
          border: `1px solid ${t.hairline}`, background: t.card,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>{ICONS.back(t.text)}</div>
        <div style={{ fontFamily: t.uiFont, fontSize: 14, color: t.muted, fontWeight: 500 }}>Nueva receta</div>
      </div>
      <div style={{ padding: '8px 24px 20px' }}>
        <div style={{ fontFamily: t.displayFont, fontSize: 32, fontWeight: t.displayWeight, color: t.text, lineHeight: 1.1, letterSpacing: t.displayLetter }}>
          <span style={{ fontStyle: t.italic }}>¿Cómo</span> la añadimos?
        </div>
      </div>
      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[
          { i: ICONS.link, k: 'Importar de URL', v: 'Instagram, blogs, YouTube' },
          { i: ICONS.scan, k: 'Escanear papel', v: 'OCR de libro o cuaderno' },
          { i: ICONS.ai, k: 'Generar con IA', v: 'Describe y la creamos' },
          { i: ICONS.edit, k: 'Escribir a mano', v: 'Desde cero, paso a paso' },
        ].map((row, i) => (
          <div key={i} style={{
            background: t.card, border: `1px solid ${t.hairline}`,
            borderRadius: 14, padding: '16px 18px',
            display: 'flex', alignItems: 'center', gap: 14,
            boxShadow: t.cardShadow, cursor: 'pointer',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: t.aiBg, border: `1px solid ${t.aiBorder}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{row.i(t.accent)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: t.cardTitleFont, fontSize: 15, fontWeight: t.cardTitleWeight, color: t.text, letterSpacing: t.cardTitleLetter }}>{row.k}</div>
              <div style={{ fontFamily: t.uiFont, fontSize: 12, color: t.muted, marginTop: 2 }}>{row.v}</div>
            </div>
            <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={t.muted} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        ))}
      </div>
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ fontFamily: t.mono, fontSize: 10, letterSpacing: 1.4, color: t.muted, marginBottom: 10 }}>RECIENTES</div>
        <div style={{
          background: t.fieldBg, border: `1px solid ${t.hairline}`,
          borderRadius: 12, padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          {ICONS.link(t.muted)}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontFamily: t.uiFont, fontSize: 13, color: t.text, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>instagram.com/p/CkVy…</div>
            <div style={{ fontFamily: t.mono, fontSize: 10, color: t.muted, marginTop: 2 }}>HACE 2H · @cocina_en_casa</div>
          </div>
          <div style={{
            background: t.accent, color: t.onAccent,
            padding: '6px 12px', borderRadius: 999,
            fontFamily: t.uiFont, fontSize: 11, fontWeight: 600,
          }}>Importar</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SHELL
function App({ t, density, initialScreen = 'recetas' }) {
  const [tab, setTab] = React.useState(initialScreen);
  const [recipe, setRecipe] = React.useState(null);
  const open = (r) => setRecipe(r);
  const back = () => setRecipe(null);
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative',
      background: t.bg, color: t.text, overflow: 'hidden',
    }}>
      <div style={{ height: '100%', overflowY: 'auto' }}>
        {recipe ? <DetailScreen t={t} recipe={recipe} back={back}/>
          : tab === 'recetas' ? <HomeScreen t={t} density={density} openRecipe={open} setTab={setTab}/>
          : tab === 'libros' ? <LibrosScreen t={t} density={density}/>
          : tab === 'plan' ? <PlanScreen t={t}/>
          : tab === 'lista' ? <ListaScreen t={t}/>
          : tab === 'crear' ? <CrearScreen t={t} back={() => setTab('recetas')}/>
          : <HomeScreen t={t} density={density} openRecipe={open} setTab={setTab}/>}
      </div>
      {!recipe && tab !== 'crear' && <TabBar tab={tab} setTab={setTab} t={t}/>}
    </div>
  );
}

Object.assign(window, { App, HomeScreen, DetailScreen, LibrosScreen, PlanScreen, ListaScreen, CrearScreen, TabBar });
