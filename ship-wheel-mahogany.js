// Asset: ship_wheel_mahogany | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'ship_wheel_mahogany',
  name: 'Mahogany Ship Wheel',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_helm', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['pirate', 'nautical', 'ship', 'wheel', 'helm', 'mahogany', 'maritime', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    port_a: 'Rear rudder chain fairlead port for linking deck steering chains or ropes',
    top_stack: 'Pedestal crown or binnacle top anchor for small nautical props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'weathered_galleon', 'ebony_privateer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasBinnacleAndLantern: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Helm',
      values: { colorway: 'royal_mahogany', accentColor: '', wheelRadius: 0.46, spokeCount: 8, hasBinnacleAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sloop Wheel',
      values: { colorway: 'weathered_galleon', accentColor: '', wheelRadius: 0.36, spokeCount: 6, hasBinnacleAndLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Flagship Helm',
      values: { colorway: 'royal_mahogany', accentColor: '#FFCA3A', wheelRadius: 0.56, spokeCount: 10, hasBinnacleAndLantern: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Privateer',
      values: { colorway: 'ebony_privateer', accentColor: '#FF9E2C', wheelRadius: 0.48, spokeCount: 8, hasBinnacleAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Bare Helm',
      values: { colorway: 'weathered_galleon', accentColor: '#00E5FF', wheelRadius: 0.52, spokeCount: 6, hasBinnacleAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_ship_cannon',
    'brass_ship_compass',
    'harbor_mooring_bollard',
    'wooden_rum_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'weathered_galleon', 'ebony_privateer'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.36, 0.56, 0.46);
  const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
  const hasBinnacleAndLantern = options.hasBinnacleAndLantern !== undefined ? Boolean(options.hasBinnacleAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasBinnacleAndLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany:    { wood: '#6E2E1C', woodDark: '#4B1D12', brass: '#D8A444', iron: '#363C45', rope: '#C9B182', glow: '#FF9E2C' },
    weathered_galleon: { wood: '#7C4B2E', woodDark: '#56331F', brass: '#C49648', iron: '#434952', rope: '#BFA97E', glow: '#FFBE42' },
    ebony_privateer:   { wood: '#4A241E', woodDark: '#2E1512', brass: '#E2B450', iron: '#2A2F38', rope: '#B8A074', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.78 * S;
  const plinthH = 0.085 * S;
  const plinthD = 0.66 * S;
  const collarH = 0.045 * S;
  const deckTopY = plinthH + collarH - 0.010 * S;
  const rRim = wheelRadius * S;
  const rimTubeW = 0.044 * S;
  const rimTubeD = 0.052 * S;
  const handleLen = 0.145 * S;
  const rWheelTip = rRim + handleLen;
  const rHub = 0.115 * S;
  const axleY = Math.max(0.84 * S, deckTopY + rWheelTip + 0.065 * S);
  const pedW = 0.28 * S;
  const pedD = 0.26 * S;
  const pedTopY = axleY + 0.145 * S;
  const pedH = pedTopY - (deckTopY - 0.02 * S);
  const wheelZ = 0.215 * S;
  const rAxle = 0.042 * S;
  const drumY = deckTopY + 0.24 * S;
  const drumZ = -pedD * 0.5 - 0.075 * S;
  const rDrum = 0.068 * S;
  const rBinnacle = 0.092 * S;
  const binnacleZ = -0.025 * S;
  const rLantern = 0.056 * S;
  const lanternX = -(pedW * 0.5 + 0.125 * S);
  const lanternY = axleY - 0.16 * S;
  const lanternZ = -0.045 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, collarH, deckTopY,
    rRim, rimTubeW, rimTubeD, handleLen, rWheelTip, rHub,
    axleY, pedW, pedD, pedTopY, pedH, wheelZ, rAxle,
    drumY, drumZ, rDrum, rBinnacle, binnacleZ,
    rLantern, lanternX, lanternY, lanternZ,
    spokeCount, hasBinnacleAndLantern
  });

  const weatheringMode = roleProfile.weatheringPreset || 'subtle';
  const matMahogany = makeMat('mat_mahogany_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.62, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.35, weathering: weatheringMode
  });
  const matMahoganyDark = makeMat('mat_mahogany_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: weatheringMode
  });
  const matWheelWood = makeMat('mat_wheel_mahogany', 'wood_natural', {
    color: pal.wood, roughness: 0.58, metalness: 0.04, clearcoat: 0.26, clearcoatRoughness: 0.32,
    aoAxis: 'radial_z', weathering: weatheringMode
  });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matBrass = makeMat('mat_pedestal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_deck_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_binnacle_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38,
    side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_helm_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mahogany_wood) matByName.mat_mahogany_wood.color.set(p.wood);
    if (matByName.mat_wheel_mahogany) matByName.mat_wheel_mahogany.color.set(p.wood);
    if (matByName.mat_mahogany_dark) matByName.mat_mahogany_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_pedestal_brass) matByName.mat_pedestal_brass.color.set(p.brass);
    if (matByName.mat_deck_iron) matByName.mat_deck_iron.color.set(p.iron);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_helm_lantern_glow) {
      matByName.mat_helm_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_helm_lantern_glow, g, 0.24);
      setNightEmissive(matByName.mat_helm_lantern_glow, g, 1.55);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.45);
  const plinthMesh = markNamedPart(makeMesh('helm_deck_plinth', plinthGeo, matMahoganyDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRoundedBox(L.plinthW - 0.085 * S, L.collarH, L.plinthD - 0.085 * S, 0.014 * S, 2, 2.45);
  const collarMesh = markNamedPart(makeMesh('helm_plinth_collar', collarGeo, matMahogany));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.010 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const deckBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.020 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, deckBoltGeo, matIron);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH + 0.005 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  deckBoltGeo.dispose();

  const plaqueDecalMat = makeCanvasDecal('mat_helm_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B450';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D78C';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HELM  NO. I', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.38 });
  mountSurfaceDecal('helm_plinth_plaque', collarMesh, plaqueDecalMat, [0.22 * S, 0.034 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, 2, 2.45, 0.86);
  const pedMesh = markNamedPart(makeMesh('helm_pedestal', pedGeo, matMahogany));
  pedMesh.position.set(0, L.deckTopY - 0.02 * S + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.96, 0.042 * S, L.pedD * 0.96, 0.012 * S, 2, 2.5));
  const pedCap = markNamedPart(makeMesh('helm_pedestal_cap', pedCapGeo, matBrass));
  pedCap.position.set(0, L.pedTopY + 0.010 * S, 0);
  animGroup.add(pedCap);
  pedCapGeo.dispose();

  const buttressPts = [
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.11 * S, L.pedH * 0.42],
    [0.06 * S, L.pedH * 0.82],
    [-0.06 * S, L.pedH * 0.82],
    [-0.11 * S, L.pedH * 0.42]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.046 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const bt = markNamedPart(makeMesh(`helm_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matMahoganyDark));
    bt.position.set(sx * (L.pedW * 0.5 + 0.012 * S), L.deckTopY - 0.012 * S, 0);
    animGroup.add(bt);
  }
  buttressGeo.dispose();

  const bearingGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.092 * S, 0.018 * S], [0.064 * S, 0.028 * S],
    [0.056 * S, 0.082 * S], [L.rAxle, 0.092 * S], [L.rAxle, 0.165 * S], [0, 0.165 * S]
  ], 18);
  const bearingMesh = markNamedPart(makeMesh('helm_axle_bearing', bearingGeo, matBrass));
  bearingMesh.rotation.x = Math.PI * 0.5;
  bearingMesh.position.set(0, L.axleY, L.pedD * 0.5 * 0.82);
  animGroup.add(bearingMesh);
  bearingGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -0.115 * S], [L.rDrum * 1.18, -0.115 * S], [L.rDrum * 1.18, -0.095 * S],
    [L.rDrum, -0.088 * S], [L.rDrum, 0.088 * S],
    [L.rDrum * 1.18, 0.095 * S], [L.rDrum * 1.18, 0.115 * S], [0, 0.115 * S]
  ], 16);
  const drumMesh = markNamedPart(makeMesh('rudder_chain_drum', drumGeo, matMahoganyDark));
  drumMesh.rotation.z = Math.PI * 0.5;
  drumMesh.position.set(0, L.drumY, L.drumZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const drumWrapGeo = wrapRibbonOnSurface(L.rDrum + 0.006 * S, -0.082 * S, 0.082 * S, {
    turns: 5, samples: 44, thickness: 0.014 * S, width: 0.016 * S, embed: 0.004 * S, profile: 'round'
  });
  const drumWrap = makeMesh('rudder_drum_rope', drumWrapGeo, matRope);
  drumWrap.rotation.z = Math.PI * 0.5;
  drumWrap.position.set(0, L.drumY, L.drumZ);
  animGroup.add(drumWrap);
  drumWrapGeo.dispose();

  const fairleadGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, 0.022 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    makeStrutBetween(`drum_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * 0.105 * S, L.drumY, -L.pedD * 0.42], [sx * 0.115 * S, L.drumY, L.drumZ], 0.018 * S, matBrass, {
      parent: animGroup, embed: 0.022 * S
    });
    const flX = sx * 0.125 * S;
    const flZ = -L.plinthD * 0.5 + 0.105 * S;
    const fl = makeMesh(`deck_fairlead_${sx > 0 ? 'l' : 'r'}`, fairleadGeo, matIron);
    fl.position.set(flX, L.deckTopY - 0.006 * S, flZ);
    animGroup.add(fl);
    makeStrutBetween(`rudder_rope_${sx > 0 ? 'l' : 'r'}`, [sx * 0.068 * S, L.drumY - 0.03 * S, L.drumZ], [flX, L.deckTopY + 0.012 * S, flZ], 0.011 * S, matRope, {
      parent: animGroup, embed: 0.015 * S
    });
  }
  fairleadGeo.dispose();

  const coilPts = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const ang = t * Math.PI * 4.5;
    const rC = (0.028 + t * 0.052) * S;
    coilPts.push([0.24 * S + Math.cos(ang) * rC, L.deckTopY + 0.012 * S + t * 0.008 * S, 0.08 * S + Math.sin(ang) * rC]);
  }
  const ropeCoilGeo = makeTaperedTube(coilPts, 0.013 * S, 28, 7, { profile: 'round' });
  const ropeCoil = markNamedPart(makeMesh('deck_rope_coil', ropeCoilGeo, matRope));
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'helm_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'z' }
  }));
  const wheelOffset = makeOffsetGroup(rotorPivot, 'wheel_turn_offset', { rot: [0, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.062 * S], [L.rHub * 0.78, -0.062 * S], [L.rHub * 0.96, -0.042 * S],
    [L.rHub, -0.015 * S], [L.rHub, 0.022 * S],
    [L.rHub * 0.90, 0.048 * S], [L.rHub * 0.78, 0.064 * S], [0, 0.064 * S]
  ], 24);
  const hubMesh = markNamedPart(makeMesh('wheel_center_hub', hubGeo, matWheelWood));
  hubMesh.rotation.x = Math.PI * 0.5;
  wheelOffset.add(hubMesh);
  hubGeo.dispose();

  const hubPlateR = L.rHub * 0.74;
  const hubPlatePts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    hubPlatePts.push([Math.cos(a) * hubPlateR, Math.sin(a) * hubPlateR]);
  }
  const hubPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hubPlatePts, 0.022 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 2
  }));
  const hubPlate = markNamedPart(makeMesh('wheel_hub_brass_cap', hubPlateGeo, matWheelBrass));
  hubPlate.position.set(0, 0, 0.062 * S);
  wheelOffset.add(hubPlate);
  hubPlateGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_wheel_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B1A12', primaryColor: '#E6B84C', accentColor: '#FFF2CC'
    });
  }, { width: 512, height: 512, roughness: 0.28, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('wheel_hub_compass_emblem', hubPlate, matCompassDecal, [hubPlateR * 1.72, hubPlateR * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: wheelOffset
  });

  const rimSegs = 40;
  const outerRimPts = [];
  const innerRingPts = [];
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    outerRimPts.push([Math.cos(a) * L.rRim, Math.sin(a) * L.rRim, 0]);
    innerRingPts.push([Math.cos(a) * (L.rRim - L.rimTubeW * 0.62), Math.sin(a) * (L.rRim - L.rimTubeW * 0.62), 0]);
  }
  const outerRimGeo = makeTaperedTube(outerRimPts, L.rimTubeW * 0.62, rimSegs, 10, {
    closed: true, profile: 'rect', aspect: L.rimTubeD / L.rimTubeW, squareness: 0.62, normalHint: [0, 0, 1]
  });
  const outerRimMesh = markNamedPart(makeMesh('wheel_mahogany_rim', outerRimGeo, matWheelWood));
  wheelOffset.add(outerRimMesh);
  outerRimGeo.dispose();

  const innerRingGeo = makeTaperedTube(innerRingPts, 0.013 * S, rimSegs, 8, {
    closed: true, profile: 'rect', aspect: 1.55, squareness: 0.72, normalHint: [0, 0, 1]
  });
  const innerRingMesh = markNamedPart(makeMesh('wheel_brass_inner_ring', innerRingGeo, matWheelBrass));
  wheelOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  const spokeStart = L.rHub * 0.72;
  const spokeTotal = L.rWheelTip - spokeStart;
  const rimLocalY = L.rRim - spokeStart;
  const spokeGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.032 * S],
    [0.015 * S, 0.075 * S],
    [0.021 * S, rimLocalY * 0.52],
    [0.015 * S, rimLocalY - 0.045 * S],
    [0.023 * S, rimLocalY - 0.012 * S],
    [0.023 * S, rimLocalY + 0.022 * S],
    [0.014 * S, rimLocalY + 0.052 * S],
    [0.022 * S, spokeTotal - 0.048 * S],
    [0.019 * S, spokeTotal - 0.014 * S],
    [0.010 * S, spokeTotal],
    [0, spokeTotal]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.027 * S, 0], [0.028 * S, 0.026 * S], [0.023 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const kingSleeveGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S], [0.022 * S, 0.052 * S], [0.025 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);

  for (let i = 0; i < L.spokeCount; i++) {
    const ang = Math.PI * 0.5 + (i / L.spokeCount) * Math.PI * 2;
    const spokeGrp = new THREE.Group();
    spokeGrp.name = `wheel_spoke_grp_${i + 1}`;
    spokeGrp.rotation.z = ang - Math.PI * 0.5;

    const spMesh = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matWheelWood);
    spMesh.position.set(0, spokeStart, 0);
    spokeGrp.add(spMesh);

    const hubFer = makeMesh(`wheel_hub_ferrule_${i + 1}`, ferruleGeo, matWheelBrass);
    hubFer.position.set(0, L.rHub * 0.90, 0);
    spokeGrp.add(hubFer);

    const rimFer = makeMesh(`wheel_rim_ferrule_${i + 1}`, ferruleGeo, matWheelBrass);
    rimFer.position.set(0, L.rRim + L.rimTubeW * 0.42, 0);
    spokeGrp.add(rimFer);

    if (i === 0) {
      const kingCollar = markNamedPart(makeMesh('wheel_king_spoke_collar', kingSleeveGeo, matWheelBrass));
      kingCollar.position.set(0, L.rRim + 0.055 * S, 0);
      spokeGrp.add(kingCollar);
    }
    wheelOffset.add(spokeGrp);
  }
  spokeGeo.dispose(); ferruleGeo.dispose(); kingSleeveGeo.dispose();

  const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, L.rimTubeD + 0.014 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.25 + (i / 4) * Math.PI * 2;
    const sp = makeMesh(`wheel_rim_splice_${i + 1}`, spliceGeo, matWheelBrass);
    sp.position.set(Math.cos(a) * L.rRim, Math.sin(a) * L.rRim, 0);
    sp.rotation.z = a + Math.PI * 0.5;
    wheelOffset.add(sp);
  }
  spliceGeo.dispose();

  if (L.hasBinnacleAndLantern) {
    const binnBaseY = L.pedTopY + 0.026 * S;
    const binnStandGeo = makeLatheProfile([
      [0, 0], [L.rBinnacle * 1.05, 0], [L.rBinnacle * 0.95, 0.024 * S],
      [L.rBinnacle * 0.72, 0.048 * S], [L.rBinnacle * 0.88, 0.078 * S],
      [L.rBinnacle * 0.88, 0.095 * S], [0, 0.095 * S]
    ], 20);
    const binnStand = markNamedPart(makeMesh('binnacle_brass_stand', binnStandGeo, matBrass));
    binnStand.position.set(0, binnBaseY, L.binnacleZ);
    animGroup.add(binnStand);
    binnStandGeo.dispose();

    const dialDiscGeo = makeLatheProfile([
      [0, 0], [L.rBinnacle * 0.74, 0], [L.rBinnacle * 0.74, 0.014 * S], [0, 0.014 * S]
    ], 18);
    const dialDisc = markNamedPart(makeMesh('binnacle_compass_base', dialDiscGeo, matGlow, false));
    dialDisc.position.set(0, binnBaseY + 0.092 * S, L.binnacleZ);
    animGroup.add(dialDisc);
    dialDiscGeo.dispose();

    const matBinnacleDial = makeCanvasDecal('mat_binnacle_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#FFF5DC', primaryColor: '#2A1D14', accentColor: '#C93B4B'
      });
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('binnacle_compass_dial', dialDisc, matBinnacleDial, [L.rBinnacle * 1.38, L.rBinnacle * 1.38], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const domeGeo = new THREE.SphereGeometry(L.rBinnacle * 0.82, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const domeMesh = markNamedPart(makeMesh('binnacle_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, binnBaseY + 0.096 * S, L.binnacleZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const hoodGeo = new THREE.SphereGeometry(L.rBinnacle * 0.92, 16, 10, Math.PI * 0.22, Math.PI * 1.56, 0, Math.PI * 0.56);
    const hoodMesh = markNamedPart(makeMesh('binnacle_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, binnBaseY + 0.096 * S, L.binnacleZ);
    hoodMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.012 * S, 0.018 * S], [0.018 * S, 0.036 * S], [0, 0.052 * S]
    ], 10);
    const finial = makeMesh('binnacle_crown_finial', finialGeo, matBrass);
    finial.position.set(0, binnBaseY + 0.096 * S + L.rBinnacle * 0.88, L.binnacleZ);
    animGroup.add(finial);
    finialGeo.dispose();

    makeStrutBetween('lantern_bracket_arm', [-L.pedW * 0.44, L.lanternY + 0.115 * S, L.lanternZ], [L.lanternX, L.lanternY + 0.115 * S, L.lanternZ], 0.014 * S, matIron, {
      parent: animGroup, embed: 0.022 * S
    });
    makeStrutBetween('lantern_bracket_brace', [-L.pedW * 0.44, L.lanternY + 0.02 * S, L.lanternZ], [L.lanternX + 0.035 * S, L.lanternY + 0.115 * S, L.lanternZ], 0.011 * S, matIron, {
      parent: animGroup, embed: 0.020 * S
    });

    const lantCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.78, 0.038 * S], [0.016 * S, 0.058 * S], [0, 0.064 * S]
    ], 12);
    const lantTop = markNamedPart(makeMesh('side_lantern_cap', lantCapGeo, matBrass));
    lantTop.position.set(L.lanternX, L.lanternY + 0.052 * S, L.lanternZ);
    animGroup.add(lantTop);
    lantCapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, -0.028 * S], [0.022 * S, -0.028 * S], [L.rLantern * 1.05, 0], [L.rLantern * 1.05, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const lantBase = makeMesh('side_lantern_base', lantBaseGeo, matBrass);
    lantBase.position.set(L.lanternX, L.lanternY - 0.058 * S, L.lanternZ);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantCoreGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.56, 0.008 * S], [L.rLantern * 0.62, 0.052 * S], [L.rLantern * 0.44, 0.092 * S], [0, 0.098 * S]
    ], 12);
    const lantCore = markNamedPart(makeMesh('side_lantern_flame', lantCoreGeo, matGlow, false));
    lantCore.position.set(L.lanternX, L.lanternY - 0.044 * S, L.lanternZ);
    animGroup.add(lantCore);
    lantCoreGeo.dispose();

    const lantGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.80, 0.096 * S, 12);
    const lantGlass = makeMesh('side_lantern_glass', lantGlassGeo, matGlass, false);
    lantGlass.position.set(L.lanternX, L.lanternY + 0.004 * S, L.lanternZ);
    animGroup.add(lantGlass);
    lantGlassGeo.dispose();
  }

  addSocket('port_a', animGroup, [0, L.drumY, L.drumZ - L.rDrum - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.hasBinnacleAndLantern ? L.pedTopY + 0.026 * S + 0.148 * S + L.rBinnacle * 0.88 : L.pedTopY + 0.032 * S, L.hasBinnacleAndLantern ? L.binnacleZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_helm_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_helm_wheel',
    type: 'capsule',
    parentNode: rotorPivot,
    axis: 'z',
    layer: 'mechanism'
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