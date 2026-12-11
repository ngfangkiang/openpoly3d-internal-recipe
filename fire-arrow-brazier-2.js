// Asset: fire_arrow_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Standing forged-iron archer's fire arrow brazier with hollow coal bowl,
// stylized layered flame core, optional crown cage, and side leather quiver with igniting arrows.

export const meta = {
  id: 'fire_arrow_brazier',
  name: 'Fire Arrow Brazier',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'arrow_ignition_station', 'customizable_colorway'],
  sceneTags: ['brazier', 'fire', 'arrow', 'medieval', 'siege', 'dungeon', 'lamp', 'torch', 'archery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Coal bed center for igniting fire arrows or mounting dynamic flame VFX',
    top_stack: 'Flame crown above the brazier bowl for smoke or ember particle emitters',
    slot_1: 'Side quiver and arrow-rest station for extra fire arrows or archer gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_citadel',
      options: ['forged_citadel', 'gilded_royal', 'arcane_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasArrowQuiver: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownCage: {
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
      label: 'Citadel Fire Arrow Brazier',
      values: {
        colorway: 'forged_citadel',
        accentColor: '',
        brazierHeight: 1.22,
        hasArrowQuiver: true,
        hasCrownCage: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Watchtower Brazier',
      values: {
        colorway: 'forged_citadel',
        accentColor: '',
        brazierHeight: 0.95,
        hasArrowQuiver: false,
        hasCrownCage: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Royal Bastion Brazier',
      values: {
        colorway: 'gilded_royal',
        accentColor: '',
        brazierHeight: 1.50,
        hasArrowQuiver: true,
        hasCrownCage: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Nightfire Brazier',
      values: {
        colorway: 'arcane_crypt',
        accentColor: '#00E5FF',
        brazierHeight: 1.28,
        hasArrowQuiver: true,
        hasCrownCage: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Caged Rampart Brazier',
      values: {
        colorway: 'gilded_royal',
        accentColor: '#FF6B2B',
        brazierHeight: 1.10,
        hasArrowQuiver: false,
        hasCrownCage: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_archer_quiver_rack',
    'medieval_arrow_bundle',
    'wall_mounted_iron_torch',
    'stone_battlement_merlon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_citadel', 'gilded_royal', 'arcane_crypt'], 'forged_citadel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.95, 1.55, 1.22);
  const hasArrowQuiver = options.hasArrowQuiver !== undefined ? Boolean(options.hasArrowQuiver) : true;
  const hasCrownCage = options.hasCrownCage !== undefined ? Boolean(options.hasCrownCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, hasArrowQuiver, hasCrownCage, nightMode, scale: scaleVal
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
    forged_citadel: {
      stone: '#737B87',
      iron: '#39404A',
      brass: '#D4A24C',
      wood: '#7A5130',
      leather: '#5C3A24',
      cloth: '#C93B4B',
      char: '#282628',
      ember: '#FF5E1A',
      flame: '#FF9E2C',
      flameTip: '#FFD966'
    },
    gilded_royal: {
      stone: '#8B877E',
      iron: '#434852',
      brass: '#E6B84C',
      wood: '#8C5C34',
      leather: '#6B3E26',
      cloth: '#2F6FD6',
      char: '#2B2726',
      ember: '#FF6B2B',
      flame: '#FFB03B',
      flameTip: '#FFF0A8'
    },
    arcane_crypt: {
      stone: '#5E6673',
      iron: '#2D333D',
      brass: '#9EAAB8',
      wood: '#544237',
      leather: '#3E3342',
      cloth: '#7C4DFF',
      char: '#1E222A',
      ember: '#00B8D4',
      flame: '#00E5FF',
      flameTip: '#B8F7FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_citadel;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.14 * S;
  const rPlinth = 0.36 * S;
  const bowlH = 0.25 * S;
  const bowlRimY = totalH - 0.18 * S;
  const bowlBotY = bowlRimY - bowlH;
  const rBowlTop = 0.34 * S;
  const rBowlMid = 0.27 * S;
  const rBowlBot = 0.14 * S;
  const collarY = plinthH + (bowlBotY - plinthH) * 0.46;
  const rCollar = 0.145 * S;
  const coalCenterY = bowlRimY - 0.055 * S;
  const quiverX = rPlinth + 0.16 * S;
  const quiverZ = 0.06 * S;
  const rQuiver = 0.115 * S;
  const quiverH = 0.54 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, bowlH, bowlRimY, bowlBotY,
    rBowlTop, rBowlMid, rBowlBot, collarY, rCollar, coalCenterY,
    quiverX, quiverZ, rQuiver, quiverH, smooth,
    hasArrowQuiver, hasCrownCage
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_arrow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_quiver_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matCloth = makeMat('mat_fletch_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matChar = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.char, roughness: 0.90, metalness: 0.02
  });
  const matEmber = makeMat('mat_ember_bed', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.18, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.72,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.72,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameTip = makeMat('mat_flame_tip', 'emissive_core', {
    color: pal.flameTip, roughness: 0.16, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.58,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.58,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_citadel;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_arrow_wood) matByName.mat_arrow_wood.color.set(p.wood);
    if (matByName.mat_quiver_leather) matByName.mat_quiver_leather.color.set(p.leather);
    if (matByName.mat_fletch_cloth) matByName.mat_fletch_cloth.color.set(p.cloth);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.char);
    if (matByName.mat_ember_bed) {
      matByName.mat_ember_bed.color.set(eHex);
      setDayEmissive(matByName.mat_ember_bed, eHex, 0.45);
      setNightEmissive(matByName.mat_ember_bed, eHex, 1.55);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.72);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_tip) {
      matByName.mat_flame_tip.color.set(p.flameTip);
      setDayEmissive(matByName.mat_flame_tip, fHex, 0.58);
      setNightEmissive(matByName.mat_flame_tip, fHex, 1.65);
    }
  });

  // 1. Stepped Stone Plinth Base
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.48],
    [L.rPlinth * 0.90, L.plinthH * 0.62],
    [L.rPlinth * 0.86, L.plinthH * 0.92],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.92, 0],
    [L.rPlinth * 0.92, 0.026 * S],
    [L.rPlinth * 0.85, 0.032 * S],
    [0, 0.032 * S]
  ], 16));
  const plinthRing = makeMesh('brazier_plinth_trim', plinthRingGeo, matIron);
  plinthRing.position.set(0, L.plinthH * 0.52, 0);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  // 2. Central Pedestal Column & Forged Collar
  const centerColumnGeo = makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [0.095 * S, L.plinthH - 0.02 * S],
    [0.082 * S, L.plinthH + 0.04 * S],
    [0.058 * S, L.collarY - 0.06 * S],
    [0.078 * S, L.collarY],
    [0.054 * S, L.collarY + 0.06 * S],
    [0.072 * S, L.bowlBotY - 0.04 * S],
    [0.115 * S, L.bowlBotY + 0.02 * S],
    [0, L.bowlBotY + 0.02 * S]
  ], 14);
  const centerColumn = markNamedPart(makeMesh('brazier_center_column', centerColumnGeo, matIron));
  animGroup.add(centerColumn);
  centerColumnGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [L.rCollar, -0.028 * S],
    [L.rCollar * 1.08, 0],
    [L.rCollar, 0.028 * S],
    [0, 0.032 * S]
  ], 16));
  const collarMesh = markNamedPart(makeMesh('brazier_mid_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Four Forged-Iron Legs & Foot Clamps
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.11 * S, 0.012 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];

  for (const [idx, ang] of legAngles.entries()) {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rFoot = L.rPlinth * 0.72;
    const legPts = [
      [ca * rFoot, L.plinthH - 0.015 * S, sa * rFoot],
      [ca * (rFoot * 0.88), L.plinthH + (L.collarY - L.plinthH) * 0.45, sa * (rFoot * 0.88)],
      [ca * (L.rCollar * 0.92), L.collarY, sa * (L.rCollar * 0.92)],
      [ca * (L.rBowlMid * 0.96), L.bowlBotY + L.bowlH * 0.30, sa * (L.rBowlMid * 0.96)],
      [ca * (L.rBowlTop * 0.98), L.bowlRimY - 0.025 * S, sa * (L.rBowlTop * 0.98)]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.026 * S, 0.022 * S, 0.020 * S, 0.022 * S, 0.024 * S],
      16, 8, { profile: 'rect', squareness: 0.72 }
    ));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${idx + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footClamp = makeMesh(`brazier_foot_clamp_${idx + 1}`, clampGeo, matIron);
    footClamp.position.set(ca * (L.rPlinth * 0.82), L.plinthH * 0.88, sa * (L.rPlinth * 0.82));
    footClamp.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(footClamp);

    const footRivet = makeMesh(`brazier_foot_rivet_${idx + 1}`, rivetGeo, matBrass);
    footRivet.position.set(ca * (L.rPlinth * 0.86), L.plinthH * 0.88 + 0.028 * S, sa * (L.rPlinth * 0.86));
    animGroup.add(footRivet);
  }
  clampGeo.dispose();

  // 4. Deep Hollow Flared Iron Fire Bowl & Equatorial Riveted Band
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot, L.bowlBotY + 0.012 * S],
    [L.rBowlMid, L.bowlBotY + L.bowlH * 0.46],
    [L.rBowlTop * 0.96, L.bowlRimY - 0.036 * S],
    [L.rBowlTop * 1.05, L.bowlRimY - 0.012 * S],
    [L.rBowlTop * 1.03, L.bowlRimY + 0.014 * S],
    [L.rBowlTop * 0.92, L.bowlRimY + 0.014 * S],
    [L.rBowlTop * 0.86, L.bowlRimY - 0.025 * S],
    [L.rBowlMid * 0.78, L.bowlBotY + L.bowlH * 0.42],
    [L.rBowlBot * 0.65, L.bowlBotY + 0.048 * S],
    [0, L.bowlBotY + 0.042 * S]
  ], 24));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowlTop * 0.97, L.bowlRimY - 0.056 * S],
    [L.rBowlTop * 1.035, L.bowlRimY - 0.052 * S],
    [L.rBowlTop * 1.045, L.bowlRimY - 0.024 * S],
    [L.rBowlTop * 0.98, L.bowlRimY - 0.020 * S],
    [L.rBowlTop * 0.97, L.bowlRimY - 0.056 * S]
  ], 24));
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rv = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * (L.rBowlTop * 1.046), L.bowlRimY - 0.038 * S, Math.sin(a) * (L.rBowlTop * 1.046));
    animGroup.add(rv);
  }

  // Front Heraldic Shield Plaque & Decal (Faces +Z)
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.088 * S, 0.072 * S],
    [0.088 * S, 0.072 * S],
    [0.074 * S, -0.055 * S],
    [0, -0.105 * S],
    [-0.074 * S, -0.055 * S]
  ], 0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const shieldMesh = markNamedPart(makeMesh('brazier_front_shield', shieldGeo, matBrass));
  shieldMesh.position.set(0, L.bowlBotY + L.bowlH * 0.44, L.rBowlMid + 0.028 * S);
  shieldMesh.rotation.x = 0.24;
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_brazier_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A231E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF7A26';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.50, w * 0.5, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.50, w * 0.5, h * 0.18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF0A8';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.70);
    ctx2d.lineTo(w * 0.70, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IGNIS', w * 0.5, h * 0.87, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('brazier_crest_decal', shieldMesh, matCrestDecal, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: shieldMesh
  });

  // 5. Optional Forged Iron Crown Cage & Arrow-Rest Forks
  if (L.hasCrownCage) {
    const cageGroup = makeGroup('brazier_crown_cage');
    animGroup.add(cageGroup);
    const cageTopY = L.bowlRimY + 0.145 * S;
    const rCageTop = L.rBowlTop * 1.12;
    const cageHoopGeo = new THREE.TorusGeometry(rCageTop, 0.013 * S, 8, 24);
    const cageHoop = markNamedPart(makeMesh('brazier_cage_hoop', cageHoopGeo, matIron));
    cageHoop.rotation.x = Math.PI * 0.5;
    cageHoop.position.set(0, cageTopY, 0);
    cageGroup.add(cageHoop);
    cageHoopGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.012 * S],
      [0.012 * S, 0.036 * S],
      [0, 0.064 * S]
    ], 6)));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [ca * (L.rBowlTop * 0.96), L.bowlRimY - 0.03 * S, sa * (L.rBowlTop * 0.96)],
        [ca * (rCageTop * 1.04), L.bowlRimY + 0.06 * S, sa * (rCageTop * 1.04)],
        [ca * rCageTop, cageTopY + 0.008 * S, sa * rCageTop]
      ], [0.014 * S, 0.012 * S, 0.013 * S], 10, 6, { profile: 'rect', squareness: 0.7 }));
      cageGroup.add(makeMesh(`brazier_cage_rib_${i + 1}`, ribGeo, matIron));
      ribGeo.dispose();

      const finial = makeMesh(`brazier_cage_finial_${i + 1}`, finialGeo, matBrass);
      finial.position.set(ca * rCageTop, cageTopY + 0.006 * S, sa * rCageTop);
      cageGroup.add(finial);
    }
    finialGeo.dispose();

    // Side Hanging Pitch Pot on -X side for back-3/4 silhouette richness
    const hookArm = makeStrutBetween(
      'brazier_pitch_hook',
      [-L.rBowlTop * 0.92, L.bowlRimY - 0.03 * S, -0.02 * S],
      [-(L.rBowlTop + 0.13 * S), L.bowlRimY - 0.02 * S, -0.02 * S],
      0.012 * S, matIron, { embed: 0.018 * S, parent: cageGroup }
    );
    hookArm.castShadow = true;

    makeStrutBetween(
      'brazier_pitch_chain',
      [-(L.rBowlTop + 0.115 * S), L.bowlRimY - 0.02 * S, -0.02 * S],
      [-(L.rBowlTop + 0.115 * S), L.bowlRimY - 0.15 * S, -0.02 * S],
      0.007 * S, matBrass, { embed: 0.012 * S, parent: cageGroup }
    );

    const potGeo = makeLatheProfile([
      [0, -0.075 * S],
      [0.056 * S, -0.070 * S],
      [0.078 * S, -0.022 * S],
      [0.068 * S, 0.042 * S],
      [0.074 * S, 0.056 * S],
      [0.056 * S, 0.056 * S],
      [0.052 * S, 0.028 * S],
      [0, 0.024 * S]
    ], 14);
    const pitchPot = markNamedPart(makeMesh('brazier_pitch_pot', potGeo, matIron));
    pitchPot.position.set(-(L.rBowlTop + 0.115 * S), L.bowlRimY - 0.20 * S, -0.02 * S);
    cageGroup.add(pitchPot);
    potGeo.dispose();

    const pitchFill = makeMesh('brazier_pitch_surface', makeSmoothBlob(0.052 * S, {
      wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.28, seed: 11
    }), matChar);
    pitchFill.position.set(-(L.rBowlTop + 0.115 * S), L.bowlRimY - 0.172 * S, -0.02 * S);
    cageGroup.add(pitchFill);
  }

  // 6. Glowing Coal Bed, Charred Logs & Core Pivot Layered Flames
  const coalMoundGeo = makeSmoothBlob(L.rBowlTop * 0.78, {
    wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('brazier_coal_mound', coalMoundGeo, matEmber, false));
  coalMound.position.set(0, L.coalCenterY, 0);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  const logGeo = makeTaperedTube([
    [-0.19 * S, 0, 0],
    [0, 0.012 * S, 0.008 * S],
    [0.19 * S, -0.006 * S, 0]
  ], [0.028 * S, 0.032 * S, 0.025 * S], 10, 7);
  for (const [li, rotY, tiltZ, ly] of [[1, 0.35, 0.18, 0.02], [2, 2.25, -0.15, 0.032], [3, -1.05, 0.22, 0.026]]) {
    const log = makeMesh(`brazier_charred_log_${li}`, logGeo, matChar);
    log.position.set((rand() - 0.5) * 0.04 * S, L.coalCenterY + ly * S, (rand() - 0.5) * 0.04 * S);
    log.rotation.set((rand() - 0.5) * 0.12, rotY, tiltZ);
    animGroup.add(log);
  }
  logGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.032 * S, 0)));
  for (let ei = 0; ei < 7; ei++) {
    const ea = (ei / 7) * Math.PI * 2 + 0.4;
    const er = (0.06 + (ei % 3) * 0.065) * S;
    const chunk = makeMesh(`brazier_ember_chunk_${ei + 1}`, emberChunkGeo, ei % 2 === 0 ? matEmber : matChar, false);
    chunk.position.set(Math.cos(ea) * er, L.coalCenterY + 0.036 * S, Math.sin(ea) * er);
    chunk.rotation.set(ei * 0.7, ei * 1.1, ei * 0.4);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coalCenterY + 0.02 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, bobAmpMeters: 0.012 * S, bobHz: 1.8 }
  }));

  const flameMainGeo = makeTaperedTube([
    [0, 0, 0],
    [0.024 * S, 0.11 * S, 0.014 * S],
    [-0.018 * S, 0.23 * S, -0.010 * S],
    [0.012 * S, 0.34 * S, 0.008 * S]
  ], [0.085 * S, 0.072 * S, 0.036 * S, 0.004 * S], 14, 9);
  const flameMain = markNamedPart(makeMesh('brazier_flame_main', flameMainGeo, matFlame, false));
  corePivot.add(flameMain);
  flameMainGeo.dispose();

  const tongueConfigs = [
    [1, [0.095, 0.01, 0.055], [0.115, 0.12, 0.045], [0.065, 0.22, 0.018], matFlameTip],
    [2, [-0.088, 0.01, 0.065], [-0.110, 0.13, 0.038], [-0.052, 0.24, 0.010], matFlame],
    [3, [0.025, 0.01, -0.095], [0.055, 0.11, -0.105], [0.015, 0.21, -0.055], matFlameTip],
    [4, [-0.075, 0.01, -0.070], [-0.085, 0.10, -0.080], [-0.032, 0.18, -0.042], matEmber]
  ];
  for (const [ti, p0, p1, p2, tMat] of tongueConfigs) {
    const tGeo = makeTaperedTube(
      [[p0[0] * S, p0[1] * S, p0[2] * S], [p1[0] * S, p1[1] * S, p1[2] * S], [p2[0] * S, p2[1] * S, p2[2] * S]],
      [0.046 * S, 0.030 * S, 0.003 * S],
      10, 7
    );
    corePivot.add(makeMesh(`brazier_flame_tongue_${ti}`, tGeo, tMat, false));
    tGeo.dispose();
  }

  // 7. Optional Side Leather Quiver & Igniting Fire Arrows
  const buildArrow = (prefix, parentNode, isLit) => {
    const g = makeGroup(prefix);
    const arrowLen = 0.68 * S;
    const shaftGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0],
      [0.0085 * S, arrowLen],
      [0, arrowLen]
    ], 8);
    g.add(makeMesh(`${prefix}_shaft`, shaftGeo, matWood));
    shaftGeo.dispose();

    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, arrowLen - 0.01 * S],
      [0.020 * S, arrowLen + 0.012 * S],
      [0.014 * S, arrowLen + 0.042 * S],
      [0, arrowLen + 0.082 * S]
    ], 4)));
    g.add(makeMesh(`${prefix}_head`, tipGeo, isLit ? matEmber : matIron, !isLit));
    tipGeo.dispose();

    const ragGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 1.65, scaleZ: 1.0, seed: 31
    });
    const rag = makeMesh(`${prefix}_oil_wrap`, ragGeo, isLit ? matFlame : matCloth, !isLit);
    rag.position.set(0, arrowLen - 0.028 * S, 0);
    g.add(rag);
    ragGeo.dispose();

    const vaneGeo = makeBeveledExtrude([
      [0, 0],
      [0.034 * S, 0.018 * S],
      [0.028 * S, 0.095 * S],
      [0, 0.105 * S]
    ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    for (let v = 0; v < 3; v++) {
      const vane = makeMesh(`${prefix}_fletch_${v + 1}`, vaneGeo, matCloth);
      vane.position.set(0, 0.022 * S, 0);
      vane.rotation.y = (v / 3) * Math.PI * 2;
      g.add(vane);
    }
    vaneGeo.dispose();

    parentNode.add(g);
    return g;
  };

  if (L.hasArrowQuiver) {
    const quiverGroup = makeGroup('brazier_quiver_assembly');
    animGroup.add(quiverGroup);

    const qBaseY = 0;
    const quiverGeo = makeLatheProfile([
      [0, qBaseY],
      [L.rQuiver * 0.88, qBaseY],
      [L.rQuiver * 0.94, qBaseY + L.quiverH * 0.12],
      [L.rQuiver * 0.90, qBaseY + L.quiverH * 0.52],
      [L.rQuiver * 1.04, qBaseY + L.quiverH],
      [L.rQuiver * 0.88, qBaseY + L.quiverH],
      [L.rQuiver * 0.82, qBaseY + L.quiverH * 0.30],
      [0, qBaseY + L.quiverH * 0.25]
    ], 16);
    const quiverMesh = markNamedPart(makeMesh('brazier_arrow_quiver', quiverGeo, matLeather));
    quiverMesh.position.set(L.quiverX, 0, L.quiverZ);
    quiverGroup.add(quiverMesh);
    quiverGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rQuiver * 1.01, 0.011 * S, 8, 18);
    for (const [hi, hy] of [[1, L.quiverH * 0.14], [2, L.quiverH * 0.88]]) {
      const hoop = makeMesh(`brazier_quiver_hoop_${hi}`, hoopGeo, matBrass);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.quiverX, hy, L.quiverZ);
      quiverGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Twin Forged Iron Struts Bridging Quiver to Brazier Stand
    makeStrutBetween(
      'brazier_quiver_strut_bot',
      [L.rPlinth * 0.72, L.plinthH * 0.72, L.quiverZ],
      [L.quiverX - L.rQuiver * 0.78, L.quiverH * 0.18, L.quiverZ],
      0.016 * S, matIron, { embed: 0.020 * S, parent: quiverGroup }
    );
    makeStrutBetween(
      'brazier_quiver_strut_top',
      [L.rCollar * 0.82, L.collarY, L.quiverZ * 0.6],
      [L.quiverX - L.rQuiver * 0.80, L.quiverH * 0.84, L.quiverZ],
      0.015 * S, matIron, { embed: 0.020 * S, parent: quiverGroup }
    );

    // 3 Ready Arrows Standing Inside Quiver
    const qArrows = [
      [1, -0.028, 0.015, 0.08, -0.06],
      [2, 0.032, -0.012, -0.07, 0.09],
      [3, 0.004, 0.034, 0.05, 0.07]
    ];
    for (const [ai, ax, az, rx, rz] of qArrows) {
      const ar = buildArrow(`brazier_quiver_arrow_${ai}`, quiverGroup, false);
      ar.position.set(L.quiverX + ax * S, L.quiverH * 0.24, L.quiverZ + az * S);
      ar.rotation.set(rx, ai * 1.1, rz);
    }

    // 2 Hero Fire Arrows Resting Across Bowl Rim Dipping Into Flames
    const litArrow1 = buildArrow('brazier_igniting_arrow_1', quiverGroup, true);
    litArrow1.position.set(L.rBowlTop * 1.28, L.bowlRimY - 0.14 * S, 0.15 * S);
    litArrow1.rotation.set(-0.22, -0.35, 1.16);

    const litArrow2 = buildArrow('brazier_igniting_arrow_2', quiverGroup, true);
    litArrow2.position.set(L.rBowlTop * 1.20, L.bowlRimY - 0.11 * S, -0.14 * S);
    litArrow2.rotation.set(0.24, 0.30, 1.22);
  }

  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'projectile', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bowlRimY + 0.36 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.quiverX, L.quiverH, L.quiverZ], [0, 0, 0], {
    accepts: ['ammo_quiver', 'projectile', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_brazier_main',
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