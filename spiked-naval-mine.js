// Asset: spiked_naval_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Moored naval contact mine with Hertz horns, bolted equatorial flange, hinged top detonator hatch, arming lever, and seabed sinker.
export const meta = {
  id: 'spiked_naval_mine',
  name: 'Spiked Naval Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'hazard_trigger', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['naval', 'mine', 'hazard', 'trigger', 'trap', 'industrial', 'maritime', 'explosive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top detonator bay for fuse core upgrades or status VFX',
    top_stack: 'Top of arming hatch for status beacon or warning buoy attachment',
    slot_1: 'Front hull hazard anchor for proximity alert or blast VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_iron',
      options: ['naval_iron', 'depth_olive', 'rusted_salvage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    hornPairs: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 4,
      max: 7,
      step: 1
    },
    hasAnchorChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Moored Naval Mine',
      values: { colorway: 'naval_iron', accentColor: '', scale: 1.0, hornPairs: 5, hasAnchorChain: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Seabed Mine',
      values: { colorway: 'depth_olive', accentColor: '', scale: 0.75, hornPairs: 4, hasAnchorChain: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Salvage Mine',
      values: { colorway: 'rusted_salvage', accentColor: '', scale: 1.3, hornPairs: 7, hasAnchorChain: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Armed Night Beacon',
      values: { colorway: 'naval_iron', accentColor: '#FF3B4E', scale: 1.05, hornPairs: 6, hasAnchorChain: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Deck-Mounted Mine',
      values: { colorway: 'rusted_salvage', accentColor: '#FF9E2C', scale: 1.1, hornPairs: 6, hasAnchorChain: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'rusty_anchor_winch',
    'maritime_warning_buoy',
    'depth_charge_rack',
    'naval_torpedo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_iron', 'depth_olive', 'rusted_salvage'], 'naval_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const hornPairs = clampInt(options.hornPairs, 4, 7, 5);
  const hasAnchorChain = options.hasAnchorChain !== undefined ? Boolean(options.hasAnchorChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hornPairs, hasAnchorChain, openAmount, nightMode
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
    naval_iron:     { hull: '#3B4552', flange: '#29313B', brass: '#D4A24C', rubber: '#23272D', sinker: '#6A727C', core: '#FF3B4E', glass: '#FF8A75' },
    depth_olive:    { hull: '#495845', flange: '#30392E', brass: '#C8A355', rubber: '#252924', sinker: '#6E746C', core: '#FF9E2C', glass: '#FFD180' },
    rusted_salvage: { hull: '#6E4235', flange: '#3E2D28', brass: '#B88944', rubber: '#2B2523', sinker: '#78716A', core: '#00E5FF', glass: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_iron;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rMine = 0.46 * S;
  const rFlange = rMine + 0.044 * S;
  const flangeH = 0.068 * S;
  const rSinker = 0.34 * S;
  const sinkerH = 0.20 * S;
  const rChainLink = 0.044 * S;
  const rChainTube = 0.013 * S;
  const chainLinkPitch = 0.060 * S;
  const chainLinkCount = 6;
  const chainSpan = (chainLinkCount - 1) * chainLinkPitch;
  const mineY = hasAnchorChain
    ? sinkerH + 0.042 * S + chainSpan + 0.036 * S + rMine
    : sinkerH + 0.055 * S + rMine;
  const rHatch = 0.165 * S;
  const hatchBaseY = mineY + rMine * 0.87;
  const hatchH = 0.052 * S;
  const bayCenterY = hatchBaseY + 0.015 * S;
  const hornLen = 0.195 * S;
  const rHornBase = 0.056 * S;
  const rBeacon = 0.048 * S;
  const rValve = 0.095 * S;

  const L = strictLayout({
    S, rMine, rFlange, flangeH, rSinker, sinkerH,
    rChainLink, rChainTube, chainLinkPitch, chainLinkCount, chainSpan,
    mineY, rHatch, hatchBaseY, hatchH, bayCenterY, hornLen, rHornBase, rBeacon, rValve
  });

  const matHull = makeMat('mat_mine_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.56,
    metalness: 0.38,
    hdrMetalness: 0.70,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFlange = makeMat('mat_mine_flange', 'secondary_trim', {
    color: pal.flange,
    roughness: 0.40,
    metalness: 0.48,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_mine_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSinker = makeMat('mat_mine_sinker', 'stone_mineral', {
    color: pal.sinker,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matCore = makeMat('mat_mine_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_iron;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_mine_hull) matByName.mat_mine_hull.color.set(p.hull);
    if (matByName.mat_mine_flange) matByName.mat_mine_flange.color.set(p.flange);
    if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
    if (matByName.mat_mine_rubber) matByName.mat_mine_rubber.color.set(p.rubber);
    if (matByName.mat_mine_sinker) matByName.mat_mine_sinker.color.set(p.sinker);
    if (matByName.mat_mine_glass) matByName.mat_mine_glass.color.set(p.glass);
    if (matByName.mat_mine_core) {
      matByName.mat_mine_core.color.set(cHex);
      setDayEmissive(matByName.mat_mine_core, cHex, 0.22);
      setNightEmissive(matByName.mat_mine_core, cHex, 1.45);
    }
  });

  const sinkerProfile = [
    [0, 0],
    [L.rSinker * 1.04, 0],
    [L.rSinker * 1.04, L.sinkerH * 0.22],
    [L.rSinker * 0.94, L.sinkerH * 0.34],
    [L.rSinker * 0.86, L.sinkerH * 0.86],
    [L.rSinker * 0.72, L.sinkerH],
    [0, L.sinkerH]
  ];
  const sinkerGeo = bakeConvexEdgeHighlight(makeLatheProfile(sinkerProfile, 8, null, 35));
  const sinkerMesh = markNamedPart(makeMesh('mine_sinker_base', sinkerGeo, matSinker));
  animGroup.add(sinkerMesh);
  sinkerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.016 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const foot = makeMesh(`sinker_ballast_foot_${i + 1}`, footGeo, matFlange);
    foot.position.set(Math.cos(ang) * L.rSinker * 0.82, 0.04 * S, Math.sin(ang) * L.rSinker * 0.82);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  if (hasAnchorChain) {
    const shackleEyeGeo = new THREE.TorusGeometry(0.046 * S, 0.014 * S, 6, 12);
    const botEye = markNamedPart(makeMesh('sinker_mooring_eye', shackleEyeGeo, matFlange));
    botEye.position.set(0, L.sinkerH + 0.016 * S, 0);
    animGroup.add(botEye);

    const topEye = markNamedPart(makeMesh('hull_mooring_clevis', shackleEyeGeo, matFlange));
    topEye.position.set(0, L.mineY - L.rMine - 0.014 * S, 0);
    topEye.rotation.y = Math.PI * 0.5;
    animGroup.add(topEye);
    shackleEyeGeo.dispose();

    const clevisPinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.11 * S, 8);
    const botPin = makeMesh('sinker_shackle_pin', clevisPinGeo, matBrass);
    botPin.rotation.z = Math.PI * 0.5;
    botPin.position.set(0, L.sinkerH + 0.008 * S, 0);
    animGroup.add(botPin);
    clevisPinGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(L.rChainLink, L.rChainTube, 6, 12);
    linkGeo.scale(0.76, 1.0, 1.0);
    for (let li = 0; li < L.chainLinkCount; li++) {
      const link = makeMesh(`mooring_chain_link_${li + 1}`, linkGeo, li % 2 === 0 ? matFlange : matHull);
      link.position.set(0, L.sinkerH + 0.042 * S + li * L.chainLinkPitch, 0);
      link.rotation.y = (li % 2) * (Math.PI * 0.5);
      animGroup.add(link);
    }
    linkGeo.dispose();
  } else {
    const cradleProfile = [
      [0, 0],
      [L.rSinker * 0.72, 0],
      [L.rSinker * 0.72, 0.035 * S],
      [L.rSinker * 0.64, 0.135 * S],
      [L.rSinker * 0.54, 0.135 * S],
      [L.rSinker * 0.44, 0.055 * S],
      [0, 0.055 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile(cradleProfile, lodSeg(16, 10), null, 40));
    const cradle = markNamedPart(makeMesh('seabed_cradle_ring', cradleGeo, matFlange));
    cradle.position.set(0, L.sinkerH - 0.012 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = gi * Math.PI * 0.5;
      makeStrutBetween(
        `cradle_gusset_${gi + 1}`,
        [Math.cos(ang) * L.rSinker * 0.80, L.sinkerH - 0.02 * S, Math.sin(ang) * L.rSinker * 0.80],
        [Math.cos(ang) * L.rSinker * 0.58, L.sinkerH + 0.11 * S, Math.sin(ang) * L.rSinker * 0.58],
        [0.026 * S, 0.020 * S],
        matBrass,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const spherePts = [];
  const latSteps = 14;
  for (let i = 0; i <= latSteps; i++) {
    const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const r = Math.max(0, Math.cos(phi) * L.rMine);
    const y = Math.sin(phi) * L.rMine;
    spherePts.push([i === 0 || i === latSteps ? 0 : r, y]);
  }
  const hullGeo = makeLatheProfile(spherePts, lodSeg(22, 14), null, 60);
  const hullMesh = markNamedPart(makeMesh('mine_sphere_hull', hullGeo, matHull));
  hullMesh.position.set(0, L.mineY, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const flangePts = [
    [L.rMine * 0.94, -L.flangeH * 0.5],
    [L.rFlange, -L.flangeH * 0.42],
    [L.rFlange, L.flangeH * 0.42],
    [L.rMine * 0.94, L.flangeH * 0.5]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangePts, lodSeg(22, 14), null, 35));
  const flangeMesh = markNamedPart(makeMesh('mine_equatorial_flange', flangeGeo, matFlange));
  flangeMesh.position.set(0, L.mineY, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rFlange - 0.004 * S, 0.008 * S, 6, lodSeg(22, 14));
  const gasketTop = makeMesh('flange_gasket_top', gasketGeo, matRubber);
  gasketTop.rotation.x = Math.PI * 0.5;
  gasketTop.position.set(0, L.mineY + L.flangeH * 0.48, 0);
  animGroup.add(gasketTop);
  gasketGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, L.flangeH + 0.026 * S, 6);
  const boltCount = 12;
  for (let bi = 0; bi < boltCount; bi++) {
    const ang = (bi / boltCount) * Math.PI * 2;
    const bolt = makeMesh(`equator_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rFlange - 0.016 * S), L.mineY, Math.sin(ang) * (L.rFlange - 0.016 * S));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const hornPts = [
    [0, -0.025 * S],
    [L.rHornBase * 1.15, -0.025 * S],
    [L.rHornBase * 1.15, 0.022 * S],
    [L.rHornBase * 0.78, 0.036 * S],
    [L.rHornBase * 0.62, L.hornLen * 0.42],
    [L.rHornBase * 0.50, L.hornLen * 0.46],
    [L.rHornBase * 0.36, L.hornLen * 0.84],
    [L.rHornBase * 0.24, L.hornLen * 0.96],
    [0, L.hornLen]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile(hornPts, lodSeg(10, 8), null, 40));
  const hornCapGeo = new THREE.SphereGeometry(L.rHornBase * 0.27, 8, 6);
  const hornCollarGeo = new THREE.CylinderGeometry(L.rHornBase * 1.24, L.rHornBase * 1.28, 0.024 * S, 8);
  const upVec = new THREE.Vector3(0, 1, 0);

  const placeHorn = (name, azRad, elRad) => {
    const dir = new THREE.Vector3(
      Math.cos(elRad) * Math.sin(azRad),
      Math.sin(elRad),
      Math.cos(elRad) * Math.cos(azRad)
    ).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dir);
    const basePos = dir.clone().multiplyScalar(L.rMine - 0.012 * S);

    const horn = makeMesh(name, hornGeo, matFlange);
    horn.position.set(basePos.x, L.mineY + basePos.y, basePos.z);
    horn.quaternion.copy(quat);
    animGroup.add(horn);

    const collarPos = dir.clone().multiplyScalar(L.rMine + 0.004 * S);
    const collar = makeMesh(`${name}_collar`, hornCollarGeo, matBrass);
    collar.position.set(collarPos.x, L.mineY + collarPos.y, collarPos.z);
    collar.quaternion.copy(quat);
    animGroup.add(collar);

    const tipPos = dir.clone().multiplyScalar(L.rMine + L.hornLen - 0.018 * S);
    const tip = makeMesh(`${name}_tip`, hornCapGeo, matRubber);
    tip.position.set(tipPos.x, L.mineY + tipPos.y, tipPos.z);
    animGroup.add(tip);
  };

  for (let hi = 0; hi < hornPairs; hi++) {
    const azUpper = ((hi + 0.5) / hornPairs) * Math.PI * 2;
    placeHorn(`hertz_horn_upper_${hi + 1}`, azUpper, THREE.MathUtils.degToRad(34));

    const azLower = (hi / hornPairs) * Math.PI * 2;
    placeHorn(`hertz_horn_lower_${hi + 1}`, azLower, THREE.MathUtils.degToRad(-30));
  }
  hornGeo.dispose();
  hornCapGeo.dispose();
  hornCollarGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 6, 12);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const lug = markNamedPart(makeMesh(`lifting_padeye_${tag}`, lugGeo, matBrass));
    lug.position.set(sx * (L.rMine * 0.72), L.mineY + L.rMine * 0.66, 0);
    lug.rotation.z = -sx * 0.72;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.13 * S, 0.022 * S, 2, 2.4));
  const pod = markNamedPart(makeMesh('hydrophone_sensor_pod', podGeo, matFlange));
  pod.position.set(-(L.rMine * 0.88), L.mineY + L.rMine * 0.24, -0.06 * S);
  pod.rotation.z = 0.26;
  animGroup.add(pod);
  podGeo.dispose();

  const podGrilleGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.028 * S, 10);
  const podGrille = makeMesh('hydrophone_grille', podGrilleGeo, matBrass);
  podGrille.rotation.z = Math.PI * 0.5 + 0.26;
  podGrille.position.set(-(L.rMine * 0.99), L.mineY + L.rMine * 0.27, -0.06 * S);
  animGroup.add(podGrille);
  podGrilleGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [-(L.rMine * 0.84), L.mineY + L.rMine * 0.34, -0.06 * S],
      [-(L.rMine * 0.74), L.mineY + L.rMine * 0.68, -0.05 * S],
      [-(L.rHatch * 0.92), L.hatchBaseY + 0.015 * S, -0.02 * S]
    ],
    0.014 * S,
    12,
    8
  );
  const conduit = makeMesh('hydrophone_conduit', conduitGeo, matRubber);
  animGroup.add(conduit);
  conduitGeo.dispose();

  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.013 * S, 6, 14);
  const valveRim = markNamedPart(makeMesh('rear_pressure_valve_wheel', valveRimGeo, matBrass));
  valveRim.position.set(0, L.mineY + L.rMine * 0.26, -(L.rMine * 0.96 + 0.035 * S));
  valveRim.rotation.x = -0.26;
  animGroup.add(valveRim);
  valveRimGeo.dispose();

  const valveStemGeo = new THREE.CylinderGeometry(0.022 * S, 0.028 * S, 0.08 * S, 8);
  const valveStem = makeMesh('rear_pressure_valve_stem', valveStemGeo, matFlange);
  valveStem.position.set(0, L.mineY + L.rMine * 0.24, -(L.rMine * 0.94));
  valveStem.rotation.x = Math.PI * 0.5 - 0.26;
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  for (let si = 0; si < 3; si++) {
    const sang = (si / 3) * Math.PI;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.rValve * 1.9, 6), matBrass);
    spoke.name = `valve_spoke_${si + 1}`;
    spoke.position.copy(valveRim.position);
    spoke.rotation.set(-0.26, 0, sang);
    animGroup.add(spoke);
  }

  const bayCollarPts = [
    [0, -0.035 * S],
    [L.rHatch * 1.18, -0.035 * S],
    [L.rHatch * 1.16, 0.036 * S],
    [L.rHatch * 0.92, 0.044 * S],
    [L.rHatch * 0.84, 0.044 * S],
    [L.rHatch * 0.78, -0.005 * S],
    [0, -0.005 * S]
  ];
  const bayCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(bayCollarPts, lodSeg(18, 12), null, 35));
  const bayCollar = markNamedPart(makeMesh('top_detonator_bay', bayCollarGeo, matFlange));
  bayCollar.position.set(0, L.hatchBaseY, 0);
  animGroup.add(bayCollar);
  bayCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY + 0.012 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  const coreCrystal = makeMesh('detonator_fuse_core', coreCrystalGeo, matCore, false);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.072 * S, 0.010 * S, 6, 12);
  const coreRing = makeMesh('detonator_coil_ring', coreRingGeo, matBrass);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchBaseY + 0.044 * S, -L.rHatch * 0.98], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hatchPts = [
    [0, 0],
    [L.rHatch * 1.04, 0],
    [L.rHatch * 1.04, L.hatchH * 0.45],
    [L.rHatch * 0.88, L.hatchH],
    [0, L.hatchH]
  ];
  const hatchGeo = bakeConvexEdgeHighlight(makeLatheProfile(hatchPts, lodSeg(18, 12), null, 35));
  const hatchMesh = markNamedPart(makeMesh('arming_hatch_lid', hatchGeo, matHull));
  hatchMesh.position.set(0, 0, L.rHatch * 0.98);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.11 * S, 8);
  const hingeKnuckle = makeMesh('hatch_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, 0, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.25, L.rBeacon * 1.42, 0.028 * S, 12);
  const beaconBase = makeMesh('beacon_collar', beaconBaseGeo, matBrass);
  beaconBase.position.set(0, L.hatchH + 0.012 * S, L.rHatch * 0.98);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconBulbGeo = new THREE.SphereGeometry(L.rBeacon * 0.62, 10, 8);
  const beaconBulb = markNamedPart(makeMesh('arming_status_bulb', beaconBulbGeo, matCore, false));
  beaconBulb.position.set(0, L.hatchH + 0.036 * S, L.rHatch * 0.98);
  lidOffset.add(beaconBulb);
  beaconBulbGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58);
  const beaconDome = makeMesh('arming_beacon_lens', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.hatchH + 0.022 * S, L.rHatch * 0.98);
  lidOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rHatch * 1.18, L.hatchBaseY + 0.015 * S, 0.04 * S], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [(-0.45 + openAmount * 0.9) * 1.0, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0], [0.012 * S, 0], [0.010 * S, 0.125 * S], [-0.010 * S, 0.125 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const leverArm = makeMesh('arming_lever_arm', leverArmGeo, matBrass);
  leverArm.position.set(0.014 * S, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const leverKnob = markNamedPart(makeMesh('arming_lever_knob', leverKnobGeo, matCore, false));
  leverKnob.position.set(0.014 * S, 0.132 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_mine_hazard_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#E5B22C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#1D2228';
    ctx2d.lineWidth = w * 0.065;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(cx - r * 0.72, cy - h * 0.12, r * 1.44, h * 0.24);

    ctx2d.fillStyle = '#F7C948';
    ctx2d.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MINE-04', cx, cy + 2, w * 0.62);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - h * 0.24, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.12
  });

  mountSurfaceDecal('mine_front_hazard_stencil', hullMesh, matHazardDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.145 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  addSocket('interior_socket', animGroup, [0, L.bayCenterY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchH + L.rBeacon * 1.25, L.rHatch * 0.98], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.mineY + 0.14 * S, L.rMine + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addCollider({
    name: 'col_mine_sphere',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.mineY, 0],
    radius: L.rMine + L.hornLen * 0.65,
    layer: 'prop'
  });
  addCollider({
    name: 'col_sinker_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.sinkerH * 0.5, 0],
    halfExtents: [L.rSinker * 1.04, L.sinkerH * 0.5, L.rSinker * 1.04],
    layer: 'prop'
  });
  if (hasAnchorChain) {
    addCollider({
      name: 'col_mooring_chain',
      type: 'capsule',
      parentNode: animGroup,
      center: [0, L.sinkerH + L.chainSpan * 0.5 + 0.04 * S, 0],
      radius: L.rChainLink * 1.15,
      height: L.chainSpan + 0.06 * S,
      axis: 'y',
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