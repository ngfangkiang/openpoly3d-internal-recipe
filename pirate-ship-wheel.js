// Asset: pirate_ship_wheel | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Captain's wooden ship wheel on carved pedestal with coaxial steering drum, rudder chains, and optional brass compass binnacle.
// Rig: rotary_mechanism (rotor_pivot + gear_pivot around Z, radial_z AO, zeroed rest pose).

export const meta = {
  id: 'pirate_ship_wheel',
  name: 'Captain Ship Wheel',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_helm', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['pirate', 'ship', 'wheel', 'helm', 'nautical', 'maritime', 'compass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    helm_hand_l: 'Left hand grip anchor on wheel rim for helmsman character',
    helm_hand_r: 'Right hand grip anchor on wheel rim for helmsman character',
    top_stack: 'Top center of binnacle hood or rear stanchion for mounting small props or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galleon_oak',
      options: ['galleon_oak', 'royal_mahogany', 'ghost_driftwood']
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
    hasCompassBinnacle: {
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
      label: 'Galleon Captain Helm',
      values: { colorway: 'galleon_oak', accentColor: '', spokeCount: 8, hasCompassBinnacle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sloop Wheel',
      values: { colorway: 'royal_mahogany', accentColor: '', spokeCount: 6, hasCompassBinnacle: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Flagship Helm',
      values: { colorway: 'royal_mahogany', accentColor: '', spokeCount: 10, hasCompassBinnacle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Ghost Helm',
      values: { colorway: 'ghost_driftwood', accentColor: '#00E5FF', spokeCount: 8, hasCompassBinnacle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Deck Tiller Wheel',
      values: { colorway: 'galleon_oak', accentColor: '#FF9E2C', spokeCount: 8, hasCompassBinnacle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pirate_brass_cannon',
    'wooden_ship_barrel',
    'harbor_deck_lantern',
    'nautical_anchor_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galleon_oak', 'royal_mahogany', 'ghost_driftwood'], 'galleon_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
  const hasCompassBinnacle = options.hasCompassBinnacle !== undefined ? Boolean(options.hasCompassBinnacle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, spokeCount, hasCompassBinnacle, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    galleon_oak:     { wood: '#9C6B3F', woodDark: '#6B4423', brass: '#D4A24C', iron: '#3A414A', rope: '#C9A875', glow: '#FF9E2C' },
    royal_mahogany:  { wood: '#7C3828', woodDark: '#4E2118', brass: '#E2B454', iron: '#2F3640', rope: '#D4B684', glow: '#FFCA3A' },
    ghost_driftwood: { wood: '#5C6B73', woodDark: '#3A464E', brass: '#8FA8B2', iron: '#262E36', rope: '#7E8F94', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.galleon_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 0.68 * S;
  const baseD = (hasCompassBinnacle ? 0.88 : 0.56) * S;
  const baseH = 0.075 * S;
  const baseCenterZ = (hasCompassBinnacle ? -0.14 : -0.02) * S;
  const axleY = 0.86 * S;
  const wheelZ = 0.21 * S;
  const frontStanchionZ = 0.09 * S;
  const rearStanchionZ = -0.18 * S;
  const drumZ = -0.045 * S;
  const binnacleZ = -0.39 * S;
  const binnacleTopY = 0.96 * S;
  const stanchionTopY = 0.96 * S;
  const rRim = 0.38 * S;
  const rimTube = 0.036 * S;
  const rHandleTip = 0.54 * S;
  const rHub = 0.095 * S;
  const rDrum = 0.088 * S;
  const rBinnacle = 0.115 * S;
  const rSphere = 0.046 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, baseCenterZ,
    axleY, wheelZ, frontStanchionZ, rearStanchionZ, drumZ,
    binnacleZ, binnacleTopY, stanchionTopY,
    rRim, rimTube, rHandleTip, rHub, rDrum, rBinnacle, rSphere,
    spokeCount, hasCompassBinnacle
  });

  const matWood = makeMat('mat_helm_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_helm_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood', aoAxis: 'radial_z'
  });
  const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matIron = makeMat('mat_helm_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRope = makeMat('mat_helm_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matPortRed = makeMat('mat_binnacle_port', 'secondary_trim', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.08
  });
  const matStbdGreen = makeMat('mat_binnacle_stbd', 'secondary_trim', {
    color: '#3B8C5A', roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_helm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galleon_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_helm_wood) matByName.mat_helm_wood.color.set(p.wood);
    if (matByName.mat_helm_wood_dark) matByName.mat_helm_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
    if (matByName.mat_helm_rope) matByName.mat_helm_rope.color.set(p.rope);
    if (matByName.mat_helm_glow) {
      matByName.mat_helm_glow.color.set(g);
      setDayEmissive(matByName.mat_helm_glow, g, 0.22);
      setNightEmissive(matByName.mat_helm_glow, g, 1.45);
    }
    if (matByName.mat_compass_rose_decal) {
      setDayEmissive(matByName.mat_compass_rose_decal, g, 0.18);
      setNightEmissive(matByName.mat_compass_rose_decal, g, 1.15);
    }
  });

  // 1. Deck Baseplate, Stepped Collar, Anchor Bolts & Asymmetric Coiled Rope
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, 2.4, 0.94);
  const baseMesh = markNamedPart(makeMesh('helm_deck_base', baseGeo, matWoodDark));
  baseMesh.position.set(0, L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = makeRoundedBox(L.baseW - 0.10 * S, 0.028 * S, L.baseD - 0.10 * S, 0.014 * S, 2, 2.5, 0.96);
  const collarMesh = makeMesh('helm_base_collar', collarGeo, matWood);
  collarMesh.position.set(0, L.baseH + 0.010 * S, L.baseCenterZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`helm_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH - 0.004 * S, L.baseCenterZ + sz * (L.baseD * 0.42));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const coilPts = [];
  const coilTurns = 2.4;
  const coilSamples = 28;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * Math.PI * 2 * coilTurns;
    const rad = (0.042 + t * 0.046) * S;
    coilPts.push([
      L.baseW * 0.27 + Math.cos(ang) * rad,
      L.baseH + 0.024 * S + (t > 0.65 ? (t - 0.65) * 0.028 * S : 0),
      L.baseCenterZ + L.baseD * 0.24 + Math.sin(ang) * rad
    ]);
  }
  const ropeCoilGeo = makeTaperedTube(coilPts, 0.016 * S, 28, 7, { capEnds: true });
  const ropeCoil = markNamedPart(makeMesh('helm_deck_rope_coil', ropeCoilGeo, matRope));
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  // 2. Twin Carved Helm Stanchions, Keel Beam, Side Cheek Braces & Rudder Chains
  const stanchionW = 0.24 * S;
  const stanchionH = L.axleY - L.baseH + 0.08 * S;
  const stanchionD = 0.11 * S;
  const frontStanchionGeo = makeRecessedPanel(stanchionW, stanchionH, stanchionD, 0.036 * S, 0.024 * S, 0.014 * S, { upAxis: '+z' });
  const frontStanchion = markNamedPart(makeMesh('helm_stanchion_front', frontStanchionGeo, matWood));
  frontStanchion.position.set(0, L.baseH + stanchionH * 0.5 - 0.01 * S, L.frontStanchionZ);
  animGroup.add(frontStanchion);
  frontStanchionGeo.dispose();

  const rearStanchionGeo = makeRecessedPanel(stanchionW, stanchionH, stanchionD, 0.036 * S, 0.024 * S, 0.014 * S, { upAxis: '-z' });
  const rearStanchion = markNamedPart(makeMesh('helm_stanchion_rear', rearStanchionGeo, matWood));
  rearStanchion.position.set(0, L.baseH + stanchionH * 0.5 - 0.01 * S, L.rearStanchionZ);
  animGroup.add(rearStanchion);
  rearStanchionGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S], [0.095 * S, 0.068 * S], [0.048 * S, 0.088 * S], [0, 0.092 * S]
  ], 14));
  for (const [tag, zPos] of [['front', L.frontStanchionZ], ['rear', L.rearStanchionZ]]) {
    const cap = makeMesh(`helm_bearing_cap_${tag}`, capGeo, matBrass);
    cap.position.set(0, L.baseH + stanchionH - 0.022 * S, zPos);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const keelGeo = makeRoundedBox(0.20 * S, 0.16 * S, (L.frontStanchionZ - L.rearStanchionZ) + 0.04 * S, 0.018 * S, 2, 2.5);
  const keelMesh = makeMesh('helm_pedestal_keel', keelGeo, matWoodDark);
  keelMesh.position.set(0, L.baseH + 0.08 * S, L.drumZ);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const bracePts = [
    [L.rearStanchionZ - 0.02 * S, L.baseH + 0.01 * S],
    [L.frontStanchionZ + 0.02 * S, L.baseH + 0.01 * S],
    [L.frontStanchionZ - 0.01 * S, L.baseH + 0.34 * S],
    [L.drumZ, L.baseH + 0.22 * S],
    [L.rearStanchionZ + 0.01 * S, L.baseH + 0.34 * S]
  ];
  const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracePts, 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const brace = makeMesh(`helm_side_brace_${sgn > 0 ? 'l' : 'r'}`, braceGeo, matBrass);
    brace.position.set(sgn * (stanchionW * 0.5 + 0.004 * S), 0, 0);
    animGroup.add(brace);
  }
  braceGeo.dispose();

  const hawseGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 14);
  hawseGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const hx = sgn * 0.145 * S;
    const hawse = makeMesh(`helm_deck_hawse_${sgn > 0 ? 'l' : 'r'}`, hawseGeo, matBrass);
    hawse.position.set(hx, L.baseH + 0.024 * S, L.drumZ);
    animGroup.add(hawse);

    makeStrutBetween(
      `helm_rudder_chain_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rDrum * 0.88), L.axleY - 0.02 * S, L.drumZ],
      [hx, L.baseH + 0.022 * S, L.drumZ],
      0.012 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  hawseGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_helm_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HELM NO.1', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.38 });
  mountSurfaceDecal('helm_front_plaque', frontStanchion, matPlaqueDecal, [0.14 * S, 0.055 * S], {
    face: '+z',
    offsetUV: [0, -0.10 * S],
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Coaxial Steering Drum (gear_pivot centered at [0, axleY, drumZ])
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.drumZ], {
    role: 'steering_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const drumHalfLen = (L.frontStanchionZ - L.rearStanchionZ) * 0.44;
  const drumGeo = makeLatheProfile([
    [0, -drumHalfLen], [L.rDrum * 1.12, -drumHalfLen], [L.rDrum * 1.12, -drumHalfLen * 0.82],
    [L.rDrum * 0.86, -drumHalfLen * 0.60], [L.rDrum * 0.80, 0],
    [L.rDrum * 0.86, drumHalfLen * 0.60], [L.rDrum * 1.12, drumHalfLen * 0.82],
    [L.rDrum * 1.12, drumHalfLen], [0, drumHalfLen]
  ], 16);
  drumGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(markNamedPart(makeMesh('helm_steering_drum', drumGeo, matWheelWood)));
  drumGeo.dispose();

  const drumWrapGeo = new THREE.TorusGeometry(L.rDrum * 0.90, 0.013 * S, 7, 18);
  for (let w = -2; w <= 2; w++) {
    const wrap = makeMesh(`helm_drum_rope_${w + 3}`, drumWrapGeo, matRope);
    wrap.position.set(0, 0, w * 0.028 * S);
    gearPivot.add(wrap);
  }
  drumWrapGeo.dispose();

  const axleSpanGeo = makeLatheProfile([
    [0, -0.19 * S], [0.036 * S, -0.19 * S], [0.036 * S, 0.24 * S], [0, 0.24 * S]
  ], 12);
  axleSpanGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('helm_axle_shaft', axleSpanGeo, matIron));
  axleSpanGeo.dispose();

  // 4. Hero Ship Wheel Assembly (rotor_pivot centered at [0, axleY, wheelZ], eccentricity = 0%)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'ship_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rRim, L.rimTube, 12, 28);
  rotorPivot.add(markNamedPart(makeMesh('wheel_outer_rim', rimGeo, matWheelWood)));
  rimGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rRim - L.rimTube * 0.72, 0.015 * S, 8, 28);
  rotorPivot.add(makeMesh('wheel_inner_brass_ring', innerRingGeo, matWheelBrass));
  innerRingGeo.dispose();

  const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, L.rimTube * 2.18, 0.008 * S, 1, 2.8));
  for (let s = 0; s < 4; s++) {
    const ang = (s + 0.5) * (Math.PI * 0.5);
    const splice = makeMesh(`wheel_rim_splice_${s + 1}`, spliceGeo, matWheelBrass);
    splice.position.set(Math.cos(ang) * L.rRim, Math.sin(ang) * L.rRim, 0);
    splice.rotation.z = ang;
    rotorPivot.add(splice);
  }
  spliceGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.072 * S], [L.rHub * 0.84, -0.072 * S], [L.rHub, -0.048 * S],
    [L.rHub * 1.04, 0], [L.rHub, 0.048 * S], [L.rHub * 0.86, 0.068 * S],
    [L.rHub * 0.72, 0.082 * S], [0, 0.082 * S]
  ], 18));
  hubGeo.rotateX(Math.PI * 0.5);
  const hubMesh = markNamedPart(makeMesh('wheel_center_hub', hubGeo, matWheelBrass));
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_wheel_hub_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2B1F14',
      primaryColor: '#D4A24C',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.42 });
  mountSurfaceDecal('wheel_hub_emblem', hubMesh, matHubDecal, [L.rHub * 1.24, L.rHub * 1.24], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorPivot
  });

  const spokeGeo = makeLatheProfile([
    [0, L.rHub * 0.72],
    [0.022 * S, L.rHub * 0.72],
    [0.025 * S, L.rHub * 1.18],
    [0.017 * S, L.rRim * 0.46],
    [0.027 * S, L.rRim * 0.64],
    [0.018 * S, L.rRim * 0.84],
    [0.028 * S, L.rRim + L.rimTube * 0.82],
    [0.019 * S, L.rRim + 0.058 * S],
    [0.026 * S, L.rHandleTip - 0.036 * S],
    [0.018 * S, L.rHandleTip - 0.012 * S],
    [0.022 * S, L.rHandleTip],
    [0, L.rHandleTip + 0.008 * S]
  ], 12);

  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i * Math.PI * 2) / L.spokeCount;
    const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matWheelWood);
    spoke.rotation.z = ang;
    rotorPivot.add(spoke);
  }
  spokeGeo.dispose();

  // King Spoke Marker (top spoke at +Y: brass grip collar + glowing nautical finial)
  const kingCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.rRim + 0.024 * S], [0.031 * S, L.rRim + 0.024 * S],
    [0.031 * S, L.rRim + 0.056 * S], [0, L.rRim + 0.056 * S]
  ], 12));
  const kingCollar = markNamedPart(makeMesh('wheel_king_spoke_collar', kingCollarGeo, matWheelBrass));
  rotorPivot.add(kingCollar);
  kingCollarGeo.dispose();

  const kingGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const kingGem = makeMesh('wheel_king_spoke_jewel', kingGemGeo, matGlow, false);
  kingGem.position.set(0, L.rHandleTip + 0.018 * S, 0);
  rotorPivot.add(kingGem);
  kingGemGeo.dispose();

  // 5. Optional Forward Brass Compass Binnacle (structure knob)
  if (L.hasCompassBinnacle) {
    const binBaseY = L.baseH - 0.01 * S;
    const binH = L.binnacleTopY - binBaseY;
    const binnaclePedGeo = makeLatheProfile([
      [0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0.095 * S, 0.09 * S],
      [0.078 * S, binH * 0.45], [0.088 * S, binH * 0.78], [L.rBinnacle, binH * 0.92],
      [L.rBinnacle, binH], [0, binH]
    ], 16);
    const binnaclePed = markNamedPart(makeMesh('binnacle_pedestal', binnaclePedGeo, matWood));
    binnaclePed.position.set(0, binBaseY, L.binnacleZ);
    animGroup.add(binnaclePed);
    binnaclePedGeo.dispose();

    const binRingGeo = new THREE.TorusGeometry(0.092 * S, 0.014 * S, 8, 18);
    binRingGeo.rotateX(Math.PI * 0.5);
    const binRing = makeMesh('binnacle_mid_ring', binRingGeo, matBrass);
    binRing.position.set(0, binBaseY + binH * 0.62, L.binnacleZ);
    animGroup.add(binRing);
    binRingGeo.dispose();

    const sphereGeo = new THREE.SphereGeometry(L.rSphere, 12, 10);
    for (const sgn of [-1, 1]) {
      const sx = sgn * (L.rBinnacle + 0.075 * S);
      const sy = L.binnacleTopY - 0.055 * S;
      makeStrutBetween(
        `binnacle_sphere_arm_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.rBinnacle * 0.72), sy - 0.02 * S, L.binnacleZ],
        [sx, sy, L.binnacleZ],
        0.012 * S,
        matBrass,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      const kBall = makeMesh(`binnacle_kelvin_ball_${sgn > 0 ? 'port' : 'stbd'}`, sphereGeo, sgn > 0 ? matPortRed : matStbdGreen);
      kBall.position.set(sx, sy, L.binnacleZ);
      animGroup.add(kBall);
    }
    sphereGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBinnacle * 1.06, 0], [L.rBinnacle * 1.08, 0.036 * S],
      [L.rBinnacle * 0.94, 0.044 * S], [0, 0.044 * S]
    ], 18));
    const bezelMesh = markNamedPart(makeMesh('binnacle_compass_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.binnacleTopY - 0.008 * S, L.binnacleZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_compass_rose_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#1A242E',
        primaryColor: '#E6C26E',
        accentColor: glowHex
      });
    }, {
      width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('binnacle_compass_rose', bezelMesh, matCompassDecal, [L.rBinnacle * 1.66, L.rBinnacle * 1.66], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const domeGeo = new THREE.SphereGeometry(L.rBinnacle * 0.88, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.46);
    const domeMesh = makeMesh('binnacle_glass_dome', domeGeo, matGlass, false);
    domeMesh.position.set(0, L.binnacleTopY + 0.030 * S, L.binnacleZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBinnacle * 1.12, 0.055 * S, 0.052 * S, 0.014 * S, 1, 2.6));
    const hoodMesh = makeMesh('binnacle_lamp_hood', hoodGeo, matBrass);
    hoodMesh.position.set(0, L.binnacleTopY + 0.068 * S, L.binnacleZ - L.rBinnacle * 0.72);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const lampGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const lampMesh = makeMesh('binnacle_night_lamp', lampGeo, matGlow, false);
    lampMesh.position.set(0, L.binnacleTopY + 0.056 * S, L.binnacleZ - L.rBinnacle * 0.56);
    animGroup.add(lampMesh);
    lampGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('helm_hand_l', rotorPivot, [L.rRim, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('helm_hand_r', rotorPivot, [-L.rRim, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasCompassBinnacle ? L.binnacleTopY + 0.095 * S : L.stanchionTopY + 0.04 * S, L.hasCompassBinnacle ? L.binnacleZ : L.rearStanchionZ],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );

  addAutoCollider([baseMesh, frontStanchion, rearStanchion], {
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
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}