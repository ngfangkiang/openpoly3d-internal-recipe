// Asset: potter_kick_wheel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional foot-powered ceramic throwing kick wheel with spinning flywheel/wheelhead rotor,
// hinged wooden friction brake lever, integrated potter bench, wet clay vessel, and studio lamp.

export const meta = {
  id: 'potter_kick_wheel',
  name: 'Potter Kick Wheel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'rotary_flywheel', 'seatable_bench', 'customizable_colorway'],
  sceneTags: ['pottery', 'craft', 'workshop', 'ceramic', 'wheel', 'artisan', 'wood', 'clay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the spinning wheelhead for clay bats, vessels, or pottery blanks',
    seat_point: 'Integrated angled potter bench seat facing forward toward the wheelhead',
    slot_1: 'Left front work-shelf bay for water bowls, slip jars, or sponges',
    slot_2: 'Right front work-shelf bay for trimming ribs, wire cutters, or carving tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'kiln_walnut', 'studio_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.04,
      step: 0.04
    },
    clayVesselStyle: {
      type: 'select',
      group: 'structure',
      default: 'amphora',
      options: ['amphora', 'tea_bowl', 'none']
    },
    hasStudioLantern: {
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
      label: 'Artisan Oak Amphora Wheel',
      values: {
        colorway: 'artisan_oak',
        accentColor: '',
        wheelWidth: 0.86,
        clayVesselStyle: 'amphora',
        hasStudioLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pine Studio Wheel',
      values: {
        colorway: 'studio_pine',
        accentColor: '',
        wheelWidth: 0.72,
        clayVesselStyle: 'none',
        hasStudioLantern: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Master Walnut Workshop Wheel',
      values: {
        colorway: 'kiln_walnut',
        accentColor: '',
        wheelWidth: 1.04,
        clayVesselStyle: 'amphora',
        hasStudioLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Late-Night Kiln Studio',
      values: {
        colorway: 'kiln_walnut',
        accentColor: '#FF9E2C',
        wheelWidth: 0.90,
        clayVesselStyle: 'tea_bowl',
        hasStudioLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Pine Tea-Bowl Station',
      values: {
        colorway: 'studio_pine',
        accentColor: '#3B8C5A',
        wheelWidth: 0.96,
        clayVesselStyle: 'tea_bowl',
        hasStudioLantern: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brick_pottery_kiln',
    'wooden_clay_drying_rack',
    'glazed_amphora_cluster',
    'ceramic_glaze_bucket_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'kiln_walnut', 'studio_pine'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelWidth = clamp(options.wheelWidth, 0.72, 1.04, 0.86);
  const clayVesselStyle = pick(options.clayVesselStyle, ['amphora', 'tea_bowl', 'none'], 'amphora');
  const hasStudioLantern = options.hasStudioLantern !== undefined ? Boolean(options.hasStudioLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelWidth, clayVesselStyle, hasStudioLantern, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#8B9098',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      pan: '#E6DEC8',
      clay: '#C8724B',
      leather: '#6B4226',
      cloth: '#D9CDB8',
      bowl: '#3B6E8C',
      glow: '#FF9E2C'
    },
    kiln_walnut: {
      wood: '#6E472B',
      woodDark: '#492D1B',
      stone: '#737982',
      iron: '#2F353E',
      brass: '#DFAA4E',
      steel: '#ACB7C4',
      pan: '#D4C8B4',
      clay: '#B85D3B',
      leather: '#52301C',
      cloth: '#C4B39A',
      bowl: '#3B8C5A',
      glow: '#FF9E2C'
    },
    studio_pine: {
      wood: '#C2935B',
      woodDark: '#8E6235',
      stone: '#989FA8',
      iron: '#444C56',
      brass: '#CCA04A',
      steel: '#C4CFD9',
      pan: '#EFE8D8',
      clay: '#D18058',
      leather: '#7A4E2D',
      cloth: '#E5DCC8',
      bowl: '#2F6FD6',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const bowlHex = resolveHex(accentColor, pal.bowl);

  const S = scaleVal;
  const frameW = wheelWidth * S;
  const frameD = 1.06 * S;
  const legW = 0.066 * S;
  const footPadH = 0.024 * S;
  const frontLegX = frameW * 0.44;
  const frontLegZ = frameD * 0.42;
  const rearLegX = frameW * 0.35;
  const rearLegZ = -frameD * 0.44;
  const lowerRailY = 0.14 * S;
  const tableH = 0.72 * S;
  const seatH = 0.56 * S;
  const wheelZ = 0.14 * S;
  const seatZ = -0.36 * S;
  const seatW = rearLegX * 2.0 + 0.06 * S;
  const seatD = 0.27 * S;
  const rFlywheel = Math.min(frameW * 0.33, 0.29 * S);
  const flywheelY = 0.26 * S;
  const flywheelThick = 0.084 * S;
  const rSpindle = 0.019 * S;
  const rotorY = lowerRailY + 0.036 * S;
  const rWheelhead = 0.162 * S;
  const wheelheadThick = 0.026 * S;
  const wheelheadY = tableH + 0.048 * S;
  const rPanOuter = rWheelhead + 0.056 * S;
  const panH = 0.088 * S;
  const deckW = frameW * 0.98;
  const deckD = 0.58 * S;
  const deckThick = 0.034 * S;
  const deckZ = wheelZ + 0.05 * S;
  const rBowl = 0.064 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, frameW, frameD, legW, footPadH, frontLegX, frontLegZ, rearLegX, rearLegZ,
    lowerRailY, tableH, seatH, wheelZ, seatZ, seatW, seatD,
    rFlywheel, flywheelY, flywheelThick, rSpindle, rotorY,
    rWheelhead, wheelheadThick, wheelheadY, rPanOuter, panH,
    deckW, deckD, deckThick, deckZ, rBowl, smooth
  });

  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_wheel_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_flywheel_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_wheelhead_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matPan = makeMat('mat_splash_pan', 'primary_surface', {
    color: pal.pan, roughness: 0.44, metalness: 0.06
  });
  const matClay = makeMat('mat_wet_clay', 'organic_skin', {
    color: pal.clay, roughness: 0.38, metalness: 0.04
  });
  const matLeather = makeMat('mat_seat_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_apron_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBowl = makeMat('mat_water_bowl', 'primary_surface', {
    color: bowlHex, roughness: 0.34, metalness: 0.08
  });
  const matWater = makeMat('mat_slip_water', 'glass_clear', {
    color: '#A7C6D4', roughness: 0.10, metalness: 0.12
  });
  const matSponge = makeMat('mat_sea_sponge', 'cloth_accent', {
    color: '#E6B85C', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matBulb = makeMat('mat_lantern_bulb', 'emissive_core', {
    color: '#FFF4D6', roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.bowl);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_wood_dark) matByName.mat_wheel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_flywheel_stone) matByName.mat_flywheel_stone.color.set(p.stone);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheelhead_steel) matByName.mat_wheelhead_steel.color.set(p.steel);
    if (matByName.mat_splash_pan) matByName.mat_splash_pan.color.set(p.pan);
    if (matByName.mat_wet_clay) matByName.mat_wet_clay.color.set(p.clay);
    if (matByName.mat_seat_leather) matByName.mat_seat_leather.color.set(p.leather);
    if (matByName.mat_apron_cloth) matByName.mat_apron_cloth.color.set(p.cloth);
    if (matByName.mat_water_bowl) matByName.mat_water_bowl.color.set(bHex);
    if (matByName.mat_lantern_bulb) {
      setDayEmissive(matByName.mat_lantern_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_bulb, gHex, 1.65);
    }
  });

  const frameGroup = animGroup;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.24, L.footPadH, L.legW * 1.24, 0.008 * S, 2, L.smooth));
  const frontLegGeo = makeRoundedBox(L.legW, L.tableH - L.footPadH, L.legW, 0.011 * S, 2, L.smooth);
  const rearLegGeo = makeRoundedBox(L.legW, L.seatH - L.footPadH, L.legW, 0.011 * S, 2, L.smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.28, 0.044 * S, L.legW * 1.28, 0.007 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const fFoot = makeMesh(`wheel_foot_front_${tag}`, footGeo, matIron);
    fFoot.position.set(sx * L.frontLegX, L.footPadH * 0.5, L.frontLegZ);
    frameGroup.add(fFoot);

    const fLeg = markNamedPart(makeMesh(`wheel_leg_front_${tag}`, frontLegGeo, matWood));
    fLeg.position.set(sx * L.frontLegX, L.footPadH + (L.tableH - L.footPadH) * 0.5, L.frontLegZ);
    frameGroup.add(fLeg);

    const rFoot = makeMesh(`wheel_foot_rear_${tag}`, footGeo, matIron);
    rFoot.position.set(sx * L.rearLegX, L.footPadH * 0.5, L.rearLegZ);
    frameGroup.add(rFoot);

    const rLeg = makeMesh(`wheel_leg_rear_${tag}`, rearLegGeo, matWood);
    rLeg.position.set(sx * L.rearLegX, L.footPadH + (L.seatH - L.footPadH) * 0.5, L.rearLegZ);
    frameGroup.add(rLeg);

    const fCollar = makeMesh(`wheel_collar_front_${tag}`, bracketGeo, matIron);
    fCollar.position.set(sx * L.frontLegX, L.lowerRailY, L.frontLegZ);
    frameGroup.add(fCollar);

    const rCollar = makeMesh(`wheel_collar_rear_${tag}`, bracketGeo, matIron);
    rCollar.position.set(sx * L.rearLegX, L.lowerRailY, L.rearLegZ);
    frameGroup.add(rCollar);

    const rivetF = makeMesh(`wheel_rivet_front_${tag}`, rivetGeo, matBrass);
    rivetF.position.set(sx * L.frontLegX, L.lowerRailY, L.frontLegZ + L.legW * 0.66);
    frameGroup.add(rivetF);

    makeStrutBetween(
      `wheel_lower_stretcher_${tag}`,
      [sx * L.rearLegX, L.lowerRailY, L.rearLegZ],
      [sx * L.frontLegX, L.lowerRailY, L.frontLegZ],
      0.026 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: frameGroup }
    );

    makeStrutBetween(
      `wheel_upper_side_rail_${tag}`,
      [sx * L.rearLegX, L.seatH - 0.05 * S, L.rearLegZ],
      [sx * L.frontLegX, L.tableH - 0.07 * S, L.frontLegZ],
      0.025 * S, matWood, { embed: 0.02 * S, radialSeg: 8, parent: frameGroup }
    );

    makeStrutBetween(
      `wheel_diag_brace_${tag}`,
      [sx * L.rearLegX, L.lowerRailY + 0.02 * S, L.rearLegZ + 0.02 * S],
      [sx * (L.frontLegX * 0.92), L.tableH - 0.11 * S, L.wheelZ],
      0.020 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: frameGroup }
    );
  }
  footGeo.dispose(); frontLegGeo.dispose(); rearLegGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const frontApronGeo = makeRoundedBox(L.frontLegX * 2.0 - L.legW * 0.6, 0.11 * S, 0.044 * S, 0.008 * S, 2, L.smooth);
  const frontApron = markNamedPart(makeMesh('wheel_front_apron', frontApronGeo, matWoodDark));
  frontApron.position.set(0, L.tableH - 0.08 * S, L.frontLegZ);
  frameGroup.add(frontApron);
  frontApronGeo.dispose();

  const rearCrossGeo = makeRoundedBox(L.rearLegX * 2.0 - L.legW * 0.6, 0.078 * S, 0.042 * S, 0.008 * S, 2, L.smooth);
  const rearCross = makeMesh('wheel_rear_crossbar', rearCrossGeo, matWoodDark);
  rearCross.position.set(0, L.lowerRailY + 0.03 * S, L.rearLegZ);
  frameGroup.add(rearCross);
  rearCrossGeo.dispose();

  makeStrutBetween(
    'wheel_footrest_bar',
    [-L.frontLegX, L.lowerRailY + 0.09 * S, L.frontLegZ],
    [L.frontLegX, L.lowerRailY + 0.09 * S, L.frontLegZ],
    0.022 * S, matWood, { embed: 0.02 * S, radialSeg: 10, parent: frameGroup }
  );

  const lowerSpanX = L.rearLegX + (L.frontLegX - L.rearLegX) * ((L.wheelZ - L.rearLegZ) / (L.frontLegZ - L.rearLegZ));
  const thrustBeamGeo = makeRoundedBox(lowerSpanX * 2.02, 0.054 * S, 0.092 * S, 0.009 * S, 2, L.smooth);
  const thrustBeam = markNamedPart(makeMesh('wheel_thrust_beam', thrustBeamGeo, matWoodDark));
  thrustBeam.position.set(0, L.lowerRailY, L.wheelZ);
  frameGroup.add(thrustBeam);
  thrustBeamGeo.dispose();

  const upperBeamGeo = makeRoundedBox(lowerSpanX * 2.04, 0.056 * S, 0.086 * S, 0.009 * S, 2, L.smooth);
  const upperBeam = makeMesh('wheel_upper_bearing_beam', upperBeamGeo, matWoodDark);
  upperBeam.position.set(0, L.tableH - 0.12 * S, L.wheelZ);
  frameGroup.add(upperBeam);
  upperBeamGeo.dispose();

  const bearingBaseGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.056 * S, 0.016 * S],
    [0.038 * S, 0.022 * S], [0.036 * S, 0.044 * S], [0, 0.044 * S]
  ], 16);
  const thrustBearing = makeMesh('wheel_thrust_bearing', bearingBaseGeo, matIron);
  thrustBearing.position.set(0, L.lowerRailY + 0.018 * S, L.wheelZ);
  frameGroup.add(thrustBearing);

  const upperBushing = makeMesh('wheel_upper_bushing', bearingBaseGeo, matBrass);
  upperBushing.position.set(0, L.tableH - 0.105 * S, L.wheelZ);
  frameGroup.add(upperBushing);
  bearingBaseGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.012 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('wheel_work_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.tableH - L.deckThick * 0.5, L.deckZ);
  frameGroup.add(deckMesh);
  deckGeo.dispose();

  const frontLipGeo = makeRoundedBox(L.deckW - 0.016 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  const frontLip = makeMesh('wheel_deck_lip_front', frontLipGeo, matWoodDark);
  frontLip.position.set(0, L.tableH + 0.009 * S, L.deckZ + L.deckD * 0.5 - 0.016 * S);
  frameGroup.add(frontLip);
  frontLipGeo.dispose();

  const sideLipGeo = makeRoundedBox(0.024 * S, 0.028 * S, L.deckD - 0.044 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const lip = makeMesh(`wheel_deck_lip_${sx > 0 ? 'l' : 'r'}`, sideLipGeo, matWoodDark);
    lip.position.set(sx * (L.deckW * 0.5 - 0.016 * S), L.tableH + 0.009 * S, L.deckZ - 0.006 * S);
    frameGroup.add(lip);
  }
  sideLipGeo.dispose();

  const panGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rPanOuter * 0.86, -0.008 * S],
    [L.rPanOuter, L.panH * 0.42],
    [L.rPanOuter * 1.03, L.panH * 0.88],
    [L.rPanOuter * 1.01, L.panH],
    [L.rPanOuter * 0.94, L.panH],
    [L.rPanOuter * 0.91, L.panH * 0.84],
    [L.rPanOuter * 0.80, 0.014 * S],
    [0.044 * S, 0.014 * S],
    [0.036 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 28);
  const splashPan = markNamedPart(makeMesh('wheel_splash_pan', panGeo, matPan));
  splashPan.position.set(0, L.tableH, L.wheelZ);
  frameGroup.add(splashPan);
  panGeo.dispose();

  const seatGeo = makeRoundedBox(L.seatW, 0.044 * S, L.seatD, 0.014 * S, 2, L.smooth);
  const seatMesh = markNamedPart(makeMesh('potter_bench_seat', seatGeo, matWood));
  seatMesh.position.set(0, L.seatH, L.seatZ);
  seatMesh.rotation.x = 0.09;
  frameGroup.add(seatMesh);
  seatGeo.dispose();

  const cushionGeo = makeRoundedBox(L.seatW * 0.84, 0.028 * S, L.seatD * 0.78, 0.012 * S, 2, 2.2);
  const cushionMesh = makeMesh('potter_seat_cushion', cushionGeo, matLeather);
  cushionMesh.position.set(0, L.seatH + 0.028 * S, L.seatZ + 0.004 * S);
  cushionMesh.rotation.x = 0.09;
  frameGroup.add(cushionMesh);
  cushionGeo.dispose();

  const tackGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tack = makeMesh(`seat_tack_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tackGeo, matBrass);
      tack.position.set(sx * L.seatW * 0.36, L.seatH + 0.036 * S, L.seatZ + sz * L.seatD * 0.32);
      frameGroup.add(tack);
    }
  }
  tackGeo.dispose();

  const towelPegGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.036 * S], [0.016 * S, 0.044 * S], [0, 0.048 * S]
  ], 10);
  const towelPeg = makeMesh('potter_towel_peg', towelPegGeo, matBrass);
  towelPeg.rotation.x = -Math.PI * 0.5;
  towelPeg.position.set(-L.rearLegX * 0.55, L.seatH - 0.04 * S, L.rearLegZ - 0.02 * S);
  frameGroup.add(towelPeg);
  towelPegGeo.dispose();

  const towelGeo = makeSubdividedSheet(0.16 * S, 0.24 * S, 0.012 * S, {
    segX: 6, segY: 6, topWidthRatio: 0.72, bottomWidthRatio: 1.05, curveZ: -0.024 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
  });
  const towelMesh = makeMesh('potter_studio_towel', towelGeo, matCloth);
  towelMesh.position.set(-L.rearLegX * 0.55, L.seatH - 0.044 * S, L.rearLegZ - 0.044 * S);
  frameGroup.add(towelMesh);
  towelGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', frameGroup, [0, L.rotorY, L.wheelZ], {
    role: 'flywheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 38, spinAxis: 'y' }
  }));

  const spindleTopLocalY = L.wheelheadY - L.rotorY;
  const spindleGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rSpindle * 1.45, -0.012 * S],
    [L.rSpindle * 1.45, 0.028 * S],
    [L.rSpindle, 0.036 * S],
    [L.rSpindle, spindleTopLocalY - 0.02 * S],
    [L.rSpindle * 2.1, spindleTopLocalY - 0.018 * S],
    [L.rSpindle * 2.1, spindleTopLocalY],
    [0, spindleTopLocalY]
  ], 16);
  const spindleMesh = markNamedPart(makeMesh('wheel_drive_spindle', spindleGeo, matIron));
  rotorPivot.add(spindleMesh);
  spindleGeo.dispose();

  const flyLocalY = L.flywheelY - L.rotorY;
  const flywheelGeo = makeLatheProfile([
    [0, -L.flywheelThick * 0.5],
    [L.rFlywheel * 0.94, -L.flywheelThick * 0.5],
    [L.rFlywheel, -L.flywheelThick * 0.34],
    [L.rFlywheel, L.flywheelThick * 0.34],
    [L.rFlywheel * 0.94, L.flywheelThick * 0.5],
    [L.rFlywheel * 0.62, L.flywheelThick * 0.5],
    [L.rFlywheel * 0.56, L.flywheelThick * 0.38],
    [0.068 * S, L.flywheelThick * 0.38],
    [0.056 * S, L.flywheelThick * 0.58],
    [0, L.flywheelThick * 0.58]
  ], 32);
  const flywheelMesh = markNamedPart(makeMesh('wheel_kick_flywheel', flywheelGeo, matStone));
  flywheelMesh.position.set(0, flyLocalY, 0);
  rotorPivot.add(flywheelMesh);
  flywheelGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rFlywheel + 0.004 * S, 0.014 * S, 8, 32);
  const rimBand = makeMesh('flywheel_iron_rim', rimBandGeo, matIron);
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, flyLocalY, 0);
  rotorPivot.add(rimBand);
  rimBandGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.017 * S], [0, 0.017 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`flywheel_balance_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(
      Math.cos(ang) * L.rFlywheel * 0.78,
      flyLocalY + L.flywheelThick * 0.48,
      Math.sin(ang) * L.rFlywheel * 0.78
    );
    rotorPivot.add(bolt);
  }
  boltGeo.dispose();

  const wheelheadGeo = makeLatheProfile([
    [0, -L.wheelheadThick * 0.4],
    [L.rWheelhead * 0.92, -L.wheelheadThick * 0.4],
    [L.rWheelhead, -L.wheelheadThick * 0.1],
    [L.rWheelhead, L.wheelheadThick * 0.55],
    [L.rWheelhead * 0.94, L.wheelheadThick * 0.65],
    [0, L.wheelheadThick * 0.65]
  ], 28);
  const wheelheadMesh = markNamedPart(makeMesh('wheel_throwing_head', wheelheadGeo, matSteel));
  wheelheadMesh.position.set(0, spindleTopLocalY, 0);
  rotorPivot.add(wheelheadMesh);
  wheelheadGeo.dispose();

  const batY = spindleTopLocalY + L.wheelheadThick * 0.60;
  const batGeo = makeLatheProfile([
    [0, 0], [L.rWheelhead * 0.84, 0], [L.rWheelhead * 0.86, 0.012 * S], [L.rWheelhead * 0.82, 0.016 * S], [0, 0.016 * S]
  ], 24);
  const batMesh = makeMesh('wheel_wooden_bat', batGeo, matWoodDark);
  batMesh.position.set(0, batY, 0);
  rotorPivot.add(batMesh);
  batGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.018 * S, 8);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`wheelhead_bat_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    pin.position.set(sx * L.rWheelhead * 0.70, batY + 0.012 * S, 0);
    rotorPivot.add(pin);
  }
  pinGeo.dispose();

  const vesselBaseY = batY + 0.012 * S;
  if (clayVesselStyle === 'amphora') {
    const amphoraGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.062 * S, 0.022 * S],
      [0.102 * S, 0.088 * S],
      [0.106 * S, 0.135 * S],
      [0.078 * S, 0.190 * S],
      [0.052 * S, 0.228 * S],
      [0.066 * S, 0.258 * S],
      [0.068 * S, 0.270 * S],
      [0.054 * S, 0.272 * S],
      [0.042 * S, 0.232 * S],
      [0.082 * S, 0.125 * S],
      [0.048 * S, 0.024 * S],
      [0, 0.022 * S]
    ], 24);
    const amphoraMesh = markNamedPart(makeMesh('clay_thrown_amphora', amphoraGeo, matClay));
    amphoraMesh.position.set(0, vesselBaseY, 0);
    rotorPivot.add(amphoraMesh);
    amphoraGeo.dispose();
  } else if (clayVesselStyle === 'tea_bowl') {
    const teaBowlGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.052 * S, 0.018 * S],
      [0.094 * S, 0.055 * S],
      [0.108 * S, 0.105 * S],
      [0.104 * S, 0.126 * S],
      [0.090 * S, 0.126 * S],
      [0.084 * S, 0.065 * S],
      [0.044 * S, 0.022 * S],
      [0, 0.020 * S]
    ], 24);
    const teaBowlMesh = markNamedPart(makeMesh('clay_thrown_tea_bowl', teaBowlGeo, matClay));
    teaBowlMesh.position.set(0, vesselBaseY, 0);
    rotorPivot.add(teaBowlMesh);
    teaBowlGeo.dispose();
  }

  const leverPivotX = -lowerSpanX - 0.022 * S;
  const leverPivotY = L.flywheelY + 0.09 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', frameGroup, [leverPivotX, leverPivotY, L.wheelZ], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 22] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'brake_lever_offset', { rot: [0, 0, -0.06] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5));
  const leverHub = makeMesh('brake_lever_hub', leverHubGeo, matIron);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeRoundedBox(0.024 * S, 0.34 * S, 0.028 * S, 0.006 * S, 2, 2.3);
  const leverArm = makeMesh('brake_lever_arm', leverArmGeo, matWoodDark);
  leverArm.position.set(0, 0.10 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.021 * S, 0.045 * S], [0.019 * S, 0.105 * S], [0.013 * S, 0.118 * S], [0, 0.122 * S]
  ], 12);
  const leverGrip = makeMesh('brake_lever_grip', gripGeo, matLeather);
  leverGrip.position.set(0, 0.25 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const brakePadGeo = makeRoundedBox(0.028 * S, 0.068 * S, 0.088 * S, 0.007 * S, 1, 2.4);
  const brakePad = makeMesh('brake_friction_pad', brakePadGeo, matLeather);
  brakePad.position.set(0.022 * S, -0.086 * S, 0);
  leverOffset.add(brakePad);
  brakePadGeo.dispose();

  const shelfFrontZ = L.deckZ + L.deckD * 0.5 - 0.11 * S;
  const leftShelfX = L.deckW * 0.5 - 0.12 * S;
  const rightShelfX = -L.deckW * 0.5 + 0.12 * S;

  const waterBowlGeo = makeLatheProfile([
    [0, 0], [L.rBowl * 0.72, 0], [L.rBowl, 0.042 * S], [L.rBowl * 0.96, 0.072 * S],
    [L.rBowl * 0.84, 0.072 * S], [L.rBowl * 0.80, 0.040 * S], [L.rBowl * 0.56, 0.014 * S], [0, 0.014 * S]
  ], 20);
  const waterBowl = markNamedPart(makeMesh('potter_water_bowl', waterBowlGeo, matBowl));
  waterBowl.position.set(leftShelfX, L.tableH - 0.004 * S, shelfFrontZ);
  frameGroup.add(waterBowl);
  waterBowlGeo.dispose();

  const waterSurfaceGeo = new THREE.CylinderGeometry(L.rBowl * 0.84, L.rBowl * 0.84, 0.008 * S, 18);
  const waterSurface = makeMesh('potter_slip_water', waterSurfaceGeo, matWater, false);
  waterSurface.position.set(leftShelfX, L.tableH + 0.046 * S, shelfFrontZ);
  frameGroup.add(waterSurface);
  waterSurfaceGeo.dispose();

  const spongeGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 19
  });
  const spongeMesh = makeMesh('potter_sea_sponge', spongeGeo, matSponge);
  spongeMesh.position.set(leftShelfX + 0.022 * S, L.tableH + 0.068 * S, shelfFrontZ - 0.028 * S);
  frameGroup.add(spongeMesh);
  spongeGeo.dispose();

  const ribGeo = makeBeveledExtrude(
    [[-0.045 * S, -0.020 * S], [0.036 * S, -0.024 * S], [0.048 * S, 0.006 * S], [0.012 * S, 0.026 * S], [-0.038 * S, 0.018 * S]],
    0.009 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  const ribMesh = makeMesh('potter_shaping_rib', ribGeo, matWoodDark);
  ribMesh.position.set(rightShelfX, L.tableH + 0.002 * S, shelfFrontZ + 0.012 * S);
  ribMesh.rotation.y = 0.35;
  frameGroup.add(ribMesh);
  ribGeo.dispose();

  const toggleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.066 * S, 8);
  const toggleA = makeMesh('wire_cutter_handle_a', toggleGeo, matWood);
  toggleA.rotation.z = Math.PI * 0.5;
  toggleA.rotation.y = 0.25;
  toggleA.position.set(rightShelfX - 0.038 * S, L.tableH + 0.008 * S, shelfFrontZ - 0.056 * S);
  frameGroup.add(toggleA);

  const toggleB = makeMesh('wire_cutter_handle_b', toggleGeo, matWood);
  toggleB.rotation.z = Math.PI * 0.5;
  toggleB.rotation.y = -0.32;
  toggleB.position.set(rightShelfX + 0.046 * S, L.tableH + 0.008 * S, shelfFrontZ - 0.042 * S);
  frameGroup.add(toggleB);
  toggleGeo.dispose();

  makeStrutBetween(
    'wire_cutter_strand',
    [rightShelfX - 0.036 * S, L.tableH + 0.009 * S, shelfFrontZ - 0.056 * S],
    [rightShelfX + 0.044 * S, L.tableH + 0.009 * S, shelfFrontZ - 0.042 * S],
    0.0025 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: frameGroup }
  );

  if (hasStudioLantern) {
    const clampX = L.deckW * 0.5 - 0.032 * S;
    const clampZ = L.wheelZ - 0.14 * S;

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.054 * S, 0.008 * S, 1, 2.5));
    const clampMesh = makeMesh('studio_lamp_clamp', clampGeo, matIron);
    clampMesh.position.set(clampX, L.tableH - 0.008 * S, clampZ);
    frameGroup.add(clampMesh);
    clampGeo.dispose();

    const neckPts = [
      [clampX, L.tableH + 0.016 * S, clampZ],
      [clampX + 0.025 * S, L.tableH + 0.24 * S, clampZ - 0.01 * S],
      [clampX - 0.04 * S, L.tableH + 0.42 * S, L.wheelZ - 0.06 * S],
      [L.rWheelhead * 0.88, L.tableH + 0.41 * S, L.wheelZ - 0.02 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.009 * S], 18, 10, { capEnds: true });
    const neckMesh = markNamedPart(makeMesh('studio_lamp_arm', neckGeo, matBrass));
    frameGroup.add(neckMesh);
    neckGeo.dispose();

    const shadePos = [L.rWheelhead * 0.84, L.tableH + 0.395 * S, L.wheelZ - 0.015 * S];
    const shadeGeo = makeLatheProfile([
      [0, 0.058 * S],
      [0.022 * S, 0.058 * S],
      [0.036 * S, 0.038 * S],
      [0.072 * S, -0.018 * S],
      [0.078 * S, -0.032 * S],
      [0.068 * S, -0.034 * S],
      [0.030 * S, 0.028 * S],
      [0, 0.032 * S]
    ], 20);
    const shadeMesh = markNamedPart(makeMesh('studio_lamp_shade', shadeGeo, matBrass));
    shadeMesh.position.set(shadePos[0], shadePos[1], shadePos[2]);
    shadeMesh.rotation.z = 0.38;
    frameGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
    const bulbMesh = makeMesh('studio_lamp_bulb', bulbGeo, matBulb, false);
    bulbMesh.position.set(shadePos[0] - 0.008 * S, shadePos[1] - 0.014 * S, shadePos[2]);
    frameGroup.add(bulbMesh);
    bulbGeo.dispose();
  }

  const matMakerPlaque = makeCanvasDecal('mat_potter_maker_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5CE';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLAY & KILN', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('KICK WHEEL NO. 04', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('wheel_maker_plaque', frontApron, matMakerPlaque, [0.22 * S, 0.076 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  addSocket('top_stack', rotorPivot, [0, vesselBaseY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('seat_point', frameGroup, [0, L.seatH + 0.044 * S, L.seatZ], [0, 0, 0], {
    accepts: ['character_rider']
  });
  addSocket('slot_1', frameGroup, [leftShelfX, L.tableH + 0.002 * S, shelfFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', frameGroup, [rightShelfX, L.tableH + 0.002 * S, shelfFrontZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([deckMesh, flywheelMesh, frontApron], {
    name: 'col_wheel_frame',
    type: 'box',
    parentNode: frameGroup,
    layer: 'prop'
  });
  addAutoCollider([seatMesh, cushionMesh], {
    name: 'col_potter_seat',
    type: 'box',
    parentNode: frameGroup,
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