// Asset: trekking_poles_pair | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Telescoping twin trekking poles with sculpted cork grips, EVA choke wraps, flip-lock cams, wrist straps, interchangeable baskets, and carry clip.
// Cozy Artisan Outdoor vinyl_chibi proportions, grounded pair stance, and day/night reflective safety accents.

export const meta = {
  id: 'trekking_poles_pair',
  name: 'Trekking Poles Pair',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'telescoping_gear', 'outdoor_equipment', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'hiking', 'trekking', 'poles', 'gear', 'trail'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left pole sculpted cork grip anchor for hiker hand or gear rack mounting',
    grip_r: 'Right pole sculpted cork grip anchor for hiker hand or gear rack mounting',
    top_stack: 'Top apex between pole pommels for hanging a trail lantern, compass, or bandana'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_pine',
      options: ['alpine_pine', 'summit_orange', 'carbon_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.38,
      step: 0.05
    },
    basketStyle: {
      type: 'select',
      group: 'structure',
      default: 'mud_trail',
      options: ['mud_trail', 'snow_wide', 'minimal']
    },
    hasCarryClipAndBoots: {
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
      label: 'Alpine Trail Pair',
      values: {
        colorway: 'alpine_pine',
        accentColor: '',
        poleHeight: 1.22,
        basketStyle: 'mud_trail',
        hasCarryClipAndBoots: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Collapsed Packable Pair',
      values: {
        colorway: 'carbon_slate',
        accentColor: '',
        poleHeight: 0.95,
        basketStyle: 'minimal',
        hasCarryClipAndBoots: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Winter Expedition Snow Pair',
      values: {
        colorway: 'summit_orange',
        accentColor: '',
        poleHeight: 1.38,
        basketStyle: 'snow_wide',
        hasCarryClipAndBoots: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Night Trail Reflective Pair',
      values: {
        colorway: 'alpine_pine',
        accentColor: '#00E5FF',
        poleHeight: 1.25,
        basketStyle: 'mud_trail',
        hasCarryClipAndBoots: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Ultralight Summit Pair',
      values: {
        colorway: 'summit_orange',
        accentColor: '#FF9E2C',
        poleHeight: 1.15,
        basketStyle: 'snow_wide',
        hasCarryClipAndBoots: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'camping_backpack',
    'trail_hiking_boots',
    'insulated_camp_flask',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_pine', 'summit_orange', 'carbon_slate'], 'alpine_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 0.95, 1.38, 1.22);
  const basketStyle = pick(options.basketStyle, ['mud_trail', 'snow_wide', 'minimal'], 'mud_trail');
  const hasCarryClipAndBoots = options.hasCarryClipAndBoots !== undefined ? Boolean(options.hasCarryClipAndBoots) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    poleHeight,
    basketStyle,
    hasCarryClipAndBoots,
    nightMode,
    scale: scaleVal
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
    alpine_pine: {
      shaft: '#2E6F40',
      mid: '#B8C4D0',
      cork: '#C49562',
      rubber: '#343A42',
      strap: '#3B5947',
      brass: '#D4A24C',
      steel: '#5A6370',
      reflective: '#A8F038'
    },
    summit_orange: {
      shaft: '#D95D2B',
      mid: '#C4CCD4',
      cork: '#BA8B57',
      rubber: '#2E333B',
      strap: '#474E59',
      brass: '#E2B14E',
      steel: '#525964',
      reflective: '#FF9E2C'
    },
    carbon_slate: {
      shaft: '#3A414A',
      mid: '#8E99A8',
      cork: '#A87D50',
      rubber: '#262B32',
      strap: '#C93B4B',
      brass: '#D4A24C',
      steel: '#49505C',
      reflective: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_pine;
  const reflHex = resolveHex(accentColor, pal.reflective);

  const S = scaleVal;
  const poleH = poleHeight * S;
  const baseHalfX = 0.112 * S;
  const tiltRad = 0.042;
  const rUpper = 0.021 * S;
  const rMid = 0.017 * S;
  const rBot = 0.0135 * S;
  const rCork = 0.028 * S;
  const rBootFoot = 0.024 * S;
  const rTip = 0.006 * S;
  const yBaseLift = (hasCarryClipAndBoots ? rBootFoot : rTip) * Math.sin(tiltRad);

  const tipH = 0.072 * S;
  const basketY = 0.095 * S;
  const lockLowerY = poleH * 0.34;
  const lockUpperY = poleH * 0.62;
  const evaBotY = poleH - 0.31 * S;
  const corkBotY = poleH - 0.195 * S;
  const pommelBotY = poleH - 0.036 * S;
  const clipYLocal = poleH * 0.56;
  const clipHalfX = baseHalfX - clipYLocal * Math.sin(tiltRad);
  const clipWorldY = yBaseLift + clipYLocal * Math.cos(tiltRad);
  const rBasket = basketStyle === 'snow_wide' ? 0.088 * S : (basketStyle === 'mud_trail' ? 0.056 * S : 0.022 * S);

  const L = strictLayout({
    S,
    poleH,
    baseHalfX,
    tiltRad,
    rUpper,
    rMid,
    rBot,
    rCork,
    rBootFoot,
    rTip,
    yBaseLift,
    tipH,
    basketY,
    lockLowerY,
    lockUpperY,
    evaBotY,
    corkBotY,
    pommelBotY,
    clipYLocal,
    clipHalfX,
    clipWorldY,
    rBasket,
    smoothness: roleProfile.smoothness
  });

  const matShaft = makeMat('mat_pole_shaft', 'primary_surface', {
    color: pal.shaft,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: colorway === 'carbon_slate' ? 'carbon_weave' : 'metal',
    normalScale: 0.25,
    weathering: 'subtle'
  });
  const matMid = makeMat('mat_pole_mid', 'secondary_trim', {
    color: pal.mid,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.2
  });
  const matCork = makeMat('mat_pole_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.55
  });
  const matRubber = makeMat('mat_pole_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.4
  });
  const matEva = makeMat('mat_pole_eva', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.5
  });
  const matStrap = makeMat('mat_pole_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45
  });
  const matBrass = makeMat('mat_pole_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pole_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matReflective = makeMat('mat_pole_reflective', 'emissive_core', {
    color: reflHex,
    roughness: 0.22,
    metalness: 0.14,
    emissive: reflHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: reflHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: reflHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matCompassDecal = makeCanvasDecal('mat_pommel_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#262B32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + r * 0.18, cy);
    ctx2d.lineTo(cx, cy + r * 0.62);
    ctx2d.lineTo(cx - r * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + r * 0.18, cy);
    ctx2d.lineTo(cx - r * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.74, w * 0.35);
  }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18 });

  const matScaleDecal = makeCanvasDecal('mat_shaft_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    for (let i = 0; i < 6; i++) {
      const y = 26 + i * 38;
      ctx2d.fillRect(14, y, i % 2 === 0 ? 44 : 26, 4);
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('135', w - 14, 34, w * 0.45);
    ctx2d.fillText('120', w - 14, 110, w * 0.45);
    ctx2d.fillText('105', w - 14, 186, w * 0.45);
  }, { width: 128, height: 256, roughness: 0.36, metalness: 0.2 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_pine;
    const rCol = rHex(applied.accentColor, p.reflective);
    if (matByName.mat_pole_shaft) matByName.mat_pole_shaft.color.set(p.shaft);
    if (matByName.mat_pole_mid) matByName.mat_pole_mid.color.set(p.mid);
    if (matByName.mat_pole_cork) matByName.mat_pole_cork.color.set(p.cork);
    if (matByName.mat_pole_rubber) matByName.mat_pole_rubber.color.set(p.rubber);
    if (matByName.mat_pole_eva) matByName.mat_pole_eva.color.set(p.rubber);
    if (matByName.mat_pole_strap) matByName.mat_pole_strap.color.set(p.strap);
    if (matByName.mat_pole_brass) matByName.mat_pole_brass.color.set(p.brass);
    if (matByName.mat_pole_steel) matByName.mat_pole_steel.color.set(p.steel);
    if (matByName.mat_pole_reflective) {
      matByName.mat_pole_reflective.color.set(rCol);
      setDayEmissive(matByName.mat_pole_reflective, rCol, 0.08);
      setNightEmissive(matByName.mat_pole_reflective, rCol, 1.25);
    }
  });

  const radSeg = lodSeg(16, 10);
  const botShaftGeo = makeLatheProfile([
    [0, L.tipH * 0.72],
    [L.rBot * 0.92, L.tipH * 0.72],
    [L.rBot, L.tipH],
    [L.rBot, L.lockLowerY + 0.025 * S],
    [0, L.lockLowerY + 0.025 * S]
  ], radSeg);

  const midShaftGeo = makeLatheProfile([
    [0, L.lockLowerY - 0.01 * S],
    [L.rMid, L.lockLowerY - 0.01 * S],
    [L.rMid, L.lockUpperY + 0.025 * S],
    [0, L.lockUpperY + 0.025 * S]
  ], radSeg);

  const upperShaftGeo = makeLatheProfile([
    [0, L.lockUpperY - 0.01 * S],
    [L.rUpper, L.lockUpperY - 0.01 * S],
    [L.rUpper, L.evaBotY + 0.02 * S],
    [0, L.evaBotY + 0.02 * S]
  ], radSeg);

  const evaGripGeo = makeLatheProfile([
    [0, L.evaBotY],
    [L.rUpper * 1.06, L.evaBotY],
    [L.rUpper * 1.18, L.evaBotY + 0.012 * S],
    [L.rUpper * 1.14, L.evaBotY + 0.036 * S],
    [L.rUpper * 1.22, L.evaBotY + 0.056 * S],
    [L.rUpper * 1.16, L.evaBotY + 0.082 * S],
    [L.rUpper * 1.24, L.corkBotY + 0.008 * S],
    [0, L.corkBotY + 0.008 * S]
  ], radSeg);

  const corkGripGeo = makeLatheProfile([
    [0, L.corkBotY],
    [L.rCork * 1.08, L.corkBotY + 0.006 * S],
    [L.rCork * 0.96, L.corkBotY + 0.022 * S],
    [L.rCork * 1.04, L.corkBotY + 0.052 * S],
    [L.rCork * 0.94, L.corkBotY + 0.078 * S],
    [L.rCork * 1.12, L.corkBotY + 0.112 * S],
    [L.rCork * 1.16, L.corkBotY + 0.136 * S],
    [L.rCork * 1.06, L.pommelBotY + 0.006 * S],
    [0, L.pommelBotY + 0.006 * S]
  ], lodSeg(18, 12));

  const pommelCapGeo = makeLatheProfile([
    [0, L.pommelBotY],
    [L.rCork * 1.08, L.pommelBotY],
    [L.rCork * 1.18, L.pommelBotY + 0.014 * S],
    [L.rCork * 1.04, L.poleH - 0.004 * S],
    [L.rCork * 0.88, L.poleH],
    [0, L.poleH]
  ], lodSeg(18, 12));

  const pommelGlowGeo = makeLatheProfile([
    [0, L.pommelBotY - 0.004 * S],
    [L.rCork * 1.12, L.pommelBotY - 0.004 * S],
    [L.rCork * 1.15, L.pommelBotY + 0.003 * S],
    [L.rCork * 1.12, L.pommelBotY + 0.008 * S],
    [0, L.pommelBotY + 0.008 * S]
  ], radSeg);

  const reflBandGeo = makeLatheProfile([
    [0, L.evaBotY - 0.056 * S],
    [L.rUpper * 1.07, L.evaBotY - 0.056 * S],
    [L.rUpper * 1.09, L.evaBotY - 0.042 * S],
    [L.rUpper * 1.07, L.evaBotY - 0.028 * S],
    [0, L.evaBotY - 0.028 * S]
  ], radSeg);

  const ferruleGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rBot * 0.72, 0.022 * S],
    [L.rBot * 1.08, 0.048 * S],
    [L.rBot * 1.24, L.tipH],
    [L.rBot * 1.16, L.tipH + 0.028 * S],
    [0, L.tipH + 0.028 * S]
  ], radSeg);

  const carbideTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rTip, 0.006 * S],
    [L.rBot * 0.68, 0.028 * S],
    [0, 0.028 * S]
  ], 8)));

  const lockLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, -0.022 * S],
    [0.014 * S, -0.018 * S],
    [0.020 * S, 0.002 * S],
    [0.016 * S, 0.022 * S],
    [-0.008 * S, 0.016 * S]
  ], 0.014 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));

  const thumbscrewGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.009 * S, -0.008 * S],
    [0.011 * S, 0],
    [0.009 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 10);

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.008 * S, 0.003 * S, 1, 2.4));

  const bootBodyGeo = hasCarryClipAndBoots
    ? bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.022 * S, 0],
      [0.036 * S, 0],
      [0.038 * S, 0.018 * S],
      [0.018 * S, 0.056 * S],
      [-0.020 * S, 0.056 * S],
      [-0.024 * S, 0.020 * S]
    ], 0.036 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }))
    : null;
  const bootSoleGeo = hasCarryClipAndBoots
    ? makeRoundedBox(0.042 * S, 0.012 * S, 0.064 * S, 0.004 * S, 1, 2.3)
    : null;

  let basketRingGeo = null;
  if (basketStyle === 'minimal') {
    basketRingGeo = makeLatheProfile([
      [0, L.basketY - 0.008 * S],
      [L.rBasket, L.basketY - 0.008 * S],
      [L.rBasket * 1.08, L.basketY],
      [L.rBasket * 0.92, L.basketY + 0.010 * S],
      [0, L.basketY + 0.010 * S]
    ], radSeg);
  } else if (basketStyle === 'mud_trail') {
    basketRingGeo = makeLatheProfile([
      [0, L.basketY - 0.010 * S],
      [L.rBot * 1.45, L.basketY - 0.010 * S],
      [L.rBasket * 0.92, L.basketY - 0.004 * S],
      [L.rBasket, L.basketY + 0.004 * S],
      [L.rBasket * 0.88, L.basketY + 0.011 * S],
      [L.rBot * 1.38, L.basketY + 0.016 * S],
      [0, L.basketY + 0.016 * S]
    ], lodSeg(18, 12));
  } else {
    basketRingGeo = makeLatheProfile([
      [0, L.basketY - 0.012 * S],
      [L.rBot * 1.55, L.basketY - 0.012 * S],
      [L.rBasket * 0.36, L.basketY - 0.004 * S],
      [L.rBasket * 0.36, L.basketY + 0.012 * S],
      [L.rBot * 1.45, L.basketY + 0.018 * S],
      [0, L.basketY + 0.018 * S]
    ], radSeg);
  }
  const snowOuterTorusGeo = basketStyle === 'snow_wide'
    ? new THREE.TorusGeometry(L.rBasket * 0.92, 0.009 * S, 8, lodSeg(20, 12))
    : null;
  const mudRibGeo = basketStyle === 'mud_trail'
    ? makeRoundedBox(L.rBasket * 0.86, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.2)
    : null;

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4));

  const poleEntries = [
    { side: 'l', sx: 1, strapSweep: 0.012 },
    { side: 'r', sx: -1, strapSweep: -0.014 }
  ];

  for (const { side, sx, strapSweep } of poleEntries) {
    const poleGroup = markNamedPart(makeGroup(`trekking_pole_${side}`));
    poleGroup.position.set(sx * L.baseHalfX, L.yBaseLift, 0);
    poleGroup.rotation.z = sx * L.tiltRad;
    animGroup.add(poleGroup);

    const botMesh = makeMesh(`pole_shaft_bot_${side}`, botShaftGeo, matMid);
    poleGroup.add(botMesh);

    const midMesh = makeMesh(`pole_shaft_mid_${side}`, midShaftGeo, matMid);
    poleGroup.add(midMesh);

    const upperMesh = markNamedPart(makeMesh(`pole_shaft_upper_${side}`, upperShaftGeo, matShaft));
    poleGroup.add(upperMesh);

    const badgePlate = makeMesh(`pole_scale_badge_${side}`, badgePlateGeo, matSteel);
    badgePlate.position.set(0, L.lockUpperY + (L.evaBotY - L.lockUpperY) * 0.42, L.rUpper + 0.002 * S);
    poleGroup.add(badgePlate);
    mountSurfaceDecal(`pole_scale_decal_${side}`, badgePlate, matScaleDecal, [0.015 * S, 0.062 * S], {
      face: '+z',
      surfaceOffset: 0.002 * S,
      parent: poleGroup
    });

    const reflBand = makeMesh(`pole_reflective_band_${side}`, reflBandGeo, matReflective, false);
    poleGroup.add(reflBand);

    const evaMesh = makeMesh(`pole_eva_grip_${side}`, evaGripGeo, matEva);
    poleGroup.add(evaMesh);

    const corkMesh = markNamedPart(makeMesh(`pole_cork_grip_${side}`, corkGripGeo, matCork));
    poleGroup.add(corkMesh);

    const pommelCap = makeMesh(`pole_pommel_cap_${side}`, pommelCapGeo, matRubber);
    poleGroup.add(pommelCap);
    mountSurfaceDecal(`pole_pommel_decal_${side}`, pommelCap, matCompassDecal, [L.rCork * 1.48, L.rCork * 1.48], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: poleGroup
    });

    const pommelGlow = makeMesh(`pole_pommel_ring_${side}`, pommelGlowGeo, matReflective, false);
    poleGroup.add(pommelGlow);

    const lockConfigs = [
      { tag: 'upper', y: L.lockUpperY, rCol: L.rUpper * 1.28 },
      { tag: 'lower', y: L.lockLowerY, rCol: L.rMid * 1.32 }
    ];
    for (const lc of lockConfigs) {
      const collarGeo = makeLatheProfile([
        [0, lc.y - 0.022 * S],
        [lc.rCol * 0.94, lc.y - 0.022 * S],
        [lc.rCol, lc.y - 0.014 * S],
        [lc.rCol, lc.y + 0.014 * S],
        [lc.rCol * 0.94, lc.y + 0.022 * S],
        [0, lc.y + 0.022 * S]
      ], radSeg);
      const collar = makeMesh(`pole_lock_collar_${lc.tag}_${side}`, collarGeo, matRubber);
      poleGroup.add(collar);
      collarGeo.dispose();

      const lever = makeMesh(`pole_lock_lever_${lc.tag}_${side}`, lockLeverGeo, matBrass);
      lever.position.set(sx * (lc.rCol + 0.005 * S), lc.y, 0);
      lever.rotation.y = sx > 0 ? 0 : Math.PI;
      lever.rotation.z = sx * -0.14;
      poleGroup.add(lever);

      const screw = makeMesh(`pole_lock_screw_${lc.tag}_${side}`, thumbscrewGeo, matBrass);
      screw.position.set(-sx * (lc.rCol + 0.006 * S), lc.y, 0);
      screw.rotation.z = Math.PI * 0.5;
      poleGroup.add(screw);
    }

    const strapAnchorY = L.pommelBotY + 0.006 * S;
    const strapPts = [
      [0, strapAnchorY, -L.rCork * 0.82],
      [sx * 0.026 * S, strapAnchorY - 0.032 * S, -0.068 * S],
      [sx * (0.044 + strapSweep) * S, strapAnchorY - 0.115 * S, -0.095 * S],
      [sx * (0.032 + strapSweep) * S, strapAnchorY - 0.185 * S, -0.068 * S],
      [sx * 0.012 * S, strapAnchorY - 0.165 * S, -0.036 * S],
      [0, strapAnchorY - 0.018 * S, -L.rCork * 0.78]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 18, 8, {
      profile: 'strap',
      aspect: 0.28,
      normalHint: [0, 0, -1]
    });
    const strapMesh = markNamedPart(makeMesh(`pole_wrist_strap_${side}`, strapGeo, matStrap));
    poleGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`pole_strap_buckle_${side}`, buckleGeo, matBrass);
    buckle.position.set(sx * 0.020 * S, strapAnchorY - 0.042 * S, -0.066 * S);
    buckle.rotation.set(0.35, sx * 0.28, 0);
    poleGroup.add(buckle);

    const ferrule = makeMesh(`pole_tip_ferrule_${side}`, ferruleGeo, matSteel);
    poleGroup.add(ferrule);

    const carbide = makeMesh(`pole_tip_carbide_${side}`, carbideTipGeo, matSteel);
    poleGroup.add(carbide);

    const basketHub = markNamedPart(makeMesh(`pole_basket_${side}`, basketRingGeo, matRubber));
    poleGroup.add(basketHub);

    if (basketStyle === 'mud_trail' && mudRibGeo) {
      for (let ri = 0; ri < 6; ri++) {
        const ang = (ri / 6) * Math.PI * 2;
        const rib = makeMesh(`pole_basket_rib_${side}_${ri + 1}`, mudRibGeo, matRubber);
        rib.position.set(Math.cos(ang) * L.rBasket * 0.44, L.basketY + 0.004 * S, Math.sin(ang) * L.rBasket * 0.44);
        rib.rotation.y = -ang;
        poleGroup.add(rib);
      }
    } else if (basketStyle === 'snow_wide' && snowOuterTorusGeo) {
      const snowRing = makeMesh(`pole_snow_ring_${side}`, snowOuterTorusGeo, matRubber);
      snowRing.rotation.x = Math.PI * 0.5;
      snowRing.position.set(0, L.basketY + 0.004 * S, 0);
      poleGroup.add(snowRing);
      for (let si = 0; si < 8; si++) {
        const ang = (si / 8) * Math.PI * 2;
        makeStrutBetween(
          `pole_snow_spoke_${side}_${si + 1}`,
          [Math.cos(ang) * L.rBot * 1.25, L.basketY + 0.004 * S, Math.sin(ang) * L.rBot * 1.25],
          [Math.cos(ang) * L.rBasket * 0.92, L.basketY + 0.004 * S, Math.sin(ang) * L.rBasket * 0.92],
          0.005 * S,
          matRubber,
          { embed: 0.005 * S, radialSeg: 6, parent: poleGroup }
        );
      }
    }

    if (hasCarryClipAndBoots && bootBodyGeo && bootSoleGeo) {
      const bootBody = markNamedPart(makeMesh(`pole_rubber_boot_${side}`, bootBodyGeo, matRubber));
      bootBody.position.set(0, 0.006 * S, 0.004 * S);
      poleGroup.add(bootBody);

      const bootSole = makeMesh(`pole_boot_sole_${side}`, bootSoleGeo, matSteel);
      bootSole.position.set(0, 0.006 * S, 0.008 * S);
      poleGroup.add(bootSole);
    }
  }

  if (hasCarryClipAndBoots) {
    const clipBridgeW = L.clipHalfX * 2 + L.rUpper * 2.1;
    const clipBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(clipBridgeW, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.3));
    const clipBridge = markNamedPart(makeMesh('pole_carry_clip_bridge', clipBridgeGeo, matRubber));
    clipBridge.position.set(0, L.clipWorldY, 0);
    animGroup.add(clipBridge);
    clipBridgeGeo.dispose();

    const clipCollarGeo = new THREE.TorusGeometry(L.rUpper * 1.18, 0.0085 * S, 8, 14);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const cRing = makeMesh(`pole_carry_clip_collar_${tag}`, clipCollarGeo, matRubber);
      cRing.rotation.x = Math.PI * 0.5;
      cRing.rotation.y = sx * L.tiltRad;
      cRing.position.set(sx * L.clipHalfX, L.clipWorldY, 0);
      animGroup.add(cRing);
    }
    clipCollarGeo.dispose();

    const carabinerRing = makeMesh('pole_carry_clip_eyelet', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 12), matBrass);
    carabinerRing.position.set(0, L.clipWorldY + 0.016 * S, 0.016 * S);
    carabinerRing.rotation.x = 0.25;
    animGroup.add(carabinerRing);
  }

  botShaftGeo.dispose();
  midShaftGeo.dispose();
  upperShaftGeo.dispose();
  evaGripGeo.dispose();
  corkGripGeo.dispose();
  pommelCapGeo.dispose();
  pommelGlowGeo.dispose();
  reflBandGeo.dispose();
  ferruleGeo.dispose();
  carbideTipGeo.dispose();
  lockLeverGeo.dispose();
  thumbscrewGeo.dispose();
  badgePlateGeo.dispose();
  basketRingGeo.dispose();
  buckleGeo.dispose();
  if (bootBodyGeo) bootBodyGeo.dispose();
  if (bootSoleGeo) bootSoleGeo.dispose();
  if (snowOuterTorusGeo) snowOuterTorusGeo.dispose();
  if (mudRibGeo) mudRibGeo.dispose();

  const gripCenterY = L.yBaseLift + (L.corkBotY + 0.08 * S) * Math.cos(L.tiltRad);
  const gripCenterX = L.baseHalfX - (L.corkBotY + 0.08 * S) * Math.sin(L.tiltRad);
  addSocket('grip_l', animGroup, [gripCenterX, gripCenterY, 0], [0, 0, L.tiltRad], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('grip_r', animGroup, [-gripCenterX, gripCenterY, 0], [0, 0, -L.tiltRad], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.yBaseLift + L.poleH * Math.cos(L.tiltRad), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trekking_poles_pair',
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