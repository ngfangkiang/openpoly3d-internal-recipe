// Asset: tactical_weapon_rack | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_weapon_rack',
  name: 'Tactical Weapon Rack',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'weapon_storage', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'armory', 'weapon', 'rack', 'prop', 'loadout', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Far-left vertical weapon cradle for ranged rifles or melee weapons',
    slot_2: 'Center-left vertical weapon cradle for ranged rifles or melee weapons',
    slot_3: 'Center-right vertical weapon cradle for ranged rifles or melee weapons',
    slot_4: 'Far-right vertical weapon cradle for ranged rifles or melee weapons',
    interior_socket: 'Sliding lower ammo drawer cavity for ammo packs or tactical pickups',
    top_stack: 'Armored top canopy shelf for helmets, gear cases, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_ops',
      options: ['olive_ops', 'slate_swat', 'desert_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 0.96,
      max: 1.72,
      step: 0.12
    },
    hasTacticalLoadout: {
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
      label: 'Olive Ops Armory Rack',
      values: { colorway: 'olive_ops', accentColor: '', rackWidth: 1.36, hasTacticalLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Squad Rack',
      values: { colorway: 'slate_swat', accentColor: '', rackWidth: 0.96, hasTacticalLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Garrison Armory',
      values: { colorway: 'desert_sand', accentColor: '', rackWidth: 1.72, hasTacticalLoadout: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Ready Rack',
      values: { colorway: 'slate_swat', accentColor: '#00E5FF', rackWidth: 1.48, hasTacticalLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Depot Rack',
      values: { colorway: 'olive_ops', accentColor: '#FF9E2C', rackWidth: 1.60, hasTacticalLoadout: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'armory_gear_locker',
    'ballistic_shield_stand',
    'tactical_workbench_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_ops', 'slate_swat', 'desert_sand'], 'olive_ops');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.96, 1.72, 1.36);
  const hasTacticalLoadout = options.hasTacticalLoadout !== undefined ? Boolean(options.hasTacticalLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasTacticalLoadout, openAmount, nightMode, scale: scaleVal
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
    olive_ops:   { armor: '#4E5D47', frame: '#323840', steel: '#9AA6B2', rubber: '#23272D', pouch: '#6B5B45', gun: '#3B414A', led: '#00E5FF', amber: '#FF9E2C' },
    slate_swat:  { armor: '#3C4654', frame: '#252B33', steel: '#B0BCC8', rubber: '#1F2329', pouch: '#3E4A59', gun: '#2F353E', led: '#00E5FF', amber: '#FF5252' },
    desert_sand: { armor: '#B59B74', frame: '#4A4136', steel: '#C8B696', rubber: '#2B2722', pouch: '#7D6344', gun: '#3E3932', led: '#3FB950', amber: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_ops;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.56 * S;
  const footH = 0.048 * S;
  const lowerH = 0.48 * S;
  const deckY = footH + lowerH;
  const upperH = 1.24 * S;
  const topT = 0.072 * S;
  const rackH = deckY + upperH + topT;
  const postW = 0.072 * S;
  const backT = 0.052 * S;
  const wallT = 0.052 * S;
  const innerW = rackW - postW * 2;
  const drawerW = rackW - wallT * 2 - 0.022 * S;
  const drawerH = lowerH - wallT * 2 - 0.022 * S;
  const drawerD = rackD * 0.72;
  const drawerSlideMax = 0.34 * S;
  const hingeY = rackH - topT * 0.52;
  const hingeZ = -rackD * 0.36;
  const barDropY = deckY + upperH * 0.54;
  const barrelRailY = deckY + upperH * 0.64;
  const barrelRailZ = -rackD * 0.14;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const L = strictLayout({
    S, rackW, rackD, footH, lowerH, deckY, upperH, topT, rackH,
    postW, backT, wallT, innerW, drawerW, drawerH, drawerD, drawerSlideMax,
    hingeY, hingeZ, barDropY, barrelRailY, barrelRailZ, smooth
  });

  const matArmor = makeMat('mat_rack_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.54,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_rack_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPouch = makeMat('mat_rack_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGun = makeMat('mat_rack_weapon', 'metal_hardware', {
    color: pal.gun, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAmber = makeMat('mat_rack_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.16, metalness: 0.12,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_ops;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_armor) matByName.mat_rack_armor.color.set(p.armor);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_pouch) matByName.mat_rack_pouch.color.set(p.pouch);
    if (matByName.mat_rack_weapon) matByName.mat_rack_weapon.color.set(p.gun);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.22);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.45);
    }
    if (matByName.mat_rack_amber) {
      matByName.mat_rack_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_rack_amber, p.amber, 0.16);
      setNightEmissive(matByName.mat_rack_amber, p.amber, 1.15);
    }
  });

  // 1. Leveling feet + heavy lower recessed ammo cabinet
  const footPadGeo = makeRoundedBox(0.115 * S, L.footH * 0.45, 0.115 * S, 0.008 * S, 1, 2.6);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.102 * S, L.footH * 0.65, 0.102 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.rackW * 0.5 - 0.072 * S);
      const fz = sz * (L.rackD * 0.5 - 0.072 * S);
      const pad = makeMesh(`rack_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, L.footH * 0.225, fz);
      animGroup.add(pad);
      const collar = makeMesh(`rack_foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCollarGeo, matFrame);
      collar.position.set(fx, L.footH * 0.68, fz);
      animGroup.add(collar);
    }
  }
  footPadGeo.dispose();
  footCollarGeo.dispose();

  const lowerCabGeo = makeRecessedPanel(L.rackW, L.lowerH, L.rackD, L.wallT, L.rackD * 0.78, 0.016 * S, { upAxis: '+z' });
  const lowerCab = markNamedPart(makeMesh('rack_lower_cabinet', lowerCabGeo, matArmor));
  lowerCab.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerCab);
  lowerCabGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.lowerH - 0.024 * S, 0.058 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`rack_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.rackW * 0.5 - 0.014 * S), L.footH + L.lowerH * 0.5, sz * (L.rackD * 0.5 - 0.014 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 2. Sliding lower ammo drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [0, L.footH + L.lowerH * 0.5, L.rackD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ammo_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.74, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('ammo_drawer_box', drawerBoxGeo, matFrame));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.016 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.036 * S, L.drawerH + 0.024 * S, 0.036 * S, 0.010 * S, 2, L.smooth));
  const drawerFace = markNamedPart(makeMesh('ammo_drawer_face', drawerFaceGeo, matArmor));
  drawerFace.position.set(0, 0, 0.004 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const handleBar = makeMesh('ammo_drawer_handle', handleBarGeo, matSteel);
  handleBar.position.set(0, 0.055 * S, 0.052 * S);
  drawerOffset.add(handleBar);
  handleBarGeo.dispose();

  const handlePostGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const hp = makeMesh(`ammo_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`, handlePostGeo, matSteel);
    hp.position.set(sx * 0.105 * S, 0.055 * S, 0.030 * S);
    drawerOffset.add(hp);
  }
  handlePostGeo.dispose();

  const matDrawerDecal = makeCanvasDecal('mat_drawer_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0C05A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO // 5.56-7.62', w * 0.5, h * 0.52, w - 36);
  }, { width: 320, height: 96, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('ammo_drawer_stencil', drawerFace, matDrawerDecal, [0.34 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  if (hasTacticalLoadout) {
    const ammoCanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.14 * S, 0.012 * S, 1, 2.6));
    const ammoLidGeo = makeRoundedBox(0.252 * S, 0.026 * S, 0.152 * S, 0.008 * S, 1, 2.6);
    for (const [idx, ax] of [[1, -L.drawerW * 0.24], [2, L.drawerW * 0.22]]) {
      const can = makeMesh(`drawer_ammo_can_${idx}`, ammoCanGeo, matArmor);
      can.position.set(ax, -L.drawerH * 0.12, -L.drawerD * 0.48);
      drawerOffset.add(can);
      const lid = makeMesh(`drawer_ammo_can_lid_${idx}`, ammoLidGeo, matFrame);
      lid.position.set(ax, -L.drawerH * 0.12 + 0.088 * S, -L.drawerD * 0.48);
      drawerOffset.add(lid);
    }
    ammoCanGeo.dispose();
    ammoLidGeo.dispose();
  }

  // 3. Upper structural frame: side uprights, armored backboard, deck tray, top canopy
  const deckTrayGeo = makeRoundedBox(L.innerW + 0.018 * S, 0.036 * S, L.rackD - 0.072 * S, 0.009 * S, 1, 2.6);
  const deckTray = markNamedPart(makeMesh('rack_buttstock_tray', deckTrayGeo, matRubber));
  deckTray.position.set(0, L.deckY + 0.014 * S, 0.012 * S);
  animGroup.add(deckTray);
  deckTrayGeo.dispose();

  const deckLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, 0.048 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const deckLip = makeMesh('rack_tray_front_lip', deckLipGeo, matFrame);
  deckLip.position.set(0, L.deckY + 0.024 * S, L.rackD * 0.5 - 0.026 * S);
  animGroup.add(deckLip);
  deckLipGeo.dispose();

  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.upperH + 0.024 * S, L.rackD - 0.048 * S, 0.014 * S, 2, L.smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0, 0.22 * S]],
    0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const px = sx * (L.rackW * 0.5 - L.postW * 0.5);
    const upright = markNamedPart(makeMesh(`rack_upright_${sx > 0 ? 'l' : 'r'}`, uprightGeo, matFrame));
    upright.position.set(px, L.deckY + L.upperH * 0.5, -0.012 * S);
    animGroup.add(upright);

    const gusset = makeMesh(`rack_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matSteel);
    gusset.position.set(px - sx * (L.postW * 0.5 + 0.010 * S), L.deckY + 0.010 * S, -L.rackD * 0.5 + L.backT + 0.010 * S);
    animGroup.add(gusset);

    for (const ry of [0.18, 0.50, 0.82]) {
      const rv = makeMesh(`rack_upright_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(ry * 10)}`, rivetGeo, matSteel);
      rv.position.set(px, L.deckY + L.upperH * ry, L.rackD * 0.5 - 0.032 * S);
      animGroup.add(rv);
    }
  }
  uprightGeo.dispose();
  gussetGeo.dispose();
  rivetGeo.dispose();

  const backBoardGeo = makeRoundedBox(L.innerW + 0.024 * S, L.upperH + 0.018 * S, L.backT, 0.010 * S, 1, 2.8);
  const backBoard = markNamedPart(makeMesh('rack_molle_backboard', backBoardGeo, matArmor));
  backBoard.position.set(0, L.deckY + L.upperH * 0.5, -L.rackD * 0.5 + L.backT * 0.5 + 0.006 * S);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  // Horizontal MOLLE rail ribs (front) + rear structural cross-bracing (back_34 polish)
  const molleRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.04 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ry = L.deckY + L.upperH * (0.18 + i * 0.21);
    const rib = makeMesh(`rack_molle_rib_${i + 1}`, molleRibGeo, matFrame);
    rib.position.set(0, ry, -L.rackD * 0.5 + L.backT + 0.012 * S);
    animGroup.add(rib);
  }
  molleRibGeo.dispose();

  const rearZ = -L.rackD * 0.5 - 0.006 * S;
  const braceHalfX = L.innerW * 0.45;
  const braceBotY = L.deckY + 0.08 * S;
  const braceTopY = L.deckY + L.upperH - 0.08 * S;
  makeStrutBetween('rack_rear_brace_a', [-braceHalfX, braceBotY, rearZ], [braceHalfX, braceTopY, rearZ], 0.014 * S, matFrame, { embed: 0.015 * S, parent: animGroup });
  makeStrutBetween('rack_rear_brace_b', [braceHalfX, braceBotY, rearZ], [-braceHalfX, braceTopY, rearZ], 0.014 * S, matFrame, { embed: 0.015 * S, parent: animGroup });

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DDE6EE';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY RACK TR-09', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('AUTHORIZED PERSONNEL', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 112, roughness: 0.44, metalness: 0.22 });
  mountSurfaceDecal('rack_rear_plate', backBoard, matRearDecal, [0.34 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.22 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Top canopy deck + raised top perimeter rail + recessed under-canopy LED worklight
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024 * S, L.topT, L.rackD + 0.018 * S, 0.014 * S, 2, L.smooth));
  const topDeck = markNamedPart(makeMesh('rack_top_canopy', topDeckGeo, matArmor));
  topDeck.position.set(0, L.rackH - L.topT * 0.5, 0.006 * S);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const topRailRearGeo = makeRoundedBox(L.rackW - 0.04 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const topRailRear = makeMesh('rack_top_rail_rear', topRailRearGeo, matFrame);
  topRailRear.position.set(0, L.rackH + 0.012 * S, -L.rackD * 0.5 + 0.024 * S);
  animGroup.add(topRailRear);
  topRailRearGeo.dispose();

  const topRailSideGeo = makeRoundedBox(0.024 * S, 0.032 * S, L.rackD - 0.06 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rs = makeMesh(`rack_top_rail_${sx > 0 ? 'l' : 'r'}`, topRailSideGeo, matFrame);
    rs.position.set(sx * (L.rackW * 0.5 - 0.024 * S), L.rackH + 0.012 * S, 0.004 * S);
    animGroup.add(rs);
  }
  topRailSideGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.innerW * 0.78, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('rack_canopy_worklight', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.rackH - L.topT - 0.006 * S, L.rackD * 0.34);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, 26, h);
    ctx2d.fillRect(w - 26, 0, 26, h);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // SEC-04', w * 0.5, h * 0.52, w - 72);
  }, { width: 320, height: 64, roughness: 0.38, metalness: 0.20 });
  mountSurfaceDecal('rack_header_plate', topDeck, matHeaderDecal, [0.42 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Weapon barrel rest rail + 4 sculpted cradles + buttstock dividers
  const barrelRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, 0.046 * S, 0.044 * S, 0.009 * S, 1, 2.6));
  const barrelRail = markNamedPart(makeMesh('rack_barrel_rail', barrelRailGeo, matFrame));
  barrelRail.position.set(0, L.barrelRailY, L.barrelRailZ);
  animGroup.add(barrelRail);
  barrelRailGeo.dispose();

  const cradlePts = [
    [-0.048 * S, 0.028 * S], [-0.024 * S, 0.028 * S], [-0.022 * S, -0.016 * S],
    [0.022 * S, -0.016 * S], [0.024 * S, 0.028 * S], [0.048 * S, 0.028 * S],
    [0.048 * S, -0.036 * S], [-0.048 * S, -0.036 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.044 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const dividerGeo = makeRoundedBox(0.024 * S, 0.056 * S, L.rackD - 0.14 * S, 0.006 * S, 1, 2.6);

  const slotXs = [-0.36, -0.12, 0.12, 0.36].map((f) => f * L.innerW);
  for (const [idx, sx] of slotXs.entries()) {
    const cradle = makeMesh(`rack_barrel_cradle_${idx + 1}`, cradleGeo, matRubber);
    cradle.position.set(sx, L.barrelRailY, L.barrelRailZ + 0.036 * S);
    animGroup.add(cradle);

    addSocket(`slot_${idx + 1}`, animGroup, [sx, L.deckY + 0.032 * S, L.barrelRailZ + 0.065 * S], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee']
    });
  }
  for (const [dIdx, dx] of [-0.24, 0, 0.24].map((f) => f * L.innerW).entries()) {
    const div = makeMesh(`rack_butt_divider_${dIdx + 1}`, dividerGeo, matFrame);
    div.position.set(dx, L.deckY + 0.042 * S, 0.02 * S);
    animGroup.add(div);
  }
  cradleGeo.dispose();
  dividerGeo.dispose();

  // 5. Side asymmetric tactical modules: biometric keypad (-X) & canvas gear pouch (+X)
  const keypadBoxGeo = makeRecessedPanel(0.062 * S, 0.24 * S, 0.16 * S, 0.020 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' });
  const keypadBox = markNamedPart(makeMesh('rack_biometric_panel', keypadBoxGeo, matFrame));
  keypadBox.position.set(-L.rackW * 0.5 - 0.024 * S, L.deckY + L.upperH * 0.54, 0.04 * S);
  animGroup.add(keypadBox);
  keypadBoxGeo.dispose();

  const matKeypadScreen = makeCanvasDecal('mat_keypad_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCK', w * 0.5, h * 0.34, w - 28);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(28, h * 0.56, w - 56, 18);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, h * 0.72, w * 0.48, 12);
  }, {
    width: 160, height: 224, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('rack_keypad_screen', keypadBox, matKeypadScreen, [0.11 * S, 0.18 * S], {
    face: '-x',
    insideRecess: true,
    recessDepth: 0.018 * S,
    parent: animGroup
  });

  const beaconGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.048 * S, 0.008 * S, 1, 2.4);
  const beacon = makeMesh('rack_status_beacon', beaconGeo, matAmber, false);
  beacon.position.set(-L.rackW * 0.5 - 0.020 * S, L.deckY + L.upperH * 0.54 + 0.132 * S, 0.04 * S);
  animGroup.add(beacon);
  beaconGeo.dispose();

  const pouchGeo = makeRoundedBox(0.088 * S, 0.22 * S, 0.18 * S, 0.022 * S, 2, 2.35);
  const pouchFlapGeo = makeRoundedBox(0.096 * S, 0.072 * S, 0.188 * S, 0.016 * S, 2, 2.35);
  const pouchBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  const pouch = markNamedPart(makeMesh('rack_side_gear_pouch', pouchGeo, matPouch));
  pouch.position.set(L.rackW * 0.5 + 0.036 * S, L.deckY + L.upperH * 0.44, 0.02 * S);
  animGroup.add(pouch);
  const pouchFlap = makeMesh('rack_side_pouch_flap', pouchFlapGeo, matPouch);
  pouchFlap.position.set(L.rackW * 0.5 + 0.040 * S, L.deckY + L.upperH * 0.44 + 0.078 * S, 0.02 * S);
  animGroup.add(pouchFlap);
  const pouchBuckle = makeMesh('rack_side_pouch_buckle', pouchBuckleGeo, matSteel);
  pouchBuckle.position.set(L.rackW * 0.5 + 0.084 * S, L.deckY + L.upperH * 0.44 + 0.036 * S, 0.02 * S);
  animGroup.add(pouchBuckle);
  pouchGeo.dispose();
  pouchFlapGeo.dispose();
  pouchBuckleGeo.dispose();

  // 6. Hinged upper security locking bar (lid_pivot at upper-rear rim, clears canopy cleanly)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const armX = L.rackW * 0.5 + 0.026 * S;
  const barLocalY = L.barDropY - L.hingeY;
  const barLocalZ = L.rackD * 0.46 - L.hingeZ;
  const hingeHubGeo = makeLatheProfile([[0, -0.026 * S], [0.028 * S, -0.026 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]], 12);
  for (const sx of [-1, 1]) {
    const hub = makeMesh(`security_bar_hub_${sx > 0 ? 'l' : 'r'}`, hingeHubGeo, matSteel);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(sx * (armX - 0.012 * S), 0, 0);
    lidOffset.add(hub);

    makeStrutBetween(
      `security_arm_top_${sx > 0 ? 'l' : 'r'}`,
      [sx * armX, 0, 0],
      [sx * armX, 0, barLocalZ],
      0.015 * S, matSteel, { embed: 0.012 * S, parent: lidOffset }
    );
    makeStrutBetween(
      `security_arm_drop_${sx > 0 ? 'l' : 'r'}`,
      [sx * armX, 0, barLocalZ],
      [sx * armX, barLocalY, barLocalZ],
      0.015 * S, matSteel, { embed: 0.012 * S, parent: lidOffset }
    );
  }
  hingeHubGeo.dispose();

  const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(armX * 2 + 0.028 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, L.smooth));
  const lockBar = markNamedPart(makeMesh('security_locking_bar', lockBarGeo, matFrame));
  lockBar.position.set(0, barLocalY, barLocalZ);
  lidOffset.add(lockBar);
  lockBarGeo.dispose();

  const lockClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.078 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const lockClasp = makeMesh('security_bar_clasp', lockClaspGeo, matSteel);
  lockClasp.position.set(0, barLocalY, barLocalZ + 0.012 * S);
  lidOffset.add(lockClasp);
  lockClaspGeo.dispose();

  const claspLedGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const claspLed = makeMesh('security_bar_led', claspLedGeo, matLed, false);
  claspLed.position.set(0, barLocalY + 0.012 * S, barLocalZ + 0.038 * S);
  lidOffset.add(claspLed);
  claspLedGeo.dispose();

  // 7. Optional tactical loadout (stylized carbines in cradles + top helmet & gear case)
  if (hasTacticalLoadout) {
    const buildCarbine = (idx, xPos, isCompact) => {
      const grp = makeGroup(`rack_weapon_${idx}`);
      const hScale = isCompact ? 0.80 : 1.0;
      const baseY = L.deckY + 0.030 * S;
      const gunZ = L.barrelRailZ + 0.068 * S;

      const stockGeo = makeRoundedBox(0.044 * S, 0.24 * S * hScale, 0.105 * S, 0.010 * S, 1, 2.5);
      const stock = makeMesh(`weapon_${idx}_stock`, stockGeo, matRubber);
      stock.position.set(0, 0.12 * S * hScale, 0.012 * S);
      grp.add(stock);
      stockGeo.dispose();

      const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.30 * S * hScale, 0.095 * S, 0.011 * S, 1, 2.6));
      const recv = makeMesh(`weapon_${idx}_receiver`, recvGeo, matGun);
      recv.position.set(0, 0.38 * S * hScale, 0);
      grp.add(recv);
      recvGeo.dispose();

      const magGeo = makeRoundedBox(0.034 * S, 0.088 * S, 0.135 * S, 0.008 * S, 1, 2.5);
      const mag = makeMesh(`weapon_${idx}_mag`, magGeo, matFrame);
      mag.position.set(0, 0.36 * S * hScale, 0.088 * S);
      mag.rotation.x = 0.18;
      grp.add(mag);
      magGeo.dispose();

      const guardGeo = makeRoundedBox(0.048 * S, 0.26 * S * hScale, 0.068 * S, 0.009 * S, 1, 2.6);
      const guard = makeMesh(`weapon_${idx}_handguard`, guardGeo, matArmor);
      guard.position.set(0, 0.64 * S * hScale, -0.004 * S);
      grp.add(guard);
      guardGeo.dispose();

      const barrelGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.014 * S, 0.26 * S * hScale],
        [0.020 * S, 0.27 * S * hScale], [0.020 * S, 0.31 * S * hScale], [0, 0.31 * S * hScale]
      ], 10);
      const barrel = makeMesh(`weapon_${idx}_barrel`, barrelGeo, matSteel);
      barrel.position.set(0, 0.75 * S * hScale, -0.004 * S);
      grp.add(barrel);
      barrelGeo.dispose();

      const opticGeo = makeRoundedBox(0.036 * S, 0.092 * S, 0.052 * S, 0.008 * S, 1, 2.4);
      const optic = makeMesh(`weapon_${idx}_optic`, opticGeo, matFrame);
      optic.position.set(0, 0.44 * S * hScale, -0.062 * S);
      grp.add(optic);
      opticGeo.dispose();

      grp.position.set(xPos, baseY, gunZ);
      grp.rotation.x = -0.045;
      animGroup.add(grp);
    };

    buildCarbine(1, slotXs[0], false);
    buildCarbine(2, slotXs[1], false);
    buildCarbine(3, slotXs[3], true);

    // Top-shelf tactical case + stylized helmet
    const caseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.26 * S, 0.016 * S, 2, L.smooth));
    const gearCase = markNamedPart(makeMesh('rack_top_gear_case', caseGeo, matFrame));
    gearCase.position.set(-L.rackW * 0.24, L.rackH + 0.064 * S, 0.01 * S);
    gearCase.rotation.y = 0.06;
    animGroup.add(gearCase);
    caseGeo.dispose();

    const caseLatchGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const cl = makeMesh(`rack_top_case_latch_${sx > 0 ? 'l' : 'r'}`, caseLatchGeo, matSteel);
      cl.position.set(-L.rackW * 0.24 + sx * 0.10 * S, L.rackH + 0.072 * S, 0.142 * S);
      animGroup.add(cl);
    }
    caseLatchGeo.dispose();

    const helmGeo = makeLatheProfile([
      [0, 0], [0.118 * S, 0], [0.126 * S, 0.035 * S], [0.118 * S, 0.115 * S],
      [0.088 * S, 0.165 * S], [0.042 * S, 0.188 * S], [0, 0.192 * S]
    ], 16);
    const helm = markNamedPart(makeMesh('rack_top_helmet', helmGeo, matArmor));
    helm.position.set(L.rackW * 0.24, L.rackH - 0.004 * S, 0.02 * S);
    helm.rotation.y = -0.24;
    animGroup.add(helm);
    helmGeo.dispose();

    const goggleGeo = makeRoundedBox(0.145 * S, 0.056 * S, 0.048 * S, 0.014 * S, 2, 2.4);
    const goggle = makeMesh('rack_top_helmet_goggles', goggleGeo, matRubber);
    goggle.position.set(L.rackW * 0.24 - 0.024 * S, L.rackH + 0.076 * S, 0.122 * S);
    goggle.rotation.y = -0.24;
    animGroup.add(goggle);
    goggleGeo.dispose();
  }

  // 8. Standard sockets & analytical colliders
  addSocket('interior_socket', drawerOffset, [0, 0.02 * S, -L.drawerD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'ammo_quiver', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rackH, 0.01 * S], [0, 0, 0], {
    accepts: ['helmet', 'prop_small', 'pickup']
  });

  addAutoCollider([lowerCab, backBoard, topDeck], {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerBox, {
    name: 'col_ammo_drawer',
    type: 'box',
    parentNode: drawerOffset,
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