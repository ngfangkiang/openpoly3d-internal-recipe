// Asset: woven_fishing_net | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy coastal A-frame drying rack draped with a 3D diamond-lattice hemp fishing net,
// carved cork floats, cast-iron sinkers, netted glass buoy lantern, and wicker catch gear.

export const meta = {
  id: 'woven_fishing_net',
  name: 'Woven Fishing Net',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'coastal_decor', 'fishing_station', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'net', 'harbor', 'dock', 'coastal', 'nautical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the drying crossbeam for perching seagulls or small coastal props',
    slot_1: 'Front dock space beside the net hem for fish buckets or tackle crates',
    slot_2: 'Right crossbeam overhang peg for hanging extra buoys, lanterns, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastal_hemp',
      options: ['coastal_hemp', 'weathered_driftwood', 'deep_sea_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 0.95,
      max: 1.70,
      step: 0.05
    },
    hasGlassBuoy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCatchGear: {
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
      label: 'Coastal Hemp Drying Net',
      values: {
        colorway: 'coastal_hemp',
        accentColor: '',
        rackWidth: 1.30,
        hasGlassBuoy: true,
        hasCatchGear: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Dock Net',
      values: {
        colorway: 'weathered_driftwood',
        accentColor: '',
        rackWidth: 0.95,
        hasGlassBuoy: false,
        hasCatchGear: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Harbor Seine Rack',
      values: {
        colorway: 'deep_sea_indigo',
        accentColor: '',
        rackWidth: 1.70,
        hasGlassBuoy: true,
        hasCatchGear: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Buoy Net',
      values: {
        colorway: 'deep_sea_indigo',
        accentColor: '#00E5FF',
        rackWidth: 1.35,
        hasGlassBuoy: true,
        hasCatchGear: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Driftwood Mending Station',
      values: {
        colorway: 'weathered_driftwood',
        accentColor: '#FF9E2C',
        rackWidth: 1.15,
        hasGlassBuoy: false,
        hasCatchGear: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'wicker_fish_creel',
    'harbor_dock_lantern',
    'weathered_wooden_pier_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastal_hemp', 'weathered_driftwood', 'deep_sea_indigo'], 'coastal_hemp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.95, 1.70, 1.30);
  const hasGlassBuoy = options.hasGlassBuoy !== undefined ? Boolean(options.hasGlassBuoy) : true;
  const hasCatchGear = options.hasCatchGear !== undefined ? Boolean(options.hasCatchGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasGlassBuoy, hasCatchGear, nightMode, scale: scaleVal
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
    coastal_hemp: {
      wood: '#9A6B41',
      woodDark: '#6B4526',
      rope: '#C9B189',
      cork: '#B87B4B',
      wicker: '#B88952',
      iron: '#3C434E',
      brass: '#D4A24C',
      glass: '#7AD4C4',
      glow: '#FF9E2C'
    },
    weathered_driftwood: {
      wood: '#887D70',
      woodDark: '#5E554B',
      rope: '#BFB59F',
      cork: '#AA7852',
      wicker: '#9F8663',
      iron: '#394048',
      brass: '#C69952',
      glass: '#89C8D9',
      glow: '#FFB54A'
    },
    deep_sea_indigo: {
      wood: '#7A5438',
      woodDark: '#4D3423',
      rope: '#4E6B84',
      cork: '#C97C47',
      wicker: '#9F7448',
      iron: '#323A46',
      brass: '#D9AA4E',
      glass: '#62C7E8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coastal_hemp;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackHalfW = rackW * 0.5;
  const beamY = 1.24 * S;
  const rBeam = 0.044 * S;
  const rLeg = 0.036 * S;
  const skidW = 0.088 * S;
  const skidH = 0.064 * S;
  const skidD = 0.72 * S;
  const beamOverhang = 0.17 * S;
  const netHalfW = rackHalfW - 0.075 * S;
  const netBottomY = 0.16 * S;
  const rRope = 0.0115 * S;
  const rBorder = 0.0175 * S;
  const rCork = 0.029 * S;
  const rSinker = 0.017 * S;
  const rBuoy = 0.115 * S;
  const buoyHangX = rackHalfW + beamOverhang * 0.58;
  const buoyCenterY = beamY - 0.36 * S;
  const rBasket = 0.175 * S;
  const basketH = 0.25 * S;
  const basketX = -rackHalfW - rBasket - 0.07 * S;
  const basketZ = 0.16 * S;
  const rCoil = 0.115 * S;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, rackW, rackHalfW, beamY, rBeam, rLeg, skidW, skidH, skidD,
    beamOverhang, netHalfW, netBottomY, rRope, rBorder, rCork, rSinker,
    rBuoy, buoyHangX, buoyCenterY, rBasket, basketH, basketX, basketZ, rCoil, smoothVal
  });

  const matWood = makeMat('mat_net_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_net_rack_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_net_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_net_cork_float', 'primary_surface', {
    color: pal.cork, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matWicker = makeMat('mat_net_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_net_iron_sinker', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_net_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_net_buoy_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlowCore = makeMat('mat_net_buoy_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastal_hemp;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_rack_wood) matByName.mat_net_rack_wood.color.set(p.wood);
    if (matByName.mat_net_rack_dark) matByName.mat_net_rack_dark.color.set(p.woodDark);
    if (matByName.mat_net_hemp_rope) matByName.mat_net_hemp_rope.color.set(p.rope);
    if (matByName.mat_net_cork_float) matByName.mat_net_cork_float.color.set(p.cork);
    if (matByName.mat_net_wicker) matByName.mat_net_wicker.color.set(p.wicker);
    if (matByName.mat_net_iron_sinker) matByName.mat_net_iron_sinker.color.set(p.iron);
    if (matByName.mat_net_brass_hw) matByName.mat_net_brass_hw.color.set(p.brass);
    if (matByName.mat_net_buoy_glass) matByName.mat_net_buoy_glass.color.set(p.glass);
    if (matByName.mat_net_buoy_core) {
      matByName.mat_net_buoy_core.color.set(gHex);
      setDayEmissive(matByName.mat_net_buoy_core, gHex, 0.16);
      setNightEmissive(matByName.mat_net_buoy_core, gHex, 1.45);
    }
  });

  // ---- 1. Rustic Timber A-Frame Drying Rack ----
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.015 * S, 2, L.smoothVal, 0.96));
  const braceY = L.beamY * 0.42;
  const footSpanZ = L.skidD * 0.41;
  const braceZ = footSpanZ * (1 - (braceY - L.skidH * 0.5) / (L.beamY - L.skidH * 0.5));
  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.rackHalfW;

    const skid = markNamedPart(makeMesh(`rack_skid_${sideTag}`, skidGeo, matWoodDark));
    skid.position.set(xPos, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const legFront = makeStrutBetween(
      `rack_leg_f_${sideTag}`,
      [xPos, L.skidH * 0.65, footSpanZ],
      [xPos, L.beamY + 0.075 * S, -0.022 * S],
      [L.rLeg * 1.12, L.rLeg * 0.92],
      matWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    legFront.rotation.z += (rand() - 0.5) * 0.015;

    const legBack = makeStrutBetween(
      `rack_leg_b_${sideTag}`,
      [xPos, L.skidH * 0.65, -footSpanZ],
      [xPos, L.beamY + 0.075 * S, 0.022 * S],
      [L.rLeg * 1.12, L.rLeg * 0.92],
      matWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    legBack.rotation.z += (rand() - 0.5) * 0.015;

    makeStrutBetween(
      `rack_side_brace_${sideTag}`,
      [xPos, braceY, -braceZ],
      [xPos, braceY, braceZ],
      L.rLeg * 0.72,
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    const lashGeo = new THREE.TorusGeometry(L.rBeam * 1.18, 0.015 * S, 7, 14);
    const lash = makeMesh(`rack_lashing_${sideTag}`, lashGeo, matRope);
    lash.position.set(xPos, L.beamY - 0.004 * S, 0);
    lash.rotation.set(0.38, sx * 0.32, 0.18);
    animGroup.add(lash);
    lashGeo.dispose();

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`rack_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(xPos + sx * (L.skidW * 0.48), L.skidH * 0.58, sz * (footSpanZ * 0.92));
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose();
  boltGeo.dispose();

  // Rear lower stabilizer bar connecting left & right A-frames
  makeStrutBetween(
    'rack_rear_stretcher',
    [-L.rackHalfW, L.skidH * 0.68 + 0.12 * S, -footSpanZ * 0.84],
    [L.rackHalfW, L.skidH * 0.68 + 0.12 * S, -footSpanZ * 0.84],
    L.rLeg * 0.76,
    matWoodDark,
    { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
  );

  // Top horizontal crossbeam (watertight lathe log rotated along X)
  const beamHalfL = L.rackHalfW + L.beamOverhang;
  const beamGeo = makeLatheProfile([
    [0, -beamHalfL],
    [L.rBeam * 0.86, -beamHalfL],
    [L.rBeam * 1.02, -beamHalfL + 0.035 * S],
    [L.rBeam * 0.98, 0],
    [L.rBeam * 1.02, beamHalfL - 0.035 * S],
    [L.rBeam * 0.86, beamHalfL],
    [0, beamHalfL]
  ], 12);
  const topBeam = markNamedPart(makeMesh('rack_top_beam', beamGeo, matWood));
  topBeam.rotation.z = -Math.PI * 0.5;
  topBeam.position.set(0, L.beamY, 0);
  animGroup.add(topBeam);
  beamGeo.dispose();

  // ---- 2. Sculpted 3D Diamond-Lattice Woven Fishing Net ----
  function evalNetPoint(u, v, normalOff = 0) {
    const x = u * L.netHalfW;
    const absV = Math.abs(v);
    const sgnV = v >= 0 ? 1 : -1;
    const crestSpan = 0.14;
    let y;
    let z;
    let ny;
    let nz;

    if (absV <= crestSpan) {
      const ang = (v / crestSpan) * (Math.PI * 0.46);
      const rad = L.rBeam + L.rRope * 0.9 + normalOff;
      y = L.beamY + Math.cos(ang) * rad;
      z = Math.sin(ang) * rad;
      ny = Math.cos(ang);
      nz = Math.sin(ang);
    } else {
      const t = (absV - crestSpan) / (1 - crestSpan);
      const startY = L.beamY + Math.cos(Math.PI * 0.46) * (L.rBeam + L.rRope * 0.9);
      const startZ = Math.sin(Math.PI * 0.46) * (L.rBeam + L.rRope * 0.9);
      const swagDip = 0.055 * S * Math.sin(t * Math.PI) * (1 - u * u * 0.72);
      const drapeFlare = 0.065 * S * Math.sin(t * Math.PI * 0.82) + 0.135 * S * t * t;
      const sidePinch = 1 - 0.08 * Math.sin(t * Math.PI);
      y = startY + (L.netBottomY - startY) * t - swagDip;
      z = sgnV * (startZ + drapeFlare + normalOff);
      ny = 0.15;
      nz = sgnV;
      return [x * sidePinch, y + ny * normalOff * 0.25, z];
    }
    return [x, y, z];
  }

  function buildClippedDiagonal(cConst, dirSign, layerOff) {
    // Line u = cConst + dirSign * 0.62 * v, clipped to u in [-1, 1], v in [-1, 1]
    const slope = dirSign * 0.62;
    const rawSamples = [];
    const steps = 18;
    for (let i = 0; i <= steps; i++) {
      const v = -1 + (2 * i) / steps;
      const u = cConst + slope * v;
      if (u >= -1.001 && u <= 1.001) {
        rawSamples.push([Math.max(-1, Math.min(1, u)), v]);
      }
    }
    if (rawSamples.length < 3) return null;
    return rawSamples.map(([u, v]) => evalNetPoint(u, v, layerOff));
  }

  const strandCols = Math.max(6, Math.round(L.rackW / (0.185 * S)));
  const cStep = 2.0 / strandCols;
  let strandIdx = 0;

  for (let c = -1.55; c <= 1.56; c += cStep) {
    const ptsA = buildClippedDiagonal(c, 1, 0);
    if (ptsA && ptsA.length >= 3) {
      strandIdx += 1;
      const geoA = makeTaperedTube(ptsA, L.rRope, Math.min(18, ptsA.length + 2), 5, { capEnds: true });
      animGroup.add(makeMesh(`net_strand_a_${strandIdx}`, geoA, matRope));
      geoA.dispose();
    }

    const ptsB = buildClippedDiagonal(c, -1, 0.0065 * S);
    if (ptsB && ptsB.length >= 3) {
      strandIdx += 1;
      const geoB = makeTaperedTube(ptsB, L.rRope, Math.min(18, ptsB.length + 2), 5, { capEnds: true });
      animGroup.add(makeMesh(`net_strand_b_${strandIdx}`, geoB, matRope));
      geoB.dispose();
    }
  }

  // Thick braided perimeter border ropes (front hem, back hem, left & right selvedges)
  const frontHemPts = [];
  const backHemPts = [];
  for (let i = 0; i <= 14; i++) {
    const u = -1 + (2 * i) / 14;
    frontHemPts.push(evalNetPoint(u, 1.0, 0.004 * S));
    backHemPts.push(evalNetPoint(u, -1.0, 0.004 * S));
  }
  const frontHemGeo = makeTaperedTube(frontHemPts, L.rBorder, 16, 6, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('net_front_hem_rope', frontHemGeo, matRope)));
  frontHemGeo.dispose();

  const backHemGeo = makeTaperedTube(backHemPts, L.rBorder, 16, 6, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('net_back_hem_rope', backHemGeo, matRope)));
  backHemGeo.dispose();

  for (const sx of [-1, 1]) {
    const edgePts = [];
    for (let i = 0; i <= 16; i++) {
      const v = -1 + (2 * i) / 16;
      edgePts.push(evalNetPoint(sx, v, 0.004 * S));
    }
    const edgeGeo = makeTaperedTube(edgePts, L.rBorder * 0.92, 18, 6, { capEnds: true });
    animGroup.add(makeMesh(`net_side_rope_${sx > 0 ? 'l' : 'r'}`, edgeGeo, matRope));
    edgeGeo.dispose();
  }

  // ---- 3. Carved Cork Floats & Cast-Iron Sinkers ----
  const corkGeo = makeLatheProfile([
    [0, -0.044 * S],
    [L.rCork * 0.72, -0.044 * S],
    [L.rCork, -0.022 * S],
    [L.rCork, 0.022 * S],
    [L.rCork * 0.72, 0.044 * S],
    [0, 0.044 * S]
  ], 10);
  const sinkerGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rSinker * 0.85, -0.016 * S],
    [L.rSinker, 0],
    [L.rSinker * 0.65, 0.022 * S],
    [0, 0.032 * S]
  ], 8);

  const floatCount = Math.max(4, Math.min(7, Math.round(L.rackW / (0.26 * S))));
  for (let fi = 0; fi < floatCount; fi++) {
    const u = -0.82 + (1.64 * fi) / Math.max(1, floatCount - 1);
    const pTop = evalNetPoint(u, 0.24, 0.010 * S);
    const corkF = makeMesh(`net_cork_f_${fi + 1}`, corkGeo, matCork);
    corkF.position.set(pTop[0], pTop[1], pTop[2]);
    corkF.rotation.set(0.18, 0, Math.PI * 0.5 + (rand() - 0.5) * 0.14);
    animGroup.add(corkF);

    const pBack = evalNetPoint(u, -0.24, 0.010 * S);
    const corkB = makeMesh(`net_cork_b_${fi + 1}`, corkGeo, matCork);
    corkB.position.set(pBack[0], pBack[1], pBack[2]);
    corkB.rotation.set(-0.18, 0, Math.PI * 0.5 + (rand() - 0.5) * 0.14);
    animGroup.add(corkB);

    const pHemF = evalNetPoint(u, 1.0, 0.008 * S);
    const sinkF = makeMesh(`net_sinker_f_${fi + 1}`, sinkerGeo, matIron);
    sinkF.position.set(pHemF[0], pHemF[1] - 0.018 * S, pHemF[2]);
    animGroup.add(sinkF);
  }
  corkGeo.dispose();
  sinkerGeo.dispose();

  // Soft pooled excess net heap resting on floor beneath front-right hem
  const heapGeo = makeSmoothBlob(0.20 * S, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.55, scaleY: 0.42, scaleZ: 0.82, seed: 19
  });
  const netHeap = markNamedPart(makeMesh('net_pooled_heap', heapGeo, matRope));
  netHeap.position.set(L.netHalfW * 0.34, 0.072 * S, 0.21 * S);
  animGroup.add(netHeap);
  heapGeo.dispose();

  // ---- 4. Toggleable Hanging Netted Glass Buoy Lantern ----
  if (hasGlassBuoy) {
    // Hanging cord bridging top crossbeam solidly into buoy cradle
    makeStrutBetween(
      'buoy_hang_cord',
      [L.buoyHangX, L.beamY + L.rBeam * 0.4, 0],
      [L.buoyHangX, L.buoyCenterY + L.rBuoy * 0.92, 0],
      0.012 * S,
      matRope,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    const hangLoopGeo = new THREE.TorusGeometry(L.rBeam * 1.12, 0.012 * S, 6, 12);
    const hangLoop = makeMesh('buoy_beam_loop', hangLoopGeo, matRope);
    hangLoop.position.set(L.buoyHangX, L.beamY, 0);
    hangLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(hangLoop);
    hangLoopGeo.dispose();

    const brassRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
    const brassRing = makeMesh('buoy_brass_ring', brassRingGeo, matBrass);
    brassRing.position.set(L.buoyHangX, L.buoyCenterY + L.rBuoy + 0.018 * S, 0);
    animGroup.add(brassRing);
    brassRingGeo.dispose();

    const buoyGlassGeo = new THREE.SphereGeometry(L.rBuoy, 16, 12);
    const buoyGlass = markNamedPart(makeMesh('buoy_glass_orb', buoyGlassGeo, matGlass, false));
    buoyGlass.position.set(L.buoyHangX, L.buoyCenterY, 0);
    buoyGlass.renderOrder = 3;
    animGroup.add(buoyGlass);
    buoyGlassGeo.dispose();

    const buoyCoreGeo = new THREE.SphereGeometry(L.rBuoy * 0.44, 12, 10);
    const buoyCore = markNamedPart(makeMesh('buoy_glow_core', buoyCoreGeo, matGlowCore, false));
    buoyCore.position.set(L.buoyHangX, L.buoyCenterY, 0);
    animGroup.add(buoyCore);
    buoyCoreGeo.dispose();

    // Rope harness meridians + equator wrapping the glass buoy
    const eqGeo = new THREE.TorusGeometry(L.rBuoy + 0.008 * S, 0.0085 * S, 6, 16);
    const eqBand = makeMesh('buoy_rope_equator', eqGeo, matRope);
    eqBand.position.set(L.buoyHangX, L.buoyCenterY, 0);
    eqBand.rotation.x = Math.PI * 0.5;
    animGroup.add(eqBand);

    for (let mi = 0; mi < 3; mi++) {
      const mer = makeMesh(`buoy_rope_meridian_${mi + 1}`, eqGeo, matRope);
      mer.position.set(L.buoyHangX, L.buoyCenterY, 0);
      mer.rotation.y = (mi * Math.PI) / 3;
      animGroup.add(mer);
    }
    eqGeo.dispose();
  }

  // ---- 5. Toggleable Wicker Catch Basket, Mending Shuttle, Rope Coil & Pier Sign ----
  if (hasCatchGear) {
    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.74, 0],
      [L.rBasket * 0.96, L.basketH * 0.55],
      [L.rBasket, L.basketH * 0.92],
      [L.rBasket * 1.06, L.basketH],
      [L.rBasket * 0.86, L.basketH],
      [L.rBasket * 0.80, L.basketH * 0.22],
      [0, L.basketH * 0.18]
    ], 14);
    const basketMesh = markNamedPart(makeMesh('catch_wicker_basket', basketGeo, matWicker));
    basketMesh.position.set(L.basketX, 0, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rBasket * 0.98, 0.012 * S, 6, 16);
    const hoop = makeMesh('catch_basket_hoop', hoopGeo, matWoodDark);
    hoop.position.set(L.basketX, L.basketH * 0.62, L.basketZ);
    hoop.rotation.x = Math.PI * 0.5;
    animGroup.add(hoop);
    hoopGeo.dispose();

    // Wooden net-mending shuttle resting diagonally across basket rim
    const shuttleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.14 * S, 0],
      [-0.07 * S, 0.036 * S],
      [0.07 * S, 0.036 * S],
      [0.14 * S, 0],
      [0.07 * S, -0.036 * S],
      [-0.07 * S, -0.036 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const shuttle = markNamedPart(makeMesh('net_mending_shuttle', shuttleGeo, matWood));
    shuttle.position.set(L.basketX + 0.01 * S, L.basketH + 0.008 * S, L.basketZ);
    shuttle.rotation.set(0.14, 0.52, -0.10);
    animGroup.add(shuttle);
    shuttleGeo.dispose();

    // Stacked coiled spare rope beside front-left rack skid
    const coilX = -L.rackHalfW * 0.52;
    const coilZ = L.skidD * 0.44;
    const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.022 * S, 7, 16);
    for (let ci = 0; ci < 3; ci++) {
      const coil = makeMesh(`spare_rope_coil_${ci + 1}`, coilGeo, matRope);
      coil.position.set(coilX + (ci === 2 ? 0.008 * S : 0), 0.022 * S + ci * 0.036 * S, coilZ);
      coil.rotation.x = Math.PI * 0.5;
      animGroup.add(coil);
    }
    coilGeo.dispose();

    // Small weathered wooden pier tag mounted on left front A-frame post
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.024 * S, 0.007 * S, 1, 2.8));
    const signBoard = markNamedPart(makeMesh('harbor_pier_sign', signGeo, matWoodDark));
    signBoard.position.set(-L.rackHalfW, braceY + 0.16 * S, braceZ + 0.022 * S);
    animGroup.add(signBoard);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_pier_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4B321C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIER 4', w * 0.5, h * 0.38, w - 32);
      ctx2d.fillStyle = '#E2C285';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('DRYING NETS', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal('harbor_pier_sign_decal', signBoard, matSignDecal, [0.21 * S, 0.10 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- 6. Sockets & Analytical Physics Collider ----
  addSocket('top_stack', animGroup, [0, L.beamY + L.rBeam + L.rRope * 2.2, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.02 * S, L.skidD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.buoyHangX, L.beamY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_woven_fishing_net',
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