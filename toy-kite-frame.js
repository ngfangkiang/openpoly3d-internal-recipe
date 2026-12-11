// Asset: toy_kite_frame | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Hand-crafted diamond bamboo kite frame on an artisan wooden display cradle with lashed cross-spars, optional paper sail panels, flowing bow tail, and wooden string spool.
export const meta = {
  id: 'toy_kite_frame',
  name: 'Toy Kite Frame',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'craft_prop', 'interactive_spool', 'customizable_colorway'],
  sceneTags: ['kite', 'toy', 'frame', 'bamboo', 'craft', 'outdoor', 'wind', 'spool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bridle_anchor: 'Front brass tow ring where flying lines or wind trail VFX attach',
    tail_tip: 'End of the kite tail streamer for ribbons or wind-trail VFX',
    plinth_slot: 'Front-right corner of the wooden stand for small craft tools or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bamboo_festival',
      options: ['bamboo_festival', 'sky_artisan', 'sunset_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.54,
      max: 0.94,
      step: 0.04
    },
    sailMode: {
      type: 'select',
      group: 'structure',
      default: 'open_frame',
      options: ['open_frame', 'corner_gussets', 'full_sail']
    },
    hasTailAndSpool: {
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
      label: 'Bamboo Festival Frame',
      values: { colorway: 'bamboo_festival', accentColor: '', frameSpan: 0.72, sailMode: 'open_frame', hasTailAndSpool: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Skeleton',
      values: { colorway: 'sky_artisan', accentColor: '', frameSpan: 0.56, sailMode: 'open_frame', hasTailAndSpool: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Full-Sail Kite',
      values: { colorway: 'sunset_workshop', accentColor: '', frameSpan: 0.92, sailMode: 'full_sail', hasTailAndSpool: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Flyer Gusset Frame',
      values: { colorway: 'sky_artisan', accentColor: '#00E5FF', frameSpan: 0.76, sailMode: 'corner_gussets', hasTailAndSpool: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Workshop Gusset Frame',
      values: { colorway: 'sunset_workshop', accentColor: '#FF9E2C', frameSpan: 0.84, sailMode: 'corner_gussets', hasTailAndSpool: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_kite_spool',
    'outdoor_craft_workbench',
    'bamboo_wind_chime',
    'picnic_basket_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bamboo_festival', 'sky_artisan', 'sunset_workshop'], 'bamboo_festival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameSpan = clamp(options.frameSpan, 0.54, 0.94, 0.72);
  const sailMode = pick(options.sailMode, ['open_frame', 'corner_gussets', 'full_sail'], 'open_frame');
  const hasTailAndSpool = options.hasTailAndSpool !== undefined ? Boolean(options.hasTailAndSpool) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameSpan, sailMode, hasTailAndSpool, nightMode, scale: scaleVal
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
    bamboo_festival: {
      bamboo: '#C99A52',
      wood: '#7A4D2B',
      sail: '#D4424C',
      sailAlt: '#FFF3D8',
      twine: '#E8D9BC',
      brass: '#D4A24C',
      iron: '#3E4652',
      glow: '#FF9E2C'
    },
    sky_artisan: {
      bamboo: '#CFA868',
      wood: '#5E4230',
      sail: '#2F74D0',
      sailAlt: '#F2F7FC',
      twine: '#E5DCC8',
      brass: '#D8B05C',
      iron: '#364150',
      glow: '#00E5FF'
    },
    sunset_workshop: {
      bamboo: '#B88240',
      wood: '#693B22',
      sail: '#E27A30',
      sailAlt: '#FCECC9',
      twine: '#DFCFAF',
      brass: '#DFAA46',
      iron: '#423934',
      glow: '#FF5E3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bamboo_festival;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.42 * S;
  const plinthH = 0.064 * S;
  const plinthD = 0.24 * S;
  const kiteOriginY = plinthH + 0.022 * S;
  const kiteTiltX = -0.14;
  const halfSpan = frameSpan * 0.5 * S;
  const spineH = frameSpan * 1.34 * S;
  const crossY = spineH * 0.68;
  const dihedralZ = 0.048 * S;
  const dihedralYaw = Math.atan2(dihedralZ, halfSpan);
  const rSpine = 0.015 * S;
  const rSpar = 0.013 * S;
  const sparCenterZ = -(rSpine + rSpar * 0.68);
  const bridleRingY = crossY - 0.08 * S;
  const bridleRingZ = 0.19 * S;
  const rSpoolFlange = 0.092 * S;
  const spoolH = 0.165 * S;
  const spoolX = -(plinthW * 0.5 + rSpoolFlange + 0.048 * S);
  const spoolZ = 0.13 * S;

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    plinthD,
    kiteOriginY,
    kiteTiltX,
    halfSpan,
    spineH,
    crossY,
    dihedralZ,
    dihedralYaw,
    rSpine,
    rSpar,
    sparCenterZ,
    bridleRingY,
    bridleRingZ,
    rSpoolFlange,
    spoolH,
    spoolX,
    spoolZ
  });

  const matBamboo = makeMat('mat_kite_bamboo', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_kite_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTwine = makeMat('mat_kite_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matSail = makeMat('mat_kite_sail', 'cloth_accent', {
    color: pal.sail,
    roughness: 0.78,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSailAlt = makeMat('mat_kite_sail_alt', 'secondary_trim', {
    color: pal.sailAlt,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_kite_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_kite_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_kite_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bamboo_festival;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kite_bamboo) matByName.mat_kite_bamboo.color.set(p.bamboo);
    if (matByName.mat_kite_wood) matByName.mat_kite_wood.color.set(p.wood);
    if (matByName.mat_kite_twine) matByName.mat_kite_twine.color.set(p.twine);
    if (matByName.mat_kite_sail) matByName.mat_kite_sail.color.set(p.sail);
    if (matByName.mat_kite_sail_alt) matByName.mat_kite_sail_alt.color.set(p.sailAlt);
    if (matByName.mat_kite_brass) matByName.mat_kite_brass.color.set(p.brass);
    if (matByName.mat_kite_iron) matByName.mat_kite_iron.color.set(p.iron);
    if (matByName.mat_kite_glow) {
      matByName.mat_kite_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kite_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_kite_glow, gHex, 1.45);
    }
  });

  // 1. Grounded Wooden Display Cradle Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH * 0.72, 0.044 * S, 0.008 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`stand_bracket_${tag}`, bracketGeo, matIron);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.016 * S), L.plinthH * 0.42, sz * (L.plinthD * 0.5 - 0.016 * S));
      animGroup.add(brk);

      const riv = makeMesh(`stand_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.plinthH * 0.62, sz * (L.plinthD * 0.5 + 0.008 * S));
      animGroup.add(riv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const cradleForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.115 * S, 0.072 * S, 0.008 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const fork = makeMesh(`stand_cradle_${sx > 0 ? 'l' : 'r'}`, cradleForkGeo, matWood);
    fork.position.set(sx * 0.032 * S, L.plinthH + 0.042 * S, 0);
    fork.rotation.z = -sx * 0.12;
    animGroup.add(fork);
  }
  cradleForkGeo.dispose();

  const cradlePadGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.058 * S, 0.010 * S, 2, 2.2);
  const cradlePad = makeMesh('stand_pad_center', cradlePadGeo, matTwine);
  cradlePad.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(cradlePad);
  cradlePadGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_kite_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KITE FRAME', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('stand_nameplate_decal', plinthMesh, matPlaqueDecal, [0.16 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hero Toy Kite Frame Assembly (Leaning gently back via kite_frame_offset)
  const kiteOffset = makeOffsetGroup(animGroup, 'kite_frame_offset', {
    rot: [L.kiteTiltX, 0, 0],
    pos: [0, L.kiteOriginY, 0]
  });

  // 2a. Vertical Bamboo Spine + Node Rings
  const spinePts = [
    [0, 0, 0],
    [0, L.spineH * 0.28, 0.005 * S],
    [0, L.crossY, 0.004 * S],
    [0, L.spineH, 0]
  ];
  const spineGeo = makeTaperedTube(spinePts, [L.rSpine * 0.84, L.rSpine, L.rSpine * 0.96, L.rSpine * 0.78], 16, 10, { capEnds: true });
  const spineMesh = markNamedPart(makeMesh('kite_spine', spineGeo, matBamboo));
  kiteOffset.add(spineMesh);
  spineGeo.dispose();

  // 2b. Bowed Horizontal Cross-Spar (Dihedral Curve)
  const sparPts = [
    [L.halfSpan, L.crossY, -L.dihedralZ],
    [L.halfSpan * 0.5, L.crossY + 0.004 * S, L.sparCenterZ - L.dihedralZ * 0.26],
    [0, L.crossY, L.sparCenterZ],
    [-L.halfSpan * 0.5, L.crossY + 0.004 * S, L.sparCenterZ - L.dihedralZ * 0.26],
    [-L.halfSpan, L.crossY, -L.dihedralZ]
  ];
  const sparGeo = makeTaperedTube(sparPts, [L.rSpar * 0.78, L.rSpar * 0.96, L.rSpar, L.rSpar * 0.96, L.rSpar * 0.78], 18, 10, { capEnds: true });
  const sparMesh = markNamedPart(makeMesh('kite_cross_spar', sparGeo, matBamboo));
  kiteOffset.add(sparMesh);
  sparGeo.dispose();

  // 2c. Sculpted Bamboo Node Rings on Spine & Cross-Spar
  const nodeRingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rSpine * 1.18, -0.007 * S],
    [L.rSpine * 1.32, 0],
    [L.rSpine * 1.18, 0.007 * S],
    [0, 0.008 * S]
  ], 10);
  for (const [nIdx, frac] of [0.18, 0.44, 0.84].entries()) {
    const ring = makeMesh(`spine_node_${nIdx + 1}`, nodeRingGeo, matWood);
    ring.position.set(0, L.spineH * frac, 0.003 * S);
    kiteOffset.add(ring);
  }
  for (const [sIdx, xFrac] of [-0.72, -0.36, 0.36, 0.72].entries()) {
    const sRing = makeMesh(`spar_node_${sIdx + 1}`, nodeRingGeo, matWood);
    const absF = Math.abs(xFrac);
    sRing.position.set(xFrac * L.halfSpan, L.crossY + 0.002 * S, L.sparCenterZ * (1 - absF) - L.dihedralZ * absF * absF);
    sRing.rotation.z = Math.PI * 0.5;
    sRing.scale.set(0.88, 0.88, 0.88);
    kiteOffset.add(sRing);
  }
  nodeRingGeo.dispose();

  // 2d. Four Notched Brass Tip Ferrules
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rSpine * 1.18, -0.018 * S],
    [L.rSpine * 1.24, 0.004 * S],
    [L.rSpine * 0.92, 0.010 * S],
    [L.rSpine * 1.14, 0.018 * S],
    [L.rSpine * 0.72, 0.028 * S],
    [0, 0.032 * S]
  ], 10));
  const tipTop = markNamedPart(makeMesh('tip_ferrule_top', ferruleGeo, matBrass));
  tipTop.position.set(0, L.spineH - 0.006 * S, 0);
  kiteOffset.add(tipTop);

  const tipBot = makeMesh('tip_ferrule_bot', ferruleGeo, matBrass);
  tipBot.position.set(0, 0.006 * S, 0);
  tipBot.rotation.z = Math.PI;
  kiteOffset.add(tipBot);

  const tipL = makeMesh('tip_ferrule_l', ferruleGeo, matBrass);
  tipL.position.set(L.halfSpan - 0.006 * S, L.crossY, -L.dihedralZ);
  tipL.rotation.set(0, L.dihedralYaw, -Math.PI * 0.5);
  kiteOffset.add(tipL);

  const tipR = makeMesh('tip_ferrule_r', ferruleGeo, matBrass);
  tipR.position.set(-L.halfSpan + 0.006 * S, L.crossY, -L.dihedralZ);
  tipR.rotation.set(0, -L.dihedralYaw, Math.PI * 0.5);
  kiteOffset.add(tipR);
  ferruleGeo.dispose();

  // 2e. Center Cross-Lashing Cord Wraps + Front/Back Brass Medallion Boss
  const lashR = L.rSpine * 2.25;
  const lashPtsA = [
    [-lashR, L.crossY - lashR * 0.9, L.rSpine * 1.1],
    [lashR, L.crossY + lashR * 0.9, L.rSpine * 1.1],
    [lashR, L.crossY + lashR * 0.9, L.sparCenterZ - L.rSpar * 1.1],
    [-lashR, L.crossY - lashR * 0.9, L.sparCenterZ - L.rSpar * 1.1]
  ];
  const lashPtsB = [
    [lashR, L.crossY - lashR * 0.9, L.rSpine * 1.1],
    [-lashR, L.crossY + lashR * 0.9, L.rSpine * 1.1],
    [-lashR, L.crossY + lashR * 0.9, L.sparCenterZ - L.rSpar * 1.1],
    [lashR, L.crossY - lashR * 0.9, L.sparCenterZ - L.rSpar * 1.1]
  ];
  const lashGeoA = makeTaperedTube(lashPtsA, 0.0095 * S, 16, 8, { closed: true, profile: 'strap', aspect: 0.65 });
  const lashGeoB = makeTaperedTube(lashPtsB, 0.0095 * S, 16, 8, { closed: true, profile: 'strap', aspect: 0.65 });
  kiteOffset.add(markNamedPart(makeMesh('lashing_wrap_a', lashGeoA, matTwine)));
  kiteOffset.add(makeMesh('lashing_wrap_b', lashGeoB, matTwine));
  lashGeoA.dispose();
  lashGeoB.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.036 * S, -0.010 * S],
    [0.042 * S, 0],
    [0.034 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 14));
  const bossFront = markNamedPart(makeMesh('center_boss_front', bossGeo, matBrass));
  bossFront.position.set(0, L.crossY, L.rSpine + 0.010 * S);
  bossFront.rotation.x = Math.PI * 0.5;
  kiteOffset.add(bossFront);

  const bossBack = makeMesh('center_boss_back', bossGeo, matIron);
  bossBack.position.set(0, L.crossY, L.sparCenterZ - L.rSpar - 0.010 * S);
  bossBack.rotation.x = -Math.PI * 0.5;
  kiteOffset.add(bossBack);
  bossGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_kite_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8534A';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? w * 0.32 : w * 0.13;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('center_medallion_decal', bossFront, matMedallionDecal, [0.056 * S, 0.056 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: kiteOffset
  });

  // Back-side wooden tension cleat & knot tail for Back-3/4 craftsmanship
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4));
  const backCleat = makeMesh('back_tension_cleat', cleatGeo, matWood);
  backCleat.position.set(0, L.crossY - 0.08 * S, L.sparCenterZ - 0.008 * S);
  kiteOffset.add(backCleat);
  cleatGeo.dispose();

  // 2f. Inner Bamboo Truss Braces & Perimeter Tension Twine
  const braceOffY = 0.14 * S;
  const braceOffX = L.halfSpan * 0.34;
  const braceZ = L.sparCenterZ * 0.65 - L.dihedralZ * 0.12;
  const bracePairs = [
    [[0, L.crossY + braceOffY, 0], [braceOffX, L.crossY, braceZ]],
    [[0, L.crossY + braceOffY, 0], [-braceOffX, L.crossY, braceZ]],
    [[0, L.crossY - braceOffY, 0], [braceOffX, L.crossY, braceZ]],
    [[0, L.crossY - braceOffY, 0], [-braceOffX, L.crossY, braceZ]]
  ];
  for (const [bIdx, [pA, pB]] of bracePairs.entries()) {
    makeStrutBetween(`frame_brace_${bIdx + 1}`, pA, pB, 0.0068 * S, matBamboo, {
      embed: 0.008 * S, radialSeg: 8, parent: kiteOffset
    });
  }

  const pTop = [0, L.spineH, 0];
  const pBot = [0, 0.012 * S, 0];
  const pLeft = [L.halfSpan, L.crossY, -L.dihedralZ];
  const pRight = [-L.halfSpan, L.crossY, -L.dihedralZ];
  const perimEdges = [
    [pTop, pLeft],
    [pLeft, pBot],
    [pBot, pRight],
    [pRight, pTop]
  ];
  for (const [eIdx, [a, b]] of perimEdges.entries()) {
    makeStrutBetween(`perimeter_cord_${eIdx + 1}`, a, b, 0.0046 * S, matTwine, {
      embed: 0.006 * S, radialSeg: 6, parent: kiteOffset
    });
  }

  // 2g. Optional Paper Sail Panels / Corner Gussets (Structure Knob: sailMode)
  if (sailMode === 'full_sail') {
    const sailThick = 0.0065 * S;
    const leftPoly = [
      [0, 0.022 * S],
      [L.halfSpan - 0.012 * S, L.crossY],
      [0, L.spineH - 0.022 * S]
    ];
    const rightPoly = [
      [0, 0.022 * S],
      [0, L.spineH - 0.022 * S],
      [-(L.halfSpan - 0.012 * S), L.crossY]
    ];
    const leftGeo = makeBeveledExtrude(leftPoly, sailThick, 0.0018 * S, { axis: 'z', bevelSegments: 1 });
    const rightGeo = makeBeveledExtrude(rightPoly, sailThick, 0.0018 * S, { axis: 'z', bevelSegments: 1 });
    const sailL = markNamedPart(makeMesh('kite_sail_l', leftGeo, matSail));
    sailL.position.set(0, 0, L.sparCenterZ * 0.45);
    sailL.rotation.y = L.dihedralYaw;
    kiteOffset.add(sailL);

    const sailR = markNamedPart(makeMesh('kite_sail_r', rightGeo, matSailAlt));
    sailR.position.set(0, 0, L.sparCenterZ * 0.45);
    sailR.rotation.y = -L.dihedralYaw;
    kiteOffset.add(sailR);
    leftGeo.dispose();
    rightGeo.dispose();

    const stripeGeo = makeBeveledExtrude([
      [0, L.crossY - 0.055 * S],
      [L.halfSpan * 0.72, L.crossY - 0.018 * S],
      [L.halfSpan * 0.72, L.crossY + 0.018 * S],
      [0, L.crossY + 0.055 * S]
    ], 0.005 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
    const stripeL = makeMesh('kite_sail_stripe_l', stripeGeo, matSailAlt);
    stripeL.position.set(0, 0, L.sparCenterZ * 0.45 + 0.006 * S);
    stripeL.rotation.y = L.dihedralYaw;
    kiteOffset.add(stripeL);
    stripeGeo.dispose();
  } else if (sailMode === 'corner_gussets') {
    const gLen = 0.14 * S;
    const gThick = 0.007 * S;
    const gussetLGeo = makeBeveledExtrude([
      [L.halfSpan - 0.012 * S, L.crossY],
      [L.halfSpan - gLen, L.crossY + gLen * 0.42],
      [L.halfSpan - gLen, L.crossY - gLen * 0.58]
    ], gThick, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const gussetRGeo = makeBeveledExtrude([
      [-(L.halfSpan - 0.012 * S), L.crossY],
      [-(L.halfSpan - gLen), L.crossY - gLen * 0.58],
      [-(L.halfSpan - gLen), L.crossY + gLen * 0.42]
    ], gThick, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const gL = markNamedPart(makeMesh('kite_gusset_l', gussetLGeo, matSail));
    gL.position.set(0, 0, L.sparCenterZ * 0.45);
    gL.rotation.y = L.dihedralYaw;
    kiteOffset.add(gL);

    const gR = markNamedPart(makeMesh('kite_gusset_r', gussetRGeo, matSail));
    gR.position.set(0, 0, L.sparCenterZ * 0.45);
    gR.rotation.y = -L.dihedralYaw;
    kiteOffset.add(gR);
    gussetLGeo.dispose();
    gussetRGeo.dispose();

    const gTopGeo = makeBeveledExtrude([
      [0, L.spineH - 0.012 * S],
      [0.095 * S, L.spineH - 0.14 * S],
      [-0.095 * S, L.spineH - 0.14 * S]
    ], gThick, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const gTop = makeMesh('kite_gusset_top', gTopGeo, matSailAlt);
    gTop.position.set(0, 0, L.sparCenterZ * 0.35);
    kiteOffset.add(gTop);
    gTopGeo.dispose();

    const gBotGeo = makeBeveledExtrude([
      [0, 0.020 * S],
      [-0.085 * S, 0.16 * S],
      [0.085 * S, 0.16 * S]
    ], gThick, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const gBot = makeMesh('kite_gusset_bot', gBotGeo, matSailAlt);
    gBot.position.set(0, 0, L.sparCenterZ * 0.35);
    kiteOffset.add(gBot);
    gBotGeo.dispose();
  }

  // 2h. Front Bridle Lines, Brass Tow Ring & Night-Flyer Lantern Charm
  const pBridleRing = [0, L.bridleRingY, L.bridleRingZ];
  const bridleAnchors = [
    [0, L.spineH * 0.86, L.rSpine * 0.6],
    [0, L.crossY, L.rSpine * 0.8],
    [0, L.spineH * 0.28, L.rSpine * 0.6]
  ];
  for (const [brIdx, pAnc] of bridleAnchors.entries()) {
    makeStrutBetween(`bridle_cord_${brIdx + 1}`, pAnc, pBridleRing, 0.0038 * S, matTwine, {
      embed: 0.006 * S, radialSeg: 6, parent: kiteOffset
    });
  }

  const towRing = markNamedPart(makeMesh('bridle_tow_ring', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16), matBrass));
  towRing.position.set(pBridleRing[0], pBridleRing[1], pBridleRing[2]);
  towRing.rotation.y = Math.PI * 0.5;
  kiteOffset.add(towRing);

  const charmY = L.crossY - 0.085 * S;
  const charmZ = L.rSpine + 0.022 * S;
  makeStrutBetween('charm_cord', [0, L.crossY - 0.02 * S, L.rSpine + 0.012 * S], [0, charmY + 0.022 * S, charmZ], 0.0035 * S, matTwine, {
    embed: 0.005 * S, radialSeg: 6, parent: kiteOffset
  });
  const charmCapGeo = makeLatheProfile([
    [0, -0.008 * S], [0.014 * S, -0.006 * S], [0.010 * S, 0.008 * S], [0, 0.010 * S]
  ], 10);
  const charmCap = makeMesh('charm_cap', charmCapGeo, matBrass);
  charmCap.position.set(0, charmY + 0.020 * S, charmZ);
  kiteOffset.add(charmCap);
  charmCapGeo.dispose();

  const charmBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 1)));
  const charmBead = markNamedPart(makeMesh('night_flyer_charm', charmBeadGeo, matGlow, false));
  charmBead.position.set(0, charmY, charmZ);
  kiteOffset.add(charmBead);
  charmBeadGeo.dispose();

  // Asymmetric Upper-Left Spar Wind Tassel
  const tasselX = L.halfSpan * 0.74;
  const tasselZ = L.sparCenterZ * 0.26 - L.dihedralZ * 0.55;
  const tasselKnot = makeMesh('spar_tassel_knot', new THREE.SphereGeometry(0.014 * S, 8, 6), matSail);
  tasselKnot.position.set(tasselX, L.crossY - 0.008 * S, tasselZ);
  kiteOffset.add(tasselKnot);

  const tasselPts = [
    [tasselX, L.crossY - 0.012 * S, tasselZ],
    [tasselX + 0.018 * S, L.crossY - 0.085 * S, tasselZ + 0.012 * S],
    [tasselX + 0.032 * S, L.crossY - 0.165 * S, tasselZ + 0.004 * S]
  ];
  const tasselGeo = makeTaperedTube(tasselPts, [0.008 * S, 0.013 * S, 0.004 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, capEnds: true });
  kiteOffset.add(makeMesh('spar_tassel_tail', tasselGeo, matSailAlt));
  tasselGeo.dispose();

  // 3. Optional Wooden String Spool & Flowing Bow Tail (Structure Knob: hasTailAndSpool)
  let tailTipWorld = [0.16 * S, L.plinthH + 0.02 * S, 0.08 * S];
  if (hasTailAndSpool) {
    // 3a. Articulated Wooden String Spool standing flat on y = 0
    const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [L.spoolX, 0, L.spoolZ], {
      role: 'spool_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rSpoolFlange * 0.94, 0],
      [L.rSpoolFlange, 0.008 * S],
      [L.rSpoolFlange, 0.022 * S],
      [L.rSpoolFlange * 0.90, 0.028 * S],
      [0, 0.028 * S]
    ], 16));
    const flangeBot = markNamedPart(makeMesh('spool_flange_bot', flangeGeo, matWood));
    spoolPivot.add(flangeBot);

    const flangeTop = makeMesh('spool_flange_top', flangeGeo, matWood);
    flangeTop.position.set(0, L.spoolH - 0.028 * S, 0);
    spoolPivot.add(flangeTop);
    flangeGeo.dispose();

    const twineBarrelGeo = makeLatheProfile([
      [0, 0.024 * S],
      [L.rSpoolFlange * 0.68, 0.024 * S],
      [L.rSpoolFlange * 0.74, L.spoolH * 0.5],
      [L.rSpoolFlange * 0.68, L.spoolH - 0.024 * S],
      [0, L.spoolH - 0.024 * S]
    ], 16);
    const twineBarrel = markNamedPart(makeMesh('spool_twine_coil', twineBarrelGeo, matTwine));
    spoolPivot.add(twineBarrel);
    twineBarrelGeo.dispose();

    const axleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.spoolH - 0.004 * S],
      [0.022 * S, L.spoolH - 0.004 * S],
      [0.020 * S, L.spoolH + 0.022 * S],
      [0, L.spoolH + 0.026 * S]
    ], 12));
    spoolPivot.add(makeMesh('spool_brass_cap', axleCapGeo, matBrass));
    axleCapGeo.dispose();

    const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    const crankArm = makeMesh('spool_crank_arm', crankArmGeo, matBrass);
    crankArm.position.set(0.030 * S, L.spoolH + 0.016 * S, 0);
    spoolPivot.add(crankArm);
    crankArmGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.004 * S], [0.016 * S, 0.024 * S], [0.012 * S, 0.044 * S], [0, 0.048 * S]
    ], 10);
    const crankKnob = makeMesh('spool_crank_knob', knobGeo, matWood);
    crankKnob.position.set(0.058 * S, L.spoolH + 0.020 * S, 0);
    spoolPivot.add(crankKnob);
    knobGeo.dispose();

    // Taut flying string connecting spool barrel to front bridle tow ring
    const cosT = Math.cos(L.kiteTiltX);
    const sinT = Math.sin(L.kiteTiltX);
    const ringWorldY = L.kiteOriginY + L.bridleRingY * cosT - L.bridleRingZ * sinT;
    const ringWorldZ = L.bridleRingY * sinT + L.bridleRingZ * cosT;
    makeStrutBetween(
      'flying_line_lead',
      [L.spoolX + L.rSpoolFlange * 0.56, L.spoolH * 0.62, L.spoolZ],
      [0, ringWorldY, ringWorldZ],
      0.0038 * S,
      matTwine,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );

    // 3b. Graceful Floor-Draped Tail Streamer + 4 Sculpted Cloth Bows
    const tailPts = [
      [0, L.kiteOriginY + 0.014 * S, 0.012 * S],
      [0.14 * S, L.plinthH * 0.65, 0.14 * S],
      [0.25 * S, 0.016 * S, 0.21 * S],
      [0.37 * S, 0.015 * S, 0.15 * S],
      [0.46 * S, 0.015 * S, 0.24 * S]
    ];
    tailTipWorld = tailPts[tailPts.length - 1];
    const tailGeo = makeTaperedTube(tailPts, [0.0055 * S, 0.005 * S, 0.0048 * S, 0.0045 * S, 0.0035 * S], 18, 6, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('kite_tail_cord', tailGeo, matTwine)));
    tailGeo.dispose();

    const bowGeo = makeBeveledExtrude([
      [-0.042 * S, 0.020 * S],
      [-0.008 * S, 0.007 * S],
      [0.008 * S, 0.007 * S],
      [0.042 * S, 0.020 * S],
      [0.036 * S, -0.020 * S],
      [0.008 * S, -0.007 * S],
      [-0.008 * S, -0.007 * S],
      [-0.036 * S, -0.020 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 });
    const bowSpots = [
      [0.16 * S, 0.048 * S, 0.16 * S, 0.35],
      [0.26 * S, 0.020 * S, 0.21 * S, -0.25],
      [0.36 * S, 0.019 * S, 0.16 * S, 0.45],
      [0.44 * S, 0.019 * S, 0.22 * S, -0.30]
    ];
    for (const [bIdx, [bx, by, bz, yaw]] of bowSpots.entries()) {
      const bow = makeMesh(`tail_bow_${bIdx + 1}`, bowGeo, bIdx % 2 === 0 ? matSail : matSailAlt);
      bow.position.set(bx, by, bz);
      bow.rotation.set((rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.08);
      animGroup.add(bow);
    }
    bowGeo.dispose();
  }

  // 4. Standard Sockets & Analytical Colliders
  addSocket('bridle_anchor', kiteOffset, pBridleRing, [0, 0, 0], {
    accepts: ['vfx_trail', 'prop_small']
  });
  addSocket('tail_tip', animGroup, tailTipWorld, [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket('plinth_slot', animGroup, [L.plinthW * 0.32, L.plinthH, L.plinthD * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, spineMesh, sparMesh], {
    name: 'col_kite_frame',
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