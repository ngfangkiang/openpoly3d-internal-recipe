// Asset: hanging_mirror_disco_ball | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized ceiling-mounted motorized mirror disco ball with 100 beveled 3D mirror tiles,
// interlocking suspension chain, stepped ceiling motor drum, and optional twin aimed pin-spot lamps.

export const meta = {
  id: 'hanging_mirror_disco_ball',
  name: 'Hanging Mirror Disco Ball',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'rotary_luminaire', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['disco', 'mirror_ball', 'lighting', 'lamp', 'party', 'club', 'ceiling', 'retro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of rotating disco ball for radial sparkle or light-ray VFX',
    top_stack: 'Top center of ceiling canopy flange for architectural conduit or truss mount',
    slot_1: 'Left pin-spot lens emitter for volumetric spotlight beam VFX',
    slot_2: 'Right pin-spot lens emitter for volumetric spotlight beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'studio_gold', 'cyber_prism']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.40,
      max: 0.90,
      step: 0.05
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 1.20,
      step: 0.05
    },
    hasSpotlights: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Club Mirror Ball',
      values: { colorway: 'classic_silver', accentColor: '', ballDiameter: 0.62, dropLength: 0.78, hasSpotlights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lounge Ball',
      values: { colorway: 'classic_silver', accentColor: '', ballDiameter: 0.42, dropLength: 0.48, hasSpotlights: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ballroom Gold',
      values: { colorway: 'studio_gold', accentColor: '', ballDiameter: 0.88, dropLength: 1.15, hasSpotlights: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Prism Nightclub',
      values: { colorway: 'cyber_prism', accentColor: '#00E5FF', ballDiameter: 0.68, dropLength: 0.82, hasSpotlights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Short-Drop Gold Solo',
      values: { colorway: 'studio_gold', accentColor: '#FF3B6B', ballDiameter: 0.76, dropLength: 0.55, hasSpotlights: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_pin_spotlight',
    'retro_dj_turntable',
    'neon_club_signboard',
    'velvet_rope_stanchion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'studio_gold', 'cyber_prism'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.40, 0.90, 0.62);
  const dropLength = clamp(options.dropLength, 0.45, 1.20, 0.78);
  const hasSpotlights = options.hasSpotlights !== undefined ? Boolean(options.hasSpotlights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, dropLength, hasSpotlights, nightMode, scale: scaleVal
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
    classic_silver: {
      mirror: '#DCE6F2',
      mirrorTint: '#A9C2DE',
      canopy: '#2C323D',
      hardware: '#B8C4D0',
      grout: '#20242B',
      glint: '#8FD3F4',
      spot: '#FFF2CC'
    },
    studio_gold: {
      mirror: '#F2D074',
      mirrorTint: '#D4A24C',
      canopy: '#362B24',
      hardware: '#D4A24C',
      grout: '#2A211B',
      glint: '#FF9E2C',
      spot: '#FFD27A'
    },
    cyber_prism: {
      mirror: '#C8D8F0',
      mirrorTint: '#B28DFF',
      canopy: '#232436',
      hardware: '#8E9BB8',
      grout: '#181926',
      glint: '#FF3B6B',
      spot: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const glintHex = resolveHex(accentColor, pal.glint);
  const spotHex = resolveHex(accentColor, pal.spot);

  const S = scaleVal;
  const rBall = ballDiameter * 0.5 * S;
  const dropLen = dropLength * S;
  const ballCenterY = rBall + 0.08 * S;
  const topCapY = ballCenterY + rBall + 0.015 * S;
  const canopyBottomY = ballCenterY + rBall + dropLen;
  const motorH = 0.16 * S;
  const flangeH = 0.045 * S;
  const canopyTopY = canopyBottomY + motorH + flangeH;
  const rDrum = 0.155 * S;
  const rFlange = 0.225 * S;
  const spotX = Math.max(0.28 * S, rBall * 0.72 + 0.14 * S);
  const spotY = canopyBottomY + 0.045 * S;

  const L = strictLayout({
    S, rBall, dropLen, ballCenterY, topCapY, canopyBottomY,
    motorH, flangeH, canopyTopY, rDrum, rFlange, spotX, spotY,
    hasSpotlights
  });

  const matMirrorMain = makeMat('mat_disco_mirror', 'primary_surface', {
    color: pal.mirror,
    roughness: 0.10,
    metalness: 0.58,
    hdrMetalness: 0.96,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08
  });
  const matMirrorTint = makeMat('mat_disco_mirror_tint', 'secondary_trim', {
    color: pal.mirrorTint,
    roughness: 0.14,
    metalness: 0.54,
    hdrMetalness: 0.90,
    clearcoat: 0.75,
    clearcoatRoughness: 0.10
  });
  const matCanopy = makeMat('mat_disco_canopy', 'secondary_trim', {
    color: pal.canopy,
    roughness: 0.44,
    metalness: 0.24,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_disco_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matGrout = makeMat('mat_disco_grout', 'stone_mineral', {
    color: pal.grout,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlint = makeMat('mat_disco_glint', 'emissive_core', {
    color: glintHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: glintHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glintHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glintHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSpotLens = makeMat('mat_disco_spot_lens', 'emissive_core', {
    color: spotHex,
    roughness: 0.10,
    metalness: 0.12,
    emissive: spotHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: spotHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: spotHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const gHex = rHex(applied.accentColor, p.glint);
    const sHex = rHex(applied.accentColor, p.spot);
    if (matByName.mat_disco_mirror) matByName.mat_disco_mirror.color.set(p.mirror);
    if (matByName.mat_disco_mirror_tint) matByName.mat_disco_mirror_tint.color.set(p.mirrorTint);
    if (matByName.mat_disco_canopy) matByName.mat_disco_canopy.color.set(p.canopy);
    if (matByName.mat_disco_hardware) matByName.mat_disco_hardware.color.set(p.hardware);
    if (matByName.mat_disco_grout) matByName.mat_disco_grout.color.set(p.grout);
    if (matByName.mat_disco_glint) {
      matByName.mat_disco_glint.color.set(gHex);
      setDayEmissive(matByName.mat_disco_glint, gHex, 0.16);
      setNightEmissive(matByName.mat_disco_glint, gHex, 1.45);
    }
    if (matByName.mat_disco_spot_lens) {
      matByName.mat_disco_spot_lens.color.set(sHex);
      setDayEmissive(matByName.mat_disco_spot_lens, sHex, 0.22);
      setNightEmissive(matByName.mat_disco_spot_lens, sHex, 1.65);
    }
  });

  // ---- Rotating Assembly (rotor_pivot centered strictly at disco ball center) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const ballCoreGeo = new THREE.SphereGeometry(L.rBall * 0.968, 24, 16);
  const ballCore = markNamedPart(makeMesh('disco_ball_core', ballCoreGeo, matGrout));
  rotorPivot.add(ballCore);
  ballCoreGeo.dispose();

  // 7 latitude bands of beveled 3D mirror tiles (100 tiles total, ~4k tris)
  const tileRings = [
    { latDeg: -66, count: 8 },
    { latDeg: -44, count: 14 },
    { latDeg: -22, count: 18 },
    { latDeg: 0, count: 20 },
    { latDeg: 22, count: 18 },
    { latDeg: 44, count: 14 },
    { latDeg: 66, count: 8 }
  ];
  const tileThick = Math.max(0.012 * S, L.rBall * 0.042);
  const tileBevel = tileThick * 0.22;
  const rTileSeat = L.rBall * 0.986;

  let tileIdx = 0;
  for (const ring of tileRings) {
    const latRad = (ring.latDeg * Math.PI) / 180;
    const cosLat = Math.cos(latRad);
    const sinLat = Math.sin(latRad);
    const ringCirc = 2 * Math.PI * L.rBall * cosLat;
    const tileW = (ringCirc / ring.count) * 0.84;
    const tileH = ((22 * Math.PI) / 180) * L.rBall * 0.84;
    const hw = tileW * 0.5;
    const hh = tileH * 0.5;
    const tileGeo = makeBeveledExtrude(
      [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]],
      tileThick,
      tileBevel,
      { axis: 'z', bevelSegments: 1, bevelHighlight: 0.22 }
    );
    const lonOffset = ring.latDeg % 44 === 0 ? 0 : Math.PI / ring.count;

    for (let i = 0; i < ring.count; i++) {
      const lonRad = lonOffset + (i / ring.count) * Math.PI * 2;
      const nx = cosLat * Math.sin(lonRad);
      const ny = sinLat;
      const nz = cosLat * Math.cos(lonRad);

      const pickRoll = (tileIdx * 7 + i * 3) % 13;
      const tileMat = pickRoll === 0 ? matGlint : (pickRoll % 4 === 1 ? matMirrorTint : matMirrorMain);
      const tile = makeMesh(`disco_tile_${tileIdx}`, tileGeo, tileMat);
      tile.position.set(nx * rTileSeat, ny * rTileSeat, nz * rTileSeat);
      tile.lookAt(nx * (rTileSeat + 1), ny * (rTileSeat + 1), nz * (rTileSeat + 1));
      tile.rotateX((rand() - 0.5) * 0.045);
      tile.rotateY((rand() - 0.5) * 0.045);
      rotorPivot.add(tile);
      tileIdx++;
    }
    tileGeo.dispose();
  }

  // Sculpted polar caps (top bezel + bottom crystal drop finial)
  const rCap = L.rBall * 0.34;
  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [rCap * 1.04, -0.020 * S],
    [rCap * 1.08, 0.006 * S],
    [rCap * 0.86, 0.024 * S],
    [rCap * 0.55, 0.032 * S],
    [rCap * 0.32, 0.048 * S],
    [0, 0.052 * S]
  ], 18));
  const topCap = markNamedPart(makeMesh('disco_cap_top', topCapGeo, matHardware));
  topCap.position.set(0, L.rBall * 0.94, 0);
  rotorPivot.add(topCap);
  topCapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const riv = makeMesh(`cap_rivet_${i}`, rivetGeo, matMirrorMain);
    riv.position.set(Math.cos(ang) * rCap * 0.78, L.rBall * 0.964, Math.sin(ang) * rCap * 0.78);
    rotorPivot.add(riv);
  }
  rivetGeo.dispose();

  const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.025 * S],
    [rCap * 0.82, 0.020 * S],
    [rCap * 0.86, 0.0],
    [rCap * 0.50, -0.018 * S],
    [rCap * 0.24, -0.032 * S],
    [0, -0.034 * S]
  ], 16));
  const botCap = markNamedPart(makeMesh('disco_cap_bottom', botCapGeo, matHardware));
  botCap.position.set(0, -L.rBall * 0.94, 0);
  rotorPivot.add(botCap);
  botCapGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const finialGem = markNamedPart(makeMesh('disco_bottom_finial', finialGemGeo, matGlint, false));
  finialGem.position.set(0, -L.rBall - 0.032 * S, 0);
  finialGem.scale.set(0.85, 1.35, 0.85);
  rotorPivot.add(finialGem);
  finialGemGeo.dispose();

  // Top eye-bolt shackle + interlocking suspension chain up to motor shaft
  const shackleGeo = new THREE.TorusGeometry(0.028 * S, 0.0085 * S, 8, 14);
  const botShackle = markNamedPart(makeMesh('disco_shackle_bottom', shackleGeo, matHardware));
  botShackle.position.set(0, L.rBall + 0.032 * S, 0);
  rotorPivot.add(botShackle);

  const chainStartLocalY = L.rBall + 0.056 * S;
  const chainEndLocalY = L.rBall + L.dropLen - 0.055 * S;
  const chainSpan = Math.max(0.18 * S, chainEndLocalY - chainStartLocalY);
  const linkStep = 0.052 * S;
  const linkCount = Math.max(4, Math.round(chainSpan / linkStep));
  const actualStep = chainSpan / linkCount;
  const linkGeo = new THREE.TorusGeometry(0.021 * S, 0.0068 * S, 6, 12);

  for (let i = 0; i <= linkCount; i++) {
    const link = makeMesh(`chain_link_${i}`, linkGeo, matHardware);
    link.position.set(0, chainStartLocalY + i * actualStep, 0);
    link.scale.set(0.76, 1.48, 0.76);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    rotorPivot.add(link);
  }
  linkGeo.dispose();

  // Swivel coupler drum & motor drive spindle at top of chain (spins with rotorPivot)
  const spindleLocalY = L.rBall + L.dropLen;
  const topShackle = makeMesh('disco_shackle_top', shackleGeo, matHardware);
  topShackle.position.set(0, spindleLocalY - 0.052 * S, 0);
  topShackle.rotation.y = Math.PI * 0.5;
  rotorPivot.add(topShackle);
  shackleGeo.dispose();

  const spindleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S],
    [0.026 * S, -0.042 * S],
    [0.030 * S, -0.020 * S],
    [0.022 * S, -0.012 * S],
    [0.022 * S, 0.035 * S],
    [0, 0.035 * S]
  ], 14));
  const driveSpindle = markNamedPart(makeMesh('motor_drive_spindle', spindleGeo, matHardware));
  driveSpindle.position.set(0, spindleLocalY, 0);
  rotorPivot.add(driveSpindle);
  spindleGeo.dispose();

  // ---- Static Ceiling Motor Housing & Flange (animGroup) ----
  const motorDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDrum * 0.52, 0],
    [L.rDrum * 0.62, 0.014 * S],
    [L.rDrum * 0.94, 0.024 * S],
    [L.rDrum, 0.042 * S],
    [L.rDrum, L.motorH - 0.018 * S],
    [L.rDrum * 1.06, L.motorH],
    [L.rFlange, L.motorH + 0.008 * S],
    [L.rFlange, L.motorH + L.flangeH - 0.008 * S],
    [L.rFlange * 0.94, L.motorH + L.flangeH],
    [0, L.motorH + L.flangeH]
  ], 24));
  const motorDrum = markNamedPart(makeMesh('ceiling_motor_housing', motorDrumGeo, matCanopy));
  motorDrum.position.set(0, L.canopyBottomY, 0);
  animGroup.add(motorDrum);
  motorDrumGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rDrum * 0.99, 0.012 * S, 8, 24);
  const collarRing = markNamedPart(makeMesh('motor_chrome_collar', collarRingGeo, matHardware));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.canopyBottomY + L.motorH * 0.72, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rDrum * 0.78, 0.008 * S, 8, 24);
  const ledRing = markNamedPart(makeMesh('motor_led_ring', ledRingGeo, matGlint, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.canopyBottomY + 0.016 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // Top-down detail: 4 ceiling anchor hex bolts + junction box + rear power whip
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.008 * S, 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const bx = Math.cos(ang) * L.rFlange * 0.80;
    const bz = Math.sin(ang) * L.rFlange * 0.80;
    const washer = makeMesh(`flange_washer_${i}`, washerGeo, matHardware);
    washer.position.set(bx, L.canopyBottomY + L.motorH - 0.002 * S, bz);
    animGroup.add(washer);
    const bolt = makeMesh(`flange_bolt_${i}`, boltGeo, matHardware);
    bolt.position.set(bx, L.canopyBottomY + L.motorH - 0.012 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.085 * S, 0.010 * S, 1, 2.8));
  const jbox = markNamedPart(makeMesh('ceiling_junction_box', jboxGeo, matCanopy));
  jbox.position.set(0, L.canopyTopY + 0.018 * S, -0.02 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const whipGeo = makeTaperedTube([
    [0.03 * S, L.canopyBottomY + L.motorH * 0.65, -L.rDrum * 0.90],
    [0.07 * S, L.canopyBottomY + L.motorH * 0.82, -L.rDrum * 1.24],
    [0.05 * S, L.canopyTopY + 0.015 * S, -L.rDrum * 0.85],
    [0.02 * S, L.canopyTopY + 0.020 * S, -0.04 * S]
  ], 0.011 * S, 12, 8);
  const powerWhip = markNamedPart(makeMesh('motor_power_whip', whipGeo, matGrout));
  animGroup.add(powerWhip);
  whipGeo.dispose();

  // Rear cooling louvers (-Z back_34 detail)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`motor_louver_${i}`, louverGeo, matHardware);
    fin.position.set(0, L.canopyBottomY + 0.048 * S + i * 0.024 * S, -L.rDrum - 0.004 * S);
    animGroup.add(fin);
  }
  louverGeo.dispose();

  // Front motor badge plate + 256px status decal (+Z detail)
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('motor_badge_plate', badgePlateGeo, matHardware));
  badgePlate.position.set(0, L.canopyBottomY + L.motorH * 0.44, L.rDrum + 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_motor_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(34, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RPM-10', 58, h * 0.38, w - 74);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DRIVE UNIT', 58, h * 0.70, w - 74);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.20, transparent: false });
  mountSurfaceDecal('motor_badge_decal', badgePlate, matBadgeDecal, [0.106 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Optional Twin Pin-Spot Lamps (structure knob) ----
  if (L.hasSpotlights) {
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.085 * S],
      [0.036 * S, -0.082 * S],
      [0.046 * S, -0.062 * S],
      [0.048 * S, 0.042 * S],
      [0.056 * S, 0.072 * S],
      [0.048 * S, 0.074 * S],
      [0.040 * S, 0.046 * S],
      [0, 0.046 * S]
    ], 16));
    const lensGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.012 * S, 16);
    const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.118 * S, 0.004 * S, 1, 2.6));
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.074 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const knobGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 10);

    for (const [idx, sx] of [[1, 1], [2, -1]]) {
      const side = sx > 0 ? 'l' : 'r';
      const mountPos = [sx * L.spotX, L.spotY + 0.085 * S, 0];

      // Outrigger arm from motor drum to spotlight mount boss
      makeStrutBetween(
        `spot_arm_${side}`,
        [sx * (L.rDrum * 0.82), L.canopyBottomY + L.motorH * 0.78, 0],
        mountPos,
        [0.015 * S, 0.012 * S],
        matHardware,
        { embed: 0.016 * S, parent: animGroup }
      );

      const yokeBar = makeMesh(`spot_yoke_bar_${side}`, yokeBarGeo, matHardware);
      yokeBar.position.set(mountPos[0], mountPos[1] - 0.010 * S, 0);
      animGroup.add(yokeBar);

      for (const sz of [-1, 1]) {
        const arm = makeMesh(`spot_yoke_arm_${side}_${sz > 0 ? 'f' : 'b'}`, yokeArmGeo, matHardware);
        arm.position.set(mountPos[0], mountPos[1] - 0.046 * S, sz * 0.054 * S);
        animGroup.add(arm);

        const knob = makeMesh(`spot_knob_${side}_${sz > 0 ? 'f' : 'b'}`, knobGeo, matCanopy);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(mountPos[0], mountPos[1] - 0.072 * S, sz * 0.064 * S);
        animGroup.add(knob);
      }

      // Aim canister + glowing lens directly toward disco ball center
      const spotPivotPos = [mountPos[0], mountPos[1] - 0.072 * S, 0];
      const dx = -spotPivotPos[0];
      const dy = L.ballCenterY - spotPivotPos[1];
      const aimAngleZ = Math.atan2(dx, -dy);

      const spotCan = markNamedPart(makeMesh(`pin_spot_can_${side}`, canGeo, matCanopy));
      spotCan.position.set(spotPivotPos[0], spotPivotPos[1], spotPivotPos[2]);
      spotCan.rotation.z = Math.PI + aimAngleZ;
      animGroup.add(spotCan);

      const lensDist = 0.052 * S;
      const aimLen = Math.hypot(dx, dy) || 1;
      const ux = dx / aimLen;
      const uy = dy / aimLen;
      const spotLens = markNamedPart(makeMesh(`pin_spot_lens_${side}`, lensGeo, matSpotLens, false));
      spotLens.position.set(spotPivotPos[0] + ux * lensDist, spotPivotPos[1] + uy * lensDist, 0);
      spotLens.rotation.z = Math.PI + aimAngleZ;
      animGroup.add(spotLens);

      // Power cable looping from canister tail back into motor drum
      const cableGeo = makeTaperedTube([
        [spotPivotPos[0] - ux * 0.078 * S, spotPivotPos[1] - uy * 0.078 * S, 0],
        [spotPivotPos[0] * 0.85, mountPos[1] + 0.035 * S, -0.045 * S],
        [sx * L.rDrum * 0.88, L.canopyBottomY + L.motorH * 0.60, -0.025 * S]
      ], 0.007 * S, 10, 6);
      const spotCable = makeMesh(`spot_cable_${side}`, cableGeo, matGrout);
      animGroup.add(spotCable);
      cableGeo.dispose();

      addSocket(`slot_${idx}`, animGroup, [
        spotPivotPos[0] + ux * (lensDist + 0.02 * S),
        spotPivotPos[1] + uy * (lensDist + 0.02 * S),
        0
      ], [0, 0, aimAngleZ], {
        accepts: ['vfx_muzzle', 'vfx_status']
      });
    }
    canGeo.dispose();
    lensGeo.dispose();
    yokeBarGeo.dispose();
    yokeArmGeo.dispose();
    knobGeo.dispose();
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('vfx_origin', rotorPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.canopyTopY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(rotorPivot, {
    name: 'col_disco_ball',
    type: 'sphere',
    parentNode: rotorPivot,
    layer: 'prop'
  });
  addAutoCollider([motorDrum, jbox], {
    name: 'col_ceiling_canopy',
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