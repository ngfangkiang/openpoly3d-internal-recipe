// Asset: arena_flag_stand | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_flag_stand',
  name: 'Arena Flag Stand',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['arena', 'flag', 'banner', 'stand', 'tournament', 'colosseum', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level front approach anchor in front of the arena plinth',
    slot_1: 'Front plinth step ledge for placing trophies, torches, or small offerings',
    top_stack: 'Finial apex anchor for status VFX beacons or victory aura emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_champion',
      options: ['crimson_champion', 'cobalt_vanguard', 'emerald_warden', 'obsidian_eclipse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 3.8,
      step: 0.1
    },
    flagStyle: {
      type: 'select',
      group: 'structure',
      default: 'royal_banner',
      options: ['royal_banner', 'twin_pennant', 'war_standard']
    },
    hasArenaLanterns: {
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
      label: 'Crimson Champion Banner',
      values: {
        colorway: 'crimson_champion',
        accentColor: '',
        poleHeight: 3.1,
        flagStyle: 'royal_banner',
        hasArenaLanterns: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Emerald Pennants',
      values: {
        colorway: 'emerald_warden',
        accentColor: '',
        poleHeight: 2.4,
        flagStyle: 'twin_pennant',
        hasArenaLanterns: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Cobalt War Standard',
      values: {
        colorway: 'cobalt_vanguard',
        accentColor: '',
        poleHeight: 3.8,
        flagStyle: 'war_standard',
        hasArenaLanterns: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Night Arena Beacon',
      values: {
        colorway: 'obsidian_eclipse',
        accentColor: '#00E5FF',
        poleHeight: 3.2,
        flagStyle: 'royal_banner',
        hasArenaLanterns: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Vanguard Twin Pennants',
      values: {
        colorway: 'cobalt_vanguard',
        accentColor: '#FF9E2C',
        poleHeight: 3.0,
        flagStyle: 'twin_pennant',
        hasArenaLanterns: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'arena_trophy_pedestal',
    'colosseum_brazier_pillar',
    'wooden_arena_barricade',
    'tournament_scoreboard_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, bindAutoSkinByAxis,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['crimson_champion', 'cobalt_vanguard', 'emerald_warden', 'obsidian_eclipse'],
    'crimson_champion'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.4, 3.8, 3.1);
  const flagStyle = pick(options.flagStyle, ['royal_banner', 'twin_pennant', 'war_standard'], 'royal_banner');
  const hasArenaLanterns = options.hasArenaLanterns !== undefined ? Boolean(options.hasArenaLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, flagStyle, hasArenaLanterns, nightMode, scale: scaleVal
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
    crimson_champion: {
      stone: '#7A828E', wood: '#8B5A32', iron: '#3A414A', brass: '#D4A24C',
      cloth: '#C93B4B', trim: '#FFF6E5', glow: '#FF9E2C'
    },
    cobalt_vanguard: {
      stone: '#7E8794', wood: '#7D5436', iron: '#363E4A', brass: '#E2B456',
      cloth: '#2F6FD6', trim: '#EEF5FB', glow: '#00E5FF'
    },
    emerald_warden: {
      stone: '#747D78', wood: '#6E4726', iron: '#3B423E', brass: '#CFA04E',
      cloth: '#3B8C5A', trim: '#FFF6E5', glow: '#64FF8A'
    },
    obsidian_eclipse: {
      stone: '#525964', wood: '#4A3A32', iron: '#2C323B', brass: '#C89B46',
      cloth: '#4A2C5E', trim: '#E8DFF0', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_champion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const poleH = poleHeight * S;
  const plinthLowerH = 0.16 * S;
  const plinthUpperH = 0.22 * S;
  const plinthCapH = 0.055 * S;
  const plinthTopY = plinthLowerH + plinthUpperH + plinthCapH;
  const rPlinthLower = 0.44 * S;
  const rPlinthUpper = 0.34 * S;
  const rPlinthCap = 0.37 * S;
  const rPoleBot = 0.062 * S;
  const rPoleTop = 0.040 * S;
  const crossbarY = poleH - 0.32 * S;
  const bannerW = (flagStyle === 'war_standard' ? 0.96 : 0.84) * S;
  const bannerH = clamp(poleH * 0.48, 1.05 * S, 1.85 * S, 1.38 * S);
  const pennantH = clamp(poleH * 0.44, 0.95 * S, 1.65 * S, 1.24 * S);
  const lanternArmY = plinthTopY + (poleH - plinthTopY) * 0.46;
  const lanternX = (flagStyle === 'war_standard' ? 0.68 : 0.60) * S;
  const L = strictLayout({
    S, poleH, plinthLowerH, plinthUpperH, plinthCapH, plinthTopY,
    rPlinthLower, rPlinthUpper, rPlinthCap, rPoleBot, rPoleTop,
    crossbarY, bannerW, bannerH, pennantH, lanternArmY, lanternX
  });

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matClothTrim = makeMat('mat_arena_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_arena_glass', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2E333B',
      primaryColor: '#D4A24C',
      accentColor: '#FFF6E5'
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.78, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_champion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.55);
    }
  });

  // 1. Stepped octagonal stone plinth & iron base socket
  const plinthNodes = [];
  const lowerPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthLower, 0],
    [L.rPlinthLower, L.plinthLowerH * 0.78],
    [L.rPlinthLower * 0.93, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8, null, 30));
  const lowerPlinth = markNamedPart(makeMesh('plinth_base_lower', lowerPlinthGeo, matStone));
  lowerPlinth.rotation.y = Math.PI / 8;
  animGroup.add(lowerPlinth);
  plinthNodes.push(lowerPlinth);
  lowerPlinthGeo.dispose();

  const upperPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthLowerH - 0.01 * S],
    [L.rPlinthUpper, L.plinthLowerH - 0.01 * S],
    [L.rPlinthUpper * 0.95, L.plinthLowerH + L.plinthUpperH],
    [0, L.plinthLowerH + L.plinthUpperH]
  ], 8, null, 30));
  const upperPlinth = markNamedPart(makeMesh('plinth_base_upper', upperPlinthGeo, matStone));
  upperPlinth.rotation.y = Math.PI / 8;
  animGroup.add(upperPlinth);
  plinthNodes.push(upperPlinth);
  upperPlinthGeo.dispose();

  const capPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthLowerH + L.plinthUpperH - 0.008 * S],
    [L.rPlinthCap, L.plinthLowerH + L.plinthUpperH - 0.008 * S],
    [L.rPlinthCap, L.plinthTopY - 0.014 * S],
    [L.rPlinthCap * 0.91, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 30));
  const capPlinth = markNamedPart(makeMesh('plinth_cap', capPlinthGeo, matIron));
  capPlinth.rotation.y = Math.PI / 8;
  animGroup.add(capPlinth);
  plinthNodes.push(capPlinth);
  capPlinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [0.155 * S, L.plinthTopY - 0.02 * S],
    [0.140 * S, L.plinthTopY + 0.055 * S],
    [0.102 * S, L.plinthTopY + 0.145 * S],
    [0.088 * S, L.plinthTopY + 0.18 * S],
    [0, L.plinthTopY + 0.18 * S]
  ], 12, null, 28));
  const baseCollar = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  animGroup.add(baseCollar);
  plinthNodes.push(baseCollar);
  collarGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.055 * S, -0.015 * S],
    [0.295 * S, -0.015 * S],
    [0.275 * S, 0.048 * S],
    [0.105 * S, 0.165 * S],
    [0.055 * S, 0.165 * S]
  ], 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const gusset = makeMesh(`plinth_gusset_${i + 1}`, gussetGeo, matBrass);
    gusset.position.set(0, L.plinthTopY, 0);
    gusset.rotation.y = ang;
    animGroup.add(gusset);
    plinthNodes.push(gusset);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * 0.255 * S, L.plinthTopY + 0.048 * S, -Math.sin(ang) * 0.255 * S);
    animGroup.add(rivet);
  }
  gussetGeo.dispose();

  const plinthFaceZ = L.rPlinthUpper * Math.cos(Math.PI / 8);
  const plinthShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105 * S, 0.085 * S],
    [0.105 * S, 0.085 * S],
    [0.095 * S, -0.045 * S],
    [0, -0.105 * S],
    [-0.095 * S, -0.045 * S]
  ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));

  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const shield = markNamedPart(makeMesh(`plinth_shield_${sideTag}`, plinthShieldGeo, matBrass));
    shield.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.52, sz * (plinthFaceZ + 0.006 * S));
    if (sz < 0) shield.rotation.y = Math.PI;
    animGroup.add(shield);
    plinthNodes.push(shield);

    mountSurfaceDecal(`plinth_crest_${sideTag}`, shield, matCrestDecal, [0.14 * S, 0.14 * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plinthShieldGeo.dispose();

  // 2. Main Flagpole Mast & Decorative Brass Rings
  const mastGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.04 * S],
    [L.rPoleBot, L.plinthTopY - 0.04 * S],
    [L.rPoleBot * 0.94, L.plinthTopY + (L.poleH - L.plinthTopY) * 0.40],
    [L.rPoleTop * 1.10, L.crossbarY],
    [L.rPoleTop, L.poleH],
    [0, L.poleH]
  ], 12, null, 24);
  const mastMesh = markNamedPart(makeMesh('flagpole_mast', mastGeo, matWood));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const ringBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [L.rPoleBot * 1.18, -0.032 * S],
    [L.rPoleBot * 1.28, 0],
    [L.rPoleBot * 1.18, 0.032 * S],
    [0, 0.032 * S]
  ], 12, null, 28));
  for (const [rIdx, ry] of [[1, L.plinthTopY + (L.poleH - L.plinthTopY) * 0.24], [2, L.crossbarY]]) {
    const ringBand = makeMesh(`mast_ring_band_${rIdx}`, ringBandGeo, matBrass);
    ringBand.position.set(0, ry, 0);
    animGroup.add(ringBand);
  }
  ringBandGeo.dispose();

  // 3. Finial Crown & Beacon Energy Core
  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleH - 0.03 * S],
    [L.rPoleTop * 1.35, L.poleH - 0.03 * S],
    [L.rPoleTop * 1.65, L.poleH + 0.025 * S],
    [L.rPoleTop * 1.05, L.poleH + 0.068 * S],
    [0, L.poleH + 0.068 * S]
  ], 12, null, 28));
  const finialBase = markNamedPart(makeMesh('finial_base', finialBaseGeo, matBrass));
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const finialWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.022 * S, 0],
    [0.135 * S, 0.065 * S],
    [0.155 * S, 0.195 * S],
    [0.095 * S, 0.245 * S],
    [0.072 * S, 0.145 * S],
    [0.022 * S, 0.085 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wing = makeMesh(`finial_wing_${sideTag}`, finialWingGeo, matBrass);
    wing.position.set(0, L.poleH + 0.04 * S, 0);
    if (sx < 0) wing.rotation.y = Math.PI;
    animGroup.add(wing);

    const archPts = [
      [sx * 0.032 * S, L.poleH + 0.045 * S, 0],
      [sx * 0.095 * S, L.poleH + 0.155 * S, 0],
      [sx * 0.024 * S, L.poleH + 0.275 * S, 0]
    ];
    const archGeo = makeTaperedTube(archPts, [0.013 * S, 0.011 * S, 0.012 * S], 10, 6);
    animGroup.add(makeMesh(`finial_arch_${sideTag}`, archGeo, matBrass));
    archGeo.dispose();
  }
  finialWingGeo.dispose();

  const finialTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleH + 0.255 * S],
    [0.046 * S, L.poleH + 0.275 * S],
    [0.032 * S, L.poleH + 0.345 * S],
    [0.004 * S, L.poleH + 0.435 * S],
    [0, L.poleH + 0.44 * S]
  ], 8, null, 28));
  const finialTip = markNamedPart(makeMesh('finial_spear_tip', finialTipGeo, matBrass));
  animGroup.add(finialTip);
  finialTipGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.poleH + 0.16 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  coreGeo.scale(0.86, 1.32, 0.86);
  const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matGlow, false));
  corePivot.add(beaconCore);
  coreGeo.dispose();

  // 4. Flag / Banner Assembly (Skinned flowing cloth via makeSubdividedSheet + bindAutoSkinByAxis)
  const ringTorusGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 6, 12);
  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.14 * S],
    [0.026 * S, -0.14 * S],
    [0.018 * S, -0.045 * S],
    [0.022 * S, -0.025 * S],
    [0.010 * S, 0],
    [0, 0]
  ], 8, null, 28));

  const registerClothBones = (bones) => {
    for (const b of bones) {
      registerJoint(b, {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-16, 16] }
      });
    }
  };

  if (flagStyle === 'royal_banner' || flagStyle === 'war_standard') {
    const barZ = 0.095 * S;
    const barHalfW = L.bannerW * 0.5 + 0.12 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.082 * S, 0.15 * S, 0.012 * S, 1, 2.8));
    const bracket = markNamedPart(makeMesh('crossbar_bracket', bracketGeo, matIron));
    bracket.position.set(0, L.crossbarY, barZ * 0.5);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const barGeo = makeLatheProfile([
      [0, -barHalfW],
      [0.022 * S, -barHalfW],
      [0.026 * S, -barHalfW + 0.08 * S],
      [0.026 * S, barHalfW - 0.08 * S],
      [0.022 * S, barHalfW],
      [0, barHalfW]
    ], 10, null, 28);
    const crossbar = markNamedPart(makeMesh('flag_crossbar', barGeo, matWood));
    crossbar.rotation.z = -Math.PI * 0.5;
    crossbar.position.set(0, L.crossbarY, barZ);
    animGroup.add(crossbar);
    barGeo.dispose();

    const barEndGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.015 * S],
      [0.044 * S, 0.048 * S],
      [0.020 * S, 0.095 * S],
      [0, 0.115 * S]
    ], 10, null, 28));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const endCap = makeMesh(`crossbar_finial_${sideTag}`, barEndGeo, matBrass);
      endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      endCap.position.set(sx * (barHalfW - 0.01 * S), L.crossbarY, barZ);
      animGroup.add(endCap);

      const tasselCord = makeStrutBetween(
        `tassel_cord_${sideTag}`,
        [sx * (barHalfW - 0.04 * S), L.crossbarY - 0.01 * S, barZ],
        [sx * (barHalfW - 0.04 * S), L.crossbarY - 0.14 * S, barZ],
        0.006 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
      tasselCord.castShadow = true;

      const tassel = makeMesh(`crossbar_tassel_${sideTag}`, tasselGeo, matBrass);
      tassel.position.set(sx * (barHalfW - 0.04 * S), L.crossbarY - 0.13 * S, barZ);
      animGroup.add(tassel);
    }
    barEndGeo.dispose();

    const ringCount = flagStyle === 'war_standard' ? 6 : 4;
    for (let r = 0; r < ringCount; r++) {
      const rx = -L.bannerW * 0.42 + (L.bannerW * 0.84) * (r / (ringCount - 1));
      const ring = makeMesh(`banner_ring_${r + 1}`, ringTorusGeo, matIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, L.crossbarY - 0.016 * S, barZ);
      animGroup.add(ring);
    }

    const flagPivot = markNamedPart(mountPivotAtLocal('flag_banner_pivot', animGroup, [0, L.crossbarY - 0.032 * S, barZ], {
      role: 'cloth_anchor',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-14, 14] }
    }));

    const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.012 * S, {
      segX: 8,
      segY: 12,
      topWidthRatio: 1.0,
      bottomWidthRatio: flagStyle === 'war_standard' ? 0.90 : 0.80,
      curveZ: 0.085 * S,
      pleatAmp: 0.022 * S,
      pleatCount: 3,
      centered: false
    });
    const bannerRig = bindAutoSkinByAxis('flag_banner', bannerGeo, matCloth, {
      boneCount: 4,
      bonePrefix: 'flag_banner',
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: flagPivot
    });
    bannerRig.mesh.receiveShadow = false;
    markNamedPart(bannerRig.mesh);
    registerClothBones(bannerRig.bones);
    bannerGeo.dispose();

    const hemBarGeo = makeRoundedBox(L.bannerW * 0.96, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.8);
    const hemBar = makeMesh('banner_header_trim', hemBarGeo, matBrass);
    hemBar.position.set(0, L.crossbarY - 0.038 * S, barZ);
    animGroup.add(hemBar);
    hemBarGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.095 * S, 0.095 * S],
      [0.095 * S, 0.095 * S],
      [0.095 * S, -0.035 * S],
      [0, -0.105 * S],
      [-0.095 * S, -0.035 * S]
    ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const crestPlate = markNamedPart(makeMesh('crossbar_crest_plate', crestGeo, matBrass));
    crestPlate.position.set(0, L.crossbarY + 0.01 * S, barZ + 0.032 * S);
    animGroup.add(crestPlate);
    crestGeo.dispose();

    mountSurfaceDecal('crossbar_crest_decal', crestPlate, matCrestDecal, [0.135 * S, 0.135 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    if (flagStyle === 'war_standard') {
      for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        makeStrutBetween(
          `war_brace_${sideTag}`,
          [sx * (L.bannerW * 0.44), L.crossbarY + 0.015 * S, barZ],
          [sx * 0.03 * S, L.poleH - 0.04 * S, 0.01 * S],
          [0.016 * S, 0.014 * S], matIron,
          { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );

        const streamerPivot = markNamedPart(mountPivotAtLocal(
          `flag_streamer_${sideTag}_pivot`,
          animGroup,
          [sx * (L.bannerW * 0.5 + 0.055 * S), L.crossbarY - 0.025 * S, barZ],
          { role: 'cloth_anchor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-18, 18] } }
        ));
        const streamerGeo = makeSubdividedSheet(0.11 * S, L.bannerH * 0.82, 0.008 * S, {
          segX: 4,
          segY: 10,
          topWidthRatio: 1.0,
          bottomWidthRatio: 0.25,
          curveZ: 0.095 * S,
          pleatAmp: 0.012 * S,
          pleatCount: 2,
          centered: false
        });
        const streamerRig = bindAutoSkinByAxis(`flag_streamer_${sideTag}`, streamerGeo, matClothTrim, {
          boneCount: 3,
          bonePrefix: `flag_streamer_${sideTag}`,
          axis: 'y',
          invert: true,
          pinRoot: true,
          parent: streamerPivot
        });
        streamerRig.mesh.receiveShadow = false;
        registerClothBones(streamerRig.bones);
        streamerGeo.dispose();
      }
    }
  } else {
    // Twin Pennant Configuration
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.13 * S, 0.014 * S, 1, 2.8));
    const hub = markNamedPart(makeMesh('pennant_hub', hubGeo, matIron));
    hub.position.set(0, L.crossbarY, 0.02 * S);
    animGroup.add(hub);
    hubGeo.dispose();

    const hubShieldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S],
      [0.088 * S, -0.014 * S],
      [0.088 * S, 0.014 * S],
      [0.072 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 12, null, 28));
    const hubShield = markNamedPart(makeMesh('pennant_hub_medallion', hubShieldGeo, matBrass));
    hubShield.rotation.x = Math.PI * 0.5;
    hubShield.position.set(0, L.crossbarY, 0.082 * S);
    animGroup.add(hubShield);
    hubShieldGeo.dispose();

    mountSurfaceDecal('pennant_hub_crest', hubShield, matCrestDecal, [0.13 * S, 0.13 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const armTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.030 * S, 0.018 * S],
      [0.018 * S, 0.075 * S],
      [0, 0.11 * S]
    ], 8, null, 28));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armPts = [
        [sx * 0.04 * S, L.crossbarY - 0.02 * S, 0.02 * S],
        [sx * 0.28 * S, L.crossbarY + 0.06 * S, 0.045 * S],
        [sx * 0.54 * S, L.crossbarY + 0.11 * S, 0.06 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.020 * S, 0.016 * S], 10, 8);
      animGroup.add(makeMesh(`pennant_arm_${sideTag}`, armGeo, matIron));
      armGeo.dispose();

      const armTip = makeMesh(`pennant_arm_tip_${sideTag}`, armTipGeo, matBrass);
      armTip.position.set(sx * 0.53 * S, L.crossbarY + 0.108 * S, 0.06 * S);
      armTip.rotation.z = sx > 0 ? -Math.PI * 0.42 : Math.PI * 0.42;
      animGroup.add(armTip);

      for (const frac of [0.36, 0.72]) {
        const rx = sx * (0.04 + 0.50 * frac) * S;
        const ry = L.crossbarY + (-0.02 + 0.13 * frac) * S;
        const rz = (0.02 + 0.04 * frac) * S;
        const ring = makeMesh(`pennant_ring_${sideTag}_${frac > 0.5 ? 2 : 1}`, ringTorusGeo, matBrass);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(rx, ry - 0.016 * S, rz);
        animGroup.add(ring);
      }

      const pPivot = markNamedPart(mountPivotAtLocal(
        `flag_pennant_${sideTag}_pivot`,
        animGroup,
        [sx * 0.31 * S, L.crossbarY + 0.045 * S, 0.045 * S],
        { role: 'cloth_anchor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-26, 26], z: [-18, 18] } }
      ));

      const pGeo = makeSubdividedSheet(0.34 * S, L.pennantH, 0.010 * S, {
        segX: 6,
        segY: 10,
        topWidthRatio: 1.0,
        bottomWidthRatio: 0.14,
        curveZ: 0.08 * S,
        pleatAmp: 0.018 * S,
        pleatCount: 2,
        centered: false
      });
      const pRig = bindAutoSkinByAxis(`flag_pennant_${sideTag}`, pGeo, sx > 0 ? matCloth : matClothTrim, {
        boneCount: 4,
        bonePrefix: `flag_pennant_${sideTag}`,
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: pPivot
      });
      pRig.mesh.receiveShadow = false;
      markNamedPart(pRig.mesh);
      registerClothBones(pRig.bones);
      pGeo.dispose();
    }
    armTipGeo.dispose();
  }
  ringTorusGeo.dispose();
  tasselGeo.dispose();

  // 5. Optional Twin Arena Brazier Lanterns (Structure Knob)
  if (hasArenaLanterns) {
    const lanternCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.lanternArmY - 0.055 * S],
      [L.rPoleBot * 1.24, L.lanternArmY - 0.055 * S],
      [L.rPoleBot * 1.32, L.lanternArmY],
      [L.rPoleBot * 1.24, L.lanternArmY + 0.055 * S],
      [0, L.lanternArmY + 0.055 * S]
    ], 12, null, 28));
    animGroup.add(markNamedPart(makeMesh('lantern_mast_collar', lanternCollarGeo, matIron)));
    lanternCollarGeo.dispose();

    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.125 * S, 0],
      [0.092 * S, 0.062 * S],
      [0.032 * S, 0.115 * S],
      [0, 0.125 * S]
    ], 6, null, 30));
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S],
      [0.042 * S, -0.055 * S],
      [0.108 * S, 0],
      [0, 0]
    ], 6, null, 30));
    const glassGeo = makeLatheProfile([
      [0, 0.004 * S],
      [0.078 * S, 0.004 * S],
      [0.088 * S, 0.165 * S],
      [0, 0.165 * S]
    ], 6, null, 32);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    flameGeo.scale(0.82, 1.35, 0.82);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armPts = [
        [sx * 0.045 * S, L.lanternArmY, 0],
        [sx * (L.lanternX * 0.52), L.lanternArmY + 0.11 * S, 0],
        [sx * L.lanternX, L.lanternArmY + 0.065 * S, 0]
      ];
      const scrollArmGeo = makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.015 * S], 10, 8);
      animGroup.add(makeMesh(`lantern_arm_${sideTag}`, scrollArmGeo, matIron));
      scrollArmGeo.dispose();

      makeStrutBetween(
        `lantern_brace_${sideTag}`,
        [sx * 0.045 * S, L.lanternArmY - 0.16 * S, 0],
        [sx * (L.lanternX * 0.56), L.lanternArmY + 0.08 * S, 0],
        0.012 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );

      const lx = sx * L.lanternX;
      const hookY = L.lanternArmY + 0.06 * S;
      const lanternTopY = hookY - 0.12 * S;
      const lanternBotY = lanternTopY - 0.175 * S;

      makeStrutBetween(
        `lantern_chain_${sideTag}`,
        [lx, hookY, 0],
        [lx, lanternTopY + 0.09 * S, 0],
        0.010 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );

      const roof = markNamedPart(makeMesh(`lantern_roof_${sideTag}`, roofGeo, matIron));
      roof.position.set(lx, lanternTopY, 0);
      animGroup.add(roof);

      const pan = makeMesh(`lantern_base_${sideTag}`, panGeo, matIron);
      pan.position.set(lx, lanternBotY, 0);
      animGroup.add(pan);

      const glass = makeMesh(`lantern_glass_${sideTag}`, glassGeo, matGlass, false);
      glass.position.set(lx, lanternBotY, 0);
      animGroup.add(glass);

      const flame = markNamedPart(makeMesh(`lantern_core_${sideTag}`, flameGeo, matGlow, false));
      flame.position.set(lx, lanternBotY + 0.088 * S, 0);
      animGroup.add(flame);

      for (let c = 0; c < 4; c++) {
        const ca = (c + 0.5) * (Math.PI * 0.5);
        const cx = lx + Math.cos(ca) * 0.094 * S;
        const cz = Math.sin(ca) * 0.094 * S;
        makeStrutBetween(
          `lantern_cage_${sideTag}_${c + 1}`,
          [cx, lanternBotY, cz],
          [cx, lanternTopY + 0.01 * S, cz],
          0.008 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    roofGeo.dispose();
    panGeo.dispose();
    glassGeo.dispose();
    flameGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthLower + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthLowerH, L.rPlinthLower * 0.82], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.poleH + 0.44 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthNodes, {
    name: 'col_arena_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, finialBase, finialTip], {
    name: 'col_arena_mast',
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