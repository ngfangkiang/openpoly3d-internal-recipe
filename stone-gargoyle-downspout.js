// Asset: stone_gargoyle_downspout | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted gothic stone gargoyle downspout with corbel plinth, recessed gutter, bronze spout, optional wings & rainwater arc.
export const meta = {
  id: 'stone_gargoyle_downspout',
  name: 'Stone Gargoyle Downspout',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'architectural_drainage', 'vfx_emitter', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'gargoyle', 'stone', 'downspout', 'architecture', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    spout_outlet: 'Front bronze waterspout nozzle for rain stream or arcane breath VFX',
    top_stack: 'Upper cornice ledge for perching crows, lanterns, or small gothic props',
    inlet_port: 'Rear roof-gutter trough connection on the wall backplate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_limestone',
      options: ['weathered_limestone', 'obsidian_basalt', 'mossy_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoutReach: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaterStream: {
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
      label: 'Cathedral Limestone Gargoyle',
      values: { colorway: 'weathered_limestone', accentColor: '', spoutReach: 1.0, hasWings: true, hasWaterStream: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wingless Waterspout',
      values: { colorway: 'mossy_sandstone', accentColor: '', spoutReach: 0.75, hasWings: false, hasWaterStream: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Citadel Spout',
      values: { colorway: 'obsidian_basalt', accentColor: '', spoutReach: 1.30, hasWings: true, hasWaterStream: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Crypt Sentinel',
      values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', spoutReach: 1.05, hasWings: true, hasWaterStream: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sandstone Ruin Chute',
      values: { colorway: 'mossy_sandstone', accentColor: '#FF9E2C', spoutReach: 1.15, hasWings: false, hasWaterStream: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_brazier',
    'iron_cathedral_gutter_pipe',
    'carved_stone_drain_basin',
    'weathered_gargoyle_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    createCreatureTorsoSpec, makeCreatureHeadLoft, makeSculptedPawOrHoof,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_limestone', 'obsidian_basalt', 'mossy_sandstone'], 'weathered_limestone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoutReach = clamp(options.spoutReach, 0.75, 1.35, 1.0);
  const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
  const hasWaterStream = options.hasWaterStream !== undefined ? Boolean(options.hasWaterStream) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoutReach, hasWings, hasWaterStream, nightMode, scale: scaleVal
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
    weathered_limestone: {
      stone: '#808792',
      trim: '#5D6470',
      bronze: '#6D8C7A',
      iron: '#363D47',
      moss: '#4D7C43',
      water: '#7FD3F4',
      rune: '#FF9E2C'
    },
    obsidian_basalt: {
      stone: '#474E5A',
      trim: '#303640',
      bronze: '#B89048',
      iron: '#262B33',
      moss: '#3B6A4A',
      water: '#6AC6EE',
      rune: '#00E5FF'
    },
    mossy_sandstone: {
      stone: '#9C8A6E',
      trim: '#75644C',
      bronze: '#7C8E68',
      iron: '#3E3934',
      moss: '#55873F',
      water: '#86D6EC',
      rune: '#FF8A3D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_limestone;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const R = spoutReach;
  const plateW = 0.60 * S;
  const plateH = 0.90 * S;
  const plateD = 0.11 * S;
  const corniceH = 0.085 * S;
  const corniceD = 0.24 * S;
  const corniceTopY = plateH + corniceH * 0.62;
  const corbelW = 0.34 * S;
  const corbelDepth = 0.56 * R * S;
  const ledgeY = 0.44 * S;
  const ledgeThick = 0.064 * S;
  const ledgeTopY = ledgeY + ledgeThick * 0.5;
  const zTorsoBack = plateD + 0.15 * S;
  const zTorsoFront = plateD + (0.15 + 0.38 * R) * S;
  const torsoLen = zTorsoFront - zTorsoBack;
  const torsoMidZ = (zTorsoBack + zTorsoFront) * 0.5;
  const torsoY = ledgeTopY + 0.165 * S;
  const headLen = 0.29 * S;
  const zHead = zTorsoFront + 0.13 * R * S;
  const yHead = ledgeTopY + 0.265 * S;
  const spoutLen = (0.28 + 0.06 * R) * S;
  const zSpoutBase = zHead + 0.05 * S;
  const ySpoutAxis = yHead - 0.048 * S;
  const zSpoutTip = zSpoutBase + spoutLen;
  const ySpoutTip = ySpoutAxis - spoutLen * 0.14;
  const rSpout = 0.036 * S;
  const rEye = 0.022 * S;
  const rTail = 0.028 * S;
  const rWater = 0.024 * S;

  const L = strictLayout({
    S, R, plateW, plateH, plateD, corniceH, corniceD, corniceTopY,
    corbelW, corbelDepth, ledgeY, ledgeThick, ledgeTopY,
    zTorsoBack, zTorsoFront, torsoLen, torsoMidZ, torsoY,
    headLen, zHead, yHead, spoutLen, zSpoutBase, ySpoutAxis,
    zSpoutTip, ySpoutTip, rSpout, rEye, rTail, rWater,
    hasWings, hasWaterStream
  });

  const matStone = makeMat('mat_gargoyle_stone', 'primary_surface', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_corbel_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_spout_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_clamp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_stone_moss', 'secondary_trim', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0
  });
  const matEyeRune = makeMat('mat_eye_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_rain_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_limestone;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
    if (matByName.mat_corbel_trim) matByName.mat_corbel_trim.color.set(p.trim);
    if (matByName.mat_spout_bronze) matByName.mat_spout_bronze.color.set(p.bronze);
    if (matByName.mat_clamp_iron) matByName.mat_clamp_iron.color.set(p.iron);
    if (matByName.mat_stone_moss) matByName.mat_stone_moss.color.set(p.moss);
    if (matByName.mat_rain_water) matByName.mat_rain_water.color.set(p.water);
    if (matByName.mat_eye_rune) {
      matByName.mat_eye_rune.color.set(gHex);
      setDayEmissive(matByName.mat_eye_rune, gHex, 0.16);
      setNightEmissive(matByName.mat_eye_rune, gHex, 1.45);
    }
    if (matByName.mat_crest_decal) {
      setDayEmissive(matByName.mat_crest_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_crest_decal, gHex, 0.90);
    }
  });

  // 1. Gothic Wall-Mount Backplate, Cornice Cap & S-Scroll Corbel Bracket
  const hw = L.plateW * 0.5;
  const platePts = [
    [-hw * 0.76, 0.04 * S],
    [-hw, 0.22 * S],
    [-hw, L.plateH * 0.78],
    [-hw * 0.72, L.plateH],
    [hw * 0.72, L.plateH],
    [hw, L.plateH * 0.78],
    [hw, 0.22 * S],
    [hw * 0.76, 0.04 * S],
    [0, 0]
  ];
  const wallPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.016 * S, {
    axis: 'z',
    cornerRadius: 0.022 * S,
    bevelSegments: 2
  }));
  const wallPlate = markNamedPart(makeMesh('wall_backplate', wallPlateGeo, matTrim));
  wallPlate.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW + 0.11 * S, L.corniceH, L.corniceD, 0.016 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 1.06,
    taperAnchor: 'bottom'
  }));
  const corniceCap = markNamedPart(makeMesh('cornice_cap', corniceGeo, matStone));
  corniceCap.position.set(0, L.plateH + L.corniceH * 0.12, L.corniceD * 0.5);
  animGroup.add(corniceCap);
  corniceGeo.dispose();

  const dripTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW + 0.04 * S, 0.036 * S, L.corniceD - 0.03 * S, 0.008 * S, {
    segments: 1,
    smoothness: 2.5
  }));
  const dripTrim = makeMesh('cornice_under_trim', dripTrimGeo, matTrim);
  dripTrim.position.set(0, L.plateH - 0.042 * S, (L.corniceD - 0.03 * S) * 0.5);
  animGroup.add(dripTrim);
  dripTrimGeo.dispose();

  const corbelPts = [
    [L.plateD * 0.65, 0.09 * S],
    [L.plateD + L.corbelDepth * 0.25, 0.14 * S],
    [L.plateD + L.corbelDepth * 0.56, 0.24 * S],
    [L.plateD + L.corbelDepth * 0.88, 0.34 * S],
    [L.plateD + L.corbelDepth, L.ledgeY - 0.01 * S],
    [L.plateD * 0.65, L.ledgeY - 0.01 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.corbelW, 0.018 * S, {
    axis: 'x',
    cornerRadius: 0.024 * S,
    bevelSegments: 2
  }));
  const corbelMesh = markNamedPart(makeMesh('corbel_bracket', corbelGeo, matTrim));
  corbelMesh.position.set(0, 0, 0);
  animGroup.add(corbelMesh);
  corbelGeo.dispose();

  const perchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corbelW + 0.07 * S, L.ledgeThick, L.corbelDepth + 0.05 * S, 0.014 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 1.05,
    taperAnchor: 'bottom'
  }));
  const perchSlab = markNamedPart(makeMesh('corbel_perch_slab', perchGeo, matStone));
  perchSlab.position.set(0, L.ledgeY, L.plateD + L.corbelDepth * 0.5);
  animGroup.add(perchSlab);
  perchGeo.dispose();

  // Front corbel shield plinth for unobstructed gothic rune medallion decal
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.045 * S, 0.010 * S, {
    segments: 1,
    smoothness: 2.5
  }));
  const frontPlinth = makeMesh('corbel_front_plinth', plinthGeo, matStone);
  frontPlinth.position.set(0, 0.24 * S, L.plateD + L.corbelDepth * 0.52);
  animGroup.add(frontPlinth);
  plinthGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8A682';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16, w * 0.14, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });
  mountSurfaceDecal('gothic_rune_medallion', frontPlinth, matCrestDecal, [0.13 * S, 0.13 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Recessed rainwater inlet gutter trough feeding from wall into gargoyle's back
  const troughGeo = makeRecessedPanel(0.24 * S, 0.13 * S, 0.25 * S, 0.036 * S, 0.088 * S, 0.010 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rain_gutter_trough', troughGeo, matTrim));
  troughMesh.position.set(0, L.ledgeTopY + 0.12 * S, L.plateD + 0.095 * S);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // Forged iron wall-anchor straps & domed rivets
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`iron_wall_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sx * (L.plateW * 0.36), L.ledgeY + 0.20 * S, L.plateD + 0.012 * S);
    animGroup.add(strap);

    for (const [ryIdx, ry] of [[1, 0.048 * S], [2, -0.048 * S]]) {
      const riv = makeMesh(`iron_strap_rivet_${tag}_${ryIdx}`, rivetGeo, matIron);
      riv.position.set(sx * (L.plateW * 0.36), L.ledgeY + 0.20 * S + ry, L.plateD + 0.028 * S);
      animGroup.add(riv);
    }

    const lowBolt = makeMesh(`iron_corbel_bolt_${tag}`, rivetGeo, matIron);
    lowBolt.position.set(sx * (L.plateW * 0.32), 0.18 * S, L.plateD + 0.010 * S);
    animGroup.add(lowBolt);
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // 2. Sculpted Crouching Stone Gargoyle Body, Dorsal Spine & Haunches
  const torsoSpec = createCreatureTorsoSpec(L.torsoLen, 0.16 * S, 0.15 * S, 0.78, 0.90, 0.042 * S, {
    dorsalRidge: 0.026 * S,
    sternalKeel: 0.018 * S,
    bellyFlat: 0.022 * S
  });
  const torsoGeo = bakeConvexEdgeHighlight(torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }));
  const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, L.torsoY, L.torsoMidZ);
  torsoMesh.rotation.x = -0.18;
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Dorsal stone spine crests (gives rich top_down & back_34 silhouette)
  const spineCrestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * S, 0.078 * S, 4)));
  for (let i = 0; i < 4; i++) {
    const frac = i / 3;
    const zPos = L.zTorsoBack + 0.06 * S + frac * (L.torsoLen - 0.10 * S);
    const yPos = L.torsoY + 0.145 * S + frac * 0.048 * S;
    const crest = makeMesh(`dorsal_crest_${i + 1}`, spineCrestGeo, matTrim);
    crest.position.set(0, yPos, zPos);
    crest.rotation.x = -0.35;
    animGroup.add(crest);
  }
  spineCrestGeo.dispose();

  // Crouching hind haunches, forelimbs & gripping stone talons
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const hindPts = [
      [sx * 0.13 * S, L.torsoY + 0.02 * S, L.zTorsoBack + 0.08 * S],
      [sx * 0.195 * S, L.torsoY + 0.05 * S, L.zTorsoBack + 0.16 * S],
      [sx * 0.175 * S, L.ledgeTopY + 0.075 * S, L.zTorsoBack + 0.11 * S],
      [sx * 0.165 * S, L.ledgeTopY + 0.015 * S, L.zTorsoBack + 0.18 * S]
    ];
    const hindGeo = bakeConvexEdgeHighlight(makeTaperedTube(hindPts, [0.062 * S, 0.056 * S, 0.042 * S, 0.036 * S], 10, 8));
    animGroup.add(makeMesh(`gargoyle_hind_leg_${tag}`, hindGeo, matStone));
    hindGeo.dispose();

    const hindPaw = makeSculptedPawOrHoof(`gargoyle_hind_talon_${tag}`, 'reptile_talon', {
      primary: matStone,
      claw: matTrim
    }, { scale: 0.62 * S });
    hindPaw.position.set(sx * 0.165 * S, L.ledgeTopY - 0.008 * S, L.zTorsoBack + 0.195 * S);
    hindPaw.rotation.y = sx * 0.22;
    animGroup.add(hindPaw);

    const forePts = [
      [sx * 0.135 * S, L.torsoY + 0.085 * S, L.zTorsoFront - 0.05 * S],
      [sx * 0.185 * S, L.torsoY + 0.01 * S, L.zTorsoFront + 0.01 * S],
      [sx * 0.155 * S, L.ledgeTopY + 0.02 * S, L.zTorsoFront + 0.035 * S]
    ];
    const foreGeo = bakeConvexEdgeHighlight(makeTaperedTube(forePts, [0.056 * S, 0.046 * S, 0.038 * S], 10, 8));
    animGroup.add(makeMesh(`gargoyle_forearm_${tag}`, foreGeo, matStone));
    foreGeo.dispose();

    const forePaw = makeSculptedPawOrHoof(`gargoyle_fore_talon_${tag}`, 'reptile_talon', {
      primary: matStone,
      claw: matTrim
    }, { scale: 0.66 * S });
    forePaw.position.set(sx * 0.155 * S, L.ledgeTopY - 0.008 * S, L.zTorsoFront + 0.05 * S);
    forePaw.rotation.y = sx * 0.12;
    animGroup.add(forePaw);
  }

  // Asymmetric stone tail curling around the right haunch onto the corbel
  const tailPts = [
    [0, L.torsoY - 0.02 * S, L.zTorsoBack + 0.02 * S],
    [-0.14 * S, L.ledgeTopY + 0.05 * S, L.zTorsoBack + 0.03 * S],
    [-0.21 * S, L.ledgeTopY + 0.03 * S, L.torsoMidZ],
    [-0.19 * S, L.ledgeTopY + 0.025 * S, L.zTorsoFront - 0.04 * S]
  ];
  const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube(tailPts, [L.rTail, L.rTail * 0.85, L.rTail * 0.68, L.rTail * 0.45], 12, 8));
  animGroup.add(markNamedPart(makeMesh('gargoyle_stone_tail', tailGeo, matStone)));
  tailGeo.dispose();

  const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.042 * S], [0.032 * S, 0], [0, -0.024 * S], [-0.032 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const tailSpade = makeMesh('gargoyle_tail_spade', spadeGeo, matTrim);
  tailSpade.position.set(-0.188 * S, L.ledgeTopY + 0.026 * S, L.zTorsoFront - 0.02 * S);
  tailSpade.rotation.y = 0.25;
  animGroup.add(tailSpade);
  spadeGeo.dispose();

  // 3. Hunched Neck, Sculpted Draconic Gargoyle Head, Open Jaw, Horns, Ears & Glowing Eyes
  const neckPts = [
    [0, L.torsoY + 0.06 * S, L.zTorsoFront - 0.06 * S],
    [0, L.yHead + 0.025 * S, (L.zTorsoFront + L.zHead) * 0.5],
    [0, L.yHead, L.zHead + 0.02 * S]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(neckPts, [0.108 * S, 0.092 * S, 0.084 * S], 10, 10));
  animGroup.add(makeMesh('gargoyle_neck', neckGeo, matStone));
  neckGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: 0.21 * S,
    craniumH: 0.19 * S,
    snoutW: 0.145 * S,
    snoutH: 0.115 * S,
    snoutDrop: 0.022 * S,
    browRidge: 0.030 * S,
    orbitIndent: 0.018 * S,
    cheekboneFlare: 0.026 * S,
    tubularSeg: 14,
    radialSeg: 14
  }));
  const headMesh = markNamedPart(makeMesh('gargoyle_head', headGeo, matStone));
  headMesh.position.set(0, L.yHead, L.zHead);
  headMesh.rotation.x = 0.14;
  animGroup.add(headMesh);
  headGeo.dispose();

  // Sculpted open lower jaw framing the bronze downspout
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.048 * S, 0.19 * S, 0.014 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.88,
    taperAnchor: 'top'
  }));
  const lowerJaw = markNamedPart(makeMesh('gargoyle_lower_jaw', jawGeo, matStone));
  lowerJaw.position.set(0, L.yHead - 0.082 * S, L.zHead + 0.12 * S);
  lowerJaw.rotation.x = 0.40;
  animGroup.add(lowerJaw);
  jawGeo.dispose();

  // Swept horns, bat ears, fangs & recessed glowing eyes
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0.068 * S], [0.025 * S, 0.088 * S], [-0.015 * S, 0.032 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.014 * S, 0.046 * S, 5)));
  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEye, 0)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const hornPts = [
      [sx * 0.055 * S, L.yHead + 0.068 * S, L.zHead + 0.03 * S],
      [sx * 0.115 * S, L.yHead + 0.145 * S, L.zHead - 0.045 * S],
      [sx * 0.148 * S, L.yHead + 0.185 * S, L.zHead - 0.135 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.032 * S, 0.022 * S, 0.007 * S], 10, 8));
    animGroup.add(makeMesh(`gargoyle_horn_${tag}`, hornGeo, matTrim));
    hornGeo.dispose();

    const ear = makeMesh(`gargoyle_ear_${tag}`, earGeo, matStone);
    ear.position.set(sx * 0.088 * S, L.yHead + 0.018 * S, L.zHead - 0.015 * S);
    ear.rotation.set(-0.12, sx * -0.45, sx * -0.15);
    if (sx < 0) {
      ear.rotation.y = Math.PI + 0.45;
      ear.rotation.z = 0.15;
    }
    animGroup.add(ear);

    const fang = makeMesh(`gargoyle_fang_${tag}`, fangGeo, matTrim);
    fang.position.set(sx * 0.048 * S, L.yHead - 0.045 * S, L.zHead + 0.175 * S);
    fang.rotation.x = Math.PI + 0.12;
    animGroup.add(fang);

    const eye = makeMesh(`gargoyle_eye_${tag}`, eyeGeo, matEyeRune, false);
    eye.position.set(sx * 0.058 * S, L.yHead + 0.015 * S, L.zHead + 0.122 * S);
    eye.rotation.set(0.15, sx * 0.35, 0);
    animGroup.add(eye);
  }
  earGeo.dispose();
  fangGeo.dispose();
  eyeGeo.dispose();

  // 4. Double-Walled Watertight Bronze Downspout Pipe & Collar
  const spoutProfile = [
    [0, 0],
    [L.rSpout * 0.96, 0],
    [L.rSpout * 0.96, L.spoutLen * 0.72],
    [L.rSpout * 1.18, L.spoutLen * 0.78],
    [L.rSpout * 1.18, L.spoutLen * 0.85],
    [L.rSpout * 1.04, L.spoutLen * 0.89],
    [L.rSpout * 1.32, L.spoutLen],
    [L.rSpout * 0.84, L.spoutLen],
    [L.rSpout * 0.70, L.spoutLen * 0.82],
    [L.rSpout * 0.70, L.spoutLen * 0.18],
    [0, L.spoutLen * 0.18],
    [0, 0]
  ];
  const spoutGeo = makeLatheProfile(spoutProfile, 16);
  const spoutMesh = markNamedPart(makeMesh('bronze_waterspout', spoutGeo, matBronze));
  spoutMesh.position.set(0, L.ySpoutAxis, L.zSpoutBase);
  spoutMesh.rotation.x = Math.PI * 0.5 + 0.14;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rSpout * 1.16, 0.012 * S, 8, 16);
  const spoutCollar = makeMesh('bronze_spout_collar', collarGeo, matIron);
  spoutCollar.position.set(0, L.ySpoutAxis - L.spoutLen * 0.08, L.zSpoutBase + L.spoutLen * 0.55);
  spoutCollar.rotation.x = 0.14;
  animGroup.add(spoutCollar);
  collarGeo.dispose();

  // 5. Optional Sculpted Stone Bat Wings (Structure Knob: hasWings)
  if (L.hasWings) {
    const webPts = [
      [0, 0],
      [0.24 * S, 0.28 * S],
      [0.44 * S, 0.24 * S],
      [0.34 * S, 0.08 * S],
      [0.25 * S, 0.12 * S],
      [0.16 * S, -0.02 * S],
      [0.08 * S, 0.04 * S]
    ];
    const webGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(webPts, 0.030 * S, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 1
    }));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rootX = sx * 0.105 * S;
      const rootY = L.torsoY + 0.105 * S;
      const rootZ = L.torsoMidZ + 0.02 * S;
      const knucklePos = [sx * 0.30 * S, rootY + 0.26 * S, rootZ - 0.12 * S];
      const tipPos = [sx * 0.46 * S, rootY + 0.21 * S, rootZ - 0.26 * S];

      const armGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [rootX, rootY, rootZ],
        [sx * 0.21 * S, rootY + 0.16 * S, rootZ - 0.04 * S],
        knucklePos,
        tipPos
      ], [0.036 * S, 0.030 * S, 0.026 * S, 0.014 * S], 12, 8));
      animGroup.add(markNamedPart(makeMesh(`gargoyle_wing_arm_${tag}`, armGeo, matStone)));
      armGeo.dispose();

      const sparTargets = [
        [sx * 0.37 * S, rootY + 0.07 * S, rootZ - 0.22 * S],
        [sx * 0.23 * S, rootY - 0.01 * S, rootZ - 0.16 * S]
      ];
      for (const [si, tgt] of sparTargets.entries()) {
        const sparGeo = bakeConvexEdgeHighlight(makeTaperedTube([knucklePos, tgt], [0.018 * S, 0.010 * S], 6, 6));
        animGroup.add(makeMesh(`gargoyle_wing_spar_${tag}_${si + 1}`, sparGeo, matTrim));
        sparGeo.dispose();
      }

      const web = markNamedPart(makeMesh(`gargoyle_wing_web_${tag}`, webGeo, matStone));
      web.position.set(rootX, rootY, rootZ);
      if (sx > 0) {
        web.rotation.set(-0.08, -0.58, 0.06);
      } else {
        web.rotation.set(-0.08, Math.PI + 0.58, -0.06);
      }
      animGroup.add(web);
    }
    webGeo.dispose();
  }

  // 6. Optional Arcing Rainwater Stream (Structure Knob: hasWaterStream)
  if (L.hasWaterStream) {
    const streamPts = [
      [0, L.ySpoutTip + 0.008 * S, L.zSpoutTip - 0.04 * S],
      [0, L.ySpoutTip - 0.022 * S, L.zSpoutTip + 0.09 * S],
      [0, L.ySpoutTip - 0.115 * S, L.zSpoutTip + 0.20 * S],
      [0, L.ySpoutTip - 0.275 * S, L.zSpoutTip + 0.28 * S],
      [0, Math.max(0.02 * S, L.ySpoutTip - 0.45 * S), L.zSpoutTip + 0.33 * S]
    ];
    const streamGeo = makeTaperedTube(streamPts, [L.rWater, L.rWater * 0.92, L.rWater * 0.78, L.rWater * 0.62, L.rWater * 0.42], 16, 10);
    const streamMesh = markNamedPart(makeMesh('rainwater_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const foamRingGeo = new THREE.TorusGeometry(L.rWater * 1.05, 0.009 * S, 6, 12);
    const foamRing = makeMesh('rainwater_nozzle_collar', foamRingGeo, matWater, false);
    foamRing.position.set(0, L.ySpoutTip, L.zSpoutTip + 0.006 * S);
    foamRing.rotation.x = 0.22;
    animGroup.add(foamRing);
    foamRingGeo.dispose();
  }

  // 7. Asymmetric Weathered Moss Tufts (Tertiary Detail)
  const mossSpecs = [
    [-0.17 * S, L.ledgeTopY + 0.022 * S, L.plateD + 0.16 * S, 0.055 * S, 1.35, 0.52, 1.05, 11],
    [0.14 * S, L.plateH + L.corniceH * 0.56, L.corniceD * 0.68, 0.048 * S, 1.45, 0.42, 0.85, 23],
    [0.12 * S, L.ledgeTopY + 0.018 * S, L.zTorsoFront - 0.05 * S, 0.042 * S, 1.15, 0.48, 0.95, 37]
  ];
  for (const [mi, [mx, my, mz, mr, sxm, sym, szm, mseed]] of mossSpecs.entries()) {
    const mossGeo = makeSmoothBlob(mr, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: sxm, scaleY: sym, scaleZ: szm, seed: mseed
    });
    const moss = makeMesh(`weathered_moss_${mi + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(moss);
    mossGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('spout_outlet', animGroup, [0, L.ySpoutTip, L.zSpoutTip], [0.14, 0, 0], {
    accepts: ['vfx_breath', 'vfx_trail', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.corniceTopY, L.corniceD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('inlet_port', animGroup, [0, L.ledgeTopY + 0.14 * S, L.plateD], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([wallPlate, corniceCap, corbelMesh, perchSlab], {
    name: 'col_wall_corbel',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([torsoMesh, headMesh, spoutMesh], {
    name: 'col_gargoyle_body',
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