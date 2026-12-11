// Asset: rusted_portcullis_chain_winch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rusted_portcullis_chain_winch',
  name: 'Rusted Portcullis Chain Winch',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'trigger_switch', 'customizable_colorway'],
  sceneTags: ['dungeon', 'winch', 'portcullis', 'chain', 'rusted', 'medieval', 'mechanism', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the winch arch or upper beam for stacking oil cans, torches, or small props',
    slot_1: 'Rear forged chain shackle anchor for linking portcullis chains or hanging weights',
    slot_2: 'Front stone plinth ledge for dungeon keys, lanterns, or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_iron',
      options: ['rusted_iron', 'crypt_bronze', 'citadel_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasGuideArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windAmount: {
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
      label: 'Rusted Dungeon Winch',
      values: { colorway: 'rusted_iron', accentColor: '', frameWidth: 0.98, hasGuideArch: true, windAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Top Winch',
      values: { colorway: 'rusted_iron', accentColor: '', frameWidth: 0.80, hasGuideArch: false, windAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Gate Winch',
      values: { colorway: 'citadel_steel', accentColor: '', frameWidth: 1.25, hasGuideArch: true, windAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Crypt Watch Night Winch',
      values: { colorway: 'crypt_bronze', accentColor: '#00E5FF', frameWidth: 1.00, hasGuideArch: true, windAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Engaged Rampart Winch',
      values: { colorway: 'citadel_steel', accentColor: '#FF9E2C', frameWidth: 1.15, hasGuideArch: false, windAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_portcullis_gate',
    'dungeon_wall_torch',
    'heavy_chain_coil',
    'stone_gatehouse_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_iron', 'crypt_bronze', 'citadel_steel'], 'rusted_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.80, 1.25, 0.98);
  const hasGuideArch = options.hasGuideArch !== undefined ? Boolean(options.hasGuideArch) : true;
  const windAmount = clamp(options.windAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasGuideArch, windAmount, nightMode, scale: scaleVal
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
    rusted_iron:   { stone: '#6E747E', wood: '#6F4A2E', rust: '#6A4232', iron: '#3A4048', brass: '#C69444', glow: '#FF9E2C' },
    crypt_bronze:  { stone: '#5A626E', wood: '#504036', rust: '#4D5A56', iron: '#2F3540', brass: '#B68646', glow: '#00E5FF' },
    citadel_steel: { stone: '#7C848F', wood: '#895B36', rust: '#525B68', iron: '#3E4754', brass: '#D6A44C', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = (frameWidth + 0.18) * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.78 * S;
  const cheekSpan = frameWidth * 0.76 * S;
  const cheekX = cheekSpan * 0.5;
  const cheekThick = 0.11 * S;
  const cheekH = 0.76 * S;
  const cheekBaseD = 0.62 * S;
  const cheekTopD = 0.24 * S;
  const drumY = plinthH + cheekH * 0.68;
  const drumLen = cheekSpan - cheekThick - 0.04 * S;
  const rDrum = 0.125 * S;
  const rFlange = 0.195 * S;
  const rRatchet = 0.22 * S;
  const rAxle = 0.042 * S;
  const archTopY = plinthH + cheekH + 0.34 * S;
  const leverX = cheekX + cheekThick * 0.5 + 0.042 * S;
  const leverY = plinthH + cheekH * 0.42;
  const leverZ = 0.21 * S;
  const crankX = cheekX + cheekThick * 0.5 + 0.135 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, cheekSpan, cheekX, cheekThick, cheekH,
    cheekBaseD, cheekTopD, drumY, drumLen, rDrum, rFlange, rRatchet, rAxle,
    archTopY, leverX, leverY, leverZ, crankX, hasGuideArch
  });

  const matStone = makeMat('mat_winch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_winch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matRust = makeMat('mat_winch_rust', 'primary_surface', {
    color: pal.rust, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.74, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_winch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matDrumMetal = makeMat('mat_winch_drum_metal', 'metal_hardware', {
    color: pal.rust, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x', microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_winch_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_winch_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_winch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_winch_stone) matByName.mat_winch_stone.color.set(p.stone);
    if (matByName.mat_winch_wood) matByName.mat_winch_wood.color.set(p.wood);
    if (matByName.mat_winch_rust) matByName.mat_winch_rust.color.set(p.rust);
    if (matByName.mat_winch_iron) matByName.mat_winch_iron.color.set(p.iron);
    if (matByName.mat_winch_drum_metal) matByName.mat_winch_drum_metal.color.set(p.rust);
    if (matByName.mat_winch_brass) matByName.mat_winch_brass.color.set(p.brass);
    if (matByName.mat_winch_glow) {
      matByName.mat_winch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_winch_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_winch_glow, gHex, 1.45);
    }
  });

  const plinthLowerH = L.plinthH * 0.58;
  const plinthUpperH = L.plinthH * 0.42;
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.plinthW, plinthLowerH, L.plinthD, 0.022 * S, 1, roleProfile.smoothness, 0.96)
  ));
  const plinthLower = markNamedPart(makeMesh('winch_stone_plinth', plinthLowerGeo, matStone));
  plinthLower.position.set(0, plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.plinthW - 0.07 * S, plinthUpperH + 0.01 * S, L.plinthD - 0.07 * S, 0.016 * S, 1, roleProfile.smoothness, 0.97)
  ));
  const plinthUpper = makeMesh('winch_stone_cap', plinthUpperGeo, matStone);
  plinthUpper.position.set(0, plinthLowerH + plinthUpperH * 0.5 - 0.005 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.006 * S, 1, 2.6));
  const hexBoltGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.024 * S, 6);
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ax = sx * (L.plinthW * 0.5 - 0.095 * S);
      const az = sz * (L.plinthD * 0.5 - 0.095 * S);
      const plate = makeMesh(`plinth_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matIron);
      plate.position.set(ax, L.plinthH + 0.006 * S, az);
      animGroup.add(plate);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hexBoltGeo, matBrass);
      bolt.position.set(ax, L.plinthH + 0.024 * S, az);
      animGroup.add(bolt);
    }
  }
  anchorPlateGeo.dispose();

  const cheekPts = [
    [-L.cheekBaseD * 0.5, 0],
    [L.cheekBaseD * 0.5, 0],
    [L.cheekTopD * 0.5 + 0.05 * S, L.cheekH * 0.64],
    [L.cheekTopD * 0.5, L.cheekH],
    [-L.cheekTopD * 0.5, L.cheekH],
    [-L.cheekTopD * 0.5 - 0.05 * S, L.cheekH * 0.64]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.014 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const strapFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.024 * S, 0.08 * S, L.cheekBaseD + 0.026 * S, 0.010 * S, 1, 2.6));
  const strapMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.022 * S, 0.064 * S, L.cheekTopD + 0.14 * S, 0.009 * S, 1, 2.6));
  const pillowCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.036 * S, 0.13 * S, 0.16 * S, 0.018 * S, 2, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`winch_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * L.cheekX, L.plinthH - 0.018 * S, 0);
    animGroup.add(cheek);

    const footStrap = makeMesh(`cheek_foot_strap_${tag}`, strapFootGeo, matRust);
    footStrap.position.set(sx * L.cheekX, L.plinthH + 0.042 * S, 0);
    animGroup.add(footStrap);

    const midStrap = makeMesh(`cheek_mid_strap_${tag}`, strapMidGeo, matRust);
    midStrap.position.set(sx * L.cheekX, L.plinthH + L.cheekH * 0.46, 0);
    animGroup.add(midStrap);

    const pillowCap = markNamedPart(makeMesh(`bearing_cap_${tag}`, pillowCapGeo, matIron));
    pillowCap.position.set(sx * L.cheekX, L.drumY + 0.012 * S, 0);
    animGroup.add(pillowCap);

    for (const bz of [-0.056 * S, 0.056 * S]) {
      const capBolt = makeMesh(`bearing_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, hexBoltGeo, matBrass);
      capBolt.position.set(sx * L.cheekX, L.drumY + 0.082 * S, bz);
      animGroup.add(capBolt);
    }

    for (const rz of [-0.18 * S, 0, 0.18 * S]) {
      const rv = makeMesh(`cheek_rivet_${tag}_${Math.round((rz / S) * 100)}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.014 * S), L.plinthH + 0.042 * S, rz);
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose();
  strapFootGeo.dispose();
  strapMidGeo.dispose();
  pillowCapGeo.dispose();

  const beamW = L.cheekSpan + L.cheekThick * 0.4;
  const frontBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.145 * S, 0.11 * S, 0.014 * S, 1, 2.5));
  const frontBeam = markNamedPart(makeMesh('winch_front_crossbeam', frontBeamGeo, matWood));
  frontBeam.position.set(0, L.plinthH + 0.17 * S, L.cheekBaseD * 0.36);
  animGroup.add(frontBeam);
  frontBeamGeo.dispose();

  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.125 * S, 0.11 * S, 0.014 * S, 1, 2.5));
  const rearBeam = makeMesh('winch_rear_crossbeam', rearBeamGeo, matWood);
  rearBeam.position.set(0, L.plinthH + 0.20 * S, -L.cheekBaseD * 0.34);
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  const topTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW + 0.04 * S, 0.095 * S, 0.13 * S, 0.014 * S, 1, 2.5));
  const topTie = markNamedPart(makeMesh('winch_top_tiebeam', topTieGeo, matRust));
  topTie.position.set(0, L.plinthH + L.cheekH - 0.025 * S, 0);
  animGroup.add(topTie);
  topTieGeo.dispose();

  makeStrutBetween('rear_brace_l', [L.cheekX - 0.03 * S, L.plinthH + 0.20 * S, -L.cheekBaseD * 0.32], [0, L.plinthH + L.cheekH - 0.03 * S, -0.02 * S], 0.028 * S, matIron, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('rear_brace_r', [-L.cheekX + 0.03 * S, L.plinthH + 0.20 * S, -L.cheekBaseD * 0.32], [0, L.plinthH + L.cheekH - 0.03 * S, -0.02 * S], 0.028 * S, matIron, { embed: 0.02 * S, parent: animGroup });

  const matPlaqueDecal = makeCanvasDecal('mat_winch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C69444';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#7A4F38';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#E6B864';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE IV', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#B8894A';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PORTCULLIS WINCH', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('winch_foundry_plaque', frontBeam, matPlaqueDecal, [0.30 * S, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, 0], {
    role: 'winch_drum_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: windAmount
  }));
  const drumOffset = makeOffsetGroup(drumPivot, 'drum_wind_offset', { rot: [windAmount * Math.PI * 1.6, 0, 0] });

  const halfDrum = L.drumLen * 0.5;
  const drumProfile = [
    [0, -halfDrum - 0.03 * S],
    [L.rAxle * 1.15, -halfDrum - 0.03 * S],
    [L.rFlange, -halfDrum],
    [L.rFlange, -halfDrum + 0.036 * S],
    [L.rDrum * 1.04, -halfDrum + 0.044 * S],
    [L.rDrum, -halfDrum * 0.65],
    [L.rDrum * 0.96, 0],
    [L.rDrum, halfDrum * 0.65],
    [L.rDrum * 1.04, halfDrum - 0.044 * S],
    [L.rFlange, halfDrum - 0.036 * S],
    [L.rFlange, halfDrum],
    [L.rAxle * 1.15, halfDrum + 0.03 * S],
    [0, halfDrum + 0.03 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(18, 12));
  const drumMesh = markNamedPart(makeMesh('winch_drum_barrel', drumGeo, matDrumMetal));
  drumMesh.rotation.z = -Math.PI * 0.5;
  drumOffset.add(drumMesh);
  drumGeo.dispose();

  const axleSpan = L.cheekSpan + L.cheekThick + 0.30 * S;
  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, axleSpan, lodSeg(12, 8));
  const axleMesh = makeMesh('winch_main_axle', axleGeo, matIron);
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0.055 * S, 0, 0);
  drumOffset.add(axleMesh);
  axleGeo.dispose();

  const staveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drumLen - 0.08 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const staveCount = 6;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const stave = makeMesh(`drum_rib_${i + 1}`, staveGeo, matIron);
    stave.position.set(0, Math.cos(ang) * (L.rDrum + 0.006 * S), Math.sin(ang) * (L.rDrum + 0.006 * S));
    stave.rotation.x = ang;
    drumOffset.add(stave);
  }
  staveGeo.dispose();

  const coilTurns = 7;
  const coilSpan = L.drumLen * 0.72;
  const rCoil = L.rDrum + 0.028 * S;
  const chainTubePts = [];
  const coilSteps = lodSeg(56, 36);
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * coilTurns * Math.PI * 2;
    const cx = -coilSpan * 0.5 + t * coilSpan;
    const cy = Math.cos(ang) * rCoil;
    const cz = Math.sin(ang) * rCoil;
    chainTubePts.push([cx, cy, cz]);
  }
  const coiledChainGeo = makeTaperedTube(chainTubePts, 0.018 * S, lodSeg(52, 32), 7, { profile: 'round', capEnds: true });
  const coiledChain = markNamedPart(makeMesh('winch_coiled_chain', coiledChainGeo, matDrumMetal));
  drumOffset.add(coiledChain);
  coiledChainGeo.dispose();

  const ratchetPts = makeCogPoints(14, L.rRatchet, L.rRatchet * 0.80, 0.48);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.044 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const ratchetWheel = markNamedPart(makeMesh('winch_ratchet_gear', ratchetGeo, matDrumMetal));
  ratchetWheel.position.set(L.cheekX + L.cheekThick * 0.5 + 0.048 * S, 0, 0);
  drumOffset.add(ratchetWheel);
  ratchetGeo.dispose();

  const brakeCollarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rFlange * 0.76, -0.028 * S],
    [L.rFlange * 0.80, 0],
    [L.rFlange * 0.76, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 10));
  const brakeCollar = makeMesh('winch_brake_collar', brakeCollarGeo, matBrass);
  brakeCollar.rotation.z = -Math.PI * 0.5;
  brakeCollar.position.set(-L.cheekX - L.cheekThick * 0.5 - 0.042 * S, 0, 0);
  drumOffset.add(brakeCollar);
  brakeCollarGeo.dispose();

  const crankArmLen = 0.30 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, crankArmLen, 0.062 * S, 0.010 * S, 1, 2.5));
  const crankArm = markNamedPart(makeMesh('winch_crank_arm', crankArmGeo, matIron));
  crankArm.position.set(L.crankX, crankArmLen * 0.42, 0);
  drumOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankHubGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.062 * S, -0.026 * S],
    [0.056 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  const crankHub = makeMesh('winch_crank_hub', crankHubGeo, matBrass);
  crankHub.rotation.z = -Math.PI * 0.5;
  crankHub.position.set(L.crankX, 0, 0);
  drumOffset.add(crankHub);
  crankHubGeo.dispose();

  const handleLen = 0.19 * S;
  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0.008 * S],
    [0.028 * S, handleLen * 0.35],
    [0.032 * S, handleLen * 0.68],
    [0.022 * S, handleLen * 0.92],
    [0.034 * S, handleLen * 0.96],
    [0, handleLen]
  ], lodSeg(12, 8));
  const crankHandle = markNamedPart(makeMesh('winch_crank_handle', handleGeo, matWood));
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(L.crankX + 0.012 * S, crankArmLen * 0.80, 0);
  drumOffset.add(crankHandle);
  handleGeo.dispose();

  const pawlPivot = markNamedPart(mountPivotAtLocal('pawl_pivot', animGroup, [L.cheekX + L.cheekThick * 0.5 + 0.048 * S, L.drumY + L.rRatchet + 0.045 * S, 0.065 * S], {
    role: 'ratchet_pawl',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 22] }
  }));
  const pawlOffset = makeOffsetGroup(pawlPivot, 'pawl_engage_offset', { rot: [0.16 * (1 - windAmount * 0.4), 0, 0] });
  const pawlPts = [[-0.02 * S, 0.026 * S], [0.11 * S, 0.018 * S], [0.13 * S, -0.028 * S], [0.06 * S, -0.032 * S], [-0.02 * S, -0.022 * S]];
  const pawlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pawlPts, 0.036 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const pawlMesh = makeMesh('winch_ratchet_pawl', pawlGeo, matBrass);
  pawlMesh.rotation.y = Math.PI;
  pawlOffset.add(pawlMesh);
  pawlGeo.dispose();

  const pawlPin = makeMesh('pawl_hinge_pin', hexBoltGeo, matIron);
  pawlPin.rotation.z = Math.PI * 0.5;
  pawlPin.position.set(L.cheekX + L.cheekThick * 0.5 + 0.048 * S, L.drumY + L.rRatchet + 0.045 * S, 0.065 * S);
  animGroup.add(pawlPin);

  const leverQuadrantGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.14 * S, 0.18 * S, 0.010 * S, 1, 2.6));
  const leverQuadrant = makeMesh('brake_lever_quadrant', leverQuadrantGeo, matIron);
  leverQuadrant.position.set(L.leverX - 0.014 * S, L.leverY, L.leverZ);
  animGroup.add(leverQuadrant);
  leverQuadrantGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 35] },
    defaultOpenRatio: windAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-0.32 + windAmount * 0.68, 0, 0] });

  const leverArmH = 0.34 * S;
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, leverArmH, 0.038 * S, 0.007 * S, 1, 2.5));
  const leverArm = markNamedPart(makeMesh('brake_lever_arm', leverArmGeo, matRust));
  leverArm.position.set(0.012 * S, leverArmH * 0.45, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.012 * S],
    [0.032 * S, 0.055 * S],
    [0.028 * S, 0.105 * S],
    [0, 0.118 * S]
  ], lodSeg(12, 8));
  const leverGrip = makeMesh('brake_lever_grip', leverGripGeo, matBrass);
  leverGrip.position.set(0.012 * S, leverArmH * 0.88, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverRuneRing = makeMesh('brake_lever_glow_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14), matGlow, false);
  leverRuneRing.rotation.x = Math.PI * 0.5;
  leverRuneRing.position.set(0.012 * S, leverArmH * 0.89, 0);
  leverOffset.add(leverRuneRing);

  const linkGeo = new THREE.TorusGeometry(0.026 * S, 0.0085 * S, 7, 12);
  const rearChainZ = -L.cheekBaseD * 0.44;
  const shackleY = L.plinthH + 0.18 * S;

  if (L.hasGuideArch) {
    const archLeftPt = [-L.cheekX, L.plinthH + L.cheekH - 0.02 * S, 0];
    const archRightPt = [L.cheekX, L.plinthH + L.cheekH - 0.02 * S, 0];
    const archPts = [
      archLeftPt,
      [-L.cheekX * 0.86, L.archTopY - 0.06 * S, -0.02 * S],
      [0, L.archTopY, -0.03 * S],
      [L.cheekX * 0.86, L.archTopY - 0.06 * S, -0.02 * S],
      archRightPt
    ];
    const archGeo = makeTaperedTube(archPts, 0.038 * S, lodSeg(24, 14), 8, { profile: 'rect', squareness: 0.72, capEnds: true });
    const archMesh = markNamedPart(makeMesh('winch_guide_arch', archGeo, matRust));
    animGroup.add(archMesh);
    archGeo.dispose();

    const crownBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.17 * S, 0.016 * S, 1, 2.4));
    const crownBlock = markNamedPart(makeMesh('arch_pulley_housing', crownBlockGeo, matIron));
    crownBlock.position.set(0, L.archTopY, -0.03 * S);
    animGroup.add(crownBlock);
    crownBlockGeo.dispose();

    const rSheave = 0.072 * S;
    const sheaveGeo = makeLatheProfile([
      [0, -0.026 * S],
      [rSheave, -0.026 * S],
      [rSheave * 0.76, 0],
      [rSheave, 0.026 * S],
      [0, 0.026 * S]
    ], lodSeg(16, 10));
    const sheaveWheel = makeMesh('arch_pulley_sheave', sheaveGeo, matBrass);
    sheaveWheel.rotation.z = -Math.PI * 0.5;
    sheaveWheel.position.set(0, L.archTopY - 0.045 * S, -0.03 * S);
    animGroup.add(sheaveWheel);
    sheaveGeo.dispose();

    const riseCount = 7;
    for (let i = 0; i < riseCount; i++) {
      const t = (i + 0.5) / riseCount;
      const ly = L.drumY + L.rDrum * 0.7 + t * (L.archTopY - 0.07 * S - (L.drumY + L.rDrum * 0.7));
      const lz = -L.rDrum * 0.65 * (1 - t) - 0.03 * S * t;
      const link = makeMesh(`chain_rise_${i + 1}`, linkGeo, matIron);
      link.position.set(0, ly, lz);
      link.rotation.y = (i % 2) * (Math.PI * 0.5);
      animGroup.add(link);
    }

    const dropCount = 14;
    for (let i = 0; i < dropCount; i++) {
      const t = i / (dropCount - 1);
      const ly = (L.archTopY - 0.08 * S) * (1 - t) + (shackleY + 0.06 * S) * t;
      const lz = -0.06 * S * (1 - t) + rearChainZ * t;
      const link = makeMesh(`chain_drop_${i + 1}`, linkGeo, matIron);
      link.position.set(0, ly, lz);
      link.rotation.y = (i % 2) * (Math.PI * 0.5);
      animGroup.add(link);
    }
  } else {
    const rollerGeo = makeLatheProfile([
      [0, -0.10 * S],
      [0.052 * S, -0.10 * S],
      [0.038 * S, 0],
      [0.052 * S, 0.10 * S],
      [0, 0.10 * S]
    ], lodSeg(14, 10));
    const rearRoller = markNamedPart(makeMesh('rear_chain_roller', rollerGeo, matBrass));
    rearRoller.rotation.z = -Math.PI * 0.5;
    rearRoller.position.set(0, L.drumY - 0.06 * S, rearChainZ + 0.04 * S);
    animGroup.add(rearRoller);
    rollerGeo.dispose();

    const dropCount = 9;
    for (let i = 0; i < dropCount; i++) {
      const t = i / (dropCount - 1);
      const ly = (L.drumY - 0.06 * S) * (1 - t) + (shackleY + 0.06 * S) * t;
      const link = makeMesh(`chain_drop_${i + 1}`, linkGeo, matIron);
      link.position.set(0, ly, rearChainZ);
      link.rotation.y = (i % 2) * (Math.PI * 0.5);
      animGroup.add(link);
    }
  }
  linkGeo.dispose();

  const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.044 * S, 0.012 * S, 1, 2.4));
  const shackle = markNamedPart(makeMesh('portcullis_chain_shackle', shackleGeo, matRust));
  shackle.position.set(0, shackleY, rearChainZ);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const lanternX = -L.cheekX - L.cheekThick * 0.5 - 0.115 * S;
  const lanternY = L.plinthH + L.cheekH * 0.72;
  const lanternZ = 0.09 * S;
  makeStrutBetween('lantern_bracket_arm', [-L.cheekX - L.cheekThick * 0.45, lanternY + 0.095 * S, lanternZ], [lanternX, lanternY + 0.095 * S, lanternZ], 0.014 * S, matIron, { embed: 0.015 * S, parent: animGroup });
  makeStrutBetween('lantern_bracket_brace', [-L.cheekX - L.cheekThick * 0.45, lanternY - 0.02 * S, lanternZ], [lanternX + 0.02 * S, lanternY + 0.095 * S, lanternZ], 0.011 * S, matIron, { embed: 0.015 * S, parent: animGroup });

  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0.010 * S],
    [0.044 * S, 0.036 * S],
    [0.018 * S, 0.056 * S],
    [0, 0.062 * S]
  ], lodSeg(10, 6));
  const lanternCap = markNamedPart(makeMesh('guard_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternX, lanternY + 0.038 * S, lanternZ);
  lanternCap.rotation.z = (rand() - 0.5) * 0.04;
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.028 * S, 0.096 * S, 0.008 * S, 1, 2.6));
  const lanternBase = makeMesh('guard_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternY - 0.078 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0.014 * S],
    [0.028 * S, 0.058 * S],
    [0.012 * S, 0.088 * S],
    [0, 0.096 * S]
  ], 10);
  const lanternCore = markNamedPart(makeMesh('guard_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternX, lanternY - 0.064 * S, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternGlassGeo = makeRoundedBox(0.076 * S, 0.105 * S, 0.076 * S, 0.012 * S, 1, 2.4);
  const lanternGlass = makeMesh('guard_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY - 0.014 * S, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  hexBoltGeo.dispose();
  rivetGeo.dispose();

  const topSocketY = L.hasGuideArch ? L.archTopY + 0.056 * S : L.plinthH + L.cheekH + 0.024 * S;
  addSocket('top_stack', animGroup, [0, topSocketY, L.hasGuideArch ? -0.03 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, shackleY - 0.048 * S, rearChainZ], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.plinthH + 0.004 * S, L.plinthD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_winch_body',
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