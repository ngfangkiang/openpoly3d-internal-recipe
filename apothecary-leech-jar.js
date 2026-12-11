// Asset: apothecary_leech_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Victorian apothecary medicinal leech jar with hinged perforated dome lid, brass stand, and sculpted specimens.

export const meta = {
  id: 'apothecary_leech_jar',
  name: 'Apothecary Leech Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_ingredient', 'customizable_colorway'],
  sceneTags: ['apothecary', 'alchemy', 'leech', 'jar', 'victorian', 'potion', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside jar chamber above the brine surface for specimen or reagent pickups',
    top_stack: 'Top finial crown of the hinged lid for tiny props or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_amber',
      options: ['victorian_amber', 'cobalt_apothecary', 'plague_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasBrassStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leechCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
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
      label: 'Victorian Amber Leech Jar',
      values: { colorway: 'victorian_amber', accentColor: '', jarHeight: 0.48, hasBrassStand: true, leechCount: 3, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Cobalt Jar',
      values: { colorway: 'cobalt_apothecary', accentColor: '', jarHeight: 0.36, hasBrassStand: false, leechCount: 0, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Teeming Apothecary Vessel',
      values: { colorway: 'plague_emerald', accentColor: '', jarHeight: 0.62, hasBrassStand: true, leechCount: 5, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Luminescent Night Specimen',
      values: { colorway: 'plague_emerald', accentColor: '#00E5FF', jarHeight: 0.50, hasBrassStand: true, leechCount: 4, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Countertop Cobalt Stock Jar',
      values: { colorway: 'cobalt_apothecary', accentColor: '#FF9E2C', jarHeight: 0.42, hasBrassStand: false, leechCount: 2, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'brass_alchemist_scale',
    'dried_herb_drying_rack',
    'wax_sealed_tonic_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_amber', 'cobalt_apothecary', 'plague_emerald'], 'victorian_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.36, 0.62, 0.48);
  const hasBrassStand = options.hasBrassStand !== undefined ? Boolean(options.hasBrassStand) : true;
  const leechCount = clampInt(options.leechCount, 0, 5, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasBrassStand, leechCount, openAmount, nightMode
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
    victorian_amber: {
      glass: '#D9A75C', ceramic: '#F4EBD9', wood: '#6E4726', brass: '#D4A24C',
      iron: '#3A414A', liquid: '#4A5D23', liquidGlow: '#9AE63E', leech: '#2D3A2A',
      wax: '#B02E38', gem: '#FF9E2C', pebble: '#6B7075', herb: '#3B7A4A'
    },
    cobalt_apothecary: {
      glass: '#6FA8DC', ceramic: '#EEF2F7', wood: '#5A3A22', brass: '#C9A45C',
      iron: '#323944', liquid: '#1F4E5F', liquidGlow: '#48D1CC', leech: '#262F38',
      wax: '#9E3048', gem: '#00E5FF', pebble: '#646C78', herb: '#3A8268'
    },
    plague_emerald: {
      glass: '#66B58A', ceramic: '#E8E3D5', wood: '#4D3624', brass: '#B89146',
      iron: '#2D333B', liquid: '#1D4D35', liquidGlow: '#42F59B', leech: '#233329',
      wax: '#8C2D42', gem: '#3BFF8F', pebble: '#5B6460', herb: '#2E6F40'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_amber;
  const gemHex = resolveHex(accentColor, pal.gem);
  const liquidGlowHex = resolveHex(accentColor, pal.liquidGlow);

  const S = jarHeight / 0.48;
  const footLift = hasBrassStand ? 0.022 * S : 0.0;
  const plinthH = hasBrassStand ? 0.048 * S : 0.0;
  const jarBaseY = hasBrassStand ? footLift + plinthH - 0.008 * S : 0.0;
  const bodyH = 0.315 * S;
  const rBelly = 0.148 * S;
  const rFoot = rBelly * 0.72;
  const rNeck = rBelly * 0.55;
  const rInnerBelly = rBelly - 0.015 * S;
  const liquidH = bodyH * 0.40;
  const liquidTopY = jarBaseY + bodyH * 0.06 + liquidH;
  const lidHingeY = jarBaseY + bodyH * 1.005;
  const lidHingeZ = -rNeck * 1.15;
  const lidCenterZ = rNeck * 1.15;
  const lidDomeH = 0.078 * S;
  const finialH = 0.046 * S;

  const L = strictLayout({
    S, footLift, plinthH, jarBaseY, bodyH, rBelly, rFoot, rNeck, rInnerBelly,
    liquidH, liquidTopY, lidHingeY, lidHingeZ, lidCenterZ, lidDomeH, finialH
  });

  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_jar_cork', 'secondary_trim', {
    color: '#A98258', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matCeramic = makeMat('mat_jar_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_jar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
  });
  const matLiquid = makeMat('mat_jar_liquid', 'emissive_core', {
    color: pal.liquid, roughness: 0.14, metalness: 0.08,
    emissive: liquidGlowHex, emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: liquidGlowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: liquidGlowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matLeech = makeMat('mat_jar_leech', 'organic_skin', {
    color: pal.leech, roughness: 0.30, metalness: 0.04, microTexture: true, microKind: 'hide_wrinkle'
  });
  const matWax = makeMat('mat_jar_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.52, metalness: 0.02
  });
  const matPebble = makeMat('mat_jar_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.88, metalness: 0.02
  });
  const matHerb = makeMat('mat_jar_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.72, metalness: 0.02
  });
  const matGem = makeMat('mat_jar_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_amber;
    const gHex = rHex(applied.accentColor, p.gem);
    const lGlow = rHex(applied.accentColor, p.liquidGlow);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_ceramic) matByName.mat_jar_ceramic.color.set(p.ceramic);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_iron) matByName.mat_jar_iron.color.set(p.iron);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_leech) matByName.mat_jar_leech.color.set(p.leech);
    if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
    if (matByName.mat_jar_pebble) matByName.mat_jar_pebble.color.set(p.pebble);
    if (matByName.mat_jar_herb) matByName.mat_jar_herb.color.set(p.herb);
    if (matByName.mat_jar_liquid) {
      matByName.mat_jar_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_jar_liquid, lGlow, 0.10);
      setNightEmissive(matByName.mat_jar_liquid, lGlow, 0.85);
    }
    if (matByName.mat_jar_gem) {
      matByName.mat_jar_gem.color.set(gHex);
      setDayEmissive(matByName.mat_jar_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_jar_gem, gHex, 1.45);
    }
  });

  const radialSegs = lodSeg(24, 14);

  if (hasBrassStand) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rFoot * 1.18, 0],
      [L.rFoot * 1.24, L.plinthH * 0.28],
      [L.rFoot * 1.14, L.plinthH * 0.62],
      [L.rFoot * 1.20, L.plinthH * 0.88],
      [L.rFoot * 1.06, L.plinthH],
      [0, L.plinthH]
    ], radialSegs, null, 38);
    const plinthMesh = markNamedPart(makeMesh('jar_wood_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footLift * 0.72, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const brassFootGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.022 * S, L.footLift * 0.45],
      [0.017 * S, L.footLift * 0.85],
      [0.024 * S, L.footLift + 0.010 * S],
      [0, L.footLift + 0.010 * S]
    ], lodSeg(14, 10));
    const ribAnglesDeg = [78, -78, 180];
    for (const [idx, deg] of ribAnglesDeg.entries()) {
      const rad = (deg * Math.PI) / 180;
      const fx = Math.sin(rad) * (L.rFoot * 1.02);
      const fz = Math.cos(rad) * (L.rFoot * 1.02);
      const foot = makeMesh(`jar_stand_foot_${idx + 1}`, brassFootGeo, matBrass);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ribPts = [
        [Math.sin(rad) * (L.rFoot * 1.14), L.footLift + L.plinthH * 0.65, Math.cos(rad) * (L.rFoot * 1.14)],
        [Math.sin(rad) * (L.rBelly * 1.01), L.jarBaseY + L.bodyH * 0.25, Math.cos(rad) * (L.rBelly * 1.01)],
        [Math.sin(rad) * (L.rBelly * 1.045), L.jarBaseY + L.bodyH * 0.50, Math.cos(rad) * (L.rBelly * 1.045)],
        [Math.sin(rad) * (L.rBelly * 0.99), L.jarBaseY + L.bodyH * 0.72, Math.cos(rad) * (L.rBelly * 0.99)],
        [Math.sin(rad) * (L.rNeck * 1.12), L.jarBaseY + L.bodyH * 0.91, Math.cos(rad) * (L.rNeck * 1.12)]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], lodSeg(14, 8), lodSeg(8, 6), {
        profile: 'strap', aspect: 1.5
      });
      animGroup.add(makeMesh(`jar_stand_rib_${idx + 1}`, ribGeo, matBrass));
      ribGeo.dispose();
    }
    brassFootGeo.dispose();

    const handleRingGeo = new THREE.TorusGeometry(0.032 * S, 0.0065 * S, 8, 14);
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.026 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const boss = makeMesh(`jar_handle_boss_${sideTag}`, bossGeo, matBrass);
      boss.position.set(sx * (L.rBelly * 1.03), L.jarBaseY + L.bodyH * 0.52, 0);
      animGroup.add(boss);

      const handle = makeMesh(`jar_handle_ring_${sideTag}`, handleRingGeo, matIron);
      handle.rotation.y = Math.PI * 0.5;
      handle.rotation.z = sx * 0.22;
      handle.position.set(sx * (L.rBelly * 1.08 + 0.012 * S), L.jarBaseY + L.bodyH * 0.48, 0);
      animGroup.add(handle);
    }
    handleRingGeo.dispose();
    bossGeo.dispose();

    const backPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.038 * S, 0.032 * S], [0.038 * S, 0.032 * S],
      [0.032 * S, -0.024 * S], [0, -0.038 * S], [-0.032 * S, -0.024 * S]
    ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const backPlaque = makeMesh('jar_back_plaque', backPlaqueGeo, matBrass);
    backPlaque.position.set(0, L.jarBaseY + L.bodyH * 0.52, -(L.rBelly * 1.03));
    animGroup.add(backPlaque);
    backPlaqueGeo.dispose();
  }

  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.05, 0],
    [L.rFoot * 1.09, 0.014 * S],
    [L.rFoot * 1.04, 0.028 * S],
    [0, 0.028 * S]
  ], radialSegs, null, 35);
  const baseRingMesh = markNamedPart(makeMesh('jar_base_ring', baseRingGeo, matBrass));
  baseRingMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(baseRingMesh);
  baseRingGeo.dispose();

  const liquidGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.80, 0],
    [L.rInnerBelly * 0.94, L.liquidH * 0.42],
    [L.rInnerBelly * 0.99, L.liquidH * 0.85],
    [L.rInnerBelly * 0.96, L.liquidH],
    [0, L.liquidH]
  ], radialSegs, null, 32);
  const liquidMesh = markNamedPart(makeMesh('jar_brine_pool', liquidGeo, matLiquid, false));
  liquidMesh.position.set(0, L.jarBaseY + L.bodyH * 0.06, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const pebbleSpecs = [
    [-0.042 * S, 0.032 * S, 0.028 * S, 1.25, 0.62, 0.95, 11],
    [0.038 * S, -0.028 * S, 0.024 * S, 1.10, 0.58, 1.15, 23],
    [0.008 * S, 0.048 * S, 0.020 * S, 0.95, 0.55, 1.20, 37]
  ];
  for (const [pIdx, [px, pz, rPeb, sx, sy, sz, pSeed]] of pebbleSpecs.entries()) {
    const pebGeo = makeSmoothBlob(rPeb, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed });
    const peb = makeMesh(`jar_pebble_${pIdx + 1}`, pebGeo, matPebble, false);
    peb.position.set(px, L.liquidTopY - rPeb * 0.18, pz);
    peb.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  const herbPts = [
    [-0.018 * S, L.liquidTopY - 0.025 * S, -0.015 * S],
    [-0.006 * S, L.liquidTopY + 0.035 * S, -0.008 * S],
    [0.012 * S, L.liquidTopY + 0.088 * S, 0.006 * S],
    [0.022 * S, L.jarBaseY + L.bodyH * 0.78, 0.010 * S]
  ];
  const herbStemGeo = makeTaperedTube(herbPts, [0.0045 * S, 0.0040 * S, 0.0032 * S, 0.0022 * S], lodSeg(10, 6), 6);
  animGroup.add(makeMesh('jar_herb_stem', herbStemGeo, matHerb, false));
  herbStemGeo.dispose();

  const leafGeo = makeBeveledExtrude([
    [0, 0], [0.014 * S, 0.012 * S], [0.011 * S, 0.032 * S], [0, 0.044 * S],
    [-0.011 * S, 0.032 * S], [-0.014 * S, 0.012 * S]
  ], 0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
  const leafSpecs = [
    [-0.005 * S, L.liquidTopY + 0.032 * S, -0.006 * S, 0.35, 0.5, 0.55],
    [0.010 * S, L.liquidTopY + 0.072 * S, 0.004 * S, -0.25, 2.2, -0.45],
    [0.018 * S, L.jarBaseY + L.bodyH * 0.74, 0.008 * S, 0.20, -1.1, 0.35]
  ];
  for (const [lIdx, [lx, ly, lz, rx, ry, rz]] of leafSpecs.entries()) {
    const leaf = makeMesh(`jar_herb_leaf_${lIdx + 1}`, leafGeo, matHerb, false);
    leaf.position.set(lx, ly, lz);
    leaf.rotation.set(rx, ry, rz);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const leechAzimuths = [34, -42, 138, -132, 8];
  const suckerGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0055 * S, 0.005 * S, 8);
  for (let i = 0; i < leechCount; i++) {
    const baseAz = (leechAzimuths[i] * Math.PI) / 180;
    const rTrack = L.rInnerBelly * (0.72 + (i % 2) * 0.09);
    const yStart = L.liquidTopY - 0.014 * S;
    const ySpan = (L.jarBaseY + L.bodyH * (0.70 + (i % 3) * 0.04)) - yStart;
    const pts = [];
    for (let k = 0; k < 5; k++) {
      const t = k / 4;
      const az = baseAz + Math.sin(t * Math.PI * 1.45 + i * 1.1) * 0.36;
      const rCur = rTrack * (0.86 + 0.14 * Math.sin(t * Math.PI));
      pts.push([Math.sin(az) * rCur, yStart + ySpan * t, Math.cos(az) * rCur]);
    }
    const leechGeo = makeTaperedTube(
      pts,
      [0.006 * S, 0.012 * S, 0.015 * S, 0.0125 * S, 0.0075 * S],
      lodSeg(14, 8),
      lodSeg(8, 6),
      { profile: 'round', aspect: 0.78 }
    );
    const leechMesh = markNamedPart(makeMesh(`jar_leech_${i + 1}`, leechGeo, matLeech, false));
    animGroup.add(leechMesh);
    leechGeo.dispose();

    const headPt = pts[pts.length - 1];
    const sucker = makeMesh(`jar_leech_sucker_${i + 1}`, suckerGeo, matLeech, false);
    sucker.position.set(headPt[0], headPt[1], headPt[2]);
    sucker.rotation.set(0.4, baseAz, 0);
    animGroup.add(sucker);
  }
  suckerGeo.dispose();

  const jarBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, L.bodyH * 0.05],
    [L.rFoot * 0.90, L.bodyH * 0.10],
    [L.rBelly * 0.96, L.bodyH * 0.27],
    [L.rBelly, L.bodyH * 0.50],
    [L.rBelly * 0.95, L.bodyH * 0.72],
    [L.rNeck * 1.12, L.bodyH * 0.85],
    [L.rNeck, L.bodyH * 0.91],
    [L.rNeck * 1.07, L.bodyH * 0.97],
    [L.rNeck * 1.04, L.bodyH],
    [0, L.bodyH]
  ], radialSegs, null, 34);
  const jarBodyMesh = markNamedPart(makeMesh('jar_glass_body', jarBodyGeo, matGlass, false));
  jarBodyMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(jarBodyMesh);
  jarBodyGeo.dispose();

  const bellyBandGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.995, 0],
    [L.rBelly * 1.032, 0.008 * S],
    [L.rBelly * 1.032, 0.022 * S],
    [L.rBelly * 0.995, 0.030 * S],
    [0, 0.030 * S]
  ], radialSegs, null, 32);
  const bellyBand = markNamedPart(makeMesh('jar_belly_band', bellyBandGeo, matBrass));
  bellyBand.position.set(0, L.jarBaseY + L.bodyH * 0.22, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let rIdx = 0; rIdx < 6; rIdx++) {
    const rAng = (rIdx * Math.PI) / 3 + Math.PI / 6;
    const rivet = makeMesh(`jar_belly_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.sin(rAng) * (L.rBelly * 1.035),
      L.jarBaseY + L.bodyH * 0.22 + 0.015 * S,
      Math.cos(rAng) * (L.rBelly * 1.035)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const neckCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.10, 0],
    [L.rNeck * 1.17, 0.010 * S],
    [L.rNeck * 1.17, 0.032 * S],
    [L.rNeck * 1.12, 0.042 * S],
    [0, 0.042 * S]
  ], radialSegs, null, 35);
  const neckCollar = markNamedPart(makeMesh('jar_neck_collar', neckCollarGeo, matBrass));
  neckCollar.position.set(0, L.jarBaseY + L.bodyH * 0.89, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckle = markNamedPart(makeMesh('jar_hinge_knuckle', hingeKnuckleGeo, matIron));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0.024 * S], [0.028 * S, 0.024 * S],
    [0.022 * S, -0.026 * S], [0, -0.042 * S], [-0.022 * S, -0.026 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const claspPlate = markNamedPart(makeMesh('jar_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.jarBaseY + L.bodyH * 0.93, L.rNeck * 1.17);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGem = makeMesh(
    'jar_clasp_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))),
    matGem,
    false
  );
  claspGem.position.set(0, L.jarBaseY + L.bodyH * 0.93 - 0.004 * S, L.rNeck * 1.17 + 0.012 * S);
  animGroup.add(claspGem);

  const waxSealGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.35, seed: 19 });
  const waxSeal = markNamedPart(makeMesh('jar_wax_seal', waxSealGeo, matWax));
  const waxAng = 0.72;
  waxSeal.position.set(
    Math.sin(waxAng) * (L.rNeck * 1.16),
    L.jarBaseY + L.bodyH * 0.84,
    Math.cos(waxAng) * (L.rNeck * 1.16)
  );
  waxSeal.rotation.set(-0.35, waxAng, 0.15);
  animGroup.add(waxSeal);
  waxSealGeo.dispose();

  const waxCord = makeStrutBetween(
    'jar_wax_cord',
    [Math.sin(waxAng) * (L.rNeck * 1.14), L.jarBaseY + L.bodyH * 0.92, Math.cos(waxAng) * (L.rNeck * 1.14)],
    [waxSeal.position.x, waxSeal.position.y, waxSeal.position.z],
    0.0032 * S,
    matWax,
    { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
  );
  waxCord.castShadow = false;

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3C2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A321F';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#2A1D12';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('LEECHES', w * 0.5, h * 0.34, w - 84);

    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'italic 26px Georgia, serif';
    ctx2d.fillText('Hirudo Medicinalis', w * 0.5, h * 0.60, w - 84);

    ctx2d.fillStyle = '#8C2D38';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('APOTHECARY STOCK · NO. IV', w * 0.5, h * 0.80, w - 84);
  }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02 });

  mountSurfaceDecal('jar_front_label', jarBodyMesh, matLabelDecal, [L.rBelly * 1.12, L.bodyH * 0.34], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.05],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidBezelGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rNeck * 1.18, -0.006 * S],
    [L.rNeck * 1.21, 0.008 * S],
    [L.rNeck * 1.14, 0.024 * S],
    [0, 0.024 * S]
  ], radialSegs, null, 35);
  const lidBezel = markNamedPart(makeMesh('jar_lid_bezel', lidBezelGeo, matBrass));
  lidBezel.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidBezel);
  lidBezelGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rNeck * 1.08, 0.018 * S],
    [L.rNeck * 1.02, L.lidDomeH * 0.52],
    [L.rNeck * 0.72, L.lidDomeH * 0.86],
    [L.rNeck * 0.34, L.lidDomeH * 0.98],
    [0, L.lidDomeH]
  ], radialSegs, null, 34);
  const lidDome = markNamedPart(makeMesh('jar_lid_dome', lidDomeGeo, matCeramic));
  lidDome.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const corkGasketGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rNeck * 0.86, -0.018 * S],
    [L.rNeck * 0.92, -0.002 * S],
    [0, -0.002 * S]
  ], lodSeg(18, 12));
  const corkGasket = makeMesh('jar_lid_cork_gasket', corkGasketGeo, matCork, false);
  corkGasket.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(corkGasket);
  corkGasketGeo.dispose();

  const ventGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.010 * S, 8);
  const rVentRing = L.rNeck * 0.58;
  for (let vIdx = 0; vIdx < 6; vIdx++) {
    const vAng = (vIdx * Math.PI) / 3;
    const vx = Math.sin(vAng) * rVentRing;
    const vz = Math.cos(vAng) * rVentRing;
    const vent = makeMesh(`jar_lid_vent_${vIdx + 1}`, ventGeo, matIron, false);
    vent.position.set(vx, L.lidDomeH * 0.84, L.lidCenterZ + vz);
    vent.rotation.set(Math.cos(vAng) * 0.42, 0, -Math.sin(vAng) * 0.42);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.013 * S, L.finialH * 0.30],
    [0.021 * S, L.finialH * 0.62],
    [0.014 * S, L.finialH * 0.86],
    [0.004 * S, L.finialH],
    [0, L.finialH]
  ], lodSeg(16, 10));
  const finial = markNamedPart(makeMesh('jar_lid_finial', finialGeo, matBrass));
  finial.position.set(0, L.lidDomeH - 0.006 * S, L.lidCenterZ);
  lidOffset.add(finial);
  finialGeo.dispose();

  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const latchTab = makeMesh('jar_lid_latch_tab', latchTabGeo, matBrass);
  latchTab.position.set(0, -0.008 * S, L.lidCenterZ + L.rNeck * 1.19);
  lidOffset.add(latchTab);
  latchTabGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.liquidTopY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.finialH - 0.006 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_leech_jar_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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