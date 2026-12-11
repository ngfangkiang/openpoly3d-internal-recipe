// Asset: gothic_trophy_head | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted gothic dire-stag/gargoyle trophy head on carved pointed-arch plaque with optional candle sconces & iron crown.
// Rig: static_diorama | Pivot: wall-back (+Z forward) | PBR: vinyl_chibi gothic lacquer & aged bone/iron ladder.

export const meta = {
  id: 'gothic_trophy_head',
  name: 'Gothic Trophy Head',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_trophy', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['gothic', 'dungeon', 'trophy', 'wall', 'monster', 'medieval', 'castle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Back center mounting anchor flush against wall surface (-Z normal)',
    top_stack: 'Upper gothic finial perch above plaque crown for small ornaments or status VFX',
    mouth_fx: 'Front snout muzzle emitter for eerie mist, smoke, or arcane breath VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_manor',
      options: ['obsidian_manor', 'gilded_cathedral', 'bloodmoon_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.65,
      max: 1.35,
      step: 0.05
    },
    hasCandleSconces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGothicCrown: {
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
      label: 'Obsidian Manor Trophy',
      values: { colorway: 'obsidian_manor', accentColor: '', hornSpan: 1.0, hasCandleSconces: true, hasGothicCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Mount',
      values: { colorway: 'bloodmoon_crypt', accentColor: '', hornSpan: 0.70, hasCandleSconces: false, hasGothicCrown: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Stag',
      values: { colorway: 'gilded_cathedral', accentColor: '', hornSpan: 1.35, hasCandleSconces: true, hasGothicCrown: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cursed Midnight Vigil',
      values: { colorway: 'obsidian_manor', accentColor: '#FF3B6B', hornSpan: 1.10, hasCandleSconces: true, hasGothicCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crowned Spire Relic',
      values: { colorway: 'gilded_cathedral', accentColor: '#00E5FF', hornSpan: 1.25, hasCandleSconces: false, hasGothicCrown: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'ironbound_dungeon_door',
    'carved_stone_gargoyle',
    'gothic_candelabra_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, evalCreatureHeadPoint, makeConformedHeadArmor,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_manor', 'gilded_cathedral', 'bloodmoon_crypt'], 'obsidian_manor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornSpan = clamp(options.hornSpan, 0.65, 1.35, 1.0);
  const hasCandleSconces = options.hasCandleSconces !== undefined ? Boolean(options.hasCandleSconces) : true;
  const hasGothicCrown = options.hasGothicCrown !== undefined ? Boolean(options.hasGothicCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornSpan, hasCandleSconces, hasGothicCrown, nightMode, scale: scaleVal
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
    obsidian_manor:   { wood: '#4D3324', woodDark: '#332017', hide: '#3F4550', hideDark: '#2A2F38', horn: '#DDD0BC', metal: '#CFA04C', iron: '#353C46', wax: '#F2E7D3', eye: '#FF3B6B', flame: '#FF9E2C' },
    gilded_cathedral: { wood: '#7C4F2D', woodDark: '#52321C', hide: '#B5B0A4', hideDark: '#7C776C', horn: '#E8DCC4', metal: '#E2B44E', iron: '#4A515E', wax: '#FFF6E5', eye: '#00E5FF', flame: '#FFAE38' },
    bloodmoon_crypt:  { wood: '#32262A', woodDark: '#20171A', hide: '#4E3136', hideDark: '#311D21', horn: '#DFD6C8', metal: '#9AA4B2', iron: '#2A2E36', wax: '#EAE0D2', eye: '#FF8C24', flame: '#FF5E2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_manor;
  const eyeHex = resolveHex(accentColor, pal.eye);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plaqueW = 0.56 * S;
  const plaqueH = 0.78 * S;
  const plaqueD = 0.056 * S;
  const stepD = 0.024 * S;
  const plaqueFrontZ = plaqueD + stepD;
  const neckAnchorY = 0.03 * S;
  const neckFwd = 0.20 * S;
  const neckRise = 0.06 * S;
  const headLen = 0.36 * S;
  const craniumW = 0.19 * S;
  const craniumH = 0.18 * S;
  const snoutW = 0.095 * S;
  const snoutH = 0.095 * S;
  const headPosY = neckAnchorY + neckRise + 0.015 * S;
  const headPosZ = plaqueFrontZ + neckFwd - 0.025 * S;
  const rCollar = 0.135 * S;
  const rHornBase = 0.024 * S;
  const rEye = 0.024 * S;
  const rCandle = 0.022 * S;
  const candleH = 0.145 * S;
  const sconceX = plaqueW * 0.5 + 0.125 * S;
  const sconceY = -0.02 * S;
  const sconceZ = plaqueD + 0.095 * S;
  const L = strictLayout({
    S, plaqueW, plaqueH, plaqueD, stepD, plaqueFrontZ,
    neckAnchorY, neckFwd, neckRise,
    headLen, craniumW, craniumH, snoutW, snoutH, headPosY, headPosZ,
    rCollar, rHornBase, rEye, rCandle, candleH,
    sconceX, sconceY, sconceZ,
    plaqueTopY: plaqueH * 0.54,
    plaqueBotY: -plaqueH * 0.50,
    hornSpan, hasCandleSconces, hasGothicCrown
  });

  const matWood = makeMat('mat_trophy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_trophy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matHide = makeMat('mat_trophy_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.55
  });
  const matHideDark = makeMat('mat_trophy_hide_dark', 'organic_skin', {
    color: pal.hideDark, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.45
  });
  const matHorn = makeMat('mat_trophy_horn', 'secondary_trim', {
    color: pal.horn, roughness: 0.60, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone', normalScale: 0.65
  });
  const matMetal = makeMat('mat_trophy_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_trophy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_trophy_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matEye = makeMat('mat_trophy_eye', 'emissive_core', {
    color: eyeHex, roughness: 0.12, metalness: 0.15,
    emissive: eyeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: eyeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: eyeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_trophy_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_manor;
    const eHex = rHex(applied.accentColor, p.eye);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_trophy_wood) matByName.mat_trophy_wood.color.set(p.wood);
    if (matByName.mat_trophy_wood_dark) matByName.mat_trophy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trophy_hide) matByName.mat_trophy_hide.color.set(p.hide);
    if (matByName.mat_trophy_hide_dark) matByName.mat_trophy_hide_dark.color.set(p.hideDark);
    if (matByName.mat_trophy_horn) matByName.mat_trophy_horn.color.set(p.horn);
    if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
    if (matByName.mat_trophy_iron) matByName.mat_trophy_iron.color.set(p.iron);
    if (matByName.mat_trophy_wax) matByName.mat_trophy_wax.color.set(p.wax);
    if (matByName.mat_trophy_eye) {
      matByName.mat_trophy_eye.color.set(eHex);
      setDayEmissive(matByName.mat_trophy_eye, eHex, 0.22);
      setNightEmissive(matByName.mat_trophy_eye, eHex, 1.45);
    }
    if (matByName.mat_trophy_flame) {
      matByName.mat_trophy_flame.color.set(fHex);
      setDayEmissive(matByName.mat_trophy_flame, fHex, 0.55);
      setNightEmissive(matByName.mat_trophy_flame, fHex, 1.65);
    }
  });

  const plaqueGroup = makeGroup('plaque_assembly');
  animGroup.add(plaqueGroup);

  const shieldPts = [
    [0, L.plaqueH * 0.52],
    [L.plaqueW * 0.34, L.plaqueH * 0.40],
    [L.plaqueW * 0.50, L.plaqueH * 0.24],
    [L.plaqueW * 0.44, L.plaqueH * 0.04],
    [L.plaqueW * 0.48, -L.plaqueH * 0.16],
    [L.plaqueW * 0.32, -L.plaqueH * 0.36],
    [0, -L.plaqueH * 0.50],
    [-L.plaqueW * 0.32, -L.plaqueH * 0.36],
    [-L.plaqueW * 0.48, -L.plaqueH * 0.16],
    [-L.plaqueW * 0.44, L.plaqueH * 0.04],
    [-L.plaqueW * 0.50, L.plaqueH * 0.24],
    [-L.plaqueW * 0.34, L.plaqueH * 0.40]
  ];
  const plaqueBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.plaqueD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plaqueBase = markNamedPart(makeMesh('plaque_base', plaqueBaseGeo, matWood));
  plaqueBase.position.set(0, 0, L.plaqueD * 0.5);
  plaqueGroup.add(plaqueBase);
  plaqueBaseGeo.dispose();

  const innerPts = shieldPts.map(([x, y]) => [x * 0.80, y * 0.80]);
  const innerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, L.stepD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const innerPanel = markNamedPart(makeMesh('plaque_inner_panel', innerGeo, matWoodDark));
  innerPanel.position.set(0, 0, L.plaqueD + L.stepD * 0.5 - 0.004 * S);
  plaqueGroup.add(innerPanel);
  innerGeo.dispose();

  const backBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const backBracket = makeMesh('plaque_back_bracket', backBracketGeo, matIron);
  backBracket.position.set(0, 0.06 * S, 0.007 * S);
  plaqueGroup.add(backBracket);
  backBracketGeo.dispose();

  const backBoltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bi, bx, by] of [[1, -0.055, 0.135], [2, 0.055, 0.135], [3, 0, -0.025]]) {
    const bolt = makeMesh(`plaque_back_bolt_${bi}`, backBoltGeo, matMetal);
    bolt.position.set(bx * S, by * S, 0.003 * S);
    plaqueGroup.add(bolt);
  }
  backBoltGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.095 * S], [0.042 * S, 0.025 * S], [0.022 * S, -0.025 * S], [0, -0.055 * S], [-0.022 * S, -0.025 * S], [-0.042 * S, 0.025 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const topFinial = markNamedPart(makeMesh('plaque_top_finial', finialGeo, matMetal));
  topFinial.position.set(0, L.plaqueH * 0.49, L.plaqueD * 0.68);
  plaqueGroup.add(topFinial);

  const botFinial = makeMesh('plaque_bot_finial', finialGeo, matMetal);
  botFinial.rotation.z = Math.PI;
  botFinial.scale.set(0.82, 0.82, 0.9);
  botFinial.position.set(0, -L.plaqueH * 0.47, L.plaqueD * 0.68);
  plaqueGroup.add(botFinial);
  finialGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const claspCoords = [
    ['tl', -L.plaqueW * 0.41, L.plaqueH * 0.24, 0.32],
    ['tr', L.plaqueW * 0.41, L.plaqueH * 0.24, -0.32],
    ['bl', -L.plaqueW * 0.38, -L.plaqueH * 0.18, -0.28],
    ['br', L.plaqueW * 0.38, -L.plaqueH * 0.18, 0.28]
  ];
  for (const [tag, cx, cy, rz] of claspCoords) {
    const clasp = makeMesh(`plaque_clasp_${tag}`, claspGeo, matIron);
    clasp.position.set(cx, cy, L.plaqueD + 0.004 * S);
    clasp.rotation.z = rz;
    plaqueGroup.add(clasp);

    const rivet = makeMesh(`plaque_rivet_${tag}`, rivetGeo, matMetal);
    rivet.position.set(cx, cy, L.plaqueD + 0.017 * S);
    plaqueGroup.add(rivet);
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  const nameplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const nameplate = markNamedPart(makeMesh('plaque_nameplate', nameplateGeo, matMetal));
  nameplate.position.set(0, -L.plaqueH * 0.275, L.plaqueFrontZ + 0.004 * S);
  plaqueGroup.add(nameplate);
  nameplateGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_trophy_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB14B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOCTIS XIII', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('plaque_nameplate_decal', nameplate, matNameDecal, [0.195 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueGroup
  });

  const headGroup = makeGroup('trophy_head_assembly');
  animGroup.add(headGroup);

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rCollar * 1.18, -0.018 * S],
    [L.rCollar * 1.24, 0.0],
    [L.rCollar * 1.12, 0.022 * S],
    [L.rCollar * 0.96, 0.036 * S],
    [0, 0.036 * S]
  ], 18));
  const collar = markNamedPart(makeMesh('neck_collar_ring', collarGeo, matMetal));
  collar.rotation.x = Math.PI * 0.5;
  collar.position.set(0, L.neckAnchorY, L.plaqueFrontZ - 0.006 * S);
  headGroup.add(collar);
  collarGeo.dispose();

  const neckPath = [
    [0, L.neckAnchorY - 0.015 * S, L.plaqueFrontZ - 0.012 * S],
    [0, L.neckAnchorY + L.neckRise * 0.32, L.plaqueFrontZ + L.neckFwd * 0.38],
    [0, L.neckAnchorY + L.neckRise * 0.78, L.plaqueFrontZ + L.neckFwd * 0.76],
    [0, L.headPosY - 0.005 * S, L.headPosZ + 0.035 * S]
  ];
  const neckGeo = makeLoftSurface(neckPath, [
    { t: 0.0, profile: 'circle', scaleX: L.rCollar * 0.92, scaleY: L.rCollar * 1.05 },
    { t: 0.38, profile: 'circle', scaleX: L.rCollar * 0.78, scaleY: L.rCollar * 0.92 },
    { t: 0.75, profile: 'circle', scaleX: L.rCollar * 0.66, scaleY: L.rCollar * 0.76 },
    { t: 1.0, profile: 'circle', scaleX: L.craniumW * 0.42, scaleY: L.craniumH * 0.44 }
  ], { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  const neckMesh = markNamedPart(makeMesh('trophy_neck', neckGeo, matHide));
  headGroup.add(neckMesh);
  neckGeo.dispose();

  const maneAngles = [-140, -105, -68, -32, 0, 32, 68, 105, 140];
  for (const [mi, deg] of maneAngles.entries()) {
    const rad = deg * Math.PI / 180;
    const tuftR = L.rCollar * (0.94 + (mi % 2) * 0.06);
    const tx = Math.sin(rad) * tuftR;
    const ty = L.neckAnchorY + Math.cos(rad) * tuftR * 1.05;
    const tuftGeo = makeTaperedTube([
      [0, 0, 0],
      [Math.sin(rad) * 0.048 * S, Math.cos(rad) * 0.048 * S, 0.022 * S],
      [Math.sin(rad) * 0.082 * S, Math.cos(rad) * 0.082 * S - 0.012 * S, 0.010 * S]
    ], [0.028 * S, 0.020 * S, 0.006 * S], 6, 8);
    const tuft = makeMesh(`mane_tuft_${mi + 1}`, tuftGeo, mi % 2 === 0 ? matHideDark : matHide);
    tuft.position.set(tx, ty, L.plaqueFrontZ + 0.015 * S);
    tuft.rotation.z = (rand() - 0.5) * 0.08;
    headGroup.add(tuft);
    tuftGeo.dispose();
  }

  const headSpec = {
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.snoutW,
    snoutH: L.snoutH,
    snoutDrop: 0.024 * S,
    browRidge: 0.020 * S,
    orbitIndent: 0.012 * S,
    cheekboneFlare: 0.018 * S
  };
  const headGeo = makeCreatureHeadLoft({ ...headSpec, tubularSeg: 14, radialSeg: 16 });
  const headMesh = markNamedPart(makeMesh('trophy_head', headGeo, matHide));
  headMesh.position.set(0, L.headPosY, L.headPosZ);
  headMesh.rotation.x = 0.08;
  headGroup.add(headMesh);
  headGeo.dispose();

  const headAnchor = makeGroup('head_feature_anchor');
  headAnchor.position.copy(headMesh.position);
  headAnchor.rotation.copy(headMesh.rotation);
  headGroup.add(headAnchor);

  const browArmorGeo = bakeConvexEdgeHighlight(makeConformedHeadArmor(headSpec, {
    tStart: 0.14, tEnd: 0.72, segZ: 8, segA: 10, spanAngleDeg: 78, thickness: 0.010 * S, clearance: 0.005 * S, crestHeight: 0.018 * S
  }));
  const browArmor = markNamedPart(makeMesh('trophy_brow_crest', browArmorGeo, matIron));
  headAnchor.add(browArmor);
  browArmorGeo.dispose();

  const jawGeo = makeRoundedBox(L.snoutW * 0.82, L.snoutH * 0.42, L.headLen * 0.56, 0.014 * S, 2, 2.3, 0.86);
  const jawMesh = markNamedPart(makeMesh('trophy_lower_jaw', jawGeo, matHideDark));
  jawMesh.position.set(0, -L.craniumH * 0.30, L.headLen * 0.34);
  jawMesh.rotation.x = 0.12;
  headAnchor.add(jawMesh);
  jawGeo.dispose();

  const fangGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.006 * S, -0.022 * S], [0, -0.040 * S]
  ], 8);
  const eyeSocketGeo = new THREE.SphereGeometry(L.rEye * 1.25, 10, 8);
  const eyeOrbGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
  const nostrilGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.8, scaleY: 0.6, scaleZ: 1.2, seed: 3 });

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const eyePt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 62, 0.002 * S);
    const socket = makeMesh(`eye_socket_${sideTag}`, eyeSocketGeo, matHideDark);
    socket.position.set(eyePt[0] - sgn * 0.005 * S, eyePt[1], eyePt[2] - 0.004 * S);
    headAnchor.add(socket);

    const eyeOrb = markNamedPart(makeMesh(`trophy_eye_${sideTag}`, eyeOrbGeo, matEye, false));
    eyeOrb.position.set(eyePt[0] + sgn * 0.003 * S, eyePt[1], eyePt[2] + 0.005 * S);
    headAnchor.add(eyeOrb);

    const fang = makeMesh(`trophy_fang_${sideTag}`, fangGeo, matHorn);
    fang.position.set(sgn * L.snoutW * 0.32, -L.craniumH * 0.16, L.headLen * 0.62);
    fang.rotation.z = sgn * 0.08;
    headAnchor.add(fang);

    const nosPt = evalCreatureHeadPoint(headSpec, 0.86, sgn * 48, 0.002 * S);
    const nostril = makeMesh(`trophy_nostril_${sideTag}`, nostrilGeo, matHideDark);
    nostril.position.set(nosPt[0], nosPt[1], nosPt[2]);
    headAnchor.add(nostril);

    const earRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 72, -0.010 * S);
    const earGeo = makeTaperedTube([
      [earRoot[0], earRoot[1], earRoot[2]],
      [earRoot[0] + sgn * 0.068 * S, earRoot[1] + 0.036 * S, earRoot[2] - 0.046 * S],
      [earRoot[0] + sgn * 0.125 * S, earRoot[1] + 0.058 * S, earRoot[2] - 0.090 * S]
    ], [0.022 * S, 0.017 * S, 0.004 * S], 8, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    const ear = markNamedPart(makeMesh(`trophy_ear_${sideTag}`, earGeo, matHide));
    headAnchor.add(ear);
    earGeo.dispose();

    const hornRoot = evalCreatureHeadPoint(headSpec, 0.28, sgn * 36, -0.014 * S);
    const hSpan = L.hornSpan;
    const hornBasePts = [
      [hornRoot[0], hornRoot[1], hornRoot[2]],
      [hornRoot[0] + sgn * 0.09 * S * hSpan, hornRoot[1] + 0.11 * S * hSpan, hornRoot[2] - 0.05 * S],
      [hornRoot[0] + sgn * 0.23 * S * hSpan, hornRoot[1] + 0.22 * S * hSpan, hornRoot[2] - 0.03 * S],
      [hornRoot[0] + sgn * 0.30 * S * hSpan, hornRoot[1] + 0.34 * S * hSpan, hornRoot[2] + 0.04 * S],
      [hornRoot[0] + sgn * 0.26 * S * hSpan, hornRoot[1] + 0.44 * S * hSpan, hornRoot[2] + 0.09 * S]
    ];
    const hornGeo = makeTaperedTube(hornBasePts, [L.rHornBase * 1.15, L.rHornBase * 0.92, L.rHornBase * 0.68, L.rHornBase * 0.42, 0.005 * S], 14, 10);
    const hornMesh = markNamedPart(makeMesh(`trophy_horn_${sideTag}`, hornGeo, matHorn));
    headAnchor.add(hornMesh);
    hornGeo.dispose();

    const browTineGeo = makeTaperedTube([
      hornBasePts[1],
      [hornBasePts[1][0] + sgn * 0.04 * S * hSpan, hornBasePts[1][1] + 0.05 * S * hSpan, hornBasePts[1][2] + 0.08 * S],
      [hornBasePts[1][0] + sgn * 0.06 * S * hSpan, hornBasePts[1][1] + 0.11 * S * hSpan, hornBasePts[1][2] + 0.12 * S]
    ], [L.rHornBase * 0.56, L.rHornBase * 0.36, 0.004 * S], 8, 8);
    const browTine = makeMesh(`trophy_horn_brow_tine_${sideTag}`, browTineGeo, matHorn);
    headAnchor.add(browTine);
    browTineGeo.dispose();

    const forkTineGeo = makeTaperedTube([
      hornBasePts[2],
      [hornBasePts[2][0] + sgn * 0.08 * S * hSpan, hornBasePts[2][1] + 0.09 * S * hSpan, hornBasePts[2][2] - 0.05 * S],
      [hornBasePts[2][0] + sgn * 0.12 * S * hSpan, hornBasePts[2][1] + 0.17 * S * hSpan, hornBasePts[2][2] - 0.04 * S]
    ], [L.rHornBase * 0.48, L.rHornBase * 0.30, 0.004 * S], 8, 8);
    const forkTine = makeMesh(`trophy_horn_fork_tine_${sideTag}`, forkTineGeo, matHorn);
    headAnchor.add(forkTine);
    forkTineGeo.dispose();
  }
  fangGeo.dispose();
  eyeSocketGeo.dispose();
  eyeOrbGeo.dispose();
  nostrilGeo.dispose();

  if (L.hasGothicCrown) {
    const crownY = L.craniumH * 0.48;
    const crownZ = L.headLen * 0.24;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.052 * S, 0], [0.062 * S, 0], [0.066 * S, 0.026 * S], [0.054 * S, 0.026 * S], [0.052 * S, 0]
    ], 14));
    const crownBand = markNamedPart(makeMesh('gothic_crown_band', bandGeo, matMetal));
    crownBand.position.set(0, crownY, crownZ);
    crownBand.rotation.x = 0.22;
    headAnchor.add(crownBand);
    bandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.072 * S], [0.015 * S, 0.0], [-0.015 * S, 0.0]],
      0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (const [si, deg, sc] of [[1, 0, 1.15], [2, -48, 0.85], [3, 48, 0.85], [4, -108, 0.72], [5, 108, 0.72]]) {
      const rad = deg * Math.PI / 180;
      const sp = makeMesh(`gothic_crown_spike_${si}`, spikeGeo, matMetal);
      sp.position.set(Math.sin(rad) * 0.056 * S, crownY + 0.018 * S, crownZ + Math.cos(rad) * 0.056 * S);
      sp.rotation.y = rad;
      sp.scale.set(sc, sc, 1);
      headAnchor.add(sp);
    }
    spikeGeo.dispose();

    const crownGem = markNamedPart(makeMesh('gothic_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matEye, false));
    crownGem.position.set(0, crownY + 0.036 * S, crownZ + 0.064 * S);
    headAnchor.add(crownGem);

    const chainGeo = makeTaperedTube([
      [-L.rCollar * 0.92, L.neckAnchorY - 0.03 * S, L.plaqueFrontZ + 0.012 * S],
      [-L.rCollar * 0.50, L.neckAnchorY - 0.135 * S, L.plaqueFrontZ + 0.022 * S],
      [0, L.neckAnchorY - 0.165 * S, L.plaqueFrontZ + 0.026 * S],
      [L.rCollar * 0.50, L.neckAnchorY - 0.135 * S, L.plaqueFrontZ + 0.022 * S],
      [L.rCollar * 0.92, L.neckAnchorY - 0.03 * S, L.plaqueFrontZ + 0.012 * S]
    ], 0.008 * S, 12, 8);
    const chainSwag = makeMesh('collar_chain_swag', chainGeo, matMetal);
    headGroup.add(chainSwag);
    chainGeo.dispose();
  }

  if (L.hasCandleSconces) {
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.048 * S, 0.018 * S], [0.052 * S, 0.028 * S], [0.040 * S, 0.028 * S], [0, 0.016 * S]
    ], 14));
    const candleGeo = makeLatheProfile([
      [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, L.candleH * 0.86], [L.rCandle * 0.85, L.candleH], [0, L.candleH]
    ], 12);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.028 * S], [0, 0.046 * S]
    ], 10);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const armGeo = makeTaperedTube([
        [sgn * (L.plaqueW * 0.40), L.sconceY - 0.07 * S, L.plaqueD * 0.65],
        [sgn * (L.plaqueW * 0.50), L.sconceY - 0.09 * S, L.sconceZ * 0.72],
        [sgn * L.sconceX, L.sconceY - 0.04 * S, L.sconceZ],
        [sgn * L.sconceX, L.sconceY + 0.008 * S, L.sconceZ]
      ], [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S], 10, 8);
      const arm = markNamedPart(makeMesh(`sconce_arm_${sideTag}`, armGeo, matIron));
      plaqueGroup.add(arm);
      armGeo.dispose();

      const cup = makeMesh(`sconce_cup_${sideTag}`, cupGeo, matMetal);
      cup.position.set(sgn * L.sconceX, L.sconceY, L.sconceZ);
      plaqueGroup.add(cup);

      const candle = markNamedPart(makeMesh(`sconce_candle_${sideTag}`, candleGeo, matWax));
      candle.position.set(sgn * L.sconceX, L.sconceY + 0.014 * S, L.sconceZ);
      plaqueGroup.add(candle);

      const flame = makeMesh(`sconce_flame_${sideTag}`, flameGeo, matFlame, false);
      flame.position.set(sgn * L.sconceX, L.sconceY + 0.014 * S + L.candleH + 0.002 * S, L.sconceZ);
      plaqueGroup.add(flame);
    }
    cupGeo.dispose();
    candleGeo.dispose();
    flameGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.plaqueTopY, L.plaqueD * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, L.headPosY - 0.04 * S, L.headPosZ + L.headLen * 0.86], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(plaqueGroup, {
    name: 'col_trophy_plaque',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headGroup, {
    name: 'col_trophy_head',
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