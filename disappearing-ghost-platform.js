// Asset: disappearing_ghost_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2m modular spectral platform with recessed ectoplasm rune deck, gothic iron clasps,
// underside levitating soul-crystal core_pivot, and phase-dissolve material effects.

export const meta = {
  id: 'disappearing_ghost_platform',
  name: 'Disappearing Ghost Platform',
  pack: 'platformer',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'top-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'phasing_platform', 'hazard_trigger', 'customizable_colorway'],
  sceneTags: ['platformer', 'ghost', 'platform', 'modular', 'phantom', 'trap', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular grid mating edge at x = -1.0m for seamless platform bridges',
    snap_right: 'Right 2m modular grid mating edge at x = +1.0m for seamless platform bridges',
    top_stack: 'Top center landing surface at y = 0 for coins, powerups, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ectoplasm_cyan',
      options: ['ectoplasm_cyan', 'phantom_violet', 'cursed_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckDepth: {
      type: 'number',
      group: 'proportion',
      default: 1.5,
      min: 1.1,
      max: 1.9,
      step: 0.2
    },
    slabThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.04
    },
    hasCornerLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    phaseState: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Ectoplasm Spectral Bridge',
      values: { colorway: 'ectoplasm_cyan', accentColor: '', deckDepth: 1.5, slabThickness: 0.34, hasCornerLanterns: true, phaseState: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Narrow Bare Ghost Ledge',
      values: { colorway: 'ectoplasm_cyan', accentColor: '', deckDepth: 1.1, slabThickness: 0.24, hasCornerLanterns: false, phaseState: 0.25, nightMode: false }
    },
    grand_max: {
      label: 'Grand Phantom Deck',
      values: { colorway: 'phantom_violet', accentColor: '', deckDepth: 1.9, slabThickness: 0.48, hasCornerLanterns: true, phaseState: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Fading Midnight Specter',
      values: { colorway: 'phantom_violet', accentColor: '#00E5FF', deckDepth: 1.5, slabThickness: 0.40, hasCornerLanterns: true, phaseState: 0.75, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cursed Amber Bare Slab',
      values: { colorway: 'cursed_amber', accentColor: '#FF9E2C', deckDepth: 1.7, slabThickness: 0.32, hasCornerLanterns: false, phaseState: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'spring_bounce_pad',
    'moving_gear_platform',
    'spiked_crusher_block',
    'floating_checkpoint_flag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ectoplasm_cyan', 'phantom_violet', 'cursed_amber'], 'ectoplasm_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckDepth = clamp(options.deckDepth, 1.1, 1.9, 1.5);
  const slabThickness = clamp(options.slabThickness, 0.24, 0.48, 0.34);
  const hasCornerLanterns = options.hasCornerLanterns !== undefined ? Boolean(options.hasCornerLanterns) : true;
  const phaseState = clamp(options.phaseState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, deckDepth, slabThickness, hasCornerLanterns, phaseState, nightMode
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
    ectoplasm_cyan: { stone: '#586476', trim: '#3D4756', iron: '#2B313C', brass: '#B6C7D6', glass: '#7CEEFF', glow: '#00E5FF' },
    phantom_violet: { stone: '#59506E', trim: '#3F3752', iron: '#292436', brass: '#C6B4E2', glass: '#C79BFF', glow: '#B85CFF' },
    cursed_amber:   { stone: '#665A4E', trim: '#4A4036', iron: '#332C26', brass: '#D4A24C', glass: '#FFD180', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ectoplasm_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deckW = 2.0;
  const deckD = deckDepth;
  const deckH = Math.min(0.16, slabThickness * 0.46);
  const underH = slabThickness - deckH + 0.012;
  const borderW = 0.19;
  const recessW = deckW - borderW * 2;
  const recessD = deckD - borderW * 2;
  const recessDepth = deckH * 0.64;
  const curbH = 0.036;
  const curbW = 1.96;
  const curbD = 0.072;
  const coreY = -slabThickness - 0.075;
  const rCore = 0.078;
  const rRing = 0.132;
  const rRivet = 0.012;
  const rWisp = 0.038;
  const L = strictLayout({
    deckW, deckD, deckH, underH, slabThickness, borderW, recessW, recessD, recessDepth,
    curbH, curbW, curbD, coreY, rCore, rRing, rRivet, rWisp, hasCornerLanterns, phaseState
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const dayGlowInt = 0.32 + phaseState * 0.45;
  const nightGlowInt = 1.35 + phaseState * 0.35;
  const glassOpacity = Math.max(0.18, 0.44 - phaseState * 0.22);

  const matStone = makeMat('mat_ghost_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [-L.slabThickness, 0.04]
  });
  const matTrim = makeMat('mat_ghost_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    aoYRange: [-L.slabThickness, 0.04]
  });
  const matIron = makeMat('mat_ghost_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_ghost_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGhostGlass = makeMat('mat_ghost_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: glassOpacity, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matSoulCore = makeMat('mat_ghost_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? nightGlowInt : dayGlowInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayGlowInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightGlowInt,
    nightUseAccent: true
  });

  registerMaterialEffect(matGhostGlass, {
    scrollUV: [0.0, 0.16],
    pulseHz: 1.1 + phaseState * 2.4,
    pulseAmpRange: [0.2, 0.85],
    dissolveProgress: phaseState
  });
  registerMaterialEffect(matSoulCore, {
    pulseHz: 1.4 + phaseState * 3.0,
    pulseAmpRange: [0.35, 1.35],
    dissolveProgress: phaseState
  });

  const matRuneDecal = makeCanvasDecal('mat_ghost_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.38;

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([18, 12]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.lineWidth = 7;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.42, cy + Math.sin(ang) * rad * 0.42);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.94, cy + Math.sin(ang) * rad * 0.94);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.34);
    ctx2d.lineTo(cx + rad * 0.26, cy);
    ctx2d.lineTo(cx, cy + rad * 0.34);
    ctx2d.lineTo(cx - rad * 0.26, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#1C222D';
    ctx2d.beginPath();
    ctx2d.arc(cx - rad * 0.08, cy - rad * 0.03, rad * 0.045, 0, Math.PI * 2);
    ctx2d.arc(cx + rad * 0.08, cy - rad * 0.03, rad * 0.045, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.28, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ectoplasm_cyan;
    const g = rHex(applied.accentColor, p.glow);
    const ph = clamp(applied.phaseState, 0.0, 1.0, 0.0);
    if (matByName.mat_ghost_stone) matByName.mat_ghost_stone.color.set(p.stone);
    if (matByName.mat_ghost_trim) matByName.mat_ghost_trim.color.set(p.trim);
    if (matByName.mat_ghost_iron) matByName.mat_ghost_iron.color.set(p.iron);
    if (matByName.mat_ghost_brass) matByName.mat_ghost_brass.color.set(p.brass);
    if (matByName.mat_ghost_glass) {
      matByName.mat_ghost_glass.color.set(p.glass);
      matByName.mat_ghost_glass.opacity = Math.max(0.18, 0.44 - ph * 0.22);
      setDayEmissive(matByName.mat_ghost_glass, g, 0.14);
      setNightEmissive(matByName.mat_ghost_glass, g, 0.55);
    }
    if (matByName.mat_ghost_core) {
      matByName.mat_ghost_core.color.set(g);
      setDayEmissive(matByName.mat_ghost_core, g, 0.32 + ph * 0.45);
      setNightEmissive(matByName.mat_ghost_core, g, 1.35 + ph * 0.35);
    }
    if (matByName.mat_ghost_rune_decal) {
      setDayEmissive(matByName.mat_ghost_rune_decal, g, 0.35);
      setNightEmissive(matByName.mat_ghost_rune_decal, g, 1.25);
    }
  });

  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, L.borderW, L.recessDepth, 0.012, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('platform_deck_main', deckGeo, matStone));
  deckMesh.position.set(0, -L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const underGeo = makeRoundedBox(1.984, L.underH, L.deckD - 0.08, 0.016, {
    segments: 2, smoothness: smoothVal, taper: 0.78, taperAnchor: 'top', flatAxes: ['x']
  });
  const underSlab = markNamedPart(makeMesh('platform_under_slab', underGeo, matTrim));
  underSlab.position.set(0, -L.deckH + 0.012 - L.underH * 0.5, 0);
  animGroup.add(underSlab);
  underGeo.dispose();

  const bedGeo = makeRoundedBox(L.recessW - 0.024, 0.022, L.recessD - 0.024, 0.006, 1, 2.5);
  const deckInnerBed = markNamedPart(makeMesh('deck_inner_bed', bedGeo, matTrim));
  deckInnerBed.position.set(0, -L.recessDepth + 0.011, 0);
  animGroup.add(deckInnerBed);
  bedGeo.dispose();

  mountSurfaceDecal('deck_rune_decal', deckInnerBed, matRuneDecal, [Math.min(L.recessW, L.recessD) * 0.84, Math.min(L.recessW, L.recessD) * 0.84], {
    face: '+y',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.recessW - 0.018, 0.016, L.recessD - 0.018, 0.006, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('deck_ectoplasm_glass', glassGeo, matGhostGlass, false));
  glassMesh.position.set(0, -0.018, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.010, 1, 2.6));
  const pipGeo = makeRoundedBox(0.24, 0.016, 0.022, 0.005, 1, 2.4);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const curb = markNamedPart(makeMesh(`deck_curb_${tag}`, curbGeo, matIron));
    curb.position.set(0, 0.006, sz * (L.deckD * 0.5 - L.curbD * 0.5 - 0.012));
    animGroup.add(curb);

    const pip = makeMesh(`phase_indicator_${tag}`, pipGeo, matSoulCore, false);
    pip.position.set(0, 0.008, sz * (L.deckD * 0.5 - 0.006));
    animGroup.add(pip);
  }
  curbGeo.dispose();
  pipGeo.dispose();

  const paverGeo = makeRoundedBox(0.11, 0.014, L.recessD * 0.72, 0.006, 1, 2.5);
  for (const sx of [-1, 1]) {
    const paver = makeMesh(`deck_side_paver_${sx > 0 ? 'l' : 'r'}`, paverGeo, matTrim);
    paver.position.set(sx * 0.90, 0.001, 0);
    animGroup.add(paver);
  }
  paverGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.deckH + 0.028, 0.115, 0.012, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const kTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (0.990 - 0.058);
      const bz = sz * (L.deckD * 0.5 - 0.036);
      const bracket = markNamedPart(makeMesh(`corner_bracket_${kTag}`, bracketGeo, matIron));
      bracket.position.set(bx, -L.deckH * 0.5 + 0.004, bz);
      animGroup.add(bracket);

      const rivet = makeMesh(`bracket_rivet_${kTag}`, rivetGeo, matBrass);
      rivet.position.set(bx, -L.deckH * 0.5 + 0.004, bz + sz * 0.056);
      animGroup.add(rivet);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const ribPts = [
    [0, 0],
    [0.14, 0],
    [0.12, -0.05],
    [0.05, -L.underH * 0.85],
    [0, -L.underH * 0.85]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.068, 0.008, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`under_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matIron);
      rib.position.set(sx * 0.48, -L.deckH + 0.012, sz * (L.deckD * 0.5 - 0.18));
      if (sz < 0) rib.rotation.y = Math.PI;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.055, 0.46, 0.014, 2, 2.5, 0.72));
  const keelPlinth = markNamedPart(makeMesh('under_keel_plinth', keelGeo, matIron));
  keelPlinth.position.set(0, -L.slabThickness + 0.008, 0);
  animGroup.add(keelPlinth);
  keelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
  }));

  const coreCrystal = markNamedPart(makeMesh('soul_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matSoulCore, false));
  coreCrystal.scale.set(0.88, 1.35, 0.88);
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);

  const coreRing = markNamedPart(makeMesh('soul_core_ring', new THREE.TorusGeometry(L.rRing, 0.014, 8, 18), matBrass));
  coreRing.rotation.x = Math.PI * 0.5;
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);

  if (L.hasCornerLanterns) {
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.15, 0.082, 0.012, 1, 2.6, 0.84));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104, 0.026, 0.104, 0.008, 1, 2.6));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112, 0.048, 0.112, 0.010, 1, 2.6, 0.35));
    const wispGeo = makeFaceted(new THREE.OctahedronGeometry(L.rWisp, 0));
    const barGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.11, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const lx = sx * 0.84;
        const lz = sz * (L.deckD * 0.5 - 0.10);

        const post = markNamedPart(makeMesh(`lantern_post_${lTag}`, postGeo, matIron));
        post.position.set(lx, 0.062, lz);
        animGroup.add(post);

        const collar = makeMesh(`lantern_collar_${lTag}`, collarGeo, matBrass);
        collar.position.set(lx, 0.142, lz);
        animGroup.add(collar);

        const wisp = makeMesh(`lantern_wisp_${lTag}`, wispGeo, matSoulCore, false);
        wisp.position.set(lx, 0.195, lz);
        wisp.scale.set(0.85, 1.25, 0.85);
        animGroup.add(wisp);

        const bar = makeMesh(`lantern_finial_bar_${lTag}`, barGeo, matIron);
        bar.position.set(lx, 0.195, lz - sz * 0.034);
        animGroup.add(bar);

        const cap = makeMesh(`lantern_cap_${lTag}`, capGeo, matIron);
        cap.position.set(lx, 0.258, lz);
        animGroup.add(cap);
      }
    }
    postGeo.dispose(); collarGeo.dispose(); capGeo.dispose(); wispGeo.dispose(); barGeo.dispose();

    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));
    for (const sx of [-1, 1]) {
      const shard = makeMesh(`spectral_float_shard_${sx > 0 ? 'l' : 'r'}`, shardGeo, matSoulCore, false);
      shard.position.set(sx * 0.66, -L.slabThickness - 0.055, 0);
      shard.scale.set(0.7, 1.45, 0.7);
      shard.rotation.z = sx * 0.22;
      shard.userData.allowFloat = true;
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

  addAutoCollider([deckMesh, underSlab], {
    name: 'col_platform_deck',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}