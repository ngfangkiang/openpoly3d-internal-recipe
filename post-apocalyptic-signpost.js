// Asset: post_apocalyptic_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Salvaged wasteland directional signpost with concrete anchor plinth, spliced steel mast,
// weathered roadsign blades, optional solar-powered caged beacon lantern, and 4-view detail.

export const meta = {
  id: 'post_apocalyptic_signpost',
  name: 'Post-Apocalyptic Wasteland Signpost',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['post_apocalyptic', 'wasteland', 'signpost', 'signage', 'salvage', 'beacon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial mount on the mast cap for radar dishes, beacons, or bird perches',
    slot_1: 'Cantilevered arm hook or upper mast bracket for hanging lamps and wasteland charms',
    slot_2: 'Concrete plinth ledge for resting fuel cans, scrap toolboxes, or loot pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rust_highway',
      options: ['rust_highway', 'hazard_bunker', 'toxic_oasis']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSolarBeacon: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rust Highway Junction',
      values: { colorway: 'rust_highway', accentColor: '', postHeight: 2.95, signCount: 3, hasSolarBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Outpost Marker',
      values: { colorway: 'hazard_bunker', accentColor: '', postHeight: 2.40, signCount: 2, hasSolarBeacon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Crossroads Beacon',
      values: { colorway: 'rust_highway', accentColor: '#FF9E2C', postHeight: 3.60, signCount: 4, hasSolarBeacon: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Wasteland Night Signal',
      values: { colorway: 'toxic_oasis', accentColor: '#00E5FF', postHeight: 3.10, signCount: 3, hasSolarBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clustered Hazard Post',
      values: { colorway: 'hazard_bunker', accentColor: '#FF3B6B', postHeight: 2.70, signCount: 4, hasSolarBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wasteland_barricade',
    'rusted_oil_barrel',
    'salvage_solar_lantern',
    'highway_hazard_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rust_highway', 'hazard_bunker', 'toxic_oasis'], 'rust_highway');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.95);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasSolarBeacon, nightMode, scale: scaleVal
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
    rust_highway: {
      rust: '#7E4A35',
      iron: '#3A414A',
      concrete: '#7D8288',
      wood: '#8D613B',
      signA: '#2F6F4E',
      signB: '#D4A24C',
      cloth: '#8A3B32',
      brass: '#C99646',
      glow: '#FF9E2C'
    },
    hazard_bunker: {
      rust: '#595F68',
      iron: '#30363F',
      concrete: '#727880',
      wood: '#7A5434',
      signA: '#D9A638',
      signB: '#B83B3B',
      cloth: '#545E4C',
      brass: '#B88940',
      glow: '#FF5E3A'
    },
    toxic_oasis: {
      rust: '#6C5142',
      iron: '#353F47',
      concrete: '#767E7B',
      wood: '#856242',
      signA: '#2D6B73',
      signB: '#C79B42',
      cloth: '#4F6D5A',
      brass: '#C49A52',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rust_highway;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 0.44 * S;
  const rPost = 0.068 * S;
  const rUpperPost = 0.058 * S;
  const spliceY = postH * 0.45;
  const armY = postH * 0.80;
  const armTipX = -0.50 * S;
  const armTipY = armY + 0.05 * S;
  const armTipZ = 0.14 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, postH, plinthH, rPlinth, rPost, rUpperPost, spliceY,
    armY, armTipX, armTipY, armTipZ, signCount, hasSolarBeacon, smoothVal
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matRust = makeMat('mat_sign_rust', 'primary_surface', {
    color: pal.rust, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matSignA = makeMat('mat_sign_plate_a', 'secondary_trim', {
    color: pal.signA, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSignB = makeMat('mat_sign_plate_b', 'secondary_trim', {
    color: pal.signB, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_sign_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#BFE8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rust_highway;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_rust) matByName.mat_sign_rust.color.set(p.rust);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_plate_a) matByName.mat_sign_plate_a.color.set(p.signA);
    if (matByName.mat_sign_plate_b) matByName.mat_sign_plate_b.color.set(p.signB);
    if (matByName.mat_sign_cloth) matByName.mat_sign_cloth.color.set(p.cloth);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.65);
    }
  });

  // 1. Cracked Concrete Footing Plinth & Ground Scatter
  const plinthPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const jitter = 0.92 + (i % 2 === 0 ? 0.08 : -0.04);
    plinthPts.push([Math.cos(ang) * L.rPlinth * jitter, Math.sin(ang) * L.rPlinth * jitter]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinth * 1.18, 0.055 * S, L.rPlinth * 1.18, 0.016 * S, 2, L.smoothVal));
  const plinthCap = makeMesh('plinth_iron_plate', plinthCapGeo, matIron);
  plinthCap.position.set(0, L.plinthH + 0.018 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 2.35, 0],
    [L.rPost * 2.25, 0.038 * S],
    [L.rPost * 1.65, 0.065 * S],
    [L.rPost * 1.48, 0.145 * S],
    [L.rPost * 1.25, 0.165 * S],
    [0, 0.165 * S]
  ], 14);
  const flangeMesh = markNamedPart(makeMesh('mast_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + 0.03 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.036 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bMesh = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bMesh.position.set(Math.cos(ang) * L.rPlinth * 0.44, L.plinthH + 0.05 * S, Math.sin(ang) * L.rPlinth * 0.44);
    animGroup.add(bMesh);
  }
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.16 * S, 0], [0.02 * S, 0.26 * S], [0, 0.26 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + 0.4;
    const gusset = makeMesh(`mast_base_gusset_${i + 1}`, gussetGeo, matRust);
    gusset.position.set(Math.cos(ang) * (L.rPost * 0.85), L.plinthH + 0.03 * S, Math.sin(ang) * (L.rPost * 0.85));
    gusset.rotation.y = -ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Rubble chunks & exposed rebar on concrete base
  const rubbleConfigs = [
    { name: 'rubble_chunk_1', r: 0.095 * S, pos: [0.34 * S, 0.055 * S, 0.22 * S], sx: 1.25, sy: 0.65, sz: 0.95, seed: 11 },
    { name: 'rubble_chunk_2', r: 0.078 * S, pos: [-0.36 * S, 0.048 * S, 0.16 * S], sx: 1.15, sy: 0.62, sz: 1.10, seed: 23 }
  ];
  for (const rc of rubbleConfigs) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rc.r, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: rc.sx, scaleY: rc.sy, scaleZ: rc.sz, seed: rc.seed
    })));
    const rMesh = makeMesh(rc.name, rGeo, matConcrete);
    rMesh.position.set(rc.pos[0], rc.pos[1], rc.pos[2]);
    animGroup.add(rMesh);
    rGeo.dispose();
  }
  makeStrutBetween('exposed_rebar_1', [0.24 * S, L.plinthH * 0.65, -0.22 * S], [0.44 * S, L.plinthH * 0.92, -0.34 * S], 0.011 * S, matRust, { embed: 0.02 * S, parent: animGroup });

  // 2. Spliced Salvaged Steel Mast & Collar Wrap
  const lowerLen = L.spliceY - L.plinthH + 0.05 * S;
  const lowerMastGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.05, 0],
    [L.rPost, 0.08 * S],
    [L.rPost * 0.96, lowerLen],
    [0, lowerLen]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('mast_lower_pipe', lowerMastGeo, matRust));
  lowerMast.position.set(0, L.plinthH - 0.01 * S, 0);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const spliceGeo = makeLatheProfile([
    [0, -0.11 * S],
    [L.rPost * 1.38, -0.11 * S],
    [L.rPost * 1.42, -0.07 * S],
    [L.rPost * 1.28, 0],
    [L.rPost * 1.42, 0.07 * S],
    [L.rPost * 1.38, 0.11 * S],
    [0, 0.11 * S]
  ], 14);
  const spliceMesh = markNamedPart(makeMesh('mast_splice_coupler', spliceGeo, matIron));
  spliceMesh.position.set(0, L.spliceY, 0);
  animGroup.add(spliceMesh);
  spliceGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(L.rPost * 1.02, L.spliceY + 0.11 * S, L.spliceY + 0.34 * S, {
    turns: 3.5, samples: 40, thickness: 0.012 * S, width: 0.032 * S, embed: 0.004 * S, profile: 'strap'
  });
  const wrapMesh = makeMesh('mast_cloth_lashing', wrapGeo, matCloth);
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const upperLen = L.postH - L.spliceY + 0.04 * S;
  const upperMastGeo = makeLatheProfile([
    [0, 0],
    [L.rUpperPost * 1.04, 0],
    [L.rUpperPost, upperLen * 0.5],
    [L.rUpperPost * 0.92, upperLen],
    [0, upperLen]
  ], 14);
  const upperMast = markNamedPart(makeMesh('mast_upper_pipe', upperMastGeo, matRust));
  upperMast.position.set(0, L.spliceY - 0.03 * S, 0);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rUpperPost * 1.45, 0],
    [L.rUpperPost * 1.55, 0.035 * S],
    [L.rUpperPost * 1.15, 0.085 * S],
    [L.rUpperPost * 0.45, 0.125 * S],
    [0, 0.135 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('mast_top_finial', finialGeo, matIron));
  finialMesh.position.set(0, L.postH - 0.02 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const rodGeo = makeTaperedTube([
    [0, L.postH + 0.08 * S, 0],
    [0.03 * S, L.postH + 0.18 * S, -0.01 * S],
    [0.10 * S, L.postH + 0.28 * S, -0.03 * S]
  ], [0.013 * S, 0.010 * S, 0.007 * S], 10, 8, { capEnds: true });
  const rodMesh = makeMesh('bent_rebar_finial', rodGeo, matIron);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  // 3. Salvaged Directional Sign Blades (2 to 4) + Crisp Stencil Decals
  const SIGN_SPECS = [
    {
      key: 'oasis',
      label: 'OASIS 4KM',
      sub: 'WATER • TRADE',
      shape: 'arrow_right',
      w: 0.88 * S,
      h: 0.21 * S,
      yaw: 0.32,
      tiltZ: -0.045,
      mat: matSignA,
      bg: '#234D38',
      fg: '#F5EBD6',
      border: '#D4A24C'
    },
    {
      key: 'danger',
      label: 'SECTOR 9',
      sub: 'RAD HAZARD',
      shape: 'clipped_plate',
      w: 0.78 * S,
      h: 0.24 * S,
      yaw: -0.46,
      tiltZ: 0.055,
      mat: matSignB,
      bg: '#C89228',
      fg: '#1E2228',
      border: '#1E2228'
    },
    {
      key: 'scrap',
      label: 'SCRAPTOWN',
      sub: 'SALVAGE YARD',
      shape: 'arrow_left',
      w: 0.82 * S,
      h: 0.19 * S,
      yaw: 2.38,
      tiltZ: -0.035,
      mat: matWood,
      bg: '#5B3B22',
      fg: '#FFF2DC',
      border: '#B88940'
    },
    {
      key: 'bunker',
      label: 'NO ENTRY',
      sub: 'VAULT 14',
      shape: 'chevron_tag',
      w: 0.68 * S,
      h: 0.20 * S,
      yaw: -2.28,
      tiltZ: 0.042,
      mat: matSignB,
      bg: '#9E2E2B',
      fg: '#FFF6E5',
      border: '#F2C14E'
    }
  ];

  const signTopY = L.postH * 0.90;
  const signBotY = L.postH * 0.56;
  const bladeThick = 0.036 * S;
  const rivetHeadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const backNutGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.022 * S, 6);
  backNutGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < L.signCount; i++) {
    const spec = SIGN_SPECS[i];
    const frac = L.signCount === 1 ? 0.5 : i / (L.signCount - 1);
    const bladeY = signTopY - frac * (signTopY - signBotY);

    const bladeGroup = makeGroup(`sign_blade_group_${i + 1}`);
    bladeGroup.position.set(0, bladeY, 0);
    bladeGroup.rotation.set(0, spec.yaw, spec.tiltZ + (rand() - 0.5) * 0.03);
    animGroup.add(bladeGroup);

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rUpperPost * 2.55, 0.115 * S, L.rUpperPost * 2.55, 0.014 * S, 1, L.smoothVal
    ));
    const collarMesh = makeMesh(`sign_collar_${i + 1}`, collarGeo, matIron);
    bladeGroup.add(collarMesh);
    collarGeo.dispose();

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.8));
    const rearPlate = makeMesh(`sign_rear_clamp_${i + 1}`, rearPlateGeo, matBrass);
    rearPlate.position.set(0, 0, -L.rUpperPost * 1.32);
    bladeGroup.add(rearPlate);
    rearPlateGeo.dispose();

    for (const sx of [-0.032 * S, 0.032 * S]) {
      const nut = makeMesh(`sign_rear_nut_${i + 1}_${sx > 0 ? 'l' : 'r'}`, backNutGeo, matIron);
      nut.position.set(sx, 0, -L.rUpperPost * 1.46);
      bladeGroup.add(nut);
    }

    const hw = spec.w * 0.5;
    const hh = spec.h * 0.5;
    let pts2d;
    let xShift = 0;
    if (spec.shape === 'arrow_right') {
      pts2d = [[-hw, -hh], [hw * 0.72, -hh], [hw, 0], [hw * 0.72, hh], [-hw, hh], [-hw * 0.90, 0]];
      xShift = 0.14 * S;
    } else if (spec.shape === 'arrow_left') {
      pts2d = [[-hw, 0], [-hw * 0.72, -hh], [hw, -hh], [hw * 0.92, 0], [hw, hh], [-hw * 0.72, hh]];
      xShift = -0.14 * S;
    } else if (spec.shape === 'clipped_plate') {
      const ch = hh * 0.38;
      pts2d = [[-hw + ch, -hh], [hw - ch, -hh], [hw, -hh + ch], [hw, hh - ch], [hw - ch, hh], [-hw + ch, hh], [-hw, hh - ch], [-hw, -hh + ch]];
      xShift = -0.06 * S;
    } else {
      pts2d = [[-hw, -hh * 0.85], [hw * 0.82, -hh], [hw, 0], [hw * 0.82, hh], [-hw, hh * 0.85]];
      xShift = 0.08 * S;
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2d, bladeThick, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const bladeMesh = markNamedPart(makeMesh(`sign_blade_${i + 1}`, bladeGeo, spec.mat));
    bladeMesh.position.set(xShift, 0, L.rUpperPost * 1.18 + bladeThick * 0.45);
    bladeGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Rear wood/steel stiffener rail on back of each blade for back_34 richness
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(spec.w * 0.52, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    const braceMesh = makeMesh(`sign_back_brace_${i + 1}`, braceGeo, matIron);
    braceMesh.position.set(xShift * 0.65, 0, L.rUpperPost * 1.18 - 0.002 * S);
    bladeGroup.add(braceMesh);
    braceGeo.dispose();

    for (const [ri, rx, ry] of [[1, -0.036 * S, 0.042 * S], [2, 0.036 * S, -0.042 * S]]) {
      const rv = makeMesh(`sign_rivet_${i + 1}_${ri}`, rivetHeadGeo, matBrass);
      rv.position.set(rx, ry, L.rUpperPost * 1.18 + bladeThick + 0.003 * S);
      bladeGroup.add(rv);
    }

    const decalMat = makeCanvasDecal(`mat_sign_decal_${spec.key}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = spec.bg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = spec.border;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      if (spec.shape === 'clipped_plate' || spec.shape === 'chevron_tag') {
        ctx2d.fillStyle = 'rgba(20, 20, 20, 0.22)';
        for (let sx = -h; sx < w + h; sx += 44) {
          ctx2d.beginPath();
          ctx2d.moveTo(sx, h);
          ctx2d.lineTo(sx + 20, h);
          ctx2d.lineTo(sx + 20 + h * 0.4, 0);
          ctx2d.lineTo(sx + h * 0.4, 0);
          ctx2d.closePath();
          ctx2d.fill();
        }
      }
      ctx2d.fillStyle = spec.fg;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 62px sans-serif';
      ctx2d.fillText(spec.label, w * 0.5, h * 0.42, w - 56);
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillStyle = spec.border;
      ctx2d.fillText(spec.sub, w * 0.5, h * 0.76, w - 64);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12 });

    mountSurfaceDecal(`sign_front_decal_${i + 1}`, bladeMesh, decalMat, [spec.w * 0.74, spec.h * 0.72], {
      face: '+z',
      offsetUV: [spec.shape === 'arrow_right' ? -0.04 * S : (spec.shape === 'arrow_left' ? 0.04 * S : 0), 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: bladeGroup
    });
  }
  rivetHeadGeo.dispose();
  backNutGeo.dispose();

  // 4. Optional Salvaged Solar Beacon, Caged Lantern, Rear Battery Box & Conduit
  if (L.hasSolarBeacon) {
    const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rUpperPost * 2.4, 0.095 * S, L.rUpperPost * 2.4, 0.012 * S, 1, 2.8));
    const armCollar = makeMesh('lantern_arm_collar', armCollarGeo, matIron);
    armCollar.position.set(0, L.armY, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const armGeo = makeTaperedTube([
      [0, L.armY, 0],
      [L.armTipX * 0.55, L.armY + 0.045 * S, L.armTipZ * 0.55],
      [L.armTipX, L.armTipY, L.armTipZ],
      [L.armTipX - 0.04 * S, L.armTipY - 0.03 * S, L.armTipZ + 0.01 * S]
    ], [0.022 * S, 0.018 * S, 0.016 * S, 0.012 * S], 12, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lantern_cantilever_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_arm_brace',
      [0, L.armY - 0.24 * S, 0],
      [L.armTipX * 0.68, L.armY + 0.035 * S, L.armTipZ * 0.68],
      0.014 * S,
      matIron,
      { embed: 0.02 * S, parent: animGroup }
    );

    const lanternCenterY = L.armTipY - 0.28 * S;
    const lanternGroup = markNamedPart(makeGroup('caged_beacon_lantern'));
    lanternGroup.position.set(L.armTipX, lanternCenterY, L.armTipZ);
    animGroup.add(lanternGroup);

    // Bridge arm tip to lantern hood with solid chain link + ring
    makeStrutBetween(
      'lantern_hang_link',
      [L.armTipX, L.armTipY + 0.01 * S, L.armTipZ],
      [L.armTipX, lanternCenterY + 0.145 * S, L.armTipZ],
      0.011 * S,
      matBrass,
      { embed: 0.015 * S, parent: animGroup }
    );
    const hangRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12), matBrass);
    hangRing.position.set(0, 0.155 * S, 0);
    lanternGroup.add(hangRing);

    const hoodGeo = makeLatheProfile([
      [0, 0.075 * S],
      [0.125 * S, 0.075 * S],
      [0.115 * S, 0.105 * S],
      [0.068 * S, 0.135 * S],
      [0.032 * S, 0.155 * S],
      [0, 0.155 * S]
    ], 14);
    const hoodMesh = makeMesh('lantern_top_hood', hoodGeo, matRust);
    lanternGroup.add(hoodMesh);
    hoodGeo.dispose();

    const sumpGeo = makeLatheProfile([
      [0, -0.145 * S],
      [0.085 * S, -0.145 * S],
      [0.110 * S, -0.115 * S],
      [0.115 * S, -0.072 * S],
      [0, -0.072 * S]
    ], 14);
    const sumpMesh = makeMesh('lantern_bottom_sump', sumpGeo, matIron);
    lanternGroup.add(sumpMesh);
    sumpGeo.dispose();

    const rCage = 0.102 * S;
    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * rCage;
      const cz = Math.sin(ang) * rCage;
      makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [cx, -0.08 * S, cz], [cx, 0.082 * S, cz], 0.008 * S, matBrass, {
        embed: 0.012 * S, parent: lanternGroup
      });
    }

    const glassGeo = new THREE.CylinderGeometry(0.082 * S, 0.078 * S, 0.155 * S, 14);
    const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternGroup, [0, 0, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y']
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 1)));
    const coreMesh = makeMesh('beacon_filament_core', coreGeo, matBeaconCore, false);
    coreMesh.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Tilted Salvaged Solar Panel on upper-rear-right
    const solarGroup = markNamedPart(makeGroup('salvaged_solar_panel'));
    solarGroup.position.set(0.28 * S, L.postH * 0.92, -0.14 * S);
    solarGroup.rotation.set(-0.55, 0.45, -0.22);
    animGroup.add(solarGroup);

    const solarW = 0.42 * S;
    const solarH = 0.28 * S;
    const solarD = 0.036 * S;
    const solarFrameGeo = makeRecessedPanel(solarW, solarH, solarD, 0.028 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
    const solarFrame = makeMesh('solar_panel_frame', solarFrameGeo, matIron);
    solarGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const solarCellMat = makeCanvasDecal('mat_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182B49';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA8DC';
      ctx2d.lineWidth = 4;
      for (let gx = 1; gx < 4; gx++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w * gx) / 4, 0);
        ctx2d.lineTo((w * gx) / 4, h);
        ctx2d.stroke();
      }
      for (let gy = 1; gy < 3; gy++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h * gy) / 3);
        ctx2d.lineTo(w, (h * gy) / 3);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = 'rgba(210, 235, 255, 0.35)';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.18, h * 0.15);
      ctx2d.lineTo(w * 0.42, h * 0.55);
      ctx2d.lineTo(w * 0.35, h * 0.85);
      ctx2d.stroke();
    }, { width: 256, height: 192, roughness: 0.18, metalness: 0.35, transparent: false });
    mountSurfaceDecal('solar_panel_cells', solarFrame, solarCellMat, [solarW - 0.056 * S, solarH - 0.056 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.003 * S,
      parent: solarGroup
    });

    makeStrutBetween(
      'solar_mount_strut',
      [0, L.postH * 0.87, 0],
      [0.26 * S, L.postH * 0.91, -0.13 * S],
      0.018 * S,
      matIron,
      { embed: 0.025 * S, parent: animGroup }
    );

    // Rear Battery Box on concrete plinth & Armored Conduit Cable
    const batW = 0.22 * S;
    const batH = 0.20 * S;
    const batD = 0.16 * S;
    const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW, batH, batD, 0.018 * S, 2, L.smoothVal));
    const batMesh = markNamedPart(makeMesh('salvage_battery_box', batGeo, matRust));
    batMesh.position.set(-0.18 * S, L.plinthH + batH * 0.5 - 0.006 * S, -0.22 * S);
    batMesh.rotation.y = 0.32;
    animGroup.add(batMesh);
    batGeo.dispose();

    const cableGeo = makeTaperedTube([
      [0.24 * S, L.postH * 0.90, -0.14 * S],
      [0.05 * S, L.postH * 0.82, -L.rUpperPost * 1.35],
      [0.02 * S, L.spliceY + 0.06 * S, -L.rPost * 1.55],
      [-0.04 * S, L.plinthH + 0.35 * S, -L.rPost * 1.45],
      [-0.16 * S, L.plinthH + batH * 0.82, -0.20 * S]
    ], 0.013 * S, 22, 8, { capEnds: true });
    const cableMesh = makeMesh('power_conduit_cable', cableGeo, matIron);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.postH + 0.115 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.hasSolarBeacon ? L.armTipX : -0.18 * S, L.armY, L.hasSolarBeacon ? L.armTipZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0.22 * S, L.plinthH, 0.20 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, plinthCap], {
    name: 'col_signpost_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerMast, spliceMesh, upperMast, finialMesh], {
    name: 'col_signpost_mast',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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