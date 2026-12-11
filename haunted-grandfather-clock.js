// Asset: haunted_grandfather_clock | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Gothic tiered plinth -> hollow recessed pendulum trunk + hinged glass door -> sculpted hood + circular Roman dial + articulated hands & optional broken-pediment spires.

export const meta = {
  id: 'haunted_grandfather_clock',
  name: 'Haunted Grandfather Clock',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'animated_pendulum', 'night_glow', 'customizable_colorway'],
  sceneTags: ['haunted', 'gothic', 'clock', 'grandfather_clock', 'mansion', 'spooky', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow pendulum trunk cavity for hiding keys, scrolls, or spectral relics',
    top_stack: 'Upper cornice ledge for candles, ravens, or small gothic ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ebony_crypt',
      options: ['ebony_crypt', 'aged_mahogany', 'phantom_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.75,
      max: 2.55,
      step: 0.10
    },
    hasSpireCrest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ebony Crypt Clock',
      values: { colorway: 'ebony_crypt', accentColor: '', clockHeight: 2.15, hasSpireCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Clock',
      values: { colorway: 'aged_mahogany', accentColor: '', clockHeight: 1.75, hasSpireCrest: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mansion Tower Clock',
      values: { colorway: 'phantom_walnut', accentColor: '', clockHeight: 2.55, hasSpireCrest: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Spectral Chime',
      values: { colorway: 'ebony_crypt', accentColor: '#00E5FF', clockHeight: 2.25, hasSpireCrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat-Crown Crimson Relic',
      values: { colorway: 'aged_mahogany', accentColor: '#FF3B6B', clockHeight: 2.05, hasSpireCrest: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_candelabra',
    'haunted_portrait_frame',
    'ornate_skeleton_key',
    'cobweb_wooden_bookshelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ebony_crypt', 'aged_mahogany', 'phantom_walnut'], 'ebony_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockHeight = clamp(options.clockHeight, 1.75, 2.55, 2.15);
  const hasSpireCrest = options.hasSpireCrest !== undefined ? Boolean(options.hasSpireCrest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockHeight, hasSpireCrest, openAmount, nightMode, scale: scaleVal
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
    ebony_crypt:    { wood: '#3A3138', woodDark: '#262026', brass: '#CFA04C', iron: '#353C47', glow: '#38F2B0', dialBg: '#EDE3CC', dialInk: '#1D1820' },
    aged_mahogany:  { wood: '#6A3628', woodDark: '#472118', brass: '#DCAA4E', iron: '#3B363A', glow: '#FF9E2C', dialBg: '#F4E8CF', dialInk: '#2B1812' },
    phantom_walnut: { wood: '#574638', woodDark: '#3A2E25', brass: '#BFA46A', iron: '#333A42', glow: '#8B6EFF', dialBg: '#E6E2D5', dialInk: '#1B1C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.ebony_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = clockHeight * S;
  const footH = 0.055 * S;
  const plinthLowerH = 0.14 * S;
  const plinthUpperH = 0.28 * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.36 * S;
  const trunkW = 0.42 * S;
  const trunkD = 0.28 * S;
  const trunkWall = 0.036 * S;
  const trunkRecessD = trunkD * 0.74;
  const hoodH = 0.46 * S;
  const hoodW = 0.52 * S;
  const hoodD = 0.34 * S;
  const collarH = 0.075 * S;
  const corniceH = 0.085 * S;
  const crestReserveH = hasSpireCrest ? 0.26 * S : 0.06 * S;
  const trunkH = Math.max(0.68 * S, totalH - (footH + plinthLowerH + plinthUpperH + collarH + hoodH + corniceH + crestReserveH));

  const plinthLowerY = footH + plinthLowerH * 0.5;
  const plinthUpperY = footH + plinthLowerH + plinthUpperH * 0.5;
  const trunkBotY = footH + plinthLowerH + plinthUpperH;
  const trunkCenterY = trunkBotY + trunkH * 0.5;
  const trunkTopY = trunkBotY + trunkH;
  const collarCenterY = trunkTopY + collarH * 0.5;
  const hoodBotY = trunkTopY + collarH;
  const hoodCenterY = hoodBotY + hoodH * 0.5;
  const hoodTopY = hoodBotY + hoodH;
  const corniceCenterY = hoodTopY + corniceH * 0.5;
  const corniceTopY = hoodTopY + corniceH;

  const doorW = trunkW - trunkWall * 1.1;
  const doorH = trunkH - trunkWall * 1.1;
  const doorThick = 0.024 * S;
  const trunkFrontZ = trunkD * 0.5;
  const cavityCenterZ = trunkFrontZ - trunkRecessD * 0.52;
  const rDial = Math.min(hoodW, hoodH) * 0.36;
  const rBob = 0.062 * S;
  const rWeight = 0.022 * S;
  const weightOffsetX = trunkW * 0.26;
  const rCol = 0.024 * S;
  const rOrb = 0.042 * S;
  const rKnob = 0.015 * S;

  const L = strictLayout({
    S, totalH, footH, plinthLowerH, plinthUpperH, plinthW, plinthD,
    trunkW, trunkH, trunkD, trunkWall, trunkRecessD,
    collarH, hoodW, hoodH, hoodD, corniceH,
    plinthLowerY, plinthUpperY, trunkBotY, trunkCenterY, trunkTopY,
    collarCenterY, hoodBotY, hoodCenterY, hoodTopY, corniceCenterY, corniceTopY,
    doorW, doorH, doorThick, trunkFrontZ, cavityCenterZ,
    rDial, rBob, rWeight, weightOffsetX, rCol, rOrb, rKnob,
    hasSpireCrest
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#A9D6DF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;

    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.12, cx, cy, rad);
    grad.addColorStop(0, pal.dialBg);
    grad.addColorStop(0.82, '#D7C9AA');
    grad.addColorStop(1, '#A69374');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rad * (isHour ? 0.86 : 0.90);
      const r1 = rad * 0.94;
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(ang) * rad * 0.78;
      const ny = cy + Math.sin(ang) * rad * 0.78;
      ctx2d.fillText(numerals[i], nx, ny, 66);
    }

    ctx2d.strokeStyle = '#6A5B47';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rad * 0.35, cy - rad * 0.18);
    ctx2d.lineTo(cx - rad * 0.12, cy - rad * 0.04);
    ctx2d.lineTo(cx + rad * 0.08, cy + rad * 0.16);
    ctx2d.stroke();

    ctx2d.fillStyle = '#332C38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - rad * 0.34, rad * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D9B85C';
    ctx2d.beginPath();
    ctx2d.arc(cx - rad * 0.02, cy - rad * 0.34, rad * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#332C38';
    ctx2d.beginPath();
    ctx2d.arc(cx + rad * 0.03, cy - rad * 0.36, rad * 0.075, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('NOCTIS XIII', cx, cy + rad * 0.38, rad * 0.85);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.42, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.48 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ebony_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.45);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.48);
    }
  });

  // 1. Base Feet & Stepped Gothic Plinth
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.044 * S, L.footH * 0.35],
    [0.038 * S, L.footH * 0.72], [0.028 * S, L.footH], [0, L.footH]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), 0, sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowerGeo = makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.016 * S, 2, smooth, 0.96);
  const plinthLower = markNamedPart(makeMesh('clock_plinth_lower', plinthLowerGeo, matWoodDark));
  plinthLower.position.set(0, L.plinthLowerY, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeRoundedBox(L.plinthW * 0.88, L.plinthUpperH, L.plinthD * 0.88, 0.014 * S, 2, smooth, 0.95);
  const plinthUpper = markNamedPart(makeMesh('clock_plinth_upper', plinthUpperGeo, matWood));
  plinthUpper.position.set(0, L.plinthUpperY, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const plinthFrontPanelGeo = makeRecessedPanel(L.plinthW * 0.68, L.plinthUpperH * 0.72, 0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const plinthFrontPanel = makeMesh('clock_plinth_front_panel', plinthFrontPanelGeo, matWoodDark);
  plinthFrontPanel.position.set(0, L.plinthUpperY, L.plinthD * 0.44 + 0.008 * S);
  animGroup.add(plinthFrontPanel);
  plinthFrontPanelGeo.dispose();

  const plinthMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.052 * S], [0.042 * S, 0], [0, -0.052 * S], [-0.042 * S, 0]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const plinthMedallion = makeMesh('clock_plinth_medallion', plinthMedallionGeo, matBrass);
  plinthMedallion.position.set(0, L.plinthUpperY, L.plinthD * 0.44 + 0.014 * S);
  animGroup.add(plinthMedallion);
  plinthMedallionGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.92, 0.032 * S, L.plinthD * 0.92, 0.009 * S, 2, smooth));
  const plinthCap = makeMesh('clock_plinth_molding', plinthCapGeo, matWoodDark);
  plinthCap.position.set(0, L.trunkBotY - 0.012 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // 2. Hollow Pendulum Trunk + Side Pilasters + Rear Battens
  const trunkGeo = makeRecessedPanel(L.trunkW, L.trunkH, L.trunkD, L.trunkWall, L.trunkRecessD, 0.012 * S, { upAxis: '+z' });
  const trunkMesh = markNamedPart(makeMesh('clock_trunk_body', trunkGeo, matWood));
  trunkMesh.position.set(0, L.trunkCenterY, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const pilasterGeo = makeRoundedBox(0.038 * S, L.trunkH - 0.018 * S, 0.036 * S, 0.009 * S, 1, smooth);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, L.trunkD * 0.72, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const pil = makeMesh(`clock_trunk_pilaster_${sx > 0 ? 'l' : 'r'}`, pilasterGeo, matWoodDark);
    pil.position.set(sx * (L.trunkW * 0.5 + 0.008 * S), L.trunkCenterY, L.trunkFrontZ - 0.016 * S);
    animGroup.add(pil);

    for (const [si, yFrac] of [[1, 0.25], [2, 0.75]]) {
      const strap = makeMesh(`clock_side_strap_${sx > 0 ? 'l' : 'r'}_${si}`, strapGeo, matIron);
      strap.position.set(sx * (L.trunkW * 0.5 + 0.005 * S), L.trunkBotY + L.trunkH * yFrac, 0);
      animGroup.add(strap);

      const riv = makeMesh(`clock_side_rivet_${sx > 0 ? 'l' : 'r'}_${si}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.trunkW * 0.5 + 0.017 * S), L.trunkBotY + L.trunkH * yFrac, 0);
      animGroup.add(riv);
    }
  }
  pilasterGeo.dispose();
  strapGeo.dispose();

  const rearBattenGeo = makeRoundedBox(L.trunkW * 0.84, 0.042 * S, 0.022 * S, 0.006 * S, 1, smooth);
  for (const [bi, yFrac] of [[1, 0.18], [2, 0.50], [3, 0.82]]) {
    const batten = makeMesh(`clock_rear_batten_${bi}`, rearBattenGeo, matWoodDark);
    batten.position.set(0, L.trunkBotY + L.trunkH * yFrac, -L.trunkD * 0.5 - 0.005 * S);
    animGroup.add(batten);
  }
  rearBattenGeo.dispose();

  const rearKeyLoop = makeMesh('clock_rear_winding_hook', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12), matBrass);
  rearKeyLoop.position.set(L.trunkW * 0.22, L.trunkBotY + L.trunkH * 0.64, -L.trunkD * 0.5 - 0.018 * S);
  rearKeyLoop.rotation.z = (rand() - 0.5) * 0.14;
  animGroup.add(rearKeyLoop);

  // 3. Swinging Pendulum & Twin Counterbalance Weights (Inside Hollow Trunk)
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.trunkTopY - 0.045 * S, L.cavityCenterZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    idleMotion: { swayAmpDeg: 10, swayHz: 0.5 }
  }));
  const pendLen = L.trunkH * 0.68;
  const pendRod = makeStrutBetween('pendulum_rod', [0, 0, 0], [0, -pendLen, 0], 0.0075 * S, matBrass, {
    embedA: 0.012 * S, embedB: 0.018 * S, radialSeg: 8, parent: pendulumPivot
  });
  pendRod.castShadow = true;

  const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S], [L.rBob * 0.55, -0.016 * S], [L.rBob, -0.004 * S],
    [L.rBob, 0.004 * S], [L.rBob * 0.55, 0.016 * S], [0, 0.020 * S]
  ], 16));
  const pendBob = markNamedPart(makeMesh('pendulum_bob', bobGeo, matBrass));
  pendBob.rotation.x = Math.PI * 0.5;
  pendBob.position.set(0, -pendLen, 0);
  pendulumPivot.add(pendBob);
  bobGeo.dispose();

  const pendGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBob * 0.34, 0)));
  const pendGem = makeMesh('pendulum_spectral_core', pendGemGeo, matGlow, false);
  pendGem.position.set(0, -pendLen, 0.018 * S);
  pendulumPivot.add(pendGem);
  pendGemGeo.dispose();

  const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rWeight, 0.014 * S], [L.rWeight, 0.145 * S], [L.rWeight * 0.45, 0.168 * S], [0, 0.175 * S]
  ], 10));
  for (const [wi, wx, dropFrac] of [['l', -L.weightOffsetX, 0.42], ['r', L.weightOffsetX, 0.58]]) {
    const wTopY = L.trunkTopY - 0.03 * S;
    const wBotY = L.trunkTopY - L.trunkH * dropFrac;
    makeStrutBetween(`weight_chain_${wi}`, [wx, wTopY, L.cavityCenterZ - 0.012 * S], [wx, wBotY + 0.16 * S, L.cavityCenterZ - 0.012 * S], 0.004 * S, matIron, {
      embedA: 0.01 * S, embedB: 0.01 * S, radialSeg: 6, parent: animGroup
    });
    const wMesh = makeMesh(`clock_weight_${wi}`, weightGeo, matBrass);
    wMesh.position.set(wx, wBotY, L.cavityCenterZ - 0.012 * S);
    animGroup.add(wMesh);
  }
  weightGeo.dispose();

  // 4. Hinged Glass Pendulum Door (Zeroed Rest Pose, Opens Outward Around -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.trunkCenterY, L.trunkFrontZ + 0.006 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const frameBarW = 0.034 * S;
  const stileGeo = makeRoundedBox(frameBarW, L.doorH, L.doorThick, 0.006 * S, 1, smooth);
  const stileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matWoodDark));
  stileL.position.set(frameBarW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileL);

  const stileR = makeMesh('door_stile_r', stileGeo, matWoodDark);
  stileR.position.set(L.doorW - frameBarW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const innerSpanW = L.doorW - frameBarW * 2 + 0.008 * S;
  const railGeo = makeRoundedBox(innerSpanW, frameBarW, L.doorThick * 0.92, 0.005 * S, 1, smooth);
  for (const [ri, ry] of [['top', L.doorH * 0.5 - frameBarW * 0.5], ['bot', -L.doorH * 0.5 + frameBarW * 0.5]]) {
    const rail = makeMesh(`door_rail_${ri}`, railGeo, matWoodDark);
    rail.position.set(L.doorW * 0.5, ry, L.doorThick * 0.5);
    doorOffset.add(rail);
  }
  railGeo.dispose();

  const mullionVGeo = makeRoundedBox(0.012 * S, L.doorH - frameBarW * 1.8, 0.012 * S, 0.003 * S, 1, 2.6);
  const mullionV = makeMesh('door_mullion_v', mullionVGeo, matIron);
  mullionV.position.set(L.doorW * 0.5, 0, L.doorThick * 0.55);
  doorOffset.add(mullionV);
  mullionVGeo.dispose();

  const mullionHGeo = makeRoundedBox(innerSpanW - 0.006 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  const mullionH = makeMesh('door_mullion_h', mullionHGeo, matIron);
  mullionH.position.set(L.doorW * 0.5, L.doorH * 0.18, L.doorThick * 0.55);
  doorOffset.add(mullionH);
  mullionHGeo.dispose();

  const doorGlassGeo = makeRoundedBox(innerSpanW + 0.004 * S, L.doorH - frameBarW * 1.8, 0.005 * S, 0.001 * S, 1, 2.2);
  const doorGlass = makeMesh('door_glass_pane', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, 0, L.doorThick * 0.34);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.32], [2, -L.doorH * 0.32]]) {
    const hinge = makeMesh(`door_hinge_${hi}`, hingeKnuckleGeo, matBrass);
    hinge.position.set(0.002 * S, hy, L.doorThick * 0.55);
    doorOffset.add(hinge);
  }
  hingeKnuckleGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.032 * S], [0.014 * S, 0.032 * S], [0.010 * S, -0.038 * S], [0, -0.048 * S], [-0.010 * S, -0.038 * S]],
    0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const escutcheon = makeMesh('door_latch_plate', escutcheonGeo, matBrass);
  escutcheon.position.set(L.doorW - frameBarW * 0.5, 0.02 * S, L.doorThick + 0.004 * S);
  escutcheon.rotation.z = 0.05;
  doorOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const knobMesh = makeMesh('door_handle_knob', new THREE.SphereGeometry(L.rKnob, 10, 8), matBrass);
  knobMesh.position.set(L.doorW - frameBarW * 0.5, 0.03 * S, L.doorThick + 0.018 * S);
  doorOffset.add(knobMesh);

  // 5. Waist Collar & Upper Clock Hood
  const collarGeo = makeRoundedBox(L.trunkW * 1.06, L.collarH, L.trunkD * 1.06, 0.012 * S, 2, smooth, 1.16);
  const collarMesh = makeMesh('clock_waist_collar', collarGeo, matWoodDark);
  collarMesh.position.set(0, L.collarCenterY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const hoodGeo = makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.016 * S, 2, smooth, 1.02);
  const hoodMesh = markNamedPart(makeMesh('clock_hood_body', hoodGeo, matWood));
  hoodMesh.position.set(0, L.hoodCenterY, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.25, 0], [L.rCol * 1.25, 0.032 * S],
    [L.rCol * 0.85, 0.055 * S], [L.rCol * 0.92, L.hoodH * 0.5],
    [L.rCol * 0.78, L.hoodH - 0.055 * S], [L.rCol * 1.25, L.hoodH - 0.032 * S],
    [L.rCol * 1.25, L.hoodH], [0, L.hoodH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = makeMesh(`hood_colonnette_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matWoodDark);
      col.position.set(sx * (L.hoodW * 0.5 - 0.012 * S), L.hoodBotY, sz * (L.hoodD * 0.5 - 0.012 * S));
      animGroup.add(col);
    }
  }
  colGeo.dispose();

  for (const sx of [-1, 1]) {
    const louverGeo = makeRecessedPanel(0.026 * S, L.hoodH * 0.62, L.hoodD * 0.58, 0.024 * S, 0.014 * S, 0.005 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const louver = makeMesh(`hood_side_fret_${sx > 0 ? 'l' : 'r'}`, louverGeo, matIron);
    louver.position.set(sx * (L.hoodW * 0.5 + 0.006 * S), L.hoodCenterY, 0);
    animGroup.add(louver);
    louverGeo.dispose();
  }

  const hoodBackDoorGeo = makeRecessedPanel(L.hoodW * 0.64, L.hoodH * 0.68, 0.022 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const hoodBackDoor = makeMesh('hood_rear_service_panel', hoodBackDoorGeo, matWoodDark);
  hoodBackDoor.position.set(0, L.hoodCenterY, -L.hoodD * 0.5 - 0.006 * S);
  animGroup.add(hoodBackDoor);
  hoodBackDoorGeo.dispose();

  // 6. Circular Haunted Clock Dial, Bezel & Articulated Hands
  const dialZ = L.hoodD * 0.5 + 0.014 * S;
  const bezelMesh = markNamedPart(makeMesh('clock_dial_bezel', new THREE.TorusGeometry(L.rDial, 0.020 * S, 12, 28), matBrass));
  bezelMesh.position.set(0, L.hoodCenterY, dialZ + 0.006 * S);
  animGroup.add(bezelMesh);

  const dialBackGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rDial * 0.98, -0.014 * S], [L.rDial * 0.98, 0.008 * S], [0, 0.008 * S]
  ], 24);
  const dialBacking = markNamedPart(makeMesh('clock_dial_backing', dialBackGeo, matWoodDark));
  dialBacking.rotation.x = Math.PI * 0.5;
  dialBacking.position.set(0, L.hoodCenterY, dialZ);
  animGroup.add(dialBacking);
  dialBackGeo.dispose();

  mountSurfaceDecal('clock_dial_face', dialBacking, matDialDecal, [L.rDial * 1.76, L.rDial * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.hoodCenterY, dialZ + 0.018 * S], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.28] });
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, -0.022 * S], [0.008 * S, -0.022 * S], [0.012 * S, L.rDial * 0.36],
    [0.020 * S, L.rDial * 0.44], [0, L.rDial * 0.56], [-0.020 * S, L.rDial * 0.44], [-0.012 * S, L.rDial * 0.36]
  ], 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const hourHand = makeMesh('clock_hour_hand', hourGeo, matIron);
  hourOffset.add(hourHand);
  hourGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.hoodCenterY, dialZ + 0.026 * S], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.5, spinAxis: 'z' }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, 0.48] });
  const minuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, -0.028 * S], [0.006 * S, -0.028 * S], [0.009 * S, L.rDial * 0.62],
    [0.014 * S, L.rDial * 0.68], [0, L.rDial * 0.80], [-0.014 * S, L.rDial * 0.68], [-0.009 * S, L.rDial * 0.62]
  ], 0.005 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const minuteHand = makeMesh('clock_minute_hand', minuteGeo, matIron);
  minuteOffset.add(minuteHand);
  minuteGeo.dispose();

  const hubCap = makeMesh('clock_dial_center_cap', new THREE.SphereGeometry(0.015 * S, 10, 8), matBrass);
  hubCap.position.set(0, L.hoodCenterY, dialZ + 0.032 * S);
  animGroup.add(hubCap);

  const dialGlassGeo = makeLatheProfile([
    [0, 0.020 * S], [L.rDial * 0.55, 0.017 * S], [L.rDial * 0.94, 0.004 * S], [L.rDial * 0.96, 0]
  ], 20);
  const dialGlass = makeMesh('clock_dial_crystal', dialGlassGeo, matGlass, false);
  dialGlass.rotation.x = Math.PI * 0.5;
  dialGlass.position.set(0, L.hoodCenterY, dialZ + 0.024 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const spandrel = makeMesh(`dial_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      spandrel.position.set(sx * (L.hoodW * 0.38), L.hoodCenterY + sy * (L.hoodH * 0.37), L.hoodD * 0.5 + 0.010 * S);
      animGroup.add(spandrel);
    }
  }
  rivetGeo.dispose();

  // 7. Crown Cornice & Optional Gothic Spire Crest
  const corniceGeo = makeRoundedBox(L.hoodW * 1.14, L.corniceH, L.hoodD * 1.14, 0.014 * S, 2, smooth, 1.08);
  const corniceMesh = markNamedPart(makeMesh('clock_crown_cornice', corniceGeo, matWoodDark));
  corniceMesh.position.set(0, L.corniceCenterY, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const crownTopRecessGeo = makeRecessedPanel(L.hoodW * 0.92, 0.028 * S, L.hoodD * 0.88, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const crownTopRecess = makeMesh('clock_crown_top_cap', crownTopRecessGeo, matWood);
  crownTopRecess.position.set(0, L.corniceTopY + 0.008 * S, 0);
  animGroup.add(crownTopRecess);
  crownTopRecessGeo.dispose();

  if (L.hasSpireCrest) {
    const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.045 * S, 0], [0.24 * S, 0], [0.25 * S, 0.055 * S], [0.17 * S, 0.115 * S],
      [0.095 * S, 0.145 * S], [0.055 * S, 0.115 * S], [0.095 * S, 0.075 * S], [0.045 * S, 0.045 * S]
    ], 0.068 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const scroll = makeMesh(`crown_pediment_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matWood);
      scroll.position.set(0, L.corniceTopY + 0.006 * S, 0);
      if (sx < 0) scroll.rotation.y = Math.PI;
      animGroup.add(scroll);
    }
    scrollGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.022 * S, 0.025 * S], [0.032 * S, 0.055 * S],
      [0.016 * S, 0.095 * S], [0.022 * S, 0.125 * S], [0.008 * S, 0.205 * S], [0, 0.235 * S]
    ], 12));
    for (const [si, sx, sy, sScale] of [['l', -L.hoodW * 0.44, L.corniceTopY + 0.004 * S, 0.85], ['r', L.hoodW * 0.44, L.corniceTopY + 0.004 * S, 0.85], ['c', 0, L.corniceTopY + 0.012 * S, 1.05]]) {
      const spire = makeMesh(`crown_spire_${si}`, spireGeo, si === 'c' ? matBrass : matIron);
      spire.position.set(sx, sy, 0);
      spire.scale.set(sScale, sScale, sScale);
      animGroup.add(spire);
    }
    spireGeo.dispose();

    const orbMesh = markNamedPart(makeMesh('crown_spectral_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1))), matGlow, false));
    orbMesh.position.set(0, L.corniceTopY + 0.115 * S, 0.038 * S);
    animGroup.add(orbMesh);

    const crescentMesh = makeMesh('crown_orb_cradle', new THREE.TorusGeometry(L.rOrb * 1.18, 0.009 * S, 8, 16, Math.PI * 1.25), matBrass);
    crescentMesh.position.set(0, L.corniceTopY + 0.115 * S, 0.038 * S);
    crescentMesh.rotation.z = Math.PI * 0.88;
    animGroup.add(crescentMesh);
  } else {
    const lowRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.82, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const lowRail = makeMesh('crown_low_crest_rail', lowRailGeo, matBrass);
    lowRail.position.set(0, L.corniceTopY + 0.026 * S, L.hoodD * 0.36);
    animGroup.add(lowRail);
    lowRailGeo.dispose();
  }

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.trunkBotY + 0.05 * S, L.cavityCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.corniceTopY + (L.hasSpireCrest ? 0.022 * S : 0.018 * S), L.hasSpireCrest ? -0.06 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider([plinthLower, plinthUpper, trunkMesh, hoodMesh, corniceMesh], {
    name: 'col_clock_body',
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