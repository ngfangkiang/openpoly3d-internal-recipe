// Asset: harbor_mooring_bollard | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'harbor_mooring_bollard',
  name: 'Harbor Mooring Bollard',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'mooring_anchor', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'pier', 'dock', 'bollard', 'maritime', 'mooring', 'nautical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the bollard beacon cap for perching seagulls or small harbor props',
    slot_1: 'Waist mooring attachment point for dockside ropes, chains, or nautical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_yellow',
      options: ['harbor_yellow', 'cast_iron_navy', 'weathered_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    bollardStyle: {
      type: 'select',
      group: 'structure',
      default: 't_head',
      options: ['t_head', 'mushroom', 'double_bitt']
    },
    hasMooringRope: {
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
      label: 'Harbor T-Head Bollard',
      values: {
        colorway: 'harbor_yellow',
        accentColor: '',
        bollardHeight: 0.75,
        bollardStyle: 't_head',
        hasMooringRope: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pier Mushroom',
      values: {
        colorway: 'cast_iron_navy',
        accentColor: '',
        bollardHeight: 0.55,
        bollardStyle: 'mushroom',
        hasMooringRope: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Twin-Bitt Mooring',
      values: {
        colorway: 'weathered_crimson',
        accentColor: '',
        bollardHeight: 0.95,
        bollardStyle: 'double_bitt',
        hasMooringRope: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Beacon Bollard',
      values: {
        colorway: 'cast_iron_navy',
        accentColor: '#00E5FF',
        bollardHeight: 0.80,
        bollardStyle: 't_head',
        hasMooringRope: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Bare Double-Bitt Post',
      values: {
        colorway: 'harbor_yellow',
        accentColor: '#FF9E2C',
        bollardHeight: 0.70,
        bollardStyle: 'double_bitt',
        hasMooringRope: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'wooden_pier_lantern',
    'coiled_anchor_chain',
    'harbor_life_buoy_post',
    'wooden_fish_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeFaceted,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_yellow', 'cast_iron_navy', 'weathered_crimson'], 'harbor_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.55, 0.95, 0.75);
  const bollardStyle = pick(options.bollardStyle, ['t_head', 'mushroom', 'double_bitt'], 't_head');
  const hasMooringRope = options.hasMooringRope !== undefined ? Boolean(options.hasMooringRope) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, bollardStyle, hasMooringRope, nightMode, scale: scaleVal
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
    harbor_yellow:     { iron: '#D9A02E', flange: '#3A424D', stone: '#7C838C', brass: '#D4A24C', rope: '#C8A97E', rubber: '#2E333B', glow: '#FF9E2C' },
    cast_iron_navy:    { iron: '#35485E', flange: '#2C333D', stone: '#747D88', brass: '#C99B48', rope: '#BFA27A', rubber: '#2A2F36', glow: '#00E5FF' },
    weathered_crimson: { iron: '#A83A3E', flange: '#3B363A', stone: '#817F7B', brass: '#D9A84E', rope: '#CBB18A', rubber: '#302D30', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const isDouble = bollardStyle === 'double_bitt';
  const isMushroom = bollardStyle === 'mushroom';
  const padW = (isDouble ? 1.18 : 0.78) * S;
  const padD = 0.76 * S;
  const padH = 0.11 * S;
  const flangeH = 0.056 * S;
  const flangeW = (isDouble ? 0.94 : 0.54) * S;
  const flangeD = 0.54 * S;
  const rFlange = 0.275 * S;
  const flangeY = padH - 0.008 * S;
  const flangeTopY = flangeY + flangeH;
  const postH = bollardHeight * S;
  const crownTopY = flangeTopY + postH;
  const postSpacingX = isDouble ? 0.235 * S : 0;
  const rPostBase = (isDouble ? 0.125 : 0.148) * S;
  const rPostWaist = (isDouble ? 0.092 : 0.112) * S;
  const rPostCrown = (isDouble ? 0.132 : (isMushroom ? 0.195 : 0.152)) * S;
  const rBolt = 0.020 * S;
  const rRope = 0.026 * S;
  const rBeaconBase = 0.068 * S;
  const rBeaconLens = 0.050 * S;
  const beaconH = 0.115 * S;
  const beaconTopY = crownTopY + beaconH;

  const L = strictLayout({
    S, padW, padD, padH, flangeH, flangeW, flangeD, rFlange,
    flangeY, flangeTopY, postH, crownTopY, postSpacingX,
    rPostBase, rPostWaist, rPostCrown, rBolt, rRope,
    rBeaconBase, rBeaconLens, beaconH, beaconTopY
  });

  const matIron = makeMat('mat_bollard_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matFlange = makeMat('mat_bollard_flange', 'secondary_trim', {
    color: pal.flange,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_bollard_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_bollard_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_bollard_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_bollard_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_bollard_glass', 'glass_clear', {
    color: '#AEE6F8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_bollard_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.iron);
    if (matByName.mat_bollard_flange) matByName.mat_bollard_flange.color.set(p.flange);
    if (matByName.mat_bollard_stone) matByName.mat_bollard_stone.color.set(p.stone);
    if (matByName.mat_bollard_brass) matByName.mat_bollard_brass.color.set(p.brass);
    if (matByName.mat_bollard_rope) matByName.mat_bollard_rope.color.set(p.rope);
    if (matByName.mat_bollard_rubber) matByName.mat_bollard_rubber.color.set(p.rubber);
    if (matByName.mat_bollard_beacon) {
      matByName.mat_bollard_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_bollard_beacon, gHex, 0.16);
      setNightEmissive(matByName.mat_bollard_beacon, gHex, 1.45);
    }
  });

  // 1. Primary Pier Mounting Pad & Front Bumpers
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.022 * S, 2, 2.35, 0.96));
  const padMesh = markNamedPart(makeMesh('bollard_pier_pad', padGeo, matStone));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const bumperW = (isDouble ? 0.26 : 0.16) * S;
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(bumperW, 0.068 * S, 0.036 * S, 0.010 * S, 1, 2.4));
  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bi, sx] of [-1, 1].entries()) {
    const bx = sx * (L.padW * 0.5 - bumperW * 0.5 - 0.045 * S);
    const bumper = makeMesh(`bollard_fender_bumper_${bi + 1}`, bumperGeo, matRubber);
    bumper.position.set(bx, L.padH * 0.48, L.padD * 0.5 + 0.008 * S);
    animGroup.add(bumper);

    for (const [si, ox] of [-0.30, 0.30].entries()) {
      const stud = makeMesh(`bollard_fender_stud_${bi * 2 + si + 1}`, studGeo, matBrass);
      stud.position.set(bx + ox * bumperW, L.padH * 0.48, L.padD * 0.5 + 0.024 * S);
      animGroup.add(stud);
    }
  }
  bumperGeo.dispose();
  studGeo.dispose();

  // Front Berth Number Plate + Decal
  const berthPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  const berthPlate = markNamedPart(makeMesh('bollard_berth_plate', berthPlateGeo, matBrass));
  berthPlate.position.set(0, L.padH * 0.50, L.padD * 0.5 + 0.006 * S);
  animGroup.add(berthPlate);
  berthPlateGeo.dispose();

  const matBerthDecal = makeCanvasDecal('mat_bollard_berth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.5, h * 0.53, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('bollard_berth_decal', berthPlate, matBerthDecal, [0.205 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Cast-Iron Bolted Base Flange & 6 Anchor Bolts
  if (isDouble) {
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.036 * S, 2, 2.3, 0.97));
    const flangeMesh = markNamedPart(makeMesh('bollard_base_flange', flangeGeo, matFlange));
    flangeMesh.position.set(0, L.flangeY + L.flangeH * 0.5, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();
  } else {
    const flangeProfile = [
      [0, 0],
      [L.rFlange, 0],
      [L.rFlange, L.flangeH * 0.65],
      [L.rFlange - 0.018 * S, L.flangeH],
      [0, L.flangeH]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangeProfile, lodSeg(24, 14)));
    const flangeMesh = markNamedPart(makeMesh('bollard_base_flange', flangeGeo, matFlange));
    flangeMesh.position.set(0, L.flangeY, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();
  }

  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.48, L.rBolt * 1.54, 0.010 * S, 10);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.05, 0.028 * S, 6));
  const boltPositions = isDouble
    ? [
        [-0.385 * S, -0.195 * S], [0, -0.195 * S], [0.385 * S, -0.195 * S],
        [-0.385 * S, 0.195 * S],  [0, 0.195 * S],  [0.385 * S, 0.195 * S]
      ]
    : Array.from({ length: 6 }, (_, i) => {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        return [Math.cos(ang) * (L.rFlange * 0.77), Math.sin(ang) * (L.rFlange * 0.77)];
      });

  for (const [idx, [bx, bz]] of boltPositions.entries()) {
    const washer = makeMesh(`bollard_washer_${idx + 1}`, washerGeo, matFlange);
    washer.position.set(bx, L.flangeTopY + 0.004 * S, bz);
    animGroup.add(washer);

    const bolt = makeMesh(`bollard_bolt_${idx + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.flangeTopY + 0.018 * S, bz);
    bolt.rotation.y = (idx * Math.PI) / 6;
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltGeo.dispose();

  // Rear Forged Iron Mooring Shackle (-Z back_34 detail)
  const rearLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.056 * S, 0.012 * S, 1, 2.5));
  const rearLug = markNamedPart(makeMesh('bollard_rear_lug', rearLugGeo, matFlange));
  rearLug.position.set(0, L.padH * 0.52, -L.padD * 0.5 - 0.010 * S);
  animGroup.add(rearLug);
  rearLugGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 16);
  const rearShackle = markNamedPart(makeMesh('bollard_rear_shackle', shackleGeo, matBrass));
  rearShackle.position.set(0, L.padH * 0.44, -L.padD * 0.5 - 0.042 * S);
  rearShackle.rotation.x = 0.42;
  animGroup.add(rearShackle);
  shackleGeo.dispose();

  // 3. Sculpted Cast-Iron Bollard Post(s)
  const buildPostProfile = (rBase, rWaist, rCrown, h, mushroomCap) => {
    if (mushroomCap) {
      return [
        [0, 0],
        [rBase * 1.12, 0],
        [rBase * 1.04, h * 0.08],
        [rWaist * 1.06, h * 0.22],
        [rWaist, h * 0.48],
        [rWaist * 1.04, h * 0.66],
        [rCrown * 0.94, h * 0.76],
        [rCrown, h * 0.84],
        [rCrown * 0.92, h * 0.93],
        [rCrown * 0.68, h * 0.985],
        [rCrown * 0.46, h],
        [0, h]
      ];
    }
    return [
      [0, 0],
      [rBase * 1.12, 0],
      [rBase * 1.02, h * 0.09],
      [rWaist * 1.05, h * 0.24],
      [rWaist, h * 0.50],
      [rWaist * 1.05, h * 0.70],
      [rCrown * 0.96, h * 0.80],
      [rCrown, h * 0.88],
      [rCrown * 0.88, h * 0.96],
      [rCrown * 0.62, h],
      [0, h]
    ];
  };

  const postProfile = buildPostProfile(L.rPostBase, L.rPostWaist, L.rPostCrown, L.postH + 0.012 * S, isMushroom);
  const postGeo = bakeConvexEdgeHighlight(makeLatheProfile(postProfile, lodSeg(24, 14)));
  const collarGeo = new THREE.TorusGeometry(L.rPostWaist * 1.07, 0.013 * S, 8, lodSeg(20, 12));

  const postXs = isDouble ? [-L.postSpacingX, L.postSpacingX] : [0];
  const postMeshes = [];
  for (const [pi, px] of postXs.entries()) {
    const pName = isDouble ? `bollard_post_${pi === 0 ? 'l' : 'r'}` : 'bollard_post_main';
    const post = markNamedPart(makeMesh(pName, postGeo, matIron));
    post.position.set(px, L.flangeTopY - 0.012 * S, 0);
    animGroup.add(post);
    postMeshes.push(post);

    const collar = makeMesh(`bollard_waist_collar_${pi + 1}`, collarGeo, matBrass);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(px, L.flangeTopY + L.postH * 0.72, 0);
    animGroup.add(collar);
  }
  postGeo.dispose();
  collarGeo.dispose();

  // Style-specific structural additions: T-head horns OR double-bitt crossbar
  if (bollardStyle === 't_head') {
    const hornY = L.flangeTopY + L.postH * 0.84;
    for (const [hi, sx] of [-1, 1].entries()) {
      const hornPts = [
        [sx * (L.rPostCrown * 0.45), hornY, 0],
        [sx * (L.rPostCrown + 0.055 * S), hornY + 0.008 * S, 0],
        [sx * (L.rPostCrown + 0.135 * S), hornY + 0.022 * S, 0]
      ];
      const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        hornPts,
        [0.058 * S, 0.048 * S, 0.036 * S],
        lodSeg(12, 8),
        lodSeg(12, 8),
        { profile: 'round', capEnds: true }
      ));
      const hornMesh = markNamedPart(makeMesh(`bollard_horn_${hi === 0 ? 'r' : 'l'}`, hornGeo, matIron));
      animGroup.add(hornMesh);
      hornGeo.dispose();

      const capGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
      const capMesh = makeMesh(`bollard_horn_cap_${hi === 0 ? 'r' : 'l'}`, capGeo, matBrass);
      capMesh.position.set(sx * (L.rPostCrown + 0.138 * S), hornY + 0.022 * S, 0);
      animGroup.add(capMesh);
      capGeo.dispose();
    }
  } else if (isDouble) {
    const barY = L.flangeTopY + L.postH * 0.54;
    const crossBar = markNamedPart(makeStrutBetween(
      'bollard_crossbar',
      [-L.postSpacingX, barY, 0],
      [L.postSpacingX, barY, 0],
      [0.038 * S, 0.038 * S],
      matFlange,
      { embed: 0.025 * S, radialSeg: 12, parent: animGroup }
    ));
    const midBandGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 14);
    const midBand = makeMesh('bollard_crossbar_band', midBandGeo, matBrass);
    midBand.rotation.y = Math.PI * 0.5;
    midBand.position.set(0, barY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();
    void crossBar;
  }

  // 4. Solar Harbor Beacon Assembly (Primary Post) + Circular Anchor Medallion (Secondary Bitt Post)
  const beaconX = isDouble ? -L.postSpacingX : 0;
  const beaconBaseY = L.crownTopY - 0.008 * S;

  const bCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeaconBase, 0],
    [L.rBeaconBase * 0.94, 0.024 * S],
    [L.rBeaconLens * 1.04, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(18, 12)));
  const bCollar = markNamedPart(makeMesh('bollard_beacon_collar', bCollarGeo, matBrass));
  bCollar.position.set(beaconX, beaconBaseY, 0);
  animGroup.add(bCollar);
  bCollarGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const beaconCore = markNamedPart(makeMesh('bollard_beacon_core', coreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, beaconBaseY + 0.062 * S, 0);
  beaconCore.scale.set(1.0, 1.35, 1.0);
  animGroup.add(beaconCore);
  coreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rBeaconLens, 0],
    [L.rBeaconLens * 1.02, 0.046 * S],
    [L.rBeaconLens * 0.86, 0.068 * S],
    [0, 0.072 * S]
  ], lodSeg(16, 10));
  const beaconGlass = markNamedPart(makeMesh('bollard_beacon_glass', lensGeo, matGlass, false));
  beaconGlass.position.set(beaconX, beaconBaseY + 0.028 * S, 0);
  animGroup.add(beaconGlass);
  lensGeo.dispose();

  const capHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeaconBase * 0.96, 0],
    [L.rBeaconBase * 0.88, 0.014 * S],
    [L.rBeaconBase * 0.42, 0.028 * S],
    [0, 0.030 * S]
  ], lodSeg(18, 12)));
  const beaconCap = markNamedPart(makeMesh('bollard_beacon_cap', capHoodGeo, matBrass));
  beaconCap.position.set(beaconX, beaconBaseY + 0.094 * S, 0);
  animGroup.add(beaconCap);
  capHoodGeo.dispose();

  for (let gi = 0; gi < 4; gi++) {
    const ang = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
    const gx = beaconX + Math.cos(ang) * (L.rBeaconLens + 0.008 * S);
    const gz = Math.sin(ang) * (L.rBeaconLens + 0.008 * S);
    makeStrutBetween(
      `bollard_beacon_guard_${gi + 1}`,
      [gx, beaconBaseY + 0.022 * S, gz],
      [gx, beaconBaseY + 0.098 * S, gz],
      [0.006 * S, 0.006 * S],
      matBrass,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  if (isDouble) {
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.082 * S, 0.018 * S],
      [0, 0.020 * S]
    ], lodSeg(18, 12)));
    const medallion = markNamedPart(makeMesh('bollard_crown_medallion', medGeo, matBrass));
    medallion.position.set(L.postSpacingX, L.crownTopY - 0.006 * S, 0);
    animGroup.add(medallion);
    medGeo.dispose();

    const matAnchorDecal = makeCanvasDecal('mat_bollard_anchor_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
        bgColor: '#253240',
        primaryColor: '#E0B45A',
        accentColor: '#FFF6E5'
      });
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('bollard_anchor_emblem', medallion, matAnchorDecal, [0.135 * S, 0.135 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Optional Coiled Hemp Mooring Rope + Deck Hawser Loop
  if (hasMooringRope) {
    if (isDouble) {
      const fig8Pts = [];
      const loops = 3;
      const stepsPerLoop = 28;
      const yStart = L.flangeTopY + L.postH * 0.18;
      const ySpan = L.postH * 0.36;
      const rLoop = L.rPostWaist + L.rRope * 0.92;
      for (let i = 0; i <= loops * stepsPerLoop; i++) {
        const t = i / (loops * stepsPerLoop);
        const phase = t * loops * Math.PI * 2;
        const x = Math.sin(phase) * (L.postSpacingX + rLoop * 0.92);
        const z = Math.sin(phase * 2) * (rLoop * 0.88);
        const y = yStart + t * ySpan;
        fig8Pts.push([x, y, z]);
      }
      const fig8Geo = makeTaperedTube(fig8Pts, L.rRope, lodSeg(64, 36), lodSeg(10, 8), {
        profile: 'round',
        capEnds: true
      });
      const fig8Mesh = markNamedPart(makeMesh('bollard_mooring_rope_wrap', fig8Geo, matRope));
      animGroup.add(fig8Mesh);
      fig8Geo.dispose();
    } else {
      const ropeY0 = L.flangeTopY + L.postH * 0.16;
      const ropeY1 = L.flangeTopY + L.postH * 0.62;
      const ropeWrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rPostWaist + 0.004 * S + Math.abs(t - 0.5) * 0.012 * S,
        ropeY0,
        ropeY1,
        {
          turns: 3.25,
          samples: lodSeg(58, 36),
          thickness: L.rRope * 1.9,
          width: L.rRope * 1.9,
          embed: 0.004 * S,
          startDeg: 35,
          profile: 'round'
        }
      );
      const ropeWrapMesh = markNamedPart(makeMesh('bollard_mooring_rope_wrap', ropeWrapGeo, matRope));
      animGroup.add(ropeWrapMesh);
      ropeWrapGeo.dispose();
    }

    // Trailing hawser tail & resting deck coil on pier pad (+X, +Z corner, clear of flange)
    const tailStartX = isDouble ? L.postSpacingX + L.rPostWaist + 0.02 * S : L.rPostWaist + 0.02 * S;
    const tailStartY = L.flangeTopY + L.postH * 0.22;
    const deckY = L.padH + L.rRope * 0.78;
    const coilCX = isDouble ? L.padW * 0.36 : L.padW * 0.32;
    const coilCZ = L.padD * 0.28;
    const tailPts = [
      [tailStartX, tailStartY, 0.04 * S],
      [tailStartX + 0.06 * S, L.flangeTopY + 0.045 * S, 0.14 * S],
      [coilCX - 0.04 * S, deckY, coilCZ - 0.05 * S],
      [coilCX + 0.055 * S, deckY, coilCZ - 0.02 * S],
      [coilCX + 0.045 * S, deckY, coilCZ + 0.06 * S],
      [coilCX - 0.045 * S, deckY, coilCZ + 0.055 * S],
      [coilCX - 0.06 * S, deckY + 0.006 * S, coilCZ - 0.01 * S],
      [coilCX + 0.015 * S, deckY + 0.022 * S, coilCZ + 0.015 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, L.rRope * 0.94, lodSeg(32, 20), lodSeg(10, 8), {
      profile: 'round',
      capEnds: true
    });
    const tailMesh = markNamedPart(makeMesh('bollard_mooring_rope_tail', tailGeo, matRope));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const whipGeo = new THREE.CylinderGeometry(L.rRope * 1.18, L.rRope * 1.18, 0.036 * S, 10);
    const whipMesh = makeMesh('bollard_rope_whip_collar', whipGeo, matBrass);
    whipMesh.position.set(coilCX + 0.015 * S, deckY + 0.022 * S, coilCZ + 0.015 * S);
    whipMesh.rotation.z = Math.PI * 0.42;
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  // 6. Standard Sockets & Auto Collider
  addSocket('top_stack', animGroup, [beaconX, L.beaconTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.flangeTopY + L.postH * 0.42, L.rPostWaist + 0.035 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bollard_body',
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