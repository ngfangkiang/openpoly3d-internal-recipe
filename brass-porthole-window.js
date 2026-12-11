// Asset: brass_porthole_window | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime hinged brass porthole window with storm grille, dog-bolt clamps, and night watch lamp.
// Rig: hinge_mechanism (door_l_pivot) | Alignment: wall-back (+Z forward)

export const meta = {
  id: 'brass_porthole_window',
  name: 'Brass Porthole Window',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'openable_hatch', 'light_indicator', 'customizable_colorway'],
  sceneTags: ['nautical', 'maritime', 'porthole', 'window', 'brass', 'ship', 'cabin', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed bulkhead tunnel for hanging charms or status VFX',
    top_stack: 'Upper rim perch above the brass housing for small nautical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'weathered_bronze', 'naval_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portholeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.45,
      max: 0.85,
      step: 0.05
    },
    boltCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasProtectiveGrille: {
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
      label: "Captain's Brass Porthole",
      values: { colorway: 'aged_brass', accentColor: '', portholeDiameter: 0.62, boltCount: 8, hasProtectiveGrille: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cabin Scuttle',
      values: { colorway: 'weathered_bronze', accentColor: '', portholeDiameter: 0.45, boltCount: 6, hasProtectiveGrille: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Admiral Porthole',
      values: { colorway: 'aged_brass', accentColor: '', portholeDiameter: 0.85, boltCount: 12, hasProtectiveGrille: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Watch Porthole',
      values: { colorway: 'naval_iron', accentColor: '#FF9E2C', portholeDiameter: 0.65, boltCount: 10, hasProtectiveGrille: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Clear-View Porthole',
      values: { colorway: 'weathered_bronze', accentColor: '#00E5FF', portholeDiameter: 0.72, boltCount: 8, hasProtectiveGrille: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'ships_brass_lantern',
    'wooden_ship_wheel',
    'coiled_mooring_rope',
    'nautical_wall_barometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'weathered_bronze', 'naval_iron'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portholeDiameter = clamp(options.portholeDiameter, 0.45, 0.85, 0.62);
  const boltCount = clampInt(options.boltCount, 6, 12, 8);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, portholeDiameter, boltCount, hasProtectiveGrille, openAmount, nightMode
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
    aged_brass:       { brass: '#D4A24C', darkMetal: '#423930', wood: '#7E502C', rubber: '#262B31', glass: '#8FD3F4', lamp: '#FF9E2C' },
    weathered_bronze: { brass: '#9E7548', darkMetal: '#383A3E', wood: '#664126', rubber: '#23282D', glass: '#7BC4D9', lamp: '#FFB347' },
    naval_iron:       { brass: '#6D7A8A', darkMetal: '#2E3540', wood: '#573F2D', rubber: '#1F242A', glass: '#80C8E8', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = portholeDiameter / 0.62;
  const rOuter = portholeDiameter * 0.5;
  const rTunnelOuter = rOuter * 0.80;
  const rInner = rOuter * 0.66;
  const rBoltRing = rOuter * 0.90;
  const rBezelOuter = rOuter * 0.83;
  const rBezelInner = rOuter * 0.63;
  const rGlass = rBezelInner + 0.014 * S;
  const rGasket = rOuter * 0.725;
  const rGasketTube = 0.011 * S;
  const rearCollarDepth = 0.026 * S;
  const flangeDepth = 0.044 * S;
  const tunnelDepth = 0.112 * S;
  const bezelDepth = 0.046 * S;
  const bezelStartZ = tunnelDepth + 0.008 * S;
  const bezelFrontZ = bezelStartZ + bezelDepth;
  const hingeX = rOuter * 0.93;
  const hingeZ = tunnelDepth + 0.018 * S;
  const hingeSpan = rOuter * 0.24;
  const rPin = 0.014 * S;
  const rLamp = 0.024 * S;

  const L = strictLayout({
    S, rOuter, rTunnelOuter, rInner, rBoltRing, rBezelOuter, rBezelInner, rGlass,
    rGasket, rGasketTube, rearCollarDepth, flangeDepth, tunnelDepth, bezelDepth,
    bezelStartZ, bezelFrontZ, hingeX, hingeZ, hingeSpan, rPin, rLamp, boltCount
  });

  const matBrass = makeMat('mat_porthole_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_porthole_dark_metal', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_porthole_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matRubber = makeMat('mat_porthole_gasket', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_porthole_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_porthole_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVistaDecal = makeCanvasDecal('mat_porthole_vista_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const skyGrad = ctx2d.createLinearGradient(0, 0, 0, h * 0.56);
    skyGrad.addColorStop(0, '#1C3F63');
    skyGrad.addColorStop(0.65, '#4A8BB5');
    skyGrad.addColorStop(1, '#F2C078');
    ctx2d.fillStyle = skyGrad;
    ctx2d.fillRect(0, 0, w, h * 0.56);

    const seaGrad = ctx2d.createLinearGradient(0, h * 0.56, 0, h);
    seaGrad.addColorStop(0, '#1D5E7E');
    seaGrad.addColorStop(0.5, '#123D59');
    seaGrad.addColorStop(1, '#091E30');
    ctx2d.fillStyle = seaGrad;
    ctx2d.fillRect(0, h * 0.56, w, h * 0.44);

    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.beginPath();
    ctx2d.arc(cx + w * 0.12, h * 0.42, w * 0.085, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(255, 232, 178, 0.55)';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const wy = h * (0.60 + i * 0.055);
      const ww = w * (0.28 - i * 0.032);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + w * 0.12 - ww * 0.5, wy);
      ctx2d.lineTo(cx + w * 0.12 + ww * 0.5, wy);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.55)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.06,
    emissive: '#386890',
    emissiveIntensity: nightMode ? 0.32 : 0.05,
    dayEmissive: '#386890',
    dayEmissiveIntensity: 0.05,
    nightEmissive: '#386890',
    nightEmissiveIntensity: 0.32
  });

  const matPlaqueDecal = makeCanvasDecal('mat_porthole_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1884', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_porthole_brass) matByName.mat_porthole_brass.color.set(p.brass);
    if (matByName.mat_porthole_dark_metal) matByName.mat_porthole_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_porthole_wood) matByName.mat_porthole_wood.color.set(p.wood);
    if (matByName.mat_porthole_gasket) matByName.mat_porthole_gasket.color.set(p.rubber);
    if (matByName.mat_porthole_glass) matByName.mat_porthole_glass.color.set(p.glass);
    if (matByName.mat_porthole_lamp) {
      matByName.mat_porthole_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_porthole_lamp, lHex, 0.18);
      setNightEmissive(matByName.mat_porthole_lamp, lHex, 1.45);
    }
    if (matByName.mat_porthole_vista_decal) {
      setDayEmissive(matByName.mat_porthole_vista_decal, '#386890', 0.05);
      setNightEmissive(matByName.mat_porthole_vista_decal, '#386890', 0.32);
    }
  });

  const ringSeg = lodSeg(32, 18);

  // 1. Rear wall-back wood bulkhead backing ring (z: 0 -> rearCollarDepth)
  const woodRingGeo = makeLatheProfile([
    [L.rInner * 0.96, 0],
    [L.rOuter * 1.04, 0],
    [L.rOuter * 1.04, L.rearCollarDepth * 0.72],
    [L.rOuter * 1.01, L.rearCollarDepth],
    [L.rInner * 0.96, L.rearCollarDepth],
    [L.rInner * 0.96, 0]
  ], ringSeg);
  const woodRing = markNamedPart(makeMesh('porthole_wood_ring', woodRingGeo, matWood));
  woodRing.rotation.x = Math.PI * 0.5;
  animGroup.add(woodRing);
  woodRingGeo.dispose();

  // 2. Rear cast-iron clamping collar visible from back_34
  const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner * 0.92, 0.002 * S],
    [L.rTunnelOuter * 0.96, 0.002 * S],
    [L.rTunnelOuter * 0.96, L.rearCollarDepth * 0.55],
    [L.rInner * 0.92, L.rearCollarDepth * 0.55],
    [L.rInner * 0.92, 0.002 * S]
  ], ringSeg));
  const rearCollar = markNamedPart(makeMesh('porthole_rear_collar', rearCollarGeo, matDarkMetal));
  rearCollar.rotation.x = Math.PI * 0.5;
  animGroup.add(rearCollar);
  rearCollarGeo.dispose();

  // 3. Recessed interior bulkhead backdrop disc + circular maritime vista decal
  const backDiscGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rInner * 1.03, 0.006 * S],
    [L.rInner * 1.03, L.rearCollarDepth + 0.012 * S],
    [0, L.rearCollarDepth + 0.012 * S]
  ], ringSeg);
  const backDisc = markNamedPart(makeMesh('porthole_back_plate', backDiscGeo, matDarkMetal));
  backDisc.rotation.x = Math.PI * 0.5;
  animGroup.add(backDisc);
  backDiscGeo.dispose();

  mountSurfaceDecal('porthole_vista_decal', backDisc, matVistaDecal, [L.rInner * 1.76, L.rInner * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Primary cast-brass outer flange & recessed bulkhead tunnel (watertight hollow ring)
  const outerFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner, L.rearCollarDepth * 0.70],
    [L.rOuter, L.rearCollarDepth * 0.70],
    [L.rOuter, L.rearCollarDepth + L.flangeDepth * 0.80],
    [L.rOuter - 0.012 * S, L.rearCollarDepth + L.flangeDepth],
    [L.rTunnelOuter, L.rearCollarDepth + L.flangeDepth],
    [L.rTunnelOuter, L.tunnelDepth - 0.008 * S],
    [L.rTunnelOuter - 0.010 * S, L.tunnelDepth],
    [L.rInner + 0.010 * S, L.tunnelDepth],
    [L.rInner, L.tunnelDepth - 0.008 * S],
    [L.rInner, L.rearCollarDepth * 0.70]
  ], ringSeg));
  const outerFlange = markNamedPart(makeMesh('porthole_outer_flange', outerFlangeGeo, matBrass));
  outerFlange.rotation.x = Math.PI * 0.5;
  animGroup.add(outerFlange);
  outerFlangeGeo.dispose();

  // 5. Matte rubber compression weather gasket seated on tunnel front lip
  const gasketGeo = new THREE.TorusGeometry(L.rGasket, L.rGasketTube, lodSeg(10, 6), ringSeg);
  const gasketMesh = markNamedPart(makeMesh('porthole_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0, L.tunnelDepth);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 6. Chunky brass mounting bolts around outer flange (driven by boltCount structure knob)
  const boltHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.019 * S, 0.011 * S],
    [0.015 * S, 0.016 * S],
    [0, 0.018 * S]
  ], 6));
  const boltWasherGeo = new THREE.CylinderGeometry(0.024 * S, 0.025 * S, 0.006 * S, 10);
  for (let i = 0; i < L.boltCount; i++) {
    const ang = (i / L.boltCount) * Math.PI * 2 + Math.PI / L.boltCount;
    const bx = Math.cos(ang) * L.rBoltRing;
    const by = Math.sin(ang) * L.rBoltRing;
    const bz = L.rearCollarDepth + L.flangeDepth - 0.003 * S;

    const washer = makeMesh(`porthole_bolt_washer_${i + 1}`, boltWasherGeo, matDarkMetal);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(bx, by, bz + 0.002 * S);
    animGroup.add(washer);

    const bolt = makeMesh(`porthole_bolt_${i + 1}`, boltHeadGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, bz + 0.005 * S);
    animGroup.add(bolt);
  }
  boltHeadGeo.dispose();
  boltWasherGeo.dispose();

  // 7. Static rear bulkhead mounting lugs on back_34
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  for (const [idx, angDeg] of [[1, 45], [2, 135], [3, 225], [4, 315]]) {
    const rad = (angDeg * Math.PI) / 180;
    const br = makeMesh(`porthole_rear_lug_${idx}`, rearBracketGeo, matDarkMetal);
    br.position.set(Math.cos(rad) * (L.rOuter * 0.96), Math.sin(rad) * (L.rOuter * 0.96), 0.013 * S);
    br.rotation.z = rad;
    animGroup.add(br);
  }
  rearBracketGeo.dispose();

  // 8. Static hinge knuckles & turned brass hinge pin on viewer-left (-X)
  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.058 * S, 0.010 * S, 1, 2.5));
  for (const [hIdx, sy] of [[1, 1], [2, -1]]) {
    const lug = makeMesh(`porthole_hinge_lug_${hIdx}`, hingeLugGeo, matBrass);
    lug.position.set(-L.hingeX + 0.018 * S, sy * L.hingeSpan, L.hingeZ - 0.022 * S);
    animGroup.add(lug);
  }
  hingeLugGeo.dispose();

  const pinHalfH = L.hingeSpan + 0.052 * S;
  const hingePinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -pinHalfH - 0.018 * S],
    [L.rPin * 1.35, -pinHalfH - 0.006 * S],
    [L.rPin * 1.15, -pinHalfH + 0.008 * S],
    [L.rPin, -pinHalfH + 0.014 * S],
    [L.rPin, pinHalfH - 0.014 * S],
    [L.rPin * 1.15, pinHalfH - 0.008 * S],
    [L.rPin * 1.35, pinHalfH + 0.006 * S],
    [0, pinHalfH + 0.018 * S]
  ], 12));
  const hingePin = markNamedPart(makeMesh('porthole_hinge_pin', hingePinGeo, matDarkMetal));
  hingePin.position.set(-L.hingeX, 0, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 9. Static forked catch lugs on right side (+X) for dog-bolt clamps
  const catchLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, -0.022 * S], [0.036 * S, -0.018 * S], [0.044 * S, 0.014 * S], [-0.026 * S, 0.022 * S]],
    0.044 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const dogAngles = [0.56, -0.56];
  for (const [dIdx, dAng] of dogAngles.entries()) {
    const cx = Math.cos(dAng) * (L.rTunnelOuter + 0.018 * S);
    const cy = Math.sin(dAng) * (L.rTunnelOuter + 0.018 * S);
    const catchLug = makeMesh(`porthole_catch_lug_${dIdx + 1}`, catchLugGeo, matBrass);
    catchLug.position.set(cx, cy, L.tunnelDepth - 0.016 * S);
    catchLug.rotation.z = dAng;
    animGroup.add(catchLug);
  }
  catchLugGeo.dispose();

  // 10. Top bulkhead watch indicator lamp (focal affordance + nightEmissive) & bottom brass plaque
  const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.068 * S, 0.072 * S, 0.016 * S, 2, 2.3));
  const lampHousing = markNamedPart(makeMesh('porthole_lamp_hood', lampHousingGeo, matBrass));
  lampHousing.position.set(0, L.rOuter + 0.016 * S, L.rearCollarDepth + L.flangeDepth * 0.85);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampLensGeo = makeLatheProfile([
    [0, 0],
    [L.rLamp, 0],
    [L.rLamp, 0.012 * S],
    [L.rLamp * 0.72, 0.024 * S],
    [0, 0.028 * S]
  ], 14);
  const lampLens = markNamedPart(makeMesh('porthole_lamp_lens', lampLensGeo, matLamp, false));
  lampLens.rotation.x = Math.PI * 0.5;
  lampLens.position.set(0, L.rOuter + 0.016 * S, L.rearCollarDepth + L.flangeDepth * 0.85 + 0.030 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('porthole_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, -(L.rOuter + 0.004 * S), L.rearCollarDepth + L.flangeDepth * 0.72);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('porthole_plaque_text', plaqueMesh, matPlaqueDecal, [0.128 * S, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 11. Hinged Brass Bezel Hatch Assembly (door_l_pivot at -X, swings outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hingeX, 0, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'porthole_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const bezelLocalX = L.hingeX;
  const bezelLocalZ = L.bezelStartZ - L.hingeZ;

  // Hinge strap arms bridging pin at [0, ±hingeSpan, 0] directly into bezel rim
  for (const [aIdx, sy] of [[1, 1], [2, -1]]) {
    const pStart = [0, sy * (L.hingeSpan * 0.62), 0];
    const pEnd = [bezelLocalX - L.rBezelOuter * 0.88, sy * (L.hingeSpan * 0.62), bezelLocalZ + L.bezelDepth * 0.48];
    makeStrutBetween(`porthole_hinge_arm_${aIdx}`, pStart, pEnd, [0.016 * S, 0.014 * S], matBrass, {
      embedA: 0.010 * S,
      embedB: 0.022 * S,
      radialSeg: 10,
      parent: doorOffset
    });
  }

  // Sculpted hinged brass bezel ring (watertight hollow ring)
  const bezelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBezelInner, 0],
    [L.rBezelOuter, 0],
    [L.rBezelOuter, L.bezelDepth * 0.62],
    [L.rBezelOuter - 0.016 * S, L.bezelDepth],
    [L.rBezelInner + 0.014 * S, L.bezelDepth],
    [L.rBezelInner, L.bezelDepth * 0.74],
    [L.rBezelInner, 0]
  ], ringSeg));
  const bezelRing = markNamedPart(makeMesh('porthole_bezel_ring', bezelRingGeo, matBrass));
  bezelRing.rotation.x = Math.PI * 0.5;
  bezelRing.position.set(bezelLocalX, 0, bezelLocalZ);
  doorOffset.add(bezelRing);
  bezelRingGeo.dispose();

  // Domed nautical glass lens seated inside the hinged bezel
  const glassGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rGlass, 0.008 * S],
    [L.rGlass, 0.022 * S],
    [L.rGlass * 0.72, 0.036 * S],
    [L.rGlass * 0.36, 0.044 * S],
    [0, 0.047 * S]
  ], ringSeg);
  const glassMesh = markNamedPart(makeMesh('porthole_glass_pane', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(bezelLocalX, 0, bezelLocalZ);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Optional crossed brass storm grille (structure knob)
  if (hasProtectiveGrille) {
    const barSpan = L.rBezelInner * 2.12;
    const barThick = 0.016 * S;
    const grilleHGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan, barThick, barThick, 0.005 * S, 1, 2.6));
    const grilleH = markNamedPart(makeMesh('porthole_grille_h', grilleHGeo, matBrass));
    grilleH.position.set(bezelLocalX, 0, bezelLocalZ + L.bezelDepth + 0.008 * S);
    doorOffset.add(grilleH);
    grilleHGeo.dispose();

    const grilleVGeo = bakeConvexEdgeHighlight(makeRoundedBox(barThick, barSpan, barThick, 0.005 * S, 1, 2.6));
    const grilleV = markNamedPart(makeMesh('porthole_grille_v', grilleVGeo, matBrass));
    grilleV.position.set(bezelLocalX, 0, bezelLocalZ + L.bezelDepth + 0.017 * S);
    doorOffset.add(grilleV);
    grilleVGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.036 * S, 0.014 * S],
      [0.026 * S, 0.024 * S],
      [0, 0.028 * S]
    ], 14));
    const bossMesh = markNamedPart(makeMesh('porthole_grille_boss', bossGeo, matDarkMetal));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(bezelLocalX, 0, bezelLocalZ + L.bezelDepth + 0.004 * S);
    doorOffset.add(bossMesh);
    bossGeo.dispose();
  }

  // Twin heavy dog-bolt T-clamps mounted on the right (+X) bezel rim
  const dogStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.044 * S],
    [0.020 * S, 0.050 * S],
    [0.020 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 10));
  const dogBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.118 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const dogKnobGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  for (const [dIdx, dAng] of dogAngles.entries()) {
    const dx = bezelLocalX + Math.cos(dAng) * (L.rBezelOuter - 0.018 * S);
    const dy = Math.sin(dAng) * (L.rBezelOuter - 0.018 * S);
    const dz = bezelLocalZ + L.bezelDepth * 0.55;

    const stem = makeMesh(`porthole_dog_stem_${dIdx + 1}`, dogStemGeo, matDarkMetal);
    stem.rotation.x = Math.PI * 0.5;
    stem.position.set(dx, dy, dz);
    doorOffset.add(stem);

    const bar = makeMesh(`porthole_dog_bar_${dIdx + 1}`, dogBarGeo, matBrass);
    bar.position.set(dx, dy, dz + 0.056 * S);
    bar.rotation.z = dAng + 0.22;
    doorOffset.add(bar);

    for (const [kIdx, sy] of [[1, 1], [2, -1]]) {
      const kOff = sy * 0.056 * S;
      const knob = makeMesh(`porthole_dog_knob_${dIdx + 1}_${kIdx}`, dogKnobGeo, matDarkMetal);
      knob.position.set(
        dx - Math.sin(dAng + 0.22) * kOff,
        dy + Math.cos(dAng + 0.22) * kOff,
        dz + 0.056 * S
      );
      doorOffset.add(knob);
    }
  }
  dogStemGeo.dispose();
  dogBarGeo.dispose();
  dogKnobGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0, L.tunnelDepth * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rOuter + 0.052 * S, L.rearCollarDepth + L.flangeDepth * 0.85], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_porthole_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_porthole_hatch',
    type: 'box',
    parentNode: doorOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}