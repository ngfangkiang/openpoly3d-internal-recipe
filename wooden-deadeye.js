// Asset: wooden_deadeye | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime hardwood rigging deadeye block with grooved score, 3 ferruled lanyard holes, iron strop, chainplate plinth, coiled hemp lanyard, and optional brass rigging lantern.

export const meta = {
  id: 'wooden_deadeye',
  name: 'Wooden Deadeye',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'nautical_rigging', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['maritime', 'nautical', 'deadeye', 'rigging', 'ship', 'wooden', 'dock', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top forged iron shroud bail for attaching upper rigging lines or hanging props',
    slot_1: 'Channel timber deck slot next to the deadeye for tools, coils, or small nautical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'tarred_hull', 'brass_admiral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    discDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    hasLanyardRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRiggingLantern: {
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
      label: 'Weathered Oak Deadeye',
      values: { colorway: 'weathered_oak', accentColor: '', discDiameter: 0.44, hasLanyardRope: true, hasRiggingLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tarred Block',
      values: { colorway: 'tarred_hull', accentColor: '', discDiameter: 0.34, hasLanyardRope: false, hasRiggingLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Admiral Deadeye',
      values: { colorway: 'brass_admiral', accentColor: '', discDiameter: 0.58, hasLanyardRope: true, hasRiggingLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Rigging',
      values: { colorway: 'tarred_hull', accentColor: '#FF9E2C', discDiameter: 0.46, hasLanyardRope: true, hasRiggingLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Eye Brass Block',
      values: { colorway: 'brass_admiral', accentColor: '#00E5FF', discDiameter: 0.50, hasLanyardRope: false, hasRiggingLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_pulley_block',
    'coiled_mooring_rope',
    'brass_ship_lantern',
    'dock_cleat_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'tarred_hull', 'brass_admiral'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const discDiameter = clamp(options.discDiameter, 0.34, 0.58, 0.44);
  const hasLanyardRope = options.hasLanyardRope !== undefined ? Boolean(options.hasLanyardRope) : true;
  const hasRiggingLantern = options.hasRiggingLantern !== undefined ? Boolean(options.hasRiggingLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, discDiameter, hasLanyardRope, hasRiggingLantern, nightMode, scale: scaleVal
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
    weathered_oak: { wood: '#9C6B3F', plinth: '#6E4726', rope: '#D5B88B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    tarred_hull:   { wood: '#5B422E', plinth: '#3E2D20', rope: '#B89F74', iron: '#2C323B', brass: '#B88D44', glow: '#FF9E2C' },
    brass_admiral: { wood: '#884E2B', plinth: '#5C341B', rope: '#E2C89C', iron: '#444D5A', brass: '#E6B84C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDisc = discDiameter * 0.5 * S;
  const discThick = discDiameter * 0.34 * S;
  const rCore = rDisc * 0.88;
  const tCore = discThick * 0.46;
  const tCheek = discThick * 0.29;
  const cheekZ = tCore * 0.5 + tCheek * 0.5 - 0.003 * S;
  const rHoleOrbit = rDisc * 0.42;
  const rHole = rDisc * 0.165;
  const rStrop = rDisc * 0.945;
  const rStropTube = discThick * 0.145;
  const plinthW = Math.max(rDisc * 3.10, 0.66 * S);
  const plinthH = 0.105 * S;
  const plinthD = Math.max(discThick * 2.35, 0.34 * S);
  const shackleY = plinthH + 0.092 * S;
  const discCenterY = shackleY + 0.095 * S + rDisc;
  const topBailY = discCenterY + rDisc + 0.052 * S;
  const rRope = rHole * 0.45;
  const rLantern = 0.052 * S;
  const lanternX = plinthW * 0.39;
  const lanternY = discCenterY - rDisc * 0.22;

  const L = strictLayout({
    S, rDisc, discThick, rCore, tCore, tCheek, cheekZ,
    rHoleOrbit, rHole, rStrop, rStropTube,
    plinthW, plinthH, plinthD, shackleY, discCenterY, topBailY,
    rRope, rLantern, lanternX, lanternY,
    hasLanyardRope, hasRiggingLantern
  });

  const matWood = makeMat('mat_deadeye_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_channel_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_nautical_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_deadeye_wood) matByName.mat_deadeye_wood.color.set(p.wood);
    if (matByName.mat_channel_plinth) matByName.mat_channel_plinth.color.set(p.plinth);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_nautical_brass) matByName.mat_nautical_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, 2.35, 0.96);
  const plinthMesh = markNamedPart(makeMesh('channel_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.plinthH + 0.008 * S, 0.058 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bracket = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.plinthH * 0.5 + 0.002 * S, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.plinthH + 0.007 * S, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  cornerBracketGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.14 * S, 0.006 * S, 1, 2.6));
  const basePlate = markNamedPart(makeMesh('chainplate_base', basePlateGeo, matIron));
  basePlate.position.set(0, L.plinthH + 0.006 * S, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`chainplate_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * 0.062 * S, L.plinthH + 0.019 * S, sz * 0.042 * S);
      animGroup.add(bolt);
    }
  }
  rivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.028 * S, 0.095 * S], [0, 0.112 * S], [-0.028 * S, 0.095 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`chainplate_lug_${tag}`, lugGeo, matIron);
    lug.position.set(sx * 0.034 * S, L.plinthH + 0.004 * S, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.115 * S, lodSeg(12, 8));
  pinGeo.rotateZ(Math.PI * 0.5);
  const shacklePin = markNamedPart(makeMesh('shackle_pin', pinGeo, matBrass));
  shacklePin.position.set(0, L.shackleY, 0);
  animGroup.add(shacklePin);
  pinGeo.dispose();

  const shacklePts = [];
  const shackleSeg = 14;
  for (let i = 0; i <= shackleSeg; i++) {
    const t = i / shackleSeg;
    const ang = -Math.PI * 0.15 + t * Math.PI * 1.30;
    shacklePts.push([
      0,
      L.shackleY + 0.056 * S - Math.cos(ang) * 0.062 * S,
      Math.sin(ang) * 0.038 * S
    ]);
  }
  const shackleGeo = makeTaperedTube(shacklePts, 0.015 * S, lodSeg(16, 10), lodSeg(10, 6), { profile: 'round' });
  const shackleBow = markNamedPart(makeMesh('shackle_bow', shackleGeo, matIron));
  animGroup.add(shackleBow);
  shackleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, L.discThick * 0.62, 0.012 * S, 2, 2.4));
  const stropCollar = markNamedPart(makeMesh('strop_collar', collarGeo, matIron));
  stropCollar.position.set(0, L.discCenterY - L.rDisc - 0.022 * S, 0);
  animGroup.add(stropCollar);
  collarGeo.dispose();

  const collarBoltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.116 * S, lodSeg(10, 6));
  collarBoltGeo.rotateZ(Math.PI * 0.5);
  const stropBolt = makeMesh('strop_collar_bolt', collarBoltGeo, matBrass);
  stropBolt.position.set(0, L.discCenterY - L.rDisc - 0.024 * S, 0);
  animGroup.add(stropBolt);
  collarBoltGeo.dispose();

  const holeAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
  const holeCenters = holeAngles.map((a) => [Math.cos(a) * L.rHoleOrbit, Math.sin(a) * L.rHoleOrbit]);

  const outerSeg = lodSeg(32, 20);
  const holeSeg = lodSeg(16, 10);
  const buildCirclePts = (rad, cx, cy, segs, cw) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const ang = (cw ? -1 : 1) * (i / segs) * Math.PI * 2;
      pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
    }
    return pts;
  };

  const coreOuterPts = buildCirclePts(L.rCore, 0, 0, outerSeg, false);
  const coreHoles = holeCenters.map(([hx, hy]) => buildCirclePts(L.rHole + 0.002 * S, hx, hy, holeSeg, true));
  const coreGeo = makeBeveledExtrude(coreOuterPts, L.tCore, 0.005 * S, {
    axis: 'z', holes: coreHoles, bevelSegments: 1, smoothBevel: true
  });
  const deadeyeCore = markNamedPart(makeMesh('deadeye_core', coreGeo, matWood));
  deadeyeCore.position.set(0, L.discCenterY, 0);
  animGroup.add(deadeyeCore);
  coreGeo.dispose();

  const cheekOuterPts = buildCirclePts(L.rDisc, 0, 0, outerSeg, false);
  const cheekHoles = holeCenters.map(([hx, hy]) => buildCirclePts(L.rHole, hx, hy, holeSeg, true));
  const cheekGeo = makeBeveledExtrude(cheekOuterPts, L.tCheek, 0.014 * S, {
    axis: 'z', holes: cheekHoles, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
  });
  const cheekFront = markNamedPart(makeMesh('deadeye_cheek_front', cheekGeo, matWood));
  cheekFront.position.set(0, L.discCenterY, L.cheekZ);
  animGroup.add(cheekFront);

  const cheekRear = markNamedPart(makeMesh('deadeye_cheek_rear', cheekGeo, matWood));
  cheekRear.position.set(0, L.discCenterY, -L.cheekZ);
  animGroup.add(cheekRear);
  cheekGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(L.rHole + 0.004 * S, 0.0085 * S, lodSeg(8, 6), lodSeg(16, 10));
  for (const [hi, [hx, hy]] of holeCenters.entries()) {
    for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
      const ferrule = makeMesh(`deadeye_ferrule_${hi + 1}_${sideTag}`, ferruleGeo, matBrass);
      ferrule.position.set(hx, L.discCenterY + hy, sz * (L.cheekZ + L.tCheek * 0.5 + 0.002 * S));
      animGroup.add(ferrule);
    }
  }
  ferruleGeo.dispose();

  const stropPts = [];
  const stropSeg = lodSeg(32, 20);
  for (let i = 0; i < stropSeg; i++) {
    const ang = (i / stropSeg) * Math.PI * 2;
    stropPts.push([Math.cos(ang) * L.rStrop, L.discCenterY + Math.sin(ang) * L.rStrop, 0]);
  }
  const stropGeo = makeTaperedTube(stropPts, L.rStropTube, stropSeg, lodSeg(10, 6), {
    closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 0, 1]
  });
  const stropMesh = markNamedPart(makeMesh('deadeye_iron_strop', stropGeo, matIron));
  animGroup.add(stropMesh);
  stropGeo.dispose();

  const bailPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = -Math.PI * 0.65 + t * Math.PI * 1.30;
    bailPts.push([Math.sin(ang) * 0.044 * S, L.discCenterY + L.rDisc + 0.030 * S + Math.cos(ang) * 0.042 * S, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.013 * S, lodSeg(16, 10), lodSeg(8, 6), { profile: 'round' });
  const topBail = markNamedPart(makeMesh('shroud_top_bail', bailGeo, matIron));
  animGroup.add(topBail);
  bailGeo.dispose();

  const seizingGeo = new THREE.TorusGeometry(0.032 * S, 0.011 * S, 8, 14);
  seizingGeo.rotateX(Math.PI * 0.5);
  const topSeizing = makeMesh('shroud_top_seizing', seizingGeo, matRope);
  topSeizing.position.set(0, L.discCenterY + L.rDisc + 0.006 * S, 0);
  animGroup.add(topSeizing);
  seizingGeo.dispose();

  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, 0.11 * S, 0.007 * S, 1, 2.6));
  const cleatX = -L.plinthW * 0.37;
  const cleatBase = markNamedPart(makeMesh('deck_horn_cleat_base', cleatBaseGeo, matIron));
  cleatBase.position.set(cleatX, L.plinthH + 0.012 * S, -L.plinthD * 0.18);
  cleatBase.rotation.y = 0.08 + (rand() - 0.5) * 0.04;
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornPts = [
    [cleatX - 0.012 * S, L.plinthH + 0.042 * S, -L.plinthD * 0.18 - 0.095 * S],
    [cleatX - 0.004 * S, L.plinthH + 0.038 * S, -L.plinthD * 0.18 - 0.035 * S],
    [cleatX + 0.004 * S, L.plinthH + 0.038 * S, -L.plinthD * 0.18 + 0.035 * S],
    [cleatX + 0.012 * S, L.plinthH + 0.042 * S, -L.plinthD * 0.18 + 0.095 * S]
  ];
  const cleatHornGeo = makeTaperedTube(cleatHornPts, [0.008 * S, 0.016 * S, 0.016 * S, 0.008 * S], 12, 8, { profile: 'round' });
  const cleatHorn = makeMesh('deck_horn_cleat_arms', cleatHornGeo, matBrass);
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  if (L.hasLanyardRope) {
    const [hTR, hTL, hBot] = holeCenters;
    const zOut = L.discThick * 0.5 + L.rRope * 1.15;

    const pass1Pts = [
      [-L.plinthW * 0.30, L.plinthH + L.rRope * 1.1, L.plinthD * 0.16],
      [hBot[0] - 0.05 * S, L.discCenterY + hBot[1] - 0.04 * S, zOut * 1.25],
      [hBot[0], L.discCenterY + hBot[1], zOut * 0.6],
      [hBot[0], L.discCenterY + hBot[1], -zOut * 0.6],
      [hTL[0] - 0.015 * S, L.discCenterY + hTL[1], -zOut * 1.15],
      [hTL[0], L.discCenterY + hTL[1], -zOut * 0.4],
      [hTL[0], L.discCenterY + hTL[1], zOut * 0.6]
    ];
    const pass1Geo = makeTaperedTube(pass1Pts, L.rRope, lodSeg(24, 14), lodSeg(8, 6), { profile: 'round' });
    const lanyardPass1 = markNamedPart(makeMesh('lanyard_rope_pass_1', pass1Geo, matRope));
    animGroup.add(lanyardPass1);
    pass1Geo.dispose();

    const pass2Pts = [
      [hTL[0], L.discCenterY + hTL[1], zOut * 0.55],
      [0, L.discCenterY + hTL[1] + 0.045 * S, zOut * 1.18],
      [hTR[0], L.discCenterY + hTR[1], zOut * 0.55],
      [hTR[0], L.discCenterY + hTR[1], -zOut * 0.65],
      [hTR[0] + 0.04 * S, L.discCenterY + hTR[1] - 0.08 * S, -zOut * 1.12],
      [hBot[0] + 0.025 * S, L.discCenterY + hBot[1] - 0.02 * S, -zOut * 0.95],
      [hBot[0] + 0.06 * S, L.shackleY + 0.03 * S, -L.plinthD * 0.12]
    ];
    const pass2Geo = makeTaperedTube(pass2Pts, L.rRope, lodSeg(24, 14), lodSeg(8, 6), { profile: 'round' });
    const lanyardPass2 = markNamedPart(makeMesh('lanyard_rope_pass_2', pass2Geo, matRope));
    animGroup.add(lanyardPass2);
    pass2Geo.dispose();

    const coilCenterX = -L.plinthW * 0.30;
    const coilCenterZ = L.plinthD * 0.16;
    const coilPts = [];
    const coilSteps = lodSeg(36, 22);
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const ang = t * Math.PI * 2 * 2.4;
      const rSpiral = (0.028 + t * 0.056) * S;
      const yLift = L.plinthH + L.rRope * 0.85 + Math.sin(t * Math.PI) * L.rRope * 0.45;
      coilPts.push([
        coilCenterX + Math.cos(ang) * rSpiral,
        yLift,
        coilCenterZ + Math.sin(ang) * rSpiral * 0.88
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.92, coilSteps, lodSeg(8, 6), { profile: 'round' });
    const ropeCoil = markNamedPart(makeMesh('lanyard_deck_coil', coilGeo, matRope));
    animGroup.add(ropeCoil);
    coilGeo.dispose();

    const knotGeo = new THREE.SphereGeometry(L.rRope * 1.45, 8, 6);
    const stopKnot = makeMesh('lanyard_stopper_knot', knotGeo, matRope);
    stopKnot.position.set(hBot[0] + 0.062 * S, L.shackleY + 0.026 * S, -L.plinthD * 0.12);
    animGroup.add(stopKnot);
    knotGeo.dispose();
  }

  if (L.hasRiggingLantern) {
    const stanchionBaseGeo = new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.024 * S, 10);
    const stanchionBase = makeMesh('lantern_stanchion_base', stanchionBaseGeo, matIron);
    stanchionBase.position.set(L.plinthW * 0.36, L.plinthH + 0.008 * S, 0);
    animGroup.add(stanchionBase);
    stanchionBaseGeo.dispose();

    const hookY = L.lanternY + 0.105 * S;
    const armPts = [
      [L.plinthW * 0.36, L.plinthH + 0.005 * S, 0],
      [L.plinthW * 0.38, L.plinthH + (hookY - L.plinthH) * 0.55, 0],
      [L.lanternX + 0.035 * S, hookY + 0.028 * S, 0],
      [L.lanternX, hookY + 0.012 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8, { profile: 'round' });
    const stanchionArm = markNamedPart(makeMesh('lantern_stanchion_arm', armGeo, matIron));
    animGroup.add(stanchionArm);
    armGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, -0.024 * S], [L.rLantern * 0.92, -0.024 * S], [L.rLantern * 1.05, -0.010 * S],
      [L.rLantern * 0.88, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(14, 10));
    const lanternBase = markNamedPart(makeMesh('rigging_lantern_base', lBaseGeo, matBrass));
    lanternBase.position.set(L.lanternX, L.lanternY - 0.032 * S, 0);
    animGroup.add(lanternBase);
    lBaseGeo.dispose();

    const lDomeGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.08, 0], [L.rLantern * 0.82, 0.026 * S],
      [L.rLantern * 0.42, 0.044 * S], [L.rLantern * 0.48, 0.056 * S], [0, 0.058 * S]
    ], lodSeg(14, 10));
    const lanternDome = markNamedPart(makeMesh('rigging_lantern_cap', lDomeGeo, matBrass));
    lanternDome.position.set(L.lanternX, L.lanternY + 0.038 * S, 0);
    animGroup.add(lanternDome);
    lDomeGeo.dispose();

    const lRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 10);
    const lanternRing = makeMesh('rigging_lantern_ring', lRingGeo, matBrass);
    lanternRing.position.set(L.lanternX, L.lanternY + 0.102 * S, 0);
    animGroup.add(lanternRing);
    lRingGeo.dispose();

    const globeGeo = new THREE.CylinderGeometry(L.rLantern * 0.74, L.rLantern * 0.70, 0.078 * S, lodSeg(14, 10));
    const lanternGlobe = markNamedPart(makeMesh('rigging_lantern_glass', globeGeo, matGlass, false));
    lanternGlobe.position.set(L.lanternX, L.lanternY + 0.004 * S, 0);
    animGroup.add(lanternGlobe);
    globeGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.020 * S], [L.rLantern * 0.28, -0.012 * S], [L.rLantern * 0.34, 0.004 * S],
      [L.rLantern * 0.18, 0.022 * S], [0, 0.032 * S]
    ], 10);
    const lanternFlame = markNamedPart(makeMesh('rigging_lantern_flame', flameGeo, matGlow, false));
    lanternFlame.position.set(L.lanternX, L.lanternY + 0.002 * S, 0);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = L.lanternX + Math.cos(ang) * L.rLantern * 0.88;
      const gz = Math.sin(ang) * L.rLantern * 0.88;
      makeStrutBetween(
        `lantern_guard_${gi + 1}`,
        [gx, L.lanternY - 0.036 * S, gz],
        [gx, L.lanternY + 0.044 * S, gz],
        0.0045 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const matMedallionDecal = makeCanvasDecal('mat_deadeye_medallion', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#3E2B16',
      primaryColor: '#D4A24C',
      accentColor: '#F5E1B8',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

  const medallionDiam = L.rDisc * 0.34;
  mountSurfaceDecal('deadeye_center_medallion', cheekFront, matMedallionDecal, [medallionDiam, medallionDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matPlaqueDecal = makeCanvasDecal('mat_shipyard_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6C687';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RIG NO. 7', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.30 });

  mountSurfaceDecal('plinth_rear_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.068 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, L.topBailY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.30, L.plinthH, L.plinthD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, basePlate], {
    name: 'col_deadeye_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deadeyeCore, cheekFront, cheekRear, stropMesh], {
    name: 'col_deadeye_disc',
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