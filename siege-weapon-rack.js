// Asset: siege_weapon_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'siege_weapon_rack',
  name: 'Siege Weapon Rack',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'weapon_storage', 'openable_container', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'weapon_rack', 'armory', 'medieval', 'prop', 'iron', 'halberd'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left upright siege weapon cradle slot',
    slot_2: 'Center upright siege weapon cradle slot',
    slot_3: 'Right upright siege weapon cradle slot',
    interior_socket: 'Inside lower munitions strongbox for bolts, grenades, or siege supplies',
    top_stack: 'Top center of the hinged munitions strongbox lid for small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_citadel',
      options: ['iron_citadel', 'royal_bastion', 'crimson_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.18,
      max: 1.82,
      step: 0.08
    },
    weaponLoadout: {
      type: 'select',
      group: 'structure',
      default: 'full_siege',
      options: ['empty_frame', 'standard_siege', 'full_siege']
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
      label: 'Iron Citadel Armory Rack',
      values: {
        colorway: 'iron_citadel',
        accentColor: '',
        rackWidth: 1.48,
        weaponLoadout: 'full_siege',
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Empty Outpost Frame',
      values: {
        colorway: 'iron_citadel',
        accentColor: '',
        rackWidth: 1.18,
        weaponLoadout: 'empty_frame',
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Bastion Siege Rack',
      values: {
        colorway: 'royal_bastion',
        accentColor: '',
        rackWidth: 1.82,
        weaponLoadout: 'full_siege',
        openAmount: 0.5,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Watch Unlatched',
      values: {
        colorway: 'crimson_siege',
        accentColor: '#FF9E2C',
        rackWidth: 1.56,
        weaponLoadout: 'full_siege',
        openAmount: 0.8,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Standard Guard Loadout',
      values: {
        colorway: 'royal_bastion',
        accentColor: '#00E5FF',
        rackWidth: 1.34,
        weaponLoadout: 'standard_siege',
        openAmount: 0.4,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'armory_shield_stand',
    'ironbound_ammo_crate',
    'fortress_wall_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_citadel', 'royal_bastion', 'crimson_siege'], 'iron_citadel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.18, 1.82, 1.48);
  const weaponLoadout = pick(options.weaponLoadout, ['empty_frame', 'standard_siege', 'full_siege'], 'full_siege');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, weaponLoadout, openAmount, nightMode, scale: scaleVal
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
    iron_citadel:  { wood: '#7C512D', woodDark: '#52341B', iron: '#3A414A', steel: '#B4C0CC', brass: '#D4A24C', leather: '#5A3A22', cloth: '#3B5C8C', glow: '#FF9E2C' },
    royal_bastion: { wood: '#966339', woodDark: '#664021', iron: '#424A56', steel: '#C2CDD8', brass: '#E2B34F', leather: '#6A4426', cloth: '#2F6FD6', glow: '#00E5FF' },
    crimson_siege: { wood: '#694025', woodDark: '#462916', iron: '#2F343D', steel: '#A8B5C2', brass: '#C9953E', leather: '#4D2D1B', cloth: '#B83342', glow: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_citadel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.56 * S;
  const rackD = 0.66 * S;
  const sledH = 0.095 * S;
  const sledW = 0.135 * S;
  const deckH = 0.072 * S;
  const deckTopY = sledH + deckH;
  const postW = 0.105 * S;
  const postD = 0.115 * S;
  const postX = rackW * 0.5 - 0.095 * S;
  const postZ = -0.14 * S;
  const headerY = rackH - 0.075 * S;
  const cradleY = 0.96 * S;
  const cradleZ = postZ + postD * 0.5 + 0.045 * S;
  const troughZ = postZ + 0.095 * S;
  const boxW = Math.min(rackW - postW * 2 - 0.18 * S, 0.72 * S);
  const boxH = 0.22 * S;
  const boxD = 0.22 * S;
  const boxZ = 0.17 * S;
  const boxHingeY = deckTopY + boxH;
  const boxHingeZ = boxZ - boxD * 0.5;
  const lidH = 0.052 * S;
  const lidArchH = 0.046 * S;
  const lockBarY = cradleY + 0.035 * S;
  const lockBarZ = cradleZ + 0.078 * S;
  const smooth = roleProfile.smoothness || 2.45;
  const hasStandard = weaponLoadout === 'standard_siege' || weaponLoadout === 'full_siege';
  const hasFull = weaponLoadout === 'full_siege';

  const L = strictLayout({
    S, rackW, rackH, rackD, sledH, sledW, deckH, deckTopY,
    postW, postD, postX, postZ, headerY, cradleY, cradleZ, troughZ,
    boxW, boxH, boxD, boxZ, boxHingeY, boxHingeZ, lidH, lidArchH,
    lockBarY, lockBarZ, smooth, hasStandard, hasFull
  });

  const matWood = makeMat('mat_siege_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.03
  });
  const matWoodDark = makeMat('mat_siege_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02
  });
  const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_siege_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_siege_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_siege_glass', 'glass_clear', {
    color: '#A9DDF4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matEmissive = makeMat('mat_siege_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
    if (matByName.mat_siege_wood_dark) matByName.mat_siege_wood_dark.color.set(p.woodDark);
    if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
    if (matByName.mat_siege_steel) matByName.mat_siege_steel.color.set(p.steel);
    if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
    if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
    if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
    if (matByName.mat_siege_emissive) {
      matByName.mat_siege_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_siege_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_siege_emissive, gHex, 1.55);
    }
  });

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  // 1. Primary Structural Frame: Timber Sleds, Base Deck, Posts & Top Header
  const sledGeo = makeBeveledExtrude([
    [-L.rackD * 0.5, 0],
    [L.rackD * 0.5, 0],
    [L.rackD * 0.44, L.sledH],
    [-L.rackD * 0.44, L.sledH]
  ], L.sledW, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 });

  const sledCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.018 * S, L.sledH * 0.72, 0.085 * S, 0.010 * S, 2, 2.8));
  const postGeo = makeRoundedBox(L.postW, L.rackH - L.sledH, L.postD, 0.014 * S, 2, L.smooth);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.056 * S, L.postD + 0.022 * S, 0.010 * S, 2, 2.9));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matWoodDark));
    sled.position.set(sx * L.postX, 0, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`sled_iron_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, sledCapGeo, matIron);
      cap.position.set(sx * L.postX, L.sledH * 0.40, sz * (L.rackD * 0.5 - 0.052 * S));
      animGroup.add(cap);
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.sledH + (L.rackH - L.sledH) * 0.5, L.postZ);
    animGroup.add(post);

    for (const [ci, cy] of [[1, L.deckTopY + 0.055 * S], [2, L.cradleY], [3, L.headerY - 0.065 * S]]) {
      const collar = makeMesh(`post_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(sx * L.postX, cy, L.postZ);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`post_rivet_${tag}_${ci}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * L.postX, cy, L.postZ + sz * (L.postD * 0.5 + 0.014 * S));
        animGroup.add(riv);
      }
    }

    // Front & rear angled knee braces tying posts to sleds
    makeStrutBetween(
      `brace_front_${tag}`,
      [sx * L.postX, L.sledH + 0.02 * S, L.rackD * 0.34],
      [sx * L.postX, L.deckTopY + 0.34 * S, L.postZ + L.postD * 0.32],
      0.032 * S,
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `brace_rear_${tag}`,
      [sx * L.postX, L.sledH + 0.02 * S, -L.rackD * 0.36],
      [sx * L.postX, L.deckTopY + 0.38 * S, L.postZ - L.postD * 0.32],
      0.032 * S,
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  sledGeo.dispose(); sledCapGeo.dispose(); postGeo.dispose(); collarGeo.dispose();

  // Lower platform deck between sleds
  const deckW = L.rackW - L.sledW * 1.15;
  const deckD = L.rackD - 0.08 * S;
  const deckGeo = makeRoundedBox(deckW, L.deckH, deckD, 0.012 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('rack_base_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.sledH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Rear diagonal iron X-brace (offset in Z to avoid coplanar overlap)
  makeStrutBetween(
    'rear_xbrace_a',
    [-L.postX + 0.02 * S, L.deckTopY + 0.08 * S, L.postZ - L.postD * 0.5 - 0.012 * S],
    [L.postX - 0.02 * S, L.headerY - 0.10 * S, L.postZ - L.postD * 0.5 - 0.012 * S],
    0.018 * S,
    matIron,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_xbrace_b',
    [L.postX - 0.02 * S, L.deckTopY + 0.08 * S, L.postZ - L.postD * 0.5 - 0.032 * S],
    [-L.postX + 0.02 * S, L.headerY - 0.10 * S, L.postZ - L.postD * 0.5 - 0.032 * S],
    0.018 * S,
    matIron,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  const xBossGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.032 * S, 10));
  const xBoss = makeMesh('rear_xbrace_boss', xBossGeo, matBrass);
  xBoss.rotation.x = Math.PI * 0.5;
  xBoss.position.set(0, (L.deckTopY + L.headerY) * 0.5, L.postZ - L.postD * 0.5 - 0.024 * S);
  animGroup.add(xBoss);
  xBossGeo.dispose();

  // Top Header Beam & Heraldic Siege Crest
  const headerW = L.rackW + 0.14 * S;
  const headerH = 0.135 * S;
  const headerD = L.postD + 0.045 * S;
  const headerGeo = makeRoundedBox(headerW, headerH, headerD, 0.016 * S, 2, L.smooth);
  const headerMesh = markNamedPart(makeMesh('rack_top_header', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.headerY, L.postZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, headerH + 0.020 * S, headerD + 0.020 * S, 0.012 * S, 2, 2.9));
  for (const sx of [-1, 1]) {
    const hCap = makeMesh(`header_cap_${sx > 0 ? 'l' : 'r'}`, headerCapGeo, matIron);
    hCap.position.set(sx * (headerW * 0.5 - 0.024 * S), L.headerY, L.postZ);
    animGroup.add(hCap);
  }
  headerCapGeo.dispose();

  const crestPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0.11 * S],
    [0.14 * S, 0.11 * S],
    [0.12 * S, -0.05 * S],
    [0, -0.14 * S],
    [-0.12 * S, -0.05 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const crestPlaque = markNamedPart(makeMesh('rack_crest_plaque', crestPlaqueGeo, matIron));
  crestPlaque.position.set(0, L.headerY + 0.02 * S, L.postZ + headerD * 0.5 + 0.014 * S);
  animGroup.add(crestPlaque);
  crestPlaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    // Crossed siege spears emblem
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(56, h - 66);
    ctx2d.lineTo(w - 56, 48);
    ctx2d.moveTo(w - 56, h - 66);
    ctx2d.lineTo(56, 48);
    ctx2d.stroke();
    // Tower shield diamond
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.5 + 34, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.44 + 42);
    ctx2d.lineTo(w * 0.5 - 34, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SIEGE IV', w * 0.5, h - 28, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('rack_crest_emblem', crestPlaque, matCrestDecal, [0.19 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Mid Cradle Bar, Weapon Yokes & Lower Butt Trough
  const innerSpan = L.postX * 2 - L.postW;
  const cradleBarGeo = makeRoundedBox(innerSpan + 0.04 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, L.smooth);
  const cradleBar = markNamedPart(makeMesh('rack_cradle_bar', cradleBarGeo, matWoodDark));
  cradleBar.position.set(0, L.cradleY, L.postZ + 0.018 * S);
  animGroup.add(cradleBar);
  cradleBarGeo.dispose();

  const troughGeo = makeRecessedPanel(innerSpan - 0.04 * S, 0.068 * S, 0.125 * S, 0.022 * S, 0.044 * S, 0.008 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('weapon_butt_trough', troughGeo, matWoodDark));
  troughMesh.position.set(0, L.deckTopY + 0.034 * S, L.troughZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const slotCount = L.rackW >= 1.38 * S ? 4 : 3;
  const slotXs = [];
  for (let i = 0; i < slotCount; i++) {
    const u = slotCount === 1 ? 0 : (i / (slotCount - 1)) * 2 - 1;
    slotXs.push(u * (innerSpan * 0.38));
  }

  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, -0.022 * S],
    [-0.048 * S, 0.044 * S],
    [-0.026 * S, 0.044 * S],
    [-0.022 * S, 0.004 * S],
    [0.022 * S, 0.004 * S],
    [0.026 * S, 0.044 * S],
    [0.048 * S, 0.044 * S],
    [0.048 * S, -0.022 * S]
  ], 0.030 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }));

  for (const [si, sx] of slotXs.entries()) {
    const yoke = makeMesh(`weapon_yoke_${si + 1}`, yokeGeo, matIron);
    yoke.position.set(sx, L.cradleY, L.cradleZ);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  // 3. Hinged Front Weapon-Locking Bar (lever_pivot -> Z rotation lifts bar upward)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.postX, L.lockBarY, L.lockBarZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 72] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 1.18] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('lock_bar_hinge_base', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(-L.postX, L.lockBarY, L.lockBarZ - 0.032 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const barLen = L.postX * 2 + 0.05 * S;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.036 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const lockBarMesh = markNamedPart(makeMesh('weapon_lock_bar', barGeo, matIron));
  lockBarMesh.position.set(barLen * 0.5 - 0.015 * S, 0, 0);
  leverOffset.add(lockBarMesh);
  barGeo.dispose();

  const barHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.052 * S, 0.007 * S, 1, 2.6));
  const barHandle = makeMesh('lock_bar_handle', barHandleGeo, matBrass);
  barHandle.position.set(barLen - 0.06 * S, 0.028 * S, 0.022 * S);
  leverOffset.add(barHandle);
  barHandleGeo.dispose();

  // Left-post padlock catch & glowing rune lock gem
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.088 * S, 0.058 * S, 0.010 * S, 1, 2.8));
  const catchMesh = makeMesh('lock_bar_catch', catchGeo, matBrass);
  catchMesh.position.set(L.postX, L.lockBarY - 0.014 * S, L.lockBarZ - 0.020 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lockGem = markNamedPart(makeMesh('lock_rune_gem', lockGemGeo, matEmissive, false));
  lockGem.position.set(L.postX, L.lockBarY - 0.014 * S, L.lockBarZ + 0.016 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // 4. Lower Hinged Munitions Strongbox (lid_pivot -> opens cleanly in front of posts/weapons)
  const ammoBaseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.028 * S, L.boxH * 0.72, 0.009 * S, { upAxis: '+y' });
  const ammoBase = markNamedPart(makeMesh('munitions_box_base', ammoBaseGeo, matWoodDark));
  ammoBase.position.set(0, L.deckTopY + L.boxH * 0.5, L.boxZ);
  animGroup.add(ammoBase);
  ammoBaseGeo.dispose();

  const boxCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH + 0.008 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bc = makeMesh(`munitions_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boxCornerGeo, matIron);
      bc.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.deckTopY + L.boxH * 0.5, L.boxZ + sz * (L.boxD * 0.5 - 0.010 * S));
      animGroup.add(bc);
    }
  }
  boxCornerGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.boxHingeY, L.boxHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 1.01, L.lidH, L.boxD, L.boxD * 1.01, L.lidArchH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('munitions_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.010 * S, L.boxD + 0.014 * S, L.boxD + 0.016 * S, L.lidArchH + 0.009 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bi, bx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const band = makeMesh(`munitions_lid_band_${bi}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('munitions_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.012 * S, L.boxD + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Interior iron siege bombs & heavy steel bolts when loaded
  if (L.hasStandard) {
    const rBomb = 0.042 * S;
    const bombGeo = new THREE.SphereGeometry(rBomb, 10, 8);
    const fuseCollarGeo = new THREE.CylinderGeometry(0.014 * S, 0.018 * S, 0.022 * S, 8);
    const bombCols = L.boxW >= 0.52 * S ? [-0.14 * S, 0, 0.14 * S] : [-0.08 * S, 0.08 * S];
    for (const [bi, bx] of bombCols.entries()) {
      const bomb = makeMesh(`siege_bomb_${bi + 1}`, bombGeo, matIron);
      bomb.position.set(bx, L.deckTopY + L.boxH * 0.36 + rBomb, L.boxZ + 0.01 * S);
      animGroup.add(bomb);
      const collar = makeMesh(`siege_bomb_collar_${bi + 1}`, fuseCollarGeo, matBrass);
      collar.position.set(bx, L.deckTopY + L.boxH * 0.36 + rBomb * 2.02, L.boxZ + 0.01 * S);
      animGroup.add(collar);
    }
    bombGeo.dispose(); fuseCollarGeo.dispose();
  }

  // 5. Asymmetric Hero Accent: Right-Side Hanging Siege Lantern
  const lanternX = -L.postX - L.postW * 0.5 - 0.14 * S;
  const lanternArmY = L.headerY - 0.12 * S;
  const armCurve = makeTaperedTube([
    [-L.postX - L.postW * 0.35, lanternArmY, L.postZ],
    [-L.postX - L.postW * 0.5 - 0.06 * S, lanternArmY + 0.04 * S, L.postZ],
    [lanternX, lanternArmY + 0.01 * S, L.postZ],
    [lanternX, lanternArmY - 0.05 * S, L.postZ]
  ], 0.014 * S, 10, 8);
  const lanternArm = markNamedPart(makeMesh('lantern_bracket_arm', armCurve, matIron));
  animGroup.add(lanternArm);
  armCurve.dispose();

  makeStrutBetween(
    'lantern_bracket_brace',
    [-L.postX - L.postW * 0.35, lanternArmY - 0.14 * S, L.postZ],
    [-L.postX - L.postW * 0.5 - 0.08 * S, lanternArmY + 0.01 * S, L.postZ],
    0.011 * S,
    matIron,
    { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternTopY = lanternArmY - 0.055 * S;
  const lanternH = 0.21 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.055 * S], [0.022 * S, 0.045 * S], [0.078 * S, 0.008 * S], [0.072 * S, 0], [0, 0]
  ], 8);
  const lanternCap = makeMesh('siege_lantern_cap', lanternCapGeo, matIron);
  lanternCap.position.set(lanternX, lanternTopY - 0.048 * S, L.postZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0.026 * S], [0.068 * S, 0.022 * S], [0.052 * S, 0], [0, 0]
  ], 8);
  const lanternBase = makeMesh('siege_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternTopY - lanternH, L.postZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.054 * S, 0.046 * S, lanternH - 0.07 * S, 8);
  const lanternGlass = markNamedPart(makeMesh('siege_lantern_glass', lanternGlassGeo, matGlass, false));
  lanternGlass.position.set(lanternX, lanternTopY - lanternH * 0.54, L.postZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
  const lanternFlame = markNamedPart(makeMesh('siege_lantern_core', flameGeo, matEmissive, false));
  lanternFlame.scale.set(0.85, 1.45, 0.85);
  lanternFlame.position.set(lanternX, lanternTopY - lanternH * 0.55, L.postZ);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
    const rx = Math.cos(ang) * 0.058 * S;
    const rz = Math.sin(ang) * 0.058 * S;
    makeStrutBetween(
      `lantern_rib_${ci + 1}`,
      [lanternX + rx, lanternTopY - lanternH + 0.02 * S, L.postZ + rz],
      [lanternX + rx * 1.08, lanternTopY - 0.045 * S, L.postZ + rz * 1.08],
      0.007 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 6. Left-Side Asymmetric Accent: Siege Bolt Quiver (when full_siege)
  if (L.hasFull) {
    const quiverX = L.postX + L.postW * 0.5 + 0.072 * S;
    const quiverY = L.deckTopY + 0.34 * S;
    const quiverGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0.01 * S], [0.058 * S, 0.16 * S], [0.068 * S, 0.42 * S],
      [0.056 * S, 0.42 * S], [0.048 * S, 0.16 * S], [0, 0.03 * S]
    ], 12);
    const quiver = markNamedPart(makeMesh('side_bolt_quiver', quiverGeo, matLeather));
    quiver.position.set(quiverX, quiverY, L.postZ);
    quiver.rotation.z = -0.10;
    animGroup.add(quiver);
    quiverGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(0.064 * S, 0.010 * S, 6, 12);
    for (const [qi, qy] of [[1, 0.12 * S], [2, 0.35 * S]]) {
      const qb = makeMesh(`quiver_band_${qi}`, qBandGeo, matBrass);
      qb.rotation.x = Math.PI * 0.5;
      qb.position.set(quiverX + qy * 0.10, quiverY + qy, L.postZ);
      animGroup.add(qb);
    }
    qBandGeo.dispose();

    const boltShaftGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.24 * S, 6);
    const boltTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.013 * S, 0.045 * S, 4)));
    for (const [bi, bx, bz] of [[1, -0.018, 0.012], [2, 0.016, 0.014], [3, 0.0, -0.018]]) {
      const bs = makeMesh(`quiver_bolt_${bi}`, boltShaftGeo, matWood);
      bs.position.set(quiverX + 0.042 * S + bx * S, quiverY + 0.44 * S, L.postZ + bz * S);
      bs.rotation.z = -0.10;
      animGroup.add(bs);
      const bt = makeMesh(`quiver_bolt_tip_${bi}`, boltTipGeo, matSteel);
      bt.position.set(quiverX + 0.054 * S + bx * S, quiverY + 0.56 * S, L.postZ + bz * S);
      bt.rotation.z = -0.10;
      animGroup.add(bt);
    }
    boltShaftGeo.dispose(); boltTipGeo.dispose();
  }

  // 7. Siege Weapons Loaded in Rack Slots
  if (L.hasStandard) {
    const weaponBaseY = L.deckTopY + 0.025 * S;
    const leanRad = -0.055; // Slight lean back into the cradle yokes

    // Slot 1: Heavy Siege Halberd
    const halberdGrp = markNamedPart(makeGroup('siege_halberd_group'));
    halberdGrp.position.set(slotXs[0], weaponBaseY, L.troughZ);
    halberdGrp.rotation.x = leanRad;
    halberdGrp.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(halberdGrp);

    const halberdLen = 1.62 * S;
    const hShaftGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.02 * S], [0.018 * S, 0.14 * S], [0.019 * S, halberdLen], [0, halberdLen + 0.01 * S]
    ], 10);
    halberdGrp.add(makeMesh('halberd_shaft', hShaftGeo, matWood));
    hShaftGeo.dispose();

    const hWrapGeo = wrapRibbonOnSurface(0.019 * S, 0.42 * S, 0.72 * S, { turns: 6, width: 0.024 * S, thickness: 0.005 * S });
    halberdGrp.add(makeMesh('halberd_grip_wrap', hWrapGeo, matLeather));
    hWrapGeo.dispose();

    const hBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.015 * S, 0.18 * S],
      [0.145 * S, 0.22 * S],
      [0.165 * S, 0.08 * S],
      [0.135 * S, -0.09 * S],
      [0.015 * S, -0.04 * S],
      [-0.105 * S, 0.04 * S],
      [-0.085 * S, 0.11 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const hBlade = makeMesh('halberd_axe_head', hBladeGeo, matSteel);
    hBlade.position.set(0, halberdLen - 0.16 * S, 0);
    halberdGrp.add(hBlade);
    hBladeGeo.dispose();

    const hSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.26 * S, 4)));
    const hSpike = makeMesh('halberd_top_spike', hSpikeGeo, matSteel);
    hSpike.position.set(0, halberdLen + 0.12 * S, 0);
    halberdGrp.add(hSpike);
    hSpikeGeo.dispose();

    const hTasselGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0.01 * S], [0.020 * S, 0.09 * S], [0.024 * S, 0.11 * S], [0, 0.115 * S]
    ], 8);
    const hTassel = makeMesh('halberd_tassel', hTasselGeo, matCloth);
    hTassel.position.set(0, halberdLen - 0.28 * S, 0.024 * S);
    halberdGrp.add(hTassel);
    hTasselGeo.dispose();

    // Slot 2: Heavy Breaching Siege Maul
    const maulGrp = markNamedPart(makeGroup('siege_maul_group'));
    maulGrp.position.set(slotXs[1], weaponBaseY, L.troughZ);
    maulGrp.rotation.x = leanRad;
    maulGrp.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(maulGrp);

    const maulLen = 1.46 * S;
    const mShaftGeo = makeLatheProfile([
      [0, 0], [0.025 * S, 0.03 * S], [0.021 * S, 0.18 * S], [0.023 * S, maulLen], [0, maulLen + 0.01 * S]
    ], 10);
    maulGrp.add(makeMesh('maul_haft', mShaftGeo, matWoodDark));
    mShaftGeo.dispose();

    const mHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.13 * S, 0.018 * S, 2, 2.8));
    const mHead = makeMesh('maul_iron_head', mHeadGeo, matIron);
    mHead.position.set(0, maulLen - 0.04 * S, 0);
    maulGrp.add(mHead);
    mHeadGeo.dispose();

    const mBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.145 * S, 0.145 * S, 0.012 * S, 1, 2.8));
    const mBand = makeMesh('maul_head_collar', mBandGeo, matBrass);
    mBand.position.set(0, maulLen - 0.04 * S, 0);
    maulGrp.add(mBand);
    mBandGeo.dispose();

    const mFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.115 * S, 0.115 * S, 0.008 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      const mFace = makeMesh(`maul_strike_face_${sx > 0 ? 'l' : 'r'}`, mFaceGeo, matSteel);
      mFace.position.set(sx * 0.126 * S, maulLen - 0.04 * S, 0);
      maulGrp.add(mFace);
    }
    mFaceGeo.dispose();

    // Slot 3: Iron Siege Grappling Pike
    const grapGrp = markNamedPart(makeGroup('siege_grapnel_group'));
    grapGrp.position.set(slotXs[2], weaponBaseY, L.troughZ);
    grapGrp.rotation.x = leanRad;
    grapGrp.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(grapGrp);

    const grapLen = 1.54 * S;
    const gShaftGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0.02 * S], [0.018 * S, grapLen], [0, grapLen + 0.01 * S]
    ], 10);
    grapGrp.add(makeMesh('grapnel_pole', gShaftGeo, matWood));
    gShaftGeo.dispose();

    const gCollarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.032 * S, 0.026 * S, 0.11 * S, 8));
    const gCollar = makeMesh('grapnel_head_collar', gCollarGeo, matIron);
    gCollar.position.set(0, grapLen - 0.02 * S, 0);
    grapGrp.add(gCollar);
    gCollarGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.015 * S, 0.08 * S],
      [0.095 * S, 0.04 * S],
      [0.115 * S, -0.06 * S],
      [0.082 * S, -0.02 * S],
      [0.015 * S, 0.01 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    for (let pi = 0; pi < 3; pi++) {
      const prong = makeMesh(`grapnel_prong_${pi + 1}`, prongGeo, matSteel);
      prong.position.set(0, grapLen + 0.02 * S, 0);
      prong.rotation.y = (pi * Math.PI * 2) / 3;
      grapGrp.add(prong);
    }
    prongGeo.dispose();

    // Slot 4 (when full_siege & 4 slots): Heavy Siege Arbalest / Wall Crossbow
    if (L.hasFull && slotXs.length >= 4) {
      const xbowGrp = markNamedPart(makeGroup('siege_arbalest_group'));
      xbowGrp.position.set(slotXs[3], weaponBaseY + 0.08 * S, L.troughZ);
      xbowGrp.rotation.x = leanRad;
      animGroup.add(xbowGrp);

      const stockGeo = makeRoundedBox(0.054 * S, 1.12 * S, 0.068 * S, 0.012 * S, 2, 2.5);
      const stock = makeMesh('arbalest_stock', stockGeo, matWoodDark);
      stock.position.set(0, 0.56 * S, 0);
      xbowGrp.add(stock);
      stockGeo.dispose();

      const prodGeo = makeTaperedTube([
        [-0.24 * S, 0.92 * S, -0.04 * S],
        [-0.12 * S, 1.00 * S, 0.02 * S],
        [0, 1.03 * S, 0.04 * S],
        [0.12 * S, 1.00 * S, 0.02 * S],
        [0.24 * S, 0.92 * S, -0.04 * S]
      ], [0.012 * S, 0.022 * S, 0.026 * S, 0.022 * S, 0.012 * S], 14, 8, { profile: 'rect' });
      xbowGrp.add(makeMesh('arbalest_steel_prod', prodGeo, matSteel));
      prodGeo.dispose();

      const stirrupGeo = new THREE.TorusGeometry(0.052 * S, 0.009 * S, 6, 12);
      const stirrup = makeMesh('arbalest_stirrup', stirrupGeo, matIron);
      stirrup.position.set(0, 1.15 * S, 0);
      xbowGrp.add(stirrup);
      stirrupGeo.dispose();

      makeStrutBetween(
        'arbalest_bowstring',
        [-0.23 * S, 0.92 * S, -0.04 * S],
        [0.23 * S, 0.92 * S, -0.04 * S],
        0.0045 * S,
        matLeather,
        { embed: 0.008 * S, radialSeg: 6, parent: xbowGrp }
      );
    }
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  const socketXs = slotXs.length >= 3 ? [slotXs[0], slotXs[1], slotXs[2]] : [-0.28 * S, 0, 0.28 * S];
  addSocket('slot_1', animGroup, [socketXs[0], L.cradleY, L.cradleZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('slot_2', animGroup, [socketXs[1], L.cradleY, L.cradleZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'weapon_ranged', 'tool']
  });
  addSocket('slot_3', animGroup, [socketXs[2], L.cradleY, L.cradleZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'weapon_ranged', 'tool']
  });
  addSocket('interior_socket', animGroup, [0, L.deckTopY + L.boxH * 0.55, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'projectile']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_weapon_rack',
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