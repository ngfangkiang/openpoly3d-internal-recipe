// Asset: gothic_smelter_vat | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Gothic cast-iron smelter vat with stepped octagonal stone plinth, flying buttresses,
// hollow molten crucible basin, asymmetric flue stack, hinged gothic lid, and optional pour spout + ingot mold.

export const meta = {
  id: 'gothic_smelter_vat',
  name: 'Gothic Smelter Vat',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_lid', 'light_source', 'customizable_colorway'],
  sceneTags: ['gothic', 'smelter', 'vat', 'foundry', 'forge', 'crafting', 'dungeon', 'molten'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of molten crucible basin for ore chunks, smelting VFX, or slag skimmers',
    top_stack: 'Apex of hinged gothic crucible lid for alchemical censers or small props',
    slot_1: 'Front pouring spout lip for ladle, ingot mold, or molten pour VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_foundry',
      options: ['obsidian_foundry', 'cathedral_bronze', 'eldritch_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.03
    },
    hasPourSpoutAndMold: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Obsidian Foundry Vat',
      values: { colorway: 'obsidian_foundry', accentColor: '', vatRadius: 0.62, hasPourSpoutAndMold: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bronze Crucible',
      values: { colorway: 'cathedral_bronze', accentColor: '', vatRadius: 0.48, hasPourSpoutAndMold: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Smelter',
      values: { colorway: 'cathedral_bronze', accentColor: '', vatRadius: 0.78, hasPourSpoutAndMold: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Eldritch Night Foundry',
      values: { colorway: 'eldritch_crypt', accentColor: '#00E5FF', vatRadius: 0.65, hasPourSpoutAndMold: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Sealed Cauldron',
      values: { colorway: 'obsidian_foundry', accentColor: '#FF3B6B', vatRadius: 0.72, hasPourSpoutAndMold: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_anvil_station',
    'molten_ingot_rack',
    'foundry_bellows_rig',
    'iron_slag_ladle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_foundry', 'cathedral_bronze', 'eldritch_crypt'], 'obsidian_foundry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatRadius = clamp(options.vatRadius, 0.48, 0.78, 0.62);
  const hasPourSpoutAndMold = options.hasPourSpoutAndMold !== undefined ? Boolean(options.hasPourSpoutAndMold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vatRadius, hasPourSpoutAndMold, openAmount, nightMode, scale: scaleVal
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
    obsidian_foundry: { stone: '#545B66', iron: '#343A44', brass: '#D4A24C', leather: '#5A3A22', slag: '#2C2F36', molten: '#FF7A1A' },
    cathedral_bronze: { stone: '#6E6960', iron: '#433B36', brass: '#E2B45A', leather: '#6B3E26', slag: '#38322E', molten: '#FF9E2C' },
    eldritch_crypt:   { stone: '#494E5C', iron: '#2B303C', brass: '#98A4B4', leather: '#3F3448', slag: '#232630', molten: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_foundry;
  const moltenHex = resolveHex(accentColor, pal.molten);

  const S = scaleVal;
  const rVat = vatRadius * S;
  const rPlinth = rVat * 1.24;
  const plinthH = 0.24 * S;
  const hearthH = 0.22 * S;
  const vatBotY = plinthH + hearthH * 0.72;
  const vatH = 0.68 * S;
  const vatTopY = vatBotY + vatH;
  const moltenY = vatTopY - 0.13 * S;
  const rMolten = rVat * 0.81;
  const rLid = rVat * 0.96;
  const lidDomeH = 0.26 * S;
  const lidHingeZ = -rVat * 0.98;
  const rGauge = 0.088 * S;
  const moldW = 0.42 * S;
  const moldH = 0.11 * S;
  const moldD = 0.24 * S;
  const moldZ = rPlinth + moldD * 0.5 + 0.08 * S;

  const L = strictLayout({
    S, rVat, rPlinth, plinthH, hearthH, vatBotY, vatH, vatTopY,
    moltenY, rMolten, rLid, lidDomeH, lidHingeZ, rGauge,
    moldW, moldH, moldD, moldZ
  });

  const matStone = makeMat('mat_vat_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_vat_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.40, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_vat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_vat_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matSlag = makeMat('mat_vat_slag', 'stone_mineral', {
    color: pal.slag, roughness: 0.90, metalness: 0.04
  });
  const matMolten = makeMat('mat_vat_molten', 'emissive_core', {
    color: moltenHex, roughness: 0.14, metalness: 0.12,
    emissive: moltenHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: moltenHex, dayEmissiveIntensity: 0.45,
    nightEmissive: moltenHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_foundry;
    const mHex = rHex(applied.accentColor, p.molten);
    if (matByName.mat_vat_stone) matByName.mat_vat_stone.color.set(p.stone);
    if (matByName.mat_vat_iron) matByName.mat_vat_iron.color.set(p.iron);
    if (matByName.mat_vat_brass) matByName.mat_vat_brass.color.set(p.brass);
    if (matByName.mat_vat_leather) matByName.mat_vat_leather.color.set(p.leather);
    if (matByName.mat_vat_slag) matByName.mat_vat_slag.color.set(p.slag);
    if (matByName.mat_vat_molten) {
      matByName.mat_vat_molten.color.set(mHex);
      setDayEmissive(matByName.mat_vat_molten, mHex, 0.45);
      setNightEmissive(matByName.mat_vat_molten, mHex, 1.45);
    }
  });

  // 1. Stepped Octagonal Gothic Stone Plinth & Recessed Firebox Hearth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.44],
    [L.rPlinth * 0.93, L.plinthH * 0.52],
    [L.rPlinth * 0.91, L.plinthH * 0.92],
    [L.rPlinth * 0.85, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('vat_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hearthCoreGeo = makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rVat * 0.78, L.plinthH - 0.01 * S],
    [L.rVat * 0.82, L.plinthH + L.hearthH * 0.5],
    [L.rVat * 0.76, L.vatBotY + 0.04 * S],
    [0, L.vatBotY + 0.04 * S]
  ], 16);
  const hearthCore = markNamedPart(makeMesh('vat_firebox_core', hearthCoreGeo, matIron));
  animGroup.add(hearthCore);
  hearthCoreGeo.dispose();

  // Glowing firebox ember windows + gothic grate bars on Front (+Z) and Back (-Z)
  const archFramePts = [
    [-0.17 * S, 0], [0.17 * S, 0], [0.17 * S, 0.14 * S],
    [0.10 * S, 0.22 * S], [0, 0.26 * S], [-0.10 * S, 0.22 * S], [-0.17 * S, 0.14 * S]
  ];
  const archFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archFramePts, 0.07 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const emberGlowGeo = makeBeveledExtrude([
    [-0.12 * S, 0.015 * S], [0.12 * S, 0.015 * S], [0.12 * S, 0.13 * S],
    [0.06 * S, 0.19 * S], [0, 0.215 * S], [-0.06 * S, 0.19 * S], [-0.12 * S, 0.13 * S]
  ], 0.025 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
  const grateBarGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.20 * S, 6);

  for (const [fTag, sz] of [['front', 1], ['back', -1]]) {
    const fZ = sz * (L.rVat * 0.79);
    const archFrame = makeMesh(`vat_firebox_arch_${fTag}`, archFrameGeo, matStone);
    archFrame.position.set(0, L.plinthH - 0.01 * S, fZ);
    animGroup.add(archFrame);

    const emberGlow = makeMesh(`vat_firebox_ember_${fTag}`, emberGlowGeo, matMolten, false);
    emberGlow.position.set(0, L.plinthH, fZ + sz * 0.032 * S);
    animGroup.add(emberGlow);

    for (const [bi, bx] of [[-1, -0.065 * S], [0, 0], [1, 0.065 * S]]) {
      const bar = makeMesh(`vat_firebox_grate_${fTag}_${bi + 2}`, grateBarGeo, matBrass);
      bar.position.set(bx, L.plinthH + 0.105 * S, fZ + sz * 0.048 * S);
      animGroup.add(bar);
    }
  }
  archFrameGeo.dispose(); emberGlowGeo.dispose(); grateBarGeo.dispose();

  // 2. Sculpted Thick-Walled Hollow Cast-Iron Crucible Vat Body
  const vatBodyGeo = makeLatheProfile([
    [0, L.vatBotY],
    [L.rVat * 0.78, L.vatBotY],
    [L.rVat * 0.96, L.vatBotY + L.vatH * 0.20],
    [L.rVat * 1.03, L.vatBotY + L.vatH * 0.54],
    [L.rVat * 0.97, L.vatBotY + L.vatH * 0.84],
    [L.rVat * 1.06, L.vatTopY - 0.045 * S],
    [L.rVat * 1.06, L.vatTopY],
    [L.rVat * 0.85, L.vatTopY],
    [L.rVat * 0.82, L.moltenY - 0.05 * S],
    [0, L.moltenY - 0.07 * S]
  ], 24);
  const vatBody = markNamedPart(makeMesh('vat_crucible_body', vatBodyGeo, matIron));
  animGroup.add(vatBody);
  vatBodyGeo.dispose();

  // 4 Diagonal Gothic Flying-Buttress Legs + Pinnacles
  const buttressPts = [
    [0, 0],
    [L.rPlinth * 0.42, 0],
    [L.rPlinth * 0.36, L.plinthH + 0.18 * S],
    [L.rPlinth * 0.24, L.vatBotY + L.vatH * 0.62],
    [L.rPlinth * 0.14, L.vatTopY - 0.03 * S],
    [-0.04 * S, L.vatTopY - 0.05 * S],
    [-0.04 * S, 0.06 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.11 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const pinnacleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.048 * S, 0.09 * S], [0.016 * S, 0.19 * S], [0, 0.23 * S]
  ], 6)));

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bGroup = makeOffsetGroup(animGroup, `vat_buttress_${i + 1}`, { rot: [0, ang, 0] });
    const bMesh = makeMesh(`vat_buttress_pier_${i + 1}`, buttressGeo, matStone);
    bMesh.position.set(L.rVat * 0.86, L.plinthH * 0.42, 0);
    bGroup.add(bMesh);

    const pin = makeMesh(`vat_buttress_pinnacle_${i + 1}`, pinnacleGeo, matBrass);
    pin.position.set(L.rVat * 1.00, L.vatTopY - 0.06 * S, 0);
    bGroup.add(pin);
  }
  buttressGeo.dispose(); pinnacleGeo.dispose();

  // Twin Forged Brass Hoops + Chunky 1.5x Rivets
  const rivetGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  const hoopSpecs = [
    { name: 'lower', y: L.vatBotY + L.vatH * 0.34, r: L.rVat * 1.035 },
    { name: 'upper', y: L.vatBotY + L.vatH * 0.78, r: L.rVat * 1.005 }
  ];
  for (const hs of hoopSpecs) {
    const hoopGeo = new THREE.TorusGeometry(hs.r, 0.022 * S, 8, 28);
    const hoop = makeMesh(`vat_hoop_${hs.name}`, hoopGeo, matBrass);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, hs.y, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
      const a = (ri / 8) * Math.PI * 2;
      const riv = makeMesh(`vat_rivet_${hs.name}_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(a) * (hs.r + 0.018 * S), hs.y, Math.sin(a) * (hs.r + 0.018 * S));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 3. Molten Metal Pool + Floating Slag Crust Islands Inside Crucible
  const moltenGeo = makeSmoothBlob(L.rMolten, {
    wSeg: 18, hSeg: 10, amp: 0.035, freq: 4.0, scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
  });
  const moltenPool = markNamedPart(makeMesh('vat_molten_pool', moltenGeo, matMolten, false));
  moltenPool.position.set(0, L.moltenY, 0);
  animGroup.add(moltenPool);
  moltenGeo.dispose();

  const slagSpecs = [
    { id: 1, x: -0.24, z: 0.16, r: 0.11, sy: 0.32 },
    { id: 2, x: 0.22, z: -0.18, r: 0.095, sy: 0.28 },
    { id: 3, x: 0.06, z: 0.28, r: 0.075, sy: 0.34 }
  ];
  for (const sl of slagSpecs) {
    const slGeo = makeFaceted(makeSmoothBlob(sl.r * S, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.25, scaleY: sl.sy, scaleZ: 0.9, seed: sl.id * 17
    }));
    const slMesh = makeMesh(`vat_slag_crust_${sl.id}`, slGeo, matSlag);
    slMesh.position.set(sl.x * L.rMolten, L.moltenY + 0.028 * S, sl.z * L.rMolten);
    slMesh.rotation.y = (rand() - 0.5) * 2.4;
    animGroup.add(slMesh);
    slGeo.dispose();
  }

  // 4. Asymmetric Rear-Left Gothic Chimney Flue Stack (Clear of Lid Sweep Arc!)
  const flueBaseX = -L.rVat * 0.94;
  const flueBaseZ = -L.rVat * 0.68;
  const fluePts = [
    [flueBaseX + 0.12 * S, L.vatBotY + L.vatH * 0.42, flueBaseZ + 0.10 * S],
    [flueBaseX - 0.08 * S, L.vatBotY + L.vatH * 0.52, flueBaseZ - 0.06 * S],
    [flueBaseX - 0.14 * S, L.vatTopY + 0.10 * S, flueBaseZ - 0.10 * S],
    [flueBaseX - 0.14 * S, L.vatTopY + 0.56 * S, flueBaseZ - 0.10 * S]
  ];
  const flueGeo = makeTaperedTube(fluePts, [0.095 * S, 0.085 * S, 0.078 * S, 0.072 * S], 18, 10, { capEnds: true });
  const fluePipe = markNamedPart(makeMesh('vat_chimney_flue', flueGeo, matIron));
  animGroup.add(fluePipe);
  flueGeo.dispose();

  const flueCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S], [0.085 * S, 0.06 * S], [0.02 * S, 0.16 * S], [0, 0.18 * S]
  ], 8)));
  const flueCap = makeMesh('vat_chimney_cap', flueCapGeo, matBrass);
  flueCap.position.set(flueBaseX - 0.14 * S, L.vatTopY + 0.55 * S, flueBaseZ - 0.10 * S);
  animGroup.add(flueCap);
  flueCapGeo.dispose();

  const flueBrace = makeStrutBetween(
    'vat_chimney_brace',
    [flueBaseX + 0.06 * S, L.vatTopY - 0.08 * S, flueBaseZ + 0.04 * S],
    [flueBaseX - 0.14 * S, L.vatTopY + 0.14 * S, flueBaseZ - 0.10 * S],
    0.018 * S, matBrass, { embed: 0.02 * S, parent: animGroup }
  );
  markNamedPart(flueBrace);

  // 5. Circular Brass Thermal Pressure Gauge + Canvas Dial Decal (Front-Left Flank)
  const gaugeGroup = makeOffsetGroup(animGroup, 'vat_gauge_mount', { rot: [0, -Math.PI * 0.22, 0] });
  const gaugeHousingGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rGauge, -0.02 * S], [L.rGauge * 1.04, 0.042 * S], [L.rGauge * 0.92, 0.048 * S], [0, 0.048 * S]
  ], 18);
  const gaugeHousing = markNamedPart(makeMesh('vat_pressure_gauge', gaugeHousingGeo, matBrass));
  gaugeHousing.rotation.x = Math.PI / 2;
  gaugeHousing.position.set(0, L.vatBotY + L.vatH * 0.56, L.rVat * 1.02);
  gaugeGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_vat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F2E8D2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2E20';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = t >= 6 ? '#D9381E' : '#2C241B';
      ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2C241B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SMELT', cx, cy + r * 0.44, r * 1.15);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A2E20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

  mountSurfaceDecal('vat_gauge_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: gaugeHousing
  });

  // 6. Articulated Hinged Gothic Domed Lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.vatTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.24 * S, 10);
  const hingePin = makeMesh('vat_lid_hinge_barrel', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  lidPivot.add(hingePin);
  hingePinGeo.dispose();

  const lidCenterZ = -L.lidHingeZ;
  const lidDomeGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.03 * S],
    [L.rLid * 0.88, 0.022 * S],
    [L.rLid * 0.94, 0],
    [L.rLid * 1.03, 0],
    [L.rLid * 1.03, 0.042 * S],
    [L.rLid * 0.86, L.lidDomeH * 0.56],
    [L.rLid * 0.36, L.lidDomeH * 0.94],
    [0, L.lidDomeH]
  ], 20);
  const lidDome = markNamedPart(makeMesh('vat_gothic_lid', lidDomeGeo, matIron));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  // Crossed gothic brass ribs + apex spire finial + front pull handle on lid
  for (let ri = 0; ri < 4; ri++) {
    const a = ri * Math.PI * 0.5;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const ribPts = [
      [ca * L.rLid * 0.99, 0.03 * S, lidCenterZ + sa * L.rLid * 0.99],
      [ca * L.rLid * 0.72, L.lidDomeH * 0.68, lidCenterZ + sa * L.rLid * 0.72],
      [ca * L.rLid * 0.28, L.lidDomeH * 0.98, lidCenterZ + sa * L.rLid * 0.28],
      [0, L.lidDomeH + 0.015 * S, lidCenterZ]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S], 10, 6, { capEnds: true });
    const rib = makeMesh(`vat_lid_rib_${ri + 1}`, ribGeo, matBrass);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.056 * S, 0.05 * S], [0.078 * S, 0.08 * S], [0.026 * S, 0.16 * S], [0, 0.22 * S]
  ], 6)));
  const spire = markNamedPart(makeMesh('vat_lid_finial', spireGeo, matBrass));
  spire.position.set(0, L.lidDomeH - 0.01 * S, lidCenterZ);
  lidOffset.add(spire);
  spireGeo.dispose();

  const handlePts = [
    [-0.10 * S, 0.03 * S, lidCenterZ + L.rLid * 0.96],
    [-0.10 * S, 0.04 * S, lidCenterZ + L.rLid * 1.12],
    [0.10 * S, 0.04 * S, lidCenterZ + L.rLid * 1.12],
    [0.10 * S, 0.03 * S, lidCenterZ + L.rLid * 0.96]
  ];
  const lidHandleGeo = makeTaperedTube(handlePts, 0.016 * S, 12, 8, { capEnds: true });
  const lidHandle = makeMesh('vat_lid_handle', lidHandleGeo, matBrass);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 7. Side Slag/Pour Control Lever (lever_pivot on +X flank)
  const leverX = L.rVat + 0.06 * S;
  const leverY = L.vatBotY + L.vatH * 0.56;
  const leverZ = 0.06 * S;
  const leverBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.14 * S, 0.14 * S, 0.014 * S, 1, 2.8));
  const leverBracket = makeMesh('vat_lever_housing', leverBracketGeo, matIron);
  leverBracket.position.set(L.rVat + 0.015 * S, leverY, leverZ);
  animGroup.add(leverBracket);
  leverBracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ], {
    role: 'control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(-0.25 + openAmount * 0.55), 0, 0] });

  const leverRod = makeStrutBetween('vat_lever_rod', [0, 0, 0], [0.04 * S, 0.32 * S, 0], 0.014 * S, matBrass, {
    embed: 0.015 * S, parent: leverOffset
  });
  markNamedPart(leverRod);

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.01 * S], [0.028 * S, 0.06 * S], [0.025 * S, 0.13 * S], [0.018 * S, 0.15 * S], [0, 0.16 * S]
  ], 10);
  const leverGrip = makeMesh('vat_lever_grip', leverGripGeo, matLeather);
  leverGrip.position.set(0.04 * S, 0.30 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Structure Toggle: Gothic Pouring Spout + Floor Cast-Iron Ingot Mold Tray
  let moldTray = null;
  if (hasPourSpoutAndMold) {
    const spoutCheekPts = [
      [0, -0.06 * S], [0.28 * S, -0.04 * S], [0.32 * S, 0.04 * S],
      [0.24 * S, 0.08 * S], [0, 0.09 * S]
    ];
    const spoutCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutCheekPts, 0.028 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const cheek = makeMesh(`vat_spout_cheek_${sTag}`, spoutCheekGeo, matIron);
      cheek.position.set(sx * 0.075 * S, L.vatTopY - 0.07 * S, L.rVat * 0.90);
      animGroup.add(cheek);
    }
    spoutCheekGeo.dispose();

    const spoutFloorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.036 * S, 0.30 * S, 0.008 * S, 1, 2.8));
    const spoutFloor = markNamedPart(makeMesh('vat_pour_spout', spoutFloorGeo, matIron));
    spoutFloor.position.set(0, L.vatTopY - 0.115 * S, L.rVat * 0.90 + 0.13 * S);
    spoutFloor.rotation.x = 0.08;
    animGroup.add(spoutFloor);
    spoutFloorGeo.dispose();

    const spoutStreamGeo = makeRoundedBox(0.085 * S, 0.020 * S, 0.26 * S, 0.006 * S, 1, 2.6);
    const spoutStream = makeMesh('vat_spout_molten_stream', spoutStreamGeo, matMolten, false);
    spoutStream.position.set(0, L.vatTopY - 0.092 * S, L.rVat * 0.90 + 0.12 * S);
    spoutStream.rotation.x = 0.08;
    animGroup.add(spoutStream);
    spoutStreamGeo.dispose();

    // Floor Cast-Iron Ingot Mold Tray (cleanly spaced in front of stone plinth, y = 0)
    const moldGeo = makeRecessedPanel(L.moldW, L.moldH, L.moldD, 0.034 * S, L.moldH * 0.62, 0.010 * S, { upAxis: '+y' });
    moldTray = markNamedPart(makeMesh('vat_ingot_mold_tray', moldGeo, matIron));
    moldTray.position.set(0, L.moldH * 0.5, L.moldZ);
    animGroup.add(moldTray);
    moldGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.044 * S, 0.13 * S, 0.008 * S, {
      segments: 1, smoothness: 2.6, taper: 0.78
    }));
    for (const [ii, ix] of [[1, -0.085 * S], [2, 0.085 * S]]) {
      const ingot = makeMesh(`vat_cooling_ingot_${ii}`, ingotGeo, matMolten, false);
      ingot.position.set(ix, L.moldH * 0.58, L.moldZ);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.moltenY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.21 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.vatTopY - 0.05 * S, L.rVat + (hasPourSpoutAndMold ? 0.28 : 0.08) * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(vatBody, {
    name: 'col_smelter_vat',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (moldTray) {
    addAutoCollider(moldTray, {
      name: 'col_ingot_mold',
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