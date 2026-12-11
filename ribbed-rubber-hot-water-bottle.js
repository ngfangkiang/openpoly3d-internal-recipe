// Asset: ribbed_rubber_hot_water_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted pillowy rubber bladder with horizontal front/back ribs, flared funnel neck, screw stopper & optional walnut cradle.
export const meta = {
  id: 'ribbed_rubber_hot_water_bottle',
  name: 'Ribbed Rubber Hot Water Bottle',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'customizable_colorway', 'removable_stopper'],
  sceneTags: ['ecommerce', 'product', 'wellness', 'hot_water_bottle', 'rubber', 'cozy', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top-front showcase callout anchor for product spec label or status tag',
    neck_fill_port: 'Top funnel mouth anchor for steam VFX or pouring spout alignment',
    hang_loop_anchor: 'Bottom hanging tab eyelet for hook or retail display peg mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'nordic_sage', 'midnight_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 9,
      min: 5,
      max: 13,
      step: 2
    },
    hasDisplayStand: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Bottle',
      values: { colorway: 'classic_crimson', accentColor: '', bottleThickness: 0.24, ribCount: 9, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Travel Sage',
      values: { colorway: 'nordic_sage', accentColor: '', bottleThickness: 0.18, ribCount: 5, hasDisplayStand: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Plump Deep-Rib Navy',
      values: { colorway: 'midnight_navy', accentColor: '', bottleThickness: 0.32, ribCount: 13, hasDisplayStand: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Warm Thermal Glow',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', bottleThickness: 0.26, ribCount: 9, hasDisplayStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Nordic Sage',
      values: { colorway: 'nordic_sage', accentColor: '#00E5FF', bottleThickness: 0.22, ribCount: 7, hasDisplayStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'knitted_hot_water_bottle_cover',
    'ceramic_chamomile_tea_mug',
    'wooden_bedside_wellness_tray',
    'digital_infrared_thermometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_sage', 'midnight_navy'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleThickness = clamp(options.bottleThickness, 0.18, 0.32, 0.24);
  const ribCount = clampInt(options.ribCount, 5, 13, 9);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleThickness, ribCount, hasDisplayStand, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_crimson: { rubber: '#C83B45', seam: '#9E2933', stopper: '#F5EFE4', brass: '#D4A24C', wood: '#8C5E38', felt: '#2E2A2B', glow: '#FF9E2C' },
    nordic_sage:     { rubber: '#5D8E78', seam: '#466E5C', stopper: '#F6F2E8', brass: '#CFA052', wood: '#9E734A', felt: '#2A3330', glow: '#3FB950' },
    midnight_navy:   { rubber: '#2E4C7A', seam: '#20385C', stopper: '#EDEAE2', brass: '#D9AE59', wood: '#6E4A2D', felt: '#222833', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const standH = 0.125 * S;
  const standW = 0.64 * S;
  const standD = 0.42 * S;
  const footH = 0.024 * S;
  const bodyW = 0.56 * S;
  const bodyH = 0.66 * S;
  const bodyD = bottleThickness * S;
  const tabH = 0.072 * S;
  const tabW = 0.135 * S;
  const bodyBotY = hasDisplayStand ? (footH + standH - 0.014 * S) : (tabH - 0.016 * S);
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const neckH = 0.165 * S;
  const neckBotY = bodyTopY - 0.022 * S;
  const neckTopY = neckBotY + neckH;
  const rNeckWaist = 0.068 * S;
  const rFunnelTop = 0.102 * S;
  const rStopper = 0.052 * S;
  const rMedallion = 0.078 * S;
  const rEyelet = 0.020 * S;
  const rRib = 0.0085 * S;

  const L = strictLayout({
    S, standH, standW, standD, footH, bodyW, bodyH, bodyD, tabH, tabW,
    bodyBotY, bodyCenterY, bodyTopY, neckH, neckBotY, neckTopY,
    rNeckWaist, rFunnelTop, rStopper, rMedallion, rEyelet, rRib
  });

  const matRubber = makeMat('mat_hwb_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
  });
  const matSeam = makeMat('mat_hwb_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.82, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
  });
  const matStopper = makeMat('mat_hwb_stopper', 'secondary_trim', {
    color: pal.stopper, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.25
  });
  const matBrass = makeMat('mat_hwb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_hwb_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matFelt = makeMat('mat_hwb_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_hwb_glass', 'glass_clear', {
    color: '#EAF6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_hwb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_hwb_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5EFE4';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THERMO RUBBER 2.0L', w * 0.5, h * 0.38, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('RIBBED NATURAL LATEX', w * 0.5, h * 0.70, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });

  const matFrontBadge = makeCanvasDecal('mat_hwb_front_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.seam;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F5EFE4';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    for (let i = -1; i <= 1; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 88, cy - 26 + i * 32);
      ctx2d.quadraticCurveTo(cx - 44, cy - 48 + i * 32, cx, cy - 26 + i * 32);
      ctx2d.quadraticCurveTo(cx + 44, cy - 4 + i * 32, cx + 88, cy - 26 + i * 32);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F5EFE4';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('2.0L', cx, cy + 92, w * 0.56);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.58, metalness: 0.08 });

  const matBackBadge = makeCanvasDecal('mat_hwb_back_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.seam;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6DEC8';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5EFE4';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 80°C', cx, cy - 36, w * 0.68);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillText('DO NOT BOIL', cx, cy + 28, w * 0.66);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillStyle = '#E6DEC8';
    ctx2d.fillText('BS 1970 SAFE', cx, cy + 84, w * 0.60);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hwb_rubber) matByName.mat_hwb_rubber.color.set(p.rubber);
    if (matByName.mat_hwb_seam) matByName.mat_hwb_seam.color.set(p.seam);
    if (matByName.mat_hwb_stopper) matByName.mat_hwb_stopper.color.set(p.stopper);
    if (matByName.mat_hwb_brass) matByName.mat_hwb_brass.color.set(p.brass);
    if (matByName.mat_hwb_wood) matByName.mat_hwb_wood.color.set(p.wood);
    if (matByName.mat_hwb_felt) matByName.mat_hwb_felt.color.set(p.felt);
    if (matByName.mat_hwb_glow) {
      matByName.mat_hwb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hwb_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_hwb_glow, gHex, 1.40);
    }
    if (matByName.mat_hwb_plaque_decal) {
      setDayEmissive(matByName.mat_hwb_plaque_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_hwb_plaque_decal, gHex, 1.05);
    }
  });

  const makeSquirclePts = (rx, rz, exp, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pts.push([
        Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp) * rx,
        Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp) * rz
      ]);
    }
    return pts;
  };

  const stationDefs = [
    { t: 0.00, rx: 0.72, rz: 0.24, exp: 2.5 },
    { t: 0.12, rx: 0.96, rz: 0.84, exp: 2.6 },
    { t: 0.34, rx: 1.00, rz: 1.00, exp: 2.6 },
    { t: 0.58, rx: 0.99, rz: 0.98, exp: 2.6 },
    { t: 0.78, rx: 0.93, rz: 0.86, exp: 2.5 },
    { t: 0.92, rx: 0.70, rz: 0.58, exp: 2.3 },
    { t: 1.00, rx: 0.29, rz: 0.52, exp: 2.0 }
  ];

  const evalBladderHalf = (u) => {
    const uc = Math.max(0, Math.min(1, u));
    for (let i = 0; i < stationDefs.length - 1; i++) {
      const a = stationDefs[i];
      const b = stationDefs[i + 1];
      if (uc >= a.t && uc <= b.t) {
        const f = (uc - a.t) / Math.max(1e-5, b.t - a.t);
        const s = f * f * (3 - 2 * f);
        return {
          hw: (a.rx + (b.rx - a.rx) * s) * L.bodyW * 0.5,
          hd: (a.rz + (b.rz - a.rz) * s) * L.bodyD * 0.5,
          exp: a.exp + (b.exp - a.exp) * s
        };
      }
    }
    const last = stationDefs[stationDefs.length - 1];
    return { hw: last.rx * L.bodyW * 0.5, hd: last.rz * L.bodyD * 0.5, exp: last.exp };
  };

  const radialSeg = lodSeg(24, 14);
  const loftPath = stationDefs.map((st) => [0, L.bodyBotY + st.t * L.bodyH, 0]);
  const loftStations = stationDefs.map((st) => ({
    t: st.t,
    profile: makeSquirclePts(st.rx * L.bodyW * 0.5, st.rz * L.bodyD * 0.5, st.exp, radialSeg),
    scaleX: 1,
    scaleY: 1
  }));

  const bodyGeo = makeLoftSurface(loftPath, loftStations, {
    tubularSeg: lodSeg(22, 12),
    radialSeg,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('bottle_body_main', bodyGeo, matRubber));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const weltPts = [];
  const weltSamples = 26;
  for (let i = 0; i <= weltSamples; i++) {
    const f = i / weltSamples;
    const ang = -Math.PI * 0.36 + f * (Math.PI * 1.72);
    const u = 0.5 + 0.49 * Math.sin(ang);
    const { hw } = evalBladderHalf(u);
    const x = Math.cos(ang) * (hw + 0.008 * S);
    const y = L.bodyBotY + u * L.bodyH;
    weltPts.push([x, y, 0]);
  }
  const weltGeo = makeTaperedTube(weltPts, 0.015 * S, lodSeg(30, 16), lodSeg(8, 6), {
    profile: 'strap', aspect: 0.72, widthHint: [0, 0, 1], capEnds: true
  });
  const weltMesh = markNamedPart(makeMesh('bottle_seam_welt', weltGeo, matSeam));
  animGroup.add(weltMesh);
  weltGeo.dispose();

  const tabHolePts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    tabHolePts.push([Math.cos(a) * L.rEyelet, -0.022 * S + Math.sin(a) * L.rEyelet]);
  }
  const tabOutline = [
    [-L.tabW * 0.5, 0.024 * S],
    [L.tabW * 0.5, 0.024 * S],
    [L.tabW * 0.42, -L.tabH + 0.024 * S],
    [0, -L.tabH + 0.016 * S],
    [-L.tabW * 0.42, -L.tabH + 0.024 * S]
  ];
  const tabGeo = makeBeveledExtrude(tabOutline, 0.026 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [tabHolePts]
  });
  const tabMesh = markNamedPart(makeMesh('bottle_hang_tab', tabGeo, matSeam));
  tabMesh.position.set(0, L.bodyBotY + 0.002 * S, 0);
  animGroup.add(tabMesh);
  tabGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rEyelet + 0.003 * S, 0.0055 * S, 8, 16);
  const grommetMesh = markNamedPart(makeMesh('bottle_hang_grommet', grommetGeo, matBrass));
  grommetMesh.position.set(0, L.bodyBotY - 0.020 * S, 0);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const ribStartU = 0.14;
  const ribEndU = 0.63;
  for (let ri = 0; ri < ribCount; ri++) {
    const frac = ribCount > 1 ? ri / (ribCount - 1) : 0.5;
    const u = ribStartU + frac * (ribEndU - ribStartU);
    const y = L.bodyBotY + u * L.bodyH;
    const { hw, hd, exp } = evalBladderHalf(u);
    const spanX = hw * 0.84;
    for (const sz of [1, -1]) {
      const pts = [];
      const segs = 8;
      for (let k = 0; k <= segs; k++) {
        const x = -spanX + (2 * spanX * k) / segs;
        const nx = Math.min(0.96, Math.abs(x) / Math.max(1e-4, hw));
        const zSurf = hd * Math.pow(Math.max(0.02, 1 - Math.pow(nx, exp)), 1 / exp);
        pts.push([x, y, sz * (zSurf - 0.0025 * S)]);
      }
      const ribGeo = makeTaperedTube(pts, L.rRib, lodSeg(10, 6), 6, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, sz], capEnds: true
      });
      const ribMesh = makeMesh(`bottle_rib_${sz > 0 ? 'f' : 'b'}_${ri + 1}`, ribGeo, matRubber);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  for (const sx of [-1, 1]) {
    for (const [fi, zFrac] of [[-0.24], [0.24]].entries()) {
      const flutePts = [];
      for (let k = 0; k <= 6; k++) {
        const u = 0.22 + (k / 6) * 0.44;
        const { hw, hd, exp } = evalBladderHalf(u);
        const zLocal = zFrac * hd;
        const nz = Math.min(0.95, Math.abs(zLocal) / Math.max(1e-4, hd));
        const xSurf = hw * Math.pow(Math.max(0.02, 1 - Math.pow(nz, exp)), 1 / exp);
        flutePts.push([sx * (xSurf - 0.002 * S), L.bodyBotY + u * L.bodyH, zLocal]);
      }
      const fluteGeo = makeTaperedTube(flutePts, 0.0068 * S, 8, 6, {
        profile: 'd_trim', aspect: 1.1, normalHint: [sx, 0, 0], capEnds: true
      });
      const fluteMesh = makeMesh(`bottle_side_flute_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, fluteGeo, matSeam);
      animGroup.add(fluteMesh);
      fluteGeo.dispose();
    }
  }

  const badgeU = 0.77;
  const badgeY = L.bodyBotY + badgeU * L.bodyH;
  const badgeSlice = evalBladderHalf(badgeU);
  const badgeDepth = 0.026 * S;
  const medallionGeo = makeLatheProfile([
    [0, -badgeDepth * 0.5],
    [L.rMedallion * 0.96, -badgeDepth * 0.5],
    [L.rMedallion, -badgeDepth * 0.1],
    [L.rMedallion * 0.96, badgeDepth * 0.42],
    [L.rMedallion * 0.88, badgeDepth * 0.5],
    [0, badgeDepth * 0.5]
  ], lodSeg(24, 14), null, 38);

  const frontMedallion = markNamedPart(makeMesh('bottle_front_medallion', medallionGeo, matSeam));
  frontMedallion.rotation.x = Math.PI * 0.5;
  frontMedallion.position.set(0, badgeY, badgeSlice.hd - 0.005 * S);
  animGroup.add(frontMedallion);

  const backMedallion = markNamedPart(makeMesh('bottle_back_medallion', medallionGeo, matSeam));
  backMedallion.rotation.x = -Math.PI * 0.5;
  backMedallion.position.set(0, badgeY, -badgeSlice.hd + 0.005 * S);
  animGroup.add(backMedallion);
  medallionGeo.dispose();

  const decalDiam = L.rMedallion * 1.72;
  mountSurfaceDecal('bottle_front_badge_decal', frontMedallion, matFrontBadge, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('bottle_back_badge_decal', backMedallion, matBackBadge, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const funnelGeo = makeLatheProfile([
    [0, 0],
    [L.rNeckWaist * 1.18, 0],
    [L.rNeckWaist * 1.06, L.neckH * 0.22],
    [L.rNeckWaist, L.neckH * 0.48],
    [L.rFunnelTop * 0.94, L.neckH * 0.84],
    [L.rFunnelTop, L.neckH * 0.95],
    [L.rFunnelTop * 0.93, L.neckH],
    [L.rFunnelTop * 0.84, L.neckH * 0.98],
    [L.rNeckWaist * 0.78, L.neckH * 0.56],
    [0, L.neckH * 0.52]
  ], lodSeg(24, 14), null, 34);
  const funnelMesh = markNamedPart(makeMesh('bottle_funnel_neck', funnelGeo, matRubber));
  funnelMesh.position.set(0, L.neckBotY, 0);
  animGroup.add(funnelMesh);
  funnelGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNeckWaist * 1.12, 0],
    [L.rNeckWaist * 1.16, 0.012 * S],
    [L.rNeckWaist * 1.16, 0.028 * S],
    [L.rNeckWaist * 1.10, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(24, 14), null, 32));
  const neckCollarMesh = markNamedPart(makeMesh('bottle_neck_brass_collar', neckCollarGeo, matBrass));
  neckCollarMesh.position.set(0, L.neckBotY + L.neckH * 0.34, 0);
  animGroup.add(neckCollarMesh);
  neckCollarGeo.dispose();

  const neckPinGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`bottle_neck_rivet_${sx > 0 ? 'l' : 'r'}`, neckPinGeo, matBrass);
    pin.position.set(sx * (L.rNeckWaist * 1.15), L.neckBotY + L.neckH * 0.45, 0);
    animGroup.add(pin);
  }
  neckPinGeo.dispose();

  const stopperPivot = markNamedPart(mountPivotAtLocal('stopper_pivot', animGroup, [0, L.neckTopY - 0.014 * S, 0], {
    role: 'lid_hinge',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, 0.12 * S] }
  }));

  const stopperBodyGeo = makeLatheProfile([
    [0, -0.052 * S],
    [L.rStopper * 0.72, -0.052 * S],
    [L.rStopper * 0.78, -0.014 * S],
    [L.rStopper * 1.06, -0.004 * S],
    [L.rStopper * 1.08, 0.026 * S],
    [L.rStopper * 0.96, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(22, 12), null, 34);
  const stopperBody = markNamedPart(makeMesh('bottle_stopper_cap', stopperBodyGeo, matStopper));
  stopperPivot.add(stopperBody);
  stopperBodyGeo.dispose();

  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`bottle_stopper_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matStopper);
    wing.position.set(sx * (L.rStopper * 0.92), 0.022 * S, 0);
    stopperPivot.add(wing);
  }
  wingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', stopperPivot, [0, 0.038 * S, 0], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const glowRingGeo = new THREE.TorusGeometry(L.rStopper * 0.56, 0.0075 * S, 8, 20);
  const glowRing = markNamedPart(makeMesh('bottle_thermal_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  corePivot.add(glowRing);
  glowRingGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rStopper * 0.68, 0],
    [L.rStopper * 0.62, 0.014 * S],
    [L.rStopper * 0.36, 0.024 * S],
    [0, 0.027 * S]
  ], lodSeg(18, 12), null, 45);
  const lensMesh = makeMesh('bottle_thermal_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, 0.036 * S, 0);
  stopperPivot.add(lensMesh);
  lensGeo.dispose();

  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.030 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('showcase_plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cradleGeo = makeRecessedPanel(L.standW * 0.84, 0.036 * S, L.standD * 0.72, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
    const cradleMesh = makeMesh('showcase_cradle_tray', cradleGeo, matWood);
    cradleMesh.position.set(0, L.footH + L.standH - 0.004 * S, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const feltGeo = makeRoundedBox(L.standW * 0.72, 0.016 * S, L.standD * 0.56, 0.006 * S, 2, 2.4);
    const feltMesh = makeMesh('showcase_cradle_felt', feltGeo, matFelt);
    feltMesh.position.set(0, L.footH + L.standH - 0.008 * S, 0);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const standFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matBrass);
        ft.position.set(sx * (L.standW * 0.39), L.footH * 0.5 + 0.002 * S, sz * (L.standD * 0.36));
        animGroup.add(ft);
      }
    }
    standFootGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.028 * S, 0], [0.028 * S, 0], [0.022 * S, 0.14 * S], [-0.010 * S, 0.15 * S]
    ], 0.11 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`showcase_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.standH - 0.014 * S, 0);
      if (sx < 0) cheek.rotation.y = Math.PI;
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness));
    const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.062 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  addSocket('label_anchor', animGroup, [0, L.neckTopY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('neck_fill_port', animGroup, [0, L.neckTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('hang_loop_anchor', animGroup, [0, L.bodyBotY - 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_hot_water_bottle',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}