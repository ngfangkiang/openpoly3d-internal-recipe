// Asset: underwater_floodlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Pressurized deep-sea tripod floodlight with gimballed yoke, recessed optical cavity, cooling fins, and side battery pack.

export const meta = {
  id: 'underwater_floodlight',
  name: 'Underwater Floodlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'adjustable_gimbal', 'customizable_colorway'],
  sceneTags: ['underwater', 'floodlight', 'lamp', 'diving', 'industrial', 'marine', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front pressure lens center for underwater volumetric light cone or caustic VFX',
    top_stack: 'Top diver grab handle apex for attaching strobes, sonar pings, or status beacons',
    custom_power_port: 'Rear waterproof umbilical bulkhead port on the lower junction box'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_yellow',
      options: ['abyssal_yellow', 'navy_salvage', 'coral_research']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideBatteryPack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 10,
      min: -35,
      max: 45,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Abyssal Yellow Floodlight',
      values: { colorway: 'abyssal_yellow', accentColor: '', mastHeight: 1.25, hasProtectiveCage: true, hasSideBatteryPack: true, tiltAngle: 10, nightMode: false }
    },
    compact_min: {
      label: 'Compact Salvage Tripod',
      values: { colorway: 'navy_salvage', accentColor: '', mastHeight: 0.85, hasProtectiveCage: false, hasSideBatteryPack: false, tiltAngle: 0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Research Array',
      values: { colorway: 'coral_research', accentColor: '', mastHeight: 1.65, hasProtectiveCage: true, hasSideBatteryPack: true, tiltAngle: 20, nightMode: false }
    },
    night_or_state: {
      label: 'Deep-Sea Night Beam',
      values: { colorway: 'navy_salvage', accentColor: '#00E5FF', mastHeight: 1.35, hasProtectiveCage: true, hasSideBatteryPack: false, tiltAngle: -10, nightMode: true }
    },
    alt_silhouette: {
      label: 'Warm Halogen Up-Light',
      values: { colorway: 'coral_research', accentColor: '#FF9E2C', mastHeight: 1.05, hasProtectiveCage: false, hasSideBatteryPack: true, tiltAngle: 30, nightMode: false }
    }
  },
  relatedAssets: [
    'underwater_sonar_beacon',
    'diver_air_compressor',
    'submersible_cable_reel',
    'marine_warning_buoy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_yellow', 'navy_salvage', 'coral_research'], 'abyssal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.85, 1.65, 1.25);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasSideBatteryPack = options.hasSideBatteryPack !== undefined ? Boolean(options.hasSideBatteryPack) : true;
  const tiltAngle = clamp(options.tiltAngle, -35, 45, 10);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasProtectiveCage, hasSideBatteryPack, tiltAngle, nightMode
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
    abyssal_yellow: { body: '#E6A822', trim: '#2E343E', steel: '#A8B5C4', brass: '#D4A24C', beam: '#66F0FF', status: '#3FB950' },
    navy_salvage:   { body: '#355A7A', trim: '#252B33', steel: '#95A2B2', brass: '#C79344', beam: '#00E5FF', status: '#FF9E2C' },
    coral_research: { body: '#D9563F', trim: '#2B313B', steel: '#B8C4D0', brass: '#DEB156', beam: '#FFF1C2', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
  const beamHex = resolveHex(accentColor, pal.beam);
  const tiltRad = THREE.MathUtils.degToRad(tiltAngle);

  const S = 1.0;
  const footH = 0.048 * S;
  const rFoot = 0.085 * S;
  const legSpreadR = 0.40 * S;
  const hubY = 0.24 * S;
  const rHub = 0.105 * S;
  const hubH = 0.11 * S;
  const rMastLower = 0.042 * S;
  const rMastUpper = 0.030 * S;
  const collarY = hubY + (mastHeight - hubY) * 0.44;
  const yokeBaseY = mastHeight - 0.34 * S;
  const headW = 0.34 * S;
  const headH = 0.26 * S;
  const headD = 0.25 * S;
  const yokeInnerHalfW = headW * 0.5 + 0.026 * S;
  const yokeArmW = 0.032 * S;
  const yokeBarH = 0.036 * S;
  const trunnionRelY = Math.hypot(headH * 0.5, headD * 0.5) + 0.065 * S;
  const rTrunnion = 0.022 * S;
  const handleH = 0.072 * S;
  const jboxY = hubY + 0.14 * S;
  const jboxW = 0.12 * S;
  const jboxH = 0.13 * S;
  const jboxD = 0.095 * S;
  const jboxZ = -rMastLower - jboxD * 0.42;
  const rBatt = 0.072 * S;
  const battH = 0.27 * S;
  const battX = rMastLower + rBatt + 0.018 * S;
  const battY = hubY + 0.21 * S;
  const coreLocalZ = headD * 0.5 - 0.052 * S;
  const lensFrontZ = headD * 0.5 + 0.014 * S;

  const L = strictLayout({
    S, footH, rFoot, legSpreadR, hubY, rHub, hubH,
    rMastLower, rMastUpper, collarY, yokeBaseY,
    headW, headH, headD, yokeInnerHalfW, yokeArmW, yokeBarH,
    trunnionRelY, rTrunnion, handleH,
    jboxY, jboxW, jboxH, jboxD, jboxZ,
    rBatt, battH, battX, battY, coreLocalZ, lensFrontZ,
    mastHeight, tiltRad
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matBody = makeMat('mat_flood_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_flood_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_flood_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_flood_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_flood_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide,
    depthWrite: false, transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_flood_core', 'emissive_core', {
    color: beamHex, roughness: 0.12, metalness: 0.10,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_flood_status', 'emissive_core', {
    color: pal.status, roughness: 0.14, metalness: 0.08,
    emissive: pal.status, emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: pal.status, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.status, nightEmissiveIntensity: 1.30
  });

  const matNameplateDecal = makeCanvasDecal('mat_flood_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A822';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6A822';
    ctx2d.fillRect(14, 14, w - 28, 28);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPTH 300M · IP68', w * 0.5, 29, w - 36);
    ctx2d.fillStyle = '#DCE6F2';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('UW-FL 4200LM', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.22 });

  const matGaugeDecal = makeCanvasDecal('mat_flood_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#252B33';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#D93829' : '#252B33';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#252B33';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.55, r * 1.1);
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.65) * r * 0.66, cy + Math.sin(-0.65) * r * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_flood_body) matByName.mat_flood_body.color.set(p.body);
    if (matByName.mat_flood_rubber) matByName.mat_flood_rubber.color.set(p.trim);
    if (matByName.mat_flood_steel) matByName.mat_flood_steel.color.set(p.steel);
    if (matByName.mat_flood_brass) matByName.mat_flood_brass.color.set(p.brass);
    if (matByName.mat_flood_core) {
      matByName.mat_flood_core.color.set(bHex);
      setDayEmissive(matByName.mat_flood_core, bHex, 0.22);
      setNightEmissive(matByName.mat_flood_core, bHex, 1.48);
    }
    if (matByName.mat_flood_status) {
      matByName.mat_flood_status.color.set(p.status);
      setDayEmissive(matByName.mat_flood_status, p.status, 0.24);
      setNightEmissive(matByName.mat_flood_status, p.status, 1.30);
    }
  });

  // 1. Weighted Seabed Tripod Hub & 3 Splayed Legs
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexPts.push([Math.cos(a) * L.rHub, Math.sin(a) * L.rHub]);
  }
  const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.hubH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const hubMesh = markNamedPart(makeMesh('tripod_hub', hubGeo, matBody));
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.62, L.footH],
    [0, L.footH]
  ], 14);
  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.13 * S, 0.014 * S, 2, smooth));
  const ankleCollarGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.028 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
  ], 10);

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const fx = Math.cos(ang) * L.legSpreadR;
    const fz = Math.sin(ang) * L.legSpreadR;

    const footPad = makeMesh(`tripod_foot_${i + 1}`, footPadGeo, matRubber);
    footPad.position.set(fx, 0, fz);
    animGroup.add(footPad);

    const ankleCollar = makeMesh(`tripod_ankle_${i + 1}`, ankleCollarGeo, matBrass);
    ankleCollar.position.set(fx, L.footH * 0.65, fz);
    animGroup.add(ankleCollar);

    const pTop = [Math.cos(ang) * (L.rHub * 0.72), L.hubY + L.hubH * 0.45, Math.sin(ang) * (L.rHub * 0.72)];
    const pBot = [fx, L.footH * 0.85, fz];
    makeStrutBetween(`tripod_leg_${i + 1}`, pTop, pBot, [0.024 * S, 0.021 * S], matSteel, {
      embed: 0.022 * S, radialSeg: 10, parent: animGroup
    });

    const pBraceA = [Math.cos(ang) * (L.legSpreadR * 0.52), L.footH + (L.hubY - L.footH) * 0.46, Math.sin(ang) * (L.legSpreadR * 0.52)];
    const pBraceB = [0, L.hubY - 0.06 * S, 0];
    makeStrutBetween(`tripod_brace_${i + 1}`, pBraceA, pBraceB, 0.014 * S, matSteel, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const ballast = makeMesh(`tripod_ballast_${i + 1}`, ballastGeo, matRubber);
    ballast.position.set(Math.cos(ang) * (L.legSpreadR * 0.66), L.footH * 0.52, Math.sin(ang) * (L.legSpreadR * 0.66));
    ballast.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(ballast);
  }
  footPadGeo.dispose();
  ballastGeo.dispose();
  ankleCollarGeo.dispose();

  // 2. Telescoping Mast, Twist-Lock Collar, Junction Box & Umbilical Cable
  const lowerMastH = L.collarY - (L.hubY - 0.06 * S);
  const lowerMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastLower * 1.18, 0],
    [L.rMastLower * 1.18, 0.04 * S],
    [L.rMastLower, 0.055 * S],
    [L.rMastLower, lowerMastH],
    [0, lowerMastH]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('mast_lower_column', lowerMastGeo, matSteel));
  lowerMast.position.set(0, L.hubY - 0.06 * S, 0);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rMastLower * 1.38, 0],
    [L.rMastLower * 1.48, 0.025 * S],
    [L.rMastLower * 1.48, 0.075 * S],
    [L.rMastUpper * 1.42, 0.098 * S],
    [0, 0.098 * S]
  ], 16);
  const lockCollar = markNamedPart(makeMesh('mast_lock_collar', collarGeo, matBrass));
  lockCollar.position.set(0, L.collarY - 0.02 * S, 0);
  animGroup.add(lockCollar);
  collarGeo.dispose();

  const upperMastH = L.yokeBaseY - L.collarY + 0.03 * S;
  const upperMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastUpper, 0],
    [L.rMastUpper, upperMastH],
    [0, upperMastH]
  ], 14);
  const upperMast = markNamedPart(makeMesh('mast_upper_column', upperMastGeo, matSteel));
  upperMast.position.set(0, L.collarY, 0);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jboxW, L.jboxH, L.jboxD, 0.015 * S, 2, smooth));
  const jbox = markNamedPart(makeMesh('power_junction_box', jboxGeo, matBody));
  jbox.position.set(0, L.jboxY, L.jboxZ);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const statusLed = makeMesh('power_status_led', statusLedGeo, matStatus, false);
  statusLed.position.set(L.jboxW * 0.28, L.jboxY + L.jboxH * 0.24, L.jboxZ - L.jboxD * 0.48);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  const jboxGland = makeMesh('jbox_cable_gland', glandGeo, matBrass);
  jboxGland.position.set(-L.jboxW * 0.22, L.jboxY + L.jboxH * 0.46, L.jboxZ);
  animGroup.add(jboxGland);
  glandGeo.dispose();

  const umbilicalPts = [
    [-L.jboxW * 0.22, L.jboxY + L.jboxH * 0.56, L.jboxZ],
    [-0.068 * S, L.jboxY + 0.14 * S, -0.092 * S],
    [-0.072 * S, L.collarY, -0.072 * S],
    [-0.056 * S, (L.collarY + L.yokeBaseY) * 0.52, -0.062 * S],
    [-0.042 * S, L.yokeBaseY - 0.02 * S, -0.055 * S],
    [0, L.yokeBaseY + 0.015 * S, -0.042 * S]
  ];
  const umbilicalGeo = makeTaperedTube(umbilicalPts, 0.011 * S, 20, 8, { capEnds: true });
  const umbilicalMesh = markNamedPart(makeMesh('umbilical_power_cable', umbilicalGeo, matRubber));
  animGroup.add(umbilicalMesh);
  umbilicalGeo.dispose();

  // 3. Optional Asymmetric Side Battery Canister + Analog Gauge Decal
  if (hasSideBatteryPack) {
    const battGeo = makeLatheProfile([
      [0, 0],
      [L.rBatt * 0.82, 0],
      [L.rBatt, 0.022 * S],
      [L.rBatt, L.battH - 0.024 * S],
      [L.rBatt * 0.90, L.battH],
      [0, L.battH]
    ], 16);
    const battCanister = markNamedPart(makeMesh('side_battery_canister', battGeo, matBody));
    battCanister.position.set(L.battX, L.battY - L.battH * 0.5, 0.01 * S);
    animGroup.add(battCanister);
    battGeo.dispose();

    const battCapGeo = makeLatheProfile([
      [0, 0], [L.rBatt * 0.72, 0], [L.rBatt * 0.72, 0.022 * S], [L.rBatt * 0.64, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const battCap = makeMesh('side_battery_cap', battCapGeo, matBrass);
    battCap.position.set(L.battX, L.battY + L.battH * 0.5 - 0.006 * S, 0.01 * S);
    animGroup.add(battCap);
    battCapGeo.dispose();

    mountSurfaceDecal('battery_pressure_gauge', battCap, matGaugeDecal, [L.rBatt * 1.12, L.rBatt * 1.12], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battX + L.rBatt * 0.75, 0.024 * S, L.rBatt * 2.08, 0.006 * S, 1, 2.8));
    for (const [si, sy] of [[1, -0.068 * S], [2, 0.068 * S]]) {
      const strap = makeMesh(`battery_cinch_strap_${si}`, strapGeo, matSteel);
      strap.position.set(L.battX * 0.54, L.battY + sy, 0.01 * S);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const jumperPts = [
      [L.battX - L.rBatt * 0.4, L.battY - L.battH * 0.36, -L.rBatt * 0.45],
      [L.battX * 0.62, L.battY - L.battH * 0.44, L.jboxZ * 0.75],
      [L.jboxW * 0.42, L.jboxY, L.jboxZ]
    ];
    const jumperGeo = makeTaperedTube(jumperPts, 0.009 * S, 12, 8, { capEnds: true });
    const jumper = makeMesh('battery_jumper_cable', jumperGeo, matRubber);
    animGroup.add(jumper);
    jumperGeo.dispose();
  }

  // 4. Gimballed U-Yoke (yoke_yaw_pivot)
  const yokeYawPivot = markNamedPart(mountPivotAtLocal('yoke_yaw_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const turretCollarGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.056 * S, -0.02 * S],
    [0.062 * S, 0.025 * S],
    [0.054 * S, 0.055 * S],
    [0, 0.055 * S]
  ], 14);
  const turretCollar = makeMesh('yoke_swivel_collar', turretCollarGeo, matBrass);
  yokeYawPivot.add(turretCollar);
  turretCollarGeo.dispose();

  const yokeTotalW = (L.yokeInnerHalfW + L.yokeArmW) * 2;
  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeTotalW, L.yokeBarH, 0.058 * S, 0.010 * S, 2, smooth));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matSteel));
  yokeBar.position.set(0, 0.048 * S, 0);
  yokeYawPivot.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmH = L.trunnionRelY - 0.036 * S + 0.042 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmW, yokeArmH, 0.056 * S, 0.010 * S, 2, smooth));
  const knobWheelGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.014 * S],
    [0.042 * S, 0.018 * S],
    [0.042 * S, 0.040 * S],
    [0.034 * S, 0.046 * S],
    [0, 0.046 * S]
  ], 12);
  const trunnionPinGeo = new THREE.CylinderGeometry(L.rTrunnion, L.rTrunnion, 0.064 * S, 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.yokeInnerHalfW + L.yokeArmW * 0.5);

    const arm = makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matSteel);
    arm.position.set(armX, 0.048 * S + yokeArmH * 0.5 - 0.012 * S, 0);
    yokeYawPivot.add(arm);

    const pin = makeMesh(`yoke_trunnion_${tag}`, trunnionPinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.yokeInnerHalfW - 0.008 * S), L.trunnionRelY, 0);
    yokeYawPivot.add(pin);

    const knob = makeMesh(`yoke_handwheel_${tag}`, knobWheelGeo, matBrass);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeInnerHalfW + L.yokeArmW - 0.004 * S), L.trunnionRelY, 0);
    yokeYawPivot.add(knob);
  }
  yokeArmGeo.dispose();
  knobWheelGeo.dispose();
  trunnionPinGeo.dispose();

  // 5. Tilting Pressurized Floodlight Housing (lamp_head_pivot -> lamp_head_offset)
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', yokeYawPivot, [0, L.trunnionRelY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [-L.tiltRad, 0, 0] });

  const housingGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.036 * S, 0.072 * S, 0.022 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('lamp_pressure_housing', housingGeo, matBody));
  lampHeadOffset.add(housingMesh);
  housingGeo.dispose();

  mountSurfaceDecal('lamp_rating_nameplate', housingMesh, matNameplateDecal, [0.16 * S, 0.070 * S], {
    face: '+x',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  // Rear heat-sink cooling fins for rich back_34 & top_down silhouette
  const finCount = 6;
  const finSpanW = L.headW * 0.72;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.headH * 0.76, 0.046 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < finCount; i++) {
    const fx = -finSpanW * 0.5 + (i / (finCount - 1)) * finSpanW;
    const fin = makeMesh(`lamp_heatsink_fin_${i + 1}`, finGeo, matRubber);
    fin.position.set(fx, 0, -L.headD * 0.5 - 0.016 * S);
    lampHeadOffset.add(fin);
  }
  finGeo.dispose();

  // Rear waterproof cable gland & rubber strain relief
  const rearGlandGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.020 * S], [0.015 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const rearGland = makeMesh('lamp_rear_gland', rearGlandGeo, matBrass);
  rearGland.rotation.x = -Math.PI * 0.5;
  rearGland.position.set(0, -L.headH * 0.28, -L.headD * 0.5 - 0.012 * S);
  lampHeadOffset.add(rearGland);
  rearGlandGeo.dispose();

  // Top diver grab handle
  const handlePts = [
    [-L.headW * 0.30, L.headH * 0.44, -0.01 * S],
    [-L.headW * 0.28, L.headH * 0.5 + L.handleH, -0.01 * S],
    [L.headW * 0.28, L.headH * 0.5 + L.handleH, -0.01 * S],
    [L.headW * 0.30, L.headH * 0.44, -0.01 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 18, 8, { capEnds: true });
  const grabHandle = markNamedPart(makeMesh('lamp_diver_handle', handleGeo, matSteel));
  lampHeadOffset.add(grabHandle);
  handleGeo.dispose();

  // Front bolted bezel frame & 8 chunky hex bolts
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.headW + 0.018 * S, L.headH + 0.018 * S, 0.032 * S, 0.034 * S, 0.026 * S, 0.008 * S, { upAxis: '+z', omitBack: true }
  ));
  const bezelMesh = markNamedPart(makeMesh('lamp_front_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(0, 0, L.headD * 0.5 + 0.004 * S);
  lampHeadOffset.add(bezelMesh);
  bezelGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  const bxOff = L.headW * 0.5 - 0.008 * S;
  const byOff = L.headH * 0.5 - 0.008 * S;
  const boltCoords = [
    [-bxOff, byOff], [0, byOff], [bxOff, byOff],
    [-bxOff, 0], [bxOff, 0],
    [-bxOff, -byOff], [0, -byOff], [bxOff, -byOff]
  ];
  for (let i = 0; i < boltCoords.length; i++) {
    const [bx, by] = boltCoords[i];
    const bolt = makeMesh(`bezel_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, L.headD * 0.5 + 0.018 * S);
    lampHeadOffset.add(bolt);
  }
  boltGeo.dispose();

  // 6. Energy Core (core_pivot: Recessed Reflector + 4-Cell High-Output LED Emitters)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampHeadOffset, [0, 0, L.coreLocalZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW - 0.088 * S, L.headH - 0.088 * S, 0.022 * S, 0.010 * S, 1, 2.8));
  const reflectorPlate = makeMesh('lamp_reflector_plate', reflectorGeo, matSteel);
  corePivot.add(reflectorPlate);
  reflectorGeo.dispose();

  const emitterGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.036 * S, 0.018 * S], [0.022 * S, 0.032 * S], [0, 0.036 * S]
  ], 14);
  const emitterOffsets = [
    [-0.058 * S, 0.040 * S],
    [0.058 * S, 0.040 * S],
    [-0.058 * S, -0.040 * S],
    [0.058 * S, -0.040 * S]
  ];
  for (let i = 0; i < emitterOffsets.length; i++) {
    const [ex, ey] = emitterOffsets[i];
    const emitter = makeMesh(`lamp_emitter_cell_${i + 1}`, emitterGeo, matCore, false);
    emitter.rotation.x = Math.PI * 0.5;
    emitter.position.set(ex, ey, 0.008 * S);
    corePivot.add(emitter);
  }
  emitterGeo.dispose();

  // Tempered pressure glass seated inside the front bezel
  const glassGeo = makeRoundedBox(L.headW - 0.072 * S, L.headH - 0.072 * S, 0.014 * S, 0.008 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('lamp_pressure_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.headD * 0.5 - 0.004 * S);
  lampHeadOffset.add(glassMesh);
  glassGeo.dispose();

  // 7. Optional Heavy-Duty Front Protective Wire Cage
  if (hasProtectiveCage) {
    const cw = L.headW * 0.46;
    const ch = L.headH * 0.45;
    const czFront = L.headD * 0.5 + 0.056 * S;
    const czBase = L.headD * 0.5 + 0.012 * S;

    const ringPts = [
      [-cw, ch, czFront], [cw, ch, czFront],
      [cw, -ch, czFront], [-cw, -ch, czFront]
    ];
    const cageRingGeo = makeTaperedTube(ringPts, 0.0085 * S, 24, 8, { closed: true });
    const cageRing = markNamedPart(makeMesh('lamp_cage_ring', cageRingGeo, matSteel));
    lampHeadOffset.add(cageRing);
    cageRingGeo.dispose();

    const barConfigs = [
      [[-cw, ch * 0.34, czBase], [-cw, ch * 0.34, czFront], [cw, ch * 0.34, czFront], [cw, ch * 0.34, czBase]],
      [[-cw, -ch * 0.34, czBase], [-cw, -ch * 0.34, czFront], [cw, -ch * 0.34, czFront], [cw, -ch * 0.34, czBase]],
      [[-cw * 0.36, -ch, czBase], [-cw * 0.36, -ch, czFront], [-cw * 0.36, ch, czFront], [-cw * 0.36, ch, czBase]],
      [[cw * 0.36, -ch, czBase], [cw * 0.36, -ch, czFront], [cw * 0.36, ch, czFront], [cw * 0.36, ch, czBase]]
    ];
    for (let i = 0; i < barConfigs.length; i++) {
      const barGeo = makeTaperedTube(barConfigs[i], 0.007 * S, 16, 6, { capEnds: true });
      const bar = makeMesh(`lamp_cage_bar_${i + 1}`, barGeo, matSteel);
      lampHeadOffset.add(bar);
      barGeo.dispose();
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', lampHeadOffset, [0, 0, L.lensFrontZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', lampHeadOffset, [0, L.headH * 0.5 + L.handleH + 0.014 * S, -0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('custom_power_port', animGroup, [0, L.jboxY, L.jboxZ - L.jboxD * 0.5], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_floodlight_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampHeadOffset, {
    name: 'col_floodlight_head',
    type: 'box',
    parentNode: lampHeadOffset,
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