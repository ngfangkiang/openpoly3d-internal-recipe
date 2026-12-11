// Asset: arena_anvil_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Arena Anvil Forge — Gladiator blacksmithing station with hollow stone hearth,
// articulated bellows & pump lever, iron-banded stump, horned anvil, and quench trough.

export const meta = {
  id: 'arena_anvil_forge',
  name: 'Arena Anvil Forge',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['arena', 'anvil', 'forge', 'blacksmith', 'crafting', 'hearth', 'bellows', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Anvil working face for placing weapons, ingots, or smithing props',
    interior_socket: 'Glowing forge coal bed for heat VFX or crucible pickups',
    slot_1: 'Front stone ledge next to anvil for tools or small crafting items',
    vfx_exhaust: 'Chimney flue crown for smoke, sparks, or heat-haze VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_basalt',
      options: ['arena_basalt', 'dwarven_bronze', 'ember_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    forgeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.32,
      max: 1.88,
      step: 0.04
    },
    hasQuenchAndRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bellowsPump: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Arena Basalt Forge',
      values: { colorway: 'arena_basalt', accentColor: '', forgeWidth: 1.56, hasQuenchAndRack: true, bellowsPump: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: { colorway: 'arena_basalt', accentColor: '', forgeWidth: 1.32, hasQuenchAndRack: false, bellowsPump: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Foundry',
      values: { colorway: 'dwarven_bronze', accentColor: '', forgeWidth: 1.88, hasQuenchAndRack: true, bellowsPump: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Ember Night',
      values: { colorway: 'ember_obsidian', accentColor: '#FF6B1A', forgeWidth: 1.60, hasQuenchAndRack: true, bellowsPump: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bronze Duelist Hearth',
      values: { colorway: 'dwarven_bronze', accentColor: '#00E5FF', forgeWidth: 1.72, hasQuenchAndRack: false, bellowsPump: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'blacksmith_quench_barrel',
    'forged_gladiator_greatsword',
    'iron_ingot_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_basalt', 'dwarven_bronze', 'ember_obsidian'], 'arena_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const forgeWidth = clamp(options.forgeWidth, 1.32, 1.88, 1.56);
  const hasQuenchAndRack = options.hasQuenchAndRack !== undefined ? Boolean(options.hasQuenchAndRack) : true;
  const bellowsPump = clamp(options.bellowsPump, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, forgeWidth, hasQuenchAndRack, bellowsPump, nightMode, scale: scaleVal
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
    arena_basalt: {
      stone: '#6B727E', darkStone: '#464C56', wood: '#8B5A32', leather: '#5E3B24',
      iron: '#3A414A', steel: '#B4C0CC', brass: '#D4A24C', water: '#2A6D7E', ember: '#FF8424'
    },
    dwarven_bronze: {
      stone: '#7E766C', darkStone: '#534C45', wood: '#7A4B2A', leather: '#6C3D22',
      iron: '#48423E', steel: '#C2C8D0', brass: '#E2AC48', water: '#2F7D88', ember: '#FF9E2C'
    },
    ember_obsidian: {
      stone: '#484D59', darkStone: '#2D313A', wood: '#623D26', leather: '#4B2D1F',
      iron: '#2E343E', steel: '#9EAAB8', brass: '#C88D3B', water: '#1F5C6E', ember: '#FF5722'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_basalt;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthW = forgeWidth * S;
  const plinthD = 1.06 * S;
  const plinthLowerH = 0.08 * S;
  const plinthUpperH = 0.07 * S;
  const deckY = plinthLowerH + plinthUpperH;

  const hearthW = Math.min(0.76 * S, plinthW * 0.46);
  const hearthD = 0.68 * S;
  const hearthH = 0.64 * S;
  const hearthX = -plinthW * 0.5 + hearthW * 0.5 + 0.09 * S;
  const hearthZ = -0.10 * S;

  const hoodBaseY = deckY + hearthH + 0.44 * S;
  const hoodH = 0.44 * S;
  const chimneyH = 0.34 * S;

  const rStump = 0.22 * S;
  const stumpH = 0.48 * S;
  const anvilX = Math.max(hearthX + hearthW * 0.5 + rStump + 0.14 * S, plinthW * 0.24);
  const anvilZ = 0.06 * S;
  const anvilBaseY = deckY + stumpH - 0.015 * S;
  const anvilH = 0.30 * S;
  const anvilFaceY = anvilBaseY + anvilH;

  const rTrough = 0.17 * S;
  const troughW = 0.36 * S;
  const troughD = 0.28 * S;
  const troughH = 0.34 * S;
  const troughX = hearthX + 0.04 * S;
  const troughZ = hearthZ + hearthD * 0.5 + troughD * 0.5 + 0.04 * S;

  const bellowsHingeX = hearthX - hearthW * 0.5 - 0.04 * S;
  const bellowsHingeY = deckY + hearthH * 0.56;
  const bellowsHingeZ = hearthZ + 0.02 * S;
  const leverPivotX = hearthX - hearthW * 0.5 - 0.18 * S;
  const leverPivotY = deckY + hearthH * 0.86;
  const leverPivotZ = hearthZ + 0.02 * S;

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plinthW, plinthD, plinthLowerH, plinthUpperH, deckY,
    hearthW, hearthD, hearthH, hearthX, hearthZ,
    hoodBaseY, hoodH, chimneyH,
    rStump, stumpH, anvilX, anvilZ, anvilBaseY, anvilH, anvilFaceY,
    rTrough, troughW, troughD, troughH, troughX, troughZ,
    bellowsHingeX, bellowsHingeY, bellowsHingeZ,
    leverPivotX, leverPivotY, leverPivotZ,
    smoothVal, hasQuenchAndRack
  });

  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matDarkStone = makeMat('mat_forge_dark_stone', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'bark'
  });
  const matLeather = makeMat('mat_forge_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_forge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_forge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_forge_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.18
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_basalt;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_dark_stone) matByName.mat_forge_dark_stone.color.set(p.darkStone);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_steel) matByName.mat_forge_steel.color.set(p.steel);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_water) matByName.mat_forge_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.65);
    }
  });

  const plinthGroup = makeGroup('forge_plinth_group');
  animGroup.add(plinthGroup);

  const plinthLowerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.018 * S, 2, L.smoothVal, 0.98)
  );
  const plinthLower = markNamedPart(makeMesh('forge_plinth_lower', plinthLowerGeo, matDarkStone));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  plinthGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW - 0.06 * S, L.plinthUpperH, L.plinthD - 0.06 * S, 0.016 * S, 2, L.smoothVal, 0.98)
  );
  const plinthUpper = markNamedPart(makeMesh('forge_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, 0);
  plinthGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.085 * S, L.plinthLowerH + 0.024 * S, 0.085 * S, 0.012 * S, 1, 2.8)
  );
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      cb.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), L.plinthLowerH * 0.5 + 0.008 * S, sz * (L.plinthD * 0.5 - 0.032 * S));
      plinthGroup.add(cb);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.plinthLowerH + 0.018 * S, sz * (L.plinthD * 0.5 - 0.022 * S));
      plinthGroup.add(rv);
    }
  }
  cornerBracketGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_forge_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.56);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.lineTo(w * 0.34, h * 0.44);
    ctx2d.lineTo(w * 0.14, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA FORGE', w * 0.58, h * 0.52, w * 0.64);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.22 });

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const plaqueHost = markNamedPart(makeMesh('forge_front_plaque', plaqueHostGeo, matIron));
  plaqueHost.position.set(L.anvilX * 0.35, L.plinthLowerH + 0.006 * S, L.plinthD * 0.5 + 0.004 * S);
  plinthGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  mountSurfaceDecal('forge_crest_decal', plaqueHost, matCrestDecal, [0.33 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const hearthGroup = makeGroup('forge_hearth_group');
  animGroup.add(hearthGroup);

  const fireboxGeo = makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, 0.09 * S, L.hearthH * 0.42, 0.02 * S, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('forge_firebox_base', fireboxGeo, matStone));
  fireboxMesh.position.set(L.hearthX, L.deckY + L.hearthH * 0.5 - 0.01 * S, L.hearthZ);
  hearthGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const hearthTrimGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hearthW + 0.045 * S, 0.055 * S, L.hearthD + 0.045 * S, 0.012 * S, 2, 2.6)
  );
  const hearthTrim = markNamedPart(makeMesh('forge_hearth_rim', hearthTrimGeo, matIron));
  hearthTrim.position.set(L.hearthX, L.deckY + L.hearthH - 0.025 * S, L.hearthZ);
  hearthGroup.add(hearthTrim);
  hearthTrimGeo.dispose();

  const draftPanelGeo = makeRecessedPanel(L.hearthW * 0.48, L.hearthH * 0.36, 0.055 * S, 0.032 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
  const draftPanel = markNamedPart(makeMesh('forge_draft_bay', draftPanelGeo, matDarkStone));
  draftPanel.position.set(L.hearthX, L.deckY + L.hearthH * 0.34, L.hearthZ + L.hearthD * 0.5 + 0.012 * S);
  hearthGroup.add(draftPanel);
  draftPanelGeo.dispose();

  for (const [gi, gxFrac] of [-0.14, 0, 0.14].entries()) {
    const barX = L.hearthX + L.hearthW * gxFrac;
    const barZ = L.hearthZ + L.hearthD * 0.5 + 0.026 * S;
    makeStrutBetween(
      `forge_draft_bar_${gi + 1}`,
      [barX, L.deckY + L.hearthH * 0.19, barZ],
      [barX, L.deckY + L.hearthH * 0.49, barZ],
      0.010 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: hearthGroup }
    );
  }

  const rearButtressGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.14 * S, L.hearthH * 0.86, 0.12 * S, 0.014 * S, 2, 2.4, 0.82)
  );
  for (const [bi, bxOff] of [-L.hearthW * 0.28, L.hearthW * 0.28].entries()) {
    const buttress = makeMesh(`forge_rear_buttress_${bi + 1}`, rearButtressGeo, matDarkStone);
    buttress.position.set(L.hearthX + bxOff, L.deckY + L.hearthH * 0.42, L.hearthZ - L.hearthD * 0.5 - 0.03 * S);
    hearthGroup.add(buttress);
  }
  rearButtressGeo.dispose();

  const coalMoundGeo = makeSmoothBlob(L.hearthW * 0.30, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.12, freq: 3.4,
    scaleX: 1.05, scaleY: 0.48, scaleZ: 0.92, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('forge_coal_bed', coalMoundGeo, matDarkStone));
  coalMound.position.set(L.hearthX, L.deckY + L.hearthH * 0.72, L.hearthZ);
  hearthGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.048 * S, 0)));
  const emberCoords = [
    [-0.10, 0.04, 0.05], [0.09, 0.05, -0.04], [0.0, 0.07, 0.01],
    [-0.04, 0.03, -0.09], [0.07, 0.03, 0.09], [-0.12, 0.02, -0.04]
  ];
  for (const [ei, [ex, ey, ez]] of emberCoords.entries()) {
    const em = makeMesh(`forge_ember_${ei + 1}`, emberChunkGeo, matEmber, false);
    em.position.set(L.hearthX + ex * S, L.deckY + L.hearthH * 0.82 + ey * S, L.hearthZ + ez * S);
    em.rotation.set(rand() * 2.2, rand() * 2.2, rand() * 2.2);
    em.scale.set(1.0 + rand() * 0.35, 0.65 + rand() * 0.3, 1.0 + rand() * 0.35);
    hearthGroup.add(em);
  }
  emberChunkGeo.dispose();

  const backWallGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hearthW * 0.92, L.hoodBaseY - (L.deckY + L.hearthH) + 0.06 * S, 0.11 * S, 0.016 * S, 2, 2.5)
  );
  const backWall = markNamedPart(makeMesh('forge_hearth_backwall', backWallGeo, matStone));
  backWall.position.set(
    L.hearthX,
    L.deckY + L.hearthH + (L.hoodBaseY - (L.deckY + L.hearthH)) * 0.5,
    L.hearthZ - L.hearthD * 0.5 + 0.055 * S
  );
  hearthGroup.add(backWall);
  backWallGeo.dispose();

  const postCorners = [
    [-L.hearthW * 0.42, L.hearthD * 0.40],
    [L.hearthW * 0.42, L.hearthD * 0.40],
    [-L.hearthW * 0.42, -L.hearthD * 0.40],
    [L.hearthW * 0.42, -L.hearthD * 0.40]
  ];
  for (const [pi, [pxOff, pzOff]] of postCorners.entries()) {
    makeStrutBetween(
      `forge_hood_post_${pi + 1}`,
      [L.hearthX + pxOff, L.deckY + L.hearthH - 0.02 * S, L.hearthZ + pzOff],
      [L.hearthX + pxOff * 0.94, L.hoodBaseY + 0.03 * S, L.hearthZ + pzOff * 0.94],
      0.026 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: hearthGroup }
    );
  }

  const hoodCanopyGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hearthW * 1.04, L.hoodH, L.hearthD * 1.02, 0.024 * S, 2, 2.5, 0.48)
  );
  const hoodCanopy = markNamedPart(makeMesh('forge_chimney_hood', hoodCanopyGeo, matIron));
  hoodCanopy.position.set(L.hearthX, L.hoodBaseY + L.hoodH * 0.5, L.hearthZ);
  hearthGroup.add(hoodCanopy);
  hoodCanopyGeo.dispose();

  const hoodTrimBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hearthW * 1.07, 0.044 * S, L.hearthD * 1.05, 0.010 * S, 1, 2.8)
  );
  const hoodTrimBand = makeMesh('forge_hood_skirt_trim', hoodTrimBandGeo, matBrass);
  hoodTrimBand.position.set(L.hearthX, L.hoodBaseY + 0.022 * S, L.hearthZ);
  hearthGroup.add(hoodTrimBand);
  hoodTrimBandGeo.dispose();

  const chimneyFlueGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hearthW * 0.46, L.chimneyH, L.hearthD * 0.44, 0.018 * S, 2, 2.5, 0.88)
  );
  const chimneyFlue = markNamedPart(makeMesh('forge_chimney_flue', chimneyFlueGeo, matDarkStone));
  chimneyFlue.position.set(L.hearthX, L.hoodBaseY + L.hoodH + L.chimneyH * 0.5 - 0.03 * S, L.hearthZ);
  hearthGroup.add(chimneyFlue);
  chimneyFlueGeo.dispose();

  const chimneyCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hearthW * 0.56, 0.048 * S, L.hearthD * 0.54, 0.012 * S, 2, 2.6, 0.86)
  );
  const chimneyCap = markNamedPart(makeMesh('forge_chimney_cap', chimneyCapGeo, matIron));
  chimneyCap.position.set(L.hearthX, L.hoodBaseY + L.hoodH + L.chimneyH - 0.02 * S, L.hearthZ);
  hearthGroup.add(chimneyCap);
  chimneyCapGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.05 * S], [0.022 * S, 0.14 * S], [0, 0.14 * S]
  ], lodSeg(12, 8));
  const nozzle = markNamedPart(makeMesh('forge_tuyere_nozzle', nozzleGeo, matBrass));
  nozzle.rotation.z = -Math.PI * 0.5;
  nozzle.position.set(L.bellowsHingeX - 0.06 * S, L.bellowsHingeY, L.bellowsHingeZ);
  hearthGroup.add(nozzle);
  nozzleGeo.dispose();

  const bellowsBoardPts = [
    [0, -0.05 * S], [0.06 * S, -0.05 * S], [0.16 * S, -0.11 * S],
    [0.24 * S, -0.08 * S], [0.24 * S, 0.08 * S], [0.16 * S, 0.11 * S],
    [0.06 * S, 0.05 * S], [0, 0.05 * S]
  ];
  const bellowsLowerGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(bellowsBoardPts, 0.024 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.01 * S, bevelSegments: 1 })
  );
  const bellowsLower = markNamedPart(makeMesh('bellows_lower_board', bellowsLowerGeo, matWood));
  bellowsLower.rotation.y = Math.PI;
  bellowsLower.position.set(L.bellowsHingeX, L.bellowsHingeY - 0.045 * S, L.bellowsHingeZ);
  hearthGroup.add(bellowsLower);

  makeStrutBetween(
    'bellows_support_leg',
    [L.bellowsHingeX - 0.14 * S, L.deckY, L.bellowsHingeZ],
    [L.bellowsHingeX - 0.14 * S, L.bellowsHingeY - 0.04 * S, L.bellowsHingeZ],
    0.022 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: hearthGroup }
  );

  const pleatGeo = makeRoundedBox(0.16 * S, 0.078 * S, 0.15 * S, 0.018 * S, 2, 2.2, 0.85);
  const bellowsPleat = markNamedPart(makeMesh('bellows_leather_pleat', pleatGeo, matLeather));
  bellowsPleat.position.set(L.bellowsHingeX - 0.13 * S, L.bellowsHingeY + 0.002 * S, L.bellowsHingeZ);
  hearthGroup.add(bellowsPleat);
  pleatGeo.dispose();

  const bellowsPivot = markNamedPart(mountPivotAtLocal('bellows_pivot', hearthGroup, [L.bellowsHingeX, L.bellowsHingeY + 0.028 * S, L.bellowsHingeZ], {
    role: 'bellows_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 6] },
    defaultOpenRatio: bellowsPump
  }));
  const bellowsOffset = makeOffsetGroup(bellowsPivot, 'bellows_paddle_offset', {
    rot: [0, 0, -0.06 - bellowsPump * 0.34]
  });
  const bellowsUpper = markNamedPart(makeMesh('bellows_upper_board', bellowsLowerGeo, matWood));
  bellowsUpper.rotation.y = Math.PI;
  bellowsUpper.position.set(0, 0.012 * S, 0);
  bellowsOffset.add(bellowsUpper);
  bellowsLowerGeo.dispose();

  const leverFulcrumPost = makeStrutBetween(
    'lever_fulcrum_post',
    [L.leverPivotX + 0.06 * S, L.deckY + L.hearthH * 0.52, L.leverPivotZ],
    [L.leverPivotX, L.leverPivotY, L.leverPivotZ],
    0.018 * S,
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: hearthGroup }
  );
  void leverFulcrumPost;

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', hearthGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    defaultOpenRatio: bellowsPump
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', {
    rot: [0, 0, (0.5 - bellowsPump) * 0.56]
  });
  makeStrutBetween(
    'bellows_lever_arm',
    [-0.14 * S, 0, 0],
    [0.20 * S, 0.08 * S, 0],
    [0.016 * S, 0.013 * S],
    matIron,
    { embed: 0.008 * S, radialSeg: 8, parent: leverOffset }
  );
  const leverGripGeo = makeLatheProfile([
    [0, -0.07 * S], [0.020 * S, -0.065 * S], [0.025 * S, 0], [0.020 * S, 0.065 * S], [0, 0.07 * S]
  ], lodSeg(10, 8));
  const leverGrip = markNamedPart(makeMesh('bellows_lever_grip', leverGripGeo, matBrass));
  leverGrip.rotation.z = Math.PI * 0.42;
  leverGrip.position.set(0.22 * S, 0.09 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  makeStrutBetween(
    'bellows_pull_rod',
    [-0.12 * S, -0.01 * S, 0],
    [-0.08 * S, -0.15 * S, 0],
    0.009 * S,
    matBrass,
    { embed: 0.01 * S, radialSeg: 6, parent: leverOffset }
  );

  const anvilGroup = makeGroup('anvil_station_group');
  animGroup.add(anvilGroup);

  const stumpGeo = makeLatheProfile([
    [0, 0], [L.rStump * 1.14, 0], [L.rStump * 1.06, L.stumpH * 0.14],
    [L.rStump * 0.98, L.stumpH * 0.52], [L.rStump * 1.02, L.stumpH * 0.94],
    [L.rStump * 0.96, L.stumpH], [0, L.stumpH]
  ], lodSeg(16, 10));
  const stumpMesh = markNamedPart(makeMesh('anvil_oak_stump', stumpGeo, matWood));
  stumpMesh.position.set(L.anvilX, L.deckY - 0.01 * S, L.anvilZ);
  anvilGroup.add(stumpMesh);
  stumpGeo.dispose();

  const stumpHoopGeo = new THREE.TorusGeometry(L.rStump * 1.01, 0.014 * S, 8, lodSeg(20, 12));
  for (const [hi, hyFrac] of [0.24, 0.78].entries()) {
    const hoop = makeMesh(`stump_iron_hoop_${hi + 1}`, stumpHoopGeo, matIron);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(L.anvilX, L.deckY + L.stumpH * hyFrac, L.anvilZ);
    anvilGroup.add(hoop);
  }
  stumpHoopGeo.dispose();

  const anvilFootGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.32 * S, 0.068 * S, 0.22 * S, 0.012 * S, 2, 2.5, 0.86)
  );
  const anvilFoot = markNamedPart(makeMesh('anvil_iron_foot', anvilFootGeo, matIron));
  anvilFoot.position.set(L.anvilX, L.anvilBaseY + 0.034 * S, L.anvilZ);
  anvilGroup.add(anvilFoot);
  anvilFootGeo.dispose();

  const anvilWaistPts = [
    [-0.13 * S, 0], [0.13 * S, 0], [0.088 * S, 0.085 * S],
    [0.145 * S, 0.165 * S], [-0.145 * S, 0.165 * S], [-0.088 * S, 0.085 * S]
  ];
  const anvilWaistGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(anvilWaistPts, 0.155 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 })
  );
  const anvilWaist = markNamedPart(makeMesh('anvil_waisted_body', anvilWaistGeo, matIron));
  anvilWaist.position.set(L.anvilX, L.anvilBaseY + 0.056 * S, L.anvilZ);
  anvilGroup.add(anvilWaist);
  anvilWaistGeo.dispose();

  const anvilTopGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.42 * S, 0.092 * S, 0.195 * S, 0.014 * S, 2, 2.6, 1.02)
  );
  const anvilTop = markNamedPart(makeMesh('anvil_working_face', anvilTopGeo, matSteel));
  anvilTop.position.set(L.anvilX - 0.02 * S, L.anvilFaceY - 0.046 * S, L.anvilZ);
  anvilGroup.add(anvilTop);
  anvilTopGeo.dispose();

  const anvilHornGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.056 * S, 0.06 * S], [0.032 * S, 0.15 * S],
    [0.010 * S, 0.22 * S], [0, 0.23 * S]
  ], lodSeg(14, 10));
  const anvilHorn = markNamedPart(makeMesh('anvil_bick_horn', anvilHornGeo, matSteel));
  anvilHorn.rotation.z = -Math.PI * 0.5;
  anvilHorn.position.set(L.anvilX + 0.16 * S, L.anvilFaceY - 0.048 * S, L.anvilZ);
  anvilGroup.add(anvilHorn);
  anvilHornGeo.dispose();

  const anvilHeelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11 * S, 0.064 * S, 0.145 * S, 0.010 * S, 1, 2.6, 0.90)
  );
  const anvilHeel = markNamedPart(makeMesh('anvil_rear_heel', anvilHeelGeo, matIron));
  anvilHeel.position.set(L.anvilX - 0.24 * S, L.anvilFaceY - 0.042 * S, L.anvilZ);
  anvilGroup.add(anvilHeel);
  anvilHeelGeo.dispose();

  const stapleGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12, Math.PI);
  for (const [si, szSign] of [-1, 1].entries()) {
    const staple = makeMesh(`anvil_tie_staple_${si + 1}`, stapleGeo, matBrass);
    staple.position.set(L.anvilX, L.anvilBaseY + 0.016 * S, L.anvilZ + szSign * 0.115 * S);
    anvilGroup.add(staple);
  }
  stapleGeo.dispose();

  if (L.hasQuenchAndRack) {
    const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.042 * S, L.troughH * 0.56, 0.014 * S, { upAxis: '+y' });
    const troughMesh = markNamedPart(makeMesh('forge_quench_trough', troughGeo, matWood));
    troughMesh.position.set(L.troughX, L.deckY + L.troughH * 0.5 - 0.01 * S, L.troughZ);
    animGroup.add(troughMesh);
    troughGeo.dispose();

    const waterGeo = makeRoundedBox(L.troughW - 0.088 * S, 0.036 * S, L.troughD - 0.088 * S, 0.006 * S, 1, 2.4);
    const waterMesh = markNamedPart(makeMesh('quench_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(L.troughX, L.deckY + L.troughH * 0.72, L.troughZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const troughBandGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.troughW + 0.018 * S, 0.028 * S, L.troughD + 0.018 * S, 0.008 * S, 1, 2.8)
    );
    for (const [bi, byFrac] of [0.25, 0.78].entries()) {
      const tb = makeMesh(`quench_iron_band_${bi + 1}`, troughBandGeo, matIron);
      tb.position.set(L.troughX, L.deckY + L.troughH * byFrac, L.troughZ);
      animGroup.add(tb);
    }
    troughBandGeo.dispose();

    const hotIngotGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.18 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.4, 0.85)
    );
    const hotIngot = markNamedPart(makeMesh('anvil_heated_ingot', hotIngotGeo, matEmber, false));
    hotIngot.position.set(L.anvilX - 0.03 * S, L.anvilFaceY + 0.010 * S, L.anvilZ + 0.01 * S);
    hotIngot.rotation.y = 0.22;
    anvilGroup.add(hotIngot);
    hotIngotGeo.dispose();

    const hammerGroup = makeGroup('smith_hammer_prop');
    hammerGroup.position.set(L.anvilX + 0.08 * S, L.anvilFaceY + 0.026 * S, L.anvilZ - 0.04 * S);
    hammerGroup.rotation.set(0, -0.55, 0.06);
    anvilGroup.add(hammerGroup);

    makeStrutBetween(
      'smith_hammer_handle',
      [-0.14 * S, 0, 0],
      [0.08 * S, 0, 0],
      [0.013 * S, 0.015 * S],
      matWood,
      { embed: 0.008 * S, radialSeg: 8, parent: hammerGroup }
    );
    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.11 * S, 0.009 * S, 1, 2.8));
    const hammerHead = markNamedPart(makeMesh('smith_hammer_head', hammerHeadGeo, matSteel));
    hammerHead.position.set(0.075 * S, 0, 0);
    hammerGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    const rackX = L.anvilX + 0.24 * S;
    const rackZ = L.anvilZ - 0.34 * S;
    makeStrutBetween(
      'tool_rack_post_l',
      [rackX - 0.14 * S, L.deckY, rackZ],
      [rackX - 0.14 * S, L.deckY + 0.52 * S, rackZ],
      0.018 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: anvilGroup }
    );
    makeStrutBetween(
      'tool_rack_post_r',
      [rackX + 0.14 * S, L.deckY, rackZ],
      [rackX + 0.14 * S, L.deckY + 0.52 * S, rackZ],
      0.018 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: anvilGroup }
    );
    makeStrutBetween(
      'tool_rack_crossbar',
      [rackX - 0.16 * S, L.deckY + 0.48 * S, rackZ],
      [rackX + 0.16 * S, L.deckY + 0.48 * S, rackZ],
      0.016 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: anvilGroup }
    );
    for (const [ti, txOff] of [-0.05 * S, 0.05 * S].entries()) {
      makeStrutBetween(
        `forged_tongs_${ti + 1}`,
        [rackX + txOff, L.deckY + 0.48 * S, rackZ + 0.02 * S],
        [rackX + txOff + 0.02 * S, L.deckY + 0.12 * S, rackZ + 0.03 * S],
        0.010 * S,
        matSteel,
        { embed: 0.008 * S, radialSeg: 6, parent: anvilGroup }
      );
    }
  }
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [L.anvilX - 0.02 * S, L.anvilFaceY, L.anvilZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.hearthX, L.deckY + L.hearthH * 0.88, L.hearthZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.anvilX, L.deckY, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('vfx_exhaust', animGroup, [L.hearthX, L.hoodBaseY + L.hoodH + L.chimneyH, L.hearthZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthGroup, { name: 'col_forge_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(hearthGroup, { name: 'col_forge_hearth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(anvilGroup, { name: 'col_anvil_station', type: 'box', parentNode: animGroup, layer: 'prop' });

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