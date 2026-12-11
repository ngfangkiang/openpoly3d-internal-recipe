// Asset: shopkeeper_hanging_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted wrought-iron shopkeeper hanging sign with double-sided painted signboard and optional glowing lantern.

export const meta = {
  id: 'shopkeeper_hanging_sign',
  name: 'Shopkeeper Hanging Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'shop_signage', 'emissive_night_lantern', 'customizable_colorway'],
  sceneTags: ['shop', 'sign', 'hanging', 'tavern', 'bakery', 'apothecary', 'medieval', 'lantern', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of wrought-iron bracket arm for perched birds, snow caps, or small decorative props',
    slot_1: 'Bottom brass drop anchor beneath the signboard for dangling charms, bells, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bakery_oak',
      options: ['bakery_oak', 'apothecary_teal', 'tavern_crimson', 'blacksmith_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.64,
      max: 1.14,
      step: 0.05
    },
    signShape: {
      type: 'select',
      group: 'structure',
      default: 'scrolled_rect',
      options: ['scrolled_rect', 'crest_shield', 'oval_medallion']
    },
    hasHangingLantern: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Bakery Sign',
      values: { colorway: 'bakery_oak', accentColor: '', signWidth: 0.86, signShape: 'scrolled_rect', hasHangingLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apothecary Medallion',
      values: { colorway: 'apothecary_teal', accentColor: '', signWidth: 0.64, signShape: 'oval_medallion', hasHangingLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tavern Crest Sign',
      values: { colorway: 'tavern_crimson', accentColor: '', signWidth: 1.14, signShape: 'crest_shield', hasHangingLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Alchemist Lantern Sign',
      values: { colorway: 'apothecary_teal', accentColor: '#00E5FF', signWidth: 0.92, signShape: 'crest_shield', hasHangingLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Iron Smithy Medallion',
      values: { colorway: 'blacksmith_iron', accentColor: '#FF9E2C', signWidth: 0.96, signShape: 'oval_medallion', hasHangingLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_corner_lamp_post',
    'merchant_wooden_stall_awning',
    'wall_mounted_guild_banner',
    'cobblestone_market_barrel_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bakery_oak', 'apothecary_teal', 'tavern_crimson', 'blacksmith_iron'], 'bakery_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.64, 1.14, 0.86);
  const signShape = pick(options.signShape, ['scrolled_rect', 'crest_shield', 'oval_medallion'], 'scrolled_rect');
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, signShape, hasHangingLantern, nightMode, scale: scaleVal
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
    bakery_oak: {
      wood: '#9C6B3F',
      frame: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      bg: '#F6E7CB',
      border: '#8B5A32',
      ink: '#4A2C16',
      emblem: '#D98A2B',
      title: 'BAKERY',
      icon: 'bread'
    },
    apothecary_teal: {
      wood: '#5E4A3A',
      frame: '#2D6B68',
      iron: '#343D48',
      brass: '#D9B15F',
      glow: '#00E5FF',
      bg: '#E8F4F2',
      border: '#255E5B',
      ink: '#1A3B3A',
      emblem: '#1FA6A0',
      title: 'POTIONS',
      icon: 'flask'
    },
    tavern_crimson: {
      wood: '#7A4928',
      frame: '#9E2F3B',
      iron: '#363A42',
      brass: '#E2B24E',
      glow: '#FF9E2C',
      bg: '#FBF0D9',
      border: '#8C2632',
      ink: '#4A1820',
      emblem: '#C93B4B',
      title: 'TAVERN',
      icon: 'tankard'
    },
    blacksmith_iron: {
      wood: '#5A4A3E',
      frame: '#434A54',
      iron: '#2E333B',
      brass: '#C98A3C',
      glow: '#FF7A29',
      bg: '#E9E2D4',
      border: '#3A414A',
      ink: '#242930',
      emblem: '#B85A28',
      title: 'SMITHY',
      icon: 'anvil'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bakery_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plateW = 0.16 * S;
  const plateH = 0.72 * S;
  const plateD = 0.044 * S;
  const bracketY = 0.96 * S;
  const signW = signWidth * S;
  const signH = (signShape === 'crest_shield' ? 0.76 : signShape === 'oval_medallion' ? 0.64 : 0.62) * S;
  const frameThick = 0.072 * S;
  const boardThick = 0.048 * S;
  const frameBorder = 0.056 * S;
  const signGapWall = 0.22 * S;
  const signCenterZ = plateD + signGapWall + signW * 0.5;
  const chainHalfSpan = signW * (signShape === 'oval_medallion' ? 0.25 : 0.30);
  const chainDrop = 0.135 * S;
  const signPivotY = bracketY - 0.036 * S;
  const signCenterLocalY = -chainDrop - signH * 0.5;
  const lanternZ = signCenterZ + signW * 0.5 + 0.20 * S;
  const armLen = hasHangingLantern ? (lanternZ + 0.085 * S) : (signCenterZ + signW * 0.5 + 0.13 * S);
  const armW = 0.044 * S;
  const armH = 0.048 * S;

  const L = strictLayout({
    S, plateW, plateH, plateD, bracketY, signW, signH, frameThick, boardThick, frameBorder,
    signGapWall, signCenterZ, chainHalfSpan, chainDrop, signPivotY, signCenterLocalY,
    lanternZ, armLen, armW, armH, hasHangingLantern
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.76),
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_sign_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.58,
    metalness: 0.06,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.border;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    for (const [cx, cy] of [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]]) {
      ctx2d.fillStyle = pal.brass;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    const icx = w * 0.5;
    const icy = h * 0.42;
    ctx2d.fillStyle = pal.emblem;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;

    if (pal.icon === 'flask') {
      ctx2d.beginPath();
      ctx2d.arc(icx, icy + 18, 52, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.fillStyle = pal.bg;
      ctx2d.fillRect(icx - 16, icy - 62, 32, 42);
      ctx2d.strokeRect(icx - 16, icy - 62, 32, 42);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(icx - 18, icy + 6, 11, 0, Math.PI * 2);
      ctx2d.fill();
    } else if (pal.icon === 'tankard') {
      ctx2d.fillRect(icx - 42, icy - 36, 74, 86);
      ctx2d.strokeRect(icx - 42, icy - 36, 74, 86);
      ctx2d.beginPath();
      ctx2d.arc(icx + 34, icy + 8, 24, -Math.PI * 0.5, Math.PI * 0.5);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      for (const ox of [-26, -4, 18]) {
        ctx2d.beginPath();
        ctx2d.arc(icx + ox, icy - 40, 18, 0, Math.PI * 2);
        ctx2d.fill();
      }
    } else if (pal.icon === 'anvil') {
      ctx2d.beginPath();
      ctx2d.moveTo(icx - 74, icy - 18);
      ctx2d.lineTo(icx + 68, icy - 18);
      ctx2d.lineTo(icx + 42, icy + 14);
      ctx2d.lineTo(icx + 58, icy + 44);
      ctx2d.lineTo(icx - 58, icy + 44);
      ctx2d.lineTo(icx - 36, icy + 12);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    } else {
      ctx2d.beginPath();
      ctx2d.ellipse(icx, icy + 8, 68, 38, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.strokeStyle = pal.bg;
      ctx2d.lineWidth = 6;
      for (const ox of [-28, 0, 28]) {
        ctx2d.beginPath();
        ctx2d.moveTo(icx + ox - 10, icy - 12);
        ctx2d.lineTo(icx + ox + 10, icy + 22);
        ctx2d.stroke();
      }
    }

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.79, w - 96);
  }, {
    width: 512,
    height: 384,
    roughness: 0.62,
    metalness: 0.04,
    clipCircle: signShape === 'oval_medallion',
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.24 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bakery_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.85);
    }
    if (matByName.mat_sign_decal) {
      setDayEmissive(matByName.mat_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_decal, gHex, 0.24);
    }
  });

  // 1. Wall Mounting Backplate & Hardware (z = 0 flush back face)
  const platePts = [
    [0, L.plateH * 0.50],
    [L.plateW * 0.42, L.plateH * 0.40],
    [L.plateW * 0.50, L.plateH * 0.26],
    [L.plateW * 0.38, 0],
    [L.plateW * 0.50, -L.plateH * 0.26],
    [L.plateW * 0.42, -L.plateH * 0.40],
    [0, -L.plateH * 0.50],
    [-L.plateW * 0.42, -L.plateH * 0.40],
    [-L.plateW * 0.50, -L.plateH * 0.26],
    [-L.plateW * 0.38, 0],
    [-L.plateW * 0.50, L.plateH * 0.26],
    [-L.plateW * 0.42, L.plateH * 0.40]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const wallPlate = markNamedPart(makeMesh('wall_backplate', plateGeo, matIron));
  wallPlate.position.set(0, L.bracketY - 0.16 * S, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.022 * S, 0.008 * S, 1, 2.4));
  for (const [bIdx, bx, by] of [
    [1, -L.plateW * 0.28, L.bracketY + 0.08 * S],
    [2, L.plateW * 0.28, L.bracketY + 0.08 * S],
    [3, -L.plateW * 0.28, L.bracketY - 0.40 * S],
    [4, L.plateW * 0.28, L.bracketY - 0.40 * S]
  ]) {
    const bolt = makeMesh(`wall_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.position.set(bx, by, L.plateD + 0.005 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.076 * S, 0.056 * S, 0.010 * S, 2, 2.4));
  const collarTop = makeMesh('wall_collar_top', collarGeo, matIron);
  collarTop.position.set(0, L.bracketY, L.plateD + 0.014 * S);
  animGroup.add(collarTop);
  const collarBot = makeMesh('wall_collar_bot', collarGeo, matIron);
  collarBot.position.set(0, L.bracketY - 0.36 * S, L.plateD + 0.014 * S);
  animGroup.add(collarBot);
  collarGeo.dispose();

  // 2. Horizontal Bracket Arm, Spear Finial, Diagonal Brace & C-Scrolls
  const armSpan = L.armLen - L.plateD * 0.5;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, armSpan, 0.009 * S, 2, 2.5));
  const bracketArm = markNamedPart(makeMesh('bracket_arm', armGeo, matIron));
  bracketArm.position.set(0, L.bracketY, L.plateD * 0.5 + armSpan * 0.5);
  animGroup.add(bracketArm);
  armGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.006 * S],
    [0.032 * S, 0.026 * S],
    [0.018 * S, 0.052 * S],
    [0.026 * S, 0.078 * S],
    [0.014 * S, 0.118 * S],
    [0, 0.155 * S]
  ], 14));
  const bracketFinial = markNamedPart(makeMesh('bracket_finial', finialGeo, matBrass));
  bracketFinial.rotation.x = Math.PI * 0.5;
  bracketFinial.position.set(0, L.bracketY, L.armLen - 0.012 * S);
  animGroup.add(bracketFinial);
  finialGeo.dispose();

  makeStrutBetween(
    'bracket_brace',
    [0, L.bracketY - 0.36 * S, L.plateD + 0.015 * S],
    [0, L.bracketY - 0.010 * S, L.signCenterZ - L.signW * 0.16],
    [0.017 * S, 0.015 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  );

  const topScrollPts = [
    [0, L.bracketY + 0.13 * S, L.plateD * 0.7],
    [0, L.bracketY + 0.19 * S, L.plateD + 0.12 * S],
    [0, L.bracketY + 0.16 * S, L.signCenterZ - L.signW * 0.20],
    [0, L.bracketY + 0.06 * S, L.signCenterZ + L.signW * 0.06],
    [0, L.bracketY + 0.01 * S, L.signCenterZ + L.signW * 0.24],
    [0, L.bracketY + 0.07 * S, L.signCenterZ + L.signW * 0.34],
    [0, L.bracketY + 0.12 * S, L.signCenterZ + L.signW * 0.26]
  ];
  const topScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(topScrollPts, [0.013 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 28, 8, {
    profile: 'rect',
    aspect: 0.65,
    normalHint: [1, 0, 0]
  }));
  const topScroll = markNamedPart(makeMesh('bracket_scroll_top', topScrollGeo, matIron));
  animGroup.add(topScroll);
  topScrollGeo.dispose();

  const botScrollPts = [
    [0, L.bracketY - 0.26 * S, L.plateD * 0.7],
    [0, L.bracketY - 0.19 * S, L.plateD + 0.09 * S],
    [0, L.bracketY - 0.10 * S, L.plateD + 0.16 * S],
    [0, L.bracketY - 0.01 * S, L.plateD + 0.21 * S],
    [0, L.bracketY - 0.09 * S, L.plateD + 0.11 * S]
  ];
  const botScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(botScrollPts, [0.012 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 20, 8, {
    profile: 'rect',
    aspect: 0.65,
    normalHint: [1, 0, 0]
  }));
  const botScroll = makeMesh('bracket_scroll_bot', botScrollGeo, matIron);
  animGroup.add(botScroll);
  botScrollGeo.dispose();

  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [0.022 * S, -0.012 * S],
    [0.026 * S, 0],
    [0.022 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 12));
  const rosetteTop = makeMesh('scroll_rosette_top', rosetteGeo, matBrass);
  rosetteTop.rotation.z = Math.PI * 0.5;
  rosetteTop.position.set(0, L.bracketY + 0.115 * S, L.signCenterZ + L.signW * 0.26);
  animGroup.add(rosetteTop);
  const rosetteBot = makeMesh('scroll_rosette_bot', rosetteGeo, matBrass);
  rosetteBot.rotation.z = Math.PI * 0.5;
  rosetteBot.position.set(0, L.bracketY - 0.092 * S, L.plateD + 0.11 * S);
  animGroup.add(rosetteBot);
  rosetteGeo.dispose();

  // 3. Hanger Lugs & Swinging Sign Pivot Assembly
  const rLug = 0.022 * S;
  const lugGeo = new THREE.TorusGeometry(rLug, 0.0075 * S, 8, 16);
  for (const [tag, zPos] of [['a', L.signCenterZ - L.chainHalfSpan], ['b', L.signCenterZ + L.chainHalfSpan]]) {
    const lug = makeMesh(`hanger_lug_${tag}`, lugGeo, matBrass);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(0, L.bracketY - 0.026 * S, zPos);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const signPivot = markNamedPart(mountPivotAtLocal('sign_pivot', animGroup, [0, L.signPivotY, L.signCenterZ], {
    role: 'sign_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z', 'x'],
    limitsDeg: { z: [-18, 18], x: [-10, 10] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.55 }
  }));
  const signOffset = makeOffsetGroup(signPivot, 'sign_sway_offset', { rot: [0, 0, 0] });

  const rChain = 0.018 * S;
  const chainLinkGeo = new THREE.TorusGeometry(rChain, 0.0065 * S, 8, 14);
  const eyeletCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick + 0.014 * S, 0.032 * S, 0.044 * S, 0.007 * S, 1, 2.5));

  for (const [tag, sgn] of [['a', -1], ['b', 1]]) {
    const zLoc = sgn * L.chainHalfSpan;
    makeStrutBetween(
      `sign_chain_pin_${tag}`,
      [0, 0.012 * S, zLoc],
      [0, -L.chainDrop - 0.018 * S, zLoc],
      [0.0075 * S, 0.0075 * S],
      matIron,
      { embed: 0.006 * S, radialSeg: 8, parent: signOffset }
    );
    const link1 = makeMesh(`sign_chain_link_${tag}1`, chainLinkGeo, matIron);
    link1.position.set(0, -L.chainDrop * 0.32, zLoc);
    signOffset.add(link1);
    const link2 = makeMesh(`sign_chain_link_${tag}2`, chainLinkGeo, matIron);
    link2.rotation.y = Math.PI * 0.5;
    link2.position.set(0, -L.chainDrop * 0.68, zLoc);
    signOffset.add(link2);

    const eyelet = makeMesh(`sign_eyelet_${tag}`, eyeletCollarGeo, matBrass);
    eyelet.position.set(0, -L.chainDrop - 0.006 * S, zLoc);
    signOffset.add(eyelet);
  }
  chainLinkGeo.dispose();
  eyeletCollarGeo.dispose();

  // 4. Sculpted Signboard Contour (Scrolled Rect / Crest Shield / Oval Medallion)
  const hw = L.signW * 0.5;
  const hh = L.signH * 0.5;
  let outerPts = [];
  let innerPts = [];

  if (signShape === 'crest_shield') {
    outerPts = [
      [-hw * 0.86, hh],
      [0, hh * 1.04],
      [hw * 0.86, hh],
      [hw, hh * 0.72],
      [hw * 0.94, -hh * 0.14],
      [hw * 0.56, -hh * 0.72],
      [0, -hh],
      [-hw * 0.56, -hh * 0.72],
      [-hw * 0.94, -hh * 0.14],
      [-hw, hh * 0.72]
    ];
    const iw = hw - L.frameBorder;
    const ih = hh - L.frameBorder;
    innerPts = [
      [-iw * 0.84, ih],
      [0, ih * 1.03],
      [iw * 0.84, ih],
      [iw, ih * 0.70],
      [iw * 0.93, -ih * 0.14],
      [iw * 0.54, -ih * 0.70],
      [0, -ih],
      [-iw * 0.54, -ih * 0.70],
      [-iw * 0.93, -ih * 0.14],
      [-iw, ih * 0.70]
    ];
  } else if (signShape === 'oval_medallion') {
    const segs = 20;
    const iw = hw - L.frameBorder;
    const ih = hh - L.frameBorder;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const scallop = 1.0 + 0.025 * Math.cos(a * 4);
      outerPts.push([Math.cos(a) * hw * scallop, Math.sin(a) * hh * scallop]);
      innerPts.push([Math.cos(a) * iw, Math.sin(a) * ih]);
    }
  } else {
    const notch = 0.055 * S;
    outerPts = [
      [-hw + notch, hh],
      [0, hh + 0.032 * S],
      [hw - notch, hh],
      [hw, hh - notch],
      [hw, -hh + notch],
      [hw - notch, -hh],
      [0, -hh - 0.026 * S],
      [-hw + notch, -hh],
      [-hw, -hh + notch],
      [-hw, hh - notch]
    ];
    const iw = hw - L.frameBorder;
    const ih = hh - L.frameBorder;
    const inotch = 0.032 * S;
    innerPts = [
      [-iw + inotch, ih],
      [0, ih + 0.018 * S],
      [iw - inotch, ih],
      [iw, ih - inotch],
      [iw, -ih + inotch],
      [iw - inotch, -ih],
      [0, -ih - 0.014 * S],
      [-iw + inotch, -ih],
      [-iw, -ih + inotch],
      [-iw, ih - inotch]
    ];
  }

  const holePts = innerPts.slice().reverse();
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.frameThick, 0.010 * S, {
    axis: 'x',
    cornerRadius: signShape === 'oval_medallion' ? 0 : 0.012 * S,
    bevelSegments: 2,
    holes: [holePts]
  }));
  const signFrame = markNamedPart(makeMesh('sign_frame', frameGeo, matFrame));
  signFrame.position.set(0, L.signCenterLocalY, 0);
  signOffset.add(signFrame);
  frameGeo.dispose();

  const boardPts = innerPts.map(([u, v]) => [u * 1.04, v * 1.04]);
  const boardGeo = makeBeveledExtrude(boardPts, L.boardThick, 0.005 * S, {
    axis: 'x',
    cornerRadius: signShape === 'oval_medallion' ? 0 : 0.008 * S,
    bevelSegments: 1
  });
  const signBoard = markNamedPart(makeMesh('sign_board', boardGeo, matWood));
  signBoard.position.set(0, L.signCenterLocalY, 0);
  signOffset.add(signBoard);
  boardGeo.dispose();

  // Brass Crest, Bottom Drop Finial & Corner Rivets
  const crestGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.008 * S],
    [0.022 * S, 0.028 * S],
    [0.028 * S, 0.048 * S],
    [0, 0.072 * S]
  ], 12));
  const topCrest = makeMesh('sign_top_crest', crestGeo, matBrass);
  topCrest.position.set(0, L.signCenterLocalY + hh + (signShape === 'scrolled_rect' ? 0.020 * S : 0.004 * S), 0);
  signOffset.add(topCrest);

  const botFinial = makeMesh('sign_bot_finial', crestGeo, matBrass);
  botFinial.rotation.x = Math.PI;
  botFinial.position.set(0, L.signCenterLocalY - hh - (signShape === 'scrolled_rect' ? 0.016 * S : 0.002 * S), 0);
  signOffset.add(botFinial);
  crestGeo.dispose();

  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 10, 8);
  const rivetAnchors = signShape === 'oval_medallion'
    ? [[0, hh - L.frameBorder * 0.5], [0, -hh + L.frameBorder * 0.5], [hw - L.frameBorder * 0.5, 0], [-hw + L.frameBorder * 0.5, 0]]
    : [
        [-hw + L.frameBorder * 0.65, hh - L.frameBorder * 0.65],
        [hw - L.frameBorder * 0.65, hh - L.frameBorder * 0.65],
        [-hw * (signShape === 'crest_shield' ? 0.58 : 1.0) + L.frameBorder * 0.65, -hh * (signShape === 'crest_shield' ? 0.64 : 1.0) + L.frameBorder * 0.65],
        [hw * (signShape === 'crest_shield' ? 0.58 : 1.0) - L.frameBorder * 0.65, -hh * (signShape === 'crest_shield' ? 0.64 : 1.0) + L.frameBorder * 0.65]
      ];
  let rIdx = 0;
  for (const sx of [-1, 1]) {
    for (const [rz, ry] of rivetAnchors) {
      rIdx++;
      const rv = makeMesh(`sign_rivet_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.frameThick * 0.5 + 0.003 * S), L.signCenterLocalY + ry, rz);
      signOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Double-Sided Painted Sign Decals (+X and -X faces)
  const decalW = (L.signW - L.frameBorder * 2.35) * (signShape === 'crest_shield' ? 0.80 : 0.90);
  const decalH = (L.signH - L.frameBorder * 2.35) * (signShape === 'crest_shield' ? 0.72 : 0.88);
  const decalShape = signShape === 'oval_medallion' ? 'circle' : 'rect';
  const decalOffsetY = signShape === 'crest_shield' ? 0.036 * S : 0;

  mountSurfaceDecal('sign_decal_front', signBoard, matSignDecal, [decalW, decalH], {
    face: '+x',
    shape: decalShape,
    offsetUV: [0, decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: signOffset
  });
  mountSurfaceDecal('sign_decal_back', signBoard, matSignDecal, [decalW, decalH], {
    face: '-x',
    shape: decalShape,
    offsetUV: [0, decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: signOffset
  });

  // 5. Optional Hanging Shop Lantern at Bracket Tip (+Z)
  if (L.hasHangingLantern) {
    const lanternLug = makeMesh('lantern_hanger_lug', new THREE.TorusGeometry(0.020 * S, 0.0065 * S, 8, 14), matBrass);
    lanternLug.rotation.y = Math.PI * 0.5;
    lanternLug.position.set(0, L.bracketY - 0.024 * S, L.lanternZ);
    animGroup.add(lanternLug);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [0, L.bracketY - 0.032 * S, L.lanternZ], {
      role: 'lantern_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'x'],
      limitsDeg: { z: [-14, 14], x: [-10, 10] },
      idleMotion: { swayAmpDeg: 4, swayHz: 0.68 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', { rot: [0, 0, 0] });

    const lanDrop = 0.085 * S;
    const lanCapY = -lanDrop;
    const lanGlassH = 0.165 * S;
    const lanTopW = 0.135 * S;
    const lanBotW = 0.098 * S;
    const lanBotY = lanCapY - lanGlassH;

    makeStrutBetween(
      'lantern_chain',
      [0, 0.010 * S, 0],
      [0, lanCapY - 0.010 * S, 0],
      [0.007 * S, 0.007 * S],
      matIron,
      { embed: 0.006 * S, radialSeg: 8, parent: lanternOffset }
    );

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.068 * S],
      [0.020 * S, 0.056 * S],
      [0.036 * S, 0.036 * S],
      [0.082 * S, 0.008 * S],
      [0.105 * S, -0.006 * S],
      [0.088 * S, -0.018 * S],
      [0, -0.018 * S]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
    lanternCap.rotation.y = Math.PI * 0.125;
    lanternCap.position.set(0, lanCapY, 0);
    lanternOffset.add(lanternCap);
    capGeo.dispose();

    const glassGeo = makeRoundedBox(lanBotW, lanGlassH, lanBotW, 0.010 * S, {
      segments: 2,
      smoothness: 2.4,
      taper: lanTopW / lanBotW,
      taperAnchor: 'bottom'
    });
    const lanternGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(0, lanBotY + lanGlassH * 0.5, 0);
    lanternOffset.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.005 * S],
      [0.024 * S, 0.048 * S],
      [0.014 * S, 0.064 * S],
      [0.020 * S, 0.088 * S],
      [0.012 * S, 0.112 * S],
      [0, 0.128 * S]
    ], 12);
    const lanternCore = markNamedPart(makeMesh('lantern_core', coreGeo, matGlow, false));
    lanternCore.position.set(0, lanBotY + 0.014 * S, 0);
    lanternOffset.add(lanternCore);
    coreGeo.dispose();

    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.014 * S],
      [0.066 * S, 0.014 * S],
      [0.072 * S, 0.002 * S],
      [0.046 * S, -0.022 * S],
      [0.018 * S, -0.042 * S],
      [0, -0.064 * S]
    ], 8));
    const lanternBase = makeMesh('lantern_base', baseCupGeo, matBrass);
    lanternBase.rotation.y = Math.PI * 0.125;
    lanternBase.position.set(0, lanBotY, 0);
    lanternOffset.add(lanternBase);
    baseCupGeo.dispose();

    let ribIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        ribIdx++;
        makeStrutBetween(
          `lantern_rib_${ribIdx}`,
          [sx * lanTopW * 0.50, lanCapY - 0.008 * S, sz * lanTopW * 0.50],
          [sx * lanBotW * 0.50, lanBotY + 0.008 * S, sz * lanBotW * 0.50],
          [0.0075 * S, 0.0075 * S],
          matIron,
          { embed: 0.010 * S, radialSeg: 6, parent: lanternOffset }
        );
      }
    }
  }

  // 6. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.bracketY + L.armH * 0.5, L.signCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', signOffset, [0, L.signCenterLocalY - hh - 0.072 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([wallPlate, bracketArm, topScroll], {
    name: 'col_bracket_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([signFrame, signBoard], {
    name: 'col_hanging_sign',
    type: 'box',
    parentNode: signOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}