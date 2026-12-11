// Asset: bakery_cookie_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase + hinged lid_pivot
// Vinyl-Chibi Apothecary Glass Cookie Jar with Stacked Cookies, Brass Clasp & Bakery Tag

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
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'openable_lid', 'customizable_colorway'],
  sceneTags: ['bakery', 'cookie', 'jar', 'food', 'pastry', 'cafe', 'kitchen', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for carrying or shelving the cookie jar',
    top_stack: 'Top finial anchor on the jar lid for small cafe tags or micro-props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_bakery',
      options: ['classic_bakery', 'matcha_patisserie', 'berry_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.03
    },
    cookieFill: {
      type: 'number',
      group: 'structure',
      default: 0.78,
      min: 0.35,
      max: 1.0,
      step: 0.15
    },
    hasRibbonAndTag: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Bakery Cookie Jar',
      values: { colorway: 'classic_bakery', accentColor: '', jarHeight: 0.36, cookieFill: 0.78, hasRibbonAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Countertop Jar',
      values: { colorway: 'matcha_patisserie', accentColor: '', jarHeight: 0.28, cookieFill: 0.35, hasRibbonAndTag: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Patisserie Jar',
      values: { colorway: 'berry_bistro', accentColor: '', jarHeight: 0.46, cookieFill: 1.0, hasRibbonAndTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Bakery Display',
      values: { colorway: 'classic_bakery', accentColor: '#FF9E2C', jarHeight: 0.38, cookieFill: 0.85, hasRibbonAndTag: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Jar',
      values: { colorway: 'matcha_patisserie', accentColor: '#FF3B6B', jarHeight: 0.44, cookieFill: 0.65, hasRibbonAndTag: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bakery_croissant_basket',
    'cafe_espresso_cup',
    'patisserie_cake_stand',
    'artisan_bread_loaf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_bakery', 'matcha_patisserie', 'berry_bistro'], 'classic_bakery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.28, 0.46, 0.36);
  const cookieFill = clamp(options.cookieFill, 0.35, 1.0, 0.78);
  const hasRibbonAndTag = options.hasRibbonAndTag !== undefined ? Boolean(options.hasRibbonAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, cookieFill, hasRibbonAndTag, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_bakery:    { wood: '#9C6B3F', dough: '#D49B54', chip: '#472816', ribbon: '#C93B4B', brass: '#D4A24C', seal: '#FF9E2C', tag: '#F5E8CE', glass: '#E6F5FF' },
    matcha_patisserie: { wood: '#7E5734', dough: '#7DA85B', chip: '#FFF4DE', ribbon: '#3B8C5A', brass: '#C9A85B', seal: '#F2C94C', tag: '#F2ECDC', glass: '#E6F7F0' },
    berry_bistro:      { wood: '#6E4726', dough: '#D98E7C', chip: '#542330', ribbon: '#2F6FD6', brass: '#DFB15B', seal: '#FF3B6B', tag: '#FAF0E6', glass: '#F0EEFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_bakery;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const sealHex = resolveHex(accentColor, pal.seal);

  const baseFootH = 0.022 * S;
  const bodyH = jarHeight * S;
  const neckH = 0.052 * S;
  const rBase = 0.112 * S;
  const rBelly = 0.142 * S;
  const rShoulder = 0.126 * S;
  const rNeck = 0.098 * S;
  const rLip = 0.110 * S;
  const rInner = rBelly * 0.80;
  const rCookie = 0.041 * S;
  const cookieH = 0.017 * S;
  const lidBaseY = baseFootH + bodyH + neckH;
  const lidH = 0.046 * S;
  const knobH = 0.044 * S;

  const L = strictLayout({
    S, baseFootH, bodyH, neckH, rBase, rBelly, rShoulder, rNeck, rLip,
    rInner, rCookie, cookieH, lidBaseY, lidH, knobH
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matCork = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: '#B5895A', roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDough = makeMat('mat_cookie_dough', 'organic_skin', {
    color: pal.dough, roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matChip = makeMat('mat_cookie_chip', 'secondary_trim', {
    color: pal.chip, roughness: 0.18, metalness: 0.04
  });
  const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
    color: ribbonHex, roughness: 0.68, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTag = makeMat('mat_jar_tag', 'secondary_trim', {
    color: pal.tag, roughness: 0.86, metalness: 0.0
  });
  const matSealGlow = makeMat('mat_jar_seal_glow', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.08,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.14,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_bakery;
    const ribHex = rHex(applied.accentColor, p.ribbon);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_cookie_dough) matByName.mat_cookie_dough.color.set(p.dough);
    if (matByName.mat_cookie_chip) matByName.mat_cookie_chip.color.set(p.chip);
    if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(ribHex);
    if (matByName.mat_jar_tag) matByName.mat_jar_tag.color.set(p.tag);
    if (matByName.mat_jar_seal_glow) {
      matByName.mat_jar_seal_glow.color.set(sHex);
      setDayEmissive(matByName.mat_jar_seal_glow, sHex, 0.14);
      setNightEmissive(matByName.mat_jar_seal_glow, sHex, 1.35);
    }
  });

  const evalOuterR = (y) => {
    const yb = Math.max(0, y - L.baseFootH);
    if (yb >= L.bodyH) {
      const un = Math.min(1, (yb - L.bodyH) / L.neckH);
      return un > 0.72 ? L.rLip : L.rNeck;
    }
    const u = Math.max(0, Math.min(1, yb / L.bodyH));
    if (u < 0.15) return L.rBase + (L.rBelly - L.rBase) * (u / 0.15);
    if (u < 0.72) return L.rBelly;
    const us = (u - 0.72) / 0.28;
    return L.rBelly + (L.rNeck - L.rBelly) * (us * us * (3 - 2 * us));
  };

  // 1. Grounded Wooden Coaster Plinth
  const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 1.06, 0],
    [L.rBase * 1.12, L.baseFootH * 0.45],
    [L.rBase * 1.08, L.baseFootH * 1.05],
    [L.rBase * 0.94, L.baseFootH * 1.05],
    [L.rBase * 0.90, L.baseFootH * 0.65],
    [0, L.baseFootH * 0.65]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('jar_base_coaster', coasterGeo, matWood)));
  coasterGeo.dispose();

  // 2. Sculpted Apothecary Glass Body (outer FrontSide, depthWrite: false)
  const glassGeo = makeLatheProfile([
    [0, L.baseFootH * 0.68],
    [L.rBase * 0.92, L.baseFootH * 0.68],
    [L.rBase * 1.02, L.baseFootH + L.bodyH * 0.05],
    [L.rBelly * 0.96, L.baseFootH + L.bodyH * 0.14],
    [L.rBelly, L.baseFootH + L.bodyH * 0.44],
    [L.rBelly * 0.99, L.baseFootH + L.bodyH * 0.72],
    [L.rShoulder, L.baseFootH + L.bodyH * 0.86],
    [L.rNeck, L.baseFootH + L.bodyH],
    [L.rNeck, L.baseFootH + L.bodyH + L.neckH * 0.72],
    [L.rLip, L.baseFootH + L.bodyH + L.neckH * 0.86],
    [L.rLip, L.lidBaseY],
    [L.rNeck * 0.86, L.lidBaseY],
    [L.rNeck * 0.86, L.baseFootH + L.bodyH]
  ], 22);
  const glassMesh = markNamedPart(makeMesh('jar_glass_body', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 3. Opaque Inner Crumb Bed & Stacked Bakery Cookies + Chocolate Chips
  const crumbGeo = makeSmoothBlob(L.rInner * 0.92, {
    wSeg: 12, hSeg: 7, amp: 0.05, freq: 3.2, scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
  });
  const crumbMesh = makeMesh('jar_crumb_bed', crumbGeo, matDough);
  crumbMesh.position.set(0, L.baseFootH + 0.018 * S, 0);
  animGroup.add(crumbMesh);
  crumbGeo.dispose();

  const cookieGeo = makeSmoothBlob(L.rCookie, {
    wSeg: 10, hSeg: 6, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: L.cookieH / L.rCookie, scaleZ: 1.0, seed: 19
  });
  const chipGeo = new THREE.SphereGeometry(0.0072 * S, 6, 5);

  const usableH = Math.max(0.08 * S, L.bodyH * 0.78 * cookieFill);
  const layerCount = Math.max(2, Math.min(6, Math.round(2 + cookieFill * 3.8)));
  const layerStepY = usableH / layerCount;
  let cookieIdx = 0;

  for (let ly = 0; ly < layerCount; ly++) {
    const yLayer = L.baseFootH + 0.032 * S + ly * layerStepY;
    const rWallAtY = evalOuterR(yLayer) * 0.80;
    const perRing = ly === layerCount - 1 ? 2 : 3;
    const ringR = Math.max(0.018 * S, Math.min(rWallAtY - L.rCookie - 0.006 * S, L.rCookie * 1.08));
    const baseAng = ly * 1.15;

    for (let k = 0; k < perRing; k++) {
      cookieIdx += 1;
      const ang = baseAng + (k / perRing) * Math.PI * 2 + (rand() - 0.5) * 0.25;
      const cx = Math.cos(ang) * ringR;
      const cz = Math.sin(ang) * ringR;
      const cy = yLayer + (rand() - 0.5) * 0.006 * S;
      const tiltX = (rand() - 0.5) * 0.24;
      const tiltZ = (rand() - 0.5) * 0.24;

      const cMesh = makeMesh(`jar_cookie_${cookieIdx}`, cookieGeo, matDough);
      cMesh.position.set(cx, cy, cz);
      cMesh.rotation.set(tiltX, ang, tiltZ);
      animGroup.add(cMesh);

      for (let ch = 0; ch < 3; ch++) {
        const ca = ang + (ch - 1) * 1.35;
        const cr = L.rCookie * (0.48 + (ch % 2) * 0.22);
        const chip = makeMesh(`jar_cookie_chip_${cookieIdx}_${ch + 1}`, chipGeo, matChip);
        chip.position.set(
          cx + Math.cos(ca) * cr,
          cy + L.cookieH * 0.58,
          cz + Math.sin(ca) * cr
        );
        animGroup.add(chip);
      }
    }
  }
  cookieGeo.dispose();
  chipGeo.dispose();

  // 4. Brass Neck Collar, Rear Hinge Knuckles & Front Bail-Wire Clasp
  const neckBandY = L.baseFootH + L.bodyH + L.neckH * 0.44;
  const neckBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 1.01, neckBandY - 0.009 * S],
    [L.rNeck * 1.07, neckBandY - 0.008 * S],
    [L.rNeck * 1.07, neckBandY + 0.008 * S],
    [L.rNeck * 1.01, neckBandY + 0.009 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('jar_neck_brass_band', neckBandGeo, matBrass)));
  neckBandGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const rearHingeBase = makeMesh('jar_rear_hinge_base', hingeKnuckleGeo, matBrass);
  rearHingeBase.position.set(0, L.lidBaseY - 0.008 * S, -(L.rLip + 0.006 * S));
  animGroup.add(rearHingeBase);
  hingeKnuckleGeo.dispose();

  const claspBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const claspBracket = markNamedPart(makeMesh('jar_front_clasp_bracket', claspBracketGeo, matBrass));
  claspBracket.position.set(0, neckBandY - 0.004 * S, L.rNeck * 1.08);
  animGroup.add(claspBracket);
  claspBracketGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const claspLever = makeMesh('jar_clasp_lever', leverGeo, matBrass);
  claspLever.position.set(0, neckBandY - 0.028 * S, L.rNeck * 1.15);
  claspLever.rotation.x = 0.14;
  animGroup.add(claspLever);
  leverGeo.dispose();

  for (const sgn of [-1, 1]) {
    const wirePts = [
      [sgn * 0.015 * S, neckBandY, L.rNeck * 1.09],
      [sgn * 0.028 * S, L.lidBaseY + 0.008 * S, L.rLip + 0.014 * S],
      [sgn * 0.016 * S, L.lidBaseY + L.lidH * 0.42, L.rLip * 0.92]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0038 * S, 8, 6);
    animGroup.add(makeMesh(`jar_bail_wire_${sgn > 0 ? 'l' : 'r'}`, wireGeo, matBrass));
    wireGeo.dispose();
  }

  // 5. Hinged Turned Wooden Lid (Zeroed Rest Pose lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidBaseY, -L.rLip], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  const gasketGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rNeck * 0.80, -0.022 * S],
    [L.rNeck * 0.84, -0.004 * S],
    [L.rLip * 0.98, 0.002 * S],
    [0, 0.002 * S]
  ], 18);
  const gasketMesh = makeMesh('jar_lid_gasket', gasketGeo, matCork);
  gasketMesh.position.set(0, 0, L.rLip);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLip * 1.04, 0],
    [L.rLip * 1.06, L.lidH * 0.35],
    [L.rLip * 0.95, L.lidH * 0.72],
    [L.rLip * 0.62, L.lidH * 0.96],
    [0, L.lidH]
  ], 20));
  const lidMesh = markNamedPart(makeMesh('jar_lid_dome', lidDomeGeo, matWood));
  lidMesh.position.set(0, 0, L.rLip);
  lidOffset.add(lidMesh);
  lidDomeGeo.dispose();

  const lidBrassRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLip * 0.99, L.lidH * 0.22],
    [L.rLip * 1.08, L.lidH * 0.24],
    [L.rLip * 1.08, L.lidH * 0.44],
    [L.rLip * 0.99, L.lidH * 0.46]
  ], 20));
  const lidBrassRing = makeMesh('jar_lid_brass_ring', lidBrassRingGeo, matBrass);
  lidBrassRing.position.set(0, 0, L.rLip);
  lidOffset.add(lidBrassRing);
  lidBrassRingGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH - 0.004 * S],
    [0.018 * S, L.lidH - 0.004 * S],
    [0.014 * S, L.lidH + L.knobH * 0.30],
    [0.028 * S, L.lidH + L.knobH * 0.65],
    [0.024 * S, L.lidH + L.knobH * 0.92],
    [0, L.lidH + L.knobH]
  ], 14));
  const knobMesh = markNamedPart(makeMesh('jar_lid_knob', knobGeo, matWood));
  knobMesh.position.set(0, 0, L.rLip);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH + L.knobH - 0.003 * S],
    [0.014 * S, L.lidH + L.knobH - 0.003 * S],
    [0.010 * S, L.lidH + L.knobH + 0.007 * S],
    [0, L.lidH + L.knobH + 0.008 * S]
  ], 12));
  const knobCap = makeMesh('jar_lid_knob_cap', knobCapGeo, matBrass);
  knobCap.position.set(0, 0, L.rLip);
  lidOffset.add(knobCap);
  knobCapGeo.dispose();

  const fairyGem = makeMesh('jar_lid_clasp_gem', new THREE.SphereGeometry(0.010 * S, 10, 8), matSealGlow, false);
  fairyGem.position.set(0, L.lidH * 0.34, L.rLip * 2.08);
  lidOffset.add(fairyGem);

  // 6. Front Vintage Bakery Label & Top-Down Lid Stamp Decals
  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('COOKIES', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 160, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('jar_front_label', glassMesh, matLabelDecal, [0.145 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matLidStamp = makeCanvasDecal('mat_jar_lid_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.66, metalness: 0.05 });
  mountSurfaceDecal('jar_lid_top_stamp', lidMesh, matLidStamp, [L.rLip * 1.10, L.rLip * 1.10], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 7. Optional Structure Toggle: Neck Ribbon Bow & Hanging Kraft Bakery Tag
  if (hasRibbonAndTag) {
    const ribbonY = L.baseFootH + L.bodyH + L.neckH * 0.20;
    const ribbonBandGeo = makeLatheProfile([
      [L.rNeck * 1.03, ribbonY - 0.011 * S],
      [L.rNeck * 1.12, ribbonY - 0.010 * S],
      [L.rNeck * 1.12, ribbonY + 0.010 * S],
      [L.rNeck * 1.03, ribbonY + 0.011 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('jar_neck_ribbon', ribbonBandGeo, matRibbon)));
    ribbonBandGeo.dispose();

    const bowAng = 0.58;
    const bx = Math.sin(bowAng) * (L.rNeck * 1.14);
    const bz = Math.cos(bowAng) * (L.rNeck * 1.14);
    const knotMesh = makeMesh('jar_ribbon_knot', makeRoundedBox(0.022 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.3), matRibbon);
    knotMesh.position.set(bx, ribbonY, bz);
    knotMesh.rotation.y = bowAng;
    animGroup.add(knotMesh);

    const bowGroup = makeOffsetGroup(animGroup, 'jar_bow_offset', { rot: [0, bowAng, 0], pos: [bx, ribbonY, bz] });
    for (const sgn of [-1, 1]) {
      const loopPts = [
        [0, 0, 0.002 * S],
        [sgn * 0.028 * S, 0.020 * S, 0.012 * S],
        [sgn * 0.044 * S, 0.004 * S, 0.016 * S],
        [sgn * 0.026 * S, -0.014 * S, 0.010 * S],
        [0, 0, 0.002 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.0065 * S, 10, 6, { profile: 'ribbon', aspect: 1.5 });
      bowGroup.add(makeMesh(`jar_ribbon_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon));
      loopGeo.dispose();

      const tailPts = [
        [sgn * 0.006 * S, -0.004 * S, 0.006 * S],
        [sgn * 0.018 * S, -0.032 * S, 0.022 * S],
        [sgn * 0.024 * S, -0.062 * S, 0.038 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.007 * S, 0.008 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 1.4 });
      bowGroup.add(makeMesh(`jar_ribbon_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRibbon));
      tailGeo.dispose();
    }

    // Hanging Bakery Tag staggered at -36° azimuth, strictly outside max belly radius
    const tagAng = -0.64;
    const tagTopY = ribbonY;
    const tagCenterY = L.baseFootH + L.bodyH * 0.68;
    const rTagClear = Math.max(L.rBelly, L.rShoulder) + 0.012 * S;
    const txTop = Math.sin(tagAng) * (L.rNeck * 1.12);
    const tzTop = Math.cos(tagAng) * (L.rNeck * 1.12);
    const txMid = Math.sin(tagAng) * rTagClear;
    const tzMid = Math.cos(tagAng) * rTagClear;

    makeStrutBetween('jar_tag_twine', [txTop, tagTopY, tzTop], [txMid, tagCenterY + 0.026 * S, tzMid], 0.0026 * S, matCork, {
      embed: 0.004 * S, radialSeg: 6, parent: animGroup
    });

    const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', makeRoundedBox(0.048 * S, 0.062 * S, 0.007 * S, 0.003 * S, 1, 2.5), matTag));
    tagMesh.position.set(txMid, tagCenterY, tzMid);
    tagMesh.rotation.set(-0.08, tagAng, 0.06);
    animGroup.add(tagMesh);

    const waxSeal = makeMesh('jar_tag_wax_seal', new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.005 * S, 10), matSealGlow, false);
    waxSeal.rotation.x = Math.PI * 0.5;
    waxSeal.position.set(0, -0.010 * S, 0.005 * S);
    tagMesh.add(waxSeal);
  }

  addSocket('pickup_center', animGroup, [0, L.baseFootH + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.knobH, L.rLip], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cookie_jar_main',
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