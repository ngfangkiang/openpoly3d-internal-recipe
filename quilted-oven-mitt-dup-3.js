// Asset: quilted_oven_mitt | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi sculpted quilted oven mitt with lofted palm/thumb, 3D diamond puffs,
// bias-tape piping, brass grommet hang-loop, woven cuff badge, and optional silicone grip ribs.

export const meta = {
  id: 'quilted_oven_mitt',
  name: 'Quilted Oven Mitt',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_utensil', 'heat_protection', 'customizable_colorway'],
  sceneTags: ['kitchen', 'baking', 'oven_mitt', 'quilted', 'culinary', 'cozy', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or equipping the quilted oven mitt',
    hang_loop: 'Side hanging loop anchor for kitchen wall hooks or overhead pot racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gingham_cherry',
      options: ['gingham_cherry', 'sage_bakery', 'cobalt_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cuffLength: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.08,
      max: 0.16,
      step: 0.02
    },
    hasSiliconeGrip: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cherry Gingham Mitt',
      values: { colorway: 'gingham_cherry', accentColor: '', cuffLength: 0.11, hasSiliconeGrip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Farmhouse',
      values: { colorway: 'sage_bakery', accentColor: '', cuffLength: 0.08, hasSiliconeGrip: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Long Gauntlet Bistro',
      values: { colorway: 'cobalt_bistro', accentColor: '', cuffLength: 0.16, hasSiliconeGrip: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Warm Hearth Bakery',
      values: { colorway: 'cobalt_bistro', accentColor: '#FF9E2C', cuffLength: 0.12, hasSiliconeGrip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Cloth Cuff',
      values: { colorway: 'gingham_cherry', accentColor: '#D4A24C', cuffLength: 0.14, hasSiliconeGrip: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cast_iron_skillet',
    'artisan_sourdough_loaf',
    'wooden_rolling_pin',
    'copper_baking_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeRoundedBox,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gingham_cherry', 'sage_bakery', 'cobalt_bistro'], 'gingham_cherry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cuffLength = clamp(options.cuffLength, 0.08, 0.16, 0.11);
  const hasSiliconeGrip = options.hasSiliconeGrip !== undefined ? Boolean(options.hasSiliconeGrip) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, cuffLength, hasSiliconeGrip, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    gingham_cherry: {
      fabric: '#C93B4B',
      puff: '#D94F5E',
      trim: '#FFF6E5',
      liner: '#5A3A22',
      silicone: '#2E333B',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    sage_bakery: {
      fabric: '#4E8464',
      puff: '#609876',
      trim: '#F2E5C9',
      liner: '#4D3B2C',
      silicone: '#3A414A',
      brass: '#C99846',
      glow: '#FFD166'
    },
    cobalt_bistro: {
      fabric: '#2F6FD6',
      puff: '#4382E6',
      trim: '#EEF5FB',
      liner: '#2C3442',
      silicone: '#252B34',
      brass: '#E2B456',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gingham_cherry;
  const trimHex = resolveHex(accentColor, pal.trim);
  const glowHex = resolveHex(accentColor, pal.glow);

  const cuffH = cuffLength * S;
  const palmH = 0.255 * S;
  const totalH = cuffH + palmH;
  const rCuffX = 0.084 * S;
  const rCuffZ = 0.044 * S;
  const rPalmX = 0.104 * S;
  const rPalmZ = 0.046 * S;
  const rThumb = 0.038 * S;
  const thumbLen = 0.098 * S;
  const rPiping = 0.0085 * S;
  const rGrommet = 0.015 * S;

  const L = strictLayout({
    S, cuffH, palmH, totalH,
    rCuffX, rCuffZ, rPalmX, rPalmZ, rThumb, thumbLen, rPiping, rGrommet,
    hasSiliconeGrip: hasSiliconeGrip ? 1 : 0
  });

  const matFabric = makeMat('mat_mitt_fabric', 'primary_surface', {
    color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matPuff = makeMat('mat_mitt_puff', 'primary_surface', {
    color: pal.puff, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_mitt_trim', 'secondary_trim', {
    color: trimHex, roughness: 0.78, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
  });
  const matLiner = makeMat('mat_mitt_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSilicone = makeMat('mat_mitt_silicone', 'organic_skin', {
    color: pal.silicone, roughness: 0.34, metalness: 0.04, microKind: 'rubber', clearcoat: 0.24, clearcoatRoughness: 0.32
  });
  const matBrass = makeMat('mat_mitt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_mitt_emblem_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gingham_cherry;
    const tHex = rHex(applied.accentColor, p.trim);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mitt_fabric) matByName.mat_mitt_fabric.color.set(p.fabric);
    if (matByName.mat_mitt_puff) matByName.mat_mitt_puff.color.set(p.puff);
    if (matByName.mat_mitt_trim) matByName.mat_mitt_trim.color.set(tHex);
    if (matByName.mat_mitt_liner) matByName.mat_mitt_liner.color.set(p.liner);
    if (matByName.mat_mitt_silicone) matByName.mat_mitt_silicone.color.set(p.silicone);
    if (matByName.mat_mitt_brass) matByName.mat_mitt_brass.color.set(p.brass);
    if (matByName.mat_mitt_emblem_glow) {
      matByName.mat_mitt_emblem_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mitt_emblem_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_mitt_emblem_glow, gHex, 1.35);
    }
  });

  // 1. Cuff Body (flared plush oval gauntlet base)
  const cuffGeo = makeLoftSurface(
    [[0, 0.008 * S, 0], [0, L.cuffH * 0.5, 0], [0, L.cuffH + 0.010 * S, 0]],
    [
      { t: 0.0, profile: 'circle', scaleX: L.rCuffX * 1.05, scaleY: L.rCuffZ * 1.04 },
      { t: 0.5, profile: 'circle', scaleX: L.rCuffX * 0.98, scaleY: L.rCuffZ * 0.96 },
      { t: 1.0, profile: 'circle', scaleX: L.rCuffX * 0.95, scaleY: L.rCuffZ * 0.94 }
    ],
    { tubularSeg: 8, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const cuffMesh = markNamedPart(makeMesh('mitt_cuff_body', cuffGeo, matFabric));
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  // Inner fleece lining rim tucked at bottom of cuff
  const linerRimPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    linerRimPts.push([Math.cos(a) * L.rCuffX * 0.86, 0.011 * S, Math.sin(a) * L.rCuffZ * 0.84]);
  }
  const linerRimGeo = makeTaperedTube(linerRimPts, 0.011 * S, 16, 8, { closed: true });
  animGroup.add(makeMesh('mitt_cuff_inner_liner', linerRimGeo, matLiner));
  linerRimGeo.dispose();

  // Bottom hem bias-tape piping
  const hemPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    hemPts.push([Math.cos(a) * L.rCuffX * 1.05, 0.010 * S, Math.sin(a) * L.rCuffZ * 1.04]);
  }
  const hemGeo = makeTaperedTube(hemPts, L.rPiping * 1.15, 18, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_hem_piping', hemGeo, matTrim)));
  hemGeo.dispose();

  // Cuff-to-palm folded welt collar
  const collarPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    collarPts.push([Math.cos(a) * (L.rCuffX * 0.98), L.cuffH, Math.sin(a) * (L.rCuffZ * 1.01)]);
  }
  const collarGeo = makeTaperedTube(collarPts, L.rPiping * 1.25, 18, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_collar', collarGeo, matTrim)));
  collarGeo.dispose();

  // 2. Main Sculpted Padded Palm & Fingertip Dome
  const palmGeo = makeLoftSurface(
    [
      [0, L.cuffH - 0.010 * S, 0],
      [-0.004 * S, L.cuffH + L.palmH * 0.28, 0.005 * S],
      [-0.006 * S, L.cuffH + L.palmH * 0.62, 0.009 * S],
      [-0.004 * S, L.cuffH + L.palmH * 0.88, 0.006 * S],
      [-0.002 * S, L.totalH, 0.002 * S]
    ],
    [
      { t: 0.00, profile: 'circle', scaleX: L.rCuffX * 0.96, scaleY: L.rCuffZ * 0.95 },
      { t: 0.25, profile: 'circle', scaleX: L.rPalmX * 0.98, scaleY: L.rPalmZ * 1.04 },
      { t: 0.56, profile: 'circle', scaleX: L.rPalmX * 1.02, scaleY: L.rPalmZ * 1.02 },
      { t: 0.82, profile: 'circle', scaleX: L.rPalmX * 0.84, scaleY: L.rPalmZ * 0.82 },
      { t: 0.94, profile: 'circle', scaleX: L.rPalmX * 0.48, scaleY: L.rPalmZ * 0.48 },
      { t: 1.00, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.006 * S }
    ],
    { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const palmMesh = markNamedPart(makeMesh('mitt_palm_body', palmGeo, matFabric));
  animGroup.add(palmMesh);
  palmGeo.dispose();

  // 3. Sculpted Opposable Thumb Pocket (+X side, embedded cleanly into palm)
  const thumbPts = [
    [L.rPalmX * 0.48, L.cuffH + L.palmH * 0.14, 0.006 * S],
    [L.rPalmX * 0.96, L.cuffH + L.palmH * 0.26, 0.014 * S],
    [L.rPalmX + L.thumbLen * 0.48, L.cuffH + L.palmH * 0.42, 0.019 * S],
    [L.rPalmX + L.thumbLen * 0.72, L.cuffH + L.palmH * 0.54, 0.018 * S]
  ];
  const thumbGeo = makeLoftSurface(
    thumbPts,
    [
      { t: 0.00, profile: 'circle', scaleX: L.rThumb * 1.06, scaleY: L.rThumb * 1.24 },
      { t: 0.40, profile: 'circle', scaleX: L.rThumb * 0.92, scaleY: L.rThumb * 1.05 },
      { t: 0.80, profile: 'circle', scaleX: L.rThumb * 0.74, scaleY: L.rThumb * 0.82 },
      { t: 0.94, profile: 'circle', scaleX: L.rThumb * 0.42, scaleY: L.rThumb * 0.44 },
      { t: 1.00, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.005 * S }
    ],
    { tubularSeg: 10, radialSeg: 14, normalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const thumbMesh = markNamedPart(makeMesh('mitt_thumb_body', thumbGeo, matFabric));
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  // 4. Perimeter Bias-Tape Piping (outer silhouette seam & thumb seam)
  const outerPipePts = [
    [-L.rCuffX * 0.97, L.cuffH, 0.001 * S],
    [-L.rPalmX * 0.99, L.cuffH + L.palmH * 0.26, 0.005 * S],
    [-L.rPalmX * 1.03, L.cuffH + L.palmH * 0.58, 0.009 * S],
    [-L.rPalmX * 0.84, L.cuffH + L.palmH * 0.83, 0.006 * S],
    [-L.rPalmX * 0.42, L.totalH - 0.006 * S, 0.003 * S],
    [0, L.totalH + 0.002 * S, 0.002 * S],
    [L.rPalmX * 0.44, L.totalH - 0.006 * S, 0.003 * S],
    [L.rPalmX * 0.86, L.cuffH + L.palmH * 0.82, 0.006 * S],
    [L.rPalmX * 1.01, L.cuffH + L.palmH * 0.56, 0.009 * S],
    [L.rPalmX * 0.96, L.cuffH + L.palmH * 0.36, 0.011 * S]
  ];
  const outerPipeGeo = makeTaperedTube(outerPipePts, L.rPiping, 24, 8);
  animGroup.add(markNamedPart(makeMesh('mitt_outer_piping', outerPipeGeo, matTrim)));
  outerPipeGeo.dispose();

  const thumbPipePts = [
    [L.rPalmX * 0.94, L.cuffH + L.palmH * 0.36, 0.012 * S],
    [L.rPalmX + L.thumbLen * 0.38, L.cuffH + L.palmH * 0.52, 0.017 * S],
    [L.rPalmX + L.thumbLen * 0.72, L.cuffH + L.palmH * 0.56, 0.018 * S],
    [L.rPalmX + L.thumbLen * 0.76, L.cuffH + L.palmH * 0.44, 0.017 * S],
    [L.rPalmX + L.thumbLen * 0.44, L.cuffH + L.palmH * 0.24, 0.013 * S],
    [L.rCuffX * 0.98, L.cuffH + 0.006 * S, 0.004 * S]
  ];
  const thumbPipeGeo = makeTaperedTube(thumbPipePts, L.rPiping * 0.92, 16, 8);
  animGroup.add(makeMesh('mitt_thumb_piping', thumbPipeGeo, matTrim));
  thumbPipeGeo.dispose();

  // 5. 3D Quilted Diamond Puffs (Front +Z and Back -Z for 4-view tactile richness)
  const puffGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.35);
  const puffGrid = [
    [-0.036, 0.24, 1.00], [0.032, 0.24, 1.00],
    [-0.038, 0.50, 1.02], [0.034, 0.50, 1.02],
    [-0.030, 0.74, 0.86], [0.028, 0.74, 0.86]
  ];
  for (const [sideTag, sz, zCenterOff] of [['f', 1, 0.007 * S], ['b', -1, 0.005 * S]]) {
    for (let i = 0; i < puffGrid.length; i++) {
      const [px, pyFrac, pScale] = puffGrid[i];
      const puff = makeMesh(`mitt_quilt_puff_${sideTag}_${i + 1}`, puffGeo, matPuff);
      const yPos = L.cuffH + L.palmH * pyFrac;
      const zSurf = zCenterOff + sz * (L.rPalmZ * (pyFrac > 0.68 ? 0.84 : 0.96));
      puff.position.set(px * S, yPos, zSurf);
      puff.rotation.set(sz * (pyFrac > 0.68 ? -0.22 : 0.04), sz * px * 1.4, Math.PI * 0.25);
      puff.scale.set(pScale, pScale, 0.88);
      animGroup.add(puff);
    }
  }
  puffGeo.dispose();

  // Diagonal Quilting Stitch Cords (Front & Back)
  const stitchRadius = 0.0032 * S;
  for (const [sideTag, sz, zBase] of [['f', 1, 0.008 * S], ['b', -1, 0.006 * S]]) {
    const zLine = zBase + sz * (L.rPalmZ * 1.02);
    const diagSets = [
      [[-0.072 * S, L.cuffH + L.palmH * 0.22, zLine * 0.96], [0.052 * S, L.cuffH + L.palmH * 0.72, zLine * 0.92]],
      [[0.068 * S, L.cuffH + L.palmH * 0.22, zLine * 0.96], [-0.056 * S, L.cuffH + L.palmH * 0.72, zLine * 0.92]],
      [[-0.074 * S, L.cuffH + L.palmH * 0.50, zLine * 0.96], [0.022 * S, L.cuffH + L.palmH * 0.86, zLine * 0.80]],
      [[0.068 * S, L.cuffH + L.palmH * 0.50, zLine * 0.96], [-0.026 * S, L.cuffH + L.palmH * 0.86, zLine * 0.80]]
    ];
    for (let j = 0; j < diagSets.length; j++) {
      const [pA, pB] = diagSets[j];
      const pMid = [(pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, zLine * 1.03];
      const cordGeo = makeTaperedTube([pA, pMid, pB], stitchRadius, 8, 6);
      animGroup.add(makeMesh(`mitt_quilt_stitch_${sideTag}_${j + 1}`, cordGeo, matTrim, false));
      cordGeo.dispose();
    }
  }

  // 6. Side Hanging Loop & Brass Grommet (-X cuff edge, macro asymmetric accent)
  const loopY = L.cuffH * 0.54;
  const hangLoopPts = [
    [-L.rCuffX * 0.88, loopY + 0.012 * S, 0],
    [-L.rCuffX - 0.024 * S, loopY + 0.026 * S, 0],
    [-L.rCuffX - 0.044 * S, loopY, 0],
    [-L.rCuffX - 0.024 * S, loopY - 0.026 * S, 0],
    [-L.rCuffX * 0.88, loopY - 0.012 * S, 0]
  ];
  const hangLoopGeo = makeTaperedTube(hangLoopPts, 0.0075 * S, 14, 8, { profile: 'strap', widthHint: [0, 0, 1] });
  animGroup.add(markNamedPart(makeMesh('mitt_hang_loop', hangLoopGeo, matTrim)));
  hangLoopGeo.dispose();

  const grommetPts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    grommetPts.push([-L.rCuffX * 0.86 + Math.cos(a) * L.rGrommet, loopY + Math.sin(a) * L.rGrommet, L.rCuffZ * 0.42]);
  }
  const grommetGeo = bakeConvexEdgeHighlight(makeTaperedTube(grommetPts, 0.0042 * S, 14, 8, { closed: true }));
  animGroup.add(markNamedPart(makeMesh('mitt_brass_grommet_f', grommetGeo, matBrass)));
  const grommetBack = makeMesh('mitt_brass_grommet_b', grommetGeo, matBrass);
  grommetBack.position.z = -L.rCuffZ * 0.84;
  animGroup.add(grommetBack);
  grommetGeo.dispose();

  // 7. Front Woven Cuff Badge + Decal + Heat-Safe Indicator Jewel
  const badgeGeo = makeRoundedBox(0.082 * S, 0.040 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const badgeMesh = markNamedPart(makeMesh('mitt_cuff_badge', badgeGeo, matLiner));
  badgeMesh.position.set(0.004 * S, L.cuffH * 0.50, L.rCuffZ + 0.002 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_mitt_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OVEN SAFE', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('250°C • QUILTED', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('mitt_badge_decal', badgeMesh, matBadgeDecal, [0.070 * S, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Collar Brass Snap Bezel & Localized Hearth-Glow Jewel
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.006 * S, 1, 2.4));
  const bezel = makeMesh('mitt_collar_bezel', bezelGeo, matBrass);
  bezel.position.set(0.004 * S, L.cuffH, L.rCuffZ + 0.009 * S);
  animGroup.add(bezel);
  bezelGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
  const jewel = markNamedPart(makeMesh('mitt_heat_jewel', jewelGeo, matGlow, false));
  jewel.position.set(0.004 * S, L.cuffH, L.rCuffZ + 0.017 * S);
  animGroup.add(jewel);
  jewelGeo.dispose();

  // Rear Care Tag (back_34 detail)
  const careTagGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const careTag = makeMesh('mitt_back_care_tag', careTagGeo, matTrim);
  careTag.position.set(-0.026 * S, L.cuffH * 0.48, -(L.rCuffZ + 0.002 * S));
  careTag.rotation.z = -0.08;
  animGroup.add(careTag);
  careTagGeo.dispose();

  // 8. Optional Silicone Heat-Grip Ribs & Brass Hang Hook Ring (Structure Knob)
  if (hasSiliconeGrip) {
    const gripRows = [
      [0.34, 0.068],
      [0.48, 0.072],
      [0.62, 0.064],
      [0.76, 0.046]
    ];
    for (let r = 0; r < gripRows.length; r++) {
      const [yFrac, halfW] = gripRows[r];
      const yG = L.cuffH + L.palmH * yFrac;
      const zG = 0.009 * S + L.rPalmZ * (yFrac > 0.68 ? 0.90 : 1.02);
      const ribPts = [
        [-halfW * S, yG - 0.005 * S, zG - 0.004 * S],
        [-halfW * 0.35 * S, yG + 0.005 * S, zG + 0.004 * S],
        [halfW * 0.35 * S, yG - 0.005 * S, zG + 0.004 * S],
        [halfW * S, yG + 0.005 * S, zG - 0.004 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0052 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
      animGroup.add(makeMesh(`mitt_silicone_grip_${r + 1}`, ribGeo, matSilicone));
      ribGeo.dispose();
    }

    // Thumb silicone grip pads
    for (let t = 0; t < 2; t++) {
      const u = 0.38 + t * 0.24;
      const tPadPts = [
        [L.rPalmX + L.thumbLen * (u - 0.14), L.cuffH + L.palmH * (0.31 + t * 0.09), 0.017 * S + L.rThumb * 0.82],
        [L.rPalmX + L.thumbLen * (u + 0.12), L.cuffH + L.palmH * (0.36 + t * 0.09), 0.019 * S + L.rThumb * 0.84]
      ];
      const tPadGeo = makeTaperedTube(tPadPts, 0.0048 * S, 8, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
      animGroup.add(makeMesh(`mitt_thumb_grip_${t + 1}`, tPadGeo, matSilicone));
      tPadGeo.dispose();
    }

    // Brass clip ring hooked through the hanging loop
    const hookRingPts = [];
    const rHook = 0.018 * S;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      hookRingPts.push([-L.rCuffX - 0.054 * S + Math.cos(a) * rHook, loopY + Math.sin(a) * rHook * 0.35, Math.sin(a) * rHook]);
    }
    const hookRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookRingPts, 0.0038 * S, 14, 8, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('mitt_brass_hook_ring', hookRingGeo, matBrass)));
    hookRingGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.cuffH + L.palmH * 0.35, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('hang_loop', animGroup, [-(L.rCuffX + 0.044 * S), loopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_oven_mitt',
    type: 'box',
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