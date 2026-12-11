// Asset: rectangular_hay_bale | Pack: farm | OpenPoly3D V1.0 Recipe
// Compressed multi-flake rectangular hay bale with baling twine, straw tufts, harvest tag, and optional farm accents.

export const meta = {
  id: 'rectangular_hay_bale',
  name: 'Rectangular Hay Bale',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'stackable_prop', 'farm_resource', 'customizable_colorway'],
  sceneTags: ['farm', 'hay', 'bale', 'straw', 'harvest', 'rural', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hay bale for stacking additional bales, lanterns, or small farm props',
    side_prop: 'Right-end flank anchor for leaning farm tools or small crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'sun_bleached', 'autumn_clover']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    twineCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasFarmAccents: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Harvest Bale',
      values: { colorway: 'golden_harvest', accentColor: '', baleLength: 1.04, twineCount: 2, hasFarmAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stackable Bale',
      values: { colorway: 'sun_bleached', accentColor: '', baleLength: 0.80, twineCount: 2, hasFarmAccents: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Triple-Bound Bale',
      values: { colorway: 'autumn_clover', accentColor: '', baleLength: 1.30, twineCount: 3, hasFarmAccents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Barn Bale',
      values: { colorway: 'golden_harvest', accentColor: '#FF9E2C', baleLength: 1.08, twineCount: 3, hasFarmAccents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Sun-Bleached Bale',
      values: { colorway: 'sun_bleached', accentColor: '#C93B4B', baleLength: 1.16, twineCount: 2, hasFarmAccents: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_barn_lantern',
    'farm_pitchfork',
    'round_hay_bale',
    'wooden_wheelbarrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'sun_bleached', 'autumn_clover'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baleLength = clamp(options.baleLength, 0.80, 1.30, 1.04);
  const twineCount = clampInt(options.twineCount, 2, 3, 2);
  const hasFarmAccents = options.hasFarmAccents !== undefined ? Boolean(options.hasFarmAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, baleLength, twineCount, hasFarmAccents, nightMode, scale: scaleVal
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
      hayMain: '#DFB14B',
      hayAlt: '#C99636',
      hayDeep: '#A87726',
      twine: '#8B5A32',
      wood: '#7A4E2A',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    sun_bleached: {
      hayMain: '#E8CFA0',
      hayAlt: '#D6B67D',
      hayDeep: '#B39058',
      twine: '#9C6B3F',
      wood: '#855834',
      iron: '#424954',
      brass: '#D9AE5B',
      glow: '#FFAE42'
    },
    autumn_clover: {
      hayMain: '#C99B3B',
      hayAlt: '#9C8D3E',
      hayDeep: '#846A28',
      twine: '#6E4726',
      wood: '#663E20',
      iron: '#363C45',
      brass: '#CC9842',
      glow: '#FF8C2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baleW = baleLength * S;
  const baleH = 0.46 * S;
  const baleD = 0.56 * S;
  const flakeCount = twineCount + 1;
  const seamGap = 0.010 * S;
  const flakeW = (baleW - seamGap * (flakeCount - 1)) / flakeCount;
  const rTwine = 0.011 * S;
  const rLantern = 0.072 * S;
  const lanternH = 0.21 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.3);

  const L = strictLayout({
    S, baleW, baleH, baleD, flakeCount, seamGap, flakeW,
    rTwine, rLantern, lanternH, smoothVal, twineCount, hasFarmAccents
  });

  const matHayMain = makeMat('mat_hay_primary', 'primary_surface', {
    color: pal.hayMain, roughness: 0.88, metalness: 0.02,
    microKind: 'woven_basket', aoBottom: 0.58, aoTop: 1.04
  });
  const matHayAlt = makeMat('mat_hay_flake_alt', 'secondary_trim', {
    color: pal.hayAlt, roughness: 0.86, metalness: 0.02,
    microKind: 'woven_basket', aoBottom: 0.56, aoTop: 1.03
  });
  const matHayDeep = makeMat('mat_hay_core', 'secondary_trim', {
    color: pal.hayDeep, roughness: 0.90, metalness: 0.01,
    microKind: 'woven_basket', aoBottom: 0.52, aoTop: 0.98
  });
  const matTwine = makeMat('mat_bale_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.82, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_hook_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_farm_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hay_primary) matByName.mat_hay_primary.color.set(p.hayMain);
    if (matByName.mat_hay_flake_alt) matByName.mat_hay_flake_alt.color.set(p.hayAlt);
    if (matByName.mat_hay_core) matByName.mat_hay_core.color.set(p.hayDeep);
    if (matByName.mat_bale_twine) matByName.mat_bale_twine.color.set(p.twine);
    if (matByName.mat_hook_wood) matByName.mat_hook_wood.color.set(p.wood);
    if (matByName.mat_farm_iron) matByName.mat_farm_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Recessed inner compressed core bridging all flakes seamlessly (no gaps, no coplanar overlap)
  const coreGeo = makeRoundedBox(
    L.baleW - 0.07 * S,
    L.baleH - 0.036 * S,
    L.baleD - 0.036 * S,
    0.042 * S,
    2,
    L.smoothVal,
    0.96
  );
  const coreMesh = markNamedPart(makeMesh('hay_bale_core', coreGeo, matHayDeep));
  coreMesh.position.set(0, L.baleH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Primary segmented compressed hay flakes along X with natural micro-variation
  const seamXs = [];
  for (let i = 0; i < L.flakeCount; i++) {
    const cx = -L.baleW * 0.5 + L.flakeW * 0.5 + i * (L.flakeW + L.seamGap);
    if (i < L.flakeCount - 1) {
      seamXs.push(cx + L.flakeW * 0.5 + L.seamGap * 0.5);
    }
    const hVar = 1 + (rand() - 0.5) * 0.035;
    const dVar = 1 + (rand() - 0.5) * 0.032;
    const flakeGeo = makeRoundedBox(
      L.flakeW,
      L.baleH * hVar,
      L.baleD * dVar,
      0.056 * S,
      2,
      L.smoothVal,
      0.955
    );
    const flakeMat = i % 2 === 0 ? matHayMain : matHayAlt;
    const flakeMesh = markNamedPart(makeMesh(`hay_flake_${i + 1}`, flakeGeo, flakeMat));
    flakeMesh.position.set(cx, L.baleH * hVar * 0.5, (rand() - 0.5) * 0.008 * S);
    flakeMesh.rotation.set(
      (rand() - 0.5) * 0.025,
      (rand() - 0.5) * 0.022,
      (rand() - 0.5) * 0.022
    );
    animGroup.add(flakeMesh);
    flakeGeo.dispose();
  }

  // 3. Sculpted compressed straw end-caps on -X and +X faces
  for (const [endIdx, sgn] of [[1, -1], [2, 1]]) {
    const capGeo = makeSmoothBlob(L.baleH * 0.44, {
      wSeg: 12,
      hSeg: 8,
      amp: 0.09,
      freq: 3.4,
      scaleX: 0.34,
      scaleY: 0.94,
      scaleZ: 1.12,
      seed: 19 + endIdx * 7
    });
    const capMesh = markNamedPart(makeMesh(`hay_end_bolster_${sgn > 0 ? 'l' : 'r'}`, capGeo, matHayAlt));
    capMesh.position.set(sgn * (L.baleW * 0.5 - 0.024 * S), L.baleH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 4. Longitudinal straw-stalk bundle ridges across front (+Z), back (-Z), and top (+Y)
  const ridgeSpecs = [
    { name: 'hay_ridge_front_low', y: L.baleH * 0.28, z: L.baleD * 0.5 - 0.010 * S, nh: [0, 0, 1] },
    { name: 'hay_ridge_front_high', y: L.baleH * 0.72, z: L.baleD * 0.5 - 0.016 * S, nh: [0, 0, 1] },
    { name: 'hay_ridge_back_low', y: L.baleH * 0.30, z: -(L.baleD * 0.5 - 0.010 * S), nh: [0, 0, -1] },
    { name: 'hay_ridge_back_high', y: L.baleH * 0.70, z: -(L.baleD * 0.5 - 0.016 * S), nh: [0, 0, -1] },
    { name: 'hay_ridge_top_front', y: L.baleH - 0.012 * S, z: L.baleD * 0.22, nh: [0, 1, 0] },
    { name: 'hay_ridge_top_back', y: L.baleH - 0.012 * S, z: -L.baleD * 0.22, nh: [0, 1, 0] }
  ];
  for (let ri = 0; ri < ridgeSpecs.length; ri++) {
    const rs = ridgeSpecs[ri];
    const pts = [];
    const segs = 5;
    for (let k = 0; k <= segs; k++) {
      const t = k / segs;
      const rx = -L.baleW * 0.45 + t * L.baleW * 0.90;
      const wobY = (rand() - 0.5) * 0.016 * S;
      const wobZ = (rand() - 0.5) * 0.014 * S;
      pts.push([rx, rs.y + wobY, rs.z + wobZ]);
    }
    const rGeo = makeTaperedTube(pts, [0.012 * S, 0.022 * S, 0.020 * S, 0.022 * S, 0.012 * S], 14, 6, {
      profile: 'ribbon',
      aspect: 0.55,
      normalHint: rs.nh
    });
    const rMesh = makeMesh(rs.name, rGeo, ri % 2 === 0 ? matHayMain : matHayAlt);
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  // 5. Cinched baling twine straps, knots, and trailing twine tails at each seam
  const halfD = L.baleD * 0.5 - 0.004 * S;
  const topY = L.baleH - 0.004 * S;
  const botY = 0.016 * S;
  const bevelOff = 0.042 * S;

  for (let ti = 0; ti < seamXs.length; ti++) {
    const tx = seamXs[ti];
    const loopPts = [
      [tx, topY, -halfD + bevelOff],
      [tx, topY + 0.004 * S, 0],
      [tx, topY, halfD - bevelOff],
      [tx, topY - bevelOff, halfD],
      [tx, L.baleH * 0.5, halfD + 0.003 * S],
      [tx, botY + bevelOff, halfD],
      [tx, botY, halfD - bevelOff],
      [tx, botY, 0],
      [tx, botY, -halfD + bevelOff],
      [tx, botY + bevelOff, -halfD],
      [tx, L.baleH * 0.5, -halfD - 0.003 * S],
      [tx, topY - bevelOff, -halfD]
    ];
    const loopGeo = makeTaperedTube(loopPts, L.rTwine, 28, 6, {
      closed: true,
      profile: 'strap',
      aspect: 0.65,
      normalHint: [1, 0, 0]
    });
    const loopMesh = markNamedPart(makeMesh(`bale_twine_loop_${ti + 1}`, loopGeo, matTwine));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const knotGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 31 + ti * 5
    });
    const knotMesh = makeMesh(`bale_twine_knot_${ti + 1}`, knotGeo, matTwine);
    knotMesh.position.set(tx, topY + 0.006 * S, halfD * 0.52);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tailPts = [
        [tx, topY + 0.004 * S, halfD * 0.52],
        [tx + sgn * 0.032 * S, topY + 0.012 * S, halfD * 0.62],
        [tx + sgn * 0.064 * S, topY - 0.002 * S, halfD * 0.72]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.007 * S, 0.003 * S], 6, 5);
      const tailMesh = makeMesh(`bale_twine_tail_${ti + 1}_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matTwine);
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }
  }

  // 6. Protruding loose straw tufts embedded into corners, flanks, and seams for organic silhouette
  const tuftAnchors = [
    { p0: [-L.baleW * 0.44, L.baleH * 0.78, L.baleD * 0.42], dir: [-0.08, 0.06, 0.07] },
    { p0: [-L.baleW * 0.42, L.baleH * 0.34, L.baleD * 0.44], dir: [-0.07, -0.02, 0.08] },
    { p0: [L.baleW * 0.44, L.baleH * 0.72, L.baleD * 0.42], dir: [0.09, 0.05, 0.06] },
    { p0: [L.baleW * 0.43, L.baleH * 0.32, -L.baleD * 0.42], dir: [0.08, 0.02, -0.08] },
    { p0: [-L.baleW * 0.44, L.baleH * 0.68, -L.baleD * 0.42], dir: [-0.08, 0.05, -0.07] },
    { p0: [0.04 * S, L.baleH * 0.90, L.baleD * 0.14], dir: [0.05, 0.08, 0.05] },
    { p0: [-0.14 * S, L.baleH * 0.90, -L.baleD * 0.16], dir: [-0.05, 0.08, -0.04] },
    { p0: [0.18 * S, L.baleH * 0.54, -L.baleD * 0.44], dir: [0.04, 0.04, -0.09] },
    { p0: [-0.22 * S, L.baleH * 0.48, L.baleD * 0.44], dir: [-0.03, 0.03, 0.09] }
  ];
  for (let i = 0; i < tuftAnchors.length; i++) {
    const a = tuftAnchors[i];
    const p0 = a.p0;
    const dx = a.dir[0] * S;
    const dy = a.dir[1] * S;
    const dz = a.dir[2] * S;
    const p1 = [p0[0] + dx * 0.55, p0[1] + dy * 0.68, p0[2] + dz * 0.55];
    const p2 = [p0[0] + dx, p0[1] + dy * 0.85, p0[2] + dz];
    const tuftGeo = makeTaperedTube([p0, p1, p2], [0.015 * S, 0.010 * S, 0.0025 * S], 6, 5, {
      profile: 'ribbon',
      aspect: 0.6
    });
    const tuftMesh = makeMesh(`hay_straw_tuft_${i + 1}`, tuftGeo, i % 2 === 0 ? matHayMain : matHayAlt);
    animGroup.add(tuftMesh);
    tuftGeo.dispose();
  }

  // 7. Ground-settled scattered straw clumps hugging the base corners (strictly y >= 0)
  const scatterSpots = [
    [-L.baleW * 0.38, L.baleD * 0.50, 0.09 * S],
    [L.baleW * 0.34, L.baleD * 0.49, 0.08 * S],
    [-L.baleW * 0.28, -L.baleD * 0.49, 0.085 * S]
  ];
  for (let si = 0; si < scatterSpots.length; si++) {
    const [sx, sz, sr] = scatterSpots[si];
    const scGeo = makeSmoothBlob(sr, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.6, scaleX: 1.45, scaleY: 0.28, scaleZ: 0.95, seed: 53 + si * 9
    });
    const scMesh = makeMesh(`hay_ground_scatter_${si + 1}`, scGeo, si % 2 === 0 ? matHayAlt : matHayMain);
    scMesh.position.set(sx, sr * 0.26, sz);
    scMesh.rotation.y = (rand() - 0.5) * 0.8;
    animGroup.add(scMesh);
    scGeo.dispose();
  }

  // 8. Wooden harvest bale tag tucked under front-right twine with 512px decal
  const tagX = seamXs[seamXs.length - 1] + 0.065 * S;
  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.092 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const tagPlate = markNamedPart(makeMesh('bale_harvest_tag', tagPlateGeo, matWood));
  tagPlate.position.set(tagX, L.baleH * 0.56, L.baleD * 0.5 + 0.004 * S);
  tagPlate.rotation.z = -0.07;
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_bale_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E6C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.36, w - 56);
    ctx2d.fillStyle = '#3B6E3B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('FARM HAY', w * 0.5, h * 0.70, w - 56);
  }, { width: 256, height: 160, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('bale_harvest_tag_decal', tagPlate, matTagDecal, [0.132 * S, 0.076 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Optional Hero Asymmetric Farm Accents: Cozy Brass Barn Lantern (-X) + Forged Hay Hook (+X)
  if (L.hasFarmAccents) {
    const lx = -L.baleW * 0.28;
    const ly = L.baleH - 0.012 * S;
    const lz = -0.03 * S;

    const lBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.05, 0],
      [L.rLantern * 1.02, 0.024 * S],
      [L.rLantern * 0.76, 0.044 * S],
      [0, 0.044 * S]
    ], 14);
    const lBase = markNamedPart(makeMesh('barn_lantern_base', lBaseGeo, matBrass));
    lBase.position.set(lx, ly, lz);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lCoreGeo = makeLatheProfile([
      [0, 0.040 * S],
      [L.rLantern * 0.62, 0.040 * S],
      [L.rLantern * 0.68, 0.095 * S],
      [L.rLantern * 0.56, 0.148 * S],
      [0, 0.148 * S]
    ], 14);
    const lCore = markNamedPart(makeMesh('barn_lantern_glow_core', lCoreGeo, matGlow, false));
    lCore.position.set(lx, ly, lz);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0.144 * S],
      [L.rLantern * 1.08, 0.144 * S],
      [L.rLantern * 0.78, 0.178 * S],
      [L.rLantern * 0.34, 0.204 * S],
      [0, L.lanternH]
    ], 14);
    const lCap = markNamedPart(makeMesh('barn_lantern_cap', lCapGeo, matBrass));
    lCap.position.set(lx, ly, lz);
    animGroup.add(lCap);
    lCapGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) / 2 + Math.PI / 4;
      const rx = Math.cos(ang) * L.rLantern * 0.84;
      const rz = Math.sin(ang) * L.rLantern * 0.84;
      makeStrutBetween(
        `barn_lantern_bar_${ci + 1}`,
        [lx + rx, ly + 0.030 * S, lz + rz],
        [lx + rx, ly + 0.152 * S, lz + rz],
        0.0065 * S,
        matIron,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }

    const bailPts = [
      [lx - L.rLantern * 0.56, ly + 0.184 * S, lz],
      [lx - L.rLantern * 0.42, ly + L.lanternH + 0.048 * S, lz],
      [lx, ly + L.lanternH + 0.068 * S, lz],
      [lx + L.rLantern * 0.42, ly + L.lanternH + 0.048 * S, lz],
      [lx + L.rLantern * 0.56, ly + 0.184 * S, lz]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 10, 6);
    const bailMesh = makeMesh('barn_lantern_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // Forged Iron Hay Bale Hook embedded into the opposite (+X) top-right flank
    const hx = L.baleW * 0.30;
    const hy = L.baleH + 0.052 * S;
    const hz = 0.08 * S;
    const handleGeo = makeLatheProfile([
      [0, -0.072 * S],
      [0.015 * S, -0.068 * S],
      [0.020 * S, -0.032 * S],
      [0.018 * S, 0],
      [0.020 * S, 0.032 * S],
      [0.015 * S, 0.068 * S],
      [0, 0.072 * S]
    ], 12);
    const handleMesh = markNamedPart(makeMesh('hay_hook_handle', handleGeo, matWood));
    handleMesh.position.set(hx, hy, hz);
    handleMesh.rotation.set(0.24, 0.32, Math.PI * 0.5);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const hookPts = [
      [hx, hy, hz],
      [hx + 0.014 * S, hy - 0.048 * S, hz + 0.018 * S],
      [hx + 0.028 * S, hy - 0.092 * S, hz + 0.006 * S],
      [hx + 0.008 * S, hy - 0.118 * S, hz - 0.034 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.009 * S, 0.0085 * S, 0.007 * S, 0.003 * S], 12, 8);
    const hookMesh = markNamedPart(makeMesh('hay_hook_prong', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.baleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_prop', animGroup, [L.baleW * 0.5 + 0.02 * S, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_hay_bale_main',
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