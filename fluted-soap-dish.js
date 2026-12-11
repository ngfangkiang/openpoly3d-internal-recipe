// Asset: fluted_soap_dish | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculptural oval fluted ceramic soap dish with hollow drainage basin, raised ribs, brass hardware, and artisan bar soap.

export const meta = {
  id: 'fluted_soap_dish',
  name: 'Fluted Ceramic Soap Dish',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'bathroom', 'ceramic', 'soap', 'fluted', 'spa', 'home_decor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above the fluted soap dish for e-commerce product tags or pricing badges',
    soap_slot: 'Top center of the internal drainage ridges for placing custom bar soaps or bath sponges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_travertine',
      options: ['ivory_travertine', 'sage_celadon', 'obsidian_terrazzo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dishWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.06
    },
    fluteCount: {
      type: 'number',
      group: 'structure',
      default: 24,
      min: 16,
      max: 32,
      step: 4
    },
    hasSoapBar: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Travertine & Shea Soap',
      values: { colorway: 'ivory_travertine', accentColor: '', dishWidth: 0.76, fluteCount: 24, hasSoapBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Dish Only',
      values: { colorway: 'sage_celadon', accentColor: '', dishWidth: 0.62, fluteCount: 16, hasSoapBar: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Spa Set',
      values: { colorway: 'obsidian_terrazzo', accentColor: '', dishWidth: 0.92, fluteCount: 32, hasSoapBar: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Evening Spa Ambient Glow',
      values: { colorway: 'obsidian_terrazzo', accentColor: '#FF9E2C', dishWidth: 0.80, fluteCount: 24, hasSoapBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Celadon Vessel',
      values: { colorway: 'sage_celadon', accentColor: '#E6B84C', dishWidth: 0.86, fluteCount: 28, hasSoapBar: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_pump_dispenser',
    'ribbed_glass_tumbler',
    'bamboo_bath_tray',
    'botanical_reed_diffuser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_travertine', 'sage_celadon', 'obsidian_terrazzo'], 'ivory_travertine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dishWidth = clamp(options.dishWidth, 0.62, 0.92, 0.76);
  const fluteCount = clampInt(options.fluteCount, 16, 32, 24);
  const hasSoapBar = options.hasSoapBar !== undefined ? Boolean(options.hasSoapBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, dishWidth, fluteCount, hasSoapBar, nightMode, scale: scaleVal
  });

  const PALETTES = {
    ivory_travertine: {
      ceramic: '#EFE7DA',
      base: '#C9BFA9',
      brass: '#D4A24C',
      rubber: '#34383E',
      soap: '#F7EBD5',
      glow: '#FF9E2C',
      label: 'TRAVERTINE IVORY'
    },
    sage_celadon: {
      ceramic: '#B7CBBF',
      base: '#7A9184',
      brass: '#C9A45C',
      rubber: '#2D3532',
      soap: '#F4F1E4',
      glow: '#3FB950',
      label: 'CELADON GLAZE'
    },
    obsidian_terrazzo: {
      ceramic: '#393E47',
      base: '#24282F',
      brass: '#E2B45A',
      rubber: '#1A1D22',
      soap: '#E8D3BA',
      glow: '#FF9E2C',
      label: 'OBSIDIAN MATTE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_travertine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const outerRx = dishWidth * 0.5 * S;
  const outerRz = dishWidth * 0.36 * S;
  const wallThick = 0.044 * S;
  const innerRx = outerRx - wallThick;
  const innerRz = outerRz - wallThick;
  const footH = 0.024 * S;
  const baseH = 0.056 * S;
  const wallH = 0.135 * S;
  const baseTopY = footH + baseH;
  const rimTopY = baseTopY + wallH;
  const floorTopY = baseTopY + 0.026 * S;
  const ribH = 0.026 * S;
  const ribTopY = floorTopY + ribH;
  const soapW = innerRx * 1.18;
  const soapD = innerRz * 1.14;
  const soapH = 0.112 * S;
  const rFlute = Math.min(0.022 * S, (Math.PI * (outerRx + outerRz)) / (fluteCount * 2.15));
  const rRimTube = 0.015 * S;
  const rHandleTube = 0.013 * S;
  const rStrainer = 0.048 * S;

  const L = strictLayout({
    S, outerRx, outerRz, wallThick, innerRx, innerRz,
    footH, baseH, wallH, baseTopY, rimTopY, floorTopY,
    ribH, ribTopY, soapW, soapD, soapH,
    rFlute, rRimTube, rHandleTube, rStrainer, fluteCount
  });

  const matCeramic = makeMat('mat_dish_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.34, metalness: 0.04,
    hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22,
    microTexture: true, microKind: 'stone', normalScale: 0.22
  });
  const matBase = makeMat('mat_dish_base', 'stone_mineral', {
    color: pal.base, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.42
  });
  const matBrass = makeMat('mat_dish_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dish_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matSoap = makeMat('mat_soap_body', 'organic_skin', {
    color: pal.soap, roughness: 0.48, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.18
  });
  const matWater = makeMat('mat_water_drop', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matSpaGlow = makeMat('mat_spa_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_travertine;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dish_ceramic) matByName.mat_dish_ceramic.color.set(p.ceramic);
    if (matByName.mat_dish_base) matByName.mat_dish_base.color.set(p.base);
    if (matByName.mat_dish_brass) matByName.mat_dish_brass.color.set(p.brass);
    if (matByName.mat_dish_rubber) matByName.mat_dish_rubber.color.set(p.rubber);
    if (matByName.mat_soap_body) matByName.mat_soap_body.color.set(p.soap);
    if (matByName.mat_spa_glow) {
      matByName.mat_spa_glow.color.set(g);
      setDayEmissive(matByName.mat_spa_glow, g, 0.12);
      setNightEmissive(matByName.mat_spa_glow, g, 1.35);
    }
    if (matByName.mat_plaque_decal) {
      setDayEmissive(matByName.mat_plaque_decal, g, 0.10);
      setNightEmissive(matByName.mat_plaque_decal, g, 0.85);
    }
  });

  const makeOvalPoints = (rx, rz, segs, clockwise = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (clockwise ? -1 : 1);
      pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
    }
    return pts;
  };

  const ovalSegs = lodSeg(40, 24);
  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dish_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * L.outerRx * 0.56, (L.footH + 0.008 * S) * 0.5, sz * L.outerRz * 0.52);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const padPts = makeOvalPoints(L.outerRx * 0.72, L.outerRz * 0.68, lodSeg(28, 18));
  const padGeo = makeBeveledExtrude(padPts, 0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
  const padMesh = makeMesh('dish_bottom_grip_pad', padGeo, matRubber);
  padMesh.position.set(0, L.footH * 0.82, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const basePts = makeOvalPoints(L.outerRx * 0.90, L.outerRz * 0.88, ovalSegs);
  const baseGeo = makeBeveledExtrude(basePts, L.baseH, 0.012 * S, { axis: 'y', bevelSegments: 2 });
  const baseMesh = markNamedPart(makeMesh('dish_pedestal_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const glowRingPts = [];
  for (let i = 0; i < ovalSegs; i++) {
    const a = (i / ovalSegs) * Math.PI * 2;
    glowRingPts.push([Math.cos(a) * (L.outerRx * 0.925), L.baseTopY - 0.006 * S, Math.sin(a) * (L.outerRz * 0.905)]);
  }
  const glowRingGeo = makeTaperedTube(glowRingPts, 0.007 * S, lodSeg(36, 20), 6, { closed: true, profile: 'round' });
  const glowRing = markNamedPart(makeMesh('dish_spa_glow_ring', glowRingGeo, matSpaGlow, false));
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const outerWallPts = makeOvalPoints(L.outerRx, L.outerRz, ovalSegs, false);
  const innerHolePts = makeOvalPoints(L.innerRx, L.innerRz, ovalSegs, true);
  const wallGeo = makeBeveledExtrude(outerWallPts, L.wallH, 0.012 * S, {
    axis: 'y', bevelSegments: 3, holes: [innerHolePts]
  });
  const wallMesh = markNamedPart(makeMesh('dish_basin_wall', wallGeo, matCeramic));
  wallMesh.position.set(0, L.baseTopY + L.wallH * 0.5 - 0.006 * S, 0);
  animGroup.add(wallMesh);
  wallGeo.dispose();

  const floorPts = makeOvalPoints(L.innerRx + 0.014 * S, L.innerRz + 0.014 * S, lodSeg(32, 20));
  const floorGeo = makeBeveledExtrude(floorPts, 0.032 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
  const floorMesh = markNamedPart(makeMesh('dish_basin_floor', floorGeo, matCeramic));
  floorMesh.position.set(0, L.baseTopY + 0.010 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const fluteH = L.wallH - 0.014 * S;
  const fluteProfile = [
    [0, 0],
    [L.rFlute * 0.55, 0.004 * S],
    [L.rFlute * 0.96, 0.016 * S],
    [L.rFlute * 1.04, fluteH * 0.50],
    [L.rFlute * 0.96, fluteH - 0.016 * S],
    [L.rFlute * 0.55, fluteH - 0.004 * S],
    [0, fluteH]
  ];
  const fluteGeo = makeLatheProfile(fluteProfile, lodSeg(10, 8));
  for (let i = 0; i < L.fluteCount; i++) {
    const a = (i / L.fluteCount) * Math.PI * 2;
    const fx = Math.cos(a) * (L.outerRx + L.rFlute * 0.22);
    const fz = Math.sin(a) * (L.outerRz + L.rFlute * 0.22);
    const flute = makeMesh(`dish_flute_rib_${i + 1}`, fluteGeo, matCeramic);
    flute.position.set(fx, L.baseTopY + 0.004 * S, fz);
    flute.rotation.y = -a;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const rimPts = [];
  for (let i = 0; i < ovalSegs; i++) {
    const a = (i / ovalSegs) * Math.PI * 2;
    rimPts.push([Math.cos(a) * (L.outerRx - L.wallThick * 0.36), L.rimTopY - 0.004 * S, Math.sin(a) * (L.outerRz - L.wallThick * 0.36)]);
  }
  const rimGeo = makeTaperedTube(rimPts, L.rRimTube, lodSeg(40, 24), 8, {
    closed: true, profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.85
  });
  const rimMesh = markNamedPart(makeMesh('dish_brass_top_rim', rimGeo, matBrass));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hPts = [
      [sx * (L.outerRx - 0.010 * S), L.baseTopY + L.wallH * 0.58, -0.056 * S],
      [sx * (L.outerRx + 0.044 * S), L.baseTopY + L.wallH * 0.64, -0.036 * S],
      [sx * (L.outerRx + 0.052 * S), L.baseTopY + L.wallH * 0.66, 0],
      [sx * (L.outerRx + 0.044 * S), L.baseTopY + L.wallH * 0.64, 0.036 * S],
      [sx * (L.outerRx - 0.010 * S), L.baseTopY + L.wallH * 0.58, 0.056 * S]
    ];
    const hGeo = makeTaperedTube(hPts, L.rHandleTube, 14, 8, { profile: 'round' });
    const hMesh = markNamedPart(makeMesh(`dish_side_handle_${sideTag}`, hGeo, matBrass));
    animGroup.add(hMesh);
    hGeo.dispose();
  }

  const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.046 * S, 0.008 * S, 2, 2.5));
  const spoutMesh = markNamedPart(makeMesh('dish_drain_spout_lip', spoutGeo, matBrass));
  spoutMesh.position.set(0, L.rimTopY - 0.014 * S, L.outerRz + 0.008 * S);
  spoutMesh.rotation.x = 0.22;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const strainerGeo = makeLatheProfile([
    [0, 0],
    [L.rStrainer * 0.92, 0],
    [L.rStrainer, 0.006 * S],
    [L.rStrainer * 0.85, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const strainerMesh = markNamedPart(makeMesh('dish_drain_strainer', strainerGeo, matBrass));
  strainerMesh.position.set(0, L.floorTopY - 0.004 * S, 0);
  animGroup.add(strainerMesh);
  strainerGeo.dispose();

  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const frac = (i / (ribCount - 1)) * 2 - 1;
    const rzPos = frac * (L.innerRz * 0.62);
    const chordHalfX = L.innerRx * Math.sqrt(Math.max(0.18, 1 - (rzPos / L.innerRz) * (rzPos / L.innerRz))) - 0.024 * S;
    const ribLen = Math.max(0.12 * S, chordHalfX * 2);
    const ribGeo = makeRoundedBox(ribLen, L.ribH + 0.008 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const ribMesh = makeMesh(`dish_drain_rib_${i + 1}`, ribGeo, matCeramic);
    ribMesh.position.set(0, L.floorTopY + (L.ribH - 0.004 * S) * 0.5, rzPos);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.042 * S, 0.020 * S, 0.006 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('dish_spec_plaque_bezel', plaqueBezelGeo, matBrass));
  mountOnBounds(plaqueBezel, baseMesh, '+z', 0.006 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F5EFE4';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLUTED CERAMIC', w * 0.5, h * 0.40, w - 56);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = '600 28px sans-serif';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.72, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('dish_spec_plaque_face', plaqueBezel, matPlaqueDecal, [0.164 * S, 0.030 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (hasSoapBar) {
    const soapGroup = makeGroup('artisan_soap_group');
    soapGroup.position.set(0.012 * S, L.ribTopY + L.soapH * 0.5 - 0.005 * S, 0);
    soapGroup.rotation.y = 0.14;
    animGroup.add(soapGroup);

    const soapGeo = makeRoundedBox(L.soapW, L.soapH, L.soapD, 0.036 * S, 3, 2.35);
    const soapBar = markNamedPart(makeMesh('artisan_soap_bar', soapGeo, matSoap));
    soapGroup.add(soapBar);
    soapGeo.dispose();

    const matSoapDecal = makeCanvasDecal('mat_soap_stamp_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(128, 102, 74, 0.68)';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);
      ctx2d.fillStyle = 'rgba(116, 90, 64, 0.78)';
      ctx2d.font = 'bold 54px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOTANICA', w * 0.5, h * 0.42, w - 80);
      ctx2d.font = '600 32px sans-serif';
      ctx2d.fillText('COLD PROCESS · NO. 04', w * 0.5, h * 0.68, w - 90);
    }, { width: 512, height: 256, roughness: 0.54, metalness: 0.0 });
    mountSurfaceDecal('soap_brand_stamp', soapBar, matSoapDecal, [L.soapW * 0.64, L.soapD * 0.58], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: soapGroup
    });

    const dropGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    dropGeo.scale(1.15, 0.62, 1.0);
    const dropPositions = [
      [L.soapW * 0.34, L.soapH * 0.5 - 0.002 * S, L.soapD * 0.24],
      [-L.soapW * 0.30, L.soapH * 0.5 - 0.002 * S, -L.soapD * 0.22],
      [L.soapW * 0.26, L.soapH * 0.5 - 0.002 * S, -L.soapD * 0.28]
    ];
    for (const [idx, [dx, dy, dz]] of dropPositions.entries()) {
      const drop = makeMesh(`soap_water_drop_${idx + 1}`, dropGeo, matWater, false);
      drop.position.set(dx, dy, dz);
      soapGroup.add(drop);
    }
    dropGeo.dispose();
  }

  const labelY = (hasSoapBar ? L.ribTopY + L.soapH : L.rimTopY) + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('soap_slot', animGroup, [0, L.ribTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fluted_soap_dish',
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