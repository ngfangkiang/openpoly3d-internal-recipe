// Asset: toy_party_horn | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi festive toy party horn on artisan stand with articulated valve lever, skinned tassel, and confetti burst.
// Rig: hinge_mechanism (lever_pivot + tassel_1..3_bone) | 5 Presets | 4-View Polish

export const meta = {
  id: 'toy_party_horn',
  name: 'Toy Party Horn',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'celebration_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'party', 'horn', 'toy', 'celebration', 'confetti', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside flared bell throat for confetti or audio VFX emitters',
    slot_1: 'Front bell muzzle anchor for celebratory streamer or sparkle bursts',
    top_stack: 'Upper display crest above the horn stand for small party charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'birthday_pastel', 'midnight_gala']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasConfettiBurst: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerAmount: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carnival Party Horn',
      values: { colorway: 'carnival_red', accentColor: '', hornLength: 0.72, hasConfettiBurst: true, triggerAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Birthday Horn',
      values: { colorway: 'birthday_pastel', accentColor: '', hornLength: 0.56, hasConfettiBurst: false, triggerAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gala Fanfare Horn',
      values: { colorway: 'midnight_gala', accentColor: '', hornLength: 0.92, hasConfettiBurst: true, triggerAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Midnight Popper',
      values: { colorway: 'midnight_gala', accentColor: '#00E5FF', hornLength: 0.76, hasConfettiBurst: true, triggerAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Classic Horn',
      values: { colorway: 'birthday_pastel', accentColor: '#FF9E2C', hornLength: 0.84, hasConfettiBurst: false, triggerAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'festive_party_hat',
    'confetti_popper_cannon',
    'birthday_balloon_cluster',
    'wrapped_gift_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeSkinnedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'birthday_pastel', 'midnight_gala'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornLength = clamp(options.hornLength, 0.56, 0.92, 0.72);
  const hasConfettiBurst = options.hasConfettiBurst !== undefined ? Boolean(options.hasConfettiBurst) : true;
  const triggerAmount = clamp(options.triggerAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornLength, hasConfettiBurst, triggerAmount, nightMode, scale: scaleVal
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
    carnival_red: {
      primary: '#D93B4E',
      stripe: '#FFF4DC',
      stand: '#8E5B34',
      brass: '#E2B14B',
      tassel: '#2F6FD6',
      confettiA: '#FFD23F',
      confettiB: '#38C6B4',
      emissive: '#FF9E2C'
    },
    birthday_pastel: {
      primary: '#36A9E1',
      stripe: '#FFF6E8',
      stand: '#C8925C',
      brass: '#E9BE5A',
      tassel: '#FF6B9D',
      confettiA: '#FFE066',
      confettiB: '#7CE08A',
      emissive: '#FF3B6B'
    },
    midnight_gala: {
      primary: '#2A3459',
      stripe: '#E8D298',
      stand: '#4A3628',
      brass: '#D9A74A',
      tassel: '#C93B4B',
      confettiA: '#00E5FF',
      confettiB: '#FF5C8A',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const hornLen = hornLength * S;
  const standW = 0.28 * S;
  const standH = 0.056 * S;
  const standD = hornLen * 0.58;
  const footH = 0.022 * S;
  const standTopY = footH + standH;
  const hornTiltRad = 0.14;
  const hornAxisY = standTopY + 0.175 * S;
  const hornAxisZ = -0.02 * S;
  const zMouthStart = -hornLen * 0.50;
  const zMouthEnd = -hornLen * 0.34;
  const zConeStart = zMouthEnd - 0.012 * S;
  const zBellTip = hornLen * 0.50;
  const rMouthLip = 0.036 * S;
  const rMouthThroat = 0.021 * S;
  const rNeck = 0.030 * S;
  const rBellOuter = 0.128 * S;
  const rBellInner = 0.106 * S;
  const rLip = 0.014 * S;
  const rStud = 0.012 * S;

  const L = strictLayout({
    S, hornLen, standW, standH, standD, footH, standTopY,
    hornTiltRad, hornAxisY, hornAxisZ,
    zMouthStart, zMouthEnd, zConeStart, zBellTip,
    rMouthLip, rMouthThroat, rNeck, rBellOuter, rBellInner, rLip, rStud
  });

  const evalConeR = (zVal) => {
    const t = Math.max(0, Math.min(1, (zVal - L.zConeStart) / (L.zBellTip - L.zConeStart)));
    return L.rNeck + (L.rBellOuter - L.rNeck) * (0.28 * t + 0.72 * Math.pow(t, 2.35));
  };

  const makeStar2D = (rOut, rIn, pts = 5) => {
    const arr = [];
    for (let i = 0; i < pts * 2; i++) {
      const a = (i * Math.PI) / pts - Math.PI * 0.5;
      const r = i % 2 === 0 ? rOut : rIn;
      arr.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return arr;
  };

  const matPrimary = makeMat('mat_horn_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.36,
    metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_horn_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStand = makeMat('mat_horn_stand', 'wood_natural', {
    color: pal.stand,
    roughness: 0.76,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_horn_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTassel = makeMat('mat_horn_tassel', 'cloth_accent', {
    color: pal.tassel,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matConfettiA = makeMat('mat_confetti_a', 'secondary_trim', {
    color: pal.confettiA,
    roughness: 0.44,
    metalness: 0.08
  });
  const matConfettiB = makeMat('mat_confetti_b', 'cloth_accent', {
    color: pal.confettiB,
    roughness: 0.48,
    metalness: 0.06
  });
  const matEmissive = makeMat('mat_horn_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_horn_primary) matByName.mat_horn_primary.color.set(p.primary);
    if (matByName.mat_horn_stripe) matByName.mat_horn_stripe.color.set(p.stripe);
    if (matByName.mat_horn_stand) matByName.mat_horn_stand.color.set(p.stand);
    if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
    if (matByName.mat_horn_tassel) matByName.mat_horn_tassel.color.set(p.tassel);
    if (matByName.mat_confetti_a) matByName.mat_confetti_a.color.set(p.confettiA);
    if (matByName.mat_confetti_b) matByName.mat_confetti_b.color.set(p.confettiB);
    if (matByName.mat_horn_emissive) {
      matByName.mat_horn_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_horn_emissive, gHex, 0.20);
      setNightEmissive(matByName.mat_horn_emissive, gHex, 1.45);
    }
  });

  // 1. Artisan Display Stand & Cradle Supports (Flat on y = 0)
  const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.016 * S, {
    segments: 2, smoothness: 2.3, taper: 0.92
  }));
  const standMesh = markNamedPart(makeMesh('horn_stand_base', standGeo, matStand));
  standMesh.position.set(0, L.footH + L.standH * 0.5, L.hornAxisZ);
  animGroup.add(standMesh);
  standGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, L.footH * 0.55],
    [0.020 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  let footIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${footIdx++}`, footGeo, matBrass);
      foot.position.set(sx * (L.standW * 0.36), 0, L.hornAxisZ + sz * (L.standD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const buildCradle = (name, zLocal) => {
    const rAtZ = evalConeR(zLocal);
    const zWorld = L.hornAxisZ + zLocal * Math.cos(L.hornTiltRad);
    const yAxisAtZ = L.hornAxisY + zLocal * Math.sin(L.hornTiltRad);
    const yBot = yAxisAtZ - rAtZ;
    const hTotal = Math.max(0.06 * S, yBot - L.standTopY + 0.024 * S);
    const halfW = Math.max(0.044 * S, rAtZ * 0.95);
    const cheekH = hTotal + Math.min(0.036 * S, rAtZ * 0.52);
    const pts = [
      [-halfW * 0.85, 0],
      [halfW * 0.85, 0],
      [halfW, cheekH],
      [halfW * 0.62, cheekH],
      [halfW * 0.35, hTotal - 0.008 * S],
      [-halfW * 0.35, hTotal - 0.008 * S],
      [-halfW * 0.62, cheekH],
      [-halfW, cheekH]
    ];
    const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.026 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const mesh = markNamedPart(makeMesh(name, geo, matBrass));
    mesh.position.set(0, L.standTopY - 0.010 * S, zWorld);
    animGroup.add(mesh);
    geo.dispose();
  };
  buildCradle('horn_cradle_rear', -L.hornLen * 0.24);
  buildCradle('horn_cradle_front', L.hornLen * 0.16);

  const matFrontPlaque = makeCanvasDecal('mat_stand_plaque_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1C12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B14B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARTY!', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('stand_front_plaque', standMesh, matFrontPlaque, [0.15 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlaque = makeCanvasDecal('mat_stand_plaque_rear', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1C12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B14B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFD23F';
    for (const sx of [0.28, 0.5, 0.72]) {
      ctx2d.beginPath();
      ctx2d.arc(w * sx, h * 0.5, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('stand_rear_plaque', standMesh, matRearPlaque, [0.14 * S, 0.034 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Horn Axis Group (Cheery Upward Pitch)
  const hornAxisGroup = makeGroup('horn_axis_group');
  hornAxisGroup.position.set(0, L.hornAxisY, L.hornAxisZ);
  hornAxisGroup.rotation.x = -L.hornTiltRad;
  animGroup.add(hornAxisGroup);

  // Mouthpiece (Watertight Lathe along +Z via rotation.x = +PI/2)
  const mouthGeo = makeLatheProfile([
    [0, L.zMouthStart],
    [L.rMouthLip * 0.72, L.zMouthStart],
    [L.rMouthLip, L.zMouthStart + 0.014 * S],
    [L.rMouthLip * 0.96, L.zMouthStart + 0.030 * S],
    [L.rMouthThroat, L.zMouthStart + 0.056 * S],
    [L.rMouthThroat * 1.12, L.zMouthEnd - 0.022 * S],
    [L.rNeck * 1.18, L.zMouthEnd - 0.012 * S],
    [L.rNeck * 1.04, L.zMouthEnd],
    [0, L.zMouthEnd]
  ], 20);
  const mouthMesh = markNamedPart(makeMesh('horn_mouthpiece', mouthGeo, matBrass));
  mouthMesh.rotation.x = Math.PI * 0.5;
  hornAxisGroup.add(mouthMesh);
  mouthGeo.dispose();

  // Main Flared Horn Cone (Watertight Double-Walled Bell Cavity)
  const conePts = [[0, L.zConeStart]];
  const coneSteps = 14;
  for (let i = 0; i <= coneSteps; i++) {
    const t = i / coneSteps;
    const zVal = L.zConeStart + (L.zBellTip - L.zConeStart) * t;
    conePts.push([evalConeR(zVal), zVal]);
  }
  conePts.push(
    [L.rBellOuter + L.rLip * 0.9, L.zBellTip + L.rLip * 0.35],
    [L.rBellOuter + L.rLip * 0.5, L.zBellTip + L.rLip],
    [L.rBellInner + L.rLip * 0.2, L.zBellTip + L.rLip * 0.85],
    [L.rBellInner, L.zBellTip],
    [L.rBellInner * 0.56, L.zBellTip - 0.11 * S],
    [L.rNeck * 0.72, L.zBellTip - 0.24 * S],
    [0, L.zBellTip - 0.25 * S]
  );
  const coneGeo = makeLatheProfile(conePts, 24);
  const coneMesh = markNamedPart(makeMesh('horn_cone_body', coneGeo, matPrimary));
  coneMesh.rotation.x = Math.PI * 0.5;
  hornAxisGroup.add(coneMesh);
  coneGeo.dispose();

  // Helical Carnival Ribbon Wrap
  const ribbonGeo = wrapRibbonOnSurface(
    (yVal) => evalConeR(yVal),
    L.zConeStart + 0.03 * S,
    L.zBellTip - 0.045 * S,
    { turns: 2.35, samples: 44, thickness: 0.008 * S, width: 0.032 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const ribbonMesh = markNamedPart(makeMesh('horn_spiral_ribbon', ribbonGeo, matStripe));
  ribbonMesh.rotation.x = Math.PI * 0.5;
  hornAxisGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  // Glowing Inner Throat Sound-Core Star
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('horn_bell_core', coreGeo, matEmissive, false));
  coreMesh.position.set(0, 0, L.zBellTip - 0.16 * S);
  coreMesh.rotation.set(0.4, 0.6, 0.2);
  hornAxisGroup.add(coreMesh);
  coreGeo.dispose();

  // Decorative Brass Collar Rings & Bell Rim Studs
  const collarFracs = [0.05, 0.36, 0.88];
  collarFracs.forEach((frac, idx) => {
    const zPos = L.zConeStart + (L.zBellTip - L.zConeStart) * frac;
    const rRing = evalConeR(zPos) + 0.005 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 22);
    const ring = makeMesh(`horn_collar_${idx + 1}`, ringGeo, matBrass);
    ring.position.set(0, 0, zPos);
    hornAxisGroup.add(ring);
    ringGeo.dispose();
  });

  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  const zStudRing = L.zConeStart + (L.zBellTip - L.zConeStart) * 0.88;
  const rStudRing = evalConeR(zStudRing) + 0.014 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
    const isGlow = i % 2 === 0;
    const stud = makeMesh(`bell_stud_${i + 1}`, studGeo, isGlow ? matEmissive : matBrass, !isGlow);
    stud.position.set(Math.cos(ang) * rStudRing, Math.sin(ang) * rStudRing, zStudRing);
    hornAxisGroup.add(stud);
  }
  studGeo.dispose();

  // 3. Top Valve Housing & Articulated Fanfare Trigger Lever (hinge_mechanism)
  const zValve = L.zConeStart + (L.zBellTip - L.zConeStart) * 0.24;
  const rValveBase = evalConeR(zValve);
  const valveHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.135 * S, 0.010 * S, 1, 2.4));
  const valveHousing = markNamedPart(makeMesh('horn_valve_housing', valveHousingGeo, matBrass));
  valveHousing.position.set(0, rValveBase + 0.014 * S, zValve);
  hornAxisGroup.add(valveHousing);
  valveHousingGeo.dispose();

  const valveBtnGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.022 * S],
    [0.018 * S, 0.025 * S],
    [0.018 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 12);
  for (const [bIdx, dz] of [[1, -0.034 * S], [2, 0.006 * S]]) {
    const btn = makeMesh(`horn_valve_btn_${bIdx}`, valveBtnGeo, matStripe);
    btn.position.set(0, rValveBase + 0.030 * S, zValve + dz);
    hornAxisGroup.add(btn);
  }
  valveBtnGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', hornAxisGroup, [0, rValveBase + 0.036 * S, zValve + 0.046 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: triggerAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [triggerAmount * 0.45, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.6));
  const leverArm = markNamedPart(makeMesh('horn_lever_arm', leverArmGeo, matBrass));
  leverArm.position.set(0, 0.016 * S, 0.026 * S);
  leverArm.rotation.x = -0.28;
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverPadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStar2D(0.024 * S, 0.011 * S, 5), 0.014 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const leverPad = markNamedPart(makeMesh('horn_lever_pad', leverPadGeo, matEmissive, false));
  leverPad.position.set(0, 0.032 * S, 0.056 * S);
  leverOffset.add(leverPad);
  leverPadGeo.dispose();

  // 4. Festive Hanging Eyelet & Skinned Tassel
  const zTassel = L.zConeStart + (L.zBellTip - L.zConeStart) * 0.46;
  const rTasselAttach = evalConeR(zTassel);
  const eyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
  const eyelet = makeMesh('tassel_eyelet', eyeletGeo, matBrass);
  eyelet.rotation.y = Math.PI * 0.5;
  eyelet.position.set(0, -rTasselAttach - 0.006 * S, zTassel);
  hornAxisGroup.add(eyelet);
  eyeletGeo.dispose();

  const tasselCapGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.018 * S],
    [0.008 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  const tasselCap = makeMesh('tassel_cap', tasselCapGeo, matBrass);
  tasselCap.position.set(0, -rTasselAttach - 0.036 * S, zTassel);
  hornAxisGroup.add(tasselCap);
  tasselCapGeo.dispose();

  makeSkinnedTube(
    'tassel_fringe',
    [
      [0, -rTasselAttach - 0.024 * S, zTassel],
      [0.003 * S, -rTasselAttach - 0.052 * S, zTassel - 0.004 * S],
      [0.006 * S, -rTasselAttach - 0.082 * S, zTassel - 0.008 * S],
      [0.008 * S, -rTasselAttach - 0.106 * S, zTassel - 0.010 * S]
    ],
    [0.010 * S, 0.018 * S, 0.024 * S, 0.016 * S],
    matTassel,
    { boneCount: 3, bonePrefix: 'tassel', parent: hornAxisGroup, tubularSeg: 14, radialSeg: 10 }
  );

  // 5. Structural Knob: Festive Confetti Streamers & Star Burst
  if (hasConfettiBurst) {
    const burstAnchorZ = L.zBellTip - 0.10 * S;
    const streamerDefs = [
      {
        name: 'confetti_streamer_1',
        mat: matConfettiA,
        pts: [
          [0, 0, burstAnchorZ],
          [0.035 * S, 0.042 * S, L.zBellTip + 0.03 * S],
          [0.085 * S, 0.020 * S, L.zBellTip + 0.10 * S],
          [0.055 * S, 0.072 * S, L.zBellTip + 0.17 * S],
          [0.105 * S, 0.058 * S, L.zBellTip + 0.22 * S]
        ]
      },
      {
        name: 'confetti_streamer_2',
        mat: matConfettiB,
        pts: [
          [0, 0, burstAnchorZ],
          [-0.042 * S, 0.028 * S, L.zBellTip + 0.04 * S],
          [-0.082 * S, -0.018 * S, L.zBellTip + 0.11 * S],
          [-0.052 * S, 0.032 * S, L.zBellTip + 0.18 * S],
          [-0.098 * S, 0.010 * S, L.zBellTip + 0.23 * S]
        ]
      },
      {
        name: 'confetti_streamer_3',
        mat: matTassel,
        pts: [
          [0, 0, burstAnchorZ],
          [0.015 * S, -0.045 * S, L.zBellTip + 0.03 * S],
          [-0.028 * S, -0.068 * S, L.zBellTip + 0.10 * S],
          [0.022 * S, -0.035 * S, L.zBellTip + 0.16 * S],
          [-0.012 * S, -0.062 * S, L.zBellTip + 0.21 * S]
        ]
      }
    ];

    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStar2D(0.028 * S, 0.013 * S, 5), 0.010 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }));

    streamerDefs.forEach((def, idx) => {
      const sGeo = makeTaperedTube(def.pts, [0.006 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.008 * S], 18, 8, {
        profile: 'ribbon', aspect: 2.2
      });
      const sMesh = markNamedPart(makeMesh(def.name, sGeo, def.mat));
      hornAxisGroup.add(sMesh);
      sGeo.dispose();

      const tip = def.pts[def.pts.length - 1];
      const star = makeMesh(`confetti_star_${idx + 1}`, starGeo, idx === 0 ? matEmissive : def.mat, idx !== 0);
      star.position.set(tip[0], tip[1], tip[2]);
      star.rotation.set(0.25 * (idx + 1), -0.35 * idx, 0.4 * idx);
      hornAxisGroup.add(star);
    });

    const centerStemGeo = makeTaperedTube(
      [[0, 0, burstAnchorZ], [0, 0.012 * S, L.zBellTip + 0.07 * S], [0, 0.024 * S, L.zBellTip + 0.13 * S]],
      [0.006 * S, 0.007 * S, 0.005 * S],
      10,
      6
    );
    const centerStem = makeMesh('confetti_center_stem', centerStemGeo, matBrass);
    hornAxisGroup.add(centerStem);
    centerStemGeo.dispose();

    const heroStar = markNamedPart(makeMesh('confetti_star_hero', starGeo, matEmissive, false));
    heroStar.position.set(0, 0.024 * S, L.zBellTip + 0.135 * S);
    heroStar.scale.set(1.25, 1.25, 1.25);
    hornAxisGroup.add(heroStar);
    starGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  const bellMouthWorldY = L.hornAxisY + L.zBellTip * Math.sin(L.hornTiltRad);
  const bellMouthWorldZ = L.hornAxisZ + L.zBellTip * Math.cos(L.hornTiltRad);

  addSocket('interior_socket', animGroup, [0, bellMouthWorldY - 0.01 * S, bellMouthWorldZ - 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, bellMouthWorldY, bellMouthWorldZ + 0.02 * S], [-L.hornTiltRad, 0, 0], {
    accepts: ['vfx_muzzle', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, bellMouthWorldY + L.rBellOuter + 0.02 * S, L.hornAxisZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standMesh, {
    name: 'col_horn_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hornAxisGroup, {
    name: 'col_horn_body',
    type: 'capsule',
    axis: 'z',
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