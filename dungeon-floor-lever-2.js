// Asset: dungeon_floor_lever | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chiseled stone plinth + recessed iron guide slot + brass ratchet cog + articulated T-bar lever + optional arcane rune cage
export const meta = {
  id: 'dungeon_floor_lever',
  name: 'Dungeon Floor Lever',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinge_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lever', 'switch', 'trap', 'trigger', 'mechanism', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the moving lever handle for status VFX or floating rune markers',
    slot_1: 'Front-left plinth deck pad for placing small lanterns, keys, or trigger charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'gilded_sanctum', 'obsidian_rune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.78,
      max: 1.25,
      step: 0.05
    },
    hasRuneCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pulledAmount: {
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
      label: 'Crypt Iron Lever',
      values: { colorway: 'crypt_iron', accentColor: '', leverHeight: 1.02, hasRuneCage: true, pulledAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mechanical Switch',
      values: { colorway: 'crypt_iron', accentColor: '', leverHeight: 0.78, hasRuneCage: false, pulledAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum Pulled Lever',
      values: { colorway: 'gilded_sanctum', accentColor: '', leverHeight: 1.25, hasRuneCage: true, pulledAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Arcane Engaged',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', leverHeight: 1.05, hasRuneCage: true, pulledAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sanctum Bare Lever',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', leverHeight: 0.92, hasRuneCage: false, pulledAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'iron_portcullis_gate',
    'wall_mounted_torch',
    'stone_pedestal_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'gilded_sanctum', 'obsidian_rune'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverHeight = clamp(options.leverHeight, 0.78, 1.25, 1.02);
  const hasRuneCage = options.hasRuneCage !== undefined ? Boolean(options.hasRuneCage) : true;
  const pulledAmount = clamp(options.pulledAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, leverHeight, hasRuneCage, pulledAmount, nightMode, scale: scaleVal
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
    crypt_iron:     { stone: '#6E7580', iron: '#3A414A', brass: '#D4A24C', grip: '#8A333B', core: '#FF9E2C', decalBg: '#2B3038' },
    gilded_sanctum: { stone: '#8B877E', iron: '#474B54', brass: '#E2B44B', grip: '#2F5C9E', core: '#3FB950', decalBg: '#3D3120' },
    obsidian_rune:  { stone: '#424752', iron: '#2A2F38', brass: '#9AA8B8', grip: '#5C3A28', core: '#00E5FF', decalBg: '#1E232C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthW = 0.74 * S;
  const plinthD = 0.66 * S;
  const footH = 0.085 * S;
  const upperW = 0.60 * S;
  const upperD = 0.54 * S;
  const upperH = 0.145 * S;
  const plinthTopY = footH + upperH;
  const slotW = 0.24 * S;
  const slotD = 0.44 * S;
  const slotH = 0.085 * S;
  const yokeX = slotW * 0.5 + 0.018 * S;
  const yokeThick = 0.044 * S;
  const yokeH = 0.21 * S;
  const axleY = plinthTopY + slotH + 0.095 * S;
  const shaftLen = Math.max(0.42 * S, leverHeight * S - axleY);
  const gripHalfW = 0.165 * S;
  const rCogOuter = 0.105 * S;
  const rCogInner = 0.078 * S;
  const rAxle = 0.026 * S;
  const rGrip = 0.036 * S;
  const pullRad = (-0.54 + pulledAmount * 1.08);
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plinthW, plinthD, footH, upperW, upperD, upperH, plinthTopY,
    slotW, slotD, slotH, yokeX, yokeThick, yokeH, axleY, shaftLen,
    gripHalfW, rCogOuter, rCogInner, rAxle, rGrip, pullRad, smoothVal
  });

  const matStone = makeMat('mat_lever_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_lever_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_lever_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCore = makeMat('mat_lever_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lever_stone) matByName.mat_lever_stone.color.set(p.stone);
    if (matByName.mat_lever_iron) matByName.mat_lever_iron.color.set(p.iron);
    if (matByName.mat_lever_brass) matByName.mat_lever_brass.color.set(p.brass);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_lever_core) {
      matByName.mat_lever_core.color.set(cHex);
      setDayEmissive(matByName.mat_lever_core, cHex, 0.22);
      setNightEmissive(matByName.mat_lever_core, cHex, 1.45);
    }
  });

  // 1. Primary Base: Stepped Chiseled Stone Plinth
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.footH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const plinthFoot = markNamedPart(makeMesh('plinth_foot', footGeo, matStone));
  plinthFoot.position.set(0, L.footH * 0.5, 0);
  animGroup.add(plinthFoot);
  footGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH + 0.014 * S, L.upperD, 0.020 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.92
  }));
  const plinthBody = markNamedPart(makeMesh('plinth_body', upperGeo, matStone));
  plinthBody.position.set(0, L.footH + L.upperH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthBody);
  upperGeo.dispose();

  // 4 Corner Forged Iron Clamps + Chunky Domed Brass Rivets (Front & Back Detail)
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.upperH * 0.84, 0.072 * S, 0.012 * S, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const footBoltGeo = new THREE.CylinderGeometry(0.018 * S, 0.021 * S, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cornerClamp = makeMesh(`plinth_clamp_${tag}`, clampGeo, matIron);
      cornerClamp.position.set(
        sx * (L.upperW * 0.5 - 0.024 * S),
        L.footH + L.upperH * 0.44,
        sz * (L.upperD * 0.5 - 0.024 * S)
      );
      animGroup.add(cornerClamp);

      const rivet = makeMesh(`plinth_rivet_${tag}`, boltGeo, matBrass);
      rivet.position.set(
        sx * (L.upperW * 0.5 - 0.016 * S),
        L.footH + L.upperH * 0.68,
        sz * (L.upperD * 0.5 + 0.010 * S)
      );
      animGroup.add(rivet);

      const anchorBolt = makeMesh(`floor_anchor_${tag}`, footBoltGeo, matIron);
      anchorBolt.position.set(
        sx * (L.plinthW * 0.5 - 0.045 * S),
        L.footH + 0.004 * S,
        sz * (L.plinthD * 0.5 - 0.045 * S)
      );
      animGroup.add(anchorBolt);
    }
  }
  clampGeo.dispose();
  boltGeo.dispose();
  footBoltGeo.dispose();

  // Front Indicator Plaque & Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.078 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.footH + L.upperH * 0.50, L.upperD * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lever_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.5);
    ctx2d.lineTo(52, h * 0.28);
    ctx2d.lineTo(52, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w - 28, h * 0.5);
    ctx2d.lineTo(w - 52, h * 0.28);
    ctx2d.lineTo(w - 52, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pulledAmount >= 0.5 ? 'ENGAGED' : 'PULL', w * 0.5, h * 0.52, w - 120);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('lever_front_sign', frontPlaque, matPlaqueDecal, [0.21 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Mechanical Inspection Hatch & Shackle Ring
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.088 * S, 0.026 * S, 0.009 * S, 1, 2.8));
  const rearHatch = makeMesh('rear_inspection_hatch', rearHatchGeo, matIron);
  rearHatch.position.set(0, L.footH + L.upperH * 0.50, -L.upperD * 0.5 - 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const shackleRing = makeMesh('rear_shackle_ring', new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14), matBrass);
  shackleRing.position.set(0, L.footH + L.upperH * 0.48, -L.upperD * 0.5 - 0.024 * S);
  animGroup.add(shackleRing);

  // 2. Secondary Mechanism: Recessed Guide Slot, Twin Arch Yoke Cheeks, Axle & Ratchet Cog
  const slotGeo = makeRecessedPanel(L.slotW, L.slotH, L.slotD, 0.040 * S, L.slotH * 0.70, 0.012 * S, { upAxis: '+y' });
  const slotHousing = markNamedPart(makeMesh('slot_housing', slotGeo, matIron));
  slotHousing.position.set(0, L.plinthTopY + L.slotH * 0.5 - 0.010 * S, 0);
  animGroup.add(slotHousing);
  slotGeo.dispose();

  const yokePts = [
    [-0.145 * S, -0.015 * S],
    [0.145 * S, -0.015 * S],
    [0.115 * S, L.yokeH * 0.55],
    [0.068 * S, L.yokeH],
    [-0.068 * S, L.yokeH],
    [-0.115 * S, L.yokeH * 0.55]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, L.yokeThick, 0.009 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const yoke = markNamedPart(makeMesh(`yoke_cheek_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matIron));
    yoke.position.set(sx * L.yokeX, L.plinthTopY + L.slotH * 0.45, 0);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  const axleHalfSpan = L.yokeX + L.yokeThick * 0.5 + 0.048 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfSpan],
    [L.rAxle * 1.15, -axleHalfSpan],
    [L.rAxle * 1.15, -axleHalfSpan + 0.026 * S],
    [L.rAxle, -axleHalfSpan + 0.026 * S],
    [L.rAxle, axleHalfSpan - 0.026 * S],
    [L.rAxle * 1.15, axleHalfSpan - 0.026 * S],
    [L.rAxle * 1.15, axleHalfSpan],
    [0, axleHalfSpan]
  ], 14);
  const pivotAxle = markNamedPart(makeMesh('pivot_axle', axleGeo, matBrass));
  pivotAxle.rotation.z = Math.PI * 0.5;
  pivotAxle.position.set(0, L.axleY, 0);
  animGroup.add(pivotAxle);
  axleGeo.dispose();

  // Exposed Brass Ratchet Cogwheel on +X Side + Iron Locking Pawl
  const cogPts = makeCogPoints(12, L.rCogOuter, L.rCogInner, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.026 * S, 0.005 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const ratchetCog = markNamedPart(makeMesh('ratchet_cog', cogGeo, matBrass));
  ratchetCog.position.set(L.yokeX + L.yokeThick * 0.5 + 0.022 * S, L.axleY, 0);
  animGroup.add(ratchetCog);
  cogGeo.dispose();

  makeStrutBetween(
    'ratchet_pawl_arm',
    [L.yokeX + L.yokeThick * 0.5 + 0.022 * S, L.plinthTopY + 0.008 * S, -0.14 * S],
    [L.yokeX + L.yokeThick * 0.5 + 0.022 * S, L.axleY - L.rCogInner * 0.85, -0.055 * S],
    [0.016 * S, 0.012 * S],
    matIron,
    { embed: 0.012 * S, parent: animGroup }
  );

  // 3. Optional Structure Knob: Side Arcane Rune Cage (-X Asymmetric Counterweight)
  if (hasRuneCage) {
    const cageX = -L.upperW * 0.5 - 0.045 * S;
    const cageBaseY = L.footH + 0.012 * S;
    const cageTopY = L.plinthTopY + 0.24 * S;

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.upperH + 0.03 * S, 0.19 * S, 0.014 * S, {
      segments: 2, smoothness: L.smoothVal, taper: 0.90
    }));
    const runeButtress = markNamedPart(makeMesh('rune_cage_buttress', buttressGeo, matStone));
    runeButtress.position.set(cageX, cageBaseY + (L.upperH + 0.03 * S) * 0.5 - 0.012 * S, 0);
    animGroup.add(runeButtress);
    buttressGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [0.078 * S, 0],
      [0.082 * S, 0.022 * S],
      [0.046 * S, 0.058 * S],
      [0.016 * S, 0.082 * S],
      [0, 0.088 * S]
    ], 8);
    const cageCap = markNamedPart(makeMesh('rune_cage_cap', capGeo, matIron));
    cageCap.position.set(cageX, cageTopY, 0);
    animGroup.add(cageCap);
    capGeo.dispose();

    const postBaseY = L.plinthTopY + 0.012 * S;
    for (const [pi, dx, dz] of [[1, -0.048, -0.048], [2, 0.048, -0.048], [3, -0.048, 0.048], [4, 0.048, 0.048]]) {
      makeStrutBetween(
        `rune_cage_bar_${pi}`,
        [cageX + dx * S, postBaseY, dz * S],
        [cageX + dx * 0.85 * S, cageTopY + 0.008 * S, dz * 0.85 * S],
        0.009 * S,
        matIron,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    const runeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    const runeCore = markNamedPart(makeMesh('rune_status_core', runeCoreGeo, matCore, false));
    runeCore.scale.set(0.78, 1.38, 0.78);
    runeCore.position.set(cageX, (postBaseY + cageTopY) * 0.5, 0);
    animGroup.add(runeCore);
    runeCoreGeo.dispose();

    const conduitGeo = makeTaperedTube(
      [
        [cageX + 0.045 * S, L.plinthTopY + 0.032 * S, 0],
        [cageX + 0.115 * S, L.plinthTopY + 0.045 * S, 0],
        [-L.yokeX + 0.008 * S, L.plinthTopY + 0.045 * S, 0]
      ],
      0.015 * S,
      10,
      8
    );
    const runeConduit = makeMesh('rune_conduit_pipe', conduitGeo, matBrass);
    animGroup.add(runeConduit);
    conduitGeo.dispose();
  }

  // 4. Articulated Hero Lever Assembly (Zeroed Rest Pose + Offset Group)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: pulledAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [L.pullRad, 0, 0] });

  const hubHalfW = L.yokeX - L.yokeThick * 0.5 - 0.012 * S;
  const hubGeo = makeLatheProfile([
    [0, -hubHalfW],
    [0.052 * S, -hubHalfW],
    [0.058 * S, -hubHalfW * 0.65],
    [0.058 * S, hubHalfW * 0.65],
    [0.052 * S, hubHalfW],
    [0, hubHalfW]
  ], 16);
  const leverHub = markNamedPart(makeMesh('lever_hub', hubGeo, matIron));
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const shaftGeo = makeTaperedTube(
    [
      [0, -0.02 * S, 0],
      [0, L.shaftLen * 0.35, 0],
      [0, L.shaftLen * 0.72, 0.008 * S],
      [0, L.shaftLen, 0]
    ],
    [0.032 * S, 0.025 * S, 0.021 * S, 0.024 * S],
    14,
    10
  );
  const leverShaft = markNamedPart(makeMesh('lever_shaft', shaftGeo, matIron));
  leverOffset.add(leverShaft);
  shaftGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.038 * S, 0.022 * S],
    [0.034 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 12);
  const shaftCollar = makeMesh('lever_mid_collar', collarGeo, matBrass);
  shaftCollar.position.set(0, L.shaftLen * 0.42, 0);
  leverOffset.add(shaftCollar);
  collarGeo.dispose();

  const tJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.076 * S, 0.072 * S, 0.014 * S, 2, 2.5));
  const tJoint = markNamedPart(makeMesh('lever_t_joint', tJointGeo, matIron));
  tJoint.position.set(0, L.shaftLen, 0);
  leverOffset.add(tJoint);
  tJointGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -L.gripHalfW],
    [L.rGrip * 0.78, -L.gripHalfW],
    [L.rGrip * 1.05, -L.gripHalfW * 0.72],
    [L.rGrip * 0.94, -L.gripHalfW * 0.30],
    [L.rGrip * 0.94, L.gripHalfW * 0.30],
    [L.rGrip * 1.05, L.gripHalfW * 0.72],
    [L.rGrip * 0.78, L.gripHalfW],
    [0, L.gripHalfW]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('lever_grip', gripGeo, matGrip));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(0, L.shaftLen, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rGrip * 1.12, -0.014 * S],
    [L.rGrip * 1.18, 0],
    [L.rGrip * 1.08, 0.018 * S],
    [L.rGrip * 0.68, 0.028 * S],
    [0, 0.032 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`grip_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ferrule.position.set(sx * L.gripHalfW, L.shaftLen, 0);
    leverOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // Top Pommel Status Gem (High-Contrast Affordance)
  const bezelGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.038 * S, 0.018 * S],
    [0.028 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  const gemBezel = makeMesh('lever_gem_bezel', bezelGeo, matBrass);
  gemBezel.position.set(0, L.shaftLen + 0.030 * S, 0);
  leverOffset.add(gemBezel);
  bezelGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const pommelGem = markNamedPart(makeMesh('lever_pommel_gem', pommelGemGeo, matCore, false));
  pommelGem.scale.set(1.0, 1.25, 1.0);
  pommelGem.position.set(0, L.shaftLen + 0.064 * S, 0);
  leverOffset.add(pommelGem);
  pommelGemGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, L.shaftLen + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.upperW * 0.34, L.plinthTopY, L.upperD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthFoot, plinthBody, slotHousing], {
    name: 'col_lever_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([leverShaft, leverGrip], {
    name: 'col_lever_arm',
    type: 'capsule',
    parentNode: leverOffset,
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