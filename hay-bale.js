// Asset: hay_bale | Pack: farm | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi harvest hay bale with rectangular, round-roll, and stacked-pair silhouettes, twine loops, and optional pitchfork + brass barn lantern.
export const meta = {
  id: 'hay_bale',
  name: 'Stylized Hay Bale',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'farm_scatter', 'customizable_colorway'],
  sceneTags: ['farm', 'hay', 'bale', 'straw', 'harvest', 'agriculture', 'rural', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hay bale for stacking another bale, lantern, or harvest prop',
    front_entry: 'Front face anchor for farm signage or leaning tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'sunbleached_straw', 'autumn_clover']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baleStyle: {
      type: 'select',
      group: 'structure',
      default: 'rectangular',
      options: ['rectangular', 'round_roll', 'stacked_pair']
    },
    baleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasPitchforkAndLantern: {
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
      label: 'Golden Harvest Bale',
      values: {
        colorway: 'golden_harvest',
        accentColor: '',
        baleStyle: 'rectangular',
        baleLength: 1.05,
        hasPitchforkAndLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Bale',
      values: {
        colorway: 'sunbleached_straw',
        accentColor: '',
        baleStyle: 'rectangular',
        baleLength: 0.80,
        hasPitchforkAndLantern: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Stacked Pair',
      values: {
        colorway: 'golden_harvest',
        accentColor: '',
        baleStyle: 'stacked_pair',
        baleLength: 1.25,
        hasPitchforkAndLantern: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Lantern Lit Harvest',
      values: {
        colorway: 'autumn_clover',
        accentColor: '#FF9E2C',
        baleStyle: 'rectangular',
        baleLength: 1.10,
        hasPitchforkAndLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Autumn Round Hay Roll',
      values: {
        colorway: 'autumn_clover',
        accentColor: '#C93B4B',
        baleStyle: 'round_roll',
        baleLength: 1.00,
        hasPitchforkAndLantern: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_farm_cart',
    'red_barn_silo',
    'farm_scarecrow',
    'wooden_water_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'sunbleached_straw', 'autumn_clover'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baleStyle = pick(options.baleStyle, ['rectangular', 'round_roll', 'stacked_pair'], 'rectangular');
  const baleLength = clamp(options.baleLength, 0.80, 1.30, 1.05);
  const hasPitchforkAndLantern = options.hasPitchforkAndLantern !== undefined ? Boolean(options.hasPitchforkAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, baleStyle, baleLength, hasPitchforkAndLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    golden_harvest: {
      straw: '#DFA946',
      strawDark: '#BA812A',
      twine: '#9A6C42',
      wood: '#8D5E36',
      brass: '#D4A24C',
      iron: '#3E4650',
      glow: '#FF9E2C',
      ribbon: '#C93B4B'
    },
    sunbleached_straw: {
      straw: '#E8CC7E',
      strawDark: '#C4A255',
      twine: '#8C6849',
      wood: '#9C6F47',
      brass: '#D9AE5B',
      iron: '#454C56',
      glow: '#FFBE42',
      ribbon: '#3B8C5A'
    },
    autumn_clover: {
      straw: '#CC8A3A',
      strawDark: '#9B6024',
      twine: '#754C30',
      wood: '#6E4726',
      brass: '#CFA044',
      iron: '#373D46',
      glow: '#FF9E2C',
      ribbon: '#B83A44'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = scaleVal;
  const dunnageH = 0.044 * S;
  const baleW = baleLength * S;
  const baleH = (baleStyle === 'stacked_pair' ? 0.46 : 0.54) * S;
  const baleD = 0.62 * S;
  const baleBaseY = dunnageH - 0.008 * S;
  const upperW = baleW * 0.84;
  const upperH = 0.42 * S;
  const upperD = baleD * 0.88;
  const upperBaseY = baleBaseY + baleH - 0.014 * S;
  const rRoll = 0.36 * S;
  const rollW = baleW * 0.90;
  const rollCenterY = rRoll + 0.012 * S;
  const topY = baleStyle === 'round_roll'
    ? (rollCenterY + rRoll)
    : (baleStyle === 'stacked_pair' ? (upperBaseY + upperH) : (baleBaseY + baleH));
  const rTwine = 0.014 * S;
  const rLantern = 0.072 * S;
  const rHandle = 0.016 * S;
  const rTine = 0.0075 * S;

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.35,
    dunnageH,
    baleW,
    baleH,
    baleD,
    baleBaseY,
    upperW,
    upperH,
    upperD,
    upperBaseY,
    rRoll,
    rollW,
    rollCenterY,
    topY,
    rTwine,
    rLantern,
    rHandle,
    rTine
  });

  const matStraw = makeMat('mat_hay_straw', 'primary_surface', {
    color: pal.straw,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'woven_basket',
    weathering: 'subtle',
    aoBottom: 0.56
  });
  const matStrawDark = makeMat('mat_hay_straw_dark', 'secondary_trim', {
    color: pal.strawDark,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'woven_basket',
    weathering: 'subtle',
    aoBottom: 0.52
  });
  const matTwine = makeMat('mat_hay_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_hay_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matIron = makeMat('mat_hay_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hay_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_hay_lantern_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hay_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hay_straw) matByName.mat_hay_straw.color.set(p.straw);
    if (matByName.mat_hay_straw_dark) matByName.mat_hay_straw_dark.color.set(p.strawDark);
    if (matByName.mat_hay_twine) matByName.mat_hay_twine.color.set(p.twine);
    if (matByName.mat_hay_wood) matByName.mat_hay_wood.color.set(p.wood);
    if (matByName.mat_hay_brass) matByName.mat_hay_brass.color.set(p.brass);
    if (matByName.mat_hay_iron) matByName.mat_hay_iron.color.set(p.iron);
    if (matByName.mat_hay_lantern_glow) {
      matByName.mat_hay_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hay_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_hay_lantern_glow, gHex, 1.55);
    }
  });

  const addTwineLoopRect = (parent, namePrefix, xPos, yBot, hBox, dBox) => {
    const hHalf = hBox * 0.5 + 0.007 * S;
    const dHalf = dBox * 0.5 + 0.007 * S;
    const c = 0.055 * S;
    const yMid = yBot + hBox * 0.5;
    const loopPts = [
      [xPos, yMid + hHalf, -dHalf + c],
      [xPos, yMid + hHalf, dHalf - c],
      [xPos, yMid + hHalf - c, dHalf],
      [xPos, yMid - hHalf + c, dHalf],
      [xPos, yMid - hHalf, dHalf - c],
      [xPos, yMid - hHalf, -dHalf + c],
      [xPos, yMid - hHalf + c, -dHalf],
      [xPos, yMid + hHalf - c, -dHalf]
    ];
    const loopGeo = makeTaperedTube(loopPts, L.rTwine, 28, 8, {
      closed: true,
      profile: 'strap',
      aspect: 1.55,
      normalHint: [1, 0, 0]
    });
    const loopMesh = markNamedPart(makeMesh(`${namePrefix}_loop`, loopGeo, matTwine));
    parent.add(loopMesh);
    loopGeo.dispose();

    const knotGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.85, seed: 11 });
    const knotMesh = makeMesh(`${namePrefix}_knot`, knotGeo, matTwine);
    knotMesh.position.set(xPos, yMid + hBox * 0.08, dHalf + 0.008 * S);
    parent.add(knotMesh);
    knotGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    const claspMesh = makeMesh(`${namePrefix}_clasp`, claspGeo, matBrass);
    claspMesh.position.set(xPos, yMid + hBox * 0.08, dHalf + 0.006 * S);
    parent.add(claspMesh);
    claspGeo.dispose();

    const tailPts = [
      [xPos, yMid + hBox * 0.06, dHalf + 0.012 * S],
      [xPos + (xPos >= 0 ? 0.022 : -0.022) * S, yMid - hBox * 0.05, dHalf + 0.024 * S],
      [xPos + (xPos >= 0 ? 0.034 : -0.034) * S, yMid - hBox * 0.16, dHalf + 0.018 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.010 * S, 0.008 * S, 0.004 * S], 8, 6);
    const tailMesh = makeMesh(`${namePrefix}_tail`, tailGeo, matTwine);
    parent.add(tailMesh);
    tailGeo.dispose();
  };

  const addRectangularBaleBlock = (parent, namePrefix, w, h, d, yBot, includeRibs) => {
    const bodyGeo = makeRoundedBox(w, h, d, 0.078 * S, 3, L.smooth, 0.96);
    const bodyMesh = markNamedPart(makeMesh(`${namePrefix}_body`, bodyGeo, matStraw));
    bodyMesh.position.set(0, yBot + h * 0.5, 0);
    parent.add(bodyMesh);
    bodyGeo.dispose();

    if (includeRibs) {
      const ribGeo = makeRoundedBox(w * 0.16, h * 0.94, d + 0.018 * S, 0.042 * S, 2, 2.45);
      for (const [ri, rx] of [[1, -w * 0.34], [2, 0], [3, w * 0.34]]) {
        const rib = makeMesh(`${namePrefix}_flake_${ri}`, ribGeo, ri === 2 ? matStrawDark : matStraw);
        rib.position.set(rx, yBot + h * 0.5, 0);
        rib.rotation.z = (rand() - 0.5) * 0.04;
        parent.add(rib);
      }
      ribGeo.dispose();
    }

    for (const [ti, sx] of [['l', -1], ['r', 1]]) {
      addTwineLoopRect(parent, `${namePrefix}_twine_${ti}`, sx * w * 0.27, yBot, h, d);
    }

    return bodyMesh;
  };

  // Grounding timber skids or chocks (flat on y = 0)
  const skidLen = baleStyle === 'round_roll' ? L.rollW * 0.88 : L.baleW * 0.90;
  const skidW = baleStyle === 'round_roll' ? 0.075 * S : 0.088 * S;
  const skidH = baleStyle === 'round_roll' ? 0.056 * S : L.dunnageH;
  const skidZ = baleStyle === 'round_roll' ? L.rRoll * 0.58 : L.baleD * 0.33;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidLen, skidH, skidW, 0.012 * S, 2, 2.6));
  for (const [si, sz] of [['f', 1], ['b', -1]]) {
    const skid = markNamedPart(makeMesh(`bale_skid_${si}`, skidGeo, matWood));
    skid.position.set(0, skidH * 0.5, sz * skidZ);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // Ground straw scatter puffs resting flat on y = 0
  const scatterGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 7, amp: 0.18, freq: 3.4, scaleX: 1.45, scaleY: 0.32, scaleZ: 1.15, seed: 19 });
  for (const [gi, gx, gz, gyRot] of [
    [1, -L.baleW * 0.36, L.baleD * 0.44, 0.4],
    [2, L.baleW * 0.32, -L.baleD * 0.42, -0.7]
  ]) {
    const puff = makeMesh(`ground_straw_puff_${gi}`, scatterGeo, matStrawDark);
    puff.position.set(gx, 0.032 * S, gz);
    puff.rotation.y = gyRot;
    animGroup.add(puff);
  }
  scatterGeo.dispose();

  let tagHostPos = [L.baleW * 0.27, L.baleBaseY + L.baleH * 0.48, L.baleD * 0.5 + 0.014 * S];
  let lanternPos = [L.baleW * 0.26, L.topY - 0.010 * S, 0.02 * S];
  let pitchforkPos = [-L.baleW * 0.26, L.topY + 0.055 * S, -0.04 * S];

  if (baleStyle === 'round_roll') {
    const halfRW = L.rollW * 0.5;
    const rollProfile = [
      [0, -halfRW],
      [L.rRoll * 0.90, -halfRW],
      [L.rRoll * 0.98, -halfRW * 0.84],
      [L.rRoll * 1.02, -halfRW * 0.35],
      [L.rRoll * 1.03, 0],
      [L.rRoll * 1.02, halfRW * 0.35],
      [L.rRoll * 0.98, halfRW * 0.84],
      [L.rRoll * 0.90, halfRW],
      [0, halfRW]
    ];
    const rollGeo = makeLatheProfile(rollProfile, 26, null, 45);
    const rollMesh = markNamedPart(makeMesh('hay_roll_body', rollGeo, matStraw));
    rollMesh.rotation.z = -Math.PI * 0.5;
    rollMesh.position.set(0, L.rollCenterY, 0);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    // Spiral rolled-straw relief coils on both ends
    for (const [ei, sx] of [['l', -1], ['r', 1]]) {
      const spiralPts = [];
      for (let k = 0; k <= 18; k++) {
        const t = k / 18;
        const ang = t * Math.PI * 3.8;
        const rad = (0.045 + t * 0.255) * S;
        spiralPts.push([sx * (halfRW + 0.006 * S), L.rollCenterY + Math.sin(ang) * rad, Math.cos(ang) * rad]);
      }
      const spiralGeo = makeTaperedTube(spiralPts, 0.012 * S, 24, 6);
      const spiralMesh = makeMesh(`hay_roll_swirl_${ei}`, spiralGeo, matStrawDark);
      animGroup.add(spiralMesh);
      spiralGeo.dispose();
    }

    // Circumferential twine rings + clasps
    for (const [ti, sx] of [['l', -1], ['r', 1]]) {
      const xPos = sx * L.rollW * 0.28;
      const ringPts = [];
      for (let k = 0; k < 16; k++) {
        const ang = (k / 16) * Math.PI * 2;
        const rLoop = L.rRoll * 1.025;
        ringPts.push([xPos, L.rollCenterY + Math.sin(ang) * rLoop, Math.cos(ang) * rLoop]);
      }
      const ringGeo = makeTaperedTube(ringPts, L.rTwine, 28, 8, {
        closed: true,
        profile: 'strap',
        aspect: 1.5,
        normalHint: [1, 0, 0]
      });
      const ringMesh = markNamedPart(makeMesh(`roll_twine_${ti}`, ringGeo, matTwine));
      animGroup.add(ringMesh);
      ringGeo.dispose();

      const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.8));
      const claspMesh = makeMesh(`roll_clasp_${ti}`, claspGeo, matBrass);
      claspMesh.position.set(xPos, L.rollCenterY + 0.04 * S, L.rRoll * 1.025 + 0.008 * S);
      animGroup.add(claspMesh);
      claspGeo.dispose();
    }

    tagHostPos = [L.rollW * 0.28, L.rollCenterY - 0.05 * S, L.rRoll * 1.025 + 0.012 * S];
    lanternPos = [L.rollW * 0.22, L.topY - 0.014 * S, 0];
    pitchforkPos = [-L.rollW * 0.24, L.topY + 0.045 * S, -0.02 * S];
  } else if (baleStyle === 'stacked_pair') {
    addRectangularBaleBlock(animGroup, 'hay_lower', L.baleW, L.baleH, L.baleD, L.baleBaseY, true);

    const upperGroup = makeGroup('hay_upper_group');
    upperGroup.position.set(-0.04 * S, 0, 0.01 * S);
    upperGroup.rotation.y = 0.22;
    animGroup.add(upperGroup);
    addRectangularBaleBlock(upperGroup, 'hay_upper', L.upperW, L.upperH, L.upperD, L.upperBaseY, true);

    tagHostPos = [L.baleW * 0.27, L.baleBaseY + L.baleH * 0.48, L.baleD * 0.5 + 0.014 * S];
    lanternPos = [L.upperW * 0.20, L.topY - 0.012 * S, 0.03 * S];
    pitchforkPos = [-L.upperW * 0.26, L.topY + 0.05 * S, -0.04 * S];
  } else {
    addRectangularBaleBlock(animGroup, 'hay_main', L.baleW, L.baleH, L.baleD, L.baleBaseY, true);
  }

  // Tertiary sculpted straw tufts poking asymmetrically from corners, back-3/4, and top seams
  const tuftDefs = baleStyle === 'round_roll'
    ? [
        [-L.rollW * 0.44, L.rollCenterY + 0.16 * S, 0.18 * S, [-0.14, 0.06, 0.08]],
        [L.rollW * 0.44, L.rollCenterY - 0.08 * S, -0.20 * S, [0.15, -0.02, -0.09]],
        [-L.rollW * 0.18, L.rollCenterY + L.rRoll * 0.88, -0.14 * S, [-0.05, 0.09, -0.08]],
        [L.rollW * 0.14, L.rollCenterY + L.rRoll * 0.85, 0.16 * S, [0.06, 0.08, 0.09]],
        [-L.rollW * 0.42, L.rollCenterY - 0.12 * S, 0.16 * S, [-0.13, -0.03, 0.07]],
        [L.rollW * 0.42, L.rollCenterY + 0.12 * S, -0.18 * S, [0.14, 0.05, -0.08]]
      ]
    : [
        [-L.baleW * 0.46, L.baleBaseY + L.baleH * 0.78, L.baleD * 0.34, [-0.12, 0.05, 0.08]],
        [L.baleW * 0.46, L.baleBaseY + L.baleH * 0.34, L.baleD * 0.36, [0.13, -0.02, 0.07]],
        [-L.baleW * 0.44, L.baleBaseY + L.baleH * 0.65, -L.baleD * 0.36, [-0.11, 0.04, -0.09]],
        [L.baleW * 0.45, L.baleBaseY + L.baleH * 0.80, -L.baleD * 0.32, [0.12, 0.06, -0.08]],
        [-L.baleW * 0.10, L.baleBaseY + L.baleH * 0.90, -L.baleD * 0.42, [-0.04, 0.07, -0.10]],
        [L.baleW * 0.12, L.baleBaseY + L.baleH * 0.88, L.baleD * 0.42, [0.05, 0.06, 0.09]]
      ];

  for (const [idx, [tx, ty, tz, dir]] of tuftDefs.entries()) {
    const mid = [tx + dir[0] * 0.55 * S, ty + dir[1] * 0.55 * S, tz + dir[2] * 0.55 * S];
    const tip = [tx + dir[0] * S, ty + dir[1] * S, tz + dir[2] * S];
    const tuftGeo = makeTaperedTube([[tx, ty, tz], mid, tip], [0.024 * S, 0.015 * S, 0.005 * S], 8, 6);
    const tuft = makeMesh(`hay_straw_tuft_${idx + 1}`, tuftGeo, idx % 2 === 0 ? matStraw : matStrawDark);
    animGroup.add(tuft);
    tuftGeo.dispose();
  }

  // Wooden harvest grade tag plaque + 256x128 canvas decal
  const tagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.105 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const tagBoard = markNamedPart(makeMesh('harvest_tag_board', tagBoardGeo, matWood));
  tagBoard.position.set(tagHostPos[0], tagHostPos[1], tagHostPos[2]);
  tagBoard.rotation.z = -0.08;
  animGroup.add(tagBoard);
  tagBoardGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E3C3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ribbonHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = ribbonHex;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.06 });
  mountSurfaceDecal('harvest_tag_label', tagBoard, matTagDecal, [0.155 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional Hero Asymmetric Accents: Farm Pitchfork + Brass Barn Lantern
  if (hasPitchforkAndLantern) {
    // 1. Pitchfork stabbed diagonally into upper-left bale
    const forkGroup = makeGroup('farm_pitchfork_group');
    forkGroup.position.set(pitchforkPos[0], pitchforkPos[1], pitchforkPos[2]);
    forkGroup.rotation.set(-0.20, 0.32, 0.30);
    animGroup.add(forkGroup);

    const handleGeo = makeLatheProfile([
      [0, 0.02 * S],
      [L.rHandle, 0.02 * S],
      [L.rHandle * 0.94, 0.45 * S],
      [L.rHandle * 1.06, 0.88 * S],
      [L.rHandle * 0.85, 0.94 * S],
      [0, 0.95 * S]
    ], 12);
    const handleMesh = markNamedPart(makeMesh('pitchfork_handle', handleGeo, matWood));
    forkGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.02 * S],
      [L.rHandle * 1.32, -0.02 * S],
      [L.rHandle * 1.24, 0.08 * S],
      [0, 0.08 * S]
    ], 12);
    const ferruleMesh = makeMesh('pitchfork_ferrule', ferruleGeo, matIron);
    forkGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.8));
    const headMesh = makeMesh('pitchfork_head', headGeo, matIron);
    headMesh.position.set(0, -0.02 * S, 0);
    forkGroup.add(headMesh);
    headGeo.dispose();

    for (const [fi, fx] of [[1, -0.09 * S], [2, 0], [3, 0.09 * S]]) {
      const tinePts = [
        [fx, -0.015 * S, 0],
        [fx, -0.13 * S, 0.018 * S],
        [fx, -0.25 * S, 0.006 * S]
      ];
      const tineGeo = makeTaperedTube(tinePts, [L.rTine, L.rTine * 0.78, L.rTine * 0.25], 10, 6);
      const tineMesh = makeMesh(`pitchfork_tine_${fi}`, tineGeo, matIron);
      forkGroup.add(tineMesh);
      tineGeo.dispose();
    }

    // 2. Brass Barn Lantern seated cleanly on top-right of the bale
    const lanternGroup = makeGroup('barn_lantern_group');
    lanternGroup.position.set(lanternPos[0], lanternPos[1], lanternPos[2]);
    lanternGroup.rotation.y = -0.35;
    animGroup.add(lanternGroup);

    const lBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.15, 0],
      [L.rLantern * 1.05, 0.055 * S],
      [L.rLantern * 0.78, 0.072 * S],
      [0, 0.072 * S]
    ], 16);
    const lBase = markNamedPart(makeMesh('lantern_base', lBaseGeo, matBrass));
    lanternGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0.068 * S],
      [L.rLantern * 0.72, 0.068 * S],
      [L.rLantern * 0.88, 0.13 * S],
      [L.rLantern * 0.70, 0.195 * S],
      [0, 0.195 * S]
    ], 16);
    const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
    lanternGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCoreGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5 });
    const lCore = markNamedPart(makeMesh('lantern_flame_core', lCoreGeo, matGlow, false));
    lCore.position.set(0, 0.125 * S, 0);
    lanternGroup.add(lCore);
    lCoreGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0.19 * S],
      [L.rLantern * 1.08, 0.19 * S],
      [L.rLantern * 0.85, 0.23 * S],
      [L.rLantern * 0.42, 0.255 * S],
      [0, 0.265 * S]
    ], 16);
    const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
    lanternGroup.add(lCap);
    lCapGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + 0.3;
      const rG = L.rLantern * 0.96;
      makeStrutBetween(
        `lantern_guard_${k + 1}`,
        [Math.cos(ang) * rG, 0.055 * S, Math.sin(ang) * rG],
        [Math.cos(ang) * rG * 0.92, 0.20 * S, Math.sin(ang) * rG * 0.92],
        0.0055 * S,
        matIron,
        { parent: lanternGroup, embed: 0.012 * S, radialSeg: 6 }
      );
    }

    const bailPts = [
      [-L.rLantern * 0.42, 0.245 * S, 0],
      [-L.rLantern * 0.36, 0.305 * S, 0],
      [0, 0.325 * S, 0],
      [L.rLantern * 0.36, 0.305 * S, 0],
      [L.rLantern * 0.42, 0.245 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 12, 6);
    const bailMesh = makeMesh('lantern_bail_handle', bailGeo, matIron);
    lanternGroup.add(bailMesh);
    bailGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.baleBaseY + L.baleH * 0.5, L.baleD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_hay_bale',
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