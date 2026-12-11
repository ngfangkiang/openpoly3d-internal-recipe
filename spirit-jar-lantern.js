// Asset: spirit_jar_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Hinged brass-caged apothecary spirit jar with glowing wisp core, swinging bail, and rune talisman

export const meta = {
  id: 'spirit_jar_lantern',
  name: 'Spirit Jar Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['lantern', 'spirit', 'jar', 'magic', 'lamp', 'fantasy', 'arcane', 'glow'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glass spirit chamber for wisp cores or arcane status VFX',
    top_stack: 'Crown apex on the hinged brass lid for small charms or aura effects',
    hang_point: 'Top arch of the swinging carry bail for ceiling hooks or lantern poles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ectoplasm_teal',
      options: ['ectoplasm_teal', 'ember_wisp', 'amethyst_veil']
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
      max: 0.64,
      step: 0.02
    },
    cageRibCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ectoplasm Apothecary Lantern',
      values: { colorway: 'ectoplasm_teal', accentColor: '', jarHeight: 0.48, cageRibCount: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Charmed Uncaged Jar',
      values: { colorway: 'ember_wisp', accentColor: '', jarHeight: 0.38, cageRibCount: 0, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Reliquary Lantern',
      values: { colorway: 'amethyst_veil', accentColor: '', jarHeight: 0.62, cageRibCount: 6, openAmount: 0.4, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Unsealed Night Wisp',
      values: { colorway: 'ectoplasm_teal', accentColor: '#00E5FF', jarHeight: 0.50, cageRibCount: 4, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Twin-Arch Ember Lantern',
      values: { colorway: 'ember_wisp', accentColor: '#FF9E2C', jarHeight: 0.44, cageRibCount: 2, openAmount: 0.2, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wrought_iron_lantern_hook',
    'alchemist_spirit_vial',
    'arcane_rune_pedestal',
    'firefly_camp_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ectoplasm_teal', 'ember_wisp', 'amethyst_veil'], 'ectoplasm_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.36, 0.64, 0.48);
  const rawRibs = clampInt(options.cageRibCount, 0, 6, 4);
  const cageRibCount = rawRibs % 2 === 0 ? rawRibs : rawRibs - 1;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, cageRibCount, openAmount, nightMode, scale: scaleVal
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
    ectoplasm_teal: {
      iron: '#343B46', brass: '#D4A24C', leather: '#6B4226', cork: '#B88A58',
      moss: '#3B6E52', glass: '#9CE8F2', core: '#00E5FF', seal: '#C93B4B', paper: '#F3E5C8'
    },
    ember_wisp: {
      iron: '#3B3430', brass: '#DF9F42', leather: '#5A321C', cork: '#A97A4B',
      moss: '#5C5242', glass: '#F6CFA0', core: '#FF9E2C', seal: '#B22B3A', paper: '#F6E7CB'
    },
    amethyst_veil: {
      iron: '#2E2B3D', brass: '#C8A86B', leather: '#4B3246', cork: '#9E7858',
      moss: '#463C61', glass: '#C6B4F4', core: '#D45BFF', seal: '#8F2D6B', paper: '#EDE2F2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ectoplasm_teal;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.026 * S;
  const baseH = 0.068 * S;
  const jarH = jarHeight * S;
  const rBase = 0.148 * S;
  const rBelly = 0.142 * S;
  const rNeck = 0.088 * S;
  const rNeckCollar = 0.098 * S;
  const rCork = 0.072 * S;
  const jarBaseY = footH + baseH - 0.012 * S;
  const neckBotY = jarBaseY + jarH * 0.78;
  const rimY = jarBaseY + jarH;
  const lidH = 0.108 * S;
  const lidCrownTopY = lidH + 0.036 * S;
  const bailH = 0.138 * S;
  const wispY = jarBaseY + jarH * 0.44;
  const rWisp = 0.048 * S;

  const L = strictLayout({
    S, footH, baseH, jarH, rBase, rBelly, rNeck, rNeckCollar, rCork,
    jarBaseY, neckBotY, rimY, lidH, lidCrownTopY, bailH, wispY, rWisp, cageRibCount
  });

  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCork = makeMat('mat_lantern_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matMoss = makeMat('mat_lantern_moss', 'stone_mineral', {
    color: pal.moss, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPaper = makeMat('mat_lantern_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matSeal = makeMat('mat_lantern_seal', 'secondary_trim', {
    color: pal.seal, roughness: 0.44, metalness: 0.05
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 6
  });
  const matSpiritCore = makeMat('mat_spirit_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSpiritEye = makeMat('mat_spirit_eye', 'primary_surface', {
    color: '#19202B', roughness: 0.10, metalness: 0.14
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ectoplasm_teal;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_cork) matByName.mat_lantern_cork.color.set(p.cork);
    if (matByName.mat_lantern_moss) matByName.mat_lantern_moss.color.set(p.moss);
    if (matByName.mat_lantern_paper) matByName.mat_lantern_paper.color.set(p.paper);
    if (matByName.mat_lantern_seal) matByName.mat_lantern_seal.color.set(p.seal);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_spirit_core) {
      matByName.mat_spirit_core.color.set(cHex);
      setDayEmissive(matByName.mat_spirit_core, cHex, 0.38);
      setNightEmissive(matByName.mat_spirit_core, cHex, 1.65);
    }
  });

  // 1. Forged Pedestal Base & 4 Grounded Feet
  const baseProfile = [
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase, L.baseH * 0.18],
    [L.rBase * 0.96, L.baseH * 0.45],
    [L.rBase * 0.88, L.baseH * 0.72],
    [L.rBase * 0.94, L.baseH * 0.92],
    [L.rBase * 0.86, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 16));
  const baseMesh = markNamedPart(makeMesh('lantern_pedestal_base', baseGeo, matIron));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.93, 0],
    [L.rBase * 0.98, 0.014 * S],
    [L.rBase * 0.92, 0.028 * S],
    [0, 0.028 * S]
  ], 16));
  const lowerCollar = markNamedPart(makeMesh('lantern_lower_brass_collar', lowerCollarGeo, matBrass));
  lowerCollar.position.set(0, L.footH + L.baseH - 0.010 * S, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.010 * S, 0.056 * S, 0.012 * S, 2, 2.35));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, (L.footH + 0.010 * S) * 0.5, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front pedestal plaque & rear maker's stamp boss
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const frontPlaque = markNamedPart(makeMesh('lantern_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.baseH * 0.48, L.rBase * 0.93);
  animGroup.add(frontPlaque);

  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.030 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const rearBoss = makeMesh('lantern_rear_stamp_boss', rearBossGeo, matBrass);
  rearBoss.position.set(0, L.footH + L.baseH * 0.48, -L.rBase * 0.93);
  animGroup.add(rearBoss);
  plaqueGeo.dispose();
  rearBossGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPIRITUS', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('lantern_plaque_emblem', frontPlaque, matPlaqueDecal, [0.072 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 2. Interior Moss Bed, Crystals & Glowing Spirit Wisp (core_pivot)
  const mossGeo = makeSmoothBlob(L.rBelly * 0.62, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.0, scaleY: 0.30, scaleZ: 1.0, seed: 11
  });
  const mossBed = markNamedPart(makeMesh('lantern_interior_moss', mossGeo, matMoss));
  mossBed.position.set(0, L.jarBaseY + 0.022 * S, 0);
  animGroup.add(mossBed);
  mossGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (const [ci, cx, cy, cz, cs] of [
    [1, -0.046, 0.032, 0.024, 0.95],
    [2, 0.044, 0.036, -0.028, 1.10],
    [3, 0.008, 0.030, -0.048, 0.78]
  ]) {
    const crys = makeMesh(`lantern_bed_crystal_${ci}`, crystalGeo, matSpiritCore, false);
    crys.position.set(cx * S, L.jarBaseY + cy * S, cz * S);
    crys.scale.set(cs * 0.75, cs * 1.35, cs * 0.75);
    crys.rotation.set(0.2 * ci, 0.8 * ci, -0.15 * ci);
    animGroup.add(crys);
  }
  crystalGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wispY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
  }));

  const wispBodyGeo = makeSmoothBlob(L.rWisp, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.4, scaleX: 0.96, scaleY: 1.18, scaleZ: 0.94, seed: 5
  });
  const wispBody = markNamedPart(makeMesh('spirit_wisp_body', wispBodyGeo, matSpiritCore, false));
  wispBody.userData.allowFloat = true;
  corePivot.add(wispBody);
  wispBodyGeo.dispose();

  const wispTailPts = [
    [0, -L.rWisp * 0.7, 0],
    [0.016 * S, -L.rWisp * 1.45, -0.014 * S],
    [-0.018 * S, -L.rWisp * 2.15, -0.024 * S],
    [-0.006 * S, -L.rWisp * 2.65, 0.004 * S]
  ];
  const wispTailGeo = makeTaperedTube(wispTailPts, [L.rWisp * 0.42, L.rWisp * 0.28, L.rWisp * 0.14, 0.004 * S], 12, 8);
  const wispTail = makeMesh('spirit_wisp_tail', wispTailGeo, matSpiritCore, false);
  wispTail.userData.allowFloat = true;
  corePivot.add(wispTail);
  wispTailGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eye = makeMesh(`spirit_wisp_eye_${side}`, eyeGeo, matSpiritEye, false);
    eye.position.set(sx * 0.016 * S, 0.008 * S, L.rWisp * 0.88);
    eye.scale.set(0.85, 1.18, 0.65);
    eye.userData.allowFloat = true;
    corePivot.add(eye);
  }
  eyeGeo.dispose();

  const moteGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [mi, mx, my, mz, ms] of [
    [1, 0.068, 0.048, 0.028, 0.95],
    [2, -0.064, -0.036, 0.038, 0.80],
    [3, 0.024, 0.072, -0.056, 0.72]
  ]) {
    const mote = makeMesh(`spirit_satellite_mote_${mi}`, moteGeo, matSpiritCore, false);
    mote.position.set(mx * S, my * S, mz * S);
    mote.scale.setScalar(ms);
    mote.userData.allowFloat = true;
    corePivot.add(mote);
  }
  moteGeo.dispose();

  // 3. Blown-Glass Apothecary Jar Body
  const jarProfile = [
    [0, 0],
    [L.rBase * 0.76, 0],
    [L.rBelly * 0.96, L.jarH * 0.14],
    [L.rBelly, L.jarH * 0.36],
    [L.rBelly * 0.98, L.jarH * 0.58],
    [L.rBelly * 0.80, L.jarH * 0.74],
    [L.rNeck, L.jarH * 0.84],
    [L.rNeck * 0.98, L.jarH * 0.93],
    [L.rNeck * 1.08, L.jarH * 0.97],
    [L.rNeck * 1.04, L.jarH],
    [0, L.jarH]
  ];
  const jarGeo = makeLatheProfile(jarProfile, 22);
  const jarMesh = markNamedPart(makeMesh('lantern_glass_jar', jarGeo, matGlass, false));
  jarMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(jarMesh);
  jarGeo.dispose();

  // 4. Leather Neck Wrap, Buckle & Upper Brass Collar
  const leatherCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.06, 0],
    [L.rNeck * 1.12, 0.016 * S],
    [L.rNeck * 1.08, 0.032 * S],
    [0, 0.032 * S]
  ], 18);
  const leatherCollar = markNamedPart(makeMesh('lantern_leather_neck_wrap', leatherCollarGeo, matLeather));
  leatherCollar.position.set(0, L.neckBotY + 0.008 * S, 0);
  animGroup.add(leatherCollar);
  leatherCollarGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  const neckBuckle = makeMesh('lantern_neck_buckle', buckleGeo, matBrass);
  neckBuckle.position.set(L.rNeck * 1.12, L.neckBotY + 0.024 * S, 0.012 * S);
  animGroup.add(neckBuckle);
  buckleGeo.dispose();

  const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNeckCollar * 0.96, 0],
    [L.rNeckCollar * 1.04, 0.012 * S],
    [L.rNeckCollar * 1.06, 0.028 * S],
    [L.rNeckCollar * 0.98, 0.038 * S],
    [0, 0.038 * S]
  ], 18));
  const upperCollar = markNamedPart(makeMesh('lantern_upper_brass_collar', upperCollarGeo, matBrass));
  upperCollar.position.set(0, L.rimY - 0.036 * S, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  // 5. Parametric Brass Cage Ribs & Mid Guard Hoop (structure knob: cageRibCount)
  if (L.cageRibCount > 0) {
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < L.cageRibCount; i++) {
      const ang = (i / L.cageRibCount) * Math.PI * 2 + Math.PI / L.cageRibCount;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rBot = L.rBase * 0.92;
      const rMid = L.rBelly + 0.018 * S;
      const rShd = L.rBelly * 0.88 + 0.016 * S;
      const rTop = L.rNeckCollar * 0.99;

      const ribPts = [
        [ca * rBot, L.footH + L.baseH + 0.004 * S, sa * rBot],
        [ca * rMid, L.jarBaseY + L.jarH * 0.24, sa * rMid],
        [ca * (rMid + 0.004 * S), L.jarBaseY + L.jarH * 0.50, sa * (rMid + 0.004 * S)],
        [ca * rShd, L.jarBaseY + L.jarH * 0.74, sa * rShd],
        [ca * rTop, L.rimY - 0.018 * S, sa * rTop]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0095 * S, 16, 6, { profile: 'strap', aspect: 1.45 });
      const ribMesh = makeMesh(`lantern_cage_rib_${i + 1}`, ribGeo, matBrass);
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const botRiv = makeMesh(`lantern_rib_rivet_bot_${i + 1}`, rivetGeo, matIron);
      botRiv.position.set(ca * (rBot + 0.006 * S), L.footH + L.baseH + 0.006 * S, sa * (rBot + 0.006 * S));
      animGroup.add(botRiv);

      const topRiv = makeMesh(`lantern_rib_rivet_top_${i + 1}`, rivetGeo, matIron);
      topRiv.position.set(ca * (rTop + 0.006 * S), L.rimY - 0.018 * S, sa * (rTop + 0.006 * S));
      animGroup.add(topRiv);
    }
    rivetGeo.dispose();

    if (L.cageRibCount >= 4) {
      const hoopGeo = new THREE.TorusGeometry(L.rBelly + 0.017 * S, 0.008 * S, 8, 24);
      const midHoop = markNamedPart(makeMesh('lantern_mid_guard_hoop', hoopGeo, matIron));
      midHoop.rotation.x = Math.PI * 0.5;
      midHoop.position.set(0, L.jarBaseY + L.jarH * 0.48, 0);
      animGroup.add(midHoop);
      hoopGeo.dispose();
    }
  }

  // 6. Hero Asymmetry: Dangling Arcane Rune Talisman & Wax Seal
  const talismanAng = -0.62;
  const tx = Math.sin(talismanAng) * (L.rNeckCollar + 0.022 * S);
  const tz = Math.cos(talismanAng) * (L.rNeckCollar + 0.022 * S);
  const charmRing = makeMesh('lantern_talisman_ring', new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12), matBrass);
  charmRing.position.set(tx, L.rimY - 0.024 * S, tz);
  charmRing.rotation.y = talismanAng;
  animGroup.add(charmRing);

  const talismanGeo = makeRoundedBox(0.056 * S, 0.096 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const talismanMesh = markNamedPart(makeMesh('lantern_rune_talisman', talismanGeo, matPaper));
  const microTilt = (rand() - 0.5) * 0.08;
  talismanMesh.position.set(tx * 1.18, L.rimY - 0.082 * S, tz * 1.18);
  talismanMesh.rotation.set(-0.18, talismanAng, 0.08 + microTilt);
  animGroup.add(talismanMesh);
  talismanGeo.dispose();

  const sealGeo = new THREE.CylinderGeometry(0.012 * S, 0.013 * S, 0.008 * S, 10);
  const waxSeal = makeMesh('lantern_talisman_wax_seal', sealGeo, matSeal);
  waxSeal.rotation.x = Math.PI * 0.5;
  waxSeal.position.set(0, 0.032 * S, 0.005 * S);
  talismanMesh.add(waxSeal);
  sealGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_talisman_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E2A2B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.moveTo(w * 0.28, h * 0.42);
    ctx2d.lineTo(w * 0.72, h * 0.42);
    ctx2d.moveTo(w * 0.34, h * 0.66);
    ctx2d.lineTo(w * 0.66, h * 0.66);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 22, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 128, height: 256, roughness: 0.75, metalness: 0.02 });
  mountSurfaceDecal('lantern_talisman_glyph', talismanMesh, matRuneDecal, [0.044 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0025 * S,
    parent: talismanMesh
  });

  // Front Latch Plate & Glowing Lock Gem (Interactive Affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.024 * S], [0.022 * S, 0.024 * S], [0.016 * S, -0.026 * S], [0, -0.036 * S], [-0.016 * S, -0.026 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const frontLatch = markNamedPart(makeMesh('lantern_front_latch', latchGeo, matBrass));
  frontLatch.position.set(0, L.rimY - 0.018 * S, L.rNeckCollar + 0.008 * S);
  animGroup.add(frontLatch);
  latchGeo.dispose();

  const latchGem = makeMesh('lantern_latch_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matSpiritCore, false);
  latchGem.position.set(0, L.rimY - 0.016 * S, L.rNeckCollar + 0.018 * S);
  animGroup.add(latchGem);

  // Rear Hinge Knuckle & Lower Strap (Back-3/4 Polish)
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.048 * S, 10);
  const hingeBarrel = markNamedPart(makeMesh('lantern_rear_hinge_barrel', hingeBarrelGeo, matIron));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, L.rimY, -L.rNeckCollar - 0.004 * S);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  // 7. Hinged Brass Dome Lid, Cork Plug & Chimney Crown (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rNeckCollar], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });

  const corkGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rCork * 0.84, -0.032 * S],
    [L.rCork, 0.004 * S],
    [0, 0.004 * S]
  ], 16);
  const corkPlug = markNamedPart(makeMesh('lantern_cork_stopper', corkGeo, matCork));
  corkPlug.position.set(0, 0, L.rNeckCollar);
  lidOffset.add(corkPlug);
  corkGeo.dispose();

  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNeckCollar * 1.08, 0],
    [L.rNeckCollar * 1.12, 0.014 * S],
    [L.rNeckCollar * 0.94, 0.044 * S],
    [L.rNeckCollar * 0.62, 0.072 * S],
    [L.rNeckCollar * 0.44, 0.088 * S],
    [L.rNeckCollar * 0.52, L.lidH],
    [0, L.lidH]
  ], 18));
  const lidDome = markNamedPart(makeMesh('lantern_lid_dome', lidDomeGeo, matBrass));
  lidDome.position.set(0, 0, L.rNeckCollar);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const ventCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNeckCollar * 0.58, 0],
    [L.rNeckCollar * 0.46, 0.018 * S],
    [L.rNeckCollar * 0.22, 0.030 * S],
    [0, 0.036 * S]
  ], 14));
  const ventCap = makeMesh('lantern_chimney_cap', ventCapGeo, matIron);
  ventCap.position.set(0, L.lidH - 0.002 * S, L.rNeckCollar);
  lidOffset.add(ventCap);
  ventCapGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`lantern_bail_lug_${side}`, lugGeo, matIron);
    lug.position.set(sx * L.rNeckCollar * 0.96, 0.022 * S, L.rNeckCollar);
    lidOffset.add(lug);
  }
  lugGeo.dispose();

  // 8. Swinging Carry Bail Handle (bail_pivot on lidOffset — zero sweep clip)
  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', lidOffset, [0, 0.028 * S, L.rNeckCollar], {
    role: 'carry_bail',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] }
  }));

  const rBailX = L.rNeckCollar * 1.02;
  const bailPts = [
    [-rBailX, 0, 0],
    [-rBailX * 1.12, L.bailH * 0.48, 0],
    [-rBailX * 0.72, L.bailH * 0.92, 0],
    [0, L.bailH, 0],
    [rBailX * 0.72, L.bailH * 0.92, 0],
    [rBailX * 1.12, L.bailH * 0.48, 0],
    [rBailX, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 20, 8);
  const bailMesh = markNamedPart(makeMesh('lantern_carry_bail', bailGeo, matIron));
  bailPivot.add(bailMesh);
  bailGeo.dispose();

  const gripPts = [
    [-rBailX * 0.34, L.bailH * 0.975, 0],
    [0, L.bailH, 0],
    [rBailX * 0.34, L.bailH * 0.975, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.013 * S, 0.015 * S, 0.013 * S], 10, 8);
  const bailGrip = makeMesh('lantern_bail_leather_grip', gripGeo, matLeather);
  bailPivot.add(bailGrip);
  gripGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.wispY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownTopY, L.rNeckCollar], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('hang_point', bailPivot, [0, L.bailH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_spirit_jar_lantern',
    type: 'capsule',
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