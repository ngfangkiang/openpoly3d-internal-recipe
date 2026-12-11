// Asset: gothic_blood_vat | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted octagonal stone plinth, hollow ribbed gothic vat, glossy blood pool, hinged iron grate lid, valve & braziers.

export const meta = {
  id: 'gothic_blood_vat',
  name: 'Gothic Blood Vat',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'alchemical_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'vampire', 'alchemy', 'blood', 'vat', 'cauldron', 'prop', 'ritual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside vat blood pool for bubbling VFX, floating relics, or ritual pickups',
    top_stack: 'Top center of closed gothic iron grate lid for candles, skulls, or small props',
    drain_port: 'Front bronze spigot outlet for alchemy pipes or pouring liquid VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cathedral',
      options: ['crimson_cathedral', 'obsidian_crypt', 'verdigris_alchemy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasCenserBraziers: {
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
      label: 'Crimson Cathedral Vat',
      values: { colorway: 'crimson_cathedral', accentColor: '', vatRadius: 0.54, hasCenserBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Basin',
      values: { colorway: 'obsidian_crypt', accentColor: '', vatRadius: 0.42, hasCenserBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Alchemical Vat',
      values: { colorway: 'verdigris_alchemy', accentColor: '', vatRadius: 0.68, hasCenserBraziers: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Blood Ritual',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF2A55', vatRadius: 0.56, hasCenserBraziers: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Verdigris Cauldron',
      values: { colorway: 'verdigris_alchemy', accentColor: '#00E5FF', vatRadius: 0.62, hasCenserBraziers: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_alchemical_brazier',
    'iron_blood_chalice',
    'stone_ritual_pedestal',
    'wrought_iron_chain_hoist'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cathedral', 'obsidian_crypt', 'verdigris_alchemy'], 'crimson_cathedral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatRadius = clamp(options.vatRadius, 0.42, 0.68, 0.54);
  const hasCenserBraziers = options.hasCenserBraziers !== undefined ? Boolean(options.hasCenserBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vatRadius, hasCenserBraziers, openAmount, nightMode, scale: scaleVal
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
    crimson_cathedral: {
      stone: '#5E626E',
      stoneDark: '#424652',
      iron: '#2E333C',
      bronze: '#B88944',
      blood: '#8C0B1E',
      glow: '#FF2A55'
    },
    obsidian_crypt: {
      stone: '#3D414C',
      stoneDark: '#292C35',
      iron: '#242830',
      bronze: '#8C96A6',
      blood: '#7A0826',
      glow: '#FF3B6B'
    },
    verdigris_alchemy: {
      stone: '#5B6764',
      stoneDark: '#404A48',
      iron: '#323B3D',
      bronze: '#5A9E8F',
      blood: '#9E1428',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cathedral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBelly = vatRadius * S;
  const rRim = rBelly * 1.06;
  const rBase = rBelly * 0.78;
  const rPlinth = rBelly * 1.18;
  const rPlinthTop = rBelly * 0.96;
  const rInner = rBelly * 0.86;
  const plinthH = 0.22 * S;
  const plinthStepH = 0.11 * S;
  const vatH = 0.78 * S;
  const rimY = plinthH + vatH;
  const innerFloorY = plinthH + vatH * 0.26;
  const bloodY = rimY - 0.085 * S;
  const spigotY = plinthH + vatH * 0.34;
  const rLid = rRim * 0.96;
  const lidArchH = 0.12 * S;
  const buttressCount = 6;
  const L = strictLayout({
    S, rBelly, rRim, rBase, rPlinth, rPlinthTop, rInner,
    plinthH, plinthStepH, vatH, rimY, innerFloorY, bloodY,
    spigotY, rLid, lidArchH, buttressCount
  });

  const matStone = makeMat('mat_vat_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_vat_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_vat_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_vat_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBlood = makeMat('mat_vat_blood', 'primary_surface', {
    color: pal.blood,
    roughness: 0.10,
    metalness: 0.08,
    clearcoat: 0.75,
    clearcoatRoughness: 0.08,
    emissive: pal.blood,
    emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: pal.blood,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matRuneCore = makeMat('mat_vat_rune_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cathedral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vat_stone) matByName.mat_vat_stone.color.set(p.stone);
    if (matByName.mat_vat_stone_dark) matByName.mat_vat_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_vat_iron) matByName.mat_vat_iron.color.set(p.iron);
    if (matByName.mat_vat_bronze) matByName.mat_vat_bronze.color.set(p.bronze);
    if (matByName.mat_vat_blood) {
      matByName.mat_vat_blood.color.set(p.blood);
      setDayEmissive(matByName.mat_vat_blood, p.blood, 0.14);
      setNightEmissive(matByName.mat_vat_blood, gHex, 0.65);
    }
    if (matByName.mat_vat_rune_core) {
      matByName.mat_vat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_vat_rune_core, gHex, 0.22);
      setNightEmissive(matByName.mat_vat_rune_core, gHex, 1.45);
    }
  });

  // 1. Octagonal Stepped Gothic Stone Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthStepH * 0.72],
    [L.rPlinth * 0.93, L.plinthStepH],
    [0, L.plinthStepH]
  ], 8)));
  const plinthBot = markNamedPart(makeMesh('vat_plinth_base', plinthBotGeo, matStoneDark));
  plinthBot.rotation.y = Math.PI / 8;
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthStepH - 0.012 * S],
    [L.rPlinthTop, L.plinthStepH - 0.012 * S],
    [L.rPlinthTop, L.plinthH * 0.86],
    [L.rPlinthTop * 0.91, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthTop = markNamedPart(makeMesh('vat_plinth_tier', plinthTopGeo, matStone));
  plinthTop.rotation.y = Math.PI / 8;
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // 2. Hollow Flared Gothic Vat Basin (Watertight Lathe Profile)
  const basinSegs = lodSeg(20, 12);
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rBase, L.plinthH - 0.015 * S],
    [L.rBase * 1.06, L.plinthH + L.vatH * 0.14],
    [L.rBelly * 0.96, L.plinthH + L.vatH * 0.36],
    [L.rBelly, L.plinthH + L.vatH * 0.62],
    [L.rBelly * 0.97, L.plinthH + L.vatH * 0.84],
    [L.rRim, L.plinthH + L.vatH * 0.91],
    [L.rRim, L.rimY],
    [L.rInner, L.rimY],
    [L.rInner * 0.96, L.plinthH + L.vatH * 0.82],
    [L.rInner * 0.88, L.innerFloorY],
    [0, L.innerFloorY]
  ], basinSegs));
  const basinMesh = markNamedPart(makeMesh('vat_basin', basinGeo, matStone));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Heavy Wrought-Iron Lip Collar & Twin Belly Hoops
  const lipRingGeo = new THREE.TorusGeometry(L.rRim - 0.015 * S, 0.026 * S, 8, lodSeg(24, 14));
  const lipRing = markNamedPart(makeMesh('vat_rim_collar', lipRingGeo, matIron));
  lipRing.rotation.x = Math.PI / 2;
  lipRing.position.set(0, L.rimY - 0.012 * S, 0);
  animGroup.add(lipRing);
  lipRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const hoopSpecs = [
    { name: 'vat_hoop_lower', y: L.plinthH + L.vatH * 0.34, r: L.rBelly * 0.968 },
    { name: 'vat_hoop_upper', y: L.plinthH + L.vatH * 0.72, r: L.rBelly * 0.996 }
  ];
  for (const hs of hoopSpecs) {
    const hoopGeo = new THREE.TorusGeometry(hs.r, 0.018 * S, 8, lodSeg(24, 14));
    const hoop = makeMesh(hs.name, hoopGeo, matIron);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, hs.y, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    for (let ri = 0; ri < 12; ri++) {
      const ang = (ri / 12) * Math.PI * 2 + Math.PI / 12;
      const rv = makeMesh(`${hs.name}_rivet_${ri}`, rivetGeo, matBronze);
      rv.position.set(Math.sin(ang) * (hs.r + 0.014 * S), hs.y, Math.cos(ang) * (hs.r + 0.014 * S));
      animGroup.add(rv);
    }
  }

  // 3. Glossy Crimson Blood Surface, Ripples & Glowing Ritual Bubbles
  const bloodGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.02 * S],
    [L.rInner * 0.95, L.innerFloorY + 0.02 * S],
    [L.rInner * 0.97, L.bloodY],
    [L.rInner * 0.45, L.bloodY + 0.012 * S],
    [0, L.bloodY + 0.018 * S]
  ], lodSeg(20, 12));
  const bloodMesh = markNamedPart(makeMesh('vat_blood_pool', bloodGeo, matBlood));
  animGroup.add(bloodMesh);
  bloodGeo.dispose();

  const bubbleCoords = [
    [-0.18, 0.14, 0.048], [0.22, -0.10, 0.055], [-0.08, -0.22, 0.040],
    [0.12, 0.20, 0.036], [0.02, 0.01, 0.062]
  ];
  for (let bi = 0; bi < bubbleCoords.length; bi++) {
    const [bx, bz, br] = bubbleCoords[bi];
    const bubGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleY: 0.55, seed: 11 + bi });
    const bub = makeMesh(`vat_blood_bubble_${bi}`, bubGeo, bi === 4 ? matRuneCore : matBlood, false);
    bub.position.set(bx * (L.rInner / (0.54 * S)) * S, L.bloodY + 0.004 * S, bz * (L.rInner / (0.54 * S)) * S);
    animGroup.add(bub);
    bubGeo.dispose();
  }

  // 4. Sculpted Gothic Stone Buttresses Around Vat Perimeter (Terminating Cleanly Under Rim Lip)
  const buttressH = L.vatH * 0.84;
  const buttressPts = [
    [-0.03 * S, 0],
    [0.12 * S, 0],
    [0.10 * S, buttressH * 0.45],
    [0.065 * S, buttressH * 0.86],
    [0.02 * S, buttressH],
    [-0.03 * S, buttressH * 0.95]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.072 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.026 * S, 0.045 * S], [0, 0.095 * S]
  ], 6)));

  for (let i = 0; i < L.buttressCount; i++) {
    const ang = (i / L.buttressCount) * Math.PI * 2 + Math.PI / 6;
    const buttress = makeMesh(`vat_buttress_${i}`, buttressGeo, matStoneDark);
    buttress.position.set(
      Math.sin(ang) * (L.rBase * 0.94),
      L.plinthH - 0.012 * S,
      Math.cos(ang) * (L.rBase * 0.94)
    );
    buttress.rotation.y = ang + (rand() - 0.5) * 0.025;
    animGroup.add(buttress);

    const finial = makeMesh(`vat_buttress_finial_${i}`, finialGeo, matBronze);
    finial.position.set(
      Math.sin(ang) * (L.rBase * 0.94 + 0.055 * S),
      L.plinthH + buttressH - 0.02 * S,
      Math.cos(ang) * (L.rBase * 0.94 + 0.055 * S)
    );
    animGroup.add(finial);
  }
  buttressGeo.dispose();
  finialGeo.dispose();

  // 5. Front (+Z) Bronze Drain Spigot, Articulated Valve Handwheel & Gothic Alchemy Crest Medallion
  const spoutCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.072 * S, 0.032 * S], [0.045 * S, 0.055 * S],
    [0.036 * S, 0.145 * S], [0.048 * S, 0.165 * S], [0.032 * S, 0.185 * S], [0, 0.185 * S]
  ], 12));
  const spoutMesh = markNamedPart(makeMesh('vat_drain_spout', spoutCollarGeo, matBronze));
  spoutMesh.rotation.x = Math.PI / 2;
  spoutMesh.position.set(0, L.spigotY, L.rBelly * 0.92);
  animGroup.add(spoutMesh);
  spoutCollarGeo.dispose();

  const valveStemGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.075 * S, 8);
  const valveStem = makeMesh('vat_valve_stem', valveStemGeo, matIron);
  valveStem.position.set(0, L.spigotY + 0.045 * S, L.rBelly * 0.92 + 0.105 * S);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.spigotY + 0.082 * S, L.rBelly * 0.92 + 0.105 * S], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const wheelRingGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 16);
  const wheelRing = makeMesh('vat_valve_wheel_rim', wheelRingGeo, matBronze);
  wheelRing.rotation.x = Math.PI / 2;
  valvePivot.add(wheelRing);
  wheelRingGeo.dispose();

  const spokeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.132 * S, 6);
  const spokeA = makeMesh('vat_valve_spoke_a', spokeGeo, matBronze);
  spokeA.rotation.z = Math.PI / 2;
  valvePivot.add(spokeA);
  const spokeB = makeMesh('vat_valve_spoke_b', spokeGeo, matBronze);
  spokeB.rotation.x = Math.PI / 2;
  spokeB.position.y = 0.007 * S;
  valvePivot.add(spokeB);
  spokeGeo.dispose();

  const wheelHub = makeMesh('vat_valve_hub', new THREE.SphereGeometry(0.020 * S, 8, 6), matRuneCore, false);
  valvePivot.add(wheelHub);

  // Front Medallion Plate + Circular Gothic Emblem Decal
  const medPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.112 * S, 0.026 * S], [0.098 * S, 0.032 * S], [0, 0.032 * S]
  ], 16));
  const medPlate = markNamedPart(makeMesh('vat_front_medallion', medPlateGeo, matIron));
  medPlate.rotation.x = Math.PI / 2;
  medPlate.position.set(0, L.plinthH + L.vatH * 0.62, L.rBelly * 0.985);
  animGroup.add(medPlate);
  medPlateGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_vat_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#24151B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF2A55';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.68);
    ctx2d.lineTo(w * 0.28, h * 0.68);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF2A55';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + h * 0.04, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IX', cx, h * 0.86, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('vat_front_crest_decal', medPlate, matCrestDecal, [0.175 * S, 0.175 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Back (-Z) Alchemical Siphon Conduit & Pressure Gauge (Back-3/4 Polish, Below Lid Hinge Sweep)
  const pipePts = [
    [0, L.plinthStepH * 0.8, -(L.rPlinth * 0.90)],
    [0, L.plinthH + L.vatH * 0.22, -(L.rBelly + 0.11 * S)],
    [0, L.plinthH + L.vatH * 0.48, -(L.rBelly + 0.09 * S)],
    [0, L.plinthH + L.vatH * 0.52, -(L.rBelly * 0.84)]
  ];
  const pipeGeo = makeTaperedTube(pipePts, [0.036 * S, 0.032 * S, 0.032 * S, 0.038 * S], 14, 10);
  const pipeMesh = markNamedPart(makeMesh('vat_rear_conduit', pipeGeo, matIron));
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.044 * S], [0.062 * S, 0.050 * S], [0, 0.050 * S]
  ], 16));
  const gaugeBody = markNamedPart(makeMesh('vat_rear_gauge', gaugeBodyGeo, matBronze));
  gaugeBody.rotation.x = -Math.PI / 2;
  gaugeBody.position.set(0, L.plinthH + L.vatH * 0.42, -(L.rBelly + 0.115 * S));
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_vat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2E25';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let t = 0; t < 8; t++) {
      const a = Math.PI * 0.75 + (t / 7) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#B81428';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('vat_rear_gauge_face', gaugeBody, matGaugeDecal, [0.11 * S, 0.11 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Structure Knob: Twin Side Hanging Gothic Censer Braziers
  if (hasCenserBraziers) {
    const censerBowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.025 * S, 0.015 * S], [0.095 * S, 0.085 * S],
      [0.108 * S, 0.125 * S], [0.084 * S, 0.125 * S], [0.068 * S, 0.078 * S], [0, 0.065 * S]
    ], 8)));
    const emberGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleY: 0.65, seed: 29 });

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const armAnchorX = sx * (L.rBelly * 0.92);
      const armTipX = sx * (L.rRim + 0.21 * S);
      const armTopY = L.plinthH + L.vatH * 0.80;
      const armLowY = L.plinthH + L.vatH * 0.46;

      const bracketGeo = makeTaperedTube([
        [armAnchorX, armTopY, 0],
        [sx * (L.rRim + 0.09 * S), armTopY + 0.03 * S, 0],
        [armTipX, armTopY - 0.02 * S, 0]
      ], [0.022 * S, 0.018 * S, 0.014 * S], 10, 8);
      animGroup.add(makeMesh(`vat_censer_arm_${sideTag}`, bracketGeo, matIron));
      bracketGeo.dispose();

      makeStrutBetween(`vat_censer_brace_${sideTag}`,
        [armAnchorX, armLowY, 0],
        [sx * (L.rRim + 0.12 * S), armTopY + 0.01 * S, 0],
        0.014 * S, matIron, { embed: 0.02 * S, parent: animGroup });

      const bowlY = L.plinthH + L.vatH * 0.42;
      const chainTop = [armTipX, armTopY - 0.025 * S, 0];
      makeStrutBetween(`vat_censer_chain_${sideTag}`,
        chainTop, [armTipX, bowlY + 0.11 * S, 0],
        0.008 * S, matBronze, { embed: 0.015 * S, parent: animGroup });

      const bowl = markNamedPart(makeMesh(`vat_censer_bowl_${sideTag}`, censerBowlGeo, matIron));
      bowl.position.set(armTipX, bowlY, 0);
      animGroup.add(bowl);

      const ember = makeMesh(`vat_censer_ember_${sideTag}`, emberGeo, matRuneCore, false);
      ember.position.set(armTipX, bowlY + 0.105 * S, 0);
      animGroup.add(ember);
    }
    censerBowlGeo.dispose();
    emberGeo.dispose();
  }

  // 8. Articulated Hinged Gothic Iron Grate Lid (Zeroed Rest Pose at Upper-Rear Rim)
  const hingePinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.24 * S, 10);
  const hingePin = makeMesh('vat_lid_hinge_pin', hingePinGeo, matBronze);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.rimY, -L.rRim);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`vat_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    kn.position.set(sx * 0.085 * S, L.rimY - 0.012 * S, -L.rRim + 0.015 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = L.rRim;
  const outerRingGeo = new THREE.TorusGeometry(L.rLid, 0.024 * S, 8, lodSeg(24, 14));
  const outerRing = markNamedPart(makeMesh('vat_lid_ring', outerRingGeo, matIron));
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.set(0, 0.020 * S, lidCenterZ);
  lidOffset.add(outerRing);
  outerRingGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rLid * 0.46, 0.016 * S, 8, lodSeg(18, 12));
  const innerRing = makeMesh('vat_lid_inner_ring', innerRingGeo, matBronze);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.set(0, 0.046 * S, lidCenterZ);
  lidOffset.add(innerRing);
  innerRingGeo.dispose();

  // Arched Gothic Lattice Bars (Offset in Y at Crossings for Zero Z-Fighting)
  const barOffsets = [-L.rLid * 0.46, 0, L.rLid * 0.46];
  for (let i = 0; i < barOffsets.length; i++) {
    const off = barOffsets[i];
    const span = Math.sqrt(Math.max(0.01, L.rLid * L.rLid - off * off));
    const archY = 0.024 * S + L.lidArchH * (1 - Math.abs(off) / L.rLid * 0.55);

    const barXGeo = makeTaperedTube([
      [-span, 0.020 * S, lidCenterZ + off],
      [0, archY, lidCenterZ + off],
      [span, 0.020 * S, lidCenterZ + off]
    ], 0.012 * S, 10, 6);
    lidOffset.add(makeMesh(`vat_lid_bar_x_${i}`, barXGeo, matIron));
    barXGeo.dispose();

    const barZGeo = makeTaperedTube([
      [off, 0.028 * S, lidCenterZ - span],
      [off, archY + 0.010 * S, lidCenterZ],
      [off, 0.028 * S, lidCenterZ + span]
    ], 0.012 * S, 10, 6);
    lidOffset.add(makeMesh(`vat_lid_bar_z_${i}`, barZGeo, matIron));
    barZGeo.dispose();
  }

  // Front Lid Latch Handle
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.8));
  const latch = makeMesh('vat_lid_latch', latchGeo, matBronze);
  latch.position.set(0, 0.016 * S, lidCenterZ + L.rLid + 0.022 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Central Gothic Crown Finial & Energy Core Crystal (`core_pivot`)
  const crownBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.052 * S, 0.045 * S], [0.036 * S, 0.085 * S], [0, 0.085 * S]
  ], 8)));
  const crownBase = markNamedPart(makeMesh('vat_lid_crown_base', crownBaseGeo, matBronze));
  crownBase.position.set(0, L.lidArchH + 0.022 * S, lidCenterZ);
  lidOffset.add(crownBase);
  crownBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.lidArchH + 0.135 * S, lidCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  crystalGeo.scale(0.82, 1.45, 0.82);
  const crystal = makeMesh('vat_lid_blood_crystal', crystalGeo, matRuneCore, false);
  corePivot.add(crystal);
  crystalGeo.dispose();

  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bloodY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidArchH + 0.215 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('drain_port', animGroup, [0, L.spigotY, L.rBelly * 0.92 + 0.185 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vat_body',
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