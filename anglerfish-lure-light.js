// Asset: anglerfish_lure_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized abyssal anglerfish illicium floor lamp with articulated esca lantern, depth gauge, and bioluminescent core.
// Rig: static_diorama (zeroed lure_pivot + core_pivot) | PBR: vinyl_chibi 5-tier roughness ladder + day/night emissive.

export const meta = {
  id: 'anglerfish_lure_light',
  name: 'Anglerfish Lure Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['lamp', 'lantern', 'anglerfish', 'underwater', 'nautical', 'bioluminescent', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the esca lantern core for bioluminescent VFX or relic inserts',
    slot_1: 'Underside finial hook of the hanging lure for charm or status VFX attachment',
    top_stack: 'Upper arch crest of the illicium stalk for perched birds or small sea-props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_cyan',
      options: ['abyssal_cyan', 'brass_amber', 'coral_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.20,
      max: 3.40,
      step: 0.10
    },
    cageRibCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasBarnacleCluster: {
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
      label: 'Abyssal Esca Post',
      values: { colorway: 'abyssal_cyan', accentColor: '', lampHeight: 2.55, cageRibCount: 5, hasBarnacleCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dock Lure',
      values: { colorway: 'brass_amber', accentColor: '', lampHeight: 2.20, cageRibCount: 3, hasBarnacleCluster: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Leviathan Beacon',
      values: { colorway: 'coral_magenta', accentColor: '', lampHeight: 3.30, cageRibCount: 6, hasBarnacleCluster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Abyss Glow',
      values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', lampHeight: 2.75, cageRibCount: 5, hasBarnacleCluster: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Brass Wharf Lamp',
      values: { colorway: 'brass_amber', accentColor: '#FF9E2C', lampHeight: 2.90, cageRibCount: 4, hasBarnacleCluster: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'barnacle_dock_bollard',
    'diving_bell_wall_sconce',
    'bioluminescent_jelly_lantern',
    'abyssal_compass_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_cyan', 'brass_amber', 'coral_magenta'], 'abyssal_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.20, 3.40, 2.55);
  const cageRibCount = clampInt(options.cageRibCount, 3, 6, 5);
  const hasBarnacleCluster = options.hasBarnacleCluster !== undefined ? Boolean(options.hasBarnacleCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, cageRibCount, hasBarnacleCluster, nightMode, scale: scaleVal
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
    abyssal_cyan: {
      stone: '#5E6B78',
      stalk: '#2B3A4A',
      brass: '#D4A24C',
      coral: '#3B7A75',
      glass: '#8FD3F4',
      core: '#00E5FF'
    },
    brass_amber: {
      stone: '#6E6962',
      stalk: '#3D352E',
      brass: '#E0AE52',
      coral: '#8C5B3E',
      glass: '#F5DFB0',
      core: '#FF9E2C'
    },
    coral_magenta: {
      stone: '#5B596E',
      stalk: '#322942',
      brass: '#D8A85A',
      coral: '#8F4368',
      glass: '#E6A8D7',
      core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.26 * S;
  const rPlinth = 0.30 * S;
  const rCollar = 0.14 * S;
  const tipZ = 0.64 * S;
  const tipY = totalH - 0.16 * S;
  const lurePivotY = tipY - 0.08 * S;
  const rBulb = 0.142 * S;
  const rCore = 0.064 * S;
  const coreLocalY = -0.27 * S;
  const rGauge = 0.082 * S;
  const gaugeY = plinthH + (totalH - plinthH) * 0.44;
  const gaugeX = 0.17 * S;
  const gaugeZ = -0.05 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rCollar, tipZ, tipY, lurePivotY,
    rBulb, rCore, coreLocalY, rGauge, gaugeY, gaugeX, gaugeZ,
    cageRibCount, hasBarnacleCluster
  });

  const matStone = makeMat('mat_lure_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStalk = makeMat('mat_lure_stalk', 'primary_surface', {
    color: pal.stalk, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matCoral = makeMat('mat_lure_coral', 'secondary_trim', {
    color: pal.coral, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'scales'
  });
  const matGlass = makeMat('mat_lure_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_lure_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNodes = makeMat('mat_lure_nodes', 'emissive_core', {
    color: coreHex, roughness: 0.20, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, {
    pulseHz: 0.65,
    pulseAmpRange: [0.85, 1.15]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lure_stone) matByName.mat_lure_stone.color.set(p.stone);
    if (matByName.mat_lure_stalk) matByName.mat_lure_stalk.color.set(p.stalk);
    if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
    if (matByName.mat_lure_coral) matByName.mat_lure_coral.color.set(p.coral);
    if (matByName.mat_lure_glass) matByName.mat_lure_glass.color.set(p.glass);
    if (matByName.mat_lure_core) {
      matByName.mat_lure_core.color.set(cHex);
      setDayEmissive(matByName.mat_lure_core, cHex, 0.35);
      setNightEmissive(matByName.mat_lure_core, cHex, 1.55);
    }
    if (matByName.mat_lure_nodes) {
      matByName.mat_lure_nodes.color.set(cHex);
      setDayEmissive(matByName.mat_lure_nodes, cHex, 0.18);
      setNightEmissive(matByName.mat_lure_nodes, cHex, 1.15);
    }
  });

  // 1. Stepped Sea-Stone Plinth & Bolted Brass Anchor Shoes
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.045 * S],
    [L.rPlinth * 0.90, 0.065 * S],
    [L.rPlinth * 0.84, 0.16 * S],
    [L.rPlinth * 0.68, 0.21 * S],
    [L.rCollar * 1.15, L.plinthH],
    [0, L.plinthH]
  ], 10));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.12, 0],
    [L.rCollar * 1.18, 0.032 * S],
    [L.rCollar * 0.92, 0.078 * S],
    [L.rCollar * 0.72, 0.105 * S],
    [0, 0.105 * S]
  ], 14));
  const collarBaseMesh = markNamedPart(makeMesh('lamp_base_collar', collarBaseGeo, matBrass));
  collarBaseMesh.position.set(0, L.plinthH - 0.015 * S, -0.02 * S);
  animGroup.add(collarBaseMesh);
  collarBaseGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.125 * S, 0.012 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const sx = Math.cos(ang) * (L.rPlinth * 0.86);
    const sz = Math.sin(ang) * (L.rPlinth * 0.86);
    const shoe = makeMesh(`lamp_anchor_shoe_${i + 1}`, shoeGeo, matStalk);
    shoe.position.set(sx, 0.031 * S, sz);
    shoe.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(shoe);

    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.93), 0.064 * S, Math.sin(ang) * (L.rPlinth * 0.93));
    animGroup.add(bolt);
  }
  shoeGeo.dispose();

  // Front brass nameplate plaque + decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.088 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('lamp_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, 0.115 * S, L.rPlinth * 0.83);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lure_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242E38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ABYSSAL 04', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('lamp_plaque_label', plaqueMesh, matPlaqueDecal, [0.165 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Curved Anglerfish Illicium Stalk Post & Dorsal Fins
  const stalkPoints = [
    [0, L.plinthH * 0.72, -0.02 * S],
    [0, L.plinthH + (L.totalH - L.plinthH) * 0.28, -0.15 * S],
    [0, L.plinthH + (L.totalH - L.plinthH) * 0.66, -0.06 * S],
    [0, L.totalH, 0.22 * S],
    [0, L.totalH - 0.03 * S, 0.47 * S],
    [0, L.tipY, L.tipZ]
  ];
  const stalkRadii = [0.068 * S, 0.056 * S, 0.046 * S, 0.036 * S, 0.028 * S, 0.022 * S];
  const stalkGeo = makeTaperedTube(stalkPoints, stalkRadii, 24, 12, { capEnds: true });
  const stalkMesh = markNamedPart(makeMesh('lamp_illicium_stalk', stalkGeo, matStalk));
  animGroup.add(stalkMesh);
  stalkGeo.dispose();

  // Rear structural bracing strut from plinth back to lower stalk bend
  const rearBrace = makeStrutBetween(
    'lamp_rear_brace',
    [0, L.plinthH * 0.78, -L.rPlinth * 0.62],
    [0, L.plinthH + (L.totalH - L.plinthH) * 0.32, -0.14 * S],
    [0.026 * S, 0.020 * S],
    matBrass,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(rearBrace);

  // Brass segment collars along the curved stalk
  const collarRingGeo = new THREE.TorusGeometry(0.056 * S, 0.014 * S, 8, 16);
  const collarSpecs = [
    { pos: [0, L.plinthH + (L.totalH - L.plinthH) * 0.28, -0.15 * S], rx: Math.PI * 0.48, sc: 1.05 },
    { pos: [0, L.plinthH + (L.totalH - L.plinthH) * 0.66, -0.06 * S], rx: Math.PI * 0.56, sc: 0.88 },
    { pos: [0, L.totalH - 0.008 * S, 0.24 * S], rx: 0.12, sc: 0.72 }
  ];
  for (let i = 0; i < collarSpecs.length; i++) {
    const cs = collarSpecs[i];
    const cRing = makeMesh(`lamp_stalk_collar_${i + 1}`, collarRingGeo, matBrass);
    cRing.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
    cRing.rotation.x = cs.rx;
    cRing.scale.setScalar(cs.sc);
    animGroup.add(cRing);
  }
  collarRingGeo.dispose();

  // Sculpted dorsal spine fins along the rear/upper arch (hero silhouette + back_34 detail)
  const finPts = [
    [0, 0],
    [0.11 * S, 0.03 * S],
    [0.16 * S, 0.14 * S],
    [0.05 * S, 0.22 * S],
    [0, 0.18 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.022 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const finPlacements = [
    { pos: [0, L.plinthH + (L.totalH - L.plinthH) * 0.48, -0.13 * S], rx: -0.35, sc: 1.05 },
    { pos: [0, L.plinthH + (L.totalH - L.plinthH) * 0.78, -0.03 * S], rx: 0.22, sc: 0.92 },
    { pos: [0, L.totalH - 0.01 * S, 0.18 * S], rx: 0.98, sc: 0.78 }
  ];
  for (let i = 0; i < finPlacements.length; i++) {
    const fp = finPlacements[i];
    const fin = makeMesh(`lamp_dorsal_fin_${i + 1}`, finGeo, matCoral);
    fin.position.set(fp.pos[0], fp.pos[1], fp.pos[2]);
    fin.rotation.set(fp.rx, Math.PI, 0);
    fin.scale.setScalar(fp.sc);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Bioluminescent spine nodes along stalk flanks
  const nodeGeo = new THREE.SphereGeometry(0.016 * S, 8, 8);
  const nodeCoords = [
    [0, L.plinthH + (L.totalH - L.plinthH) * 0.56, -0.09 * S],
    [0, L.totalH - 0.01 * S, 0.36 * S]
  ];
  for (let i = 0; i < nodeCoords.length; i++) {
    for (const sx of [-1, 1]) {
      const nd = makeMesh(`lamp_bio_node_${i + 1}_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matNodes, false);
      nd.position.set(sx * 0.042 * S, nodeCoords[i][1], nodeCoords[i][2]);
      animGroup.add(nd);
    }
  }
  nodeGeo.dispose();

  // 3. Asymmetric Side-Mounted Brass Depth Gauge & Valve Wheel (+X)
  makeStrutBetween(
    'lamp_gauge_arm',
    [0, L.gaugeY, -0.10 * S],
    [L.gaugeX, L.gaugeY, L.gaugeZ],
    0.018 * S,
    matBrass,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const gaugeDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [L.rGauge * 0.92, -0.032 * S],
    [L.rGauge, -0.018 * S],
    [L.rGauge, 0.024 * S],
    [L.rGauge * 0.88, 0.034 * S],
    [0, 0.034 * S]
  ], 16));
  const gaugeDrum = markNamedPart(makeMesh('lamp_depth_gauge', gaugeDrumGeo, matBrass));
  gaugeDrum.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
  gaugeDrum.rotation.x = Math.PI * 0.5;
  animGroup.add(gaugeDrum);
  gaugeDrumGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_lure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3A4A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let t = 0; t < 12; t++) {
      const a = (t / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
      ctx2d.lineWidth = t % 3 === 0 ? 7 : 4;
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3A4A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEPTH', cx, cy + r * 0.48, w * 0.52);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08 });
  mountSurfaceDecal('lamp_gauge_face', gaugeDrum, matGaugeDecal, [L.rGauge * 1.54, L.rGauge * 1.54], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side valve handwheel on opposite side of gauge drum
  const valveRim = makeMesh('lamp_valve_wheel', new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 14), matCoral);
  valveRim.position.set(L.gaugeX + L.rGauge + 0.018 * S, L.gaugeY, L.gaugeZ);
  valveRim.rotation.y = Math.PI * 0.5;
  animGroup.add(valveRim);
  makeStrutBetween(
    'lamp_valve_stem',
    [L.gaugeX + L.rGauge * 0.65, L.gaugeY, L.gaugeZ],
    [L.gaugeX + L.rGauge + 0.024 * S, L.gaugeY, L.gaugeZ],
    0.011 * S,
    matBrass,
    { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );

  // 4. Optional Asymmetric Barnacle & Sea-Coral Plinth Cluster
  if (L.hasBarnacleCluster) {
    const barnacleSpecs = [
      { x: -0.18 * S, y: 0.15 * S, z: 0.14 * S, r: 0.056 * S, h: 0.075 * S },
      { x: -0.22 * S, y: 0.09 * S, z: 0.06 * S, r: 0.044 * S, h: 0.058 * S },
      { x: -0.11 * S, y: 0.18 * S, z: 0.19 * S, r: 0.036 * S, h: 0.048 * S },
      { x: 0.17 * S, y: 0.14 * S, z: -0.15 * S, r: 0.046 * S, h: 0.062 * S }
    ];
    for (let i = 0; i < barnacleSpecs.length; i++) {
      const bs = barnacleSpecs[i];
      const bGeo = makeLatheProfile([
        [0, 0],
        [bs.r, 0],
        [bs.r * 0.86, bs.h * 0.55],
        [bs.r * 0.52, bs.h],
        [bs.r * 0.24, bs.h * 0.85],
        [0, bs.h * 0.78]
      ], 9);
      const bMesh = makeMesh(`lamp_barnacle_${i + 1}`, bGeo, matCoral);
      bMesh.position.set(bs.x, bs.y, bs.z);
      bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      animGroup.add(bMesh);
      bGeo.dispose();
    }

    const kelpGeo = makeSmoothBlob(0.052 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 19
    });
    const kelpMesh = markNamedPart(makeMesh('lamp_coral_tuft', kelpGeo, matCoral));
    kelpMesh.position.set(-0.16 * S, 0.20 * S, -0.11 * S);
    animGroup.add(kelpMesh);
    kelpGeo.dispose();
  }

  // 5. Stalk Tip Cap & Swivel Shackle Bridge
  const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [0.036 * S, -0.025 * S],
    [0.044 * S, 0.008 * S],
    [0.028 * S, 0.032 * S],
    [0, 0.038 * S]
  ], 12));
  const tipCap = markNamedPart(makeMesh('lamp_stalk_tip_cap', tipCapGeo, matBrass));
  tipCap.position.set(0, L.tipY, L.tipZ);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  const upperShackle = makeMesh('lamp_upper_shackle', new THREE.TorusGeometry(0.028 * S, 0.0085 * S, 8, 14), matBrass);
  upperShackle.position.set(0, L.tipY - 0.038 * S, L.tipZ);
  animGroup.add(upperShackle);

  // 6. Articulated Hanging Esca Lantern (Zeroed lure_pivot -> lure_sway_offset)
  const lurePivot = markNamedPart(mountPivotAtLocal('lure_pivot', animGroup, [0, L.lurePivotY, L.tipZ], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
  }));
  const lureOffset = makeOffsetGroup(lurePivot, 'lure_sway_offset', { rot: [0, 0, 0] });

  const bailRing = makeMesh('lure_bail_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14), matBrass);
  bailRing.position.set(0, 0.005 * S, 0);
  bailRing.rotation.y = Math.PI * 0.5;
  lureOffset.add(bailRing);

  // Brass Diving-Bell Crown Hood
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.125 * S],
    [0.148 * S, -0.125 * S],
    [0.156 * S, -0.105 * S],
    [0.132 * S, -0.068 * S],
    [0.088 * S, -0.032 * S],
    [0.042 * S, -0.016 * S],
    [0, -0.012 * S]
  ], 16));
  const hoodMesh = markNamedPart(makeMesh('lure_crown_hood', hoodGeo, matBrass));
  lureOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Hood rivets
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const hr = makeMesh(`lure_hood_rivet_${i + 1}`, rivetGeo, matStalk);
    hr.position.set(Math.cos(a) * 0.146 * S, -0.102 * S, Math.sin(a) * 0.146 * S);
    lureOffset.add(hr);
  }
  rivetGeo.dispose();

  // Translucent Teardrop Glass Esca Dome
  const bulbGeo = makeLatheProfile([
    [0, -0.435 * S],
    [0.056 * S, -0.420 * S],
    [0.118 * S, -0.355 * S],
    [L.rBulb, -0.265 * S],
    [0.126 * S, -0.165 * S],
    [0.092 * S, -0.112 * S],
    [0, -0.108 * S]
  ], 18);
  const bulbMesh = markNamedPart(makeMesh('lure_glass_bulb', bulbGeo, matGlass, false));
  lureOffset.add(bulbMesh);
  bulbGeo.dispose();

  // Lower Brass Finial Cup
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.515 * S],
    [0.022 * S, -0.495 * S],
    [0.054 * S, -0.452 * S],
    [0.072 * S, -0.415 * S],
    [0, -0.410 * S]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('lure_lower_finial', finialGeo, matBrass));
  lureOffset.add(finialMesh);
  finialGeo.dispose();

  // Curved Anglerfish Jaw-Cage Protective Ribs (controlled by cageRibCount)
  for (let i = 0; i < L.cageRibCount; i++) {
    const ang = (i / L.cageRibCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * 0.132 * S, -0.110 * S, sa * 0.132 * S],
      [ca * 0.168 * S, -0.205 * S, sa * 0.168 * S],
      [ca * 0.172 * S, -0.305 * S, sa * 0.172 * S],
      [ca * 0.124 * S, -0.398 * S, sa * 0.124 * S],
      [ca * 0.052 * S, -0.438 * S, sa * 0.052 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.013 * S, 0.015 * S, 0.013 * S, 0.010 * S, 0.008 * S], 14, 8, { capEnds: true });
    const ribMesh = makeMesh(`lure_cage_rib_${i + 1}`, ribGeo, matStalk);
    lureOffset.add(ribMesh);
    ribGeo.dispose();
  }

  // Hanging Bioluminescent Tendrils under Finial
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const tx = Math.cos(a) * 0.018 * S;
    const tz = Math.sin(a) * 0.018 * S;
    const len = (0.11 + (i % 2) * 0.035) * S;
    const tPts = [
      [tx, -0.485 * S, tz],
      [tx * 1.9, -0.485 * S - len * 0.55, tz * 1.9],
      [tx * 1.2, -0.485 * S - len, tz * 1.2]
    ];
    const tGeo = makeTaperedTube(tPts, [0.007 * S, 0.005 * S, 0.009 * S], 10, 6, { capEnds: true });
    const tMesh = makeMesh(`lure_tendril_${i + 1}`, tGeo, matNodes, false);
    lureOffset.add(tMesh);
    tGeo.dispose();
  }

  // 7. Standard Energy Core Node (core_pivot inside lureOffset)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lureOffset, [0, L.coreLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('lure_esca_core', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRing = makeMesh('lure_core_ring', new THREE.TorusGeometry(L.rCore * 1.26, 0.008 * S, 8, 16), matBrass, false);
  coreRing.rotation.x = Math.PI * 0.35;
  corePivot.add(coreRing);

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', lureOffset, [0, -0.52 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.totalH + 0.036 * S, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, stalkMesh], {
    name: 'col_lamp_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoodMesh, bulbMesh, finialMesh], {
    name: 'col_lamp_lure',
    type: 'sphere',
    parentNode: lureOffset,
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