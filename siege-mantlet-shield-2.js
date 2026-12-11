// Asset: siege_mantlet_shield | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Portable medieval siege mantlet shield with twin hinged firing-port shutters,
// optional wheeled carriage + storm-deflector canopy, front iron spikes, and signal lantern.

export const meta = {
  id: 'siege_mantlet_shield',
  name: 'Siege Mantlet Shield',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'mantlet', 'shield', 'barricade', 'dungeon', 'cover'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Sheltered archer bay behind the mantlet shield for ammo crates or status markers',
    slot_1: 'Rear timber weapon rest shelf for crossbows, quivers, or small tactical gear',
    top_stack: 'Top crown rail or storm canopy ridge for banners, torches, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_vanguard', 'nordic_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasWheelsAndRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shutterOpen: {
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
      label: 'Royal Wheeled Mantlet',
      values: { colorway: 'royal_siege', accentColor: '', shieldWidth: 1.18, hasWheelsAndRoof: true, shutterOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Staked Field Pavise',
      values: { colorway: 'nordic_timber', accentColor: '', shieldWidth: 0.95, hasWheelsAndRoof: false, shutterOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Siege Bulwark',
      values: { colorway: 'iron_vanguard', accentColor: '', shieldWidth: 1.45, hasWheelsAndRoof: true, shutterOpen: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Embrasure',
      values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', shieldWidth: 1.20, hasWheelsAndRoof: true, shutterOpen: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Grounded Barricade',
      values: { colorway: 'royal_siege', accentColor: '#00E5FF', shieldWidth: 1.30, hasWheelsAndRoof: false, shutterOpen: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'wooden_arrow_barrel',
    'iron_spiked_cheval_de_frise',
    'siege_camp_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_vanguard', 'nordic_timber'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.95, 1.45, 1.18);
  const hasWheelsAndRoof = options.hasWheelsAndRoof !== undefined ? Boolean(options.hasWheelsAndRoof) : true;
  const shutterOpen = clamp(options.shutterOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasWheelsAndRoof, shutterOpen, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_siege:   { wood: '#8B5A32', darkWood: '#5E3B1E', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', heraldry: '#C93B4B', glow: '#FF9E2C' },
    iron_vanguard: { wood: '#5A4A3C', darkWood: '#3C322A', iron: '#2F3640', brass: '#9AA6B5', leather: '#423328', heraldry: '#2F6FD6', glow: '#00E5FF' },
    nordic_timber: { wood: '#9C6F44', darkWood: '#6E4B2B', iron: '#464D57', brass: '#C89B4B', leather: '#6A4426', heraldry: '#3B8C5A', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = 1.66 * S;
  const shieldD = 0.095 * S;
  const rWheel = 0.24 * S;
  const wheelW = 0.075 * S;
  const skidH = 0.085 * S;
  const shieldBotY = hasWheelsAndRoof ? 0.14 * S : skidH;
  const shieldTopY = shieldBotY + shieldH;
  const portW = clamp(shieldW * 0.36, 0.34 * S, 0.48 * S, 0.42 * S);
  const portH = 0.30 * S;
  const portBotY = shieldBotY + shieldH * 0.56;
  const portTopY = portBotY + portH;
  const portHalfW = portW * 0.5;
  const cheekW = (shieldW - portW) * 0.5;
  const shieldFrontZ = shieldD * 0.5;
  const shieldRearZ = -shieldD * 0.5;
  const rearFrameZ = -0.62 * S;
  const axleZ = -0.15 * S;
  const wheelX = shieldW * 0.5 + wheelW * 0.5 + 0.045 * S;

  const L = strictLayout({
    S, shieldW, shieldH, shieldD, rWheel, wheelW, skidH,
    shieldBotY, shieldTopY, portW, portH, portBotY, portTopY, portHalfW, cheekW,
    shieldFrontZ, shieldRearZ, rearFrameZ, axleZ, wheelX, hasWheelsAndRoof
  });

  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_mantlet_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_mantlet_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_dark_wood) matByName.mat_mantlet_dark_wood.color.set(p.darkWood);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  const smoothVal = 2.35;

  // --- Primary Shield Bulkhead (True Open Firing Embrasure) ---
  const lowerH = L.portBotY - L.shieldBotY;
  const lowerGeo = makeRoundedBox(L.shieldW, lowerH, L.shieldD, 0.014 * S, 2, smoothVal);
  const lowerBulkhead = markNamedPart(makeMesh('shield_lower_bulkhead', lowerGeo, matWood));
  lowerBulkhead.position.set(0, L.shieldBotY + lowerH * 0.5, 0);
  animGroup.add(lowerBulkhead);
  lowerGeo.dispose();

  const cheekGeo = makeRoundedBox(L.cheekW, L.portH, L.shieldD - 0.008 * S, 0.012 * S, 2, smoothVal);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`shield_cheek_${sideTag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.portHalfW + L.cheekW * 0.5), L.portBotY + L.portH * 0.5, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const upperH = L.shieldTopY - L.portTopY;
  const upperGeo = makeRoundedBox(L.shieldW, upperH, L.shieldD, 0.014 * S, 2, smoothVal);
  const upperHeader = markNamedPart(makeMesh('shield_upper_header', upperGeo, matWood));
  upperHeader.position.set(0, L.portTopY + upperH * 0.5, 0);
  animGroup.add(upperHeader);
  upperGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.04 * S, 0.055 * S, L.shieldD + 0.032 * S, 0.012 * S, 2, 2.45));
  const crownCap = markNamedPart(makeMesh('shield_crown_cap', crownCapGeo, matDarkWood));
  crownCap.position.set(0, L.shieldTopY + 0.022 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  // --- Sculpted Front Vertical Timber Planks (Lower Bulkhead) ---
  const plankCount = 6;
  const plankStep = (L.shieldW - 0.08 * S) / plankCount;
  const plankW = plankStep - 0.008 * S;
  const plankThick = 0.022 * S;
  for (let i = 0; i < plankCount; i++) {
    const px = -L.shieldW * 0.5 + 0.04 * S + plankStep * (i + 0.5);
    const pGeo = makeRoundedBox(plankW, lowerH - 0.03 * S, plankThick, 0.006 * S, 1, 2.5);
    const plank = makeMesh(`shield_front_plank_${i + 1}`, pGeo, i % 2 === 0 ? matWood : matDarkWood);
    plank.position.set(px, L.shieldBotY + lowerH * 0.5, L.shieldFrontZ + plankThick * 0.42);
    plank.rotation.z = (rand() - 0.5) * 0.014;
    animGroup.add(plank);
    pGeo.dispose();
  }

  // --- Iron Embrasure Sill & Jamb Trim ---
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.048 * S, 0.032 * S, L.shieldD + 0.022 * S, 0.007 * S, 1, 2.8));
  const portBotSill = makeMesh('embrasure_sill_bot', sillGeo, matIron);
  portBotSill.position.set(0, L.portBotY + 0.012 * S, 0);
  animGroup.add(portBotSill);
  const portTopSill = makeMesh('embrasure_sill_top', sillGeo, matIron);
  portTopSill.position.set(0, L.portTopY - 0.012 * S, 0);
  animGroup.add(portTopSill);
  sillGeo.dispose();

  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.portH - 0.024 * S, L.shieldD + 0.016 * S, 0.007 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const jamb = makeMesh(`embrasure_jamb_${sideTag}`, jambGeo, matIron);
    jamb.position.set(sx * (L.portHalfW - 0.012 * S), L.portBotY + L.portH * 0.5, 0);
    animGroup.add(jamb);
  }
  jambGeo.dispose();

  // --- Forged Iron Horizontal Bands, Side Edge Guards & Domed Rivets ---
  const bandYList = [L.shieldBotY + 0.14 * S, L.portBotY - 0.075 * S, L.portTopY + 0.085 * S];
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.024 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 3.0));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (let bIdx = 0; bIdx < bandYList.length; bIdx++) {
    const by = bandYList[bIdx];
    const band = makeMesh(`shield_iron_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(0, by, L.shieldFrontZ + plankThick + 0.004 * S);
    animGroup.add(band);

    for (const rxFrac of [-0.42, -0.18, 0.18, 0.42]) {
      const rv = makeMesh(`shield_band_rivet_${bIdx + 1}_${rxFrac > 0 ? 'l' : 'r'}_${Math.abs(Math.round(rxFrac * 100))}`, rivetGeo, matBrass);
      rv.position.set(rxFrac * L.shieldW, by, L.shieldFrontZ + plankThick + 0.014 * S);
      animGroup.add(rv);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const edgeGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.shieldH - 0.02 * S, L.shieldD + 0.032 * S, 0.009 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const guard = markNamedPart(makeMesh(`shield_side_guard_${sideTag}`, edgeGuardGeo, matIron));
    guard.position.set(sx * (L.shieldW * 0.5 - 0.004 * S), L.shieldBotY + L.shieldH * 0.5, 0);
    animGroup.add(guard);
  }
  edgeGuardGeo.dispose();

  // --- Front Heraldic Crest Panel & Decal ---
  const bossW = clamp(L.shieldW * 0.34, 0.34 * S, 0.46 * S, 0.40 * S);
  const bossH = 0.42 * S;
  const bossY = L.shieldBotY + lowerH * 0.54;
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(bossW, bossH, 0.022 * S, 0.008 * S, 1, 2.6));
  const heraldicPanel = markNamedPart(makeMesh('shield_heraldic_panel', bossGeo, matIron));
  heraldicPanel.position.set(0, bossY, L.shieldFrontZ + plankThick + 0.006 * S);
  animGroup.add(heraldicPanel);
  bossGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_mantlet_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.heraldry,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.18 });
  mountSurfaceDecal('shield_front_heraldry', heraldicPanel, matHeraldryDecal, [bossW * 0.86, bossH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Anti-Cavalry Front Lower Iron Spikes ---
  const spikeLen = 0.24 * S;
  const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.035 * S],
    [0.015 * S, 0.05 * S],
    [0.013 * S, spikeLen * 0.65],
    [0.002 * S, spikeLen],
    [0, spikeLen]
  ], 8));
  const spikeY = L.shieldBotY + 0.14 * S;
  for (const [spIdx, sxFrac] of [[1, -0.34], [2, 0], [3, 0.34]]) {
    const spike = makeMesh(`shield_front_spike_${spIdx}`, spikeGeo, matIron);
    spike.position.set(sxFrac * L.shieldW, spikeY, L.shieldFrontZ + plankThick + 0.005 * S);
    spike.rotation.x = Math.PI * 0.5 + 0.16;
    animGroup.add(spike);
  }
  spikeGeo.dispose();

  // --- Twin Hinged Firing-Port Shutters (Zeroed Rest Pose) ---
  const leafW = L.portHalfW - 0.005 * S;
  const leafH = L.portH - 0.024 * S;
  const leafThick = 0.034 * S;
  const shutterZ = L.shieldFrontZ + leafThick * 0.5 + 0.012 * S;
  const openRad = shutterOpen * 1.75;

  const leafGeo = makeRoundedBox(leafW, leafH, leafThick, 0.007 * S, 1, 2.5);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.82, 0.028 * S, 0.012 * S, 0.004 * S, 1, 3.0));
  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.8));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pivotName = `door_${sideTag}_pivot`;
    const limitsY = sx > 0 ? [0, 115] : [-115, 0];
    const dPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.portHalfW, L.portBotY + L.portH * 0.5, shutterZ], {
      role: 'embrasure_shutter',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: shutterOpen
    }));
    const dOffset = makeOffsetGroup(dPivot, `door_${sideTag}_offset`, { rot: [0, sx * openRad, 0] });

    const leaf = markNamedPart(makeMesh(`shutter_leaf_${sideTag}`, leafGeo, matDarkWood));
    leaf.position.set(-sx * (leafW * 0.5 + 0.002 * S), 0, 0);
    dOffset.add(leaf);

    for (const [stIdx, sy] of [[1, leafH * 0.28], [2, -leafH * 0.28]]) {
      const strap = makeMesh(`shutter_strap_${sideTag}_${stIdx}`, strapGeo, matIron);
      strap.position.set(-sx * (leafW * 0.44), sy, leafThick * 0.5 + 0.004 * S);
      dOffset.add(strap);
    }

    const handle = makeMesh(`shutter_handle_${sideTag}`, knobGeo, matBrass);
    handle.position.set(-sx * (leafW - 0.028 * S), 0, -leafThick * 0.5 - 0.012 * S);
    dOffset.add(handle);
  }
  leafGeo.dispose();
  strapGeo.dispose();
  knobGeo.dispose();

  // --- Rear Structural Uprights, Weapon Rest Shelf & Push Handles ---
  const uprightX = L.shieldW * 0.38;
  const uprightGeo = makeRoundedBox(0.068 * S, L.shieldH - 0.04 * S, 0.068 * S, 0.010 * S, 1, 2.5);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const upright = makeMesh(`rear_upright_${sideTag}`, uprightGeo, matDarkWood);
    upright.position.set(sx * uprightX, L.shieldBotY + L.shieldH * 0.5, L.shieldRearZ - 0.024 * S);
    animGroup.add(upright);
  }
  uprightGeo.dispose();

  const shelfY = L.portBotY - 0.065 * S;
  const shelfD = 0.16 * S;
  const shelfGeo = makeRoundedBox(L.shieldW * 0.84, 0.036 * S, shelfD, 0.008 * S, 1, 2.5);
  const weaponShelf = markNamedPart(makeMesh('rear_weapon_shelf', shelfGeo, matWood));
  weaponShelf.position.set(0, shelfY, L.shieldRearZ - shelfD * 0.5 - 0.012 * S);
  animGroup.add(weaponShelf);
  shelfGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const brace = makeStrutBetween(
      `shelf_brace_${sideTag}`,
      [sx * uprightX, shelfY - 0.13 * S, L.shieldRearZ - 0.03 * S],
      [sx * uprightX, shelfY - 0.01 * S, L.shieldRearZ - shelfD + 0.015 * S],
      0.018 * S, matIron, { embed: 0.015 * S, parent: animGroup }
    );
    brace.castShadow = true;

    const handlePts = [
      [sx * uprightX, L.shieldBotY + 0.86 * S, L.shieldRearZ - 0.04 * S],
      [sx * uprightX, L.shieldBotY + 0.82 * S, L.shieldRearZ - 0.16 * S],
      [sx * uprightX, L.shieldBotY + 0.62 * S, L.shieldRearZ - 0.16 * S],
      [sx * uprightX, L.shieldBotY + 0.58 * S, L.shieldRearZ - 0.04 * S]
    ];
    const hGeo = makeTaperedTube(handlePts, 0.014 * S, 12, 8);
    const pushHandle = makeMesh(`rear_push_handle_${sideTag}`, hGeo, matIron);
    animGroup.add(pushHandle);
    hGeo.dispose();
  }

  // --- Rear-Left Asymmetric Hanging Signal Lantern (Day/Night Focal Point) ---
  const lanX = uprightX + 0.03 * S;
  const lanHookY = L.shieldTopY - 0.22 * S;
  const lanZ = L.shieldRearZ - 0.22 * S;
  const hookPts = [
    [uprightX, lanHookY - 0.06 * S, L.shieldRearZ - 0.03 * S],
    [lanX, lanHookY + 0.03 * S, L.shieldRearZ - 0.13 * S],
    [lanX, lanHookY + 0.02 * S, lanZ],
    [lanX, lanHookY - 0.03 * S, lanZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.010 * S, 10, 6);
  const lanternHook = markNamedPart(makeMesh('rear_lantern_hook', hookGeo, matIron));
  animGroup.add(lanternHook);
  hookGeo.dispose();

  const lanBodyH = 0.14 * S;
  const rLantern = 0.056 * S;
  const lanCenterY = lanHookY - 0.03 * S - lanBodyH * 0.5 - 0.035 * S;

  const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rLantern * 1.18, 0],
    [rLantern * 0.86, 0.038 * S],
    [rLantern * 0.34, 0.056 * S],
    [0, 0.064 * S]
  ], 8));
  const lanCap = makeMesh('lantern_cap', lanCapGeo, matIron);
  lanCap.position.set(lanX, lanCenterY + lanBodyH * 0.5, lanZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rLantern * 0.72, 0],
    [rLantern * 1.08, 0.028 * S],
    [0, 0.032 * S]
  ], 8));
  const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
  lanBase.position.set(lanX, lanCenterY - lanBodyH * 0.5 - 0.028 * S, lanZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0, -lanBodyH * 0.5],
    [rLantern * 0.88, -lanBodyH * 0.5],
    [rLantern * 0.94, 0],
    [rLantern * 0.88, lanBodyH * 0.5],
    [0, lanBodyH * 0.5]
  ], 8);
  const lanGlass = markNamedPart(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
  lanGlass.position.set(lanX, lanCenterY, lanZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(rLantern * 0.48, 0));
  const lanCore = markNamedPart(makeMesh('lantern_flame_core', lanCoreGeo, matLanternCore, false));
  lanCore.position.set(lanX, lanCenterY, lanZ);
  lanCore.scale.set(0.85, 1.35, 0.85);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  for (let mIdx = 0; mIdx < 4; mIdx++) {
    const ang = (mIdx * Math.PI * 0.5) + Math.PI * 0.25;
    const mx = lanX + Math.cos(ang) * rLantern * 0.98;
    const mz = lanZ + Math.sin(ang) * rLantern * 0.98;
    makeStrutBetween(
      `lantern_cage_bar_${mIdx + 1}`,
      [mx, lanCenterY - lanBodyH * 0.5, mz],
      [mx, lanCenterY + lanBodyH * 0.5, mz],
      0.006 * S, matIron, { embed: 0.008 * S, parent: animGroup }
    );
  }

  // --- Rear-Right Asymmetric Leather Quiver Strap & Iron Rack ---
  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  const supplyStrap = makeMesh('rear_quiver_strap', rackGeo, matLeather);
  supplyStrap.position.set(-uprightX, L.shieldBotY + 1.12 * S, L.shieldRearZ - 0.055 * S);
  animGroup.add(supplyStrap);
  rackGeo.dispose();

  // --- Undercarriage & Optional Storm Canopy (Structure Knob) ---
  if (L.hasWheelsAndRoof) {
    // Heavy Axle Beam & Twin Spoked Siege Wheels
    const axleGeo = makeRoundedBox(L.wheelX * 2 + 0.04 * S, 0.082 * S, 0.082 * S, 0.012 * S, 1, 2.6);
    const axleBeam = markNamedPart(makeMesh('carriage_axle_beam', axleGeo, matDarkWood));
    axleBeam.position.set(0, L.rWheel, L.axleZ);
    animGroup.add(axleBeam);
    axleGeo.dispose();

    const runnerLen = 0.74 * S;
    const runnerGeo = makeRoundedBox(0.082 * S, 0.075 * S, runnerLen, 0.010 * S, 1, 2.5);
    const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.13 * S, 0.009 * S, 1, 2.8));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const rx = sx * uprightX;
      const runner = makeMesh(`carriage_runner_${sideTag}`, runnerGeo, matDarkWood);
      runner.position.set(rx, L.rWheel + 0.068 * S, L.rearFrameZ * 0.5 + 0.04 * S);
      animGroup.add(runner);

      // Rear ground-contact prop leg & iron foot shoe
      makeStrutBetween(
        `rear_prop_leg_${sideTag}`,
        [rx, L.rWheel + 0.068 * S, L.rearFrameZ + 0.04 * S],
        [rx, 0.025 * S, L.rearFrameZ - 0.04 * S],
        0.036 * S, matDarkWood, { embed: 0.015 * S, parent: animGroup }
      );
      const shoe = makeMesh(`rear_prop_shoe_${sideTag}`, footShoeGeo, matIron);
      shoe.position.set(rx, 0.021 * S, L.rearFrameZ - 0.04 * S);
      animGroup.add(shoe);

      // Diagonal A-Frame Buttress Strut
      makeStrutBetween(
        `rear_buttress_${sideTag}`,
        [rx, L.shieldBotY + L.shieldH * 0.74, L.shieldRearZ - 0.03 * S],
        [rx, L.rWheel + 0.065 * S, L.rearFrameZ + 0.06 * S],
        0.034 * S, matDarkWood, { embed: 0.020 * S, parent: animGroup }
      );
    }
    runnerGeo.dispose();
    footShoeGeo.dispose();

    // Rear Cross-Tie Beam
    const rearTieGeo = makeRoundedBox(uprightX * 2 + 0.12 * S, 0.062 * S, 0.062 * S, 0.009 * S, 1, 2.5);
    const rearTie = makeMesh('carriage_rear_tie', rearTieGeo, matDarkWood);
    rearTie.position.set(0, L.rWheel + 0.068 * S, L.rearFrameZ + 0.06 * S);
    animGroup.add(rearTie);
    rearTieGeo.dispose();

    // Twin Spoked Wood-and-Iron Siege Wheels (Touches y = 0)
    const rRimInner = L.rWheel * 0.74;
    const rRimOuter = L.rWheel * 0.94;
    const woodRimGeo = makeLatheProfile([
      [rRimInner, -L.wheelW * 0.46],
      [rRimOuter, -L.wheelW * 0.46],
      [rRimOuter, L.wheelW * 0.46],
      [rRimInner, L.wheelW * 0.46],
      [rRimInner, -L.wheelW * 0.46]
    ], 18);
    const ironTireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rRimOuter - 0.004 * S, -L.wheelW * 0.50],
      [L.rWheel, -L.wheelW * 0.48],
      [L.rWheel, L.wheelW * 0.48],
      [rRimOuter - 0.004 * S, L.wheelW * 0.50],
      [rRimOuter - 0.004 * S, -L.wheelW * 0.50]
    ], 18));
    const rHub = 0.058 * S;
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.wheelW * 0.65],
      [rHub, -L.wheelW * 0.62],
      [rHub * 1.12, 0],
      [rHub, L.wheelW * 0.62],
      [0, L.wheelW * 0.65]
    ], 12));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const wx = sx * L.wheelX;
      const woodRim = markNamedPart(makeMesh(`siege_wheel_rim_${sideTag}`, woodRimGeo, matWood));
      woodRim.position.set(wx, L.rWheel, L.axleZ);
      woodRim.rotation.z = Math.PI * 0.5;
      animGroup.add(woodRim);

      const ironTire = makeMesh(`siege_wheel_tire_${sideTag}`, ironTireGeo, matIron);
      ironTire.position.set(wx, L.rWheel, L.axleZ);
      ironTire.rotation.z = Math.PI * 0.5;
      animGroup.add(ironTire);

      const hub = makeMesh(`siege_wheel_hub_${sideTag}`, hubGeo, matBrass);
      hub.position.set(wx, L.rWheel, L.axleZ);
      hub.rotation.z = Math.PI * 0.5;
      animGroup.add(hub);

      for (let sp = 0; sp < 6; sp++) {
        const ang = (sp * Math.PI) / 3;
        makeStrutBetween(
          `wheel_spoke_${sideTag}_${sp + 1}`,
          [wx, L.rWheel, L.axleZ],
          [wx, L.rWheel + Math.sin(ang) * (rRimInner + 0.012 * S), L.axleZ + Math.cos(ang) * (rRimInner + 0.012 * S)],
          0.018 * S, matDarkWood, { embed: 0.010 * S, parent: animGroup }
        );
      }
    }
    woodRimGeo.dispose();
    ironTireGeo.dispose();
    hubGeo.dispose();

    // Angled Upper Storm-Deflector Canopy
    const roofW = L.shieldW + 0.10 * S;
    const roofD = 0.56 * S;
    const roofGeo = makeRoundedBox(roofW, 0.052 * S, roofD, 0.011 * S, 2, 2.4);
    const roofPanel = markNamedPart(makeMesh('storm_deflector_canopy', roofGeo, matWood));
    roofPanel.position.set(0, L.shieldTopY + 0.14 * S, -0.06 * S);
    roofPanel.rotation.x = 0.36;
    animGroup.add(roofPanel);
    roofGeo.dispose();

    const roofBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.062 * S, roofD + 0.018 * S, 0.008 * S, 1, 2.8));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const rBand = makeMesh(`canopy_iron_strap_${sideTag}`, roofBandGeo, matIron);
      rBand.position.set(sx * uprightX, L.shieldTopY + 0.14 * S, -0.06 * S);
      rBand.rotation.x = 0.36;
      animGroup.add(rBand);

      makeStrutBetween(
        `canopy_brace_${sideTag}`,
        [sx * uprightX, L.shieldTopY - 0.16 * S, L.shieldRearZ - 0.03 * S],
        [sx * uprightX, L.shieldTopY + 0.21 * S, -0.26 * S],
        0.024 * S, matDarkWood, { embed: 0.015 * S, parent: animGroup }
      );
    }
    roofBandGeo.dispose();
  } else {
    // Grounded Staked Timber Skids (Pavise Barricade Silhouette)
    const skidPts = [
      [-0.64 * S, 0],
      [0.14 * S, 0],
      [0.24 * S, L.skidH * 0.95],
      [0.16 * S, L.skidH * 1.15],
      [-0.64 * S, L.skidH]
    ];
    const skidGeo = makeBeveledExtrude(skidPts, 0.095 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.08 * S],
      [0.022 * S, 0.34 * S],
      [0.028 * S, 0.38 * S],
      [0, 0.39 * S]
    ], 8));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const rx = sx * uprightX;
      const skid = markNamedPart(makeMesh(`ground_skid_${sideTag}`, skidGeo, matDarkWood));
      skid.position.set(rx, 0, 0);
      animGroup.add(skid);

      makeStrutBetween(
        `skid_buttress_${sideTag}`,
        [rx, L.shieldBotY + L.shieldH * 0.72, L.shieldRearZ - 0.03 * S],
        [rx, L.skidH * 0.75, -0.56 * S],
        0.036 * S, matDarkWood, { embed: 0.020 * S, parent: animGroup }
      );

      for (const [stIdx, sz] of [[1, 0.06 * S], [2, -0.52 * S]]) {
        const stake = makeMesh(`ground_stake_${sideTag}_${stIdx}`, stakeGeo, matIron);
        stake.position.set(rx + sx * 0.06 * S, 0, sz);
        stake.rotation.z = -sx * 0.16;
        animGroup.add(stake);
      }
    }
    skidGeo.dispose();
    stakeGeo.dispose();

    const sleeperGeo = makeRoundedBox(uprightX * 2 + 0.14 * S, 0.065 * S, 0.075 * S, 0.009 * S, 1, 2.5);
    const rearSleeper = makeMesh('skid_rear_sleeper', sleeperGeo, matDarkWood);
    rearSleeper.position.set(0, L.skidH * 0.55, -0.54 * S);
    animGroup.add(rearSleeper);
    sleeperGeo.dispose();
  }

  // --- Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.shieldBotY + 0.45 * S, L.rearFrameZ * 0.55], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, shelfY + 0.022 * S, L.shieldRearZ - shelfD * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'ammo_quiver', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasWheelsAndRoof ? L.shieldTopY + 0.20 * S : L.shieldTopY + 0.052 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerBulkhead, upperHeader, crownCap], {
    name: 'col_mantlet_shield',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_mantlet_envelope',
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