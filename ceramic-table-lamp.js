// Asset: ceramic_table_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted kiln-glazed ceramic table lamp with turned wood plinth, brass harp, linen shade & night glow.

export const meta = {
  id: 'ceramic_table_lamp',
  name: 'Ceramic Table Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['lamp', 'lighting', 'ceramic', 'tabletop', 'cozy', 'interior', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lampshade around bulb core for warm light or status VFX emitters',
    top_stack: 'Top finial apex for decorative toppers or floating status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_glaze',
      options: ['celadon_glaze', 'terracotta_kiln', 'cobalt_porcelain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'pleated_drum',
      options: ['pleated_drum', 'empire_linen', 'scalloped_bell']
    },
    hasPullChainAndCord: {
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
      label: 'Celadon Pleated Lamp',
      values: {
        colorway: 'celadon_glaze',
        accentColor: '',
        lampHeight: 0.58,
        shadeStyle: 'pleated_drum',
        hasPullChainAndCord: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Terracotta Empire',
      values: {
        colorway: 'terracotta_kiln',
        accentColor: '',
        lampHeight: 0.44,
        shadeStyle: 'empire_linen',
        hasPullChainAndCord: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Cobalt Scalloped Lamp',
      values: {
        colorway: 'cobalt_porcelain',
        accentColor: '',
        lampHeight: 0.76,
        shadeStyle: 'scalloped_bell',
        hasPullChainAndCord: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Warm Evening Bedside Glow',
      values: {
        colorway: 'celadon_glaze',
        accentColor: '#FF9E2C',
        lampHeight: 0.62,
        shadeStyle: 'pleated_drum',
        hasPullChainAndCord: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Terracotta Scalloped Desk Lamp',
      values: {
        colorway: 'terracotta_kiln',
        accentColor: '#FFB85C',
        lampHeight: 0.52,
        shadeStyle: 'scalloped_bell',
        hasPullChainAndCord: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_bedside_nightstand',
    'ceramic_tea_mug',
    'brass_desk_clock',
    'hardcover_book_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_glaze', 'terracotta_kiln', 'cobalt_porcelain'], 'celadon_glaze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.44, 0.76, 0.58);
  const shadeStyle = pick(options.shadeStyle, ['pleated_drum', 'empire_linen', 'scalloped_bell'], 'pleated_drum');
  const hasPullChainAndCord = options.hasPullChainAndCord !== undefined ? Boolean(options.hasPullChainAndCord) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, shadeStyle, hasPullChainAndCord, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    celadon_glaze: {
      ceramic: '#8FB5A3',
      ceramicTrim: '#5C8272',
      wood: '#8C5B34',
      brass: '#D4A24C',
      shade: '#F6EEDF',
      shadeTrim: '#C9A87C',
      cord: '#6B5847',
      felt: '#3C3633',
      glow: '#FFAE42'
    },
    terracotta_kiln: {
      ceramic: '#C96F4B',
      ceramicTrim: '#91462B',
      wood: '#6E4726',
      brass: '#D8A852',
      shade: '#F5E7D0',
      shadeTrim: '#B57B52',
      cord: '#5A4032',
      felt: '#362D29',
      glow: '#FF9E2C'
    },
    cobalt_porcelain: {
      ceramic: '#3E629C',
      ceramicTrim: '#E8EEF5',
      wood: '#5E3D26',
      brass: '#DEC06A',
      shade: '#F8F6F0',
      shadeTrim: '#4A6FA5',
      cord: '#394354',
      felt: '#2D333B',
      glow: '#FFC266'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_glaze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const feltH = 0.006 * S;
  const plinthH = 0.028 * S;
  const baseRingH = 0.016 * S;
  const vaseStartY = feltH + plinthH + baseRingH - 0.006 * S;
  const vaseH = totalH * 0.44;
  const vaseTopY = vaseStartY + vaseH;
  const collarH = 0.028 * S;
  const socketH = 0.056 * S;
  const socketBotY = vaseTopY + collarH - 0.005 * S;
  const socketTopY = socketBotY + socketH;
  const rPlinth = 0.096 * S;
  const rBelly = 0.118 * S;
  const rNeck = 0.036 * S;
  const rSocket = 0.024 * S;
  const bulbBaseY = socketTopY - 0.008 * S;
  const bulbH = 0.088 * S;
  const rBulb = 0.034 * S;
  const shadeBotY = socketBotY + socketH * 0.25;
  const shadeH = totalH * 0.36;
  const shadeTopY = shadeBotY + shadeH;
  const rShadeBot = (shadeStyle === 'empire_linen' ? 0.192 : shadeStyle === 'scalloped_bell' ? 0.184 : 0.168) * S;
  const rShadeTop = (shadeStyle === 'empire_linen' ? 0.108 : shadeStyle === 'scalloped_bell' ? 0.116 : 0.146) * S;
  const shadeWall = 0.008 * S;
  const harpTopY = shadeTopY - 0.016 * S;
  const finialBaseY = harpTopY + 0.008 * S;
  const finialH = 0.044 * S;
  const rCord = 0.0065 * S;

  const L = strictLayout({
    S, totalH, feltH, plinthH, baseRingH, vaseStartY, vaseH, vaseTopY,
    collarH, socketH, socketBotY, socketTopY, rPlinth, rBelly, rNeck, rSocket,
    bulbBaseY, bulbH, rBulb, shadeBotY, shadeH, shadeTopY,
    rShadeBot, rShadeTop, shadeWall, harpTopY, finialBaseY, finialH, rCord,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matCeramic = makeMat('mat_lamp_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.40, metalness: 0.04,
    clearcoat: 0.38, clearcoatRoughness: 0.20, aoMode: 'warm'
  });
  const matCeramicTrim = makeMat('mat_lamp_ceramic_trim', 'secondary_trim', {
    color: pal.ceramicTrim, roughness: 0.46, metalness: 0.04,
    clearcoat: 0.28, clearcoatRoughness: 0.26
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matShade = makeMat('mat_lamp_shade', 'cloth_accent', {
    color: pal.shade, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matShadeTrim = makeMat('mat_lamp_shade_trim', 'secondary_trim', {
    color: pal.shadeTrim, roughness: 0.76, metalness: 0.02
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matBulbGlass = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFF8EB', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.44, depthWrite: false, transparentLayer: 'outer'
  });
  const matEmissive = makeMat('mat_lamp_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matShadeGlow = makeMat('mat_lamp_shade_glow', 'emissive_core', {
    color: '#FFF2D6', roughness: 0.65, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.04,
    dayEmissive: '#FFF2D6', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_glaze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_ceramic) matByName.mat_lamp_ceramic.color.set(p.ceramic);
    if (matByName.mat_lamp_ceramic_trim) matByName.mat_lamp_ceramic_trim.color.set(p.ceramicTrim);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_shade_trim) matByName.mat_lamp_shade_trim.color.set(p.shadeTrim);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_emissive) {
      matByName.mat_lamp_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_emissive, gHex, 0.14);
      setNightEmissive(matByName.mat_lamp_emissive, gHex, 1.85);
    }
    if (matByName.mat_lamp_shade_glow) {
      setDayEmissive(matByName.mat_lamp_shade_glow, '#FFF2D6', 0.04);
      setNightEmissive(matByName.mat_lamp_shade_glow, gHex, 0.90);
    }
  });

  const radSeg = lodSeg(26, 14);
  const smallSeg = lodSeg(14, 8);

  const feltGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.92, 0], [L.rPlinth * 0.92, L.feltH], [0, L.feltH]
  ], radSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.feltH - 0.002 * S],
    [L.rPlinth, L.feltH - 0.002 * S],
    [L.rPlinth * 1.02, L.feltH + L.plinthH * 0.35],
    [L.rPlinth * 0.95, L.feltH + L.plinthH * 0.78],
    [L.rPlinth * 0.84, L.feltH + L.plinthH],
    [0, L.feltH + L.plinthH]
  ], radSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_wood_plinth', plinthGeo, matWood)));
  plinthGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, L.feltH + L.plinthH - 0.004 * S],
    [L.rPlinth * 0.80, L.feltH + L.plinthH - 0.004 * S],
    [L.rPlinth * 0.82, L.feltH + L.plinthH + L.baseRingH * 0.45],
    [L.rPlinth * 0.72, L.feltH + L.plinthH + L.baseRingH],
    [0, L.feltH + L.plinthH + L.baseRingH]
  ], radSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_base_brass_ring', baseRingGeo, matBrass)));
  baseRingGeo.dispose();

  const vaseGeo = makeLatheProfile([
    [0, L.vaseStartY],
    [L.rPlinth * 0.66, L.vaseStartY],
    [L.rBelly * 0.76, L.vaseStartY + L.vaseH * 0.12],
    [L.rBelly * 0.96, L.vaseStartY + L.vaseH * 0.30],
    [L.rBelly * 1.00, L.vaseStartY + L.vaseH * 0.48],
    [L.rBelly * 0.90, L.vaseStartY + L.vaseH * 0.66],
    [L.rBelly * 0.62, L.vaseStartY + L.vaseH * 0.82],
    [L.rNeck * 1.08, L.vaseStartY + L.vaseH * 0.92],
    [L.rNeck, L.vaseTopY],
    [0, L.vaseTopY]
  ], radSeg);
  const vaseMesh = markNamedPart(makeMesh('lamp_ceramic_vase', vaseGeo, matCeramic));
  animGroup.add(vaseMesh);
  vaseGeo.dispose();

  const shoulderBandY = L.vaseStartY + L.vaseH * 0.68;
  const shoulderBandGeo = new THREE.TorusGeometry(L.rBelly * 0.87, 0.0085 * S, 8, radSeg);
  const shoulderBand = markNamedPart(makeMesh('lamp_ceramic_shoulder_band', shoulderBandGeo, matCeramicTrim));
  shoulderBand.rotation.x = Math.PI * 0.5;
  shoulderBand.position.set(0, shoulderBandY, 0);
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_lamp_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = pal.ceramicTrim;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34, r * 0.20, r * 0.10, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });

  mountSurfaceDecal('lamp_ceramic_front_crest', vaseMesh, matMedallion, [0.088 * S, 0.088 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matStamp = makeCanvasDecal('mat_lamp_maker_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.ceramicTrim;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN', cx, cy, w * 0.58);
  }, { size: 128, clipCircle: true, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('lamp_back_maker_stamp', vaseMesh, matStamp, [0.048 * S, 0.048 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const collarGeo = makeLatheProfile([
    [0, L.vaseTopY - 0.006 * S],
    [L.rNeck * 1.18, L.vaseTopY - 0.006 * S],
    [L.rNeck * 1.24, L.vaseTopY + L.collarH * 0.38],
    [L.rNeck * 0.92, L.vaseTopY + L.collarH * 0.72],
    [L.rSocket * 1.06, L.vaseTopY + L.collarH],
    [0, L.vaseTopY + L.collarH]
  ], smallSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_neck_collar', collarGeo, matBrass)));
  collarGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSocket * 3.1, 0.010 * S, L.rSocket * 1.35, 0.003 * S, 1, 2.8));
  const saddle = markNamedPart(makeMesh('lamp_harp_saddle', saddleGeo, matBrass));
  saddle.position.set(0, L.socketBotY + 0.006 * S, 0);
  animGroup.add(saddle);
  saddleGeo.dispose();

  const socketGeo = makeLatheProfile([
    [0, L.socketBotY],
    [L.rSocket * 1.04, L.socketBotY],
    [L.rSocket * 1.08, L.socketBotY + L.socketH * 0.18],
    [L.rSocket * 0.96, L.socketBotY + L.socketH * 0.55],
    [L.rSocket * 1.02, L.socketBotY + L.socketH * 0.88],
    [L.rSocket * 0.86, L.socketTopY],
    [0, L.socketTopY]
  ], smallSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_socket_cup', socketGeo, matBrass)));
  socketGeo.dispose();

  const switchY = L.socketBotY + L.socketH * 0.52;
  const switchStemGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const switchStem = markNamedPart(makeMesh('lamp_switch_stem', switchStemGeo, matBrass));
  switchStem.rotation.z = -Math.PI * 0.5;
  switchStem.position.set(L.rSocket * 0.85, switchY, 0);
  animGroup.add(switchStem);
  switchStemGeo.dispose();

  const switchPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.026 * S, 0.009 * S, 0.003 * S, 1, 2.6));
  const switchPaddle = markNamedPart(makeMesh('lamp_switch_paddle', switchPaddleGeo, matBrass));
  switchPaddle.position.set(L.rSocket * 0.85 + 0.028 * S, switchY, 0);
  animGroup.add(switchPaddle);
  switchPaddleGeo.dispose();

  for (const side of [-1, 1]) {
    const harpPts = [
      [side * L.rSocket * 1.35, L.socketBotY + 0.005 * S, 0],
      [side * L.rShadeBot * 0.44, L.socketTopY + L.bulbH * 0.25, 0],
      [side * L.rShadeBot * 0.42, L.socketTopY + L.bulbH * 0.82, 0],
      [side * 0.024 * S, L.harpTopY - 0.006 * S, 0],
      [0, L.harpTopY, 0]
    ];
    const harpGeo = makeTaperedTube(harpPts, 0.0042 * S, 14, 8);
    animGroup.add(markNamedPart(makeMesh(`lamp_harp_arm_${side > 0 ? 'l' : 'r'}`, harpGeo, matBrass)));
    harpGeo.dispose();
  }

  const bulbGeo = makeLatheProfile([
    [0, L.bulbBaseY],
    [L.rSocket * 0.58, L.bulbBaseY],
    [L.rBulb * 0.65, L.bulbBaseY + L.bulbH * 0.24],
    [L.rBulb * 1.00, L.bulbBaseY + L.bulbH * 0.58],
    [L.rBulb * 0.82, L.bulbBaseY + L.bulbH * 0.84],
    [L.rBulb * 0.36, L.bulbBaseY + L.bulbH * 0.97],
    [0, L.bulbBaseY + L.bulbH]
  ], smallSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_bulb_glass', bulbGeo, matBulbGlass, false)));
  bulbGeo.dispose();

  const filamentGeo = makeLatheProfile([
    [0, L.bulbBaseY + L.bulbH * 0.20],
    [L.rBulb * 0.34, L.bulbBaseY + L.bulbH * 0.35],
    [L.rBulb * 0.42, L.bulbBaseY + L.bulbH * 0.58],
    [L.rBulb * 0.24, L.bulbBaseY + L.bulbH * 0.78],
    [0, L.bulbBaseY + L.bulbH * 0.82]
  ], 10);
  animGroup.add(markNamedPart(makeMesh('lamp_bulb_filament', filamentGeo, matEmissive, false)));
  filamentGeo.dispose();

  const evalShadeOuterR = (t) => {
    const baseR = L.rShadeBot + (L.rShadeTop - L.rShadeBot) * t;
    if (shadeStyle === 'scalloped_bell') {
      return baseR - Math.sin(t * Math.PI) * 0.018 * S;
    }
    return baseR;
  };

  const shadePts = [];
  const steps = 6;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    shadePts.push([evalShadeOuterR(t), L.shadeBotY + L.shadeH * t]);
  }
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    shadePts.push([Math.max(0.02 * S, evalShadeOuterR(t) - L.shadeWall), L.shadeBotY + L.shadeH * t]);
  }
  shadePts.push([evalShadeOuterR(0), L.shadeBotY]);
  const shadeGeo = makeLatheProfile(shadePts, radSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_shade_outer', shadeGeo, matShade)));
  shadeGeo.dispose();

  const glowInset = L.shadeWall + 0.003 * S;
  const glowThick = 0.0035 * S;
  const glowBotY = L.shadeBotY + L.shadeH * 0.08;
  const glowTopY = L.shadeBotY + L.shadeH * 0.92;
  const rGlowBot = Math.max(0.03 * S, evalShadeOuterR(0.08) - glowInset);
  const rGlowTop = Math.max(0.03 * S, evalShadeOuterR(0.92) - glowInset);
  const shadeGlowGeo = makeLatheProfile([
    [rGlowBot, glowBotY],
    [rGlowTop, glowTopY],
    [rGlowTop - glowThick, glowTopY],
    [rGlowBot - glowThick, glowBotY],
    [rGlowBot, glowBotY]
  ], radSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_shade_inner_glow', shadeGlowGeo, matShadeGlow, false)));
  shadeGlowGeo.dispose();

  const rimBotGeo = new THREE.TorusGeometry(L.rShadeBot - L.shadeWall * 0.35, 0.0075 * S, 8, radSeg);
  const rimBot = markNamedPart(makeMesh('lamp_shade_rim_bot', rimBotGeo, matShadeTrim));
  rimBot.rotation.x = Math.PI * 0.5;
  rimBot.position.set(0, L.shadeBotY, 0);
  animGroup.add(rimBot);
  rimBotGeo.dispose();

  const rimTopGeo = new THREE.TorusGeometry(L.rShadeTop - L.shadeWall * 0.35, 0.0070 * S, 8, radSeg);
  const rimTop = markNamedPart(makeMesh('lamp_shade_rim_top', rimTopGeo, matShadeTrim));
  rimTop.rotation.x = Math.PI * 0.5;
  rimTop.position.set(0, L.shadeTopY, 0);
  animGroup.add(rimTop);
  rimTopGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const outerPt = [
      Math.cos(ang) * (L.rShadeTop - L.shadeWall * 0.5),
      L.shadeTopY - 0.008 * S,
      Math.sin(ang) * (L.rShadeTop - L.shadeWall * 0.5)
    ];
    makeStrutBetween(`lamp_spider_spoke_${i + 1}`, [0, L.harpTopY, 0], outerPt, 0.0036 * S, matBrass, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });
  }

  const finialGeo = makeLatheProfile([
    [0, L.finialBaseY - 0.012 * S],
    [0.012 * S, L.finialBaseY - 0.012 * S],
    [0.015 * S, L.finialBaseY],
    [0.008 * S, L.finialBaseY + L.finialH * 0.24],
    [0.018 * S, L.finialBaseY + L.finialH * 0.58],
    [0.014 * S, L.finialBaseY + L.finialH * 0.82],
    [0.005 * S, L.finialBaseY + L.finialH],
    [0, L.finialBaseY + L.finialH]
  ], smallSeg);
  animGroup.add(markNamedPart(makeMesh('lamp_finial_cap', finialGeo, matBrass)));
  finialGeo.dispose();

  if (shadeStyle === 'pleated_drum') {
    const pleatCount = 12;
    for (let i = 0; i < pleatCount; i++) {
      const ang = (i / pleatCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rB = L.rShadeBot + 0.003 * S;
      const rT = L.rShadeTop + 0.003 * S;
      const pGeo = makeTaperedTube([
        [ca * rB, L.shadeBotY + 0.008 * S, sa * rB],
        [ca * rT, L.shadeTopY - 0.008 * S, sa * rT]
      ], 0.0055 * S, 4, 6);
      animGroup.add(makeMesh(`lamp_shade_pleat_${i + 1}`, pGeo, matShadeTrim));
      pGeo.dispose();
    }
  } else if (shadeStyle === 'scalloped_bell') {
    const ribCount = 8;
    const tasselGeo = makeLatheProfile([
      [0, -0.022 * S], [0.008 * S, -0.012 * S], [0.005 * S, 0], [0, 0.004 * S]
    ], 8);
    for (let i = 0; i < ribCount; i++) {
      const ang = (i / ribCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rB = evalShadeOuterR(0.02) + 0.003 * S;
      const rM = evalShadeOuterR(0.5) + 0.003 * S;
      const rT = evalShadeOuterR(0.98) + 0.003 * S;
      const ribGeo = makeTaperedTube([
        [ca * rB, L.shadeBotY + 0.006 * S, sa * rB],
        [ca * rM, L.shadeBotY + L.shadeH * 0.5, sa * rM],
        [ca * rT, L.shadeTopY - 0.006 * S, sa * rT]
      ], 0.0045 * S, 8, 6);
      animGroup.add(makeMesh(`lamp_shade_scallop_rib_${i + 1}`, ribGeo, matBrass));
      ribGeo.dispose();

      const bead = makeMesh(`lamp_shade_tassel_${i + 1}`, tasselGeo, matShadeTrim);
      bead.position.set(ca * (L.rShadeBot - 0.002 * S), L.shadeBotY - 0.002 * S, sa * (L.rShadeBot - 0.002 * S));
      animGroup.add(bead);
    }
    tasselGeo.dispose();
  }

  if (hasPullChainAndCord) {
    const chainX = -L.rSocket * 1.15;
    const chainZ = L.rSocket * 0.85;
    const chainTopY = L.socketBotY + L.socketH * 0.35;
    const chainBotY = L.shadeBotY - 0.068 * S;
    const chainGeo = makeTaperedTube([
      [chainX * 0.5, chainTopY, chainZ * 0.5],
      [chainX, chainTopY - 0.012 * S, chainZ],
      [chainX * 1.05, chainBotY, chainZ * 1.05]
    ], 0.0028 * S, 8, 6);
    animGroup.add(markNamedPart(makeMesh('lamp_pull_chain', chainGeo, matBrass)));
    chainGeo.dispose();

    const pullTasselGeo = makeLatheProfile([
      [0, chainBotY - 0.024 * S],
      [0.009 * S, chainBotY - 0.014 * S],
      [0.010 * S, chainBotY - 0.006 * S],
      [0.005 * S, chainBotY + 0.004 * S],
      [0, chainBotY + 0.004 * S]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('lamp_pull_tassel', pullTasselGeo, matBrass)));
    pullTasselGeo.dispose();

    const grommetY = L.feltH + L.plinthH * 0.52;
    const grommetGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);
    const grommet = markNamedPart(makeMesh('lamp_cord_grommet', grommetGeo, matBrass));
    grommet.rotation.x = -Math.PI * 0.5;
    grommet.position.set(0, grommetY, -L.rPlinth * 0.88);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cordPts = [
      [0, grommetY, -L.rPlinth * 0.90],
      [0.006 * S, L.rCord + 0.004 * S, -L.rPlinth - 0.032 * S],
      [0.048 * S, L.rCord, -L.rPlinth - 0.068 * S],
      [0.105 * S, L.rCord, -L.rPlinth - 0.052 * S],
      [0.135 * S, L.rCord, -L.rPlinth * 0.55]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8);
    animGroup.add(markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const swBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.052 * S, 0.005 * S, 1, L.smoothness));
    const swBody = markNamedPart(makeMesh('lamp_inline_switch_body', swBodyGeo, matWood));
    swBody.position.set(0.105 * S, 0.009 * S, -L.rPlinth - 0.052 * S);
    swBody.rotation.y = 0.68;
    animGroup.add(swBody);
    swBodyGeo.dispose();

    const swRockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.008 * S, 0.020 * S, 0.0025 * S, 1, 2.8));
    const swRocker = markNamedPart(makeMesh('lamp_inline_switch_rocker', swRockerGeo, matBrass));
    swRocker.position.set(0.105 * S, 0.019 * S, -L.rPlinth - 0.052 * S);
    swRocker.rotation.set(nightMode ? -0.22 : 0.22, 0.68, 0);
    animGroup.add(swRocker);
    swRockerGeo.dispose();

    const swLedGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
    const swLed = makeMesh('lamp_inline_switch_led', swLedGeo, matEmissive, false);
    swLed.position.set(0.114 * S, 0.0175 * S, -L.rPlinth - 0.039 * S);
    animGroup.add(swLed);
    swLedGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.bulbBaseY + L.bulbH * 0.52, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialBaseY + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_ceramic_table_lamp',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}