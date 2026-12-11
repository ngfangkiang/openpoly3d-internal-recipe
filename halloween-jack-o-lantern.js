// Asset: halloween_jack_o_lantern | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi ribbed Jack-o'-Lantern with hollow candle cavity, hinged carved lid,
// optional tilted witch hat, curling vines, autumn leaves, mini gourd, and day/night emissive glow.

export const meta = {
  id: 'halloween_jack_o_lantern',
  name: 'Halloween Jack-o-Lantern Pumpkin',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'halloween', 'pumpkin', 'lantern', 'autumn', 'spooky', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow pumpkin cavity above the pillar candle for flame VFX or hidden treats',
    top_stack: 'Top crown of the hinged pumpkin lid or witch hat for stacking small props',
    slot_1: 'Side floor anchor beside the pumpkin base for companion candles or candy props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_harvest',
      options: ['classic_harvest', 'ghost_white', 'cursed_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pumpkinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasWitchHat: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Harvest Lantern',
      values: { colorway: 'classic_harvest', accentColor: '', pumpkinWidth: 0.62, hasWitchHat: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Ghost Gourd',
      values: { colorway: 'ghost_white', accentColor: '', pumpkinWidth: 0.48, hasWitchHat: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Witch-Hat Pumpkin',
      values: { colorway: 'classic_harvest', accentColor: '', pumpkinWidth: 0.80, hasWitchHat: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Spectral Glow',
      values: { colorway: 'cursed_midnight', accentColor: '#00E5FF', pumpkinWidth: 0.66, hasWitchHat: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Enchanted Ghost',
      values: { colorway: 'ghost_white', accentColor: '#FF3B6B', pumpkinWidth: 0.74, hasWitchHat: true, openAmount: 0.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'halloween_witch_cauldron',
    'spooky_lantern_post',
    'autumn_hay_bale',
    'trick_or_treat_candy_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_harvest', 'ghost_white', 'cursed_midnight'], 'classic_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pumpkinWidth = clamp(options.pumpkinWidth, 0.48, 0.80, 0.62);
  const hasWitchHat = Boolean(options.hasWitchHat);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pumpkinWidth, hasWitchHat, openAmount, nightMode, scale: scaleVal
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
    classic_harvest: {
      rind: '#E86A17',
      flesh: '#B8470B',
      stem: '#5C4328',
      vine: '#3B7A3E',
      leaf: '#C95B24',
      hat: '#2F263D',
      band: '#8E32A8',
      brass: '#D4A24C',
      gourd: '#E5A93B',
      glow: '#FF9E2C'
    },
    ghost_white: {
      rind: '#ECE7DC',
      flesh: '#C5B89E',
      stem: '#5E5346',
      vine: '#4E7D5A',
      leaf: '#B56B45',
      hat: '#3B3447',
      band: '#C93B4B',
      brass: '#D4A24C',
      gourd: '#D6C8B0',
      glow: '#FF9E2C'
    },
    cursed_midnight: {
      rind: '#3A3152',
      flesh: '#241B38',
      stem: '#3B3632',
      vine: '#2E5947',
      leaf: '#6E3B6E',
      hat: '#1E1A2B',
      band: '#2F6FD6',
      brass: '#9AA8B8',
      gourd: '#524470',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBelly = pumpkinWidth * 0.5 * S;
  const bodyH = 0.42 * S;
  const rBase = rBelly * 0.64;
  const rRim = rBelly * 0.58;
  const wallThick = 0.042 * S;
  const innerFloorY = bodyH * 0.22;
  const lidH = 0.115 * S;
  const lidHingeY = bodyH;
  const lidHingeZ = -rRim * 0.96;
  const rCandle = Math.min(0.058 * S, rRim * 0.34);
  const candleH = bodyH * 0.44;
  const rMiniGourd = 0.088 * S;
  const miniGourdH = 0.115 * S;
  const gourdX = rBelly + rMiniGourd + 0.022 * S;
  const gourdZ = rBelly * 0.36;
  const rHatBrim = rRim * 1.56;
  const hatConeH = 0.34 * S;

  const L = strictLayout({
    S, rBelly, bodyH, rBase, rRim, wallThick, innerFloorY,
    lidH, lidHingeY, lidHingeZ, rCandle, candleH,
    rMiniGourd, miniGourdH, gourdX, gourdZ, rHatBrim, hatConeH,
    hasWitchHat
  });

  const matRind = makeMat('mat_pumpkin_rind', 'primary_surface', {
    color: pal.rind, roughness: 0.44, metalness: 0.03, aoMode: 'warm'
  });
  const matFlesh = makeMat('mat_pumpkin_flesh', 'organic_skin', {
    color: pal.flesh, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_pumpkin_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matVine = makeMat('mat_pumpkin_vine', 'secondary_trim', {
    color: pal.vine, roughness: 0.68, metalness: 0.02
  });
  const matLeaf = makeMat('mat_autumn_leaf', 'secondary_trim', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02
  });
  const matGourd = makeMat('mat_mini_gourd', 'primary_surface', {
    color: pal.gourd, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
  });
  const matHat = makeMat('mat_witch_hat', 'cloth_accent', {
    color: pal.hat, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBand = makeMat('mat_hat_band', 'cloth_accent', {
    color: pal.band, roughness: 0.58, metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWoodTag = makeMat('mat_wood_tag', 'wood_natural', {
    color: '#8B5A32', roughness: 0.76, metalness: 0.02
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.38, metalness: 0.02
  });
  const matWick = makeMat('mat_candle_wick', 'stone_mineral', {
    color: '#2B2623', roughness: 0.90, metalness: 0.0
  });
  const matGlowCore = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: glowHex, roughness: 0.12, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.36 : 0.18, depthWrite: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pumpkin_rind) matByName.mat_pumpkin_rind.color.set(p.rind);
    if (matByName.mat_pumpkin_flesh) matByName.mat_pumpkin_flesh.color.set(p.flesh);
    if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
    if (matByName.mat_pumpkin_vine) matByName.mat_pumpkin_vine.color.set(p.vine);
    if (matByName.mat_autumn_leaf) matByName.mat_autumn_leaf.color.set(p.leaf);
    if (matByName.mat_mini_gourd) matByName.mat_mini_gourd.color.set(p.gourd);
    if (matByName.mat_witch_hat) matByName.mat_witch_hat.color.set(p.hat);
    if (matByName.mat_hat_band) matByName.mat_hat_band.color.set(p.band);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(gHex);
      matByName.mat_flame_halo.opacity = applied.nightMode ? 0.36 : 0.18;
      setDayEmissive(matByName.mat_flame_halo, gHex, 0.20);
      setNightEmissive(matByName.mat_flame_halo, gHex, 1.10);
    }
  });

  // 1. Hollow Watertight Pumpkin Bowl Shell
  const shellPairs = [
    [0, 0],
    [L.rBase, 0],
    [L.rBelly * 0.88, L.bodyH * 0.16],
    [L.rBelly * 0.94, L.bodyH * 0.44],
    [L.rBelly * 0.90, L.bodyH * 0.72],
    [L.rRim * 1.16, L.bodyH * 0.92],
    [L.rRim, L.bodyH],
    [L.rRim - L.wallThick, L.bodyH],
    [L.rRim * 0.98 - L.wallThick, L.bodyH * 0.78],
    [L.rBelly * 0.76 - L.wallThick, L.bodyH * 0.45],
    [L.rBase * 0.78, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const shellGeo = makeLatheProfile(shellPairs, lodSeg(24, 16), null, 38);
  const shellMesh = markNamedPart(makeMesh('pumpkin_shell', shellGeo, matRind));
  shellMesh.userData.aoOccluder = false;
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // 2. 10 Sculpted Vertical Pumpkin Ribs (Lobes)
  const ribCount = 10;
  const rLobeW = (2 * Math.PI * L.rBelly / ribCount) * 0.62;
  const lobePairs = [
    [0, 0.014 * S],
    [0.64, 0.036 * S],
    [0.94, L.bodyH * 0.22],
    [1.04, L.bodyH * 0.48],
    [0.96, L.bodyH * 0.76],
    [0.66, L.bodyH * 0.94],
    [0, L.bodyH * 0.985]
  ];
  const lobeGeo = makeLatheProfile(lobePairs, lodSeg(10, 8), [rLobeW, 1.0, L.rBelly * 0.24], 45);
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2 + Math.PI / ribCount;
    const rib = makeMesh(`pumpkin_rib_${i + 1}`, lobeGeo, matRind);
    const radPos = L.rBelly * 0.79;
    rib.position.set(Math.sin(ang) * radPos, 0, Math.cos(ang) * radPos);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  lobeGeo.dispose();

  // 3. Carved 3D Jack-o'-Lantern Face (+Z Front)
  const faceZ = L.rBelly * 0.985;
  const eyeY = L.bodyH * 0.62;
  const eyeX = L.rBelly * 0.34;
  const eyePts = [
    [-0.056 * S, -0.028 * S],
    [0.054 * S, -0.018 * S],
    [0.008 * S, 0.052 * S]
  ];
  const eyeRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyePts, 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const eyeGlowPts = [
    [-0.040 * S, -0.018 * S],
    [0.038 * S, -0.010 * S],
    [0.006 * S, 0.036 * S]
  ];
  const eyeGlowGeo = makeBeveledExtrude(eyeGlowPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eRim = markNamedPart(makeMesh(`carved_eye_rim_${tag}`, eyeRimGeo, matFlesh));
    eRim.position.set(sgn * eyeX, eyeY, faceZ - 0.024 * S);
    eRim.rotation.set(-0.08, sgn * 0.34, sgn * -0.10);
    if (sgn < 0) eRim.scale.x = 1;
    animGroup.add(eRim);

    const eGlow = makeMesh(`carved_eye_glow_${tag}`, eyeGlowGeo, matGlowCore, false);
    eGlow.position.set(sgn * eyeX, eyeY, faceZ - 0.011 * S);
    eGlow.rotation.set(-0.08, sgn * 0.34, sgn * -0.10);
    animGroup.add(eGlow);
  }
  eyeRimGeo.dispose();
  eyeGlowGeo.dispose();

  const nosePts = [[-0.026 * S, -0.020 * S], [0.026 * S, -0.020 * S], [0, 0.028 * S]];
  const noseRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const noseRim = markNamedPart(makeMesh('carved_nose_rim', noseRimGeo, matFlesh));
  noseRim.position.set(0, L.bodyH * 0.48, faceZ + 0.004 * S);
  animGroup.add(noseRim);
  noseRimGeo.dispose();

  const noseGlowPts = [[-0.016 * S, -0.012 * S], [0.016 * S, -0.012 * S], [0, 0.018 * S]];
  const noseGlowGeo = makeBeveledExtrude(noseGlowPts, 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
  const noseGlow = makeMesh('carved_nose_glow', noseGlowGeo, matGlowCore, false);
  noseGlow.position.set(0, L.bodyH * 0.48, faceZ + 0.016 * S);
  animGroup.add(noseGlow);
  noseGlowGeo.dispose();

  const mouthW = L.rBelly * 0.56;
  const mouthPts = [
    [-mouthW, 0.026 * S],
    [-mouthW * 0.55, -0.004 * S],
    [0, -0.014 * S],
    [mouthW * 0.55, -0.004 * S],
    [mouthW, 0.026 * S],
    [mouthW * 0.72, -0.044 * S],
    [0, -0.064 * S],
    [-mouthW * 0.72, -0.044 * S]
  ];
  const mouthRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mouthPts, 0.032 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const mouthRim = markNamedPart(makeMesh('carved_mouth_rim', mouthRimGeo, matFlesh));
  mouthRim.position.set(0, L.bodyH * 0.30, faceZ - 0.014 * S);
  mouthRim.rotation.x = 0.08;
  animGroup.add(mouthRim);
  mouthRimGeo.dispose();

  const mouthGlowPts = mouthPts.map(([px, py]) => [px * 0.84, py * 0.76 - 0.004 * S]);
  const mouthGlowGeo = makeBeveledExtrude(mouthGlowPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const mouthGlow = makeMesh('carved_mouth_glow', mouthGlowGeo, matGlowCore, false);
  mouthGlow.position.set(0, L.bodyH * 0.30, faceZ - 0.001 * S);
  mouthGlow.rotation.x = 0.08;
  animGroup.add(mouthGlow);
  mouthGlowGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  for (const [ti, tx, ty] of [[1, -mouthW * 0.36, 0.004 * S], [2, mouthW * 0.34, 0.004 * S], [3, 0.012 * S, -0.044 * S]]) {
    const tooth = makeMesh(`carved_tooth_${ti}`, toothGeo, matRind);
    tooth.position.set(tx, L.bodyH * 0.30 + ty, faceZ + 0.004 * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // 4. Interior Pillar Candle & Core Flame Pivot
  const candlePairs = [
    [0, 0],
    [L.rCandle, 0],
    [L.rCandle * 0.96, L.candleH * 0.86],
    [L.rCandle * 0.86, L.candleH],
    [L.rCandle * 0.56, L.candleH * 0.90],
    [0, L.candleH * 0.88]
  ];
  const candleGeo = makeLatheProfile(candlePairs, lodSeg(14, 10), null, 35);
  const candleMesh = markNamedPart(makeMesh('interior_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.innerFloorY - 0.008 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.7, scaleY: 1.8, scaleZ: 0.7, seed: 11 });
  for (const [di, ang, dy] of [[1, 0.5, 0.78], [2, 2.4, 0.70], [3, 4.6, 0.82]]) {
    const drip = makeMesh(`candle_drip_${di}`, dripGeo, matWax);
    drip.position.set(Math.sin(ang) * L.rCandle * 0.92, L.innerFloorY + L.candleH * dy, Math.cos(ang) * L.rCandle * 0.92);
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const wickMesh = makeMesh('candle_wick', new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.022 * S, 6), matWick);
  wickMesh.position.set(0, L.innerFloorY + L.candleH * 0.92, 0);
  animGroup.add(wickMesh);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.innerFloorY + L.candleH * 0.98, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.6 }
  }));
  const flamePairs = [
    [0, 0],
    [0.018 * S, 0.016 * S],
    [0.022 * S, 0.036 * S],
    [0.012 * S, 0.064 * S],
    [0, 0.092 * S]
  ];
  const flameGeo = makeLatheProfile(flamePairs, lodSeg(10, 8), null, 45);
  const flameCore = makeMesh('candle_flame_core', flameGeo, matGlowCore, false);
  corePivot.add(flameCore);
  const flameHalo = makeMesh('candle_flame_halo', flameGeo, matFlameHalo, false);
  flameHalo.scale.set(1.55, 1.32, 1.55);
  flameHalo.position.y = -0.012 * S;
  corePivot.add(flameHalo);
  flameGeo.dispose();

  // 5. Rear Brass Carry Ring & Bracket (Back-3/4 Polish)
  const ringBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.062 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const ringBracket = markNamedPart(makeMesh('rear_ring_bracket', ringBracketGeo, matBrass));
  ringBracket.position.set(0, L.bodyH * 0.66, -L.rBelly * 0.96);
  animGroup.add(ringBracket);
  ringBracketGeo.dispose();

  const carryRing = makeMesh('rear_carry_ring', new THREE.TorusGeometry(0.040 * S, 0.008 * S, 8, 14), matBrass);
  carryRing.position.set(0, L.bodyH * 0.60, -L.rBelly * 0.99);
  carryRing.rotation.x = 0.16;
  animGroup.add(carryRing);

  // 6. Hinged Carved Pumpkin Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidPairs = [
    [0, -0.022 * S],
    [L.rRim - L.wallThick * 1.05, -0.022 * S],
    [L.rRim - L.wallThick * 0.98, 0.0],
    [L.rRim * 1.04, 0.004 * S],
    [L.rRim * 0.94, L.lidH * 0.54],
    [L.rRim * 0.56, L.lidH * 0.94],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidPairs, lodSeg(20, 14), null, 40);
  const lidMesh = markNamedPart(makeMesh('pumpkin_lid_dome', lidGeo, matRind));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidFleshRing = makeMesh(
    'pumpkin_lid_flesh_lip',
    makeLatheProfile([[0, -0.026 * S], [L.rRim - L.wallThick * 1.08, -0.026 * S], [L.rRim - L.wallThick * 1.08, -0.012 * S], [0, -0.012 * S]], lodSeg(16, 12)),
    matFlesh
  );
  lidFleshRing.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidFleshRing);

  const lidRibCount = 8;
  const lidRibGeo = makeLatheProfile([
    [0, 0.006 * S],
    [0.85, L.lidH * 0.28],
    [1.0, L.lidH * 0.62],
    [0, L.lidH * 0.96]
  ], lodSeg(8, 6), [0.044 * S, 1.0, L.rRim * 0.42], 45);
  for (let i = 0; i < lidRibCount; i++) {
    const ang = (i / lidRibCount) * Math.PI * 2;
    const lRib = makeMesh(`pumpkin_lid_rib_${i + 1}`, lidRibGeo, matRind);
    lRib.position.set(Math.sin(ang) * L.rRim * 0.52, 0, lidCenterZ + Math.cos(ang) * L.rRim * 0.52);
    lRib.rotation.y = ang;
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  // Calyx Star Collar + Curving Woody Stem + Spiral Vine Tendrils
  const calyxPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = (i % 2 === 0 ? 0.072 : 0.036) * S;
    calyxPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const calyxGeo = makeBeveledExtrude(calyxPts, 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const calyxMesh = markNamedPart(makeMesh('pumpkin_calyx', calyxGeo, matStem));
  calyxMesh.position.set(0, L.lidH - 0.008 * S, lidCenterZ);
  lidOffset.add(calyxMesh);
  calyxGeo.dispose();

  if (!L.hasWitchHat) {
    const stemPts = [
      [0, L.lidH - 0.012 * S, lidCenterZ],
      [-0.010 * S, L.lidH + 0.048 * S, lidCenterZ - 0.006 * S],
      [-0.032 * S, L.lidH + 0.105 * S, lidCenterZ - 0.020 * S],
      [-0.068 * S, L.lidH + 0.132 * S, lidCenterZ - 0.034 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.040 * S, 0.028 * S, 0.022 * S, 0.016 * S], lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
    const stemMesh = markNamedPart(makeMesh('pumpkin_stem', stemGeo, matStem));
    lidOffset.add(stemMesh);
    stemGeo.dispose();
  }

  // Two Curling Vine Tendrils on Lid
  for (const [ti, sgn, zOff] of [[1, 1, 0.032 * S], [2, -1, -0.028 * S]]) {
    const vPts = [];
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      const theta = t * Math.PI * 2.5;
      const rad = (0.018 + t * 0.042) * S;
      vPts.push([
        sgn * (0.045 * S + t * 0.088 * S) + Math.cos(theta) * rad * 0.42,
        L.lidH + 0.006 * S + Math.sin(theta) * rad * 0.45 - t * 0.035 * S,
        lidCenterZ + zOff + Math.sin(theta) * rad * 0.48
      ]);
    }
    const tendrilGeo = makeTaperedTube(vPts, [0.009 * S, 0.006 * S, 0.004 * S], lodSeg(16, 10), 6, { capEnds: true });
    const tendril = makeMesh(`lid_vine_tendril_${ti}`, tendrilGeo, matVine);
    lidOffset.add(tendril);
    tendrilGeo.dispose();
  }

  // Sculpted Leaf Geometry (reused for lid and ground bed)
  const leafPts = [
    [0, -0.062 * S],
    [0.046 * S, -0.030 * S],
    [0.060 * S, 0.016 * S],
    [0.028 * S, 0.048 * S],
    [0, 0.072 * S],
    [-0.028 * S, 0.048 * S],
    [-0.060 * S, 0.016 * S],
    [-0.046 * S, -0.030 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafPts, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });

  for (const [li, lx, lz, ry, rx] of [[1, 0.082 * S, 0.056 * S, 0.72, 0.24], [2, -0.078 * S, -0.052 * S, -2.25, 0.22]]) {
    const lLeaf = makeMesh(`lid_vine_leaf_${li}`, leafGeo, matVine);
    lLeaf.position.set(lx, L.lidH - 0.014 * S, lidCenterZ + lz);
    lLeaf.rotation.set(rx, ry, (rand() - 0.5) * 0.12);
    lidOffset.add(lLeaf);
  }

  // 7. Optional Tilted Vinyl-Chibi Witch Hat (hasWitchHat)
  if (L.hasWitchHat) {
    const hatGroup = makeOffsetGroup(lidOffset, 'witch_hat_offset', {
      rot: [0.05, 0.20, -0.13],
      pos: [0.012 * S, L.lidH - 0.018 * S, lidCenterZ]
    });

    const brimPairs = [
      [0, 0],
      [L.rHatBrim * 0.58, 0.004 * S],
      [L.rHatBrim * 0.92, -0.014 * S],
      [L.rHatBrim, 0.002 * S],
      [L.rHatBrim * 0.94, 0.020 * S],
      [L.rHatBrim * 0.56, 0.032 * S],
      [0, 0.032 * S]
    ];
    const brimGeo = makeLatheProfile(brimPairs, lodSeg(24, 16), null, 38);
    const brimMesh = markNamedPart(makeMesh('witch_hat_brim', brimGeo, matHat));
    hatGroup.add(brimMesh);
    brimGeo.dispose();

    const conePts = [
      [0, 0.016 * S, 0],
      [0.008 * S, L.hatConeH * 0.36, -0.012 * S],
      [-0.028 * S, L.hatConeH * 0.72, -0.036 * S],
      [-0.105 * S, L.hatConeH * 0.96, -0.078 * S],
      [-0.145 * S, L.hatConeH * 0.84, -0.095 * S]
    ];
    const coneGeo = makeTaperedTube(
      conePts,
      [L.rHatBrim * 0.50, L.rHatBrim * 0.34, L.rHatBrim * 0.18, 0.032 * S, 0.010 * S],
      lodSeg(16, 12), lodSeg(14, 10), { capEnds: true }
    );
    const coneMesh = markNamedPart(makeMesh('witch_hat_cone', coneGeo, matHat));
    hatGroup.add(coneMesh);
    coneGeo.dispose();

    const bandPairs = [
      [L.rHatBrim * 0.525, 0.022 * S],
      [L.rHatBrim * 0.525, 0.026 * S],
      [L.rHatBrim * 0.485, 0.088 * S],
      [L.rHatBrim * 0.445, 0.088 * S],
      [L.rHatBrim * 0.445, 0.022 * S]
    ];
    const bandGeo = makeLatheProfile(bandPairs, lodSeg(20, 14), null, 35);
    const bandMesh = markNamedPart(makeMesh('witch_hat_band', bandGeo, matBand));
    hatGroup.add(bandMesh);
    bandGeo.dispose();

    const buckleOuter = [[-0.044 * S, -0.036 * S], [0.044 * S, -0.036 * S], [0.044 * S, 0.036 * S], [-0.044 * S, 0.036 * S]];
    const buckleHole = [[-0.022 * S, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, 0.016 * S], [-0.022 * S, 0.016 * S]];
    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buckleOuter, 0.018 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [buckleHole]
    }));
    const buckleMesh = markNamedPart(makeMesh('witch_hat_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(0, 0.056 * S, L.rHatBrim * 0.495);
    hatGroup.add(buckleMesh);
    buckleGeo.dispose();
  }

  // 8. Grounded Autumn Leaf Bed, Companion Mini-Gourd & Harvest Plaque
  for (const [gi, gx, gz, gyRot, sc] of [
    [1, -L.rBase * 0.85, L.rBase * 0.72, 0.65, 1.35],
    [2, L.rBase * 0.62, -L.rBase * 0.88, -2.35, 1.25],
    [3, -L.rBase * 0.78, -L.rBase * 0.74, 2.25, 1.30]
  ]) {
    const gLeaf = makeMesh(`ground_autumn_leaf_${gi}`, leafGeo, gi === 2 ? matVine : matLeaf);
    gLeaf.position.set(gx, 0.006 * S, gz);
    gLeaf.rotation.set(0, gyRot, (rand() - 0.5) * 0.04);
    gLeaf.scale.set(sc, 1.0, sc);
    animGroup.add(gLeaf);
  }
  leafGeo.dispose();

  // Companion Mini-Gourd (Sum-of-Radii Spaced, Flat on y=0)
  const miniPairs = [
    [0, 0],
    [L.rMiniGourd * 0.66, 0],
    [L.rMiniGourd, L.miniGourdH * 0.46],
    [L.rMiniGourd * 0.72, L.miniGourdH * 0.88],
    [0, L.miniGourdH]
  ];
  const miniGeo = makeLatheProfile(miniPairs, lodSeg(14, 10), null, 40);
  const miniGourd = markNamedPart(makeMesh('companion_mini_gourd', miniGeo, matGourd));
  miniGourd.position.set(L.gourdX, 0, L.gourdZ);
  animGroup.add(miniGourd);
  miniGeo.dispose();

  const miniStemGeo = makeTaperedTube([
    [L.gourdX, L.miniGourdH - 0.008 * S, L.gourdZ],
    [L.gourdX + 0.008 * S, L.miniGourdH + 0.026 * S, L.gourdZ - 0.006 * S]
  ], [0.015 * S, 0.008 * S], 6, 6, { capEnds: true });
  const miniStem = makeMesh('companion_mini_stem', miniStemGeo, matStem);
  animGroup.add(miniStem);
  miniStemGeo.dispose();

  // Wooden Harvest Tag Plaque + Canvas Decal ("OCT 31")
  const tagX = -L.rBelly * 0.78;
  const tagZ = L.rBelly * 0.64;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.076 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const tagMesh = markNamedPart(makeMesh('harvest_tag_plaque', tagGeo, matWoodTag));
  tagMesh.position.set(tagX, 0.042 * S, tagZ);
  tagMesh.rotation.set(-0.22, -0.52, 0.04);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  makeStrutBetween('harvest_tag_cord', [tagX + 0.04 * S, 0.068 * S, tagZ - 0.01 * S], [-L.rBelly * 0.62, L.bodyH * 0.24, L.rBelly * 0.48], 0.005 * S, matVine, {
    embed: 0.010 * S, radialSeg: 6, parent: animGroup
  });

  const matHarvestDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5A3618';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A848';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OCT 31', w * 0.5, h * 0.53, w - 36);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.04 });
  mountSurfaceDecal('harvest_tag_label', tagMesh, matHarvestDecal, [0.122 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.candleH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hasWitchHat ? L.lidH + L.hatConeH * 0.92 : L.lidH + 0.13 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rBelly - 0.10 * S, 0, L.rBelly * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pumpkin_body',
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