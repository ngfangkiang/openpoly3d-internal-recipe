// Asset: giant_bottle_cap | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 21-flute crown bottle cap platform/prop with embossed rings, cork liner, 512px soda decal & arcade trim.

export const meta = {
  id: 'giant_bottle_cap',
  name: 'Giant Bottle Cap',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'jump_platform', 'cover_prop', 'customizable_colorway'],
  sceneTags: ['minigame', 'casual', 'giant', 'bottle_cap', 'soda', 'retro', 'platform', 'toy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top of the bottle cap for stacking pickups, props, or player landing',
    slot_1: 'Secondary off-center top deck anchor for small collectible props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cola',
      options: ['classic_cola', 'citrus_lime', 'berry_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.40,
      step: 0.10
    },
    hasDewDrops: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlowTrim: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Fizz Pop Cap',
      values: { colorway: 'classic_cola', accentColor: '', capDiameter: 1.80, hasDewDrops: true, hasGlowTrim: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Tin Cap',
      values: { colorway: 'citrus_lime', accentColor: '', capDiameter: 1.20, hasDewDrops: false, hasGlowTrim: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Arena Cap Platform',
      values: { colorway: 'citrus_lime', accentColor: '', capDiameter: 2.40, hasDewDrops: true, hasGlowTrim: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Arcade Bottle Cap',
      values: { colorway: 'berry_neon', accentColor: '#00E5FF', capDiameter: 1.90, hasDewDrops: true, hasGlowTrim: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Dry Minimalist Cap',
      values: { colorway: 'classic_cola', accentColor: '#FF9E2C', capDiameter: 2.00, hasDewDrops: false, hasGlowTrim: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_soda_can_obstacle',
    'giant_drinking_straw_bridge',
    'giant_ice_cube_platform',
    'retro_vending_bumper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh,
    makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cola', 'citrus_lime', 'berry_neon'], 'classic_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capDiameter = clamp(options.capDiameter, 1.20, 2.40, 1.80);
  const hasDewDrops = options.hasDewDrops !== undefined ? Boolean(options.hasDewDrops) : true;
  const hasGlowTrim = options.hasGlowTrim !== undefined ? Boolean(options.hasGlowTrim) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, capDiameter, hasDewDrops, hasGlowTrim, nightMode, scale: scaleVal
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
    classic_cola: {
      paint: '#C93B4B',
      metal: '#C4CFD9',
      trim: '#353C46',
      cork: '#B68A5A',
      cream: '#FFF6E5',
      stripe: '#D4A24C',
      glow: '#FF9E2C',
      brandTitle: 'FIZZ POP',
      brandSub: 'CLASSIC SODA'
    },
    citrus_lime: {
      paint: '#3B9C52',
      metal: '#C8D3DC',
      trim: '#2D3A34',
      cork: '#B89162',
      cream: '#F5FFE8',
      stripe: '#E9C43D',
      glow: '#A8FF3E',
      brandTitle: 'ZEST LIME',
      brandSub: 'CITRUS SPARK'
    },
    berry_neon: {
      paint: '#3B4FD6',
      metal: '#B8C4D4',
      trim: '#262B3C',
      cork: '#9E7952',
      cream: '#EEF5FF',
      stripe: '#FF3B6B',
      glow: '#00E5FF',
      brandTitle: 'HYPER POP',
      brandSub: 'ARCADE BERRY'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cola;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = capDiameter * 0.5 * S;
  const rFluteInner = rOuter * 0.905;
  const rCrown = rOuter * 0.875;
  const rDeck = rOuter * 0.765;
  const rDecal = rDeck * 0.86;
  const rLiner = rOuter * 0.82;
  const capH = capDiameter * 0.235 * S;
  const rimH = capH * 0.14;
  const skirtH = capH * 0.62;
  const skirtCenterY = rimH * 0.55 + skirtH * 0.5;
  const skirtTopY = rimH * 0.55 + skirtH;
  const linerBotY = rimH * 0.42;
  const linerTopY = rimH * 0.42 + capH * 0.24;
  const starH = 0.022 * S;
  const rStarOuter = rDeck * 0.175;
  const rStarInner = rStarOuter * 0.46;
  const fluteCount = 21;

  const L = strictLayout({
    S, rOuter, rFluteInner, rCrown, rDeck, rDecal, rLiner,
    capH, rimH, skirtH, skirtCenterY, skirtTopY, linerBotY, linerTopY,
    starH, rStarOuter, rStarInner, fluteCount
  });

  const matPaint = makeMat('mat_cap_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.34,
    metalness: 0.38,
    hdrMetalness: 0.66,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_cap_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cap_rubber', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCork = makeMat('mat_cap_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matDew = makeMat('mat_cap_dew', 'glass_clear', {
    color: '#DDF6FF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const matGlow = makeMat('mat_cap_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cola;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cap_paint) matByName.mat_cap_paint.color.set(p.paint);
    if (matByName.mat_cap_metal) matByName.mat_cap_metal.color.set(p.metal);
    if (matByName.mat_cap_rubber) matByName.mat_cap_rubber.color.set(p.trim);
    if (matByName.mat_cap_cork) matByName.mat_cap_cork.color.set(p.cork);
    if (matByName.mat_cap_glow) {
      matByName.mat_cap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cap_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cap_glow, gHex, 1.40);
    }
  });

  const latheSeg = lodSeg(42, 24);

  // 1. Fluted 21-tooth crimped crown skirt
  const cogPts = makeCogPoints(L.fluteCount, L.rOuter, L.rFluteInner, 0.48);
  const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, L.skirtH, 0.016 * S, {
    axis: 'y',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const skirtMesh = markNamedPart(makeMesh('cap_skirt_fluted', skirtGeo, matMetal));
  skirtMesh.position.set(0, L.skirtCenterY, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Rolled lower steel lip bead
  const rBead = L.rimH * 0.46;
  const rBeadCenter = L.rOuter * 0.945;
  const rimProfile = [
    [rBeadCenter - rBead, L.rimH * 0.5],
    [rBeadCenter, 0],
    [rBeadCenter + rBead, L.rimH * 0.5],
    [rBeadCenter, L.rimH],
    [rBeadCenter - rBead, L.rimH * 0.5]
  ];
  const rolledRimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, latheSeg));
  const rolledRim = markNamedPart(makeMesh('cap_rolled_rim', rolledRimGeo, matMetal));
  animGroup.add(rolledRim);
  rolledRimGeo.dispose();

  // 3. Sculpted enameled crown dome with flat medallion deck
  const crownProfile = [
    [0, L.linerTopY],
    [L.rFluteInner * 0.96, L.linerTopY],
    [L.rFluteInner * 0.985, L.skirtTopY - 0.012 * S],
    [L.rCrown, L.skirtTopY + (L.capH - L.skirtTopY) * 0.42],
    [L.rCrown * 0.955, L.capH - 0.014 * S],
    [L.rDeck + 0.024 * S, L.capH],
    [0, L.capH]
  ];
  const crownGeo = makeLatheProfile(crownProfile, latheSeg);
  const crownMesh = markNamedPart(makeMesh('cap_crown_shell', crownGeo, matPaint));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 4. Underside matte cork seal liner & rubber inner gasket
  const corkProfile = [
    [0, L.linerBotY],
    [L.rLiner * 0.95, L.linerBotY],
    [L.rLiner, L.linerBotY + 0.012 * S],
    [L.rLiner, L.linerTopY + 0.008 * S],
    [0, L.linerTopY + 0.008 * S]
  ];
  const corkGeo = makeLatheProfile(corkProfile, lodSeg(32, 20));
  const corkMesh = markNamedPart(makeMesh('cap_cork_liner', corkGeo, matCork));
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const rGasketIn = L.rLiner * 0.96;
  const rGasketOut = L.rFluteInner * 0.94;
  const gasketProfile = [
    [rGasketIn, L.linerBotY + 0.004 * S],
    [rGasketOut, L.linerBotY + 0.004 * S],
    [rGasketOut, L.linerTopY + 0.010 * S],
    [rGasketIn, L.linerTopY + 0.010 * S],
    [rGasketIn, L.linerBotY + 0.004 * S]
  ];
  const gasketGeo = makeLatheProfile(gasketProfile, lodSeg(32, 20));
  const gasketMesh = markNamedPart(makeMesh('cap_rubber_gasket', gasketGeo, matRubber));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 5. Raised double-beaded metallic emboss rings framing top graphic
  const ringOuterR0 = L.rDeck + 0.008 * S;
  const ringOuterR1 = L.rDeck + 0.052 * S;
  const ringOuterProfile = [
    [ringOuterR0, L.capH - 0.008 * S],
    [ringOuterR1, L.capH - 0.008 * S],
    [ringOuterR1 - 0.008 * S, L.capH + 0.014 * S],
    [ringOuterR0 + 0.008 * S, L.capH + 0.014 * S],
    [ringOuterR0, L.capH - 0.008 * S]
  ];
  const ringOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringOuterProfile, latheSeg));
  const ringOuter = markNamedPart(makeMesh('cap_emboss_ring_outer', ringOuterGeo, matMetal));
  animGroup.add(ringOuter);
  ringOuterGeo.dispose();

  const ringInnerR0 = L.rDecal + 0.014 * S;
  const ringInnerR1 = ringInnerR0 + 0.032 * S;
  const ringInnerProfile = [
    [ringInnerR0, L.capH - 0.006 * S],
    [ringInnerR1, L.capH - 0.006 * S],
    [ringInnerR1 - 0.006 * S, L.capH + 0.009 * S],
    [ringInnerR0 + 0.006 * S, L.capH + 0.009 * S],
    [ringInnerR0, L.capH - 0.006 * S]
  ];
  const ringInnerGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringInnerProfile, latheSeg));
  const ringInner = markNamedPart(makeMesh('cap_emboss_ring_inner', ringInnerGeo, matMetal));
  animGroup.add(ringInner);
  ringInnerGeo.dispose();

  // 6. 512px circular retro soda brand medallion decal
  const matLogoDecal = makeCanvasDecal('mat_cap_logo_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;

    ctx2d.fillStyle = pal.paint;
    ctx2d.fillRect(0, 0, w, h);

    // Sunburst rays
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.14)';
    for (let i = 0; i < 16; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      const a0 = (i / 16) * Math.PI * 2;
      const a1 = ((i + 0.45) / 16) * Math.PI * 2;
      ctx2d.arc(0, 0, r, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Outer cream & stripe rings
    ctx2d.strokeStyle = pal.cream;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.81, 0, Math.PI * 2);
    ctx2d.stroke();

    // Ribbon banner across middle
    ctx2d.fillStyle = pal.cream;
    ctx2d.fillRect(w * 0.10, h * 0.36, w * 0.80, h * 0.28);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.10, h * 0.36, w * 0.80, h * 0.28);

    // Crisp retro typography with explicit maxWidth
    ctx2d.fillStyle = pal.paint;
    ctx2d.font = '900 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brandTitle, cx, cy - 2, w * 0.72);

    ctx2d.fillStyle = pal.cream;
    ctx2d.font = '700 28px sans-serif';
    ctx2d.fillText(pal.brandSub, cx, h * 0.24, w * 0.56);
    ctx2d.fillText('EST. 1984', cx, h * 0.77, w * 0.44);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.12
  });

  mountSurfaceDecal('cap_top_logo_decal', crownMesh, matLogoDecal, [L.rDecal * 2, L.rDecal * 2], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Raised 5-point embossed star badge + focal center stud
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
    const rad = i % 2 === 0 ? L.rStarOuter : L.rStarInner;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.starH, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  }));
  const starBadge = markNamedPart(makeMesh('cap_center_star_badge', starGeo, matMetal));
  starBadge.position.set(0, L.capH + L.starH * 0.5 + 0.006 * S, 0);
  animGroup.add(starBadge);
  starGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStarInner * 0.62, 0)));
  const centerStud = markNamedPart(makeMesh('cap_center_stud', studGeo, matGlow, false));
  centerStud.position.set(0, L.capH + L.starH + 0.012 * S, 0);
  centerStud.scale.set(1.0, 0.55, 1.0);
  animGroup.add(centerStud);
  studGeo.dispose();

  // 8. Eight sculpted shoulder crimp lug rivets around outer bevel
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.030 * S, 0.044 * S, 0.009 * S, 2, 2.5));
  const rLug = (L.rDeck + L.rCrown) * 0.51;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const lug = makeMesh(`cap_shoulder_lug_${i + 1}`, lugGeo, matMetal);
    lug.position.set(Math.cos(ang) * rLug, L.capH - 0.006 * S, Math.sin(ang) * rLug);
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 9. Optional arcade rubber bumper collar + localized neon LED ring & 4 cardinal pods
  if (hasGlowTrim) {
    const rBumpIn = L.rCrown * 0.965;
    const rBumpOut = L.rOuter * 0.935;
    const bumpY0 = L.skirtTopY - 0.010 * S;
    const bumpY1 = L.skirtTopY + (L.capH - L.skirtTopY) * 0.62;
    const bumpProfile = [
      [rBumpIn, bumpY0],
      [rBumpOut, bumpY0 + 0.008 * S],
      [rBumpOut, bumpY1 - 0.008 * S],
      [rBumpIn, bumpY1],
      [rBumpIn, bumpY0]
    ];
    const bumpGeo = makeLatheProfile(bumpProfile, latheSeg);
    const bumpRing = markNamedPart(makeMesh('cap_bumper_ring', bumpGeo, matRubber));
    animGroup.add(bumpRing);
    bumpGeo.dispose();

    const rGlowIn = rBumpOut - 0.008 * S;
    const rGlowOut = rBumpOut + 0.012 * S;
    const glowMidY = (bumpY0 + bumpY1) * 0.5;
    const glowHalfH = (bumpY1 - bumpY0) * 0.22;
    const glowProfile = [
      [rGlowIn, glowMidY - glowHalfH],
      [rGlowOut, glowMidY - glowHalfH * 0.7],
      [rGlowOut, glowMidY + glowHalfH * 0.7],
      [rGlowIn, glowMidY + glowHalfH],
      [rGlowIn, glowMidY - glowHalfH]
    ];
    const glowRingGeo = makeLatheProfile(glowProfile, latheSeg);
    const glowRing = markNamedPart(makeMesh('cap_glow_ring', glowRingGeo, matGlow, false));
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.095 * S, 0.016 * S, 2, 2.4));
    const lensGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2;
      const rPod = rBumpOut - 0.012 * S;
      const pod = makeMesh(`cap_led_pod_${i + 1}`, podGeo, matRubber);
      pod.position.set(Math.cos(ang) * rPod, glowMidY + 0.006 * S, Math.sin(ang) * rPod);
      pod.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(pod);

      const rLens = rBumpOut + 0.026 * S;
      const lens = makeMesh(`cap_led_lens_${i + 1}`, lensGeo, matGlow, false);
      lens.position.set(Math.cos(ang) * rLens, glowMidY + 0.006 * S, Math.sin(ang) * rLens);
      lens.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(lens);
    }
    podGeo.dispose();
    lensGeo.dispose();
  }

  // 10. Optional glossy condensation droplets across top deck & shoulder
  if (hasDewDrops) {
    const dropSpecs = [
      [0.42, 0.55, 0.048],
      [-0.54, 0.34, 0.036],
      [0.26, -0.60, 0.044],
      [-0.36, -0.46, 0.032],
      [0.64, -0.18, 0.038],
      [-0.62, -0.12, 0.042]
    ];
    for (let i = 0; i < dropSpecs.length; i++) {
      const [ux, uz, rBase] = dropSpecs[i];
      const rDrop = rBase * S;
      const dropGeo = makeSmoothBlob(rDrop, {
        wSeg: 10,
        hSeg: 8,
        amp: 0.08,
        freq: 2.6,
        scaleX: 1.15,
        scaleY: 0.52,
        scaleZ: 1.05,
        seed: 21 + i * 7
      });
      const drop = makeMesh(`cap_dew_drop_${i + 1}`, dropGeo, matDew, false);
      drop.position.set(ux * L.rDeck, L.capH + rDrop * 0.22, uz * L.rDeck);
      drop.rotation.y = rand() * Math.PI * 2;
      animGroup.add(drop);
      dropGeo.dispose();
    }
  }

  // Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.capH + L.starH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('slot_1', animGroup, [L.rDeck * 0.48, L.capH + 0.008 * S, L.rDeck * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_bottle_cap_body',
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