// Asset: dwarven_crate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dwarven_crate',
  name: 'Dwarven Forge Crate',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'dwarf', 'dwarven', 'crate', 'forge', 'container', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow dwarven crate cavity for ingots, tools, or glowing relic pickups',
    top_stack: 'Top center of closed lid for stacking lanterns, mugs, or smaller supply crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironhold_bronze',
      options: ['ironhold_bronze', 'mithril_slate', 'magma_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasIngotCargo: {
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
      label: 'Ironhold Bronze Crate',
      values: { colorway: 'ironhold_bronze', accentColor: '', crateWidth: 0.96, hasIngotCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Mithril Box',
      values: { colorway: 'mithril_slate', accentColor: '', crateWidth: 0.76, hasIngotCargo: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Magma Supply Crate',
      values: { colorway: 'magma_forge', accentColor: '', crateWidth: 1.24, hasIngotCargo: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runeforged Night Vault',
      values: { colorway: 'magma_forge', accentColor: '#FF9E2C', crateWidth: 1.0, hasIngotCargo: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Mithril Coffer',
      values: { colorway: 'mithril_slate', accentColor: '#00E5FF', crateWidth: 1.12, hasIngotCargo: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dwarven_anvil_station',
    'dwarven_ore_barrel',
    'dwarven_rune_lantern',
    'dwarven_forge_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironhold_bronze', 'mithril_slate', 'magma_forge'], 'ironhold_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.96);
  const hasIngotCargo = options.hasIngotCargo !== undefined ? Boolean(options.hasIngotCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasIngotCargo, openAmount, nightMode, scale: scaleVal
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
    ironhold_bronze: {
      wood: '#7C5131',
      stone: '#5B626E',
      iron: '#363D47',
      bronze: '#D49E48',
      ingot: '#F0BC42',
      cloth: '#6E2B32',
      rune: '#FF9E2C'
    },
    mithril_slate: {
      wood: '#544B46',
      stone: '#667180',
      iron: '#2F3845',
      bronze: '#B8C6D6',
      ingot: '#DCE8F5',
      cloth: '#294866',
      rune: '#00E5FF'
    },
    magma_forge: {
      wood: '#4B3227',
      stone: '#48444A',
      iron: '#2A2B30',
      bronze: '#C97E3A',
      ingot: '#F2A93B',
      cloth: '#5E2424',
      rune: '#FF5E2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironhold_bronze;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.46 * S;
  const baseD = 0.62 * S;
  const footH = 0.056 * S;
  const wallThick = 0.058 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const linerH = 0.022 * S;
  const lidH = 0.105 * S;
  const lidArchH = 0.048 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHandle = 0.054 * S;
  const rHingePin = 0.016 * S;
  const rMedallion = 0.092 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    linerH, lidH, lidArchH, lidHingeY, lidHingeZ,
    rRivet, rHandle, rHingePin, rMedallion, hasIngotCargo
  });

  const matWood = makeMat('mat_dwarven_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_dwarven_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_dwarven_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_dwarven_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIngot = makeMat('mat_dwarven_ingot', 'metal_hardware', {
    color: pal.ingot,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_dwarven_liner', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_dwarven_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironhold_bronze;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_dwarven_wood) matByName.mat_dwarven_wood.color.set(p.wood);
    if (matByName.mat_dwarven_stone) matByName.mat_dwarven_stone.color.set(p.stone);
    if (matByName.mat_dwarven_iron) matByName.mat_dwarven_iron.color.set(p.iron);
    if (matByName.mat_dwarven_bronze) matByName.mat_dwarven_bronze.color.set(p.bronze);
    if (matByName.mat_dwarven_ingot) matByName.mat_dwarven_ingot.color.set(p.ingot);
    if (matByName.mat_dwarven_liner) matByName.mat_dwarven_liner.color.set(p.cloth);
    if (matByName.mat_dwarven_rune) {
      matByName.mat_dwarven_rune.color.set(gHex);
      setDayEmissive(matByName.mat_dwarven_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_dwarven_rune, gHex, 1.45);
    }
  });

  // Heavy dwarven stone/iron skid runners
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.014 * S, L.baseD + 0.036 * S, 0.014 * S, 2, 2.4));
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, L.footH * 0.62, 0.088 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.baseW * 0.5 - 0.105 * S);
    const skid = markNamedPart(makeMesh(`crate_skid_${tag}`, skidGeo, matStone));
    skid.position.set(skidX, (L.footH + 0.014 * S) * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`crate_skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(skidX, L.footH * 0.34, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(cap);
    }
  }
  skidGeo.dispose();
  skidCapGeo.dispose();

  // Hollow main crate body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior velvet/felt liner
  const linerGeo = makeRoundedBox(L.baseW - L.wallThick * 2.08, L.linerH, L.baseD - L.wallThick * 2.08, 0.006 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('crate_interior_liner', linerGeo, matCloth));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Horizontal upper & lower iron rim bands (inset cleanly between corner guards)
  const bandW = L.baseW - 0.11 * S;
  const bandD = L.baseD - 0.11 * S;
  const frontBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, bandD, 0.006 * S, 1, 2.6));
  const bandYs = [L.footH + 0.056 * S, L.footH + L.baseH - 0.044 * S];

  for (const [bi, by] of bandYs.entries()) {
    for (const sz of [-1, 1]) {
      const fb = makeMesh(`crate_band_fb_${bi}_${sz > 0 ? 'f' : 'b'}`, frontBandGeo, matIron);
      fb.position.set(0, by, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(fb);
    }
    for (const sx of [-1, 1]) {
      const sb = makeMesh(`crate_band_side_${bi}_${sx > 0 ? 'l' : 'r'}`, sideBandGeo, matIron);
      sb.position.set(sx * (L.baseW * 0.5 + 0.006 * S), by, 0);
      animGroup.add(sb);
    }
  }
  frontBandGeo.dispose();
  sideBandGeo.dispose();

  // Chunky dwarven corner armor columns & stepped bronze brackets + 1.5x rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.baseH + 0.016 * S, 0.072 * S, 0.014 * S, 2, 2.5));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.064 * S, 0.086 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - 0.018 * S);
      const cz = sz * (L.baseD * 0.5 - 0.018 * S);

      const post = makeMesh(`crate_corner_post_${cTag}`, cornerPostGeo, matIron);
      post.position.set(cx, L.footH + L.baseH * 0.5, cz);
      animGroup.add(post);

      for (const [ci, cy] of [L.footH + 0.048 * S, L.footH + L.baseH - 0.044 * S].entries()) {
        const cap = makeMesh(`crate_corner_cap_${cTag}_${ci}`, cornerCapGeo, matBronze);
        cap.position.set(cx, cy, cz);
        animGroup.add(cap);

        const rivFB = makeMesh(`crate_rivet_fb_${cTag}_${ci}`, rivetGeo, matBronze);
        rivFB.position.set(cx, cy, sz * (L.baseD * 0.5 + 0.024 * S));
        animGroup.add(rivFB);

        const rivSide = makeMesh(`crate_rivet_side_${cTag}_${ci}`, rivetGeo, matBronze);
        rivSide.position.set(sx * (L.baseW * 0.5 + 0.024 * S), cy, cz);
        animGroup.add(rivSide);
      }
    }
  }
  cornerPostGeo.dispose();
  cornerCapGeo.dispose();

  // Heavy forged side carry handles with mounting plates and twin lugs
  const handlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082 * S, 0.048 * S], [0.082 * S, 0.048 * S], [0.098 * S, 0], [0.082 * S, -0.048 * S], [-0.082 * S, -0.048 * S], [-0.098 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const handleLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.013 * S, 8, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`crate_handle_plate_${tag}`, handlePlateGeo, matBronze));
    plate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(plate);

    const lug = makeMesh(`crate_handle_lug_${tag}`, handleLugGeo, matIron);
    lug.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`crate_handle_ring_${tag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (L.baseW * 0.5 + 0.030 * S), L.footH + L.baseH * 0.45, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleLugGeo.dispose();
  handleRingGeo.dispose();

  // Rear forged strap hinges + horizontal hinge barrels (back-3/4 craftsmanship)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.17 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.082 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const strap = makeMesh(`crate_rear_hinge_strap_${hi + 1}`, rearStrapGeo, matBronze);
    strap.position.set(hx, L.lidHingeY - 0.095 * S, -L.baseD * 0.5 - 0.009 * S);
    animGroup.add(strap);

    const pin = makeMesh(`crate_rear_hinge_pin_${hi + 1}`, hingePinGeo, matIron);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);
  }
  rearStrapGeo.dispose();
  hingePinGeo.dispose();

  // Iconic angular Dwarven front lock escutcheon + glowing faceted rune crystal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.088 * S, 0.064 * S],
      [0.088 * S, 0.064 * S],
      [0.098 * S, -0.008 * S],
      [0.064 * S, -0.076 * S],
      [0, -0.106 * S],
      [-0.064 * S, -0.076 * S],
      [-0.098 * S, -0.008 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matBronze));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.042 * S], [0.036 * S, 0], [0, -0.042 * S], [-0.036 * S, 0]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lockBezel = makeMesh('crate_lock_bezel', lockBezelGeo, matIron);
  lockBezel.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockRune = markNamedPart(makeMesh('crate_lock_rune', lockRuneGeo, matRune, false));
  lockRune.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.032 * S);
  lockRune.scale.set(0.85, 1.15, 0.72);
  animGroup.add(lockRune);
  lockRuneGeo.dispose();

  // Front Dwarven Guild Stencil Decal (512x256, maxWidth enforced)
  const matFrontDecal = makeCanvasDecal('mat_dwarven_guild_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D49E48';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = '#9C7032';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    // Geometric dwarven chevron + anvil emblem
    ctx2d.fillStyle = '#E6B450';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 58, 66);
    ctx2d.lineTo(w * 0.5 + 58, 66);
    ctx2d.lineTo(w * 0.5 + 34, 96);
    ctx2d.lineTo(w * 0.5 + 48, 128);
    ctx2d.lineTo(w * 0.5 - 48, 128);
    ctx2d.lineTo(w * 0.5 - 34, 96);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF0CC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONHOLD · IV', w * 0.5, 182, w - 120);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('crate_front_crest', baseMesh, matFrontDecal, [0.28 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior stacked Dwarven ingots & forge crystal shard (toggleable via hasIngotCargo)
  if (L.hasIngotCargo) {
    const ingotLen = Math.min(0.22 * S, (L.baseD - L.wallThick * 2.5) * 0.48);
    const ingotW = 0.095 * S;
    const ingotH = 0.052 * S;
    const ingotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-ingotW * 0.5, -ingotH * 0.5],
        [ingotW * 0.5, -ingotH * 0.5],
        [ingotW * 0.36, ingotH * 0.5],
        [-ingotW * 0.36, ingotH * 0.5]
      ],
      ingotLen, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));

    const stackFloorY = L.cavityFloorY + L.linerH;
    const row1Y = stackFloorY + ingotH * 0.5;
    const row2Y = stackFloorY + ingotH * 1.5;
    const colGap = ingotW + 0.014 * S;

    for (const [idx, ix] of [-colGap, 0, colGap].entries()) {
      const bar = makeMesh(`crate_ingot_bot_${idx + 1}`, ingotGeo, matIngot);
      bar.position.set(ix - 0.04 * S, row1Y, 0.02 * S);
      bar.rotation.y = (idx - 1) * 0.04;
      animGroup.add(bar);
    }
    for (const [idx, ix] of [-colGap * 0.5, colGap * 0.5].entries()) {
      const barTop = markNamedPart(makeMesh(`crate_ingot_top_${idx + 1}`, ingotGeo, matIngot));
      barTop.position.set(ix - 0.04 * S, row2Y, 0.015 * S);
      barTop.rotation.y = (idx === 0 ? 0.05 : -0.06);
      animGroup.add(barTop);
    }
    ingotGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const crystal = markNamedPart(makeMesh('crate_cargo_crystal', crystalGeo, matRune, false));
    crystal.scale.set(0.75, 1.35, 0.75);
    crystal.position.set(L.baseW * 0.24, stackFloorY + 0.068 * S, -0.04 * S);
    crystal.rotation.set(0.18, 0.55, -0.22);
    animGroup.add(crystal);
    crystalGeo.dispose();
  }

  // Zeroed Rest Pose Lid Hinge Pivot & Preview Open Offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow chamfered dwarven lid shell
  const lidGeo = makeVaultedChestBox(
    L.baseW * 1.02, L.baseW * 0.88, L.lidH,
    L.baseD * 1.02, L.baseD * 0.88, L.lidArchH,
    { hollow: true, wallThickness: 0.036 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin heavy forged iron lid bands (hollow to match lid interior clearance)
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.076 * S, 0.074 * S, L.lidH + 0.016 * S,
    L.baseD * 1.04 + 0.022 * S, L.baseD * 0.90 + 0.022 * S, L.lidArchH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const band = makeMesh(`crate_lid_band_${bIdx + 1}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rz] of [-L.baseD * 0.24, 0, L.baseD * 0.24].entries()) {
      const topRivet = makeMesh(`crate_lid_rivet_${bIdx + 1}_${ri + 1}`, rivetGeo, matBronze);
      topRivet.position.set(bx, L.lidH + L.lidArchH + 0.008 * S, L.baseD * 0.5 + rz);
      lidOffset.add(topRivet);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  // Top-down center Dwarven bronze medallion plinth + circular rune compass decal
  const medallionGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rMedallion, L.rMedallion * 1.08, 0.022 * S, 8));
  const medallionMesh = markNamedPart(makeMesh('crate_lid_medallion', medallionGeo, matBronze));
  medallionMesh.position.set(0, L.lidH + L.lidArchH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(medallionMesh);
  medallionGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_dwarven_top_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2F3640';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D49E48';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F0BC42';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? w * 0.30 : w * 0.14;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  const decalDiam = L.rMedallion * 1.72;
  mountSurfaceDecal('crate_lid_seal_decal', medallionMesh, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Front hinged hasp clasp on lid (stepped proud of lock plate to prevent Z-fighting)
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.096 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBronze));
  hasp.position.set(0, -0.012 * S, L.baseD + 0.026 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.linerH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dwarven_crate',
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