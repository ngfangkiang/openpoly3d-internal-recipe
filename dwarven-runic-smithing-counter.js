// Asset: dwarven_runic_smithing_counter | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (alignMode: bottom-only)

export const meta = {
  id: 'dwarven_runic_smithing_counter',
  name: 'Dwarven Runic Smithing Counter',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['dwarven', 'runic', 'smithing', 'forge', 'anvil', 'crafting', 'counter', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center runic forging plate on the counter slab for crafting items or tools',
    interior_socket: 'Inside the sliding iron-bound smithing tool drawer for ingots and small props',
    top_stack: 'Top center of the hinged rune hearth lid for placing small props when closed',
    slot_1: 'Top face of the dwarven anvil horn-block for weapon forging or hammer placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_gold',
      options: ['granite_gold', 'obsidian_ember', 'mithril_frost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    counterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.20,
      max: 1.85,
      step: 0.05
    },
    hasToolRack: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Khazad Granite Counter',
      values: { colorway: 'granite_gold', accentColor: '', counterWidth: 1.50, hasToolRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Bench',
      values: { colorway: 'obsidian_ember', accentColor: '', counterWidth: 1.20, hasToolRack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Mithril Forge',
      values: { colorway: 'mithril_frost', accentColor: '', counterWidth: 1.85, hasToolRack: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Ember Rune Night Forge',
      values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', counterWidth: 1.55, hasToolRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Rune Workbench',
      values: { colorway: 'mithril_frost', accentColor: '#00E5FF', counterWidth: 1.65, hasToolRack: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dwarven_runic_anvil_block',
    'dwarven_forge_bellows_stand',
    'dwarven_ingot_storage_crate',
    'dwarven_rune_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_gold', 'obsidian_ember', 'mithril_frost'], 'granite_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const counterWidth = clamp(options.counterWidth, 1.20, 1.85, 1.50);
  const hasToolRack = options.hasToolRack !== undefined ? Boolean(options.hasToolRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, counterWidth, hasToolRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    granite_gold:   { stone: '#68707D', stoneTrim: '#4E5561', iron: '#343B45', brass: '#D4A24C', wood: '#7A4E2A', rune: '#FF9E2C' },
    obsidian_ember: { stone: '#363A44', stoneTrim: '#262931', iron: '#2A2E36', brass: '#C77A3B', wood: '#5C3A21', rune: '#FF5722' },
    mithril_frost:  { stone: '#7C8798', stoneTrim: '#5B6678', iron: '#445060', brass: '#B8C8DC', wood: '#6B5645', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_gold;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const cW = counterWidth * S;
  const cD = 0.74 * S;
  const plinthH = 0.10 * S;
  const bodyH = 0.68 * S;
  const slabH = 0.10 * S;
  const counterH = plinthH + bodyH + slabH;
  const drawerW = cW * 0.40;
  const drawerH = 0.16 * S;
  const drawerD = 0.48 * S;
  const drawerStroke = 0.28 * S;
  const hearthW = cW * 0.30;
  const hearthD = 0.38 * S;
  const hearthH = 0.095 * S;
  const hearthX = cW * 0.28;
  const hearthZ = 0.02 * S;
  const lidH = 0.032 * S;
  const rackH = 0.86 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, cW, cD, plinthH, bodyH, slabH, counterH,
    drawerW, drawerH, drawerD, drawerStroke,
    hearthW, hearthD, hearthH, hearthX, hearthZ, lidH, rackH, smooth
  });

  const matStone = makeMat('mat_counter_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_counter_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.05, microKind: 'stone'
  });
  const matIron = makeMat('mat_counter_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_counter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_counter_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matRune = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_gold;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_counter_stone) matByName.mat_counter_stone.color.set(p.stone);
    if (matByName.mat_counter_stone_trim) matByName.mat_counter_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_counter_iron) matByName.mat_counter_iron.color.set(p.iron);
    if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
    if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(rCol);
      setDayEmissive(matByName.mat_rune_core, rCol, 0.24);
      setNightEmissive(matByName.mat_rune_core, rCol, 1.55);
    }
  });

  // 1. Stepped Dwarven Stone Plinth & Main Recessed Body
  const plinthMesh = markNamedPart(makeMesh(
    'counter_stone_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cW + 0.07 * S, L.plinthH, L.cD + 0.07 * S, 0.018 * S, 2, L.smooth)),
    matStoneTrim
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const bodyMesh = markNamedPart(makeMesh(
    'counter_stone_body',
    makeRecessedPanel(L.cW, L.bodyH + 0.01 * S, L.cD, 0.095 * S, 0.14 * S, 0.016 * S, { upAxis: '+z' }),
    matStone
  ));
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5 - 0.005 * S, 0);
  animGroup.add(bodyMesh);

  // Rear -Z recessed service panel & louvered forge vents (Back 3/4 polish)
  const rearPanel = markNamedPart(makeMesh(
    'counter_rear_panel',
    makeRecessedPanel(L.cW - 0.22 * S, L.bodyH * 0.72, 0.048 * S, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
    matStoneTrim
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.plinthH + L.bodyH * 0.50, -L.cD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cW * 0.26, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (let li = 0; li < 4; li++) {
      const louver = makeMesh(`rear_vent_louver_${tag}_${li + 1}`, louverGeo, matIron);
      louver.position.set(sgn * L.cW * 0.19, L.plinthH + L.bodyH * (0.34 + li * 0.11), -L.cD * 0.5 - 0.018 * S);
      louver.rotation.x = 0.28;
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // Corner dwarven stepped stone-and-iron buttresses + brass rivets
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.bodyH - 0.016 * S, 0.115 * S, 0.016 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.052 * S, 0.132 * S, 0.010 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.cW * 0.5 - 0.032 * S);
      const bz = sz * (L.cD * 0.5 - 0.032 * S);
      const bMesh = makeMesh(`corner_buttress_${tag}`, buttressGeo, matStoneTrim);
      bMesh.position.set(bx, L.plinthH + L.bodyH * 0.5, bz);
      animGroup.add(bMesh);

      for (const [ci, cy] of [[1, L.plinthH + 0.08 * S], [2, L.plinthH + L.bodyH - 0.08 * S]]) {
        const col = makeMesh(`corner_iron_collar_${tag}_${ci}`, collarGeo, matIron);
        col.position.set(bx, cy, bz);
        animGroup.add(col);

        const riv = makeMesh(`corner_rivet_${tag}_${ci}`, rivetGeo, matBrass);
        riv.position.set(bx, cy, bz + sz * 0.068 * S);
        animGroup.add(riv);
      }
    }
    // Side iron tie-rings for hanging heavy chains/tongs
    const sideRing = makeMesh(`side_tie_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 14), matIron);
    sideRing.rotation.y = Math.PI * 0.5;
    sideRing.position.set(sx * (L.cW * 0.5 + 0.022 * S), L.plinthH + L.bodyH * 0.52, 0);
    animGroup.add(sideRing);
  }
  buttressGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  // Heavy Beveled Runic Counter Tabletop Slab
  const slabMesh = markNamedPart(makeMesh(
    'counter_top_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cW + 0.09 * S, L.slabH + 0.01 * S, L.cD + 0.09 * S, 0.020 * S, 2, L.smooth)),
    matStone
  ));
  slabMesh.position.set(0, L.counterH - (L.slabH + 0.01 * S) * 0.5, 0);
  animGroup.add(slabMesh);

  // Brass edge trim strips along front & rear slab lip (inset slightly in Y so zero coplanar overlap)
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cW - 0.04 * S, 0.026 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const lip = makeMesh(`slab_brass_trim_${sz > 0 ? 'f' : 'b'}`, frontLipGeo, matBrass);
    lip.position.set(0, L.counterH - L.slabH * 0.52, sz * (L.cD * 0.5 + 0.046 * S));
    animGroup.add(lip);
  }
  frontLipGeo.dispose();

  // Front-Right Dwarven Runic Plaque + 256px Decal (mounted cleanly proud of body face)
  const plaqueBase = markNamedPart(makeMesh(
    'front_rune_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cW * 0.30, L.bodyH * 0.58, 0.036 * S, 0.010 * S, 2, 2.5)),
    matStoneTrim
  ));
  mountOnBounds(plaqueBase, bodyMesh, '+z', 0.006 * S, [L.cW * 0.22, -0.02 * S, 0], animGroup);

  const plaqueBorder = makeMesh(
    'front_rune_plaque_frame',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.cW * 0.28, L.bodyH * 0.54, 0.020 * S, 0.022 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' })),
    matBrass
  );
  mountOnBounds(plaqueBorder, plaqueBase, '+z', 0.004 * S, [0, 0, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_rune_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.76, h * 0.46);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.lineTo(w * 0.24, h * 0.46);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 56);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.moveTo(w * 0.34, h * 0.46);
    ctx2d.lineTo(w * 0.66, h * 0.46);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F0D58C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KHAZAD FORGE', w * 0.5, h - 24, w - 40);
  }, {
    width: 256, height: 256, roughness: 0.36, metalness: 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('front_rune_plaque_decal', plaqueBase, matPlaqueDecal, [L.cW * 0.22, L.bodyH * 0.44], {
    face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
  });

  // 2. Articulated Prismatic Sliding Smithing Tool Drawer (Front-Left Bay)
  const drawerX = -L.cW * 0.21;
  const drawerY = L.plinthH + L.bodyH * 0.64;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, drawerY, L.cD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'smith_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' }),
    matWood
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh(
    'smith_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
    matIron
  );
  drawerFront.position.set(0, 0, 0.010 * S);
  const drawerPull = makeMesh(
    'smith_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.032 * S, 0.007 * S, 1, 2.6)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.032 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Ingots & rune shard packed inside the sliding drawer
  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.4, 0.82));
  for (const [ii, ix, iz, matI] of [[1, -0.10, -0.14, matBrass], [2, 0.01, -0.15, matBrass], [3, 0.11, -0.13, matIron]]) {
    const ingot = makeMesh(`drawer_ingot_${ii}`, ingotGeo, matI);
    ingot.position.set(ix * S, -L.drawerH * 0.18, iz * S);
    ingot.rotation.y = (rand() - 0.5) * 0.14;
    drawerOff.add(ingot);
  }
  ingotGeo.dispose();

  const drawerShard = makeMesh('drawer_rune_shard', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0))), matRune, false);
  drawerShard.position.set(-0.04 * S, -L.drawerH * 0.14, -0.32 * S);
  drawerOff.add(drawerShard);

  // Lower-left recessed stone cubby shelf with stacked forged bars
  const lowerShelf = makeMesh(
    'lower_cubby_shelf',
    makeRoundedBox(L.drawerW + 0.02 * S, 0.032 * S, L.cD * 0.34, 0.008 * S, 1, 2.5),
    matStoneTrim
  );
  lowerShelf.position.set(drawerX, L.plinthH + L.bodyH * 0.22, L.cD * 0.5 - 0.12 * S);
  animGroup.add(lowerShelf);

  // 3. Tabletop Center Runic Forging Medallion + 512px Circular Decal
  const rDisc = 0.155 * S;
  const discGeo = makeLatheProfile([[0, 0], [rDisc, 0], [rDisc * 0.96, 0.016 * S], [0, 0.016 * S]], 20);
  const runeDisc = markNamedPart(makeMesh('table_rune_medallion', discGeo, matBrass));
  runeDisc.position.set(-L.cW * 0.02, L.counterH - 0.002 * S, 0.04 * S);
  animGroup.add(runeDisc);
  discGeo.dispose();

  const matTableRuneDecal = makeCanvasDecal('mat_table_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 8; k++) {
      const a0 = (k / 8) * Math.PI * 2;
      const a1 = ((k + 3) / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * w * 0.31, cy + Math.sin(a0) * h * 0.31);
      ctx2d.lineTo(cx + Math.cos(a1) * w * 0.31, cy + Math.sin(a1) * h * 0.31);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });
  mountSurfaceDecal('table_rune_mandala_decal', runeDisc, matTableRuneDecal, [rDisc * 1.78, rDisc * 1.78], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Hero Left-Side Dwarven Horned Anvil + Runic Hammer
  const anvilX = -L.cW * 0.31;
  const anvilZ = -0.04 * S;
  const anvilGroup = makeGroup('dwarven_anvil_group');
  anvilGroup.position.set(anvilX, L.counterH - 0.008 * S, anvilZ);
  animGroup.add(anvilGroup);

  const anvilBase = markNamedPart(makeMesh(
    'anvil_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.048 * S, 0.18 * S, 0.010 * S, 2, 2.5, 0.88)),
    matIron
  ));
  anvilBase.position.set(0, 0.024 * S, 0);
  const anvilWaist = makeMesh(
    'anvil_waist',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.12 * S, 0.012 * S, 1, 2.4)),
    matIron
  );
  anvilWaist.position.set(0, 0.078 * S, 0);
  const anvilTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.17 * S, -0.028 * S], [0.11 * S, -0.028 * S], [0.21 * S, 0.018 * S], [0.11 * S, 0.036 * S], [-0.15 * S, 0.036 * S]],
    0.13 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const anvilTop = markNamedPart(makeMesh('anvil_horn_face', anvilTopGeo, matIron));
  anvilTop.position.set(0, 0.128 * S, 0);
  anvilTopGeo.dispose();

  const anvilRuneBand = makeMesh(
    'anvil_brass_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.022 * S, 0.136 * S, 0.006 * S, 1, 2.5)),
    matBrass
  );
  anvilRuneBand.position.set(0, 0.078 * S, 0);
  anvilGroup.add(anvilBase, anvilWaist, anvilTop, anvilRuneBand);

  // Smithing Hammer resting at a natural angle beside the anvil
  const hammerGroup = makeGroup('smith_hammer_group');
  hammerGroup.position.set(anvilX + 0.10 * S, L.counterH + 0.024 * S, 0.19 * S);
  hammerGroup.rotation.set(0, 0.58, 0);
  animGroup.add(hammerGroup);

  const handleGeo = makeLatheProfile([[0, -0.14 * S], [0.014 * S, -0.14 * S], [0.011 * S, 0.12 * S], [0, 0.12 * S]], 10);
  const hammerHandle = makeMesh('hammer_wood_handle', handleGeo, matWood);
  hammerHandle.rotation.z = Math.PI * 0.5;
  handleGeo.dispose();
  const hammerHead = makeMesh(
    'hammer_iron_head',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.115 * S, 0.010 * S, 2, 2.4)),
    matIron
  );
  hammerHead.position.set(-0.11 * S, 0, 0);
  const hammerBand = makeMesh('hammer_brass_band', makeRoundedBox(0.062 * S, 0.058 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
  hammerBand.position.set(-0.11 * S, 0, 0);
  hammerGroup.add(hammerHandle, hammerHead, hammerBand);

  // 5. Right-Side Recessed Rune Hearth Trough + core_pivot + Hinged lid_pivot
  const hearthTrough = markNamedPart(makeMesh(
    'rune_hearth_trough',
    makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, 0.036 * S, L.hearthH * 0.76, 0.010 * S, { upAxis: '+y' }),
    matIron
  ));
  hearthTrough.position.set(L.hearthX, L.counterH - L.hearthH * 0.5 + 0.028 * S, L.hearthZ);
  animGroup.add(hearthTrough);

  // Standard Energy Core Node (core_pivot) inside recessed hearth
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.hearthX, L.counterH - 0.008 * S, L.hearthZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
  }));
  const rCrystal = 0.052 * S;
  const crystalMesh = markNamedPart(makeMesh(
    'hearth_runestone_core',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0))),
    matRune,
    false
  ));
  crystalMesh.scale.set(1.0, 0.68, 1.0);
  const coreCollar = makeMesh('hearth_core_collar', new THREE.TorusGeometry(rCrystal * 1.18, 0.010 * S, 8, 14), matBrass);
  coreCollar.rotation.x = Math.PI * 0.5;
  coreCollar.position.set(0, -0.012 * S, 0);
  corePivot.add(crystalMesh, coreCollar);

  // Hinged Iron-and-Brass Hearth Lid (lid_pivot at upper-rear rim, clears rear tool rack at 100% open)
  const lidHingeY = L.counterH + 0.028 * S;
  const lidHingeZ = L.hearthZ - L.hearthD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hearthX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidSlab = markNamedPart(makeMesh(
    'hearth_lid_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.016 * S, L.lidH, L.hearthD + 0.016 * S, 0.009 * S, 2, 2.5)),
    matIron
  ));
  lidSlab.position.set(0, L.lidH * 0.5, L.hearthD * 0.5);
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, L.hearthD + 0.024 * S, 0.005 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const strap = makeMesh(`hearth_lid_strap_${sgn > 0 ? 'l' : 'r'}`, lidStrapGeo, matBrass);
    strap.position.set(sgn * L.hearthW * 0.30, L.lidH + 0.004 * S, L.hearthD * 0.5);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();
  const lidHandle = makeMesh('hearth_lid_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
  lidHandle.position.set(0, L.lidH + 0.014 * S, L.hearthD - 0.04 * S);
  const lidRuneSlit = makeMesh('hearth_lid_rune_slit', makeRoundedBox(L.hearthW * 0.36, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.5), matRune, false);
  lidRuneSlit.position.set(0, L.lidH + 0.005 * S, L.hearthD * 0.5);
  lidOffset.add(lidSlab, lidHandle, lidRuneSlit);

  // 6. Optional Structure: Overhead Dwarven Forged-Iron Tool Arch & Hanging Lanterns
  let rackGroup = null;
  if (hasToolRack) {
    rackGroup = makeGroup('dwarven_tool_rack_group');
    animGroup.add(rackGroup);

    const postX = L.cW * 0.5 - 0.055 * S;
    const postZ = -L.cD * 0.5 + 0.045 * S;
    const topBarY = L.counterH + L.rackH;
    const rPost = 0.028 * S;

    const footSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.055 * S, 0.10 * S, 0.010 * S, 1, 2.5));
    const capFinialGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.052 * S, 0.03 * S], [0.026 * S, 0.08 * S], [0, 0.105 * S]], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * postX;
      const baseSock = makeMesh(`rack_post_socket_${tag}`, footSocketGeo, matBrass);
      baseSock.position.set(px, L.counterH + 0.022 * S, postZ);
      rackGroup.add(baseSock);

      makeStrutBetween(`rack_post_${tag}`, [px, L.counterH, postZ], [px, topBarY, postZ], rPost, matIron, {
        parent: rackGroup, embed: 0.020 * S, radialSeg: 8
      });
      makeStrutBetween(`rack_brace_${tag}`, [px, topBarY - 0.22 * S, postZ], [px - sgn * 0.22 * S, topBarY, postZ], 0.018 * S, matBrass, {
        parent: rackGroup, embed: 0.015 * S, radialSeg: 8
      });

      const finial = makeMesh(`rack_finial_${tag}`, capFinialGeo, matBrass);
      finial.position.set(px, topBarY + 0.018 * S, postZ);
      rackGroup.add(finial);
    }
    footSocketGeo.dispose(); capFinialGeo.dispose();

    // Main horizontal iron crossbeam + dwarven crest centerpiece
    const crossBeam = markNamedPart(makeMesh(
      'rack_crossbeam',
      bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 + 0.14 * S, 0.068 * S, 0.068 * S, 0.014 * S, 2, 2.5)),
      matIron
    ));
    crossBeam.position.set(0, topBarY, postZ);
    rackGroup.add(crossBeam);

    const crestShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.12 * S, 0.09 * S], [0.12 * S, 0.09 * S], [0.10 * S, -0.05 * S], [0, -0.11 * S], [-0.10 * S, -0.05 * S]],
      0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const crestShield = markNamedPart(makeMesh('rack_center_crest', crestShieldGeo, matBrass));
    crestShield.position.set(0, topBarY + 0.03 * S, postZ + 0.032 * S);
    const crestGem = makeMesh('rack_crest_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0))), matRune, false);
    crestGem.position.set(0, topBarY + 0.02 * S, postZ + 0.054 * S);
    rackGroup.add(crestShield, crestGem);
    crestShieldGeo.dispose();

    // Hanging forged tongs & backup hammer on left/center of rack
    const toolY = topBarY - 0.16 * S;
    makeStrutBetween('rack_tong_arm_1', [-0.22 * S, topBarY - 0.02 * S, postZ + 0.02 * S], [-0.24 * S, toolY - 0.14 * S, postZ + 0.02 * S], 0.009 * S, matIron, { parent: rackGroup, embed: 0.01 * S });
    makeStrutBetween('rack_tong_arm_2', [-0.22 * S, topBarY - 0.02 * S, postZ + 0.02 * S], [-0.19 * S, toolY - 0.14 * S, postZ + 0.02 * S], 0.009 * S, matIron, { parent: rackGroup, embed: 0.01 * S });

    // Twin Hanging Brass Forge Lanterns (bridged via makeStrutBetween chains, zero floating)
    const rLantern = 0.062 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.45, 0.055 * S], [0, 0.065 * S]], 8);
    const lanternBaseGeo = makeLatheProfile([[0, 0], [rLantern * 0.95, 0], [rLantern * 1.05, 0.025 * S], [0, 0.025 * S]], 8);
    const lanternGlassGeo = new THREE.CylinderGeometry(rLantern * 0.80, rLantern * 0.72, 0.11 * S, 8);
    const lanternFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lx = sgn * (postX - 0.16 * S);
      const lz = postZ + 0.11 * S;
      const ly = topBarY - 0.24 * S;

      makeStrutBetween(`lantern_bracket_${tag}`, [lx, topBarY, postZ], [lx, topBarY, lz], 0.014 * S, matIron, { parent: rackGroup, embed: 0.015 * S });
      makeStrutBetween(`lantern_chain_${tag}`, [lx, topBarY, lz], [lx, ly + 0.08 * S, lz], 0.008 * S, matBrass, { parent: rackGroup, embed: 0.015 * S });

      const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
      cap.position.set(lx, ly + 0.045 * S, lz);
      const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matBrass);
      lBase.position.set(lx, ly - 0.082 * S, lz);
      const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(lx, ly - 0.010 * S, lz);
      const lFlame = makeMesh(`lantern_core_${tag}`, lanternFlameGeo, matRune, false);
      lFlame.position.set(lx, ly - 0.012 * S, lz);
      rackGroup.add(cap, lBase, lGlass, lFlame);
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternFlameGeo.dispose();
  }

  // 7. Standard Sockets & Tight Analytical Colliders
  addSocket('tabletop_center', animGroup, [-L.cW * 0.02, L.counterH + 0.014 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.hearthD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [anvilX, L.counterH + 0.156 * S, anvilZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'pickup']
  });

  addAutoCollider([plinthMesh, bodyMesh, slabMesh], {
    name: 'col_smithing_counter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_smithing_tool_rack',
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