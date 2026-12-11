// Asset: dented_metal_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dented_metal_drum',
  name: 'Dented Metal Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['drum', 'barrel', 'metal', 'dented', 'industrial', 'hazard', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper drum cavity for chemical sludge, scrap loot, or hazard VFX',
    top_stack: 'Top center of hinged steel lid for stacking crates, tools, or warning cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'rust_red', 'toxic_olive', 'steel_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dentSeverity: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.25,
      max: 1.0,
      step: 0.15
    },
    hasHazardContents: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Drum',
      values: { colorway: 'hazard_yellow', accentColor: '', dentSeverity: 0.75, hasHazardContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Blue Utility Drum',
      values: { colorway: 'steel_blue', accentColor: '', dentSeverity: 0.35, hasHazardContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Crushed Rust-Red Hazmat Drum',
      values: { colorway: 'rust_red', accentColor: '', dentSeverity: 1.0, hasHazardContents: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bio-Glow Night Containment Drum',
      values: { colorway: 'toxic_olive', accentColor: '#39FF14', dentSeverity: 0.85, hasHazardContents: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Scrapyard Empty Drum',
      values: { colorway: 'rust_red', accentColor: '#FF9E2C', dentSeverity: 0.55, hasHazardContents: false, openAmount: 0.2, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'cracked_concrete_barrier',
    'wooden_shipping_crate',
    'industrial_hazard_cone',
    'rusted_metal_scrap_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'rust_red', 'toxic_olive', 'steel_blue'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dentSeverity = clamp(options.dentSeverity, 0.25, 1.0, 0.75);
  const hasHazardContents = options.hasHazardContents !== undefined ? Boolean(options.hasHazardContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dentSeverity, hasHazardContents, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow: { body: '#D9A126', rust: '#6B3D24', iron: '#353C46', steel: '#A8B5C2', grip: '#C93B4B', glow: '#39FF14' },
    rust_red:      { body: '#A63A2B', rust: '#5E321F', iron: '#32373F', steel: '#9CA6B0', grip: '#E09F24', glow: '#FF9E2C' },
    toxic_olive:   { body: '#526B3A', rust: '#5A3A22', iron: '#2F363B', steel: '#96A4AE', grip: '#D9A126', glow: '#39FF14' },
    steel_blue:    { body: '#365E8A', rust: '#693E28', iron: '#343B45', steel: '#B2C0CC', grip: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = 0.90 * S;
  const rDrum = 0.292 * S;
  const rInner = 0.258 * S;
  const chimeH = 0.036 * S;
  const hoopBulge = 0.016 * S;
  const lowerTopY = bodyH * 0.68;
  const innerFloorY = bodyH * 0.66;
  const lidH = 0.028 * S;
  const rLid = rDrum + 0.008 * S;
  const rBungMain = 0.036 * S;
  const rBungVent = 0.020 * S;
  const L = strictLayout({
    S, bodyH, rDrum, rInner, chimeH, hoopBulge, lowerTopY, innerFloorY,
    lidH, rLid, rBungMain, rBungVent, dentSeverity, hasHazardContents
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matRust = makeMat('mat_drum_rust', 'stone_mineral', {
    color: pal.rust, roughness: 0.88, metalness: 0.06,
    microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: '#2B3036', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_drum_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_rust) matByName.mat_drum_rust.color.set(p.rust);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
    if (matByName.mat_drum_grip) matByName.mat_drum_grip.color.set(p.grip);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_drum_glow, gHex, 1.30);
    }
  });

  const radialSeg = lodSeg(28, 18);

  // 1. Bottom rolled chime base
  const bottomChimeGeo = makeLatheProfile([
    [0, 0],
    [L.rDrum - 0.018 * S, 0],
    [L.rDrum + 0.006 * S, 0.008 * S],
    [L.rDrum + 0.008 * S, L.chimeH * 0.72],
    [L.rDrum - 0.002 * S, L.chimeH + 0.012 * S],
    [0, L.chimeH + 0.012 * S]
  ], radialSeg, null, 38);
  const bottomChime = markNamedPart(makeMesh('drum_bottom_chime', bottomChimeGeo, matIron));
  animGroup.add(bottomChime);
  bottomChimeGeo.dispose();

  // 2. Asymmetrically dented lower-to-mid drum shell via lofted stations
  const angleDelta = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
  const buildDentedRing = (tVal, rBase) => {
    const pts = [];
    for (let i = 0; i < radialSeg; i++) {
      const a = (i / radialSeg) * Math.PI * 2;
      const d1Ang = angleDelta(a, 0.72);
      const d1Y = (tVal - 0.62) / 0.22;
      const dent1 = Math.exp(-(d1Ang * d1Ang) / 0.24 - d1Y * d1Y) * 0.062 * S * L.dentSeverity;

      const d2Ang = angleDelta(a, -2.35);
      const d2Y = (tVal - 0.36) / 0.20;
      const dent2 = Math.exp(-(d2Ang * d2Ang) / 0.28 - d2Y * d2Y) * 0.044 * S * L.dentSeverity;

      const d3Ang = angleDelta(a, 2.15);
      const d3Y = (tVal - 0.76) / 0.14;
      const dent3 = Math.exp(-(d3Ang * d3Ang) / 0.18 - d3Y * d3Y) * 0.024 * S * L.dentSeverity;

      const endFade = Math.sin(Math.min(1, Math.max(0, tVal)) * Math.PI);
      const rLocal = Math.max(L.rInner * 0.82, rBase - (dent1 + dent2 + dent3) * Math.pow(endFade, 0.45));
      pts.push([Math.cos(a) * rLocal, Math.sin(a) * rLocal]);
    }
    return pts;
  };

  const stationDefs = [
    [0.00, L.rDrum - 0.001 * S],
    [0.14, L.rDrum],
    [0.36, L.rDrum],
    [0.44, L.rDrum + L.hoopBulge],
    [0.50, L.rDrum + L.hoopBulge * 0.95],
    [0.57, L.rDrum],
    [0.72, L.rDrum],
    [0.88, L.rDrum],
    [1.00, L.rDrum - 0.002 * S]
  ];
  const bodyStations = stationDefs.map(([tVal, rVal]) => ({
    t: tVal,
    profile: buildDentedRing(tVal, rVal),
    scaleX: 1,
    scaleY: 1
  }));
  const bodyShellGeo = makeLoftSurface(
    [[0, L.chimeH, 0], [0, L.chimeH + (L.lowerTopY - L.chimeH) * 0.5, 0], [0, L.lowerTopY, 0]],
    bodyStations,
    { tubularSeg: lodSeg(22, 14), radialSeg, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
  );
  const bodyShell = markNamedPart(makeMesh('drum_body_shell', bodyShellGeo, matBody));
  animGroup.add(bodyShell);
  bodyShellGeo.dispose();

  // 3. Upper hollow collar with upper rolling hoop and rolled top lip (watertight annular lathe)
  const yJoin = L.lowerTopY - 0.022 * S;
  const yHoopMid = L.lowerTopY + 0.018 * S;
  const upperCollarGeo = makeLatheProfile([
    [L.rDrum - 0.004 * S, yJoin],
    [L.rDrum + L.hoopBulge, yHoopMid - 0.012 * S],
    [L.rDrum + L.hoopBulge, yHoopMid + 0.012 * S],
    [L.rDrum, yHoopMid + 0.034 * S],
    [L.rDrum, L.bodyH - 0.022 * S],
    [L.rDrum + 0.011 * S, L.bodyH - 0.008 * S],
    [L.rDrum + 0.006 * S, L.bodyH],
    [L.rInner + 0.006 * S, L.bodyH],
    [L.rInner, L.bodyH - 0.014 * S],
    [L.rInner, L.innerFloorY - 0.012 * S],
    [L.rDrum - 0.004 * S, yJoin]
  ], radialSeg, null, 34);
  const upperCollar = markNamedPart(makeMesh('drum_upper_collar', upperCollarGeo, matBody));
  upperCollar.userData.aoOccluder = false;
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  // Dark inner recess floor plate
  const innerFloorGeo = makeLatheProfile([
    [0, L.innerFloorY],
    [L.rInner + 0.006 * S, L.innerFloorY],
    [L.rInner + 0.006 * S, L.innerFloorY + 0.014 * S],
    [0, L.innerFloorY + 0.014 * S]
  ], lodSeg(20, 14), null, 35);
  const innerFloor = makeMesh('drum_inner_floor', innerFloorGeo, matIron);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  // Rubber rim seal gasket
  const gasketPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    gasketPts.push([Math.cos(a) * (L.rInner + 0.016 * S), L.bodyH + 0.003 * S, Math.sin(a) * (L.rInner + 0.016 * S)]);
  }
  const gasketGeo = makeTaperedTube(gasketPts, 0.007 * S, 24, 6, { closed: true, profile: 'round' });
  const gasketMesh = makeMesh('drum_top_gasket', gasketGeo, matRubber);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 4. Secondary details: rear weld seam, impact rust scuffs, clamp ring & front toggle latch
  const weldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH - L.chimeH * 2.2, 0.012 * S, 0.004 * S, 1, 2.8));
  const weldMesh = makeMesh('drum_weld_seam', weldGeo, matIron);
  weldMesh.position.set(0, L.bodyH * 0.5, -(L.rDrum + 0.002 * S));
  animGroup.add(weldMesh);
  weldGeo.dispose();

  const scuffFrontGeo = makeCurvedPatch(0.14 * S, 0.16 * S, 0.008 * S, 2.8 / S, 0.9 / S, { segX: 8, segY: 8, oval: 0.72 });
  const scuffFront = markNamedPart(makeMesh('drum_dent_scuff_front', scuffFrontGeo, matRust));
  const rFrontDent = L.rDrum - 0.056 * S * L.dentSeverity + 0.002 * S;
  scuffFront.position.set(Math.cos(0.72) * rFrontDent, L.chimeH + (L.lowerTopY - L.chimeH) * 0.62, -Math.sin(0.72) * rFrontDent);
  scuffFront.rotation.y = 0.72 + Math.PI * 0.5;
  animGroup.add(scuffFront);
  scuffFrontGeo.dispose();

  const scuffBackGeo = makeCurvedPatch(0.12 * S, 0.13 * S, 0.008 * S, 2.6 / S, 0.8 / S, { segX: 8, segY: 8, oval: 0.76 });
  const scuffBack = makeMesh('drum_dent_scuff_back', scuffBackGeo, matRust);
  const rBackDent = L.rDrum - 0.040 * S * L.dentSeverity + 0.002 * S;
  scuffBack.position.set(Math.cos(-2.35) * rBackDent, L.chimeH + (L.lowerTopY - L.chimeH) * 0.36, -Math.sin(-2.35) * rBackDent);
  scuffBack.rotation.y = -2.35 + Math.PI * 0.5;
  animGroup.add(scuffBack);
  scuffBackGeo.dispose();

  // Heavy iron clamp ring around top rim
  const clampPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    clampPts.push([Math.cos(a) * (L.rDrum + 0.015 * S), L.bodyH - 0.012 * S, Math.sin(a) * (L.rDrum + 0.015 * S)]);
  }
  const clampRingGeo = makeTaperedTube(clampPts, 0.013 * S, 28, 6, { closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0] });
  const clampRing = markNamedPart(makeMesh('drum_clamp_ring', clampRingGeo, matIron));
  animGroup.add(clampRing);
  clampRingGeo.dispose();

  // Front clamp bolt lugs & toggle latch affordance (+Z)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.048 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`drum_clamp_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(sx * 0.028 * S, L.bodyH - 0.014 * S, L.rDrum + 0.028 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const clampBoltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.088 * S, 8);
  const clampBolt = makeMesh('drum_clamp_bolt', clampBoltGeo, matSteel);
  clampBolt.rotation.z = Math.PI * 0.5;
  clampBolt.position.set(0, L.bodyH - 0.014 * S, L.rDrum + 0.040 * S);
  animGroup.add(clampBolt);
  clampBoltGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const latchLever = markNamedPart(makeMesh('drum_latch_lever', latchLeverGeo, matSteel));
  latchLever.position.set(0, L.bodyH - 0.056 * S, L.rDrum + 0.046 * S);
  latchLever.rotation.x = -0.18;
  animGroup.add(latchLever);
  latchLeverGeo.dispose();

  const latchGripGeo = makeRoundedBox(0.026 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const latchGrip = makeMesh('drum_latch_grip', latchGripGeo, matGrip);
  latchGrip.position.set(0, L.bodyH - 0.092 * S, L.rDrum + 0.052 * S);
  latchGrip.rotation.x = -0.18;
  animGroup.add(latchGrip);
  latchGripGeo.dispose();

  // Compact pressure/hazard status beacon on upper front-left rim
  const sensorBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const sensorBox = markNamedPart(makeMesh('drum_sensor_housing', sensorBoxGeo, matIron));
  sensorBox.position.set(0.145 * S, L.bodyH - 0.085 * S, L.rDrum - 0.028 * S);
  sensorBox.rotation.y = 0.48;
  animGroup.add(sensorBox);
  sensorBoxGeo.dispose();

  const sensorLedGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const sensorLed = makeMesh('drum_sensor_led', sensorLedGeo, matGlow, false);
  sensorLed.position.set(0.153 * S, L.bodyH - 0.082 * S, L.rDrum - 0.013 * S);
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  // Rear hinge knuckles bridging rim to lid_pivot
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.046 * S, 0.034 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hb = makeMesh(`drum_hinge_base_${sx > 0 ? 'l' : 'r'}`, hingeBaseGeo, matIron);
    hb.position.set(sx * 0.044 * S, L.bodyH - 0.012 * S, -(L.rDrum + 0.008 * S));
    animGroup.add(hb);
  }
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.125 * S, 8);
  const hingePin = makeMesh('drum_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.bodyH + 0.006 * S, -(L.rDrum + 0.012 * S));
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 5. Optional structure knob: glowing hazard contents + side spigot valve
  if (L.hasHazardContents) {
    const sludgeGeo = makeSmoothBlob(L.rInner * 0.86, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 19
    });
    const sludge = markNamedPart(makeMesh('drum_sludge_mound', sludgeGeo, matGlow, false));
    sludge.position.set(0, L.innerFloorY + 0.032 * S, 0);
    animGroup.add(sludge);
    sludgeGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    for (const [bi, bx, by, bz, bs] of [
      [1, -0.07, 0.062, 0.05, 1.0],
      [2, 0.08, 0.056, -0.04, 0.78],
      [3, 0.01, 0.068, 0.08, 0.65]
    ]) {
      const bub = makeMesh(`drum_sludge_bubble_${bi}`, bubbleGeo, matGlow, false);
      bub.position.set(bx * S, L.innerFloorY + by * S, bz * S);
      bub.scale.setScalar(bs);
      animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // Side drainage tap / valve assembly on -X flank
    const tapBossGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.032 * S, 0.026 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]
    ], 12, null, 35);
    const tapBoss = markNamedPart(makeMesh('drum_side_tap_boss', tapBossGeo, matIron));
    tapBoss.rotation.z = Math.PI * 0.5;
    tapBoss.position.set(-(L.rDrum - 0.010 * S), L.bodyH * 0.22, 0.03 * S);
    animGroup.add(tapBoss);
    tapBossGeo.dispose();

    const tapPipeGeo = makeTaperedTube([
      [-(L.rDrum + 0.008 * S), L.bodyH * 0.22, 0.03 * S],
      [-(L.rDrum + 0.072 * S), L.bodyH * 0.22, 0.03 * S],
      [-(L.rDrum + 0.084 * S), L.bodyH * 0.175, 0.03 * S]
    ], [0.016 * S, 0.015 * S, 0.013 * S], 12, 8, { profile: 'round' });
    const tapPipe = makeMesh('drum_side_tap_pipe', tapPipeGeo, matSteel);
    animGroup.add(tapPipe);
    tapPipeGeo.dispose();

    const wheelGeo = new THREE.TorusGeometry(0.030 * S, 0.007 * S, 8, 14);
    const tapWheel = markNamedPart(makeMesh('drum_side_tap_wheel', wheelGeo, matGrip));
    tapWheel.rotation.x = Math.PI * 0.5;
    tapWheel.position.set(-(L.rDrum + 0.052 * S), L.bodyH * 0.22 + 0.036 * S, 0.03 * S);
    animGroup.add(tapWheel);
    wheelGeo.dispose();

    const wheelStemGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.038 * S, 8);
    const tapStem = makeMesh('drum_side_tap_stem', wheelStemGeo, matSteel);
    tapStem.position.set(-(L.rDrum + 0.052 * S), L.bodyH * 0.22 + 0.018 * S, 0.03 * S);
    animGroup.add(tapStem);
    wheelStemGeo.dispose();

    const dripGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const drip = makeMesh('drum_seep_drip', dripGeo, matGlow, false);
    drip.position.set(-(L.rDrum + 0.084 * S), L.bodyH * 0.162, 0.03 * S);
    drip.scale.set(0.85, 1.35, 0.85);
    animGroup.add(drip);
    dripGeo.dispose();
  }

  // 6. Articulated hinged lid (Zeroed Rest Pose at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bodyH + 0.006 * S, -(L.rDrum + 0.012 * S)], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.004 * S, 0],
    [L.rInner, 0.008 * S],
    [L.rLid, 0.008 * S],
    [L.rLid, L.lidH],
    [L.rLid - 0.016 * S, L.lidH + 0.005 * S],
    [L.rLid - 0.026 * S, L.lidH - 0.004 * S],
    [L.rLid * 0.62, L.lidH - 0.004 * S],
    [L.rLid * 0.56, L.lidH + 0.002 * S],
    [0, L.lidH + 0.002 * S]
  ], radialSeg, null, 34);
  const lidMesh = markNamedPart(makeMesh('drum_lid_plate', lidGeo, matBody));
  lidMesh.position.set(0, -0.006 * S, L.rDrum + 0.012 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.6));
  const hingeStrap = makeMesh('drum_lid_hinge_strap', hingeStrapGeo, matIron);
  hingeStrap.position.set(0, 0.014 * S, 0.018 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  // Main 2-inch bung plug + grip bar & 3/4-inch vent plug on lid top
  const bungMainGeo = makeLatheProfile([
    [0, 0], [L.rBungMain, 0], [L.rBungMain, 0.016 * S], [L.rBungMain * 0.82, 0.022 * S], [0, 0.022 * S]
  ], 10, null, 32);
  const bungMain = markNamedPart(makeMesh('drum_lid_bung_main', bungMainGeo, matSteel));
  bungMain.position.set(0.115 * S, L.lidH - 0.006 * S, L.rDrum + 0.115 * S);
  lidOffset.add(bungMain);
  bungMainGeo.dispose();

  const bungBarGeo = makeRoundedBox(L.rBungMain * 1.35, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const bungBar = makeMesh('drum_lid_bung_bar', bungBarGeo, matIron);
  bungBar.position.set(0.115 * S, L.lidH + 0.016 * S, L.rDrum + 0.115 * S);
  bungBar.rotation.y = 0.45;
  lidOffset.add(bungBar);
  bungBarGeo.dispose();

  const bungVentGeo = makeLatheProfile([
    [0, 0], [L.rBungVent, 0], [L.rBungVent, 0.014 * S], [L.rBungVent * 0.78, 0.018 * S], [0, 0.018 * S]
  ], 8, null, 32);
  const bungVent = makeMesh('drum_lid_bung_vent', bungVentGeo, matIron);
  bungVent.position.set(-0.125 * S, L.lidH - 0.006 * S, L.rDrum - 0.085 * S);
  lidOffset.add(bungVent);
  bungVentGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.065 * S, L.lidH - 0.004 * S, L.rDrum + 0.175 * S],
    [-0.055 * S, L.lidH + 0.030 * S, L.rDrum + 0.175 * S],
    [0.055 * S, L.lidH + 0.030 * S, L.rDrum + 0.175 * S],
    [0.065 * S, L.lidH - 0.004 * S, L.rDrum + 0.175 * S]
  ], 0.0085 * S, 14, 8, { profile: 'round' });
  const lidHandle = makeMesh('drum_lid_handle', lidHandleGeo, matIron);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 7. Surface decals (Front hazard diamond, rear serial plate, circular top lid stencil)
  const matFrontDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(10, 12, w - 20, 34);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = 14; x < w - 24; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 12);
      ctx2d.lineTo(x + 14, 12);
      ctx2d.lineTo(x + 2, 46);
      ctx2d.lineTo(x - 12, 46);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.58);
    ctx2d.rotate(Math.PI * 0.25);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(-54, -54, 108, 108);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(-48, -48, 96, 96);
    ctx2d.restore();

    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, h * 0.58, 60);

    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CAUTION', w * 0.5, h - 22, w - 36);
  }, { width: 256, height: 256, roughness: 0.54, metalness: 0.12 });

  mountSurfaceDecal('drum_front_hazard_decal', bodyShell, matFrontDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_drum_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UN 1A2 / Y1.4', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('208L STEEL', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.18 });

  mountSurfaceDecal('drum_back_spec_decal', bodyShell, matBackDecal, [0.18 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0.06 * S, 0.05 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matLidDecal = makeCanvasDecal('mat_drum_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLASS 4', w * 0.5, h * 0.44, w * 0.64);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEALED', w * 0.5, h * 0.58, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.56, metalness: 0.10, clipCircle: true });

  mountSurfaceDecal('drum_lid_stencil_decal', lidMesh, matLidDecal, [0.24 * S, 0.24 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-0.01 * S, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.rDrum + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_drum_body',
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