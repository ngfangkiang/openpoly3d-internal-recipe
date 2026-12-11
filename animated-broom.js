// Asset: animated_broom | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted bristle bell, riveted arcane collar, core_pivot gem, skinned waist ribbons, optional twig arms & wizard hat

export const meta = {
  id: 'animated_broom',
  name: 'Animated Broom',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'animated_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'broom', 'enchanted', 'wizard', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front arcane collar anchor for glowing status runes or magic VFX',
    top_stack: 'Top finial anchor for wizard hats, perched familiars, or arcane orbs',
    slot_1: 'Right twig-arm carry anchor for buckets, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sorcerer_oak',
      options: ['sorcerer_oak', 'midnight_witch', 'gilded_academy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    broomHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    hasSproutedArms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWizardHat: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    sweepTilt: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -1.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sorcerer Apprentice Broom',
      values: {
        colorway: 'sorcerer_oak',
        accentColor: '',
        broomHeight: 1.45,
        hasSproutedArms: true,
        hasWizardHat: false,
        sweepTilt: 0.15,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Sweeper Broom',
      values: {
        colorway: 'midnight_witch',
        accentColor: '',
        broomHeight: 1.15,
        hasSproutedArms: false,
        hasWizardHat: false,
        sweepTilt: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Archmage Broom',
      values: {
        colorway: 'gilded_academy',
        accentColor: '#FF9E2C',
        broomHeight: 1.85,
        hasSproutedArms: true,
        hasWizardHat: true,
        sweepTilt: 0.25,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Arcane Sweeper',
      values: {
        colorway: 'midnight_witch',
        accentColor: '#00E5FF',
        broomHeight: 1.50,
        hasSproutedArms: true,
        hasWizardHat: false,
        sweepTilt: 0.65,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Bewitched Hat Broom',
      values: {
        colorway: 'gilded_academy',
        accentColor: '#FF3B6B',
        broomHeight: 1.35,
        hasSproutedArms: false,
        hasWizardHat: true,
        sweepTilt: -0.45,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'enchanted_water_bucket',
    'bubbling_alchemy_cauldron',
    'arcane_spellbook_stand',
    'floating_candle_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sorcerer_oak', 'midnight_witch', 'gilded_academy'], 'sorcerer_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const broomHeight = clamp(options.broomHeight, 1.15, 1.85, 1.45);
  const hasSproutedArms = options.hasSproutedArms !== undefined ? Boolean(options.hasSproutedArms) : true;
  const hasWizardHat = options.hasWizardHat !== undefined ? Boolean(options.hasWizardHat) : false;
  const sweepTilt = clamp(options.sweepTilt, -1.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, broomHeight, hasSproutedArms, hasWizardHat, sweepTilt, nightMode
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
    sorcerer_oak: {
      wood: '#8B5A32',
      straw: '#D8A94E',
      strawDark: '#B37F34',
      cloth: '#2F6FD6',
      leather: '#5A3A22',
      brass: '#D4A24C',
      iron: '#3E4652',
      gem: '#00E5FF'
    },
    midnight_witch: {
      wood: '#56392B',
      straw: '#C4944A',
      strawDark: '#8F6432',
      cloth: '#5B3480',
      leather: '#3B2822',
      brass: '#C99B4E',
      iron: '#2F3540',
      gem: '#FF3B6B'
    },
    gilded_academy: {
      wood: '#734424',
      straw: '#E2BA64',
      strawDark: '#BC8B3A',
      cloth: '#C93B4B',
      leather: '#613824',
      brass: '#E6B84C',
      iron: '#454C59',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sorcerer_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = broomHeight / 1.45;
  const waistY = 0.40 * S;
  const shaftLen = broomHeight - waistY - 0.04 * S;
  const rBristleBot = 0.205 * S;
  const rBristleMid = 0.165 * S;
  const rWaist = 0.054 * S;
  const rCollar = 0.068 * S;
  const rShaftBot = 0.033 * S;
  const rShaftTop = 0.027 * S;
  const armAttachLocalY = shaftLen * 0.56;
  const gripStartY = shaftLen * 0.24;
  const gripEndY = shaftLen * 0.44;
  const L = strictLayout({
    S,
    broomHeight,
    waistY,
    shaftLen,
    rBristleBot,
    rBristleMid,
    rWaist,
    rCollar,
    rShaftBot,
    rShaftTop,
    armAttachLocalY,
    gripStartY,
    gripEndY,
    hasSproutedArms,
    hasWizardHat
  });

  const matWood = makeMat('mat_broom_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: roleProfile.weatheringPreset
  });
  const matStraw = makeMat('mat_broom_straw', 'wood_natural', {
    color: pal.straw,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matStrawDark = makeMat('mat_broom_straw_dark', 'wood_natural', {
    color: pal.strawDark,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark'
  });
  const matCloth = makeMat('mat_broom_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_broom_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_broom_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_broom_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGem = makeMat('mat_broom_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sorcerer_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_broom_wood) matByName.mat_broom_wood.color.set(p.wood);
    if (matByName.mat_broom_straw) matByName.mat_broom_straw.color.set(p.straw);
    if (matByName.mat_broom_straw_dark) matByName.mat_broom_straw_dark.color.set(p.strawDark);
    if (matByName.mat_broom_cloth) matByName.mat_broom_cloth.color.set(p.cloth);
    if (matByName.mat_broom_leather) matByName.mat_broom_leather.color.set(p.leather);
    if (matByName.mat_broom_brass) matByName.mat_broom_brass.color.set(p.brass);
    if (matByName.mat_broom_iron) matByName.mat_broom_iron.color.set(p.iron);
    if (matByName.mat_broom_gem) {
      matByName.mat_broom_gem.color.set(gHex);
      setDayEmissive(matByName.mat_broom_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_broom_gem, gHex, 1.45);
    }
  });

  const bristleGroup = makeGroup('broom_bristle_base');
  animGroup.add(bristleGroup);

  const bristleCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBristleBot * 0.92, 0],
    [L.rBristleBot, 0.032 * S],
    [L.rBristleBot * 0.96, L.waistY * 0.24],
    [L.rBristleMid * 0.88, L.waistY * 0.56],
    [L.rWaist * 1.18, L.waistY * 0.80],
    [L.rWaist * 0.96, L.waistY],
    [L.rWaist * 0.82, L.waistY + 0.032 * S],
    [0, L.waistY + 0.032 * S]
  ], 18);
  const bristleCore = markNamedPart(makeMesh('broom_bristle_core', bristleCoreGeo, matStraw));
  bristleGroup.add(bristleCore);
  bristleCoreGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + (rand() - 0.5) * 0.09;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rOuter = L.rBristleBot * (0.94 + (rand() - 0.5) * 0.08);
    const bundlePts = [
      [ca * L.rWaist * 0.72, L.waistY + 0.008 * S, sa * L.rWaist * 0.72],
      [ca * L.rBristleMid * 0.68, L.waistY * 0.66, sa * L.rBristleMid * 0.68],
      [ca * rOuter * 0.84, L.waistY * 0.30, sa * rOuter * 0.84],
      [ca * rOuter, 0.016 * S, sa * rOuter]
    ];
    const bGeo = makeTaperedTube(bundlePts, [0.024 * S, 0.034 * S, 0.044 * S, 0.036 * S], 10, 7, {
      profile: 'round'
    });
    const bMesh = makeMesh(`broom_straw_bundle_${i + 1}`, bGeo, i % 2 === 0 ? matStrawDark : matStraw);
    bristleGroup.add(bMesh);
    bGeo.dispose();
  }

  for (let i = 0; i < 6; i++) {
    const ang = ((i + 0.5) / 6) * Math.PI * 2 + (rand() - 0.5) * 0.12;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const tuftPts = [
      [ca * L.rBristleMid * 0.76, L.waistY * 0.38, sa * L.rBristleMid * 0.76],
      [ca * L.rBristleBot * 0.94, L.waistY * 0.16, sa * L.rBristleBot * 0.94],
      [ca * L.rBristleBot * 1.04, 0.014 * S, sa * L.rBristleBot * 1.04]
    ];
    const tGeo = makeTaperedTube(tuftPts, [0.022 * S, 0.026 * S, 0.014 * S], 8, 6, { profile: 'round' });
    const tMesh = makeMesh(`broom_bristle_tuft_${i + 1}`, tGeo, matStraw);
    bristleGroup.add(tMesh);
    tGeo.dispose();
  }

  const twineSpecs = [
    { name: 'broom_twine_lower', y: L.waistY * 0.66, r: L.rBristleMid * 0.74, tube: 0.013 * S },
    { name: 'broom_twine_upper', y: L.waistY * 0.84, r: L.rWaist * 1.24, tube: 0.014 * S }
  ];
  for (const tw of twineSpecs) {
    const twGeo = new THREE.TorusGeometry(tw.r, tw.tube, 8, 20);
    const twMesh = makeMesh(tw.name, twGeo, matLeather);
    twMesh.rotation.x = Math.PI * 0.5;
    twMesh.position.set(0, tw.y, 0);
    bristleGroup.add(twMesh);
    twGeo.dispose();
  }

  const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, seed: 11 });
  const twineKnot = makeMesh('broom_twine_knot', knotGeo, matLeather);
  twineKnot.position.set(L.rWaist * 0.96, L.waistY * 0.84, L.rWaist * 0.86);
  bristleGroup.add(twineKnot);
  knotGeo.dispose();

  const tailCordGeo = makeTaperedTube([
    [L.rWaist * 0.96, L.waistY * 0.83, L.rWaist * 0.86],
    [L.rBristleMid * 0.74, L.waistY * 0.62, L.rBristleMid * 0.64],
    [L.rBristleMid * 0.86, L.waistY * 0.44, L.rBristleMid * 0.68]
  ], [0.010 * S, 0.009 * S, 0.006 * S], 8, 6);
  const tailCord = makeMesh('broom_twine_tail', tailCordGeo, matLeather);
  bristleGroup.add(tailCord);
  tailCordGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.waistY, 0], {
    role: 'broom_sweep_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-32, 32] },
    defaultOpenRatio: sweepTilt
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_sweep_offset', {
    rot: [sweepTilt * 0.14, 0, -sweepTilt * 0.24]
  });

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [L.rCollar * 1.06, -0.036 * S],
    [L.rCollar * 1.12, -0.018 * S],
    [L.rCollar * 0.98, 0.0],
    [L.rCollar * 1.02, 0.044 * S],
    [L.rCollar * 1.10, 0.062 * S],
    [L.rCollar * 0.82, 0.078 * S],
    [L.rShaftBot * 1.24, 0.092 * S],
    [0, 0.092 * S]
  ], 18));
  const collarMesh = markNamedPart(makeMesh('broom_arcane_collar', collarGeo, matBrass));
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  const ferruleRingGeo = new THREE.TorusGeometry(L.rCollar * 1.04, 0.010 * S, 8, 18);
  const ferruleRing = makeMesh('broom_iron_band', ferruleRingGeo, matIron);
  ferruleRing.rotation.x = Math.PI * 0.5;
  ferruleRing.position.set(0, 0.022 * S, 0);
  leverOffset.add(ferruleRing);
  ferruleRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`broom_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * L.rCollar * 1.06, 0.022 * S, Math.sin(ang) * L.rCollar * 1.06);
    leverOffset.add(rv);
  }
  rivetGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.046 * S, 0.038 * S],
    [0.046 * S, 0.038 * S],
    [0.052 * S, 0.0],
    [0.036 * S, -0.042 * S],
    [0, -0.056 * S],
    [-0.036 * S, -0.042 * S],
    [-0.052 * S, 0.0]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const escutcheon = markNamedPart(makeMesh('broom_rune_escutcheon', escutcheonGeo, matIron));
  escutcheon.position.set(0, 0.024 * S, L.rCollar * 0.96);
  leverOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_broom_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#252B36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * (rad * 0.62);
      const py = cy + Math.sin(a) * (rad * 0.62);
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARC', cx, cy + 1, rad * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('broom_collar_rune_decal', escutcheon, matRuneDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', leverOffset, [0, 0.024 * S, L.rCollar + 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-360, 360], z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const coreGem = markNamedPart(makeMesh('broom_arcane_core_gem', coreGemGeo, matGem, false));
  coreGem.scale.set(0.86, 1.18, 0.72);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const prongGeo = makeTaperedTube([
      [sx * 0.022 * S, sy * 0.022 * S, -0.014 * S],
      [sx * 0.020 * S, sy * 0.024 * S, 0.002 * S],
      [sx * 0.011 * S, sy * 0.015 * S, 0.012 * S]
    ], [0.006 * S, 0.005 * S, 0.003 * S], 6, 6);
    const prong = makeMesh(`broom_core_prong_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, prongGeo, matBrass);
    corePivot.add(prong);
    prongGeo.dispose();
  }

  const sashKnotGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.9, seed: 23 });
  const sashKnot = makeMesh('broom_sash_knot', sashKnotGeo, matCloth);
  sashKnot.position.set(L.rCollar * 0.76, 0.032 * S, -L.rCollar * 0.76);
  leverOffset.add(sashKnot);
  sashKnotGeo.dispose();

  makeSkinnedTube('broom_ribbon_tail_long', [
    [L.rCollar * 0.72, 0.026 * S, -L.rCollar * 0.74],
    [L.rCollar * 1.48, -0.045 * S, -L.rCollar * 1.32],
    [L.rCollar * 1.92, -0.155 * S, -L.rCollar * 1.66],
    [L.rCollar * 2.15, -0.275 * S, -L.rCollar * 1.85]
  ], [0.020 * S, 0.024 * S, 0.028 * S, 0.018 * S], matCloth, {
    boneCount: 3,
    bonePrefix: 'ribbon_tail_a',
    parent: leverOffset,
    pinRoot: true,
    profile: 'ribbon',
    aspect: 0.28,
    normalHint: [0, 0, 1]
  });

  makeSkinnedTube('broom_ribbon_tail_short', [
    [L.rCollar * 0.68, 0.020 * S, -L.rCollar * 0.78],
    [L.rCollar * 0.98, -0.055 * S, -L.rCollar * 1.45],
    [L.rCollar * 1.16, -0.165 * S, -L.rCollar * 1.82]
  ], [0.018 * S, 0.022 * S, 0.014 * S], matCloth, {
    boneCount: 3,
    bonePrefix: 'ribbon_tail_b',
    parent: leverOffset,
    pinRoot: true,
    profile: 'ribbon',
    aspect: 0.28,
    normalHint: [0, 0, 1]
  });

  const shaftPts = [
    [0, -0.012 * S, 0],
    [0, L.gripStartY * 0.5, 0.004 * S],
    [0, L.gripStartY, 0],
    [0, L.gripEndY, 0],
    [0.012 * S, L.shaftLen * 0.64, -0.008 * S],
    [-0.010 * S, L.shaftLen * 0.84, 0.010 * S],
    [0, L.shaftLen, 0]
  ];
  const shaftRadii = [
    L.rShaftBot * 1.06,
    L.rShaftBot * 1.02,
    L.rShaftBot,
    L.rShaftBot * 0.96,
    L.rShaftBot * 0.92,
    L.rShaftTop * 1.02,
    L.rShaftTop
  ];
  const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 20, 12, { profile: 'round' });
  const shaftMesh = markNamedPart(makeMesh('broom_wooden_shaft', shaftGeo, matWood));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const gripGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.gripStartY) / Math.max(0.001, L.gripEndY - L.gripStartY);
      return L.rShaftBot * (1.0 - 0.04 * t);
    },
    L.gripStartY,
    L.gripEndY,
    { turns: 5.5, samples: 64, thickness: 0.006 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const gripMesh = markNamedPart(makeMesh('broom_leather_grip', gripGeo, matLeather));
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  for (const [tag, gy] of [['bot', L.gripStartY], ['top', L.gripEndY]]) {
    const gRingGeo = new THREE.TorusGeometry(L.rShaftBot * 1.04, 0.007 * S, 8, 16);
    const gRing = makeMesh(`broom_grip_ring_${tag}`, gRingGeo, matBrass);
    gRing.rotation.x = Math.PI * 0.5;
    gRing.position.set(0, gy, 0);
    leverOffset.add(gRing);
    gRingGeo.dispose();
  }

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rShaftTop * 1.08, -0.018 * S],
    [L.rShaftTop * 1.48, 0.008 * S],
    [L.rShaftTop * 1.56, 0.026 * S],
    [L.rShaftTop * 1.18, 0.046 * S],
    [L.rShaftTop * 0.72, 0.058 * S],
    [0, 0.062 * S]
  ], 14));
  const pommelCap = markNamedPart(makeMesh('broom_pommel_cap', pommelGeo, matBrass));
  pommelCap.position.set(0, L.shaftLen - 0.006 * S, 0);
  leverOffset.add(pommelCap);
  pommelGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const finialGem = makeMesh('broom_finial_gem', finialGemGeo, matGem, false);
  finialGem.position.set(0, L.shaftLen + 0.064 * S, 0);
  leverOffset.add(finialGem);
  finialGemGeo.dispose();

  let carrySlotParent = leverOffset;
  let carrySlotPos = [-0.14 * S, L.armAttachLocalY, 0.06 * S];

  if (L.hasSproutedArms) {
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const knotBGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.1, scaleY: 1.2, scaleZ: 1.0, seed: side === 'l' ? 31 : 47 });
      const branchKnot = makeMesh(`broom_arm_knot_${side}`, knotBGeo, matWood);
      branchKnot.position.set(sgn * (L.rShaftBot * 0.85), L.armAttachLocalY, 0);
      leverOffset.add(branchKnot);
      knotBGeo.dispose();

      const armBandGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14);
      const armBand = makeMesh(`broom_arm_collar_${side}`, armBandGeo, matBrass);
      armBand.rotation.y = Math.PI * 0.5;
      armBand.position.set(sgn * (L.rShaftBot * 1.15), L.armAttachLocalY, 0);
      leverOffset.add(armBand);
      armBandGeo.dispose();

      const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, leverOffset, [sgn * (L.rShaftBot * 0.95), L.armAttachLocalY, 0], {
        role: 'twig_arm',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-65, 45], y: [-35, 35], z: [-45, 45] }
      }));
      const armOffset = makeOffsetGroup(armPivot, `arm_${side}_offset`, {
        rot: [side === 'r' ? -0.18 : 0.14, 0, sgn * 0.10]
      });

      const armPts = [
        [0, 0, 0],
        [sgn * 0.105 * S, -0.032 * S, 0.032 * S],
        [sgn * 0.175 * S, -0.095 * S, 0.092 * S],
        [sgn * 0.195 * S, -0.072 * S, 0.165 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.021 * S, 0.017 * S, 0.015 * S, 0.013 * S], 12, 8, { profile: 'round' });
      const armMesh = markNamedPart(makeMesh(`broom_twig_arm_${side}`, armGeo, matWood));
      armOffset.add(armMesh);
      armGeo.dispose();

      const handPos = [sgn * 0.198 * S, -0.068 * S, 0.178 * S];
      const palmGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.042 * S, 0.010 * S, 2, roleProfile.smoothness);
      const palm = makeMesh(`broom_twig_palm_${side}`, palmGeo, matWood);
      palm.position.set(handPos[0], handPos[1], handPos[2]);
      armOffset.add(palm);
      palmGeo.dispose();

      const thumbGeo = makeTaperedTube([
        [handPos[0] - sgn * 0.012 * S, handPos[1] + 0.008 * S, handPos[2] - 0.004 * S],
        [handPos[0] - sgn * 0.024 * S, handPos[1] + 0.024 * S, handPos[2] + 0.016 * S]
      ], [0.009 * S, 0.006 * S], 6, 6);
      const thumb = makeMesh(`broom_twig_thumb_${side}`, thumbGeo, matWood);
      armOffset.add(thumb);
      thumbGeo.dispose();

      for (let fi = 0; fi < 2; fi++) {
        const fzOff = (fi - 0.5) * 0.016 * S;
        const fingerGeo = makeTaperedTube([
          [handPos[0] + sgn * 0.006 * S, handPos[1] + fzOff * 0.6, handPos[2] + 0.016 * S],
          [handPos[0] + sgn * 0.010 * S, handPos[1] - 0.006 * S + fzOff, handPos[2] + 0.044 * S]
        ], [0.008 * S, 0.005 * S], 6, 6);
        const finger = makeMesh(`broom_twig_finger_${side}_${fi + 1}`, fingerGeo, matWood);
        armOffset.add(finger);
        fingerGeo.dispose();
      }

      if (side === 'l') {
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
          [0, 0],
          [0.018 * S, 0.014 * S],
          [0.022 * S, 0.036 * S],
          [0, 0.056 * S],
          [-0.018 * S, 0.034 * S],
          [-0.014 * S, 0.012 * S]
        ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
        const sproutLeaf = makeMesh('broom_arm_sprout_leaf', leafGeo, matCloth);
        sproutLeaf.position.set(sgn * 0.118 * S, -0.024 * S, 0.042 * S);
        sproutLeaf.rotation.set(0.35, -0.42, -0.52);
        armOffset.add(sproutLeaf);
        leafGeo.dispose();
      } else {
        carrySlotParent = armOffset;
        carrySlotPos = [handPos[0], handPos[1] - 0.022 * S, handPos[2] + 0.024 * S];
      }
    }
  }

  if (L.hasWizardHat) {
    const hatPivot = markNamedPart(mountPivotAtLocal('hat_pivot', leverOffset, [0, L.shaftLen + 0.026 * S, 0], {
      role: 'wizard_hat_bob',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-18, 18], y: [-25, 25], z: [-18, 18] }
    }));
    const hatOffset = makeOffsetGroup(hatPivot, 'hat_tilt_offset', { rot: [-0.08, 0.16, -0.14] });

    const brimGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.105 * S, -0.010 * S],
      [0.205 * S, -0.022 * S],
      [0.235 * S, -0.012 * S],
      [0.225 * S, 0.008 * S],
      [0.128 * S, 0.022 * S],
      [0, 0.024 * S]
    ], 22);
    const brimMesh = markNamedPart(makeMesh('broom_hat_brim', brimGeo, matCloth));
    hatOffset.add(brimMesh);
    brimGeo.dispose();

    const coneGeo = makeTaperedTube([
      [0, 0.008 * S, 0],
      [0.012 * S, 0.125 * S, -0.018 * S],
      [0.048 * S, 0.245 * S, -0.056 * S],
      [0.112 * S, 0.315 * S, -0.112 * S],
      [0.148 * S, 0.285 * S, -0.152 * S]
    ], [0.118 * S, 0.082 * S, 0.046 * S, 0.020 * S, 0.007 * S], 16, 12, { profile: 'round' });
    const coneMesh = markNamedPart(makeMesh('broom_hat_cone', coneGeo, matCloth));
    hatOffset.add(coneMesh);
    coneGeo.dispose();

    const hatBandGeo = makeLatheProfile([
      [0, 0.014 * S],
      [0.122 * S, 0.014 * S],
      [0.125 * S, 0.054 * S],
      [0.112 * S, 0.058 * S],
      [0, 0.058 * S]
    ], 18);
    const hatBand = makeMesh('broom_hat_band', hatBandGeo, matLeather);
    hatOffset.add(hatBand);
    hatBandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.8));
    const hatBuckle = makeMesh('broom_hat_buckle', buckleGeo, matBrass);
    hatBuckle.position.set(0, 0.036 * S, 0.118 * S);
    hatOffset.add(hatBuckle);
    buckleGeo.dispose();

    const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const hatStar = makeMesh('broom_hat_star_gem', starGemGeo, matGem, false);
    hatStar.position.set(0, 0.036 * S, 0.130 * S);
    hatOffset.add(hatStar);
    starGemGeo.dispose();
  }

  addSocket('interior_socket', leverOffset, [0, 0.024 * S, L.rCollar + 0.042 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', leverOffset, [0, L.shaftLen + 0.072 * S, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'pickup']
  });
  addSocket('slot_1', carrySlotParent, carrySlotPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(bristleGroup, {
    name: 'col_broom_bristles',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftMesh, {
    name: 'col_broom_shaft',
    type: 'capsule',
    parentNode: leverOffset,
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