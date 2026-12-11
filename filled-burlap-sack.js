// Asset: filled_burlap_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Sculpted vinyl-chibi burlap supply sack with tied/open top, stitched seams, stencil decal, shipping tag & scoop

export const meta = {
  id: 'filled_burlap_sack',
  name: 'Filled Burlap Sack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_node', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['burlap', 'sack', 'grain', 'resource', 'crafting', 'storage', 'prop', 'farm', 'market'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper shoulder of the burlap sack for stacking small props or pouches',
    front_entry: 'Front center face anchor for inspection markers or quest signifiers',
    slot_1: 'Adjacent floor slot beside the sack for companion scoops or supply props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_grain',
      options: ['golden_grain', 'roasted_coffee', 'flour_mill']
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasSideScoopAndPatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openTop: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Golden Grain Sack',
      values: { colorway: 'golden_grain', accentColor: '', sackFullness: 1.0, hasSideScoopAndPatch: true, openTop: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flour Sack',
      values: { colorway: 'flour_mill', accentColor: '', sackFullness: 0.75, hasSideScoopAndPatch: false, openTop: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Open Coffee Sack',
      values: { colorway: 'roasted_coffee', accentColor: '', sackFullness: 1.25, hasSideScoopAndPatch: true, openTop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Sealed Supply Sack',
      values: { colorway: 'golden_grain', accentColor: '#FF9E2C', sackFullness: 1.05, hasSideScoopAndPatch: true, openTop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Market Bean Sack',
      values: { colorway: 'roasted_coffee', accentColor: '#D4A24C', sackFullness: 0.90, hasSideScoopAndPatch: false, openTop: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_grain_crate',
    'market_balance_scale',
    'wicker_harvest_basket',
    'wooden_hand_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_grain', 'roasted_coffee', 'flour_mill'], 'golden_grain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.75, 1.25, 1.0);
  const hasSideScoopAndPatch = options.hasSideScoopAndPatch !== undefined ? Boolean(options.hasSideScoopAndPatch) : true;
  const openTop = Boolean(options.openTop);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, hasSideScoopAndPatch, openTop, nightMode, scale: scaleVal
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
    golden_grain: {
      burlap: '#B89262',
      patch: '#9C7548',
      rope: '#7A542E',
      contents: '#E5B94E',
      wood: '#8F5E34',
      tag: '#F4E8CE',
      brass: '#D4A24C',
      seal: '#C93B4B',
      stencil: '#5B3A1E',
      label: 'GRAIN 50KG'
    },
    roasted_coffee: {
      burlap: '#A47E52',
      patch: '#7E5C38',
      rope: '#5E3D22',
      contents: '#4E311F',
      wood: '#7A4C28',
      tag: '#EFE1C2',
      brass: '#C89844',
      seal: '#D96B27',
      stencil: '#3D2414',
      label: 'ROAST 45KG'
    },
    flour_mill: {
      burlap: '#C9B390',
      patch: '#AE9470',
      rope: '#8A6740',
      contents: '#F6EFE0',
      wood: '#9C6B3F',
      tag: '#FAF3E3',
      brass: '#C9A255',
      seal: '#2F6FD6',
      stencil: '#4A3C2C',
      label: 'FLOUR 40KG'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_grain;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const rBase = 0.275 * sackFullness * S;
  const rBelly = 0.345 * sackFullness * S;
  const rShoulder = 0.265 * sackFullness * S;
  const rNeck = (openTop ? 0.215 : 0.125) * sackFullness * S;
  const rRim = (openTop ? 0.245 : 0.195) * sackFullness * S;
  const sackH = (openTop ? 0.68 : 0.78) * (0.90 + 0.10 * sackFullness) * S;
  const neckY = sackH * (openTop ? 0.88 : 0.74);
  const bellyY = sackH * 0.36;
  const scaleX = 1.06;
  const scaleZ = 0.94;
  const rRope = 0.022 * S;
  const rScoop = 0.056 * S;

  const L = strictLayout({
    S, sackFullness, hasSideScoopAndPatch, openTop,
    rBase, rBelly, rShoulder, rNeck, rRim,
    sackH, neckY, bellyY, scaleX, scaleZ, rRope, rScoop
  });

  const matBurlap = makeMat('mat_sack_burlap', 'cloth_accent', {
    color: pal.burlap,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sack_patch', 'secondary_trim', {
    color: pal.patch,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.7
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.65
  });
  const matContents = makeMat('mat_sack_contents', 'primary_surface', {
    color: pal.contents,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.6
  });
  const matWood = makeMat('mat_scoop_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matTag = makeMat('mat_shipping_tag', 'decal_ui', {
    color: pal.tag,
    roughness: 0.68,
    metalness: 0.0
  });
  const matBrass = makeMat('mat_sack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSeal = makeMat('mat_wax_seal', 'emissive_core', {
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
    const p = PALETTES[applied.colorway] || PALETTES.golden_grain;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_sack_contents) matByName.mat_sack_contents.color.set(p.contents);
    if (matByName.mat_scoop_wood) matByName.mat_scoop_wood.color.set(p.wood);
    if (matByName.mat_shipping_tag) matByName.mat_shipping_tag.color.set(p.tag);
    if (matByName.mat_sack_brass) matByName.mat_sack_brass.color.set(p.brass);
    if (matByName.mat_wax_seal) {
      matByName.mat_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_wax_seal, sHex, 0.12);
      setNightEmissive(matByName.mat_wax_seal, sHex, 1.25);
    }
  });

  const sackProfile = L.openTop
    ? [
        [0, 0],
        [L.rBase * 0.86, 0],
        [L.rBase, 0.03 * S],
        [L.rBelly * 0.96, L.sackH * 0.16],
        [L.rBelly, L.bellyY],
        [L.rBelly * 0.94, L.sackH * 0.56],
        [L.rShoulder, L.sackH * 0.74],
        [L.rNeck * 1.02, L.neckY],
        [L.rRim, L.sackH * 0.96],
        [L.rRim * 0.94, L.sackH],
        [L.rNeck * 0.86, L.sackH * 0.96],
        [L.rNeck * 0.78, L.sackH * 0.80],
        [0, L.sackH * 0.78]
      ]
    : [
        [0, 0],
        [L.rBase * 0.86, 0],
        [L.rBase, 0.03 * S],
        [L.rBelly * 0.97, L.sackH * 0.15],
        [L.rBelly, L.bellyY],
        [L.rBelly * 0.92, L.sackH * 0.52],
        [L.rShoulder, L.sackH * 0.65],
        [L.rNeck, L.neckY],
        [L.rNeck * 1.18, L.sackH * 0.81],
        [L.rRim, L.sackH * 0.95],
        [L.rRim * 0.86, L.sackH],
        [L.rNeck * 0.55, L.sackH * 0.93],
        [0, L.sackH * 0.86]
      ];

  const sackGeo = makeLatheProfile(sackProfile, 20, [L.scaleX, 1.0, L.scaleZ]);
  const sackMesh = markNamedPart(makeMesh('sack_body', sackGeo, matBurlap));
  animGroup.add(sackMesh);
  sackGeo.dispose();

  const earGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.78, seed: 11
  });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ear = markNamedPart(makeMesh(`sack_corner_ear_${sideTag}`, earGeo, matBurlap));
    ear.position.set(sx * (L.rBase * L.scaleX + 0.014 * S), 0.066 * S, 0.015 * S * sx);
    ear.rotation.set(0.12 * sx, 0.18 * sx, -0.35 * sx);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const slumpGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 23
  });
  for (const [idx, ang] of [[1, 0.52], [2, 2.55], [3, -2.52], [4, -0.58]]) {
    const fold = makeMesh(`sack_base_fold_${idx}`, slumpGeo, matBurlap);
    const fx = Math.sin(ang) * L.rBelly * L.scaleX * 0.74;
    const fz = Math.cos(ang) * L.rBelly * L.scaleZ * 0.74;
    fold.position.set(fx, 0.115 * S, fz);
    fold.rotation.set(0, ang, (rand() - 0.5) * 0.08);
    animGroup.add(fold);
  }
  slumpGeo.dispose();

  const stitchGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.4);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const seamPts = [
      [sx * L.rBase * L.scaleX * 0.99, 0.06 * S, 0],
      [sx * L.rBelly * L.scaleX * 0.99, L.bellyY, 0.006 * S * sx],
      [sx * L.rShoulder * L.scaleX * 0.99, L.sackH * 0.65, 0],
      [sx * L.rNeck * L.scaleX * 1.01, L.neckY, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, 0.012 * S, 12, 6, { profile: 'round' });
    const seamMesh = markNamedPart(makeMesh(`sack_seam_welt_${sideTag}`, seamGeo, matPatch));
    animGroup.add(seamMesh);
    seamGeo.dispose();

    for (const [sIdx, frac] of [[1, 0.22], [2, 0.44], [3, 0.62]]) {
      const yPos = L.sackH * frac;
      const rAtY = frac < 0.45 ? L.rBelly * 0.99 : L.rShoulder * 1.02;
      const st = makeMesh(`sack_seam_stitch_${sideTag}_${sIdx}`, stitchGeo, matRope);
      st.position.set(sx * rAtY * L.scaleX, yPos, 0);
      st.rotation.set((rand() - 0.5) * 0.14, 0, sx * 0.15);
      animGroup.add(st);
    }
  }
  stitchGeo.dispose();

  if (L.openTop) {
    const cuffPts = [];
    const cuffSegs = 16;
    for (let i = 0; i < cuffSegs; i++) {
      const a = (i / cuffSegs) * Math.PI * 2;
      const wobble = 1 + 0.03 * Math.sin(a * 3 + 0.5);
      cuffPts.push([
        Math.cos(a) * L.rRim * L.scaleX * 0.97 * wobble,
        L.sackH * 0.955 + 0.010 * S * Math.sin(a * 4),
        Math.sin(a) * L.rRim * L.scaleZ * 0.97 * wobble
      ]);
    }
    const cuffGeo = makeTaperedTube(cuffPts, 0.036 * S, 24, 8, { closed: true, profile: 'round' });
    const cuffMesh = markNamedPart(makeMesh('sack_rolled_cuff', cuffGeo, matPatch));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const moundGeo = makeSmoothBlob(L.rNeck * 0.98, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: L.scaleX * 0.96, scaleY: 0.56, scaleZ: L.scaleZ * 0.96, seed: 31
    });
    const moundMesh = markNamedPart(makeMesh('sack_contents_mound', moundGeo, matContents));
    moundMesh.position.set(0, L.sackH * 0.91, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const nuggetGeo = makeFaceted(makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.12, freq: 2.2, scaleX: 1.2, scaleY: 0.7, scaleZ: 0.9, seed: 37 }));
    for (const [nIdx, nx, ny, nz] of [
      [1, -0.06, 0.065, 0.04],
      [2, 0.07, 0.055, -0.03],
      [3, 0.01, 0.082, 0.02],
      [4, -0.05, 0.045, -0.07],
      [5, 0.08, 0.038, 0.06]
    ]) {
      const nug = makeMesh(`sack_top_nugget_${nIdx}`, nuggetGeo, matContents);
      nug.position.set(nx * S * L.sackFullness, L.sackH * 0.92 + ny * S, nz * S * L.sackFullness);
      nug.rotation.set(0.4 * nIdx, 0.9 * nIdx, 0.3 * nIdx);
      animGroup.add(nug);
    }
    nuggetGeo.dispose();
  } else {
    const foldGeo = makeSmoothBlob(0.078 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.95, seed: 41
    });
    for (const [fIdx, ang] of [[1, 0.35], [2, 1.85], [3, 3.40], [4, 4.95]]) {
      const ruffle = makeMesh(`sack_crown_fold_${fIdx}`, foldGeo, matBurlap);
      ruffle.position.set(
        Math.cos(ang) * L.rRim * L.scaleX * 0.46,
        L.sackH * 0.895,
        Math.sin(ang) * L.rRim * L.scaleZ * 0.46
      );
      ruffle.rotation.set(0.22 * Math.sin(ang), -ang, -0.22 * Math.cos(ang));
      animGroup.add(ruffle);
    }
    foldGeo.dispose();
  }

  const ropeCoilCount = L.openTop ? 2 : 3;
  for (let c = 0; c < ropeCoilCount; c++) {
    const coilPts = [];
    const yCoil = L.neckY + (c - (ropeCoilCount - 1) * 0.5) * L.rRope * 1.45;
    const rFactor = L.openTop ? 1.03 : 1.08 + Math.abs(c - 1) * 0.04;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      coilPts.push([
        Math.cos(a) * L.rNeck * L.scaleX * rFactor,
        yCoil + 0.004 * S * Math.sin(a * 2 + c),
        Math.sin(a) * L.rNeck * L.scaleZ * rFactor
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope, 22, 7, { closed: true, profile: 'round' });
    const coilMesh = markNamedPart(makeMesh(`sack_neck_rope_${c + 1}`, coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  const knotX = 0.045 * S;
  const knotZ = L.rNeck * L.scaleZ * (L.openTop ? 1.06 : 1.14);
  const knotGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.25, scaleY: 0.9, scaleZ: 0.85, seed: 51 });
  const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
  knotMesh.position.set(knotX, L.neckY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const tail1Geo = makeTaperedTube(
    [
      [knotX, L.neckY, knotZ],
      [knotX + 0.065 * S, L.neckY - 0.055 * S, knotZ + 0.042 * S],
      [knotX + 0.095 * S, L.neckY - 0.145 * S, knotZ + 0.068 * S]
    ],
    [0.017 * S, 0.015 * S, 0.019 * S],
    10,
    6,
    { profile: 'round' }
  );
  const tail1Mesh = markNamedPart(makeMesh('sack_rope_tail_l', tail1Geo, matRope));
  animGroup.add(tail1Mesh);
  tail1Geo.dispose();

  const tail2Geo = makeTaperedTube(
    [
      [knotX - 0.012 * S, L.neckY - 0.005 * S, knotZ],
      [knotX - 0.055 * S, L.neckY - 0.075 * S, knotZ + 0.048 * S],
      [knotX - 0.072 * S, L.neckY - 0.170 * S, knotZ + 0.062 * S]
    ],
    [0.017 * S, 0.015 * S, 0.018 * S],
    10,
    6,
    { profile: 'round' }
  );
  const tail2Mesh = markNamedPart(makeMesh('sack_rope_tail_r', tail2Geo, matRope));
  animGroup.add(tail2Mesh);
  tail2Geo.dispose();

  const tagAnchorX = -0.115 * S * L.sackFullness;
  const tagAnchorY = L.neckY - 0.012 * S;
  const tagAnchorZ = L.rNeck * L.scaleZ * 1.02;
  const tagPosX = tagAnchorX - 0.042 * S;
  const tagPosY = L.neckY - 0.135 * S;
  const tagPosZ = L.rBelly * L.scaleZ * 0.90 + 0.025 * S;

  makeStrutBetween(
    'sack_tag_twine',
    [tagAnchorX, tagAnchorY, tagAnchorZ],
    [tagPosX + 0.010 * S, tagPosY + 0.052 * S, tagPosZ - 0.004 * S],
    0.0055 * S,
    matRope,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  const tagPts = [
    [-0.036 * S, 0.056 * S],
    [0.036 * S, 0.056 * S],
    [0.050 * S, 0.034 * S],
    [0.050 * S, -0.058 * S],
    [-0.050 * S, -0.058 * S],
    [-0.050 * S, 0.034 * S]
  ];
  const tagGeo = makeBeveledExtrude(tagPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const tagMesh = markNamedPart(makeMesh('sack_shipping_tag', tagGeo, matTag));
  tagMesh.position.set(tagPosX, tagPosY, tagPosZ);
  tagMesh.rotation.set(-0.24, -0.34, 0.14);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.011 * S, 0.004 * S, 8, 12));
  const grommet = makeMesh('sack_tag_grommet', grommetGeo, matBrass);
  grommet.position.set(0, 0.036 * S, 0.006 * S);
  tagMesh.add(grommet);
  grommetGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.022 * S, 0.025 * S, 0.010 * S, 10)));
  const sealMesh = markNamedPart(makeMesh('sack_wax_seal', sealGeo, matSeal, false));
  sealMesh.rotation.x = Math.PI / 2;
  sealMesh.position.set(0, -0.016 * S, 0.009 * S);
  tagMesh.add(sealMesh);
  sealGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_sack_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.fillStyle = pal.stencil;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, 38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.27);
    ctx2d.lineTo(w * 0.5, h * 0.53);
    ctx2d.moveTo(w * 0.42, h * 0.35);
    ctx2d.lineTo(w * 0.5, h * 0.41);
    ctx2d.lineTo(w * 0.58, h * 0.35);
    ctx2d.moveTo(w * 0.42, h * 0.45);
    ctx2d.lineTo(w * 0.5, h * 0.50);
    ctx2d.lineTo(w * 0.58, h * 0.45);
    ctx2d.stroke();

    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.72, w - 76);
  }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0 });

  mountSurfaceDecal('sack_front_stencil', sackMesh, matStencilDecal, [0.24 * S * L.sackFullness, 0.24 * S * L.sackFullness], {
    face: '+z',
    offsetUV: [0.02 * S, -0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasSideScoopAndPatch) {
    const patchGeo = makeRoundedBox(0.145 * S, 0.135 * S, 0.018 * S, 0.006 * S, 2, 2.3);
    const patchMesh = markNamedPart(makeMesh('sack_back_patch', patchGeo, matPatch));
    patchMesh.position.set(-0.045 * S, L.bellyY + 0.04 * S, -L.rBelly * L.scaleZ * 0.96);
    patchMesh.rotation.set(0.08, 0.12, -0.16);
    animGroup.add(patchMesh);
    patchGeo.dispose();

    const pStitchGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (const [psIdx, px, py, rz] of [
      [1, -0.058, 0.054, 0.65],
      [2, 0.058, 0.054, -0.65],
      [3, -0.058, -0.054, -0.65],
      [4, 0.058, -0.054, 0.65]
    ]) {
      const pst = makeMesh(`sack_patch_stitch_${psIdx}`, pStitchGeo, matRope);
      pst.position.set(px * S, py * S, -0.007 * S);
      pst.rotation.z = rz;
      patchMesh.add(pst);
    }
    pStitchGeo.dispose();

    const scoopBaseX = L.rBelly * L.scaleX + L.rScoop + 0.018 * S;
    const scoopBaseZ = 0.085 * S;
    const scoopBowlProfile = [
      [0, 0],
      [L.rScoop * 0.72, 0],
      [L.rScoop, 0.022 * S],
      [L.rScoop * 1.04, 0.115 * S],
      [L.rScoop * 0.90, 0.125 * S],
      [L.rScoop * 0.80, 0.032 * S],
      [0, 0.024 * S]
    ];
    const scoopBowlGeo = makeLatheProfile(scoopBowlProfile, 14, [1.0, 1.0, 0.92]);
    const scoopBowl = markNamedPart(makeMesh('grain_scoop_bowl', scoopBowlGeo, matWood));
    scoopBowl.position.set(scoopBaseX, 0.004 * S, scoopBaseZ);
    scoopBowl.rotation.set(-0.14, 0.35, 0.22);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.022 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 12));
    const ferrule = makeMesh('grain_scoop_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(0, 0.118 * S, 0);
    scoopBowl.add(ferrule);
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0],
      [0.017 * S, 0],
      [0.015 * S, 0.055 * S],
      [0.021 * S, 0.118 * S],
      [0.015 * S, 0.145 * S],
      [0, 0.152 * S]
    ], 12);
    const scoopHandle = markNamedPart(makeMesh('grain_scoop_handle', handleGeo, matWood));
    scoopHandle.position.set(0, 0.136 * S, 0);
    scoopBowl.add(scoopHandle);
    handleGeo.dispose();

    const spillGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.8, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 67
    });
    for (const [spIdx, dx, dz, sc] of [
      [1, -0.015, 0.095, 1.0],
      [2, 0.055, 0.065, 0.78],
      [3, -0.065, 0.125, 0.68]
    ]) {
      const spill = makeMesh(`sack_spilled_grain_${spIdx}`, spillGeo, matContents);
      spill.position.set(scoopBaseX + dx * S, 0.018 * S * sc, scoopBaseZ + dz * S);
      spill.scale.setScalar(sc);
      spill.rotation.y = spIdx * 1.1;
      animGroup.add(spill);
    }
    spillGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.openTop ? L.sackH + 0.05 * S : L.sackH * 0.96, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.bellyY, L.rBelly * L.scaleZ + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-(L.rBelly * L.scaleX + 0.14 * S), 0, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sack_body',
    type: 'capsule',
    axis: 'y',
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