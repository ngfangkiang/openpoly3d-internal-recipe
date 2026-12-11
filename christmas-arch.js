// Asset: christmas_arch | Pack: holiday | OpenPoly3D V1.0 Recipe
// Walkable festive Christmas archway with turned columns, evergreen garlands, hanging lanterns, and 512px holiday signboard.

export const meta = {
  id: 'christmas_arch',
  name: 'Festive Christmas Arch',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'walkthrough_portal', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'arch', 'winter', 'festive', 'lantern', 'garland', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground center of the archway passage facing +Z',
    top_stack: 'Crown apex above the keystone star for seasonal VFX or toppers',
    slot_1: 'Left stone plinth ledge for small holiday candles or gift props',
    slot_2: 'Right stone plinth ledge for small holiday candles or gift props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_holly',
      options: ['classic_holly', 'frost_wonderland', 'gingerbread_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasGarlandAndGifts: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternsAndSign: {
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
      label: 'Classic Holly Arch',
      values: {
        colorway: 'classic_holly',
        accentColor: '',
        archWidth: 3.2,
        hasGarlandAndGifts: true,
        hasLanternsAndSign: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Timber Frame',
      values: {
        colorway: 'frost_wonderland',
        accentColor: '',
        archWidth: 2.6,
        hasGarlandAndGifts: false,
        hasLanternsAndSign: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Gingerbread Gate',
      values: {
        colorway: 'gingerbread_gold',
        accentColor: '',
        archWidth: 3.8,
        hasGarlandAndGifts: true,
        hasLanternsAndSign: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Christmas Eve Glow',
      values: {
        colorway: 'classic_holly',
        accentColor: '#FF9E2C',
        archWidth: 3.2,
        hasGarlandAndGifts: true,
        hasLanternsAndSign: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Frost Garland Arch',
      values: {
        colorway: 'frost_wonderland',
        accentColor: '#00E5FF',
        archWidth: 3.0,
        hasGarlandAndGifts: true,
        hasLanternsAndSign: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_street_lantern',
    'snowy_christmas_tree',
    'winter_market_stall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeSubdividedSheet,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_holly', 'frost_wonderland', 'gingerbread_gold'], 'classic_holly');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 2.6, 3.8, 3.2);
  const hasGarlandAndGifts = options.hasGarlandAndGifts !== undefined ? Boolean(options.hasGarlandAndGifts) : true;
  const hasLanternsAndSign = options.hasLanternsAndSign !== undefined ? Boolean(options.hasLanternsAndSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, hasGarlandAndGifts, hasLanternsAndSign, nightMode, scale: scaleVal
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
    classic_holly: {
      wood: '#7E4D2A',
      stone: '#7C8591',
      snow: '#EEF5FB',
      pine: '#2B6E3E',
      ribbon: '#C93445',
      ribbonAlt: '#2F6FD6',
      brass: '#D8A64A',
      iron: '#363D47',
      baubleA: '#D6384B',
      baubleB: '#E8B84B',
      glow: '#FFAE3A'
    },
    frost_wonderland: {
      wood: '#6A7B8E',
      stone: '#8B9AA8',
      snow: '#F2F8FF',
      pine: '#3D7E7A',
      ribbon: '#2E74D6',
      ribbonAlt: '#84B8F0',
      brass: '#C4D2E0',
      iron: '#3E4B5B',
      baubleA: '#3A8CE8',
      baubleB: '#D8E6F5',
      glow: '#5CE1FF'
    },
    gingerbread_gold: {
      wood: '#9A6338',
      stone: '#8E7B6A',
      snow: '#FFF7EC',
      pine: '#3A6B35',
      ribbon: '#B8333D',
      ribbonAlt: '#2E7A52',
      brass: '#E6B54C',
      iron: '#453830',
      baubleA: '#E8A838',
      baubleB: '#C9404A',
      glow: '#FFC14D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_holly;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = (archWidth * 0.5) * S;
  const plinthW = 0.66 * S;
  const plinthH1 = 0.22 * S;
  const plinthH2 = 0.28 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rCol = 0.155 * S;
  const colH = 1.72 * S;
  const capH = 0.16 * S;
  const springY = plinthTopY + colH + capH * 0.65;
  const archRise = Math.max(0.85 * S, halfSpan * 0.72);
  const archPeakY = springY + archRise;
  const rArch = 0.135 * S;
  const innerDrop = 0.24 * S;
  const signY = archPeakY - innerDrop - 0.34 * S;

  const L = strictLayout({
    S,
    halfSpan,
    plinthW,
    plinthH1,
    plinthH2,
    plinthTopY,
    rCol,
    colH,
    capH,
    springY,
    archRise,
    archPeakY,
    rArch,
    innerDrop,
    signY,
    hasGarlandAndGifts,
    hasLanternsAndSign
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_arch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matSnow = makeMat('mat_arch_snow', 'primary_surface', {
    color: pal.snow, roughness: 0.86, metalness: 0.01
  });
  const matPine = makeMat('mat_arch_pine', 'primary_surface', {
    color: pal.pine, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matRibbon = makeMat('mat_arch_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.66, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matRibbonAlt = makeMat('mat_arch_ribbon_alt', 'cloth_accent', {
    color: pal.ribbonAlt, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBaubleA = makeMat('mat_arch_bauble_a', 'secondary_trim', {
    color: pal.baubleA, roughness: 0.14, metalness: 0.32, clearcoat: 0.6
  });
  const matBaubleB = makeMat('mat_arch_bauble_b', 'secondary_trim', {
    color: pal.baubleB, roughness: 0.14, metalness: 0.38, clearcoat: 0.6
  });
  const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_holly;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arch_wood) matByName.mat_arch_wood.color.set(p.wood);
    if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
    if (matByName.mat_arch_snow) matByName.mat_arch_snow.color.set(p.snow);
    if (matByName.mat_arch_pine) matByName.mat_arch_pine.color.set(p.pine);
    if (matByName.mat_arch_ribbon) matByName.mat_arch_ribbon.color.set(p.ribbon);
    if (matByName.mat_arch_ribbon_alt) matByName.mat_arch_ribbon_alt.color.set(p.ribbonAlt);
    if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
    if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
    if (matByName.mat_arch_bauble_a) matByName.mat_arch_bauble_a.color.set(p.baubleA);
    if (matByName.mat_arch_bauble_b) matByName.mat_arch_bauble_b.color.set(p.baubleB);
    if (matByName.mat_arch_glow) {
      matByName.mat_arch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arch_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_arch_glow, gHex, 1.55);
    }
  });

  const evalArchPoint = (t, rOffset = 0) => {
    const theta = Math.PI * (1 - t);
    const rx = L.halfSpan + rOffset;
    const ry = L.archRise + rOffset;
    return [Math.cos(theta) * rx, L.springY + Math.sin(theta) * ry, 0];
  };

  // 1. Twin Stepped Stone Plinths, Snow Caps & Turned Timber Columns
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthW, 0.032 * S, 2, smooth, 0.94));
  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.82, L.plinthH2, L.plinthW * 0.82, 0.028 * S, 2, smooth, 0.92));
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rCol * 1.24, 0],
    [L.rCol * 1.24, 0.06 * S],
    [L.rCol * 1.04, 0.14 * S],
    [L.rCol * 0.98, L.colH * 0.50],
    [L.rCol * 0.90, L.colH - 0.12 * S],
    [L.rCol * 1.12, L.colH - 0.04 * S],
    [L.rCol * 1.12, L.colH],
    [0, L.colH]
  ], 14);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCol * 2.9, L.capH, L.rCol * 2.9, 0.026 * S, 2, smooth, 1.08));
  const collarGeo = new THREE.TorusGeometry(L.rCol * 1.04, 0.024 * S, 8, 16);
  const snowCapGeo = makeSmoothBlob(L.plinthW * 0.34, {
    wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.25, seed: 11
  });
  const wrapGeo = wrapRibbonOnSurface(
    (y, t) => L.rCol * (1.03 - 0.10 * t),
    L.plinthTopY + 0.14 * S,
    L.plinthTopY + L.colH - 0.14 * S,
    { turns: 2.5, samples: 28, thickness: 0.016 * S, width: 0.055 * S, embed: 0.006 * S, profile: 'strap' }
  );

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfSpan;

    const pBot = markNamedPart(makeMesh(`plinth_base_${tag}`, plinthBotGeo, matStone));
    pBot.position.set(px, L.plinthH1 * 0.5, 0);
    animGroup.add(pBot);

    const pTop = makeMesh(`plinth_tier_${tag}`, plinthTopGeo, matStone);
    pTop.position.set(px, L.plinthH1 + L.plinthH2 * 0.5 - 0.01 * S, 0);
    animGroup.add(pTop);

    const snowCap = makeMesh(`plinth_snow_${tag}`, snowCapGeo, matSnow);
    snowCap.position.set(px, L.plinthTopY - 0.012 * S, 0);
    animGroup.add(snowCap);

    const col = markNamedPart(makeMesh(`arch_pillar_${tag}`, colGeo, matWood));
    col.position.set(px, L.plinthTopY - 0.02 * S, 0);
    animGroup.add(col);

    const colCap = makeMesh(`pillar_capital_${tag}`, capGeo, matStone);
    colCap.position.set(px, L.plinthTopY + L.colH + L.capH * 0.36, 0);
    animGroup.add(colCap);

    for (const [ci, cy] of [[1, L.plinthTopY + 0.12 * S], [2, L.plinthTopY + L.colH - 0.10 * S]]) {
      const collar = makeMesh(`pillar_collar_${tag}_${ci}`, collarGeo, matBrass);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }

    if (L.hasGarlandAndGifts) {
      const wrap = makeMesh(`pillar_ribbon_wrap_${tag}`, wrapGeo, matRibbon);
      wrap.position.set(px, 0, 0);
      if (sx < 0) wrap.rotation.y = Math.PI;
      animGroup.add(wrap);
    }
  }
  plinthBotGeo.dispose();
  plinthTopGeo.dispose();
  colGeo.dispose();
  capGeo.dispose();
  collarGeo.dispose();
  snowCapGeo.dispose();
  wrapGeo.dispose();

  // 2. Main Timber Arch Beam, Inner Forged-Iron Scroll Arch & Radial Braces
  const mainArchPts = [];
  const innerArchPts = [];
  const archSteps = 18;
  for (let i = 0; i <= archSteps; i++) {
    const t = i / archSteps;
    mainArchPts.push(evalArchPoint(t, 0));
    innerArchPts.push(evalArchPoint(t, -L.innerDrop));
  }
  mainArchPts[0][1] -= 0.08 * S;
  mainArchPts[archSteps][1] -= 0.08 * S;
  innerArchPts[0][1] -= 0.10 * S;
  innerArchPts[archSteps][1] -= 0.10 * S;

  const mainArchGeo = makeTaperedTube(mainArchPts, L.rArch, 28, 10, {
    profile: 'rect', aspect: 1.15, squareness: 0.72, normalHint: [0, 0, 1]
  });
  const mainArch = markNamedPart(makeMesh('arch_main_beam', mainArchGeo, matWood));
  animGroup.add(mainArch);
  mainArchGeo.dispose();

  const innerArchGeo = makeTaperedTube(innerArchPts, 0.028 * S, 24, 8, {
    profile: 'round', normalHint: [0, 0, 1]
  });
  const innerArch = markNamedPart(makeMesh('arch_inner_iron', innerArchGeo, matIron));
  animGroup.add(innerArch);
  innerArchGeo.dispose();

  for (let i = 1; i <= 7; i++) {
    const t = i / 8;
    const pOut = evalArchPoint(t, 0);
    const pIn = evalArchPoint(t, -L.innerDrop);
    makeStrutBetween(`arch_radial_strut_${i}`, pIn, pOut, 0.017 * S, matIron, {
      embed: 0.025 * S, radialSeg: 7, parent: animGroup
    });
  }

  // 3. Keystone Shield, Finial Post & 5-Point Christmas Star Topper
  const keystonePts = [
    [-0.19 * S, 0.17 * S],
    [0.19 * S, 0.17 * S],
    [0.14 * S, -0.17 * S],
    [0, -0.22 * S],
    [-0.14 * S, -0.17 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.34 * S, 0.024 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matStone));
  keystone.position.set(0, L.archPeakY, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.08 * S, 0],
    [0.065 * S, 0.05 * S],
    [0.032 * S, 0.14 * S],
    [0.052 * S, 0.20 * S],
    [0.028 * S, 0.28 * S],
    [0, 0.28 * S]
  ], 10);
  const finial = makeMesh('arch_star_finial', finialGeo, matBrass);
  finial.position.set(0, L.archPeakY + 0.14 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const starPts = [];
  const rStarOut = 0.24 * S;
  const rStarIn = 0.098 * S;
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? rStarOut : rStarIn;
    starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.065 * S, 0.018 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const starMesh = markNamedPart(makeMesh('arch_topper_star', starGeo, matGlow, false));
  starMesh.position.set(0, L.archPeakY + 0.56 * S, 0);
  animGroup.add(starMesh);
  starGeo.dispose();

  // 4. Warm Fairy String Light Bulbs Along Both Faces of the Arch
  const rBulb = 0.028 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
  const bulbCapGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.022 * S, 6);
  const bulbCount = 9;
  for (let i = 1; i <= bulbCount; i++) {
    const t = i / (bulbCount + 1);
    const pt = evalArchPoint(t, -L.innerDrop * 0.48);
    for (const sz of [-1, 1]) {
      const zOff = sz * (L.rArch * 0.82);
      const bulb = makeMesh(`arch_fairy_bulb_${i}_${sz > 0 ? 'f' : 'b'}`, bulbGeo, matGlow, false);
      bulb.position.set(pt[0], pt[1], zOff);
      animGroup.add(bulb);

      const cap = makeMesh(`arch_bulb_cap_${i}_${sz > 0 ? 'f' : 'b'}`, bulbCapGeo, matBrass, false);
      cap.position.set(pt[0], pt[1] + rBulb * 0.85, zOff);
      animGroup.add(cap);
    }
  }
  bulbGeo.dispose();
  bulbCapGeo.dispose();

  // 5. Lush Evergreen Garlands, Glossy Baubles, Ribbon Bows & Asymmetric Base Gift Cluster
  if (L.hasGarlandAndGifts) {
    const boughCount = 11;
    for (let i = 0; i < boughCount; i++) {
      const t = 0.05 + (i / (boughCount - 1)) * 0.90;
      const pt = evalArchPoint(t, 0.05 * S);
      const rBough = (0.165 + (i % 2 === 0 ? 0.028 : -0.012)) * S;
      const boughGeo = makeSmoothBlob(rBough, {
        wSeg: 10, hSeg: 7, amp: 0.13, freq: 3.4, scaleX: 1.25, scaleY: 0.92, scaleZ: 1.22, seed: 30 + i * 7
      });
      const bough = makeMesh(`arch_garland_bough_${i + 1}`, boughGeo, matPine);
      bough.position.set(pt[0], pt[1], (rand() - 0.5) * 0.025 * S);
      bough.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.14);
      animGroup.add(bough);
      boughGeo.dispose();
    }

    // Glossy Baubles Nestled on Front & Back Faces of Garlands
    const rBauble = 0.058 * S;
    const baubleGeo = new THREE.SphereGeometry(rBauble, 10, 8);
    const baubleCapGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.026 * S, 6);
    for (let i = 1; i <= 5; i++) {
      const t = 0.12 + (i - 1) * 0.19;
      const pt = evalArchPoint(t, 0.03 * S);
      const bMat = i % 2 === 0 ? matBaubleB : matBaubleA;
      for (const sz of [-1, 1]) {
        const bx = pt[0];
        const by = pt[1] - 0.02 * S;
        const bz = sz * (L.rArch + 0.095 * S);
        const bauble = makeMesh(`arch_bauble_${i}_${sz > 0 ? 'f' : 'b'}`, baubleGeo, bMat);
        bauble.position.set(bx, by, bz);
        animGroup.add(bauble);

        const cap = makeMesh(`arch_bauble_cap_${i}_${sz > 0 ? 'f' : 'b'}`, baubleCapGeo, matBrass);
        cap.position.set(bx, by + rBauble * 0.92, bz);
        animGroup.add(cap);
      }
    }
    baubleGeo.dispose();
    baubleCapGeo.dispose();

    // Twin Sculpted Ribbon Bows at Arch Shoulders (Front & Back)
    const bowLoopGeo = new THREE.TorusGeometry(0.085 * S, 0.028 * S, 8, 14);
    const bowKnotGeo = makeRoundedBox(0.08 * S, 0.075 * S, 0.065 * S, 0.022 * S, 1, 2.5);
    const bowTailGeo = makeSubdividedSheet(0.075 * S, 0.30 * S, 0.014 * S, {
      segX: 4, segY: 6, topWidthRatio: 0.72, bottomWidthRatio: 1.15, curveZ: 0.03 * S, centered: false
    });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bowX = sx * (L.halfSpan * 0.96);
      const bowY = L.springY + 0.06 * S;
      const bowZ = L.rArch + 0.08 * S;

      const knot = markNamedPart(makeMesh(`arch_bow_knot_${tag}`, bowKnotGeo, matRibbon));
      knot.position.set(bowX, bowY, bowZ);
      animGroup.add(knot);

      for (const lx of [-1, 1]) {
        const loop = makeMesh(`arch_bow_loop_${tag}_${lx > 0 ? 'l' : 'r'}`, bowLoopGeo, matRibbon);
        loop.position.set(bowX + lx * 0.085 * S, bowY + 0.02 * S, bowZ);
        loop.rotation.z = lx * 0.35;
        loop.scale.set(1.15, 0.78, 0.75);
        animGroup.add(loop);

        const tail = makeMesh(`arch_bow_tail_${tag}_${lx > 0 ? 'l' : 'r'}`, bowTailGeo, matRibbon);
        tail.position.set(bowX + lx * 0.045 * S, bowY - 0.02 * S, bowZ);
        tail.rotation.z = lx * 0.24;
        animGroup.add(tail);
      }
    }
    bowLoopGeo.dispose();
    bowKnotGeo.dispose();
    bowTailGeo.dispose();

    // Hero Asymmetry: Left Outer Stacked Gift Boxes & Right Outer Giant Candy Cane + Gift Box
    const giftBigW = 0.38 * S;
    const giftBigH = 0.32 * S;
    const giftBigX = L.halfSpan + L.plinthW * 0.5 + giftBigW * 0.5 + 0.035 * S;
    const giftBigZ = 0.08 * S;
    const giftBigGeo = bakeConvexEdgeHighlight(makeRoundedBox(giftBigW, giftBigH, giftBigW, 0.022 * S, 1, 2.6));
    const giftBig = markNamedPart(makeMesh('holiday_gift_box_big', giftBigGeo, matRibbon));
    giftBig.position.set(giftBigX, giftBigH * 0.5, giftBigZ);
    giftBig.rotation.y = 0.18;
    animGroup.add(giftBig);

    const strapBigXGeo = makeRoundedBox(giftBigW + 0.018 * S, giftBigH + 0.016 * S, 0.055 * S, 0.008 * S, 1, 2.4);
    const strapBigZGeo = makeRoundedBox(0.055 * S, giftBigH + 0.016 * S, giftBigW + 0.018 * S, 0.008 * S, 1, 2.4);
    const strapBigX = makeMesh('holiday_gift_strap_big_x', strapBigXGeo, matBrass);
    strapBigX.position.copy(giftBig.position);
    strapBigX.rotation.copy(giftBig.rotation);
    animGroup.add(strapBigX);
    const strapBigZ = makeMesh('holiday_gift_strap_big_z', strapBigZGeo, matBrass);
    strapBigZ.position.copy(giftBig.position);
    strapBigZ.rotation.copy(giftBig.rotation);
    animGroup.add(strapBigZ);

    const giftTopW = 0.24 * S;
    const giftTopH = 0.20 * S;
    const giftTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(giftTopW, giftTopH, giftTopW, 0.018 * S, 1, 2.6));
    const giftTop = makeMesh('holiday_gift_box_top', giftTopGeo, matRibbonAlt);
    giftTop.position.set(giftBigX - 0.02 * S, giftBigH + giftTopH * 0.5 - 0.008 * S, giftBigZ - 0.01 * S);
    giftTop.rotation.y = -0.28;
    animGroup.add(giftTop);

    // Right Outer Giant Candy Cane + Small Gift
    const caneX = -(L.halfSpan + L.plinthW * 0.5 + 0.22 * S);
    const caneZ = 0.12 * S;
    const caneMoundGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 9, hSeg: 6, amp: 0.08, freq: 2.8, scaleX: 1.2, scaleY: 0.42, scaleZ: 1.2, seed: 55
    });
    const caneMound = makeMesh('holiday_cane_snow_mound', caneMoundGeo, matSnow);
    caneMound.position.set(caneX, 0.045 * S, caneZ);
    animGroup.add(caneMound);

    const rCane = 0.042 * S;
    const canePts = [
      [caneX, 0.02 * S, caneZ],
      [caneX, 0.55 * S, caneZ],
      [caneX, 0.92 * S, caneZ],
      [caneX - 0.05 * S, 1.08 * S, caneZ],
      [caneX - 0.16 * S, 1.12 * S, caneZ],
      [caneX - 0.25 * S, 1.04 * S, caneZ],
      [caneX - 0.26 * S, 0.90 * S, caneZ]
    ];
    const caneGeo = makeTaperedTube(canePts, rCane, 20, 8, { profile: 'round', capEnds: true });
    const caneMesh = markNamedPart(makeMesh('holiday_candy_cane', caneGeo, matSnow));
    animGroup.add(caneMesh);

    const caneStripeGeo = wrapRibbonOnSurface(
      rCane * 1.02,
      0.08 * S,
      0.88 * S,
      { turns: 3.5, samples: 28, thickness: 0.008 * S, width: 0.036 * S, embed: 0.003 * S, profile: 'strap' }
    );
    const caneStripe = makeMesh('holiday_candy_cane_stripe', caneStripeGeo, matRibbon);
    caneStripe.position.set(caneX, 0, caneZ);
    animGroup.add(caneStripe);

    giftBigGeo.dispose();
    strapBigXGeo.dispose();
    strapBigZGeo.dispose();
    giftTopGeo.dispose();
    caneMoundGeo.dispose();
    caneGeo.dispose();
    caneStripeGeo.dispose();
  }

  // 6. Twin Hanging Brass Lanterns & Central Holiday Crest Signboard
  if (L.hasLanternsAndSign) {
    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.13 * S, 0],
      [0.11 * S, 0.04 * S],
      [0.05 * S, 0.11 * S],
      [0.022 * S, 0.15 * S],
      [0, 0.15 * S]
    ], 8);
    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [0.05 * S, 0],
      [0.10 * S, 0.05 * S],
      [0.11 * S, 0.08 * S],
      [0, 0.08 * S]
    ], 8);
    const lanternGlassGeo = makeRoundedBox(0.145 * S, 0.22 * S, 0.145 * S, 0.02 * S, 1, 2.4);
    const lanternCoreGeo = new THREE.SphereGeometry(0.048 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const colInnerX = sx * (L.halfSpan - L.rCol * 0.85);
      const hookX = sx * (L.halfSpan - L.rCol - 0.24 * S);
      const bracketY = L.plinthTopY + L.colH * 0.78;

      const brkPts = [
        [colInnerX + sx * 0.04 * S, bracketY - 0.12 * S, 0],
        [colInnerX - sx * 0.06 * S, bracketY, 0],
        [hookX, bracketY + 0.03 * S, 0]
      ];
      const brkGeo = makeTaperedTube(brkPts, 0.018 * S, 10, 6, { profile: 'round' });
      const brkMesh = makeMesh(`lantern_bracket_${tag}`, brkGeo, matIron);
      animGroup.add(brkMesh);
      brkGeo.dispose();

      makeStrutBetween(
        `lantern_chain_${tag}`,
        [hookX, bracketY + 0.02 * S, 0],
        [hookX, bracketY - 0.12 * S, 0],
        0.010 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );

      const lanTopY = bracketY - 0.25 * S;
      const lanCap = markNamedPart(makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass));
      lanCap.position.set(hookX, lanTopY, 0);
      animGroup.add(lanCap);

      const lanGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lanGlass.position.set(hookX, lanTopY - 0.11 * S, 0);
      animGroup.add(lanGlass);

      const lanCore = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
      lanCore.position.set(hookX, lanTopY - 0.11 * S, 0);
      animGroup.add(lanCore);

      const lanBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matBrass);
      lanBase.position.set(hookX, lanTopY - 0.28 * S, 0);
      animGroup.add(lanBase);

      for (const cx of [-0.072 * S, 0.072 * S]) {
        for (const cz of [-0.072 * S, 0.072 * S]) {
          makeStrutBetween(
            `lantern_bar_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
            [hookX + cx, lanTopY + 0.01 * S, cz],
            [hookX + cx, lanTopY - 0.22 * S, cz],
            0.008 * S,
            matIron,
            { embed: 0.012 * S, radialSeg: 5, parent: animGroup }
          );
        }
      }
    }
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();

    // Central Hanging Festive Signboard + Twin Iron Chains + Front & Back 512px Decals
    const signW = Math.min(1.24 * S, L.halfSpan * 0.88);
    const signH = 0.36 * S;
    const signD = 0.075 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.018 * S, 1, 2.6));
    const signMesh = markNamedPart(makeMesh('arch_holiday_signboard', signGeo, matWood));
    signMesh.position.set(0, L.signY, 0);
    animGroup.add(signMesh);
    signGeo.dispose();

    const chainHalfX = signW * 0.36;
    for (const sx of [-1, 1]) {
      const cx = sx * chainHalfX;
      const normX = cx / (L.halfSpan - L.innerDrop);
      const archYAtChain = L.springY + Math.sqrt(Math.max(0.05, 1 - normX * normX)) * (L.archRise - L.innerDrop);
      makeStrutBetween(
        `sign_chain_${sx > 0 ? 'l' : 'r'}`,
        [cx, archYAtChain + 0.01 * S, 0],
        [cx, L.signY + signH * 0.5 - 0.01 * S, 0],
        0.012 * S,
        matIron,
        { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_holiday_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4B2318';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#C93445';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);

      // Decorative corner stars
      ctx2d.fillStyle = '#FFE08A';
      for (const [sx, sy] of [[54, h * 0.5], [w - 54, h * 0.5]]) {
        ctx2d.beginPath();
        ctx2d.arc(sx, sy, 12, 0, Math.PI * 2);
        ctx2d.fill();
      }

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MERRY XMAS', w * 0.5, h * 0.52, w - 150);
    }, {
      width: 512,
      height: 160,
      roughness: 0.36,
      metalness: 0.14,
      transparent: false,
      dayEmissive: '#FFE0A3',
      dayEmissiveIntensity: 0.08,
      nightEmissive: '#FFD080',
      nightEmissiveIntensity: 0.55
    });

    mountSurfaceDecal('sign_plaque_front', signMesh, matSignDecal, [signW * 0.88, signH * 0.80], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
    mountSurfaceDecal('sign_plaque_back', signMesh, matSignDecal, [signW * 0.88, signH * 0.80], {
      face: '-z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Open-Passage Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archPeakY + 0.80 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfSpan, L.plinthTopY + 0.02 * S, L.plinthW * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.halfSpan, L.plinthTopY + 0.02 * S, L.plinthW * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // 3-box walkthrough collision envelope (left pillar, right pillar, upper arch header)
  const colTotalH = L.plinthTopY + L.colH + L.capH;
  addCollider({
    name: 'col_pillar_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, colTotalH * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, colTotalH * 0.5, L.plinthW * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pillar_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, colTotalH * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, colTotalH * 0.5, L.plinthW * 0.52],
    layer: 'prop'
  });
  const headerH = L.archRise + 0.45 * S;
  addCollider({
    name: 'col_arch_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.springY + headerH * 0.5, 0],
    halfExtents: [L.halfSpan + L.rArch, headerH * 0.5, 0.34 * S],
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