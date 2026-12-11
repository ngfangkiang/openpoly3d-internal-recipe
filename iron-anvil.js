// Asset: iron_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: static_diorama
// London-pattern blacksmith iron anvil on banded oak stump with forged tools and glowing billet

export const meta = {
  id: 'iron_anvil',
  name: 'Blacksmith Iron Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'blacksmith_forge', 'customizable_colorway'],
  sceneTags: ['crafting', 'blacksmith', 'anvil', 'forge', 'iron', 'medieval', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Working steel face center for weapons, ingots, or smithing props',
    slot_1: 'Square hardy hole on the anvil heel for specialized forging tools',
    slot_2: 'Impact focal point on the anvil face for hammer spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'dwarven_bronze', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.60,
      max: 1.05,
      step: 0.05
    },
    hasWoodStump: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasForgeTools: {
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
      label: 'Classic Forge Anvil',
      values: { colorway: 'forged_iron', accentColor: '', anvilLength: 0.78, hasWoodStump: true, hasForgeTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Anvil',
      values: { colorway: 'forged_iron', accentColor: '', anvilLength: 0.60, hasWoodStump: false, hasForgeTools: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '', anvilLength: 1.05, hasWoodStump: true, hasForgeTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Molten Night Forge',
      values: { colorway: 'arcane_obsidian', accentColor: '#FF7A1A', anvilLength: 0.85, hasWoodStump: true, hasForgeTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor-Mounted Runic Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '#00E5FF', anvilLength: 0.95, hasWoodStump: false, hasForgeTools: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_quench_barrel',
    'forge_bellows_hearth',
    'stone_grindstone_wheel',
    'blacksmith_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'dwarven_bronze', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.60, 1.05, 0.78);
  const hasWoodStump = options.hasWoodStump !== undefined ? Boolean(options.hasWoodStump) : true;
  const hasForgeTools = options.hasForgeTools !== undefined ? Boolean(options.hasForgeTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, hasWoodStump, hasForgeTools, nightMode, scale: scaleVal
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
    forged_iron: {
      iron: '#3A414A',
      steel: '#8C97A6',
      brass: '#C99848',
      bark: '#5E3F27',
      wood: '#8F623B',
      leather: '#5A3620',
      stone: '#5E656F',
      ember: '#FF8A2B'
    },
    dwarven_bronze: {
      iron: '#453B36',
      steel: '#A69D8F',
      brass: '#D9A64C',
      bark: '#4D3322',
      wood: '#7A5132',
      leather: '#6B3424',
      stone: '#6B6660',
      ember: '#FFB02E'
    },
    arcane_obsidian: {
      iron: '#282C36',
      steel: '#768298',
      brass: '#9AA8BF',
      bark: '#3B343E',
      wood: '#5C4D59',
      leather: '#3E2F44',
      stone: '#434854',
      ember: '#FF5E2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const stumpH = 0.42 * S;
  const rStumpBot = 0.30 * S;
  const rStumpTop = 0.27 * S;
  const stonePadH = 0.055 * S;
  const floorPlateH = 0.032 * S;
  const baseTopY = hasWoodStump ? stumpH : (stonePadH + floorPlateH);

  const totalLen = anvilLength * S;
  const bodyLen = totalLen * 0.56;
  const hornLen = totalLen * 0.36;
  const heelLen = totalLen * 0.24;
  const footLen = bodyLen * 0.96;
  const footH = 0.085 * S;
  const waistH = 0.20 * S;
  const faceH = 0.085 * S;
  const faceW = 0.22 * S;
  const waistW = 0.165 * S;
  const footW = 0.26 * S;
  const anvilTopY = baseTopY + footH + waistH + faceH;
  const hornBaseX = bodyLen * 0.46;
  const hornEndX = hornBaseX + hornLen;
  const rHornBase = 0.072 * S;
  const rHornTip = 0.015 * S;

  const L = strictLayout({
    S, smooth, hasWoodStump, hasForgeTools,
    stumpH, rStumpBot, rStumpTop, stonePadH, floorPlateH, baseTopY,
    totalLen, bodyLen, hornLen, heelLen, footLen, footH, waistH, faceH,
    faceW, waistW, footW, anvilTopY, hornBaseX, hornEndX, rHornBase, rHornTip
  });

  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', normalScale: 0.55, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_anvil_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.32
  });
  const matHardware = makeMat('mat_anvil_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkWell = makeMat('mat_anvil_well', 'primary_surface', {
    color: '#1C2026', roughness: 0.72, metalness: 0.20
  });
  const matBark = makeMat('mat_stump_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.75
  });
  const matWood = makeMat('mat_stump_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.5
  });
  const matLeather = makeMat('mat_tool_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.7
  });
  const matEmber = makeMat('mat_hot_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_anvil_hardware) matByName.mat_anvil_hardware.color.set(p.brass);
    if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
    if (matByName.mat_stump_wood) matByName.mat_stump_wood.color.set(p.wood);
    if (matByName.mat_tool_leather) matByName.mat_tool_leather.color.set(p.leather);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hot_ember) {
      matByName.mat_hot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hot_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_hot_ember, eHex, 1.85);
    }
  });

  const baseGroupMeshes = [];

  if (L.hasWoodStump) {
    const stumpProfile = [
      [0, 0],
      [L.rStumpBot * 1.04, 0],
      [L.rStumpBot * 1.05, L.stumpH * 0.08],
      [L.rStumpBot * 0.96, L.stumpH * 0.24],
      [L.rStumpBot * 0.92, L.stumpH * 0.56],
      [L.rStumpTop * 1.01, L.stumpH * 0.88],
      [L.rStumpTop, L.stumpH - 0.008 * S],
      [L.rStumpTop * 0.94, L.stumpH],
      [0, L.stumpH]
    ];
    const stumpGeo = makeLatheProfile(stumpProfile, 18);
    const stumpMesh = markNamedPart(makeMesh('stump_base', stumpGeo, matBark));
    animGroup.add(stumpMesh);
    baseGroupMeshes.push(stumpMesh);
    stumpGeo.dispose();

    const endGrainGeo = makeLatheProfile([
      [0, 0],
      [L.rStumpTop * 0.91, 0],
      [L.rStumpTop * 0.90, 0.010 * S],
      [0, 0.010 * S]
    ], 18);
    const endGrain = makeMesh('stump_end_grain', endGrainGeo, matWood);
    endGrain.position.set(0, L.stumpH - 0.002 * S, 0);
    animGroup.add(endGrain);
    endGrainGeo.dispose();

    const hoopHeights = [L.stumpH * 0.22, L.stumpH * 0.78];
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [hIdx, hy] of hoopHeights.entries()) {
      const rBand = hIdx === 0 ? L.rStumpBot * 0.975 : L.rStumpTop * 1.022;
      const bandH = 0.042 * S;
      const bandT = 0.012 * S;
      const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBand - 0.004 * S, -bandH * 0.5],
        [rBand + bandT, -bandH * 0.44],
        [rBand + bandT, bandH * 0.44],
        [rBand - 0.004 * S, bandH * 0.5],
        [rBand - 0.004 * S, -bandH * 0.5]
      ], 20));
      const band = markNamedPart(makeMesh(`stump_iron_hoop_${hIdx + 1}`, bandGeo, matIron));
      band.position.set(0, hy, 0);
      animGroup.add(band);
      bandGeo.dispose();

      for (let ri = 0; ri < 6; ri++) {
        const ang = (ri / 6) * Math.PI * 2 + 0.35;
        const riv = makeMesh(`stump_hoop_${hIdx + 1}_rivet_${ri + 1}`, rivetGeo, matHardware);
        riv.position.set(Math.cos(ang) * (rBand + bandT + 0.003 * S), hy, Math.sin(ang) * (rBand + bandT + 0.003 * S));
        animGroup.add(riv);
      }
    }
    rivetGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.062 * S, 0.056 * S, 0.008 * S, 2, L.smooth));
    const clampPositions = [
      [-L.footLen * 0.36, L.footW * 0.52],
      [L.footLen * 0.36, L.footW * 0.52],
      [-L.footLen * 0.36, -L.footW * 0.52],
      [L.footLen * 0.36, -L.footW * 0.52]
    ];
    for (const [ci, [cx, cz]] of clampPositions.entries()) {
      const br = makeMesh(`stump_anchor_clamp_${ci + 1}`, clampGeo, matHardware);
      br.position.set(cx, L.baseTopY + 0.012 * S, cz);
      animGroup.add(br);
    }
    clampGeo.dispose();
  } else {
    const stonePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.footLen + 0.14 * S, L.stonePadH, L.footW + 0.14 * S, 0.014 * S, 2, L.smooth, 0.96
    ));
    const stonePad = markNamedPart(makeMesh('anvil_stone_pad', stonePadGeo, matStone));
    stonePad.position.set(0, L.stonePadH * 0.5, 0);
    animGroup.add(stonePad);
    baseGroupMeshes.push(stonePad);
    stonePadGeo.dispose();

    const floorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.footLen + 0.06 * S, L.floorPlateH, L.footW + 0.06 * S, 0.009 * S, 2, L.smooth
    ));
    const floorPlate = markNamedPart(makeMesh('anvil_floor_plate', floorPlateGeo, matIron));
    floorPlate.position.set(0, L.stonePadH + L.floorPlateH * 0.5, 0);
    animGroup.add(floorPlate);
    baseGroupMeshes.push(floorPlate);
    floorPlateGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.022 * S, 6);
    for (const [bi, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
      const bolt = makeMesh(`anvil_anchor_bolt_${bi + 1}`, boltGeo, matHardware);
      bolt.position.set(
        sx * (L.footLen * 0.5 - 0.01 * S),
        L.baseTopY + 0.006 * S,
        sz * (L.footW * 0.5 - 0.01 * S)
      );
      animGroup.add(bolt);
    }
    boltGeo.dispose();
  }

  const anvilGroupMeshes = [];

  const footPts = [
    [-L.footLen * 0.50, 0],
    [-L.footLen * 0.16, 0],
    [-L.footLen * 0.12, L.footH * 0.34],
    [L.footLen * 0.12, L.footH * 0.34],
    [L.footLen * 0.16, 0],
    [L.footLen * 0.50, 0],
    [L.footLen * 0.46, L.footH * 0.62],
    [L.footLen * 0.32, L.footH + 0.012 * S],
    [-L.footLen * 0.32, L.footH + 0.012 * S],
    [-L.footLen * 0.46, L.footH * 0.62]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.footW, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const footMesh = markNamedPart(makeMesh('anvil_foot_base', footGeo, matIron));
  footMesh.position.set(0, L.baseTopY, 0);
  animGroup.add(footMesh);
  anvilGroupMeshes.push(footMesh);
  footGeo.dispose();

  const waistPts = [
    [-L.bodyLen * 0.34, 0],
    [L.bodyLen * 0.34, 0],
    [L.bodyLen * 0.25, L.waistH * 0.46],
    [L.bodyLen * 0.48, L.waistH + 0.016 * S],
    [-L.bodyLen * 0.48, L.waistH + 0.016 * S],
    [-L.bodyLen * 0.25, L.waistH * 0.46]
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(waistPts, L.waistW, 0.014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const waistMesh = markNamedPart(makeMesh('anvil_waist_body', waistGeo, matIron));
  waistMesh.position.set(0, L.baseTopY + L.footH - 0.006 * S, 0);
  animGroup.add(waistMesh);
  anvilGroupMeshes.push(waistMesh);
  waistGeo.dispose();

  const waistRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyLen * 0.38, 0.026 * S, 0.018 * S, 0.006 * S, 2, L.smooth));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const rib = makeMesh(`anvil_waist_rib_${sideTag}`, waistRibGeo, matHardware);
    rib.position.set(0, L.baseTopY + L.footH + L.waistH * 0.86, sz * (L.waistW * 0.5 + 0.008 * S));
    animGroup.add(rib);
  }
  waistRibGeo.dispose();

  const faceTotalLen = L.bodyLen + L.heelLen * 0.72;
  const faceCenterX = -L.heelLen * 0.26;
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceTotalLen, L.faceH, L.faceW, 0.012 * S, 2, L.smooth));
  const faceMesh = markNamedPart(makeMesh('anvil_steel_face', faceGeo, matSteel));
  faceMesh.position.set(faceCenterX, L.anvilTopY - L.faceH * 0.5, 0);
  animGroup.add(faceMesh);
  anvilGroupMeshes.push(faceMesh);
  faceGeo.dispose();

  const heelUnderPts = [
    [-L.heelLen * 0.82, L.faceH * 0.16],
    [0.03 * S, L.faceH * 0.16],
    [0.03 * S, -L.waistH * 0.36],
    [-L.heelLen * 0.68, -L.waistH * 0.08]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelUnderPts, L.faceW * 0.84, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_heel', heelGeo, matIron));
  heelMesh.position.set(-L.bodyLen * 0.42, L.anvilTopY - L.faceH, 0);
  animGroup.add(heelMesh);
  anvilGroupMeshes.push(heelMesh);
  heelGeo.dispose();

  const cutTableW = L.faceW * 0.82;
  const cutTableLen = 0.095 * S;
  const cutTableH = L.faceH * 0.78;
  const cutTableGeo = bakeConvexEdgeHighlight(makeRoundedBox(cutTableLen, cutTableH, cutTableW, 0.010 * S, 2, L.smooth));
  const cutTableMesh = markNamedPart(makeMesh('anvil_cutting_table', cutTableGeo, matIron));
  cutTableMesh.position.set(L.hornBaseX + cutTableLen * 0.28, L.anvilTopY - L.faceH * 0.64, 0);
  animGroup.add(cutTableMesh);
  anvilGroupMeshes.push(cutTableMesh);
  cutTableGeo.dispose();

  const hornY = L.anvilTopY - L.faceH * 0.72;
  const hornPoints = [
    [L.hornBaseX - 0.03 * S, hornY - 0.008 * S, 0],
    [L.hornBaseX + L.hornLen * 0.30, hornY + 0.006 * S, 0],
    [L.hornBaseX + L.hornLen * 0.68, hornY + 0.016 * S, 0],
    [L.hornEndX, hornY + 0.012 * S, 0]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    hornPoints,
    [L.rHornBase, L.rHornBase * 0.74, L.rHornBase * 0.42, L.rHornTip],
    14,
    14,
    { profile: 'round', capEnds: true, normalHint: [0, 1, 0] }
  ));
  const hornMesh = markNamedPart(makeMesh('anvil_horn', hornGeo, matSteel));
  animGroup.add(hornMesh);
  anvilGroupMeshes.push(hornMesh);
  hornGeo.dispose();

  const hardyX = faceCenterX - faceTotalLen * 0.34;
  const hardyCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.056 * S, 0.004 * S, 1, 2.5));
  const hardyCollar = makeMesh('anvil_hardy_collar', hardyCollarGeo, matIron);
  hardyCollar.position.set(hardyX, L.anvilTopY + 0.003 * S, 0);
  animGroup.add(hardyCollar);
  hardyCollarGeo.dispose();

  const hardyWellGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.036 * S, 0.002 * S, 1, 2.5);
  const hardyWell = makeMesh('anvil_hardy_well', hardyWellGeo, matDarkWell);
  hardyWell.position.set(hardyX, L.anvilTopY + 0.005 * S, 0);
  animGroup.add(hardyWell);
  hardyWellGeo.dispose();

  const pritchelX = hardyX + 0.068 * S;
  const pritchelCollarGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.008 * S, 12);
  const pritchelCollar = makeMesh('anvil_pritchel_collar', pritchelCollarGeo, matIron);
  pritchelCollar.position.set(pritchelX, L.anvilTopY + 0.003 * S, 0.032 * S);
  animGroup.add(pritchelCollar);
  pritchelCollarGeo.dispose();

  const pritchelWellGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 10);
  const pritchelWell = makeMesh('anvil_pritchel_well', pritchelWellGeo, matDarkWell);
  pritchelWell.position.set(pritchelX, L.anvilTopY + 0.005 * S, 0.032 * S);
  animGroup.add(pritchelWell);
  pritchelWellGeo.dispose();

  const ingotW = 0.14 * S;
  const ingotH = 0.028 * S;
  const ingotD = 0.052 * S;
  const ingotX = faceCenterX + faceTotalLen * 0.22;
  const ingotZ = 0.024 * S;
  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(ingotW, ingotH, ingotD, 0.007 * S, 2, L.smooth, 0.88));
  const ingotMesh = markNamedPart(makeMesh('anvil_hot_ingot', ingotGeo, matEmber, false));
  ingotMesh.position.set(ingotX, L.anvilTopY + ingotH * 0.5 - 0.002 * S, ingotZ);
  ingotMesh.rotation.y = 0.24;
  animGroup.add(ingotMesh);
  ingotGeo.dispose();

  const ingotCrustGeo = bakeConvexEdgeHighlight(makeRoundedBox(ingotW * 0.56, ingotH + 0.006 * S, ingotD + 0.006 * S, 0.005 * S, 1, 2.5));
  const ingotCrust = makeMesh('anvil_ingot_crust', ingotCrustGeo, matIron);
  ingotCrust.position.set(ingotX - 0.026 * S, L.anvilTopY + ingotH * 0.5 - 0.002 * S, ingotZ + 0.006 * S);
  ingotCrust.rotation.y = 0.24;
  animGroup.add(ingotCrust);
  ingotCrustGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_anvil_maker_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = emberHex;
    ctx2d.fillText('NO. 108', w * 0.5, h * 0.74, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.34, metalness: 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.08,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.55
  });

  mountSurfaceDecal('anvil_front_crest', waistMesh, matMakerDecal, [L.bodyLen * 0.42, L.waistH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('anvil_back_plate', waistMesh, matMakerDecal, [L.bodyLen * 0.38, L.waistH * 0.40], {
    face: '-z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasForgeTools) {
    const hammerGroup = new THREE.Group();
    hammerGroup.name = 'blacksmith_hammer_group';
    const hammerHeadW = 0.056 * S;
    const hammerHeadH = 0.058 * S;
    const hammerHeadL = 0.135 * S;
    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(hammerHeadL, hammerHeadH, hammerHeadW, 0.009 * S, 2, L.smooth));
    const hammerHead = markNamedPart(makeMesh('hammer_head', hammerHeadGeo, matIron));
    hammerHead.position.set(0, hammerHeadH * 0.5, 0);
    hammerGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    const peenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, hammerHeadH * 0.72, hammerHeadW * 0.88, 0.006 * S, 2, L.smooth, 0.58));
    const peen = makeMesh('hammer_peen', peenGeo, matSteel);
    peen.position.set(-hammerHeadL * 0.5 - 0.012 * S, hammerHeadH * 0.5, 0);
    peen.rotation.z = Math.PI * 0.5;
    hammerGroup.add(peen);
    peenGeo.dispose();

    const strikeFaceGeo = new THREE.CylinderGeometry(hammerHeadW * 0.44, hammerHeadW * 0.46, 0.016 * S, 10);
    const strikeFace = makeMesh('hammer_strike_face', strikeFaceGeo, matSteel);
    strikeFace.rotation.z = Math.PI * 0.5;
    strikeFace.position.set(hammerHeadL * 0.5 + 0.005 * S, hammerHeadH * 0.5, 0);
    hammerGroup.add(strikeFace);
    strikeFaceGeo.dispose();

    const handleLen = 0.30 * S;
    const handlePts = [
      [0, hammerHeadH * 0.5, -0.02 * S],
      [0, hammerHeadH * 0.46, -handleLen * 0.52],
      [0, hammerHeadH * 0.42, -handleLen]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.014 * S, 0.012 * S, 0.016 * S], 10, 10, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('hammer_handle', handleGeo, matWood));
    hammerGroup.add(handleMesh);
    handleGeo.dispose();

    const gripPts = [
      [0, hammerHeadH * 0.45, -handleLen * 0.56],
      [0, hammerHeadH * 0.43, -handleLen * 0.90]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.0155 * S, 0.0175 * S], 8, 10, { capEnds: true });
    const gripMesh = makeMesh('hammer_leather_grip', gripGeo, matLeather);
    hammerGroup.add(gripMesh);
    gripGeo.dispose();

    hammerGroup.position.set(faceCenterX - 0.02 * S, L.anvilTopY - 0.002 * S, -0.025 * S);
    hammerGroup.rotation.y = -0.62 + (rand() - 0.5) * 0.06;
    animGroup.add(hammerGroup);

    if (L.hasWoodStump) {
      const rackX = -(L.rStumpTop + 0.022 * S);
      const rackY = L.stumpH * 0.78;
      const loopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.14 * S, 0.006 * S, 1, L.smooth));
      const loopBar = makeMesh('stump_tool_rack', loopGeo, matIron);
      loopBar.position.set(rackX, rackY, 0);
      animGroup.add(loopBar);
      loopGeo.dispose();

      const tongsGroup = new THREE.Group();
      tongsGroup.name = 'blacksmith_tongs_group';
      for (const [ti, sz] of [[-1, -1], [1, 1]].entries()) {
        const rein = makeStrutBetween(
          `tongs_rein_${ti + 1}`,
          [0, 0.04 * S, sz * 0.012 * S],
          [0, -0.22 * S, sz * 0.028 * S],
          [0.008 * S, 0.007 * S],
          matIron,
          { embed: 0.006 * S, parent: tongsGroup }
        );
        rein.castShadow = true;
        const jaw = makeStrutBetween(
          `tongs_jaw_${ti + 1}`,
          [0, 0.04 * S, sz * 0.012 * S],
          [0, 0.105 * S, sz * 0.008 * S],
          [0.009 * S, 0.006 * S],
          matSteel,
          { embed: 0.006 * S, parent: tongsGroup }
        );
        jaw.castShadow = true;
      }
      const pivotPinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.028 * S, 8);
      const pivotPin = makeMesh('tongs_pivot_pin', pivotPinGeo, matHardware);
      pivotPin.rotation.z = Math.PI * 0.5;
      pivotPin.position.set(0, 0.042 * S, 0);
      tongsGroup.add(pivotPin);
      pivotPinGeo.dispose();

      tongsGroup.position.set(rackX - 0.010 * S, rackY - 0.02 * S, 0);
      tongsGroup.rotation.z = -0.06;
      animGroup.add(tongsGroup);

      const peg = makeStrutBetween(
        'stump_back_peg',
        [L.rStumpTop * 0.72, L.stumpH * 0.72, -L.rStumpTop * 0.52],
        [L.rStumpTop * 0.88, L.stumpH * 0.74, -L.rStumpTop * 0.68],
        [0.010 * S, 0.008 * S],
        matHardware,
        { embed: 0.012 * S, parent: animGroup }
      );
      peg.castShadow = true;

      const shoeGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 14, Math.PI * 1.45);
      const shoeMesh = markNamedPart(makeMesh('hanging_horseshoe', shoeGeo, matSteel));
      shoeMesh.position.set(L.rStumpTop * 0.85, L.stumpH * 0.68, -L.rStumpTop * 0.66);
      shoeMesh.rotation.set(0.08, Math.PI * 0.75, Math.PI * 0.78);
      animGroup.add(shoeMesh);
      shoeGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [faceCenterX, L.anvilTopY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [hardyX, L.anvilTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [ingotX, L.anvilTopY + 0.03 * S, ingotZ], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(baseGroupMeshes, {
    name: 'col_anvil_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(anvilGroupMeshes, {
    name: 'col_anvil_body',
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