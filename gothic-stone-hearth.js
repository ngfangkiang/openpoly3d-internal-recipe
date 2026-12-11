// Asset: gothic_stone_hearth | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Pointed gothic stone hearth with recessed firebox, glowing ember bed & logs, hinged wrought-iron fire screen gates, optional tapered chimney hood with heraldic crest, and flanking candelabra & fire-tool stand.
export const meta = {
  id: 'gothic_stone_hearth',
  name: 'Gothic Stone Hearth',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'hearth', 'fireplace', 'stone', 'fire', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed firebox grate for custom flame VFX, cauldron, or relic props',
    top_stack: 'Center of mantelpiece shelf for candelabras, trophies, or framed portraits',
    slot_1: 'Right mantelpiece ledge for potions, scrolls, or small gothic trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_basalt',
      options: ['cathedral_basalt', 'mossy_keep', 'crimson_manor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hearthWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.15,
      step: 0.05
    },
    hasChimneyHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Cathedral Basalt Hearth',
      values: {
        colorway: 'cathedral_basalt',
        accentColor: '',
        hearthWidth: 1.65,
        hasChimneyHood: true,
        openAmount: 0.25,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Keep Fireplace',
      values: {
        colorway: 'mossy_keep',
        accentColor: '',
        hearthWidth: 1.25,
        hasChimneyHood: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Great-Hall Hearth',
      values: {
        colorway: 'crimson_manor',
        accentColor: '',
        hearthWidth: 2.15,
        hasChimneyHood: true,
        openAmount: 0.55,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Arcane Soulfire Hearth',
      values: {
        colorway: 'cathedral_basalt',
        accentColor: '#00E5FF',
        hearthWidth: 1.75,
        hasChimneyHood: true,
        openAmount: 0.65,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low Open Manor Hearth',
      values: {
        colorway: 'crimson_manor',
        accentColor: '#FF3B6B',
        hearthWidth: 1.90,
        hasChimneyHood: false,
        openAmount: 0.80,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'oak_firewood_rack',
    'gothic_wall_sconce',
    'velvet_wingback_armchair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_basalt', 'mossy_keep', 'crimson_manor'], 'cathedral_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hearthWidth = clamp(options.hearthWidth, 1.25, 2.15, 1.65);
  const hasChimneyHood = options.hasChimneyHood !== undefined ? Boolean(options.hasChimneyHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    hearthWidth,
    hasChimneyHood,
    openAmount,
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
    cathedral_basalt: {
      stone: '#6B727E',
      trim: '#525864',
      firebrick: '#3B3D44',
      iron: '#2F343D',
      brass: '#C99B49',
      wood: '#5C3A22',
      wax: '#F2E8D5',
      ember: '#FF8A24',
      crestBg: '#343A46'
    },
    mossy_keep: {
      stone: '#737B72',
      trim: '#565F55',
      firebrick: '#42423D',
      iron: '#363C3B',
      brass: '#B8944C',
      wood: '#69462B',
      wax: '#EDE4CC',
      ember: '#FF9E2C',
      crestBg: '#39443A'
    },
    crimson_manor: {
      stone: '#7B6F74',
      trim: '#5C4F56',
      firebrick: '#3D3136',
      iron: '#2C2A32',
      brass: '#D8A64C',
      wood: '#5E3624',
      wax: '#F8EFE0',
      ember: '#FF6B2B',
      crestBg: '#5C2632'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_basalt;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const bodyW = hearthWidth * S;
  const bodyD = 0.64 * S;
  const plinthW = bodyW + 0.26 * S;
  const plinthD = bodyD + 0.28 * S;
  const plinthH1 = 0.085 * S;
  const plinthH2 = 0.055 * S;
  const plinthTopY = plinthH1 + plinthH2;

  const pierW = Math.max(0.24 * S, bodyW * 0.19);
  const openW = bodyW - pierW * 2;
  const openHalfW = openW * 0.5;
  const backThick = 0.14 * S;
  const pierD = bodyD - backThick;
  const pierH = 0.78 * S;
  const archRise = Math.min(0.28 * S, openHalfW * 0.62);
  const lintelH = archRise + 0.16 * S;
  const mantelBotY = plinthTopY + pierH + lintelH;
  const mantelH = 0.125 * S;
  const mantelTopY = mantelBotY + mantelH;
  const mantelW = bodyW + 0.22 * S;
  const mantelD = bodyD + 0.14 * S;

  const backCenterZ = -bodyD * 0.5 + backThick * 0.5;
  const pierCenterZ = backCenterZ + backThick * 0.5 + pierD * 0.5;
  const frontFaceZ = bodyD * 0.5;
  const apronCenterZ = frontFaceZ - plinthD * 0.5 + 0.22 * S;

  const hoodH = 0.88 * S;
  const hoodW = bodyW * 0.82;
  const hoodD = bodyD * 0.86;
  const capH = 0.09 * S;

  const gateH = pierH * 0.84;
  const gatePanelW = openHalfW - 0.012 * S;
  const gateHingeX = openHalfW - 0.008 * S;
  const gateHingeY = plinthTopY + gateH * 0.5 + 0.015 * S;
  const gateHingeZ = frontFaceZ + 0.016 * S;

  const L = strictLayout({
    S,
    smooth,
    bodyW,
    bodyD,
    plinthW,
    plinthD,
    plinthH1,
    plinthH2,
    plinthTopY,
    pierW,
    openW,
    openHalfW,
    backThick,
    pierD,
    pierH,
    archRise,
    lintelH,
    mantelBotY,
    mantelH,
    mantelTopY,
    mantelW,
    mantelD,
    backCenterZ,
    pierCenterZ,
    frontFaceZ,
    apronCenterZ,
    hoodH,
    hoodW,
    hoodD,
    capH,
    gateH,
    gatePanelW,
    gateHingeX,
    gateHingeY,
    gateHingeZ,
    hasChimneyHood
  });

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hearth_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matFirebrick = makeMat('mat_hearth_firebrick', 'stone_mineral', {
    color: pal.firebrick,
    roughness: 0.91,
    metalness: 0.02
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hearth_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matWax = makeMat('mat_hearth_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_basalt;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_trim) matByName.mat_hearth_trim.color.set(p.trim);
    if (matByName.mat_hearth_firebrick) matByName.mat_hearth_firebrick.color.set(p.firebrick);
    if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
    if (matByName.mat_hearth_brass) matByName.mat_hearth_brass.color.set(p.brass);
    if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
    if (matByName.mat_hearth_wax) matByName.mat_hearth_wax.color.set(p.wax);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.55);
    }
  });

  // 1. Stepped Stone Plinth & Hearth Apron
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.016 * S, 2, L.smooth));
  const plinthBase = markNamedPart(makeMesh('hearth_plinth_base', plinthBaseGeo, matTrim));
  plinthBase.position.set(0, L.plinthH1 * 0.5, L.apronCenterZ);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.07 * S, L.plinthH2, L.plinthD - 0.06 * S, 0.014 * S, 2, L.smooth));
  const plinthStep = markNamedPart(makeMesh('hearth_plinth_step', plinthStepGeo, matStone));
  plinthStep.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, L.apronCenterZ - 0.01 * S);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  // 2. Back Firebox Wall & Ashlar Rear Buttresses (4-view back_34 polish)
  const backWallH = L.pierH + L.lintelH;
  const backWallGeo = makeRoundedBox(L.bodyW - 0.02 * S, backWallH, L.backThick, 0.016 * S, 2, L.smooth);
  const backWall = markNamedPart(makeMesh('hearth_back_wall', backWallGeo, matFirebrick));
  backWall.position.set(0, L.plinthTopY + backWallH * 0.5, L.backCenterZ);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, backWallH - 0.06 * S, 0.075 * S, 0.014 * S, 2, L.smooth, 0.78));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`hearth_back_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matTrim);
    buttress.position.set(sx * (L.bodyW * 0.34), L.plinthTopY + (backWallH - 0.06 * S) * 0.5, -L.bodyD * 0.5 - 0.028 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Cast-iron Fireback Plate inside firebox
  const firebackW = Math.min(L.openW * 0.76, 0.72 * S);
  const firebackH = L.pierH * 0.82;
  const firebackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-firebackW * 0.5, 0],
      [firebackW * 0.5, 0],
      [firebackW * 0.5, firebackH * 0.72],
      [firebackW * 0.28, firebackH * 0.92],
      [0, firebackH],
      [-firebackW * 0.28, firebackH * 0.92],
      [-firebackW * 0.5, firebackH * 0.72]
    ],
    0.026 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const fireback = markNamedPart(makeMesh('hearth_fireback_plate', firebackGeo, matIron));
  fireback.position.set(0, L.plinthTopY + 0.01 * S, L.backCenterZ + L.backThick * 0.5 + 0.018 * S);
  animGroup.add(fireback);
  firebackGeo.dispose();

  // 3. Left & Right Gothic Stone Piers with Quoins & Pilasters
  const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.018 * S, 2, L.smooth));
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW * 0.44, L.pierH - 0.08 * S, 0.052 * S, 0.012 * S, 2, L.smooth));
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.14 * S, L.pierD * 0.52, 0.010 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pierX = sx * (L.openHalfW + L.pierW * 0.5);
    const pier = markNamedPart(makeMesh(`hearth_pier_${tag}`, pierGeo, matStone));
    pier.position.set(pierX, L.plinthTopY + L.pierH * 0.5, L.pierCenterZ);
    animGroup.add(pier);

    const pilaster = makeMesh(`hearth_pilaster_${tag}`, pilasterGeo, matTrim);
    pilaster.position.set(pierX, L.plinthTopY + L.pierH * 0.5, L.frontFaceZ + 0.02 * S);
    animGroup.add(pilaster);

    for (let qi = 0; qi < 3; qi++) {
      const qy = L.plinthTopY + 0.14 * S + qi * 0.24 * S;
      const quoin = makeMesh(`hearth_quoin_${tag}_${qi + 1}`, quoinGeo, matTrim);
      quoin.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), qy, L.pierCenterZ + (qi % 2 === 0 ? 0.03 * S : -0.04 * S));
      animGroup.add(quoin);
    }
  }
  pierGeo.dispose();
  pilasterGeo.dispose();
  quoinGeo.dispose();

  // 4. Pointed Gothic Arch Lintel + Keystone + Corbels
  const archPts = [
    [-L.bodyW * 0.5, L.lintelH],
    [-L.bodyW * 0.5, 0],
    [-L.openHalfW, 0]
  ];
  const arcSteps = 5;
  for (let i = 1; i <= arcSteps; i++) {
    const u = i / arcSteps;
    archPts.push([
      -L.openHalfW * (1 - u),
      L.archRise * Math.pow(Math.sin(u * Math.PI * 0.5), 0.72)
    ]);
  }
  for (let i = arcSteps - 1; i >= 0; i--) {
    const u = i / arcSteps;
    archPts.push([
      L.openHalfW * (1 - u),
      L.archRise * Math.pow(Math.sin(u * Math.PI * 0.5), 0.72)
    ]);
  }
  archPts.push([L.bodyW * 0.5, 0], [L.bodyW * 0.5, L.lintelH]);

  const archDepth = L.pierD + 0.024 * S;
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, archDepth, 0.016 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const archMesh = markNamedPart(makeMesh('hearth_gothic_arch', archGeo, matStone));
  archMesh.position.set(0, L.plinthTopY + L.pierH, L.pierCenterZ + 0.008 * S);
  animGroup.add(archMesh);
  archGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.095 * S], [0.075 * S, 0.095 * S], [0.048 * S, -0.095 * S], [0, -0.125 * S], [-0.048 * S, -0.095 * S]],
    0.065 * S,
    0.010 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const keystone = markNamedPart(makeMesh('hearth_keystone', keystoneGeo, matTrim));
  keystone.position.set(0, L.plinthTopY + L.pierH + L.archRise + 0.045 * S, L.frontFaceZ + 0.024 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0.11 * S, 0.14 * S], [0.04 * S, 0.14 * S], [0, 0.05 * S]],
    0.09 * S,
    0.009 * S,
    { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`hearth_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matTrim);
    corbel.position.set(sx * (L.bodyW * 0.5 - L.pierW * 0.5), L.mantelBotY - 0.14 * S, L.frontFaceZ - 0.01 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // 5. Stepped Gothic Mantelpiece Shelf
  const mantelUnderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW - 0.08 * S, L.mantelH * 0.42, L.mantelD - 0.06 * S, 0.012 * S, 2, L.smooth));
  const mantelUnder = makeMesh('hearth_mantel_molding', mantelUnderGeo, matTrim);
  mantelUnder.position.set(0, L.mantelBotY + L.mantelH * 0.21, 0.015 * S);
  animGroup.add(mantelUnder);
  mantelUnderGeo.dispose();

  const mantelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW, L.mantelH * 0.58, L.mantelD, 0.018 * S, 2, L.smooth));
  const mantelMesh = markNamedPart(makeMesh('hearth_mantel_shelf', mantelGeo, matStone));
  mantelMesh.position.set(0, L.mantelBotY + L.mantelH * 0.71, 0.02 * S);
  animGroup.add(mantelMesh);
  mantelGeo.dispose();

  // 6. Optional Tapered Gothic Chimney Hood + Heraldic Crest Decal (Structure Knob)
  let hoodMesh = null;
  if (L.hasChimneyHood) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.024 * S, 2, L.smooth, 0.64));
    hoodMesh = markNamedPart(makeMesh('hearth_chimney_hood', hoodGeo, matStone));
    hoodMesh.position.set(0, L.mantelTopY + L.hoodH * 0.5, -0.02 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const capW = L.hoodW * 0.64 + 0.12 * S;
    const capD = L.hoodD * 0.64 + 0.10 * S;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, L.capH, capD, 0.016 * S, 2, L.smooth));
    const capMesh = markNamedPart(makeMesh('hearth_chimney_cornice', capGeo, matTrim));
    capMesh.position.set(0, L.mantelTopY + L.hoodH + L.capH * 0.5, -0.02 * S);
    animGroup.add(capMesh);
    capGeo.dispose();

    const flueGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW * 0.66, 0.10 * S, capD * 0.66, 0.014 * S, 2, L.smooth));
    const flueMesh = makeMesh('hearth_flue_collar', flueGeo, matFirebrick);
    flueMesh.position.set(0, L.mantelTopY + L.hoodH + L.capH + 0.045 * S, -0.02 * S);
    animGroup.add(flueMesh);
    flueGeo.dispose();

    const shieldW = Math.min(0.32 * S, L.hoodW * 0.34);
    const shieldH = 0.36 * S;
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-shieldW * 0.5, shieldH * 0.5],
        [shieldW * 0.5, shieldH * 0.5],
        [shieldW * 0.44, -shieldH * 0.12],
        [0, -shieldH * 0.5],
        [-shieldW * 0.44, -shieldH * 0.12]
      ],
      0.036 * S,
      0.008 * S,
      { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const shieldMesh = markNamedPart(makeMesh('hearth_heraldic_shield', shieldGeo, matIron));
    const shieldY = L.mantelTopY + L.hoodH * 0.46;
    const hoodFrontAtShield = -0.02 * S + L.hoodD * 0.5 * (1 - 0.36 * 0.46);
    shieldMesh.position.set(0, shieldY, hoodFrontAtShield + 0.014 * S);
    shieldMesh.rotation.x = -0.16;
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_hearth_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.crestBg,
        primaryColor: pal.brass,
        accentColor: pal.wax,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.32 });

    mountSurfaceDecal('hearth_heraldic_crest_decal', shieldMesh, matCrestDecal, [shieldW * 0.72, shieldH * 0.66], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      offsetUV: [0, 0.02 * S],
      parent: animGroup
    });
  }

  // 7. Interior Firebox Grate, Andirons, Firewood Logs & Glowing Ember Flame Core
  const grateW = L.openW * 0.68;
  const grateD = L.pierD * 0.58;
  const grateY = L.plinthTopY + 0.075 * S;
  const grateZ = L.pierCenterZ - 0.02 * S;

  const grateRailGeo = makeRoundedBox(grateW, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`hearth_grate_rail_${sz > 0 ? 'f' : 'b'}`, grateRailGeo, matIron);
    rail.position.set(0, grateY, grateZ + sz * (grateD * 0.42));
    animGroup.add(rail);
  }
  grateRailGeo.dispose();

  const grateBarCount = 5;
  const grateBarGeo = makeRoundedBox(0.018 * S, 0.016 * S, grateD, 0.004 * S, 1, 2.4);
  for (let i = 0; i < grateBarCount; i++) {
    const bx = -grateW * 0.42 + (i / (grateBarCount - 1)) * (grateW * 0.84);
    const bar = makeMesh(`hearth_grate_bar_${i + 1}`, grateBarGeo, matIron);
    bar.position.set(bx, grateY + 0.014 * S, grateZ);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const rFinial = 0.032 * S;
  const andironPostGeo = makeLatheProfile(
    [[0, 0], [0.028 * S, 0], [0.022 * S, 0.04 * S], [0.014 * S, 0.14 * S], [0.024 * S, 0.17 * S], [rFinial, 0.21 * S], [0.016 * S, 0.245 * S], [0, 0.265 * S]],
    12
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ax = sx * (grateW * 0.5 + 0.035 * S);
    const andiron = markNamedPart(makeMesh(`hearth_andiron_${tag}`, andironPostGeo, matIron));
    andiron.position.set(ax, L.plinthTopY, grateZ + grateD * 0.44);
    animGroup.add(andiron);

    makeStrutBetween(`hearth_andiron_bar_${tag}`, [ax, grateY, grateZ + grateD * 0.42], [ax, grateY, grateZ - grateD * 0.42], 0.013 * S, matIron, {
      embed: 0.01 * S,
      parent: animGroup
    });
  }
  andironPostGeo.dispose();

  // Charred Firewood Logs (analytical stacking on grate)
  const rLog = 0.044 * S;
  const logLen = grateW * 0.78;
  const logY0 = grateY + 0.022 * S + rLog;
  const logConfigs = [
    { name: 'hearth_log_1', pos: [-0.04 * S, logY0, grateZ + 0.035 * S], rot: [0.04, 0.22 + (rand() - 0.5) * 0.08, Math.PI * 0.5] },
    { name: 'hearth_log_2', pos: [0.05 * S, logY0, grateZ - 0.045 * S], rot: [-0.05, -0.28 + (rand() - 0.5) * 0.08, Math.PI * 0.5] },
    { name: 'hearth_log_3', pos: [0.0, logY0 + rLog * 1.45, grateZ - 0.005 * S], rot: [0.12, 0.52, Math.PI * 0.5 - 0.18] }
  ];
  const logGeo = makeTaperedTube([[0, -logLen * 0.5, 0], [0, 0, 0], [0, logLen * 0.5, 0]], [rLog * 0.92, rLog, rLog * 0.86], 8, 9);
  for (const cfg of logConfigs) {
    const logMesh = makeMesh(cfg.name, logGeo, matWood);
    logMesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    logMesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
    animGroup.add(logMesh);
  }
  logGeo.dispose();

  // Glowing Ember Bed & Sculpted Stylized Flame Core
  const emberGeo = makeSmoothBlob(grateW * 0.26, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.82, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
  emberBed.position.set(0, grateY + 0.032 * S, grateZ);
  animGroup.add(emberBed);
  emberGeo.dispose();

  const flameGeo = makeLatheProfile(
    [[0, 0], [0.085 * S, 0.02 * S], [0.115 * S, 0.08 * S], [0.075 * S, 0.19 * S], [0.028 * S, 0.29 * S], [0, 0.35 * S]],
    10
  );
  const flameMain = markNamedPart(makeMesh('hearth_flame_core', flameGeo, matEmber, false));
  flameMain.position.set(0, logY0 + 0.02 * S, grateZ);
  animGroup.add(flameMain);

  for (const [fi, fx, fz, fs, rz] of [[1, -0.095, 0.02, 0.68, 0.18], [2, 0.085, -0.02, 0.62, -0.16]]) {
    const tongue = makeMesh(`hearth_flame_tongue_${fi}`, flameGeo, matEmber, false);
    tongue.position.set(fx * S, logY0 + 0.01 * S, grateZ + fz * S);
    tongue.scale.set(fs, fs * 1.12, fs);
    tongue.rotation.z = rz;
    animGroup.add(tongue);
  }
  flameGeo.dispose();

  // 8. Hinged Wrought-Iron Gothic Fire Screen Double Doors (door_l_pivot, door_r_pivot)
  const railH = 0.028 * S;
  const railD = 0.022 * S;
  const picketD = 0.014 * S;
  const rRing = 0.032 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.008 * S, 8, 14);
  const spearGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.015 * S, 0.052 * S, 4)));

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const dir = -sx; // panel extends from hinge toward center x = 0
    const pivot = markNamedPart(mountPivotAtLocal(
      `door_${tag}_pivot`,
      animGroup,
      [sx * L.gateHingeX, L.gateHingeY, L.gateHingeZ],
      {
        role: 'fire_screen_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sx > 0 ? { y: [0, 115] } : { y: [-115, 0] },
        defaultOpenRatio: openAmount
      }
    ));

    // Mechanical bridge knuckles into stone pier
    for (const sy of [-0.36, 0.36]) {
      makeStrutBetween(
        `hearth_hinge_knuckle_${tag}_${sy > 0 ? 'top' : 'bot'}`,
        [sx * L.gateHingeX, L.gateHingeY + sy * L.gateH, L.gateHingeZ],
        [sx * (L.openHalfW + 0.035 * S), L.gateHingeY + sy * L.gateH, L.frontFaceZ - 0.015 * S],
        0.014 * S,
        matIron,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    const offset = makeOffsetGroup(pivot, `door_${tag}_open_offset`, {
      rot: [0, sx * openAmount * 1.48, 0]
    });

    const hRailGeo = makeRoundedBox(L.gatePanelW, railH, railD, 0.005 * S, 1, 2.4);
    for (const [ryName, ryPos] of [['top', L.gateH * 0.5 - railH * 0.5], ['mid', 0], ['bot', -L.gateH * 0.5 + railH * 0.5]]) {
      const hRail = makeMesh(`door_${tag}_rail_${ryName}`, hRailGeo, matIron);
      hRail.position.set(dir * L.gatePanelW * 0.5, ryPos, 0);
      offset.add(hRail);
    }
    hRailGeo.dispose();

    const stileGeo = makeRoundedBox(railH, L.gateH - railH * 2, railD - 0.006 * S, 0.004 * S, 1, 2.4);
    for (const [stName, stX] of [['outer', dir * railH * 0.5], ['inner', dir * (L.gatePanelW - railH * 0.5)]]) {
      const stile = makeMesh(`door_${tag}_stile_${stName}`, stileGeo, matIron);
      stile.position.set(stX, 0, 0);
      offset.add(stile);
    }
    stileGeo.dispose();

    const picketCount = 4;
    const picketGeo = makeRoundedBox(0.014 * S, L.gateH - railH * 1.8, picketD, 0.003 * S, 1, 2.4);
    for (let pi = 0; pi < picketCount; pi++) {
      const frac = (pi + 1) / (picketCount + 1);
      const px = dir * (L.gatePanelW * frac);
      const picket = makeMesh(`door_${tag}_picket_${pi + 1}`, picketGeo, matIron);
      picket.position.set(px, 0, 0);
      offset.add(picket);

      const spear = makeMesh(`door_${tag}_spear_${pi + 1}`, spearGeo, matBrass);
      spear.position.set(px, L.gateH * 0.5 + 0.02 * S, 0);
      offset.add(spear);
    }
    picketGeo.dispose();

    const handle = makeMesh(`door_${tag}_handle`, ringGeo, matBrass);
    handle.position.set(dir * (L.gatePanelW - 0.055 * S), 0.02 * S, railD * 0.5 + 0.012 * S);
    offset.add(handle);
  }
  ringGeo.dispose();
  spearGeo.dispose();

  // 9. Asymmetric Hero Accents: Mantelpiece Candelabra (Left) + Iron Fire-Tool Stand (Right)
  const candelabraX = L.mantelW * 0.34;
  const candelabraZ = 0.02 * S;
  const candBaseGeo = makeLatheProfile(
    [[0, 0], [0.068 * S, 0], [0.055 * S, 0.022 * S], [0.022 * S, 0.045 * S], [0.018 * S, 0.13 * S], [0.046 * S, 0.145 * S], [0, 0.15 * S]],
    12
  );
  const candBase = markNamedPart(makeMesh('mantel_candelabra_base', candBaseGeo, matBrass));
  candBase.position.set(candelabraX, L.mantelTopY - 0.006 * S, candelabraZ);
  animGroup.add(candBase);
  candBaseGeo.dispose();

  const rCandle = 0.021 * S;
  const candleH1 = 0.13 * S;
  const candleH2 = 0.095 * S;
  const candleGeo1 = makeLatheProfile([[0, 0], [rCandle, 0], [rCandle * 0.96, candleH1], [0, candleH1]], 10);
  const candleGeo2 = makeLatheProfile([[0, 0], [rCandle * 0.9, 0], [rCandle * 0.86, candleH2], [0, candleH2]], 10);
  const wickGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));

  const candle1 = makeMesh('mantel_candle_main', candleGeo1, matWax);
  candle1.position.set(candelabraX, L.mantelTopY + 0.142 * S, candelabraZ);
  animGroup.add(candle1);
  const wick1 = makeMesh('mantel_candle_flame_1', wickGeo, matEmber, false);
  wick1.position.set(candelabraX, L.mantelTopY + 0.142 * S + candleH1 + 0.016 * S, candelabraZ);
  wick1.scale.set(0.8, 1.45, 0.8);
  animGroup.add(wick1);

  const candle2 = makeMesh('mantel_candle_side', candleGeo2, matWax);
  candle2.position.set(candelabraX - 0.095 * S, L.mantelTopY - 0.006 * S, candelabraZ + 0.045 * S);
  animGroup.add(candle2);
  const wick2 = makeMesh('mantel_candle_flame_2', wickGeo, matEmber, false);
  wick2.position.set(candelabraX - 0.095 * S, L.mantelTopY - 0.006 * S + candleH2 + 0.015 * S, candelabraZ + 0.045 * S);
  wick2.scale.set(0.75, 1.35, 0.75);
  animGroup.add(wick2);
  candleGeo1.dispose();
  candleGeo2.dispose();
  wickGeo.dispose();

  // Iron Fire-Tool Stand on right side of plinth (clear of gate swing)
  const standX = -(L.openHalfW + L.pierW * 0.56);
  const standZ = L.frontFaceZ + 0.11 * S;
  const standBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.062 * S, 0.025 * S], [0.022 * S, 0.055 * S], [0, 0.06 * S]], 12);
  const standBase = markNamedPart(makeMesh('hearth_tool_stand_base', standBaseGeo, matIron));
  standBase.position.set(standX, L.plinthTopY - 0.006 * S, standZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const standH = 0.54 * S;
  makeStrutBetween('hearth_tool_stand_pole', [standX, L.plinthTopY + 0.03 * S, standZ], [standX, L.plinthTopY + standH, standZ], 0.012 * S, matIron, {
    embed: 0.01 * S,
    parent: animGroup
  });
  makeStrutBetween('hearth_tool_stand_crossbar', [standX - 0.06 * S, L.plinthTopY + standH - 0.03 * S, standZ], [standX + 0.06 * S, L.plinthTopY + standH - 0.03 * S, standZ], 0.009 * S, matBrass, {
    embed: 0.008 * S,
    parent: animGroup
  });
  makeStrutBetween('hearth_fire_poker', [standX - 0.038 * S, L.plinthTopY + 0.04 * S, standZ + 0.012 * S], [standX - 0.038 * S, L.plinthTopY + standH - 0.04 * S, standZ + 0.012 * S], 0.008 * S, matIron, {
    embed: 0.008 * S,
    parent: animGroup
  });
  makeStrutBetween('hearth_fire_shovel_shaft', [standX + 0.038 * S, L.plinthTopY + 0.08 * S, standZ + 0.012 * S], [standX + 0.038 * S, L.plinthTopY + standH - 0.04 * S, standZ + 0.012 * S], 0.008 * S, matIron, {
    embed: 0.008 * S,
    parent: animGroup
  });
  const shovelBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.075 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const shovelBlade = makeMesh('hearth_fire_shovel_blade', shovelBladeGeo, matIron);
  shovelBlade.position.set(standX + 0.038 * S, L.plinthTopY + 0.062 * S, standZ + 0.012 * S);
  animGroup.add(shovelBlade);
  shovelBladeGeo.dispose();

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, grateY + 0.05 * S, grateZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.mantelTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.mantelW * 0.30, L.mantelTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBase, backWall, archMesh, mantelMesh], {
    name: 'col_hearth_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hoodMesh) {
    addAutoCollider(hoodMesh, {
      name: 'col_hearth_hood',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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