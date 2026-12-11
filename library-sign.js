// Asset: library_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Heritage cantilevered wood & brass library street sign with hanging double-sided plaque, optional sub-plaque & warm brass lantern.
export const meta = {
  id: 'library_sign',
  name: 'Library Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['library', 'sign', 'signage', 'street', 'campus', 'lantern', 'heritage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of post finial or lantern roof for small bird/vfx perches',
    slot_1: 'Front plinth ledge beside the post for a small planter or lantern prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'botanical_green', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.10
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubPlaque: {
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
      label: 'Heritage Oak Library Sign',
      values: { colorway: 'heritage_oak', accentColor: '', signHeight: 2.85, hasLantern: true, hasSubPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Garden Sign',
      values: { colorway: 'botanical_green', accentColor: '', signHeight: 2.40, hasLantern: false, hasSubPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Civic Library Post',
      values: { colorway: 'heritage_oak', accentColor: '#FFCA3A', signHeight: 3.50, hasLantern: true, hasSubPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Library Sign',
      values: { colorway: 'midnight_slate', accentColor: '#FF9E2C', signHeight: 3.00, hasLantern: true, hasSubPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Finial Reading Room Sign',
      values: { colorway: 'botanical_green', accentColor: '#00E5FF', signHeight: 2.70, hasLantern: false, hasSubPlaque: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'library_book_return_box',
    'campus_notice_kiosk',
    'brass_reading_lamp',
    'wooden_library_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'botanical_green', 'midnight_slate'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.40, 3.60, 2.85);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const hasSubPlaque = options.hasSubPlaque !== undefined ? Boolean(options.hasSubPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasLantern, hasSubPlaque, nightMode, scale: scaleVal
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
    heritage_oak:    { wood: '#8A5630', board: '#5D371E', stone: '#868D96', iron: '#343B44', brass: '#D4A24C', panelBg: '#274337', glow: '#FF9E2C' },
    botanical_green: { wood: '#355E4B', board: '#264638', stone: '#949A9E', iron: '#2F363D', brass: '#DFB158', panelBg: '#1D372C', glow: '#FFB84D' },
    midnight_slate:  { wood: '#434C5C', board: '#2E3542', stone: '#6E7580', iron: '#242932', brass: '#C8A45D', panelBg: '#1F2A3C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = signHeight * S;
  const plinthW = 0.58 * S;
  const plinthD = 0.58 * S;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.10 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const postX = -0.36 * S;
  const postW = 0.16 * S;
  const postD = 0.16 * S;
  const crownH = hasLantern ? 0.42 * S : 0.24 * S;
  const postH = totalH - plinthTopY - crownH;
  const postTopY = plinthTopY + postH;
  const barY = postTopY - 0.22 * S;
  const rBar = 0.026 * S;
  const armStartX = postX - 0.22 * S;
  const armEndX = postX + 1.08 * S;
  const signCenterX = postX + 0.60 * S;
  const signW = 0.86 * S;
  const signH = 0.44 * S;
  const signD = 0.068 * S;
  const chainLen = 0.13 * S;
  const signTopLocalY = -rBar - chainLen;
  const signCenterLocalY = signTopLocalY - signH * 0.5;
  const subW = 0.62 * S;
  const subH = 0.17 * S;
  const subD = 0.052 * S;
  const subChainLen = 0.075 * S;
  const subTopLocalY = signCenterLocalY - signH * 0.5 - subChainLen;
  const subCenterLocalY = subTopLocalY - subH * 0.5;
  const finialTopY = postTopY + crownH;

  const L = strictLayout({
    S, totalH, plinthW, plinthD, plinthH1, plinthH2, plinthTopY,
    postX, postW, postD, crownH, postH, postTopY, barY, rBar,
    armStartX, armEndX, signCenterX, signW, signH, signD, chainLen,
    signTopLocalY, signCenterLocalY, subW, subH, subD, subChainLen,
    subTopLocalY, subCenterLocalY, finialTopY, hasLantern, hasSubPlaque
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBoard = makeMat('mat_sign_board', 'wood_natural', {
    color: pal.board, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_sign_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matMainDecal = makeCanvasDecal('mat_library_main_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.strokeStyle = '#F2D078';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    const cx = w * 0.5;
    const by = 68;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, by + 18);
    ctx2d.quadraticCurveTo(cx - 26, by + 6, cx - 50, by + 14);
    ctx2d.lineTo(cx - 50, by - 14);
    ctx2d.quadraticCurveTo(cx - 26, by - 22, cx, by - 8);
    ctx2d.quadraticCurveTo(cx + 26, by - 22, cx + 50, by - 14);
    ctx2d.lineTo(cx + 50, by + 14);
    ctx2d.quadraticCurveTo(cx + 26, by + 6, cx, by + 18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, by - 8);
    ctx2d.lineTo(cx, by + 18);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.fillText('LIBRARY', w * 0.5, h * 0.60, w * 0.80);

    ctx2d.fillStyle = '#E5BE67';
    ctx2d.font = '600 22px Georgia, serif';
    ctx2d.fillText('PUBLIC READING HALL', w * 0.5, h * 0.81, w * 0.76);
  }, {
    width: 512, height: 256, roughness: 0.44, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE4B5', nightEmissiveIntensity: 0.36
  });

  const matSubDecal = makeCanvasDecal('mat_library_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2516';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('OPEN DAILY · 9–8', w * 0.5, h * 0.52, w * 0.84);
  }, {
    width: 512, height: 128, roughness: 0.46, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE4B5', nightEmissiveIntensity: 0.28
  });

  const matHoursDecal = makeCanvasDecal('mat_library_hours_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5BE67';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('BOOKS', w * 0.5, h * 0.36, w * 0.78);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '600 26px Georgia, serif';
    ctx2d.fillText('& ARCHIVE', w * 0.5, h * 0.68, w * 0.78);
  }, {
    width: 256, height: 192, roughness: 0.42, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE4B5', nightEmissiveIntensity: 0.22
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_board) matByName.mat_sign_board.color.set(p.board);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_bulb) {
      matByName.mat_sign_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_sign_bulb, gHex, 0.14);
      setNightEmissive(matByName.mat_sign_bulb, gHex, 1.55);
    }
    if (matByName.mat_library_main_decal) {
      setDayEmissive(matByName.mat_library_main_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_library_main_decal, '#FFE4B5', 0.36);
    }
    if (matByName.mat_library_sub_decal) {
      setDayEmissive(matByName.mat_library_sub_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_library_sub_decal, '#FFE4B5', 0.28);
    }
    if (matByName.mat_library_hours_decal) {
      setDayEmissive(matByName.mat_library_hours_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_library_hours_decal, '#FFE4B5', 0.22);
    }
  });

  // Stepped stone plinth + forged iron post shoe
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.022 * S, 2, smooth, 0.94));
  const plinthBase = markNamedPart(makeMesh('sign_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(L.postX, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.78, L.plinthH2, L.plinthD * 0.78, 0.018 * S, 2, smooth, 0.92));
  const plinthCap = markNamedPart(makeMesh('sign_plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(L.postX, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.068 * S, 0.13 * S, L.postD + 0.068 * S, 0.016 * S, 2, 2.5, 0.88));
  const postShoe = markNamedPart(makeMesh('post_iron_shoe', shoeGeo, matIron));
  postShoe.position.set(L.postX, L.plinthTopY + 0.055 * S, 0);
  animGroup.add(postShoe);
  shoeGeo.dispose();

  const rBolt = 0.013 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`shoe_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(L.postX + sx * (L.postW * 0.5 + 0.024 * S), L.plinthTopY + 0.018 * S, sz * (L.postD * 0.5 + 0.024 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Main tapered wood post + decorative mid/top collars + front notice plaque
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.03 * S, L.postD, 0.022 * S, 2, smooth, 0.88);
  const mainPost = markNamedPart(makeMesh('sign_main_post', postGeo, matWood));
  mainPost.position.set(L.postX, L.plinthTopY + L.postH * 0.5 - 0.01 * S, 0);
  animGroup.add(mainPost);
  postGeo.dispose();

  const collarMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.056 * S, L.postD + 0.036 * S, 0.012 * S, 2, 2.5));
  const collarMid = makeMesh('post_collar_mid', collarMidGeo, matBrass);
  collarMid.position.set(L.postX, L.plinthTopY + L.postH * 0.42, 0);
  animGroup.add(collarMid);

  const collarTop = makeMesh('post_collar_top', collarMidGeo, matIron);
  collarTop.position.set(L.postX, L.barY, 0);
  animGroup.add(collarTop);
  collarMidGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.052 * S, 0.048 * S, L.postD + 0.052 * S, 0.014 * S, 2, 2.5, 1.08));
  const postCap = markNamedPart(makeMesh('post_top_cap', capPlateGeo, matWood));
  postCap.position.set(L.postX, L.postTopY - 0.012 * S, 0);
  animGroup.add(postCap);
  capPlateGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.08, 0.14 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const postPlaque = markNamedPart(makeMesh('post_hours_plaque', plaqueFrameGeo, matBrass));
  postPlaque.position.set(L.postX, L.plinthTopY + L.postH * 0.58, L.postD * 0.49);
  animGroup.add(postPlaque);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('post_hours_decal', postPlaque, matHoursDecal, [L.postW * 0.90, 0.112 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Post crown: either warm heritage brass lantern OR sculpted brass finial + open book crest
  if (hasLantern) {
    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.064 * S, 0.025 * S], [0.042 * S, 0.045 * S], [0.058 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    const lanternBase = markNamedPart(makeMesh('lantern_pedestal', lanternBaseGeo, matIron));
    lanternBase.position.set(L.postX, L.postTopY + 0.005 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const cageY0 = L.postTopY + 0.075 * S;
    const cageH = 0.21 * S;
    const rCageBot = 0.062 * S;
    const rCageTop = 0.088 * S;

    const glassGeo = makeLatheProfile([
      [0, 0], [rCageBot * 0.88, 0], [rCageTop * 0.86, cageH], [0, cageH]
    ], 8);
    const lanternGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(L.postX, cageY0, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.012 * S], [0.036 * S, 0.058 * S], [0.026 * S, 0.105 * S], [0, 0.125 * S]
    ], 12);
    const lanternBulb = markNamedPart(makeMesh('lantern_bulb', bulbGeo, matBulb, false));
    lanternBulb.position.set(L.postX, cageY0 + 0.038 * S, 0);
    animGroup.add(lanternBulb);
    bulbGeo.dispose();

    for (let mi = 0; mi < 4; mi++) {
      const ang = (mi * Math.PI) * 0.5 + Math.PI * 0.25;
      const pA = [L.postX + Math.cos(ang) * rCageBot, cageY0 - 0.006 * S, Math.sin(ang) * rCageBot];
      const pB = [L.postX + Math.cos(ang) * rCageTop, cageY0 + cageH + 0.008 * S, Math.sin(ang) * rCageTop];
      makeStrutBetween(`lantern_mullion_${mi + 1}`, pA, pB, 0.011 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
    }

    const hoodGeo = makeLatheProfile([
      [0, 0], [0.128 * S, 0], [0.118 * S, 0.022 * S], [0.062 * S, 0.082 * S],
      [0.024 * S, 0.105 * S], [0.032 * S, 0.122 * S], [0, 0.145 * S]
    ], 12);
    const lanternHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
    lanternHood.position.set(L.postX, cageY0 + cageH - 0.004 * S, 0);
    animGroup.add(lanternHood);
    hoodGeo.dispose();
  } else {
    const finialGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.064 * S, 0.032 * S], [0.036 * S, 0.068 * S],
      [0.068 * S, 0.125 * S], [0.056 * S, 0.175 * S], [0.018 * S, 0.215 * S], [0, 0.24 * S]
    ], 16);
    const postFinial = markNamedPart(makeMesh('post_brass_finial', finialGeo, matBrass));
    postFinial.position.set(L.postX, L.postTopY + 0.004 * S, 0);
    animGroup.add(postFinial);
    finialGeo.dispose();
  }

  // Cantilevered crossbar + brass end finials + wrought-iron scrollwork bracket
  const barLen = L.armEndX - L.armStartX;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, L.rBar * 2.0, L.rBar * 2.0, 0.010 * S, 2, 2.5));
  const crossbar = markNamedPart(makeMesh('sign_crossbar', barGeo, matIron));
  crossbar.position.set((L.armStartX + L.armEndX) * 0.5, L.barY, 0);
  animGroup.add(crossbar);
  barGeo.dispose();

  const armCapGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0.008 * S], [0.034 * S, 0.042 * S], [0.046 * S, 0.072 * S], [0, 0.115 * S]
  ], 14);
  const armFrontCap = markNamedPart(makeMesh('crossbar_front_finial', armCapGeo, matBrass));
  armFrontCap.rotation.z = -Math.PI * 0.5;
  armFrontCap.position.set(L.armEndX - 0.012 * S, L.barY, 0);
  animGroup.add(armFrontCap);

  const armRearCap = makeMesh('crossbar_rear_finial', armCapGeo, matBrass);
  armRearCap.rotation.z = Math.PI * 0.5;
  armRearCap.position.set(L.armStartX + 0.012 * S, L.barY, 0);
  animGroup.add(armRearCap);
  armCapGeo.dispose();

  makeStrutBetween(
    'bracket_diag_brace',
    [L.postX + L.postW * 0.35, L.barY - 0.42 * S, 0],
    [L.postX + 0.48 * S, L.barY - 0.01 * S, 0],
    0.016 * S, matIron, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );

  const scrollLowerGeo = makeTaperedTube([
    [L.postX + L.postW * 0.38, L.barY - 0.30 * S, 0],
    [L.postX + 0.22 * S, L.barY - 0.26 * S, 0],
    [L.postX + 0.28 * S, L.barY - 0.14 * S, 0],
    [L.postX + 0.16 * S, L.barY - 0.10 * S, 0],
    [L.postX + 0.20 * S, L.barY - 0.17 * S, 0]
  ], 0.012 * S, 18, 6, { profile: 'rect', normalHint: [0, 0, 1] });
  const scrollLower = markNamedPart(makeMesh('bracket_lower_scroll', scrollLowerGeo, matIron));
  animGroup.add(scrollLower);
  scrollLowerGeo.dispose();

  const scrollUpperGeo = makeTaperedTube([
    [L.postX + L.postW * 0.38, L.barY + 0.12 * S, 0],
    [L.postX + 0.20 * S, L.barY + 0.14 * S, 0],
    [L.postX + 0.42 * S, L.barY + 0.04 * S, 0],
    [L.postX + 0.68 * S, L.barY + 0.02 * S, 0]
  ], 0.011 * S, 18, 6, { profile: 'rect', normalHint: [0, 0, 1] });
  const scrollUpper = markNamedPart(makeMesh('bracket_upper_scroll', scrollUpperGeo, matBrass));
  animGroup.add(scrollUpper);
  scrollUpperGeo.dispose();

  // Swinging hanging signboard assembly (Zeroed Rest Pose at crossbar axis)
  const signboardPivot = markNamedPart(mountPivotAtLocal('signboard_pivot', animGroup, [L.signCenterX, L.barY, 0], {
    role: 'sign_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.0, swayHz: 0.45 }
  }));

  const chainX = L.signW * 0.34;
  const ringGeo = new THREE.TorusGeometry(L.rBar + 0.012 * S, 0.010 * S, 8, 16);
  const eyeGeo = new THREE.TorusGeometry(0.018 * S, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * chainX;
    const ring = makeMesh(`hang_ring_${tag}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(hx, 0, 0);
    signboardPivot.add(ring);

    makeStrutBetween(
      `hang_chain_${tag}`,
      [hx, -L.rBar * 0.65, 0],
      [hx, L.signTopLocalY + 0.012 * S, 0],
      0.009 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: signboardPivot }
    );

    const eye = makeMesh(`sign_eyebolt_${tag}`, eyeGeo, matBrass);
    eye.position.set(hx, L.signTopLocalY + 0.010 * S, 0);
    signboardPivot.add(eye);
  }
  ringGeo.dispose();
  eyeGeo.dispose();

  const signBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.018 * S, 2, smooth));
  const signBody = markNamedPart(makeMesh('library_sign_board', signBodyGeo, matBoard));
  signBody.position.set(0, L.signCenterLocalY, 0);
  signboardPivot.add(signBody);
  signBodyGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.032 * S, 0.036 * S, L.signD + 0.018 * S, 0.010 * S, 1, 2.6));
  const topRail = makeMesh('sign_top_rail', topRailGeo, matWood);
  topRail.position.set(0, L.signTopLocalY + 0.004 * S, 0);
  signboardPivot.add(topRail);

  const botRail = makeMesh('sign_bot_rail', topRailGeo, matWood);
  botRail.position.set(0, L.signCenterLocalY - L.signH * 0.5 - 0.004 * S, 0);
  signboardPivot.add(botRail);
  topRailGeo.dispose();

  const cornerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, -0.034 * S], [0.034 * S, -0.034 * S], [0.034 * S, 0.034 * S], [-0.034 * S, 0.034 * S]],
    L.signD + 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.signW * 0.5 - 0.022 * S);
      const cy = L.signCenterLocalY + sy * (L.signH * 0.5 - 0.022 * S);
      const corner = makeMesh(`sign_corner_${cTag}`, cornerPlateGeo, matBrass);
      corner.position.set(cx, cy, 0);
      signboardPivot.add(corner);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`sign_rivet_${cTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        rv.position.set(cx, cy, sz * (L.signD * 0.5 + 0.009 * S));
        signboardPivot.add(rv);
      }
    }
  }
  cornerPlateGeo.dispose();
  rivetGeo.dispose();

  // Double-sided crisp 512px LIBRARY typography decals (+Z front and -Z back)
  mountSurfaceDecal('library_sign_front_decal', signBody, matMainDecal, [L.signW * 0.80, L.signH * 0.72], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: signboardPivot
  });
  mountSurfaceDecal('library_sign_back_decal', signBody, matMainDecal, [L.signW * 0.80, L.signH * 0.72], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: signboardPivot
  });

  // Optional lower hanging sub-plaque ("OPEN DAILY")
  if (hasSubPlaque) {
    const subChainX = L.subW * 0.34;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `sub_chain_${tag}`,
        [sx * subChainX, L.signCenterLocalY - L.signH * 0.5 + 0.012 * S, 0],
        [sx * subChainX, L.subTopLocalY + 0.012 * S, 0],
        0.007 * S, matBrass, { embed: 0.014 * S, radialSeg: 6, parent: signboardPivot }
      );
    }
    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.014 * S, 2, smooth));
    const subBody = markNamedPart(makeMesh('library_sub_plaque', subGeo, matWood));
    subBody.position.set(0, L.subCenterLocalY, 0);
    signboardPivot.add(subBody);
    subGeo.dispose();

    mountSurfaceDecal('sub_plaque_front_decal', subBody, matSubDecal, [L.subW * 0.84, L.subH * 0.72], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: signboardPivot
    });
    mountSurfaceDecal('sub_plaque_back_decal', subBody, matSubDecal, [L.subW * 0.84, L.subH * 0.72], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: signboardPivot
    });
  }

  // Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [L.postX, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postX, L.plinthH1, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBase, mainPost, crossbar], {
    name: 'col_sign_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(signboardPivot, {
    name: 'col_sign_board',
    type: 'box',
    parentNode: signboardPivot,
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