// Asset: archer_stone_statue | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Monumental vinyl-chibi stone archer statue on a stepped medieval plinth with drawn recurve bow.

export const meta = {
  id: 'archer_stone_statue',
  name: 'Archer Stone Statue',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['landmark_prop', 'plaza_centerpiece', 'night_braziers', 'customizable_colorway'],
  sceneTags: ['statue', 'archer', 'stone', 'medieval', 'monument', 'ranger', 'plaza', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth offering ledge for candles, wreaths, or tribute items',
    roof_mount: 'Crown apex above the archer hood for perched birds or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'marble_gold', 'mossy_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.65,
      max: 1.35,
      step: 0.05
    },
    hasBraziersAndMoss: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasQuiverAndCloak: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Granite Guardian',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        plinthHeight: 0.95,
        hasBraziersAndMoss: true,
        hasQuiverAndCloak: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Courtyard Statue',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        plinthHeight: 0.65,
        hasBraziersAndMoss: false,
        hasQuiverAndCloak: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Marble Monument',
      values: {
        colorway: 'marble_gold',
        accentColor: '',
        plinthHeight: 1.35,
        hasBraziersAndMoss: true,
        hasQuiverAndCloak: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Basalt Shrine',
      values: {
        colorway: 'mossy_basalt',
        accentColor: '#00E5FF',
        plinthHeight: 1.0,
        hasBraziersAndMoss: true,
        hasQuiverAndCloak: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Gilded Pedestal',
      values: {
        colorway: 'marble_gold',
        accentColor: '#FF9E2C',
        plinthHeight: 1.1,
        hasBraziersAndMoss: false,
        hasQuiverAndCloak: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'medieval_stone_fountain',
    'courtyard_iron_brazier',
    'knight_stone_statue',
    'cobblestone_plaza_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, makeCurvedPatch, makeSubdividedSheet, makeDiamondBlade,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeVinylHead, makeHoodShell, createHumanoidTorsoSpec,
    makeConformedGarmentShell, makeTorsoConformedStrap,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'marble_gold', 'mossy_basalt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.65, 1.35, 0.95);
  const hasBraziersAndMoss = options.hasBraziersAndMoss !== undefined ? Boolean(options.hasBraziersAndMoss) : true;
  const hasQuiverAndCloak = options.hasQuiverAndCloak !== undefined ? Boolean(options.hasQuiverAndCloak) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasBraziersAndMoss, hasQuiverAndCloak, nightMode, scale: S
  });

  inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_granite: {
      stone: '#8B929B',
      stoneDark: '#5E656F',
      bronze: '#C89B54',
      iron: '#3A414A',
      moss: '#4D8A46',
      glow: '#FF9E2C',
      plaqueBg: '#3D444E'
    },
    marble_gold: {
      stone: '#EAE6DC',
      stoneDark: '#B8B1A3',
      bronze: '#DFB14B',
      iron: '#4C4A46',
      moss: '#5C9650',
      glow: '#FFBE42',
      plaqueBg: '#4E4434'
    },
    mossy_basalt: {
      stone: '#5D646E',
      stoneDark: '#3E444D',
      bronze: '#9EA8B4',
      iron: '#2C3138',
      moss: '#3E7A44',
      glow: '#00E5FF',
      plaqueBg: '#2A313A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthFootH = 0.16 * S;
  const plinthStepH = 0.14 * S;
  const plinthCapH = 0.15 * S;
  const plinthShaftH = Math.max(0.28 * S, plinthHeight * S - plinthFootH - plinthStepH - plinthCapH);
  const plinthTopY = plinthFootH + plinthStepH + plinthShaftH + plinthCapH;
  const daisH = 0.10 * S;
  const figBaseY = plinthTopY + daisH - 0.014 * S;
  const legH = 0.72 * S;
  const torsoH = 0.62 * S;
  const headH = 0.44 * S;
  const statueTopY = figBaseY + legH + torsoH + headH + 0.12 * S;

  const L = strictLayout({
    S,
    plinthW: 1.56 * S,
    plinthStepW: 1.28 * S,
    plinthShaftW: 0.96 * S,
    plinthCapW: 1.18 * S,
    plinthFootH,
    plinthStepH,
    plinthShaftH,
    plinthCapH,
    plinthTopY,
    daisH,
    rDais: 0.46 * S,
    figBaseY,
    legH,
    torsoH,
    headH,
    statueTopY,
    rBrazier: 0.13 * S,
    rQuiver: 0.072 * S
  });

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.03,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_statue_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_statue_rune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
    if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
    if (matByName.mat_statue_moss) matByName.mat_statue_moss.color.set(p.moss);
    if (matByName.mat_statue_rune_glow) {
      matByName.mat_statue_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_statue_rune_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_statue_rune_glow, gHex, 1.45);
    }
  });

  // ---- 1. Stepped Monumental Plinth ----
  const plinthGroup = makeGroup('statue_plinth_group');
  animGroup.add(plinthGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthFootH, L.plinthW, 0.036 * S, 2, 2.45));
  const footMesh = markNamedPart(makeMesh('plinth_foot', footGeo, matStoneDark));
  footMesh.position.set(0, L.plinthFootH * 0.5, 0);
  plinthGroup.add(footMesh);
  footGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthStepW, L.plinthStepH + 0.016 * S, L.plinthStepW, 0.032 * S, 2, 2.45, 0.96));
  const stepMesh = markNamedPart(makeMesh('plinth_step', stepGeo, matStone));
  stepMesh.position.set(0, L.plinthFootH + L.plinthStepH * 0.5 - 0.008 * S, 0);
  plinthGroup.add(stepMesh);
  stepGeo.dispose();

  const shaftBotY = L.plinthFootH + L.plinthStepH - 0.016 * S;
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthShaftW, L.plinthShaftH + 0.032 * S, L.plinthShaftW, 0.032 * S, 2, 2.5, 0.92));
  const shaftMesh = markNamedPart(makeMesh('plinth_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, shaftBotY + (L.plinthShaftH + 0.032 * S) * 0.5, 0);
  plinthGroup.add(shaftMesh);
  shaftGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthShaftH + 0.02 * S, 0.11 * S, 0.022 * S, 2, 2.5, 0.94));
  const pilOffset = L.plinthShaftW * 0.45;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
      pil.position.set(sx * pilOffset, shaftBotY + L.plinthShaftH * 0.5 + 0.01 * S, sz * pilOffset);
      plinthGroup.add(pil);
    }
  }
  pilasterGeo.dispose();

  const panelW = L.plinthShaftW * 0.56;
  const panelH = Math.min(L.plinthShaftH * 0.72, 0.48 * S);
  const panelD = 0.065 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.045 * S, 0.032 * S, 0.010 * S);
  const panelY = shaftBotY + L.plinthShaftH * 0.52;
  const shaftHalfAtPanel = L.plinthShaftW * 0.5 * (1 - 0.08 * 0.52);
  let frontPlaqueMesh = null;
  for (const [pi, px, pz, ry] of [
    ['front', 0, shaftHalfAtPanel + panelD * 0.36, 0],
    ['back', 0, -(shaftHalfAtPanel + panelD * 0.36), Math.PI],
    ['left', shaftHalfAtPanel + panelD * 0.36, 0, Math.PI * 0.5],
    ['right', -(shaftHalfAtPanel + panelD * 0.36), 0, -Math.PI * 0.5]
  ]) {
    const pm = makeMesh(`plinth_panel_${pi}`, panelGeo, pi === 'front' ? matBronze : matStoneDark);
    pm.position.set(px, panelY, pz);
    pm.rotation.y = ry;
    plinthGroup.add(pm);
    if (pi === 'front') frontPlaqueMesh = pm;
  }
  panelGeo.dispose();

  const plaqueDecalMat = makeCanvasDecal('mat_statue_plaque_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.plaqueBg,
      primaryColor: pal.bronze,
      accentColor: glowHex
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARDEN', w * 0.5, h * 0.84, w * 0.78);
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.25 });

  if (frontPlaqueMesh) {
    mountSurfaceDecal('plinth_front_crest', frontPlaqueMesh, plaqueDecalMat, [panelW * 0.74, panelH * 0.74], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.032 * S,
      surfaceOffset: 0.005 * S,
      parent: plinthGroup
    });
  }

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const crestGem = makeMesh('plinth_crest_gem', crestGemGeo, matGlow, false);
  crestGem.position.set(0, L.plinthTopY - L.plinthCapH * 0.5, L.plinthCapW * 0.5 + 0.012 * S);
  plinthGroup.add(crestGem);
  crestGemGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthShaftW * 1.04, 0.065 * S, L.plinthShaftW * 1.04, 0.016 * S, 2, 2.5));
  const neckCollar = makeMesh('plinth_cap_collar', neckCollarGeo, matBronze);
  neckCollar.position.set(0, L.plinthTopY - L.plinthCapH - 0.018 * S, 0);
  plinthGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCapW, L.plinthCapH, L.plinthCapW, 0.032 * S, 2, 2.45, 1.04));
  const capMesh = markNamedPart(makeMesh('plinth_cap', capGeo, matStoneDark));
  capMesh.position.set(0, L.plinthTopY - L.plinthCapH * 0.5, 0);
  plinthGroup.add(capMesh);
  capGeo.dispose();

  const daisProfile = [
    [0, 0],
    [L.rDais * 1.04, 0],
    [L.rDais * 1.02, L.daisH * 0.42],
    [L.rDais * 0.94, L.daisH * 0.72],
    [L.rDais * 0.90, L.daisH],
    [0, L.daisH]
  ];
  const daisGeo = bakeConvexEdgeHighlight(makeLatheProfile(daisProfile, 20));
  const daisMesh = markNamedPart(makeMesh('statue_base_dais', daisGeo, matStone));
  daisMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  plinthGroup.add(daisMesh);
  daisGeo.dispose();

  // ---- 2. Sculpted Stone Archer Figure ----
  const figureGroup = markNamedPart(makeGroup('archer_figure_group'));
  figureGroup.position.set(0, L.figBaseY, 0);
  animGroup.add(figureGroup);

  const hipY = L.legH;
  const hipPosL = [0.115 * S, hipY, 0.03 * S];
  const kneePosL = [0.14 * S, hipY * 0.52, 0.145 * S];
  const anklePosL = [0.145 * S, 0.095 * S, 0.14 * S];

  const hipPosR = [-0.115 * S, hipY, -0.04 * S];
  const kneePosR = [-0.145 * S, hipY * 0.50, -0.105 * S];
  const anklePosR = [-0.165 * S, 0.095 * S, -0.175 * S];

  const legLGeo = makeTaperedTube([hipPosL, kneePosL, anklePosL], [0.092 * S, 0.076 * S, 0.062 * S], 14, 12);
  const legRGeo = makeTaperedTube([hipPosR, kneePosR, anklePosR], [0.092 * S, 0.076 * S, 0.062 * S], 14, 12);
  figureGroup.add(
    markNamedPart(makeMesh('archer_leg_l', legLGeo, matStone)),
    markNamedPart(makeMesh('archer_leg_r', legRGeo, matStone))
  );
  legLGeo.dispose();
  legRGeo.dispose();

  const bootSoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.065 * S, 0.25 * S, 0.022 * S, 2, 2.35));
  const bootVampGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.35, seed: 3 });
  const bootCuffProfile = [
    [0, 0],
    [0.078 * S, 0],
    [0.088 * S, 0.16 * S],
    [0.096 * S, 0.22 * S],
    [0.072 * S, 0.24 * S],
    [0, 0.24 * S]
  ];
  const bootCuffGeo = bakeConvexEdgeHighlight(makeLatheProfile(bootCuffProfile, 14));
  const kneeGuardGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.12 * S, 0.022 * S, 1.4, 0.8, { oval: 0.7 }));

  for (const [side, aPos, kPos, footYaw] of [
    ['l', anklePosL, kneePosL, 0.14],
    ['r', anklePosR, kneePosR, -0.48]
  ]) {
    const bootG = makeGroup(`archer_boot_${side}`);
    bootG.position.set(aPos[0], 0.028 * S, aPos[2]);
    bootG.rotation.y = footYaw;
    const sole = makeMesh(`archer_boot_sole_${side}`, bootSoleGeo, matStoneDark);
    sole.position.set(0, 0.01 * S, 0.03 * S);
    const vamp = makeMesh(`archer_boot_vamp_${side}`, bootVampGeo, matStoneDark);
    vamp.position.set(0, 0.062 * S, 0.045 * S);
    const cuff = makeMesh(`archer_boot_cuff_${side}`, bootCuffGeo, matStoneDark);
    cuff.position.set(0, 0.045 * S, 0);
    bootG.add(sole, vamp, cuff);
    figureGroup.add(bootG);

    const kg = makeMesh(`archer_knee_guard_${side}`, kneeGuardGeo, matBronze);
    kg.position.set(kPos[0], kPos[1], kPos[2] + 0.062 * S);
    kg.rotation.y = footYaw * 0.6;
    figureGroup.add(kg);
  }
  bootSoleGeo.dispose();
  bootVampGeo.dispose();
  bootCuffGeo.dispose();
  kneeGuardGeo.dispose();

  const pelvisGeo = makeSmoothBlob(0.195 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.12, scaleY: 0.78, scaleZ: 0.92, seed: 5 });
  const pelvisMesh = makeMesh('archer_pelvis', pelvisGeo, matStoneDark);
  pelvisMesh.position.set(0, hipY + 0.03 * S, -0.01 * S);
  figureGroup.add(pelvisMesh);
  pelvisGeo.dispose();

  // Upper body turned ~26 deg right (-Y) so left bow arm aims straight forward (+Z)
  const upperBody = makeGroup('archer_upper_body');
  upperBody.position.set(0, hipY + 0.04 * S, -0.01 * S);
  upperBody.rotation.set(0.04, -0.46, 0);
  figureGroup.add(upperBody);

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    buildWidth: 1.06,
    chestRx: 0.215 * S,
    chestRz: 0.165 * S,
    waistTuck: 0.78,
    hipFlare: 1.08
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 16 });
  const torsoMesh = markNamedPart(makeMesh('archer_torso', torsoGeo, matStone));
  upperBody.add(torsoMesh);
  torsoGeo.dispose();

  const tunicGeo = makeConformedGarmentShell(torsoSpec, -0.14 * S, L.torsoH * 0.92, {
    clearance: 0.014 * S,
    thickness: 0.022 * S,
    hemFlare: 0.048 * S,
    segY: 10,
    segA: 18
  });
  const tunicMesh = markNamedPart(makeMesh('archer_tunic', tunicGeo, matStone));
  upperBody.add(tunicMesh);
  tunicGeo.dispose();

  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.88, {
    clearance: 0.018 * S,
    thickness: 0.024 * S,
    isArmorPlate: true,
    segY: 8,
    segA: 16
  }));
  const cuirassMesh = makeMesh('archer_chest_plate', cuirassGeo, matStoneDark);
  upperBody.add(cuirassMesh);
  cuirassGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.12, L.torsoH * 0.28, {
    clearance: 0.016 * S,
    thickness: 0.024 * S,
    overOuterGarment: true,
    segY: 4,
    segA: 16
  }));
  const beltMesh = makeMesh('archer_waist_belt', beltGeo, matBronze);
  upperBody.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.082 * S, 0.036 * S, 0.012 * S, 2, 2.6));
  const bucklePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.20, 0, 0.012 * S);
  const buckleMesh = makeMesh('archer_belt_buckle', buckleGeo, matBronze);
  buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
  upperBody.add(buckleMesh);
  buckleGeo.dispose();

  // Asymmetric hip pouch on right side (-X)
  const pouchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.14, -Math.PI * 0.55, 0.032 * S);
  const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.12 * S, 0.105 * S, 0.022 * S, 2, 2.35));
  const pouchMesh = makeMesh('archer_hip_pouch', pouchGeo, matStoneDark);
  pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.03 * S, pouchPos[2]);
  pouchMesh.rotation.z = -0.14;
  upperBody.add(pouchMesh);
  pouchGeo.dispose();

  // Cross-chest ranger bandolier strap
  const strapGeo = makeTorsoConformedStrap(
    torsoSpec,
    [0.16 * S, L.torsoH * 0.92, -0.02 * S],
    [-0.18 * S, L.torsoH * 0.18, 0.06 * S],
    { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.052 * S, strapThick: 0.016 * S, inBackMountSpace: false }
  );
  const strapMesh = makeMesh('archer_bandolier_strap', strapGeo, matBronze);
  upperBody.add(strapMesh);
  strapGeo.dispose();

  // Asymmetric left-shoulder archery pauldron (+X bow arm)
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.18 * S, 0.028 * S, 2.2, 1.8, { oval: 0.85 }));
  const pauldronMesh = markNamedPart(makeMesh('archer_pauldron_l', pauldronGeo, matBronze));
  pauldronMesh.position.set(0.245 * S, L.torsoH * 0.86, 0.02 * S);
  pauldronMesh.rotation.set(0.15, Math.PI * 0.45, -0.45);
  upperBody.add(pauldronMesh);
  pauldronGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.082 * S, 0],
    [0.072 * S, 0.10 * S],
    [0.076 * S, 0.14 * S],
    [0, 0.14 * S]
  ], 12);
  const neckMesh = makeMesh('archer_neck', neckGeo, matStone);
  neckMesh.position.set(0, L.torsoH - 0.02 * S, 0);
  upperBody.add(neckMesh);
  neckGeo.dispose();

  // Head turned back toward +Z target
  const headGroup = markNamedPart(makeGroup('archer_head_group'));
  headGroup.position.set(0, L.torsoH + 0.06 * S, 0.01 * S);
  headGroup.rotation.set(-0.04, 0.44, 0);
  upperBody.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 20);
  const headMesh = makeMesh('archer_head_stone', headGeo, matStone);
  headMesh.position.set(0, L.headH * 0.46, 0);
  headGroup.add(headMesh);
  headGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.042 * S, 0.065 * S, 0.014 * S, 2, 2.4));
  const browMesh = makeMesh('archer_brow_ridge', browGeo, matStoneDark);
  browMesh.position.set(0, L.headH * 0.54, L.headH * 0.39);
  headGroup.add(browMesh);
  browGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.075 * S, 0.055 * S, 0.014 * S, 2, 2.3));
  const noseMesh = makeMesh('archer_nose_bridge', noseGeo, matStone);
  noseMesh.position.set(0, L.headH * 0.44, L.headH * 0.44);
  noseMesh.rotation.x = -0.18;
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const eyeGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.65 });
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`archer_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matStoneDark);
    eye.position.set(sx * 0.072 * S, L.headH * 0.47, L.headH * 0.405);
    headGroup.add(eye);
  }
  eyeGeo.dispose();

  const hoodGeo = makeHoodShell(L.headH, {
    style: 'ranger_pointed',
    expand: 0.095,
    wallThick: 0.028 * S,
    faceOpenHalfWDeg: 56,
    browPeak: 0.045 * S,
    browOverhang: 0.048 * S,
    tailLength: 0.24 * S,
    tailDroop: 0.12 * S
  });
  const hoodMesh = markNamedPart(makeMesh('archer_ranger_hood', hoodGeo, matStoneDark));
  hoodMesh.position.set(0, L.headH * 0.46, 0);
  headGroup.add(hoodMesh);
  hoodGeo.dispose();

  // ---- 3. Drawn-Bow Arms, Recurve Longbow & Enchanted Arrow ----
  // Compute bow & hand anchors in upperBody local space so aiming line points directly along world +Z
  // Since upperBody is rotated -0.46 rad around Y, world +Z in upperBody space is (sin(0.46), 0, cos(0.46))
  const aimDirX = Math.sin(0.46);
  const aimDirZ = Math.cos(0.46);

  const shoulderL = [0.22 * S, L.torsoH * 0.84, 0.02 * S];
  const elbowL = [0.22 * S + aimDirX * 0.26 * S, L.torsoH * 0.80, 0.02 * S + aimDirZ * 0.26 * S];
  const handL = [0.17 * S + aimDirX * 0.56 * S, L.torsoH * 0.83, 0.02 * S + aimDirZ * 0.56 * S];

  const shoulderR = [-0.22 * S, L.torsoH * 0.84, 0.0 * S];
  const elbowR = [-0.36 * S, L.torsoH * 0.90, -0.18 * S];
  const handR = [0.02 * S + aimDirX * 0.14 * S, L.torsoH * 0.84, 0.08 * S + aimDirZ * 0.14 * S];

  const armLGeo = makeTaperedTube([shoulderL, elbowL, handL], [0.072 * S, 0.062 * S, 0.054 * S], 14, 12);
  const armRGeo = makeTaperedTube([shoulderR, elbowR, handR], [0.072 * S, 0.062 * S, 0.052 * S], 14, 12);
  upperBody.add(
    markNamedPart(makeMesh('archer_arm_l', armLGeo, matStone)),
    markNamedPart(makeMesh('archer_arm_r', armRGeo, matStone))
  );
  armLGeo.dispose();
  armRGeo.dispose();

  // Sculpted bracers & hands
  const fistGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.95, scaleY: 1.05, scaleZ: 1.05 });
  const fistL = makeMesh('archer_hand_l', fistGeo, matStoneDark);
  fistL.position.set(handL[0], handL[1], handL[2]);
  const fistR = makeMesh('archer_hand_r', fistGeo, matStoneDark);
  fistR.position.set(handR[0], handR[1], handR[2]);
  upperBody.add(fistL, fistR);
  fistGeo.dispose();

  makeStrutBetween('archer_bracer_l', elbowL, handL, [0.068 * S, 0.060 * S], matBronze, {
    parent: upperBody,
    embedA: -0.06 * S,
    embedB: -0.04 * S,
    radialSeg: 12
  });

  // Recurve Longbow centered at handL, oriented vertically and facing the aim line
  const bowGroup = markNamedPart(makeGroup('archer_recurve_bow'));
  bowGroup.position.set(handL[0], handL[1], handL[2]);
  bowGroup.rotation.set(0.06, 0.46, -0.10);
  upperBody.add(bowGroup);

  const bowPts = [
    [0, -0.68 * S, -0.24 * S],
    [0, -0.54 * S, -0.10 * S],
    [0, -0.32 * S, 0.02 * S],
    [0, -0.10 * S, 0.045 * S],
    [0, 0, 0.035 * S],
    [0, 0.10 * S, 0.045 * S],
    [0, 0.32 * S, 0.02 * S],
    [0, 0.54 * S, -0.10 * S],
    [0, 0.68 * S, -0.24 * S]
  ];
  const bowRadii = [0.016 * S, 0.022 * S, 0.028 * S, 0.032 * S, 0.034 * S, 0.032 * S, 0.028 * S, 0.022 * S, 0.016 * S];
  const bowLimbGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, bowRadii, 24, 10, { profile: 'd_trim', normalHint: [0, 0, 1] }));
  bowGroup.add(makeMesh('bow_recurve_limbs', bowLimbGeo, matStoneDark));
  bowLimbGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.040 * S, -0.095 * S],
    [0.044 * S, 0],
    [0.040 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 12);
  const gripMesh = makeMesh('bow_handle_wrap', gripGeo, matBronze);
  gripMesh.position.set(0, 0, 0.035 * S);
  bowGroup.add(gripMesh);
  gripGeo.dispose();

  const nockTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.018 * S, 0.055 * S],
    [0, 0.075 * S]
  ], 10));
  for (const [ti, ty, rx] of [['top', 0.66 * S, -0.82], ['bot', -0.66 * S, Math.PI + 0.82]]) {
    const tip = makeMesh(`bow_nock_tip_${ti}`, nockTipGeo, matBronze);
    tip.position.set(0, ty, -0.225 * S);
    tip.rotation.x = rx;
    bowGroup.add(tip);
  }
  nockTipGeo.dispose();

  // Compute exact bow tip & nock points in upperBody space for taut drawn bowstring + arrow
  bowGroup.updateMatrix();
  const vTop = new THREE.Vector3(0, 0.67 * S, -0.235 * S).applyMatrix4(bowGroup.matrix);
  const vBot = new THREE.Vector3(0, -0.67 * S, -0.235 * S).applyMatrix4(bowGroup.matrix);
  const bowTopLocal = [vTop.x, vTop.y, vTop.z];
  const bowBotLocal = [vBot.x, vBot.y, vBot.z];

  makeStrutBetween('bowstring_upper', bowTopLocal, handR, 0.0065 * S, matIron, { parent: upperBody, embed: 0.01 * S, radialSeg: 6 });
  makeStrutBetween('bowstring_lower', bowBotLocal, handR, 0.0065 * S, matIron, { parent: upperBody, embed: 0.01 * S, radialSeg: 6 });

  const arrowDir = new THREE.Vector3(handL[0] - handR[0], handL[1] - handR[1], handL[2] - handR[2]).normalize();
  const arrowTipVec = new THREE.Vector3(handL[0], handL[1], handL[2]).addScaledVector(arrowDir, 0.24 * S);
  const arrowTailVec = new THREE.Vector3(handR[0], handR[1], handR[2]).addScaledVector(arrowDir, -0.05 * S);
  const arrowTipPos = [arrowTipVec.x, arrowTipVec.y, arrowTipVec.z];
  const arrowTailPos = [arrowTailVec.x, arrowTailVec.y, arrowTailVec.z];

  makeStrutBetween('archer_nocked_arrow_shaft', arrowTailPos, arrowTipPos, 0.012 * S, matBronze, {
    parent: upperBody,
    embed: 0.008 * S,
    radialSeg: 8
  });

  const arrowHeadGroup = makeGroup('archer_arrowhead_group');
  arrowHeadGroup.position.set(arrowTipPos[0], arrowTipPos[1], arrowTipPos[2]);
  const qArrow = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), arrowDir);
  arrowHeadGroup.quaternion.copy(qArrow);
  upperBody.add(arrowHeadGroup);

  const broadheadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.13 * S, 0.022 * S, 0.056 * S, 0.020 * S, 0.28));
  const broadheadMesh = markNamedPart(makeMesh('archer_arrow_broadhead', broadheadGeo, matGlow, false));
  arrowHeadGroup.add(broadheadMesh);
  broadheadGeo.dispose();

  const fletchGroup = makeGroup('archer_arrow_fletching');
  fletchGroup.position.set(arrowTailPos[0], arrowTailPos[1], arrowTailPos[2]);
  fletchGroup.quaternion.copy(qArrow);
  upperBody.add(fletchGroup);

  const vaneGeo = makeBeveledExtrude([[0, 0], [0.036 * S, 0.02 * S], [0.032 * S, 0.11 * S], [0, 0.13 * S]], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  for (let vi = 0; vi < 3; vi++) {
    const vane = makeMesh(`arrow_fletch_${vi + 1}`, vaneGeo, matStoneDark);
    vane.rotation.y = (vi * Math.PI * 2) / 3;
    fletchGroup.add(vane);
  }
  vaneGeo.dispose();

  // ---- 4. Optional Structure: Flowing Stone Cloak & Back Quiver ----
  if (hasQuiverAndCloak) {
    const cloakGeo = makeSubdividedSheet(0.42 * S, 0.96 * S, 0.032 * S, {
      segX: 10,
      segY: 12,
      topWidthRatio: 0.72,
      bottomWidthRatio: 1.38,
      curveZ: -0.22 * S,
      slopeZ: -0.14 * S,
      wrapCurvX: 1.25,
      pleatAmp: 0.022 * S,
      pleatCount: 3,
      centered: false
    });
    const cloakMesh = markNamedPart(makeMesh('archer_stone_cloak', cloakGeo, matStoneDark));
    cloakMesh.position.set(0, L.torsoH * 0.90, -0.165 * S);
    upperBody.add(cloakMesh);
    cloakGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`cloak_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBronze);
      clasp.position.set(sx * 0.14 * S, L.torsoH * 0.88, 0.115 * S);
      upperBody.add(clasp);
    }
    claspGeo.dispose();

    const quiverGroup = markNamedPart(makeGroup('archer_back_quiver'));
    quiverGroup.position.set(-0.08 * S, L.torsoH * 0.56, -0.23 * S);
    quiverGroup.rotation.set(0.14, 0, 0.42);
    upperBody.add(quiverGroup);

    const quiverGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.22 * S],
      [L.rQuiver * 0.72, -0.22 * S],
      [L.rQuiver * 0.86, 0.02 * S],
      [L.rQuiver * 1.06, 0.22 * S],
      [L.rQuiver * 0.92, 0.24 * S],
      [0, 0.20 * S]
    ], 14));
    quiverGroup.add(makeMesh('quiver_body', quiverGeo, matStone));
    quiverGeo.dispose();

    const qBandGeo = makeLatheProfile([
      [0, -0.024 * S],
      [L.rQuiver * 1.08, -0.024 * S],
      [L.rQuiver * 1.08, 0.024 * S],
      [0, 0.024 * S]
    ], 14);
    const qBand = makeMesh('quiver_bronze_rim', qBandGeo, matBronze);
    qBand.position.set(0, 0.18 * S, 0);
    quiverGroup.add(qBand);
    qBandGeo.dispose();

    const qShaftGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.18 * S, 6);
    for (const [qi, qx, qz, tilt] of [[1, -0.024, 0.015, 0.08], [2, 0.024, -0.012, -0.07], [3, 0.0, 0.026, 0.04]]) {
      const qs = makeMesh(`quiver_arrow_${qi}`, qShaftGeo, matBronze);
      qs.position.set(qx * S, 0.27 * S, qz * S);
      qs.rotation.z = tilt;
      quiverGroup.add(qs);
    }
    qShaftGeo.dispose();
  }

  // ---- 5. Optional Structure: Twin Clamped Plinth Braziers & Diorama Moss ----
  if (hasBraziersAndMoss) {
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.56, 0],
      [L.rBrazier * 0.36, 0.09 * S],
      [L.rBrazier * 1.05, 0.18 * S],
      [L.rBrazier * 0.92, 0.21 * S],
      [0, 0.16 * S]
    ], 14));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBrazier * 0.54, 0)));
    const brazierOffset = L.plinthW * 0.5 - L.rBrazier - 0.055 * S;

    for (const sx of [-1, 1]) {
      const bTag = sx > 0 ? 'l' : 'r';
      const bG = makeGroup(`plinth_brazier_${bTag}`);
      bG.position.set(sx * brazierOffset, L.plinthFootH - 0.01 * S, brazierOffset);
      const bowl = markNamedPart(makeMesh(`brazier_bowl_${bTag}`, brazierBowlGeo, matIron));
      const ember = makeMesh(`brazier_flame_${bTag}`, emberGeo, matGlow, false);
      ember.position.set(0, 0.22 * S, 0);
      ember.scale.set(0.85, 1.35, 0.85);
      ember.rotation.y = sx * 0.45;
      bG.add(bowl, ember);
      plinthGroup.add(bG);
    }
    brazierBowlGeo.dispose();
    emberGeo.dispose();

    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.12, seed: 11 });
    for (const [mi, mx, my, mz, ms] of [
      [1, -0.46, L.plinthFootH + 0.01, -0.52, 1.15],
      [2, 0.54, L.plinthFootH + 0.01, -0.44, 0.92],
      [3, -0.34, L.plinthFootH + L.plinthStepH + 0.01, 0.42, 0.82],
      [4, 0.42, L.plinthTopY + 0.01, -0.36, 0.72],
      [5, -0.48, L.plinthFootH + 0.01, 0.18, 0.78]
    ]) {
      const m = makeMesh(`plinth_moss_${mi}`, mossGeo, matMoss);
      m.position.set(mx * S, my, mz * S);
      m.scale.setScalar(ms);
      m.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
      plinthGroup.add(m);
    }
    mossGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, L.plinthFootH, L.plinthW * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.statueTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(figureGroup, {
    name: 'col_statue_figure',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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