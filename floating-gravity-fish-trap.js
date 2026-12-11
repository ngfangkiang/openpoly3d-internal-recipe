// Asset: floating_gravity_fish_trap | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Buoyant stylized sci-fi gravity fish trap with hinged catch hatch, radial stabilizer pods,
// glowing zero-G emitter core, and optional levitating stylized catch inside a clear tank.

export const meta = {
  id: 'floating_gravity_fish_trap',
  name: 'Floating Gravity Fish Trap',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'openable_container', 'fishing_trap', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'scifi', 'gravity', 'trap', 'buoy', 'aquatic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of zero-G containment tank for fish, bait, or glowing pickups',
    top_stack: 'Top crown of hinged catch hatch for stacking small props or beacons',
    slot_1: 'Front mooring tether lug for anchor lines or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maritime_orange',
      options: ['maritime_orange', 'deep_sea_teal', 'brass_bathysphere']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    cageRibCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasCaughtFish: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Maritime Gravity Trap',
      values: { colorway: 'maritime_orange', accentColor: '', trapRadius: 0.44, cageRibCount: 4, hasCaughtFish: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Skimmer',
      values: { colorway: 'deep_sea_teal', accentColor: '', trapRadius: 0.34, cageRibCount: 3, hasCaughtFish: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Bathysphere Catcher',
      values: { colorway: 'brass_bathysphere', accentColor: '', trapRadius: 0.56, cageRibCount: 6, hasCaughtFish: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Sonar Lure Mode',
      values: { colorway: 'deep_sea_teal', accentColor: '#00E5FF', trapRadius: 0.46, cageRibCount: 4, hasCaughtFish: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Five-Pod Collector',
      values: { colorway: 'brass_bathysphere', accentColor: '#FF9E2C', trapRadius: 0.50, cageRibCount: 5, hasCaughtFish: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'magnetic_lure_buoy',
    'cryo_fish_cooler_crate',
    'holographic_sonar_bobber',
    'dockside_tackle_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maritime_orange', 'deep_sea_teal', 'brass_bathysphere'], 'maritime_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapRadius = clamp(options.trapRadius, 0.34, 0.56, 0.44);
  const cageRibCount = clampInt(options.cageRibCount, 3, 6, 4);
  const hasCaughtFish = options.hasCaughtFish !== undefined ? Boolean(options.hasCaughtFish) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trapRadius, cageRibCount, hasCaughtFish, openAmount, nightMode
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
    maritime_orange:   { hull: '#E86A33', trim: '#FFF6E5', rubber: '#333A44', steel: '#B8C4D0', brass: '#D4A24C', core: '#00E5FF', fish: '#FF8A5B', fin: '#FFD166' },
    deep_sea_teal:     { hull: '#2B8A9C', trim: '#D9F0F4', rubber: '#262E38', steel: '#A8B8C8', brass: '#CFA052', core: '#38F2FF', fish: '#FF6B8B', fin: '#FFE066' },
    brass_bathysphere: { hull: '#C68B3A', trim: '#F4E5C2', rubber: '#3B312B', steel: '#6E7A88', brass: '#E2B44F', core: '#FF9E2C', fish: '#4ECDC4', fin: '#FF6B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.maritime_orange;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = trapRadius / 0.44;
  const footH = 0.045 * S;
  const skirtH = 0.19 * S;
  const buoyH = 0.14 * S;
  const tankH = 0.44 * S;
  const topCollarH = 0.08 * S;
  const lidDomeH = 0.14 * S;

  const rSkirtBot = trapRadius * 0.78;
  const rSkirtTop = trapRadius * 0.94;
  const rBuoy = trapRadius * 1.08;
  const rTank = trapRadius * 0.72;
  const rTopCollar = trapRadius * 0.80;
  const rPod = 0.095 * S;
  const podDist = rBuoy + rPod * 0.88;
  const podH = 0.24 * S;

  const skirtBaseY = footH * 0.72;
  const buoyCenterY = skirtBaseY + skirtH + buoyH * 0.42;
  const tankBotY = buoyCenterY + buoyH * 0.36;
  const tankCenterY = tankBotY + tankH * 0.5;
  const topCollarY = tankBotY + tankH;
  const lidHingeY = topCollarY + topCollarH * 0.82;
  const lidHingeZ = -rTopCollar * 0.96;
  const coreY = tankBotY + 0.095 * S;
  const rCore = 0.072 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, trapRadius, cageRibCount, footH, skirtH, buoyH, tankH, topCollarH, lidDomeH,
    rSkirtBot, rSkirtTop, rBuoy, rTank, rTopCollar, rPod, podDist, podH,
    skirtBaseY, buoyCenterY, tankBotY, tankCenterY, topCollarY, lidHingeY, lidHingeZ,
    coreY, rCore, smooth
  });

  const matHull = makeMat('mat_trap_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.05, clearcoat: 0.18, clearcoatRoughness: 0.35
  });
  const matTrim = makeMat('mat_trap_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04
  });
  const matRubber = makeMat('mat_trap_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_trap_glass', 'glass_clear', {
    color: '#AEE8F8', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_gravity_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFish = makeMat('mat_fish_body', 'organic_skin', {
    color: pal.fish, roughness: 0.36, metalness: 0.04
  });
  const matFin = makeMat('mat_fish_fin', 'cloth_accent', {
    color: pal.fin, roughness: 0.50, metalness: 0.02
  });
  const matEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1A202C', roughness: 0.10, metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maritime_orange;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_trap_hull) matByName.mat_trap_hull.color.set(p.hull);
    if (matByName.mat_trap_trim) matByName.mat_trap_trim.color.set(p.trim);
    if (matByName.mat_trap_rubber) matByName.mat_trap_rubber.color.set(p.rubber);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_fish_body) matByName.mat_fish_body.color.set(p.fish);
    if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.fin);
    if (matByName.mat_gravity_core) {
      matByName.mat_gravity_core.color.set(cHex);
      setDayEmissive(matByName.mat_gravity_core, cHex, 0.38);
      setNightEmissive(matByName.mat_gravity_core, cHex, 1.65);
    }
  });

  // 1. Weighted Anchor Skids & Lower Gravity Intake Skirt
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.15 * S, 0.014 * S, 2, L.smooth));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fx = Math.sin(ang) * (L.rSkirtBot * 0.86);
    const fz = Math.cos(ang) * (L.rSkirtBot * 0.86);
    const foot = makeMesh(`trap_skid_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rSkirtBot * 0.82, 0],
    [L.rSkirtBot, 0.03 * S],
    [L.rSkirtTop * 0.94, L.skirtH * 0.62],
    [L.rSkirtTop, L.skirtH],
    [0, L.skirtH]
  ], 24);
  const skirtMesh = markNamedPart(makeMesh('gravity_intake_skirt', skirtGeo, matSteel));
  skirtMesh.position.set(0, L.skirtBaseY, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const intakeGlowRing = makeMesh(
    'intake_gravity_ring',
    new THREE.TorusGeometry(L.rSkirtBot * 0.96, 0.018 * S, 10, 28),
    matCore,
    false
  );
  intakeGlowRing.rotation.x = Math.PI / 2;
  intakeGlowRing.position.set(0, L.skirtBaseY + 0.035 * S, 0);
  animGroup.add(intakeGlowRing);

  // 2. Buoyant Main Floatation Collar & Rubber Bumper
  const buoyGeo = makeLatheProfile([
    [0, -L.buoyH * 0.5],
    [L.rTank * 0.95, -L.buoyH * 0.5],
    [L.rBuoy * 0.94, -L.buoyH * 0.44],
    [L.rBuoy, -L.buoyH * 0.14],
    [L.rBuoy, L.buoyH * 0.14],
    [L.rBuoy * 0.94, L.buoyH * 0.44],
    [L.rTank * 0.98, L.buoyH * 0.5],
    [0, L.buoyH * 0.5]
  ], 28);
  const buoyMesh = markNamedPart(makeMesh('buoyancy_collar', buoyGeo, matHull));
  buoyMesh.position.set(0, L.buoyCenterY, 0);
  animGroup.add(buoyMesh);
  buoyGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(L.rBuoy + 0.012 * S, 0.026 * S, 10, 32);
  const bumperMesh = markNamedPart(makeMesh('buoyancy_bumper', bumperGeo, matRubber));
  bumperMesh.rotation.x = Math.PI / 2;
  bumperMesh.position.set(0, L.buoyCenterY, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const stripeRing = makeMesh(
    'buoyancy_trim_band',
    new THREE.TorusGeometry(L.rBuoy * 0.95, 0.015 * S, 8, 28),
    matTrim
  );
  stripeRing.rotation.x = Math.PI / 2;
  stripeRing.position.set(0, L.buoyCenterY + L.buoyH * 0.36, 0);
  animGroup.add(stripeRing);

  // 3. Tank Base Pedestal, Upper Collar & Containment Glass Chamber
  const tankFloorGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.96, 0],
    [L.rTank * 1.02, 0.03 * S],
    [L.rTank * 0.92, 0.06 * S],
    [0, 0.06 * S]
  ], 24);
  const tankFloor = makeMesh('tank_emitter_deck', tankFloorGeo, matRubber);
  tankFloor.position.set(0, L.tankBotY - 0.015 * S, 0);
  animGroup.add(tankFloor);
  tankFloorGeo.dispose();

  const glassGeo = new THREE.CylinderGeometry(L.rTank, L.rTank, L.tankH, 28, 1, false);
  const glassMesh = markNamedPart(makeMesh('containment_tank_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.tankCenterY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rTopCollar * 0.92, 0],
    [L.rTopCollar, L.topCollarH * 0.25],
    [L.rTopCollar, L.topCollarH * 0.78],
    [L.rTopCollar * 0.90, L.topCollarH],
    [0, L.topCollarH]
  ], 28);
  const topCollar = markNamedPart(makeMesh('upper_hatch_collar', topCollarGeo, matSteel));
  topCollar.position.set(0, L.topCollarY - 0.012 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  // 4. Parametric Containment Ribs & Radial Outrigger Buoyancy Pods (cageRibCount)
  const podGeo = makeLatheProfile([
    [0, -L.podH * 0.5],
    [L.rPod * 0.62, -L.podH * 0.45],
    [L.rPod, -L.podH * 0.22],
    [L.rPod, L.podH * 0.22],
    [L.rPod * 0.62, L.podH * 0.45],
    [0, L.podH * 0.5]
  ], 16);
  const podCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPod * 0.72, 0],
    [L.rPod * 0.58, 0.026 * S],
    [0, 0.032 * S]
  ], 14);
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < L.cageRibCount; i++) {
    const ang = (i * Math.PI * 2) / L.cageRibCount + Math.PI / L.cageRibCount;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);

    const ribPts = [
      [sinA * (L.rTank + 0.018 * S), L.tankBotY - 0.01 * S, cosA * (L.rTank + 0.018 * S)],
      [sinA * (L.rTank + 0.048 * S), L.tankCenterY, cosA * (L.rTank + 0.048 * S)],
      [sinA * (L.rTopCollar - 0.01 * S), L.topCollarY + 0.02 * S, cosA * (L.rTopCollar - 0.01 * S)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.026 * S, 0.022 * S], 10, 8, { profile: 'd_trim' });
    const ribMesh = makeMesh(`cage_rib_${i + 1}`, ribGeo, matSteel);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const rivetTop = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivetTop.position.set(sinA * (L.rTopCollar + 0.004 * S), L.topCollarY + L.topCollarH * 0.48, cosA * (L.rTopCollar + 0.004 * S));
    animGroup.add(rivetTop);

    const podX = sinA * L.podDist;
    const podZ = cosA * L.podDist;
    const pod = makeMesh(`stabilizer_pod_${i + 1}`, podGeo, matHull);
    pod.position.set(podX, L.buoyCenterY - 0.02 * S, podZ);
    animGroup.add(pod);

    const podCap = makeMesh(`stabilizer_cap_${i + 1}`, podCapGeo, matBrass);
    podCap.position.set(podX, L.buoyCenterY - 0.02 * S + L.podH * 0.44, podZ);
    animGroup.add(podCap);

    const podBand = makeMesh(`stabilizer_band_${i + 1}`, new THREE.TorusGeometry(L.rPod + 0.005 * S, 0.012 * S, 8, 16), matTrim);
    podBand.rotation.x = Math.PI / 2;
    podBand.position.set(podX, L.buoyCenterY - 0.02 * S, podZ);
    animGroup.add(podBand);

    makeStrutBetween(
      `pod_strut_upper_${i + 1}`,
      [sinA * (L.rBuoy - 0.04 * S), L.buoyCenterY + 0.02 * S, cosA * (L.rBuoy - 0.04 * S)],
      [podX, L.buoyCenterY + 0.02 * S, podZ],
      0.020 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
    );
    makeStrutBetween(
      `pod_strut_lower_${i + 1}`,
      [sinA * (L.rSkirtTop - 0.03 * S), L.skirtBaseY + L.skirtH * 0.55, cosA * (L.rSkirtTop - 0.03 * S)],
      [podX, L.buoyCenterY - 0.08 * S, podZ],
      0.016 * S, matBrass, { embed: 0.02 * S, parent: animGroup }
    );
  }
  podGeo.dispose();
  podCapGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Telemetry Control Box (+Z) & Rear Gravity Capacitor Pack (-Z)
  const consoleGeo = makeRecessedPanel(0.24 * S, 0.14 * S, 0.09 * S, 0.022 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('front_telemetry_console', consoleGeo, matRubber));
  consoleMesh.position.set(0, L.buoyCenterY + 0.01 * S, L.rBuoy + 0.022 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('G-TRAP 09', w * 0.5, 46, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ZERO-G LOCK', w * 0.5, 84, w - 36);
    for (let b = 0; b < 5; b++) {
      ctx2d.fillStyle = b < 4 ? '#38F2FF' : '#264653';
      ctx2d.fillRect(36 + b * 38, 98, 28, 16);
    }
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.22, metalness: 0.10,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('telemetry_screen_decal', consoleMesh, matConsoleDecal, [0.18 * S, 0.088 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const mooringEye = makeMesh('front_mooring_eye', new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 16), matBrass);
  mooringEye.position.set(0, L.skirtBaseY + L.skirtH * 0.48, L.rSkirtTop + 0.022 * S);
  animGroup.add(mooringEye);

  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.11 * S, 0.018 * S, 2, L.smooth));
  const batteryPack = markNamedPart(makeMesh('rear_capacitor_pack', batteryGeo, matSteel));
  batteryPack.position.set(0, L.buoyCenterY + 0.01 * S, -(L.rBuoy + 0.015 * S));
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const finGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.04 * S, 0.004 * S, 1, 2.6);
  for (let f = -2; f <= 2; f++) {
    const fin = makeMesh(`rear_cooling_fin_${f + 3}`, finGeo, matRubber);
    fin.position.set(f * 0.038 * S, L.buoyCenterY + 0.01 * S, -(L.rBuoy + 0.068 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.08 * S, L.buoyCenterY + 0.06 * S, -(L.rBuoy + 0.01 * S)],
    [0.14 * S, L.buoyCenterY + 0.14 * S, -(L.rTank + 0.06 * S)],
    [0.09 * S, L.tankBotY + 0.06 * S, -(L.rTank + 0.01 * S)]
  ], 0.014 * S, 10, 8);
  animGroup.add(makeMesh('rear_power_conduit', conduitGeo, matBrass));
  conduitGeo.dispose();

  // 6. Central Gravity Emitter Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.85 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('gravity_core_crystal', coreCrystalGeo, matCore, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const gyroRing1 = makeMesh('gravity_gyro_ring_1', new THREE.TorusGeometry(L.rCore * 1.65, 0.011 * S, 8, 22), matBrass);
  gyroRing1.rotation.set(Math.PI * 0.35, 0, 0.25);
  corePivot.add(gyroRing1);

  const gyroRing2 = makeMesh('gravity_gyro_ring_2', new THREE.TorusGeometry(L.rCore * 2.15, 0.009 * S, 8, 24), matCore, false);
  gyroRing2.rotation.set(-Math.PI * 0.28, 0.4, -0.3);
  corePivot.add(gyroRing2);

  // 7. Optional Levitating Stylized Fish Catch Inside Zero-G Tank (hasCaughtFish)
  if (hasCaughtFish) {
    const fishConfigs = [
      { id: 1, pos: [-0.08 * S, L.tankCenterY + 0.05 * S, 0.06 * S], rotY: 0.55, rotZ: 0.14, scale: 1.0 },
      { id: 2, pos: [0.09 * S, L.tankCenterY - 0.02 * S, -0.05 * S], rotY: -2.25, rotZ: -0.18, scale: 0.82 }
    ];
    const tailPts = [[0, 0], [0.045 * S, 0.036 * S], [0.036 * S, 0], [0.045 * S, -0.036 * S]];
    const dorsalPts = [[-0.028 * S, 0], [0.008 * S, 0.032 * S], [0.032 * S, 0]];
    const tailGeo = makeBeveledExtrude(tailPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const dorsalGeo = makeBeveledExtrude(dorsalPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const eyeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    for (const fc of fishConfigs) {
      const fishGrp = makeGroup(`caught_fish_${fc.id}`);
      fishGrp.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
      fishGrp.rotation.set((rand() - 0.5) * 0.12, fc.rotY, fc.rotZ);
      fishGrp.scale.setScalar(fc.scale);

      const bodyGeo = makeSmoothBlob(0.052 * S, {
        wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 1.45, scaleY: 0.88, scaleZ: 0.65, seed: fc.id * 13
      });
      const bodyMesh = makeMesh(`fish_body_${fc.id}`, bodyGeo, matFish);
      bodyMesh.userData.allowFloat = true;
      fishGrp.add(bodyMesh);
      bodyGeo.dispose();

      const tailMesh = makeMesh(`fish_tail_${fc.id}`, tailGeo, matFin);
      tailMesh.position.set(0.062 * S, 0, 0);
      tailMesh.userData.allowFloat = true;
      fishGrp.add(tailMesh);

      const dorsalMesh = makeMesh(`fish_dorsal_${fc.id}`, dorsalGeo, matFin);
      dorsalMesh.position.set(0.004 * S, 0.038 * S, 0);
      dorsalMesh.userData.allowFloat = true;
      fishGrp.add(dorsalMesh);

      for (const ez of [-1, 1]) {
        const eye = makeMesh(`fish_eye_${fc.id}_${ez > 0 ? 'l' : 'r'}`, eyeGeo, matEye, false);
        eye.position.set(-0.044 * S, 0.012 * S, ez * 0.026 * S);
        eye.userData.allowFloat = true;
        fishGrp.add(eye);
      }

      animGroup.add(fishGrp);
    }
    tailGeo.dispose();
    dorsalGeo.dispose();
    eyeGeo.dispose();

    const orbGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const [oi, ox, oy, oz] of [[1, 0.11, 0.12, 0.08], [2, -0.12, -0.05, -0.09], [3, 0.02, 0.15, -0.06]]) {
      const orb = makeMesh(`gravity_bubble_${oi}`, orbGeo, matCore, false);
      orb.position.set(ox * S, L.tankCenterY + oy * S, oz * S);
      orb.userData.allowFloat = true;
      animGroup.add(orb);
    }
    orbGeo.dispose();
  }

  // 8. Hinged Top Catch Hatch (lid_pivot) + Asymmetric Gravity Lure Beacon Mast
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingeKnuckleGeo = makeRoundedBox(0.11 * S, 0.038 * S, 0.042 * S, 0.010 * S, 1, 2.8);
  const hingeKnuckle = makeMesh('hatch_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, 0, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rTopCollar * 0.96, 0],
    [L.rTopCollar * 0.98, 0.032 * S],
    [L.rTopCollar * 0.78, L.lidDomeH * 0.76],
    [L.rTopCollar * 0.44, L.lidDomeH],
    [0, L.lidDomeH]
  ], 28);
  const lidMesh = markNamedPart(makeMesh('catch_hatch_lid', lidGeo, matHull));
  lidMesh.position.set(0, 0, -L.lidHingeZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRim = makeMesh('hatch_rim_band', new THREE.TorusGeometry(L.rTopCollar * 0.96, 0.016 * S, 8, 28), matTrim);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, 0.022 * S, -L.lidHingeZ);
  lidOffset.add(lidRim);

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.034 * S, 0.010 * S, 1, 3.0));
  const claspMesh = markNamedPart(makeMesh('hatch_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, -0.014 * S, -L.lidHingeZ + L.rTopCollar * 0.98);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_hatch_pressure_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333A44';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E86A33';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#333A44';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.6);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.12 });
  mountSurfaceDecal('hatch_top_dial', lidMesh, matDialDecal, [L.rTopCollar * 0.70, L.rTopCollar * 0.70], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Hero Asymmetric Off-Center Lure Beacon Mast (mounted on lidOffset so it swings cleanly)
  const mastBaseX = L.rTopCollar * 0.42;
  const mastBaseZ = -L.lidHingeZ - L.rTopCollar * 0.14;
  const mastTopY = L.lidDomeH + 0.18 * S;

  makeStrutBetween(
    'lure_beacon_mast',
    [mastBaseX, L.lidDomeH * 0.65, mastBaseZ],
    [mastBaseX, mastTopY, mastBaseZ],
    [0.018 * S, 0.013 * S], matSteel, { embed: 0.025 * S, parent: lidOffset }
  );

  const beaconCapGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.036 * S, 0.022 * S],
    [0, 0.028 * S]
  ], 14);
  const beaconBase = makeMesh('lure_beacon_collar', beaconCapGeo, matBrass);
  beaconBase.position.set(mastBaseX, mastTopY - 0.018 * S, mastBaseZ);
  lidOffset.add(beaconBase);
  beaconCapGeo.dispose();

  const beaconBulb = markNamedPart(makeMesh('lure_beacon_orb', new THREE.SphereGeometry(0.042 * S, 14, 12), matCore, false));
  beaconBulb.position.set(mastBaseX, mastTopY + 0.032 * S, mastBaseZ);
  lidOffset.add(beaconBulb);

  const antennaFinGeo = makeBeveledExtrude(
    [[0, 0], [0.065 * S, 0.045 * S], [0.055 * S, 0.075 * S], [0, 0.045 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  );
  const antennaFin = makeMesh('lure_sensor_fin', antennaFinGeo, matTrim);
  antennaFin.position.set(mastBaseX + 0.010 * S, mastTopY - 0.08 * S, mastBaseZ);
  lidOffset.add(antennaFin);
  antennaFinGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.tankCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.skirtBaseY + L.skirtH * 0.48, L.rSkirtTop + 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_gravity_fish_trap',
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