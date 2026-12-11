// Asset: iron_maiden_spiked | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow anthropomorphic iron sarcophagus on stepped stone plinth, dual hinged spiked doors (door_l_pivot, door_r_pivot), sculpted face-mask with night-glow eyes, wrought-iron bands/chains, and interior arcane rune sigil.
// Rig: hinge_mechanism | Align: bottom-only | 60-30-10 Dark Forged Iron / Burnished Trim / Emissive Rune Accents

export const meta = {
  id: 'iron_maiden_spiked',
  name: 'Spiked Iron Maiden',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'kinetic_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'iron_maiden', 'trap', 'sarcophagus', 'medieval', 'gothic', 'spikes'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow spiked chamber for relic, skeleton, or trap VFX placement',
    top_stack: 'Crown apex of the sarcophagus for candles, skulls, or status VFX',
    slot_1: 'Front stone plinth step for offerings, pressure plate, or lantern props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'gilded_inquisitor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    spikeRows: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasSideChains: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Dungeon Maiden',
      values: { colorway: 'forged_iron', accentColor: '', scale: 1.0, spikeRows: 5, hasSideChains: true, openAmount: 0.45, nightMode: false }
    },
    compact_min: {
      label: 'Sealed Crypt Sarcophagus',
      values: { colorway: 'rusted_crypt', accentColor: '', scale: 0.80, spikeRows: 3, hasSideChains: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Inquisitor Maiden',
      values: { colorway: 'gilded_inquisitor', accentColor: '', scale: 1.25, spikeRows: 6, hasSideChains: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Cursed Ritual Maiden',
      values: { colorway: 'forged_iron', accentColor: '#FF3B6B', scale: 1.05, spikeRows: 5, hasSideChains: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Gilded Reliquary Maiden',
      values: { colorway: 'gilded_inquisitor', accentColor: '#00E5FF', scale: 0.95, spikeRows: 4, hasSideChains: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_shackle_wall',
    'iron_hanging_cage',
    'wall_mounted_torch',
    'stone_altar_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'gilded_inquisitor'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const spikeRows = clampInt(options.spikeRows, 3, 6, 5);
  const hasSideChains = options.hasSideChains !== undefined ? Boolean(options.hasSideChains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, spikeRows, hasSideChains, openAmount, nightMode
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
    forged_iron:       { iron: '#3E4550', trim: '#7A8494', spike: '#B8C4D0', stone: '#686F7A', wood: '#4A3123', glow: '#FF9E2C' },
    rusted_crypt:      { iron: '#4F3E37', trim: '#7C5842', spike: '#A69D94', stone: '#5C5A58', wood: '#3A281E', glow: '#FF3B6B' },
    gilded_inquisitor: { iron: '#333945', trim: '#D4A24C', spike: '#C4CED8', stone: '#737982', wood: '#4E2C24', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const plinthStepH = 0.045 * S;
  const plinthW = 0.98 * S;
  const plinthD = 0.78 * S;
  const cabinetBaseY = plinthH + plinthStepH;

  const bodyW = 0.72 * S;
  const torsoH = 1.34 * S;
  const backD = 0.30 * S;
  const wallT = 0.064 * S;
  const backWallT = 0.056 * S;
  const torsoCenterY = cabinetBaseY + torsoH * 0.5;
  const shoulderTopY = cabinetBaseY + torsoH;

  const neckH = 0.075 * S;
  const headW = 0.44 * S;
  const headH = 0.34 * S;
  const headCenterY = shoulderTopY + neckH + headH * 0.5;
  const headTopY = shoulderTopY + neckH + headH;

  const doorD = 0.082 * S;
  const doorGap = 0.004 * S;
  const doorHalfW = bodyW * 0.5 - doorGap;
  const rSpike = 0.014 * S;
  const spikeLen = 0.105 * S;
  const rHinge = 0.022 * S;
  const rRivet = 0.011 * S;
  const rChain = 0.012 * S;
  const crownH = hasSideChains ? 0.14 * S : 0.03 * S;
  const totalTopY = headTopY + crownH;

  const L = strictLayout({
    S, plinthH, plinthStepH, plinthW, plinthD, cabinetBaseY,
    bodyW, torsoH, backD, wallT, backWallT, torsoCenterY, shoulderTopY,
    neckH, headW, headH, headCenterY, headTopY,
    doorD, doorGap, doorHalfW, rSpike, spikeLen, rHinge, rRivet, rChain, crownH, totalTopY
  });

  const matStone = makeMat('mat_maiden_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_maiden_lining', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02
  });
  const matIron = makeMat('mat_maiden_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_maiden_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matSpike = makeMat('mat_maiden_spike', 'metal_hardware', {
    color: pal.spike, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_maiden_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_maiden_stone) matByName.mat_maiden_stone.color.set(p.stone);
    if (matByName.mat_maiden_lining) matByName.mat_maiden_lining.color.set(p.wood);
    if (matByName.mat_maiden_iron) matByName.mat_maiden_iron.color.set(p.iron);
    if (matByName.mat_maiden_trim) matByName.mat_maiden_trim.color.set(p.trim);
    if (matByName.mat_maiden_spike) matByName.mat_maiden_spike.color.set(p.spike);
    if (matByName.mat_maiden_glow) {
      matByName.mat_maiden_glow.color.set(gHex);
      setDayEmissive(matByName.mat_maiden_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_maiden_glow, gHex, 1.45);
    }
    if (matByName.mat_interior_rune_decal) {
      setDayEmissive(matByName.mat_interior_rune_decal, gHex, 0.15);
      setNightEmissive(matByName.mat_interior_rune_decal, gHex, 1.25);
    }
  });

  // 1. Stepped Stone Plinth & Anchor Clamps
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.5, 0.96));
  const plinthMesh = markNamedPart(makeMesh('maiden_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.06 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.14 * S, L.plinthStepH, L.backD + 0.24 * S, 0.014 * S, 2, 2.5));
  const plinthStep = markNamedPart(makeMesh('maiden_plinth_step', plinthStepGeo, matStone));
  plinthStep.position.set(0, L.plinthH + L.plinthStepH * 0.5, -0.10 * S);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.plinthH + 0.012 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrim);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), L.plinthH * 0.5 + 0.004 * S, -0.06 * S + sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(clampMesh);
    }
  }
  clampGeo.dispose();

  // 2. Hollow Sarcophagus Back Chamber (Forward-Opening Recessed Cavity)
  const backShellGeo = makeRecessedPanel(L.bodyW, L.torsoH, L.backD, L.wallT, L.backD - L.backWallT, 0.018 * S, { upAxis: '+z' });
  const backShell = markNamedPart(makeMesh('maiden_back_chamber', backShellGeo, matIron));
  backShell.position.set(0, L.torsoCenterY, -L.backD * 0.5);
  animGroup.add(backShell);
  backShellGeo.dispose();

  const liningW = L.bodyW - L.wallT * 2 - 0.012 * S;
  const liningH = L.torsoH - L.wallT * 2 - 0.012 * S;
  const liningGeo = makeRoundedBox(liningW, liningH, 0.018 * S, 0.006 * S, 1, 2.4);
  const liningMesh = markNamedPart(makeMesh('maiden_interior_lining', liningGeo, matWood));
  liningMesh.position.set(0, L.torsoCenterY, -L.backD + L.backWallT + 0.009 * S);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // Interior Arcane Rune Sigil Decal (visible when doors open)
  const matRuneDecal = makeCanvasDecal('mat_interior_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const b = ((i + 2) / 6) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
      ctx2d.lineTo(w * 0.5 + Math.cos(b) * w * 0.36, h * 0.5 + Math.sin(b) * h * 0.36);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('maiden_interior_sigil', liningMesh, matRuneDecal, [liningW * 0.56, liningW * 0.56], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Back-wall forged iron spikes pointing forward (+Z)
  const spikeGeo = makeLatheProfile([
    [0, 0],
    [L.rSpike * 1.55, 0],
    [L.rSpike * 1.55, 0.014 * S],
    [L.rSpike * 0.92, 0.020 * S],
    [L.rSpike * 0.28, L.spikeLen * 0.78],
    [0, L.spikeLen]
  ], 8);

  const spikeBotY = L.cabinetBaseY + L.wallT + 0.10 * S;
  const spikeTopY = L.shoulderTopY - L.wallT - 0.10 * S;
  const backSpikeZ = -L.backD + L.backWallT + 0.012 * S;
  for (let r = 0; r < spikeRows; r++) {
    const t = spikeRows > 1 ? r / (spikeRows - 1) : 0.5;
    const sy = spikeBotY + t * (spikeTopY - spikeBotY);
    for (const [si, sx] of [[-1, -liningW * 0.28], [1, liningW * 0.28]]) {
      const sp = makeMesh(`back_spike_${r}_${si < 0 ? 'r' : 'l'}`, spikeGeo, matSpike);
      sp.position.set(sx, sy, backSpikeZ);
      sp.rotation.x = Math.PI * 0.5;
      animGroup.add(sp);
    }
  }

  // Interior Ankle & Wrist Restraint Cuffs
  const cuffGeo = new THREE.TorusGeometry(0.055 * S, 0.011 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const wristCuff = makeMesh(`interior_cuff_wrist_${sx > 0 ? 'l' : 'r'}`, cuffGeo, matTrim);
    wristCuff.position.set(sx * (liningW * 0.44), L.torsoCenterY + 0.06 * S, -L.backD * 0.55);
    wristCuff.rotation.y = Math.PI * 0.5;
    animGroup.add(wristCuff);
  }
  cuffGeo.dispose();

  // 3. Sculpted Shoulder Collar & Hollow Head Hood (Back Half)
  const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, L.neckH + 0.03 * S, L.backD + 0.014 * S, 0.018 * S, 2, 2.4, 0.78));
  const shoulderCollar = markNamedPart(makeMesh('maiden_shoulder_collar', shoulderGeo, matTrim));
  shoulderCollar.position.set(0, L.shoulderTopY + L.neckH * 0.42, -L.backD * 0.5);
  animGroup.add(shoulderCollar);
  shoulderGeo.dispose();

  const headBackGeo = makeRecessedPanel(L.headW, L.headH, L.backD * 0.92, 0.052 * S, L.backD * 0.72, 0.022 * S, { upAxis: '+z' });
  const headBack = markNamedPart(makeMesh('maiden_head_hood', headBackGeo, matIron));
  headBack.position.set(0, L.headCenterY, -L.backD * 0.46);
  animGroup.add(headBack);
  headBackGeo.dispose();

  const headCrownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.headW * 0.52, 0],
    [L.headW * 0.48, 0.045 * S],
    [L.headW * 0.30, 0.095 * S],
    [0, 0.115 * S]
  ], 16, [1.0, 1.0, 0.76]));
  const headCrownCap = markNamedPart(makeMesh('maiden_head_dome', headCrownCapGeo, matIron));
  headCrownCap.position.set(0, L.headTopY - 0.018 * S, -L.backD * 0.44);
  animGroup.add(headCrownCap);
  headCrownCapGeo.dispose();

  // Head chamber spikes (2 upper temple spikes)
  for (const sx of [-1, 1]) {
    const hSp = makeMesh(`head_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matSpike);
    hSp.position.set(sx * L.headW * 0.18, L.headCenterY, -L.backD * 0.78);
    hSp.rotation.x = Math.PI * 0.5;
    animGroup.add(hSp);
  }

  // 4. Back-3/4 Architectural Detail: Vertical Spine Ribs, Horizontal Straps, Rivets & Back Crest Decal
  const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.torsoH + 0.02 * S, 0.036 * S, 0.010 * S, 1, 2.6));
  for (const [ri, rx] of [[1, -L.bodyW * 0.34], [2, 0], [3, L.bodyW * 0.34]]) {
    const rib = makeMesh(`back_spine_rib_${ri}`, spineRibGeo, matTrim);
    rib.position.set(rx, L.torsoCenterY, -L.backD - 0.010 * S);
    animGroup.add(rib);
  }
  spineRibGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.032 * S, 0.068 * S, L.backD + 0.034 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const strapFracList = [0.16, 0.50, 0.84];
  for (const [si, frac] of strapFracList.entries()) {
    const sy = L.cabinetBaseY + L.torsoH * frac;
    const strap = makeMesh(`back_hoop_strap_${si + 1}`, backStrapGeo, matTrim);
    strap.position.set(0, sy, -L.backD * 0.5 - 0.008 * S);
    animGroup.add(strap);
    for (const rx of [-L.bodyW * 0.34, 0, L.bodyW * 0.34]) {
      const rv = makeMesh(`back_rivet_${si + 1}_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`, rivetGeo, matSpike);
      rv.position.set(rx, sy, -L.backD - 0.028 * S);
      animGroup.add(rv);
    }
  }
  backStrapGeo.dispose();

  const matBackCrest = makeCanvasDecal('mat_back_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B2';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C8CFD8';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XIII', w * 0.5, h * 0.5, w - 44);
  }, { width: 192, height: 128, roughness: 0.42, metalness: 0.35 });
  mountSurfaceDecal('maiden_back_plaque', backShell, matBackCrest, [0.22 * S, 0.14 * S], {
    face: '-z', offsetUV: [0, 0.20 * S], surfaceOffset: 0.026 * S, parent: animGroup
  });

  // 5. Dual Hinged Front Doors (door_l_pivot on +X, door_r_pivot on -X)
  const openAng = openAmount * 1.65;
  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorHalfW, L.torsoH - 0.016 * S, L.doorD, 0.018 * S, 2, 2.4));
  const doorStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorHalfW + 0.012 * S, 0.064 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.048 * S],
    [L.rHinge * 0.72, -0.048 * S],
    [L.rHinge, -0.036 * S],
    [L.rHinge, 0.036 * S],
    [L.rHinge * 0.72, 0.048 * S],
    [0, 0.048 * S]
  ], 10);

  const maskHalfW = L.headW * 0.5 - L.doorGap;
  const maskGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskHalfW, L.headH - 0.012 * S, L.doorD * 1.15, 0.022 * S, 2, 2.3));
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskHalfW * 0.72, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const eyeSlitGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskHalfW * 0.42, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.4));

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.bodyW * 0.5, L.torsoCenterY, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * openAng, 0]
    });

    const inwardX = -sgn * (L.doorHalfW * 0.5 + L.doorGap * 0.5);
    const doorMesh = markNamedPart(makeMesh(`maiden_door_${side}`, doorSlabGeo, matIron));
    doorMesh.position.set(inwardX, 0, L.doorD * 0.5);
    doorOffset.add(doorMesh);

    // Sculpted Maiden Half-Mask Visor extending into head zone
    const maskInwardX = -sgn * (L.bodyW * 0.5 - maskHalfW * 0.5 - L.doorGap);
    const maskRelY = L.headCenterY - L.torsoCenterY;
    const maskBridge = makeMesh(`door_neck_bridge_${side}`, makeRoundedBox(maskHalfW * 0.92, L.neckH + 0.04 * S, L.doorD * 0.86, 0.012 * S, 1, 2.5), matTrim);
    maskBridge.position.set(maskInwardX, L.torsoH * 0.5 + L.neckH * 0.45, L.doorD * 0.48);
    doorOffset.add(maskBridge);

    const maskMesh = markNamedPart(makeMesh(`maiden_mask_${side}`, maskGeo, matTrim));
    maskMesh.position.set(maskInwardX, maskRelY, L.doorD * 0.56);
    doorOffset.add(maskMesh);

    const browMesh = makeMesh(`maiden_brow_${side}`, browGeo, matIron);
    browMesh.position.set(maskInwardX, maskRelY + 0.048 * S, L.doorD * 1.12);
    browMesh.rotation.z = sgn * 0.14;
    doorOffset.add(browMesh);

    const eyeMesh = makeMesh(`maiden_eye_${side}`, eyeSlitGeo, matGlow, false);
    eyeMesh.position.set(maskInwardX, maskRelY + 0.016 * S, L.doorD * 1.13);
    doorOffset.add(eyeMesh);

    // Horizontal Iron Straps, Rivets & External Barrel Hinges
    for (const [si, frac] of strapFracList.entries()) {
      const relY = (frac - 0.5) * L.torsoH;
      const dStrap = makeMesh(`door_strap_${side}_${si + 1}`, doorStrapGeo, matTrim);
      dStrap.position.set(inwardX, relY, L.doorD + 0.008 * S);
      doorOffset.add(dStrap);

      const knuckle = makeMesh(`door_hinge_${side}_${si + 1}`, hingeKnuckleGeo, matTrim);
      knuckle.position.set(0, relY, 0.004 * S);
      doorOffset.add(knuckle);

      for (const rf of [0.22, 0.78]) {
        const rv = makeMesh(`door_rivet_${side}_${si + 1}_${rf < 0.5 ? 'o' : 'i'}`, rivetGeo, matSpike);
        rv.position.set(-sgn * (L.doorHalfW * rf), relY, L.doorD + 0.022 * S);
        doorOffset.add(rv);
      }
    }

    // Center Lock Clasp (Asymmetric Hasp on Right Door, Staple & Glowing Gem on Left Door)
    const seamX = -sgn * (L.bodyW * 0.5 - 0.026 * S);
    if (side === 'l') {
      const lockEscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.045 * S, 0.065 * S], [0.045 * S, 0.065 * S], [0.036 * S, -0.055 * S], [0, -0.082 * S], [-0.036 * S, -0.055 * S]],
        0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
      ));
      const lockEsc = markNamedPart(makeMesh('maiden_lock_plate', lockEscGeo, matTrim));
      lockEsc.position.set(seamX, 0.02 * S, L.doorD + 0.012 * S);
      doorOffset.add(lockEsc);
      lockEscGeo.dispose();

      const lockGem = makeMesh('maiden_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
      lockGem.position.set(seamX, 0.02 * S, L.doorD + 0.030 * S);
      doorOffset.add(lockGem);
    } else {
      const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.8));
      const hasp = markNamedPart(makeMesh('maiden_lock_hasp', haspGeo, matSpike));
      hasp.position.set(seamX - 0.015 * S, 0.02 * S, L.doorD + 0.016 * S);
      doorOffset.add(hasp);
      haspGeo.dispose();
    }

    // Interior Door Spikes pointing inward (-Z)
    for (let r = 0; r < spikeRows; r++) {
      const t = spikeRows > 1 ? r / (spikeRows - 1) : 0.5;
      const relY = (spikeBotY + t * (spikeTopY - spikeBotY)) - L.torsoCenterY;
      const staggerY = relY + ((r % 2 === 0 ? 1 : -1) * 0.018 * S);
      const sp = makeMesh(`door_spike_${side}_${r}`, spikeGeo, matSpike);
      sp.position.set(inwardX, staggerY, 0.008 * S);
      sp.rotation.x = -Math.PI * 0.5;
      doorOffset.add(sp);
    }
  }

  doorSlabGeo.dispose();
  doorStrapGeo.dispose();
  hingeKnuckleGeo.dispose();
  maskGeo.dispose();
  browGeo.dispose();
  eyeSlitGeo.dispose();
  spikeGeo.dispose();
  rivetGeo.dispose();

  // 6. Optional Structure: Gothic Crown Finial & Draped Side Shackle Chains
  if (hasSideChains) {
    const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.62, 0.032 * S, L.backD * 0.62, 0.008 * S, 1, 2.6));
    const crownBase = markNamedPart(makeMesh('maiden_crown_base', crownBaseGeo, matTrim));
    crownBase.position.set(0, L.headTopY + 0.088 * S, -L.backD * 0.44);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const spireGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.014 * S, 0.065 * S],
      [0, 0.125 * S]
    ], 8);
    for (const [ci, cx, ch] of [[1, -0.095 * S, 0.82], [2, 0, 1.10], [3, 0.095 * S, 0.82]]) {
      const spire = makeMesh(`maiden_crown_spire_${ci}`, spireGeo, matSpike);
      spire.position.set(cx, L.headTopY + 0.096 * S, -L.backD * 0.44);
      spire.scale.set(1, ch, 1);
      animGroup.add(spire);
    }
    spireGeo.dispose();

    const crownGem = makeMesh('maiden_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGlow, false);
    crownGem.position.set(0, L.headTopY + 0.135 * S, -L.backD * 0.44 + 0.038 * S);
    animGroup.add(crownGem);

    const anchorRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 12);
    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const topAnchor = [sgn * (L.bodyW * 0.5 + 0.024 * S), L.cabinetBaseY + L.torsoH * 0.72, -L.backD * 0.55];
      const botAnchor = [sgn * (L.plinthW * 0.5 - 0.022 * S), L.plinthH * 0.65, -L.backD * 0.55];

      const topRing = makeMesh(`side_ring_top_${side}`, anchorRingGeo, matTrim);
      topRing.position.set(topAnchor[0], topAnchor[1], topAnchor[2]);
      topRing.rotation.y = Math.PI * 0.5;
      animGroup.add(topRing);

      const botRing = makeMesh(`side_ring_bot_${side}`, anchorRingGeo, matTrim);
      botRing.position.set(botAnchor[0], botAnchor[1], botAnchor[2]);
      botRing.rotation.y = Math.PI * 0.5;
      animGroup.add(botRing);

      const chainPts = [
        topAnchor,
        [sgn * (L.bodyW * 0.5 + 0.075 * S), L.cabinetBaseY + L.torsoH * 0.50, -L.backD * 0.55],
        [sgn * (L.bodyW * 0.5 + 0.095 * S), L.cabinetBaseY + L.torsoH * 0.24, -L.backD * 0.55],
        botAnchor
      ];
      const chainGeo = makeTaperedTube(chainPts, L.rChain, 14, 6, { profile: 'round', capEnds: true });
      const chainMesh = markNamedPart(makeMesh(`maiden_side_chain_${side}`, chainGeo, matSpike));
      animGroup.add(chainMesh);
      chainGeo.dispose();

      // Side structural iron buttress strut bridging cabinet to plinth
      makeStrutBetween(`side_buttress_${side}`,
        [sgn * (L.bodyW * 0.5 - 0.01 * S), L.cabinetBaseY + 0.24 * S, -L.backD * 0.55],
        [sgn * (L.plinthW * 0.5 - 0.07 * S), L.plinthH - 0.01 * S, -L.backD * 0.55],
        [0.018 * S, 0.024 * S], matTrim, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
    anchorRingGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.torsoCenterY - 0.12 * S, -L.backD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY, -L.backD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.plinthD * 0.34 - 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_iron_maiden_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}