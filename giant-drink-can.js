// Asset: giant_drink_can | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_drink_can',
  name: 'Giant Drink Can',
  pack: 'casual_minigame_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['minigame', 'drink', 'soda', 'can', 'giant', 'prop', 'stylized', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the drink mouth cavity for fizzy steam or bubble VFX',
    top_stack: 'Top center of the aluminum rim for stacking small props or trophies',
    slot_1: 'Articulated pull-tab loop for hanging charms or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'berry_cola',
      options: ['berry_cola', 'citrus_spark', 'neon_energy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.40,
      step: 0.05
    },
    hasStraw: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Berry Cola Giant Can',
      values: { colorway: 'berry_cola', accentColor: '', canHeight: 1.85, hasStraw: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stubby Citrus Mini Can',
      values: { colorway: 'citrus_spark', accentColor: '', canHeight: 1.35, hasStraw: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Energy Tower Can',
      values: { colorway: 'neon_energy', accentColor: '', canHeight: 2.40, hasStraw: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Night Fizz Can',
      values: { colorway: 'neon_energy', accentColor: '#00E5FF', canHeight: 1.95, hasStraw: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Popped Citrus Can',
      values: { colorway: 'citrus_spark', accentColor: '#FF9E2C', canHeight: 2.10, hasStraw: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_donut_bumper',
    'arcade_prize_vending_machine',
    'giant_ice_cream_cone_prop',
    'striped_carnival_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['berry_cola', 'citrus_spark', 'neon_energy'], 'berry_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 1.35, 2.40, 1.85);
  const hasStraw = options.hasStraw !== undefined ? Boolean(options.hasStraw) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canHeight, hasStraw, openAmount, nightMode, scale: scaleVal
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
    berry_cola:   { body: '#C93B4B', trim: '#FFF6E5', metal: '#B8C4D0', coaster: '#3A414A', straw: '#FFF6E5', fizz: '#FF3B6B', labelBg: '#A62336', brand: 'FIZZ POP', sub: 'BERRY BLAST' },
    citrus_spark: { body: '#F08C2E', trim: '#FFF6E5', metal: '#C2CDD8', coaster: '#424954', straw: '#FFF6E5', fizz: '#FF9E2C', labelBg: '#D96B14', brand: 'ZEST MAX', sub: 'CITRUS SPARK' },
    neon_energy:  { body: '#24344D', trim: '#00E5FF', metal: '#B8C4D0', coaster: '#2E333B', straw: '#E6F7FF', fizz: '#00E5FF', labelBg: '#162236', brand: 'VOLT 99', sub: 'HYPER FIZZ' }
  };
  const pal = PALETTES[colorway] || PALETTES.berry_cola;
  const fizzHex = resolveHex(accentColor, pal.fizz);

  const S = scaleVal;
  const coasterH = 0.048 * S;
  const totalCanH = canHeight * S;
  const rCan = Math.min(0.46 * S, totalCanH * 0.275);
  const rCoaster = rCan * 1.10;
  const rBottom = rCan * 0.84;
  const rNeck = rCan * 0.85;
  const rRim = rCan * 0.885;
  const rTop = rCan * 0.815;
  const canBaseY = coasterH - 0.012 * S;
  const barrelBotY = canBaseY + totalCanH * 0.095;
  const barrelTopY = canBaseY + totalCanH * 0.875;
  const barrelH = barrelTopY - barrelBotY;
  const deckY = canBaseY + totalCanH * 0.962;
  const totalH = canBaseY + totalCanH;
  const tabLen = rTop * 0.72;
  const tabW = rTop * 0.42;
  const rStraw = Math.max(0.036 * S, rCan * 0.092);

  const L = strictLayout({
    S, coasterH, totalCanH, rCan, rCoaster, rBottom, rNeck, rRim, rTop,
    canBaseY, barrelBotY, barrelTopY, barrelH, deckY, totalH, tabLen, tabW, rStraw
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.42,
    hdrMetalness: 0.74,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_can_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.44,
    hdrMetalness: 0.76
  });
  const matMetal = makeMat('mat_can_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCoaster = makeMat('mat_can_coaster', 'stone_mineral', {
    color: pal.coaster,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matStraw = makeMat('mat_can_straw', 'cloth_accent', {
    color: pal.straw,
    roughness: 0.72,
    metalness: 0.02
  });
  const matFizz = makeMat('mat_can_fizz', 'emissive_core', {
    color: fizzHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: fizzHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: fizzHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: fizzHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_can_droplet', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.70,
    depthWrite: false
  });
  const matDarkInner = makeMat('mat_can_mouth_inner', 'metal_hardware', {
    color: '#1E242C',
    roughness: 0.58,
    metalness: 0.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.berry_cola;
    const fHex = rHex(applied.accentColor, p.fizz);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
    if (matByName.mat_can_trim) matByName.mat_can_trim.color.set(p.trim);
    if (matByName.mat_can_metal) matByName.mat_can_metal.color.set(p.metal);
    if (matByName.mat_can_coaster) matByName.mat_can_coaster.color.set(p.coaster);
    if (matByName.mat_can_straw) matByName.mat_can_straw.color.set(p.straw);
    if (matByName.mat_can_fizz) {
      matByName.mat_can_fizz.color.set(fHex);
      setDayEmissive(matByName.mat_can_fizz, fHex, 0.22);
      setNightEmissive(matByName.mat_can_fizz, fHex, 1.45);
    }
  });

  // 1. Matte Rubberized Drip-Tray Coaster Base
  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.96, 0],
    [L.rCoaster, 0.012 * S],
    [L.rCoaster, L.coasterH - 0.012 * S],
    [L.rCoaster * 0.96, L.coasterH],
    [L.rBottom * 0.98, L.coasterH],
    [L.rBottom * 0.94, L.coasterH - 0.016 * S],
    [0, L.coasterH - 0.016 * S]
  ], lodSeg(28, 16));
  const coasterMesh = markNamedPart(makeMesh('can_coaster_base', coasterGeo, matCoaster));
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.coasterH * 0.72, 0.036 * S, 0.008 * S, 1, roleProfile.smoothness));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`coaster_grip_rib_${i + 1}`, ribGeo, matCoaster);
    rib.position.set(Math.sin(ang) * (L.rCoaster - 0.006 * S), L.coasterH * 0.50, Math.cos(ang) * (L.rCoaster - 0.006 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Brushed Aluminum Bottom Chime
  const botChimeGeo = makeLatheProfile([
    [0, L.canBaseY + 0.018 * S],
    [L.rBottom * 0.76, L.canBaseY + 0.018 * S],
    [L.rBottom * 0.88, L.canBaseY],
    [L.rBottom, L.canBaseY + 0.008 * S],
    [L.rCan * 0.96, L.canBaseY + L.totalCanH * 0.058],
    [L.rCan - 0.008 * S, L.barrelBotY + 0.006 * S],
    [0, L.barrelBotY + 0.006 * S]
  ], lodSeg(28, 16));
  const botChimeMesh = markNamedPart(makeMesh('can_bottom_chime', botChimeGeo, matMetal));
  animGroup.add(botChimeMesh);
  botChimeGeo.dispose();

  // 3. Main Painted Aluminum Barrel
  const bodyGeo = makeLatheProfile([
    [0, L.barrelBotY],
    [L.rCan - 0.012 * S, L.barrelBotY],
    [L.rCan, L.barrelBotY + 0.014 * S],
    [L.rCan, L.barrelTopY],
    [L.rCan * 0.985, L.barrelTopY + L.totalCanH * 0.024],
    [L.rNeck, L.canBaseY + L.totalCanH * 0.942],
    [0, L.canBaseY + L.totalCanH * 0.942]
  ], lodSeg(32, 18));
  const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 4. Brushed Aluminum Top Double-Seam Rim & Countersunk Lid Deck
  const topRimGeo = makeLatheProfile([
    [0, L.canBaseY + L.totalCanH * 0.936],
    [L.rNeck - 0.008 * S, L.canBaseY + L.totalCanH * 0.936],
    [L.rRim, L.canBaseY + L.totalCanH * 0.968],
    [L.rRim, L.totalH - 0.016 * S],
    [L.rRim * 0.975, L.totalH],
    [L.rTop * 1.03, L.totalH],
    [L.rTop, L.deckY + 0.010 * S],
    [L.rTop * 0.96, L.deckY],
    [0, L.deckY]
  ], lodSeg(32, 18));
  const topRimMesh = markNamedPart(makeMesh('can_top_rim', topRimGeo, matMetal));
  animGroup.add(topRimMesh);
  topRimGeo.dispose();

  // 5. Raised Metallic Trim Collars & Localized Neon Accent Rings
  const trimBandGeo = makeLatheProfile([
    [L.rCan - 0.004 * S, -0.022 * S],
    [L.rCan + 0.009 * S, -0.014 * S],
    [L.rCan + 0.009 * S, 0.014 * S],
    [L.rCan - 0.004 * S, 0.022 * S]
  ], lodSeg(28, 16));
  const bandBot = makeMesh('can_band_lower', trimBandGeo, matTrim);
  bandBot.position.set(0, L.barrelBotY + L.barrelH * 0.075, 0);
  animGroup.add(bandBot);
  const bandTop = makeMesh('can_band_upper', trimBandGeo, matTrim);
  bandTop.position.set(0, L.barrelTopY - L.barrelH * 0.065, 0);
  animGroup.add(bandTop);
  trimBandGeo.dispose();

  const glowRingTopGeo = new THREE.TorusGeometry(L.rNeck + 0.004 * S, 0.011 * S, 8, lodSeg(28, 16));
  const glowRingTop = markNamedPart(makeMesh('can_glow_ring_top', glowRingTopGeo, matFizz, false));
  glowRingTop.rotation.x = Math.PI / 2;
  glowRingTop.position.set(0, L.canBaseY + L.totalCanH * 0.942, 0);
  animGroup.add(glowRingTop);
  glowRingTopGeo.dispose();

  const glowRingBotGeo = new THREE.TorusGeometry(L.rCan * 0.965, 0.010 * S, 8, lodSeg(28, 16));
  const glowRingBot = makeMesh('can_glow_ring_bot', glowRingBotGeo, matFizz, false);
  glowRingBot.rotation.x = Math.PI / 2;
  glowRingBot.position.set(0, L.canBaseY + L.totalCanH * 0.062, 0);
  animGroup.add(glowRingBot);
  glowRingBotGeo.dispose();

  // 6. Front Pop-Art Label Decal & Back Nutrition Facts Decal (512px)
  const matLabelFront = makeCanvasDecal('mat_can_label_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);

    // Diagonal pop-art stripe
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.62);
    ctx2d.lineTo(w, h * 0.28);
    ctx2d.lineTo(w, h * 0.44);
    ctx2d.lineTo(0, h * 0.78);
    ctx2d.closePath();
    ctx2d.fill();

    // Accent lightning swoosh
    ctx2d.fillStyle = fizzHex;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.74);
    ctx2d.lineTo(w, h * 0.40);
    ctx2d.lineTo(w, h * 0.48);
    ctx2d.lineTo(0, h * 0.82);
    ctx2d.closePath();
    ctx2d.fill();

    // Central crest medallion
    ctx2d.fillStyle = '#181E28';
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.10, h * 0.26, w * 0.80, h * 0.42, 34);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    // Brand typography with explicit maxWidth
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brand, w * 0.5, h * 0.43, w * 0.70);

    ctx2d.fillStyle = fizzHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.58, w * 0.68);

    // Bottom badge
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SUPER GIANT 999 ML', w * 0.5, h * 0.88, w * 0.76);
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.20 });

  mountSurfaceDecal('can_label_front', bodyMesh, matLabelFront, [L.rCan * 1.46, L.barrelH * 0.72], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 16,
    conformSegY: 4,
    parent: animGroup
  });

  const matLabelBack = makeCanvasDecal('mat_can_label_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FIZZ FACTS', 42, 74, w - 84);
    ctx2d.fillRect(40, 92, w - 80, 12);

    ctx2d.font = 'bold 28px sans-serif';
    const rows = [
      ['SPARKLE', '100%'],
      ['BUBBLES', '9,000'],
      ['CHILL LVL', 'MAX'],
      ['SUGAR RUSH', 'MEGA']
    ];
    rows.forEach(([k, v], idx) => {
      const y = 148 + idx * 54;
      ctx2d.fillText(k, 44, y, 250);
      ctx2d.textAlign = 'right';
      ctx2d.fillText(v, w - 44, y, 160);
      ctx2d.textAlign = 'left';
      ctx2d.fillRect(42, y + 16, w - 84, 3);
    });

    // Stylized barcode
    for (let b = 0; b < 26; b++) {
      const bw = (b % 3 === 0) ? 10 : (b % 2 === 0 ? 6 : 4);
      ctx2d.fillRect(58 + b * 15, h - 122, bw, 74);
    }
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('can_label_back', bodyMesh, matLabelBack, [L.rCan * 1.12, L.barrelH * 0.64], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 14,
    conformSegY: 4,
    parent: animGroup
  });

  // 7. Top Deck Drink Mouth Cavity, Scored Flap & Center Rivet
  const mouthZ = L.rTop * 0.34;
  const mouthPts = [
    [-L.rTop * 0.24, -L.rTop * 0.14],
    [L.rTop * 0.24, -L.rTop * 0.14],
    [L.rTop * 0.30, 0.04 * L.rTop],
    [L.rTop * 0.18, L.rTop * 0.26],
    [-L.rTop * 0.18, L.rTop * 0.26],
    [-L.rTop * 0.30, 0.04 * L.rTop]
  ];
  const mouthRimGeo = makeBeveledExtrude(mouthPts, 0.018 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  });
  const mouthRim = markNamedPart(makeMesh('can_mouth_recess', mouthRimGeo, matDarkInner));
  mouthRim.position.set(0, L.deckY + 0.004 * S, mouthZ);
  animGroup.add(mouthRim);
  mouthRimGeo.dispose();

  const fizzPoolGeo = makeLatheProfile([
    [0, 0],
    [L.rTop * 0.20, 0],
    [L.rTop * 0.19, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const fizzPool = markNamedPart(makeMesh('can_mouth_fizz', fizzPoolGeo, matFizz, false));
  fizzPool.position.set(0, L.deckY + 0.007 * S, mouthZ + 0.02 * L.rTop);
  animGroup.add(fizzPool);
  fizzPoolGeo.dispose();

  // Scored inner flap tilts down into the opening as openAmount rises
  const flapGeo = makeRoundedBox(L.rTop * 0.36, 0.010 * S, L.rTop * 0.28, 0.004 * S, 1, 2.5);
  const mouthFlap = makeMesh('can_mouth_flap', flapGeo, matMetal);
  mouthFlap.position.set(0, L.deckY + 0.014 * S - openAmount * 0.024 * S, mouthZ - 0.02 * L.rTop);
  mouthFlap.rotation.x = openAmount * 0.55;
  animGroup.add(mouthFlap);
  flapGeo.dispose();

  const rivetGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.046 * S, 0.016 * S],
    [0.036 * S, 0.028 * S],
    [0, 0.030 * S]
  ], 16);
  const tabRivet = markNamedPart(makeMesh('can_tab_rivet', rivetGeo, matMetal));
  tabRivet.position.set(0, L.deckY - 0.004 * S, -0.08 * L.rTop);
  animGroup.add(tabRivet);
  rivetGeo.dispose();

  // 8. Articulated Giant Pull-Tab (Zeroed Rest Pose `lid_pivot` + `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY + 0.018 * S, -0.14 * L.rTop], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hw = L.tabW * 0.5;
  const tabOuter = [
    [-hw * 0.72, -0.02 * S],
    [hw * 0.72, -0.02 * S],
    [hw, L.tabLen * 0.35],
    [hw * 0.92, L.tabLen],
    [-hw * 0.92, L.tabLen],
    [-hw, L.tabLen * 0.35]
  ];
  const tabHole = [
    [-hw * 0.50, L.tabLen * 0.42],
    [hw * 0.50, L.tabLen * 0.42],
    [hw * 0.44, L.tabLen * 0.82],
    [-hw * 0.44, L.tabLen * 0.82]
  ];
  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabOuter, 0.022 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [tabHole]
  }));
  const pullTabMesh = markNamedPart(makeMesh('can_pull_tab', tabGeo, matMetal));
  pullTabMesh.position.set(0, 0.011 * S, 0);
  lidOffset.add(pullTabMesh);
  tabGeo.dispose();

  const tabRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.tabLen * 0.58, 0.005 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const tabRib = makeMesh(`pull_tab_rib_${sideTag}`, tabRibGeo, matMetal);
    tabRib.position.set(sx * hw * 0.76, 0.022 * S, L.tabLen * 0.52);
    lidOffset.add(tabRib);
  }
  tabRibGeo.dispose();

  const tabAccentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabW * 0.62, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const tabAccent = markNamedPart(makeMesh('pull_tab_accent_bar', tabAccentGeo, matFizz, false));
  tabAccent.position.set(0, 0.024 * S, L.tabLen * 0.92);
  lidOffset.add(tabAccent);
  tabAccentGeo.dispose();

  // 9. Structure Knob: Giant Striped Bendy Straw + Fizzy Bubble Cluster
  if (hasStraw) {
    const strawStartZ = mouthZ + 0.03 * L.rTop;
    const strawPts = [
      [0.02 * S, L.deckY - 0.10 * S, strawStartZ],
      [0.04 * S, L.totalH + 0.18 * S, strawStartZ + 0.02 * S],
      [0.07 * S, L.totalH + 0.42 * S, strawStartZ + 0.05 * S],
      [0.18 * S, L.totalH + 0.54 * S, strawStartZ + 0.14 * S],
      [0.34 * S, L.totalH + 0.58 * S, strawStartZ + 0.24 * S]
    ];
    const strawGeo = makeTaperedTube(strawPts, L.rStraw, lodSeg(24, 14), lodSeg(14, 10), {
      profile: 'round', capEnds: true
    });
    const strawMesh = markNamedPart(makeMesh('can_giant_straw', strawGeo, matStraw));
    animGroup.add(strawMesh);
    strawGeo.dispose();

    const bendRingGeo = new THREE.TorusGeometry(L.rStraw * 1.12, 0.011 * S, 8, 16);
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const t = 0.42 + rIdx * 0.06;
      const ring = makeMesh(`straw_bend_ring_${rIdx + 1}`, bendRingGeo, matTrim);
      ring.position.set((0.06 + rIdx * 0.035) * S, L.totalH + (0.38 + rIdx * 0.055) * S, strawStartZ + (0.045 + rIdx * 0.03) * S);
      ring.rotation.set(0.55 + rIdx * 0.22, 0, -0.42 - rIdx * 0.18);
      animGroup.add(ring);
    }
    bendRingGeo.dispose();

    const stripeGeo = wrapRibbonOnSurface(L.rStraw, L.deckY + 0.02 * S, L.totalH + 0.34 * S, {
      turns: 2.2, samples: 28, thickness: 0.006 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
    });
    const stripeMesh = makeMesh('straw_spiral_stripe', stripeGeo, matTrim);
    stripeMesh.position.set(0.04 * S, 0, strawStartZ + 0.02 * S);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();

    const bubGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, seed: 11 });
    for (const [bIdx, bx, by, bz, bs] of [
      [1, -0.045, 0.032, 0.03, 0.95],
      [2, 0.068, 0.048, -0.02, 0.78],
      [3, -0.015, 0.066, -0.04, 0.65]
    ]) {
      const bub = makeMesh(`straw_fizz_bubble_${bIdx}`, bubGeo, bIdx === 2 ? matFizz : matGlass, false);
      bub.position.set(bx * S, L.deckY + by * S, strawStartZ + bz * S);
      bub.scale.setScalar(bs);
      animGroup.add(bub);
    }
    bubGeo.dispose();
  }

  // 10. Tertiary Details: Asymmetric Glossy Condensation Droplets & Chunky Coaster Ice Cubes
  const dropGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.85, scaleY: 1.32, scaleZ: 0.65, seed: 19
  });
  const dropletLayout = [
    [0.52, 0.76, 1.05], [-0.68, 0.62, 0.82], [1.18, 0.44, 0.96], [-1.32, 0.78, 0.76],
    [2.15, 0.68, 1.02], [-2.35, 0.36, 0.88], [0.22, 0.84, 0.72], [2.75, 0.54, 0.92]
  ];
  dropletLayout.forEach(([az, yFrac, dScale], idx) => {
    const drop = makeMesh(`can_condensation_drop_${idx + 1}`, dropGeo, matGlass, false);
    const yPos = L.barrelBotY + L.barrelH * yFrac;
    drop.position.set(Math.sin(az) * (L.rCan + 0.004 * S), yPos, Math.cos(az) * (L.rCan + 0.004 * S));
    drop.rotation.y = az;
    drop.scale.setScalar(dScale);
    animGroup.add(drop);
  });
  dropGeo.dispose();

  const iceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.135 * S, 0.145 * S, 0.028 * S, 2, 2.35));
  const iceConfigs = [
    [1, 0.72, 1.0],
    [2, -0.88, 0.88],
    [3, 2.45, 0.94]
  ];
  for (const [iIdx, ang, iScale] of iceConfigs) {
    const cube = makeMesh(`can_base_ice_${iIdx}`, iceGeo, matGlass, false);
    const rPlace = L.rCoaster * 0.94;
    const tilt = (rand() - 0.5) * 0.12;
    const halfH = 0.068 * S * iScale;
    cube.position.set(
      Math.sin(ang) * rPlace,
      L.coasterH + halfH * 0.76 + Math.abs(Math.sin(tilt)) * halfH,
      Math.cos(ang) * rPlace
    );
    cube.rotation.set(tilt, ang + 0.45, -tilt * 0.7);
    cube.scale.setScalar(iScale);
    animGroup.add(cube);
  }
  iceGeo.dispose();

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckY - 0.08 * S, mouthZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, 0.028 * S, L.tabLen * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_can_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(coasterMesh, {
    name: 'col_can_coaster',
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