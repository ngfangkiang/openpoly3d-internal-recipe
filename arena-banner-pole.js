// Asset: arena_banner_pole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'arena_banner_pole',
  name: 'Arena Banner Pole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'wind_sway_cloth', 'customizable_colorway'],
  sceneTags: ['arena', 'banner', 'flag', 'tournament', 'signage', 'medieval', 'gladiator', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level focal point in front of the plinth for arena trophies or floor markers',
    top_stack: 'Finial apex anchor for status VFX, pennant sparks, or floating arena signifiers',
    slot_1: 'Front stone plinth ledge for small offerings, scrolls, or torches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gladiator',
      options: ['crimson_gladiator', 'cobalt_champion', 'emerald_warden']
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
      max: 4.2,
      step: 0.2
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'imperial_shield', 'double_pennant']
    },
    hasSideBraziers: {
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
      label: 'Crimson Gladiator Banner',
      values: { colorway: 'crimson_gladiator', accentColor: '', poleHeight: 3.2, bannerStyle: 'swallowtail', hasSideBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Shield Standard',
      values: { colorway: 'cobalt_champion', accentColor: '', poleHeight: 2.4, bannerStyle: 'imperial_shield', hasSideBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Warden Tournament Standard',
      values: { colorway: 'emerald_warden', accentColor: '', poleHeight: 4.2, bannerStyle: 'double_pennant', hasSideBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Ember Standard',
      values: { colorway: 'crimson_gladiator', accentColor: '#FF9E2C', poleHeight: 3.4, bannerStyle: 'swallowtail', hasSideBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Pennant Arena Marker',
      values: { colorway: 'cobalt_champion', accentColor: '#00E5FF', poleHeight: 3.0, bannerStyle: 'double_pennant', hasSideBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_iron_brazier',
    'wooden_weapon_rack',
    'tournament_score_board',
    'gladiator_trophy_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    makeGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeDiamondBlade, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gladiator', 'cobalt_champion', 'emerald_warden'], 'crimson_gladiator');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.4, 4.2, 3.2);
  const bannerStyle = pick(options.bannerStyle, ['swallowtail', 'imperial_shield', 'double_pennant'], 'swallowtail');
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, bannerStyle, hasSideBraziers, nightMode, scale: scaleVal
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
    crimson_gladiator: {
      stone: '#7C828C', wood: '#7D4F2A', iron: '#3A414A', brass: '#D4A24C',
      cloth: '#C93B4B', trimCloth: '#FFF3DA', glow: '#FF9E2C', title: 'ARENA'
    },
    cobalt_champion: {
      stone: '#757E8C', wood: '#6B482C', iron: '#363E4B', brass: '#D9AE59',
      cloth: '#2F6FD6', trimCloth: '#EEF5FB', glow: '#00E5FF', title: 'CHAMPION'
    },
    emerald_warden: {
      stone: '#78847E', wood: '#6E4A28', iron: '#3A433E', brass: '#CCA04A',
      cloth: '#3B8C5A', trimCloth: '#FFF6E5', glow: '#3FB950', title: 'WARDEN'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gladiator;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalPoleH = poleHeight * S;
  const plinthBaseH = 0.22 * S;
  const plinthUpperH = 0.16 * S;
  const plinthH = plinthBaseH + plinthUpperH;
  const rPlinth = 0.40 * S;
  const rPlinthUpper = 0.29 * S;
  const rPole = 0.056 * S;
  const rPoleTop = 0.044 * S;
  const finialH = 0.44 * S;
  const poleTopY = totalPoleH - finialH;
  const crossbarY = poleTopY - 0.18 * S;
  const crossbarZ = rPole + 0.042 * S;
  const rCrossbar = 0.032 * S;
  const bannerW = (bannerStyle === 'imperial_shield' ? 0.84 : 0.78) * S;
  const crossbarW = (bannerStyle === 'double_pennant' ? 1.48 : 1.06) * S;
  const bannerTopY = crossbarY - 0.085 * S;
  const bannerH = clamp((crossbarY - plinthH) * 0.62, 1.05 * S, 1.95 * S, 1.45 * S);
  const beaconY = poleTopY + 0.14 * S;
  const brazierY = plinthH + (crossbarY - plinthH) * 0.56;
  const brazierOutX = bannerW * 0.5 + 0.28 * S;
  const rBrazier = 0.13 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalPoleH, plinthBaseH, plinthUpperH, plinthH,
    rPlinth, rPlinthUpper, rPole, rPoleTop,
    finialH, poleTopY, crossbarY, crossbarZ, rCrossbar,
    bannerW, crossbarW, bannerTopY, bannerH,
    beaconY, brazierY, brazierOutX, rBrazier, smoothness
  });

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matTrimCloth = makeMat('mat_arena_trim_cloth', 'secondary_trim', {
    color: pal.trimCloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gladiator;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_arena_trim_cloth) matByName.mat_arena_trim_cloth.color.set(p.trimCloth);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Forged Collar
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthBaseH * 0.72],
    [L.rPlinth * 0.90, L.plinthBaseH],
    [0, L.plinthBaseH]
  ], 8));
  const plinthLower = markNamedPart(makeMesh('plinth_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthBaseH - 0.015 * S],
    [L.rPlinthUpper, L.plinthBaseH - 0.015 * S],
    [L.rPlinthUpper * 0.96, L.plinthH - 0.03 * S],
    [L.rPlinthUpper * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.11 * S, 0.014 * S, 2, L.smoothness));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const dist = L.rPlinth * 0.78;
    const cb = makeMesh(`plinth_corner_${i + 1}`, cornerBlockGeo, matIron);
    cb.position.set(Math.cos(ang) * dist, L.plinthBaseH + 0.028 * S, Math.sin(ang) * dist);
    cb.rotation.y = -ang + (rand() - 0.5) * 0.04;
    animGroup.add(cb);
  }
  cornerBlockGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rPole * 2.15, L.plinthH - 0.02 * S],
    [L.rPole * 2.05, L.plinthH + 0.05 * S],
    [L.rPole * 1.55, L.plinthH + 0.14 * S],
    [L.rPole * 1.38, L.plinthH + 0.22 * S],
    [0, L.plinthH + 0.22 * S]
  ], 12));
  const plinthCollar = markNamedPart(makeMesh('plinth_iron_collar', collarGeo, matIron));
  animGroup.add(plinthCollar);
  collarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, 0.055 * S],
    [0.03 * S, 0.20 * S],
    [0, 0.20 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matIron);
    buttress.position.set(Math.cos(ang) * (L.rPole * 0.95), L.plinthH - 0.012 * S, Math.sin(ang) * (L.rPole * 0.95));
    buttress.rotation.y = -ang;
    animGroup.add(buttress);

    const rAng = ang + Math.PI / 4;
    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(rAng) * (L.rPole * 1.78), L.plinthH + 0.095 * S, Math.sin(rAng) * (L.rPole * 1.78));
    animGroup.add(rivet);
  }
  buttressGeo.dispose();

  // Front Plinth Heraldic Plaque + 512px Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.04 * S, 0.010 * S, 2, L.smoothness));
  const plinthPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  plinthPlaque.position.set(0, L.plinthBaseH * 0.56, L.rPlinth * 0.91);
  animGroup.add(plinthPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2E2318',
      primaryColor: pal.cloth,
      accentColor: pal.brass
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.52, w - 64);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('plinth_plaque_decal', plinthPlaque, matPlaqueDecal, [0.24 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Main Sculpted Pole Shaft, Reinforcement Bands & Back Shield
  const shaftMidY = L.plinthH + (L.poleTopY - L.plinthH) * 0.5;
  const shaftGeo = makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rPole, L.plinthH - 0.02 * S],
    [L.rPole * 1.03, shaftMidY],
    [L.rPoleTop, L.poleTopY + 0.02 * S],
    [0, L.poleTopY + 0.02 * S]
  ], 14);
  const poleShaft = markNamedPart(makeMesh('pole_shaft', shaftGeo, matWood));
  animGroup.add(poleShaft);
  shaftGeo.dispose();

  const bandFracs = [0.24, 0.52, 0.78];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S],
    [L.rPole * 1.24, -0.042 * S],
    [L.rPole * 1.32, -0.022 * S],
    [L.rPole * 1.32, 0.022 * S],
    [L.rPole * 1.24, 0.042 * S],
    [0, 0.042 * S]
  ], 14));
  for (const [idx, frac] of bandFracs.entries()) {
    const by = L.plinthH + (L.poleTopY - L.plinthH) * frac;
    const band = makeMesh(`pole_band_${idx + 1}`, bandGeo, idx === 1 ? matBrass : matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`pole_band_rivet_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rMesh.position.set(0, by, sz * (L.rPole * 1.30));
      animGroup.add(rMesh);
    }
  }
  bandGeo.dispose();

  // Back-3/4 Focal Accent: Forged Back Crest Shield
  const backShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.10 * S, 0.11 * S],
    [0.10 * S, 0.11 * S],
    [0.09 * S, -0.03 * S],
    [0, -0.14 * S],
    [-0.09 * S, -0.03 * S]
  ], 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const backShield = markNamedPart(makeMesh('pole_back_shield', backShieldGeo, matIron));
  backShield.position.set(0, L.plinthH + (L.poleTopY - L.plinthH) * 0.52, -(L.rPole * 1.22));
  animGroup.add(backShield);
  backShieldGeo.dispose();

  const backBoss = makeMesh('pole_back_boss', new THREE.SphereGeometry(0.036 * S, 10, 8), matBrass);
  backBoss.position.set(0, L.plinthH + (L.poleTopY - L.plinthH) * 0.52, -(L.rPole * 1.48));
  animGroup.add(backBoss);

  // 3. Ornate Finial, Cage Prongs & Arena Beacon Crystal
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleTopY - 0.02 * S],
    [L.rPoleTop * 1.45, L.poleTopY - 0.02 * S],
    [L.rPoleTop * 1.85, L.poleTopY + 0.045 * S],
    [L.rPoleTop * 1.20, L.poleTopY + 0.09 * S],
    [0, L.poleTopY + 0.09 * S]
  ], 12));
  const finialCollar = markNamedPart(makeMesh('finial_collar', finialCollarGeo, matBrass));
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const beaconCore = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.beaconY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('beacon_crystal', crystalGeo, matGlow, false));
  crystalMesh.scale.set(0.88, 1.32, 0.88);
  beaconCore.add(crystalMesh);
  crystalGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const prongGeo = makeTaperedTube([
      [ca * L.rPoleTop * 1.35, L.poleTopY + 0.05 * S, sa * L.rPoleTop * 1.35],
      [ca * 0.11 * S, L.beaconY, sa * 0.11 * S],
      [ca * 0.042 * S, L.beaconY + 0.11 * S, sa * 0.042 * S]
    ], [0.016 * S, 0.013 * S, 0.009 * S], 10, 6);
    const prong = makeMesh(`finial_prong_${i + 1}`, prongGeo, matBrass);
    animGroup.add(prong);
    prongGeo.dispose();
  }

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.24 * S, 0.052 * S, 0.072 * S, 0.026 * S, 0.34));
  const finialSpear = markNamedPart(makeMesh('finial_spear', spearGeo, matBrass));
  finialSpear.position.set(0, L.beaconY + 0.08 * S, 0);
  animGroup.add(finialSpear);
  spearGeo.dispose();

  // 4. Crossbar Hub, Beam, Endcaps & Diagonal Brace Struts
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, L.rPole * 2.6 + 0.06 * S, 0.016 * S, 2, L.smoothness));
  const crossbarHub = markNamedPart(makeMesh('crossbar_hub', hubGeo, matIron));
  crossbarHub.position.set(0, L.crossbarY, L.crossbarZ * 0.45);
  animGroup.add(crossbarHub);
  hubGeo.dispose();

  const beamGeo = makeLatheProfile([
    [0, -L.crossbarW * 0.5],
    [L.rCrossbar, -L.crossbarW * 0.5],
    [L.rCrossbar * 1.12, 0],
    [L.rCrossbar, L.crossbarW * 0.5],
    [0, L.crossbarW * 0.5]
  ], 12);
  const crossbarBeam = markNamedPart(makeMesh('crossbar_beam', beamGeo, matWood));
  crossbarBeam.rotation.z = -Math.PI / 2;
  crossbarBeam.position.set(0, L.crossbarY, L.crossbarZ);
  animGroup.add(crossbarBeam);
  beamGeo.dispose();

  const endcapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.35, 0],
    [L.rCrossbar * 1.60, 0.038 * S],
    [L.rCrossbar * 1.10, 0.085 * S],
    [0, 0.145 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`crossbar_cap_${tag}`, endcapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(sx * (L.crossbarW * 0.5 - 0.012 * S), L.crossbarY, L.crossbarZ);
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${tag}`,
      [sx * (L.rPole * 0.72), L.crossbarY - 0.34 * S, L.rPole * 0.25],
      [sx * (L.crossbarW * 0.34), L.crossbarY - 0.01 * S, L.crossbarZ],
      0.017 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  endcapGeo.dispose();

  // 5. Suspension Rings, Top Rod & Skinned Cloth Banner
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 14);
  for (let i = 0; i < 4; i++) {
    const rx = -L.bannerW * 0.39 + (L.bannerW * 0.78 * i) / 3;
    const ring = makeMesh(`banner_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, L.crossbarY - 0.036 * S, L.crossbarZ);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const topRodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW + 0.05 * S, 0.048 * S, 0.042 * S, 0.012 * S, 2, L.smoothness));
  const bannerTopRod = markNamedPart(makeMesh('banner_top_rod', topRodGeo, matBrass));
  bannerTopRod.position.set(0, L.bannerTopY, L.crossbarZ);
  animGroup.add(bannerTopRod);
  topRodGeo.dispose();

  const bannerAnchor = makeGroup('banner_anchor');
  bannerAnchor.position.set(0, L.bannerTopY - 0.012 * S, L.crossbarZ);
  animGroup.add(bannerAnchor);

  const botRatio = bannerStyle === 'imperial_shield' ? 0.64 : (bannerStyle === 'double_pennant' ? 0.90 : 0.84);
  const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.016 * S, {
    segX: 8,
    segY: 10,
    topWidthRatio: 1.0,
    bottomWidthRatio: botRatio,
    curveZ: 0.045 * S,
    slopeZ: 0.03 * S,
    pleatAmp: 0.018 * S,
    pleatCount: 3,
    centered: false
  });
  const bannerRig = bindAutoSkinByAxis('flag_banner', bannerGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: bannerAnchor,
    shadow: true
  });
  bannerRig.mesh.receiveShadow = false;
  for (const b of bannerRig.bones) {
    registerJoint(b, {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-22, 22], y: [-14, 14], z: [-14, 14] }
    });
  }

  // Sculpted 3D Heraldic Emblem Mounted to Upper-Mid Cloth Bone (Front + Back)
  const crestHost = bannerRig.bones[1] || bannerRig.bones[0];
  const starPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const rad = i % 2 === 0 ? 0.16 * S : 0.072 * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const crestStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.020 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const crestFront = markNamedPart(makeMesh('banner_crest_front', crestStarGeo, matBrass));
  crestFront.position.set(0, -L.bannerH * 0.08, 0.032 * S);
  crestHost.add(crestFront);

  const crestBack = makeMesh('banner_crest_back', crestStarGeo, matBrass);
  crestBack.position.set(0, -L.bannerH * 0.08, -0.022 * S);
  crestHost.add(crestBack);
  crestStarGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const crestGem = makeMesh('banner_crest_gem', crestGemGeo, matGlow, false);
  crestGem.scale.set(1.0, 1.0, 0.55);
  crestGem.position.set(0, -L.bannerH * 0.08, 0.048 * S);
  crestHost.add(crestGem);
  crestGemGeo.dispose();

  // Style-Specific Structure Accents
  const tipHost = bannerRig.tipBone;
  const tipY = bannerRig.tipLocalPos[1];
  const tipZ = bannerRig.tipLocalPos[2] + 0.012 * S;

  if (bannerStyle === 'swallowtail') {
    const tailTabGeo = makeBeveledExtrude([
      [-0.14 * S, 0.03 * S],
      [0.14 * S, 0.03 * S],
      [0.09 * S, -0.26 * S],
      [0, -0.34 * S],
      [-0.09 * S, -0.26 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const tasselGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.036 * S, -0.09 * S], [0.028 * S, -0.14 * S], [0, -0.14 * S]
    ], 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const tab = makeMesh(`banner_tail_${tag}`, tailTabGeo, matTrimCloth);
      tab.position.set(sx * (L.bannerW * 0.24), tipY, tipZ);
      tipHost.add(tab);

      const tassel = makeMesh(`banner_tassel_${tag}`, tasselGeo, matBrass);
      tassel.position.set(sx * (L.bannerW * 0.24), tipY - 0.32 * S, tipZ);
      tipHost.add(tassel);
    }
    tailTabGeo.dispose();
    tasselGeo.dispose();
  } else if (bannerStyle === 'imperial_shield') {
    const weightBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 0.68, 0.044 * S, 0.038 * S, 0.010 * S, 2, L.smoothness));
    const weightBar = markNamedPart(makeMesh('banner_weight_bar', weightBarGeo, matBrass));
    weightBar.position.set(0, tipY, tipZ);
    tipHost.add(weightBar);
    weightBarGeo.dispose();

    const dropGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.20 * S, 0.048 * S, 0.062 * S, 0.024 * S, 0.38));
    const dropMesh = makeMesh('banner_bottom_drop', dropGeo, matBrass);
    dropMesh.rotation.z = Math.PI;
    dropMesh.position.set(0, tipY - 0.015 * S, tipZ);
    tipHost.add(dropMesh);
    dropGeo.dispose();
  } else if (bannerStyle === 'double_pennant') {
    const sidePenGeo = makeSubdividedSheet(0.22 * S, L.bannerH * 0.72, 0.014 * S, {
      segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.32,
      curveZ: 0.03 * S, pleatAmp: 0.010 * S, pleatCount: 2, centered: false
    });
    const smallCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.038 * S, 0.034 * S, 0.008 * S, 2, L.smoothness));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * (L.crossbarW * 0.41);
      const bar = makeMesh(`side_pennant_bar_${tag}`, smallCapGeo, matBrass);
      bar.position.set(px, L.bannerTopY, L.crossbarZ);
      animGroup.add(bar);

      const pen = makeMesh(`side_pennant_${tag}`, sidePenGeo, matTrimCloth);
      pen.receiveShadow = false;
      pen.position.set(px, L.bannerTopY - 0.015 * S, L.crossbarZ);
      animGroup.add(pen);
    }
    sidePenGeo.dispose();
    smallCapGeo.dispose();
  }

  // 6. Optional Twin Side Arena Braziers
  if (hasSideBraziers) {
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.09 * S],
      [0.042 * S, -0.09 * S],
      [L.rBrazier * 0.72, -0.035 * S],
      [L.rBrazier, 0.045 * S],
      [L.rBrazier * 0.88, 0.055 * S],
      [L.rBrazier * 0.72, 0.015 * S],
      [0, 0.015 * S]
    ], 12));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rBrazier * 0.62, 0)));
    const rimGeo = new THREE.TorusGeometry(L.rBrazier * 0.96, 0.013 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube([
        [sx * (L.rPole * 0.80), L.brazierY - 0.14 * S, 0],
        [sx * (L.brazierOutX * 0.56), L.brazierY - 0.09 * S, 0],
        [sx * L.brazierOutX, L.brazierY - 0.075 * S, 0]
      ], [0.022 * S, 0.019 * S, 0.018 * S], 10, 8);
      const arm = makeMesh(`brazier_arm_${tag}`, armGeo, matIron);
      animGroup.add(arm);
      armGeo.dispose();

      makeStrutBetween(
        `brazier_strut_${tag}`,
        [sx * (L.rPole * 0.78), L.brazierY - 0.34 * S, 0],
        [sx * (L.brazierOutX * 0.72), L.brazierY - 0.09 * S, 0],
        0.014 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(sx * L.brazierOutX, L.brazierY, 0);
      animGroup.add(bowl);

      const rim = makeMesh(`brazier_rim_${tag}`, rimGeo, matBrass);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(sx * L.brazierOutX, L.brazierY + 0.048 * S, 0);
      animGroup.add(rim);

      const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
      ember.scale.set(1.0, 0.72, 1.0);
      ember.position.set(sx * L.brazierOutX, L.brazierY + 0.048 * S, 0);
      ember.rotation.set(0.3 * sx, 0.8, 0.2);
      animGroup.add(ember);
    }
    bowlGeo.dispose();
    emberGeo.dispose();
    rimGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.beaconY + 0.32 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinthUpper * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_pole_shaft',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.totalPoleH * 0.5, 0],
    radius: L.rPole * 1.8,
    height: L.totalPoleH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_span',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bannerTopY - L.bannerH * 0.5, L.crossbarZ],
    halfExtents: [L.crossbarW * 0.52, L.bannerH * 0.54, 0.12 * S],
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