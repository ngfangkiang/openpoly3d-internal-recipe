// Asset: bakery_flour_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi artisan flour sack with rolled-open/tied-closed mouth,
// wheat stencil decal, hanging wax-sealed mill tag, wooden scoop, and flour spill.

export const meta = {
  id: 'bakery_flour_sack',
  name: 'Bakery Flour Sack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['bakery', 'flour', 'sack', 'cooking', 'baking', 'crafting', 'kitchen', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top flour mound cavity for resting a wooden scoop, measuring cup, or small bakery prop',
    top_stack: 'Upper shoulder or tied crown for stacking a small kitchen item or bakery prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_burlap',
      options: ['natural_burlap', 'cream_linen', 'rustic_rye']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    mouthStyle: {
      type: 'select',
      group: 'structure',
      default: 'rolled_open',
      options: ['rolled_open', 'tied_closed']
    },
    hasScoopAndSpill: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Open Mill Flour Sack',
      values: {
        colorway: 'natural_burlap',
        accentColor: '',
        sackFullness: 1.0,
        mouthStyle: 'rolled_open',
        hasScoopAndSpill: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Tied Linen Sack',
      values: {
        colorway: 'cream_linen',
        accentColor: '',
        sackFullness: 0.80,
        mouthStyle: 'tied_closed',
        hasScoopAndSpill: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Rustic Rye Sack',
      values: {
        colorway: 'rustic_rye',
        accentColor: '',
        sackFullness: 1.20,
        mouthStyle: 'rolled_open',
        hasScoopAndSpill: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Hearthlight Bakery Sack',
      values: {
        colorway: 'natural_burlap',
        accentColor: '#FF9E2C',
        sackFullness: 1.04,
        mouthStyle: 'rolled_open',
        hasScoopAndSpill: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tied Cream Pantry Sack',
      values: {
        colorway: 'cream_linen',
        accentColor: '#C93B4B',
        sackFullness: 1.12,
        mouthStyle: 'tied_closed',
        hasScoopAndSpill: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_rolling_pin',
    'artisan_bread_basket',
    'stone_hearth_oven',
    'bakery_ingredient_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
    makeBeveledExtrude, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_burlap', 'cream_linen', 'rustic_rye'], 'natural_burlap');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.78, 1.22, 1.0);
  const mouthStyle = pick(options.mouthStyle, ['rolled_open', 'tied_closed'], 'rolled_open');
  const hasScoopAndSpill = options.hasScoopAndSpill !== undefined ? Boolean(options.hasScoopAndSpill) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, mouthStyle, hasScoopAndSpill, nightMode, scale: scaleVal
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
    natural_burlap: {
      cloth: '#C9A87C',
      trim: '#A88254',
      flour: '#FAF6EE',
      twine: '#8C6239',
      wood: '#A67244',
      wheat: '#E4B84D',
      brass: '#D4A24C',
      seal: '#C93B4B',
      stencilInk: '#5E3820'
    },
    cream_linen: {
      cloth: '#E9DFCC',
      trim: '#CBBBA0',
      flour: '#FFFDF8',
      twine: '#967048',
      wood: '#9C6B3F',
      wheat: '#E8BE54',
      brass: '#D9AA52',
      seal: '#2F6FD6',
      stencilInk: '#3B4D6B'
    },
    rustic_rye: {
      cloth: '#9E7B56',
      trim: '#7D5C3B',
      flour: '#F2E8D5',
      twine: '#6B4828',
      wood: '#7E502C',
      wheat: '#D9A73E',
      brass: '#C99640',
      seal: '#D96B27',
      stencilInk: '#3E2614'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_burlap;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const ovalX = 1.10;
  const ovalZ = 0.88;
  const bodyH = (0.58 + (sackFullness - 1.0) * 0.14) * S;
  const rBase = 0.195 * (0.92 + sackFullness * 0.08) * S;
  const rBelly = 0.245 * (0.86 + sackFullness * 0.14) * S;
  const rMid = 0.220 * (0.88 + sackFullness * 0.12) * S;
  const rNeck = (mouthStyle === 'rolled_open' ? 0.168 : 0.095) * (0.90 + sackFullness * 0.10) * S;
  const collarY = bodyH * 0.86;
  const rCollarTube = 0.036 * S;
  const rRope = 0.014 * S;
  const isRolledOpen = mouthStyle === 'rolled_open' ? 1 : 0;

  const L = strictLayout({
    S, ovalX, ovalZ, bodyH, rBase, rBelly, rMid, rNeck,
    collarY, rCollarTube, rRope, isRolledOpen
  });

  const matCloth = makeMat('mat_sack_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sack_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matFlour = makeMat('mat_flour_powder', 'primary_surface', {
    color: pal.flour,
    roughness: 0.92,
    metalness: 0.0,
    aoMode: 'warm',
    aoBottom: 0.86,
    aoTop: 1.02
  });
  const matTwine = makeMat('mat_twine_rope', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_scoop_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matWheat = makeMat('mat_wheat_gold', 'secondary_trim', {
    color: pal.wheat,
    roughness: 0.62,
    metalness: 0.05
  });
  const matTagPaper = makeMat('mat_tag_paper', 'primary_surface', {
    color: '#F6ECD7',
    roughness: 0.78,
    metalness: 0.01
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSeal = makeMat('mat_seal_wax', 'emissive_core', {
    color: sealHex,
    roughness: 0.18,
    metalness: 0.12,
    emissive: sealHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: sealHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_burlap;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sack_cloth) matByName.mat_sack_cloth.color.set(p.cloth);
    if (matByName.mat_sack_trim) matByName.mat_sack_trim.color.set(p.trim);
    if (matByName.mat_flour_powder) matByName.mat_flour_powder.color.set(p.flour);
    if (matByName.mat_twine_rope) matByName.mat_twine_rope.color.set(p.twine);
    if (matByName.mat_scoop_wood) matByName.mat_scoop_wood.color.set(p.wood);
    if (matByName.mat_wheat_gold) matByName.mat_wheat_gold.color.set(p.wheat);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_seal_wax) {
      matByName.mat_seal_wax.color.set(sHex);
      setDayEmissive(matByName.mat_seal_wax, sHex, 0.08);
      setNightEmissive(matByName.mat_seal_wax, rHex(applied.accentColor, '#FF9E2C'), 1.25);
    }
  });

  // 1. Primary Plump Sack Body (Watertight Oval Lathe)
  const bodyProfile = mouthStyle === 'rolled_open'
    ? [
      [0, 0],
      [L.rBase * 0.84, 0],
      [L.rBase * 1.02, L.bodyH * 0.05],
      [L.rBelly * 0.98, L.bodyH * 0.16],
      [L.rBelly * 1.02, L.bodyH * 0.30],
      [L.rMid * 1.01, L.bodyH * 0.50],
      [L.rMid * 0.92, L.bodyH * 0.68],
      [L.rNeck * 1.04, L.bodyH * 0.82],
      [L.rNeck * 0.98, L.bodyH * 0.91],
      [L.rNeck * 0.84, L.bodyH * 0.87],
      [0, L.bodyH * 0.84]
    ]
    : [
      [0, 0],
      [L.rBase * 0.84, 0],
      [L.rBase * 1.02, L.bodyH * 0.05],
      [L.rBelly * 0.99, L.bodyH * 0.16],
      [L.rBelly * 1.02, L.bodyH * 0.32],
      [L.rMid * 1.00, L.bodyH * 0.52],
      [L.rMid * 0.84, L.bodyH * 0.70],
      [L.rNeck * 1.05, L.bodyH * 0.83],
      [L.rNeck * 0.96, L.bodyH * 0.88],
      [L.rNeck * 1.52, L.bodyH * 1.02],
      [L.rNeck * 1.38, L.bodyH * 1.11],
      [L.rNeck * 0.55, L.bodyH * 1.09],
      [0, L.bodyH * 1.04]
    ];

  const sackGeo = makeLatheProfile(bodyProfile, 26, [L.ovalX, 1.0, L.ovalZ], 50);
  const sackMesh = markNamedPart(makeMesh('sack_body', sackGeo, matCloth));
  animGroup.add(sackMesh);
  sackGeo.dispose();

  // 2. Plump Lower Pinched Corner Ears (±X)
  const earGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.92, seed: 11
  });
  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`sack_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matCloth));
    ear.position.set(sx * L.rBelly * L.ovalX * 0.88, L.bodyH * 0.12, (sx > 0 ? 0.01 : -0.01) * S);
    ear.rotation.set(0.05 * sx, 0.12 * sx, -sx * 0.42);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // 3. Raised Side Stitched Seams & Chunky Whip-Stitches
  const stitchGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const seamPts = [
      [sx * L.rBase * L.ovalX * 0.98, L.bodyH * 0.08, 0],
      [sx * L.rBelly * L.ovalX * 1.01, L.bodyH * 0.28, 0],
      [sx * L.rMid * L.ovalX * 1.00, L.bodyH * 0.52, 0],
      [sx * L.rMid * L.ovalX * 0.90, L.bodyH * 0.70, 0],
      [sx * L.rNeck * L.ovalX * 1.02, L.collarY, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, 0.010 * S, 14, 6);
    const seam = makeMesh(`sack_seam_${sx > 0 ? 'l' : 'r'}`, seamGeo, matTrim);
    animGroup.add(seam);
    seamGeo.dispose();

    for (const [idx, frac] of [0.22, 0.44, 0.66].entries()) {
      const rx = (frac < 0.35 ? L.rBelly : (frac < 0.55 ? L.rMid : L.rMid * 0.93)) * L.ovalX * 1.015;
      const st = makeMesh(`sack_stitch_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, stitchGeo, matTwine);
      st.position.set(sx * rx, L.bodyH * frac, 0);
      st.rotation.y = (rand() - 0.5) * 0.14;
      animGroup.add(st);
    }
  }
  stitchGeo.dispose();

  // 4. Back Sewn Repair Patch & Corner Stitches (Back-3/4 Polish + Asymmetry)
  const patchW = 0.135 * S;
  const patchH = 0.115 * S;
  const patchGeo = makeCurvedPatch(patchW, patchH, 0.010 * S, 1.35 / S, 0.85 / S, { segX: 8, segY: 6, oval: 0.15 });
  const patchMesh = markNamedPart(makeMesh('sack_back_patch', patchGeo, matTrim));
  const patchY = L.bodyH * 0.44;
  const patchZ = -L.rMid * L.ovalZ * 1.01;
  patchMesh.position.set(-0.042 * S, patchY, patchZ);
  patchMesh.rotation.set(0.06, Math.PI - 0.16, 0.11);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const pStitchGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.008 * S, 0.0025 * S, 1, 2.4);
  for (const [pi, px, py, rz] of [
    [1, -0.052, 0.042, 0.55],
    [2, 0.052, 0.042, -0.55],
    [3, -0.052, -0.042, -0.55],
    [4, 0.052, -0.042, 0.55]
  ]) {
    const ps = makeMesh(`sack_patch_stitch_${pi}`, pStitchGeo, matTwine);
    ps.position.set(-0.042 * S + px * S, patchY + py * S, patchZ - 0.005 * S);
    ps.rotation.set(0, -0.16, rz);
    animGroup.add(ps);
  }
  pStitchGeo.dispose();

  // 5. Front Artisan Mill Stencil Decal
  const matStencil = makeCanvasDecal('mat_bakery_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const ink = pal.stencilInk;
    ctx2d.strokeStyle = ink;
    ctx2d.fillStyle = ink;

    // Outer & inner oval stamp border
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, w * 0.43, h * 0.40, 0, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, w * 0.38, h * 0.35, 0, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized wheat stalk emblem in center
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + h * 0.07);
    ctx2d.lineTo(cx, cy - h * 0.14);
    ctx2d.stroke();

    for (let i = 0; i < 4; i++) {
      const gy = cy + h * 0.01 - i * h * 0.045;
      for (const side of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.ellipse(cx + side * w * 0.045, gy, w * 0.036, h * 0.015, side * -0.55, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    // Crisp stamped bakery lettering with explicit maxWidth
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('FINE FLOUR', cx, cy + h * 0.17, w * 0.64);

    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.fillText('MILL NO. 7', cx, cy - h * 0.23, w * 0.52);
  }, {
    width: 512,
    height: 384,
    roughness: 0.86,
    metalness: 0.0,
    alphaTest: 0.12
  });

  mountSurfaceDecal('sack_front_stencil', sackMesh, matStencil, [L.rBelly * L.ovalX * 1.18, L.bodyH * 0.42], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.03],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Mouth / Collar Structure (Rolled-Open vs. Tied-Closed)
  const knotX = L.rNeck * L.ovalX * 0.68;
  const knotZ = L.rNeck * L.ovalZ * 0.86;
  const knotY = mouthStyle === 'rolled_open' ? L.collarY - 0.036 * S : L.collarY + 0.008 * S;

  if (mouthStyle === 'rolled_open') {
    // Organic undulating rolled-down fabric cuff
    const cuffPts = [];
    const cuffSteps = 22;
    for (let i = 0; i < cuffSteps; i++) {
      const a = (i / cuffSteps) * Math.PI * 2;
      const waveY = Math.sin(a * 3 + 0.5) * 0.008 * S + Math.cos(a * 2) * 0.005 * S;
      cuffPts.push([
        Math.cos(a) * L.rNeck * L.ovalX * 1.06,
        L.collarY + 0.022 * S + waveY,
        Math.sin(a) * L.rNeck * L.ovalZ * 1.06
      ]);
    }
    const cuffGeo = makeTaperedTube(cuffPts, L.rCollarTube, 26, 10, { closed: true });
    const cuffMesh = markNamedPart(makeMesh('sack_rolled_collar', cuffGeo, matCloth));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    // Inner cuff lip shadow band
    const lipPts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      lipPts.push([
        Math.cos(a) * L.rNeck * L.ovalX * 0.88,
        L.collarY + 0.018 * S,
        Math.sin(a) * L.rNeck * L.ovalZ * 0.88
      ]);
    }
    const lipGeo = makeTaperedTube(lipPts, 0.014 * S, 20, 8, { closed: true });
    const lipMesh = makeMesh('sack_inner_rim', lipGeo, matTrim);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    // Heaped Velvety Flour Mound inside the open collar
    const flourMainGeo = makeSmoothBlob(L.rNeck * 0.95, {
      wSeg: 16, hSeg: 12, amp: 0.075, freq: 2.8,
      scaleX: L.ovalX * 1.02, scaleY: 0.56, scaleZ: L.ovalZ * 1.02, seed: 23
    });
    const flourMain = markNamedPart(makeMesh('flour_mound_main', flourMainGeo, matFlour));
    flourMain.position.set(0, L.collarY + 0.016 * S, 0);
    animGroup.add(flourMain);
    flourMainGeo.dispose();

    const flourPeakGeo = makeSmoothBlob(L.rNeck * 0.56, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4,
      scaleX: 1.08, scaleY: 0.62, scaleZ: 0.94, seed: 41
    });
    const flourPeak = makeMesh('flour_mound_crest', flourPeakGeo, matFlour);
    flourPeak.position.set(-0.018 * S, L.collarY + 0.056 * S, -0.012 * S);
    animGroup.add(flourPeak);
    flourPeakGeo.dispose();

    // Snug decorative twine cord beneath rolled cuff
    const ropePts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      ropePts.push([
        Math.cos(a) * L.rNeck * L.ovalX * 1.04,
        knotY,
        Math.sin(a) * L.rNeck * L.ovalZ * 1.04
      ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 8, { closed: true });
    const ropeMesh = markNamedPart(makeMesh('sack_collar_twine', ropeGeo, matTwine));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  } else {
    // Tied-Closed Ruffled Fabric Crown Petals
    const ruffleGeo = makeSmoothBlob(L.rNeck * 0.72, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 1.45, scaleZ: 0.58, seed: 31
    });
    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri / 4) * Math.PI * 2 + 0.4;
      const rf = makeMesh(`sack_ruffle_${ri + 1}`, ruffleGeo, ri % 2 === 0 ? matCloth : matTrim);
      rf.position.set(
        Math.cos(ang) * L.rNeck * 0.65,
        L.bodyH * 1.01,
        Math.sin(ang) * L.rNeck * 0.55
      );
      rf.rotation.set(Math.sin(ang) * 0.28, -ang + Math.PI * 0.5, -Math.cos(ang) * 0.28);
      animGroup.add(rf);
    }
    ruffleGeo.dispose();

    // Double-wrapped braided twine around cinched neck
    for (let ti = 0; ti < 2; ti++) {
      const tPts = [];
      const ty = L.collarY + (ti === 0 ? -0.008 : 0.014) * S;
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        tPts.push([
          Math.cos(a) * L.rNeck * L.ovalX * (1.06 + ti * 0.03),
          ty,
          Math.sin(a) * L.rNeck * L.ovalZ * (1.06 + ti * 0.03)
        ]);
      }
      const tGeo = makeTaperedTube(tPts, L.rRope * 1.1, 22, 8, { closed: true });
      const tMesh = makeMesh(`sack_tie_rope_${ti + 1}`, tGeo, matTwine);
      animGroup.add(tMesh);
      tGeo.dispose();
    }

    // Chunky Twin Bow Loops on the front-right knot
    const bowGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 14);
    for (const bs of [-1, 1]) {
      const bow = makeMesh(`twine_bow_${bs > 0 ? 'l' : 'r'}`, bowGeo, matTwine);
      bow.position.set(knotX + bs * 0.026 * S, knotY + 0.012 * S, knotZ + 0.016 * S);
      bow.rotation.set(0.25, 0.55 + bs * 0.35, bs * 0.30);
      animGroup.add(bow);
    }
    bowGeo.dispose();
  }

  // Twine Center Knot & Hanging Tails
  const knotMesh = markNamedPart(makeMesh('twine_knot', makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 5 }), matTwine));
  knotMesh.position.set(knotX, knotY, knotZ + 0.008 * S);
  animGroup.add(knotMesh);

  for (const [ti, dx, dz, len] of [[1, -0.024, 0.028, 0.095], [2, 0.026, 0.022, 0.115]]) {
    const tailPts = [
      [knotX, knotY, knotZ + 0.006 * S],
      [knotX + dx * 0.65 * S, knotY - len * 0.52 * S, knotZ + dz * 0.85 * S],
      [knotX + dx * S, knotY - len * S, knotZ + dz * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.008 * S, 0.006 * S], 10, 6);
    const tail = makeMesh(`twine_tail_${ti === 1 ? 'l' : 'r'}`, tailGeo, matTwine);
    animGroup.add(tail);
    tailGeo.dispose();
  }

  // 7. Hanging Bakery Mill Tag & Wax/Brass Guild Seal (Focal Affordance + Night Glow)
  const tagX = knotX + 0.048 * S;
  const tagY = knotY - 0.105 * S;
  const tagZ = knotZ + 0.036 * S;

  makeStrutBetween(
    'tag_cord',
    [knotX, knotY, knotZ + 0.006 * S],
    [tagX, tagY + 0.042 * S, tagZ],
    0.0045 * S,
    matTwine,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );

  const tagPts = [
    [-0.022 * S, 0.046 * S],
    [0.022 * S, 0.046 * S],
    [0.038 * S, 0.026 * S],
    [0.038 * S, -0.046 * S],
    [-0.038 * S, -0.046 * S],
    [-0.038 * S, 0.026 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.009 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const tagMesh = markNamedPart(makeMesh('bakery_tag', tagGeo, matTagPaper));
  tagMesh.position.set(tagX, tagY, tagZ);
  tagMesh.rotation.set(-0.08, 0.42, 0.07);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const grommetMesh = makeMesh('tag_grommet', new THREE.TorusGeometry(0.009 * S, 0.0032 * S, 6, 12), matBrass);
  grommetMesh.position.set(tagX - 0.002 * S, tagY + 0.032 * S, tagZ + 0.006 * S);
  grommetMesh.rotation.set(-0.08, 0.42, 0.07);
  animGroup.add(grommetMesh);

  const sealRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 8, 16));
  const sealRim = makeMesh('wax_seal_rim', sealRimGeo, matBrass);
  sealRim.position.set(tagX + 0.004 * S, tagY - 0.012 * S, tagZ + 0.007 * S);
  sealRim.rotation.set(-0.08, 0.42, 0.07);
  animGroup.add(sealRim);
  sealRimGeo.dispose();

  const sealCoreGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.48, seed: 19 });
  const sealCore = markNamedPart(makeMesh('wax_seal_core', sealCoreGeo, matSeal, false));
  sealCore.position.set(tagX + 0.005 * S, tagY - 0.012 * S, tagZ + 0.009 * S);
  sealCore.rotation.set(-0.08, 0.42, 0.07);
  animGroup.add(sealCore);
  sealCoreGeo.dispose();

  // 8. Optional Secondary Story Props: Wooden Bakery Scoop, Spilled Flour & Wheat Sprig
  if (hasScoopAndSpill) {
    // Wooden Bakery Scoop Group
    const scoopGroup = new THREE.Group();
    scoopGroup.name = 'bakery_wooden_scoop';

    // Sculpted turned wooden handle
    const handleProfile = [
      [0, 0],
      [0.012 * S, 0.004 * S],
      [0.016 * S, 0.028 * S],
      [0.013 * S, 0.075 * S],
      [0.018 * S, 0.115 * S],
      [0.015 * S, 0.135 * S],
      [0, 0.142 * S]
    ];
    const handleGeo = makeLatheProfile(handleProfile, 12);
    const handleMesh = markNamedPart(makeMesh('scoop_handle', handleGeo, matWood));
    scoopGroup.add(handleMesh);
    handleGeo.dispose();

    // Brass ferrule collar joining handle to scoop bowl
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S],
      [0.016 * S, -0.014 * S],
      [0.017 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 12));
    const ferrule = makeMesh('scoop_collar', ferruleGeo, matBrass);
    scoopGroup.add(ferrule);
    ferruleGeo.dispose();

    // Deep curved wooden scoop bowl
    const bowlGeo = makeLatheProfile([
      [0, -0.135 * S],
      [0.036 * S, -0.128 * S],
      [0.044 * S, -0.085 * S],
      [0.042 * S, -0.028 * S],
      [0.022 * S, -0.010 * S],
      [0, -0.008 * S]
    ], 14, [1.0, 1.0, 0.68]);
    const bowlMesh = markNamedPart(makeMesh('scoop_bowl', bowlGeo, matWood));
    scoopGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Mini mound of flour cradled on top of the scoop bowl
    const scoopFlourGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 1.35, scaleZ: 0.55, seed: 53
    });
    const scoopFlour = makeMesh('scoop_flour_heap', scoopFlourGeo, matFlour);
    scoopFlour.position.set(0, -0.072 * S, 0.024 * S);
    scoopGroup.add(scoopFlour);
    scoopFlourGeo.dispose();

    if (mouthStyle === 'rolled_open') {
      // Nestled cleanly at a jaunty angle into the open flour mound
      scoopGroup.position.set(0.045 * S, L.collarY + 0.088 * S, 0.028 * S);
      scoopGroup.rotation.set(0.38, -0.45, -0.58);
    } else {
      // Resting cleanly on the floor against the front-left base (y >= 0, zero floor lift)
      const propX = -L.rBelly * L.ovalX * 0.88 - 0.055 * S;
      const propZ = L.rBelly * L.ovalZ * 0.72 + 0.045 * S;
      scoopGroup.position.set(propX, 0.036 * S, propZ);
      scoopGroup.rotation.set(Math.PI * 0.46, 0.58, -0.12);
    }
    animGroup.add(scoopGroup);

    // Spilled Flour Dust Puddle at Front-Right Base (flat on y = 0)
    const spillMainGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 14, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.32, scaleY: 0.16, scaleZ: 0.96, seed: 67
    });
    const spillMain = markNamedPart(makeMesh('flour_spill_main', spillMainGeo, matFlour));
    spillMain.position.set(L.rBase * L.ovalX * 0.78, 0.015 * S, L.rBase * L.ovalZ * 0.92);
    spillMain.rotation.y = 0.42;
    animGroup.add(spillMain);
    spillMainGeo.dispose();

    const spillPuffGeo = makeSmoothBlob(0.062 * S, {
      wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.18, scaleY: 0.18, scaleZ: 0.92, seed: 79
    });
    const spillPuff = makeMesh('flour_spill_puff', spillPuffGeo, matFlour);
    spillPuff.position.set(L.rBase * L.ovalX * 0.28, 0.010 * S, L.rBase * L.ovalZ * 1.18);
    animGroup.add(spillPuff);
    spillPuffGeo.dispose();

    // 3 Golden Wheat Stalks Tucked Behind the Twine Rope on the Left Shoulder
    const wBaseX = -L.rNeck * L.ovalX * 0.92;
    const wBaseY = knotY - 0.025 * S;
    const wBaseZ = L.rNeck * L.ovalZ * 0.34;
    const wheatHeadGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 8, hSeg: 8, amp: 0.12, freq: 4.5, scaleX: 0.72, scaleY: 2.35, scaleZ: 0.72, seed: 91
    });

    for (const [wi, dx, dy, dz, tiltZ] of [
      [1, -0.048, 0.155, 0.015, 0.34],
      [2, -0.022, 0.178, -0.012, 0.18],
      [3, -0.065, 0.132, -0.018, 0.48]
    ]) {
      const tipPos = [wBaseX + dx * S, wBaseY + dy * S, wBaseZ + dz * S];
      makeStrutBetween(
        `wheat_stalk_${wi}`,
        [wBaseX + 0.014 * S, wBaseY - 0.032 * S, wBaseZ],
        tipPos,
        0.0042 * S,
        matWood,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
      const wHead = makeMesh(`wheat_head_${wi}`, wheatHeadGeo, matWheat);
      wHead.position.set(tipPos[0], tipPos[1], tipPos[2]);
      wHead.rotation.set(0.12, wi * 0.5, tiltZ);
      animGroup.add(wHead);
    }
    wheatHeadGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.collarY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, mouthStyle === 'rolled_open' ? L.collarY + 0.085 * S : L.bodyH * 1.12, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_flour_sack',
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