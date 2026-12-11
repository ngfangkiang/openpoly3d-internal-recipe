// Asset: giant_paper_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted giant kraft paper supply sack with hollow recessed mouth, hinged fold-over crimped flap,
// twisted hemp twine cinch, side cord handles, stamped cargo graphics, and optional overflowing goods.

export const meta = {
  id: 'giant_paper_sack',
  name: 'Giant Paper Sack',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'resource_storage', 'customizable_colorway'],
  sceneTags: ['sack', 'paper', 'kraft', 'supply', 'crafting', 'storage', 'market', 'giant', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow sack mouth for supply pickups, grain, or glowing ore',
    top_stack: 'Top center of the folded paper flap for stacking small props or lanterns',
    slot_1: 'Front twine knot anchor for hanging shipping tags or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_bakery',
      options: ['kraft_bakery', 'royal_spice', 'arcane_postal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.30,
      max: 2.10,
      step: 0.05
    },
    hasOverflowGoods: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Giant Kraft Supply Sack',
      values: { colorway: 'kraft_bakery', accentColor: '', sackHeight: 1.65, hasOverflowGoods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Flour Bag',
      values: { colorway: 'kraft_bakery', accentColor: '', sackHeight: 1.30, hasOverflowGoods: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Colossal Spice Cargo Sack',
      values: { colorway: 'royal_spice', accentColor: '', sackHeight: 2.10, hasOverflowGoods: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Postal Parcel (Night)',
      values: { colorway: 'arcane_postal', accentColor: '#00E5FF', sackHeight: 1.70, hasOverflowGoods: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unfilled Grain Sack',
      values: { colorway: 'royal_spice', accentColor: '#FF9E2C', sackHeight: 1.95, hasOverflowGoods: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_grain_scoop',
    'stacked_flour_sacks',
    'merchant_balance_scale',
    'wax_sealed_parcel_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_bakery', 'royal_spice', 'arcane_postal'], 'kraft_bakery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackHeight = clamp(options.sackHeight, 1.30, 2.10, 1.65);
  const hasOverflowGoods = options.hasOverflowGoods !== undefined ? Boolean(options.hasOverflowGoods) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackHeight, hasOverflowGoods, openAmount, nightMode, scale: scaleVal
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
    kraft_bakery:  { paper: '#C89E6E', lining: '#A87D4F', twine: '#DFC59B', leather: '#6B4226', brass: '#D4A24C', goods: '#E8C574', seal: '#C93B4B', ink: '#4A2E1B' },
    royal_spice:   { paper: '#B98352', lining: '#8E5C34', twine: '#D8B47C', leather: '#522C1D', brass: '#E2B44F', goods: '#D96B27', seal: '#FF9E2C', ink: '#3B1E12' },
    arcane_postal: { paper: '#9D8C78', lining: '#756658', twine: '#C7B8A1', leather: '#3F4554', brass: '#B8C4D0', goods: '#68B8D8', seal: '#00E5FF', ink: '#252B36' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_bakery;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const totalH = sackHeight * S;
  const basePadH = 0.055 * S;
  const bellyW = Math.min(1.18 * S, totalH * 0.64);
  const bellyD = bellyW * 0.72;
  const neckW = bellyW * 0.80;
  const neckD = bellyD * 0.74;
  const cavityFloorY = totalH * 0.62;
  const collarH = totalH - cavityFloorY;
  const rimY = cavityFloorY + collarH;
  const wallT = 0.048 * S;
  const flapThick = 0.036 * S;
  const flapDrop = 0.24 * S;
  const rTwine = 0.022 * S;
  const rHandle = 0.017 * S;
  const rGrommet = 0.026 * S;
  const L = strictLayout({
    S, totalH, basePadH, bellyW, bellyD, neckW, neckD,
    cavityFloorY, collarH, rimY, wallT, flapThick, flapDrop,
    rTwine, rHandle, rGrommet
  });

  const matPaper = makeMat('mat_sack_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_sack_lining', 'secondary_trim', {
    color: pal.lining, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matTwine = makeMat('mat_sack_twine', 'wood_natural', {
    color: pal.twine, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55
  });
  const matLeather = makeMat('mat_sack_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.42
  });
  const matBrass = makeMat('mat_sack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGoods = makeMat('mat_sack_goods', 'stone_mineral', {
    color: pal.goods, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'cork', normalScale: 0.40
  });
  const matSeal = makeMat('mat_sack_seal', 'emissive_core', {
    color: sealHex, roughness: 0.14, metalness: 0.12,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.18,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_bakery;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sack_paper) matByName.mat_sack_paper.color.set(p.paper);
    if (matByName.mat_sack_lining) matByName.mat_sack_lining.color.set(p.lining);
    if (matByName.mat_sack_twine) matByName.mat_sack_twine.color.set(p.twine);
    if (matByName.mat_sack_leather) matByName.mat_sack_leather.color.set(p.leather);
    if (matByName.mat_sack_brass) matByName.mat_sack_brass.color.set(p.brass);
    if (matByName.mat_sack_goods) matByName.mat_sack_goods.color.set(p.goods);
    if (matByName.mat_sack_seal) {
      matByName.mat_sack_seal.color.set(sHex);
      setDayEmissive(matByName.mat_sack_seal, sHex, 0.18);
      setNightEmissive(matByName.mat_sack_seal, sHex, 1.35);
    }
  });

  const buildGussetProfile = (rx, rz, indent) => [
    [0, rz * 1.03],
    [rx * 0.56, rz * 1.0],
    [rx * 0.94, rz * 0.80],
    [rx * 1.0, rz * 0.36],
    [rx - indent, 0],
    [rx * 1.0, -rz * 0.36],
    [rx * 0.94, -rz * 0.80],
    [rx * 0.56, -rz * 1.0],
    [0, -rz * 1.03],
    [-rx * 0.56, -rz * 1.0],
    [-rx * 0.94, -rz * 0.80],
    [-rx * 1.0, -rz * 0.36],
    [-(rx - indent), 0],
    [-rx * 1.0, rz * 0.36],
    [-rx * 0.94, rz * 0.80],
    [-rx * 0.56, rz * 1.0]
  ];

  // Primary: Folded paper base pad + plump gusseted lower belly loft + hollow upper mouth
  const basePadGeo = makeRoundedBox(L.bellyW * 0.88, L.basePadH, L.bellyD * 0.88, 0.016 * S, 2, 2.35);
  const basePad = markNamedPart(makeMesh('sack_base_pad', basePadGeo, matLining));
  basePad.position.set(0, L.basePadH * 0.5, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const cornerTabGeo = makeBeveledExtrude(
    [[-0.08 * S, 0], [0.08 * S, 0], [0.045 * S, 0.085 * S], [-0.045 * S, 0.085 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const tab = makeMesh(`sack_corner_fold_${ci}`, cornerTabGeo, matLining);
    tab.position.set(sx * L.bellyW * 0.42, L.basePadH * 0.72, sz * L.bellyD * 0.40);
    tab.rotation.set(sz * 0.28, (sx > 0 ? 1 : -1) * (sz > 0 ? 0.65 : 2.48), 0);
    animGroup.add(tab);
  }
  cornerTabGeo.dispose();

  const bellyStartY = L.basePadH * 0.72;
  const bellyTopY = L.cavityFloorY + 0.025 * S;
  const bellySpanY = bellyTopY - bellyStartY;
  const sBot = buildGussetProfile(L.bellyW * 0.46, L.bellyD * 0.46, 0.014 * S);
  const sLow = buildGussetProfile(L.bellyW * 0.52, L.bellyD * 0.52, 0.026 * S);
  const sMid = buildGussetProfile(L.bellyW * 0.51, L.bellyD * 0.50, 0.032 * S);
  const sUp = buildGussetProfile(L.bellyW * 0.45, L.bellyD * 0.44, 0.024 * S);
  const sNeck = buildGussetProfile(L.neckW * 0.515, L.neckD * 0.515, 0.016 * S);

  const bellyGeo = makeLoftSurface(
    [
      [0, bellyStartY, 0],
      [0, bellyStartY + bellySpanY * 0.24, 0],
      [0, bellyStartY + bellySpanY * 0.54, 0],
      [0, bellyStartY + bellySpanY * 0.80, 0],
      [0, bellyTopY, 0]
    ],
    [
      { t: 0.0, profile: sBot },
      { t: 0.24, profile: sLow },
      { t: 0.54, profile: sMid },
      { t: 0.80, profile: sUp },
      { t: 1.0, profile: sNeck }
    ],
    { tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const bodyMesh = markNamedPart(makeMesh('sack_body_lower', bellyGeo, matPaper));
  animGroup.add(bodyMesh);
  bellyGeo.dispose();

  const collarGeo = makeRecessedPanel(L.neckW, L.collarH + 0.02 * S, L.neckD, L.wallT, L.collarH * 0.86, 0.014 * S, { upAxis: '+y' });
  const collarMesh = markNamedPart(makeMesh('sack_collar_hollow', collarGeo, matPaper));
  collarMesh.position.set(0, L.cavityFloorY + L.collarH * 0.5 - 0.01 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Secondary: Side gusset ribs, back stitched seam, double-wrap hemp twine cinch, side cord handles
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gussetGeo = makeTaperedTube(
      [
        [sx * (L.bellyW * 0.44), bellyStartY + 0.04 * S, 0],
        [sx * (L.bellyW * 0.49), bellyStartY + bellySpanY * 0.42, 0],
        [sx * (L.neckW * 0.49), L.cavityFloorY + 0.02 * S, 0],
        [sx * (L.neckW * 0.495), L.rimY - 0.03 * S, 0]
      ],
      [0.018 * S, 0.024 * S, 0.020 * S, 0.016 * S],
      14, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [sx, 0, 0] }
    );
    const gussetRib = makeMesh(`sack_gusset_rib_${tag}`, gussetGeo, matLining);
    animGroup.add(gussetRib);
    gussetGeo.dispose();

    const patchGeo = makeRoundedBox(0.022 * S, 0.13 * S, 0.24 * S, 0.008 * S, 1, 2.4);
    const patch = makeMesh(`sack_handle_patch_${tag}`, patchGeo, matLeather);
    patch.position.set(sx * (L.neckW * 0.5 + 0.004 * S), L.cavityFloorY + L.collarH * 0.52, 0);
    animGroup.add(patch);
    patchGeo.dispose();

    const gromGeo = new THREE.TorusGeometry(L.rGrommet, 0.008 * S, 8, 14);
    for (const [gi, gz] of [[1, -0.072 * S], [2, 0.072 * S]]) {
      const grom = makeMesh(`sack_grommet_${tag}_${gi}`, gromGeo, matBrass);
      grom.rotation.y = Math.PI / 2;
      grom.position.set(sx * (L.neckW * 0.5 + 0.014 * S), L.cavityFloorY + L.collarH * 0.52, gz);
      animGroup.add(grom);
    }
    gromGeo.dispose();

    const hY = L.cavityFloorY + L.collarH * 0.52;
    const hX = sx * (L.neckW * 0.5 + 0.010 * S);
    const handleGeo = makeTaperedTube(
      [
        [hX - sx * 0.016 * S, hY, -0.072 * S],
        [hX + sx * 0.075 * S, hY - 0.045 * S, -0.068 * S],
        [hX + sx * 0.092 * S, hY - 0.095 * S, 0],
        [hX + sx * 0.075 * S, hY - 0.045 * S, 0.068 * S],
        [hX - sx * 0.016 * S, hY, 0.072 * S]
      ],
      L.rHandle, 14, 8, { profile: 'round' }
    );
    const handleMesh = markNamedPart(makeMesh(`sack_handle_${tag}`, handleGeo, matTwine));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // Back-3/4 storytelling: central vertical paper seam + diagonal hand-stitched twine bars
  const backSeamGeo = makeTaperedTube(
    [
      [0, bellyStartY + 0.04 * S, -L.bellyD * 0.47],
      [0, bellyStartY + bellySpanY * 0.38, -L.bellyD * 0.52],
      [0, L.cavityFloorY + 0.01 * S, -L.neckD * 0.51],
      [0, L.rimY - 0.03 * S, -L.neckD * 0.505]
    ],
    [0.018 * S, 0.022 * S, 0.018 * S, 0.016 * S],
    12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] }
  );
  const backSeam = makeMesh('sack_back_seam', backSeamGeo, matLining);
  animGroup.add(backSeam);
  backSeamGeo.dispose();

  const stitchGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const sy = bellyStartY + bellySpanY * (0.18 + i * 0.17);
    const sz = -(L.bellyD * (0.515 - Math.abs(i - 1.6) * 0.016));
    const stitch = makeMesh(`sack_back_stitch_${i + 1}`, stitchGeo, matTwine);
    stitch.position.set(0, sy, sz);
    stitch.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.24 + (rand() - 0.5) * 0.06;
    animGroup.add(stitch);
  }
  stitchGeo.dispose();

  // Double-wrap hemp twine cinch collar around waist/neck seam
  const buildRopeRing = (yCenter, yTilt, rExtra) => {
    const pts = [];
    const segs = 20;
    const rx = L.neckW * 0.525 + rExtra;
    const rz = L.neckD * 0.525 + rExtra;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * rx;
      const z = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * rz;
      const y = yCenter + Math.sin(a + 0.5) * yTilt;
      pts.push([x, y, z]);
    }
    return makeTaperedTube(pts, L.rTwine, 24, 8, { closed: true, profile: 'round' });
  };
  for (const [ri, yOff, tilt, rEx] of [[1, 0.022 * S, 0.012 * S, 0.012 * S], [2, -0.018 * S, -0.010 * S, 0.016 * S]]) {
    const ringGeo = buildRopeRing(L.cavityFloorY + yOff, tilt, rEx);
    const ringMesh = makeMesh(`sack_twine_loop_${ri}`, ringGeo, matTwine);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // Asymmetric front-right twine knot + dangling tails with brass aglets
  const knotX = -L.neckW * 0.22;
  const knotY = L.cavityFloorY + 0.004 * S;
  const knotZ = L.neckD * 0.535 + 0.018 * S;
  const knotGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.85, seed: 11 });
  const knotMesh = markNamedPart(makeMesh('sack_twine_knot', knotGeo, matTwine));
  knotMesh.position.set(knotX, knotY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const agletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.026 * S, 0.009 * S, 1, 2.8));
  for (const [ti, dx, dz, len] of [[1, -0.055 * S, 0.048 * S, 0.26 * S], [2, 0.042 * S, 0.054 * S, 0.21 * S]]) {
    const tailPts = [
      [knotX, knotY, knotZ],
      [knotX + dx * 0.55, knotY - len * 0.45, knotZ + dz * 0.72],
      [knotX + dx, knotY - len, knotZ + dz]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rTwine * 0.9, L.rTwine * 0.8, L.rTwine * 0.72], 10, 7, { profile: 'round' });
    const tailMesh = makeMesh(`sack_twine_tail_${ti}`, tailGeo, matTwine);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const aglet = makeMesh(`sack_aglet_${ti}`, agletGeo, matBrass);
    aglet.position.set(tailPts[2][0], tailPts[2][1] - 0.012 * S, tailPts[2][2]);
    animGroup.add(aglet);
  }
  agletGeo.dispose();

  // Decals: Front vintage artisan supply stamp + back lot stencil
  const matFrontStamp = makeCanvasDecal('mat_sack_front_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);

    ctx2d.fillStyle = pal.ink;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 48, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.56, h * 0.34);
    ctx2d.lineTo(w * 0.5, h * 0.46);
    ctx2d.lineTo(w * 0.44, h * 0.34);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.62, w - 110);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NET 500 KG', w * 0.5, h * 0.78, w - 110);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, alphaTest: 0.2 });

  mountSurfaceDecal('sack_front_stamp', bodyMesh, matFrontStamp, [L.bellyW * 0.54, bellySpanY * 0.58], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_sack_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('LOT #09-A', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('KEEP DRY', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.86, metalness: 0.0, alphaTest: 0.2 });

  mountSurfaceDecal('sack_back_stencil', bodyMesh, matBackStencil, [L.bellyW * 0.30, L.bellyW * 0.15], {
    face: '-z',
    offsetUV: [L.bellyW * 0.20, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Structure knob: Overflowing interior artisan goods + hanging shipping tag
  if (hasOverflowGoods) {
    const moundGeo = makeSmoothBlob(L.neckW * 0.32, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 1.15, scaleY: 0.44, scaleZ: 0.82, seed: 17
    });
    const mound = markNamedPart(makeMesh('sack_goods_mound', moundGeo, matGoods));
    mound.position.set(0, L.cavityFloorY + L.collarH * 0.48, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const bundleGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.11 * S, 0.036 * S, 1, 2.3);
    for (const [bi, bx, bz, rx, rz] of [
      [1, -0.14 * S, 0.04 * S, 0.18, 0.22],
      [2, 0.15 * S, -0.05 * S, -0.15, -0.24],
      [3, 0.02 * S, 0.07 * S, 0.20, -0.08]
    ]) {
      const b = makeMesh(`sack_goods_bundle_${bi}`, bundleGeo, matLining);
      b.position.set(bx, L.cavityFloorY + L.collarH * 0.62, bz);
      b.rotation.set(rx, bi * 0.7, rz);
      animGroup.add(b);
    }
    bundleGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    for (const [gi, gx, gy, gz] of [
      [1, -0.09 * S, 0.04 * S, -0.06 * S],
      [2, 0.08 * S, 0.05 * S, 0.05 * S],
      [3, -0.02 * S, 0.07 * S, 0.01 * S]
    ]) {
      const crystal = makeMesh(`sack_goods_gem_${gi}`, crystalGeo, matSeal, false);
      crystal.position.set(gx, L.cavityFloorY + L.collarH * 0.64 + gy, gz);
      crystal.rotation.set(0.35 * gi, 0.8 * gi, 0.25 * gi);
      animGroup.add(crystal);
    }
    crystalGeo.dispose();

    // Hanging kraft shipping tag tethered to the front-right twine knot
    const tagCenter = [knotX - 0.14 * S, knotY - 0.20 * S, knotZ + 0.062 * S];
    makeStrutBetween('sack_tag_cord', [knotX, knotY, knotZ], [tagCenter[0] + 0.02 * S, tagCenter[1] + 0.09 * S, tagCenter[2]], 0.007 * S, matTwine, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });
    const tagGeo = makeBeveledExtrude(
      [[-0.075 * S, -0.10 * S], [0.075 * S, -0.10 * S], [0.075 * S, 0.065 * S], [0.036 * S, 0.105 * S], [-0.036 * S, 0.105 * S], [-0.075 * S, 0.065 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const tagMesh = markNamedPart(makeMesh('sack_shipping_tag', tagGeo, matTwine));
    tagMesh.position.set(tagCenter[0], tagCenter[1], tagCenter[2]);
    tagMesh.rotation.set(-0.08, -0.22, 0.16);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const tagGrom = makeMesh('sack_tag_grommet', new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12), matBrass);
    tagGrom.position.set(0, 0.072 * S, 0.007 * S);
    tagMesh.add(tagGrom);
  }

  // Hinged Fold-Over Crimped Paper Flap (Zeroed Rest Pose + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.neckD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const flapTopW = L.neckW + 0.038 * S;
  const flapTopD = L.neckD + 0.034 * S;
  const flapTopGeo = makeRoundedBox(flapTopW, L.flapThick, flapTopD, 0.012 * S, 2, 2.3);
  const flapTop = markNamedPart(makeMesh('sack_flap_top', flapTopGeo, matPaper));
  flapTop.position.set(0, L.flapThick * 0.5, flapTopD * 0.5 - 0.006 * S);
  lidOffset.add(flapTop);
  flapTopGeo.dispose();

  // Crimped pinked-edge front fold-down flap lip
  const halfLipW = flapTopW * 0.49;
  const lipPts = [[-halfLipW, 0], [halfLipW, 0], [halfLipW, -L.flapDrop * 0.86]];
  const teeth = 8;
  for (let i = teeth; i >= 0; i--) {
    const u = i / teeth;
    const tx = -halfLipW + u * (halfLipW * 2);
    const ty = i % 2 === 0 ? -L.flapDrop * 0.88 : -L.flapDrop;
    lipPts.push([tx, ty]);
  }
  const frontLipGeo = makeBeveledExtrude(lipPts, 0.024 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  const frontLip = markNamedPart(makeMesh('sack_flap_front_lip', frontLipGeo, matPaper));
  frontLip.position.set(0, L.flapThick * 0.45, flapTopD - 0.016 * S);
  frontLip.rotation.x = -0.08;
  lidOffset.add(frontLip);
  frontLipGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, flapTopD + 0.012 * S, 0.007 * S, 1, 2.6));
  const earGeo = makeRoundedBox(0.024 * S, 0.072 * S, flapTopD * 0.72, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`sack_flap_strap_${tag}`, strapGeo, matLeather);
    strap.position.set(sx * flapTopW * 0.26, L.flapThick + 0.006 * S, flapTopD * 0.5 - 0.006 * S);
    lidOffset.add(strap);

    const ear = makeMesh(`sack_flap_ear_${tag}`, earGeo, matLining);
    ear.position.set(sx * (flapTopW * 0.5 - 0.004 * S), -0.014 * S, flapTopD * 0.48);
    lidOffset.add(ear);
  }
  strapGeo.dispose();
  earGeo.dispose();

  // Focal affordance: Brass clasp frame + glowing wax/arcane seal medallion on front flap lip
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.018 * S, 1, 2.4));
  const clasp = markNamedPart(makeMesh('sack_flap_clasp', claspGeo, matBrass));
  clasp.position.set(0, -L.flapDrop * 0.44, flapTopD + 0.004 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 1)));
  const sealMesh = markNamedPart(makeMesh('sack_flap_seal', sealGeo, matSeal, false));
  sealMesh.scale.set(1.0, 1.0, 0.48);
  sealMesh.position.set(0, -L.flapDrop * 0.44, flapTopD + 0.018 * S);
  lidOffset.add(sealMesh);
  sealGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.collarH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick + 0.012 * S, flapTopD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [knotX, knotY - 0.04 * S, knotZ + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_paper_sack',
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