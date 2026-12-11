// Asset: swinging_wooden_shop_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'swinging_wooden_shop_sign',
  name: 'Swinging Wooden Shop Sign',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'swinging_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['shop', 'sign', 'wooden', 'swinging', 'village', 'tavern', 'lantern', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial perch on main timber post for birds, ribbons, or status VFX',
    slot_1: 'Front stone plinth ledge for small planter pots, crates, or floor lanterns',
    sign_emblem_front: 'Front center of the swinging wooden signboard for glowing status or quest markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tavern_oak',
      options: ['tavern_oak', 'bakery_cream', 'blacksmith_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.15,
      max: 3.05,
      step: 0.10
    },
    signStyle: {
      type: 'select',
      group: 'structure',
      default: 'shield',
      options: ['shield', 'scroll_plank', 'barrel_round']
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Tavern Oak Sign',
      values: { colorway: 'tavern_oak', accentColor: '', postHeight: 2.55, signStyle: 'shield', hasLantern: true, swingAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cottage Sign',
      values: { colorway: 'bakery_cream', accentColor: '', postHeight: 2.15, signStyle: 'scroll_plank', hasLantern: false, swingAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Guild Signpost',
      values: { colorway: 'blacksmith_iron', accentColor: '', postHeight: 3.05, signStyle: 'shield', hasLantern: true, swingAmount: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Lantern Sign',
      values: { colorway: 'tavern_oak', accentColor: '#FF9E2C', postHeight: 2.65, signStyle: 'barrel_round', hasLantern: true, swingAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Forge Banner Plank',
      values: { colorway: 'blacksmith_iron', accentColor: '#FF5E3A', postHeight: 2.45, signStyle: 'scroll_plank', hasLantern: true, swingAmount: -0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_market_stall',
    'wall_mounted_iron_lantern',
    'village_notice_board',
    'oak_tavern_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tavern_oak', 'bakery_cream', 'blacksmith_iron'], 'tavern_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.15, 3.05, 2.55);
  const signStyle = pick(options.signStyle, ['shield', 'scroll_plank', 'barrel_round'], 'shield');
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, signStyle, hasLantern, swingAmount, nightMode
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
    tavern_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      board: '#A87444',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      decalBg: '#5C3A1E',
      decalBorder: '#D4A24C',
      decalInk: '#FFF6E5',
      title: 'GOLDEN OAK',
      subtitle: 'TAVERN & INN'
    },
    bakery_cream: {
      wood: '#A6784C',
      darkWood: '#7A5230',
      board: '#EADBC4',
      stone: '#8C8984',
      iron: '#444B54',
      brass: '#D9A74A',
      glow: '#FFB84D',
      decalBg: '#F4E8D4',
      decalBorder: '#8B5A32',
      decalInk: '#4A2E16',
      title: 'SUNRISE BAKE',
      subtitle: 'FRESH DAILY'
    },
    blacksmith_iron: {
      wood: '#6B482E',
      darkWood: '#4B3220',
      board: '#5A3D28',
      stone: '#666E7A',
      iron: '#2E343D',
      brass: '#C98A3A',
      glow: '#FF6B35',
      decalBg: '#322923',
      decalBorder: '#C98A3A',
      decalInk: '#F5DFC2',
      title: 'IRONFORGE',
      subtitle: 'ARMS & TOOLS'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.tavern_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const postX = -0.42;
  const plinthH = 0.24;
  const plinthCapH = 0.068;
  const postW = 0.175;
  const postTopY = postHeight - 0.08;
  const armY = postHeight - 0.30;
  const armStartX = postX - 0.18;
  const armEndX = hasLantern ? 0.86 : 0.68;
  const armLen = armEndX - armStartX;
  const armCenterX = (armStartX + armEndX) * 0.5;
  const armH = 0.125;
  const armD = 0.135;
  const signCenterX = 0.14;
  const hingeY = armY - armH * 0.5 - 0.028;
  const chainLen = 0.19;
  const boardW = signStyle === 'scroll_plank' ? 0.84 : (signStyle === 'barrel_round' ? 0.66 : 0.72);
  const boardH = signStyle === 'scroll_plank' ? 0.48 : (signStyle === 'barrel_round' ? 0.66 : 0.66);
  const boardD = 0.068;
  const chainHalfSpan = signStyle === 'barrel_round' ? 0.19 : (signStyle === 'scroll_plank' ? 0.27 : 0.22);
  const swingRad = swingAmount * 0.52;
  const lanternX = armEndX - 0.09;
  const lanternHingeY = armY - armH * 0.5 - 0.032;

  const L = strictLayout({
    postX,
    postHeight,
    plinthH,
    plinthCapH,
    postW,
    postTopY,
    armY,
    armStartX,
    armEndX,
    armLen,
    armCenterX,
    armH,
    armD,
    signCenterX,
    hingeY,
    chainLen,
    boardW,
    boardH,
    boardD,
    chainHalfSpan,
    swingRad,
    lanternX,
    lanternHingeY
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_sign_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBoard = makeMat('mat_sign_board', 'primary_surface', {
    color: pal.board,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const isRoundSign = signStyle === 'barrel_round';
  const matSignDecal = makeCanvasDecal('mat_sign_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    if (isRoundSign) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rOuter = Math.min(w, h) * 0.46;
      ctx2d.strokeStyle = pal.decalBorder;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter - 16, 0, Math.PI * 2);
      ctx2d.stroke();
    } else {
      ctx2d.strokeStyle = pal.decalBorder;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(16, 16, w - 32, h - 32);
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(28, 28, w - 56, h - 56);
    }

    const cx = w * 0.5;
    const iconY = h * 0.34;
    ctx2d.fillStyle = pal.decalBorder;
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 5;

    if (colorway === 'bakery_cream') {
      ctx2d.beginPath();
      ctx2d.ellipse(cx, iconY, 54, 24, 0, Math.PI, Math.PI * 2);
      ctx2d.ellipse(cx, iconY + 6, 44, 18, 0, 0, Math.PI);
      ctx2d.fill();
      ctx2d.stroke();
    } else if (colorway === 'blacksmith_iron') {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 56, iconY - 12);
      ctx2d.lineTo(cx + 52, iconY - 12);
      ctx2d.lineTo(cx + 32, iconY + 12);
      ctx2d.lineTo(cx + 42, iconY + 34);
      ctx2d.lineTo(cx - 42, iconY + 34);
      ctx2d.lineTo(cx - 32, iconY + 12);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    } else {
      ctx2d.beginPath();
      ctx2d.roundRect(cx - 30, iconY - 22, 52, 56, 8);
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx + 22, iconY + 6, 16, -Math.PI * 0.5, Math.PI * 0.5);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.decalInk;
      ctx2d.beginPath();
      ctx2d.arc(cx - 14, iconY - 26, 14, 0, Math.PI * 2);
      ctx2d.arc(cx + 2, iconY - 30, 16, 0, Math.PI * 2);
      ctx2d.arc(cx + 16, iconY - 24, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText(pal.title, cx, h * 0.66, w - 84);
    ctx2d.fillStyle = pal.decalBorder;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.subtitle, cx, h * 0.80, w - 96);
  }, {
    width: 512,
    height: isRoundSign ? 512 : 384,
    clipCircle: isRoundSign,
    roughness: 0.56,
    metalness: 0.08,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tavern_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_dark_wood) matByName.mat_sign_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sign_board) matByName.mat_sign_board.color.set(p.board);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
    if (matByName.mat_sign_emblem_decal) {
      setDayEmissive(matByName.mat_sign_emblem_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_emblem_decal, gHex, 0.24);
    }
  });

  // 1. Stone Plinth & Iron Post Shoe
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, L.plinthH, 0.54, 0.036, {
    segments: 2, smoothness: smoothVal, taper: 0.84
  }));
  const plinthMesh = markNamedPart(makeMesh('sign_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(L.postX, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.41, L.plinthCapH, 0.41, 0.018, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const plinthCap = makeMesh('sign_plinth_cap', plinthCapGeo, matStone);
  plinthCap.position.set(L.postX, L.plinthH + L.plinthCapH * 0.5 - 0.01, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.145, 0.24, 0.014, 2, 2.55));
  const shoeMesh = markNamedPart(makeMesh('sign_post_shoe', shoeGeo, matIron));
  shoeMesh.position.set(L.postX, L.plinthH + L.plinthCapH + 0.055, 0);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  // 2. Main Timber Post, Collar Bands & Finial Cap
  const trunkH = L.postTopY - (L.plinthH + 0.02);
  const trunkGeo = makeRoundedBox(L.postW, trunkH, L.postW, 0.022, {
    segments: 2, smoothness: smoothVal, taper: 0.92
  });
  const trunkMesh = markNamedPart(makeMesh('sign_main_post', trunkGeo, matWood));
  trunkMesh.position.set(L.postX, L.plinthH + 0.02 + trunkH * 0.5, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, 0.052, L.postW + 0.032, 0.010, 1, 2.7));
  const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);
  const bandHeights = [L.plinthH + 0.58, L.armY - 0.42, L.armY + 0.11];
  for (const [bIdx, by] of bandHeights.entries()) {
    const band = makeMesh(`post_iron_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(L.postX, by, 0);
    animGroup.add(band);
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`post_band_rivet_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(L.postX, by, sz * (L.postW * 0.5 + 0.020));
      animGroup.add(bolt);
    }
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoeBolt = makeMesh(`shoe_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      shoeBolt.position.set(L.postX + sx * 0.075, L.plinthH + L.plinthCapH + 0.065, sz * 0.122);
      animGroup.add(shoeBolt);
    }
  }
  bandGeo.dispose();

  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.055, 0.24, 0.014, 2, 2.4));
  const postCap = markNamedPart(makeMesh('sign_post_cap', postCapGeo, matDarkWood));
  postCap.position.set(L.postX, L.postTopY + 0.015, 0);
  animGroup.add(postCap);
  postCapGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.0],
    [0.062, 0.0],
    [0.052, 0.026],
    [0.028, 0.044],
    [0.044, 0.078],
    [0.032, 0.112],
    [0.010, 0.136],
    [0, 0.145]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('sign_post_finial', finialGeo, matBrass));
  finialMesh.position.set(L.postX, L.postTopY + 0.036, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Cantilevered Crossarm, End Caps, Knee Brace & Wrought-Iron Scrollwork
  const armGeo = makeRoundedBox(L.armLen, L.armH, L.armD, 0.018, 2, smoothVal);
  const armMesh = markNamedPart(makeMesh('sign_crossarm', armGeo, matDarkWood));
  armMesh.position.set(L.armCenterX, L.armY, 0);
  animGroup.add(armMesh);
  armGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.armH + 0.022, L.armD + 0.022, 0.010, 1, 2.6));
  const rearCap = makeMesh('crossarm_rear_cap', endCapGeo, matIron);
  rearCap.position.set(L.armStartX + 0.012, L.armY, 0);
  animGroup.add(rearCap);
  const frontCap = makeMesh('crossarm_front_cap', endCapGeo, matIron);
  frontCap.position.set(L.armEndX - 0.012, L.armY, 0);
  animGroup.add(frontCap);
  endCapGeo.dispose();

  const tipFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.0],
    [0.042, 0.0],
    [0.034, 0.035],
    [0.018, 0.078],
    [0.026, 0.095],
    [0.008, 0.135],
    [0, 0.145]
  ], 12));
  const tipFinial = makeMesh('crossarm_tip_finial', tipFinialGeo, matBrass);
  tipFinial.rotation.z = -Math.PI * 0.5;
  tipFinial.position.set(L.armEndX + 0.006, L.armY, 0);
  animGroup.add(tipFinial);
  tipFinialGeo.dispose();

  const kneeBrace = markNamedPart(makeStrutBetween(
    'crossarm_knee_brace',
    [L.postX + 0.06, L.armY - 0.42, 0],
    [L.postX + 0.44, L.armY - 0.04, 0],
    [0.034, 0.030],
    matWood,
    { embed: 0.025, radialSeg: 8, parent: animGroup }
  ));
  kneeBrace.rotation.y += 0;

  const topScrollPts = [
    [L.postX + 0.05, L.postTopY - 0.02, 0],
    [L.postX + 0.22, L.postTopY - 0.01, 0],
    [L.postX + 0.44, L.armY + 0.16, 0],
    [L.postX + 0.64, L.armY + 0.055, 0]
  ];
  const topScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(topScrollPts, [0.016, 0.014, 0.013, 0.014], 16, 8, {
    profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1]
  }));
  const topScroll = markNamedPart(makeMesh('iron_top_scroll', topScrollGeo, matIron));
  animGroup.add(topScroll);
  topScrollGeo.dispose();

  const underScrollPts = [
    [L.postX + 0.06, L.armY - 0.28, 0],
    [L.postX + 0.17, L.armY - 0.22, 0],
    [L.postX + 0.16, L.armY - 0.13, 0],
    [L.postX + 0.26, L.armY - 0.055, 0]
  ];
  const underScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(underScrollPts, [0.012, 0.011, 0.010, 0.011], 14, 8, {
    profile: 'rect', aspect: 0.75, normalHint: [0, 0, 1]
  }));
  const underScroll = makeMesh('iron_under_scroll', underScrollGeo, matIron);
  animGroup.add(underScroll);
  underScrollGeo.dispose();

  // 4. Twin Crossarm Eye-Bolts
  const ringGeo = new THREE.TorusGeometry(0.024, 0.007, 8, 14);
  const stemGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.05, 8);
  for (const [hIdx, sx] of [-1, 1].entries()) {
    const hx = L.signCenterX + sx * L.chainHalfSpan;
    const stem = makeMesh(`sign_eye_stem_${hIdx + 1}`, stemGeo, matIron);
    stem.position.set(hx, L.armY - L.armH * 0.5 - 0.006, 0);
    animGroup.add(stem);
    const ring = makeMesh(`sign_eye_ring_${hIdx + 1}`, ringGeo, matIron);
    ring.position.set(hx, L.hingeY, 0);
    animGroup.add(ring);
  }
  stemGeo.dispose();

  // 5. Swinging Sign Rig (`sign_pivot` -> `sign_swing_offset`)
  const signPivot = markNamedPart(mountPivotAtLocal('sign_pivot', animGroup, [L.signCenterX, L.hingeY, 0], {
    role: 'sign_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: (swingAmount + 1) * 0.5,
    idleMotion: { swayAmpDeg: 7, swayHz: 0.55 }
  }));
  const signSwingOffset = makeOffsetGroup(signPivot, 'sign_swing_offset', { rot: [L.swingRad, 0, 0] });

  const linkGeo = new THREE.TorusGeometry(0.021, 0.0065, 8, 12);
  for (const [cIdx, sx] of [-1, 1].entries()) {
    const cx = sx * L.chainHalfSpan;
    for (let li = 0; li < 4; li++) {
      const link = makeMesh(`sign_chain_${cIdx + 1}_${li + 1}`, linkGeo, matIron);
      link.position.set(cx, -0.025 - li * 0.044, 0);
      if (li % 2 === 0) link.rotation.y = Math.PI * 0.5;
      signSwingOffset.add(link);
    }
    makeStrutBetween(
      `sign_chain_core_${cIdx + 1}`,
      [cx, 0, 0],
      [cx, -L.chainLen - 0.02, 0],
      [0.006, 0.006],
      matIron,
      { embed: 0.01, radialSeg: 6, parent: signSwingOffset }
    );
  }
  linkGeo.dispose();

  const boardCenterY = -L.chainLen - L.boardH * 0.5;
  let boardGeo;
  if (signStyle === 'scroll_plank') {
    const hw = L.boardW * 0.5;
    const hh = L.boardH * 0.5;
    boardGeo = makeBeveledExtrude([
      [-hw + 0.05, hh],
      [hw - 0.05, hh],
      [hw, hh - 0.06],
      [hw - 0.035, 0],
      [hw, -hh + 0.06],
      [hw - 0.05, -hh],
      [-hw + 0.05, -hh],
      [-hw, -hh + 0.06],
      [-hw + 0.035, 0],
      [-hw, hh - 0.06]
    ], L.boardD, 0.011, { axis: 'z', cornerRadius: 0.018, bevelSegments: 2 });
  } else if (signStyle === 'barrel_round') {
    const rBoard = L.boardW * 0.5;
    const roundPts = [];
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      roundPts.push([Math.cos(a) * rBoard, Math.sin(a) * rBoard]);
    }
    boardGeo = makeBeveledExtrude(roundPts, L.boardD, 0.012, { axis: 'z', bevelSegments: 2 });
  } else {
    const hw = L.boardW * 0.5;
    const hh = L.boardH * 0.5;
    boardGeo = makeBeveledExtrude([
      [-hw + 0.06, hh],
      [0, hh + 0.055],
      [hw - 0.06, hh],
      [hw, hh - 0.07],
      [hw * 0.92, -hh * 0.35],
      [hw * 0.54, -hh * 0.80],
      [0, -hh],
      [-hw * 0.54, -hh * 0.80],
      [-hw * 0.92, -hh * 0.35],
      [-hw, hh - 0.07]
    ], L.boardD, 0.012, { axis: 'z', cornerRadius: 0.016, bevelSegments: 2 });
  }

  const boardMesh = markNamedPart(makeMesh('sign_wooden_board', boardGeo, matBoard));
  boardMesh.position.set(0, boardCenterY, 0);
  boardMesh.rotation.z = (rand() - 0.5) * 0.025;
  signSwingOffset.add(boardMesh);
  boardGeo.dispose();

  // Signboard Iron Hardware Straps / Hoop Rim
  if (signStyle === 'barrel_round') {
    const rHoop = L.boardW * 0.5 + 0.008;
    const hoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rHoop, 0.018, 10, 28));
    const hoopMesh = markNamedPart(makeMesh('sign_iron_hoop', hoopGeo, matIron));
    hoopMesh.position.set(0, boardCenterY, 0);
    signSwingOffset.add(hoopMesh);
    hoopGeo.dispose();

    for (let si = 0; si < 8; si++) {
      const ang = (si / 8) * Math.PI * 2;
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`sign_hoop_stud_${si + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        stud.position.set(Math.cos(ang) * (rHoop - 0.006), boardCenterY + Math.sin(ang) * (rHoop - 0.006), sz * (L.boardD * 0.5 + 0.006));
        signSwingOffset.add(stud);
      }
    }
  } else {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.14, L.boardD + 0.024, 0.008, 1, 2.7));
    for (const [sIdx, sx] of [-1, 1].entries()) {
      const strap = makeMesh(`sign_top_strap_${sIdx + 1}`, strapGeo, matIron);
      strap.position.set(sx * L.chainHalfSpan, -L.chainLen - 0.052, 0);
      signSwingOffset.add(strap);
      for (const sz of [-1, 1]) {
        const sr = makeMesh(`sign_strap_rivet_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        sr.position.set(sx * L.chainHalfSpan, -L.chainLen - 0.088, sz * (L.boardD * 0.5 + 0.014));
        signSwingOffset.add(sr);
      }
    }
    strapGeo.dispose();

    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.036, L.boardD + 0.018, 0.007, 1, 2.6));
    const topBar = makeMesh('sign_top_trim_bar', trimBarGeo, matDarkWood);
    topBar.position.set(0, -L.chainLen - 0.015, 0);
    signSwingOffset.add(topBar);
    trimBarGeo.dispose();
  }

  // Double-Sided Painted Shop Emblem Decals (+Z and -Z)
  const decalW = isRoundSign ? L.boardW * 0.84 : L.boardW * 0.76;
  const decalH = isRoundSign ? L.boardH * 0.84 : L.boardH * 0.68;
  const decalShape = isRoundSign ? 'circle' : 'rect';
  mountSurfaceDecal('sign_emblem_decal_front', boardMesh, matSignDecal, [decalW, decalH], {
    face: '+z',
    shape: decalShape,
    surfaceOffset: 0.005,
    conformToSurface: 'auto',
    parent: signSwingOffset
  });
  mountSurfaceDecal('sign_emblem_decal_back', boardMesh, matSignDecal, [decalW, decalH], {
    face: '-z',
    shape: decalShape,
    surfaceOffset: 0.005,
    conformToSurface: 'auto',
    parent: signSwingOffset
  });

  // 6. Optional Hanging Brass Shop Lantern (`hasLantern`)
  if (hasLantern) {
    const lHookStem = makeMesh('lantern_hook_stem', new THREE.CylinderGeometry(0.008, 0.008, 0.055, 8), matIron);
    lHookStem.position.set(L.lanternX, L.armY - L.armH * 0.5 - 0.008, 0);
    animGroup.add(lHookStem);
    const lHookRing = makeMesh('lantern_hook_ring', ringGeo, matIron);
    lHookRing.position.set(L.lanternX, L.lanternHingeY, 0);
    animGroup.add(lHookRing);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHingeY, 0], {
      role: 'lantern_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-28, 28], z: [-22, 22] },
      idleMotion: { swayAmpDeg: 5, swayHz: 0.72 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_swing_offset', { rot: [L.swingRad * 0.75, 0, 0] });

    makeStrutBetween(
      'lantern_chain_rod',
      [0, 0, 0],
      [0, -0.14, 0],
      [0.007, 0.007],
      matIron,
      { embed: 0.01, radialSeg: 6, parent: lanternOffset }
    );

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.0],
      [0.105, 0.0],
      [0.095, 0.032],
      [0.052, 0.072],
      [0.022, 0.095],
      [0, 0.102]
    ], 12));
    const hoodMesh = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, -0.23, 0);
    lanternOffset.add(hoodMesh);
    hoodGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0.0],
      [0.068, 0.0],
      [0.084, 0.085],
      [0.082, 0.165],
      [0.066, 0.185],
      [0, 0.185]
    ], 12);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    glassMesh.position.set(0, -0.415, 0);
    lanternOffset.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.034, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11
    });
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
    flameMesh.position.set(0, -0.325, 0);
    lanternOffset.add(flameMesh);
    flameGeo.dispose();

    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.0],
      [0.018, 0.018],
      [0.062, 0.042],
      [0.088, 0.065],
      [0.092, 0.082],
      [0, 0.082]
    ], 12));
    const baseCup = makeMesh('lantern_brass_base', baseCupGeo, matBrass);
    baseCup.position.set(0, -0.488, 0);
    lanternOffset.add(baseCup);
    baseCupGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rx = Math.cos(ang) * 0.088;
      const rz = Math.sin(ang) * 0.088;
      makeStrutBetween(
        `lantern_guard_rib_${ri + 1}`,
        [rx, -0.228, rz],
        [rx * 0.92, -0.415, rz * 0.92],
        [0.006, 0.006],
        matIron,
        { embed: 0.01, radialSeg: 6, parent: lanternOffset }
      );
    }
  }

  ringGeo.dispose();
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.postX, L.postTopY + 0.18, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postX, L.plinthH, 0.21], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('sign_emblem_front', signSwingOffset, [0, boardCenterY, L.boardD * 0.5 + 0.012], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, trunkMesh, armMesh], {
    name: 'col_signpost_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardMesh, {
    name: 'col_swinging_board',
    type: 'box',
    parentNode: signSwingOffset,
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