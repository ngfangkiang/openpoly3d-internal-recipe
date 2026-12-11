// Asset: mounted_boar_head | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized wall-mounted wild boar hunting trophy on a layered heraldic wood shield plaque.
// Features sculpted boar snout/jowls, upward-curving tusks, tufted mane, engraved brass nameplate, and optional crossed hunting spears.

export const meta = {
  id: 'mounted_boar_head',
  name: 'Mounted Boar Head',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_trophy', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'trophy', 'boar', 'hunting', 'wall_mount', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush with wall surface (+Z outward)',
    top_stack: 'Crown of the boar head for optional hats, garlands, or status icons',
    mouth_fx: 'Snout and tusk tip anchor for steam, snort, or cursed ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tuscan_tavern',
      options: ['tuscan_tavern', 'nordic_iron', 'gilded_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tuskSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCrossedDaggers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrophyCrown: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Tavern Trophy Boar',
      values: {
        colorway: 'tuscan_tavern',
        accentColor: '',
        tuskSize: 1.0,
        hasCrossedDaggers: true,
        hasTrophyCrown: false,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Iron Lodge Mount',
      values: {
        colorway: 'nordic_iron',
        accentColor: '',
        tuskSize: 0.75,
        hasCrossedDaggers: false,
        hasTrophyCrown: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Royal Boar King',
      values: {
        colorway: 'gilded_royal',
        accentColor: '',
        tuskSize: 1.35,
        hasCrossedDaggers: true,
        hasTrophyCrown: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Cursed Ember Trophy',
      values: {
        colorway: 'nordic_iron',
        accentColor: '#FF5A1F',
        tuskSize: 1.15,
        hasCrossedDaggers: true,
        hasTrophyCrown: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Crowned Gilded Crest',
      values: {
        colorway: 'gilded_royal',
        accentColor: '#00E5FF',
        tuskSize: 1.25,
        hasCrossedDaggers: false,
        hasTrophyCrown: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'wooden_tavern_sign',
    'medieval_oak_barrel',
    'forged_iron_chandelier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tuscan_tavern', 'nordic_iron', 'gilded_royal'], 'tuscan_tavern');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tuskSize = clamp(options.tuskSize, 0.75, 1.35, 1.0);
  const hasCrossedDaggers = options.hasCrossedDaggers !== undefined ? Boolean(options.hasCrossedDaggers) : true;
  const hasTrophyCrown = options.hasTrophyCrown !== undefined ? Boolean(options.hasTrophyCrown) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    tuskSize,
    hasCrossedDaggers,
    hasTrophyCrown,
    nightMode,
    scale: scaleVal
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
    tuscan_tavern: {
      plaqueOuter: '#6B4226',
      plaqueInner: '#8E5B36',
      hide: '#5E4638',
      hideDark: '#3E2D24',
      snout: '#8B5E52',
      ivory: '#F2E4C9',
      brass: '#D4A24C',
      iron: '#3A414A',
      eye: '#FF8C24',
      crownGem: '#C93B4B'
    },
    nordic_iron: {
      plaqueOuter: '#44352B',
      plaqueInner: '#5E4C40',
      hide: '#4B484B',
      hideDark: '#2C2A2E',
      snout: '#6E5552',
      ivory: '#E8DEC8',
      brass: '#A6B0BC',
      iron: '#2E343D',
      eye: '#FF5A1F',
      crownGem: '#00E5FF'
    },
    gilded_royal: {
      plaqueOuter: '#542B22',
      plaqueInner: '#7B3E2E',
      hide: '#6E4B35',
      hideDark: '#3B261C',
      snout: '#9A685B',
      ivory: '#FFF4DC',
      brass: '#E5B94E',
      iron: '#423834',
      eye: '#FF9E2C',
      crownGem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tuscan_tavern;
  const eyeHex = resolveHex(accentColor, pal.eye);
  const gemHex = resolveHex(accentColor, pal.crownGem);

  const S = scaleVal;
  const L = strictLayout({
    S,
    tuskScale: tuskSize,
    plaqueW: 0.56 * S,
    plaqueH: 0.68 * S,
    plaqueOuterD: 0.036 * S,
    plaqueOuterZ: 0.032 * S,
    plaqueInnerD: 0.018 * S,
    plaqueInnerZ: 0.056 * S,
    plateW: 0.21 * S,
    plateH: 0.068 * S,
    plateD: 0.014 * S,
    plateY: -0.225 * S,
    plateZ: 0.068 * S,
    neckY: 0.045 * S,
    neckStartZ: 0.046 * S,
    neckEndZ: 0.215 * S,
    headY: 0.055 * S,
    headStartZ: 0.165 * S,
    snoutTipZ: 0.535 * S,
    snoutTipY: -0.028 * S,
    rSnoutW: 0.064 * S,
    rSnoutH: 0.054 * S,
    rEye: 0.022 * S,
    rStud: 0.013 * S,
    spearLen: 0.88 * S,
    spearZBack: 0.011 * S,
    spearZFront: 0.021 * S
  });

  const matPlaqueOuter = makeMat('mat_plaque_outer', 'wood_natural', {
    color: pal.plaqueOuter,
    roughness: 0.78,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matPlaqueInner = makeMat('mat_plaque_inner', 'secondary_trim', {
    color: pal.plaqueInner,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matHide = makeMat('mat_boar_hide', 'organic_skin', {
    color: pal.hide,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'hide_wrinkle',
    aoMode: 'warm'
  });
  const matMane = makeMat('mat_boar_mane', 'cloth_accent', {
    color: pal.hideDark,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSnout = makeMat('mat_boar_snout', 'organic_skin', {
    color: pal.snout,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matIvory = makeMat('mat_boar_ivory', 'primary_surface', {
    color: pal.ivory,
    roughness: 0.34,
    metalness: 0.04,
    microTexture: true,
    microKind: 'horn_bone'
  });
  const matBrass = makeMat('mat_trophy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_trophy_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.35,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matEye = makeMat('mat_boar_eye', 'emissive_core', {
    color: eyeHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: eyeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: eyeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: eyeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_crown_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tuscan_tavern;
    const eHex = rHex(applied.accentColor, p.eye);
    const gHex = rHex(applied.accentColor, p.crownGem);
    if (matByName.mat_plaque_outer) matByName.mat_plaque_outer.color.set(p.plaqueOuter);
    if (matByName.mat_plaque_inner) matByName.mat_plaque_inner.color.set(p.plaqueInner);
    if (matByName.mat_boar_hide) matByName.mat_boar_hide.color.set(p.hide);
    if (matByName.mat_boar_mane) matByName.mat_boar_mane.color.set(p.hideDark);
    if (matByName.mat_boar_snout) matByName.mat_boar_snout.color.set(p.snout);
    if (matByName.mat_boar_ivory) matByName.mat_boar_ivory.color.set(p.ivory);
    if (matByName.mat_trophy_brass) matByName.mat_trophy_brass.color.set(p.brass);
    if (matByName.mat_trophy_iron) matByName.mat_trophy_iron.color.set(p.iron);
    if (matByName.mat_boar_eye) {
      matByName.mat_boar_eye.color.set(eHex);
      setDayEmissive(matByName.mat_boar_eye, eHex, 0.14);
      setNightEmissive(matByName.mat_boar_eye, eHex, 1.45);
    }
    if (matByName.mat_crown_gem) {
      matByName.mat_crown_gem.color.set(gHex);
      setDayEmissive(matByName.mat_crown_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_crown_gem, gHex, 1.25);
    }
  });

  const plaqueGroup = makeGroup('plaque_assembly');
  animGroup.add(plaqueGroup);

  const hw = L.plaqueW * 0.5;
  const hh = L.plaqueH * 0.5;
  const outerShieldPts = [
    [0, hh],
    [hw * 0.62, hh * 0.92],
    [hw, hh * 0.66],
    [hw * 0.94, 0.02 * S],
    [hw * 0.72, -hh * 0.56],
    [0, -hh],
    [-hw * 0.72, -hh * 0.56],
    [-hw * 0.94, 0.02 * S],
    [-hw, hh * 0.66],
    [-hw * 0.62, hh * 0.92]
  ];
  const plaqueOuterGeo = makeBeveledExtrude(outerShieldPts, L.plaqueOuterD, 0.011 * S, {
    axis: 'z',
    cornerRadius: 0.024 * S,
    bevelSegments: 2
  });
  const plaqueOuter = markNamedPart(makeMesh('plaque_outer', plaqueOuterGeo, matPlaqueOuter));
  plaqueOuter.position.set(0, 0, L.plaqueOuterZ);
  plaqueGroup.add(plaqueOuter);
  plaqueOuterGeo.dispose();

  const innerScale = 0.84;
  const innerShieldPts = outerShieldPts.map(([x, y]) => [x * innerScale, y * innerScale]);
  const plaqueInnerGeo = makeBeveledExtrude(innerShieldPts, L.plaqueInnerD, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  });
  const plaqueInner = markNamedPart(makeMesh('plaque_inner', plaqueInnerGeo, matPlaqueInner));
  plaqueInner.position.set(0, 0, L.plaqueInnerZ);
  plaqueGroup.add(plaqueInner);
  plaqueInnerGeo.dispose();

  const backCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.014 * S, 0.005 * S, 2, 2.5));
  const backCleatTop = makeMesh('plaque_back_cleat_top', backCleatGeo, matIron);
  backCleatTop.position.set(0, hh * 0.44, 0.010 * S);
  plaqueGroup.add(backCleatTop);
  const backCleatBot = makeMesh('plaque_back_cleat_bot', backCleatGeo, matIron);
  backCleatBot.position.set(0, -hh * 0.36, 0.010 * S);
  plaqueGroup.add(backCleatBot);
  backCleatGeo.dispose();

  const hangBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const hangBracket = markNamedPart(makeMesh('plaque_hang_bracket', hangBracketGeo, matIron));
  hangBracket.position.set(0, hh * 0.94, L.plaqueOuterZ + 0.006 * S);
  plaqueGroup.add(hangBracket);
  hangBracketGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('plaque_hang_ring', hangRingGeo, matBrass));
  hangRing.position.set(0, hh * 1.03, L.plaqueOuterZ + 0.006 * S);
  plaqueGroup.add(hangRing);
  hangRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(L.rStud, 10, 8);
  const studCoords = [
    [-hw * 0.72, hh * 0.56],
    [hw * 0.72, hh * 0.56],
    [-hw * 0.68, -hh * 0.06],
    [hw * 0.68, -hh * 0.06],
    [-hw * 0.46, -hh * 0.50],
    [hw * 0.46, -hh * 0.50]
  ];
  for (const [idx, [sx, sy]] of studCoords.entries()) {
    const stud = makeMesh(`plaque_stud_${idx + 1}`, studGeo, matBrass);
    stud.scale.set(1, 1, 0.65);
    stud.position.set(sx, sy, L.plaqueInnerZ + L.plaqueInnerD * 0.5 + 0.004 * S);
    plaqueGroup.add(stud);
  }
  studGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.006 * S, 2, 2.4));
  const nameplateMesh = markNamedPart(makeMesh('plaque_nameplate', plateGeo, matBrass));
  nameplateMesh.position.set(0, L.plateY, L.plateZ);
  plaqueGroup.add(nameplateMesh);
  plateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B94E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOAR KING', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('EST. 1342', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('plaque_nameplate_decal', nameplateMesh, matNameplateDecal, [L.plateW * 0.86, L.plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueGroup
  });

  if (hasCrossedDaggers) {
    const shaftGeo = makeTaperedTube([[0, -L.spearLen * 0.46, 0], [0, L.spearLen * 0.34, 0]], [0.015 * S, 0.017 * S], 8, 8);
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, 2.4));
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.22 * S, 0.026 * S, 0.056 * S, 0.012 * S, 0.28));
    const pommelGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);

    for (const [idx, sgn] of [-1, 1].entries()) {
      const spearGrp = makeGroup(`crossed_spear_${sgn < 0 ? 'l' : 'r'}`);
      spearGrp.position.set(0, 0.02 * S, idx === 0 ? L.spearZBack : L.spearZFront);
      spearGrp.rotation.z = sgn * 0.66;
      plaqueGroup.add(spearGrp);

      const shaft = markNamedPart(makeMesh(`spear_shaft_${sgn < 0 ? 'l' : 'r'}`, shaftGeo, matPlaqueOuter));
      spearGrp.add(shaft);

      const ferrule = makeMesh(`spear_ferrule_${sgn < 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
      ferrule.position.set(0, L.spearLen * 0.34, 0);
      spearGrp.add(ferrule);

      const blade = markNamedPart(makeMesh(`spear_blade_${sgn < 0 ? 'l' : 'r'}`, bladeGeo, matIron));
      blade.position.set(0, L.spearLen * 0.35, 0);
      spearGrp.add(blade);

      const pommel = makeMesh(`spear_pommel_${sgn < 0 ? 'l' : 'r'}`, pommelGeo, matBrass);
      pommel.position.set(0, -L.spearLen * 0.47, 0);
      spearGrp.add(pommel);
    }
    shaftGeo.dispose();
    ferruleGeo.dispose();
    bladeGeo.dispose();
    pommelGeo.dispose();
  }

  const headGroup = makeGroup('boar_head_assembly');
  animGroup.add(headGroup);

  const collarGeo = new THREE.TorusGeometry(0.155 * S, 0.022 * S, 10, 20);
  const collarMesh = markNamedPart(makeMesh('boar_neck_collar', collarGeo, matMane));
  collarMesh.scale.set(1.06, 1.16, 0.78);
  collarMesh.position.set(0, L.neckY, L.plaqueInnerZ + 0.012 * S);
  headGroup.add(collarMesh);
  collarGeo.dispose();

  const neckGeo = makeLoftSurface(
    [
      [0, L.neckY - 0.01 * S, L.neckStartZ],
      [0, L.neckY + 0.008 * S, L.neckStartZ + 0.065 * S],
      [0, L.neckY + 0.018 * S, L.neckEndZ]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.165 * S, scaleY: 0.185 * S },
      { t: 0.5, profile: 'circle', scaleX: 0.152 * S, scaleY: 0.172 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.138 * S, scaleY: 0.154 * S }
    ],
    { tubularSeg: 10, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const neckMesh = markNamedPart(makeMesh('boar_neck', neckGeo, matHide));
  headGroup.add(neckMesh);
  neckGeo.dispose();

  const headPath = [
    [0, L.headY + 0.020 * S, L.headStartZ],
    [0, L.headY + 0.024 * S, L.headStartZ + 0.095 * S],
    [0, L.headY + 0.004 * S, L.headStartZ + 0.195 * S],
    [0, L.headY - 0.036 * S, L.headStartZ + 0.285 * S],
    [0, L.snoutTipY, L.snoutTipZ - 0.018 * S]
  ];
  const headStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.145 * S, scaleY: 0.158 * S },
    { t: 0.26, profile: 'circle', scaleX: 0.158 * S, scaleY: 0.152 * S },
    { t: 0.54, profile: 'circle', scaleX: 0.118 * S, scaleY: 0.112 * S },
    { t: 0.80, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.068 * S },
    { t: 1.00, profile: 'circle', scaleX: L.rSnoutW * 0.94, scaleY: L.rSnoutH * 0.94 }
  ];
  const headGeo = makeLoftSurface(headPath, headStations, {
    tubularSeg: 18,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const headMesh = markNamedPart(makeMesh('boar_head', headGeo, matHide));
  headGroup.add(headMesh);
  headGeo.dispose();

  const snoutDiscGeo = makeRoundedBox(L.rSnoutW * 2.05, L.rSnoutH * 2.05, 0.036 * S, 0.014 * S, 2, 2.35);
  const snoutDisc = markNamedPart(makeMesh('boar_snout_disc', snoutDiscGeo, matSnout));
  snoutDisc.position.set(0, L.snoutTipY + 0.004 * S, L.snoutTipZ);
  snoutDisc.rotation.x = -0.18;
  headGroup.add(snoutDisc);
  snoutDiscGeo.dispose();

  const nostrilGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  for (const sgn of [-1, 1]) {
    const nostril = makeMesh(`boar_nostril_${sgn > 0 ? 'l' : 'r'}`, nostrilGeo, matMane);
    nostril.scale.set(0.85, 1.15, 0.45);
    nostril.position.set(sgn * 0.025 * S, L.snoutTipY + 0.006 * S, L.snoutTipZ + 0.016 * S);
    headGroup.add(nostril);
  }
  nostrilGeo.dispose();

  const jawGeo = makeRoundedBox(0.145 * S, 0.068 * S, 0.21 * S, 0.024 * S, 2, 2.4, 0.72);
  const jawMesh = markNamedPart(makeMesh('boar_lower_jaw', jawGeo, matHide));
  jawMesh.position.set(0, L.headY - 0.115 * S, L.headStartZ + 0.205 * S);
  jawMesh.rotation.x = 0.14;
  headGroup.add(jawMesh);
  jawGeo.dispose();

  const jowlGeo = makeSmoothBlob(0.082 * S, {
    wSeg: 12,
    hSeg: 10,
    amp: 0.07,
    freq: 2.6,
    scaleX: 0.82,
    scaleY: 0.92,
    scaleZ: 1.18,
    seed: 19
  });
  const browGeo = makeRoundedBox(0.088 * S, 0.036 * S, 0.072 * S, 0.014 * S, 2, 2.3);
  const eyeSocketGeo = new THREE.SphereGeometry(L.rEye * 1.28, 10, 8);
  const eyeBallGeo = new THREE.SphereGeometry(L.rEye, 12, 10);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const jowl = makeMesh(`boar_jowl_${side}`, jowlGeo, matHide);
    jowl.position.set(sgn * 0.125 * S, L.headY - 0.048 * S, L.headStartZ + 0.095 * S);
    jowl.rotation.y = sgn * 0.22;
    headGroup.add(jowl);

    const eyeSocket = makeMesh(`boar_eye_socket_${side}`, eyeSocketGeo, matMane);
    eyeSocket.scale.set(0.75, 0.92, 0.92);
    eyeSocket.position.set(sgn * 0.112 * S, L.headY + 0.058 * S, L.headStartZ + 0.135 * S);
    headGroup.add(eyeSocket);

    const eyeBall = markNamedPart(makeMesh(`boar_eye_${side}`, eyeBallGeo, matEye, false));
    eyeBall.position.set(sgn * 0.122 * S, L.headY + 0.058 * S, L.headStartZ + 0.146 * S);
    headGroup.add(eyeBall);

    const brow = markNamedPart(makeMesh(`boar_brow_${side}`, browGeo, matMane));
    brow.position.set(sgn * 0.098 * S, L.headY + 0.092 * S, L.headStartZ + 0.142 * S);
    brow.rotation.set(0.16, sgn * 0.34, -sgn * 0.32);
    headGroup.add(brow);
  }
  jowlGeo.dispose();
  browGeo.dispose();
  eyeSocketGeo.dispose();
  eyeBallGeo.dispose();

  const earOuterPts = [
    [0, 0],
    [0.048 * S, 0.032 * S],
    [0.056 * S, 0.105 * S],
    [0.018 * S, 0.168 * S],
    [-0.034 * S, 0.112 * S],
    [-0.042 * S, 0.034 * S]
  ];
  const earGeo = makeBeveledExtrude(earOuterPts, 0.026 * S, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  });
  const earInnerPts = earOuterPts.map(([x, y]) => [x * 0.56, y * 0.62 + 0.024 * S]);
  const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.012 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  });

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const earGrp = makeGroup(`boar_ear_grp_${side}`);
    earGrp.position.set(sgn * 0.115 * S, L.headY + 0.118 * S, L.headStartZ + 0.045 * S);
    earGrp.rotation.set(-0.22, sgn * 0.38, -sgn * 0.52);
    headGroup.add(earGrp);

    const ear = markNamedPart(makeMesh(`boar_ear_${side}`, earGeo, matHide));
    earGrp.add(ear);

    const earInner = makeMesh(`boar_ear_inner_${side}`, earInnerGeo, matSnout);
    earInner.position.set(0, 0, 0.012 * S);
    earGrp.add(earInner);

    if (sgn > 0) {
      const earRingGeo = new THREE.TorusGeometry(0.021 * S, 0.0055 * S, 8, 14);
      const earRing = markNamedPart(makeMesh('boar_ear_ring_l', earRingGeo, matBrass));
      earRing.position.set(0.042 * S, 0.088 * S, 0.004 * S);
      earRing.rotation.y = Math.PI * 0.35;
      earGrp.add(earRing);
      earRingGeo.dispose();
    }
  }
  earGeo.dispose();
  earInnerGeo.dispose();

  const ts = L.tuskScale;
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const lowerTuskPts = [
      [sgn * 0.056 * S, L.headY - 0.095 * S, L.headStartZ + 0.225 * S],
      [sgn * (0.095 + 0.025 * ts) * S, L.headY - 0.092 * S, L.headStartZ + (0.265 + 0.018 * ts) * S],
      [sgn * (0.128 + 0.042 * ts) * S, L.headY - 0.048 * S, L.headStartZ + (0.295 + 0.026 * ts) * S],
      [sgn * (0.132 + 0.048 * ts) * S, L.headY + (0.016 + 0.042 * ts) * S, L.headStartZ + (0.292 + 0.022 * ts) * S],
      [sgn * (0.108 + 0.036 * ts) * S, L.headY + (0.068 + 0.062 * ts) * S, L.headStartZ + (0.278 + 0.018 * ts) * S]
    ];
    const lowerTuskGeo = makeTaperedTube(
      lowerTuskPts,
      [0.024 * S * (0.85 + 0.15 * ts), 0.022 * S * ts, 0.017 * S * ts, 0.010 * S * ts, 0.0025 * S],
      14,
      10
    );
    const lowerTusk = markNamedPart(makeMesh(`boar_tusk_lower_${side}`, lowerTuskGeo, matIvory));
    headGroup.add(lowerTusk);
    lowerTuskGeo.dispose();

    const upperTuskPts = [
      [sgn * 0.058 * S, L.headY - 0.052 * S, L.headStartZ + 0.205 * S],
      [sgn * (0.098 + 0.014 * ts) * S, L.headY - 0.048 * S, L.headStartZ + 0.225 * S],
      [sgn * (0.112 + 0.020 * ts) * S, L.headY - 0.018 * S, L.headStartZ + 0.236 * S]
    ];
    const upperTuskGeo = makeTaperedTube(
      upperTuskPts,
      [0.017 * S, 0.013 * S * ts, 0.004 * S],
      8,
      8
    );
    const upperTusk = makeMesh(`boar_tusk_upper_${side}`, upperTuskGeo, matIvory);
    headGroup.add(upperTusk);
    upperTuskGeo.dispose();

    if (hasTrophyCrown) {
      const bandGeo = new THREE.TorusGeometry(0.020 * S * ts, 0.006 * S, 8, 12);
      const band = makeMesh(`boar_tusk_band_${side}`, bandGeo, matBrass);
      band.position.set(
        sgn * (0.124 + 0.038 * ts) * S,
        L.headY - 0.042 * S,
        L.headStartZ + (0.292 + 0.024 * ts) * S
      );
      band.rotation.set(Math.PI * 0.42, 0, sgn * 0.35);
      headGroup.add(band);
      bandGeo.dispose();
    }
  }

  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const zBase = L.neckStartZ + 0.04 * S + t * 0.205 * S;
    const yBase = L.headY + 0.145 * S - t * 0.025 * S;
    const tuftH = (0.095 - Math.abs(t - 0.35) * 0.045) * S;
    const tiltX = (rand() - 0.5) * 0.08;
    const tiltZ = (rand() - 0.5) * 0.10;
    const tuftGeo = makeTaperedTube(
      [
        [0, -0.022 * S, 0],
        [tiltZ * 0.14 * S, tuftH * 0.52, -0.018 * S],
        [tiltZ * 0.22 * S, tuftH, -0.048 * S]
      ],
      [0.034 * S, 0.024 * S, 0.005 * S],
      8,
      8,
      { profile: 'ribbon', aspect: 0.55, normalHint: [1, 0, 0] }
    );
    const tuft = makeMesh(`boar_mane_tuft_${i + 1}`, tuftGeo, matMane);
    tuft.position.set(0, yBase, zBase);
    tuft.rotation.x = tiltX;
    headGroup.add(tuft);
    tuftGeo.dispose();
  }

  const chinTuftGeo = makeTaperedTube(
    [
      [0, 0, 0],
      [0, -0.038 * S, -0.015 * S],
      [0, -0.068 * S, -0.035 * S]
    ],
    [0.034 * S, 0.022 * S, 0.005 * S],
    7,
    8
  );
  const chinTuft = makeMesh('boar_chin_beard', chinTuftGeo, matMane);
  chinTuft.position.set(0, L.headY - 0.145 * S, L.headStartZ + 0.165 * S);
  headGroup.add(chinTuft);
  chinTuftGeo.dispose();

  if (hasTrophyCrown) {
    const crownGrp = makeGroup('boar_trophy_crown');
    crownGrp.position.set(0, L.headY + 0.165 * S, L.headStartZ + 0.125 * S);
    crownGrp.rotation.set(0.18, 0, -0.14);
    headGroup.add(crownGrp);

    const bandGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 18);
    const crownBand = markNamedPart(makeMesh('trophy_crown_band', bandGeo, matBrass));
    crownBand.rotation.x = Math.PI * 0.5;
    crownGrp.add(crownBand);
    bandGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.056 * S, 4)));
    for (let k = 0; k < 5; k++) {
      const ang = (k / 5) * Math.PI * 2;
      const spire = makeMesh(`trophy_crown_spire_${k + 1}`, spireGeo, matBrass);
      spire.position.set(Math.sin(ang) * 0.062 * S, 0.032 * S, Math.cos(ang) * 0.062 * S);
      crownGrp.add(spire);
    }
    spireGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const crownGem = markNamedPart(makeMesh('trophy_crown_gem', gemGeo, matGem, false));
    crownGem.position.set(0, 0.018 * S, 0.074 * S);
    crownGrp.add(crownGem);
    gemGeo.dispose();
  }

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `neck_mount_brace_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.115 * S, L.neckY - 0.085 * S, L.plaqueInnerZ],
      [sgn * 0.088 * S, L.neckY - 0.045 * S, L.neckEndZ - 0.04 * S],
      0.014 * S,
      matIron,
      { embed: 0.016 * S, parent: headGroup }
    );
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headY + 0.195 * S, L.headStartZ + 0.11 * S], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, L.snoutTipY, L.snoutTipZ + 0.03 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(plaqueGroup, {
    name: 'col_trophy_plaque',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headGroup, {
    name: 'col_boar_head',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}