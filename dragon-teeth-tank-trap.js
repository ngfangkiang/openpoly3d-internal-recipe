// Asset: dragon_teeth_tank_trap | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Reinforced concrete anti-tank pyramid cluster with steel lifting eyes, rebar, hazard stencil, and optional concertina wire.

export const meta = {
  id: 'dragon_teeth_tank_trap',
  name: 'Dragon Teeth Tank Trap',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vehicle_blocker', 'tactical_cover', 'customizable_colorway'],
  sceneTags: ['military', 'tank_trap', 'dragon_teeth', 'fortification', 'concrete', 'barrier', 'obstacle', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the central concrete tooth for mounting warning beacons, flags, or sensor pods',
    slot_1: 'Front-left plinth deck anchor for sandbags, mines, or tactical props',
    slot_2: 'Front-right plinth deck anchor for ammo crates, flares, or warning cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_concrete',
      options: ['weathered_concrete', 'desert_fortress', 'urban_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    toothCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    toothHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasBarbedWire: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Siegfried 3-Tooth Cluster',
      values: { colorway: 'weathered_concrete', accentColor: '', toothCount: 3, toothHeight: 1.12, hasBarbedWire: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Desert Pyramid',
      values: { colorway: 'desert_fortress', accentColor: '', toothCount: 1, toothHeight: 0.85, hasBarbedWire: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Urban Barricade',
      values: { colorway: 'urban_hazard', accentColor: '', toothCount: 3, toothHeight: 1.45, hasBarbedWire: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Checkpoint Trap',
      values: { colorway: 'urban_hazard', accentColor: '#FF9E2C', toothCount: 2, toothHeight: 1.15, hasBarbedWire: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Bare Monoliths',
      values: { colorway: 'desert_fortress', accentColor: '#00E5FF', toothCount: 2, toothHeight: 1.30, hasBarbedWire: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'czech_hedgehog_barrier',
    'sandbag_bunker_wall',
    'concrete_jersey_barrier',
    'tactical_minefield_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_concrete', 'desert_fortress', 'urban_hazard'], 'weathered_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const toothCount = clampInt(options.toothCount, 1, 3, 3);
  const toothHeight = clamp(options.toothHeight, 0.85, 1.45, 1.12);
  const hasBarbedWire = options.hasBarbedWire !== undefined ? Boolean(options.hasBarbedWire) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, toothCount, toothHeight, hasBarbedWire, nightMode, scale: scaleVal
  });

  const role = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_concrete: { concrete: '#8A9096', concreteDark: '#636970', rubble: '#787E85', steel: '#4D555E', rust: '#6B4837', hazard: '#D9A326', beacon: '#FF9E2C' },
    desert_fortress:    { concrete: '#B8A88A', concreteDark: '#8E7D63', rubble: '#A49376', steel: '#5B564F', rust: '#7C4F35', hazard: '#C87D28', beacon: '#FF7A2F' },
    urban_hazard:       { concrete: '#6F757D', concreteDark: '#4B5159', rubble: '#5F656D', steel: '#3B424B', rust: '#5E4338', hazard: '#E5B82E', beacon: '#FF3B4E' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = (toothCount === 1 ? 1.18 : toothCount === 2 ? 1.72 : 2.08) * S;
  const plinthD = (toothCount === 3 ? 1.48 : 1.16) * S;
  const plinthH = 0.16 * S;
  const collarW = plinthW - 0.10 * S;
  const collarD = plinthD - 0.10 * S;
  const collarH = 0.055 * S;
  const deckY = plinthH + collarH;
  const toothBaseW = (toothCount === 1 ? 0.84 : 0.72) * S;
  const toothBaseD = (toothCount === 1 ? 0.84 : 0.72) * S;
  const toothH = toothHeight * S;
  const smoothness = clamp(role.smoothness, 2.2, 2.6, 2.48);

  const L = strictLayout({
    S, toothCount, hasBarbedWire: hasBarbedWire ? 1 : 0,
    plinthW, plinthD, plinthH, collarW, collarD, collarH, deckY,
    toothBaseW, toothBaseD, toothH, smoothness
  });

  const matConcrete = makeMat('mat_dt_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matConcreteDark = makeMat('mat_dt_concrete_dark', 'stone_mineral', {
    color: pal.concreteDark, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRubble = makeMat('mat_dt_rubble', 'stone_mineral', {
    color: pal.rubble, roughness: 0.91, metalness: 0.01,
    microTexture: true, microKind: 'stone'
  });
  const matSteel = makeMat('mat_dt_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRust = makeMat('mat_dt_rust', 'metal_hardware', {
    color: pal.rust, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.74
  });
  const matHazard = makeMat('mat_dt_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.44, metalness: 0.10
  });
  const matBeacon = makeMat('mat_dt_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.14,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_dt_concrete) matByName.mat_dt_concrete.color.set(p.concrete);
    if (matByName.mat_dt_concrete_dark) matByName.mat_dt_concrete_dark.color.set(p.concreteDark);
    if (matByName.mat_dt_rubble) matByName.mat_dt_rubble.color.set(p.rubble);
    if (matByName.mat_dt_steel) matByName.mat_dt_steel.color.set(p.steel);
    if (matByName.mat_dt_rust) matByName.mat_dt_rust.color.set(p.rust);
    if (matByName.mat_dt_hazard) matByName.mat_dt_hazard.color.set(p.hazard);
    if (matByName.mat_dt_beacon) {
      matByName.mat_dt_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_dt_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_dt_beacon, bHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.024 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.96, taperAnchor: 'bottom' }
  ));
  const plinthMesh = markNamedPart(makeMesh('trap_plinth_base', plinthGeo, matConcreteDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.collarW, L.collarH + 0.015 * S, L.collarD, 0.016 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.97, taperAnchor: 'bottom' }
  ));
  const collarMesh = markNamedPart(makeMesh('trap_plinth_collar', collarGeo, matConcrete));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.0075 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const toothSpecs = L.toothCount === 1
    ? [{ x: 0, z: 0, hScale: 1.0, wScale: 1.0, yaw: 0.04 }]
    : L.toothCount === 2
      ? [
          { x: -L.plinthW * 0.23, z: 0.06 * S, hScale: 1.0, wScale: 0.98, yaw: 0.07 },
          { x: L.plinthW * 0.23, z: -0.06 * S, hScale: 0.92, wScale: 0.94, yaw: -0.06 }
        ]
      : [
          { x: 0, z: -L.plinthD * 0.16, hScale: 1.04, wScale: 1.02, yaw: 0.03 },
          { x: -L.plinthW * 0.27, z: L.plinthD * 0.17, hScale: 0.88, wScale: 0.90, yaw: 0.08 },
          { x: L.plinthW * 0.27, z: L.plinthD * 0.15, hScale: 0.93, wScale: 0.92, yaw: -0.07 }
        ];

  const rLiftRing = 0.042 * S;
  const liftRingGeo = new THREE.TorusGeometry(rLiftRing, 0.012 * S, 8, 14);
  const toothMeshes = [];
  let heroTopPos = [0, L.deckY + L.toothH, 0];

  for (const [idx, spec] of toothSpecs.entries()) {
    const tW = L.toothBaseW * spec.wScale;
    const tD = L.toothBaseD * spec.wScale;
    const tH = L.toothH * spec.hScale;
    const embedY = 0.032 * S;

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      tW, tH + embedY, tD, 0.034 * S,
      { segments: 2, smoothness: L.smoothness, taper: 0.24, taperAnchor: 'bottom' }
    ));
    const tooth = markNamedPart(makeMesh(`dragon_tooth_${idx + 1}`, toothGeo, matConcrete));
    const tiltX = (rand() - 0.5) * 0.035;
    const tiltZ = (rand() - 0.5) * 0.035;
    tooth.position.set(spec.x, L.deckY + (tH - embedY) * 0.5, spec.z);
    tooth.rotation.set(tiltX, spec.yaw, tiltZ);
    animGroup.add(tooth);
    toothMeshes.push(tooth);
    toothGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      tW * 1.04, 0.048 * S, tD * 1.04, 0.012 * S,
      { segments: 1, smoothness: 2.6, taper: 0.92, taperAnchor: 'bottom' }
    ));
    const baseCollar = makeMesh(`tooth_base_collar_${idx + 1}`, baseCollarGeo, matConcreteDark);
    baseCollar.position.set(spec.x, L.deckY + 0.016 * S, spec.z);
    baseCollar.rotation.set(0, spec.yaw, 0);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    const capW = tW * 0.25;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      capW, 0.042 * S, capW, 0.010 * S,
      { segments: 1, smoothness: 2.6, taper: 0.84, taperAnchor: 'bottom' }
    ));
    const cap = makeMesh(`tooth_apex_cap_${idx + 1}`, capGeo, matSteel);
    const apexY = L.deckY + tH;
    cap.position.set(spec.x, apexY - 0.008 * S, spec.z);
    cap.rotation.set(tiltX, spec.yaw, tiltZ);
    animGroup.add(cap);
    capGeo.dispose();

    const eye = makeMesh(`tooth_lift_eye_${idx + 1}`, liftRingGeo, matRust);
    eye.position.set(spec.x, apexY + rLiftRing * 0.55, spec.z);
    eye.rotation.set(0, spec.yaw + (idx === 0 ? 0 : Math.PI * 0.5), 0);
    animGroup.add(eye);

    if (idx === 0) {
      heroTopPos = [spec.x, apexY + rLiftRing * 1.15, spec.z];
    }
  }
  liftRingGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.032 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.plinthW * 0.5 - 0.042 * S);
      const cz = sz * (L.plinthD * 0.5 - 0.042 * S);
      const cleat = makeMesh(`plinth_cleat_${tag}`, cleatGeo, matSteel);
      cleat.position.set(cx, L.plinthH * 0.62, cz);
      animGroup.add(cleat);

      const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matHazard);
      bolt.position.set(cx, L.plinthH * 0.62 + 0.042 * S, cz);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.046 * S, 0.010 * S, 1, 2.8));
  const buttressPts = [
    [-0.045 * S, 0], [0.045 * S, 0],
    [0.045 * S, L.plinthH + L.collarH * 0.85], [-0.045 * S, L.plinthH * 0.36]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.14 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bumperX = sx * (L.plinthW * 0.5 - 0.19 * S);
    const bumper = markNamedPart(makeMesh(`front_ram_guard_${sideTag}`, bumperGeo, matSteel));
    bumper.position.set(bumperX, L.plinthH * 0.52, L.plinthD * 0.5 + 0.014 * S);
    animGroup.add(bumper);

    const buttress = markNamedPart(makeMesh(`rear_buttress_${sideTag}`, buttressGeo, matConcreteDark));
    buttress.position.set(sx * (L.plinthW * 0.34), 0.004 * S, -L.plinthD * 0.5 - 0.042 * S);
    animGroup.add(buttress);
  }
  bumperGeo.dispose();
  buttressGeo.dispose();

  const rebarDefs = [
    [
      [L.plinthW * 0.44, L.plinthH * 0.72, L.plinthD * 0.14],
      [L.plinthW * 0.53, L.plinthH * 0.84, L.plinthD * 0.17],
      [L.plinthW * 0.57, L.plinthH * 1.16, L.plinthD * 0.12]
    ],
    [
      [L.plinthW * 0.43, L.plinthH * 0.52, L.plinthD * 0.22],
      [L.plinthW * 0.54, L.plinthH * 0.58, L.plinthD * 0.25],
      [L.plinthW * 0.60, L.plinthH * 0.76, L.plinthD * 0.29]
    ],
    [
      [-L.plinthW * 0.44, L.plinthH * 0.68, -L.plinthD * 0.18],
      [-L.plinthW * 0.54, L.plinthH * 0.80, -L.plinthD * 0.22],
      [-L.plinthW * 0.58, L.plinthH * 1.05, -L.plinthD * 0.16]
    ]
  ];
  for (const [rIdx, pts] of rebarDefs.entries()) {
    const rGeo = makeTaperedTube(pts, [0.013 * S, 0.012 * S, 0.010 * S], 10, 6);
    const rebar = makeMesh(`exposed_rebar_${rIdx + 1}`, rGeo, matRust);
    animGroup.add(rebar);
    rGeo.dispose();
  }

  const beaconX = -L.plinthW * 0.5 + 0.13 * S;
  const beaconZ = L.plinthD * 0.5 - 0.13 * S;
  const beaconTopY = L.deckY + 0.30 * S;
  const beaconPost = makeStrutBetween(
    'hazard_beacon_post',
    [beaconX, L.deckY - 0.02 * S, beaconZ],
    [beaconX, beaconTopY, beaconZ],
    [0.024 * S, 0.020 * S],
    matSteel,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(beaconPost);

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.088 * S, 0.012 * S, 1, 2.8));
  const housing = makeMesh('hazard_beacon_housing', housingGeo, matHazard);
  housing.position.set(beaconX, beaconTopY + 0.022 * S, beaconZ);
  animGroup.add(housing);
  housingGeo.dispose();

  const lensGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.068 * S, 12);
  const lens = markNamedPart(makeMesh('hazard_beacon_lens', lensGeo, matBeacon, false));
  lens.position.set(beaconX, beaconTopY + 0.082 * S, beaconZ);
  animGroup.add(lens);
  lensGeo.dispose();

  const bCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.082 * S, 0.008 * S, 1, 2.8));
  const bCap = makeMesh('hazard_beacon_cap', bCapGeo, matSteel);
  bCap.position.set(beaconX, beaconTopY + 0.122 * S, beaconZ);
  animGroup.add(bCap);
  bCapGeo.dispose();

  const rubbleSpots = [
    { x: L.plinthW * 0.5 + 0.02 * S, z: -L.plinthD * 0.12, r: 0.085 * S, sy: 0.58, s: 11 },
    { x: -L.plinthW * 0.5 - 0.015 * S, z: L.plinthD * 0.10, r: 0.072 * S, sy: 0.54, s: 23 },
    { x: L.plinthW * 0.16, z: -L.plinthD * 0.5 - 0.02 * S, r: 0.078 * S, sy: 0.55, s: 37 }
  ];
  for (const [cIdx, rb] of rubbleSpots.entries()) {
    const rawBlob = makeSmoothBlob(rb.r, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.25, scaleY: rb.sy, scaleZ: 0.95, seed: rb.s
    });
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(rawBlob));
    const chunk = makeMesh(`concrete_rubble_${cIdx + 1}`, rGeo, matRubble);
    chunk.position.set(rb.x, rb.r * rb.sy * 0.88, rb.z);
    chunk.rotation.set(0, rand() * Math.PI * 2, 0);
    animGroup.add(chunk);
    rGeo.dispose();
  }

  if (hasBarbedWire) {
    const picketTopY = L.deckY + Math.min(0.68 * S, L.toothH * 0.62);
    const picketPositions = [
      [-L.collarW * 0.44, L.collarD * 0.42, -0.08 * S, 0.07 * S],
      [L.collarW * 0.44, L.collarD * 0.42, 0.08 * S, 0.07 * S],
      [L.collarW * 0.44, -L.collarD * 0.42, 0.07 * S, -0.08 * S],
      [-L.collarW * 0.44, -L.collarD * 0.42, -0.07 * S, -0.08 * S]
    ];
    for (const [pIdx, [px, pz, leanX, leanZ]] of picketPositions.entries()) {
      const picket = makeStrutBetween(
        `wire_picket_${pIdx + 1}`,
        [px, L.deckY - 0.03 * S, pz],
        [px + leanX, picketTopY, pz + leanZ],
        [0.018 * S, 0.014 * S],
        matRust,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
      if (pIdx === 0) markNamedPart(picket);
    }

    const rCoil = 0.135 * S;
    const coilY = L.deckY + 0.34 * S;
    const coilRuns = [
      { name: 'concertina_wire_front', zBase: L.collarD * 0.39, turns: 6 },
      { name: 'concertina_wire_rear', zBase: -L.collarD * 0.39, turns: 5 }
    ];
    for (const run of coilRuns) {
      const spanHalf = L.collarW * 0.44;
      const pts = [];
      const steps = run.turns * 8;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const ang = t * run.turns * Math.PI * 2;
        const x = -spanHalf + t * (spanHalf * 2);
        const y = coilY + Math.sin(ang) * rCoil;
        const z = run.zBase + Math.cos(ang) * (rCoil * 0.68);
        pts.push([x, y, z]);
      }
      const wireGeo = makeTaperedTube(pts, 0.0085 * S, steps, 5);
      const wireMesh = markNamedPart(makeMesh(run.name, wireGeo, matSteel));
      animGroup.add(wireMesh);
      wireGeo.dispose();
    }
  }

  const matHazardDecal = makeCanvasDecal('mat_dt_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#25292E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B82E';
    const stripeW = 34;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2227';
    ctx2d.fillRect(68, 28, w - 136, h - 56);
    ctx2d.strokeStyle = '#E5B82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(72, 32, w - 144, h - 64);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANTI-TANK', w * 0.5, h * 0.5 + 2, w - 168);
  }, { width: 512, height: 160, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('front_hazard_stencil', plinthMesh, matHazardDecal, [Math.min(0.56 * S, L.plinthW * 0.42), L.plinthH * 0.72], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_dt_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5EBF0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DT-44 // 4.2T', w * 0.5, h * 0.5 + 2, w - 32);
  }, { width: 256, height: 96, roughness: 0.58, metalness: 0.06 });

  mountSurfaceDecal('rear_id_stencil', plinthMesh, matRearDecal, [Math.min(0.42 * S, L.plinthW * 0.34), L.plinthH * 0.64], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  addSocket('top_stack', animGroup, heroTopPos, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.collarW * 0.36, L.deckY, L.collarD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.collarW * 0.36, L.deckY, L.collarD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_trap_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(toothMeshes, {
    name: 'col_dragon_teeth',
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