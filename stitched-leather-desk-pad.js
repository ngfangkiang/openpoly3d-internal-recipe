// Asset: stitched_leather_desk_pad | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Layered full-grain stitched leather desk pad with rubber base, raised perimeter welt, wrist bolster, coaster, optional valet bar + Qi charger & brass corner clasps.

export const meta = {
  id: 'stitched_leather_desk_pad',
  name: 'Stitched Leather Desk Pad',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.54,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'surface_placement', 'cable_management', 'customizable_colorway'],
  sceneTags: ['desk_pad', 'leather', 'stitched', 'office', 'workstation', 'mat', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 30, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Main stitched leather keyboard and writing surface',
    cup_slot: 'Integrated right-side stitched leather coaster zone',
    slot_1: 'Upper valet channel or rear accessory zone for pens and small desk tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saddle_cognac',
      options: ['saddle_cognac', 'espresso_brass', 'obsidian_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    hasDeskValetBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerClasps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Saddle Cognac Executive Pad',
      values: { colorway: 'saddle_cognac', accentColor: '', padWidth: 0.88, hasDeskValetBar: true, hasCornerClasps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Obsidian Mat',
      values: { colorway: 'obsidian_slate', accentColor: '', padWidth: 0.68, hasDeskValetBar: false, hasCornerClasps: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Espresso Studio Mat',
      values: { colorway: 'espresso_brass', accentColor: '', padWidth: 1.10, hasDeskValetBar: true, hasCornerClasps: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Qi Charging Desk Pad',
      values: { colorway: 'obsidian_slate', accentColor: '#00E5FF', padWidth: 0.92, hasDeskValetBar: true, hasCornerClasps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Brass-Corner Blotter',
      values: { colorway: 'saddle_cognac', accentColor: '#FF9E2C', padWidth: 0.96, hasDeskValetBar: false, hasCornerClasps: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_fountain_pen_stand',
    'walnut_monitor_riser',
    'ceramic_espresso_mug',
    'mechanical_wireless_keyboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saddle_cognac', 'espresso_brass', 'obsidian_slate'], 'saddle_cognac');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.68, 1.10, 0.88);
  const hasDeskValetBar = options.hasDeskValetBar !== undefined ? Boolean(options.hasDeskValetBar) : true;
  const hasCornerClasps = options.hasCornerClasps !== undefined ? Boolean(options.hasCornerClasps) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasDeskValetBar, hasCornerClasps, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    saddle_cognac:  { leather: '#8D5330', inset: '#724124', thread: '#F3E4C8', base: '#2D2724', metal: '#D4A24C', glass: '#242A33', glow: '#FF9E2C' },
    espresso_brass: { leather: '#4D3122', inset: '#3A2419', thread: '#E8CFA6', base: '#211D1B', metal: '#DFB057', glass: '#1D2129', glow: '#FF9E2C' },
    obsidian_slate: { leather: '#333942', inset: '#262B33', thread: '#B8C4D0', base: '#1B1E24', metal: '#A8B6C4', glass: '#18222C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.saddle_cognac;
  const glowHex = resolveHex(accentColor, pal.glow);

  const padW = padWidth * S;
  const padD = 0.44 * S;
  const footH = 0.003 * S;
  const baseH = 0.008 * S;
  const leatherH = 0.015 * S;
  const topY = footH + baseH + leatherH;
  const insetW = padW * 0.62;
  const insetD = padD * 0.55;
  const insetH = 0.004 * S;
  const insetX = -padW * 0.11;
  const insetZ = 0.022 * S;
  const rWelt = 0.0045 * S;
  const rCoaster = Math.min(0.066 * S, padW * 0.095);
  const coasterX = padW * 0.355;
  const coasterZ = 0.048 * S;
  const valetW = padW * 0.56;
  const valetH = 0.028 * S;
  const valetD = 0.072 * S;
  const valetX = -padW * 0.12;
  const valetZ = -padD * 0.5 + valetD * 0.5 + 0.026 * S;
  const rQi = Math.min(0.054 * S, padW * 0.082);
  const qiX = padW * 0.345;
  const qiZ = -padD * 0.5 + 0.068 * S;
  const rRivet = 0.0048 * S;
  const rClip = 0.011 * S;

  const L = strictLayout({
    S, padW, padD, footH, baseH, leatherH, topY,
    insetW, insetD, insetH, insetX, insetZ,
    rWelt, rCoaster, coasterX, coasterZ,
    valetW, valetH, valetD, valetX, valetZ,
    rQi, qiX, qiZ, rRivet, rClip,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBase = makeMat('mat_pad_rubber_base', 'secondary_trim', {
    color: pal.base, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_pad_leather_main', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather'
  });
  const matInset = makeMat('mat_pad_leather_inset', 'cloth_accent', {
    color: pal.inset, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matThread = makeMat('mat_pad_stitch_thread', 'secondary_trim', {
    color: pal.thread, roughness: 0.82, metalness: 0.01, microKind: 'cloth'
  });
  const matMetal = makeMat('mat_pad_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pad_qi_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.18, hdrClearcoat: 0.75
  });
  const matLed = makeMat('mat_pad_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saddle_cognac;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_rubber_base) matByName.mat_pad_rubber_base.color.set(p.base);
    if (matByName.mat_pad_leather_main) matByName.mat_pad_leather_main.color.set(p.leather);
    if (matByName.mat_pad_leather_inset) matByName.mat_pad_leather_inset.color.set(p.inset);
    if (matByName.mat_pad_stitch_thread) matByName.mat_pad_stitch_thread.color.set(p.thread);
    if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.metal);
    if (matByName.mat_pad_qi_glass) matByName.mat_pad_qi_glass.color.set(p.glass);
    if (matByName.mat_pad_led) {
      matByName.mat_pad_led.color.set(g);
      setDayEmissive(matByName.mat_pad_led, g, 0.18);
      setNightEmissive(matByName.mat_pad_led, g, 1.45);
    }
    if (matByName.mat_qi_symbol_decal) {
      setDayEmissive(matByName.mat_qi_symbol_decal, g, 0.15);
      setNightEmissive(matByName.mat_qi_symbol_decal, g, 1.25);
    }
  });

  // 1. Non-slip rubber/cork under-plinth & 4 grip pads
  const baseGeo = makeRoundedBox(L.padW - 0.012 * S, L.baseH, L.padD - 0.012 * S, 0.020 * S, 2, L.smoothness);
  const baseMesh = markNamedPart(makeMesh('deskpad_rubber_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const gripGeo = makeRoundedBox(0.085 * S, L.footH + 0.002 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const grip = makeMesh(`deskpad_grip_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gripGeo, matBase);
      grip.position.set(sx * (L.padW * 0.5 - 0.075 * S), (L.footH + 0.002 * S) * 0.5, sz * (L.padD * 0.5 - 0.055 * S));
      animGroup.add(grip);
    }
  }
  gripGeo.dispose();

  // 2. Primary full-grain stitched leather slab
  const leatherGeo = makeRoundedBox(L.padW, L.leatherH + 0.002 * S, L.padD, 0.018 * S, 3, 2.4);
  const leatherMesh = markNamedPart(makeMesh('deskpad_leather_body', leatherGeo, matLeather));
  leatherMesh.position.set(0, L.footH + L.baseH + L.leatherH * 0.5 - 0.001 * S, 0);
  animGroup.add(leatherMesh);
  leatherGeo.dispose();

  // 3. Raised perimeter saddle-leather welt piping
  const hx = L.padW * 0.5 - 0.010 * S;
  const hz = L.padD * 0.5 - 0.010 * S;
  const cr = 0.022 * S;
  const weltY = L.topY - 0.0015 * S;
  const weltPts = [];
  const corners = [
    [hx - cr, hz - cr, 0, Math.PI * 0.5],
    [-hx + cr, hz - cr, Math.PI * 0.5, Math.PI],
    [-hx + cr, -hz + cr, Math.PI, Math.PI * 1.5],
    [hx - cr, -hz + cr, Math.PI * 1.5, Math.PI * 2]
  ];
  for (const [cx, cz, a0, a1] of corners) {
    for (let i = 0; i <= 4; i++) {
      const a = a0 + (a1 - a0) * (i / 4);
      weltPts.push([cx + Math.cos(a) * cr, weltY, cz + Math.sin(a) * cr]);
    }
  }
  const weltGeo = makeTaperedTube(weltPts, L.rWelt, 48, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
  const weltMesh = markNamedPart(makeMesh('deskpad_edge_welt', weltGeo, matInset));
  animGroup.add(weltMesh);
  weltGeo.dispose();

  // 4. Contrasting suede/burnished inner work panel + top debossed stitching decal
  const insetGeo = makeRoundedBox(L.insetW, L.insetH + 0.002 * S, L.insetD, 0.012 * S, 2, 2.5);
  const insetMesh = markNamedPart(makeMesh('deskpad_work_inset', insetGeo, matInset));
  insetMesh.position.set(L.insetX, L.topY + L.insetH * 0.5 - 0.001 * S, L.insetZ);
  animGroup.add(insetMesh);
  insetGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_pad_stitch_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.thread;
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([14, 10]);
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = 'rgba(243, 228, 200, 0.42)';
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= 16; i++) {
      const tx = 44 + ((w - 88) * i) / 16;
      const tickH = i % 4 === 0 ? 18 : 10;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 26);
      ctx2d.lineTo(tx, 26 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(243, 228, 200, 0.55)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('FULL-GRAIN · NO. 04', w - 42, h - 34, w * 0.45);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('deskpad_work_stitch_decal', insetMesh, matTopDecal, [L.insetW * 0.94, L.insetD * 0.92], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Tactile 3D perimeter saddle-stitch dashes (chunky vinyl_chibi 1.5x thread dashes)
  const stitchLongGeo = makeRoundedBox(0.032 * S, 0.0045 * S, 0.0055 * S, 0.002 * S, 1, 2.4);
  const stitchSideGeo = makeRoundedBox(0.0055 * S, 0.0045 * S, 0.032 * S, 0.002 * S, 1, 2.4);
  const stitchInsetZ = L.padD * 0.5 - 0.024 * S;
  const stitchInsetX = L.padW * 0.5 - 0.024 * S;
  const xSpan = L.padW * 0.34;
  for (let i = 0; i < 4; i++) {
    const sx = -xSpan + (2 * xSpan * i) / 3;
    const sf = makeMesh(`deskpad_stitch_f_${i + 1}`, stitchLongGeo, matThread);
    sf.position.set(sx, L.topY + 0.0012 * S, stitchInsetZ);
    const sb = makeMesh(`deskpad_stitch_b_${i + 1}`, stitchLongGeo, matThread);
    sb.position.set(sx, L.topY + 0.0012 * S, -stitchInsetZ);
    animGroup.add(sf, sb);
  }
  for (let i = 0; i < 2; i++) {
    const sz = (i === 0 ? -1 : 1) * (L.padD * 0.22);
    const sl = makeMesh(`deskpad_stitch_l_${i + 1}`, stitchSideGeo, matThread);
    sl.position.set(stitchInsetX, L.topY + 0.0012 * S, sz);
    const sr = makeMesh(`deskpad_stitch_r_${i + 1}`, stitchSideGeo, matThread);
    sr.position.set(-stitchInsetX, L.topY + 0.0012 * S, sz);
    animGroup.add(sl, sr);
  }
  stitchLongGeo.dispose();
  stitchSideGeo.dispose();

  // 6. Ergonomic stitched front wrist bolster
  const bolsterGeo = makeRoundedBox(L.insetW * 0.84, 0.012 * S, 0.034 * S, 0.0055 * S, 2, 2.25);
  const bolsterMesh = markNamedPart(makeMesh('deskpad_wrist_bolster', bolsterGeo, matLeather));
  bolsterMesh.position.set(L.insetX, L.topY + 0.0045 * S, L.padD * 0.5 - 0.044 * S);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  // 7. Integrated right-hand stitched leather coaster (asymmetric focal accent)
  const coasterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoaster, 0],
    [L.rCoaster, 0.006 * S],
    [L.rCoaster * 0.88, 0.008 * S],
    [0, 0.008 * S]
  ], 20));
  const coasterRing = markNamedPart(makeMesh('deskpad_coaster_ring', coasterRingGeo, matMetal));
  coasterRing.position.set(L.coasterX, L.topY - 0.002 * S, L.coasterZ);
  animGroup.add(coasterRing);
  coasterRingGeo.dispose();

  const coasterInlayGeo = makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.84, 0],
    [L.rCoaster * 0.84, 0.007 * S],
    [L.rCoaster * 0.78, 0.009 * S],
    [0, 0.009 * S]
  ], 20);
  const coasterInlay = makeMesh('deskpad_coaster_inlay', coasterInlayGeo, matInset);
  coasterInlay.position.set(L.coasterX, L.topY - 0.001 * S, L.coasterZ);
  animGroup.add(coasterInlay);
  coasterInlayGeo.dispose();

  // 8. Rear stitched leather maker's tab + brass rivet (back_34 detail)
  const rearTabGeo = makeRoundedBox(0.095 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.4);
  const rearTab = markNamedPart(makeMesh('deskpad_rear_maker_tab', rearTabGeo, matInset));
  rearTab.position.set(0, L.footH + L.baseH + L.leatherH * 0.55, -L.padD * 0.5 - 0.006 * S);
  animGroup.add(rearTab);
  rearTabGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rearRivet = makeMesh('deskpad_rear_tab_rivet', rivetGeo, matMetal);
  rearRivet.position.set(0, L.topY - 0.001 * S, -L.padD * 0.5 - 0.010 * S);
  animGroup.add(rearRivet);

  // 9. Optional Structure Knob 1: Upper Magnetic Valet Bar + Stylus + Cable Clips + Qi Charger
  if (hasDeskValetBar) {
    const valetGeo = makeRecessedPanel(L.valetW, L.valetH, L.valetD, 0.014 * S, L.valetH * 0.56, 0.006 * S, { upAxis: '+y' });
    const valetBar = markNamedPart(makeMesh('deskpad_valet_bar', valetGeo, matLeather));
    valetBar.position.set(L.valetX, L.topY + L.valetH * 0.5 - 0.004 * S, L.valetZ);
    animGroup.add(valetBar);
    valetGeo.dispose();

    const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.valetH * 0.52, L.valetD - 0.032 * S, 0.002 * S, 1, 2.5));
    for (const [idx, dx] of [[-L.valetW * 0.22], [L.valetW * 0.22]].map((v, i) => [i + 1, v[0]])) {
      const div = makeMesh(`valet_tray_divider_${idx}`, divGeo, matMetal);
      div.position.set(L.valetX + dx, L.topY + L.valetH * 0.44, L.valetZ);
      animGroup.add(div);
    }
    divGeo.dispose();

    // Resting brass-and-slate fountain stylus inside the valet channel
    const penLen = Math.min(0.155 * S, L.valetW * 0.36);
    const penBodyGeo = makeLatheProfile([
      [0, -penLen * 0.5],
      [0.0055 * S, -penLen * 0.46],
      [0.0068 * S, penLen * 0.28],
      [0.0048 * S, penLen * 0.38],
      [0.0016 * S, penLen * 0.5],
      [0, penLen * 0.5]
    ], 12);
    const penMesh = markNamedPart(makeMesh('valet_stylus_pen', penBodyGeo, matBase));
    penMesh.rotation.set(0, 0.04, -Math.PI * 0.5);
    penMesh.position.set(L.valetX, L.topY + L.valetH * 0.48, L.valetZ);
    animGroup.add(penMesh);
    penBodyGeo.dispose();

    const penBandGeo = makeLatheProfile([
      [0, -0.009 * S], [0.0073 * S, -0.009 * S], [0.0073 * S, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const penBand = makeMesh('valet_stylus_band', penBandGeo, matMetal);
    penBand.rotation.set(0, 0.04, -Math.PI * 0.5);
    penBand.position.set(L.valetX + penLen * 0.14, L.topY + L.valetH * 0.48, L.valetZ);
    animGroup.add(penBand);
    penBandGeo.dispose();

    // Twin magnetic brass cable-routing clips along rear edge of valet bar
    const clipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rClip, 0],
      [L.rClip, 0.008 * S],
      [L.rClip * 0.78, 0.013 * S],
      [0, 0.013 * S]
    ], 14));
    for (const [cIdx, cx] of [[1, L.valetX - L.valetW * 0.36], [2, L.valetX + L.valetW * 0.36]]) {
      const clip = makeMesh(`valet_cable_clip_${cIdx}`, clipGeo, matMetal);
      clip.position.set(cx, L.topY + L.valetH - 0.006 * S, L.valetZ - L.valetD * 0.28);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    // Rear subtle night ambient LED bar tucked under valet rear lip
    const ledBarGeo = makeRoundedBox(L.valetW * 0.72, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const ledBar = makeMesh('valet_rear_accent_led', ledBarGeo, matLed, false);
    ledBar.position.set(L.valetX, L.topY + 0.008 * S, L.valetZ - L.valetD * 0.5 - 0.002 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();

    // Integrated right-rear Qi wireless charging dock pad
    const qiBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rQi, 0],
      [L.rQi, 0.012 * S],
      [L.rQi * 0.90, 0.016 * S],
      [0, 0.016 * S]
    ], 20));
    const qiBase = markNamedPart(makeMesh('deskpad_qi_dock_base', qiBaseGeo, matMetal));
    qiBase.position.set(L.qiX, L.topY - 0.003 * S, L.qiZ);
    animGroup.add(qiBase);
    qiBaseGeo.dispose();

    const qiCapGeo = makeLatheProfile([
      [0, 0],
      [L.rQi * 0.84, 0],
      [L.rQi * 0.84, 0.005 * S],
      [L.rQi * 0.80, 0.0065 * S],
      [0, 0.0065 * S]
    ], 20);
    const qiCap = makeMesh('deskpad_qi_dock_glass', qiCapGeo, matGlass);
    qiCap.position.set(L.qiX, L.topY + 0.011 * S, L.qiZ);
    animGroup.add(qiCap);
    qiCapGeo.dispose();

    const qiLedGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.4);
    const qiLed = makeMesh('deskpad_qi_status_led', qiLedGeo, matLed, false);
    qiLed.position.set(L.qiX, L.topY + 0.006 * S, L.qiZ + L.rQi + 0.001 * S);
    animGroup.add(qiLed);
    qiLedGeo.dispose();

    const matQiDecal = makeCanvasDecal('mat_qi_symbol_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = glowHex;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + 6, cy - 28);
      ctx2d.lineTo(cx - 16, cy + 4);
      ctx2d.lineTo(cx - 1, cy + 4);
      ctx2d.lineTo(cx - 8, cy + 28);
      ctx2d.lineTo(cx + 16, cy - 4);
      ctx2d.lineTo(cx + 1, cy - 4);
      ctx2d.closePath();
      ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.10,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const qiDecalD = L.rQi * 1.48;
    mountSurfaceDecal('deskpad_qi_symbol', qiCap, matQiDecal, [qiDecalD, qiDecalD], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 10. Optional Structure Knob 2: Brass Corner Protector Clasps + Rivets + Front Nameplate
  if (hasCornerClasps) {
    const legA = 0.056 * S;
    const legW = 0.018 * S;
    const claspPts = [
      [0, 0], [legA, 0], [legA, legW], [legW, legW], [legW, legA], [0, legA]
    ];
    const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, L.leatherH + 0.006 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const cornerSpecs = [
      ['lf', 1, 1, Math.PI],
      ['rf', -1, 1, Math.PI * 0.5],
      ['rb', -1, -1, 0],
      ['lb', 1, -1, -Math.PI * 0.5]
    ];
    for (const [tag, sx, sz, ry] of cornerSpecs) {
      const cx = sx * (L.padW * 0.5 + 0.003 * S);
      const cz = sz * (L.padD * 0.5 + 0.003 * S);
      const clasp = markNamedPart(makeMesh(`deskpad_corner_clasp_${tag}`, claspGeo, matMetal));
      clasp.rotation.y = ry;
      clasp.position.set(cx, L.footH + L.baseH + L.leatherH * 0.5, cz);
      animGroup.add(clasp);

      const rv1 = makeMesh(`deskpad_corner_rivet_${tag}_1`, rivetGeo, matMetal);
      rv1.position.set(cx - sx * (legA * 0.68), L.topY + 0.004 * S, cz - sz * (legW * 0.55));
      const rv2 = makeMesh(`deskpad_corner_rivet_${tag}_2`, rivetGeo, matMetal);
      rv2.position.set(cx - sx * (legW * 0.55), L.topY + 0.004 * S, cz - sz * (legA * 0.68));
      animGroup.add(rv1, rv2);
    }
    claspGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.011 * S, 0.010 * S, 0.0025 * S, 1, 2.5));
    const frontPlate = markNamedPart(makeMesh('deskpad_front_nameplate', plateGeo, matMetal));
    frontPlate.position.set(L.coasterX, L.footH + L.baseH + L.leatherH * 0.52, L.padD * 0.5 + 0.004 * S);
    animGroup.add(frontPlate);
    plateGeo.dispose();

    const matPlateDecal = makeCanvasDecal('mat_pad_nameplate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A2218';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6C273';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F5DFAA';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER · LEATHER', w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('deskpad_nameplate_text', frontPlate, matPlateDecal, [0.098 * S, 0.008 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  rivetGeo.dispose();

  // Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [L.insetX, L.topY + L.insetH, L.insetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('cup_slot', animGroup, [L.coasterX, L.topY + 0.008 * S, L.coasterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.valetX, L.topY + (hasDeskValetBar ? L.valetH * 0.46 : 0.002 * S), L.valetZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_deskpad_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}