// Asset: glass_ashtray | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Mid-century heavy cut-glass ashtray with hollow recessed basin, faceted ribs,
// sculpted rest cradles, weighted snuffer anvil, cork base pad, and optional brass trim & ember contents.

export const meta = {
  id: 'glass_ashtray',
  name: 'Cut-Glass Ashtray',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'decorative_prop', 'night_glow', 'customizable_colorway'],
  sceneTags: ['retro', 'lounge', 'glass', 'ashtray', 'tabletop', 'noir', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center recessed basin for placing small tabletop props or smoke VFX',
    top_stack: 'Top rim plane anchor for stacking or alignment reference'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crystal_amber',
      options: ['crystal_amber', 'emerald_lounge', 'smoke_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.32,
      step: 0.02
    },
    hasBrassTrim: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasContents: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amber Cut-Glass',
      values: { colorway: 'crystal_amber', accentColor: '', trayWidth: 0.24, hasBrassTrim: true, hasContents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Clear Dish',
      values: { colorway: 'smoke_noir', accentColor: '', trayWidth: 0.20, hasBrassTrim: false, hasContents: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Lounge Cigar Tray',
      values: { colorway: 'emerald_lounge', accentColor: '', trayWidth: 0.32, hasBrassTrim: true, hasContents: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Ember Glow',
      values: { colorway: 'smoke_noir', accentColor: '#FF6A2B', trayWidth: 0.26, hasBrassTrim: true, hasContents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Brass-Trimmed Crystal',
      values: { colorway: 'emerald_lounge', accentColor: '#00E5FF', trayWidth: 0.28, hasBrassTrim: true, hasContents: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_brass_lighter',
    'noir_whiskey_tumbler',
    'midcentury_table_lamp',
    'retro_desk_coaster_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crystal_amber', 'emerald_lounge', 'smoke_noir'], 'crystal_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.20, 0.32, 0.24);
  const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : true;
  const hasContents = options.hasContents !== undefined ? Boolean(options.hasContents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasBrassTrim, hasContents, nightMode, scale: scaleVal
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
    crystal_amber: {
      glass: '#E8A85A',
      glassCore: '#C8782A',
      brass: '#D4A24C',
      iron: '#3A414A',
      cork: '#9E7348',
      ash: '#7E848C',
      cigar: '#6E4726',
      band: '#C93B4B',
      ember: '#FF6A2B'
    },
    emerald_lounge: {
      glass: '#4FB88A',
      glassCore: '#287A59',
      brass: '#E0B458',
      iron: '#343C44',
      cork: '#8F6842',
      ash: '#868C94',
      cigar: '#5E3B20',
      band: '#D4A24C',
      ember: '#FF8A2B'
    },
    smoke_noir: {
      glass: '#8DA3B8',
      glassCore: '#4D5C6E',
      brass: '#B8C4D0',
      iron: '#2E333B',
      cork: '#7A5B3E',
      ash: '#757B84',
      cigar: '#5A3A22',
      band: '#2F6FD6',
      ember: '#FF5A36'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crystal_amber;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const padH = 0.008 * S;
  const rPad = trayW * 0.43;
  const footRingH = 0.011 * S;
  const bodyH = 0.056 * S;
  const bodyBaseY = padH * 0.85;
  const bodyCenterY = bodyBaseY + bodyH * 0.5;
  const bodyTopY = bodyBaseY + bodyH;
  const wallT = Math.max(0.022 * S, trayW * 0.125);
  const wellDepth = bodyH * 0.62;
  const wellFloorY = bodyTopY - wellDepth;
  const innerW = trayW - wallT * 2;
  const bevelR = 0.007 * S;
  const anvilH = wellDepth * 0.48;
  const rAnvil = Math.min(innerW * 0.23, 0.032 * S);
  const anvilY = wellFloorY - 0.003 * S;
  const rGlow = rAnvil * 1.07;
  const restW = 0.036 * S;
  const restH = 0.014 * S;
  const restD = wallT * 1.18;
  const rCigar = 0.0068 * S;
  const rRivet = 0.0042 * S;
  const L = strictLayout({
    S, trayW, padH, rPad, footRingH, bodyH, bodyBaseY, bodyCenterY, bodyTopY,
    wallT, wellDepth, wellFloorY, innerW, bevelR, anvilH, rAnvil, anvilY,
    rGlow, restW, restH, restD, rCigar, rRivet
  });

  const matGlass = makeMat('mat_ashtray_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.14,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    side: THREE.FrontSide,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
    renderOrder: 4,
    transparentLayer: 'outer',
    weathering: 'none'
  });
  const matGlassCore = makeMat('mat_ashtray_glass_core', 'glass_clear', {
    color: pal.glassCore,
    roughness: 0.12,
    metalness: 0.18,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2,
    transparentLayer: 'inner',
    weathering: 'none'
  });
  const matBrass = makeMat('mat_ashtray_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_ashtray_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_ashtray_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matAsh = makeMat('mat_ashtray_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matCigar = makeMat('mat_ashtray_cigar', 'wood_natural', {
    color: pal.cigar,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matBand = makeMat('mat_ashtray_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.44,
    metalness: 0.12
  });
  const matEmber = makeMat('mat_ashtray_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.20,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crystal_amber;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_ashtray_glass) matByName.mat_ashtray_glass.color.set(p.glass);
    if (matByName.mat_ashtray_glass_core) matByName.mat_ashtray_glass_core.color.set(p.glassCore);
    if (matByName.mat_ashtray_brass) matByName.mat_ashtray_brass.color.set(p.brass);
    if (matByName.mat_ashtray_iron) matByName.mat_ashtray_iron.color.set(p.iron);
    if (matByName.mat_ashtray_cork) matByName.mat_ashtray_cork.color.set(p.cork);
    if (matByName.mat_ashtray_ash) matByName.mat_ashtray_ash.color.set(p.ash);
    if (matByName.mat_ashtray_cigar) matByName.mat_ashtray_cigar.color.set(p.cigar);
    if (matByName.mat_ashtray_band) matByName.mat_ashtray_band.color.set(p.band);
    if (matByName.mat_ashtray_ember) {
      matByName.mat_ashtray_ember.color.set(eHex);
      setDayEmissive(matByName.mat_ashtray_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_ashtray_ember, eHex, 1.45);
    }
  });

  const corkGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.96, 0],
    [L.rPad, L.padH * 0.35],
    [L.rPad * 0.98, L.padH],
    [0, L.padH]
  ], 24);
  const corkMesh = markNamedPart(makeMesh('ashtray_cork_pad', corkGeo, matCork));
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH * 0.5],
    [L.rPad * 1.03, L.padH * 0.5],
    [L.rPad * 1.05, L.padH + L.footRingH * 0.45],
    [L.rPad * 0.98, L.padH + L.footRingH],
    [0, L.padH + L.footRingH]
  ], 28));
  const footRingMesh = markNamedPart(makeMesh('ashtray_brass_foot_ring', footRingGeo, matBrass));
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(L.rRivet * 1.35, 8, 6);
  const studDist = L.trayW * 0.42;
  for (let i = 0; i < 4; i++) {
    const sx = i === 0 || i === 3 ? 1 : -1;
    const sz = i < 2 ? 1 : -1;
    const stud = makeMesh(`ashtray_foot_stud_${i}`, studGeo, matIron);
    stud.position.set(sx * studDist, L.padH * 0.72, sz * studDist);
    stud.scale.set(1, 0.65, 1);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.trayW, L.bodyH, L.trayW, L.wallT, L.wellDepth, L.bevelR, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('ashtray_glass_body', bodyGeo, matGlass));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const prismPts = [];
  const prismSegs = 8;
  for (let i = 0; i < prismSegs * 2; i++) {
    const ang = (i / (prismSegs * 2)) * Math.PI * 2;
    const r = (i % 2 === 0 ? L.innerW * 0.46 : L.innerW * 0.34);
    prismPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
  }
  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    prismPts,
    (L.wellFloorY - L.bodyBaseY) * 0.56,
    0.0025 * S,
    { axis: 'y', bevelSegments: 1 }
  )));
  const prismMesh = markNamedPart(makeMesh('ashtray_inner_prism', prismGeo, matGlassCore, false));
  prismMesh.position.set(0, L.bodyBaseY + (L.wellFloorY - L.bodyBaseY) * 0.45, 0);
  animGroup.add(prismMesh);
  prismGeo.dispose();

  const cornerFacetGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    L.wallT * 1.05, L.bodyH * 0.88, L.wallT * 1.05, 0.004 * S, 1, 2.6, 0.92
  )));
  const cornerOff = L.trayW * 0.5 - L.wallT * 0.34;
  for (let i = 0; i < 4; i++) {
    const sx = i === 0 || i === 3 ? 1 : -1;
    const sz = i < 2 ? 1 : -1;
    const facet = makeMesh(`ashtray_corner_facet_${i}`, cornerFacetGeo, matGlassCore);
    facet.position.set(sx * cornerOff, L.bodyCenterY - 0.001 * S, sz * cornerOff);
    facet.rotation.y = Math.PI * 0.25;
    animGroup.add(facet);
  }
  cornerFacetGeo.dispose();

  const sideFluteGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    L.trayW * 0.56, L.bodyH * 0.34, 0.012 * S, 0.003 * S, 1, 2.5
  )));
  const sideDirs = [
    [0, 1, 0],
    [0, -1, Math.PI],
    [1, 0, Math.PI * 0.5],
    [-1, 0, -Math.PI * 0.5]
  ];
  for (let i = 0; i < sideDirs.length; i++) {
    const [dx, dz, ry] = sideDirs[i];
    const flute = makeMesh(`ashtray_side_flute_${i}`, sideFluteGeo, matGlassCore);
    flute.position.set(dx * (L.trayW * 0.5 + 0.001 * S), L.bodyCenterY - 0.004 * S, dz * (L.trayW * 0.5 + 0.001 * S));
    flute.rotation.y = ry;
    animGroup.add(flute);
  }
  sideFluteGeo.dispose();

  const cradleHalfW = L.restW * 0.5;
  const cradlePts = [
    [-cradleHalfW, -L.restH * 0.45],
    [cradleHalfW, -L.restH * 0.45],
    [cradleHalfW, L.restH * 0.55],
    [cradleHalfW * 0.54, L.restH * 0.55],
    [cradleHalfW * 0.34, L.restH * 0.04],
    [-cradleHalfW * 0.34, L.restH * 0.04],
    [-cradleHalfW * 0.54, L.restH * 0.55],
    [-cradleHalfW, L.restH * 0.55]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.restD, 0.0022 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const cradleMat = hasBrassTrim ? matBrass : matGlassCore;
  const rimMid = L.trayW * 0.5 - L.wallT * 0.5;
  for (let i = 0; i < sideDirs.length; i++) {
    const [dx, dz, ry] = sideDirs[i];
    const cradle = markNamedPart(makeMesh(`ashtray_rest_cradle_${i}`, cradleGeo, cradleMat));
    cradle.position.set(dx * rimMid, L.bodyTopY + 0.0015 * S, dz * rimMid);
    cradle.rotation.y = ry;
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const anvilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAnvil * 1.12, 0],
    [L.rAnvil * 1.06, L.anvilH * 0.28],
    [L.rAnvil * 0.88, L.anvilH * 0.56],
    [L.rAnvil * 0.82, L.anvilH * 0.92],
    [L.rAnvil * 0.72, L.anvilH],
    [0, L.anvilH]
  ], 24));
  const anvilMesh = markNamedPart(makeMesh('ashtray_snuffer_anvil', anvilGeo, matIron));
  anvilMesh.position.set(0, L.anvilY, 0);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rGlow, 0.0024 * S, 8, 24);
  const glowRingMesh = markNamedPart(makeMesh('ashtray_anvil_glow_ring', glowRingGeo, matEmber, false));
  glowRingMesh.rotation.x = Math.PI * 0.5;
  glowRingMesh.position.set(0, L.wellFloorY + 0.0024 * S, 0);
  animGroup.add(glowRingMesh);
  glowRingGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_ashtray_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8C574';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.5 + Math.sin(a) * h * 0.14);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1964', w * 0.5, h * 0.5, w * 0.44);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  const capDia = L.rAnvil * 1.32;
  mountSurfaceDecal('ashtray_center_medallion', anvilMesh, matMedallion, [capDia, capDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0018 * S,
    parent: animGroup
  });

  if (hasBrassTrim) {
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.wallT * 0.72, L.bodyH * 0.32, L.wallT * 0.72, 0.003 * S, 1, 2.8
    ));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const claspOff = L.trayW * 0.5 - L.wallT * 0.22;
    for (let i = 0; i < 4; i++) {
      const sx = i === 0 || i === 3 ? 1 : -1;
      const sz = i < 2 ? 1 : -1;
      const clasp = makeMesh(`ashtray_brass_clasp_${i}`, claspGeo, matBrass);
      clasp.position.set(sx * claspOff, L.bodyBaseY + L.bodyH * 0.22, sz * claspOff);
      clasp.rotation.y = Math.PI * 0.25;
      animGroup.add(clasp);

      const rivet = makeMesh(`ashtray_brass_rivet_${i}`, rivetGeo, matBrass);
      rivet.position.set(sx * (claspOff + 0.009 * S), L.bodyBaseY + L.bodyH * 0.22, sz * (claspOff + 0.009 * S));
      animGroup.add(rivet);
    }
    claspGeo.dispose();
    rivetGeo.dispose();
  }

  if (hasContents) {
    const ashGeo = makeSmoothBlob(L.innerW * 0.24, {
      wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.22, scaleZ: 1.15, seed: 19
    });
    const ashMesh = markNamedPart(makeMesh('ashtray_ash_mound', ashGeo, matAsh));
    ashMesh.position.set(L.innerW * 0.06, L.wellFloorY + 0.002 * S, L.innerW * 0.08);
    animGroup.add(ashMesh);
    ashGeo.dispose();

    const pTail = [0.004 * S, L.bodyTopY + 0.009 * S, L.trayW * 0.5 + 0.024 * S];
    const pRest = [0.002 * S, L.bodyTopY + 0.006 * S, rimMid];
    const pTip = [L.rAnvil * 1.18, L.wellFloorY + 0.015 * S, L.rAnvil * 0.88];
    const cigarGeo = makeTaperedTube([pTail, pRest, pTip], [L.rCigar * 0.96, L.rCigar, L.rCigar * 0.92], 14, 12, {
      capEnds: true
    });
    const cigarMesh = markNamedPart(makeMesh('ashtray_cigar_body', cigarGeo, matCigar));
    animGroup.add(cigarMesh);
    cigarGeo.dispose();

    const cigarDir = new THREE.Vector3(pTip[0] - pTail[0], pTip[1] - pTail[1], pTip[2] - pTail[2]).normalize();
    const cigarQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), cigarDir);

    const bandGeo = makeLatheProfile([
      [0, -0.006 * S],
      [L.rCigar * 1.09, -0.006 * S],
      [L.rCigar * 1.11, 0],
      [L.rCigar * 1.09, 0.006 * S],
      [0, 0.006 * S]
    ], 14);
    const bandMesh = makeMesh('ashtray_cigar_band', bandGeo, matBand);
    bandMesh.position.set(
      pTail[0] + (pTip[0] - pTail[0]) * 0.30,
      pTail[1] + (pTip[1] - pTail[1]) * 0.30,
      pTail[2] + (pTip[2] - pTail[2]) * 0.30
    );
    bandMesh.quaternion.copy(cigarQuat);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const ashTipGeo = makeFaceted(makeRoundedBox(L.rCigar * 1.72, 0.014 * S, L.rCigar * 1.72, 0.002 * S, 1, 2.4, 0.85));
    const ashTipMesh = makeMesh('ashtray_cigar_ash_tip', ashTipGeo, matAsh);
    ashTipMesh.position.set(
      pTip[0] + cigarDir.x * 0.005 * S,
      pTip[1] + cigarDir.y * 0.005 * S,
      pTip[2] + cigarDir.z * 0.005 * S
    );
    ashTipMesh.quaternion.copy(cigarQuat);
    animGroup.add(ashTipMesh);
    ashTipGeo.dispose();

    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCigar * 0.84, 0));
    const emberMesh = markNamedPart(makeMesh('ashtray_ember_core', emberGeo, matEmber, false));
    emberMesh.position.set(
      pTip[0] + cigarDir.x * 0.011 * S,
      pTip[1] + cigarDir.y * 0.011 * S,
      pTip[2] + cigarDir.z * 0.011 * S
    );
    emberMesh.quaternion.copy(cigarQuat);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    const matchTilt = (rand() - 0.5) * 0.06;
    const matchGeo = makeRoundedBox(0.0028 * S, 0.0028 * S, 0.042 * S, 0.0006 * S, 1, 2.4);
    const matchMesh = makeMesh('ashtray_matchstick', matchGeo, matCork);
    const matchX = -L.innerW * 0.28;
    const matchZ = -L.innerW * 0.22;
    matchMesh.position.set(matchX, L.wellFloorY + 0.0022 * S, matchZ);
    matchMesh.rotation.set(matchTilt, 0.58 + matchTilt, 0);
    animGroup.add(matchMesh);
    matchGeo.dispose();

    const headGeo = new THREE.SphereGeometry(0.0026 * S, 8, 6);
    const headMesh = makeMesh('ashtray_match_head', headGeo, matIron);
    const matchYaw = 0.58 + matchTilt;
    headMesh.position.set(
      matchX + Math.sin(matchYaw) * 0.021 * S,
      L.wellFloorY + 0.0024 * S,
      matchZ + Math.cos(matchYaw) * 0.021 * S
    );
    animGroup.add(headMesh);
    headGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.wellFloorY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ashtray_body',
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