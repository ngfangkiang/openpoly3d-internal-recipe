// Asset: xylophone_wooden_bars | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Concert wooden xylophone on dual-post stage stand with graduated resonators, chromatic wooden bars, felt rails, brass nameplate, and percussion mallets.
export const meta = {
  id: 'xylophone_wooden_bars',
  name: 'Concert Wooden Xylophone',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'stage_equipment', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['xylophone', 'marimba', 'percussion', 'music', 'stage', 'instrument', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the wooden bar playing deck for resting mallets or small stage props',
    slot_1: 'Right-hand frame side rail mount for spare mallets or clip-on stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_brass',
      options: ['rosewood_brass', 'maple_chrome', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barCount: {
      type: 'number',
      group: 'proportion',
      default: 10,
      min: 8,
      max: 12,
      step: 2
    },
    hasResonators: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMallets: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rosewood Concert Hero',
      values: { colorway: 'rosewood_brass', accentColor: '', barCount: 10, hasResonators: true, hasMallets: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Frame',
      values: { colorway: 'maple_chrome', accentColor: '', barCount: 8, hasResonators: false, hasMallets: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Symphony Xylophone',
      values: { colorway: 'rosewood_brass', accentColor: '', barCount: 12, hasResonators: true, hasMallets: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Stage Spotlight Edition',
      values: { colorway: 'ebony_stage', accentColor: '#00E5FF', barCount: 10, hasResonators: true, hasMallets: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Studio Acoustic',
      values: { colorway: 'maple_chrome', accentColor: '#FF9E2C', barCount: 12, hasResonators: false, hasMallets: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'acoustic_drum_kit',
    'orchestra_music_stand',
    'stage_monitor_speaker',
    'concert_grand_piano'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_brass', 'maple_chrome', 'ebony_stage'], 'rosewood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barCount = clampInt(options.barCount, 8, 12, 10);
  const hasResonators = options.hasResonators !== undefined ? Boolean(options.hasResonators) : true;
  const hasMallets = options.hasMallets !== undefined ? Boolean(options.hasMallets) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, barCount, hasResonators, hasMallets, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    rosewood_brass: {
      barNat: '#7A3B24', barSharp: '#5E2B1A', frame: '#9C6B3F',
      resonator: '#D4A24C', stand: '#3A414A', felt: '#2E333B',
      malletHead: '#C93B4B', shaft: '#E2C285', glow: '#FF9E2C'
    },
    maple_chrome: {
      barNat: '#B56B3D', barSharp: '#8C4D2B', frame: '#D8B98E',
      resonator: '#B8C4D0', stand: '#4A5260', felt: '#2F3F58',
      malletHead: '#2F6FD6', shaft: '#EAD4A8', glow: '#00E5FF'
    },
    ebony_stage: {
      barNat: '#8C3F2B', barSharp: '#682B1E', frame: '#343942',
      resonator: '#D9A74A', stand: '#262B33', felt: '#4A2B36',
      malletHead: '#FF3B6B', shaft: '#D9B67E', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_brass;
  const glowHex = resolveHex(accentColor, pal.glow);
  const headHex = resolveHex(accentColor, pal.malletHead);

  const barPitch = 0.088 * S;
  const barW = 0.068 * S;
  const barH = 0.026 * S;
  const sharpBarW = 0.056 * S;
  const sharpBarH = 0.024 * S;
  const spanW = barCount * barPitch;
  const cheekThick = 0.044 * S;
  const frameW = spanW + cheekThick * 2 + 0.06 * S;
  const frameHalfW = frameW * 0.5;
  const frameH = 0.074 * S;
  const frameBotY = 0.71 * S;
  const frameY = frameBotY + frameH * 0.5;
  const frameTopY = frameBotY + frameH;
  const frameFrontZ = 0.24 * S;
  const zFrameRearBass = -0.34 * S;
  const zFrameRearTreble = -0.14 * S;
  const depthBass = frameFrontZ - zFrameRearBass;
  const depthTreble = frameFrontZ - zFrameRearTreble;
  const centerZBass = (frameFrontZ + zFrameRearBass) * 0.5;
  const centerZTreble = (frameFrontZ + zFrameRearTreble) * 0.5;
  const barLenBass = 0.41 * S;
  const barLenTreble = 0.21 * S;
  const zBarFront = frameFrontZ - 0.042 * S;
  const barY = frameTopY + 0.017 * S;
  const barTopY = barY + barH * 0.5;
  const sharpBarY = barY + 0.034 * S;
  const legX = frameHalfW - 0.095 * S;
  const skidY = 0.064 * S;
  const braceY = 0.23 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, barCount, barPitch, barW, barH, sharpBarW, sharpBarH,
    spanW, cheekThick, frameW, frameHalfW, frameH, frameBotY, frameY, frameTopY,
    frameFrontZ, zFrameRearBass, zFrameRearTreble, depthBass, depthTreble,
    centerZBass, centerZTreble, barLenBass, barLenTreble, zBarFront,
    barY, barTopY, sharpBarY, legX, skidY, braceY, smoothness
  });

  const matBarNat = makeMat('mat_xylo_bar_natural', 'wood_natural', {
    color: pal.barNat, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
  });
  const matBarSharp = makeMat('mat_xylo_bar_sharp', 'wood_natural', {
    color: pal.barSharp, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_xylo_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matResonator = makeMat('mat_xylo_resonator', 'metal_hardware', {
    color: pal.resonator, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_xylo_stand', 'secondary_trim', {
    color: pal.stand, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matFelt = makeMat('mat_xylo_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_xylo_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matShaft = makeMat('mat_xylo_shaft', 'wood_natural', {
    color: pal.shaft, roughness: 0.66, metalness: 0.02
  });
  const matMalletHead = makeMat('mat_xylo_mallet_head', 'cloth_accent', {
    color: headHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_xylo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
    const g = rHex(applied.accentColor, p.glow);
    const mh = rHex(applied.accentColor, p.malletHead);
    if (matByName.mat_xylo_bar_natural) matByName.mat_xylo_bar_natural.color.set(p.barNat);
    if (matByName.mat_xylo_bar_sharp) matByName.mat_xylo_bar_sharp.color.set(p.barSharp);
    if (matByName.mat_xylo_frame) matByName.mat_xylo_frame.color.set(p.frame);
    if (matByName.mat_xylo_resonator) matByName.mat_xylo_resonator.color.set(p.resonator);
    if (matByName.mat_xylo_stand) matByName.mat_xylo_stand.color.set(p.stand);
    if (matByName.mat_xylo_felt) matByName.mat_xylo_felt.color.set(p.felt);
    if (matByName.mat_xylo_shaft) matByName.mat_xylo_shaft.color.set(p.shaft);
    if (matByName.mat_xylo_mallet_head) matByName.mat_xylo_mallet_head.color.set(mh);
    if (matByName.mat_xylo_glow) {
      matByName.mat_xylo_glow.color.set(g);
      setDayEmissive(matByName.mat_xylo_glow, g, 0.16);
      setNightEmissive(matByName.mat_xylo_glow, g, 1.35);
    }
  });

  // 1. Trapezoidal Wooden Frame (End Cheeks + Front/Rear Rails + Felt Support Strips)
  const bassCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.frameH + 0.016 * S, L.depthBass, 0.012 * S, 2, L.smoothness));
  const bassCheek = markNamedPart(makeMesh('xylo_cheek_bass', bassCheekGeo, matFrame));
  bassCheek.position.set(-L.frameHalfW + L.cheekThick * 0.5, L.frameY + 0.006 * S, L.centerZBass);
  animGroup.add(bassCheek);
  bassCheekGeo.dispose();

  const trebleCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.frameH + 0.016 * S, L.depthTreble, 0.012 * S, 2, L.smoothness));
  const trebleCheek = markNamedPart(makeMesh('xylo_cheek_treble', trebleCheekGeo, matFrame));
  trebleCheek.position.set(L.frameHalfW - L.cheekThick * 0.5, L.frameY + 0.006 * S, L.centerZTreble);
  animGroup.add(trebleCheek);
  trebleCheekGeo.dispose();

  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.cheekThick * 1.4, L.frameH, 0.036 * S, 0.010 * S, 2, L.smoothness));
  const frontRail = markNamedPart(makeMesh('xylo_rail_front', frontRailGeo, matFrame));
  frontRail.position.set(0, L.frameY, L.frameFrontZ - 0.018 * S);
  animGroup.add(frontRail);
  frontRailGeo.dispose();

  const rearDx = L.frameW - L.cheekThick * 1.4;
  const rearDz = L.zFrameRearTreble - L.zFrameRearBass;
  const rearSpan = Math.hypot(rearDx, rearDz);
  const rearYaw = -Math.atan2(rearDz, rearDx);
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearSpan + 0.02 * S, L.frameH, 0.036 * S, 0.010 * S, 2, L.smoothness));
  const rearRail = markNamedPart(makeMesh('xylo_rail_rear', rearRailGeo, matFrame));
  rearRail.position.set(0, L.frameY, (L.zFrameRearBass + L.zFrameRearTreble) * 0.5 + 0.018 * S);
  rearRail.rotation.y = rearYaw;
  animGroup.add(rearRail);
  rearRailGeo.dispose();

  // Brass corner gussets on both cheeks
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  for (const [tag, gx, gz] of [
    ['bl', -L.frameHalfW + L.cheekThick * 0.5, L.frameFrontZ - 0.016 * S],
    ['br', L.frameHalfW - L.cheekThick * 0.5, L.frameFrontZ - 0.016 * S],
    ['rl', -L.frameHalfW + L.cheekThick * 0.5, L.zFrameRearBass + 0.018 * S],
    ['rr', L.frameHalfW - L.cheekThick * 0.5, L.zFrameRearTreble + 0.018 * S]
  ]) {
    const g = makeMesh(`xylo_corner_trim_${tag}`, gussetGeo, matResonator);
    g.position.set(gx, L.frameY, gz);
    animGroup.add(g);
  }
  gussetGeo.dispose();

  // Front Brass Nameplate Badge + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('xylo_front_plaque', plaqueGeo, matResonator));
  mountOnBounds(plaqueFrame, frontRail, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_xylo_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E1A0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONCERT XYLO', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('xylo_plaque_text', plaqueFrame, matPlaqueDecal, [0.195 * S, 0.034 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // Subtle Localized Stage LED Accent Strip under front rail (<= 10% accent rule)
  const ledGeo = makeRoundedBox(L.frameW * 0.42, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('xylo_stage_led', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.frameBotY + 0.008 * S, L.frameFrontZ + 0.002 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  // Felt Support Rails (Front straight + Rear angled for natural bars, plus elevated step for sharp bars)
  const feltFrontZ = L.zBarFront - 0.055 * S;
  const feltFrontRail = makeMesh('xylo_felt_rail_front', makeRoundedBox(L.spanW + 0.04 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matFelt);
  feltFrontRail.position.set(0, L.frameTopY - 0.004 * S, feltFrontZ);
  animGroup.add(feltFrontRail);

  const zFeltRearBass = L.zBarFront - L.barLenBass * 0.78;
  const zFeltRearTreble = L.zBarFront - L.barLenTreble * 0.78;
  const fRearSpan = Math.hypot(L.spanW + 0.04 * S, zFeltRearTreble - zFeltRearBass);
  const fRearYaw = -Math.atan2(zFeltRearTreble - zFeltRearBass, L.spanW + 0.04 * S);
  const feltRearRail = makeMesh('xylo_felt_rail_rear', makeRoundedBox(fRearSpan, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matFelt);
  feltRearRail.position.set(0, L.frameTopY - 0.004 * S, (zFeltRearBass + zFeltRearTreble) * 0.5);
  feltRearRail.rotation.y = fRearYaw;
  animGroup.add(feltRearRail);

  // Elevated support rail for sharp/accidental bars
  const zSharpRailBass = L.zBarFront - L.barLenBass - 0.028 * S;
  const zSharpRailTreble = L.zBarFront - L.barLenTreble - 0.028 * S;
  const sRailSpan = Math.hypot(L.spanW + 0.02 * S, zSharpRailTreble - zSharpRailBass);
  const sRailYaw = -Math.atan2(zSharpRailTreble - zSharpRailBass, L.spanW + 0.02 * S);
  const sharpSupportBeam = makeMesh('xylo_sharp_support_beam', makeRoundedBox(sRailSpan, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.5), matFrame);
  sharpSupportBeam.position.set(0, L.frameTopY + 0.016 * S, (zSharpRailBass + zSharpRailTreble) * 0.5);
  sharpSupportBeam.rotation.y = sRailYaw;
  const sharpFeltStrip = makeMesh('xylo_sharp_felt_strip', makeRoundedBox(sRailSpan - 0.01 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5), matFelt);
  sharpFeltStrip.position.set(0, L.frameTopY + 0.036 * S, (zSharpRailBass + zSharpRailTreble) * 0.5);
  sharpFeltStrip.rotation.y = sRailYaw;
  animGroup.add(sharpSupportBeam, sharpFeltStrip);

  // 2. Natural & Accidental Wooden Bars + Brass Nodal Pins
  const pinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.018 * S, 6);
  const startX = -((L.barCount - 1) * 0.5) * L.barPitch;
  const sharpPattern = [true, true, false, true, true, true, false];

  for (let i = 0; i < L.barCount; i++) {
    const u = L.barCount > 1 ? i / (L.barCount - 1) : 0.5;
    const bx = startX + i * L.barPitch;
    const bLen = L.barLenBass + (L.barLenTreble - L.barLenBass) * u;
    const bz = L.zBarFront - bLen * 0.5;

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, bLen, 0.008 * S, 2, 2.35));
    const barMesh = i === 0 || i === L.barCount - 1
      ? markNamedPart(makeMesh(`xylo_bar_nat_${i + 1}`, barGeo, matBarNat))
      : makeMesh(`xylo_bar_nat_${i + 1}`, barGeo, matBarNat);
    barMesh.position.set(bx, L.barY, bz);
    barMesh.rotation.z = (rand() - 0.5) * 0.014;
    animGroup.add(barMesh);
    barGeo.dispose();

    // Brass nodal pins
    const pinF = makeMesh(`xylo_pin_f_${i + 1}`, pinGeo, matResonator, false);
    pinF.position.set(bx, L.barTopY + 0.002 * S, L.zBarFront - bLen * 0.22);
    const pinR = makeMesh(`xylo_pin_r_${i + 1}`, pinGeo, matResonator, false);
    pinR.position.set(bx, L.barTopY + 0.002 * S, L.zBarFront - bLen * 0.78);
    animGroup.add(pinF, pinR);

    // Accidental (sharp) bars in authentic 2-3 keyboard grouping
    if (i < L.barCount - 1 && sharpPattern[i % 7]) {
      const uMid = (i + 0.5) / (L.barCount - 1);
      const sx = bx + L.barPitch * 0.5;
      const sLen = (L.barLenBass + (L.barLenTreble - L.barLenBass) * uMid) * 0.58;
      const zRearNat = L.zBarFront - (L.barLenBass + (L.barLenTreble - L.barLenBass) * uMid);
      const sz = zRearNat - sLen * 0.14;

      const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sharpBarW, L.sharpBarH, sLen, 0.007 * S, 2, 2.35));
      const sMesh = makeMesh(`xylo_bar_sharp_${i + 1}`, sGeo, matBarSharp);
      sMesh.position.set(sx, L.sharpBarY, sz);
      sMesh.rotation.z = (rand() - 0.5) * 0.012;
      animGroup.add(sMesh);
      sGeo.dispose();
    }
  }
  pinGeo.dispose();

  // 3. Graduated Metallic Resonator Tubes (Structure Knob)
  if (hasResonators) {
    const rTube = 0.027 * S;
    const tubeTopY = L.frameBotY + 0.025 * S;
    const resTieStart = [-L.spanW * 0.46, tubeTopY - 0.10 * S, L.zBarFront - L.barLenBass * 0.52];
    const resTieEnd = [L.spanW * 0.46, tubeTopY - 0.06 * S, L.zBarFront - L.barLenTreble * 0.52];
    makeStrutBetween('xylo_resonator_tie_bar', resTieStart, resTieEnd, 0.011 * S, matStand, { parent: animGroup, embed: 0.012 * S });

    for (let i = 0; i < L.barCount; i++) {
      const u = L.barCount > 1 ? i / (L.barCount - 1) : 0.5;
      const tx = startX + i * L.barPitch;
      const bLen = L.barLenBass + (L.barLenTreble - L.barLenBass) * u;
      const tz = L.zBarFront - bLen * 0.52;
      const tLen = (0.39 - 0.25 * u) * S;

      const tubeGeo = makeLatheProfile([
        [0, 0],
        [rTube * 0.88, 0.004 * S],
        [rTube, 0.018 * S],
        [rTube, tLen - 0.018 * S],
        [rTube * 1.12, tLen - 0.006 * S],
        [rTube * 1.10, tLen],
        [0, tLen]
      ], 10);
      const tubeMesh = i === 0
        ? markNamedPart(makeMesh(`xylo_resonator_${i + 1}`, tubeGeo, matResonator))
        : makeMesh(`xylo_resonator_${i + 1}`, tubeGeo, matResonator);
      tubeMesh.position.set(tx, tubeTopY - tLen, tz);
      animGroup.add(tubeMesh);
      tubeGeo.dispose();
    }
  }

  // 4. Heavy-Duty Stage Stand (Dual Telescoping Posts, Foot Skids, Leveling Feet, Cross-Brace & Rear Accessory Rail)
  const postGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.34 * S],
    [0.032 * S, 0.35 * S], [0.032 * S, 0.39 * S],
    [0.020 * S, 0.40 * S], [0.020 * S, 0.67 * S], [0, 0.67 * S]
  ], 10);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.018 * S],
    [0.024 * S, 0.042 * S], [0.016 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.014 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
  ], 8);

  for (const [sideTag, sgn, skidDepth, skidCenterZ] of [
    ['l', -1, L.depthBass * 0.92, L.centerZBass],
    ['r', 1, L.depthTreble * 1.08, L.centerZTreble]
  ]) {
    const px = sgn * L.legX;
    const post = markNamedPart(makeMesh(`xylo_stand_post_${sideTag}`, postGeo, matStand));
    post.position.set(px, L.skidY, skidCenterZ);
    animGroup.add(post);

    // Height-lock handwheel facing rear (-Z) for back_34 detail
    const handWheel = makeMesh(`xylo_lock_wheel_${sideTag}`, knobGeo, matResonator);
    handWheel.rotation.x = -Math.PI * 0.5;
    handWheel.position.set(px, L.skidY + 0.37 * S, skidCenterZ - 0.028 * S);
    animGroup.add(handWheel);

    // Top saddle bracket securing post into wooden frame cheek
    const saddle = makeMesh(`xylo_top_saddle_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.034 * S, skidDepth * 0.56, 0.008 * S, 1, 2.6)), matStand);
    saddle.position.set(px, L.frameBotY - 0.006 * S, skidCenterZ);
    animGroup.add(saddle);

    // Bottom horizontal foot skid
    const skid = markNamedPart(makeMesh(`xylo_foot_skid_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, skidDepth, 0.012 * S, 2, 2.5)), matStand));
    skid.position.set(px, L.skidY, skidCenterZ);
    animGroup.add(skid);

    // Front & rear rubber leveling feet touching y = 0
    for (const [fTag, fz] of [['f', skidCenterZ + skidDepth * 0.40], ['b', skidCenterZ - skidDepth * 0.40]]) {
      const fPad = makeMesh(`xylo_rubber_foot_${sideTag}_${fTag}`, footPadGeo, matRubber);
      fPad.position.set(px, 0, fz);
      animGroup.add(fPad);
    }
  }
  postGeo.dispose(); footPadGeo.dispose(); knobGeo.dispose();

  // Lower horizontal cross-brace + twin diagonal gusset struts + rear tie bar
  makeStrutBetween('xylo_stand_crossbrace', [-L.legX, L.braceY, L.centerZBass], [L.legX, L.braceY, L.centerZTreble], 0.018 * S, matStand, { parent: animGroup, embed: 0.020 * S });
  makeStrutBetween('xylo_stand_diag_l', [-L.legX, L.braceY, L.centerZBass], [-L.legX * 0.45, L.frameBotY - 0.01 * S, L.centerZBass * 0.65], 0.012 * S, matStand, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('xylo_stand_diag_r', [L.legX, L.braceY, L.centerZTreble], [L.legX * 0.45, L.frameBotY - 0.01 * S, L.centerZTreble * 0.65], 0.012 * S, matStand, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('xylo_rear_accessory_bar', [-L.legX, L.frameBotY - 0.08 * S, L.zFrameRearBass + 0.06 * S], [L.legX, L.frameBotY - 0.08 * S, L.zFrameRearTreble + 0.06 * S], 0.011 * S, matResonator, { parent: animGroup, embed: 0.018 * S });

  // 5. Percussion Mallets + Side Mallet Holder (Structure Knob + Hero Asymmetry)
  if (hasMallets) {
    const shaftGeo = makeLatheProfile([
      [0, 0], [0.0055 * S, 0.004 * S], [0.005 * S, 0.30 * S], [0, 0.304 * S]
    ], 8);
    const headGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.5, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 11 });

    // Two resting mallets crossed playfully on the wooden bars
    for (const [mIdx, mx, mz, yaw] of [
      [1, -L.spanW * 0.16, L.zBarFront - 0.12 * S, 0.48],
      [2, -L.spanW * 0.04, L.zBarFront - 0.10 * S, -0.34]
    ]) {
      const mGroup = new THREE.Group();
      mGroup.name = `xylo_mallet_deck_${mIdx}`;
      const shaft = makeMesh(`xylo_mallet_shaft_${mIdx}`, shaftGeo, matShaft);
      shaft.rotation.x = Math.PI * 0.5;
      shaft.position.set(0, 0, -0.15 * S);
      const head = markNamedPart(makeMesh(`xylo_mallet_head_${mIdx}`, headGeo, matMalletHead));
      head.position.set(0, 0, -0.15 * S);
      mGroup.add(shaft, head);
      mGroup.position.set(mx, L.barTopY + 0.008 * S, mz);
      mGroup.rotation.set(0.04, yaw, 0);
      animGroup.add(mGroup);
    }

    // Side-mounted brass mallet rack on treble (+X) cheek holding 2 spare mallets
    const rackX = L.frameHalfW + 0.024 * S;
    const rackBracket = markNamedPart(makeMesh('xylo_mallet_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.13 * S, 0.006 * S, 1, 2.6)), matResonator));
    rackBracket.position.set(rackX, L.frameY, L.centerZTreble);
    animGroup.add(rackBracket);

    for (const [sIdx, szOff] of [[1, -0.032 * S], [2, 0.032 * S]]) {
      const sShaft = makeMesh(`xylo_spare_shaft_${sIdx}`, shaftGeo, matShaft);
      sShaft.position.set(rackX + 0.006 * S, L.frameY - 0.16 * S, L.centerZTreble + szOff);
      const sHead = makeMesh(`xylo_spare_head_${sIdx}`, headGeo, matMalletHead);
      sHead.position.set(rackX + 0.006 * S, L.frameY + 0.145 * S, L.centerZTreble + szOff);
      animGroup.add(sShaft, sHead);
    }
    shaftGeo.dispose(); headGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.barTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.frameHalfW + 0.03 * S, L.frameY, L.centerZTreble], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_xylo_main',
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