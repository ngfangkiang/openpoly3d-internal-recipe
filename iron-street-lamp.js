// Asset: iron_street_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Victorian wrought-iron street lamp with octagonal stone plinth, fluted pedestal,
// optional double cantilever scroll arms, hanging enamel street sign, and day/night gas lantern.

export const meta = {
  id: 'iron_street_lamp',
  name: 'Iron Street Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'street', 'iron', 'lantern', 'lighting', 'victorian', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial perch for small birds, snow caps, or status VFX',
    slot_1: 'Primary lantern light emitter center for runtime point lights or glow VFX',
    slot_2: 'Mid-post crossbar mount for hanging street signs, banners, or flower baskets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wrought_iron',
      options: ['wrought_iron', 'verdigris_bronze', 'gilded_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasCrossbarSign: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Wrought Iron',
      values: { colorway: 'wrought_iron', accentColor: '', postHeight: 3.2, lanternCount: 'single', hasCrossbarSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Park Path Lamp',
      values: { colorway: 'verdigris_bronze', accentColor: '', postHeight: 2.4, lanternCount: 'single', hasCrossbarSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: { colorway: 'gilded_heritage', accentColor: '', postHeight: 4.0, lanternCount: 'double', hasCrossbarSign: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Gaslight Night Boulevard',
      values: { colorway: 'wrought_iron', accentColor: '#FF9E2C', postHeight: 3.4, lanternCount: 'double', hasCrossbarSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Verdigris Twin Promenade',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', postHeight: 3.0, lanternCount: 'double', hasCrossbarSign: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_mounted_iron_lantern',
    'cast_iron_park_bench',
    'ornate_street_signpost',
    'iron_bollard_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wrought_iron', 'verdigris_bronze', 'gilded_heritage'], 'wrought_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 4.0, 3.2);
  const lanternCount = pick(options.lanternCount, ['single', 'double'], 'single');
  const hasCrossbarSign = options.hasCrossbarSign !== undefined ? Boolean(options.hasCrossbarSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasCrossbarSign, nightMode, scale: scaleVal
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
    wrought_iron:     { iron: '#343B44', trim: '#C89B4B', stone: '#78808C', plaque: '#232931', glass: '#BFE4F8', glow: '#FF9E2C' },
    verdigris_bronze: { iron: '#3A5854', trim: '#B8894A', stone: '#83877F', plaque: '#263836', glass: '#C6EFEA', glow: '#FFB84D' },
    gilded_heritage:  { iron: '#2A2F38', trim: '#E0B24F', stone: '#8A847A', plaque: '#2E231D', glass: '#D8ECFA', glow: '#FFAC38' }
  };
  const pal = PALETTES[colorway] || PALETTES.wrought_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const stoneH = 0.14 * S;
  const rStone = 0.27 * S;
  const flangeH = 0.06 * S;
  const rFlange = 0.22 * S;
  const pedH = Math.min(0.86 * S, totalH * 0.28);
  const pedBaseY = stoneH + flangeH - 0.014 * S;
  const pedTopY = pedBaseY + pedH;
  const lanternH = 0.62 * S;
  const capitalH = 0.14 * S;
  const capitalBaseY = totalH - lanternH - capitalH;
  const capitalTopY = capitalBaseY + capitalH;
  const shaftBotY = pedTopY - 0.018 * S;
  const shaftTopY = capitalBaseY + 0.018 * S;
  const rShaftBot = 0.068 * S;
  const rShaftTop = 0.044 * S;
  const crossbarY = shaftBotY + (shaftTopY - shaftBotY) * 0.72;
  const crossbarHalfW = 0.34 * S;
  const armSpanX = 0.44 * S;
  const armTipY = capitalTopY - 0.04 * S;
  const lanternBaseY = lanternCount === 'double' ? armTipY : capitalTopY - 0.012 * S;
  const primaryLightY = lanternBaseY + 0.28 * S;
  const topFinialY = lanternCount === 'double' ? capitalTopY + 0.34 * S : lanternBaseY + lanternH;
  const signMountX = 0.26 * S;

  const L = strictLayout({
    S, totalH, stoneH, rStone, flangeH, rFlange,
    pedH, pedBaseY, pedTopY, lanternH, capitalH, capitalBaseY, capitalTopY,
    shaftBotY, shaftTopY, rShaftBot, rShaftTop,
    crossbarY, crossbarHalfW, armSpanX, armTipY,
    lanternBaseY, primaryLightY, topFinialY, signMountX
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPlaque = makeMat('mat_lamp_plaque', 'secondary_trim', {
    color: pal.plaque,
    roughness: 0.66,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2
  });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wrought_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_plaque) matByName.mat_lamp_plaque.color.set(p.plaque);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_flame, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_flame, gHex, 1.85);
    }
  });

  // 1. Octagonal Stone Curb Plinth & Iron Anchor Flange
  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rStone, 0],
    [L.rStone, L.stoneH * 0.72],
    [L.rStone * 0.88, L.stoneH],
    [0, L.stoneH]
  ], 8)));
  const stonePlinth = markNamedPart(makeMesh('lamp_stone_plinth', stoneGeo, matStone));
  animGroup.add(stonePlinth);
  stoneGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.stoneH - 0.015 * S],
    [L.rFlange, L.stoneH - 0.015 * S],
    [L.rFlange, L.stoneH + L.flangeH * 0.65],
    [L.rFlange * 0.82, L.stoneH + L.flangeH],
    [0, L.stoneH + L.flangeH]
  ], 8));
  const baseFlange = markNamedPart(makeMesh('lamp_base_flange', flangeGeo, matIron));
  animGroup.add(baseFlange);
  flangeGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bx = Math.cos(ang) * (L.rFlange * 0.84);
    const bz = Math.sin(ang) * (L.rFlange * 0.84);
    const bolt = makeMesh(`lamp_base_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(bx, L.stoneH + L.flangeH * 0.72, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron Bell Pedestal, Ribs & Service Hatch
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.175 * S, 0],
    [0.165 * S, L.pedH * 0.14],
    [0.132 * S, L.pedH * 0.34],
    [0.148 * S, L.pedH * 0.52],
    [0.118 * S, L.pedH * 0.74],
    [0.095 * S, L.pedH * 0.88],
    [0.112 * S, L.pedH * 0.94],
    [0.082 * S, L.pedH],
    [0, L.pedH]
  ], 12));
  const pedestalMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matIron));
  pedestalMesh.position.set(0, L.pedBaseY, 0);
  animGroup.add(pedestalMesh);
  pedGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.pedH * 0.62, 0.036 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const rib = makeMesh(`lamp_pedestal_rib_${i + 1}`, ribGeo, matIron);
    rib.position.set(Math.cos(ang) * 0.125 * S, L.pedBaseY + L.pedH * 0.44, Math.sin(ang) * 0.125 * S);
    rib.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const hatchGeo = makeRecessedPanel(0.088 * S, 0.15 * S, 0.034 * S, 0.016 * S, 0.012 * S, 0.006 * S, { face: '+z' });
  const serviceHatch = markNamedPart(makeMesh('lamp_service_hatch', hatchGeo, matIron));
  serviceHatch.position.set(0, L.pedBaseY + L.pedH * 0.48, 0.138 * S);
  animGroup.add(serviceHatch);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const hatchLatch = makeMesh('lamp_hatch_latch', latchGeo, matTrim);
  hatchLatch.position.set(0.024 * S, L.pedBaseY + L.pedH * 0.48, 0.156 * S);
  animGroup.add(hatchLatch);
  latchGeo.dispose();

  // 3. Fluted Tapered Post Shaft, Ornamental Brass Collars & Capital
  const shaftH = L.shaftTopY - L.shaftBotY;
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaftBot * 1.12, 0],
    [L.rShaftBot, shaftH * 0.05],
    [L.rShaftBot * 0.88, shaftH * 0.48],
    [L.rShaftTop * 1.06, shaftH * 0.92],
    [L.rShaftTop, shaftH],
    [0, shaftH]
  ], 12);
  const postShaft = markNamedPart(makeMesh('lamp_post_shaft', shaftGeo, matIron));
  postShaft.position.set(0, L.shaftBotY, 0);
  animGroup.add(postShaft);
  shaftGeo.dispose();

  for (const [cIdx, frac, rRing] of [[1, 0.04, L.rShaftBot * 1.32], [2, 0.48, L.rShaftBot * 1.12], [3, 0.94, L.rShaftTop * 1.36]]) {
    const ringGeo = new THREE.TorusGeometry(rRing, 0.015 * S, 8, 16);
    const ring = makeMesh(`lamp_collar_ring_${cIdx}`, ringGeo, matTrim);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, L.shaftBotY + shaftH * frac, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaftTop * 1.25, 0],
    [L.rShaftTop * 1.85, L.capitalH * 0.45],
    [L.rShaftTop * 1.55, L.capitalH * 0.72],
    [L.rShaftTop * 2.15, L.capitalH * 0.90],
    [L.rShaftTop * 1.90, L.capitalH],
    [0, L.capitalH]
  ], 10));
  const capitalMesh = markNamedPart(makeMesh('lamp_capital', capGeo, matIron));
  capitalMesh.position.set(0, L.capitalBaseY, 0);
  animGroup.add(capitalMesh);
  capGeo.dispose();

  // 4. Optional Victorian Ladder Rest Crossbar & Hanging Enamel Street Sign
  if (hasCrossbarSign) {
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S],
      [L.rShaftTop * 1.48, -0.055 * S],
      [L.rShaftTop * 1.62, 0],
      [L.rShaftTop * 1.48, 0.055 * S],
      [0, 0.055 * S]
    ], 10));
    const sleeve = makeMesh('lamp_crossbar_sleeve', sleeveGeo, matIron);
    sleeve.position.set(0, L.crossbarY, 0);
    animGroup.add(sleeve);
    sleeveGeo.dispose();

    const barGeo = makeLatheProfile([
      [0, -L.crossbarHalfW],
      [0.016 * S, -L.crossbarHalfW],
      [0.019 * S, 0],
      [0.016 * S, L.crossbarHalfW],
      [0, L.crossbarHalfW]
    ], 8);
    const crossbar = markNamedPart(makeMesh('lamp_ladder_crossbar', barGeo, matIron));
    crossbar.rotation.z = -Math.PI * 0.5;
    crossbar.position.set(0, L.crossbarY, 0);
    animGroup.add(crossbar);
    barGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const knob = makeMesh(`lamp_crossbar_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matTrim);
      knob.position.set(sx * (L.crossbarHalfW + 0.016 * S), L.crossbarY, 0);
      animGroup.add(knob);
    }
    knobGeo.dispose();

    const scrollArmGeo = makeTaperedTube([
      [0.025 * S, L.crossbarY - 0.14 * S, 0],
      [0.14 * S, L.crossbarY - 0.10 * S, 0],
      [0.24 * S, L.crossbarY - 0.01 * S, 0]
    ], [0.013 * S, 0.011 * S, 0.010 * S], 10, 8);
    const scrollArm = makeMesh('lamp_sign_scroll_brace', scrollArmGeo, matIron);
    animGroup.add(scrollArm);
    scrollArmGeo.dispose();

    const signW = 0.34 * S;
    const signH = 0.14 * S;
    const signD = 0.026 * S;
    const signY = L.crossbarY - 0.19 * S;
    const signX = L.signMountX;
    const chainTopY = L.crossbarY - 0.008 * S;
    const chainBotY = signY + signH * 0.5 - 0.006 * S;

    for (const [cIdx, cx] of [[1, signX - signW * 0.34], [2, signX + signW * 0.34]]) {
      makeStrutBetween(
        `lamp_sign_chain_${cIdx}`,
        [cx, chainTopY, 0],
        [cx, chainBotY, 0],
        0.0075 * S,
        matTrim,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.009 * S, 1, 2.5));
    const signBoard = markNamedPart(makeMesh('lamp_street_sign', signGeo, matPlaque));
    signBoard.position.set(signX, signY, 0);
    animGroup.add(signBoard);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_lamp_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = '#9E7835';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LANTERN LN.', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 224, roughness: 0.38, metalness: 0.15, transparent: false });

    mountSurfaceDecal('lamp_sign_face_f', signBoard, matSignDecal, [signW * 0.88, signH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('lamp_sign_face_b', signBoard, matSignDecal, [signW * 0.88, signH * 0.82], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Hexagonal Victorian Gas Lantern Builder (Local Helper inside buildAsset)
  const lanternHeadGroup = makeGroup('lamp_lantern_heads');
  animGroup.add(lanternHeadGroup);

  const buildLanternHead = (prefix, posXYZ) => {
    const grp = makeGroup(`${prefix}_group`);
    grp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    lanternHeadGroup.add(grp);

    const cradleH = 0.11 * S;
    const cageH = 0.28 * S;
    const roofH = 0.15 * S;
    const finialH = 0.10 * S;
    const rBotCage = 0.115 * S;
    const rTopCage = 0.168 * S;
    const cageBotY = cradleH - 0.01 * S;
    const cageTopY = cageBotY + cageH;

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S],
      [0.052 * S, -0.018 * S],
      [0.044 * S, cradleH * 0.35],
      [rBotCage * 1.06, cradleH * 0.88],
      [rBotCage * 1.12, cradleH],
      [0, cradleH]
    ], 6));
    const cradle = markNamedPart(makeMesh(`${prefix}_cradle`, cradleGeo, matIron));
    grp.add(cradle);
    cradleGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const pBot = [Math.cos(ang) * rBotCage, cageBotY, Math.sin(ang) * rBotCage];
      const pTop = [Math.cos(ang) * rTopCage, cageTopY, Math.sin(ang) * rTopCage];
      makeStrutBetween(`${prefix}_mullion_${i + 1}`, pBot, pTop, [0.011 * S, 0.012 * S], matIron, {
        embed: 0.014 * S, radialSeg: 6, parent: grp
      });
    }

    const glassGeo = makeLatheProfile([
      [0, cageBotY + 0.012 * S],
      [rBotCage - 0.012 * S, cageBotY + 0.012 * S],
      [rTopCage - 0.014 * S, cageTopY - 0.008 * S],
      [0, cageTopY - 0.008 * S]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass`, glassGeo, matGlass, false));
    grp.add(glassMesh);
    glassGeo.dispose();

    const burnerGeo = makeLatheProfile([
      [0, cageBotY],
      [0.036 * S, cageBotY],
      [0.022 * S, cageBotY + 0.06 * S],
      [0.028 * S, cageBotY + 0.08 * S],
      [0, cageBotY + 0.08 * S]
    ], 8);
    const burner = makeMesh(`${prefix}_burner`, burnerGeo, matTrim);
    grp.add(burner);
    burnerGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, cageBotY + 0.072 * S],
      [0.034 * S, cageBotY + 0.11 * S],
      [0.044 * S, cageBotY + 0.155 * S],
      [0.028 * S, cageBotY + 0.205 * S],
      [0, cageBotY + 0.228 * S]
    ], 10);
    const flameCore = markNamedPart(makeMesh(`${prefix}_mantle_core`, flameGeo, matFlame, false));
    grp.add(flameCore);
    flameGeo.dispose();

    const reflectorGeo = makeLatheProfile([
      [0, cageTopY - 0.032 * S],
      [0.095 * S, cageTopY - 0.032 * S],
      [0.055 * S, cageTopY - 0.010 * S],
      [0, cageTopY - 0.010 * S]
    ], 8);
    const reflector = makeMesh(`${prefix}_reflector`, reflectorGeo, matTrim);
    grp.add(reflector);
    reflectorGeo.dispose();

    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cageTopY - 0.012 * S],
      [rTopCage * 1.24, cageTopY - 0.012 * S],
      [rTopCage * 1.28, cageTopY + roofH * 0.16],
      [rTopCage * 0.78, cageTopY + roofH * 0.56],
      [0.058 * S, cageTopY + roofH * 0.90],
      [0.068 * S, cageTopY + roofH],
      [0, cageTopY + roofH]
    ], 6));
    const roof = markNamedPart(makeMesh(`${prefix}_roof`, roofGeo, matIron));
    grp.add(roof);
    roofGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cageTopY + roofH - 0.010 * S],
      [0.042 * S, cageTopY + roofH + finialH * 0.18],
      [0.024 * S, cageTopY + roofH + finialH * 0.42],
      [0.032 * S, cageTopY + roofH + finialH * 0.58],
      [0.008 * S, cageTopY + roofH + finialH * 0.92],
      [0, cageTopY + roofH + finialH]
    ], 8));
    const finial = markNamedPart(makeMesh(`${prefix}_finial`, finialGeo, matTrim));
    grp.add(finial);
    finialGeo.dispose();
  };

  if (lanternCount === 'single') {
    buildLanternHead('lantern_main', [0, L.lanternBaseY, 0]);
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const brGeo = makeTaperedTube([
        [ca * 0.042 * S, L.capitalBaseY - 0.14 * S, sa * 0.042 * S],
        [ca * 0.135 * S, L.capitalBaseY - 0.03 * S, sa * 0.135 * S],
        [ca * 0.095 * S, L.lanternBaseY + 0.07 * S, sa * 0.095 * S]
      ], [0.012 * S, 0.011 * S, 0.010 * S], 10, 6);
      const br = makeMesh(`lamp_capital_scroll_${i + 1}`, brGeo, matIron);
      animGroup.add(br);
      brGeo.dispose();
    }
  } else {
    const centerSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.capitalTopY - 0.014 * S],
      [0.064 * S, L.capitalTopY + 0.04 * S],
      [0.036 * S, L.capitalTopY + 0.14 * S],
      [0.048 * S, L.capitalTopY + 0.19 * S],
      [0.012 * S, L.capitalTopY + 0.31 * S],
      [0, L.capitalTopY + 0.34 * S]
    ], 8));
    const centerSpire = markNamedPart(makeMesh('lamp_center_spire', centerSpireGeo, matTrim));
    animGroup.add(centerSpire);
    centerSpireGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armGeo = makeTaperedTube([
        [0, L.capitalBaseY + 0.04 * S, 0],
        [sx * L.armSpanX * 0.42, L.capitalBaseY - 0.04 * S, 0],
        [sx * L.armSpanX * 0.85, L.armTipY - 0.08 * S, 0],
        [sx * L.armSpanX, L.armTipY + 0.012 * S, 0]
      ], [0.026 * S, 0.022 * S, 0.019 * S, 0.018 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`lamp_cantilever_arm_${sideTag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const scrollGeo = makeTaperedTube([
        [sx * 0.035 * S, L.capitalBaseY - 0.24 * S, 0],
        [sx * L.armSpanX * 0.36, L.capitalBaseY - 0.18 * S, 0],
        [sx * L.armSpanX * 0.62, L.capitalBaseY - 0.02 * S, 0]
      ], [0.013 * S, 0.011 * S, 0.010 * S], 10, 6);
      const scrollMesh = makeMesh(`lamp_arm_scroll_${sideTag}`, scrollGeo, matTrim);
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      buildLanternHead(`lantern_${sideTag}`, [sx * L.armSpanX, L.armTipY, 0]);
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topFinialY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [lanternCount === 'double' ? L.armSpanX : 0, L.primaryLightY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_2', animGroup, [L.signMountX, L.crossbarY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([stonePlinth, baseFlange, pedestalMesh, postShaft, capitalMesh], {
    name: 'col_lamp_post',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternHeadGroup, {
    name: 'col_lamp_head',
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