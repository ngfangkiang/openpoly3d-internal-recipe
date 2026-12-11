// Asset: floating_grimoire_book | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'floating_grimoire_book',
  name: 'Floating Grimoire Book',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['dungeon', 'grimoire', 'spellbook', 'magic', 'arcane', 'floating', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Above open grimoire pages for arcane VFX, floating relics, or spell wisps',
    top_stack: 'Center of the runic stone plinth for grounding crystals or small ritual props',
    slot_1: 'Arcane core focus anchor for energy orb or status VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_amethyst',
      options: ['arcane_amethyst', 'crimson_pyromancer', 'emerald_druid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bookWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasArcaneHalo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Amethyst Grimoire',
      values: { colorway: 'arcane_amethyst', accentColor: '', bookWidth: 0.34, hasArcaneHalo: true, openAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Druid Tome',
      values: { colorway: 'emerald_druid', accentColor: '', bookWidth: 0.28, hasArcaneHalo: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Pyromancer Codex',
      values: { colorway: 'crimson_pyromancer', accentColor: '', bookWidth: 0.42, hasArcaneHalo: true, openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Astral Grimoire',
      values: { colorway: 'arcane_amethyst', accentColor: '#00E5FF', bookWidth: 0.36, hasArcaneHalo: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Half-Open Ember Tome',
      values: { colorway: 'crimson_pyromancer', accentColor: '#FF9E2C', bookWidth: 0.38, hasArcaneHalo: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_lectern_pedestal',
    'glowing_mana_crystal_orb',
    'alchemist_potion_rack',
    'runic_summoning_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_amethyst', 'crimson_pyromancer', 'emerald_druid'], 'arcane_amethyst');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookWidth = clamp(options.bookWidth, 0.28, 0.42, 0.34);
  const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookWidth, hasArcaneHalo, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    arcane_amethyst:    { leather: '#4B2E6B', parchment: '#F3E7CC', stone: '#5F6674', brass: '#D4A24C', iron: '#383E4A', cloth: '#9E2A5A', glow: '#B84DFF', ink: '#3B1E59' },
    crimson_pyromancer: { leather: '#6E2428', parchment: '#F5E4C3', stone: '#565258', brass: '#E0AA46', iron: '#3A3438', cloth: '#C93B4B', glow: '#FF7A29', ink: '#5C1B18' },
    emerald_druid:      { leather: '#284D3C', parchment: '#EFE6CC', stone: '#68736A', brass: '#CFA052', iron: '#3A4640', cloth: '#3B8C5A', glow: '#32E89C', ink: '#1D4230' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_amethyst;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.36 * S;
  const plinthH = 0.11 * S;
  const plinthUpperH = 0.036 * S;
  const coverW = bookWidth * S;
  const bookH = coverW * 1.38;
  const coverT = 0.022 * S;
  const pageHalfT = 0.036 * S;
  const spineHalfW = pageHalfT + coverT;
  const bookHoverY = plinthH + plinthUpperH + 0.34 * S;
  const openAng = openAmount * (Math.PI * 0.43);
  const rHalo = Math.max(coverW * 1.18, 0.40 * S);
  const rCrystal = 0.046 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, rPlinth, plinthH, plinthUpperH, coverW, bookH, coverT, pageHalfT,
    spineHalfW, bookHoverY, openAng, rHalo, rCrystal, smooth, hasArcaneHalo
  });

  const matLeather = makeMat('mat_grimoire_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matParchment = makeMat('mat_grimoire_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.25
  });
  const matStone = makeMat('mat_grimoire_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.65
  });
  const matBrass = makeMat('mat_grimoire_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_grimoire_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_grimoire_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
  });
  const matGlow = makeMat('mat_grimoire_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

  const matPlinthSeal = makeCanvasDecal('mat_plinth_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.45;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const a1 = ((i + 2) / 6) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.moveTo(cx + Math.cos(a0) * rOuter * 0.8, cy + Math.sin(a0) * rOuter * 0.8);
      ctx2d.lineTo(cx + Math.cos(a1) * rOuter * 0.8, cy + Math.sin(a1) * rOuter * 0.8);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rOuter * 0.91, cy + Math.sin(a) * rOuter * 0.91, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.25, metalness: 0.2,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPageDecalL = makeCanvasDecal('mat_page_decal_l', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);
    const cx = w * 0.5;
    const cy = h * 0.36;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 92, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 5; i++) {
      const a0 = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
      const a1 = ((i + 2) / 5) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.moveTo(cx + Math.cos(a0) * 84, cy + Math.sin(a0) * 84);
      ctx2d.lineTo(cx + Math.cos(a1) * 84, cy + Math.sin(a1) * 84);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    for (let row = 0; row < 6; row++) {
      const y = h * 0.62 + row * 24;
      const lineW = (row === 5) ? w * 0.42 : w * 0.68;
      ctx2d.fillRect(w * 0.16, y, lineW, 7);
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA IV', cx, h * 0.14, w - 96);
  }, {
    width: 512, height: 512, roughness: 0.78, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matPageDecalR = makeCanvasDecal('mat_page_decal_r', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);
    const cx = w * 0.5;
    ctx2d.fillStyle = pal.ink;
    for (let row = 0; row < 5; row++) {
      const y = h * 0.18 + row * 24;
      ctx2d.fillRect(w * 0.16, y, w * 0.68, 7);
    }
    const cy = h * 0.64;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 86);
    ctx2d.lineTo(cx + 68, cy);
    ctx2d.lineTo(cx, cy + 86);
    ctx2d.lineTo(cx - 68, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AETHERIS', cx, h * 0.13, w - 96);
  }, {
    width: 512, height: 512, roughness: 0.78, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_amethyst;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
    if (matByName.mat_grimoire_parchment) matByName.mat_grimoire_parchment.color.set(p.parchment);
    if (matByName.mat_grimoire_stone) matByName.mat_grimoire_stone.color.set(p.stone);
    if (matByName.mat_grimoire_brass) matByName.mat_grimoire_brass.color.set(p.brass);
    if (matByName.mat_grimoire_iron) matByName.mat_grimoire_iron.color.set(p.iron);
    if (matByName.mat_grimoire_cloth) matByName.mat_grimoire_cloth.color.set(p.cloth);
    if (matByName.mat_grimoire_glow) {
      matByName.mat_grimoire_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grimoire_glow, gHex, 0.42);
      setNightEmissive(matByName.mat_grimoire_glow, gHex, 1.55);
    }
    if (matByName.mat_plinth_seal_decal) {
      setDayEmissive(matByName.mat_plinth_seal_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_plinth_seal_decal, gHex, 1.35);
    }
    if (matByName.mat_page_decal_l) {
      setDayEmissive(matByName.mat_page_decal_l, gHex, 0.08);
      setNightEmissive(matByName.mat_page_decal_l, gHex, 0.55);
    }
    if (matByName.mat_page_decal_r) {
      setDayEmissive(matByName.mat_page_decal_r, gHex, 0.08);
      setNightEmissive(matByName.mat_page_decal_r, gHex, 0.55);
    }
  });

  // Grounded octagonal runic plinth
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('grimoire_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const upperPts = [];
  const rUpper = L.rPlinth * 0.80;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    upperPts.push([Math.cos(a) * rUpper, Math.sin(a) * rUpper]);
  }
  const upperPlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperPts, L.plinthUpperH, 0.008 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const upperPlinthMesh = markNamedPart(makeMesh('plinth_upper_tier', upperPlinthGeo, matStone));
  upperPlinthMesh.position.set(0, L.plinthH + L.plinthUpperH * 0.5 - 0.004 * S, 0);
  animGroup.add(upperPlinthMesh);
  upperPlinthGeo.dispose();

  const brassRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rUpper * 0.96, 0.014 * S, 10, 24));
  const brassRing = makeMesh('plinth_brass_ring', brassRingGeo, matBrass);
  brassRing.rotation.x = Math.PI * 0.5;
  brassRing.position.set(0, L.plinthH + L.plinthUpperH * 0.55, 0);
  animGroup.add(brassRing);
  brassRingGeo.dispose();

  const footClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH * 0.88, 0.088 * S, 0.012 * S, 2, L.smooth, 0.84));
  const plinthGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const fx = Math.cos(a) * (L.rPlinth * 0.90);
    const fz = Math.sin(a) * (L.rPlinth * 0.90);
    const claw = makeMesh(`plinth_claw_${i + 1}`, footClawGeo, matIron);
    claw.position.set(fx, L.plinthH * 0.44, fz);
    claw.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(claw);

    const gem = makeMesh(`plinth_rune_gem_${i + 1}`, plinthGemGeo, matGlow, false);
    gem.position.set(Math.cos(a) * (L.rPlinth * 0.98), L.plinthH * 0.56, Math.sin(a) * (L.rPlinth * 0.98));
    gem.rotation.set(0.25, -a, 0.25);
    animGroup.add(gem);
  }
  footClawGeo.dispose();
  plinthGemGeo.dispose();

  const sealDia = rUpper * 1.66;
  mountSurfaceDecal('plinth_rune_seal', upperPlinthMesh, matPlinthSeal, [sealDia, sealDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Levitating grimoire assembly
  const bookFloatPivot = markNamedPart(mountPivotAtLocal('book_float_pivot', animGroup, [0, L.bookHoverY, 0], {
    role: 'float_bob',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { bobAmpMeters: 0.042, bobHz: 0.65 }
  }));
  const bookTiltOffset = makeOffsetGroup(bookFloatPivot, 'book_tilt_offset', { rot: [-0.40, 0, 0] });

  // Sculpted spine
  const spineGeo = makeRoundedBox(L.spineHalfW * 2.08, L.bookH * 1.01, L.coverT * 1.65, 0.014 * S, 2, L.smooth);
  const spineMesh = markNamedPart(makeMesh('grimoire_spine', spineGeo, matLeather));
  spineMesh.position.set(0, 0, -L.coverT * 0.55);
  spineMesh.userData.allowFloat = true;
  bookTiltOffset.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineHalfW * 2.18, 0.022 * S, L.coverT * 1.15, 0.008 * S, 2, L.smooth));
  const spineStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 5; i++) {
    const ry = ((i - 2) / 2.6) * L.bookH * 0.44;
    const rib = makeMesh(`spine_rib_${i + 1}`, ribGeo, matLeather);
    rib.position.set(0, ry, -L.coverT * 0.95);
    rib.userData.allowFloat = true;
    bookTiltOffset.add(rib);
    if (i === 0 || i === 2 || i === 4) {
      const stud = makeMesh(`spine_stud_${i + 1}`, spineStudGeo, matBrass);
      stud.position.set(0, ry, -L.coverT * 1.48);
      stud.userData.allowFloat = true;
      bookTiltOffset.add(stud);
    }
  }
  ribGeo.dispose();
  spineStudGeo.dispose();

  const headbandGeo = makeRoundedBox(L.spineHalfW * 1.72, 0.016 * S, L.coverT * 1.15, 0.006 * S, 1, 2.5);
  for (const [hbName, hbSign] of [['spine_headband_top', 1], ['spine_headband_bot', -1]]) {
    const hb = makeMesh(hbName, headbandGeo, matCloth);
    hb.position.set(0, hbSign * (L.bookH * 0.49), -L.coverT * 0.20);
    hb.userData.allowFloat = true;
    bookTiltOffset.add(hb);
  }
  headbandGeo.dispose();

  // Flowing silk bookmark ribbon with brass charm
  const ribbonPts = [
    [0, -L.bookH * 0.42, 0.01 * S],
    [0.018 * S, -L.bookH * 0.56, 0.05 * S],
    [-0.012 * S, -L.bookH * 0.72, 0.08 * S],
    [0.022 * S, -L.bookH * 0.86, 0.06 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.016 * S, 0.018 * S, 0.019 * S, 0.014 * S], 12, 6, {
    profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1]
  });
  const ribbonMesh = markNamedPart(makeMesh('bookmark_ribbon', ribbonGeo, matCloth));
  ribbonMesh.userData.allowFloat = true;
  bookTiltOffset.add(ribbonMesh);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const charmMesh = makeMesh('bookmark_charm', charmGeo, matBrass);
  charmMesh.position.set(0.022 * S, -L.bookH * 0.88, 0.06 * S);
  charmMesh.userData.allowFloat = true;
  bookTiltOffset.add(charmMesh);
  charmGeo.dispose();

  // Articulated Left & Right Covers + Pages (door_l_pivot / door_r_pivot)
  const coverBoardGeo = makeRoundedBox(L.coverT, L.bookH, L.coverW, 0.008 * S, 2, L.smooth);
  const coverTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverT * 0.45, L.bookH * 0.84, L.coverW * 0.80, 0.005 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverT * 1.28, 0.068 * S, 0.068 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverT * 1.4, 0.056 * S, 0.048 * S, 0.007 * S, 1, 3.0));
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [0.052 * S, -0.006 * S], [0.058 * S, 0.0], [0.044 * S, 0.010 * S], [0, 0.010 * S]
  ], 12));
  const coverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const pageBlockGeo = makeRoundedBox(L.pageHalfT - 0.004 * S, L.bookH - 0.046 * S, L.coverW - 0.028 * S, 0.004 * S, 1, 2.8);
  const gildTrimGeo = makeRoundedBox(L.pageHalfT - 0.008 * S, L.bookH - 0.052 * S, 0.008 * S, 0.003 * S, 1, 2.8);

  const sideSpecs = [
    { tag: 'l', sgn: 1, pivotName: 'door_l_pivot', limits: [0, 82], pageDecalMat: matPageDecalL, pageFace: '-x' },
    { tag: 'r', sgn: -1, pivotName: 'door_r_pivot', limits: [-82, 0], pageDecalMat: matPageDecalR, pageFace: '+x' }
  ];

  for (const side of sideSpecs) {
    const s = side.sgn;
    const coverPivot = markNamedPart(mountPivotAtLocal(side.pivotName, bookTiltOffset, [s * L.spineHalfW, 0, 0], {
      role: 'book_cover_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: side.limits },
      defaultOpenRatio: openAmount
    }));
    const coverOffset = makeOffsetGroup(coverPivot, `cover_${side.tag}_open_offset`, {
      rot: [0, s * L.openAng, 0]
    });

    const board = markNamedPart(makeMesh(`cover_${side.tag}_board`, coverBoardGeo, matLeather));
    board.position.set(-s * L.coverT * 0.5, 0, L.coverW * 0.5);
    board.userData.allowFloat = true;
    coverOffset.add(board);

    const outerTrim = makeMesh(`cover_${side.tag}_trim`, coverTrimGeo, matIron);
    outerTrim.position.set(s * 0.003 * S, 0, L.coverW * 0.5);
    outerTrim.userData.allowFloat = true;
    coverOffset.add(outerTrim);

    const med = makeMesh(`cover_${side.tag}_medallion`, medallionGeo, matBrass);
    med.rotation.z = -s * Math.PI * 0.5;
    med.position.set(s * 0.006 * S, 0, L.coverW * 0.52);
    med.userData.allowFloat = true;
    coverOffset.add(med);

    const cGem = makeMesh(`cover_${side.tag}_gem`, coverGemGeo, matGlow, false);
    cGem.position.set(s * 0.018 * S, 0, L.coverW * 0.52);
    cGem.userData.allowFloat = true;
    coverOffset.add(cGem);

    for (const [cyIdx, cySign] of [[1, 1], [2, -1]]) {
      const corner = makeMesh(`cover_${side.tag}_corner_${cyIdx}`, cornerGeo, matBrass);
      corner.position.set(-s * L.coverT * 0.45, cySign * (L.bookH * 0.5 - 0.026 * S), L.coverW - 0.026 * S);
      corner.userData.allowFloat = true;
      coverOffset.add(corner);

      const rivet = makeMesh(`cover_${side.tag}_rivet_${cyIdx}`, rivetGeo, matBrass);
      rivet.position.set(s * 0.009 * S, cySign * (L.bookH * 0.5 - 0.032 * S), L.coverW - 0.032 * S);
      rivet.userData.allowFloat = true;
      coverOffset.add(rivet);
    }

    const clasp = makeMesh(`cover_${side.tag}_clasp`, claspGeo, matBrass);
    clasp.position.set(-s * L.coverT * 0.5, 0, L.coverW + 0.010 * S);
    clasp.userData.allowFloat = true;
    coverOffset.add(clasp);

    const pageBlock = markNamedPart(makeMesh(`pages_${side.tag}`, pageBlockGeo, matParchment));
    pageBlock.position.set(-s * (L.coverT + L.pageHalfT * 0.5), 0, L.coverW * 0.48);
    pageBlock.userData.allowFloat = true;
    coverOffset.add(pageBlock);

    const gild = makeMesh(`pages_${side.tag}_gild`, gildTrimGeo, matBrass);
    gild.position.set(-s * (L.coverT + L.pageHalfT * 0.5), 0, L.coverW - 0.028 * S);
    gild.userData.allowFloat = true;
    coverOffset.add(gild);

    const pageDecal = mountSurfaceDecal(`page_decal_${side.tag}`, pageBlock, side.pageDecalMat, [L.coverW * 0.84, L.bookH * 0.84], {
      face: side.pageFace,
      surfaceOffset: 0.0045 * S,
      parent: coverOffset
    });
    if (pageDecal) pageDecal.userData.allowFloat = true;
  }

  coverBoardGeo.dispose();
  coverTrimGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();
  claspGeo.dispose();
  medallionGeo.dispose();
  coverGemGeo.dispose();
  pageBlockGeo.dispose();
  gildTrimGeo.dispose();

  // Mid-turn fluttering arcane page when book is open
  if (openAmount >= 0.30) {
    const flutterGeo = makeSubdividedSheet(L.coverW * 0.86, L.bookH * 0.84, 0.005 * S, {
      segX: 8, segY: 8, curveZ: 0.055 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const flutterPage = markNamedPart(makeMesh('grimoire_flutter_page', flutterGeo, matParchment));
    flutterPage.position.set(0.012 * S, 0, 0.025 * S);
    flutterPage.rotation.set(0.06, -0.35 + (openAmount - 0.5) * 0.4, 0.08);
    flutterPage.userData.allowFloat = true;
    bookTiltOffset.add(flutterPage);
    flutterGeo.dispose();
  }

  // Optional orbiting arcane halo ring + rune shards + central crystal core
  let corePivot = null;
  if (L.hasArcaneHalo) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', bookFloatPivot, [0, 0.02 * S, -0.04 * S], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0.02, bobHz: 0.7 }
    }));

    const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHalo, 0.012 * S, 8, 28));
    const haloMesh = markNamedPart(makeMesh('arcane_halo_ring', haloGeo, matBrass));
    haloMesh.userData.allowFloat = true;
    ringPivot.add(haloMesh);
    haloGeo.dispose();

    const innerHaloGeo = new THREE.TorusGeometry(L.rHalo * 0.92, 0.006 * S, 6, 24);
    const innerHalo = makeMesh('arcane_halo_glow_ring', innerHaloGeo, matGlow, false);
    innerHalo.userData.allowFloat = true;
    ringPivot.add(innerHalo);
    innerHaloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const shardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.034 * S, 0.004 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = Math.cos(a) * L.rHalo;
      const sy = Math.sin(a) * L.rHalo;
      const shard = makeMesh(`arcane_rune_shard_${i + 1}`, shardGeo, matGlow, false);
      shard.position.set(sx, sy, 0.02 * S);
      shard.scale.set(0.65, 1.45, 0.65);
      shard.rotation.z = a - Math.PI * 0.5;
      shard.userData.allowFloat = true;
      ringPivot.add(shard);

      const cap = makeMesh(`arcane_rune_mount_${i + 1}`, shardCapGeo, matBrass);
      cap.position.set(sx * 0.97, sy * 0.97, 0);
      cap.rotation.z = a;
      cap.userData.allowFloat = true;
      ringPivot.add(cap);
    }
    shardGeo.dispose();
    shardCapGeo.dispose();

    corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bookTiltOffset, [0, 0.04 * S, L.coverW * 0.42 + 0.08 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 1.1 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
    const crystalMesh = markNamedPart(makeMesh('arcane_core_crystal', crystalGeo, matGlow, false));
    crystalMesh.scale.set(0.72, 1.55, 0.72);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const gyroGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCrystal * 1.45, 0.007 * S, 8, 18));
    const gyroMesh = makeMesh('arcane_core_gyro', gyroGeo, matBrass);
    gyroMesh.rotation.set(0.55, 0.35, 0);
    gyroMesh.userData.allowFloat = true;
    corePivot.add(gyroMesh);
    gyroGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', bookTiltOffset, [0, 0.02 * S, L.coverW * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH + L.plinthUpperH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', corePivot || bookTiltOffset, corePivot ? [0, 0, 0] : [0, 0.04 * S, L.coverW * 0.42], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([plinthMesh, upperPlinthMesh], {
    name: 'col_grimoire_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bookFloatPivot, {
    name: 'col_grimoire_tome',
    type: 'box',
    parentNode: bookFloatPivot,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}