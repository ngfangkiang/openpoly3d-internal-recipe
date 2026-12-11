// Asset: holiday_candy_cane_prop | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Primary: J-hook glazed candy cane + continuous 3D helical stripes on snow planter plinth; Secondary: satin bow, holly, hanging lantern, gift bundle.

export const meta = {
  id: 'holiday_candy_cane_prop',
  name: 'Holiday Candy Cane Prop',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'festive_light_source', 'customizable_colorway', 'holiday_decor'],
  sceneTags: ['holiday', 'christmas', 'candy_cane', 'winter', 'lantern', 'prop', 'festive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    hook_hang: 'Underside of candy cane crook for hanging lanterns, bells, or ornaments',
    top_stack: 'Snow-topped plinth shelf for placing small gift boxes or holiday props',
    front_entry: 'Front center ground anchor aligned with the decorative nameplate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_peppermint',
      options: ['classic_peppermint', 'winter_mint', 'gingerbread_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.45,
      step: 0.05
    },
    hasHangingLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGiftBundle: {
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
      label: 'Classic Peppermint Post',
      values: { colorway: 'classic_peppermint', accentColor: '', caneHeight: 1.85, hasHangingLantern: true, hasGiftBundle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Winter Mint Cane',
      values: { colorway: 'winter_mint', accentColor: '', caneHeight: 1.35, hasHangingLantern: false, hasGiftBundle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gingerbread Showcase',
      values: { colorway: 'gingerbread_gold', accentColor: '', caneHeight: 2.40, hasHangingLantern: true, hasGiftBundle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Glow Candy Post',
      values: { colorway: 'classic_peppermint', accentColor: '#FF9E2C', caneHeight: 1.95, hasHangingLantern: true, hasGiftBundle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Frost Lantern Cane',
      values: { colorway: 'winter_mint', accentColor: '#00E5FF', caneHeight: 2.15, hasHangingLantern: true, hasGiftBundle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_gift_box_stack',
    'festive_wreath_door_decor',
    'winter_street_lamp_post',
    'snowy_pine_tree_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_peppermint', 'winter_mint', 'gingerbread_gold'], 'classic_peppermint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caneHeight = clamp(options.caneHeight, 1.35, 2.45, 1.85);
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const hasGiftBundle = options.hasGiftBundle !== undefined ? Boolean(options.hasGiftBundle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caneHeight, hasHangingLantern, hasGiftBundle, nightMode, scale: scaleVal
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
    classic_peppermint: {
      caneWhite: '#FFF8F0',
      caneStripe: '#D62839',
      ribbon: '#C93B4B',
      holly: '#2E6F40',
      wood: '#8C5A34',
      brass: '#D4A24C',
      snow: '#EEF5FB',
      giftBox: '#2F6FD6',
      glow: '#FF9E2C'
    },
    winter_mint: {
      caneWhite: '#F4FBFF',
      caneStripe: '#2AA89B',
      ribbon: '#2F6FD6',
      holly: '#266854',
      wood: '#5C4B42',
      brass: '#C5D0DC',
      snow: '#EDF6FC',
      giftBox: '#C93B4B',
      glow: '#00E5FF'
    },
    gingerbread_gold: {
      caneWhite: '#FFF3DF',
      caneStripe: '#B84A27',
      ribbon: '#3B8C5A',
      holly: '#2E6F40',
      wood: '#6E4726',
      brass: '#E0B24C',
      snow: '#F5F2EB',
      giftBox: '#C93B4B',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_peppermint;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = caneHeight * S;
  const plinthH = 0.25 * S;
  const rPlinthBot = 0.36 * S;
  const rPlinthTop = 0.32 * S;
  const rPlinthMid = 0.33 * S;
  const rCane = 0.068 * S;
  const rHook = 0.24 * S;
  const hookTipDrop = 0.16 * S;
  const shaftStartY = plinthH * 0.42;
  const shaftTopY = Math.max(plinthH + 0.55 * S, totalH - rHook - rCane);
  const bowY = plinthH + (shaftTopY - plinthH) * 0.54;
  const stripePitch = 0.34 * S;
  const rLantern = 0.082 * S;
  const lanternH = 0.22 * S;
  const lanternTopY = shaftTopY + rHook - rCane - 0.12 * S;
  const giftW = 0.18 * S;
  const giftH = 0.15 * S;
  const giftD = 0.18 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, rPlinthMid,
    rCane, rHook, hookTipDrop, shaftStartY, shaftTopY, bowY,
    stripePitch, rLantern, lanternH, lanternTopY,
    giftW, giftH, giftD, hasHangingLantern, hasGiftBundle
  });

  const matCandyWhite = makeMat('mat_candy_white', 'primary_surface', {
    color: pal.caneWhite, roughness: 0.18, metalness: 0.04,
    clearcoat: 0.78, clearcoatRoughness: 0.14, surfaceFinish: 'glossy'
  });
  const matCandyStripe = makeMat('mat_candy_stripe', 'secondary_trim', {
    color: pal.caneStripe, roughness: 0.16, metalness: 0.04,
    clearcoat: 0.82, clearcoatRoughness: 0.12, surfaceFinish: 'glossy'
  });
  const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matHolly = makeMat('mat_holly_leaf', 'cloth_accent', {
    color: pal.holly, roughness: 0.44, metalness: 0.04
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSnow = makeMat('mat_snow_mound', 'stone_mineral', {
    color: pal.snow, roughness: 0.88, metalness: 0.0
  });
  const matGiftBox = makeMat('mat_gift_box', 'cloth_accent', {
    color: pal.giftBox, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_peppermint;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_candy_white) matByName.mat_candy_white.color.set(p.caneWhite);
    if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.caneStripe);
    if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.ribbon);
    if (matByName.mat_holly_leaf) matByName.mat_holly_leaf.color.set(p.holly);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_snow_mound) matByName.mat_snow_mound.color.set(p.snow);
    if (matByName.mat_gift_box) matByName.mat_gift_box.color.set(p.giftBox);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.50);
    }
  });

  // 1. Tiered Wooden Holiday Planter Plinth & Snow Mound
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, 0.045 * S],
    [L.rPlinthMid, 0.065 * S],
    [L.rPlinthTop, L.plinthH - 0.045 * S],
    [L.rPlinthTop + 0.032 * S, L.plinthH - 0.035 * S],
    [L.rPlinthTop + 0.032 * S, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(16, 10));
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.042 * S],
    [L.rPlinthMid + 0.012 * S, 0.042 * S],
    [L.rPlinthMid + 0.014 * S, 0.088 * S],
    [0, 0.088 * S]
  ], lodSeg(16, 10)));
  const plinthBand = makeMesh('plinth_brass_band', plinthBandGeo, matBrass);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.042 * S],
    [L.rPlinthTop + 0.040 * S, L.plinthH - 0.042 * S],
    [L.rPlinthTop + 0.040 * S, L.plinthH - 0.010 * S],
    [0, L.plinthH - 0.010 * S]
  ], lodSeg(16, 10)));
  const rimBand = makeMesh('plinth_rim_band', rimBandGeo, matBrass);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const rStud = 0.014 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`plinth_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * (L.rPlinthTop + 0.038 * S),
      L.plinthH - 0.026 * S,
      Math.sin(ang) * (L.rPlinthTop + 0.038 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  const snowGeo = makeSmoothBlob(L.rPlinthTop * 0.96, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6),
    amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const snowMesh = markNamedPart(makeMesh('snow_mound', snowGeo, matSnow));
  snowMesh.position.set(0, L.plinthH + 0.028 * S, 0);
  animGroup.add(snowMesh);
  snowGeo.dispose();

  // Front Nameplate Plaque & Crisp Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH * 0.52, L.rPlinthMid + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5B3418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NORTH POLE', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted J-Hook Candy Cane & Continuous 3D Helical Stripes
  const straightLen = L.shaftTopY - L.shaftStartY;
  const archLen = Math.PI * L.rHook;
  const totalArcLen = straightLen + archLen + L.hookTipDrop;

  const evalCaneFrame = (s) => {
    if (s <= straightLen) {
      return {
        pos: [0, L.shaftStartY + s, 0],
        normal: [-1, 0, 0],
        binormal: [0, 0, 1]
      };
    }
    if (s <= straightLen + archLen) {
      const u = (s - straightLen) / archLen;
      const theta = Math.PI * (1 - u);
      return {
        pos: [L.rHook + L.rHook * Math.cos(theta), L.shaftTopY + L.rHook * Math.sin(theta), 0],
        normal: [Math.cos(theta), Math.sin(theta), 0],
        binormal: [0, 0, 1]
      };
    }
    const drop = s - straightLen - archLen;
    return {
      pos: [2 * L.rHook, L.shaftTopY - drop, 0],
      normal: [1, 0, 0],
      binormal: [0, 0, 1]
    };
  };

  const canePts = [];
  const caneSamples = 32;
  for (let i = 0; i <= caneSamples; i++) {
    const s = (i / caneSamples) * totalArcLen;
    canePts.push(evalCaneFrame(s).pos);
  }
  const caneGeo = makeTaperedTube(canePts, L.rCane, lodSeg(42, 24), lodSeg(14, 10), {
    capEnds: true, normalHint: [0, 0, 1]
  });
  const caneMesh = markNamedPart(makeMesh('candy_cane_body', caneGeo, matCandyWhite));
  animGroup.add(caneMesh);
  caneGeo.dispose();

  // Rounded glossy tip cap on J-hook end
  const tipCapGeo = new THREE.SphereGeometry(L.rCane * 0.99, lodSeg(12, 8), lodSeg(8, 6));
  const tipCap = makeMesh('candy_cane_tip_cap', tipCapGeo, matCandyWhite);
  tipCap.position.set(2 * L.rHook, L.shaftTopY - L.hookTipDrop, 0);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  // Continuous 3D primary & secondary helical stripes wrapping shaft + arch + tip
  const buildHelicalStripe = (name, phaseOffset, rTube, radialOffset, mat) => {
    const pts = [];
    const samples = 64;
    const sMin = 0.04 * S;
    const sMax = totalArcLen - 0.015 * S;
    for (let i = 0; i <= samples; i++) {
      const s = sMin + (i / samples) * (sMax - sMin);
      const f = evalCaneFrame(s);
      const phi = (s / L.stripePitch) * Math.PI * 2 + phaseOffset;
      const c = Math.cos(phi);
      const sn = Math.sin(phi);
      const rad = L.rCane + radialOffset;
      pts.push([
        f.pos[0] + rad * (c * f.normal[0] + sn * f.binormal[0]),
        f.pos[1] + rad * (c * f.normal[1] + sn * f.binormal[1]),
        f.pos[2] + rad * (c * f.normal[2] + sn * f.binormal[2])
      ]);
    }
    const geo = makeTaperedTube(pts, rTube, lodSeg(64, 36), lodSeg(6, 5), {
      profile: 'strap', aspect: 0.48, capEnds: true
    });
    const mesh = markNamedPart(makeMesh(name, geo, mat));
    animGroup.add(mesh);
    geo.dispose();
  };

  buildHelicalStripe('candy_stripe_main', 0.0, 0.024 * S, 0.0025 * S, matCandyStripe);
  buildHelicalStripe('candy_stripe_accent', Math.PI, 0.011 * S, 0.0030 * S, matBrass);

  // 3. Festive Satin Ribbon Collar, Bow, Tails & Holly Sprig
  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rCane + 0.016 * S, -0.028 * S],
    [L.rCane + 0.022 * S, 0],
    [L.rCane + 0.016 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 10));
  const collarMesh = markNamedPart(makeMesh('ribbon_collar', collarGeo, matRibbon));
  collarMesh.position.set(0, L.bowY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bowAnchorZ = L.rCane + 0.024 * S;
  const bowKnotGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.052 * S, 0.018 * S, 2, 2.3);
  const bowKnot = markNamedPart(makeMesh('ribbon_bow_knot', bowKnotGeo, matRibbon));
  bowKnot.position.set(0, L.bowY, bowAnchorZ);
  animGroup.add(bowKnot);
  bowKnotGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const loopPts = [
      [0, L.bowY, bowAnchorZ],
      [sx * 0.095 * S, L.bowY + 0.065 * S, bowAnchorZ + 0.025 * S],
      [sx * 0.165 * S, L.bowY + 0.025 * S, bowAnchorZ + 0.010 * S],
      [sx * 0.145 * S, L.bowY - 0.052 * S, bowAnchorZ + 0.015 * S],
      [sx * 0.065 * S, L.bowY - 0.032 * S, bowAnchorZ + 0.012 * S],
      [0, L.bowY, bowAnchorZ]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.018 * S, 0.032 * S, 0.038 * S, 0.032 * S, 0.022 * S, 0.018 * S], lodSeg(18, 12), lodSeg(8, 6), {
      profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1]
    });
    const loopMesh = markNamedPart(makeMesh(`ribbon_bow_loop_${tag}`, loopGeo, matRibbon));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const tailGeo = makeSubdividedSheet(0.058 * S, 0.28 * S, 0.008 * S, {
      segX: 4, segY: 7, topWidthRatio: 0.72, bottomWidthRatio: 1.18,
      curveZ: 0.026 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    });
    const tailMesh = markNamedPart(makeMesh(`ribbon_bow_tail_${tag}`, tailGeo, matRibbon));
    tailMesh.position.set(sx * 0.028 * S, L.bowY - 0.012 * S, bowAnchorZ + 0.006 * S);
    tailMesh.rotation.set(0.08, sx * 0.14, sx * 0.24);
    animGroup.add(tailMesh);
    tailGeo.dispose();
  }

  // Holly Leaves & Glossy Berries at Bow Center
  const hollyPts = [
    [0, 0], [0.034 * S, 0.016 * S], [0.024 * S, 0.042 * S], [0.044 * S, 0.064 * S],
    [0.022 * S, 0.088 * S], [0, 0.115 * S],
    [-0.022 * S, 0.088 * S], [-0.044 * S, 0.064 * S], [-0.024 * S, 0.042 * S], [-0.034 * S, 0.016 * S]
  ];
  const hollyLeafGeo = makeBeveledExtrude(hollyPts, 0.008 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  const hollyAngles = [-0.85, 0.08, 0.92];
  for (let i = 0; i < hollyAngles.length; i++) {
    const leaf = makeMesh(`holly_leaf_${i + 1}`, hollyLeafGeo, matHolly);
    leaf.position.set(0, L.bowY + 0.010 * S, bowAnchorZ + 0.024 * S);
    leaf.rotation.set(-0.22 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10, hollyAngles[i]);
    animGroup.add(leaf);
  }
  hollyLeafGeo.dispose();

  const rBerry = 0.016 * S;
  const berryGeo = new THREE.SphereGeometry(rBerry, 10, 8);
  const berryOffsets = [[-0.015, 0.012, 0.034], [0.015, 0.010, 0.034], [0, -0.010, 0.038]];
  for (let i = 0; i < berryOffsets.length; i++) {
    const [bx, by, bz] = berryOffsets[i];
    const berry = makeMesh(`holly_berry_${i + 1}`, berryGeo, matCandyStripe);
    berry.position.set(bx * S, L.bowY + by * S, bowAnchorZ + bz * S);
    animGroup.add(berry);
  }
  berryGeo.dispose();

  // Localized Fairy Light Bulbs around Ribbon Collar for Night Glow
  const rBulb = 0.011 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const bulb = makeMesh(`collar_fairy_bulb_${i + 1}`, bulbGeo, matGlow, false);
    bulb.position.set(
      Math.cos(ang) * (L.rCane + 0.022 * S),
      L.bowY + (i % 2 === 0 ? 0.018 : -0.018) * S,
      Math.sin(ang) * (L.rCane + 0.022 * S)
    );
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  // 4. Optional Hanging Festive Lantern (Structure Knob)
  if (hasHangingLantern) {
    const hangX = L.rHook;
    const crookAnchorY = L.shaftTopY + L.rHook - L.rCane * 0.65;
    const lanternCapTopY = L.lanternTopY;
    const lanternBotY = lanternCapTopY - L.lanternH;

    // Solid brass hanger collar & suspension rod embedded into both crook and lantern cap
    const hangerRingGeo = new THREE.TorusGeometry(L.rCane + 0.008 * S, 0.009 * S, 8, 16);
    const hangerRing = makeMesh('lantern_hook_collar', hangerRingGeo, matBrass);
    hangerRing.rotation.y = Math.PI * 0.5;
    hangerRing.position.set(hangX, L.shaftTopY + L.rHook, 0);
    animGroup.add(hangerRing);
    hangerRingGeo.dispose();

    makeStrutBetween(
      'lantern_hanger_rod',
      [hangX, crookAnchorY, 0],
      [hangX, lanternCapTopY - 0.018 * S, 0],
      0.008 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lanternCapTopY + 0.024 * S],
      [0.018 * S, lanternCapTopY + 0.018 * S],
      [0.024 * S, lanternCapTopY],
      [L.rLantern * 1.12, lanternCapTopY - 0.048 * S],
      [L.rLantern * 0.96, lanternCapTopY - 0.062 * S],
      [0, lanternCapTopY - 0.062 * S]
    ], lodSeg(12, 8)));
    const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(hangX, 0, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lanternBotY - 0.028 * S],
      [0.022 * S, lanternBotY - 0.012 * S],
      [L.rLantern * 0.96, lanternBotY],
      [L.rLantern * 1.06, lanternBotY + 0.028 * S],
      [0, lanternBotY + 0.028 * S]
    ], lodSeg(12, 8)));
    const lanternBase = markNamedPart(makeMesh('lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(hangX, 0, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassH = Math.max(0.08 * S, (lanternCapTopY - 0.056 * S) - (lanternBotY + 0.022 * S));
    const glassMidY = (lanternCapTopY - 0.056 * S + lanternBotY + 0.022 * S) * 0.5;
    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.72, glassH, lodSeg(12, 8));
    const glassMesh = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(hangX, glassMidY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.42, 0)));
    const coreMesh = markNamedPart(makeMesh('lantern_emissive_core', coreGeo, matGlow, false));
    coreMesh.position.set(hangX, glassMidY, 0);
    coreMesh.scale.set(0.85, 1.35, 0.85);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = hangX + Math.cos(ang) * L.rLantern * 0.90;
      const cz = Math.sin(ang) * L.rLantern * 0.90;
      makeStrutBetween(
        `lantern_cage_bar_${i + 1}`,
        [cx, lanternCapTopY - 0.052 * S, cz],
        [cx, lanternBotY + 0.022 * S, cz],
        0.0065 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 5. Optional Festive Gift Box Bundle on Plinth Snow (Structure Knob)
  if (hasGiftBundle) {
    const gx = 0.165 * S;
    const gz = 0.125 * S;
    const gy = L.plinthH + 0.052 * S + L.giftH * 0.5;
    const gYaw = -0.34;

    const giftBoxGeo = makeRoundedBox(L.giftW, L.giftH, L.giftD, 0.014 * S, 2, 2.4);
    const giftBox = markNamedPart(makeMesh('gift_bundle_box', giftBoxGeo, matGiftBox));
    giftBox.position.set(gx, gy, gz);
    giftBox.rotation.y = gYaw;
    animGroup.add(giftBox);
    giftBoxGeo.dispose();

    const giftLidGeo = makeRoundedBox(L.giftW + 0.016 * S, 0.036 * S, L.giftD + 0.016 * S, 0.010 * S, 2, 2.4);
    const giftLid = makeMesh('gift_bundle_lid', giftLidGeo, matGiftBox);
    giftLid.position.set(gx, gy + L.giftH * 0.5 - 0.008 * S, gz);
    giftLid.rotation.y = gYaw;
    animGroup.add(giftLid);
    giftLidGeo.dispose();

    const strapXGeo = makeRoundedBox(L.giftW + 0.026 * S, L.giftH + 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.4);
    const strapX = makeMesh('gift_ribbon_x', strapXGeo, matBrass);
    strapX.position.set(gx, gy + 0.004 * S, gz);
    strapX.rotation.y = gYaw;
    animGroup.add(strapX);
    strapXGeo.dispose();

    const strapZGeo = makeRoundedBox(0.028 * S, L.giftH + 0.028 * S, L.giftD + 0.026 * S, 0.004 * S, 1, 2.4);
    const strapZ = makeMesh('gift_ribbon_z', strapZGeo, matBrass);
    strapZ.position.set(gx, gy + 0.006 * S, gz);
    strapZ.rotation.y = gYaw;
    animGroup.add(strapZ);
    strapZGeo.dispose();

    const topBowGeo = makeRoundedBox(0.068 * S, 0.034 * S, 0.042 * S, 0.012 * S, 2, 2.2);
    const topBow = makeMesh('gift_top_bow', topBowGeo, matRibbon);
    topBow.position.set(gx, gy + L.giftH * 0.5 + 0.022 * S, gz);
    topBow.rotation.y = gYaw + 0.4;
    animGroup.add(topBow);
    topBowGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('hook_hang', animGroup, [L.rHook, L.shaftTopY + L.rHook - L.rCane - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-0.15 * S, L.plinthH + 0.06 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_candy_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(caneMesh, {
    name: 'col_candy_cane_body',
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