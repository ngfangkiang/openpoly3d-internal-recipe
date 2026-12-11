// Asset: used_tire_stack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Sculpted hollow-lathe tire stack on steel-bracketed pallet with tie-down strap, leaning rimmed spare, wheel chock & hazard beacon.

export const meta = {
  id: 'used_tire_stack',
  name: 'Used Tire Stack',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'destructible_cover', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['tire', 'stack', 'garage', 'racing', 'scrapyard', 'industrial', 'debris', 'barrier', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the uppermost tire for stacking tools, cones, or small crates',
    interior_socket: 'Hollow inner bore of the top tire for stashing pickups or hazard props',
    front_entry: 'Front floor clearance point facing the hazard stencil plate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pit_lane_black',
      options: ['pit_lane_black', 'track_barrier_red', 'scrapyard_mud']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tireCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasLeaningSpare: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHazardBeacon: {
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
      label: 'Pit Lane Tire Stack',
      values: { colorway: 'pit_lane_black', accentColor: '', tireCount: 4, hasLeaningSpare: true, hasHazardBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Scrapyard Pair',
      values: { colorway: 'scrapyard_mud', accentColor: '', tireCount: 2, hasLeaningSpare: false, hasHazardBeacon: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Track Barrier Stack',
      values: { colorway: 'track_barrier_red', accentColor: '', tireCount: 6, hasLeaningSpare: true, hasHazardBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pit Beacon Stack',
      values: { colorway: 'pit_lane_black', accentColor: '#FF9E2C', tireCount: 4, hasLeaningSpare: true, hasHazardBeacon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Red-White Chicane Column',
      values: { colorway: 'track_barrier_red', accentColor: '#00E5FF', tireCount: 5, hasLeaningSpare: false, hasHazardBeacon: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'striped_traffic_cone',
    'dented_oil_drum',
    'hydraulic_floor_jack',
    'industrial_tool_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pit_lane_black', 'track_barrier_red', 'scrapyard_mud'], 'pit_lane_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tireCount = clampInt(options.tireCount, 2, 6, 4);
  const hasLeaningSpare = options.hasLeaningSpare !== undefined ? Boolean(options.hasLeaningSpare) : true;
  const hasHazardBeacon = options.hasHazardBeacon !== undefined ? Boolean(options.hasHazardBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tireCount, hasLeaningSpare, hasHazardBeacon, nightMode, scale: scaleVal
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
    pit_lane_black: {
      rubber: '#2B3038',
      altRubber: '#363C47',
      stripe: '#D93B3B',
      wood: '#8F633B',
      steel: '#8A96A4',
      iron: '#39404A',
      strap: '#D48A2A',
      accent: '#FF9E2C'
    },
    track_barrier_red: {
      rubber: '#C93B4B',
      altRubber: '#E6ECF2',
      stripe: '#2E343E',
      wood: '#7B5636',
      steel: '#9AA6B4',
      iron: '#353C46',
      strap: '#2F6FD6',
      accent: '#FFD23F'
    },
    scrapyard_mud: {
      rubber: '#3C3732',
      altRubber: '#504940',
      stripe: '#8A6B4A',
      wood: '#6B5038',
      steel: '#7D5A44',
      iron: '#3E3630',
      strap: '#5A6B4E',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pit_lane_black;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const palletW = 0.84 * S;
  const palletD = 0.84 * S;
  const runnerH = 0.056 * S;
  const slatH = 0.026 * S;
  const palletTopY = runnerH + slatH;
  const rTireOuter = 0.34 * S;
  const rTireInner = 0.195 * S;
  const rTireMid = 0.268 * S;
  const tireThick = 0.225 * S;
  const tireStepY = tireThick - 0.012 * S;
  const stackTopY = palletTopY + tireCount * tireStepY + 0.012 * S;
  const leanAngle = 0.32;
  const leanX = rTireOuter + rTireOuter * Math.sin(leanAngle) + (tireThick * 0.5) * Math.cos(leanAngle) - 0.012 * S;
  const leanZ = 0.14 * S;
  const leanCenterY = rTireOuter * Math.cos(leanAngle) + (tireThick * 0.5) * Math.sin(leanAngle) - 0.005 * S;
  const rRim = rTireInner + 0.010 * S;
  const rBeacon = 0.068 * S;

  const L = strictLayout({
    S, palletW, palletD, runnerH, slatH, palletTopY,
    rTireOuter, rTireInner, rTireMid, tireThick, tireStepY, stackTopY,
    leanAngle, leanX, leanZ, leanCenterY, rRim, rBeacon,
    tireCount, hasLeaningSpare, hasHazardBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matRubberAlt = makeMat('mat_tire_alt', 'secondary_trim', {
    color: pal.altRubber,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matStripe = makeMat('mat_tire_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.62,
    metalness: 0.04
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_wheel_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matStrap = makeMat('mat_ratchet_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pit_lane_black;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_tire_alt) matByName.mat_tire_alt.color.set(p.altRubber);
    if (matByName.mat_tire_stripe) matByName.mat_tire_stripe.color.set(p.stripe);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_wheel_steel) matByName.mat_wheel_steel.color.set(p.steel);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_ratchet_strap) matByName.mat_ratchet_strap.color.set(p.strap);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(aHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(aHex);
      setDayEmissive(matByName.mat_beacon_core, aHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, aHex, 1.45);
    }
  });

  const stackGroup = makeGroup('tire_stack_cluster');
  animGroup.add(stackGroup);

  // 1. Timber Pallet Base with Steel Corner Brackets & Tie-Down Rings
  const runnerGeo = makeRoundedBox(0.088 * S, L.runnerH, L.palletD - 0.02 * S, 0.008 * S, 1, smoothVal);
  for (const [rIdx, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
    const runner = makeMesh(`pallet_runner_${rIdx + 1}`, runnerGeo, matWood);
    runner.position.set(rx, L.runnerH * 0.5, 0);
    stackGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatW = L.palletW;
  const slatD = 0.132 * S;
  const slatGeo = makeRoundedBox(slatW, L.slatH, slatD, 0.006 * S, 1, smoothVal);
  for (let i = 0; i < 5; i++) {
    const zOff = (-0.34 + i * 0.17) * S;
    const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set((rand() - 0.5) * 0.006 * S, L.runnerH + L.slatH * 0.5, zOff);
    slat.rotation.y = (rand() - 0.5) * 0.016;
    stackGroup.add(slat);
  }
  slatGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.palletTopY + 0.008 * S, 0.056 * S, 0.008 * S, 1, 3.0));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const br = makeMesh(`pallet_bracket_${tag}`, bracketGeo, matIron);
      br.position.set(sx * (L.palletW * 0.5 - 0.018 * S), L.palletTopY * 0.5 + 0.004 * S, sz * (L.palletD * 0.5 - 0.018 * S));
      stackGroup.add(br);

      const bolt = makeMesh(`pallet_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.palletW * 0.5 - 0.018 * S), L.palletTopY + 0.009 * S, sz * (L.palletD * 0.5 - 0.018 * S));
      stackGroup.add(bolt);
    }
  }
  bracketGeo.dispose();
  boltGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`pallet_tie_ring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.palletW * 0.5 + 0.010 * S), L.runnerH * 0.62, 0);
    stackGroup.add(ring);
  }
  dRingGeo.dispose();

  // Front Stencil Hazard Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const plaqueMesh = markNamedPart(makeMesh('pallet_hazard_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.palletTopY * 0.54, L.palletD * 0.5 + 0.008 * S);
  stackGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_tire_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#EAB308';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(28, 16, w - 56, h - 32);
    ctx2d.strokeStyle = '#F59E0B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 16, w - 56, h - 32);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIT-04 TIRES', w * 0.5, h * 0.52, w - 72);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('pallet_front_stencil', plaqueMesh, matStencilDecal, [0.28 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: stackGroup
  });

  // 2. Shared Sculpted Hollow-Lathe Tire Geometry + Chunky Tread Lugs
  const halfH = L.tireThick * 0.5;
  const tireProfile = [
    [L.rTireInner, -halfH * 0.84],
    [L.rTireInner + 0.014 * S, -halfH * 0.94],
    [L.rTireMid - 0.015 * S, -halfH],
    [L.rTireOuter - 0.036 * S, -halfH * 0.95],
    [L.rTireOuter - 0.008 * S, -halfH * 0.76],
    [L.rTireOuter, -halfH * 0.52],
    [L.rTireOuter - 0.007 * S, -halfH * 0.24],
    [L.rTireOuter, 0],
    [L.rTireOuter - 0.007 * S, halfH * 0.24],
    [L.rTireOuter, halfH * 0.52],
    [L.rTireOuter - 0.008 * S, halfH * 0.76],
    [L.rTireOuter - 0.036 * S, halfH * 0.95],
    [L.rTireMid - 0.015 * S, halfH],
    [L.rTireInner + 0.014 * S, halfH * 0.94],
    [L.rTireInner, halfH * 0.84],
    [L.rTireInner + 0.026 * S, halfH * 0.50],
    [L.rTireInner + 0.032 * S, 0],
    [L.rTireInner + 0.026 * S, -halfH * 0.50],
    [L.rTireInner, -halfH * 0.84]
  ];
  const tireGeo = makeLatheProfile(tireProfile, lodSeg(24, 16), null, 38);
  const lugGeo = makeRoundedBox(0.026 * S, L.tireThick * 0.64, 0.068 * S, 0.006 * S, 1, 2.4);
  const sidewallRingGeo = new THREE.TorusGeometry(L.rTireMid, 0.008 * S, 6, lodSeg(20, 14));
  const lugCount = 10;

  let topTireCenterX = 0;
  let topTireCenterZ = 0;

  for (let i = 0; i < L.tireCount; i++) {
    const tireNode = makeGroup(`stacked_tire_${i + 1}`);
    const jitterX = i === 0 ? 0 : (rand() - 0.5) * 0.034 * S;
    const jitterZ = i === 0 ? 0 : (rand() - 0.5) * 0.034 * S;
    const yawRot = rand() * Math.PI * 2;
    const cy = L.palletTopY + halfH + i * L.tireStepY - 0.004 * S;
    tireNode.position.set(jitterX, cy, jitterZ);
    tireNode.rotation.y = yawRot;
    stackGroup.add(tireNode);

    if (i === L.tireCount - 1) {
      topTireCenterX = jitterX;
      topTireCenterZ = jitterZ;
    }

    const useAlt = (i % 2 === 1);
    const bodyMat = useAlt ? matRubberAlt : matRubber;
    const tireMesh = markNamedPart(makeMesh(`tire_body_${i + 1}`, tireGeo, bodyMat));
    tireNode.add(tireMesh);

    for (let k = 0; k < lugCount; k++) {
      const ang = (k / lugCount) * Math.PI * 2;
      const lug = makeMesh(`tire_${i + 1}_lug_${k + 1}`, lugGeo, bodyMat);
      lug.position.set(Math.cos(ang) * (L.rTireOuter - 0.004 * S), 0, Math.sin(ang) * (L.rTireOuter - 0.004 * S));
      lug.rotation.set(0.14 * (k % 2 === 0 ? 1 : -1), -ang, 0);
      tireNode.add(lug);
    }

    if (i === L.tireCount - 1 || i === 0) {
      const swRing = makeMesh(`tire_sidewall_ring_${i + 1}`, sidewallRingGeo, matStripe);
      swRing.rotation.x = Math.PI * 0.5;
      swRing.position.y = halfH - 0.003 * S;
      tireNode.add(swRing);
    }
  }

  // 3. Dynamic Ratchet Tie-Down Strap Spanning Pallet Rings Over Stack
  const strapPts = [
    [-L.palletW * 0.5 - 0.004 * S, L.runnerH * 0.65, 0],
    [-L.rTireOuter - 0.048 * S, L.palletTopY + (L.stackTopY - L.palletTopY) * 0.45, 0],
    [-L.rTireOuter - 0.022 * S, L.stackTopY - 0.02 * S, 0],
    [topTireCenterX - L.rTireMid * 0.72, L.stackTopY + 0.012 * S, topTireCenterZ],
    [topTireCenterX, L.stackTopY + 0.016 * S, topTireCenterZ],
    [topTireCenterX + L.rTireMid * 0.72, L.stackTopY + 0.012 * S, topTireCenterZ],
    [L.rTireOuter + 0.022 * S, L.stackTopY - 0.02 * S, 0],
    [L.rTireOuter + 0.048 * S, L.palletTopY + (L.stackTopY - L.palletTopY) * 0.45, 0],
    [L.palletW * 0.5 + 0.004 * S, L.runnerH * 0.65, 0]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.024 * S, 24, 6, {
    profile: 'strap',
    aspect: 0.28,
    normalHint: [0, 0, 1]
  });
  const strapMesh = markNamedPart(makeMesh('stack_ratchet_strap', strapGeo, matStrap));
  stackGroup.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.056 * S, 0.007 * S, 1, 3.0));
  const buckleMesh = markNamedPart(makeMesh('ratchet_buckle', buckleGeo, matSteel));
  buckleMesh.position.set(-L.rTireOuter - 0.046 * S, L.palletTopY + (L.stackTopY - L.palletTopY) * 0.42, 0);
  stackGroup.add(buckleMesh);
  buckleGeo.dispose();

  // Rear Tire Iron / Pry Bar Resting on Back Edge of Pallet (Back-3/4 Detail)
  const pryPts = [
    [-0.28 * S, L.palletTopY + 0.014 * S, -L.palletD * 0.44],
    [0.02 * S, L.palletTopY + 0.016 * S, -L.palletD * 0.41],
    [0.26 * S, L.palletTopY + 0.018 * S, -L.palletD * 0.39],
    [0.34 * S, L.palletTopY + 0.042 * S, -L.palletD * 0.38]
  ];
  const pryGeo = makeTaperedTube(pryPts, [0.012 * S, 0.014 * S, 0.013 * S, 0.009 * S], 12, 8);
  const pryMesh = markNamedPart(makeMesh('rear_tire_iron', pryGeo, matSteel));
  stackGroup.add(pryMesh);
  pryGeo.dispose();

  // 4. Optional Leaning Spare Tire with Sculpted 5-Lug Steel Rim & Wheel Chock
  let spareGroup = null;
  if (L.hasLeaningSpare) {
    spareGroup = makeGroup('leaning_spare_assembly');
    animGroup.add(spareGroup);

    const spareWheel = makeGroup('leaning_spare_tire');
    spareWheel.position.set(L.leanX, L.leanCenterY, L.leanZ);
    spareWheel.rotation.set(0, -0.22, Math.PI * 0.5 + L.leanAngle);
    spareGroup.add(spareWheel);

    const spareBody = markNamedPart(makeMesh('spare_tire_body', tireGeo, matRubber));
    spareWheel.add(spareBody);

    for (let k = 0; k < lugCount; k++) {
      const ang = (k / lugCount) * Math.PI * 2;
      const lug = makeMesh(`spare_lug_${k + 1}`, lugGeo, matRubber);
      lug.position.set(Math.cos(ang) * (L.rTireOuter - 0.004 * S), 0, Math.sin(ang) * (L.rTireOuter - 0.004 * S));
      lug.rotation.set(0.14 * (k % 2 === 0 ? 1 : -1), -ang, 0);
      spareWheel.add(lug);
    }

    const rimProfile = [
      [0, -halfH * 0.52],
      [L.rRim * 0.45, -halfH * 0.52],
      [L.rRim * 0.72, -halfH * 0.36],
      [L.rRim, -halfH * 0.68],
      [L.rRim, halfH * 0.68],
      [L.rRim * 0.86, halfH * 0.64],
      [L.rRim * 0.74, halfH * 0.24],
      [L.rRim * 0.42, halfH * 0.36],
      [0, halfH * 0.36]
    ];
    const rimGeo = makeLatheProfile(rimProfile, lodSeg(20, 14), null, 34);
    const rimMesh = markNamedPart(makeMesh('spare_steel_rim', rimGeo, matSteel));
    spareWheel.add(rimMesh);
    rimGeo.dispose();

    const hubGeo = new THREE.CylinderGeometry(0.044 * S, 0.052 * S, 0.052 * S, 12);
    const hubMesh = makeMesh('spare_rim_hub', hubGeo, matIron);
    hubMesh.position.y = halfH * 0.38;
    spareWheel.add(hubMesh);
    hubGeo.dispose();

    const lugNutGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.022 * S, 6);
    for (let b = 0; b < 5; b++) {
      const ang = (b / 5) * Math.PI * 2;
      const nut = makeMesh(`spare_lug_nut_${b + 1}`, lugNutGeo, matIron);
      nut.position.set(Math.cos(ang) * 0.088 * S, halfH * 0.32, Math.sin(ang) * 0.088 * S);
      spareWheel.add(nut);
    }
    lugNutGeo.dispose();

    // Rubber/Steel Wheel Chock Wedged Behind Leaning Tire Base
    const chockPts = [
      [-0.075 * S, 0],
      [0.075 * S, 0],
      [0.075 * S, 0.095 * S],
      [-0.015 * S, 0.078 * S]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, 0.14 * S, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.008 * S,
      bevelSegments: 1
    }));
    const chockMesh = markNamedPart(makeMesh('spare_wheel_chock', chockGeo, matIron));
    chockMesh.position.set(L.leanX + (L.tireThick * 0.5) * Math.cos(L.leanAngle) + 0.048 * S, 0, L.leanZ + 0.02 * S);
    chockMesh.rotation.y = -0.22;
    spareGroup.add(chockMesh);
    chockGeo.dispose();
  }

  tireGeo.dispose();
  lugGeo.dispose();
  sidewallRingGeo.dispose();

  // 5. Optional Magnetic Industrial Hazard Beacon Mounted Asymmetrically on Top Tire
  if (L.hasHazardBeacon) {
    const bx = topTireCenterX - L.rTireMid * 0.74;
    const bz = topTireCenterZ + L.rTireMid * 0.58;
    const beaconBaseY = L.stackTopY - 0.012 * S;
    const beaconGroup = makeGroup('hazard_beacon_assembly');
    beaconGroup.position.set(bx, beaconBaseY, bz);
    stackGroup.add(beaconGroup);

    const basePuckGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.18, 0],
      [L.rBeacon * 1.12, 0.036 * S],
      [L.rBeacon * 0.92, 0.046 * S],
      [0, 0.046 * S]
    ], 16, null, 35);
    const basePuck = markNamedPart(makeMesh('beacon_base', basePuckGeo, matIron));
    beaconGroup.add(basePuck);
    basePuckGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.44, L.rBeacon * 0.50, 0.076 * S, 12);
    const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    coreMesh.position.y = 0.082 * S;
    beaconGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0.042 * S],
      [L.rBeacon * 0.86, 0.042 * S],
      [L.rBeacon * 0.82, 0.115 * S],
      [L.rBeacon * 0.62, 0.146 * S],
      [L.rBeacon * 0.28, 0.160 * S],
      [0, 0.164 * S]
    ], 16, null, 40);
    const domeMesh = markNamedPart(makeMesh('beacon_lens', domeGeo, matBeaconGlass, false));
    beaconGroup.add(domeMesh);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 0.94, 0.007 * S, 6, 16);
    const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.y = 0.116 * S;
    beaconGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const ang = (c / 3) * Math.PI * 2 + 0.4;
      makeStrutBetween(
        `beacon_cage_post_${c + 1}`,
        [Math.cos(ang) * L.rBeacon * 0.96, 0.032 * S, Math.sin(ang) * L.rBeacon * 0.96],
        [Math.cos(ang) * L.rBeacon * 0.92, 0.122 * S, Math.sin(ang) * L.rBeacon * 0.92],
        0.006 * S,
        matSteel,
        { embed: 0.006 * S, radialSeg: 6, parent: beaconGroup }
      );
    }
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [topTireCenterX, L.stackTopY, topTireCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [topTireCenterX, L.stackTopY - L.tireThick * 0.45, topTireCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.palletD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(stackGroup, {
    name: 'col_tire_stack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (spareGroup) {
    addAutoCollider(spareGroup, {
      name: 'col_leaning_spare',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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