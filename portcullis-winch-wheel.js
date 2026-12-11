// Asset: portcullis_winch_wheel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Floor-mounted medieval gatehouse portcullis windlass with spoked winch wheel, ratchet cog, articulated brake lever, and optional signal lantern.
export const meta = {
  id: 'portcullis_winch_wheel',
  name: 'Portcullis Winch Wheel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'gate_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'castle', 'portcullis', 'winch', 'wheel', 'mechanism', 'gatehouse'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed stone floor chain chute for dust or arcane trigger VFX',
    top_stack: 'Top of the left timber stanchion cap for resting a small prop or oil flask',
    slot_1: 'Ratchet brake lever pommel for attaching status glints or key tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'castle_iron',
      options: ['castle_iron', 'royal_brass', 'crypt_obsidian']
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
      min: 0.38,
      max: 0.54,
      step: 0.02
    },
    hasSignalLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverOpen: {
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
      label: 'Castle Gatehouse Winch',
      values: { colorway: 'castle_iron', accentColor: '', wheelRadius: 0.46, hasSignalLantern: true, leverOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dungeon Windlass',
      values: { colorway: 'crypt_obsidian', accentColor: '', wheelRadius: 0.38, hasSignalLantern: false, leverOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Winch',
      values: { colorway: 'royal_brass', accentColor: '', wheelRadius: 0.54, hasSignalLantern: true, leverOpen: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Release',
      values: { colorway: 'crypt_obsidian', accentColor: '#00E5FF', wheelRadius: 0.48, hasSignalLantern: true, leverOpen: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Royal Windlass',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', wheelRadius: 0.52, hasSignalLantern: false, leverOpen: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_portcullis_gate',
    'dungeon_lever_switch',
    'wall_mounted_torch',
    'heavy_iron_chain_coil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['castle_iron', 'royal_brass', 'crypt_obsidian'], 'castle_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.38, 0.54, 0.46);
  const hasSignalLantern = options.hasSignalLantern !== undefined ? Boolean(options.hasSignalLantern) : true;
  const leverOpen = clamp(options.leverOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasSignalLantern, leverOpen, nightMode, scale: scaleVal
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
    castle_iron:    { stone: '#767E8A', wood: '#8E5F38', leather: '#5A3A22', iron: '#3A424D', brass: '#D4A24C', glow: '#FF9E2C' },
    royal_brass:    { stone: '#8B877E', wood: '#7C4B27', leather: '#6B2F2A', iron: '#444C58', brass: '#E2B44E', glow: '#FFB833' },
    crypt_obsidian: { stone: '#575E6B', wood: '#5E4637', leather: '#3F2D24', iron: '#2C323B', brass: '#9AA6B5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.castle_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.18 * S;
  const plinthBotH = 0.10 * S;
  const plinthD = 0.82 * S;
  const plinthTopW = 1.06 * S;
  const plinthTopH = 0.14 * S;
  const plinthTopD = 0.70 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const rWheel = wheelRadius * S;
  const axleY = plinthTopY + rWheel + 0.14 * S;
  const frameHalfX = 0.34 * S;
  const postW = 0.11 * S;
  const postD = 0.15 * S;
  const postH = (axleY - plinthTopY) + 0.08 * S;
  const rAxle = 0.036 * S;
  const rDrum = 0.125 * S;
  const rFlange = 0.172 * S;
  const drumHalfLen = 0.25 * S;
  const rCog = 0.195 * S;
  const cogX = frameHalfX + 0.068 * S;
  const wheelX = frameHalfX + 0.155 * S;
  const rCounter = 0.165 * S;
  const counterX = -(frameHalfX + 0.082 * S);
  const L = strictLayout({
    S, plinthW, plinthBotH, plinthD, plinthTopW, plinthTopH, plinthTopD, plinthTopY,
    rWheel, axleY, frameHalfX, postW, postD, postH,
    rAxle, rDrum, rFlange, drumHalfLen, rCog, cogX, wheelX, rCounter, counterX
  });

  const roughMetal = clamp(roleProfile.roughnessLadder?.metal, 0.24, 0.34, 0.30);
  const matStone = makeMat('mat_winch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_winch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_winch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_winch_iron', 'metal_hardware', {
    color: pal.iron, roughness: roughMetal, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_winch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matGlass = makeMat('mat_winch_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_winch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.castle_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_winch_stone) matByName.mat_winch_stone.color.set(p.stone);
    if (matByName.mat_winch_wood) matByName.mat_winch_wood.color.set(p.wood);
    if (matByName.mat_winch_leather) matByName.mat_winch_leather.color.set(p.leather);
    if (matByName.mat_winch_iron) matByName.mat_winch_iron.color.set(p.iron);
    if (matByName.mat_winch_brass) matByName.mat_winch_brass.color.set(p.brass);
    if (matByName.mat_winch_glow) {
      matByName.mat_winch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_winch_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_winch_glow, gHex, 1.45);
    }
  });

  // 1. Stone Plinth & Recessed Floor Chain Chute
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.018 * S, 2, 2.6, 0.96));
  const plinthBot = markNamedPart(makeMesh('winch_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = makeRecessedPanel(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.22 * S, L.plinthTopH * 0.68, 0.016 * S, { upAxis: '+y' });
  const plinthTop = markNamedPart(makeMesh('winch_plinth_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const chuteCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.026 * S, 0.28 * S, 0.008 * S, 1, 2.8));
  const chuteCollar = makeMesh('chain_chute_collar', chuteCollarGeo, matIron);
  chuteCollar.position.set(0, L.plinthTopY - 0.078 * S, 0);
  animGroup.add(chuteCollar);
  chuteCollarGeo.dispose();

  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const plate = makeMesh(`plinth_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matIron);
      plate.position.set(sx * (L.plinthTopW * 0.5 - 0.11 * S), L.plinthTopY + 0.004 * S, sz * (L.plinthTopD * 0.5 - 0.11 * S));
      animGroup.add(plate);
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthTopW * 0.5 - 0.11 * S), L.plinthTopY + 0.018 * S, sz * (L.plinthTopD * 0.5 - 0.11 * S));
      animGroup.add(bolt);
    }
  }
  anchorPlateGeo.dispose();

  // Front Gatehouse Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_winch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    for (let gx = 28; gx <= 68; gx += 13) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
    }
    for (let gy = 34; gy <= h - 34; gy += 22) {
      ctx2d.beginPath(); ctx2d.moveTo(22, gy); ctx2d.lineTo(74, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8C56E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE WINCH', 88, h * 0.42, w - 106);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PORTCULLIS NO.4', 88, h * 0.68, w - 106);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('winch_front_plaque', plinthTop, matPlaqueDecal, [0.36 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Twin Timber Stanchions, A-Frame Buttresses, Rear Cross-Beam & Pillow-Block Bearings
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.015 * S, 2, 2.4, 0.88);
  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.095 * S, L.postD + 0.022 * S, 0.012 * S, 1, 2.8));
  const collarStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020 * S, 0.036 * S, L.postD + 0.020 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.frameHalfX;
    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthTopY + L.postH * 0.5 - 0.015 * S, 0);
    animGroup.add(post);

    const strap = makeMesh(`stanchion_strap_${tag}`, collarStrapGeo, matIron);
    strap.position.set(px, L.plinthTopY + L.postH * 0.36, 0);
    animGroup.add(strap);

    const pillow = markNamedPart(makeMesh(`bearing_pillow_${tag}`, pillowGeo, matIron));
    pillow.position.set(px, L.axleY, 0);
    animGroup.add(pillow);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `stanchion_buttress_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthTopY + 0.01 * S, sz * (L.plinthTopD * 0.5 - 0.11 * S)],
        [px, L.plinthTopY + L.postH * 0.62, sz * 0.03 * S],
        [0.034 * S, 0.028 * S],
        matWood,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );

      const capBolt = makeMesh(`bearing_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      capBolt.position.set(px, L.axleY + 0.052 * S, sz * 0.052 * S);
      animGroup.add(capBolt);
    }
  }
  postGeo.dispose(); pillowGeo.dispose(); collarStrapGeo.dispose();

  const rearBeamGeo = makeRoundedBox(L.frameHalfX * 2 + 0.04 * S, 0.072 * S, 0.068 * S, 0.010 * S, 1, 2.5);
  const rearBeam = markNamedPart(makeMesh('stanchion_rear_beam', rearBeamGeo, matWood));
  rearBeam.position.set(0, L.plinthTopY + 0.24 * S, -0.175 * S);
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  // Rear spare chain hook & detail for back_34 view
  const rearHook = makeMesh('rear_chain_hook', new THREE.TorusGeometry(0.038 * S, 0.010 * S, 8, 12, Math.PI * 1.45), matIron);
  rearHook.position.set(-0.12 * S, L.plinthTopY + 0.23 * S, -0.22 * S);
  rearHook.rotation.set(0, Math.PI * 0.5, Math.PI * 0.8);
  animGroup.add(rearHook);

  const rearReserveCoil = makeMesh('rear_reserve_chain', new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16), matIron);
  rearReserveCoil.position.set(-0.12 * S, L.plinthTopY + 0.15 * S, -0.228 * S);
  animGroup.add(rearReserveCoil);

  // Taut Vertical Portcullis Chain dropping into the floor chute
  const chainTopY = L.axleY - L.rDrum * 0.72;
  const chainBotY = L.plinthTopY - 0.065 * S;
  const linkCount = 7;
  const linkGeo = new THREE.TorusGeometry(0.030 * S, 0.0105 * S, 8, 12);
  for (let i = 0; i < linkCount; i++) {
    const t = i / (linkCount - 1);
    const ly = chainTopY - t * (chainTopY - chainBotY);
    const link = makeMesh(`portcullis_chain_link_${i + 1}`, linkGeo, matIron);
    link.position.set(0, ly, 0.018 * S);
    link.scale.set(0.76, 1.24, 0.85);
    link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
    animGroup.add(link);
  }
  linkGeo.dispose();

  // 3. Rotating Winch Assembly (gear_pivot at axle center, X-axis spin)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
    role: 'winch_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const gearOffset = makeOffsetGroup(gearPivot, 'gear_turn_offset', { rot: [leverOpen * 0.48, 0, 0] });

  // Horizontal forged iron axle shaft (lathe rotated -PI/2 around Z so +Y -> +X)
  const axleStart = L.counterX - 0.055 * S;
  const axleEnd = L.wheelX + 0.065 * S;
  const axleGeo = makeLatheProfile([
    [0, axleStart],
    [L.rAxle * 0.85, axleStart],
    [L.rAxle, axleStart + 0.018 * S],
    [L.rAxle, axleEnd - 0.018 * S],
    [L.rAxle * 0.85, axleEnd],
    [0, axleEnd]
  ], lodSeg(14, 10));
  const axleMesh = markNamedPart(makeMesh('winch_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  gearOffset.add(axleMesh);
  axleGeo.dispose();

  // Central wooden windlass drum + flanged iron end-cheeks
  const drumGeo = makeLatheProfile([
    [0, -L.drumHalfLen],
    [L.rFlange, -L.drumHalfLen],
    [L.rFlange, -L.drumHalfLen + 0.026 * S],
    [L.rDrum, -L.drumHalfLen + 0.032 * S],
    [L.rDrum, L.drumHalfLen - 0.032 * S],
    [L.rFlange, L.drumHalfLen - 0.026 * S],
    [L.rFlange, L.drumHalfLen],
    [0, L.drumHalfLen]
  ], lodSeg(20, 12));
  const drumMesh = markNamedPart(makeMesh('windlass_drum', drumGeo, matWood));
  drumMesh.rotation.z = -Math.PI * 0.5;
  gearOffset.add(drumMesh);
  drumGeo.dispose();

  const flangeRingGeo = new THREE.TorusGeometry(L.rFlange, 0.015 * S, 8, lodSeg(20, 12));
  for (const sx of [-1, 1]) {
    const fl = makeMesh(`drum_flange_ring_${sx > 0 ? 'l' : 'r'}`, flangeRingGeo, matIron);
    fl.rotation.y = Math.PI * 0.5;
    fl.position.set(sx * (L.drumHalfLen - 0.013 * S), 0, 0);
    gearOffset.add(fl);
  }
  flangeRingGeo.dispose();

  // Wound chain coils wrapped around the drum
  const coilGeo = new THREE.TorusGeometry(L.rDrum + 0.014 * S, 0.016 * S, 8, lodSeg(18, 12));
  const coilCount = 6;
  for (let ci = 0; ci < coilCount; ci++) {
    const cx = (-0.15 + ci * 0.06) * S;
    const coil = makeMesh(`drum_chain_coil_${ci + 1}`, coilGeo, matIron);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.set(cx, 0, 0);
    gearOffset.add(coil);
  }
  coilGeo.dispose();

  // Ratchet Cogwheel on +X between stanchion and winch wheel
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, L.rCog, L.rCog * 0.80, 0.46),
    0.034 * S,
    0.005 * S,
    { axis: 'x', bevelSegments: 1 }
  ));
  const cogMesh = markNamedPart(makeMesh('ratchet_cog_wheel', cogGeo, matIron));
  cogMesh.position.set(L.cogX, 0, 0);
  gearOffset.add(cogMesh);
  cogGeo.dispose();

  // Secondary Counter-Cog on -X for balanced 4-view silhouette
  const counterCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rCounter, L.rCounter * 0.78, 0.44),
    0.030 * S,
    0.005 * S,
    { axis: 'x', bevelSegments: 1 }
  ));
  const counterCog = markNamedPart(makeMesh('counter_cog_wheel', counterCogGeo, matIron));
  counterCog.position.set(L.counterX, 0, 0);
  gearOffset.add(counterCog);
  counterCogGeo.dispose();

  const counterCapGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.052 * S, 0.024 * S],
    [0.032 * S, 0.036 * S],
    [0, 0.038 * S]
  ], 12);
  const counterCap = makeMesh('counter_hub_cap', counterCapGeo, matBrass);
  counterCap.rotation.z = Math.PI * 0.5;
  counterCap.position.set(L.counterX - 0.014 * S, 0, 0);
  gearOffset.add(counterCap);
  counterCapGeo.dispose();

  // Hero Spoked Portcullis Winch Wheel on +X
  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.034 * S, 10, lodSeg(28, 18));
  const rimMesh = markNamedPart(makeMesh('winch_wheel_rim', rimGeo, matWood));
  rimMesh.rotation.y = Math.PI * 0.5;
  rimMesh.position.set(L.wheelX, 0, 0);
  gearOffset.add(rimMesh);
  rimGeo.dispose();

  const tireGeo = new THREE.TorusGeometry(L.rWheel + 0.024 * S, 0.015 * S, 8, lodSeg(28, 18));
  const tireMesh = makeMesh('winch_wheel_iron_tire', tireGeo, matIron);
  tireMesh.rotation.y = Math.PI * 0.5;
  tireMesh.position.set(L.wheelX, 0, 0);
  gearOffset.add(tireMesh);
  tireGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.088 * S, -0.044 * S],
    [0.098 * S, -0.016 * S],
    [0.098 * S, 0.016 * S],
    [0.082 * S, 0.042 * S],
    [0.048 * S, 0.062 * S],
    [0, 0.064 * S]
  ], 16);
  const wheelHub = markNamedPart(makeMesh('winch_wheel_hub', wheelHubGeo, matBrass));
  wheelHub.rotation.z = -Math.PI * 0.5;
  wheelHub.position.set(L.wheelX, 0, 0);
  gearOffset.add(wheelHub);
  wheelHubGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.024 * S, 0.045 * S],
    [0.026 * S, 0.088 * S],
    [0.021 * S, 0.116 * S],
    [0, 0.124 * S]
  ], 10);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.050 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const spokeCount = 6;
  for (let si = 0; si < spokeCount; si++) {
    const ang = (si / spokeCount) * Math.PI * 2;
    const ny = Math.sin(ang);
    const nz = Math.cos(ang);
    makeStrutBetween(
      `winch_spoke_${si + 1}`,
      [L.wheelX, ny * 0.06 * S, nz * 0.06 * S],
      [L.wheelX, ny * (L.rWheel - 0.01 * S), nz * (L.rWheel - 0.01 * S)],
      [0.024 * S, 0.019 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 8, parent: gearOffset }
    );

    const clasp = makeMesh(`winch_spoke_clasp_${si + 1}`, claspGeo, matBrass);
    clasp.position.set(L.wheelX, ny * L.rWheel, nz * L.rWheel);
    clasp.rotation.x = -ang;
    gearOffset.add(clasp);

    const handle = makeMesh(`winch_grip_handle_${si + 1}`, handleGeo, matWood);
    handle.position.set(L.wheelX, ny * (L.rWheel + 0.026 * S), nz * (L.rWheel + 0.026 * S));
    handle.rotation.x = Math.PI * 0.5 - ang;
    gearOffset.add(handle);

    const cap = makeMesh(`winch_grip_cap_${si + 1}`, rivetGeo, matBrass);
    cap.position.set(L.wheelX, ny * (L.rWheel + 0.150 * S), nz * (L.rWheel + 0.150 * S));
    gearOffset.add(cap);
  }
  handleGeo.dispose(); claspGeo.dispose();

  // 4. Articulated Ratchet Brake Lever (lever_pivot — mandatory hinge_mechanism joint)
  const leverPivotPos = [L.cogX, L.axleY + L.rCog + 0.058 * S, 0.088 * S];
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverPivotPos, {
    role: 'ratchet_brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: leverOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-leverOpen * 0.68, 0, 0] });

  // Static bracket mounting lever_pivot to the +X stanchion
  makeStrutBetween(
    'lever_mount_bracket',
    [L.frameHalfX, L.axleY + 0.03 * S, 0.055 * S],
    leverPivotPos,
    [0.022 * S, 0.018 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  const leverHubGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.030 * S, -0.026 * S],
    [0.030 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12);
  const leverHub = makeMesh('lever_hinge_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  // Ratchet pawl dog reaching back (-Z) to catch cog teeth
  makeStrutBetween(
    'ratchet_pawl_dog',
    [0, 0, 0],
    [0, -0.062 * S, -0.105 * S],
    [0.018 * S, 0.013 * S],
    matIron,
    { embed: 0.010 * S, radialSeg: 8, parent: leverOffset }
  );

  // Forward-rising brake handle arm + leather grip + glowing lock status crystal
  const gripEndLocal = [0, 0.145 * S, 0.22 * S];
  makeStrutBetween(
    'lever_handle_arm',
    [0, 0, 0],
    [0, 0.095 * S, 0.145 * S],
    [0.016 * S, 0.014 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );
  makeStrutBetween(
    'lever_leather_grip',
    [0, 0.090 * S, 0.138 * S],
    gripEndLocal,
    [0.022 * S, 0.024 * S],
    matLeather,
    { embed: 0.008 * S, radialSeg: 10, parent: leverOffset }
  );

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const pommelCrystal = markNamedPart(makeMesh('lever_lock_crystal', pommelGeo, matGlow, false));
  pommelCrystal.position.set(gripEndLocal[0], gripEndLocal[1] + 0.020 * S, gripEndLocal[2] + 0.028 * S);
  leverOffset.add(pommelCrystal);
  pommelGeo.dispose();

  // 5. Optional Asymmetric Gatehouse Signal Lantern (-X side, structure knob)
  if (hasSignalLantern) {
    const mastBaseX = -L.frameHalfX;
    const mastTopY = L.axleY + 0.52 * S;
    const lanternX = mastBaseX - 0.18 * S;
    const lanternZ = 0.14 * S;

    const gibbetGeo = makeTaperedTube([
      [mastBaseX, L.axleY + 0.03 * S, 0],
      [mastBaseX, mastTopY - 0.08 * S, 0.01 * S],
      [mastBaseX - 0.06 * S, mastTopY + 0.04 * S, 0.07 * S],
      [lanternX, mastTopY + 0.02 * S, lanternZ]
    ], [0.024 * S, 0.020 * S, 0.016 * S, 0.013 * S], 14, 8);
    const gibbetMesh = markNamedPart(makeMesh('lantern_gibbet_arm', gibbetGeo, matIron));
    animGroup.add(gibbetMesh);
    gibbetGeo.dispose();

    const hangRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matBrass);
    hangRing.position.set(lanternX, mastTopY - 0.012 * S, lanternZ);
    animGroup.add(hangRing);

    const lanTopY = mastTopY - 0.036 * S;
    const lanBotY = lanTopY - 0.22 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.064 * S, 0.046 * S],
      [0.022 * S, 0.068 * S],
      [0, 0.072 * S]
    ], 6);
    const lanCap = markNamedPart(makeMesh('signal_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lanternX, lanTopY - 0.058 * S, lanternZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0.010 * S],
      [0.072 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 6);
    const lanBase = makeMesh('signal_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanternX, lanBotY, lanternZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let mi = 0; mi < 4; mi++) {
      const ma = (mi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const mx = lanternX + Math.cos(ma) * 0.056 * S;
      const mz = lanternZ + Math.sin(ma) * 0.056 * S;
      makeStrutBetween(
        `lantern_mullion_${mi + 1}`,
        [mx, lanBotY + 0.028 * S, mz],
        [mx, lanTopY - 0.052 * S, mz],
        0.007 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const lanGlassGeo = new THREE.CylinderGeometry(0.050 * S, 0.044 * S, 0.132 * S, 6);
    const lanGlass = makeMesh('signal_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanternX, lanBotY + 0.098 * S, lanternZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
    const flameCore = markNamedPart(makeMesh('signal_lantern_core', flameGeo, matGlow, false));
    flameCore.position.set(lanternX, lanBotY + 0.096 * S, lanternZ);
    flameCore.scale.set(0.82, 1.35, 0.82);
    animGroup.add(flameCore);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthTopY - 0.045 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [-L.frameHalfX, L.plinthTopY + L.postH - 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [gripEndLocal[0], gripEndLocal[1] + 0.02 * S, gripEndLocal[2] + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_winch_stand',
    type: 'box',
    parentNode: animGroup,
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