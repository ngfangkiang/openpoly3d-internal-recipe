// Asset: pinball_bumper | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Arcade pop bumper with vertical prismatic kicker ring, internal lamp core, and optional chrome deflector rails.
export const meta = {
  id: 'pinball_bumper',
  name: 'Arcade Pinball Bumper',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'bouncer_obstacle', 'customizable_colorway'],
  sceneTags: ['pinball', 'arcade', 'bumper', 'minigame', 'obstacle', 'trigger', 'retro', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center lamp core inside the bumper dome for pulsing impact VFX or status effects',
    top_stack: 'Top center of bumper cap for stacking floating score badges, stars, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_arcade',
      options: ['retro_arcade', 'cyber_neon', 'gold_classic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bumperDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Arcade Bumper',
      values: { colorway: 'retro_arcade', accentColor: '', bumperDiameter: 0.88, hasGuardRails: true, triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classic Bumper',
      values: { colorway: 'gold_classic', accentColor: '', bumperDiameter: 0.68, hasGuardRails: false, triggered: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Pop Bumper',
      values: { colorway: 'retro_arcade', accentColor: '#FF9E2C', bumperDiameter: 1.12, hasGuardRails: true, triggered: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Neon Impact',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', bumperDiameter: 0.92, hasGuardRails: true, triggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Rim Gold Bumper',
      values: { colorway: 'gold_classic', accentColor: '#FF3B6B', bumperDiameter: 1.04, hasGuardRails: false, triggered: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pinball_flipper_pair',
    'pinball_drop_target_bank',
    'arcade_spinner_gate',
    'pinball_chrome_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_arcade', 'cyber_neon', 'gold_classic'], 'retro_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bumperDiameter = clamp(options.bumperDiameter, 0.68, 1.12, 0.88);
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bumperDiameter, hasGuardRails, triggered, nightMode, scale: scaleVal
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
    retro_arcade: {
      cap: '#D93848',
      base: '#2C323E',
      rubber: '#F2ECE1',
      chrome: '#C8D2DC',
      trim: '#E5B24C',
      glass: '#FFE8B8',
      glow: '#FF9E2C',
      decalBg: '#FFF4DC',
      decalInk: '#C92A3E'
    },
    cyber_neon: {
      cap: '#253252',
      base: '#1E2330',
      rubber: '#343D52',
      chrome: '#B6C4D8',
      trim: '#FF3B6B',
      glass: '#8FD3F4',
      glow: '#00E5FF',
      decalBg: '#161F36',
      decalInk: '#00E5FF'
    },
    gold_classic: {
      cap: '#2E6BD1',
      base: '#333A46',
      rubber: '#EDE4D3',
      chrome: '#D6B05A',
      trim: '#E8C568',
      glass: '#D6ECFF',
      glow: '#FF3B6B',
      decalBg: '#FFF6E5',
      decalInk: '#2452A6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_arcade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCap = bumperDiameter * 0.5 * S;
  const rBase = rCap * 0.96;
  const rApron = rBase * 0.84;
  const rWaist = rCap * 0.58;
  const rRubber = rWaist * 1.18;
  const rRingOuter = rCap * 0.86;
  const rRingInner = rWaist * 1.04;
  const plinthH = 0.085 * S;
  const apronH = 0.032 * S;
  const waistBotY = plinthH + apronH * 0.5;
  const waistH = 0.24 * S;
  const ringStroke = 0.048 * S;
  const ringRestY = waistBotY + 0.068 * S;
  const capBaseY = waistBotY + waistH;
  const capH = 0.185 * S;
  const capTopY = capBaseY + capH;
  const flatCapDiam = rCap * 1.18;
  const medallionDiam = flatCapDiam * 0.86;
  const rCore = rWaist * 0.44;
  const rBolt = 0.020 * S;
  const railRadius = rBase * 1.05;

  const L = strictLayout({
    S, rCap, rBase, rApron, rWaist, rRubber, rRingOuter, rRingInner,
    plinthH, apronH, waistBotY, waistH, ringStroke, ringRestY,
    capBaseY, capH, capTopY, flatCapDiam, medallionDiam, rCore, rBolt, railRadius,
    hasGuardRails
  });

  const matBase = makeMat('mat_bumper_base', 'primary_surface', {
    color: pal.base,
    roughness: 0.64,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matCap = makeMat('mat_bumper_cap', 'primary_surface', {
    color: pal.cap,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24,
    surfaceFinish: 'satin'
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_bumper_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_bumper_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_bumper_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.11,
    metalness: 0.10,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const coreDayIntensity = 0.28 + triggered * 0.45;
  const coreNightIntensity = 1.45 + triggered * 0.45;
  const matCore = makeMat('mat_bumper_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? coreNightIntensity : coreDayIntensity,
    dayEmissive: glowHex,
    dayEmissiveIntensity: coreDayIntensity,
    nightEmissive: glowHex,
    nightEmissiveIntensity: coreNightIntensity,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_bumper_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_arcade;
    const gHex = rHex(applied.accentColor, p.glow);
    const trig = clamp(applied.triggered, 0.0, 1.0, 0.0);
    if (matByName.mat_bumper_base) matByName.mat_bumper_base.color.set(p.base);
    if (matByName.mat_bumper_cap) matByName.mat_bumper_cap.color.set(p.cap);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_bumper_chrome) matByName.mat_bumper_chrome.color.set(p.chrome);
    if (matByName.mat_bumper_trim) matByName.mat_bumper_trim.color.set(p.trim);
    if (matByName.mat_bumper_glass) matByName.mat_bumper_glass.color.set(p.glass);
    if (matByName.mat_bumper_core) {
      matByName.mat_bumper_core.color.set(gHex);
      setDayEmissive(matByName.mat_bumper_core, gHex, 0.28 + trig * 0.45);
      setNightEmissive(matByName.mat_bumper_core, gHex, 1.45 + trig * 0.45);
    }
    if (matByName.mat_bumper_led) {
      matByName.mat_bumper_led.color.set(gHex);
      setDayEmissive(matByName.mat_bumper_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bumper_led, gHex, 1.35);
    }
    if (matByName.mat_bumper_medallion) {
      setDayEmissive(matByName.mat_bumper_medallion, gHex, 0.14);
      setNightEmissive(matByName.mat_bumper_medallion, gHex, 0.95);
    }
  });

  const radSeg = lodSeg(28, 16);

  // 1. Base Plinth & Concentric Apron Collar
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.plinthH * 0.45],
    [L.rBase * 0.94, L.plinthH * 0.85],
    [L.rApron * 1.03, L.plinthH],
    [0, L.plinthH]
  ], radSeg, null, 38);
  const plinthMesh = markNamedPart(makeMesh('bumper_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.008 * S],
    [L.rApron, L.plinthH - 0.008 * S],
    [L.rApron, L.plinthH + L.apronH * 0.65],
    [L.rApron * 0.90, L.plinthH + L.apronH],
    [L.rWaist * 0.96, L.plinthH + L.apronH],
    [0, L.plinthH + L.apronH]
  ], radSeg, null, 36));
  const apronMesh = markNamedPart(makeMesh('bumper_apron_ring', apronGeo, matChrome));
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // 6 Chunky Radial Mounting Bolts on Plinth Flange
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBolt, 0],
    [L.rBolt, 0.014 * S],
    [L.rBolt * 0.68, 0.024 * S],
    [0, 0.026 * S]
  ], 6, null, 32));
  const boltDist = (L.rBase + L.rApron) * 0.50;
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const bolt = makeMesh(`bumper_base_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.sin(ang) * boltDist, L.plinthH * 0.72, Math.cos(ang) * boltDist);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 3 Perimeter Telemetry LED Pods
  const podBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness));
  const podLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3;
    const px = Math.sin(ang) * (L.rBase * 0.88);
    const pz = Math.cos(ang) * (L.rBase * 0.88);
    const bezel = makeMesh(`bumper_led_pod_${i + 1}`, podBezelGeo, matChrome);
    bezel.position.set(px, L.plinthH * 0.76, pz);
    bezel.rotation.y = ang;
    animGroup.add(bezel);

    const lens = makeMesh(`bumper_led_lens_${i + 1}`, podLensGeo, matLed, false);
    lens.position.set(Math.sin(ang) * (L.rBase * 0.91), L.plinthH * 0.86, Math.cos(ang) * (L.rBase * 0.91));
    lens.scale.set(1.2, 0.65, 0.85);
    lens.rotation.y = ang;
    animGroup.add(lens);
  }
  podBezelGeo.dispose();
  podLensGeo.dispose();

  // 2. Articulated Prismatic Kicker Ring (Solenoid Pop-Skirt)
  const kickerRingPivot = markNamedPart(mountPivotAtLocal('kicker_ring_pivot', animGroup, [0, L.ringRestY, 0], {
    role: 'kicker_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.ringStroke, 0] },
    defaultOpenRatio: triggered
  }));
  const kickerRingOffset = makeOffsetGroup(kickerRingPivot, 'kicker_ring_offset', {
    pos: [0, -triggered * L.ringStroke, 0]
  });

  const ringThick = 0.042 * S;
  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRingInner, -ringThick * 0.5],
    [L.rRingOuter * 0.94, -ringThick * 0.5],
    [L.rRingOuter, -ringThick * 0.15],
    [L.rRingOuter, ringThick * 0.25],
    [L.rRingOuter * 0.92, ringThick * 0.5],
    [L.rRingInner, ringThick * 0.5],
    [L.rRingInner, -ringThick * 0.5]
  ], radSeg, null, 34));
  const ringMesh = markNamedPart(makeMesh('bumper_kicker_ring', ringGeo, matChrome));
  kickerRingOffset.add(ringMesh);
  ringGeo.dispose();

  // 3 Chrome Solenoid Drive Rods embedded into plinth so zero gap opens at any stroke
  const rodDist = (L.rRingInner + L.rRingOuter) * 0.48;
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 3;
    const rx = Math.sin(ang) * rodDist;
    const rz = Math.cos(ang) * rodDist;
    makeStrutBetween(
      `bumper_kicker_rod_${i + 1}`,
      [rx, 0, rz],
      [rx, -(L.ringRestY - L.plinthH * 0.35), rz],
      0.015 * S,
      matTrim,
      { embed: 0.012 * S, radialSeg: 8, parent: kickerRingOffset }
    );
  }

  // 3. Translucent Lamp Waist, Rubber Cushion Band, Support Struts & Internal Core
  const rubberY = L.waistBotY + L.waistH * 0.52;
  const rubberHalfH = 0.044 * S;
  const rubberGeo = makeLatheProfile([
    [L.rWaist * 0.96, rubberY - rubberHalfH],
    [L.rRubber * 0.94, rubberY - rubberHalfH],
    [L.rRubber, rubberY - rubberHalfH * 0.45],
    [L.rRubber, rubberY + rubberHalfH * 0.45],
    [L.rRubber * 0.94, rubberY + rubberHalfH],
    [L.rWaist * 0.96, rubberY + rubberHalfH],
    [L.rWaist * 0.96, rubberY - rubberHalfH]
  ], radSeg, null, 45);
  const rubberMesh = markNamedPart(makeMesh('bumper_rubber_ring', rubberGeo, matRubber));
  animGroup.add(rubberMesh);
  rubberGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.waistBotY],
    [L.rWaist * 0.98, L.waistBotY],
    [L.rWaist * 0.92, L.waistBotY + L.waistH * 0.35],
    [L.rWaist * 0.92, L.waistBotY + L.waistH * 0.70],
    [L.rWaist * 1.02, L.capBaseY + 0.012 * S],
    [0, L.capBaseY + 0.012 * S]
  ], radSeg, null, 42);
  const glassMesh = markNamedPart(makeMesh('bumper_lamp_body', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Internal Glowing Lamp Core on standard core_pivot
  const coreY = L.waistBotY + L.waistH * 0.50;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));

  const bulbSocketGeo = makeLatheProfile([
    [0, -L.waistH * 0.52],
    [L.rCore * 0.72, -L.waistH * 0.52],
    [L.rCore * 0.62, -L.rCore * 0.45],
    [0, -L.rCore * 0.45]
  ], 12, null, 34);
  const bulbSocket = makeMesh('bumper_bulb_socket', bulbSocketGeo, matTrim);
  corePivot.add(bulbSocket);
  bulbSocketGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('bumper_lamp_core', coreGeo, matCore, false));
  coreMesh.scale.set(1.0, 1.18, 1.0);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 6 Vertical Chrome Support Struts bridging plinth to cap underside
  const strutR = L.rWaist * 0.96;
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const sx = Math.sin(ang) * strutR;
    const sz = Math.cos(ang) * strutR;
    makeStrutBetween(
      `bumper_waist_strut_${i + 1}`,
      [sx, L.plinthH + L.apronH * 0.5, sz],
      [sx * 1.06, L.capBaseY + 0.025 * S, sz * 1.06],
      0.016 * S,
      matChrome,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 4. Sculpted Overhanging Mushroom Cap + Scallop Ribs + Circular Score Medallion
  const capGeo = makeLatheProfile([
    [0, L.capBaseY - 0.010 * S],
    [L.rWaist * 1.08, L.capBaseY - 0.010 * S],
    [L.rCap * 0.95, L.capBaseY + L.capH * 0.10],
    [L.rCap, L.capBaseY + L.capH * 0.30],
    [L.rCap * 0.98, L.capBaseY + L.capH * 0.52],
    [L.rCap * 0.84, L.capBaseY + L.capH * 0.78],
    [L.flatCapDiam * 0.54, L.capTopY],
    [0, L.capTopY]
  ], radSeg, null, 36);
  const capMesh = markNamedPart(makeMesh('bumper_cap_shell', capGeo, matCap));
  animGroup.add(capMesh);
  capGeo.dispose();

  // Stepped Chrome Crown Bezel surrounding the top medallion
  const bezelInnerR = L.medallionDiam * 0.505;
  const bezelOuterR = L.flatCapDiam * 0.56;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [bezelInnerR, L.capTopY - 0.008 * S],
    [bezelOuterR, L.capTopY - 0.008 * S],
    [bezelOuterR, L.capTopY + 0.012 * S],
    [(bezelInnerR + bezelOuterR) * 0.5, L.capTopY + 0.018 * S],
    [bezelInnerR, L.capTopY + 0.012 * S],
    [bezelInnerR, L.capTopY - 0.008 * S]
  ], radSeg, null, 34));
  const bezelMesh = markNamedPart(makeMesh('bumper_cap_bezel', bezelGeo, matTrim));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 12 Radial Molded Cap Fluting Ribs for 360-degree silhouette detail
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.068 * S, 0.072 * S, 0.009 * S, 1, 2.4));
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI * 2) / 12;
    const rx = Math.sin(ang) * (L.rCap * 0.92);
    const rz = Math.cos(ang) * (L.rCap * 0.92);
    const rib = makeMesh(`bumper_cap_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(rx, L.capBaseY + L.capH * 0.56, rz);
    rib.rotation.set(0.55, ang, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Twin Top Cap Mounting Screws
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.010 * S],
    [0.011 * S, 0.016 * S],
    [0, 0.017 * S]
  ], 10, null, 34));
  for (const [idx, sx] of [[1, -L.rCap * 0.68], [2, L.rCap * 0.68]]) {
    const screw = makeMesh(`bumper_cap_screw_${idx}`, screwGeo, matChrome);
    screw.position.set(sx, L.capBaseY + L.capH * 0.86, 0);
    screw.rotation.z = sx > 0 ? -0.32 : 0.32;
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Top Circular Arcade Score Medallion Decal
  const matMedallionDecal = makeCanvasDecal('mat_bumper_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;

    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    // 12-point retro arcade starburst ring
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    const spikes = 12;
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i * Math.PI) / spikes - Math.PI * 0.5;
      const rad = i % 2 === 0 ? r * 0.80 : r * 0.60;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = `900 ${Math.round(w * 0.22)}px sans-serif`;
    ctx2d.fillText('1000', cx, cy - w * 0.04, w * 0.52);

    ctx2d.font = `800 ${Math.round(w * 0.11)}px sans-serif`;
    ctx2d.fillText('POP!', cx, cy + w * 0.16, w * 0.44);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  mountSurfaceDecal('bumper_top_medallion', capMesh, matMedallionDecal, [L.medallionDiam, L.medallionDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Perimeter Chrome Deflector Guard Rails + Asymmetric Score Counter Tab
  if (L.hasGuardRails) {
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.022 * S, 0.075 * S],
      [0.016 * S, 0.115 * S],
      [0, 0.120 * S]
    ], 10, null, 36));
    const railY = L.plinthH + 0.095 * S;
    const spanDeg = 54;

    for (let g = 0; g < 3; g++) {
      const centerAng = (g * Math.PI * 2) / 3 + Math.PI / 3;
      const halfSpan = (spanDeg * Math.PI) / 360;
      const pts = [];
      const steps = 6;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const a = centerAng - halfSpan + u * halfSpan * 2;
        const archLift = Math.sin(u * Math.PI) * 0.032 * S;
        pts.push([Math.sin(a) * L.railRadius, railY + archLift, Math.cos(a) * L.railRadius]);
      }
      const railGeo = makeTaperedTube(pts, 0.014 * S, 14, 8, { capEnds: true });
      const railMesh = markNamedPart(makeMesh(`bumper_guard_rail_${g + 1}`, railGeo, matChrome));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const [sideIdx, endAng] of [[1, centerAng - halfSpan], [2, centerAng + halfSpan]]) {
        const post = makeMesh(`bumper_guard_post_${g + 1}_${sideIdx}`, postGeo, matTrim);
        post.position.set(Math.sin(endAng) * L.railRadius, L.plinthH * 0.25, Math.cos(endAng) * L.railRadius);
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    // Asymmetric Side Score Tab for silhouette focal interest
    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.032 * S, 0.008 * S, 2, 2.3));
    const tabMesh = markNamedPart(makeMesh('bumper_score_tab', tabGeo, matTrim));
    const tabAng = Math.PI * 0.18;
    tabMesh.position.set(Math.sin(tabAng) * (L.rCap * 0.86), L.capBaseY + L.capH * 0.64, Math.cos(tabAng) * (L.rCap * 0.86));
    tabMesh.rotation.set(-0.35, tabAng, 0);
    animGroup.add(tabMesh);
    tabGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_bumper_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(capMesh, {
    name: 'col_bumper_cap',
    type: 'sphere',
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