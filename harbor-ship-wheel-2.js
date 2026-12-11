// Asset: harbor_ship_wheel | Pack: airport_port | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'harbor_ship_wheel',
  name: 'Harbor Ship Wheel',
  pack: 'airport_port',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'steering_helm', 'maritime_navigation', 'customizable_colorway'],
  sceneTags: ['harbor', 'ship', 'wheel', 'helm', 'nautical', 'port', 'maritime', 'brass', 'compass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Port-side rudder cable or hydraulic steering conduit port',
    port_b: 'Starboard-side rudder cable or hydraulic steering conduit port',
    top_stack: 'Top mount on the helm pedestal or binnacle hood for small nautical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'teak_brass',
      options: ['teak_brass', 'weathered_harbor', 'admiral_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spokeCount: {
      type: 'number',
      group: 'proportion',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasBinnacleCompass: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Teak & Brass Helm',
      values: { colorway: 'teak_brass', accentColor: '', spokeCount: 8, hasBinnacleCompass: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Harbor Wheel',
      values: { colorway: 'weathered_harbor', accentColor: '', spokeCount: 6, hasBinnacleCompass: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Admiral 10-Spoke Helm',
      values: { colorway: 'admiral_mahogany', accentColor: '', spokeCount: 10, hasBinnacleCompass: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Binnacle',
      values: { colorway: 'teak_brass', accentColor: '#FF9E2C', spokeCount: 8, hasBinnacleCompass: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Deck Steering Stand',
      values: { colorway: 'weathered_harbor', accentColor: '#00E5FF', spokeCount: 8, hasBinnacleCompass: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'brass_ship_telegraph',
    'dockside_cargo_winch',
    'maritime_signal_buoy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['teak_brass', 'weathered_harbor', 'admiral_mahogany'], 'teak_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
  const hasBinnacleCompass = options.hasBinnacleCompass !== undefined ? Boolean(options.hasBinnacleCompass) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spokeCount, hasBinnacleCompass, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    teak_brass:       { wood: '#8F5B34', woodDark: '#633C1F', brass: '#D4A24C', iron: '#3A414A', plinth: '#5C6470', rope: '#C8AE82', glow: '#FF9E2C' },
    weathered_harbor: { wood: '#7D634C', woodDark: '#524032', brass: '#BFA060', iron: '#333C48', plinth: '#525964', rope: '#B8A688', glow: '#00E5FF' },
    admiral_mahogany: { wood: '#6E2E26', woodDark: '#471B16', brass: '#E2B454', iron: '#2D323A', plinth: '#4A515C', rope: '#D4BC90', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.teak_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.35,
    plinthW: 0.90 * S,
    plinthH: 0.11 * S,
    plinthD: 0.76 * S,
    plateH: 0.036 * S,
    pedW: 0.38 * S,
    pedH: 0.84 * S,
    pedD: 0.34 * S,
    pedZ: -0.05 * S,
    axleY: 0.86 * S,
    wheelZ: 0.25 * S,
    rRim: 0.36 * S,
    rRimTube: 0.036 * S,
    rOuter: 0.49 * S,
    rHub: 0.095 * S,
    rGear: 0.145 * S,
    gearY: 0.44 * S,
    gearZ: -0.25 * S,
    binnacleBaseY: 0.98 * S,
    rBowl: 0.135 * S,
    rBall: 0.052 * S,
    spokeCount,
    hasBinnacleCompass
  });

  const matPlinth = makeMat('mat_helm_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04
  });
  const matWood = makeMat('mat_helm_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matWoodDark = makeMat('mat_helm_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03
  });
  const matWheelWood = makeMat('mat_helm_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, aoAxis: 'radial_z'
  });
  const matIron = makeMat('mat_helm_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matWheelBrass = makeMat('mat_helm_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matRope = makeMat('mat_helm_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matPortRed = makeMat('mat_helm_port_red', 'secondary_trim', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.12
  });
  const matStbdGreen = makeMat('mat_helm_stbd_green', 'secondary_trim', {
    color: '#3B8C5A', roughness: 0.36, metalness: 0.12
  });
  const matGlass = makeMat('mat_helm_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_helm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_helm_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D080';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR HELM', w * 0.5, h * 0.42, w - 44);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('PORT NO. 04', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.38 });

  const matCompassDecal = makeCanvasDecal('mat_helm_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#FFF6E5',
      primaryColor: '#2B3440',
      accentColor: '#C93B4B'
    });
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', w * 0.5, h * 0.16, 48);
    ctx2d.fillText('S', w * 0.5, h * 0.84, 48);
    ctx2d.fillText('E', w * 0.84, h * 0.5, 48);
    ctx2d.fillText('W', w * 0.16, h * 0.5, 48);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.24, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.teak_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_helm_plinth) matByName.mat_helm_plinth.color.set(p.plinth);
    if (matByName.mat_helm_wood) matByName.mat_helm_wood.color.set(p.wood);
    if (matByName.mat_helm_wood_dark) matByName.mat_helm_wood_dark.color.set(p.woodDark);
    if (matByName.mat_helm_wheel_wood) matByName.mat_helm_wheel_wood.color.set(p.wood);
    if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
    if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
    if (matByName.mat_helm_wheel_brass) matByName.mat_helm_wheel_brass.color.set(p.brass);
    if (matByName.mat_helm_rope) matByName.mat_helm_rope.color.set(p.rope);
    if (matByName.mat_helm_glow) {
      matByName.mat_helm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_helm_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_helm_glow, gHex, 1.50);
    }
    if (matByName.mat_helm_compass_decal) {
      setDayEmissive(matByName.mat_helm_compass_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_helm_compass_decal, gHex, 1.05);
    }
  });

  // 1. Deck Plinth & Cast-Iron Mounting Plate
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('helm_deck_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.12 * S, L.plateH, L.plinthD - 0.12 * S, 0.014 * S, 2, 2.5));
  const plateMesh = markNamedPart(makeMesh('helm_iron_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.plinthH + L.plateH * 0.5 - 0.008 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const deckBoltGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.020 * S, 0.032 * S], [0, 0.034 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`helm_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, deckBoltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.37), L.plinthH + L.plateH - 0.014 * S, sz * (L.plinthD * 0.35));
      animGroup.add(bolt);
    }
  }
  deckBoltGeo.dispose();

  // Asymmetric Rear-Left Harbor Mooring Cleat & Coiled Hemp Line (outside wheel sweep)
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.044 * S, 0.007 * S, 1, 2.6));
  const cleatBase = makeMesh('helm_mooring_cleat_base', cleatBaseGeo, matBrass);
  cleatBase.position.set(-0.30 * S, L.plinthH + L.plateH + 0.002 * S, -0.22 * S);
  cleatBase.rotation.y = 0.24;
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = makeBeveledExtrude([
    [-0.085 * S, 0.020 * S], [0.085 * S, 0.020 * S],
    [0.055 * S, 0.046 * S], [-0.055 * S, 0.046 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 });
  const cleatHorn = makeMesh('helm_mooring_cleat_horn', cleatHornGeo, matBrass);
  cleatHorn.position.set(-0.30 * S, L.plinthH + L.plateH + 0.004 * S, -0.22 * S);
  cleatHorn.rotation.y = 0.24;
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  const ropePts = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const ang = t * Math.PI * 4.2;
    const rCoil = (0.052 + t * 0.042) * S;
    ropePts.push([
      -0.30 * S + Math.cos(ang) * rCoil,
      L.plinthH + L.plateH + (0.012 + t * 0.018) * S,
      -0.22 * S + Math.sin(ang) * rCoil
    ]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.013 * S, 30, 8, { capEnds: true });
  const ropeMesh = markNamedPart(makeMesh('helm_mooring_rope', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 2. Sculpted Helm Pedestal, Side Buttresses & Rear Gearbox
  const pedBaseY = L.plinthH + L.plateH - 0.014 * S;
  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.032 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.80, taperAnchor: 'bottom'
  });
  const pedMesh = markNamedPart(makeMesh('helm_pedestal_body', pedGeo, matWood));
  pedMesh.position.set(0, pedBaseY + L.pedH * 0.5, L.pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.88, 0.052 * S, L.pedD * 0.90, 0.014 * S, 2, 2.5));
  const pedCap = markNamedPart(makeMesh('helm_pedestal_cap', pedTrimGeo, matWoodDark));
  pedCap.position.set(0, pedBaseY + L.pedH + 0.014 * S, L.pedZ);
  animGroup.add(pedCap);
  pedTrimGeo.dispose();

  const kneeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0], [0.14 * S, 0], [0.10 * S, 0.14 * S], [0.04 * S, 0.38 * S], [-0.04 * S, 0.38 * S], [-0.10 * S, 0.14 * S]
  ], 0.054 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const knee = makeMesh(`helm_side_buttress_${sgn > 0 ? 'l' : 'r'}`, kneeGeo, matIron);
    knee.position.set(sgn * (L.pedW * 0.46), pedBaseY, L.pedZ);
    animGroup.add(knee);
  }
  kneeGeo.dispose();

  // Front Brass Nameplate
  const plaqueBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const plaqueBacking = makeMesh('helm_front_plaque', plaqueBackingGeo, matBrass);
  plaqueBacking.position.set(0, pedBaseY + 0.30 * S, L.pedZ + L.pedD * 0.465);
  plaqueBacking.rotation.x = -0.04;
  animGroup.add(plaqueBacking);
  plaqueBackingGeo.dispose();

  mountSurfaceDecal('helm_plaque_text', plaqueBacking, matPlaqueDecal, [0.195 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear Recessed Gearbox Panel (back_34 detail)
  const gearboxGeo = makeRecessedPanel(0.26 * S, 0.36 * S, 0.08 * S, 0.028 * S, 0.036 * S, 0.010 * S, { upAxis: '-z' });
  const gearboxMesh = markNamedPart(makeMesh('helm_rear_gearbox', gearboxGeo, matIron));
  gearboxMesh.position.set(0, L.gearY, L.pedZ - L.pedD * 0.46);
  animGroup.add(gearboxMesh);
  gearboxGeo.dispose();

  const smallBoltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const gb = makeMesh(`helm_gearbox_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, smallBoltGeo, matBrass);
      gb.position.set(sx * 0.105 * S, L.gearY + sy * 0.15 * S, L.pedZ - L.pedD * 0.56);
      animGroup.add(gb);
    }
  }
  smallBoltGeo.dispose();

  // Side Rudder-Cable Flanged Conduit Ports (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.048 * S, 0.028 * S],
    [0.048 * S, 0.13 * S], [0.064 * S, 0.13 * S], [0.064 * S, 0.155 * S], [0, 0.155 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`helm_cable_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.pedW * 0.42), L.gearY, L.pedZ);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Rear Meshing Steering Reduction Gear (gear_pivot)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, L.gearZ], {
    role: 'steering_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
    0.044 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('helm_reduction_gear', cogGeo, matWheelBrass)));
  cogGeo.dispose();

  const gearHubGeo = makeLatheProfile([
    [0, -0.042 * S], [0.052 * S, -0.042 * S], [0.052 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  gearHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('helm_gear_hub', gearHubGeo, matIron));
  gearHubGeo.dispose();

  // Front Axle Bearing Collar & Connecting Drive Shaft
  const collarGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.105 * S, 0.045 * S], [0.072 * S, 0.068 * S],
    [0.072 * S, 0.115 * S], [0, 0.115 * S]
  ], 16);
  collarGeo.rotateX(Math.PI * 0.5);
  const collarMesh = markNamedPart(makeMesh('helm_axle_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.axleY, L.pedZ + L.pedD * 0.34);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const shaftMesh = makeStrutBetween(
    'helm_axle_shaft',
    [0, L.axleY, L.pedZ + L.pedD * 0.25],
    [0, L.axleY, L.wheelZ],
    0.044 * S,
    matIron,
    { embed: 0.03 * S, radialSeg: 14, parent: animGroup }
  );
  markNamedPart(shaftMesh);

  // 3. Hero Rotating Ship Wheel (rotor_pivot centered at [0, 0, 0])
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'helm_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.068 * S], [L.rHub * 0.88, -0.068 * S], [L.rHub, -0.042 * S],
    [L.rHub, 0.042 * S], [L.rHub * 0.84, 0.068 * S], [L.rHub * 0.55, 0.095 * S], [0, 0.105 * S]
  ], 18);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('helm_wheel_hub', hubGeo, matWheelBrass)));
  hubGeo.dispose();

  const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.96, 0.016 * S, 8, 20);
  rotorPivot.add(makeMesh('helm_hub_wood_collar', hubRingGeo, matWheelWood));
  hubRingGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 12, 32);
  rotorPivot.add(markNamedPart(makeMesh('helm_wheel_rim', rimGeo, matWheelWood)));
  rimGeo.dispose();

  const rimInnerBrassGeo = new THREE.TorusGeometry(L.rRim - L.rRimTube * 0.92, 0.012 * S, 8, 28);
  rotorPivot.add(makeMesh('helm_wheel_rim_inner_band', rimInnerBrassGeo, matWheelBrass));
  rimInnerBrassGeo.dispose();

  const rimOuterBrassGeo = new THREE.TorusGeometry(L.rRim + L.rRimTube * 0.92, 0.011 * S, 8, 28);
  rotorPivot.add(makeMesh('helm_wheel_rim_outer_band', rimOuterBrassGeo, matWheelBrass));
  rimOuterBrassGeo.dispose();

  const spokeGeo = makeLatheProfile([
    [0, L.rHub * 0.65],
    [0.022 * S, L.rHub * 0.65],
    [0.025 * S, L.rRim * 0.45],
    [0.018 * S, L.rRim * 0.68],
    [0.026 * S, L.rRim - 0.015 * S],
    [0.026 * S, L.rRim + 0.022 * S],
    [0.016 * S, L.rRim + 0.052 * S],
    [0.024 * S, L.rOuter - 0.036 * S],
    [0.021 * S, L.rOuter - 0.010 * S],
    [0.012 * S, L.rOuter],
    [0, L.rOuter + 0.004 * S]
  ], 10);

  const ferruleGeo = makeLatheProfile([
    [0, L.rRim - 0.038 * S],
    [0.030 * S, L.rRim - 0.038 * S],
    [0.030 * S, L.rRim + 0.038 * S],
    [0, L.rRim + 0.038 * S]
  ], 10);

  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const spoke = makeMesh(`helm_spoke_${i + 1}`, spokeGeo, matWheelWood);
    spoke.rotation.z = ang;
    rotorPivot.add(spoke);

    const ferrule = makeMesh(`helm_spoke_ferrule_${i + 1}`, ferruleGeo, matWheelBrass);
    ferrule.rotation.z = ang;
    rotorPivot.add(ferrule);
  }
  spokeGeo.dispose();
  ferruleGeo.dispose();

  // Distinctive King Spoke Crown (12 o'clock tactile marker)
  const kingCrownGeo = makeLatheProfile([
    [0, L.rOuter - 0.020 * S],
    [0.026 * S, L.rOuter - 0.020 * S],
    [0.028 * S, L.rOuter + 0.008 * S],
    [0.018 * S, L.rOuter + 0.026 * S],
    [0, L.rOuter + 0.032 * S]
  ], 10);
  rotorPivot.add(markNamedPart(makeMesh('helm_king_spoke_crown', kingCrownGeo, matWheelBrass)));
  kingCrownGeo.dispose();

  // 4. Optional Brass Binnacle Compass, Kelvin Corrector Spheres & Night Watch Lantern
  let topSocketY = pedBaseY + L.pedH + 0.040 * S;
  if (L.hasBinnacleCompass) {
    const binnacleStemGeo = makeLatheProfile([
      [0, 0], [0.145 * S, 0], [0.145 * S, 0.032 * S],
      [0.095 * S, 0.065 * S], [0.088 * S, 0.145 * S],
      [0.128 * S, 0.185 * S], [0, 0.185 * S]
    ], 16);
    const binnacleStem = markNamedPart(makeMesh('helm_binnacle_stem', binnacleStemGeo, matBrass));
    binnacleStem.position.set(0, L.binnacleBaseY - 0.018 * S, L.pedZ);
    animGroup.add(binnacleStem);
    binnacleStemGeo.dispose();

    const bowlCenterY = L.binnacleBaseY + 0.185 * S;
    const bowlGroup = K.makeGroup('helm_compass_group');
    bowlGroup.position.set(0, bowlCenterY, L.pedZ);
    bowlGroup.rotation.x = 0.24;
    animGroup.add(bowlGroup);

    const bowlGeo = makeLatheProfile([
      [0, -0.055 * S], [L.rBowl * 0.78, -0.048 * S],
      [L.rBowl, -0.012 * S], [L.rBowl * 1.04, 0.038 * S],
      [L.rBowl * 0.90, 0.046 * S], [0, 0.046 * S]
    ], 20);
    const bowlMesh = markNamedPart(makeMesh('helm_compass_bowl', bowlGeo, matBrass));
    bowlGroup.add(bowlMesh);
    bowlGeo.dispose();

    const dialCapGeo = makeLatheProfile([
      [0, 0.040 * S], [L.rBowl * 0.88, 0.040 * S], [L.rBowl * 0.88, 0.050 * S], [0, 0.050 * S]
    ], 20);
    const dialCap = makeMesh('helm_compass_dial_cap', dialCapGeo, matWoodDark);
    bowlGroup.add(dialCap);
    dialCapGeo.dispose();

    const dialDia = L.rBowl * 0.88 * 2 * 0.90;
    mountSurfaceDecal('helm_compass_rose', dialCap, matCompassDecal, [dialDia, dialDia], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: bowlGroup
    });

    const bezelGeo = new THREE.TorusGeometry(L.rBowl * 0.95, 0.015 * S, 8, 22);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = makeMesh('helm_compass_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, 0.052 * S, 0);
    bowlGroup.add(bezelMesh);
    bezelGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rBowl * 0.92, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
    const domeMesh = makeMesh('helm_compass_glass', domeGeo, matGlass, false);
    domeMesh.position.set(0, 0.044 * S, 0);
    bowlGroup.add(domeMesh);
    domeGeo.dispose();

    // Twin Quadrantal Iron Corrector Spheres (Port Red / Starboard Green)
    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    for (const [sgn, sideTag, ballMat] of [[1, 'port', matPortRed], [-1, 'stbd', matStbdGreen]]) {
      makeStrutBetween(
        `helm_kelvin_arm_${sideTag}`,
        [sgn * 0.085 * S, L.binnacleBaseY + 0.10 * S, L.pedZ],
        [sgn * 0.215 * S, L.binnacleBaseY + 0.145 * S, L.pedZ],
        0.014 * S,
        matBrass,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      const ball = makeMesh(`helm_kelvin_ball_${sideTag}`, ballGeo, ballMat);
      ball.position.set(sgn * 0.225 * S, L.binnacleBaseY + 0.155 * S, L.pedZ);
      animGroup.add(ball);
    }
    ballGeo.dispose();

    // Asymmetric Hooded Binnacle Lantern (rear-right, illuminating compass)
    const lanternBase = makeMesh(
      'helm_binnacle_lantern_hood',
      makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.065 * S], [0.036 * S, 0.095 * S], [0, 0.108 * S]
      ], 12),
      matBrass
    );
    lanternBase.position.set(-0.088 * S, bowlCenterY + 0.025 * S, L.pedZ - 0.105 * S);
    animGroup.add(lanternBase);

    const lanternLens = makeMesh(
      'helm_binnacle_lantern_lens',
      new THREE.SphereGeometry(0.032 * S, 10, 8),
      matGlow,
      false
    );
    lanternLens.position.set(-0.082 * S, bowlCenterY + 0.068 * S, L.pedZ - 0.072 * S);
    animGroup.add(lanternLens);

    topSocketY = bowlCenterY + L.rBowl * 0.92 + 0.045 * S;
  }

  // 5. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.pedW * 0.42 + 0.155 * S), L.gearY, L.pedZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pedW * 0.42 + 0.155 * S, L.gearY, L.pedZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, L.pedZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh], {
    name: 'col_helm_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_helm_wheel',
    type: 'box',
    parentNode: rotorPivot,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}