// Asset: dungeon_stone_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_stone_sarcophagus',
  name: 'Dungeon Stone Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'sarcophagus', 'tomb', 'stone', 'crypt', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow burial cavity for hero loot drops or spirit VFX',
    slot_1: 'Head-end interior burial niche for crowns, skulls, or small relics',
    slot_2: 'Foot-end interior burial niche for chalices, scrolls, or potions',
    top_stack: 'Top center of stone lid for stacking candles, offerings, or dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'obsidian_rune', 'sandstone_tomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tombLength: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.70,
      max: 2.45,
      step: 0.05
    },
    hasRelicContents: {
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
      label: 'Crypt Granite Sarcophagus',
      values: { colorway: 'crypt_granite', accentColor: '', tombLength: 2.05, hasRelicContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Sandstone Ossuary',
      values: { colorway: 'sandstone_tomb', accentColor: '', tombLength: 1.70, hasRelicContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Sovereign Tomb',
      values: { colorway: 'obsidian_rune', accentColor: '', tombLength: 2.45, hasRelicContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Arcane Vault',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', tombLength: 2.10, hasRelicContents: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plundered Desert Reliquary',
      values: { colorway: 'sandstone_tomb', accentColor: '#FF9E2C', tombLength: 2.30, hasRelicContents: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_stone_brazier',
    'crypt_iron_gate',
    'ancient_relic_chalice',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'obsidian_rune', 'sandstone_tomb'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tombLength = clamp(options.tombLength, 1.70, 2.45, 2.05);
  const hasRelicContents = options.hasRelicContents !== undefined ? Boolean(options.hasRelicContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tombLength, hasRelicContents, openAmount, nightMode, scale: scaleVal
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
    crypt_granite:  { stone: '#78808C', stoneDark: '#555C68', iron: '#3A414C', brass: '#CFA049', shroud: '#6E2634', bone: '#DDD3BE', rune: '#00E5FF' },
    obsidian_rune:  { stone: '#3F4552', stoneDark: '#2A2E38', iron: '#262B34', brass: '#D8A950', shroud: '#4B245C', bone: '#D6CCB8', rune: '#FF3B6B' },
    sandstone_tomb: { stone: '#B99E76', stoneDark: '#8E7452', iron: '#4A3E36', brass: '#DFB04A', shroud: '#2A556E', bone: '#E5DCC6', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const troughW = tombLength * S;
  const troughH = 0.56 * S;
  const troughD = 0.94 * S;
  const wallThick = 0.095 * S;
  const plinthH1 = 0.085 * S;
  const plinthH2 = 0.068 * S;
  const plinthH = plinthH1 + plinthH2;
  const plinthW1 = troughW + 0.24 * S;
  const plinthD1 = troughD + 0.22 * S;
  const plinthW2 = troughW + 0.11 * S;
  const plinthD2 = troughD + 0.10 * S;
  const troughY = plinthH + troughH * 0.5 - 0.008 * S;
  const recessDepth = troughH * 0.78;
  const cavityFloorY = plinthH + troughH - 0.008 * S - recessDepth;
  const cavityW = troughW - wallThick * 2;
  const cavityD = troughD - wallThick * 2;
  const lidW = troughW + 0.07 * S;
  const lidD = troughD + 0.06 * S;
  const lidH = 0.125 * S;
  const lidArchH = 0.135 * S;
  const lidHingeY = plinthH + troughH - 0.008 * S;
  const lidHingeZ = -troughD * 0.5;
  const L = strictLayout({
    S, troughW, troughH, troughD, wallThick,
    plinthH1, plinthH2, plinthH, plinthW1, plinthD1, plinthW2, plinthD2,
    troughY, recessDepth, cavityFloorY, cavityW, cavityD,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ
  });

  const matStone = makeMat('mat_sarcophagus_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_sarcophagus_trim_stone', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_sarcophagus_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_sarcophagus_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matShroud = makeMat('mat_sarcophagus_shroud', 'cloth_accent', {
    color: pal.shroud, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBone = makeMat('mat_sarcophagus_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.62, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matRune = makeMat('mat_sarcophagus_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_sarcophagus_stone) matByName.mat_sarcophagus_stone.color.set(p.stone);
    if (matByName.mat_sarcophagus_trim_stone) matByName.mat_sarcophagus_trim_stone.color.set(p.stoneDark);
    if (matByName.mat_sarcophagus_iron) matByName.mat_sarcophagus_iron.color.set(p.iron);
    if (matByName.mat_sarcophagus_brass) matByName.mat_sarcophagus_brass.color.set(p.brass);
    if (matByName.mat_sarcophagus_shroud) matByName.mat_sarcophagus_shroud.color.set(p.shroud);
    if (matByName.mat_sarcophagus_bone) matByName.mat_sarcophagus_bone.color.set(p.bone);
    if (matByName.mat_sarcophagus_rune) {
      matByName.mat_sarcophagus_rune.color.set(rColor);
      setDayEmissive(matByName.mat_sarcophagus_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_sarcophagus_rune, rColor, 1.45);
    }
  });

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.018 * S, 2, 2.4, 0.97));
  const plinthLower = markNamedPart(makeMesh('sarcophagus_plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2 + 0.008 * S, L.plinthD2, 0.016 * S, 2, 2.4, 0.96));
  const plinthUpper = markNamedPart(makeMesh('sarcophagus_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallThick, L.recessDepth, 0.020 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('sarcophagus_trough', troughGeo, matStone));
  troughMesh.position.set(0, L.troughY, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const pilasterW = 0.115 * S;
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.troughH + 0.012 * S, pilasterW, 0.016 * S, 2, 2.45));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.028 * S, 0.048 * S, pilasterW + 0.028 * S, 0.010 * S, 1, 2.6));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.troughH * 0.94, 0.024 * S, 0.006 * S, 1, 2.8));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.troughW * 0.5 - 0.030 * S);
      const pz = sz * (L.troughD * 0.5 - 0.030 * S);
      const pilaster = makeMesh(`sarcophagus_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
      pilaster.position.set(px, L.troughY, pz);
      animGroup.add(pilaster);

      const cap = makeMesh(`sarcophagus_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matStoneDark);
      cap.position.set(px, L.lidHingeY - 0.026 * S, pz);
      animGroup.add(cap);

      const rivetTop = makeMesh(`sarcophagus_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivetTop.position.set(px, L.troughY + L.troughH * 0.30, sz * (L.troughD * 0.5 + 0.024 * S));
      animGroup.add(rivetTop);
    }

    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.14 * S, 0.14 * S, 0.008 * S, 1, 2.8));
    const mountPlate = makeMesh(`sarcophagus_end_plate_${sx > 0 ? 'l' : 'r'}`, mountPlateGeo, matIron);
    mountPlate.position.set(sx * (L.troughW * 0.5 + 0.006 * S), L.troughY + 0.02 * S, 0);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const rRing = 0.068 * S;
    const ringMesh = makeMesh(`sarcophagus_pull_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rRing, 0.015 * S, 8, 16), matIron);
    ringMesh.rotation.y = Math.PI * 0.5;
    ringMesh.rotation.z = sx * 0.14;
    ringMesh.position.set(sx * (L.troughW * 0.5 + 0.024 * S), L.troughY - 0.022 * S, 0);
    animGroup.add(ringMesh);
  }

  for (const sz of [-1, 1]) {
    for (const [bIdx, bx] of [[1, -L.troughW * 0.28], [2, L.troughW * 0.28]]) {
      const strap = makeMesh(`sarcophagus_strap_${sz > 0 ? 'f' : 'b'}_${bIdx}`, strapGeo, matIron);
      strap.position.set(bx, L.troughY, sz * (L.troughD * 0.5 + 0.008 * S));
      animGroup.add(strap);

      const strapRivet = makeMesh(`sarcophagus_strap_rivet_${sz > 0 ? 'f' : 'b'}_${bIdx}`, rivetGeo, matBrass);
      strapRivet.position.set(bx, L.troughY - L.troughH * 0.30, sz * (L.troughD * 0.5 + 0.020 * S));
      animGroup.add(strapRivet);
    }
  }
  pilasterGeo.dispose();
  capGeo.dispose();
  strapGeo.dispose();
  rivetGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.055 * S], [0.026 * S, -0.055 * S], [0.032 * S, -0.042 * S], [0.032 * S, 0.042 * S], [0.026 * S, 0.055 * S], [0, 0.055 * S]],
    12
  );
  for (const [hIdx, hx] of [[1, -L.troughW * 0.28], [2, L.troughW * 0.28]]) {
    const hingeKnuckle = makeMesh(`sarcophagus_hinge_knuckle_${hIdx}`, hingeBarrelGeo, matIron);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    hingeKnuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hingeKnuckle);
  }
  hingeBarrelGeo.dispose();

  const sealPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.105 * S, 0.095 * S], [0.105 * S, 0.095 * S], [0.13 * S, 0.0], [0.085 * S, -0.105 * S], [0, -0.145 * S], [-0.085 * S, -0.105 * S], [-0.13 * S, 0.0]],
    0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const sealPlate = markNamedPart(makeMesh('sarcophagus_seal_plate', sealPlateGeo, matBrass));
  sealPlate.position.set(0, L.troughY + 0.03 * S, L.troughD * 0.5 + 0.012 * S);
  animGroup.add(sealPlate);
  sealPlateGeo.dispose();

  const rSealGem = 0.042 * S;
  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rSealGem, 0)));
  const sealGem = markNamedPart(makeMesh('sarcophagus_seal_gem', sealGemGeo, matRune, false));
  sealGem.scale.set(0.85, 1.15, 0.55);
  sealGem.position.set(0, L.troughY + 0.03 * S, L.troughD * 0.5 + 0.034 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const matFriezeDecal = makeCanvasDecal('mat_sarcophagus_frieze_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B3F48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#CFA049';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    for (let i = 0; i < 6; i++) {
      const cx = 44 + i * ((w - 88) / 5);
      const cy = h * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 22);
      ctx2d.lineTo(cx + 14, cy);
      ctx2d.lineTo(cx, cy + 22);
      ctx2d.lineTo(cx - 14, cy);
      ctx2d.closePath();
      ctx2d.stroke();
    }
  }, { width: 256, height: 96, roughness: 0.72, metalness: 0.12 });

  mountSurfaceDecal('sarcophagus_front_frieze_l', troughMesh, matFriezeDecal, [L.troughW * 0.24, L.troughH * 0.42], {
    face: '+z',
    offsetUV: [-L.troughW * 0.21, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('sarcophagus_front_frieze_r', troughMesh, matFriezeDecal, [L.troughW * 0.24, L.troughH * 0.42], {
    face: '+z',
    offsetUV: [L.troughW * 0.21, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('sarcophagus_back_frieze', troughMesh, matFriezeDecal, [L.troughW * 0.42, L.troughH * 0.44], {
    face: '-z',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const linerGeo = makeRoundedBox(L.cavityW - 0.025 * S, 0.042 * S, L.cavityD - 0.025 * S, 0.012 * S, 1, 2.3);
  const linerMesh = markNamedPart(makeMesh('sarcophagus_burial_liner', linerGeo, matShroud));
  linerMesh.position.set(0, L.cavityFloorY + 0.020 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const pillowGeo = makeRoundedBox(0.28 * S, 0.072 * S, L.cavityD * 0.62, 0.028 * S, 2, 2.15);
  const pillowMesh = makeMesh('sarcophagus_head_pillow', pillowGeo, matShroud);
  pillowMesh.position.set(-L.cavityW * 0.34, L.cavityFloorY + 0.056 * S, 0);
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  if (hasRelicContents) {
    const bladeLen = L.cavityW * 0.56;
    const relicBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-bladeLen * 0.5, -0.040 * S], [bladeLen * 0.36, -0.032 * S], [bladeLen * 0.5, 0], [bladeLen * 0.36, 0.032 * S], [-bladeLen * 0.5, 0.040 * S]],
      0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const relicBlade = markNamedPart(makeMesh('sarcophagus_relic_sword_blade', relicBladeGeo, matIron));
    relicBlade.position.set(0.10 * S, L.cavityFloorY + 0.056 * S, 0.02 * S);
    relicBlade.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(relicBlade);
    relicBladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, 2.6));
    const guardMesh = makeMesh('sarcophagus_relic_sword_guard', guardGeo, matBrass);
    guardMesh.position.set(0.10 * S - bladeLen * 0.5, L.cavityFloorY + 0.060 * S, 0.02 * S);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile(
      [[0, -0.095 * S], [0.022 * S, -0.095 * S], [0.016 * S, -0.075 * S], [0.018 * S, 0.075 * S], [0, 0.075 * S]],
      10
    );
    const gripMesh = makeMesh('sarcophagus_relic_sword_grip', gripGeo, matBrass);
    gripMesh.rotation.z = Math.PI * 0.5;
    gripMesh.position.set(0.10 * S - bladeLen * 0.5 - 0.095 * S, L.cavityFloorY + 0.060 * S, 0.02 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const rCrown = 0.115 * S;
    const crownGeo = makeLatheProfile(
      [[0, 0], [rCrown, 0], [rCrown * 1.08, 0.045 * S], [rCrown * 0.96, 0.095 * S], [rCrown * 0.80, 0.095 * S], [rCrown * 0.84, 0.022 * S], [0, 0.022 * S]],
      16
    );
    const crownMesh = markNamedPart(makeMesh('sarcophagus_relic_crown', crownGeo, matBrass));
    crownMesh.position.set(-L.cavityW * 0.34, L.cavityFloorY + 0.088 * S, 0);
    crownMesh.rotation.z = -0.10;
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const crownGem = makeMesh('sarcophagus_relic_crown_gem', crownGemGeo, matRune, false);
    crownGem.position.set(-L.cavityW * 0.34, L.cavityFloorY + 0.145 * S, rCrown * 0.94);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    const chaliceGeo = makeLatheProfile(
      [
        [0, 0], [0.062 * S, 0], [0.056 * S, 0.018 * S], [0.020 * S, 0.036 * S],
        [0.018 * S, 0.095 * S], [0.074 * S, 0.125 * S], [0.082 * S, 0.195 * S],
        [0.068 * S, 0.195 * S], [0.056 * S, 0.130 * S], [0, 0.122 * S]
      ],
      14
    );
    const chaliceMesh = markNamedPart(makeMesh('sarcophagus_relic_chalice', chaliceGeo, matBrass));
    chaliceMesh.position.set(L.cavityW * 0.32, L.cavityFloorY + 0.040 * S, -L.cavityD * 0.22);
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    const scrollGeo = makeLatheProfile(
      [[0, -0.14 * S], [0.032 * S, -0.14 * S], [0.034 * S, 0.14 * S], [0, 0.14 * S]],
      12
    );
    const scrollMesh = makeMesh('sarcophagus_relic_scroll', scrollGeo, matBone);
    scrollMesh.rotation.x = Math.PI * 0.5;
    scrollMesh.rotation.z = 0.22;
    scrollMesh.position.set(L.cavityW * 0.30, L.cavityFloorY + 0.072 * S, L.cavityD * 0.22);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.90, L.lidH, L.lidD, L.lidD * 0.84, L.lidArchH, {
    hollow: true,
    wallThickness: 0.044 * S
  });
  const lidMesh = markNamedPart(makeMesh('sarcophagus_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.troughD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.088 * S, 0.084 * S, L.lidH + 0.016 * S, L.lidD + 0.024 * S, L.lidD * 0.84 + 0.024 * S, L.lidArchH + 0.016 * S,
    { hollow: true, wallThickness: 0.030 * S }
  ));
  for (const [lbIdx, lbx] of [[1, -L.troughW * 0.28], [2, L.troughW * 0.28]]) {
    const lidBand = makeMesh(`sarcophagus_lid_band_${lbIdx}`, lidBandGeo, matIron);
    lidBand.position.set(lbx, L.lidH * 0.5, L.troughD * 0.5);
    lidOffset.add(lidBand);
  }
  lidBandGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.72, 0.055 * S, 0.22 * S, 0.016 * S, 2, 2.5, 0.82));
  const spineMesh = markNamedPart(makeMesh('sarcophagus_lid_ridge', spineGeo, matStoneDark));
  spineMesh.position.set(0, L.lidH + L.lidArchH - 0.014 * S, L.troughD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const lidCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.24 * S, 0], [-0.14 * S, 0.14 * S], [0.14 * S, 0.14 * S], [0.24 * S, 0], [0.14 * S, -0.14 * S], [-0.14 * S, -0.14 * S]],
    0.036 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const lidCrest = markNamedPart(makeMesh('sarcophagus_lid_crest', lidCrestGeo, matBrass));
  lidCrest.position.set(0, L.lidH + L.lidArchH + 0.018 * S, L.troughD * 0.5);
  lidOffset.add(lidCrest);
  lidCrestGeo.dispose();

  const lidCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const lidCore = makeMesh('sarcophagus_lid_rune_core', lidCoreGeo, matRune, false);
  lidCore.scale.set(1.25, 0.55, 0.95);
  lidCore.position.set(0, L.lidH + L.lidArchH + 0.044 * S, L.troughD * 0.5);
  lidOffset.add(lidCore);
  lidCoreGeo.dispose();

  const lidBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.11 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const boss = makeMesh(`sarcophagus_lid_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidBossGeo, matStoneDark);
      boss.position.set(sx * (L.lidW * 0.42), L.lidH * 0.58, L.troughD * 0.5 + sz * (L.lidD * 0.39));
      lidOffset.add(boss);
    }
  }
  lidBossGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.125 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const haspMesh = makeMesh('sarcophagus_lid_hasp', haspGeo, matIron);
  haspMesh.position.set(0, -0.016 * S, L.troughD + 0.024 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cavityW * 0.28, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.cavityW * 0.28, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.045 * S, L.troughD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sarcophagus_body',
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