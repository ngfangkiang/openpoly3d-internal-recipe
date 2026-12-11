// Asset: boston_shaker_tin | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Two-piece weighted 28oz/18oz Boston cocktail shaker tin showcase with optional bar plinth and companion barware.
// Blueprint: Hollow double-walled lathe tins, knurled grip band, hinged/lifted cheater tin, 512px decals, and barware kit.

export const meta = {
  id: 'boston_shaker_tin',
  name: 'Boston Shaker Tin',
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
  affordances: ['web3d_showcase', 'openable_container', 'barware_prop', 'customizable_colorway'],
  sceneTags: ['barware', 'cocktail', 'shaker', 'boston_shaker', 'kitchenware', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top cap of Boston shaker tin for floating UI callout or price tag',
    interior_socket: 'Inside large 28oz tin cavity for ice, garnish, or liquid VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_speakeasy', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBarTools: {
      type: 'boolean',
      group: 'structure',
      default: true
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
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Bar Set',
      values: { colorway: 'brushed_steel', accentColor: '', scale: 1.0, hasPedestal: true, hasBarTools: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Standalone Compact Tin',
      values: { colorway: 'matte_obsidian', accentColor: '', scale: 0.80, hasPedestal: false, hasBarTools: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Copper Speakeasy',
      values: { colorway: 'copper_speakeasy', accentColor: '', scale: 1.20, hasPedestal: true, hasBarTools: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Speakeasy Night Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', scale: 1.05, hasPedestal: true, hasBarTools: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimal Plinth Showcase',
      values: { colorway: 'copper_speakeasy', accentColor: '#FF9E2C', scale: 1.0, hasPedestal: true, hasBarTools: false, openAmount: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'japanese_double_jigger',
    'hawthorne_cocktail_strainer',
    'crystal_mixing_glass',
    'bar_citrus_muddlers_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_speakeasy', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasBarTools = options.hasBarTools !== undefined ? Boolean(options.hasBarTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasPedestal, hasBarTools, openAmount, nightMode
  });

  const PALETTES = {
    brushed_steel:    { tin: '#C4CDD6', trim: '#D4A24C', grip: '#343B44', wood: '#6E4726', mat: '#252A32', glow: '#00E5FF', tinRough: 0.24 },
    copper_speakeasy: { tin: '#C87651', trim: '#E3B868', grip: '#3B2C26', wood: '#59341E', mat: '#282220', glow: '#FF9E2C', tinRough: 0.26 },
    matte_obsidian:   { tin: '#2E343D', trim: '#D4A24C', grip: '#1D2128', wood: '#483426', mat: '#1A1E24', glow: '#FF9E2C', tinRough: 0.40 }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.026 * S;
  const plinthW = 0.86 * S;
  const plinthH = 0.105 * S;
  const plinthD = 0.56 * S;
  const matH = 0.014 * S;
  const baseY = hasPedestal ? (footH + plinthH + matH - 0.004 * S) : 0;

  const tinX = hasBarTools ? -0.105 * S : 0;
  const tinH = 0.52 * S;
  const rBot = 0.140 * S;
  const rTop = 0.205 * S;
  const wallT = 0.012 * S;
  const cheaterH = 0.36 * S;
  const rCheaterRim = 0.184 * S;
  const rCheaterCap = 0.128 * S;
  const cheaterNest = 0.056 * S;
  const tinSlope = Math.atan2(rTop - rBot, tinH);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, matH, baseY,
    tinX, tinH, rBot, rTop, wallT, cheaterH, rCheaterRim, rCheaterCap, cheaterNest, tinSlope
  });

  const matTin = makeMat('mat_tin_body', 'primary_surface', {
    color: pal.tin, roughness: pal.tinRough, metalness: 0.56, hdrMetalness: 0.92,
    hdrClearcoat: 0.28, microKind: 'metal'
  });
  const matTrim = makeMat('mat_tin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGrip = makeMat('mat_tin_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.78, metalness: 0.08, microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
  });
  const matRubber = makeMat('mat_bar_rubber', 'secondary_trim', {
    color: pal.mat, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matIce = makeMat('mat_ice_cube', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.82, side: THREE.FrontSide, depthWrite: false
  });
  const matCocktail = makeMat('mat_cocktail_amber', 'cloth_accent', {
    color: '#D97B29', roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.85
  });
  const matCitrus = makeMat('mat_citrus_peel', 'organic_skin', {
    color: '#FF9E2C', roughness: 0.46, metalness: 0.02
  });
  const matGlow = makeMat('mat_coaster_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tin_body) {
      matByName.mat_tin_body.color.set(p.tin);
      setBasePbr(matByName.mat_tin_body, { roughness: p.tinRough });
    }
    if (matByName.mat_tin_trim) matByName.mat_tin_trim.color.set(p.trim);
    if (matByName.mat_tin_grip) matByName.mat_tin_grip.color.set(p.grip);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_bar_rubber) matByName.mat_bar_rubber.color.set(p.mat);
    if (matByName.mat_coaster_glow) {
      matByName.mat_coaster_glow.color.set(g);
      setDayEmissive(matByName.mat_coaster_glow, g, 0.22);
      setNightEmissive(matByName.mat_coaster_glow, g, 1.45);
    }
  });

  const radialSeg = lodSeg(32, 18);

  if (hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('showcase_bar_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.042 * S, L.footH * 0.45],
      [0.038 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], lodSeg(16, 10));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const barMatGeo = makeRecessedPanel(L.plinthW * 0.90, L.matH, L.plinthD * 0.86, 0.022 * S, 0.004 * S, 0.004 * S, { upAxis: '+y' });
    const barMatMesh = markNamedPart(makeMesh('showcase_bar_mat', barMatGeo, matRubber));
    barMatMesh.position.set(0, L.footH + L.plinthH + L.matH * 0.5 - 0.002 * S, 0);
    animGroup.add(barMatMesh);
    barMatGeo.dispose();

    const coasterGlowGeo = new THREE.TorusGeometry(L.rBot + 0.020 * S, 0.0065 * S, 8, radialSeg);
    const coasterGlow = markNamedPart(makeMesh('plinth_coaster_led', coasterGlowGeo, matGlow, false));
    coasterGlow.rotation.x = Math.PI * 0.5;
    coasterGlow.position.set(L.tinX, L.baseY + 0.006 * S, 0);
    animGroup.add(coasterGlow);
    coasterGlowGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueBezelGeo, matTrim));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_shaker_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14181F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F5EFE6';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOSTON SHAKER', w * 0.5, h * 0.38, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = '600 24px sans-serif';
      ctx2d.fillText('28 OZ / 18 OZ WEIGHTED 304', w * 0.5, h * 0.72, w - 56);
    }, {
      width: 512, height: 144, roughness: 0.28, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaqueDecal, [0.28 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.5));
    const rearPlate = makeMesh('plinth_rear_hallmark', rearPlateGeo, matTrim);
    mountOnBounds(rearPlate, plinthMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();
  }

  const largeTinPairs = [
    [0, 0],
    [L.rBot * 0.90, 0],
    [L.rBot * 0.96, 0.012 * S],
    [L.rBot, 0.032 * S],
    [L.rBot + (L.rTop - L.rBot) * 0.5, L.tinH * 0.5],
    [L.rTop - 0.002 * S, L.tinH - 0.014 * S],
    [L.rTop + 0.004 * S, L.tinH - 0.005 * S],
    [L.rTop, L.tinH],
    [L.rTop - L.wallT, L.tinH],
    [L.rTop - L.wallT - 0.002 * S, L.tinH - 0.012 * S],
    [L.rBot - L.wallT, 0.042 * S],
    [0, 0.042 * S]
  ];
  const largeTinGeo = makeLatheProfile(largeTinPairs, radialSeg);
  const largeTinMesh = markNamedPart(makeMesh('shaker_large_tin', largeTinGeo, matTin));
  largeTinMesh.position.set(L.tinX, L.baseY, 0);
  animGroup.add(largeTinMesh);
  largeTinGeo.dispose();

  const weightBaseGeo = makeLatheProfile([
    [0, 0], [L.rBot * 0.92, 0], [L.rBot + 0.004 * S, 0.010 * S],
    [L.rBot + 0.005 * S, 0.038 * S], [L.rBot * 0.96, 0.044 * S], [0, 0.044 * S]
  ], radialSeg);
  const weightBaseMesh = markNamedPart(makeMesh('shaker_weighted_base', weightBaseGeo, matTrim));
  weightBaseMesh.position.set(L.tinX, L.baseY, 0);
  animGroup.add(weightBaseMesh);
  weightBaseGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBot * 0.95, 0.007 * S, 8, radialSeg);
  const baseRing = makeMesh('shaker_base_rubber_ring', baseRingGeo, matRubber);
  baseRing.rotation.x = Math.PI * 0.5;
  baseRing.position.set(L.tinX, L.baseY + 0.006 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const evalTinOuterR = (t) => L.rBot + (L.rTop - L.rBot) * t;
  const gripY0 = L.tinH * 0.30;
  const gripY1 = L.tinH * 0.54;
  const rGrip0 = evalTinOuterR(0.30) + 0.006 * S;
  const rGrip1 = evalTinOuterR(0.54) + 0.006 * S;
  const gripBandGeo = makeLatheProfile([
    [evalTinOuterR(0.295), gripY0 - 0.004 * S],
    [rGrip0, gripY0],
    [rGrip1, gripY1],
    [evalTinOuterR(0.545), gripY1 + 0.004 * S]
  ], radialSeg);
  const gripBandMesh = markNamedPart(makeMesh('shaker_grip_band', gripBandGeo, matGrip));
  gripBandMesh.position.set(L.tinX, L.baseY, 0);
  animGroup.add(gripBandMesh);
  gripBandGeo.dispose();

  for (const [rTag, tVal, rRing] of [['bot', 0.30, rGrip0 + 0.002 * S], ['top', 0.54, rGrip1 + 0.002 * S]]) {
    const trimRingGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 8, radialSeg);
    const trimRing = makeMesh(`shaker_grip_ring_${rTag}`, trimRingGeo, matTrim);
    trimRing.rotation.x = Math.PI * 0.5;
    trimRing.position.set(L.tinX, L.baseY + L.tinH * tVal, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();
  }

  const rimBeadGeo = new THREE.TorusGeometry(L.rTop + 0.002 * S, 0.0075 * S, 10, radialSeg);
  const rimBead = makeMesh('shaker_rim_bead', rimBeadGeo, matTrim);
  rimBead.rotation.x = Math.PI * 0.5;
  rimBead.position.set(L.tinX, L.baseY + L.tinH - 0.004 * S, 0);
  animGroup.add(rimBead);
  rimBeadGeo.dispose();

  const sealGasketGeo = new THREE.TorusGeometry(L.rTop - L.wallT * 0.5, 0.005 * S, 8, radialSeg);
  const sealGasket = makeMesh('shaker_seal_gasket', sealGasketGeo, matRubber);
  sealGasket.rotation.x = Math.PI * 0.5;
  sealGasket.position.set(L.tinX, L.baseY + L.tinH - 0.010 * S, 0);
  animGroup.add(sealGasket);
  sealGasketGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_shaker_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('28 OZ', w * 0.5, h * 0.38, w - 64);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = '600 26px sans-serif';
    ctx2d.fillText('CRAFT BARWARE', w * 0.5, h * 0.70, w - 64);
  }, { width: 384, height: 192, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('shaker_front_crest', largeTinMesh, matCrestDecal, [0.16 * S, 0.08 * S], {
    face: '+z', offsetUV: [0, 0.105 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  const rearSpineGeo = makeRoundedBox(0.012 * S, L.tinH * 0.30, 0.008 * S, 0.003 * S, 1, 2.4);
  const rearSpine = makeMesh('shaker_rear_scale_spine', rearSpineGeo, matTrim);
  rearSpine.position.set(L.tinX, L.baseY + L.tinH * 0.74, -(evalTinOuterR(0.74) + 0.003 * S));
  rearSpine.rotation.x = L.tinSlope;
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const tickGeo = makeRoundedBox(0.048 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  for (const [ti, tH] of [0.62, 0.70, 0.78, 0.86].entries()) {
    const tick = makeMesh(`shaker_rear_tick_${ti + 1}`, tickGeo, matTrim);
    tick.position.set(L.tinX, L.baseY + L.tinH * tH, -(evalTinOuterR(tH) + 0.004 * S));
    tick.rotation.x = L.tinSlope;
    animGroup.add(tick);
  }
  tickGeo.dispose();

  const liquidY = L.baseY + L.tinH * 0.76;
  const rLiq = evalTinOuterR(0.76) - L.wallT - 0.003 * S;
  const liquidGeo = makeLatheProfile([
    [0, 0], [rLiq, 0], [rLiq, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(24, 14));
  const liquidMesh = makeMesh('shaker_interior_liquid', liquidGeo, matCocktail);
  liquidMesh.position.set(L.tinX, liquidY - 0.016 * S, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.tinX, liquidY + 0.012 * S, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.5 }
  }));
  const iceGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.064 * S, 0.068 * S, 0.014 * S, 2, 2.3)));
  for (const [ii, ix, iy, iz, rx, ry] of [
    [1, -0.052, 0.010, 0.032, 0.25, 0.45],
    [2, 0.050, 0.014, -0.028, -0.20, 1.15],
    [3, 0.004, 0.022, 0.048, 0.35, 2.10]
  ]) {
    const ice = makeMesh(`shaker_ice_cube_${ii}`, iceGeo, matIce, false);
    ice.position.set(ix * S, iy * S, iz * S);
    ice.rotation.set(rx, ry, 0.15 * ii);
    corePivot.add(ice);
  }
  iceGeo.dispose();

  const twistGeo = makeTaperedTube([
    [-0.06 * S, 0.028 * S, -0.03 * S],
    [-0.01 * S, 0.046 * S, -0.05 * S],
    [0.04 * S, 0.038 * S, -0.01 * S],
    [0.06 * S, 0.052 * S, 0.03 * S]
  ], [0.008 * S, 0.012 * S, 0.011 * S, 0.006 * S], 14, 8, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] });
  const twistMesh = makeMesh('shaker_citrus_twist', twistGeo, matCitrus);
  corePivot.add(twistMesh);
  twistGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.tinX, L.baseY + L.tinH, -L.rTop * 0.85], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 0.48, 0, openAmount * 0.14],
    pos: [0, openAmount * 0.15 * S, openAmount * 0.03 * S]
  });

  const cheaterZ = L.rTop * 0.85;
  const cheaterY0 = -L.cheaterNest;
  const cheaterPairs = [
    [0, L.cheaterH - 0.032 * S],
    [L.rCheaterCap - L.wallT, L.cheaterH - 0.032 * S],
    [L.rCheaterRim - L.wallT, 0.010 * S],
    [L.rCheaterRim - L.wallT, 0],
    [L.rCheaterRim, 0],
    [L.rCheaterRim + 0.003 * S, 0.008 * S],
    [L.rCheaterCap + (L.rCheaterRim - L.rCheaterCap) * 0.45, L.cheaterH * 0.55],
    [L.rCheaterCap, L.cheaterH - 0.016 * S],
    [L.rCheaterCap * 0.94, L.cheaterH],
    [0, L.cheaterH]
  ];
  const cheaterGeo = makeLatheProfile(cheaterPairs, radialSeg);
  const cheaterMesh = markNamedPart(makeMesh('shaker_cheater_tin', cheaterGeo, matTin));
  cheaterMesh.position.set(0, cheaterY0, cheaterZ);
  lidOffset.add(cheaterMesh);
  cheaterGeo.dispose();

  const cheaterRimGeo = new THREE.TorusGeometry(L.rCheaterRim + 0.001 * S, 0.006 * S, 8, radialSeg);
  const cheaterRim = makeMesh('shaker_cheater_rim_bead', cheaterRimGeo, matTrim);
  cheaterRim.rotation.x = Math.PI * 0.5;
  cheaterRim.position.set(0, cheaterY0 + 0.005 * S, cheaterZ);
  lidOffset.add(cheaterRim);
  cheaterRimGeo.dispose();

  const cheaterShoulderR = L.rCheaterCap + (L.rCheaterRim - L.rCheaterCap) * 0.18 + 0.003 * S;
  const cheaterShoulderGeo = new THREE.TorusGeometry(cheaterShoulderR, 0.0055 * S, 8, radialSeg);
  const cheaterShoulder = makeMesh('shaker_cheater_shoulder_ring', cheaterShoulderGeo, matTrim);
  cheaterShoulder.rotation.x = Math.PI * 0.5;
  cheaterShoulder.position.set(0, cheaterY0 + L.cheaterH * 0.82, cheaterZ);
  lidOffset.add(cheaterShoulder);
  cheaterShoulderGeo.dispose();

  const cheaterCapGeo = makeLatheProfile([
    [0, 0], [L.rCheaterCap * 0.95, 0], [L.rCheaterCap * 0.97, 0.012 * S],
    [L.rCheaterCap * 0.90, 0.022 * S], [0, 0.022 * S]
  ], radialSeg);
  const cheaterCapMesh = markNamedPart(makeMesh('shaker_cheater_weight_cap', cheaterCapGeo, matTrim));
  cheaterCapMesh.position.set(0, cheaterY0 + L.cheaterH - 0.004 * S, cheaterZ);
  lidOffset.add(cheaterCapMesh);
  cheaterCapGeo.dispose();

  const matCapDecal = makeCanvasDecal('mat_shaker_cap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18 OZ', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = '600 26px sans-serif';
    ctx2d.fillText('PRO SEAL', w * 0.5, h * 0.68, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.32 });
  const capDecalDia = L.rCheaterCap * 1.56;
  mountSurfaceDecal('shaker_cheater_cap_decal', cheaterCapMesh, matCapDecal, [capDecalDia, capDecalDia], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  if (hasBarTools) {
    const jiggerX = 0.235 * S;
    const jiggerZ = 0.085 * S;
    const jiggerH = 0.245 * S;
    const rJigBot = 0.056 * S;
    const rJigMid = 0.024 * S;
    const rJigTop = 0.070 * S;
    const jiggerGeo = makeLatheProfile([
      [0, 0], [rJigBot, 0], [rJigBot + 0.002 * S, 0.008 * S],
      [rJigMid, jiggerH * 0.40], [rJigMid, jiggerH * 0.46],
      [rJigTop + 0.002 * S, jiggerH - 0.006 * S], [rJigTop, jiggerH],
      [rJigTop - 0.007 * S, jiggerH], [rJigMid - 0.006 * S, jiggerH * 0.46], [0, jiggerH * 0.46]
    ], lodSeg(24, 14));
    const jiggerMesh = markNamedPart(makeMesh('companion_double_jigger', jiggerGeo, matTin));
    jiggerMesh.position.set(jiggerX, L.baseY, jiggerZ);
    animGroup.add(jiggerMesh);
    jiggerGeo.dispose();

    const jigWaistGeo = new THREE.TorusGeometry(rJigMid + 0.004 * S, 0.0055 * S, 8, lodSeg(20, 12));
    const jigWaist = makeMesh('jigger_waist_band', jigWaistGeo, matTrim);
    jigWaist.rotation.x = Math.PI * 0.5;
    jigWaist.position.set(jiggerX, L.baseY + jiggerH * 0.43, jiggerZ);
    animGroup.add(jigWaist);
    jigWaistGeo.dispose();

    const jigTopRingGeo = new THREE.TorusGeometry(rJigTop, 0.0045 * S, 8, lodSeg(20, 12));
    const jigTopRing = makeMesh('jigger_top_lip', jigTopRingGeo, matTrim);
    jigTopRing.rotation.x = Math.PI * 0.5;
    jigTopRing.position.set(jiggerX, L.baseY + jiggerH - 0.003 * S, jiggerZ);
    animGroup.add(jigTopRing);
    jigTopRingGeo.dispose();

    const strX = 0.205 * S;
    const strZ = -0.105 * S;
    const rStrainer = 0.084 * S;
    const strY = L.baseY + 0.012 * S;
    const strainerDiscGeo = makeLatheProfile([
      [0, 0], [rStrainer, 0], [rStrainer + 0.004 * S, 0.006 * S],
      [rStrainer * 0.96, 0.014 * S], [rStrainer * 0.55, 0.020 * S], [0, 0.022 * S]
    ], lodSeg(24, 14));
    const strainerDisc = markNamedPart(makeMesh('companion_hawthorne_strainer', strainerDiscGeo, matTin));
    strainerDisc.position.set(strX, strY, strZ);
    animGroup.add(strainerDisc);
    strainerDiscGeo.dispose();

    const coilPts = [];
    const coilSegs = 24;
    for (let i = 0; i < coilSegs; i++) {
      const a = (i / coilSegs) * Math.PI * 2;
      coilPts.push([
        strX + Math.cos(a) * (rStrainer * 0.86),
        strY + 0.002 * S + Math.sin(i * 6) * 0.003 * S,
        strZ + Math.sin(a) * (rStrainer * 0.86)
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0075 * S, 36, 8, { closed: true });
    const coilMesh = makeMesh('strainer_spring_coil', coilGeo, matTrim);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const handlePts = [
      [-0.018 * S, 0], [0.018 * S, 0], [0.014 * S, 0.115 * S], [0, 0.130 * S], [-0.014 * S, 0.115 * S]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, 0.010 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const strainerHandle = makeMesh('strainer_handle', handleGeo, matTin);
    strainerHandle.position.set(strX + rStrainer * 0.72, strY + 0.010 * S, strZ);
    strainerHandle.rotation.y = Math.PI * 0.5;
    animGroup.add(strainerHandle);
    handleGeo.dispose();

    const prongGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const prong = makeMesh(`strainer_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matTrim);
      prong.position.set(strX - rStrainer * 0.45, strY + 0.010 * S, strZ + sz * (rStrainer * 0.82));
      animGroup.add(prong);
    }
    prongGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [L.tinX, L.baseY + L.tinH + L.cheaterH - L.cheaterNest + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.tinX, liquidY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_boston_shaker_main',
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