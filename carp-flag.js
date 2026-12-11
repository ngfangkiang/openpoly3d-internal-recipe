// Asset: carp_flag | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese Koinobori festival carp streamer pole with spinning Yaguruma pinwheel,
// skinned 3D carp windsocks, octagonal stone plinth, and optional illuminated Chochin lantern.

export const meta = {
  id: 'carp_flag',
  name: 'Festival Carp Flag',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wind_animated', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['holiday', 'festival', 'japanese', 'koinobori', 'carp', 'flag', 'banner', 'lantern', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above the golden kagutama finial for attaching festive bird or charm props',
    slot_1: 'Stone plinth corner deck for placing festival offerings or small lanterns',
    slot_2: 'Mid-pole brass cleat ring for hanging additional paper talismans or banners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'traditional_festival',
      options: ['traditional_festival', 'sakura_spring', 'gold_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    carpCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasLanternStand: {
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
      label: 'Traditional Trio Koinobori',
      values: { colorway: 'traditional_festival', accentColor: '', poleHeight: 3.2, carpCount: 3, hasLanternStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sakura Banner',
      values: { colorway: 'sakura_spring', accentColor: '', poleHeight: 2.4, carpCount: 1, hasLanternStand: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Imperial Pole',
      values: { colorway: 'gold_imperial', accentColor: '', poleHeight: 4.0, carpCount: 3, hasLanternStand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Festival Night',
      values: { colorway: 'traditional_festival', accentColor: '#FF9E2C', poleHeight: 3.4, carpCount: 2, hasLanternStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Sakura Streamers',
      values: { colorway: 'sakura_spring', accentColor: '#FF5C8A', poleHeight: 3.0, carpCount: 2, hasLanternStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'paper_chochin_lantern',
    'bamboo_festival_arch',
    'shrine_offering_box',
    'folded_origami_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['traditional_festival', 'sakura_spring', 'gold_imperial'], 'traditional_festival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.4, 4.0, 3.2);
  const carpCount = clampInt(options.carpCount, 1, 3, 3);
  const hasLanternStand = options.hasLanternStand !== undefined ? Boolean(options.hasLanternStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, carpCount, hasLanternStand, nightMode, scale: scaleVal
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
    traditional_festival: {
      stone: '#7D848F',
      wood: '#8F643A',
      darkWood: '#52341E',
      brass: '#DFA844',
      iron: '#3B424D',
      carp1: '#26344A',
      carp2: '#D9434E',
      carp3: '#2E7CC9',
      ribbon: '#F6E8C8',
      fin: '#F2B84B',
      lantern: '#FFF1D0',
      glow: '#FF9E2C'
    },
    sakura_spring: {
      stone: '#8B8E99',
      wood: '#9E734B',
      darkWood: '#5E3D28',
      brass: '#E4B85B',
      iron: '#454C57',
      carp1: '#D95375',
      carp2: '#F28CA6',
      carp3: '#4EA699',
      ribbon: '#FFF5F7',
      fin: '#F7D08A',
      lantern: '#FFE8EE',
      glow: '#FF7AA2'
    },
    gold_imperial: {
      stone: '#70757F',
      wood: '#7A4F2B',
      darkWood: '#422816',
      brass: '#F0BC42',
      iron: '#2F343D',
      carp1: '#B82935',
      carp2: '#E39D2E',
      carp3: '#2B6E59',
      ribbon: '#FFF3D6',
      fin: '#FFE082',
      lantern: '#FFF4D4',
      glow: '#FFB340'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.traditional_festival;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.22 * S;
  const plinthR = 0.34 * S;
  const collarH = 0.26 * S;
  const poleH = poleHeight * S;
  const rPoleBase = 0.056 * S;
  const rPoleTop = 0.036 * S;
  const rFinial = 0.105 * S;
  const pinwheelY = poleH - 0.14 * S;
  const rPinwheel = 0.26 * S;
  const fukinagashiY = poleH - 0.38 * S;
  const carpTopY = poleH - 0.66 * S;
  const carpStepY = 0.46 * S;
  const lanternArmY = Math.max(plinthH + collarH + 0.92 * S, poleH * 0.46);
  const lanternArmLen = 0.48 * S;
  const rLantern = 0.145 * S;
  const lanternH = 0.36 * S;

  const L = strictLayout({
    S, plinthH, plinthR, collarH, poleH, rPoleBase, rPoleTop,
    rFinial, pinwheelY, rPinwheel, fukinagashiY, carpTopY, carpStepY,
    lanternArmY, lanternArmLen, rLantern, lanternH, carpCount, hasLanternStand
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBamboo = makeMat('mat_pole_bamboo', 'wood_natural', {
    color: pal.wood, roughness: 0.64, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_trim_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_finial_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_clamp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCarp1 = makeMat('mat_carp_1', 'cloth_accent', {
    color: pal.carp1, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCarp2 = makeMat('mat_carp_2', 'cloth_accent', {
    color: pal.carp2, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCarp3 = makeMat('mat_carp_3', 'cloth_accent', {
    color: pal.carp3, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_ribbon_cream', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matFin = makeMat('mat_carp_fin', 'secondary_trim', {
    color: pal.fin, roughness: 0.68, metalness: 0.05, microKind: 'cloth_fold'
  });
  const matEyeWhite = makeMat('mat_eye_sclera', 'primary_surface', {
    color: '#F8FAFC', roughness: 0.14, metalness: 0.05
  });
  const matEyePupil = makeMat('mat_eye_pupil', 'primary_surface', {
    color: '#181E29', roughness: 0.09, metalness: 0.12
  });
  const matLantern = makeMat('mat_chochin_paper', 'emissive_core', {
    color: pal.lantern, roughness: 0.48, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });
  const matFinialGem = makeMat('mat_finial_gem', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.traditional_festival;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_pole_bamboo) matByName.mat_pole_bamboo.color.set(p.wood);
    if (matByName.mat_trim_wood) matByName.mat_trim_wood.color.set(p.darkWood);
    if (matByName.mat_finial_brass) matByName.mat_finial_brass.color.set(p.brass);
    if (matByName.mat_clamp_iron) matByName.mat_clamp_iron.color.set(p.iron);
    if (matByName.mat_carp_1) matByName.mat_carp_1.color.set(p.carp1);
    if (matByName.mat_carp_2) matByName.mat_carp_2.color.set(p.carp2);
    if (matByName.mat_carp_3) matByName.mat_carp_3.color.set(p.carp3);
    if (matByName.mat_ribbon_cream) matByName.mat_ribbon_cream.color.set(p.ribbon);
    if (matByName.mat_carp_fin) matByName.mat_carp_fin.color.set(p.fin);
    if (matByName.mat_chochin_paper) {
      matByName.mat_chochin_paper.color.set(p.lantern);
      setDayEmissive(matByName.mat_chochin_paper, gHex, 0.14);
      setNightEmissive(matByName.mat_chochin_paper, gHex, 1.4);
    }
    if (matByName.mat_finial_gem) {
      matByName.mat_finial_gem.color.set(gHex);
      setDayEmissive(matByName.mat_finial_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_finial_gem, gHex, 1.25);
    }
  });

  // 1. Octagonal Stone Plinth & Timber Anchor Collar
  const makeOctPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthR), L.plinthH * 0.62, 0.018 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthLower = markNamedPart(makeMesh('plinth_stone_base', plinthLowerGeo, matStone));
  plinthLower.position.set(0, L.plinthH * 0.31, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthR * 0.78), L.plinthH * 0.42, 0.014 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const plinthUpper = makeMesh('plinth_stone_cap', plinthUpperGeo, matStone);
  plinthUpper.position.set(0, L.plinthH * 0.79, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const collarProfile = [
    [0, 0],
    [0.145 * S, 0],
    [0.138 * S, L.collarH * 0.25],
    [0.105 * S, L.collarH * 0.68],
    [0.088 * S, L.collarH * 0.94],
    [0.074 * S, L.collarH],
    [0, L.collarH]
  ];
  const collarGeo = makeLatheProfile(collarProfile, lodSeg(16, 10));
  const collarMesh = markNamedPart(makeMesh('pole_timber_collar', collarGeo, matDarkWood));
  collarMesh.position.set(0, L.plinthH - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [bIdx, yFrac, rBand] of [[1, 0.22, 0.142 * S], [2, 0.74, 0.104 * S]]) {
    const bandGeo = new THREE.TorusGeometry(rBand, 0.013 * S, 8, lodSeg(18, 12));
    const band = makeMesh(`collar_iron_band_${bIdx}`, bandGeo, matIron);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, L.plinthH - 0.015 * S + L.collarH * yFrac, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri / 4) * Math.PI * 2 + Math.PI / 4;
      const riv = makeMesh(`collar_rivet_${bIdx}_${ri}`, rivetGeo, matBrass);
      riv.position.set(
        Math.cos(ang) * (rBand + 0.008 * S),
        L.plinthH - 0.015 * S + L.collarH * yFrac,
        Math.sin(ang) * (rBand + 0.008 * S)
      );
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  for (const [pi, px, pz, rPeb] of [[1, -0.27, 0.22, 0.058], [2, 0.28, 0.19, 0.048], [3, -0.22, -0.26, 0.052]]) {
    const pebGeo = makeSmoothBlob(rPeb * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.92, seed: 11 + pi * 5 });
    const peb = makeMesh(`plinth_pebble_${pi}`, pebGeo, matStone);
    peb.position.set(px * S, rPeb * S * 0.48, pz * S);
    peb.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  // 2. Segmented Bamboo Flagpole & Halyard Hardware
  const nodeCount = 7;
  const polePts = [[0, L.plinthH * 0.5], [L.rPoleBase, L.plinthH * 0.5]];
  for (let i = 1; i <= nodeCount; i++) {
    const t = i / nodeCount;
    const yNode = L.plinthH * 0.5 + (L.poleH - L.plinthH * 0.5) * t;
    const rHere = L.rPoleBase + (L.rPoleTop - L.rPoleBase) * t;
    if (i < nodeCount) {
      polePts.push([rHere, yNode - 0.022 * S]);
      polePts.push([rHere * 1.13, yNode]);
      polePts.push([rHere, yNode + 0.022 * S]);
    } else {
      polePts.push([rHere, L.poleH]);
      polePts.push([0, L.poleH]);
    }
  }
  const poleGeo = makeLatheProfile(polePts, lodSeg(14, 10));
  const poleMesh = markNamedPart(makeMesh('bamboo_flagpole', poleGeo, matBamboo));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const cleatY = L.plinthH + L.collarH + 0.52 * S;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.12 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const cleatMesh = markNamedPart(makeMesh('pole_halyard_cleat', cleatGeo, matBrass));
  cleatMesh.position.set(0, cleatY, L.rPoleBase + 0.018 * S);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const halyardGeo = makeTaperedTube(
    [
      [0, cleatY, L.rPoleBase + 0.032 * S],
      [0.018 * S, (cleatY + L.fukinagashiY) * 0.5, L.rPoleBase + 0.024 * S],
      [0, L.pinwheelY - 0.05 * S, L.rPoleTop + 0.026 * S]
    ],
    0.0085 * S, lodSeg(12, 8), 6
  );
  const halyardMesh = makeMesh('pole_halyard_rope', halyardGeo, matRibbon, false);
  animGroup.add(halyardMesh);
  halyardGeo.dispose();

  // 3. Golden Kagutama Finial & Spinning Yaguruma Pinwheel
  const finialProfile = [
    [0, 0],
    [L.rPoleTop * 1.28, 0],
    [L.rPoleTop * 1.48, 0.045 * S],
    [L.rPoleTop * 0.92, 0.088 * S],
    [L.rFinial * 0.92, 0.145 * S],
    [L.rFinial, 0.205 * S],
    [L.rFinial * 0.78, 0.275 * S],
    [L.rPoleTop * 0.52, 0.325 * S],
    [0.012 * S, 0.425 * S],
    [0, 0.44 * S]
  ];
  const finialGeo = makeLatheProfile(finialProfile, lodSeg(16, 10));
  const finialMesh = markNamedPart(makeMesh('finial_kagutama_orb', finialGeo, matBrass));
  finialMesh.position.set(0, L.poleH - 0.018 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const gemRingGeo = new THREE.TorusGeometry(L.rFinial * 0.99, 0.015 * S, 8, lodSeg(18, 12));
  const gemRing = makeMesh('finial_glow_band', gemRingGeo, matFinialGem, false);
  gemRing.rotation.x = Math.PI / 2;
  gemRing.position.set(0, L.poleH - 0.018 * S + 0.205 * S, 0);
  animGroup.add(gemRing);
  gemRingGeo.dispose();

  const axleZ = L.rPoleTop + 0.068 * S;
  makeStrutBetween('pinwheel_axle_strut', [0, L.pinwheelY, -0.02 * S], [0, L.pinwheelY, axleZ], 0.016 * S, matBrass, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });

  const pinwheelPivot = markNamedPart(mountPivotAtLocal('pinwheel_pivot', animGroup, [0, L.pinwheelY, axleZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'z' }
  }));

  const wheelHubGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.044 * S, 0.018 * S, 2, 2.2);
  const wheelHub = makeMesh('yaguruma_hub', wheelHubGeo, matBrass);
  pinwheelPivot.add(wheelHub);
  wheelHubGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rPinwheel * 0.72, 0.014 * S, 8, lodSeg(22, 14));
  const wheelRim = makeMesh('yaguruma_rim', wheelRimGeo, matBrass);
  pinwheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.014 * S, 0.075 * S], [0, 0.11 * S], [-0.014 * S, 0.075 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let si = 0; si < 6; si++) {
    const ang = (si / 6) * Math.PI * 2;
    const dx = Math.cos(ang);
    const dy = Math.sin(ang);
    makeStrutBetween(
      `yaguruma_spoke_${si}`,
      [0, 0, 0],
      [dx * L.rPinwheel * 0.88, dy * L.rPinwheel * 0.88, 0],
      0.009 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: pinwheelPivot }
    );
    const blade = makeMesh(`yaguruma_vane_${si}`, arrowGeo, si % 2 === 0 ? matFin : matCarp2);
    blade.position.set(dx * L.rPinwheel * 0.74, dy * L.rPinwheel * 0.74, 0);
    blade.rotation.z = ang - Math.PI / 2;
    pinwheelPivot.add(blade);
  }
  arrowGeo.dispose();

  // 4. Top Fukinagashi Windsock Streamer
  const fukiAnchor = makeGroup('fukinagashi_anchor');
  fukiAnchor.position.set(L.rPoleTop + 0.11 * S, L.fukinagashiY, 0);
  animGroup.add(fukiAnchor);

  const fukiRingGeo = new THREE.TorusGeometry(L.rPoleTop + 0.016 * S, 0.010 * S, 6, 14);
  const fukiRing = makeMesh('fukinagashi_swivel_ring', fukiRingGeo, matBrass);
  fukiRing.rotation.x = Math.PI / 2;
  fukiRing.position.set(0, L.fukinagashiY, 0);
  animGroup.add(fukiRing);
  fukiRingGeo.dispose();

  const fukiMouthR = 0.068 * S;
  const fukiLen = 0.78 * S;
  makeStrutBetween('fuki_bridle_top', [L.rPoleTop + 0.01 * S, L.fukinagashiY, 0], [L.rPoleTop + 0.11 * S, L.fukinagashiY + fukiMouthR * 0.82, 0], 0.006 * S, matRibbon, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });
  makeStrutBetween('fuki_bridle_bot', [L.rPoleTop + 0.01 * S, L.fukinagashiY, 0], [L.rPoleTop + 0.11 * S, L.fukinagashiY - fukiMouthR * 0.82, 0], 0.006 * S, matRibbon, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });

  const fukiGeo = makeLoftSurface(
    [
      [0, 0, 0],
      [fukiLen * 0.35, -0.02 * S, 0.03 * S],
      [fukiLen * 0.70, -0.05 * S, -0.025 * S],
      [fukiLen, -0.09 * S, 0.02 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: fukiMouthR, scaleY: fukiMouthR },
      { t: 0.45, profile: 'circle', scaleX: fukiMouthR * 0.74, scaleY: fukiMouthR * 0.68 },
      { t: 1.0, profile: 'circle', scaleX: fukiMouthR * 0.38, scaleY: fukiMouthR * 0.32 }
    ],
    { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
  );
  const fukiRig = bindAutoSkinByAxis('fukinagashi_windsock', fukiGeo, matRibbon, {
    boneCount: 3, bonePrefix: 'flag_fuki', axis: 'x', pinRoot: true, parent: fukiAnchor
  });
  markNamedPart(fukiRig.mesh);
  fukiGeo.dispose();

  const fukiHoopGeo = new THREE.TorusGeometry(fukiMouthR, 0.009 * S, 6, 14);
  const fukiHoop = makeMesh('fukinagashi_mouth_hoop', fukiHoopGeo, matBrass);
  fukiHoop.rotation.y = Math.PI / 2;
  fukiRig.bones[0].add(fukiHoop);
  fukiHoopGeo.dispose();

  // 5. Sculpted 3D Koinobori Carp Streamers (1..3 based on carpCount)
  const carpConfigs = [
    { name: 'magoi', len: 1.12 * S, rBody: 0.148 * S, mat: matCarp1, finMat: matFin, zWave: 0.055 * S },
    { name: 'higoi', len: 0.94 * S, rBody: 0.126 * S, mat: matCarp2, finMat: matRibbon, zWave: -0.048 * S },
    { name: 'kogoi', len: 0.78 * S, rBody: 0.106 * S, mat: matCarp3, finMat: matFin, zWave: 0.042 * S }
  ];

  const eyeScleraGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const eyePupilGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  for (let ci = 0; ci < L.carpCount; ci++) {
    const cfg = carpConfigs[ci];
    const yCarp = L.carpTopY - ci * L.carpStepY;
    const poleFrac = clamp((yCarp - L.plinthH * 0.5) / (L.poleH - L.plinthH * 0.5), 0, 1, 0.6);
    const rPoleHere = L.rPoleBase + (L.rPoleTop - L.rPoleBase) * poleFrac;
    const xStart = rPoleHere + 0.13 * S;
    const rMouth = cfg.rBody * 0.66;

    const swivelGeo = new THREE.TorusGeometry(rPoleHere + 0.016 * S, 0.010 * S, 6, 14);
    const swivel = makeMesh(`carp_${ci + 1}_swivel`, swivelGeo, matBrass);
    swivel.rotation.x = Math.PI / 2;
    swivel.position.set(0, yCarp, 0);
    animGroup.add(swivel);
    swivelGeo.dispose();

    makeStrutBetween(
      `carp_${ci + 1}_bridle_top`,
      [rPoleHere + 0.012 * S, yCarp, 0],
      [xStart, yCarp + rMouth * 0.85, 0],
      0.0065 * S, matRibbon, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `carp_${ci + 1}_bridle_bot`,
      [rPoleHere + 0.012 * S, yCarp, 0],
      [xStart, yCarp - rMouth * 0.85, 0],
      0.0065 * S, matRibbon, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
    );

    const carpAnchor = makeGroup(`carp_${ci + 1}_anchor`);
    carpAnchor.position.set(xStart, yCarp, 0);
    animGroup.add(carpAnchor);

    const carpBodyGeo = makeLoftSurface(
      [
        [0, 0, 0],
        [cfg.len * 0.24, 0.012 * S, cfg.zWave * 0.55],
        [cfg.len * 0.56, -0.022 * S, -cfg.zWave * 0.65],
        [cfg.len * 0.84, -0.056 * S, cfg.zWave * 0.45],
        [cfg.len, -0.072 * S, cfg.zWave * 0.85]
      ],
      [
        { t: 0.0, profile: 'circle', scaleX: rMouth, scaleY: rMouth * 0.92 },
        { t: 0.22, profile: 'circle', scaleX: cfg.rBody * 1.18, scaleY: cfg.rBody * 0.78 },
        { t: 0.52, profile: 'circle', scaleX: cfg.rBody * 0.96, scaleY: cfg.rBody * 0.62 },
        { t: 0.82, profile: 'circle', scaleX: cfg.rBody * 0.38, scaleY: cfg.rBody * 0.26 },
        { t: 1.0, profile: 'circle', scaleX: cfg.rBody * 0.76, scaleY: cfg.rBody * 0.16 }
      ],
      { tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(14, 10), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const carpRig = bindAutoSkinByAxis(`flag_carp_${ci + 1}_body`, carpBodyGeo, cfg.mat, {
      boneCount: 3, bonePrefix: `flag_carp_${ci + 1}`, axis: 'x', pinRoot: true, parent: carpAnchor
    });
    markNamedPart(carpRig.mesh);
    carpBodyGeo.dispose();

    const mouthHoopGeo = new THREE.TorusGeometry(rMouth, 0.011 * S, 8, lodSeg(16, 10));
    const mouthHoop = makeMesh(`carp_${ci + 1}_mouth_hoop`, mouthHoopGeo, matBrass);
    mouthHoop.rotation.y = Math.PI / 2;
    carpRig.bones[0].add(mouthHoop);
    mouthHoopGeo.dispose();

    const eyeScale = cfg.rBody / (0.148 * S);
    for (const sz of [-1, 1]) {
      const eyeSclera = makeMesh(`carp_${ci + 1}_eye_${sz > 0 ? 'f' : 'b'}`, eyeScleraGeo, matEyeWhite, false);
      eyeSclera.scale.set(eyeScale, eyeScale, eyeScale * 0.72);
      eyeSclera.position.set(cfg.len * 0.14, cfg.rBody * 0.26, sz * (cfg.rBody * 0.74));
      carpRig.bones[0].add(eyeSclera);

      const eyePupil = makeMesh(`carp_${ci + 1}_pupil_${sz > 0 ? 'f' : 'b'}`, eyePupilGeo, matEyePupil, false);
      eyePupil.scale.set(eyeScale, eyeScale, eyeScale * 0.72);
      eyePupil.position.set(cfg.len * 0.132, cfg.rBody * 0.26, sz * (cfg.rBody * 0.74 + 0.014 * S * eyeScale));
      carpRig.bones[0].add(eyePupil);
    }

    const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0],
        [cfg.len * 0.34, -0.01 * S],
        [cfg.len * 0.28, cfg.rBody * 0.72],
        [cfg.len * 0.06, cfg.rBody * 0.56]
      ],
      0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
    ));
    const dorsalFin = makeMesh(`carp_${ci + 1}_dorsal_fin`, dorsalGeo, cfg.finMat);
    dorsalFin.position.set(cfg.len * 0.22, cfg.rBody * 0.92, 0);
    carpRig.bones[0].add(dorsalFin);
    dorsalGeo.dispose();

    const pectGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0],
        [cfg.len * 0.18, -cfg.rBody * 0.34],
        [cfg.len * 0.06, -cfg.rBody * 0.46],
        [-0.01 * S, -cfg.rBody * 0.14]
      ],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const sz of [-1, 1]) {
      const pect = makeMesh(`carp_${ci + 1}_pectoral_${sz > 0 ? 'f' : 'b'}`, pectGeo, cfg.finMat);
      pect.position.set(cfg.len * 0.24, -cfg.rBody * 0.38, sz * cfg.rBody * 0.68);
      pect.rotation.x = sz * 0.38;
      carpRig.bones[0].add(pect);
    }
    pectGeo.dispose();

    const tailLobeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0],
        [cfg.len * 0.18, cfg.rBody * 0.68],
        [cfg.len * 0.07, 0.01 * S],
        [cfg.len * 0.18, -cfg.rBody * 0.68],
        [0, -cfg.rBody * 0.24]
      ],
      0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const tailFin = makeMesh(`carp_${ci + 1}_tail_fin`, tailLobeGeo, cfg.finMat);
    tailFin.position.set(-0.02 * S, 0, 0);
    carpRig.tipBone.add(tailFin);
    tailLobeGeo.dispose();
  }
  eyeScleraGeo.dispose();
  eyePupilGeo.dispose();

  // 6. Optional Chochin Lantern Bracket & Festival Plaque (Hero Asymmetry on -X)
  if (L.hasLanternStand) {
    const armTipX = -L.lanternArmLen;
    const armGeo = makeTaperedTube(
      [
        [0.01 * S, L.lanternArmY, 0],
        [armTipX * 0.55, L.lanternArmY + 0.04 * S, 0],
        [armTipX, L.lanternArmY + 0.015 * S, 0]
      ],
      [0.026 * S, 0.022 * S, 0.018 * S], lodSeg(10, 8), 8
    );
    const armMesh = markNamedPart(makeMesh('lantern_timber_arm', armGeo, matDarkWood));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_knee_brace',
      [-0.015 * S, L.lanternArmY - 0.26 * S, 0],
      [armTipX * 0.62, L.lanternArmY + 0.018 * S, 0],
      0.015 * S, matDarkWood, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const armCollarGeo = new THREE.TorusGeometry(L.rPoleBase * 1.04, 0.012 * S, 6, 14);
    const armCollar = makeMesh('lantern_arm_collar', armCollarGeo, matIron);
    armCollar.rotation.x = Math.PI / 2;
    armCollar.position.set(0, L.lanternArmY, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const lanternTopY = L.lanternArmY - 0.11 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [armTipX, L.lanternArmY + 0.012 * S, 0],
      [armTipX, lanternTopY, 0],
      0.008 * S, matBrass, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternPts = [[0, 0], [L.rLantern * 0.54, 0]];
    const ribSteps = 6;
    for (let i = 0; i <= ribSteps; i++) {
      const u = i / ribSteps;
      const y = u * L.lanternH;
      const bulge = Math.sin(u * Math.PI);
      const rBase = L.rLantern * (0.54 + 0.46 * bulge);
      lanternPts.push([rBase, y]);
      if (i < ribSteps) {
        const uMid = (i + 0.5) / ribSteps;
        const rMid = L.rLantern * (0.54 + 0.46 * Math.sin(uMid * Math.PI)) * 1.05;
        lanternPts.push([rMid, uMid * L.lanternH]);
      }
    }
    lanternPts.push([0, L.lanternH]);

    const lanternGeo = makeLatheProfile(lanternPts, lodSeg(18, 12));
    const lanternMesh = markNamedPart(makeMesh('festival_chochin_lantern', lanternGeo, matLantern));
    lanternMesh.position.set(armTipX, lanternTopY - L.lanternH, 0);
    animGroup.add(lanternMesh);
    lanternGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.62, 0], [L.rLantern * 0.58, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(14, 10));
    const topCap = makeMesh('lantern_cap_top', capGeo, matDarkWood);
    topCap.position.set(armTipX, lanternTopY - 0.012 * S, 0);
    animGroup.add(topCap);

    const botCap = makeMesh('lantern_cap_bottom', capGeo, matDarkWood);
    botCap.position.set(armTipX, lanternTopY - L.lanternH - 0.02 * S, 0);
    animGroup.add(botCap);
    capGeo.dispose();

    const tasselGeo = makeTaperedTube(
      [
        [armTipX, lanternTopY - L.lanternH - 0.015 * S, 0],
        [armTipX + 0.012 * S, lanternTopY - L.lanternH - 0.14 * S, 0.01 * S]
      ],
      [0.018 * S, 0.008 * S], 6, 8
    );
    const tassel = makeMesh('lantern_tassel', tasselGeo, matCarp2, false);
    animGroup.add(tassel);
    tasselGeo.dispose();

    const plaqueW = 0.24 * S;
    const plaqueH = 0.34 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026 * S, 0.008 * S, 1, 2.6));
    const plaqueMesh = markNamedPart(makeMesh('festival_wood_plaque', plaqueGeo, matDarkWood));
    plaqueMesh.position.set(armTipX * 0.44, L.lanternArmY - 0.42 * S, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    makeStrutBetween(
      'plaque_mount_rod',
      [armTipX * 0.44, L.lanternArmY - 0.16 * S, 0],
      [armTipX * 0.44, L.lanternArmY - 0.25 * S, 0],
      0.008 * S, matBrass, { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
    );

    const matPlaqueDecal = makeCanvasDecal('mat_festival_plaque_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
        bgColor: '#FFF4DC',
        primaryColor: '#C93B4B',
        accentColor: '#D4A24C'
      });
      ctx2d.fillStyle = '#26344A';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KOI', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.06 });

    mountSurfaceDecal('plaque_crest_front', plaqueMesh, matPlaqueDecal, [plaqueW * 0.82, plaqueH * 0.82], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('plaque_crest_back', plaqueMesh, matPlaqueDecal, [plaqueW * 0.82, plaqueH * 0.82], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleH + 0.43 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.22 * S, L.plinthH, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, cleatY, L.rPoleBase + 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLower, plinthUpper, collarMesh], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, finialMesh], {
    name: 'col_pole_shaft',
    type: 'capsule',
    axis: 'y',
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