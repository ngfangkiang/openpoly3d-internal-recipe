// Asset: bakery_cookie_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase + hinged lid_pivot
// Proportions: vinyl_chibi 0.44m counter apothecary jar with stacked cookies, bail clasp & ribbon bow

export const meta = {
  id: 'bakery_cookie_jar',
  name: 'Bakery Cookie Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'openable_container', 'customizable_colorway'],
  sceneTags: ['bakery', 'cookie', 'jar', 'food', 'pastry', 'cozy', 'kitchen', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab handle for carrying or displaying the cookie jar',
    top_stack: 'Top center of closed lid finial for stacking tiny tags or bakery toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_patisserie',
      options: ['warm_patisserie', 'berry_cream', 'matcha_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cookieFill: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.35,
      max: 0.95,
      step: 0.15
    },
    hasRibbonAndTag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Patisserie Jar',
      values: { colorway: 'warm_patisserie', accentColor: '', cookieFill: 0.80, hasRibbonAndTag: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matcha Sample Jar',
      values: { colorway: 'matcha_bakery', accentColor: '', cookieFill: 0.35, hasRibbonAndTag: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Berry Bakery Jar',
      values: { colorway: 'berry_cream', accentColor: '', cookieFill: 0.95, hasRibbonAndTag: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cozy Evening Counter Jar',
      values: { colorway: 'warm_patisserie', accentColor: '#FF9E2C', cookieFill: 0.80, hasRibbonAndTag: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Counter Berry Jar',
      values: { colorway: 'berry_cream', accentColor: '#FF5E8A', cookieFill: 0.65, hasRibbonAndTag: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'glazed_butter_croissant',
    'wooden_bakery_tray',
    'artisan_bread_loaf',
    'porcelain_milk_pitcher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_patisserie', 'berry_cream', 'matcha_bakery'], 'warm_patisserie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cookieFill = clamp(options.cookieFill, 0.35, 0.95, 0.80);
  const hasRibbonAndTag = options.hasRibbonAndTag !== undefined ? Boolean(options.hasRibbonAndTag) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cookieFill, hasRibbonAndTag, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_patisserie: {
      lid: '#A66F42',
      coaster: '#7E4F2C',
      dough: '#D99B52',
      chip: '#3E2316',
      gasket: '#FFF2DC',
      brass: '#D4A24C',
      ribbon: '#C93B4B',
      seal: '#FF9E2C',
      glass: '#E6F5FA'
    },
    berry_cream: {
      lid: '#F3DFD6',
      coaster: '#C48A78',
      dough: '#E3B078',
      chip: '#A8284B',
      gasket: '#F29AB0',
      brass: '#D8B372',
      ribbon: '#D94B72',
      seal: '#FF5E8A',
      glass: '#F6EEF5'
    },
    matcha_bakery: {
      lid: '#8D6744',
      coaster: '#61452C',
      dough: '#8BA85C',
      chip: '#FFF1D6',
      gasket: '#DCE8C8',
      brass: '#C5A059',
      ribbon: '#3E7A52',
      seal: '#FFD166',
      glass: '#EAF5EC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_patisserie;
  const sealHex = resolveHex(accentColor, pal.seal);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = scaleVal;
  const coasterH = 0.026 * S;
  const rCoaster = 0.162 * S;
  const jarBotY = coasterH - 0.004 * S;
  const rBelly = 0.146 * S;
  const rNeck = 0.106 * S;
  const bodyH = 0.296 * S;
  const rInner = rBelly * 0.84;
  const rCookie = 0.042 * S;
  const rChip = 0.0068 * S;
  const lidHingeY = jarBotY + bodyH;
  const lidHingeZ = -(rNeck * 1.14 + 0.010 * S);
  const lidCenterZ = -lidHingeZ;

  const L = strictLayout({
    S, coasterH, rCoaster, jarBotY, rBelly, rNeck, bodyH,
    rInner, rCookie, rChip, lidHingeY, lidHingeZ, lidCenterZ,
    cookieFill, hasRibbonAndTag, openAmount
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLid = makeMat('mat_jar_lid', 'wood_natural', {
    color: pal.lid,
    roughness: 0.54,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCoaster = makeMat('mat_jar_coaster', 'wood_natural', {
    color: pal.coaster,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matDough = makeMat('mat_cookie_dough', 'organic_skin', {
    color: pal.dough,
    roughness: 0.78,
    metalness: 0.0,
    aoMode: 'warm',
    microKind: 'cork'
  });
  const matChip = makeMat('mat_cookie_chip', 'secondary_trim', {
    color: pal.chip,
    roughness: 0.22,
    metalness: 0.04
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.64,
    metalness: 0.0,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
    color: ribbonHex,
    roughness: 0.76,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_jar_paper', 'primary_surface', {
    color: '#F7ECD8',
    roughness: 0.84,
    metalness: 0.0
  });
  const matSealGlow = makeMat('mat_jar_seal_glow', 'emissive_core', {
    color: sealHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: sealHex,
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: sealHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: sealHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_patisserie;
    const sHex = rHex(applied.accentColor, p.seal);
    const rCol = rHex(applied.accentColor, p.ribbon);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_lid) matByName.mat_jar_lid.color.set(p.lid);
    if (matByName.mat_jar_coaster) matByName.mat_jar_coaster.color.set(p.coaster);
    if (matByName.mat_cookie_dough) matByName.mat_cookie_dough.color.set(p.dough);
    if (matByName.mat_cookie_chip) matByName.mat_cookie_chip.color.set(p.chip);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(rCol);
    if (matByName.mat_jar_seal_glow) {
      matByName.mat_jar_seal_glow.color.set(sHex);
      setDayEmissive(matByName.mat_jar_seal_glow, sHex, 0.12);
      setNightEmissive(matByName.mat_jar_seal_glow, sHex, 1.25);
    }
  });

  const evalOuterR = (y) => {
    const h = Math.max(0, Math.min(L.bodyH, y - L.jarBotY));
    const u = h / L.bodyH;
    if (u < 0.18) return L.rBelly * (0.86 + 0.14 * Math.sin((u / 0.18) * Math.PI * 0.5));
    if (u < 0.68) return L.rBelly * (1.0 + 0.015 * Math.sin(((u - 0.18) / 0.50) * Math.PI));
    if (u < 0.88) {
      const t = (u - 0.68) / 0.20;
      return L.rBelly + (L.rNeck - L.rBelly) * (t * t * (3 - 2 * t));
    }
    return L.rNeck * (1.0 + 0.12 * ((u - 0.88) / 0.12));
  };

  const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.94, 0],
    [L.rCoaster, L.coasterH * 0.38],
    [L.rCoaster * 0.97, L.coasterH],
    [L.rBelly * 0.88, L.coasterH],
    [L.rBelly * 0.84, L.coasterH * 0.65],
    [0, L.coasterH * 0.65]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('jar_wood_coaster', coasterGeo, matCoaster)));
  coasterGeo.dispose();

  const coasterTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoaster * 0.96, L.coasterH * 0.24],
    [L.rCoaster * 1.025, L.coasterH * 0.30],
    [L.rCoaster * 1.025, L.coasterH * 0.58],
    [L.rCoaster * 0.96, L.coasterH * 0.64]
  ], 20));
  animGroup.add(makeMesh('jar_coaster_brass_ring', coasterTrimGeo, matBrass));
  coasterTrimGeo.dispose();

  const doilyGeo = makeLatheProfile([
    [0, L.jarBotY + 0.011 * S],
    [L.rInner * 0.92, L.jarBotY + 0.011 * S],
    [L.rInner * 0.95, L.jarBotY + 0.017 * S],
    [0, L.jarBotY + 0.017 * S]
  ], 16);
  animGroup.add(makeMesh('jar_parchment_doily', doilyGeo, matPaper));
  doilyGeo.dispose();

  const cookieLayers = Math.max(2, Math.round(L.cookieFill * 5));
  const layerStepY = (L.bodyH * 0.64) / 5;
  const chipGeo = new THREE.SphereGeometry(L.rChip, 6, 5);
  let cookieIdx = 0;

  for (let ly = 0; ly < cookieLayers; ly++) {
    const countInLayer = ly % 2 === 0 ? 4 : 3;
    const baseY = L.jarBotY + 0.030 * S + ly * layerStepY;
    const maxRingR = Math.max(0.012 * S, L.rInner - L.rCookie - 0.010 * S);
    const ringR = countInLayer === 4 ? maxRingR * 0.88 : maxRingR * 0.72;
    for (let ci = 0; ci < countInLayer; ci++) {
      cookieIdx += 1;
      const ang = (ci / countInLayer) * Math.PI * 2 + ly * 0.78 + (rand() - 0.5) * 0.22;
      const cx = Math.cos(ang) * ringR;
      const cz = Math.sin(ang) * ringR;
      const cy = baseY + (rand() - 0.5) * 0.008 * S;
      const cookieGeo = makeSmoothBlob(L.rCookie, {
        wSeg: 10,
        hSeg: 7,
        amp: 0.07,
        freq: 3.2,
        scaleX: 1.0,
        scaleY: 0.34,
        scaleZ: 0.96,
        seed: 13 + cookieIdx * 7
      });
      const cookieMesh = makeMesh(`jar_cookie_${cookieIdx}`, cookieGeo, matDough);
      cookieMesh.position.set(cx, cy, cz);
      const tiltX = (rand() - 0.5) * 0.28;
      const tiltZ = (rand() - 0.5) * 0.28;
      cookieMesh.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
      animGroup.add(cookieMesh);
      cookieGeo.dispose();

      for (let ch = 0; ch < 3; ch++) {
        const chAng = (ch / 3) * Math.PI * 2 + cookieIdx * 0.9;
        const chRad = L.rCookie * (0.34 + 0.24 * (ch % 2));
        const chip = makeMesh(`jar_cookie_${cookieIdx}_chip_${ch + 1}`, chipGeo, matChip, false);
        chip.position.set(Math.cos(chAng) * chRad, L.rCookie * 0.30, Math.sin(chAng) * chRad);
        chip.scale.set(1.0, 0.72, 1.0);
        cookieMesh.add(chip);
      }
    }
  }
  chipGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.jarBotY],
    [L.rBelly * 0.86, L.jarBotY],
    [L.rBelly * 0.96, L.jarBotY + L.bodyH * 0.09],
    [L.rBelly, L.jarBotY + L.bodyH * 0.20],
    [L.rBelly * 1.015, L.jarBotY + L.bodyH * 0.44],
    [L.rBelly, L.jarBotY + L.bodyH * 0.68],
    [L.rNeck * 1.12, L.jarBotY + L.bodyH * 0.82],
    [L.rNeck, L.jarBotY + L.bodyH * 0.89],
    [L.rNeck * 1.12, L.jarBotY + L.bodyH * 0.96],
    [L.rNeck * 1.08, L.jarBotY + L.bodyH],
    [L.rNeck * 0.90, L.jarBotY + L.bodyH],
    [L.rNeck * 0.88, L.jarBotY + L.bodyH * 0.86]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_jar_front_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 28);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C68B3C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8C5328';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.roundRect(28, 28, w - 56, h - 56, 20);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B86A2E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 76, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3E2316';
    for (const [dx, dy] of [[-9, -6], [8, -8], [2, 7], [-10, 9], [11, 5]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + dx, 76 + dy, 4.2, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#5A341B';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('COOKIE JAR', w * 0.5, 142, w - 96);
    ctx2d.fillStyle = '#A84A2F';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH BAKED DAILY', w * 0.5, 194, w - 110);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('jar_front_bakery_label', glassMesh, matFrontLabel, [0.165 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_jar_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F7ECD8';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 16);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#6B4226';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('SMALL BATCH', w * 0.5, h * 0.38, w - 44);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EST. 1984', w * 0.5, h * 0.70, w - 52);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.0 });

  mountSurfaceDecal('jar_back_batch_stamp', glassMesh, matBackStamp, [0.095 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const neckWire = makeMesh('jar_neck_wire_ring', new THREE.TorusGeometry(L.rNeck * 1.07, 0.0055 * S, 8, 22), matBrass);
  neckWire.rotation.x = Math.PI * 0.5;
  neckWire.position.set(0, L.jarBotY + L.bodyH * 0.895, 0);
  animGroup.add(neckWire);

  const rearHingeBase = makeMesh('jar_rear_hinge_base', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.020 * S, 0.005 * S, 1, 2.8)), matBrass);
  rearHingeBase.position.set(0, L.lidHingeY - 0.012 * S, L.lidHingeZ + 0.006 * S);
  animGroup.add(rearHingeBase);

  const rearHingePin = makeMesh('jar_rear_hinge_pin', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.046 * S, 8), matBrass);
  rearHingePin.rotation.z = Math.PI * 0.5;
  rearHingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(rearHingePin);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const gasketGeo = makeLatheProfile([
    [L.rNeck * 0.80, -0.015 * S],
    [L.rNeck * 0.96, -0.015 * S],
    [L.rNeck * 1.12, 0.0],
    [L.rNeck * 1.12, 0.009 * S],
    [L.rNeck * 0.80, 0.009 * S]
  ], 20);
  const gasketMesh = makeMesh('jar_lid_gasket', gasketGeo, matGasket);
  gasketMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.004 * S],
    [L.rNeck * 1.16, 0.004 * S],
    [L.rNeck * 1.18, 0.022 * S],
    [L.rNeck * 1.06, 0.042 * S],
    [L.rNeck * 0.62, 0.056 * S],
    [0, 0.060 * S]
  ], 22));
  const lidDomeMesh = markNamedPart(makeMesh('jar_lid_dome', lidDomeGeo, matLid));
  lidDomeMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidDomeMesh);
  lidDomeGeo.dispose();

  const lidRimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 1.15, 0.010 * S],
    [L.rNeck * 1.21, 0.013 * S],
    [L.rNeck * 1.21, 0.024 * S],
    [L.rNeck * 1.15, 0.027 * S]
  ], 22));
  const lidRimBand = makeMesh('jar_lid_brass_band', lidRimBandGeo, matBrass);
  lidRimBand.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidRimBand);
  lidRimBandGeo.dispose();

  const lidHingeArm = makeMesh('jar_lid_hinge_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.8)), matBrass);
  lidHingeArm.position.set(0, 0.012 * S, 0.008 * S);
  lidOffset.add(lidHingeArm);

  const knobCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.054 * S],
    [0.036 * S, 0.054 * S],
    [0.032 * S, 0.066 * S],
    [0, 0.066 * S]
  ], 16));
  const knobCollar = makeMesh('jar_lid_knob_collar', knobCollarGeo, matBrass);
  knobCollar.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.062 * S],
    [0.018 * S, 0.064 * S],
    [0.016 * S, 0.078 * S],
    [0.034 * S, 0.092 * S],
    [0.032 * S, 0.108 * S],
    [0.018 * S, 0.118 * S],
    [0, 0.120 * S]
  ], 18));
  const knobMesh = markNamedPart(makeMesh('jar_lid_finial_knob', knobGeo, matLid));
  knobMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCapGem = makeMesh('jar_lid_knob_gem', new THREE.SphereGeometry(0.011 * S, 10, 8), matSealGlow, false);
  knobCapGem.position.set(0, 0.119 * S, L.lidCenterZ);
  knobCapGem.scale.set(1.0, 0.55, 1.0);
  lidOffset.add(knobCapGem);

  const frontLatchHook = makeMesh('jar_lid_front_hook', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.8)), matBrass);
  frontLatchHook.position.set(0, 0.012 * S, L.lidCenterZ + L.rNeck * 1.18);
  lidOffset.add(frontLatchHook);

  if (L.hasRibbonAndTag) {
    const claspZ = L.rNeck * 1.14 + 0.010 * S;
    const claspTopY = L.jarBotY + L.bodyH * 0.91;
    const claspLoopPts = [
      [-0.018 * S, claspTopY, claspZ - 0.006 * S],
      [-0.022 * S, claspTopY - 0.036 * S, claspZ + 0.008 * S],
      [0, claspTopY - 0.048 * S, claspZ + 0.012 * S],
      [0.022 * S, claspTopY - 0.036 * S, claspZ + 0.008 * S],
      [0.018 * S, claspTopY, claspZ - 0.006 * S]
    ];
    const claspWireGeo = makeTaperedTube(claspLoopPts, 0.0045 * S, 12, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('jar_bail_clasp_wire', claspWireGeo, matBrass)));
    claspWireGeo.dispose();

    const claspSeal = makeMesh('jar_clasp_wax_seal', new THREE.CylinderGeometry(0.016 * S, 0.017 * S, 0.009 * S, 12), matSealGlow, false);
    claspSeal.rotation.x = Math.PI * 0.5;
    claspSeal.position.set(0, claspTopY - 0.042 * S, claspZ + 0.014 * S);
    animGroup.add(claspSeal);

    const ribbonBandY = L.jarBotY + L.bodyH * 0.855;
    const rRibBand = evalOuterR(ribbonBandY) + 0.004 * S;
    const ribbonBandGeo = makeLatheProfile([
      [rRibBand - 0.003 * S, ribbonBandY - 0.011 * S],
      [rRibBand + 0.006 * S, ribbonBandY - 0.009 * S],
      [rRibBand + 0.006 * S, ribbonBandY + 0.009 * S],
      [rRibBand - 0.003 * S, ribbonBandY + 0.011 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('jar_neck_ribbon_band', ribbonBandGeo, matRibbon)));
    ribbonBandGeo.dispose();

    const bowAz = 0.62;
    const bowCos = Math.cos(bowAz);
    const bowSin = Math.sin(bowAz);
    const bowAnchorR = rRibBand + 0.008 * S;
    const bowPivot = makeOffsetGroup(animGroup, 'jar_ribbon_bow_grp', {
      rot: [0, bowAz, 0],
      pos: [bowSin * bowAnchorR, ribbonBandY, bowCos * bowAnchorR]
    });

    const bowKnot = makeMesh('jar_ribbon_knot', makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.007 * S, 1, 2.4), matRibbon);
    bowPivot.add(bowKnot);

    for (const sx of [-1, 1]) {
      const loopPts = [
        [0, 0, 0],
        [sx * 0.032 * S, 0.016 * S, 0.012 * S],
        [sx * 0.044 * S, 0.0, 0.018 * S],
        [sx * 0.030 * S, -0.014 * S, 0.010 * S],
        [0, 0, 0]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.0075 * S, 12, 6, { profile: 'ribbon', aspect: 1.65, closed: true });
      bowPivot.add(makeMesh(`jar_ribbon_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matRibbon));
      loopGeo.dispose();

      const tailPts = [
        [sx * 0.006 * S, -0.004 * S, 0.004 * S],
        [sx * 0.016 * S, -0.036 * S, 0.022 * S],
        [sx * 0.024 * S, -0.072 * S, 0.034 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.007 * S, 0.009 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 1.8 });
      bowPivot.add(makeMesh(`jar_ribbon_tail_${sx > 0 ? 'l' : 'r'}`, tailGeo, matRibbon));
      tailGeo.dispose();
    }

    const tagAz = -0.72;
    const tagR = L.rBelly * 1.015 + 0.014 * S;
    const tagTopPos = [Math.sin(tagAz) * (rRibBand + 0.004 * S), ribbonBandY - 0.004 * S, Math.cos(tagAz) * (rRibBand + 0.004 * S)];
    const tagCenterY = L.jarBotY + L.bodyH * 0.56;
    const tagCenterPos = [Math.sin(tagAz) * tagR, tagCenterY, Math.cos(tagAz) * tagR];

    makeStrutBetween('jar_tag_twine', tagTopPos, [tagCenterPos[0], tagCenterPos[1] + 0.026 * S, tagCenterPos[2]], 0.0028 * S, matBrass, {
      embed: 0.005 * S,
      parent: animGroup
    });

    const tagMesh = markNamedPart(makeMesh('jar_bakery_tag', makeRoundedBox(0.044 * S, 0.058 * S, 0.007 * S, 0.003 * S, 1, 2.5), matPaper));
    tagMesh.position.set(tagCenterPos[0], tagCenterPos[1], tagCenterPos[2]);
    tagMesh.rotation.set(0.06, tagAz, -0.08);
    animGroup.add(tagMesh);

    const tagEyelet = makeMesh('jar_tag_eyelet', new THREE.TorusGeometry(0.0055 * S, 0.002 * S, 6, 10), matBrass);
    tagEyelet.position.set(0, 0.020 * S, 0.003 * S);
    tagMesh.add(tagEyelet);
  }

  addSocket('pickup_center', animGroup, [0, L.jarBotY + L.bodyH * 0.50, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', lidOffset, [0, 0.120 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cookie_jar',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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