// Asset: arena_minion_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Fortified stylized arena minion spawning gate with hinged ironbound doors, rising portcullis, recessed spawn alcove, and spinning core crystal.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, portcullis_pivot, core_pivot) | Zeroed Rest Pose | 6 analytical colliders.

export const meta = {
  id: 'arena_minion_gate',
  name: 'Arena Minion Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'minion_spawner', 'wave_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'minion', 'gate', 'spawner', 'moba', 'trigger', 'dungeon', 'portal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of gate threshold for minion spawn portal VFX or wave trigger markers',
    top_stack: 'Crown battlement deck for placing team crests, banners, or turret beacons',
    slot_1: 'Left bastion pier capital for flame braziers or lane status crystals',
    slot_2: 'Right bastion pier capital for flame braziers or lane status crystals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'azure_citadel', 'gilded_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.10,
      max: 3.00,
      step: 0.10
    },
    hasBraziersAndBanners: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crimson Gate',
      values: {
        colorway: 'obsidian_crimson', accentColor: '', gateWidth: 2.50,
        hasBraziersAndBanners: true, openAmount: 0.0, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sandstone Gate',
      values: {
        colorway: 'gilded_sandstone', accentColor: '', gateWidth: 2.10,
        hasBraziersAndBanners: false, openAmount: 0.0, nightMode: false, scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Citadel Wave Gate',
      values: {
        colorway: 'azure_citadel', accentColor: '', gateWidth: 3.00,
        hasBraziersAndBanners: true, openAmount: 0.7, nightMode: false, scale: 1.20
      }
    },
    night_or_state: {
      label: 'Active Night Spawn Gate',
      values: {
        colorway: 'obsidian_crimson', accentColor: '#FF3B6B', gateWidth: 2.60,
        hasBraziersAndBanners: true, openAmount: 0.8, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Siege Portal Gate',
      values: {
        colorway: 'azure_citadel', accentColor: '#00E5FF', gateWidth: 2.80,
        hasBraziersAndBanners: false, openAmount: 0.4, nightMode: false, scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_lane_beacon',
    'arena_spawn_pad',
    'arena_defense_turret',
    'arena_minion_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'azure_citadel', 'gilded_sandstone'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 2.10, 3.00, 2.50);
  const hasBraziersAndBanners = options.hasBraziersAndBanners !== undefined ? Boolean(options.hasBraziersAndBanners) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, gateWidth, hasBraziersAndBanners, openAmount, nightMode, scale: scaleVal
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
    obsidian_crimson: {
      stone: '#5E6572',
      stoneDark: '#3F4550',
      wood: '#6A4128',
      iron: '#343B46',
      brass: '#D4A24C',
      cloth: '#C93B4B',
      core: '#FF3B6B',
      ember: '#FF9E2C'
    },
    azure_citadel: {
      stone: '#7B8594',
      stoneDark: '#525C6B',
      wood: '#7C5434',
      iron: '#3E4856',
      brass: '#DFB256',
      cloth: '#2F6FD6',
      core: '#00E5FF',
      ember: '#5CE1FF'
    },
    gilded_sandstone: {
      stone: '#C4A87C',
      stoneDark: '#8F7552',
      wood: '#7A4C2A',
      iron: '#433D38',
      brass: '#E0AE46',
      cloth: '#B8433E',
      core: '#FF9E2C',
      ember: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const coreHex = resolveHex(accentColor, pal.core);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalW = gateWidth * S;
  const pierW = 0.52 * S;
  const pierD = 0.76 * S;
  const plinthH = 0.14 * S;
  const openingW = Math.max(1.06 * S, totalW - pierW * 2);
  const openingH = 1.62 * S;
  const pierH = openingH + 0.34 * S;
  const pierX = openingW * 0.5 + pierW * 0.5;
  const headerH = 0.56 * S;
  const headerY = plinthH + openingH + headerH * 0.5;
  const crownTopY = plinthH + openingH + headerH + 0.14 * S;
  const pierTopY = plinthH + pierH + 0.11 * S;
  const pierFrontZ = pierD * 0.5;
  const doorHingeZ = pierFrontZ - 0.11 * S;
  const doorThick = 0.085 * S;
  const doorLeafW = openingW * 0.5 - 0.018 * S;
  const doorLeafH = openingH - 0.03 * S;
  const portcullisZ = doorHingeZ - 0.17 * S;
  const portcullisH = openingH * 0.78;
  const portcullisLift = openingH * 0.52;
  const alcoveD = 0.42 * S;
  const alcoveZ = -pierD * 0.5 - alcoveD * 0.34;
  const coreY = plinthH + openingH + headerH * 0.52;
  const coreZ = pierFrontZ + 0.11 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalW, pierW, pierD, plinthH, openingW, openingH, pierH, pierX,
    headerH, headerY, crownTopY, pierTopY, pierFrontZ,
    doorHingeZ, doorThick, doorLeafW, doorLeafH,
    portcullisZ, portcullisH, portcullisLift,
    alcoveD, alcoveZ, coreY, coreZ, smooth,
    hasBraziersAndBanners
  });

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_gate_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_gate_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_gate_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.40 : 0.26,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_gate_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const cHex = rHex(applied.accentColor, p.core);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_dark) matByName.mat_gate_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_cloth) matByName.mat_gate_cloth.color.set(p.cloth);
    if (matByName.mat_gate_core) {
      matByName.mat_gate_core.color.set(cHex);
      setDayEmissive(matByName.mat_gate_core, cHex, 0.26);
      setNightEmissive(matByName.mat_gate_core, cHex, 1.40);
    }
    if (matByName.mat_gate_ember) {
      matByName.mat_gate_ember.color.set(eHex);
      setDayEmissive(matByName.mat_gate_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_gate_ember, eHex, 1.30);
    }
  });

  // 1. Stepped Threshold Plinth & Front Minion Ramp
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.18 * S, L.plinthH * 0.56, L.pierD + 0.34 * S, 0.024 * S, 2, L.smooth));
  const plinthBase = markNamedPart(makeMesh('gate_plinth_base', plinthBaseGeo, matStoneDark));
  plinthBase.position.set(0, L.plinthH * 0.28, 0.02 * S);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.06 * S, L.plinthH * 0.48, L.pierD + 0.20 * S, 0.020 * S, 2, L.smooth));
  const plinthTop = markNamedPart(makeMesh('gate_threshold_slab', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthH * 0.76, 0.02 * S);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const rampPts = [
    [-L.openingW * 0.48, 0],
    [L.openingW * 0.48, 0],
    [L.openingW * 0.44, L.plinthH * 0.88],
    [-L.openingW * 0.44, L.plinthH * 0.88]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 0.20 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 }));
  const rampMesh = makeMesh('gate_front_ramp', rampGeo, matStoneDark);
  rampMesh.position.set(0, 0.01 * S, L.pierFrontZ + 0.16 * S);
  rampMesh.rotation.x = 0.22;
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const runeStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW * 0.72, 0.016 * S, 0.075 * S, 0.005 * S, 1, 2.8));
  const runeStrip = makeMesh('gate_threshold_rune', runeStripGeo, matCore, false);
  runeStrip.position.set(0, L.plinthH + 0.002 * S, L.doorHingeZ + 0.10 * S);
  animGroup.add(runeStrip);
  runeStripGeo.dispose();

  // 2. Twin Fortified Bastion Piers (Tapered + Stepped Footings & Capitals)
  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.10 * S, 0.20 * S, L.pierD + 0.10 * S, 0.022 * S, 2, L.smooth, 0.94));
  const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.028 * S, 2, L.smooth, 0.92));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.12 * S, 0.15 * S, L.pierD + 0.12 * S, 0.022 * S, 2, L.smooth, 1.04));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.04 * S, 0.08 * S, L.pierD + 0.04 * S, 0.014 * S, 1, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.14 * S, 0], [0.15 * S, 0.05 * S], [0.09 * S, 0.14 * S], [0.11 * S, 0.20 * S], [0.05 * S, 0.30 * S], [0, 0.34 * S]
  ], 10));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pierX;

    const footing = makeMesh(`gate_pier_footing_${tag}`, footingGeo, matStoneDark);
    footing.position.set(px, L.plinthH + 0.09 * S, 0);
    animGroup.add(footing);

    const pier = markNamedPart(makeMesh(`gate_pier_${tag}`, pierGeo, matStone));
    pier.position.set(px, L.plinthH + L.pierH * 0.5, 0);
    animGroup.add(pier);

    const midBand = makeMesh(`gate_pier_band_${tag}`, bandGeo, matIron);
    midBand.position.set(px, L.plinthH + L.pierH * 0.56, 0);
    animGroup.add(midBand);

    const cap = makeMesh(`gate_pier_cap_${tag}`, capGeo, matStoneDark);
    cap.position.set(px, L.plinthH + L.pierH + 0.055 * S, 0);
    animGroup.add(cap);

    const finial = makeMesh(`gate_pier_finial_${tag}`, finialGeo, matStone);
    finial.position.set(px, L.pierTopY + 0.01 * S, -0.06 * S);
    animGroup.add(finial);
  }
  footingGeo.dispose(); pierGeo.dispose(); capGeo.dispose(); bandGeo.dispose(); finialGeo.dispose();

  // 3. Vaulted Arch Header, Keystone, Battlements & Portcullis Winch Housing
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW + L.pierW * 0.72, L.headerH, L.pierD - 0.06 * S, 0.026 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('gate_arch_header', headerGeo, matStone));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW + L.pierW * 0.88, 0.13 * S, L.pierD + 0.06 * S, 0.020 * S, 2, L.smooth, 1.03));
  const corniceMesh = makeMesh('gate_crown_cornice', corniceGeo, matStoneDark);
  corniceMesh.position.set(0, L.plinthH + L.openingH + L.headerH + 0.055 * S, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  // Arch corner spandrel brackets (giving an iconic arched portal silhouette)
  const spandrelPts = [
    [0, 0], [0.34 * S, 0], [0.34 * S, -0.06 * S], [0.16 * S, -0.14 * S], [0.06 * S, -0.28 * S], [0, -0.34 * S]
  ];
  const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, L.pierD - 0.14 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const spandrel = makeMesh(`gate_arch_spandrel_${tag}`, spandrelGeo, matStoneDark);
    spandrel.position.set(sx * (L.openingW * 0.5 + 0.01 * S), L.plinthH + L.openingH + 0.02 * S, 0);
    if (sx > 0) spandrel.rotation.y = Math.PI;
    animGroup.add(spandrel);
  }
  spandrelGeo.dispose();

  // Central sculpted keystone
  const keystonePts = [
    [-0.17 * S, 0.22 * S], [0.17 * S, 0.22 * S],
    [0.12 * S, -0.16 * S], [0, -0.22 * S], [-0.12 * S, -0.16 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.14 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const keystoneMesh = markNamedPart(makeMesh('gate_arch_keystone', keystoneGeo, matStoneDark));
  keystoneMesh.position.set(0, L.plinthH + L.openingH + 0.14 * S, L.pierFrontZ - 0.02 * S);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  // Battlement crenels along top crown (top-down polish)
  const crenelCount = 5;
  const crenelSpan = L.openingW * 0.88;
  const crenelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.16 * S, 0.016 * S, 1, 2.6));
  for (let i = 0; i < crenelCount; i++) {
    const t = crenelCount > 1 ? i / (crenelCount - 1) : 0.5;
    const cx = (t - 0.5) * crenelSpan;
    const crenel = makeMesh(`gate_crown_crenel_${i + 1}`, crenelGeo, matStone);
    crenel.position.set(cx, L.crownTopY + 0.06 * S, L.pierFrontZ - 0.12 * S);
    animGroup.add(crenel);
  }
  crenelGeo.dispose();

  // Top portcullis winch roof housing (top-down & rear polish)
  const winchRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW * 0.62, 0.19 * S, 0.34 * S, 0.022 * S, 2, L.smooth, 0.90));
  const winchRoof = makeMesh('gate_winch_housing', winchRoofGeo, matIron);
  winchRoof.position.set(0, L.crownTopY + 0.08 * S, L.portcullisZ);
  animGroup.add(winchRoof);
  winchRoofGeo.dispose();

  // 4. Recessed Spawn Alcove Chamber (Prevents BLIND_SEALED_DOOR; gives real depth behind open doors)
  const alcoveW = L.openingW + 0.22 * S;
  const alcoveH = L.openingH + 0.14 * S;
  const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, L.alcoveD, 0.14 * S, L.alcoveD * 0.72, 0.018 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('gate_spawn_alcove', alcoveGeo, matStoneDark));
  alcoveMesh.position.set(0, L.plinthH + alcoveH * 0.5 - 0.01 * S, L.alcoveZ);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  // Rear diagonal stone buttresses & iron cross-braces (Back-3/4 Polish)
  const buttressPts = [
    [-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, L.openingH * 0.82], [-0.06 * S, L.openingH * 0.82]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.22 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const buttress = makeMesh(`gate_rear_buttress_${tag}`, buttressGeo, matStone);
    buttress.position.set(sx * (L.pierX - 0.04 * S), L.plinthH, -L.pierD * 0.5 - 0.14 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const rearBackZ = L.alcoveZ - L.alcoveD * 0.5 - 0.02 * S;
  makeStrutBetween('gate_rear_brace_a', [-L.openingW * 0.42, L.plinthH + 0.18 * S, rearBackZ], [L.openingW * 0.42, L.plinthH + L.openingH - 0.12 * S, rearBackZ], 0.028 * S, matIron, { parent: animGroup });
  makeStrutBetween('gate_rear_brace_b', [L.openingW * 0.42, L.plinthH + 0.18 * S, rearBackZ], [-L.openingW * 0.42, L.plinthH + L.openingH - 0.12 * S, rearBackZ], 0.028 * S, matIron, { parent: animGroup });

  // Inner spawn portal rune ring (subtle recessed glow inside alcove)
  const portalRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(Math.min(L.openingW, L.openingH) * 0.34, 0.028 * S, 8, 20));
  const portalRing = makeMesh('gate_portal_ring', portalRingGeo, matBrass);
  portalRing.position.set(0, L.plinthH + L.openingH * 0.48, L.alcoveZ - L.alcoveD * 0.10);
  animGroup.add(portalRing);
  portalRingGeo.dispose();

  const portalCoreGeo = new THREE.TorusGeometry(Math.min(L.openingW, L.openingH) * 0.29, 0.014 * S, 6, 18);
  const portalCore = makeMesh('gate_portal_glow_ring', portalCoreGeo, matCore, false);
  portalCore.position.set(0, L.plinthH + L.openingH * 0.48, L.alcoveZ - L.alcoveD * 0.08);
  animGroup.add(portalCore);
  portalCoreGeo.dispose();

  // 5. Articulated Double-Leaf Ironbound Oak Doors (hinge_mechanism, Zeroed Rest Pose)
  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorLeafH, L.doorThick, 0.016 * S, 2, L.smooth));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW * 0.86, 0.075 * S, L.doorThick + 0.022 * S, 0.008 * S, 1, 2.8));
  const frameEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.doorLeafH + 0.01 * S, L.doorThick + 0.016 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const ringPullGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 14);
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.13 * S, 8);

  const doorLOffsetRef = [];
  const doorROffsetRef = [];

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hingeX = sx * (L.openingW * 0.5 - 0.008 * S);
    const openSign = sx > 0 ? 1 : -1; // +X left hinge opens outward (+Z) with +Y rot; -X right hinge opens outward (+Z) with -Y rot
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.plinthH + 0.015 * S, L.doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [0, 105] } : { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }));

    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, openSign * openAmount * 1.48, 0]
    });
    if (sx > 0) doorLOffsetRef.push(doorOffset);
    else doorROffsetRef.push(doorOffset);

    const leafCenterX = -sx * (L.doorLeafW * 0.5 + 0.006 * S);
    const leaf = markNamedPart(makeMesh(`gate_door_leaf_${tag}`, leafGeo, matWood));
    leaf.position.set(leafCenterX, L.doorLeafH * 0.5, 0);
    doorOffset.add(leaf);

    const outerTrim = makeMesh(`gate_door_trim_outer_${tag}`, frameEdgeGeo, matIron);
    outerTrim.position.set(-sx * 0.032 * S, L.doorLeafH * 0.5, 0);
    doorOffset.add(outerTrim);

    const innerTrim = makeMesh(`gate_door_trim_inner_${tag}`, frameEdgeGeo, matBrass);
    innerTrim.position.set(-sx * (L.doorLeafW - 0.022 * S), L.doorLeafH * 0.5, 0);
    doorOffset.add(innerTrim);

    for (const [sIdx, syFrac] of [[1, 0.20], [2, 0.52], [3, 0.82]]) {
      const sy = L.doorLeafH * syFrac;
      const strap = makeMesh(`gate_door_strap_${tag}_${sIdx}`, strapGeo, matIron);
      strap.position.set(leafCenterX, sy, 0);
      doorOffset.add(strap);

      for (const rzSign of [-1, 1]) {
        const rivet = makeMesh(`gate_door_rivet_${tag}_${sIdx}_${rzSign > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(-sx * (L.doorLeafW * 0.72), sy, rzSign * (L.doorThick * 0.5 + 0.014 * S));
        doorOffset.add(rivet);
      }

      if (sIdx !== 2) {
        const barrel = makeMesh(`gate_hinge_barrel_${tag}_${sIdx}`, hingeBarrelGeo, matIron);
        barrel.position.set(0, sy, L.doorThick * 0.46);
        doorOffset.add(barrel);
      }
    }

    const pullRing = makeMesh(`gate_door_ring_${tag}`, ringPullGeo, matBrass);
    pullRing.position.set(-sx * (L.doorLeafW * 0.78), L.doorLeafH * 0.45, L.doorThick * 0.5 + 0.026 * S);
    pullRing.rotation.x = 0.25;
    doorOffset.add(pullRing);
  }
  leafGeo.dispose(); strapGeo.dispose(); frameEdgeGeo.dispose(); rivetGeo.dispose(); ringPullGeo.dispose(); hingeBarrelGeo.dispose();

  // 6. Sliding Iron Portcullis Grille (prismatic_slide Y, recessed cleanly behind doors)
  const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.plinthH + 0.02 * S, L.portcullisZ], {
    role: 'portcullis_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.portcullisLift] },
    defaultOpenRatio: openAmount
  }));
  const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', {
    pos: [0, openAmount * L.portcullisLift, 0]
  });

  const barCount = 5;
  const rBar = 0.020 * S;
  const vBarGeo = new THREE.CylinderGeometry(rBar, rBar, L.portcullisH, 8);
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rBar * 1.35, 0.11 * S, 6)));
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.06 * S, 0.052 * S, 0.056 * S, 0.008 * S, 1, 2.8));

  for (let bi = 0; bi < barCount; bi++) {
    const t = barCount > 1 ? bi / (barCount - 1) : 0.5;
    const bx = (t - 0.5) * (L.openingW * 0.78);
    const vBar = makeMesh(`portcullis_vbar_${bi + 1}`, vBarGeo, matIron);
    vBar.position.set(bx, L.portcullisH * 0.5 + 0.06 * S, 0);
    portcullisOffset.add(vBar);

    const spike = makeMesh(`portcullis_spike_${bi + 1}`, spikeGeo, matBrass);
    spike.position.set(bx, 0.03 * S, 0);
    spike.rotation.x = Math.PI;
    portcullisOffset.add(spike);
  }
  for (const [hi, hyFrac] of [[1, 0.18], [2, 0.54], [3, 0.90]]) {
    const hBar = makeMesh(`portcullis_hbar_${hi}`, hBarGeo, matIron);
    hBar.position.set(0, L.portcullisH * hyFrac + 0.06 * S, 0);
    portcullisOffset.add(hBar);
  }
  vBarGeo.dispose(); spikeGeo.dispose(); hBarGeo.dispose();

  // 7. Standard Energy Core Node (core_pivot, role: 'energy_core')
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, -0.02 * S], [0.14 * S, -0.02 * S], [0.11 * S, -0.14 * S], [-0.11 * S, -0.14 * S]],
    0.10 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const coreCradle = makeMesh('gate_core_cradle', cradleGeo, matBrass);
  coreCradle.position.set(0, L.coreY - 0.06 * S, L.coreZ - 0.04 * S);
  animGroup.add(coreCradle);
  cradleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY + 0.04 * S, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.8 }
  }));
  const rCore = 0.095 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const coreCrystal = markNamedPart(makeMesh('gate_spawn_crystal', crystalGeo, matCore, false));
  corePivot.add(coreCrystal);
  crystalGeo.dispose();

  const coreHaloGeo = new THREE.TorusGeometry(rCore * 1.18, 0.014 * S, 8, 16);
  const coreHalo = makeMesh('gate_core_halo_ring', coreHaloGeo, matBrass);
  coreHalo.rotation.x = Math.PI * 0.5;
  corePivot.add(coreHalo);
  coreHaloGeo.dispose();

  // 8. Macro Asymmetric Hero Accent: Left-Pier Wave Winch & Chain Drum (+X outer flank)
  const rDrum = 0.095 * S;
  const winchBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.28 * S, 0.014 * S, 1, 2.8));
  const winchX = L.pierX + L.pierW * 0.5 + 0.06 * S;
  const winchY = L.plinthH + L.pierH * 0.42;
  const winchBracket = markNamedPart(makeMesh('gate_winch_bracket_l', winchBracketGeo, matIron));
  winchBracket.position.set(winchX, winchY, 0.02 * S);
  animGroup.add(winchBracket);
  winchBracketGeo.dispose();

  const drumGeo = new THREE.CylinderGeometry(rDrum, rDrum, 0.20 * S, 12);
  const drumMesh = makeMesh('gate_winch_drum_l', drumGeo, matBrass);
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(winchX + 0.05 * S, winchY, 0.02 * S);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  makeStrutBetween(
    'gate_winch_chain_l',
    [winchX + 0.05 * S, winchY + rDrum * 0.8, 0.02 * S],
    [L.pierX + L.pierW * 0.35, L.plinthH + L.pierH * 0.90, L.portcullisZ],
    0.018 * S, matIron, { parent: animGroup }
  );
  makeStrutBetween(
    'gate_winch_crank_l',
    [winchX + 0.05 * S, winchY, 0.14 * S],
    [winchX + 0.08 * S, winchY + 0.18 * S, 0.20 * S],
    0.016 * S, matBrass, { parent: animGroup }
  );

  // 9. Toggleable Structure Knob: Twin Arena Fire Braziers & Hanging Lane Banners
  if (L.hasBraziersAndBanners) {
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.06 * S, 0], [0.10 * S, 0.06 * S], [0.19 * S, 0.16 * S],
      [0.21 * S, 0.21 * S], [0.16 * S, 0.21 * S], [0.13 * S, 0.11 * S], [0, 0.08 * S]
    ], 12));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115 * S, 0)));
    emberGeo.scale(1.0, 0.68, 1.0);
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.24 * S, 0.014 * S, 1, 2.8));
    const rodGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.36 * S, 8);
    const bannerGeo = makeSubdividedSheet(0.30 * S, 0.68 * S, 0.018 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      curveZ: 0.03 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.pierX;
      const bz = L.pierFrontZ + 0.12 * S;
      const by = L.plinthH + L.pierH * 0.78;

      const corbel = makeMesh(`gate_brazier_corbel_${tag}`, corbelGeo, matIron);
      corbel.position.set(bx, by - 0.06 * S, bz - 0.06 * S);
      animGroup.add(corbel);

      const bowl = markNamedPart(makeMesh(`gate_brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, by - 0.01 * S, bz);
      animGroup.add(bowl);

      const ember = makeMesh(`gate_brazier_ember_${tag}`, emberGeo, matEmber, false);
      ember.position.set(bx, by + 0.19 * S, bz);
      ember.rotation.y = (rand() - 0.5) * 0.4;
      animGroup.add(ember);

      const bannerY = L.plinthH + L.pierH * 0.50;
      const rod = makeMesh(`gate_banner_rod_${tag}`, rodGeo, matBrass);
      rod.rotation.z = Math.PI * 0.5;
      rod.position.set(bx, bannerY + 0.02 * S, L.pierFrontZ + 0.055 * S);
      animGroup.add(rod);

      const banner = markNamedPart(makeMesh(`gate_lane_banner_${tag}`, bannerGeo, matCloth));
      banner.position.set(bx, bannerY, L.pierFrontZ + 0.055 * S);
      animGroup.add(banner);
    }
    bowlGeo.dispose(); emberGeo.dispose(); corbelGeo.dispose(); rodGeo.dispose(); bannerGeo.dispose();
  }

  // 10. Crisp 512px Heraldic Arena Crest Decal on Header Plaque
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.045 * S, 0.010 * S, 1, 2.8));
  const plaqueMesh = makeMesh('gate_header_plaque', plaqueGeo, matBrass);
  plaqueMesh.position.set(0, L.plinthH + L.openingH + L.headerH * 0.78, L.pierFrontZ - 0.01 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B2F3A',
      primaryColor: pal.cloth,
      accentColor: pal.brass,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MINION GATE', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.24, transparent: false });

  mountSurfaceDecal('gate_header_crest_decal', plaqueMesh, matCrestDecal, [0.50 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 11. Strongly-Bound Sockets (hinge_mechanism contract + SocketTag enum)
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.17 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pierX, L.pierTopY + 0.02 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.pierX, L.pierTopY + 0.02 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  // 12. Analytical Colliders (6 primitives: openable archway allows minions to pass through!)
  addCollider({
    name: 'col_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pierX, L.plinthH + L.pierH * 0.5, 0],
    halfExtents: [L.pierW * 0.52, L.pierH * 0.52, L.pierD * 0.52],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pierX, L.plinthH + L.pierH * 0.5, 0],
    halfExtents: [L.pierW * 0.52, L.pierH * 0.52, L.pierD * 0.52],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_arch_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.headerY + 0.04 * S, 0],
    halfExtents: [L.totalW * 0.5, L.headerH * 0.56, L.pierD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_rear_alcove',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH + L.openingH * 0.5, L.alcoveZ - L.alcoveD * 0.35],
    halfExtents: [L.openingW * 0.54, L.openingH * 0.52, 0.10 * S],
    layer: 'architecture'
  });
  if (doorLOffsetRef[0]) {
    addCollider({
      name: 'col_door_l',
      type: 'box',
      parentNode: doorLOffsetRef[0],
      center: [-L.doorLeafW * 0.5, L.doorLeafH * 0.5, 0],
      halfExtents: [L.doorLeafW * 0.5, L.doorLeafH * 0.5, L.doorThick * 0.6],
      layer: 'mechanism'
    });
  }
  if (doorROffsetRef[0]) {
    addCollider({
      name: 'col_door_r',
      type: 'box',
      parentNode: doorROffsetRef[0],
      center: [L.doorLeafW * 0.5, L.doorLeafH * 0.5, 0],
      halfExtents: [L.doorLeafW * 0.5, L.doorLeafH * 0.5, L.doorThick * 0.6],
      layer: 'mechanism'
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