// Asset: urban_security_bollard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Illuminated urban traffic & security bollard with reflective bands, RFID pod, and optional chain rings.

export const meta = {
  id: 'urban_security_bollard',
  name: 'Urban Security Bollard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'traffic_barrier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['bollard', 'traffic', 'street', 'urban', 'security', 'signage', 'lamp', 'barrier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the bollard cap for status beacons or small street props',
    snap_left: 'Left chain-ring lug (+X) for connecting barrier chains or ropes',
    snap_right: 'Right chain-ring lug (-X) for connecting barrier chains or ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_steel',
      options: ['civic_steel', 'hazard_yellow', 'heritage_cast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.70,
      max: 1.20,
      step: 0.05
    },
    bandCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasChainRings: {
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
      label: 'Civic Steel LED Bollard',
      values: { colorway: 'civic_steel', accentColor: '', postHeight: 0.95, bandCount: 2, hasChainRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parking Post',
      values: { colorway: 'hazard_yellow', accentColor: '', postHeight: 0.70, bandCount: 1, hasChainRings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Promenade Bollard',
      values: { colorway: 'heritage_cast', accentColor: '', postHeight: 1.20, bandCount: 3, hasChainRings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Crossing Beacon',
      values: { colorway: 'civic_steel', accentColor: '#FF9E2C', postHeight: 1.00, bandCount: 2, hasChainRings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Modern Guard Post',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', postHeight: 1.05, bandCount: 3, hasChainRings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_crosswalk_signal',
    'modular_barrier_chain',
    'urban_parking_meter',
    'illuminated_wayfinding_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_steel', 'hazard_yellow', 'heritage_cast'], 'civic_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.70, 1.20, 0.95);
  const bandCount = clampInt(options.bandCount, 1, 3, 2);
  const hasChainRings = options.hasChainRings !== undefined ? Boolean(options.hasChainRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, bandCount, hasChainRings, nightMode, scale: scaleVal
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
    civic_steel:   { body: '#495464', base: '#2E343D', hardware: '#B8C4D0', band: '#F4F7FA', led: '#00E5FF', badgeBg: '#232A34', badgeInk: '#00E5FF' },
    hazard_yellow: { body: '#E6A817', base: '#2C3036', hardware: '#525964', band: '#FFF6E5', led: '#FF9E2C', badgeBg: '#26292E', badgeInk: '#F5B82E' },
    heritage_cast: { body: '#36453E', base: '#282E2B', hardware: '#D4A24C', band: '#F2E5C6', led: '#FF9E2C', badgeBg: '#222B27', badgeInk: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = postHeight * S;
  const baseW = 0.34 * S;
  const baseH = 0.044 * S;
  const collarH = 0.095 * S;
  const rColBase = 0.108 * S;
  const rColTop = 0.092 * S;
  const beaconH = 0.095 * S;
  const capH = 0.068 * S;
  const colStartY = baseH + collarH - 0.015 * S;
  const colTopY = Math.max(colStartY + 0.36 * S, totalH - beaconH - capH);
  const colSpanH = colTopY - colStartY;
  const beaconY = colTopY;
  const capY = beaconY + beaconH;
  const rBeacon = rColTop * 0.76;
  const rLens = rColTop * 0.96;
  const rCap = rColTop * 1.12;
  const rBand = rColTop + 0.008 * S;
  const ringY = colStartY + colSpanH * 0.78;
  const plateY = colStartY + colSpanH * 0.34;
  const rfidY = colStartY + colSpanH * 0.60;

  const L = strictLayout({
    S, totalH, baseW, baseH, collarH,
    rColBase, rColTop, beaconH, capH,
    colStartY, colTopY, colSpanH, beaconY, capY,
    rBeacon, rLens, rCap, rBand, ringY, plateY, rfidY
  });

  const matBody = makeMat('mat_bollard_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.24,
    hdrMetalness: 0.48,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_bollard_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.82,
    metalness: 0.06,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_bollard_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_bollard_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.34,
    metalness: 0.10,
    emissive: pal.band,
    emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: pal.band,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.band,
    nightEmissiveIntensity: 0.32
  });
  const matGlass = makeMat('mat_bollard_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matLed = makeMat('mat_bollard_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bollard_body) matByName.mat_bollard_body.color.set(p.body);
    if (matByName.mat_bollard_base) matByName.mat_bollard_base.color.set(p.base);
    if (matByName.mat_bollard_hardware) matByName.mat_bollard_hardware.color.set(p.hardware);
    if (matByName.mat_bollard_band) {
      matByName.mat_bollard_band.color.set(p.band);
      setDayEmissive(matByName.mat_bollard_band, p.band, 0.0);
      setNightEmissive(matByName.mat_bollard_band, p.band, 0.32);
    }
    if (matByName.mat_bollard_led) {
      matByName.mat_bollard_led.color.set(lHex);
      setDayEmissive(matByName.mat_bollard_led, lHex, 0.22);
      setNightEmissive(matByName.mat_bollard_led, lHex, 1.65);
    }
  });

  // 1. Anchored Base Plate & Hex Bolts
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.028 * S, {
    segments: 2,
    smoothness: roleProfile.smoothness,
    taper: 0.92
  }));
  const basePlateMesh = markNamedPart(makeMesh('bollard_anchor_plate', basePlateGeo, matBase));
  basePlateMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(basePlateMesh);
  basePlateGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.008 * S],
    [0.015 * S, 0.008 * S],
    [0.015 * S, 0.024 * S],
    [0.011 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 6));
  const boltOff = L.baseW * 0.34;
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bollard_anchor_bolt_${boltIdx++}`, boltGeo, matHardware);
      bolt.position.set(sx * boltOff, L.baseH - 0.004 * S, sz * boltOff);
      bolt.rotation.y = (rand() - 0.5) * 0.4;
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Flared Cast-Iron Base Collar
  const collarSeg = lodSeg(24, 14);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColBase * 1.38, 0],
    [L.rColBase * 1.34, L.collarH * 0.24],
    [L.rColBase * 1.18, L.collarH * 0.52],
    [L.rColBase * 1.14, L.collarH * 0.80],
    [L.rColBase * 1.04, L.collarH],
    [0, L.collarH]
  ], collarSeg));
  const collarMesh = markNamedPart(makeMesh('bollard_base_collar', collarGeo, matBase));
  collarMesh.position.set(0, L.baseH - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Sculpted Tapered Bollard Column
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColBase, 0],
    [L.rColBase * 1.03, 0.022 * S],
    [L.rColBase * 0.99, 0.045 * S],
    [L.rColTop * 1.02, L.colSpanH * 0.84],
    [L.rColTop * 1.08, L.colSpanH * 0.90],
    [L.rColTop * 1.08, L.colSpanH * 0.96],
    [L.rColTop * 0.98, L.colSpanH],
    [0, L.colSpanH]
  ], collarSeg);
  const colMesh = markNamedPart(makeMesh('bollard_column', colGeo, matBody));
  colMesh.position.set(0, L.colStartY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  // 4. High-Visibility Beveled Reflective Bands (1..3 via bandCount knob)
  const bandH = 0.056 * S;
  const bandGap = 0.032 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColTop * 0.94, 0],
    [L.rBand, 0.008 * S],
    [L.rBand, bandH - 0.008 * S],
    [L.rColTop * 0.94, bandH],
    [0, bandH]
  ], collarSeg));
  const bandTopAnchor = L.colTopY - 0.068 * S;
  for (let i = 0; i < bandCount; i++) {
    const by = bandTopAnchor - bandH - i * (bandH + bandGap);
    const bandMesh = markNamedPart(makeMesh(`bollard_band_${i + 1}`, bandGeo, matBand));
    bandMesh.position.set(0, by, 0);
    animGroup.add(bandMesh);
  }
  bandGeo.dispose();

  // 5. Front Armored Emblem Plate & Decal (+Z)
  const plateW = 0.118 * S;
  const plateH = 0.145 * S;
  const plateD = 0.028 * S;
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(plateW, plateH, plateD, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }));
  const frontPlateMesh = markNamedPart(makeMesh('bollard_front_plate', frontPlateGeo, matBase));
  frontPlateMesh.position.set(0, L.plateY, L.rColBase * 0.94);
  animGroup.add(frontPlateMesh);
  frontPlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bollard_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.badgeInk;
    for (let k = 0; k < 4; k++) {
      const sx = 24 + k * 56;
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 26);
      ctx2d.lineTo(sx + 32, 26);
      ctx2d.lineTo(sx + 16, 68);
      ctx2d.lineTo(sx - 16, 68);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE', w * 0.5, h * 0.56, w - 48);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SEC-01', w * 0.5, h * 0.80, w - 48);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.15, transparent: false });
  mountSurfaceDecal('bollard_front_badge', frontPlateMesh, matBadgeDecal, [plateW * 0.76, plateH * 0.76], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rear Service Hatch & Keyway (-Z back_34 detail)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.125 * S, 0.022 * S, 0.008 * S, { segments: 2, smoothness: 2.6 }));
  const hatchMesh = markNamedPart(makeMesh('bollard_rear_hatch', hatchGeo, matBase));
  hatchMesh.position.set(0, L.plateY - 0.015 * S, -(L.rColBase * 0.94));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const keyBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.010 * S],
    [0.013 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 10));
  const keyBoss = makeMesh('bollard_rear_keyboss', keyBossGeo, matHardware);
  keyBoss.rotation.x = -Math.PI * 0.5;
  keyBoss.position.set(0, L.plateY + 0.018 * S, -(L.rColBase * 0.94 + 0.009 * S));
  animGroup.add(keyBoss);
  keyBossGeo.dispose();

  const smallRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const [ri, rx] of [[1, -0.026 * S], [2, 0.026 * S]]) {
    const rb = makeMesh(`bollard_rear_bolt_${ri}`, smallRivetGeo, matHardware);
    rb.position.set(rx, L.plateY - 0.055 * S, -(L.rColBase * 0.94 + 0.010 * S));
    animGroup.add(rb);
  }

  // 7. Side RFID / Key-Switch Sensor Pod (+X asymmetric detail)
  const rfidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.056 * S, 0.009 * S, { segments: 2, smoothness: 2.5 }));
  const rfidPod = markNamedPart(makeMesh('bollard_rfid_pod', rfidGeo, matBase));
  rfidPod.position.set(L.rColTop * 0.98, L.rfidY, 0.018 * S);
  animGroup.add(rfidPod);
  rfidGeo.dispose();

  const statusDotGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const statusLed = makeMesh('bollard_status_led', statusDotGeo, matLed, false);
  statusLed.position.set(L.rColTop * 0.98 + 0.018 * S, L.rfidY + 0.018 * S, 0.018 * S);
  animGroup.add(statusLed);
  statusDotGeo.dispose();

  // 8. Optional Side Chain Mounting Lugs & Forged Iron Rings (hasChainRings structure knob)
  if (hasChainRings) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.042 * S, 0.009 * S, { segments: 2, smoothness: 2.5 }));
    const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 8, 16);
    let lugRivetIdx = 1;
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const lug = markNamedPart(makeMesh(`bollard_lug_${side}`, lugGeo, matHardware));
      lug.position.set(sx * (L.rColTop * 0.96 + 0.010 * S), L.ringY, 0);
      animGroup.add(lug);

      const chainRing = markNamedPart(makeMesh(`bollard_chain_ring_${side}`, ringGeo, matHardware));
      chainRing.position.set(sx * (L.rColTop * 0.96 + 0.040 * S), L.ringY - 0.022 * S, 0);
      chainRing.rotation.y = Math.PI * 0.5;
      chainRing.rotation.z = sx * (0.14 + (rand() - 0.5) * 0.06);
      animGroup.add(chainRing);

      for (const sz of [-0.012 * S, 0.012 * S]) {
        const lr = makeMesh(`bollard_lug_rivet_${lugRivetIdx++}`, smallRivetGeo, matBase);
        lr.position.set(sx * (L.rColTop * 0.96 + 0.028 * S), L.ringY + 0.016 * S, sz);
        animGroup.add(lr);
      }
    }
    lugGeo.dispose();
    ringGeo.dispose();
  }
  smallRivetGeo.dispose();

  // 9. Top 360° Illuminated LED Beacon Module, Protective Ribs & Crowned Solar Cap
  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.beaconY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const ledCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon, 0],
    [L.rBeacon * 1.04, L.beaconH * 0.20],
    [L.rBeacon * 1.04, L.beaconH * 0.80],
    [L.rBeacon, L.beaconH],
    [0, L.beaconH]
  ], lodSeg(20, 12));
  const ledCoreMesh = markNamedPart(makeMesh('bollard_led_core', ledCoreGeo, matLed, false));
  beaconPivot.add(ledCoreMesh);
  ledCoreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rLens, 0.002 * S],
    [L.rLens, L.beaconH - 0.002 * S],
    [0, L.beaconH - 0.002 * S]
  ], collarSeg);
  const lensMesh = markNamedPart(makeMesh('bollard_beacon_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.beaconY, 0);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.beaconH + 0.024 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  for (let r = 0; r < 4; r++) {
    const ang = (Math.PI * 0.25) + r * (Math.PI * 0.5);
    const rib = makeMesh(`bollard_guard_rib_${r + 1}`, ribGeo, matHardware);
    rib.position.set(Math.sin(ang) * (L.rLens + 0.004 * S), L.beaconY + L.beaconH * 0.5, Math.cos(ang) * (L.rLens + 0.004 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rCap, -0.008 * S],
    [L.rCap * 1.02, L.capH * 0.24],
    [L.rCap * 0.94, L.capH * 0.56],
    [L.rCap * 0.72, L.capH * 0.92],
    [L.rCap * 0.62, L.capH],
    [0, L.capH]
  ], collarSeg));
  const capMesh = markNamedPart(makeMesh('bollard_top_cap', capGeo, matBody));
  capMesh.position.set(0, L.capY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Top-down Solar Photovoltaic Disc Decal (+Y face)
  const matSolarDecal = makeCanvasDecal('mat_bollard_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2838';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6FA3D6';
    ctx2d.lineWidth = 4;
    for (let g = 32; g < w; g += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(g, 0);
      ctx2d.lineTo(g, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(0, g);
      ctx2d.lineTo(w, g);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.35, clipCircle: true });
  const solarDiam = L.rCap * 1.12;
  mountSurfaceDecal('bollard_solar_decal', capMesh, matSolarDecal, [solarDiam, solarDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.capY + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.rColTop + 0.055 * S, L.ringY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('snap_right', animGroup, [-(L.rColTop + 0.055 * S), L.ringY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(basePlateMesh, {
    name: 'col_bollard_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([collarMesh, colMesh, capMesh], {
    name: 'col_bollard_post',
    type: 'capsule',
    axis: 'y',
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