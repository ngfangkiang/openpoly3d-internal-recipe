// Asset: glass_ashtray | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted cut-crystal glass ashtray with radial facets, metal rim rests, and optional coaster + cigar.

export const meta = {
  id: 'glass_ashtray',
  name: 'Cut-Crystal Glass Ashtray',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_tabletop', 'customizable_colorway'],
  sceneTags: ['glass', 'ashtray', 'crystal', 'tabletop', 'lounge', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above ashtray center for product callout or floating showcase label',
    interior_socket: 'Center of the recessed glass basin for small tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clear_crystal',
      options: ['clear_crystal', 'smoked_amber', 'emerald_deco']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.11,
      max: 0.22,
      step: 0.01
    },
    restCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasCigarAndCoaster: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clear Crystal Lounge',
      values: { colorway: 'clear_crystal', accentColor: '', bowlDepth: 0.16, restCount: 4, hasCigarAndCoaster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smoked Dish',
      values: { colorway: 'smoked_amber', accentColor: '', bowlDepth: 0.11, restCount: 2, hasCigarAndCoaster: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Emerald Club',
      values: { colorway: 'emerald_deco', accentColor: '', bowlDepth: 0.22, restCount: 6, hasCigarAndCoaster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Amber Glow',
      values: { colorway: 'smoked_amber', accentColor: '#FF6B2B', bowlDepth: 0.17, restCount: 4, hasCigarAndCoaster: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tri-Rest Art Deco',
      values: { colorway: 'emerald_deco', accentColor: '#00E5FF', bowlDepth: 0.14, restCount: 3, hasCigarAndCoaster: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_flip_lighter',
    'crystal_whiskey_tumbler',
    'walnut_cigar_humidor',
    'art_deco_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clear_crystal', 'smoked_amber', 'emerald_deco'], 'clear_crystal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDepth = clamp(options.bowlDepth, 0.11, 0.22, 0.16);
  const restCount = clampInt(options.restCount, 2, 6, 4);
  const hasCigarAndCoaster = options.hasCigarAndCoaster !== undefined ? Boolean(options.hasCigarAndCoaster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, bowlDepth, restCount, hasCigarAndCoaster, nightMode, scale: S });

  const PALETTES = {
    clear_crystal: { glass: '#BCE6FA', core: '#DCEEF8', metal: '#C8D2DC', plinth: '#2A2E36', cigar: '#6E4224', glow: '#FF7A2F' },
    smoked_amber:  { glass: '#C6955A', core: '#8A5E32', metal: '#D4A24C', plinth: '#2E231D', cigar: '#5C351C', glow: '#FF5E1A' },
    emerald_deco:  { glass: '#5BC29B', core: '#2E7D60', metal: '#E0B454', plinth: '#1E2A28', cigar: '#6B3E22', glow: '#FF8C32' }
  };
  const pal = PALETTES[colorway] || PALETTES.clear_crystal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const coasterH = hasCigarAndCoaster ? 0.056 * S : 0;
  const padH = 0.010 * S;
  const bowlBaseY = coasterH + padH;
  const bowlH = bowlDepth * S;
  const baseThick = Math.max(0.036 * S, bowlH * 0.28);
  const rBase = 0.23 * S;
  const rOuter = 0.28 * S;
  const rBasinTop = 0.205 * S;
  const rBasinBot = 0.155 * S;
  const rRimMid = (rOuter + rBasinTop) * 0.5;
  const rSnuffer = 0.044 * S;
  const rCigar = 0.017 * S;

  const L = strictLayout({
    S, restCount, hasCigarAndCoaster,
    coasterW: 0.66 * S, coasterH, coasterD: 0.66 * S,
    padH, bowlBaseY, bowlH, baseThick,
    rBase, rOuter, rBasinTop, rBasinBot, rRimMid, rSnuffer, rCigar
  });

  const matGlass = makeMat('mat_ashtray_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide,
    hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.08, renderOrder: 2
  });
  const matCoreGlass = makeMat('mat_ashtray_core_glass', 'primary_surface', {
    color: pal.core, roughness: 0.16, metalness: 0.22, hdrClearcoat: 0.92
  });
  const matMetal = makeMat('mat_ashtray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_ashtray_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matAsh = makeMat('mat_ashtray_ash', 'stone_mineral', {
    color: '#8E949E', roughness: 0.90, metalness: 0.01, microKind: 'stone'
  });
  const matCigar = makeMat('mat_ashtray_cigar', 'wood_natural', {
    color: pal.cigar, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matGlow = makeMat('mat_ashtray_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clear_crystal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ashtray_glass) matByName.mat_ashtray_glass.color.set(p.glass);
    if (matByName.mat_ashtray_core_glass) matByName.mat_ashtray_core_glass.color.set(p.core);
    if (matByName.mat_ashtray_metal) matByName.mat_ashtray_metal.color.set(p.metal);
    if (matByName.mat_ashtray_plinth) matByName.mat_ashtray_plinth.color.set(p.plinth);
    if (matByName.mat_ashtray_cigar) matByName.mat_ashtray_cigar.color.set(p.cigar);
    if (matByName.mat_ashtray_glow) {
      matByName.mat_ashtray_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ashtray_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_ashtray_glow, gHex, 1.45);
    }
  });

  if (L.hasCigarAndCoaster) {
    const coasterGeo = makeRoundedBox(L.coasterW, L.coasterH, L.coasterD, 0.020 * S, 3, roleProfile.smoothness);
    const coasterMesh = markNamedPart(makeMesh('ashtray_coaster_base', coasterGeo, matPlinth));
    coasterMesh.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const footGeo = makeRoundedBox(0.085 * S, 0.016 * S, 0.085 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`ashtray_coaster_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.coasterW * 0.38), 0.008 * S, sz * (L.coasterD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const coasterRingGeo = new THREE.TorusGeometry(L.rBase + 0.032 * S, 0.009 * S, 8, 28);
    const coasterRing = markNamedPart(makeMesh('ashtray_coaster_ring', coasterRingGeo, matMetal));
    coasterRing.rotation.x = Math.PI * 0.5;
    coasterRing.position.set(0, L.coasterH + 0.004 * S, 0);
    animGroup.add(coasterRing);
    coasterRingGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.coasterW * 0.62, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const ledStrip = makeMesh('ashtray_coaster_led_strip', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.coasterH * 0.5, L.coasterD * 0.5 + 0.004 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.24 * S, 0.042 * S, 0.022 * S, 0.007 * S, 2, 2.5);
    const plaqueBezel = markNamedPart(makeMesh('ashtray_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, coasterMesh, '+z', 0.008 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_ashtray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CRYSTAL NO. 09', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('ashtray_plaque_face', plaqueBezel, matPlaque, [0.20 * S, 0.030 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const padGeo = makeRoundedBox(0.055 * S, L.padH + 0.008 * S, 0.055 * S, 0.006 * S, 2, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const pad = makeMesh(`ashtray_base_pad_${i + 1}`, padGeo, matPlinth);
    pad.position.set(Math.cos(ang) * (L.rBase * 0.72), L.coasterH + L.padH * 0.5, Math.sin(ang) * (L.rBase * 0.72));
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBase - 0.004 * S, 0.009 * S, 8, 28);
  const baseRing = markNamedPart(makeMesh('ashtray_base_ring', baseRingGeo, matMetal));
  baseRing.rotation.x = Math.PI * 0.5;
  baseRing.position.set(0, L.bowlBaseY + 0.008 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rBase - 0.022 * S, 0.006 * S],
    [L.rBase - 0.016 * S, L.baseThick - 0.008 * S],
    [L.rBasinBot - 0.010 * S, L.baseThick - 0.006 * S],
    [0, L.baseThick - 0.006 * S]
  ], 16, null, 28);
  const coreMesh = markNamedPart(makeMesh('ashtray_crystal_core', coreGeo, matCoreGlass));
  coreMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const starPrismGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(0.022 * S, 0.014 * S, L.rBasinBot * 0.56, 0.004 * S, 1, 2.8)
  ));
  for (let i = 0; i < 8; i++) {
    const ang = i * (Math.PI * 2 / 8);
    const prism = makeMesh(`ashtray_star_prism_${i + 1}`, starPrismGeo, matCoreGlass);
    const rMid = L.rBasinBot * 0.52;
    prism.position.set(Math.cos(ang) * rMid, L.bowlBaseY + L.baseThick * 0.52, Math.sin(ang) * rMid);
    prism.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(prism);
  }
  starPrismGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBase - 0.014 * S, 0],
    [L.rBase, 0.012 * S],
    [L.rOuter - 0.006 * S, L.bowlH - 0.016 * S],
    [L.rOuter, L.bowlH - 0.006 * S],
    [L.rOuter - 0.012 * S, L.bowlH],
    [L.rBasinTop + 0.010 * S, L.bowlH],
    [L.rBasinTop, L.bowlH - 0.010 * S],
    [L.rBasinBot + 0.014 * S, L.baseThick + 0.014 * S],
    [L.rBasinBot, L.baseThick],
    [0, L.baseThick]
  ], 24, null, 32);
  const bowlMesh = markNamedPart(makeMesh('ashtray_glass_bowl', bowlGeo, matGlass));
  bowlMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(0.026 * S, L.bowlH * 0.78, 0.022 * S, 0.006 * S, 1, 2.8)
  ));
  const wallSlope = Math.atan2(L.rOuter - L.rBase, L.bowlH - 0.018 * S);
  for (let i = 0; i < 8; i++) {
    const ang = i * (Math.PI * 2 / 8) + Math.PI * 0.125;
    const rFlute = (L.rBase + L.rOuter) * 0.5 - 0.004 * S;
    const flute = makeMesh(`ashtray_flute_rib_${i + 1}`, fluteGeo, matGlass);
    flute.position.set(Math.cos(ang) * rFlute, L.bowlBaseY + L.bowlH * 0.48, Math.sin(ang) * rFlute);
    flute.rotation.order = 'YXZ';
    flute.rotation.y = -ang + Math.PI * 0.5;
    flute.rotation.x = -wallSlope;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const rimBezelGeo = new THREE.TorusGeometry(L.rOuter - 0.004 * S, 0.0085 * S, 8, 32);
  const rimBezel = markNamedPart(makeMesh('ashtray_rim_bezel', rimBezelGeo, matMetal));
  rimBezel.rotation.x = Math.PI * 0.5;
  rimBezel.position.set(0, L.bowlBaseY + L.bowlH - 0.004 * S, 0);
  animGroup.add(rimBezel);
  rimBezelGeo.dispose();

  const snufferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSnuffer, 0],
    [L.rSnuffer * 0.88, 0.016 * S],
    [L.rSnuffer * 0.65, 0.024 * S],
    [0, 0.024 * S]
  ], 16, null, 28));
  const snufferMesh = markNamedPart(makeMesh('ashtray_snuffer_boss', snufferGeo, matMetal));
  snufferMesh.position.set(0, L.bowlBaseY + L.baseThick - 0.004 * S, 0);
  animGroup.add(snufferMesh);
  snufferGeo.dispose();

  const matHallmark = makeCanvasDecal('mat_ashtray_hallmark_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('ashtray_hallmark_face', snufferMesh, matHallmark, [L.rSnuffer * 1.15, L.rSnuffer * 1.15], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const restW = 0.056 * S;
  const restH = 0.026 * S;
  const restLen = (L.rOuter - L.rBasinTop) + 0.016 * S;
  const saddlePts = [
    [-restW * 0.5, -restH * 0.5],
    [restW * 0.5, -restH * 0.5],
    [restW * 0.5, restH * 0.5],
    [restW * 0.28, restH * 0.5],
    [restW * 0.22, -restH * 0.08],
    [-restW * 0.22, -restH * 0.08],
    [-restW * 0.28, restH * 0.5],
    [-restW * 0.5, restH * 0.5]
  ];
  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, restLen, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const pinGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (let i = 0; i < L.restCount; i++) {
    const ang = i * (Math.PI * 2 / L.restCount) + Math.PI * 0.25;
    const ux = Math.cos(ang);
    const uz = Math.sin(ang);
    const tx = -uz;
    const tz = ux;

    const saddle = makeMesh(`ashtray_rest_saddle_${i + 1}`, saddleGeo, matMetal);
    saddle.position.set(ux * L.rRimMid, L.bowlBaseY + L.bowlH + 0.002 * S, uz * L.rRimMid);
    saddle.rotation.y = Math.atan2(ux, uz);
    animGroup.add(saddle);

    for (const side of [-1, 1]) {
      const pin = makeMesh(`ashtray_rest_pin_${i + 1}_${side > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
      pin.position.set(
        ux * (L.rRimMid + 0.004 * S) + tx * side * (restW * 0.64),
        L.bowlBaseY + L.bowlH + 0.005 * S,
        uz * (L.rRimMid + 0.004 * S) + tz * side * (restW * 0.64)
      );
      animGroup.add(pin);
    }
  }
  saddleGeo.dispose();
  pinGeo.dispose();

  if (L.hasCigarAndCoaster) {
    const ashGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.95, seed: 19
    });
    const ashMesh = markNamedPart(makeMesh('ashtray_ash_mound', ashGeo, matAsh));
    ashMesh.position.set(-0.055 * S, L.bowlBaseY + L.baseThick + 0.012 * S, 0.045 * S);
    animGroup.add(ashMesh);
    ashGeo.dispose();

    const restAng0 = Math.PI * 0.25;
    const ux = Math.cos(restAng0);
    const uz = Math.sin(restAng0);
    const rTip = L.rSnuffer + 0.032 * S;
    const rEnd = L.rOuter + 0.095 * S;
    const yTip = L.bowlBaseY + L.bowlH - 0.024 * S;
    const yEnd = L.bowlBaseY + L.bowlH + 0.034 * S;
    const pTip = [ux * rTip, yTip, uz * rTip];
    const pEnd = [ux * rEnd, yEnd, uz * rEnd];
    const pMid = [(pTip[0] + pEnd[0]) * 0.5, (pTip[1] + pEnd[1]) * 0.5, (pTip[2] + pEnd[2]) * 0.5];

    const cigarGeo = makeTaperedTube([pTip, pMid, pEnd], [L.rCigar * 0.92, L.rCigar, L.rCigar * 0.88], 12, 12, { capEnds: true });
    const cigarMesh = markNamedPart(makeMesh('ashtray_cigar_body', cigarGeo, matCigar));
    animGroup.add(cigarMesh);
    cigarGeo.dispose();

    const tBand = 0.68;
    const pBandA = [pTip[0] + (pEnd[0] - pTip[0]) * (tBand - 0.06), pTip[1] + (pEnd[1] - pTip[1]) * (tBand - 0.06), pTip[2] + (pEnd[2] - pTip[2]) * (tBand - 0.06)];
    const pBandB = [pTip[0] + (pEnd[0] - pTip[0]) * (tBand + 0.06), pTip[1] + (pEnd[1] - pTip[1]) * (tBand + 0.06), pTip[2] + (pEnd[2] - pTip[2]) * (tBand + 0.06)];
    const bandGeo = makeTaperedTube([pBandA, pBandB], [L.rCigar * 1.12, L.rCigar * 1.12], 6, 12, { capEnds: true });
    const bandMesh = makeMesh('ashtray_cigar_band', bandGeo, matMetal);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const ashTipGeo = makeSmoothBlob(L.rCigar * 0.96, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.8, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 31 });
    const ashTipMesh = makeMesh('ashtray_cigar_ash_tip', ashTipGeo, matAsh);
    ashTipMesh.position.set(pTip[0] - ux * 0.008 * S, pTip[1] - 0.002 * S, pTip[2] - uz * 0.008 * S);
    animGroup.add(ashTipMesh);
    ashTipGeo.dispose();

    const emberGeo = makeSmoothBlob(L.rCigar * 0.72, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, seed: 41 });
    const emberMesh = markNamedPart(makeMesh('ashtray_cigar_ember', emberGeo, matGlow, false));
    emberMesh.position.set(pTip[0] - ux * 0.002 * S, pTip[1], pTip[2] - uz * 0.002 * S);
    animGroup.add(emberMesh);
    emberGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.bowlBaseY + L.bowlH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bowlBaseY + L.baseThick + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ashtray_main',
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