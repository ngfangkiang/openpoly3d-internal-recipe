// Asset: inflatable_dock_bumper | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Marine inflatable dock fender with ribbed PVC bladder, timber mounting beam, pressure gauge, and optional solar beacon & mooring cleat.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'inflatable_dock_bumper',
  name: 'Inflatable Dock Bumper',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'dock_fender', 'mooring_anchor', 'customizable_colorway'],
  sceneTags: ['dock', 'marina', 'bumper', 'fender', 'inflatable', 'harbor', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the timber dock beam for placing lanterns, tackle boxes, or small harbor props',
    wall_mount: 'Rear face of the dock mounting beam for snapping flush against a pier edge or piling',
    slot_1: 'Front mooring shackle anchor point for attaching dock lines or harbor buoys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marina_navy',
      options: ['marina_navy', 'safety_orange', 'harbor_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bumperLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasSolarBeaconAndCleat: {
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
      label: 'Marina Navy Fender',
      values: { colorway: 'marina_navy', accentColor: '', bumperLength: 1.05, ribCount: 3, hasSolarBeaconAndCleat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Bumper',
      values: { colorway: 'harbor_white', accentColor: '', bumperLength: 0.75, ribCount: 2, hasSolarBeaconAndCleat: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Commercial Fender',
      values: { colorway: 'safety_orange', accentColor: '', bumperLength: 1.45, ribCount: 5, hasSolarBeaconAndCleat: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'marina_navy', accentColor: '#00E5FF', bumperLength: 1.10, ribCount: 4, hasSolarBeaconAndCleat: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Safety Cushion',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', bumperLength: 1.25, ribCount: 4, hasSolarBeaconAndCleat: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_pier_lantern_post',
    'life_preserver_ring_rack',
    'marina_tackle_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marina_navy', 'safety_orange', 'harbor_white'], 'marina_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bumperLength = clamp(options.bumperLength, 0.75, 1.45, 1.05);
  const ribCount = clampInt(options.ribCount, 2, 5, 3);
  const hasSolarBeaconAndCleat = options.hasSolarBeaconAndCleat !== undefined ? Boolean(options.hasSolarBeaconAndCleat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bumperLength, ribCount, hasSolarBeaconAndCleat, nightMode, scale: scaleVal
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
    marina_navy:   { vinyl: '#25569C', trim: '#1B2D48', wood: '#8D613B', steel: '#8B97A4', brass: '#D4A24C', rope: '#D2B486', glow: '#FF9E2C' },
    safety_orange: { vinyl: '#E05A2B', trim: '#2E343D', wood: '#7D5432', steel: '#7E8A97', brass: '#D9A74A', rope: '#D8BE94', glow: '#00E5FF' },
    harbor_white:  { vinyl: '#E9EEF4', trim: '#234C8A', wood: '#9C6B3F', steel: '#95A2B0', brass: '#D4A24C', rope: '#C9AA7A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.marina_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = bumperLength * S;
  const rBumper = 0.21 * S;
  const rRib = rBumper + 0.018 * S;
  const rCap = rBumper * 0.90;
  const baseH = 0.048 * S;
  const timberH = 0.44 * S;
  const timberD = 0.115 * S;
  const timberW = len + 0.14 * S;
  const bumperY = baseH + rBumper + 0.028 * S;
  const bumperZ = 0.08 * S;
  const timberFrontZ = bumperZ - rBumper * 0.84;
  const timberZ = timberFrontZ - timberD * 0.5;
  const baseD = (bumperZ + rBumper * 0.65) - (timberZ - timberD * 0.5 - 0.08 * S);
  const baseCenterZ = ((bumperZ + rBumper * 0.65) + (timberZ - timberD * 0.5 - 0.08 * S)) * 0.5;
  const rValve = 0.032 * S;
  const rGauge = 0.046 * S;
  const rBeacon = 0.044 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, len, rBumper, rRib, rCap, baseH, timberH, timberD, timberW,
    bumperY, bumperZ, timberFrontZ, timberZ, baseD, baseCenterZ,
    rValve, rGauge, rBeacon, smooth, ribCount, hasSolarBeaconAndCleat
  });

  const matVinyl = makeMat('mat_bumper_vinyl', 'primary_surface', {
    color: pal.vinyl, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'rubber', aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bumper_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.06,
    microTexture: true, microKind: 'rubber', aoMode: 'warm'
  });
  const matWood = makeMat('mat_dock_timber', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_galvanized_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: '#D6F3FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marina_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bumper_vinyl) matByName.mat_bumper_vinyl.color.set(p.vinyl);
    if (matByName.mat_bumper_trim) matByName.mat_bumper_trim.color.set(p.trim);
    if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.wood);
    if (matByName.mat_galvanized_steel) matByName.mat_galvanized_steel.color.set(p.steel);
    if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // 1. Galvanized dock mounting skid plate & weathered timber backing beam
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timberW + 0.04 * S, L.baseH, L.baseD, 0.012 * S, 2, 2.5));
  const basePlate = markNamedPart(makeMesh('dock_base_plate', basePlateGeo, matSteel));
  basePlate.position.set(0, L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const timberGeo = makeRoundedBox(L.timberW, L.timberH, L.timberD, 0.018 * S, 2, L.smooth, 0.98);
  const timberBeam = markNamedPart(makeMesh('dock_timber_beam', timberGeo, matWood));
  timberBeam.position.set(0, L.baseH + L.timberH * 0.5 - 0.008 * S, L.timberZ);
  animGroup.add(timberBeam);
  timberGeo.dispose();

  const saddleGeo = makeRoundedBox(L.len * 0.86, L.rBumper * 1.12, 0.046 * S, 0.014 * S, 2, 2.4);
  const saddlePad = markNamedPart(makeMesh('bumper_cradle_pad', saddleGeo, matTrim));
  saddlePad.position.set(0, L.bumperY, L.timberFrontZ + 0.012 * S);
  animGroup.add(saddlePad);
  saddleGeo.dispose();

  // 2. Primary inflatable ribbed vinyl cushion (watertight LatheProfile along X)
  const halfLen = L.len * 0.5;
  const bladderPairs = [
    [0, -halfLen],
    [L.rCap * 0.42, -halfLen + 0.012 * S],
    [L.rCap * 0.80, -halfLen + 0.036 * S],
    [L.rBumper * 0.96, -halfLen + 0.085 * S],
    [L.rBumper * 1.01, -halfLen * 0.45],
    [L.rBumper * 1.035, 0],
    [L.rBumper * 1.01, halfLen * 0.45],
    [L.rBumper * 0.96, halfLen - 0.085 * S],
    [L.rCap * 0.80, halfLen - 0.036 * S],
    [L.rCap * 0.42, halfLen - 0.012 * S],
    [0, halfLen]
  ];
  const bladderGeo = makeLatheProfile(bladderPairs, lodSeg(26, 16));
  const bumperBody = markNamedPart(makeMesh('bumper_bladder', bladderGeo, matVinyl));
  bumperBody.rotation.z = -Math.PI * 0.5;
  bumperBody.position.set(0, L.bumperY, L.bumperZ);
  animGroup.add(bumperBody);
  bladderGeo.dispose();

  // Molded circumferential inflatable reinforcing ribs
  const ribHalfW = 0.026 * S;
  const ribPairs = [
    [L.rBumper * 0.88, -ribHalfW],
    [L.rRib * 0.98, -ribHalfW * 0.55],
    [L.rRib, 0],
    [L.rRib * 0.98, ribHalfW * 0.55],
    [L.rBumper * 0.88, ribHalfW]
  ];
  const ribGeo = makeLatheProfile(ribPairs, lodSeg(24, 14));
  for (let i = 0; i < L.ribCount; i++) {
    const t = L.ribCount === 1 ? 0 : (i / (L.ribCount - 1)) * 2 - 1;
    const rx = t * (L.len * 0.34);
    const ribMesh = makeMesh(`bumper_rib_${i + 1}`, ribGeo, matTrim);
    ribMesh.rotation.z = -Math.PI * 0.5;
    ribMesh.position.set(rx, L.bumperY, L.bumperZ);
    animGroup.add(ribMesh);
  }
  ribGeo.dispose();

  // 3. End-cap bumpers, molded eyelet ears, shackles & braided mooring rope loops
  const capGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rCap * 0.55, -0.020 * S],
    [L.rCap * 0.94, -0.004 * S],
    [L.rCap * 0.96, 0.028 * S],
    [L.rCap * 0.72, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(20, 12));
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, -0.048 * S], [0.056 * S, -0.036 * S], [0.068 * S, 0], [0.056 * S, 0.036 * S], [-0.042 * S, 0.048 * S]],
    0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const shackleGeo = new THREE.TorusGeometry(0.038 * S, 0.010 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`bumper_endcap_${tag}`, capGeo, matTrim));
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfLen - 0.018 * S), L.bumperY, L.bumperZ);
    animGroup.add(cap);

    const ear = makeMesh(`bumper_eyelet_${tag}`, earGeo, matTrim);
    ear.position.set(sx * (halfLen + 0.024 * S), L.bumperY, L.bumperZ);
    if (sx < 0) ear.rotation.y = Math.PI;
    animGroup.add(ear);

    const shackle = markNamedPart(makeMesh(`mooring_shackle_${tag}`, shackleGeo, matSteel));
    shackle.rotation.y = Math.PI * 0.5;
    shackle.position.set(sx * (halfLen + 0.052 * S), L.bumperY, L.bumperZ - 0.012 * S);
    animGroup.add(shackle);

    const ropePts = [
      [sx * (halfLen + 0.052 * S), L.bumperY, L.bumperZ - 0.024 * S],
      [sx * (halfLen + 0.072 * S), L.bumperY - 0.045 * S, (L.bumperZ + L.timberZ) * 0.5],
      [sx * (L.timberW * 0.5 - 0.035 * S), L.bumperY - 0.03 * S, L.timberZ + 0.01 * S],
      [sx * (L.timberW * 0.5 - 0.035 * S), L.bumperY + 0.055 * S, L.timberZ + 0.01 * S],
      [sx * (halfLen + 0.064 * S), L.bumperY + 0.035 * S, (L.bumperZ + L.timberZ) * 0.5],
      [sx * (halfLen + 0.052 * S), L.bumperY, L.bumperZ - 0.024 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.014 * S, { tubularSeg: 18, radialSeg: 8, closed: true });
    const ropeLoop = makeMesh(`mooring_rope_${tag}`, ropeGeo, matRope);
    animGroup.add(ropeLoop);
    ropeGeo.dispose();
  }
  capGeo.dispose(); earGeo.dispose(); shackleGeo.dispose();

  // 4. Front impact badge pad & marine safety stencil decal
  const badgeGeo = makeRoundedBox(0.28 * S, 0.105 * S, 0.032 * S, 0.010 * S, 2, 2.4);
  const badgePad = markNamedPart(makeMesh('bumper_front_badge', badgeGeo, matTrim));
  badgePad.position.set(0, L.bumperY, L.bumperZ + L.rBumper - 0.002 * S);
  animGroup.add(badgePad);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bumper_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let cx = -h; cx < w + h; cx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, 0);
      ctx2d.lineTo(cx + 20, 0);
      ctx2d.lineTo(cx + 20 - h * 0.35, h);
      ctx2d.lineTo(cx - h * 0.35, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(26, 22, w - 52, h - 44);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 24, w - 56, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOCK GUARD 15 PSI', w * 0.5, h * 0.5 + 1, w - 76);
  }, { width: 320, height: 120, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('bumper_front_stencil', badgePad, matBadgeDecal, [0.245 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Recessed brass inflation valve + tethered cap (top-right shoulder)
  const valveX = L.len * 0.23;
  const valveY = L.bumperY + L.rBumper * 0.88;
  const valveZ = L.bumperZ + L.rBumper * 0.38;
  const valveBossGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rValve * 1.35, -0.018 * S],
    [L.rValve * 1.25, 0.012 * S],
    [L.rValve * 0.95, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const valveBoss = markNamedPart(makeMesh('inflation_valve_boss', valveBossGeo, matTrim));
  valveBoss.position.set(valveX, valveY, valveZ);
  valveBoss.rotation.x = 0.42;
  animGroup.add(valveBoss);
  valveBossGeo.dispose();

  const valveCapGeo = makeLatheProfile([
    [0, 0],
    [L.rValve * 0.72, 0.002 * S],
    [L.rValve * 0.76, 0.026 * S],
    [L.rValve * 0.58, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const valveCap = markNamedPart(makeMesh('inflation_valve_cap', valveCapGeo, matBrass));
  valveCap.position.set(valveX, valveY + 0.012 * S, valveZ + 0.006 * S);
  valveCap.rotation.x = 0.42;
  animGroup.add(valveCap);
  valveCapGeo.dispose();

  const tetherGeo = makeTaperedTube([
    [valveX + 0.028 * S, valveY + 0.008 * S, valveZ + 0.004 * S],
    [valveX + 0.056 * S, valveY + 0.024 * S, valveZ + 0.014 * S],
    [valveX + 0.020 * S, valveY + 0.034 * S, valveZ + 0.016 * S]
  ], 0.0055 * S, { tubularSeg: 10, radialSeg: 6 });
  animGroup.add(makeMesh('valve_tether_strap', tetherGeo, matTrim));
  tetherGeo.dispose();

  // 6. Brass marine pressure gauge with circular dial decal (top-left shoulder)
  const gaugeX = -L.len * 0.23;
  const gaugeY = L.bumperY + L.rBumper * 0.86;
  const gaugeZ = L.bumperZ + L.rBumper * 0.36;
  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rGauge * 0.58, -0.024 * S],
    [L.rGauge * 0.62, 0.004 * S],
    [L.rGauge * 1.04, 0.008 * S],
    [L.rGauge * 1.04, 0.034 * S],
    [L.rGauge * 0.90, 0.040 * S],
    [0, 0.040 * S]
  ], 20);
  const gaugeHousing = markNamedPart(makeMesh('pressure_gauge_housing', gaugeBodyGeo, matBrass));
  gaugeHousing.position.set(gaugeX, gaugeY, gaugeZ);
  gaugeHousing.rotation.x = 0.56;
  animGroup.add(gaugeHousing);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E252E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E252E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + r * 0.44, r * 0.9);
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('pressure_gauge_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeHousing
  });

  // 7. Galvanized steel mounting brackets, anchor bolts, rear gussets & rear coiled line
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.timberH + 0.022 * S, L.timberD + 0.032 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.024 * S, 6);
  const rearZ = L.timberZ - L.timberD * 0.5;
  const baseRearZ = L.baseCenterZ - L.baseD * 0.5 + 0.035 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.len * 0.33);
    const bracket = markNamedPart(makeMesh(`dock_bracket_${tag}`, bracketGeo, matSteel));
    bracket.position.set(bx, L.baseH + L.timberH * 0.5 - 0.004 * S, L.timberZ);
    animGroup.add(bracket);

    const gusset = makeStrutBetween(
      `rear_gusset_${tag}`,
      [bx, L.baseH + L.timberH * 0.72, rearZ],
      [bx, L.baseH * 0.85, baseRearZ],
      [0.018 * S, 0.020 * S],
      matSteel,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(gusset);

    for (const bz of [L.baseCenterZ + L.baseD * 0.42, baseRearZ]) {
      const bolt = makeMesh(`base_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.timberW * 0.44), L.baseH + 0.008 * S, bz);
      animGroup.add(bolt);
    }

    const rearBolt = makeMesh(`rear_lag_bolt_${tag}`, boltGeo, matBrass);
    rearBolt.rotation.x = Math.PI * 0.5;
    rearBolt.position.set(bx, L.baseH + L.timberH * 0.32, rearZ - 0.016 * S);
    animGroup.add(rearBolt);
  }
  bracketGeo.dispose(); boltGeo.dispose();

  // Rear rope hook and coiled dock line (back_34 focal detail)
  const hookGeo = makeTaperedTube([
    [0, L.baseH + L.timberH * 0.66, rearZ + 0.015 * S],
    [0, L.baseH + L.timberH * 0.66, rearZ - 0.055 * S],
    [0, L.baseH + L.timberH * 0.75, rearZ - 0.068 * S]
  ], 0.011 * S, { tubularSeg: 10, radialSeg: 8 });
  animGroup.add(markNamedPart(makeMesh('rear_rope_hook', hookGeo, matSteel)));
  hookGeo.dispose();

  const coilPts = [];
  const coilSamples = 24;
  for (let k = 0; k < coilSamples; k++) {
    const ang = (k / coilSamples) * Math.PI * 4;
    const cy = L.baseH + L.timberH * 0.50 + Math.sin(ang) * 0.095 * S;
    const cx = Math.cos(ang) * 0.072 * S;
    const cz = rearZ - 0.038 * S - (k / coilSamples) * 0.022 * S;
    coilPts.push([cx, cy, cz]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.012 * S, { tubularSeg: 26, radialSeg: 7, closed: false });
  animGroup.add(markNamedPart(makeMesh('rear_coiled_line', coilGeo, matRope)));
  coilGeo.dispose();

  // 8. Conditional structure: Cast-iron mooring cleat & solar marina safety beacon
  const timberTopY = L.baseH + L.timberH - 0.008 * S;
  if (L.hasSolarBeaconAndCleat) {
    const cleatX = -L.len * 0.28;
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.064 * S, 0.006 * S, 1, 2.8));
    const cleatBase = markNamedPart(makeMesh('mooring_cleat_base', cleatBaseGeo, matSteel));
    cleatBase.position.set(cleatX, timberTopY + 0.010 * S, L.timberZ);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.115 * S, 0.048 * S], [0.115 * S, 0.048 * S], [0.095 * S, 0.022 * S], [0.036 * S, 0.020 * S], [0.032 * S, -0.012 * S], [-0.032 * S, -0.012 * S], [-0.036 * S, 0.020 * S], [-0.095 * S, 0.022 * S]],
      0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const cleatHorn = markNamedPart(makeMesh('mooring_cleat_horn', cleatHornGeo, matSteel));
    cleatHorn.position.set(cleatX, timberTopY + 0.024 * S, L.timberZ);
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    const beaconX = L.len * 0.28;
    const beaconPedGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rBeacon * 1.18, -0.010 * S],
      [L.rBeacon * 1.05, 0.032 * S],
      [L.rBeacon * 0.92, 0.042 * S],
      [0, 0.042 * S]
    ], 18);
    const beaconPed = markNamedPart(makeMesh('solar_beacon_base', beaconPedGeo, matTrim));
    beaconPed.position.set(beaconX, timberTopY, L.timberZ);
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.44, 0.004 * S],
      [L.rBeacon * 0.48, 0.054 * S],
      [L.rBeacon * 0.26, 0.068 * S],
      [0, 0.070 * S]
    ], 14);
    const beaconCore = markNamedPart(makeMesh('solar_beacon_core', coreGeo, matGlow, false));
    beaconCore.position.set(beaconX, timberTopY + 0.038 * S, L.timberZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.84, 0.002 * S],
      [L.rBeacon * 0.86, 0.062 * S],
      [L.rBeacon * 0.64, 0.090 * S],
      [0, 0.098 * S]
    ], 18);
    const beaconLens = markNamedPart(makeMesh('solar_beacon_lens', lensGeo, matLens, false));
    beaconLens.position.set(beaconX, timberTopY + 0.036 * S, L.timberZ);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const capTopGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.72, 0.002 * S],
      [L.rBeacon * 0.66, 0.016 * S],
      [0, 0.018 * S]
    ], 16);
    const beaconCap = makeMesh('solar_beacon_cap', capTopGeo, matTrim);
    beaconCap.position.set(beaconX, timberTopY + 0.130 * S, L.timberZ);
    animGroup.add(beaconCap);
    capTopGeo.dispose();

    for (let g = 0; g < 3; g++) {
      const a = (g / 3) * Math.PI * 2 + Math.PI / 6;
      const gx = beaconX + Math.cos(a) * L.rBeacon * 0.96;
      const gz = L.timberZ + Math.sin(a) * L.rBeacon * 0.96;
      makeStrutBetween(
        `beacon_guard_${g + 1}`,
        [gx, timberTopY + 0.030 * S, gz],
        [beaconX + Math.cos(a) * L.rBeacon * 0.62, timberTopY + 0.136 * S, L.timberZ + Math.sin(a) * L.rBeacon * 0.62],
        0.0055 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 9. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, timberTopY, L.timberZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.bumperY, rearZ], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [halfLen + 0.052 * S, L.bumperY, L.bumperZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([basePlate, timberBeam], {
    name: 'col_dock_mount_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bumperBody, {
    name: 'col_inflatable_cushion',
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