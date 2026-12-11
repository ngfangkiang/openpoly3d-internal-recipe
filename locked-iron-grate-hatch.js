// Asset: locked_iron_grate_hatch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'locked_iron_grate_hatch',
  name: 'Locked Iron Grate Hatch',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_hatch', 'locked_barrier', 'dungeon_access', 'customizable_colorway'],
  sceneTags: ['dungeon', 'hatch', 'grate', 'iron', 'lock', 'trapdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside subterranean shaft cavity beneath the iron grate for pit glow FX or ladder props',
    top_stack: 'Top center of closed iron grate hatch for stacking crates, lanterns, or dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_dungeon',
      options: ['forged_dungeon', 'rusted_sewer', 'gilded_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.44,
      step: 0.04
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasPadlockAndChain: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Dungeon Hatch',
      values: { colorway: 'forged_dungeon', accentColor: '', hatchWidth: 1.12, barCount: 5, hasPadlockAndChain: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Unlocked Sewer Grate',
      values: { colorway: 'rusted_sewer', accentColor: '', hatchWidth: 0.88, barCount: 3, hasPadlockAndChain: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Vault Hatch',
      values: { colorway: 'gilded_vault', accentColor: '', hatchWidth: 1.44, barCount: 7, hasPadlockAndChain: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Warded Night Hatch',
      values: { colorway: 'forged_dungeon', accentColor: '#00E5FF', hatchWidth: 1.16, barCount: 5, hasPadlockAndChain: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Sewer Shaft',
      values: { colorway: 'rusted_sewer', accentColor: '#FF9E2C', hatchWidth: 1.28, barCount: 6, hasPadlockAndChain: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'wall_mounted_torch',
    'iron_chain_shackles',
    'stone_dungeon_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_dungeon', 'rusted_sewer', 'gilded_vault'], 'forged_dungeon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.88, 1.44, 1.12);
  const barCount = clampInt(options.barCount, 3, 7, 5);
  const hasPadlockAndChain = options.hasPadlockAndChain !== undefined ? Boolean(options.hasPadlockAndChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, barCount, hasPadlockAndChain, openAmount, nightMode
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
    forged_dungeon: { stone: '#6E7682', iron: '#3A414A', trim: '#596370', brass: '#D4A24C', wood: '#7D5432', rune: '#00E5FF' },
    rusted_sewer:   { stone: '#686D66', iron: '#4B3E38', trim: '#6B5446', brass: '#B68542', wood: '#66482D', rune: '#56A846' },
    gilded_vault:   { stone: '#7C828E', iron: '#343A45', trim: '#8B97A8', brass: '#E3B64B', wood: '#8A5B36', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_dungeon;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = hatchWidth / 1.12;
  const curbW = hatchWidth;
  const curbD = hatchWidth * 0.94;
  const curbH = 0.20 * S;
  const curbBorder = 0.145 * S;
  const shaftDepth = curbH * 0.80;
  const rimH = 0.042 * S;
  const rimW = 0.068 * S;
  const hatchW = curbW - curbBorder * 1.48;
  const hatchD = curbD - curbBorder * 1.48;
  const lidThick = 0.052 * S;
  const lidFrameW = 0.068 * S;
  const lidHingeY = curbH + rimH;
  const lidHingeZ = -hatchD * 0.5;
  const innerSpanW = hatchW - lidFrameW * 2;
  const innerSpanD = hatchD - lidFrameW * 2;

  const L = strictLayout({
    S, curbW, curbD, curbH, curbBorder, shaftDepth, rimH, rimW,
    hatchW, hatchD, lidThick, lidFrameW, lidHingeY, lidHingeZ,
    innerSpanW, innerSpanD, barCount, hasPadlockAndChain
  });

  const matStone = makeMat('mat_hatch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAbyss = makeMat('mat_hatch_abyss', 'stone_mineral', {
    color: '#1E2229', roughness: 0.92, metalness: 0.0
  });
  const matIron = makeMat('mat_hatch_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hatch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_hatch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_hatch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matRune = makeMat('mat_hatch_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_dungeon;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_hatch_stone) matByName.mat_hatch_stone.color.set(p.stone);
    if (matByName.mat_hatch_iron) matByName.mat_hatch_iron.color.set(p.iron);
    if (matByName.mat_hatch_trim) matByName.mat_hatch_trim.color.set(p.trim);
    if (matByName.mat_hatch_brass) matByName.mat_hatch_brass.color.set(p.brass);
    if (matByName.mat_hatch_wood) matByName.mat_hatch_wood.color.set(p.wood);
    if (matByName.mat_hatch_rune) {
      matByName.mat_hatch_rune.color.set(gHex);
      setDayEmissive(matByName.mat_hatch_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_hatch_rune, gHex, 1.35);
    }
  });

  // 1. Primary Massing: Stone Masonry Curb & Subterranean Shaft Cavity
  const curbGeo = makeRecessedPanel(L.curbW, L.curbH, L.curbD, L.curbBorder, L.shaftDepth, 0.018 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('hatch_stone_curb', curbGeo, matStone));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const abyssGeo = makeRoundedBox(L.curbW - L.curbBorder * 2.08, 0.028 * S, L.curbD - L.curbBorder * 2.08, 0.006 * S, 1, 2.4);
  const abyssMesh = makeMesh('hatch_shaft_abyss', abyssGeo, matAbyss);
  abyssMesh.position.set(0, L.curbH - L.shaftDepth + 0.014 * S, 0);
  animGroup.add(abyssMesh);
  abyssGeo.dispose();

  const pitRuneRing = makeMesh(
    'hatch_pit_rune_ring',
    new THREE.TorusGeometry(Math.min(L.innerSpanW, L.innerSpanD) * 0.34, 0.014 * S, 8, 24),
    matRune,
    false
  );
  pitRuneRing.rotation.x = Math.PI / 2;
  pitRuneRing.position.set(0, L.curbH - L.shaftDepth + 0.032 * S, 0);
  animGroup.add(pitRuneRing);

  // Corner chiseled stone quoins (stepped proud to avoid coplanar overlap)
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.curbH + 0.016 * S, 0.18 * S, 0.018 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const quoin = makeMesh(`hatch_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
      quoin.position.set(
        sx * (L.curbW * 0.5 - 0.072 * S),
        (L.curbH + 0.016 * S) * 0.5,
        sz * (L.curbD * 0.5 - 0.072 * S)
      );
      animGroup.add(quoin);
    }
  }
  quoinGeo.dispose();

  // Subtle floor-hugging rubble stones around curb base
  for (let i = 0; i < 4; i++) {
    const rStone = (0.042 + rand() * 0.022) * S;
    const pebbleGeo = makeFaceted(makeSmoothBlob(rStone, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.0, seed: 19 + i * 7 }));
    const pebble = makeMesh(`hatch_rubble_${i + 1}`, pebbleGeo, matStone);
    const sx = i % 2 === 0 ? -1 : 1;
    const sz = i < 2 ? 1 : -1;
    pebble.position.set(
      sx * (L.curbW * 0.5 + rStone * 0.42),
      rStone * 0.52,
      sz * (L.curbD * 0.24 + rand() * 0.14 * S)
    );
    pebble.rotation.y = rand() * Math.PI;
    animGroup.add(pebble);
    pebbleGeo.dispose();
  }

  // Interior descent ladder tucked along rear shaft wall
  const ladderZ = -L.curbD * 0.5 + L.curbBorder + 0.042 * S;
  const ladderBotY = L.curbH - L.shaftDepth + 0.02 * S;
  const ladderTopY = L.curbH - 0.015 * S;
  const ladderHalfX = Math.min(0.18 * S, L.innerSpanW * 0.28);
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hatch_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * ladderHalfX, ladderBotY, ladderZ],
      [sx * ladderHalfX, ladderTopY, ladderZ],
      0.016 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  for (const [rIdx, ryFrac] of [[1, 0.36], [2, 0.76]]) {
    const ry = ladderBotY + (ladderTopY - ladderBotY) * ryFrac;
    makeStrutBetween(
      `hatch_ladder_rung_${rIdx}`,
      [-ladderHalfX, ry, ladderZ + 0.008 * S],
      [ladderHalfX, ry, ladderZ + 0.008 * S],
      0.014 * S,
      matWood,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Secondary Collar: Stepped Forged Iron Rim & Stationary Hinge Knuckles
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + L.rimW * 1.4, L.rimH, L.rimW, 0.010 * S, 1, 2.5));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimW, L.rimH - 0.006 * S, L.hatchD - L.rimW * 0.5, 0.010 * S, 1, 2.5));
  const rimY = L.curbH + L.rimH * 0.5 - 0.006 * S;
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`hatch_iron_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matTrim);
    rail.position.set(0, rimY, sz * (L.hatchD * 0.5 + L.rimW * 0.22));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`hatch_iron_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matTrim);
    rail.position.set(sx * (L.hatchW * 0.5 + L.rimW * 0.22), rimY - 0.003 * S, 0);
    animGroup.add(rail);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  const rRivet = 0.015 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hatch_rim_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.hatchW * 0.5 + L.rimW * 0.22), L.curbH + L.rimH - 0.004 * S, sz * (L.hatchD * 0.5 + L.rimW * 0.22));
      animGroup.add(bolt);
    }
  }

  // Stationary barrel hinge knuckles on rear iron collar (back_34 detail)
  const hingeSpanX = L.hatchW * 0.30;
  const rKnuckle = 0.026 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.11 * S, 10);
  const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.145 * S, 8);
  for (const [hIdx, sx] of [[1, -1], [2, 1]]) {
    const knuckle = markNamedPart(makeMesh(`hatch_hinge_knuckle_${hIdx}`, knuckleGeo, matIron));
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * hingeSpanX, L.lidHingeY, L.lidHingeZ - 0.018 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`hatch_hinge_pin_${hIdx}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(sx * hingeSpanX, L.lidHingeY, L.lidHingeZ - 0.018 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // Front curb warning stencil decal
  const matWarningDecal = makeCanvasDecal('mat_hatch_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD IV', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('hatch_curb_plaque', curbMesh, matWarningDecal, [0.34 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [-0.22 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Hinged Iron Grate Lid (Zeroed Rest Pose, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.hatchD * 0.5;
  const lidY = L.lidThick * 0.5;

  // Open-windowed grate perimeter frame (stepped thickness so zero coplanar faces)
  const frameFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.lidThick, L.lidFrameW, 0.011 * S, 1, 2.5));
  const frameLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidFrameW, L.lidThick - 0.008 * S, L.innerSpanD + 0.016 * S, 0.011 * S, 1, 2.5));
  const frontRail = markNamedPart(makeMesh('hatch_lid_front', frameFBGeo, matIron));
  frontRail.position.set(0, lidY, L.hatchD - L.lidFrameW * 0.5);
  lidOffset.add(frontRail);

  const backRail = makeMesh('hatch_lid_back', frameFBGeo, matIron);
  backRail.position.set(0, lidY, L.lidFrameW * 0.5);
  lidOffset.add(backRail);

  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`hatch_lid_side_${sx > 0 ? 'l' : 'r'}`, frameLRGeo, matIron);
    sideRail.position.set(sx * (L.hatchW * 0.5 - L.lidFrameW * 0.5), lidY - 0.002 * S, lidCenterZ);
    lidOffset.add(sideRail);
  }
  frameFBGeo.dispose();
  frameLRGeo.dispose();

  // Corner gusset brackets & rivets on top of grate frame
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.11 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const gz = sz === 0 ? 0.062 * S : L.hatchD - 0.062 * S;
      const gx = sx * (L.hatchW * 0.5 - 0.062 * S);
      const gusset = makeMesh(`hatch_gusset_${sx > 0 ? 'l' : 'r'}_${sz === 0 ? 'b' : 'f'}`, gussetGeo, matTrim);
      gusset.position.set(gx, L.lidThick + 0.004 * S, gz);
      lidOffset.add(gusset);

      const lidRivet = makeMesh(`hatch_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz === 0 ? 'b' : 'f'}`, rivetGeo, matBrass);
      lidRivet.position.set(gx, L.lidThick + 0.012 * S, gz);
      lidOffset.add(lidRivet);
    }
  }
  gussetGeo.dispose();

  // Rotating rear hinge straps extending onto the grate lid
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.20 * S, 0.006 * S, 1, 2.6));
  for (const [hIdx, sx] of [[1, -1], [2, 1]]) {
    const strap = makeMesh(`hatch_lid_hinge_strap_${hIdx}`, strapGeo, matTrim);
    strap.position.set(sx * hingeSpanX, L.lidThick + 0.006 * S, 0.088 * S);
    lidOffset.add(strap);

    const strapRivet = makeMesh(`hatch_strap_rivet_${hIdx}`, rivetGeo, matBrass);
    strapRivet.position.set(sx * hingeSpanX, L.lidThick + 0.016 * S, 0.155 * S);
    lidOffset.add(strapRivet);
  }
  strapGeo.dispose();

  // Dynamic longitudinal iron grate bars (`barCount`: 3–7)
  const rBar = 0.018 * S;
  const barGeo = new THREE.CylinderGeometry(rBar, rBar, L.innerSpanD + 0.030 * S, 8);
  for (let i = 0; i < L.barCount; i++) {
    const frac = (i + 1) / (L.barCount + 1);
    const bx = -L.innerSpanW * 0.5 + frac * L.innerSpanW;
    const bar = makeMesh(`hatch_grate_bar_${i + 1}`, barGeo, matIron);
    bar.rotation.x = Math.PI / 2;
    bar.position.set(bx, lidY + 0.004 * S, lidCenterZ);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  // 2 Transverse reinforcement crossbars (stepped below longitudinal bar center to eliminate Z-fighting)
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.030 * S, 0.020 * S, 0.032 * S, 0.006 * S, 1, 2.5));
  for (const [cIdx, zFrac] of [[1, 0.34], [2, 0.66]]) {
    const cross = makeMesh(`hatch_crossbar_${cIdx}`, crossGeo, matTrim);
    cross.position.set(0, lidY - 0.010 * S, L.lidFrameW + L.innerSpanD * zFrac);
    lidOffset.add(cross);
  }
  crossGeo.dispose();

  // Front pull ring on grate lid
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  const ringMount = makeMesh('hatch_pull_mount', ringMountGeo, matBrass);
  ringMount.position.set(-L.hatchW * 0.24, L.lidThick + 0.008 * S, L.hatchD - L.lidFrameW * 0.5);
  lidOffset.add(ringMount);
  ringMountGeo.dispose();

  const rPullRing = 0.052 * S;
  const pullRing = markNamedPart(makeMesh('hatch_pull_ring', new THREE.TorusGeometry(rPullRing, 0.013 * S, 8, 16), matIron));
  pullRing.rotation.x = Math.PI / 2 - 0.24;
  pullRing.position.set(-L.hatchW * 0.24, L.lidThick + 0.020 * S, L.hatchD - L.lidFrameW * 0.5 - rPullRing * 0.72);
  lidOffset.add(pullRing);

  // Rotating front hasp tongue on grate lid
  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0.055 * S], [0.038 * S, 0.055 * S], [0.034 * S, -0.058 * S], [0, -0.078 * S], [-0.034 * S, -0.058 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lidHasp = markNamedPart(makeMesh('hatch_lid_hasp', haspGeo, matTrim));
  lidHasp.position.set(0.12 * S, lidY - 0.018 * S, L.hatchD + 0.008 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 4. Stationary Lock Catch, Heavy Padlock, Ward Gem & Side Anchor Chain
  const stapleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.088 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const lockStaple = markNamedPart(makeMesh('hatch_lock_staple', stapleBaseGeo, matTrim));
  lockStaple.position.set(0.12 * S, L.curbH - 0.018 * S, L.curbD * 0.5 + 0.008 * S);
  animGroup.add(lockStaple);
  stapleBaseGeo.dispose();

  const stapleLoop = makeMesh('hatch_staple_loop', new THREE.TorusGeometry(0.024 * S, 0.009 * S, 8, 12), matIron);
  stapleLoop.rotation.y = Math.PI / 2;
  stapleLoop.position.set(0.12 * S, L.curbH - 0.010 * S, L.curbD * 0.5 + 0.028 * S);
  animGroup.add(stapleLoop);

  if (L.hasPadlockAndChain) {
    const padX = 0.12 * S;
    const padY = L.curbH - 0.095 * S;
    const padZ = L.curbD * 0.5 + 0.044 * S;

    const padlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.058 * S, 0.050 * S], [0.058 * S, 0.050 * S], [0.052 * S, -0.048 * S], [0, -0.072 * S], [-0.052 * S, -0.048 * S]],
      0.046 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ));
    const padlockBody = markNamedPart(makeMesh('hatch_padlock_body', padlockGeo, matBrass));
    padlockBody.position.set(padX, padY, padZ);
    animGroup.add(padlockBody);
    padlockGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.034 * S, 0.011 * S, 8, 16, Math.PI);
    const shackle = makeMesh('hatch_padlock_shackle', shackleGeo, matIron);
    shackle.position.set(padX, padY + 0.046 * S, padZ);
    animGroup.add(shackle);
    shackleGeo.dispose();

    const wardGem = markNamedPart(makeMesh(
      'hatch_lock_gem',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0))),
      matRune,
      false
    ));
    wardGem.position.set(padX, padY + 0.004 * S, padZ + 0.028 * S);
    animGroup.add(wardGem);

    // Asymmetric side forged anchor chain resting along +X stone curb
    const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.072 * S, 0.008 * S, 1, 2.6));
    const anchorPlate = makeMesh('hatch_chain_anchor', anchorPlateGeo, matBrass);
    anchorPlate.position.set(L.curbW * 0.5 + 0.008 * S, L.curbH * 0.62, 0.06 * S);
    animGroup.add(anchorPlate);
    anchorPlateGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 14);
    for (let li = 0; li < 5; li++) {
      const link = makeMesh(`hatch_chain_link_${li + 1}`, linkGeo, matIron);
      const frac = li / 4;
      const lx = L.curbW * 0.5 + 0.022 * S + Math.sin(frac * Math.PI) * 0.018 * S;
      const ly = Math.max(0.034 * S, L.curbH * 0.60 - frac * (L.curbH * 0.42));
      const lz = 0.06 * S + frac * (L.curbD * 0.34);
      link.position.set(lx, ly, lz);
      link.rotation.set(li % 2 === 0 ? 0.25 : Math.PI * 0.48, Math.PI * 0.5, 0.18 * li);
      animGroup.add(link);
    }
    linkGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.curbH * 0.32, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(curbMesh, {
    name: 'col_hatch_curb',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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