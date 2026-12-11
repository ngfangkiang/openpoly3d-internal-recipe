// Asset: rolled_carpet_stack | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Stacked woven bazaar carpets on a slatted timber pallet with spiral end coils, braided tie straps, woven display basket, and glowing brass lantern.
// Rig: static_diorama | Archetype: nature_structure | Scale: ~1.1m bazaar scatter diorama.

export const meta = {
  id: 'rolled_carpet_stack',
  name: 'Rolled Carpet Stack',
  pack: 'arabian_bazaar',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bazaar_decor', 'customizable_colorway', 'stackable_prop'],
  sceneTags: ['arabian_bazaar', 'carpet', 'rug', 'market', 'bazaar', 'scatter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the stacked carpet pyramid for placing brass bowls, spice pouches, or cushions',
    front_entry: 'Front display apron in front of the carpet pallet for a merchant sign or small stool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saffron_crimson',
      options: ['saffron_crimson', 'indigo_gold', 'emerald_spice']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carpetLength: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    stackTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasSideDisplayAndLantern: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Saffron Bazaar Stack',
      values: { colorway: 'saffron_crimson', accentColor: '', carpetLength: 1.12, stackTiers: 3, hasSideDisplayAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Market Bundle',
      values: { colorway: 'emerald_spice', accentColor: '', carpetLength: 0.85, stackTiers: 2, hasSideDisplayAndLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Indigo Merchant Pile',
      values: { colorway: 'indigo_gold', accentColor: '', carpetLength: 1.35, stackTiers: 3, hasSideDisplayAndLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Stall',
      values: { colorway: 'indigo_gold', accentColor: '#FF9E2C', carpetLength: 1.15, stackTiers: 3, hasSideDisplayAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Display Stack',
      values: { colorway: 'saffron_crimson', accentColor: '#FF3B6B', carpetLength: 1.05, stackTiers: 2, hasSideDisplayAndLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bazaar_spice_baskets',
    'arabian_brass_lantern_stand',
    'market_fabric_canopy_stall',
    'terracotta_amphora_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saffron_crimson', 'indigo_gold', 'emerald_spice'], 'saffron_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carpetLength = clamp(options.carpetLength, 0.85, 1.35, 1.12);
  const stackTiers = clampInt(options.stackTiers, 2, 3, 3);
  const hasSideDisplayAndLantern = options.hasSideDisplayAndLantern !== undefined ? Boolean(options.hasSideDisplayAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, carpetLength, stackTiers, hasSideDisplayAndLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    saffron_crimson: {
      carpetA: '#B9343C',
      carpetB: '#D98A2B',
      carpetC: '#2D5F7E',
      cream: '#F4E6CC',
      wood: '#8C5B34',
      wicker: '#C49A62',
      leather: '#5A3820',
      brass: '#D8A648',
      glow: '#FF9E2C'
    },
    indigo_gold: {
      carpetA: '#29487D',
      carpetB: '#C78E32',
      carpetC: '#7D2F4A',
      cream: '#F5EBD6',
      wood: '#7A4E2D',
      wicker: '#BA9058',
      leather: '#4B3120',
      brass: '#E2B44F',
      glow: '#FFAE38'
    },
    emerald_spice: {
      carpetA: '#2A6E53',
      carpetB: '#C45335',
      carpetC: '#B88930',
      cream: '#F2E7CF',
      wood: '#865836',
      wicker: '#C7A06A',
      leather: '#553722',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.saffron_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rRoll = 0.115 * S;
  const rollLen = carpetLength * S;
  const zStep = rRoll * 2.0 * 0.985;
  const runnerH = 0.052 * S;
  const slatH = 0.032 * S;
  const palletTopY = runnerH + slatH;
  const palletW = rollLen * 0.92;
  const palletD = zStep * 2 + rRoll * 2.45;
  const yRow0 = palletTopY + rRoll - 0.006 * S;
  const yRow1 = yRow0 + rRoll * Math.sqrt(3) * 0.975;
  const yRow2 = yRow0 + 2 * rRoll * Math.sqrt(3) * 0.975;
  const rBasket = 0.195 * S;
  const basketH = 0.34 * S;
  const basketX = rollLen * 0.5 + rBasket + 0.065 * S;
  const basketZ = -0.04 * S;
  const lanternX = -palletW * 0.44;
  const lanternZ = palletD * 0.5 + 0.145 * S;
  const rLantern = 0.095 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rRoll, rollLen, zStep, runnerH, slatH, palletTopY, palletW, palletD,
    yRow0, yRow1, yRow2, rBasket, basketH, basketX, basketZ, lanternX, lanternZ, rLantern, smoothVal
  });

  const matCarpetA = makeMat('mat_carpet_primary', 'cloth_accent', {
    color: pal.carpetA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCarpetB = makeMat('mat_carpet_secondary', 'primary_surface', {
    color: pal.carpetB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCarpetC = makeMat('mat_carpet_tertiary', 'cloth_accent', {
    color: pal.carpetC, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_carpet_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02
  });
  const matWicker = makeMat('mat_wicker_basket', 'wood_natural', {
    color: pal.wicker, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saffron_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carpet_primary) matByName.mat_carpet_primary.color.set(p.carpetA);
    if (matByName.mat_carpet_secondary) matByName.mat_carpet_secondary.color.set(p.carpetB);
    if (matByName.mat_carpet_tertiary) matByName.mat_carpet_tertiary.color.set(p.carpetC);
    if (matByName.mat_carpet_cream) matByName.mat_carpet_cream.color.set(p.cream);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_wicker_basket) matByName.mat_wicker_basket.color.set(p.wicker);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Slatted Bazaar Timber Pallet & Anti-Roll Chocks
  const runnerGeo = makeRoundedBox(L.palletW, L.runnerH, 0.085 * S, 0.012 * S, 2, L.smoothVal);
  for (const [ri, sz] of [[-1, -1], [1, 1]].entries()) {
    const runner = markNamedPart(makeMesh(`pallet_runner_${ri === 0 ? 'b' : 'f'}`, runnerGeo, matWood));
    runner.position.set(0, L.runnerH * 0.5, sz[1] * (L.palletD * 0.34));
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatCount = 5;
  const slatW = (L.palletW - 0.08 * S) / slatCount - 0.022 * S;
  const slatGeo = makeRoundedBox(slatW, L.slatH, L.palletD, 0.008 * S, 2, L.smoothVal);
  for (let i = 0; i < slatCount; i++) {
    const sx = -L.palletW * 0.5 + 0.04 * S + (i + 0.5) * ((L.palletW - 0.08 * S) / slatCount);
    const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(sx, L.runnerH + L.slatH * 0.5, 0);
    slat.rotation.y = (rand() - 0.5) * 0.022;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0], [0.042 * S, 0], [0.024 * S, 0.068 * S], [-0.036 * S, 0.032 * S]],
    0.09 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const [cxIdx, cx] of [-L.palletW * 0.34, L.palletW * 0.34].entries()) {
    for (const [czIdx, sz] of [-1, 1].entries()) {
      const chock = makeMesh(`pallet_chock_${cxIdx + 1}_${czIdx === 0 ? 'b' : 'f'}`, chockGeo, matWood);
      chock.position.set(cx, L.palletTopY - 0.006 * S, sz * (L.palletD * 0.5 - 0.052 * S));
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);
    }
  }
  chockGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.runnerH + L.slatH - 0.008 * S, 0.058 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`pallet_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.palletW * 0.5 - 0.018 * S), (L.runnerH + L.slatH) * 0.5, sz * (L.palletD * 0.5 - 0.018 * S));
      animGroup.add(brk);
      const riv = makeMesh(`pallet_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.palletW * 0.5 + 0.008 * S), L.runnerH + L.slatH * 0.45, sz * (L.palletD * 0.5 - 0.018 * S));
      animGroup.add(riv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Front Bazaar Motif Plaque
  const plaqueFrame = markNamedPart(makeMesh(
    'bazaar_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
    matWood
  ));
  plaqueFrame.position.set(0, L.palletTopY * 0.52, L.palletD * 0.5 + 0.012 * S);
  animGroup.add(plaqueFrame);

  const matPlaqueDecal = makeCanvasDecal('mat_bazaar_plaque_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.leather,
      primaryColor: pal.brass,
      accentColor: pal.carpetA
    });
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('bazaar_plaque_motif', plaqueFrame, matPlaqueDecal, [0.27 * S, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Spiral End-Coil Decal (circular, watertight clipped for rolled carpet ends)
  const matSpiralEnd = makeCanvasDecal('mat_carpet_spiral_end', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.48;
    ctx2d.fillStyle = pal.cream;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.carpetA;
    ctx2d.lineWidth = w * 0.048;
    ctx2d.beginPath();
    for (let a = 0; a <= Math.PI * 7.5; a += 0.14) {
      const rr = (a / (Math.PI * 7.5)) * (maxR * 0.90);
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (a === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#3B2518';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.86, metalness: 0.02 });

  // 3. Sculpted Pyramid of Rolled Carpets
  const buildCarpetGeo = (len, r) => {
    const hL = len * 0.5;
    return makeLatheProfile([
      [0, -hL],
      [r * 0.86, -hL],
      [r * 0.96, -hL + 0.016 * S],
      [r * 1.015, -hL * 0.52],
      [r * 0.985, 0],
      [r * 1.015, hL * 0.52],
      [r * 0.96, hL - 0.016 * S],
      [r * 0.86, hL],
      [0, hL]
    ], 18);
  };

  const buildBandGeo = (bandW, rOuter) => {
    const hB = bandW * 0.5;
    return makeLatheProfile([
      [0, -hB],
      [rOuter * 0.92, -hB],
      [rOuter, -hB + 0.006 * S],
      [rOuter, hB - 0.006 * S],
      [rOuter * 0.92, hB],
      [0, hB]
    ], 16);
  };

  const strapGeo = buildBandGeo(0.038 * S, L.rRoll * 1.045);
  const trimBandGeo = buildBandGeo(0.095 * S, L.rRoll * 1.022);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.8));

  const carpetSpecs = [
    // Row 0 (bottom 3)
    { id: 'carpet_r0_1', y: L.yRow0, z: -L.zStep, len: L.rollLen * 1.02, mat: matCarpetA, trimMat: matCream, xShift: -0.02 * S, yaw: 0.018 },
    { id: 'carpet_r0_2', y: L.yRow0, z: 0, len: L.rollLen * 0.98, mat: matCarpetB, trimMat: matCream, xShift: 0.015 * S, yaw: -0.012 },
    { id: 'carpet_r0_3', y: L.yRow0, z: L.zStep, len: L.rollLen * 1.01, mat: matCarpetC, trimMat: matCream, xShift: -0.01 * S, yaw: 0.015 },
    // Row 1 (middle 2)
    { id: 'carpet_r1_1', y: L.yRow1, z: -L.zStep * 0.5, len: L.rollLen * 0.96, mat: matCarpetB, trimMat: matCream, xShift: 0.02 * S, yaw: -0.016 },
    { id: 'carpet_r1_2', y: L.yRow1, z: L.zStep * 0.5, len: L.rollLen * 0.99, mat: matCarpetA, trimMat: matCream, xShift: -0.018 * S, yaw: 0.012 }
  ];
  if (stackTiers >= 3) {
    carpetSpecs.push({
      id: 'carpet_r2_top', y: L.yRow2, z: 0, len: L.rollLen * 0.94, mat: matCarpetC, trimMat: matCarpetB, xShift: 0.0, yaw: -0.014
    });
  }

  for (const spec of carpetSpecs) {
    const rollGeo = buildCarpetGeo(spec.len, L.rRoll);
    const rollMesh = markNamedPart(makeMesh(spec.id, rollGeo, spec.mat));
    rollMesh.position.set(spec.xShift, spec.y, spec.z);
    rollMesh.rotation.set(0, spec.yaw, -Math.PI * 0.5);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    // Woven accent band near center
    const cBand = makeMesh(`${spec.id}_band`, trimBandGeo, spec.trimMat);
    cBand.position.set(spec.xShift, spec.y, spec.z);
    cBand.rotation.set(0, spec.yaw, -Math.PI * 0.5);
    animGroup.add(cBand);

    // Twin leather cinch straps + brass clasps
    for (const [si, sSign] of [-1, 1].entries()) {
      const localX = sSign * spec.len * 0.28;
      const sx = spec.xShift + Math.cos(spec.yaw) * localX;
      const sz = spec.z - Math.sin(spec.yaw) * localX;
      const strap = makeMesh(`${spec.id}_strap_${si + 1}`, strapGeo, matLeather);
      strap.position.set(sx, spec.y, sz);
      strap.rotation.set(0, spec.yaw, -Math.PI * 0.5);
      animGroup.add(strap);

      const buckle = makeMesh(`${spec.id}_buckle_${si + 1}`, buckleGeo, matBrass);
      buckle.position.set(sx, spec.y + L.rRoll * 0.72, sz + L.rRoll * 0.72);
      buckle.rotation.set(Math.PI * 0.25, spec.yaw, 0);
      animGroup.add(buckle);
    }

    // Circular spiral end decals on both ends (local +Y and -Y of lathe)
    const endDia = L.rRoll * 1.54;
    mountSurfaceDecal(`${spec.id}_coil_l`, rollMesh, matSpiralEnd, [endDia, endDia], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal(`${spec.id}_coil_r`, rollMesh, matSpiralEnd, [endDia, endDia], {
      face: '-y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }
  strapGeo.dispose();
  trimBandGeo.dispose();
  buckleGeo.dispose();

  // 4. Hero Draped Unrolled Carpet Flap & Fringe on Top Crest
  const topY = stackTiers >= 3 ? L.yRow2 : L.yRow1;
  const topZ = stackTiers >= 3 ? 0 : L.zStep * 0.5;
  const flapW = L.rollLen * 0.54;
  const flapH = 0.26 * S;
  const flapGeo = makeSubdividedSheet(flapW, flapH, 0.014 * S, {
    segX: 8, segY: 8, topWidthRatio: 0.98, bottomWidthRatio: 1.04,
    curveZ: 0.065 * S, slopeZ: flapH * 0.54, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
  });
  const flapMesh = markNamedPart(makeMesh('carpet_draped_flap', flapGeo, matCarpetA));
  flapMesh.position.set(-0.04 * S, topY + L.rRoll * 0.84, topZ + L.rRoll * 0.46);
  animGroup.add(flapMesh);
  flapGeo.dispose();

  const fringeGeo = makeRoundedBox(0.018 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const fringeCount = 7;
  for (let fi = 0; fi < fringeCount; fi++) {
    const fx = -0.04 * S - flapW * 0.46 + (fi / (fringeCount - 1)) * (flapW * 0.92);
    const fr = makeMesh(`carpet_fringe_${fi + 1}`, fringeGeo, matCream);
    fr.position.set(fx, topY + L.rRoll * 0.84 - flapH - 0.014 * S, topZ + L.rRoll * 0.46 + flapH * 0.54 + 0.004 * S);
    fr.rotation.x = 0.42;
    animGroup.add(fr);
  }
  fringeGeo.dispose();

  // Rear detail: coiled hemp cord spool resting on back pallet runner for back_34 polish
  const cordGeo = makeLatheProfile([
    [0, 0], [0.065 * S, 0], [0.072 * S, 0.018 * S], [0.068 * S, 0.044 * S], [0.056 * S, 0.054 * S], [0, 0.054 * S]
  ], 14);
  const rearCord = makeMesh('bazaar_rear_cord_coil', cordGeo, matWicker);
  rearCord.position.set(L.palletW * 0.24, L.palletTopY - 0.004 * S, -(L.palletD * 0.5 - 0.068 * S));
  animGroup.add(rearCord);
  cordGeo.dispose();

  // 5. Optional Asymmetric Side Display Basket + Leaning Rolls + Brass Bazaar Lantern
  if (hasSideDisplayAndLantern) {
    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.78, 0],
      [L.rBasket * 0.88, L.basketH * 0.25],
      [L.rBasket * 0.98, L.basketH * 0.72],
      [L.rBasket * 1.05, L.basketH * 0.92],
      [L.rBasket * 1.02, L.basketH],
      [L.rBasket * 0.86, L.basketH],
      [L.rBasket * 0.82, L.basketH * 0.22],
      [0, L.basketH * 0.22]
    ], 18);
    const basketMesh = markNamedPart(makeMesh('bazaar_wicker_basket', basketGeo, matWicker));
    basketMesh.position.set(L.basketX, 0, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const uprightLen = 0.76 * S;
    const rUpright = L.rRoll * 0.78;
    const uprightGeo = buildCarpetGeo(uprightLen, rUpright);
    const uprightSpecs = [
      { id: 'upright_carpet_1', dx: -0.055 * S, dz: 0.035 * S, rx: 0.11, rz: 0.13, mat: matCarpetB },
      { id: 'upright_carpet_2', dx: 0.058 * S, dz: -0.032 * S, rx: -0.09, rz: -0.14, mat: matCarpetA }
    ];
    for (const u of uprightSpecs) {
      const uMesh = markNamedPart(makeMesh(u.id, uprightGeo, u.mat));
      uMesh.position.set(L.basketX + u.dx, L.basketH * 0.20 + uprightLen * 0.48, L.basketZ + u.dz);
      uMesh.rotation.set(u.rx, 0.35, u.rz);
      animGroup.add(uMesh);
      mountSurfaceDecal(`${u.id}_coil_top`, uMesh, matSpiralEnd, [rUpright * 1.52, rUpright * 1.52], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
      });
    }
    uprightGeo.dispose();

    // Ornate Brass Arabian Bazaar Lantern (front-left asymmetric focal accent + night glow)
    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.08, 0],
      [L.rLantern * 1.12, 0.022 * S],
      [L.rLantern * 0.88, 0.052 * S],
      [L.rLantern * 0.96, 0.072 * S],
      [0, 0.072 * S]
    ], 12);
    const lanternBase = markNamedPart(makeMesh('bazaar_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(L.lanternX, 0, L.lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const coreH = 0.145 * S;
    const coreBotY = 0.068 * S;
    const lanternCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.66, 0],
      [L.rLantern * 0.72, coreH * 0.5],
      [L.rLantern * 0.64, coreH],
      [0, coreH]
    ], 12);
    const lanternCore = markNamedPart(makeMesh('bazaar_lantern_core', lanternCoreGeo, matLanternGlow, false));
    lanternCore.position.set(L.lanternX, coreBotY, L.lanternZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const domeY = coreBotY + coreH - 0.006 * S;
    const lanternDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.04, 0],
      [L.rLantern * 0.96, 0.028 * S],
      [L.rLantern * 0.72, 0.072 * S],
      [L.rLantern * 0.34, 0.112 * S],
      [L.rLantern * 0.14, 0.148 * S],
      [0, 0.164 * S]
    ], 12);
    const lanternDome = markNamedPart(makeMesh('bazaar_lantern_dome', lanternDomeGeo, matBrass));
    lanternDome.position.set(L.lanternX, domeY, L.lanternZ);
    animGroup.add(lanternDome);
    lanternDomeGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
      const sx = L.lanternX + Math.cos(ang) * L.rLantern * 0.86;
      const sz = L.lanternZ + Math.sin(ang) * L.rLantern * 0.86;
      makeStrutBetween(
        `lantern_strut_${si + 1}`,
        [sx, coreBotY - 0.006 * S, sz],
        [sx, domeY + 0.012 * S, sz],
        0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
      );
    }

    const lanternRing = makeMesh('bazaar_lantern_ring', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 12), matBrass);
    lanternRing.position.set(L.lanternX, domeY + 0.175 * S, L.lanternZ);
    animGroup.add(lanternRing);

    addAutoCollider(basketMesh, {
      name: 'col_carpet_basket',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 6. Standard Sockets & Primary Collider
  addSocket('top_stack', animGroup, [0, topY + L.rRoll + 0.01 * S, topZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.palletD * 0.5 + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_carpet_stack_main',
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