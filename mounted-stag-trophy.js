// Asset: mounted_stag_trophy | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back (+Z front)

export const meta = {
  id: 'mounted_stag_trophy',
  name: 'Mounted Stag Trophy',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_trophy', 'customizable_colorway', 'night_accent'],
  sceneTags: ['lodge', 'cabin', 'stag', 'deer', 'trophy', 'wall_mount', 'antlers', 'plaque'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush at the back of the wooden shield plaque',
    antler_hang_l: 'Left antler tine hook for hanging small lanterns, wreaths, or hats',
    antler_hang_r: 'Right antler tine hook for hanging small lanterns, wreaths, or hats'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_walnut',
      options: ['royal_walnut', 'alpine_pine', 'spectral_frost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    antlerSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    tineTier: {
      type: 'select',
      group: 'structure',
      default: 'royal_10',
      options: ['young_6', 'royal_10', 'monarch_14']
    },
    hasGarlandAndLantern: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Lodge Stag',
      values: { colorway: 'royal_walnut', accentColor: '', antlerSpan: 1.0, tineTier: 'royal_10', hasGarlandAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Cabin Buck Plaque',
      values: { colorway: 'alpine_pine', accentColor: '', antlerSpan: 0.75, tineTier: 'young_6', hasGarlandAndLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Monarch Crown Trophy',
      values: { colorway: 'royal_walnut', accentColor: '#FFB830', antlerSpan: 1.30, tineTier: 'monarch_14', hasGarlandAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fireside Lantern Glow',
      values: { colorway: 'spectral_frost', accentColor: '#00E5FF', antlerSpan: 1.05, tineTier: 'royal_10', hasGarlandAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Timber Monarch',
      values: { colorway: 'alpine_pine', accentColor: '', antlerSpan: 1.20, tineTier: 'monarch_14', hasGarlandAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_lantern',
    'cabin_stone_hearth',
    'wooden_arrow_quiver',
    'rustic_timber_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, evalCreatureHeadPoint, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_walnut', 'alpine_pine', 'spectral_frost'], 'royal_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const antlerSpan = clamp(options.antlerSpan, 0.75, 1.35, 1.0);
  const tineTier = pick(options.tineTier, ['young_6', 'royal_10', 'monarch_14'], 'royal_10');
  const hasGarlandAndLantern = options.hasGarlandAndLantern !== undefined ? Boolean(options.hasGarlandAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, antlerSpan, tineTier, hasGarlandAndLantern, nightMode, scale: scaleVal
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
    royal_walnut: {
      woodOuter: '#6E4726',
      woodInner: '#8F5E34',
      hide: '#7B4E2D',
      hideDark: '#56341C',
      ruff: '#DFC7A7',
      antler: '#D6C4A4',
      antlerTip: '#EFE5D1',
      nose: '#231D1A',
      iris: '#4E2A14',
      brass: '#D4A24C',
      iron: '#3A414A',
      pine: '#2E6F40',
      ribbon: '#B8333E',
      glow: '#FF9E2C'
    },
    alpine_pine: {
      woodOuter: '#8B5E38',
      woodInner: '#AE7A4A',
      hide: '#94653F',
      hideDark: '#6A4426',
      ruff: '#EFE0C6',
      antler: '#DECDB0',
      antlerTip: '#F5EDE0',
      nose: '#28201C',
      iris: '#5C3317',
      brass: '#C99B49',
      iron: '#454C56',
      pine: '#3A7D4C',
      ribbon: '#C9443A',
      glow: '#FFB140'
    },
    spectral_frost: {
      woodOuter: '#394657',
      woodInner: '#526378',
      hide: '#7B8FA6',
      hideDark: '#4D5E73',
      ruff: '#DCE8F5',
      antler: '#C7DDF0',
      antlerTip: '#EAF6FF',
      nose: '#1E2733',
      iris: '#1F6CA8',
      brass: '#B8C4D0',
      iron: '#2E3642',
      pine: '#3D6B7A',
      ribbon: '#2F6FD6',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plaqueW = 0.50 * S;
  const plaqueH = 0.66 * S;
  const plaqueD = 0.044 * S;
  const innerD = 0.022 * S;
  const plaqueFrontZ = plaqueD + innerD;
  const neckBaseY = -0.095 * S;
  const headOriginY = 0.145 * S;
  const headOriginZ = plaqueFrontZ + 0.275 * S;
  const headLen = 0.34 * S;
  const craniumW = 0.175 * S;
  const craniumH = 0.165 * S;
  const snoutW = 0.082 * S;
  const snoutH = 0.088 * S;
  const headPitchRad = 0.22;
  const spanHalfW = 0.44 * antlerSpan * S;
  const antlerPeakH = 0.46 * (0.85 + 0.15 * antlerSpan) * S;

  const L = strictLayout({
    S, plaqueW, plaqueH, plaqueD, innerD, plaqueFrontZ,
    neckBaseY, headOriginY, headOriginZ,
    headLen, craniumW, craniumH, snoutW, snoutH, headPitchRad,
    spanHalfW, antlerPeakH,
    hasGarlandAndLantern
  });

  const matWoodOuter = makeMat('mat_plaque_wood_outer', 'wood_natural', {
    color: pal.woodOuter, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodInner = makeMat('mat_plaque_wood_inner', 'wood_natural', {
    color: pal.woodInner, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHide = makeMat('mat_stag_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.45
  });
  const matHideDark = makeMat('mat_stag_hide_dark', 'secondary_trim', {
    color: pal.hideDark, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.4
  });
  const matRuff = makeMat('mat_stag_ruff', 'cloth_accent', {
    color: pal.ruff, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matAntler = makeMat('mat_stag_antler', 'stone_mineral', {
    color: pal.antler, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'horn_bone', normalScale: 0.55
  });
  const matNose = makeMat('mat_stag_nose', 'organic_skin', {
    color: pal.nose, roughness: 0.16, metalness: 0.08
  });
  const matBrass = makeMat('mat_trophy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_trophy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matPine = makeMat('mat_garland_pine', 'primary_surface', {
    color: pal.pine, roughness: 0.82, metalness: 0.02
  });
  const matRibbon = makeMat('mat_garland_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.3
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPlaqueGem = makeMat('mat_plaque_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plaque_wood_outer) matByName.mat_plaque_wood_outer.color.set(p.woodOuter);
    if (matByName.mat_plaque_wood_inner) matByName.mat_plaque_wood_inner.color.set(p.woodInner);
    if (matByName.mat_stag_hide) matByName.mat_stag_hide.color.set(p.hide);
    if (matByName.mat_stag_hide_dark) matByName.mat_stag_hide_dark.color.set(p.hideDark);
    if (matByName.mat_stag_ruff) matByName.mat_stag_ruff.color.set(p.ruff);
    if (matByName.mat_stag_antler) matByName.mat_stag_antler.color.set(p.antler);
    if (matByName.mat_stag_nose) matByName.mat_stag_nose.color.set(p.nose);
    if (matByName.mat_trophy_brass) matByName.mat_trophy_brass.color.set(p.brass);
    if (matByName.mat_trophy_iron) matByName.mat_trophy_iron.color.set(p.iron);
    if (matByName.mat_garland_pine) matByName.mat_garland_pine.color.set(p.pine);
    if (matByName.mat_garland_ribbon) matByName.mat_garland_ribbon.color.set(p.ribbon);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
    if (matByName.mat_plaque_gem) {
      matByName.mat_plaque_gem.color.set(gHex);
      setDayEmissive(matByName.mat_plaque_gem, gHex, 0.12);
      setNightEmissive(matByName.mat_plaque_gem, gHex, 1.15);
    }
  });

  // ---- 1. Heraldic Wooden Shield Plaque + Rear Wall Hardware ----
  const shieldPts = (scaleFactor) => {
    const hw = L.plaqueW * 0.5 * scaleFactor;
    const hh = L.plaqueH * 0.5 * scaleFactor;
    return [
      [0, hh],
      [hw * 0.62, hh * 0.90],
      [hw * 0.96, hh * 0.72],
      [hw, hh * 0.34],
      [hw * 0.90, -hh * 0.18],
      [hw * 0.64, -hh * 0.64],
      [0, -hh],
      [-hw * 0.64, -hh * 0.64],
      [-hw * 0.90, -hh * 0.18],
      [-hw, hh * 0.34],
      [-hw * 0.96, hh * 0.72],
      [-hw * 0.62, hh * 0.90]
    ];
  };

  const plaqueOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts(1.0), L.plaqueD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plaqueOuter = markNamedPart(makeMesh('plaque_shield_outer', plaqueOuterGeo, matWoodOuter));
  plaqueOuter.position.set(0, 0, L.plaqueD * 0.5);
  animGroup.add(plaqueOuter);
  plaqueOuterGeo.dispose();

  const plaqueInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts(0.84), L.innerD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plaqueInner = markNamedPart(makeMesh('plaque_shield_inner', plaqueInnerGeo, matWoodInner));
  plaqueInner.position.set(0, 0, L.plaqueD + L.innerD * 0.5);
  animGroup.add(plaqueInner);
  plaqueInnerGeo.dispose();

  // Rear keyhole hanger plate + twin timber wall cleats (back-3/4 polish, flush with z = 0)
  const backBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.15 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const backBracket = makeMesh('plaque_back_hanger', backBracketGeo, matIron);
  backBracket.position.set(0, L.plaqueH * 0.24, 0.006 * S);
  animGroup.add(backBracket);
  backBracketGeo.dispose();

  const backCleatGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  for (const [ci, cy] of [[1, 0.04 * S], [2, -0.18 * S]]) {
    const cleat = makeMesh(`plaque_back_cleat_${ci}`, backCleatGeo, matWoodOuter);
    cleat.position.set(0, cy, 0.006 * S);
    animGroup.add(cleat);
  }
  backCleatGeo.dispose();

  // Perimeter brass studs + top keystone gem on shield
  const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const studPositions = [
    [-0.195 * S, 0.19 * S], [0.195 * S, 0.19 * S],
    [-0.205 * S, -0.02 * S], [0.205 * S, -0.02 * S],
    [-0.13 * S, -0.195 * S], [0.13 * S, -0.195 * S]
  ];
  for (const [si, [sx, sy]] of studPositions.entries()) {
    const stud = makeMesh(`plaque_brass_stud_${si + 1}`, studGeo, matBrass);
    stud.position.set(sx, sy, L.plaqueD + 0.004 * S);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const keystoneSettingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.008 * S, 1, 2.8));
  const keystoneSetting = makeMesh('plaque_top_setting', keystoneSettingGeo, matBrass);
  keystoneSetting.position.set(0, L.plaqueH * 0.395, L.plaqueFrontZ + 0.004 * S);
  keystoneSetting.rotation.z = Math.PI * 0.25;
  animGroup.add(keystoneSetting);
  keystoneSettingGeo.dispose();

  const keystoneGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const keystoneGem = makeMesh('plaque_top_gem', keystoneGemGeo, matPlaqueGem, false);
  keystoneGem.position.set(0, L.plaqueH * 0.395, L.plaqueFrontZ + 0.014 * S);
  animGroup.add(keystoneGem);
  keystoneGemGeo.dispose();

  // Brass engraved nameplate at bottom of plaque + CanvasDecal
  const plateW = 0.21 * S;
  const plateH = 0.058 * S;
  const plateD = 0.014 * S;
  const nameplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.006 * S, 1, 2.8));
  const nameplate = markNamedPart(makeMesh('plaque_brass_nameplate', nameplateGeo, matBrass));
  nameplate.position.set(0, -L.plaqueH * 0.34, L.plaqueFrontZ + plateD * 0.42);
  animGroup.add(nameplate);
  nameplateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C266';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F7DC88';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL STAG', w * 0.5, h * 0.40, w - 34);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px Georgia, serif';
    ctx2d.fillText('NORTHWOODS LODGE', w * 0.5, h * 0.72, w - 38);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('plaque_nameplate_decal', nameplate, matNameplateDecal, [plateW * 0.90, plateH * 0.84], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // ---- 2. Sculpted Stag Neck, Collar Ring & Chest Fur Ruff ----
  const collarRingPts = [];
  const collarSegs = 20;
  for (let i = 0; i < collarSegs; i++) {
    const a = (i / collarSegs) * Math.PI * 2;
    collarRingPts.push([
      Math.cos(a) * 0.145 * S,
      L.neckBaseY + 0.03 * S + Math.sin(a) * 0.165 * S,
      L.plaqueFrontZ + 0.008 * S
    ]);
  }
  const collarRingGeo = makeTaperedTube(collarRingPts, 0.022 * S, 24, 8, { closed: true, profile: 'round' });
  const collarRing = makeMesh('stag_neck_collar_trim', collarRingGeo, matHideDark);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const neckPath = [
    [0, L.neckBaseY, L.plaqueFrontZ - 0.018 * S],
    [0, L.neckBaseY + 0.055 * S, L.plaqueFrontZ + 0.095 * S],
    [0, L.neckBaseY + 0.145 * S, L.plaqueFrontZ + 0.195 * S],
    [0, L.headOriginY - 0.015 * S, L.headOriginZ - 0.012 * S]
  ];
  const neckStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.138 * S, scaleY: 0.158 * S },
    { t: 0.38, profile: 'circle', scaleX: 0.112 * S, scaleY: 0.128 * S },
    { t: 0.74, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.098 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.074 * S, scaleY: 0.078 * S }
  ];
  const neckGeo = makeLoftSurface(neckPath, neckStations, {
    tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const neckMesh = markNamedPart(makeMesh('stag_neck_bust', neckGeo, matHide));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Layered throat & chest fur ruff tufts
  const ruffTufts = [
    [0, L.neckBaseY - 0.045 * S, L.plaqueFrontZ + 0.075 * S, 0.078 * S, 1.15, 1.35, 0.72, 0.25],
    [-0.062 * S, L.neckBaseY - 0.025 * S, L.plaqueFrontZ + 0.068 * S, 0.064 * S, 0.95, 1.25, 0.70, 0.22],
    [0.062 * S, L.neckBaseY - 0.025 * S, L.plaqueFrontZ + 0.068 * S, 0.064 * S, 0.95, 1.25, 0.70, 0.22],
    [0, L.neckBaseY + 0.032 * S, L.plaqueFrontZ + 0.165 * S, 0.062 * S, 0.92, 1.22, 0.75, 0.35],
    [-0.045 * S, L.neckBaseY + 0.065 * S, L.plaqueFrontZ + 0.185 * S, 0.050 * S, 0.85, 1.15, 0.72, 0.30],
    [0.045 * S, L.neckBaseY + 0.065 * S, L.plaqueFrontZ + 0.185 * S, 0.050 * S, 0.85, 1.15, 0.72, 0.30]
  ];
  for (const [ti, [tx, ty, tz, rTuft, sx, sy, sz, rx]] of ruffTufts.entries()) {
    const tuftGeo = makeSmoothBlob(rTuft, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 21 + ti * 7
    });
    const tuft = makeMesh(`stag_chest_ruff_${ti + 1}`, tuftGeo, ti % 2 === 0 ? matRuff : matHideDark);
    tuft.position.set(tx, ty, tz);
    tuft.rotation.set(rx, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.10);
    animGroup.add(tuft);
    tuftGeo.dispose();
  }

  // ---- 3. Sculpted Stag Head, Muzzle, Eyes & Ears ----
  const headGroup = markNamedPart(makeGroup('stag_head_group'));
  headGroup.position.set(0, L.headOriginY, L.headOriginZ);
  headGroup.rotation.set(L.headPitchRad, 0, 0);
  animGroup.add(headGroup);

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.snoutW,
    snoutH: L.snoutH,
    snoutDrop: 0.022 * S,
    browRidge: 0.18,
    orbitIndent: 0.14,
    cheekboneFlare: 0.10,
    tubularSeg: 16,
    radialSeg: 14
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const headMesh = markNamedPart(makeMesh('stag_head_skull', headGeo, matHide));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Cream muzzle chin & under-jaw highlight
  const chinPt = evalCreatureHeadPoint(headSpec, 0.78, 180, -0.004 * S);
  const chinGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.45, seed: 5
  });
  const chinMesh = makeMesh('stag_muzzle_chin', chinGeo, matRuff);
  chinMesh.position.set(chinPt[0], chinPt[1], chinPt[2]);
  headGroup.add(chinMesh);
  chinGeo.dispose();

  // Glossy stag rhinarium nose + sculpted nostrils
  const nosePt = evalCreatureHeadPoint(headSpec, 0.98, 22, 0.002 * S);
  const noseGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.24, scaleY: 0.92, scaleZ: 0.82, seed: 9
  });
  const noseMesh = markNamedPart(makeMesh('stag_nose_pad', noseGeo, matNose));
  noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const nostrilGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const nostril = makeMesh(`stag_nostril_${sideTag}`, nostrilGeo, matHideDark);
    nostril.position.set(nosePt[0] + sgn * 0.021 * S, nosePt[1] - 0.003 * S, nosePt[2] + 0.015 * S);
    headGroup.add(nostril);
  }
  nostrilGeo.dispose();

  // Stylized glossy eyes & sculpted brow ridges
  const rEye = 0.025 * S;
  const browGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.052 * S, 0.006 * S, 1, 2.4);
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const eyePt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 72, -0.003 * S);
    const eyeRes = buildStylizedEye(`stag_eye_${sideTag}`, {
      radius: rEye,
      irisColor: pal.iris,
      scleraColor: '#F5EFE2',
      pupilShape: 'horizontal',
      highlightStyle: 'anime_dual',
      depthScale: 0.72,
      showLash: false,
      showEyelid: true,
      eyelidColor: pal.hideDark,
      skinMat: matHideDark
    });
    eyeRes.group.position.set(eyePt[0], eyePt[1], eyePt[2]);
    eyeRes.group.rotation.set(0.05, sgn * 1.08, 0);
    headGroup.add(eyeRes.group);

    const browPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 52, 0.004 * S);
    const brow = makeMesh(`stag_brow_${sideTag}`, browGeo, matHideDark);
    brow.position.set(browPt[0], browPt[1], browPt[2]);
    brow.rotation.set(0.10, sgn * 0.42, -sgn * 0.25);
    headGroup.add(brow);
  }
  browGeo.dispose();

  // Sculpted leaf-shaped stag ears (outer hide + inner cream concha)
  const earOuterPts = [
    [0, 0],
    [0.036 * S, 0.038 * S],
    [0.044 * S, 0.095 * S],
    [0.026 * S, 0.148 * S],
    [0, 0.178 * S],
    [-0.026 * S, 0.148 * S],
    [-0.044 * S, 0.095 * S],
    [-0.036 * S, 0.038 * S]
  ];
  const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.018 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const earInnerPts = earOuterPts.map(([x, y]) => [x * 0.62, y * 0.76 + 0.020 * S]);
  const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  });

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const earAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 62, -0.014 * S);
    const earGroup = markNamedPart(makeGroup(`stag_ear_${sideTag}`));
    earGroup.position.set(earAnchor[0], earAnchor[1], earAnchor[2]);
    earGroup.rotation.set(-0.22, sgn * 0.34, -sgn * 0.92);
    headGroup.add(earGroup);

    const earOuter = makeMesh(`stag_ear_outer_${sideTag}`, earOuterGeo, matHide);
    earGroup.add(earOuter);

    const earInner = makeMesh(`stag_ear_inner_${sideTag}`, earInnerGeo, matRuff);
    earInner.position.set(0, 0, 0.010 * S);
    earGroup.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // ---- 4. Pedicle Coronets & Branching Royal Antlers (tineTier structure knob) ----
  const pedicleGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.022 * S],
    [0.033 * S, 0.030 * S],
    [0.034 * S, 0.042 * S],
    [0.024 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 12);

  let lanternHookWorldApprox = [-0.28 * S, 0.34 * S, L.headOriginZ + 0.02 * S];
  const socketAntlerLPos = [0.28 * antlerSpan * S, 0.24 * S, -0.02 * S];
  const socketAntlerRPos = [-0.28 * antlerSpan * S, 0.24 * S, -0.02 * S];

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const pedPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 28, -0.016 * S);
    const antlerGroup = markNamedPart(makeGroup(`stag_antler_${sideTag}`));
    antlerGroup.position.set(pedPt[0], pedPt[1], pedPt[2]);
    antlerGroup.rotation.set(-L.headPitchRad * 0.72, (rand() - 0.5) * 0.04, -sgn * 0.05);
    headGroup.add(antlerGroup);

    const pedMesh = makeMesh(`stag_pedicle_${sideTag}`, pedicleGeo, matAntler);
    pedMesh.rotation.z = -sgn * 0.28;
    antlerGroup.add(pedMesh);

    const wSpan = L.spanHalfW;
    const hPeak = L.antlerPeakH;
    const beamPts = [
      [0, 0.028 * S, 0],
      [sgn * wSpan * 0.28, hPeak * 0.22, -0.035 * S],
      [sgn * wSpan * 0.64, hPeak * 0.46, -0.075 * S],
      [sgn * wSpan * 0.92, hPeak * 0.70, -0.045 * S],
      [sgn * wSpan * 1.00, hPeak * 0.88, 0.035 * S],
      [sgn * wSpan * 0.82, hPeak * 1.04, 0.115 * S]
    ];
    const beamRadii = [0.023 * S, 0.020 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.005 * S];
    const beamGeo = makeTaperedTube(beamPts, beamRadii, 20, 9, { profile: 'round' });
    const beamMesh = markNamedPart(makeMesh(`stag_antler_beam_${sideTag}`, beamGeo, matAntler));
    antlerGroup.add(beamMesh);
    beamGeo.dispose();

    const addTine = (tineName, pStart, pMid, pTip, rBase, rTip) => {
      const tGeo = makeTaperedTube([pStart, pMid, pTip], [rBase, (rBase + rTip) * 0.55, rTip], 10, 7, { profile: 'round' });
      const tMesh = makeMesh(tineName, tGeo, matAntler);
      antlerGroup.add(tMesh);
      tGeo.dispose();
    };

    // Brow tine (all tiers)
    const pBrow = beamPts[1];
    addTine(
      `stag_tine_brow_${sideTag}`,
      [pBrow[0] - sgn * 0.008 * S, pBrow[1] - 0.006 * S, pBrow[2]],
      [pBrow[0] + sgn * 0.04 * S, pBrow[1] + 0.055 * S, pBrow[2] + 0.095 * S],
      [pBrow[0] + sgn * 0.05 * S, pBrow[1] + 0.135 * S, pBrow[2] + 0.145 * S],
      0.013 * S, 0.004 * S
    );

    // Trez tine (all tiers)
    const pTrez = beamPts[3];
    addTine(
      `stag_tine_trez_${sideTag}`,
      [pTrez[0] - sgn * 0.008 * S, pTrez[1] - 0.006 * S, pTrez[2]],
      [pTrez[0] + sgn * 0.03 * S, pTrez[1] + 0.095 * S, pTrez[2] + 0.075 * S],
      [pTrez[0] - sgn * 0.01 * S, pTrez[1] + 0.195 * S, pTrez[2] + 0.110 * S],
      0.013 * S, 0.004 * S
    );

    if (tineTier === 'royal_10' || tineTier === 'monarch_14') {
      // Bez tine
      const pBez = beamPts[2];
      addTine(
        `stag_tine_bez_${sideTag}`,
        [pBez[0] - sgn * 0.008 * S, pBez[1] - 0.006 * S, pBez[2]],
        [pBez[0] + sgn * 0.045 * S, pBez[1] + 0.085 * S, pBez[2] + 0.085 * S],
        [pBez[0] + sgn * 0.025 * S, pBez[1] + 0.175 * S, pBez[2] + 0.120 * S],
        0.012 * S, 0.004 * S
      );

      // Royal crown fork
      const pCrown = beamPts[4];
      addTine(
        `stag_tine_royal_${sideTag}`,
        [pCrown[0] - sgn * 0.006 * S, pCrown[1] - 0.006 * S, pCrown[2]],
        [pCrown[0] + sgn * 0.045 * S, pCrown[1] + 0.085 * S, pCrown[2] - 0.015 * S],
        [pCrown[0] + sgn * 0.030 * S, pCrown[1] + 0.165 * S, pCrown[2] + 0.015 * S],
        0.011 * S, 0.004 * S
      );
    }

    if (tineTier === 'monarch_14') {
      // Rear dagger tine
      const pBack = beamPts[2];
      addTine(
        `stag_tine_back_${sideTag}`,
        [pBack[0], pBack[1] - 0.005 * S, pBack[2]],
        [pBack[0] + sgn * 0.04 * S, pBack[1] + 0.065 * S, pBack[2] - 0.075 * S],
        [pBack[0] + sgn * 0.02 * S, pBack[1] + 0.145 * S, pBack[2] - 0.095 * S],
        0.011 * S, 0.004 * S
      );

      // Imperial inner crown tine
      const pImp = beamPts[4];
      addTine(
        `stag_tine_imperial_${sideTag}`,
        [pImp[0], pImp[1] - 0.005 * S, pImp[2]],
        [pImp[0] - sgn * 0.065 * S, pImp[1] + 0.085 * S, pImp[2] + 0.020 * S],
        [pImp[0] - sgn * 0.115 * S, pImp[1] + 0.155 * S, pImp[2] + 0.045 * S],
        0.010 * S, 0.004 * S
      );
    }

    // Record socket and lantern hook positions in antlerGroup space
    if (sideTag === 'l') {
      socketAntlerLPos[0] = beamPts[2][0];
      socketAntlerLPos[1] = beamPts[2][1];
      socketAntlerLPos[2] = beamPts[2][2];
    } else {
      socketAntlerRPos[0] = beamPts[2][0];
      socketAntlerRPos[1] = beamPts[2][1];
      socketAntlerRPos[2] = beamPts[2][2];
      lanternHookWorldApprox = beamPts[2];
    }

    addSocket(`antler_hang_${sideTag}`, antlerGroup, beamPts[2], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'hat']
    });

    // Asymmetric hanging mini brass lodge lantern on right antler
    if (sideTag === 'r' && L.hasGarlandAndLantern) {
      const hookPt = lanternHookWorldApprox;
      const lanternGroup = markNamedPart(makeGroup('stag_hanging_lantern'));
      lanternGroup.position.set(hookPt[0], hookPt[1], hookPt[2]);
      lanternGroup.rotation.set(L.headPitchRad * 0.72 - L.headPitchRad, 0, sgn * 0.05);
      antlerGroup.add(lanternGroup);

      const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, 12), matBrass);
      hookRing.rotation.y = Math.PI * 0.5;
      lanternGroup.add(hookRing);

      const chainBotY = -0.095 * S;
      const chainMesh = makeStrutBetween('lantern_chain', [0, -0.012 * S, 0], [0, chainBotY, 0], 0.0055 * S, matIron, {
        embed: 0.008 * S, radialSeg: 6, parent: lanternGroup
      });
      void chainMesh;

      const capGeo = makeLatheProfile([
        [0, 0],
        [0.012 * S, 0],
        [0.046 * S, -0.024 * S],
        [0.048 * S, -0.032 * S],
        [0.034 * S, -0.034 * S],
        [0, -0.034 * S]
      ], 12);
      const lanternCap = makeMesh('lantern_cap', capGeo, matBrass);
      lanternCap.position.set(0, chainBotY, 0);
      lanternGroup.add(lanternCap);
      capGeo.dispose();

      const globeY = chainBotY - 0.072 * S;
      const glassGeo = makeLatheProfile([
        [0, 0.040 * S],
        [0.031 * S, 0.040 * S],
        [0.038 * S, 0.012 * S],
        [0.038 * S, -0.016 * S],
        [0.028 * S, -0.040 * S],
        [0, -0.040 * S]
      ], 12);
      const lanternGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
      lanternGlass.position.set(0, globeY, 0);
      lanternGroup.add(lanternGlass);
      glassGeo.dispose();

      const flameGeo = makeSmoothBlob(0.018 * S, {
        wSeg: 8, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 33
      });
      const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
      lanternFlame.position.set(0, globeY - 0.004 * S, 0);
      lanternGroup.add(lanternFlame);
      flameGeo.dispose();

      const baseGeo = makeLatheProfile([
        [0, 0.014 * S],
        [0.036 * S, 0.014 * S],
        [0.042 * S, 0.004 * S],
        [0.034 * S, -0.014 * S],
        [0, -0.018 * S]
      ], 12);
      const lanternBase = makeMesh('lantern_base', baseGeo, matBrass);
      lanternBase.position.set(0, globeY - 0.044 * S, 0);
      lanternGroup.add(lanternBase);
      baseGeo.dispose();

      for (let ci = 0; ci < 4; ci++) {
        const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
        const cx = Math.cos(ang) * 0.039 * S;
        const cz = Math.sin(ang) * 0.039 * S;
        makeStrutBetween(
          `lantern_cage_bar_${ci + 1}`,
          [cx, chainBotY - 0.028 * S, cz],
          [cx, globeY - 0.036 * S, cz],
          0.0038 * S,
          matBrass,
          { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup }
        );
      }
    }
  }
  pedicleGeo.dispose();

  // ---- 5. Optional Pine Garland & Ribbon Bow (hasGarlandAndLantern structure knob) ----
  if (L.hasGarlandAndLantern) {
    const garlandGroup = markNamedPart(makeGroup('plaque_pine_garland'));
    animGroup.add(garlandGroup);

    const tuftCount = 7;
    const berryGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < tuftCount; i++) {
      const frac = i / (tuftCount - 1);
      const ang = -Math.PI * 0.88 + frac * Math.PI * 0.76;
      const gx = Math.cos(ang) * 0.165 * S;
      const gy = L.neckBaseY + 0.025 * S + Math.sin(ang) * 0.165 * S;
      const gz = L.plaqueFrontZ + 0.022 * S;
      const pineGeo = makeFaceted(makeSmoothBlob(0.038 * S, {
        wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.6, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.85, seed: 50 + i * 3
      }));
      const pineMesh = makeMesh(`garland_pine_tuft_${i + 1}`, pineGeo, matPine);
      pineMesh.position.set(gx, gy, gz);
      pineMesh.rotation.set(0.15, (rand() - 0.5) * 0.25, ang + Math.PI * 0.5);
      garlandGroup.add(pineMesh);
      pineGeo.dispose();

      if (i % 2 === 1) {
        const berry = makeMesh(`garland_berry_${i}`, berryGeo, matRibbon);
        berry.position.set(gx * 0.96, gy - 0.006 * S, gz + 0.026 * S);
        garlandGroup.add(berry);
      }
    }
    berryGeo.dispose();

    // Central crimson ribbon bow below neck collar
    const bowCenterY = L.neckBaseY - 0.145 * S;
    const bowZ = L.plaqueFrontZ + 0.032 * S;
    const bowKnotGeo = makeRoundedBox(0.034 * S, 0.030 * S, 0.026 * S, 0.008 * S, 1, 2.4);
    const bowKnot = makeMesh('garland_bow_knot', bowKnotGeo, matRibbon);
    bowKnot.position.set(0, bowCenterY, bowZ);
    garlandGroup.add(bowKnot);
    bowKnotGeo.dispose();

    const loopGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.018 * S, 0.010 * S, 1, 2.2);
    const tailGeo = makeRoundedBox(0.026 * S, 0.082 * S, 0.010 * S, 0.004 * S, 1, 2.2);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const loop = makeMesh(`garland_bow_loop_${sideTag}`, loopGeo, matRibbon);
      loop.position.set(sgn * 0.044 * S, bowCenterY + 0.004 * S, bowZ - 0.004 * S);
      loop.rotation.set(0.08, -sgn * 0.28, sgn * 0.18);
      garlandGroup.add(loop);

      const tail = makeMesh(`garland_bow_tail_${sideTag}`, tailGeo, matRibbon);
      tail.position.set(sgn * 0.024 * S, bowCenterY - 0.048 * S, bowZ - 0.006 * S);
      tail.rotation.set(0.06, 0, sgn * 0.24);
      garlandGroup.add(tail);
    }
    loopGeo.dispose();
    tailGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });

  addAutoCollider(plaqueOuter, {
    name: 'col_trophy_plaque',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([neckMesh, headGroup], {
    name: 'col_trophy_head_antlers',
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