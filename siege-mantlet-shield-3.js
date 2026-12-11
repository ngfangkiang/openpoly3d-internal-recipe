// Asset: siege_mantlet_shield | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Deployable medieval siege mantlet shield with twin hinged embrasure shutters, wheeled/sled undercarriage, heraldic crest, and signal brazier.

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
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'directional_cover', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'mantlet', 'shield', 'barricade', 'dungeon', 'warfare'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear archer shelf behind the shield wall for arrow bundles, potions, or small supplies',
    slot_1: 'Rear right weapon/quiver rack hook for hanging quivers or spare melee weapons',
    top_stack: 'Top center of the armored mantlet brow for banners, signal lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_vanguard', 'crimson_raider']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.75,
      step: 0.05
    },
    hasWheelBase: {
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
      label: 'Royal Siege Mantlet',
      values: { colorway: 'royal_siege', accentColor: '', shieldWidth: 1.38, hasWheelBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Spiked Vanguard Pavise',
      values: { colorway: 'iron_vanguard', accentColor: '', shieldWidth: 1.10, hasWheelBase: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Raider Siege Wall',
      values: { colorway: 'crimson_raider', accentColor: '', shieldWidth: 1.75, hasWheelBase: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Firing Post',
      values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', shieldWidth: 1.45, hasWheelBase: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fortified Sled Barricade',
      values: { colorway: 'crimson_raider', accentColor: '#00E5FF', shieldWidth: 1.55, hasWheelBase: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_battering_ram',
    'medieval_arrow_barrel',
    'spiked_palisade_barricade',
    'iron_siege_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_vanguard', 'crimson_raider'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 1.10, 1.75, 1.38);
  const hasWheelBase = options.hasWheelBase !== undefined ? Boolean(options.hasWheelBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasWheelBase, openAmount, nightMode, scale: scaleVal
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
    royal_siege:    { wood: '#8E5E35', darkWood: '#5E3B1E', iron: '#3C434E', brass: '#D4A24C', leather: '#5A3620', crestBg: '#2A4E8C', ember: '#FF9E2C' },
    iron_vanguard:  { wood: '#6B523C', darkWood: '#463527', iron: '#303742', brass: '#9AA6B5', leather: '#433126', crestBg: '#2F3B4C', ember: '#00E5FF' },
    crimson_raider: { wood: '#754428', darkWood: '#4C2918', iron: '#353136', brass: '#D89B3C', leather: '#52251E', crestBg: '#8E2634', ember: '#FF5B36' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = 1.78 * S;
  const plankD = 0.092 * S;
  const plankHalfD = plankD * 0.5;
  const slantRad = 0.14;
  const rWheel = 0.28 * S;
  const wheelW = 0.095 * S;
  const rHub = 0.068 * S;
  const baseY = hasWheelBase ? 0.14 * S : 0.065 * S;
  const wallZ = 0.24 * S;
  const rearSkidZ = -0.68 * S;
  const portW = clamp(shieldW * 0.34, 0.34 * S, 0.52 * S, 0.44 * S);
  const portHalfW = portW * 0.5;
  const portH = 0.30 * S;
  const portBotY = 1.04 * S;
  const portTopY = portBotY + portH;
  const portMidY = portBotY + portH * 0.5;
  const shutterW = portHalfW + 0.012 * S;
  const shutterH = portH + 0.024 * S;
  const shutterD = 0.032 * S;
  const rRivet = 0.013 * S;
  const rLantern = 0.075 * S;

  const L = strictLayout({
    S, shieldW, shieldH, plankD, plankHalfD, slantRad,
    rWheel, wheelW, rHub, baseY, wallZ, rearSkidZ,
    portW, portHalfW, portH, portBotY, portTopY, portMidY,
    shutterW, shutterH, shutterD, rRivet, rLantern,
    hasWheelBase, openAmount
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_mantlet_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_mantlet_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_mantlet_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_dark_wood) matByName.mat_mantlet_dark_wood.color.set(p.darkWood);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_mantlet_ember) {
      matByName.mat_mantlet_ember.color.set(eHex);
      setDayEmissive(matByName.mat_mantlet_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_mantlet_ember, eHex, 1.65);
    }
  });

  const cosT = Math.cos(L.slantRad);
  const sinT = Math.sin(L.slantRad);
  const toWorld = (x, yL, zL) => [
    x,
    L.baseY + yL * cosT + zL * sinT,
    L.wallZ - yL * sinT + zL * cosT
  ];

  // 1. Sloped Shield Wall Assembly (sinks static tilt into offset group)
  const shieldTilt = makeOffsetGroup(animGroup, 'shield_tilt_offset', {
    rot: [-L.slantRad, 0, 0],
    pos: [0, L.baseY, L.wallZ]
  });

  // Lower main timber bulkhead (below firing embrasure)
  const lowerBulkheadGeo = makeRoundedBox(L.shieldW, L.portBotY, L.plankD, 0.016 * S, 2, smoothVal);
  const lowerBulkhead = markNamedPart(makeMesh('mantlet_lower_wall', lowerBulkheadGeo, matWood));
  lowerBulkhead.position.set(0, L.portBotY * 0.5, 0);
  shieldTilt.add(lowerBulkhead);
  lowerBulkheadGeo.dispose();

  // Left & Right embrasure cheek walls (leaves true hollow firing slit in center)
  const cheekW = (L.shieldW - L.portW) * 0.5;
  const cheekGeo = makeRoundedBox(cheekW, L.portH + 0.016 * S, L.plankD, 0.014 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`mantlet_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.portHalfW + cheekW * 0.5), L.portMidY, 0);
    shieldTilt.add(cheek);
  }
  cheekGeo.dispose();

  // Upper crenellated brow with notched battlements
  const browH = L.shieldH - L.portTopY;
  const hw = L.shieldW * 0.5;
  const notchW = L.shieldW * 0.14;
  const notchD = 0.11 * S;
  const browPts = [
    [-hw, 0],
    [hw, 0],
    [hw, browH],
    [hw * 0.52, browH],
    [hw * 0.52 - notchW * 0.5, browH - notchD],
    [hw * 0.20, browH - notchD],
    [hw * 0.20 - notchW * 0.35, browH],
    [-hw * 0.20 + notchW * 0.35, browH],
    [-hw * 0.20, browH - notchD],
    [-hw * 0.52 + notchW * 0.5, browH - notchD],
    [-hw * 0.52, browH],
    [-hw, browH]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, L.plankD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const browMesh = markNamedPart(makeMesh('mantlet_upper_brow', browGeo, matWood));
  browMesh.position.set(0, L.portTopY - 0.006 * S, 0);
  shieldTilt.add(browMesh);
  browGeo.dispose();

  // Sculpted vertical oak plank relief ribs (front face, proud by 0.010*S, micro-tilts)
  const plankCount = Math.max(5, Math.round(L.shieldW / (0.24 * S)));
  const plankRibW = (L.shieldW - 0.08 * S) / plankCount - 0.014 * S;
  const plankRibGeo = makeRoundedBox(plankRibW, L.portBotY - 0.06 * S, 0.022 * S, 0.007 * S, 1, 2.5);
  for (let i = 0; i < plankCount; i++) {
    const px = -L.shieldW * 0.5 + 0.04 * S + (i + 0.5) * ((L.shieldW - 0.08 * S) / plankCount);
    const rib = makeMesh(`mantlet_plank_${i + 1}`, plankRibGeo, i % 2 === 0 ? matWood : matDarkWood);
    rib.position.set(px, L.portBotY * 0.5, L.plankHalfD + 0.006 * S);
    rib.rotation.z = (rand() - 0.5) * 0.018;
    shieldTilt.add(rib);
  }
  plankRibGeo.dispose();

  // Heavy forged iron embrasure collar framing the open firing window
  const collarThick = 0.042 * S;
  const collarD = L.plankD + 0.028 * S;
  const collarHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + collarThick * 2, collarThick, collarD, 0.008 * S, 1, 2.6));
  const collarVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarThick, L.portH, collarD, 0.008 * S, 1, 2.6));
  for (const [tag, cy] of [['bot', L.portBotY - collarThick * 0.45], ['top', L.portTopY + collarThick * 0.45]]) {
    const bar = makeMesh(`embrasure_frame_${tag}`, collarHorizGeo, matIron);
    bar.position.set(0, cy, 0);
    shieldTilt.add(bar);
  }
  for (const sx of [-1, 1]) {
    const jamb = makeMesh(`embrasure_frame_${sx > 0 ? 'l' : 'r'}`, collarVertGeo, matIron);
    jamb.position.set(sx * (L.portHalfW + collarThick * 0.45), L.portMidY, 0);
    shieldTilt.add(jamb);
  }
  collarHorizGeo.dispose();
  collarVertGeo.dispose();

  // Horizontal forged iron reinforcement bands (front & rear) + chunky rivets
  const bandH = 0.068 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.036 * S, bandH, 0.024 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bandYs = [0.16 * S, 0.88 * S, L.portTopY + 0.16 * S];
  for (const [bIdx, by] of bandYs.entries()) {
    for (const sz of [-1, 1]) {
      const band = markNamedPart(makeMesh(`mantlet_band_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matIron));
      band.position.set(0, by, sz * (L.plankHalfD + 0.018 * S));
      shieldTilt.add(band);
    }
    const rCount = 5;
    for (let r = 0; r < rCount; r++) {
      const rx = -L.shieldW * 0.44 + (r / (rCount - 1)) * (L.shieldW * 0.88);
      const rv = makeMesh(`mantlet_rivet_${bIdx + 1}_${r + 1}`, rivetGeo, matBrass);
      rv.position.set(rx, by, L.plankHalfD + 0.030 * S);
      shieldTilt.add(rv);
    }
  }
  bandGeo.dispose();

  // Side vertical iron edge-guards
  const sideGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.shieldH + 0.012 * S, L.plankD + 0.032 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const guard = makeMesh(`mantlet_edge_guard_${sx > 0 ? 'l' : 'r'}`, sideGuardGeo, matIron);
    guard.position.set(sx * (L.shieldW * 0.5 + 0.008 * S), L.shieldH * 0.5, 0);
    shieldTilt.add(guard);
  }
  sideGuardGeo.dispose();

  // Bottom front iron deflection ram-skirt
  const skirtPts = [[0, 0], [0.11 * S, -0.05 * S], [0.11 * S, 0.01 * S], [0.02 * S, 0.14 * S], [-0.02 * S, 0.14 * S], [-0.02 * S, 0]];
  const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, L.shieldW + 0.02 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const skirtMesh = markNamedPart(makeMesh('mantlet_ram_skirt', skirtGeo, matIron));
  skirtMesh.position.set(0, 0.02 * S, L.plankHalfD + 0.012 * S);
  shieldTilt.add(skirtMesh);
  skirtGeo.dispose();

  // Front Heraldic Shield Medallion + Canvas Decal
  const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.19 * S, 0.20 * S], [0.19 * S, 0.20 * S], [0.17 * S, -0.06 * S], [0, -0.24 * S], [-0.17 * S, -0.06 * S]],
    0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const crestPlate = markNamedPart(makeMesh('mantlet_crest_plate', crestPlateGeo, matBrass));
  crestPlate.position.set(0, 0.52 * S, L.plankHalfD + 0.020 * S);
  shieldTilt.add(crestPlate);
  crestPlateGeo.dispose();

  const matHeraldry = makeCanvasDecal('mat_mantlet_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('mantlet_heraldry_decal', crestPlate, matHeraldry, [0.27 * S, 0.29 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: shieldTilt
  });

  // 2. Twin Hinged Armored Embrasure Shutters (door_l_pivot & door_r_pivot)
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.008 * S, 1, 2.5));
  const shutterStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW * 0.88, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.065 * S, 8);
  const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12);

  for (const [side, sx, limitsY, openSign] of [
    ['l', 1, [0, 125], 1],
    ['r', -1, [-125, 0], -1]
  ]) {
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, shieldTilt, [
      sx * (L.portHalfW + 0.012 * S),
      L.portMidY,
      L.plankHalfD + 0.026 * S
    ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: L.openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
      rot: [0, openSign * L.openAmount * 1.85, 0]
    });

    const panel = markNamedPart(makeMesh(`shutter_panel_${side}`, shutterGeo, matDarkWood));
    panel.position.set(-sx * (L.shutterW * 0.5 - 0.006 * S), 0, L.shutterD * 0.5);
    doorOffset.add(panel);

    for (const sy of [-L.shutterH * 0.28, L.shutterH * 0.28]) {
      const strap = makeMesh(`shutter_strap_${side}_${sy > 0 ? 't' : 'b'}`, shutterStrapGeo, matIron);
      strap.position.set(-sx * (L.shutterW * 0.48), sy, L.shutterD + 0.004 * S);
      doorOffset.add(strap);

      const pin = makeMesh(`shutter_hinge_pin_${side}_${sy > 0 ? 't' : 'b'}`, hingePinGeo, matBrass);
      pin.position.set(0, sy, 0.006 * S);
      doorOffset.add(pin);
    }

    const pullRing = makeMesh(`shutter_ring_${side}`, ringGeo, matBrass);
    pullRing.position.set(-sx * (L.shutterW * 0.80), 0, L.shutterD + 0.018 * S);
    doorOffset.add(pullRing);
  }
  shutterGeo.dispose();
  shutterStrapGeo.dispose();
  hingePinGeo.dispose();
  ringGeo.dispose();

  // 3. Rear Archer Station (back_34 & top_down detail: shelf, push-handles, asymmetric quiver pouch)
  const shelfW = L.shieldW * 0.62;
  const shelfD = 0.20 * S;
  const shelfGeo = makeRoundedBox(shelfW, 0.036 * S, shelfD, 0.008 * S, 1, 2.5);
  const shelfMesh = markNamedPart(makeMesh('mantlet_archer_shelf', shelfGeo, matDarkWood));
  shelfMesh.position.set(0, L.portBotY - 0.14 * S, -(L.plankHalfD + shelfD * 0.5 - 0.010 * S));
  shieldTilt.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (shelfW * 0.38), L.portBotY - 0.30 * S, -L.plankHalfD],
      [sx * (shelfW * 0.38), L.portBotY - 0.15 * S, -(L.plankHalfD + shelfD * 0.82)],
      0.018 * S, matIron, { embed: 0.015 * S, parent: shieldTilt }
    );
  }

  // Asymmetric rear leather bolt-pouch on left (-X rear-right)
  const pouchGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.095 * S, 0.022 * S, 2, 2.3, 0.86);
  const pouchMesh = markNamedPart(makeMesh('mantlet_bolt_pouch', pouchGeo, matLeather));
  pouchMesh.position.set(-L.shieldW * 0.34, 0.68 * S, -(L.plankHalfD + 0.055 * S));
  pouchMesh.rotation.z = 0.10;
  shieldTilt.add(pouchMesh);
  pouchGeo.dispose();

  const pouchStrapGeo = makeRoundedBox(0.155 * S, 0.034 * S, 0.108 * S, 0.008 * S, 1, 2.4);
  const pouchStrap = makeMesh('mantlet_pouch_strap', pouchStrapGeo, matBrass);
  pouchStrap.position.set(-L.shieldW * 0.34, 0.72 * S, -(L.plankHalfD + 0.055 * S));
  pouchStrap.rotation.z = 0.10;
  shieldTilt.add(pouchStrap);
  pouchStrapGeo.dispose();

  // Rear iron push-handles
  for (const sx of [-1, 1]) {
    const hx = sx * (L.shieldW * 0.36);
    const gripGeo = makeTaperedTube([
      [hx, 0.96 * S, -L.plankHalfD],
      [hx, 0.96 * S, -(L.plankHalfD + 0.14 * S)],
      [hx, 1.18 * S, -(L.plankHalfD + 0.14 * S)],
      [hx, 1.18 * S, -L.plankHalfD]
    ], 0.016 * S, 16, 8);
    const handle = makeMesh(`mantlet_push_handle_${sx > 0 ? 'l' : 'r'}`, gripGeo, matIron);
    shieldTilt.add(handle);
    gripGeo.dispose();
  }

  // 4. Asymmetric Upper-Left Signal Brazier Lantern (nightMode focal glow)
  const lanternBracketX = L.shieldW * 0.38;
  const lanternBasePos = toWorld(lanternBracketX, L.shieldH - 0.06 * S, 0);
  const lanternHookTip = [lanternBasePos[0] + 0.16 * S, lanternBasePos[1] + 0.14 * S, lanternBasePos[2] + 0.06 * S];
  makeStrutBetween('lantern_arm_main', lanternBasePos, lanternHookTip, 0.016 * S, matIron, { embed: 0.020 * S, parent: animGroup });
  makeStrutBetween('lantern_arm_brace', toWorld(lanternBracketX, L.shieldH - 0.26 * S, 0), [lanternHookTip[0] - 0.04 * S, lanternHookTip[1] - 0.02 * S, lanternHookTip[2]], 0.013 * S, matIron, { embed: 0.018 * S, parent: animGroup });

  const lanternGroup = makeGroup('signal_lantern_group');
  const lanternY = lanternHookTip[1] - 0.14 * S;
  lanternGroup.position.set(lanternHookTip[0], lanternY, lanternHookTip[2]);
  animGroup.add(lanternGroup);

  makeStrutBetween('lantern_hang_link', [0, 0.14 * S, 0], [0, 0.07 * S, 0], 0.008 * S, matBrass, { embed: 0.010 * S, parent: lanternGroup });

  const capGeo = makeLatheProfile([
    [0, 0.095 * S], [0.025 * S, 0.088 * S], [L.rLantern * 1.15, 0.045 * S],
    [L.rLantern * 1.15, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('signal_lantern_cap', capGeo, matIron));
  lanternGroup.add(lanternCap);
  capGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, -0.095 * S], [L.rLantern * 0.85, -0.085 * S], [L.rLantern * 1.05, -0.055 * S],
    [0, -0.055 * S]
  ], 10);
  const lanternCup = makeMesh('signal_lantern_cup', cupGeo, matIron);
  lanternGroup.add(lanternCup);
  cupGeo.dispose();

  for (let c = 0; c < 4; c++) {
    const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
    const cx = Math.cos(ang) * L.rLantern * 0.92;
    const cz = Math.sin(ang) * L.rLantern * 0.92;
    makeStrutBetween(`lantern_bar_${c + 1}`, [cx, -0.062 * S, cz], [cx, 0.038 * S, cz], 0.007 * S, matBrass, { embed: 0.008 * S, parent: lanternGroup });
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.56, 0)));
  const emberCore = markNamedPart(makeMesh('signal_lantern_ember', emberGeo, matEmber, false));
  emberCore.position.set(0, -0.010 * S, 0);
  lanternGroup.add(emberCore);
  emberGeo.dispose();

  // 5. Undercarriage & Rear A-Frame Struts (hasWheelBase structure knob)
  const baseGroup = makeGroup('mantlet_undercarriage');
  animGroup.add(baseGroup);

  const strutX = L.shieldW * 0.36;
  const frontFootZ = L.wallZ + 0.02 * S;

  if (L.hasWheelBase) {
    // Heavy timber axle beam & twin spoked siege wheels
    const axleY = L.rWheel;
    const axleZ = L.wallZ - 0.14 * S;
    const axleLen = L.shieldW + 0.28 * S;
    const axleGeo = makeRoundedBox(axleLen, 0.095 * S, 0.095 * S, 0.014 * S, 1, 2.5);
    const axleMesh = markNamedPart(makeMesh('siege_axle_beam', axleGeo, matDarkWood));
    axleMesh.position.set(0, axleY, axleZ);
    baseGroup.add(axleMesh);
    axleGeo.dispose();

    // Twin iron-rimmed spoked wheels
    const wheelRimGeo = makeLatheProfile([
      [0, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.5], [L.rWheel, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 16);
    const tireBandGeo = makeLatheProfile([
      [L.rWheel - 0.018 * S, -L.wheelW * 0.52], [L.rWheel + 0.010 * S, -L.wheelW * 0.48],
      [L.rWheel + 0.010 * S, L.wheelW * 0.48], [L.rWheel - 0.018 * S, L.wheelW * 0.52],
      [L.rWheel - 0.018 * S, -L.wheelW * 0.52]
    ], 16);
    const hubGeo = makeLatheProfile([
      [0, -L.wheelW * 0.72], [L.rHub, -L.wheelW * 0.66], [L.rHub, L.wheelW * 0.66], [0, L.wheelW * 0.72]
    ], 12);

    for (const sx of [-1, 1]) {
      const wx = sx * (L.shieldW * 0.5 + 0.095 * S);
      const wheelGrp = makeGroup(`siege_wheel_${sx > 0 ? 'l' : 'r'}`);
      wheelGrp.position.set(wx, axleY, axleZ);
      baseGroup.add(wheelGrp);

      const disc = markNamedPart(makeMesh(`siege_wheel_disc_${sx > 0 ? 'l' : 'r'}`, wheelRimGeo, matWood));
      disc.rotation.z = Math.PI * 0.5;
      wheelGrp.add(disc);

      const tire = makeMesh(`siege_wheel_tire_${sx > 0 ? 'l' : 'r'}`, tireBandGeo, matIron);
      tire.rotation.z = Math.PI * 0.5;
      wheelGrp.add(tire);

      const hub = makeMesh(`siege_wheel_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matBrass);
      hub.rotation.z = Math.PI * 0.5;
      wheelGrp.add(hub);

      for (let sp = 0; sp < 4; sp++) {
        const ang = (sp / 4) * Math.PI;
        const dy = Math.sin(ang) * (L.rWheel - 0.025 * S);
        const dz = Math.cos(ang) * (L.rWheel - 0.025 * S);
        makeStrutBetween(`wheel_brace_${sx > 0 ? 'l' : 'r'}_${sp + 1}`, [sx * 0.048 * S, -dy, -dz], [sx * 0.048 * S, dy, dz], 0.014 * S, matIron, { embed: 0.008 * S, parent: wheelGrp });
      }
    }
    wheelRimGeo.dispose();
    tireBandGeo.dispose();
    hubGeo.dispose();

    // Rear stabilizing trailing skids + diagonal A-frame struts
    const skidShoeGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.72 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const shoe = markNamedPart(makeMesh(`rear_trail_skid_${sx > 0 ? 'l' : 'r'}`, skidShoeGeo, matDarkWood));
      shoe.position.set(sx * strutX, 0.0375 * S, L.rearSkidZ + 0.24 * S);
      baseGroup.add(shoe);

      makeStrutBetween(`aframe_upper_${sx > 0 ? 'l' : 'r'}`, toWorld(sx * strutX, 1.18 * S, -L.plankHalfD), [sx * strutX, 0.055 * S, L.rearSkidZ], 0.034 * S, matDarkWood, { embed: 0.028 * S, parent: baseGroup });
      makeStrutBetween(`aframe_axle_${sx > 0 ? 'l' : 'r'}`, toWorld(sx * strutX, 0.16 * S, -L.plankHalfD), [sx * strutX, axleY, axleZ], 0.032 * S, matIron, { embed: 0.025 * S, parent: baseGroup });
      makeStrutBetween(`aframe_lower_${sx > 0 ? 'l' : 'r'}`, [sx * strutX, axleY, axleZ], [sx * strutX, 0.055 * S, L.rearSkidZ + 0.04 * S], 0.028 * S, matDarkWood, { embed: 0.025 * S, parent: baseGroup });
    }
    skidShoeGeo.dispose();
  } else {
    // Grounded Fortress Sled Runners + Front Iron Anchor Spikes
    const sledPts = [
      [-0.56 * S, 0], [0.40 * S, 0], [0.54 * S, 0.10 * S],
      [0.48 * S, 0.14 * S], [0.36 * S, 0.085 * S], [-0.56 * S, 0.085 * S]
    ];
    const sledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledPts, 0.11 * S, 0.012 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const spikeGeo = makeLatheProfile([
      [0, -0.02 * S], [0.032 * S, 0.06 * S], [0.028 * S, 0.22 * S], [0, 0.24 * S]
    ], 6);

    for (const sx of [-1, 1]) {
      const sled = markNamedPart(makeMesh(`fortress_sled_${sx > 0 ? 'l' : 'r'}`, sledGeo, matDarkWood));
      sled.position.set(sx * strutX, 0.004 * S, L.wallZ - 0.22 * S);
      baseGroup.add(sled);

      makeStrutBetween(`fortress_brace_${sx > 0 ? 'l' : 'r'}`, toWorld(sx * strutX, 1.24 * S, -L.plankHalfD), [sx * strutX, 0.065 * S, L.rearSkidZ - 0.04 * S], 0.038 * S, matDarkWood, { embed: 0.028 * S, parent: baseGroup });
      makeStrutBetween(`fortress_tie_${sx > 0 ? 'l' : 'r'}`, toWorld(sx * strutX, 0.36 * S, -L.plankHalfD), [sx * strutX, 0.065 * S, L.rearSkidZ + 0.22 * S], 0.026 * S, matIron, { embed: 0.022 * S, parent: baseGroup });
    }

    for (const [spIdx, spX] of [[-L.shieldW * 0.34, 1], [0, 2], [L.shieldW * 0.34, 3]].map(([x, i]) => [i, x])) {
      const spike = markNamedPart(makeMesh(`ground_anchor_spike_${spIdx}`, spikeGeo, matIron));
      spike.position.set(spX, 0.02 * S, frontFootZ + 0.09 * S);
      spike.rotation.x = 0.26;
      baseGroup.add(spike);
    }
    sledGeo.dispose();
    spikeGeo.dispose();
  }

  // Rear horizontal crossbar tying left/right A-frame struts together
  makeStrutBetween('rear_crossbar', [-strutX, 0.065 * S, L.rearSkidZ + 0.04 * S], [strutX, 0.065 * S, L.rearSkidZ + 0.04 * S], 0.028 * S, matDarkWood, { embed: 0.024 * S, parent: baseGroup });
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  const shelfWorld = toWorld(0, L.portBotY - 0.11 * S, -(L.plankHalfD + shelfD * 0.5));
  addSocket('interior_socket', animGroup, shelfWorld, [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', shieldTilt, [L.shieldW * 0.34, 0.68 * S, -(L.plankHalfD + 0.06 * S)], [0, Math.PI, 0], {
    accepts: ['ammo_quiver', 'weapon_melee', 'weapon_ranged']
  });
  addSocket('top_stack', shieldTilt, [0, L.shieldH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(shieldTilt, {
    name: 'col_mantlet_shield',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(baseGroup, {
    name: 'col_mantlet_base',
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