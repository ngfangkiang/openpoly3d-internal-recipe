// Asset: pine_bough_ring | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'pine_bough_ring',
  name: 'Pine Bough Ring',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'festive_decor', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['holiday', 'wreath', 'pine', 'winter', 'festive', 'wall_decor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center opening of the pine bough ring for hanging ornaments, plaques, or bells',
    top_stack: 'Top brass hanger ring for attaching a wall hook, ribbon, or festive status icon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yuletide',
      options: ['classic_yuletide', 'frosted_alpine', 'gilded_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    boughClusters: {
      type: 'integer',
      group: 'structure',
      default: 10,
      min: 8,
      max: 14,
      step: 2
    },
    hasRibbonBow: {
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
      label: 'Classic Yuletide Wreath',
      values: { colorway: 'classic_yuletide', accentColor: '', ringDiameter: 0.72, boughClusters: 10, hasRibbonBow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rustic Ring',
      values: { colorway: 'frosted_alpine', accentColor: '', ringDiameter: 0.55, boughClusters: 8, hasRibbonBow: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Manor Wreath',
      values: { colorway: 'gilded_hearth', accentColor: '', ringDiameter: 0.95, boughClusters: 14, hasRibbonBow: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Hearth Glow',
      values: { colorway: 'classic_yuletide', accentColor: '#FF9E2C', ringDiameter: 0.75, boughClusters: 12, hasRibbonBow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frosted Minimalist Ring',
      values: { colorway: 'frosted_alpine', accentColor: '#7BE8FF', ringDiameter: 0.85, boughClusters: 10, hasRibbonBow: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_gift_box_stack',
    'festive_mantel_stocking',
    'brass_holiday_lantern',
    'carved_wooden_nutcracker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yuletide', 'frosted_alpine', 'gilded_hearth'], 'classic_yuletide');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringDiameter = clamp(options.ringDiameter, 0.55, 0.95, 0.72);
  const boughClusters = clampInt(options.boughClusters, 8, 14, 10);
  const hasRibbonBow = options.hasRibbonBow !== undefined ? Boolean(options.hasRibbonBow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringDiameter, boughClusters, hasRibbonBow, nightMode, scale: scaleVal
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
    classic_yuletide: {
      pine: '#2D6B3E',
      pineTip: '#478C54',
      vine: '#6F4A2C',
      cone: '#7B4E2D',
      ribbon: '#C93B4B',
      berry: '#D92B3A',
      brass: '#D4A24C',
      bulb: '#FFAF42',
      medallionBg: '#7A1F2B'
    },
    frosted_alpine: {
      pine: '#2F6457',
      pineTip: '#A8CFCB',
      vine: '#6B5849',
      cone: '#7A5B43',
      ribbon: '#2F6FD6',
      berry: '#E8EEF5',
      brass: '#BCC7D4',
      bulb: '#7BE8FF',
      medallionBg: '#1F4178'
    },
    gilded_hearth: {
      pine: '#255936',
      pineTip: '#53824A',
      vine: '#5E3D22',
      cone: '#8A5A2F',
      ribbon: '#A82E3A',
      berry: '#E3A739',
      brass: '#E2B34F',
      bulb: '#FFD06B',
      medallionBg: '#5C1B24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yuletide;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rRing = ringDiameter * 0.5 * S;
  const rCore = 0.044 * S;
  const rBraid = 0.017 * S;
  const boughLen = 0.21 * S * (ringDiameter / 0.72);
  const boughW = 0.056 * S;
  const boughThick = 0.022 * S;
  const rBerry = 0.016 * S;
  const rCone = 0.028 * S;
  const coneH = 0.072 * S;
  const rBell = 0.026 * S;
  const bellH = 0.052 * S;
  const rBulb = 0.011 * S;
  const rMedallion = 0.032 * S;
  const bowY = rRing + rCore * 0.15;
  const bowZ = rCore * 1.45;
  const hangerY = rRing + rCore * 1.48;
  const L = strictLayout({
    S, rRing, rCore, rBraid, boughLen, boughW, boughThick,
    rBerry, rCone, coneH, rBell, bellH, rBulb, rMedallion,
    bowY, bowZ, hangerY, boughClusters, hasRibbonBow
  });

  const matPine = makeMat('mat_pine_bough', 'primary_surface', {
    color: pal.pine, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.45
  });
  const matPineTip = makeMat('mat_pine_tip', 'secondary_trim', {
    color: pal.pineTip, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.35
  });
  const matVine = makeMat('mat_vine_wood', 'wood_natural', {
    color: pal.vine, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.65
  });
  const matCone = makeMat('mat_pinecone_wood', 'wood_natural', {
    color: pal.cone, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'bark', normalScale: 0.55
  });
  const matRibbon = makeMat('mat_velvet_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.50
  });
  const matBerry = makeMat('mat_winter_berry', 'glass_clear', {
    color: pal.berry, roughness: 0.12, metalness: 0.14,
    surfaceFinish: 'glossy'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWire = makeMat('mat_light_wire', 'metal_hardware', {
    color: '#2B3A2E', roughness: 0.42, metalness: 0.48, hdrMetalness: 0.75
  });
  const matBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.10, metalness: 0.12,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yuletide;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_pine_bough) matByName.mat_pine_bough.color.set(p.pine);
    if (matByName.mat_pine_tip) matByName.mat_pine_tip.color.set(p.pineTip);
    if (matByName.mat_vine_wood) matByName.mat_vine_wood.color.set(p.vine);
    if (matByName.mat_pinecone_wood) matByName.mat_pinecone_wood.color.set(p.cone);
    if (matByName.mat_velvet_ribbon) matByName.mat_velvet_ribbon.color.set(p.ribbon);
    if (matByName.mat_winter_berry) matByName.mat_winter_berry.color.set(p.berry);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_fairy_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_fairy_bulb, bHex, 1.45);
    }
  });

  // 1. Woven Twig Backing Ring & Intertwined Vine Braids (Crafted Back-3/4 Detail)
  const corePts = [];
  const coreRadii = [];
  const coreSegs = 28;
  for (let i = 0; i < coreSegs; i++) {
    const a = (i / coreSegs) * Math.PI * 2;
    const rMod = L.rRing + Math.sin(a * 5) * 0.004 * S;
    const zMod = Math.cos(a * 4) * 0.004 * S;
    corePts.push([Math.cos(a) * rMod, Math.sin(a) * rMod, zMod]);
    coreRadii.push(L.rCore * (0.94 + 0.10 * Math.sin(a * 7)));
  }
  const coreGeo = makeTaperedTube(corePts, coreRadii, 36, 10, { closed: true });
  const coreMesh = markNamedPart(makeMesh('wreath_vine_core', coreGeo, matVine));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  for (let b = 0; b < 2; b++) {
    const phase = b * Math.PI;
    const braidPts = [];
    const braidSegs = 40;
    for (let i = 0; i < braidSegs; i++) {
      const a = (i / braidSegs) * Math.PI * 2;
      const twist = a * 8 + phase;
      const rOff = L.rCore * 0.72 * Math.cos(twist);
      const zOff = L.rCore * 0.72 * Math.sin(twist) - 0.006 * S;
      braidPts.push([
        Math.cos(a) * (L.rRing + rOff),
        Math.sin(a) * (L.rRing + rOff),
        zOff
      ]);
    }
    const braidGeo = makeTaperedTube(braidPts, L.rBraid, 40, 7, { closed: true });
    const braidMesh = makeMesh(`wreath_vine_braid_${b + 1}`, braidGeo, matVine);
    animGroup.add(braidMesh);
    braidGeo.dispose();
  }

  // Top Brass Hanging Clasp & Wall-Hook Ring
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.042 * S, 0.010 * S, 2, roleProfile.smoothness));
  const claspMesh = markNamedPart(makeMesh('wreath_hanger_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.rRing + L.rCore * 0.52, -L.rCore * 0.26);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const hangRingPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    hangRingPts.push([Math.cos(a) * 0.032 * S, Math.sin(a) * 0.032 * S, 0]);
  }
  const hangRingGeo = makeTaperedTube(hangRingPts, 0.0075 * S, 18, 7, { closed: true });
  const hangRingMesh = markNamedPart(makeMesh('wreath_hanger_ring', hangRingGeo, matBrass));
  hangRingMesh.position.set(0, L.hangerY, -L.rCore * 0.26);
  animGroup.add(hangRingMesh);
  hangRingGeo.dispose();

  // 2. Sculpted Pine Bough Frond Geometries (Layered Lush Silhouette)
  const boughProfile = [
    [0.0, 0.65], [0.55, 0.42], [1.0, 0.0], [0.55, -0.42],
    [0.0, -0.52], [-0.55, -0.42], [-1.0, 0.0], [-0.55, 0.42]
  ];
  const makeBoughFrondGeo = (len, width, thick, archZ, sweepX) => makeLoftSurface(
    [
      [0, 0, -0.012 * S],
      [sweepX * 0.28, len * 0.34, archZ * 0.48],
      [sweepX * 0.72, len * 0.72, archZ * 0.88],
      [sweepX, len, archZ]
    ],
    [
      { t: 0.0, profile: boughProfile, scaleX: width * 0.38, scaleY: thick * 0.55 },
      { t: 0.32, profile: boughProfile, scaleX: width * 0.95, scaleY: thick * 0.95 },
      { t: 0.70, profile: boughProfile, scaleX: width * 0.82, scaleY: thick * 0.78 },
      { t: 1.0, profile: boughProfile, scaleX: width * 0.16, scaleY: thick * 0.22 }
    ],
    { tubularSeg: 7, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );

  const mainBoughGeo = makeBoughFrondGeo(L.boughLen, L.boughW, L.boughThick, 0.044 * S, 0.022 * S);
  const outerBoughGeo = makeBoughFrondGeo(L.boughLen * 0.92, L.boughW * 0.88, L.boughThick * 0.90, 0.032 * S, -0.036 * S);
  const innerBoughGeo = makeBoughFrondGeo(L.boughLen * 0.82, L.boughW * 0.80, L.boughThick * 0.85, 0.052 * S, 0.032 * S);
  const tipBoughGeo = makeBoughFrondGeo(L.boughLen * 0.68, L.boughW * 0.68, L.boughThick * 0.72, 0.058 * S, 0.012 * S);

  // Reusable Secondary Accents: Pinecone, Berry, Holly Leaf
  const coneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCone * 0.65, L.coneH * 0.08],
    [L.rCone * 1.00, L.coneH * 0.26],
    [L.rCone * 0.78, L.coneH * 0.34],
    [L.rCone * 0.96, L.coneH * 0.52],
    [L.rCone * 0.68, L.coneH * 0.60],
    [L.rCone * 0.80, L.coneH * 0.76],
    [L.rCone * 0.42, L.coneH * 0.88],
    [0, L.coneH]
  ], 8)));

  const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, seed: 11 });
  const hollyLeafGeo = makeBeveledExtrude(
    [
      [0, 0],
      [0.018 * S, 0.014 * S],
      [0.012 * S, 0.028 * S],
      [0.022 * S, 0.042 * S],
      [0, 0.062 * S],
      [-0.022 * S, 0.042 * S],
      [-0.012 * S, 0.028 * S],
      [-0.018 * S, 0.014 * S]
    ],
    0.008 * S, 0.003 * S,
    { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );

  // Place Shingled Pine Bough Clusters + Alternating Pinecones & Holly Berries
  for (let i = 0; i < L.boughClusters; i++) {
    const theta = Math.PI * 0.5 - (i / L.boughClusters) * Math.PI * 2;
    const cx = Math.cos(theta) * L.rRing;
    const cy = Math.sin(theta) * L.rRing;
    const tangentZ = theta - Math.PI;
    const jitter = (rand() - 0.5) * 0.14;

    const bMain = makeMesh(`pine_bough_main_${i + 1}`, mainBoughGeo, matPine);
    bMain.position.set(cx, cy, L.rCore * 0.35);
    bMain.rotation.set(0.16 + jitter * 0.4, 0, tangentZ + 0.08 + jitter);
    animGroup.add(bMain);

    const bOut = makeMesh(`pine_bough_outer_${i + 1}`, outerBoughGeo, matPine);
    bOut.position.set(Math.cos(theta) * (L.rRing + L.rCore * 0.32), Math.sin(theta) * (L.rRing + L.rCore * 0.32), L.rCore * 0.05);
    bOut.rotation.set(0.08, 0.14, tangentZ - 0.34 + jitter * 0.6);
    animGroup.add(bOut);

    const bIn = makeMesh(`pine_bough_inner_${i + 1}`, innerBoughGeo, matPine);
    bIn.position.set(Math.cos(theta) * (L.rRing - L.rCore * 0.28), Math.sin(theta) * (L.rRing - L.rCore * 0.28), L.rCore * 0.25);
    bIn.rotation.set(0.24, -0.12, tangentZ + 0.36 + jitter * 0.5);
    animGroup.add(bIn);

    const bTip = makeMesh(`pine_bough_tip_${i + 1}`, tipBoughGeo, matPineTip);
    bTip.position.set(cx, cy, L.rCore * 0.58);
    bTip.rotation.set(0.32, 0.06, tangentZ + 0.18 - jitter * 0.5);
    animGroup.add(bTip);

    const nearTopBow = L.hasRibbonBow && (i === 0);
    if (!nearTopBow && i % 2 === 1) {
      const asymBoost = (i === 1 || i === 5) ? 0.012 * S : 0;
      const cone = makeMesh(`wreath_pinecone_${i + 1}`, coneGeo, matCone);
      cone.position.set(
        Math.cos(theta) * (L.rRing + asymBoost),
        Math.sin(theta) * (L.rRing + asymBoost),
        L.rCore * 0.85
      );
      cone.rotation.set(0.95 + (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.25, theta - Math.PI * 0.5 + 0.25);
      animGroup.add(cone);

      const leafAng = theta + 0.14;
      for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`holly_leaf_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, hollyLeafGeo, matPineTip);
        leaf.position.set(
          Math.cos(leafAng) * (L.rRing + sgn * 0.014 * S),
          Math.sin(leafAng) * (L.rRing + sgn * 0.014 * S),
          L.rCore * 0.92
        );
        leaf.rotation.set(0.28, sgn * 0.22, leafAng - Math.PI * 0.5 + sgn * 0.52);
        animGroup.add(leaf);
      }

      for (let bi = 0; bi < 3; bi++) {
        const ba = (bi / 3) * Math.PI * 2 + 0.4;
        const berry = makeMesh(`winter_berry_${i + 1}_${bi + 1}`, berryGeo, matBerry);
        berry.position.set(
          Math.cos(leafAng) * L.rRing + Math.cos(ba) * L.rBerry * 1.05,
          Math.sin(leafAng) * L.rRing + Math.sin(ba) * L.rBerry * 1.05,
          L.rCore * 1.18 + (bi === 0 ? 0.008 * S : 0)
        );
        animGroup.add(berry);
      }
    }
  }
  mainBoughGeo.dispose(); outerBoughGeo.dispose(); innerBoughGeo.dispose(); tipBoughGeo.dispose();
  coneGeo.dispose(); berryGeo.dispose(); hollyLeafGeo.dispose();

  // 3. Fairy Light Wire & Day/Night Emissive Bulbs
  const wirePts = [];
  const wireSegs = 48;
  for (let i = 0; i < wireSegs; i++) {
    const a = (i / wireSegs) * Math.PI * 2;
    const wave = a * L.boughClusters;
    const rW = L.rRing + Math.cos(wave) * L.rCore * 0.82;
    const zW = L.rCore * 0.88 + Math.sin(wave) * L.rCore * 0.36;
    wirePts.push([Math.cos(a) * rW, Math.sin(a) * rW, zW]);
  }
  const wireGeo = makeTaperedTube(wirePts, 0.0038 * S, 48, 6, { closed: true });
  const wireMesh = markNamedPart(makeMesh('fairy_light_wire', wireGeo, matWire));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const bulbCapGeo = makeLatheProfile([
    [0, 0], [L.rBulb * 0.65, 0], [L.rBulb * 0.72, 0.012 * S], [0, 0.012 * S]
  ], 8);
  const bulbGlassGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rBulb * 0.68, 0.012 * S],
    [L.rBulb * 1.05, 0.022 * S],
    [L.rBulb * 0.85, 0.034 * S],
    [0, 0.042 * S]
  ], 10);

  for (let i = 0; i < L.boughClusters; i++) {
    const a = Math.PI * 0.5 - ((i + 0.5) / L.boughClusters) * Math.PI * 2;
    const radialBias = (i % 2 === 0 ? 0.55 : -0.45) * L.rCore;
    const bx = Math.cos(a) * (L.rRing + radialBias);
    const by = Math.sin(a) * (L.rRing + radialBias);
    const bz = L.rCore * 1.12;

    const cap = makeMesh(`fairy_bulb_cap_${i + 1}`, bulbCapGeo, matBrass);
    cap.position.set(bx, by, bz);
    cap.rotation.set(Math.PI * 0.5 - 0.18, 0, a - Math.PI * 0.5);
    animGroup.add(cap);

    const bulb = makeMesh(`fairy_bulb_glow_${i + 1}`, bulbGlassGeo, matBulb, false);
    bulb.position.set(bx, by, bz);
    bulb.rotation.set(Math.PI * 0.5 - 0.18, 0, a - Math.PI * 0.5);
    animGroup.add(bulb);
  }
  bulbCapGeo.dispose(); bulbGlassGeo.dispose();

  // 4. Optional Hero Velvet Ribbon Bow, Engraved Brass Medallion & Twin Jingle Bells
  if (L.hasRibbonBow) {
    const knotGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.046 * S, 0.014 * S, 2, 2.35, 0.94);
    const knotMesh = markNamedPart(makeMesh('bow_center_knot', knotGeo, matRibbon));
    knotMesh.position.set(0, L.bowY, L.bowZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    // Circular Brass Medallion + 256px Festive Star Decal on Bow Knot
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.008 * S],
      [L.rMedallion, -0.008 * S],
      [L.rMedallion * 1.04, 0.0],
      [L.rMedallion * 0.92, 0.009 * S],
      [0, 0.009 * S]
    ], 18));
    const medMesh = markNamedPart(makeMesh('bow_brass_medallion', medGeo, matBrass));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(0, L.bowY, L.bowZ + 0.024 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matStarDecal = makeCanvasDecal('mat_wreath_star_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.medallionBg;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFE394';
      ctx2d.beginPath();
      for (let p = 0; p < 16; p++) {
        const ang = (p / 16) * Math.PI * 2 - Math.PI * 0.5;
        const rad = p % 2 === 0 ? w * 0.34 : w * 0.13;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (p === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    const decalD = L.rMedallion * 1.72;
    mountSurfaceDecal('bow_medallion_star', medMesh, matStarDecal, [decalD, decalD], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin Plush Velvet Bow Loops
    const strapProf = [
      [-1.0, 0.26], [-0.45, 0.34], [0.45, 0.34], [1.0, 0.26],
      [1.0, -0.26], [0.45, -0.34], [-0.45, -0.34], [-1.0, -0.26]
    ];
    for (const sgn of [-1, 1]) {
      const loopPts = [
        [sgn * 0.012 * S, L.bowY + 0.005 * S, L.bowZ],
        [sgn * 0.095 * S, L.bowY + 0.068 * S, L.bowZ + 0.036 * S],
        [sgn * 0.155 * S, L.bowY + 0.022 * S, L.bowZ + 0.024 * S],
        [sgn * 0.115 * S, L.bowY - 0.044 * S, L.bowZ + 0.008 * S],
        [sgn * 0.014 * S, L.bowY - 0.012 * S, L.bowZ - 0.004 * S]
      ];
      const loopGeo = makeLoftSurface(
        loopPts,
        [
          { t: 0.0, profile: strapProf, scaleX: 0.018 * S, scaleY: 0.014 * S },
          { t: 0.28, profile: strapProf, scaleX: 0.042 * S, scaleY: 0.018 * S },
          { t: 0.55, profile: strapProf, scaleX: 0.046 * S, scaleY: 0.018 * S },
          { t: 0.80, profile: strapProf, scaleX: 0.036 * S, scaleY: 0.016 * S },
          { t: 1.0, profile: strapProf, scaleX: 0.016 * S, scaleY: 0.014 * S }
        ],
        { tubularSeg: 14, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true }
      );
      const loopMesh = markNamedPart(makeMesh(`bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon));
      animGroup.add(loopMesh);
      loopGeo.dispose();

      // Asymmetric Flowing Ribbon Tails
      const tailLen = (sgn > 0 ? 0.25 : 0.21) * S;
      const tailPts = [
        [sgn * 0.018 * S, L.bowY - 0.015 * S, L.bowZ - 0.004 * S],
        [sgn * 0.062 * S, L.bowY - tailLen * 0.36, L.bowZ + 0.022 * S],
        [sgn * 0.088 * S, L.bowY - tailLen * 0.72, L.bowZ + 0.006 * S],
        [sgn * 0.112 * S, L.bowY - tailLen, L.bowZ + 0.020 * S]
      ];
      const tailGeo = makeLoftSurface(
        tailPts,
        [
          { t: 0.0, profile: strapProf, scaleX: 0.020 * S, scaleY: 0.011 * S },
          { t: 0.45, profile: strapProf, scaleX: 0.032 * S, scaleY: 0.011 * S },
          { t: 0.88, profile: strapProf, scaleX: 0.038 * S, scaleY: 0.011 * S },
          { t: 1.0, profile: strapProf, scaleX: 0.028 * S, scaleY: 0.008 * S }
        ],
        { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
      );
      const tailMesh = markNamedPart(makeMesh(`bow_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRibbon));
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }

    // Twin Brass Jingle Bells Suspended Inside Upper Arch via Bridged Cords
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBell * 0.35, 0.003 * S],
      [L.rBell * 1.08, 0.006 * S],
      [L.rBell * 0.82, L.bellH * 0.28],
      [L.rBell * 0.68, L.bellH * 0.62],
      [L.rBell * 0.50, L.bellH * 0.86],
      [L.rBell * 0.22, L.bellH * 0.96],
      [0, L.bellH]
    ], 14));
    const clapperGeo = makeSmoothBlob(L.rBell * 0.28, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 1.0, seed: 3 });

    for (const [idx, bx, by, tiltZ] of [[1, -0.044 * S, L.bowY - 0.135 * S, 0.24], [2, 0.040 * S, L.bowY - 0.155 * S, -0.20]]) {
      const bellZ = L.bowZ - 0.014 * S;
      const bellTopY = by + L.bellH * 0.92;
      makeStrutBetween(
        `bell_cord_${idx}`,
        [bx * 0.35, L.bowY - 0.016 * S, L.bowZ - 0.008 * S],
        [bx, bellTopY, bellZ],
        0.0055 * S,
        matBrass,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );

      const bell = markNamedPart(makeMesh(`brass_bell_${idx}`, bellGeo, matBrass));
      bell.position.set(bx, by, bellZ);
      bell.rotation.set(0.14, 0, tiltZ);
      animGroup.add(bell);

      const clapper = makeMesh(`brass_bell_clapper_${idx}`, clapperGeo, matBrass);
      clapper.position.set(bx + Math.sin(tiltZ) * 0.006 * S, by + 0.004 * S, bellZ + 0.004 * S);
      animGroup.add(clapper);
    }
    bellGeo.dispose(); clapperGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, 0, L.rCore * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hangerY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_wreath_ring',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}