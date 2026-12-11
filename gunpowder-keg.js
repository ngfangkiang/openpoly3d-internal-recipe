// Asset: gunpowder_keg | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Coopered stylized gunpowder keg with forged iron hoops, hazard stencils, top carpentry, cork bung, and braided ember fuse.

export const meta = {
  id: 'gunpowder_keg',
  name: 'Gunpowder Keg',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'explosive_trigger', 'customizable_colorway'],
  sceneTags: ['keg', 'barrel', 'gunpowder', 'explosive', 'hazard', 'pirate', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top recessed lid center for stacking crates, lanterns, or small props',
    custom_fuse_fx: 'Burning fuse tip anchor for spark, flame, and smoke particle emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_corsair',
      options: ['crimson_corsair', 'blackpowder_iron', 'amber_arsenal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.70,
      max: 1.15,
      step: 0.05
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasRopeHandles: {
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
      label: 'Crimson Corsair Keg',
      values: { colorway: 'crimson_corsair', accentColor: '', kegHeight: 0.90, hoopCount: 4, hasRopeHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Keg',
      values: { colorway: 'blackpowder_iron', accentColor: '', kegHeight: 0.70, hoopCount: 2, hasRopeHandles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arsenal Cask',
      values: { colorway: 'amber_arsenal', accentColor: '', kegHeight: 1.15, hoopCount: 4, hasRopeHandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Fuse Keg (Night)',
      values: { colorway: 'crimson_corsair', accentColor: '#FF6B1A', kegHeight: 0.95, hoopCount: 3, hasRopeHandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Ironbound Powder Barrel',
      values: { colorway: 'blackpowder_iron', accentColor: '#FF9E2C', kegHeight: 1.10, hoopCount: 3, hasRopeHandles: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'pirate_cannonball_stack',
    'brass_ship_lantern',
    'wooden_dock_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_corsair', 'blackpowder_iron', 'amber_arsenal'], 'crimson_corsair');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegHeight = clamp(options.kegHeight, 0.70, 1.15, 0.90);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const hasRopeHandles = options.hasRopeHandles !== undefined ? Boolean(options.hasRopeHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegHeight, hoopCount, hasRopeHandles, nightMode, scale: scaleVal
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
    crimson_corsair:  { wood: '#8E5B34', woodDark: '#6A4123', band: '#B8343E', iron: '#383F48', brass: '#D4A24C', cork: '#B89365', rope: '#C7AE82', ember: '#FF6B1A', spark: '#FFD166' },
    blackpowder_iron: { wood: '#5C4535', woodDark: '#3F2F24', band: '#C94A32', iron: '#2C323B', brass: '#B89146', cork: '#9E7D54', rope: '#B09B76', ember: '#FF5522', spark: '#FFB84D' },
    amber_arsenal:    { wood: '#9C6B3F', woodDark: '#734B28', band: '#D4822A', iron: '#434B56', brass: '#E0B04F', cork: '#C49E6E', rope: '#D1BC94', ember: '#FF881A', spark: '#FFE066' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_corsair;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const H = kegHeight * S;
  const rEnd = 0.255 * S;
  const rBelly = 0.335 * S;
  const headRecess = 0.036 * S;
  const hoopThick = 0.016 * S;
  const hoopH = 0.056 * S;
  const bandProtrude = 0.0065 * S;
  const bungX = 0.068 * S;
  const bungZ = 0.038 * S;
  const lidFloorY = H - headRecess;
  const lidPlankH = 0.011 * S;
  const rBung = 0.038 * S;
  const rRope = 0.014 * S;
  const handleU = 0.54;
  const decalSize = Math.min(0.24 * S, H * 0.28);
  const fuseTipX = -0.115 * S;
  const fuseTipY = H + 0.118 * S;
  const fuseTipZ = 0.155 * S;

  const L = strictLayout({
    S, H, rEnd, rBelly, headRecess, hoopThick, hoopH, bandProtrude,
    bungX, bungZ, lidFloorY, lidPlankH, rBung, rRope, handleU, decalSize,
    fuseTipX, fuseTipY, fuseTipZ, hoopCount, hasRopeHandles
  });

  const evalKegR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rEnd + (L.rBelly - L.rEnd) * Math.pow(Math.sin(Math.PI * t), 0.85);
  };

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_keg_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBand = makeMat('mat_keg_band', 'primary_surface', {
    color: pal.band, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_keg_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cork'
  });
  const matRope = makeMat('mat_keg_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_keg_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSpark = makeMat('mat_keg_spark', 'emissive_core', {
    color: pal.spark, roughness: 0.10, metalness: 0.10,
    emissive: pal.spark, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: pal.spark, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.spark, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_corsair;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_wood_dark) matByName.mat_keg_wood_dark.color.set(p.woodDark);
    if (matByName.mat_keg_band) matByName.mat_keg_band.color.set(p.band);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_keg_rope) matByName.mat_keg_rope.color.set(p.rope);
    if (matByName.mat_keg_ember) {
      matByName.mat_keg_ember.color.set(eHex);
      setDayEmissive(matByName.mat_keg_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_keg_ember, eHex, 1.65);
    }
    if (matByName.mat_keg_spark) {
      matByName.mat_keg_spark.color.set(p.spark);
      setDayEmissive(matByName.mat_keg_spark, p.spark, 0.22);
      setNightEmissive(matByName.mat_keg_spark, p.spark, 1.85);
    }
  });

  const radialSeg = lodSeg(24, 16);

  // Primary barrel hull (watertight closed lathe with recessed top and bottom heads)
  const hullPairs = [
    [0, L.headRecess * 0.45],
    [L.rEnd - 0.024 * S, L.headRecess * 0.45],
    [L.rEnd - 0.022 * S, 0.004 * S],
    [L.rEnd - 0.012 * S, 0],
    [L.rEnd - 0.002 * S, 0.004 * S]
  ];
  const profileSteps = 14;
  for (let i = 0; i <= profileSteps; i++) {
    const u = 0.02 + (i / profileSteps) * 0.96;
    hullPairs.push([evalKegR(u), u * L.H]);
  }
  hullPairs.push(
    [L.rEnd - 0.002 * S, L.H - 0.004 * S],
    [L.rEnd - 0.012 * S, L.H],
    [L.rEnd - 0.022 * S, L.H - 0.004 * S],
    [L.rEnd - 0.024 * S, L.lidFloorY],
    [0, L.lidFloorY]
  );
  const hullGeo = makeLatheProfile(hullPairs, radialSeg, null, 38);
  const hullMesh = markNamedPart(makeMesh('keg_barrel_hull', hullGeo, matWood));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Raised painted crimson/hazard center bilge band (hosts front & back decals cleanly)
  const bandU0 = 0.35;
  const bandU1 = 0.65;
  const bandPairs = [[evalKegR(bandU0) - 0.006 * S, bandU0 * L.H]];
  for (let i = 0; i <= 6; i++) {
    const u = bandU0 + (i / 6) * (bandU1 - bandU0);
    bandPairs.push([evalKegR(u) + L.bandProtrude, u * L.H]);
  }
  bandPairs.push(
    [evalKegR(bandU1) - 0.006 * S, bandU1 * L.H],
    [evalKegR(bandU0) - 0.006 * S, bandU0 * L.H]
  );
  const bandGeo = makeLatheProfile(bandPairs, radialSeg, null, 32);
  const bilgeBandMesh = markNamedPart(makeMesh('keg_hazard_band', bandGeo, matBand));
  animGroup.add(bilgeBandMesh);
  bandGeo.dispose();

  // Subtle coopered stave seam ribs (12 staves around outer perimeter, embedded into hull)
  const staveCount = 12;
  const ribPts = [];
  for (let s = 0; s <= 8; s++) {
    const u = 0.06 + (s / 8) * 0.88;
    ribPts.push([0, u * L.H, evalKegR(u) - 0.002 * S]);
  }
  const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, 8, 5, { profile: 'd_trim', normalHint: [0, 0, 1] });
  for (let i = 0; i < staveCount; i++) {
    const ang = ((i + 0.5) / staveCount) * Math.PI * 2;
    const rib = makeMesh(`keg_stave_seam_${i + 1}`, ribGeo, matWoodDark);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Top recessed lid carpentry (3 beveled oak planks + 2 cross-cleats for rich top-down detail)
  const lidInnerR = L.rEnd - 0.030 * S;
  const plankSpecs = [
    { z: -0.105 * S, w: lidInnerR * 1.56, d: 0.095 * S },
    { z: 0, w: lidInnerR * 1.88, d: 0.102 * S },
    { z: 0.105 * S, w: lidInnerR * 1.56, d: 0.095 * S }
  ];
  for (const [pIdx, ps] of plankSpecs.entries()) {
    const pGeo = makeRoundedBox(ps.w, L.lidPlankH, ps.d, 0.004 * S, 1, 2.5);
    const pMesh = makeMesh(`keg_lid_plank_${pIdx + 1}`, pGeo, pIdx === 1 ? matWood : matWoodDark);
    pMesh.position.set(0, L.lidFloorY + L.lidPlankH * 0.5, ps.z);
    pMesh.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(pMesh);
    pGeo.dispose();
  }
  const cleatGeo = makeRoundedBox(lidInnerR * 1.48, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.6);
  for (const [cIdx, cz] of [-0.095 * S, 0.095 * S].entries()) {
    const cleat = makeMesh(`keg_lid_cleat_${cIdx + 1}`, cleatGeo, matWoodDark);
    cleat.position.set(0, L.lidFloorY + L.lidPlankH + 0.006 * S, cz);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // Forged iron hoops, blacksmith lap-joint clasps, and 1.5x chunky domed rivets
  const hoopLayouts = {
    2: [0.16, 0.84],
    3: [0.14, 0.30, 0.86],
    4: [0.13, 0.30, 0.70, 0.87]
  };
  const hoopFracs = hoopLayouts[L.hoopCount] || hoopLayouts[4];
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  const rivetsPerHoop = 8;

  for (const [hIdx, uMid] of hoopFracs.entries()) {
    const du = (L.hoopH * 0.5) / L.H;
    const u0 = Math.max(0.03, uMid - du);
    const u1 = Math.min(0.97, uMid + du);
    const rBot = evalKegR(u0);
    const rTop = evalKegR(u1);
    const rMid = evalKegR(uMid);
    const yBot = u0 * L.H;
    const yTop = u1 * L.H;
    const bev = 0.005 * S;

    const hoopPairs = [
      [rBot - 0.008 * S, yBot],
      [rBot + L.hoopThick - bev, yBot],
      [rBot + L.hoopThick, yBot + bev],
      [rTop + L.hoopThick, yTop - bev],
      [rTop + L.hoopThick - bev, yTop],
      [rTop - 0.008 * S, yTop],
      [rBot - 0.008 * S, yBot]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPairs, radialSeg, null, 28));
    const hoopMesh = markNamedPart(makeMesh(`keg_iron_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    // Blacksmith riveted lap-joint clasp on back-left / back-right alternating for back_34 interest
    const claspAng = Math.PI + (hIdx % 2 === 0 ? 0.36 : -0.36);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.hoopH + 0.010 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    const clasp = makeMesh(`keg_hoop_clasp_${hIdx + 1}`, claspGeo, matIron);
    const rClasp = rMid + L.hoopThick + 0.002 * S;
    clasp.position.set(Math.sin(claspAng) * rClasp, uMid * L.H, Math.cos(claspAng) * rClasp);
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);
    claspGeo.dispose();

    for (let rIdx = 0; rIdx < rivetsPerHoop; rIdx++) {
      const rAng = ((rIdx + 0.5) / rivetsPerHoop) * Math.PI * 2;
      const rDist = rMid + L.hoopThick + 0.002 * S;
      const rivet = makeMesh(`keg_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, rIdx % 2 === 0 ? matBrass : matIron);
      rivet.position.set(Math.sin(rAng) * rDist, uMid * L.H, Math.cos(rAng) * rDist);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // Top brass bung collar + cork bung plug + S-curved braided fuse + glowing ember tip
  const bungBaseY = L.lidFloorY + L.lidPlankH;
  const collarPairs = [
    [0, 0],
    [L.rBung + 0.018 * S, 0],
    [L.rBung + 0.016 * S, 0.016 * S],
    [L.rBung + 0.004 * S, 0.022 * S],
    [0, 0.022 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarPairs, 16, null, 30));
  const topCollar = markNamedPart(makeMesh('keg_top_bung_collar', collarGeo, matBrass));
  topCollar.position.set(L.bungX, bungBaseY - 0.004 * S, L.bungZ);
  animGroup.add(topCollar);
  collarGeo.dispose();

  const corkPairs = [
    [0, 0],
    [L.rBung * 0.88, 0],
    [L.rBung * 1.04, 0.044 * S],
    [L.rBung * 0.90, 0.052 * S],
    [0, 0.052 * S]
  ];
  const corkGeo = makeLatheProfile(corkPairs, 14, null, 32);
  const topCork = markNamedPart(makeMesh('keg_top_bung_cork', corkGeo, matCork));
  topCork.position.set(L.bungX, bungBaseY + 0.012 * S, L.bungZ);
  topCork.rotation.set(0.05, 0.2, -0.06);
  animGroup.add(topCork);

  // Braided fuse curling from top cork bung over the rim
  const fusePts = [
    [L.bungX, bungBaseY + 0.050 * S, L.bungZ],
    [L.bungX - 0.025 * S, L.H + 0.072 * S, L.bungZ + 0.028 * S],
    [-0.032 * S, L.H + 0.132 * S, 0.095 * S],
    [-0.088 * S, L.H + 0.140 * S, 0.132 * S],
    [L.fuseTipX, L.fuseTipY, L.fuseTipZ]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 18, 8, { profile: 'round' });
  const fuseMesh = markNamedPart(makeMesh('keg_braided_fuse', fuseGeo, matRope));
  animGroup.add(fuseMesh);
  fuseGeo.dispose();

  const charCollarGeo = new THREE.CylinderGeometry(0.0125 * S, 0.0115 * S, 0.018 * S, 8);
  const charCollar = makeMesh('keg_fuse_char_collar', charCollarGeo, matIron);
  charCollar.position.set(L.fuseTipX + 0.008 * S, L.fuseTipY + 0.006 * S, L.fuseTipZ - 0.008 * S);
  charCollar.rotation.set(0.6, 0.3, 0.7);
  animGroup.add(charCollar);
  charCollarGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 1)));
  const emberMesh = markNamedPart(makeMesh('keg_fuse_ember_core', emberGeo, matEmber, false));
  emberMesh.position.set(L.fuseTipX, L.fuseTipY, L.fuseTipZ);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const sparkMesh = makeMesh('keg_fuse_spark_tip', sparkGeo, matSpark, false);
  sparkMesh.position.set(L.fuseTipX - 0.012 * S, L.fuseTipY + 0.014 * S, L.fuseTipZ + 0.010 * S);
  sparkMesh.rotation.set(0.4, 0.8, 0.2);
  animGroup.add(sparkMesh);
  sparkGeo.dispose();

  // Rear-lower pouring tap bung (back_34 storytelling detail)
  const tapU = 0.21;
  const tapAng = -Math.PI * 0.78;
  const rTap = evalKegR(tapU);
  const tapCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.018 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
  ], 14, null, 30));
  const tapCollar = makeMesh('keg_rear_tap_collar', tapCollarGeo, matBrass);
  tapCollar.position.set(Math.sin(tapAng) * (rTap - 0.006 * S), tapU * L.H, Math.cos(tapAng) * (rTap - 0.006 * S));
  tapCollar.rotation.set(0, tapAng, 0);
  tapCollar.rotateX(Math.PI * 0.5);
  animGroup.add(tapCollar);
  tapCollarGeo.dispose();

  const tapCork = makeMesh('keg_rear_tap_cork', corkGeo, matCork);
  tapCork.scale.set(0.68, 0.72, 0.68);
  tapCork.position.set(Math.sin(tapAng) * (rTap + 0.008 * S), tapU * L.H, Math.cos(tapAng) * (rTap + 0.008 * S));
  tapCork.rotation.set(0, tapAng, 0);
  tapCork.rotateX(Math.PI * 0.5);
  animGroup.add(tapCork);
  corkGeo.dispose();

  // Optional forged eye-brackets, draped rope carry handles, and asymmetric spare fuse coil
  if (L.hasRopeHandles) {
    const rHandleHost = evalKegR(L.handleU);
    const handleY = L.handleU * L.H;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.078 * S, 0.006 * S, 1, 2.8));
    const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const ringGeo = new THREE.TorusGeometry(0.028 * S, 0.0085 * S, 8, 14);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const plate = markNamedPart(makeMesh(`keg_handle_plate_${sideTag}`, plateGeo, matIron));
      plate.position.set(sx * (rHandleHost - 0.002 * S), handleY, 0);
      animGroup.add(plate);

      for (const [bIdx, by] of [-0.030 * S, 0.030 * S].entries()) {
        const bolt = makeMesh(`keg_handle_bolt_${sideTag}_${bIdx + 1}`, boltGeo, matBrass);
        bolt.position.set(sx * (rHandleHost + 0.011 * S), handleY + by, 0);
        animGroup.add(bolt);
      }

      const ring = makeMesh(`keg_handle_ring_${sideTag}`, ringGeo, matIron);
      ring.position.set(sx * (rHandleHost + 0.020 * S), handleY, 0);
      ring.rotation.y = Math.PI * 0.5;
      animGroup.add(ring);

      const ropeLoopPts = [
        [sx * (rHandleHost + 0.022 * S), handleY - 0.018 * S, -0.022 * S],
        [sx * (rHandleHost + 0.044 * S), handleY - 0.068 * S, -0.056 * S],
        [sx * (rHandleHost + 0.052 * S), handleY - 0.104 * S, 0],
        [sx * (rHandleHost + 0.044 * S), handleY - 0.068 * S, 0.056 * S],
        [sx * (rHandleHost + 0.022 * S), handleY - 0.018 * S, 0.022 * S]
      ];
      const ropeGeo = makeTaperedTube(ropeLoopPts, L.rRope, 14, 8, { profile: 'round' });
      const ropeMesh = markNamedPart(makeMesh(`keg_rope_handle_${sideTag}`, ropeGeo, matRope));
      animGroup.add(ropeMesh);
      ropeGeo.dispose();
    }

    // Asymmetric hero detail: spare coiled fuse lashed to left (+X) handle ring
    const coilGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 16);
    const coilMesh = markNamedPart(makeMesh('keg_spare_fuse_coil', coilGeo, matRope));
    coilMesh.position.set(rHandleHost + 0.034 * S, handleY - 0.056 * S, 0.068 * S);
    coilMesh.rotation.set(0.18, Math.PI * 0.42, 0.14);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const coilTieGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const coilTie = makeMesh('keg_spare_coil_strap', coilTieGeo, matIron);
    coilTie.position.set(rHandleHost + 0.030 * S, handleY - 0.016 * S, 0.058 * S);
    coilTie.rotation.set(0.4, 0.3, 0.2);
    animGroup.add(coilTie);
    coilTieGeo.dispose();

    plateGeo.dispose();
    boltGeo.dispose();
    ringGeo.dispose();
  }

  // Front circular hazard stencil decal (conformed to bilge band)
  const matFrontStencil = makeCanvasDecal('mat_keg_hazard_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2A1D16';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F5DFB0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized powder flame emblem
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.18);
    ctx2d.quadraticCurveTo(cx + w * 0.15, h * 0.34, cx + w * 0.09, h * 0.50);
    ctx2d.quadraticCurveTo(cx, h * 0.56, cx - w * 0.09, h * 0.50);
    ctx2d.quadraticCurveTo(cx - w * 0.15, h * 0.34, cx, h * 0.18);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.beginPath();
    ctx2d.arc(cx, h * 0.42, w * 0.045, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POWDER', cx, h * 0.72, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.05 });

  mountSurfaceDecal('keg_front_hazard_stencil', bilgeBandMesh, matFrontStencil, [L.decalSize, L.decalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Rear stencil lot marking for back_34 authenticity
  const matRearStencil = makeCanvasDecal('mat_keg_lot_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(34, 24, 18, 0.86)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#E8D5A7';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT-09', w * 0.5, h * 0.38, w * 0.78);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('KEEP DRY', w * 0.5, h * 0.72, w * 0.78);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.04 });

  mountSurfaceDecal('keg_rear_lot_stencil', bilgeBandMesh, matRearStencil, [0.21 * S, 0.098 * S], {
    face: '-z',
    shape: 'rect',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.H, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_fuse_fx', animGroup, [L.fuseTipX, L.fuseTipY, L.fuseTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_keg_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}