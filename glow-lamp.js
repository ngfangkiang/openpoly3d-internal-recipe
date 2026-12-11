// Asset: glow_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'glow_lamp',
  name: 'Stylized Glow Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'glow', 'lantern', 'lighting', 'prop', 'luminaire', 'street_lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of the lantern crystal core for ambient light or magic glow VFX',
    slot_2: 'Mid-column side hook for hanging mini signs, bells, or decorative charms',
    top_stack: 'Top finial apex for perched birds, status markers, or beacon VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_brass',
      options: ['warm_brass', 'arcane_iron', 'ivory_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 1.95,
      max: 3.35,
      step: 0.1
    },
    lanternStyle: {
      type: 'select',
      group: 'structure',
      default: 'crowned_orb',
      options: ['crowned_orb', 'twin_wing', 'cage_spire']
    },
    hasBasePlaque: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Brass Glow Lamp',
      values: {
        colorway: 'warm_brass',
        accentColor: '',
        lampHeight: 2.55,
        lanternStyle: 'crowned_orb',
        hasBasePlaque: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Studio Lamp',
      values: {
        colorway: 'ivory_studio',
        accentColor: '',
        lampHeight: 1.95,
        lanternStyle: 'crowned_orb',
        hasBasePlaque: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Twin-Wing Lamp',
      values: {
        colorway: 'warm_brass',
        accentColor: '#FF9E2C',
        lampHeight: 3.35,
        lanternStyle: 'twin_wing',
        hasBasePlaque: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Night Spire',
      values: {
        colorway: 'arcane_iron',
        accentColor: '#00E5FF',
        lampHeight: 2.75,
        lanternStyle: 'cage_spire',
        hasBasePlaque: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Rose Twin-Arm Luminaire',
      values: {
        colorway: 'ivory_studio',
        accentColor: '#FF3B6B',
        lampHeight: 2.35,
        lanternStyle: 'twin_wing',
        hasBasePlaque: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'wall_mounted_glow_sconce',
    'tabletop_crystal_lantern',
    'floating_orb_brazier',
    'park_bench_timber'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_brass', 'arcane_iron', 'ivory_studio'], 'warm_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 1.95, 3.35, 2.55);
  const lanternStyle = pick(options.lanternStyle, ['crowned_orb', 'twin_wing', 'cage_spire'], 'crowned_orb');
  const hasBasePlaque = options.hasBasePlaque !== undefined ? Boolean(options.hasBasePlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, lanternStyle, hasBasePlaque, nightMode, scale: scaleVal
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
    warm_brass:   { stone: '#767D87', body: '#3B424D', trim: '#D4A24C', glass: '#C8ECFF', glow: '#FF9E2C', plaqueBg: '#2B241B' },
    arcane_iron:  { stone: '#58606E', body: '#2E3440', trim: '#9AA8BA', glass: '#9CE8FF', glow: '#00E5FF', plaqueBg: '#1D2633' },
    ivory_studio: { stone: '#8E8A84', body: '#E8E1D5', trim: '#C99648', glass: '#FFF3DC', glow: '#FF8A5B', plaqueBg: '#3D352B' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthW = 0.48 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.48 * S;
  const pedestalW = 0.35 * S;
  const pedestalH = 0.30 * S;
  const pedestalD = 0.35 * S;
  const postBaseY = plinthH + pedestalH - 0.018 * S;
  const lanternH = 0.54 * S;
  const capH = 0.22 * S;
  const finialH = 0.16 * S;
  const postH = Math.max(0.76 * S, totalH - postBaseY - lanternH - capH - finialH);
  const postTopY = postBaseY + postH;
  const lanternBaseY = postTopY - 0.014 * S;
  const lanternCenterY = lanternBaseY + lanternH * 0.50;
  const capBaseY = lanternBaseY + lanternH - 0.014 * S;
  const rPostBot = 0.095 * S;
  const rPostMid = 0.062 * S;
  const rPostTop = 0.074 * S;
  const rLantern = 0.195 * S;
  const rCore = 0.088 * S;
  const rMiniOrb = 0.052 * S;
  const midCollarY = postBaseY + postH * 0.56;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, pedestalW, pedestalH, pedestalD,
    postBaseY, postH, postTopY, lanternBaseY, lanternH, lanternCenterY,
    capBaseY, capH, finialH, rPostBot, rPostMid, rPostTop, rLantern, rCore, rMiniOrb, midCollarY,
    hasBasePlaque,
    isCrownedOrb: lanternStyle === 'crowned_orb',
    isTwinWing: lanternStyle === 'twin_wing',
    isCageSpire: lanternStyle === 'cage_spire'
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherVal
  });
  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines', weathering: weatherVal
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: weatherVal
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 2
  });
  const matCore = makeMat('mat_lamp_glow_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_glow_core) {
      matByName.mat_lamp_glow_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow_core, gHex, 0.28);
      setNightEmissive(matByName.mat_lamp_glow_core, gHex, 1.65);
    }
    if (matByName.mat_lamp_filament) {
      setDayEmissive(matByName.mat_lamp_filament, gHex, 0.18);
      setNightEmissive(matByName.mat_lamp_filament, gHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.86
  }));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.plinthH + L.pedestalH * 0.5 - 0.012 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024 * S, 0],
      [0.068 * S, 0],
      [0.056 * S, 0.06 * S],
      [0.018 * S, L.pedestalH * 0.78],
      [-0.024 * S, L.pedestalH * 0.82]
    ],
    0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  for (const [bIdx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const buttress = makeMesh(`lamp_buttress_${bIdx + 1}`, buttressGeo, matTrim);
    buttress.position.set(Math.cos(ang) * L.pedestalW * 0.42, L.plinthH - 0.012 * S, Math.sin(ang) * L.pedestalD * 0.42);
    buttress.rotation.y = -ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  if (L.hasBasePlaque) {
    const plaqueW = L.pedestalW * 0.64;
    const plaqueH = L.pedestalH * 0.54;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(plaqueW, plaqueH, 0.026 * S, 0.018 * S, 0.010 * S, 0.006 * S, { face: '+z' }));
    const plaqueFront = markNamedPart(makeMesh('lamp_front_plaque', plaqueGeo, matTrim));
    plaqueFront.position.set(0, L.plinthH + L.pedestalH * 0.48, L.pedestalD * 0.46 + 0.006 * S);
    animGroup.add(plaqueFront);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = glowHex;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, 16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GLOW NO.01', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

    mountSurfaceDecal('lamp_plaque_emblem', plaqueFront, matPlaqueDecal, [plaqueW * 0.78, plaqueH * 0.76], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.008 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.88, plaqueH * 0.92, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
    const rearHatch = markNamedPart(makeMesh('lamp_rear_service_plate', hatchGeo, matTrim));
    rearHatch.position.set(0, L.plinthH + L.pedestalH * 0.48, -(L.pedestalD * 0.46 + 0.004 * S));
    animGroup.add(rearHatch);
    hatchGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const rr = makeMesh(`lamp_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBody);
        rr.position.set(sx * plaqueW * 0.32, L.plinthH + L.pedestalH * 0.48 + sy * plaqueH * 0.30, -(L.pedestalD * 0.46 + 0.015 * S));
        animGroup.add(rr);
      }
    }
  }

  const colSeg = lodSeg(20, 12);
  const columnGeo = makeLatheProfile([
    [0, 0],
    [L.rPostBot * 1.38, 0],
    [L.rPostBot * 1.42, 0.045 * S],
    [L.rPostBot * 1.12, 0.085 * S],
    [L.rPostBot, 0.14 * S],
    [L.rPostMid * 1.06, L.postH * 0.50],
    [L.rPostMid * 0.94, L.postH * 0.84],
    [L.rPostTop * 1.24, L.postH * 0.93],
    [L.rPostTop * 1.48, L.postH],
    [0, L.postH]
  ], colSeg);
  const columnMesh = markNamedPart(makeMesh('lamp_column', columnGeo, matBody));
  columnMesh.position.set(0, L.postBaseY, 0);
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPostMid * 1.32, 0],
    [L.rPostMid * 1.56, 0.028 * S],
    [L.rPostMid * 1.62, 0.052 * S],
    [L.rPostMid * 1.32, 0.080 * S],
    [0, 0.080 * S]
  ], colSeg);
  const midCollar = markNamedPart(makeMesh('lamp_mid_collar', collarGeo, matTrim));
  midCollar.position.set(0, L.midCollarY - 0.040 * S, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const hookGeo = makeTaperedTube([
    [L.rPostMid * 1.10, L.midCollarY, 0],
    [L.rPostMid + 0.085 * S, L.midCollarY + 0.035 * S, 0],
    [L.rPostMid + 0.135 * S, L.midCollarY + 0.010 * S, 0],
    [L.rPostMid + 0.118 * S, L.midCollarY - 0.032 * S, 0]
  ], [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 12, 8);
  const hookMesh = markNamedPart(makeMesh('lamp_service_hook', hookGeo, matTrim));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const hookRing = makeMesh('lamp_hook_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12), matTrim);
  hookRing.position.set(L.rPostMid + 0.120 * S, L.midCollarY - 0.046 * S, 0);
  animGroup.add(hookRing);

  const cradleGeo = makeLatheProfile([
    [0, 0],
    [L.rPostTop * 1.30, 0],
    [L.rLantern * 0.92, 0.048 * S],
    [L.rLantern * 1.06, 0.082 * S],
    [L.rLantern * 0.96, 0.105 * S],
    [0, 0.095 * S]
  ], colSeg);
  const cradleMesh = markNamedPart(makeMesh('lamp_lantern_cradle', cradleGeo, matTrim));
  cradleMesh.position.set(0, L.lanternBaseY, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const glassSeg = lodSeg(22, 14);
  const glassGeo = makeLatheProfile([
    [0, 0.055 * S],
    [L.rLantern * 0.72, 0.065 * S],
    [L.rLantern * 0.98, L.lanternH * 0.36],
    [L.rLantern * 1.00, L.lanternH * 0.56],
    [L.rLantern * 0.88, L.lanternH * 0.82],
    [L.rLantern * 0.74, L.lanternH * 0.96],
    [0, L.lanternH * 0.98]
  ], glassSeg);
  const glassMesh = markNamedPart(makeMesh('lamp_glass_diffuser', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lanternBaseY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  makeStrutBetween(
    'lamp_core_stem_bot',
    [0, L.lanternBaseY + 0.070 * S, 0],
    [0, L.lanternCenterY - L.rCore * 0.72, 0],
    [0.018 * S, 0.013 * S],
    matTrim,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );
  makeStrutBetween(
    'lamp_core_stem_top',
    [0, L.lanternCenterY + L.rCore * 0.72, 0],
    [0, L.capBaseY + 0.032 * S, 0],
    [0.013 * S, 0.018 * S],
    matTrim,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lanternCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('lamp_glow_core', coreGeo, matCore, false));
  coreMesh.scale.set(0.92, 1.32, 0.92);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRing = makeMesh('lamp_core_filament_ring', new THREE.TorusGeometry(L.rCore * 1.24, 0.011 * S, 8, 20), matFilament, false);
  coreRing.rotation.x = Math.PI * 0.42;
  corePivot.add(coreRing);

  const coreCollar = makeMesh('lamp_core_brass_band', new THREE.TorusGeometry(L.rCore * 1.02, 0.009 * S, 8, 18), matTrim);
  coreCollar.rotation.x = Math.PI * 0.5;
  corePivot.add(coreCollar);

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.18, 0],
    [L.rLantern * 1.26, 0.032 * S],
    [L.rLantern * 1.04, 0.082 * S],
    [L.rLantern * 0.74, L.capH * 0.68],
    [L.rLantern * 0.42, L.capH * 0.92],
    [L.rLantern * 0.28, L.capH],
    [0, L.capH]
  ], colSeg);
  const capMesh = markNamedPart(makeMesh('lamp_lantern_cap', capGeo, matBody));
  capMesh.position.set(0, L.capBaseY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  for (const [vIdx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
    const vent = makeMesh(`lamp_cap_vent_${vIdx + 1}`, ventGeo, matTrim);
    vent.position.set(Math.sin(ang) * L.rLantern * 0.78, L.capBaseY + L.capH * 0.52, Math.cos(ang) * L.rLantern * 0.78);
    vent.rotation.y = ang;
    vent.rotation.x = -0.35;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const finialBaseY = L.capBaseY + L.capH - 0.012 * S;
  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.34, 0],
    [L.rLantern * 0.20, L.finialH * 0.28],
    [L.rLantern * 0.24, L.finialH * 0.52],
    [L.rLantern * 0.07, L.finialH * 0.88],
    [0, L.finialH]
  ], lodSeg(14, 10));
  const finialMesh = markNamedPart(makeMesh('lamp_finial_spire', finialGeo, matTrim));
  finialMesh.position.set(0, finialBaseY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const ribR = L.rLantern + 0.020 * S;
  for (const [rIdx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const ribGeo = makeTaperedTube([
      [cx * L.rLantern * 0.96, L.lanternBaseY + 0.055 * S, cz * L.rLantern * 0.96],
      [cx * ribR, L.lanternBaseY + L.lanternH * 0.36, cz * ribR],
      [cx * (ribR + 0.008 * S), L.lanternBaseY + L.lanternH * 0.62, cz * (ribR + 0.008 * S)],
      [cx * L.rLantern * 1.06, L.capBaseY + 0.024 * S, cz * L.rLantern * 1.06]
    ], [0.016 * S, 0.013 * S, 0.013 * S, 0.016 * S], 12, 8);
    const rib = makeMesh(`lamp_lantern_rib_${rIdx + 1}`, ribGeo, matTrim);
    animGroup.add(rib);
    ribGeo.dispose();

    const ribRivet = makeMesh(`lamp_rib_rivet_${rIdx + 1}`, rivetGeo, matTrim);
    ribRivet.position.set(cx * (L.rLantern * 1.04), L.lanternBaseY + 0.072 * S, cz * (L.rLantern * 1.04));
    animGroup.add(ribRivet);
  }

  if (L.isCrownedOrb) {
    const guardBand = markNamedPart(makeMesh('lamp_crown_guard_band', new THREE.TorusGeometry(ribR + 0.004 * S, 0.012 * S, 8, 24), matTrim));
    guardBand.rotation.x = Math.PI * 0.5;
    guardBand.position.set(0, L.lanternCenterY, 0);
    animGroup.add(guardBand);

    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.038 * S, 0], [0.038 * S, 0], [0.024 * S, 0.078 * S], [0, 0.102 * S], [-0.024 * S, 0.078 * S]],
      0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const [pIdx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const petal = makeMesh(`lamp_crown_petal_${pIdx + 1}`, petalGeo, matTrim);
      petal.position.set(Math.sin(ang) * L.rLantern * 0.96, L.capBaseY + 0.016 * S, Math.cos(ang) * L.rLantern * 0.96);
      petal.rotation.y = ang;
      petal.rotation.x = 0.24;
      animGroup.add(petal);
    }
    petalGeo.dispose();
  }

  if (L.isTwinWing) {
    const wingY = L.postTopY - 0.18 * S;
    const armOutX = 0.44 * S;
    const miniCapGeo = makeLatheProfile([
      [0, 0],
      [L.rMiniOrb * 1.55, 0],
      [L.rMiniOrb * 1.10, 0.055 * S],
      [L.rMiniOrb * 0.35, 0.088 * S],
      [0, 0.095 * S]
    ], lodSeg(14, 10));
    const miniGlassGeo = new THREE.SphereGeometry(L.rMiniOrb * 1.34, lodSeg(14, 10), 10);
    const miniCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rMiniOrb, 0)));

    for (const [wIdx, sx] of [-1, 1].entries()) {
      const tag = sx > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube([
        [sx * L.rPostTop * 0.72, wingY, 0],
        [sx * armOutX * 0.48, wingY + 0.14 * S, 0],
        [sx * armOutX * 0.88, wingY + 0.10 * S, 0],
        [sx * armOutX, wingY + 0.015 * S, 0]
      ], [0.022 * S, 0.018 * S, 0.015 * S, 0.013 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`lamp_wing_arm_${tag}`, armGeo, matBody));
      animGroup.add(armMesh);
      armGeo.dispose();

      const braceGeo = makeTaperedTube([
        [sx * L.rPostMid * 0.90, wingY - 0.20 * S, 0],
        [sx * armOutX * 0.40, wingY - 0.06 * S, 0],
        [sx * armOutX * 0.66, wingY + 0.11 * S, 0]
      ], [0.014 * S, 0.012 * S, 0.011 * S], 10, 8);
      const braceMesh = makeMesh(`lamp_wing_brace_${tag}`, braceGeo, matTrim);
      animGroup.add(braceMesh);
      braceGeo.dispose();

      const orbCenterY = wingY - 0.155 * S;
      makeStrutBetween(
        `lamp_wing_chain_${tag}`,
        [sx * armOutX, wingY + 0.020 * S, 0],
        [sx * armOutX, orbCenterY + L.rMiniOrb * 1.15, 0],
        0.008 * S,
        matTrim,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );

      const miniCap = makeMesh(`lamp_wing_cap_${tag}`, miniCapGeo, matTrim);
      miniCap.position.set(sx * armOutX, orbCenterY + L.rMiniOrb * 0.65, 0);
      animGroup.add(miniCap);

      const miniGlass = makeMesh(`lamp_wing_glass_${tag}`, miniGlassGeo, matGlass, false);
      miniGlass.position.set(sx * armOutX, orbCenterY, 0);
      animGroup.add(miniGlass);

      const miniCore = markNamedPart(makeMesh(`lamp_wing_core_${tag}_${wIdx + 1}`, miniCoreGeo, matCore, false));
      miniCore.position.set(sx * armOutX, orbCenterY, 0);
      animGroup.add(miniCore);
    }
    miniCapGeo.dispose();
    miniGlassGeo.dispose();
    miniCoreGeo.dispose();
  }

  if (L.isCageSpire) {
    const cageR = ribR + 0.022 * S;
    for (const [cIdx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      makeStrutBetween(
        `lamp_cage_bar_${cIdx + 1}`,
        [sx * L.rLantern * 1.02, L.lanternBaseY + 0.068 * S, sz * L.rLantern * 1.02],
        [sx * L.rLantern * 1.14, L.capBaseY + 0.022 * S, sz * L.rLantern * 1.14],
        0.011 * S,
        matBody,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const haloRing = markNamedPart(makeMesh('lamp_spire_halo_ring', new THREE.TorusGeometry(cageR, 0.014 * S, 8, 24), matTrim));
    haloRing.rotation.x = Math.PI * 0.5;
    haloRing.position.set(0, L.lanternCenterY, 0);
    animGroup.add(haloRing);

    const upperTierGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.68, 0],
      [L.rLantern * 0.74, 0.024 * S],
      [L.rLantern * 0.42, 0.085 * S],
      [0, 0.095 * S]
    ], colSeg);
    const upperTier = markNamedPart(makeMesh('lamp_spire_upper_tier', upperTierGeo, matTrim));
    upperTier.position.set(0, L.capBaseY + L.capH * 0.68, 0);
    animGroup.add(upperTier);
    upperTierGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rPostMid + 0.120 * S, L.midCollarY - 0.046 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, finialBaseY + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_glow_lamp',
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