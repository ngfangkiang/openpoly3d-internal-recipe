// Asset: dungeon_iron_chains | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted dungeon iron shackle rack with articulated interlocking chains, release lever & hinged manacles

export const meta = {
  id: 'dungeon_iron_chains',
  name: 'Dungeon Iron Chains',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hinged_mechanism', 'dungeon_restraint', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chains', 'shackles', 'iron', 'trap', 'prop', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Bottom of left hanging chain for attaching lanterns, skulls, or status VFX',
    slot_2: 'Bottom of right hanging chain for attaching lanterns, skulls, or status VFX',
    top_stack: 'Top ledge of stone mounting plinth for candles or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.08,
      step: 0.04
    },
    linkCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    hasManacles: {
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
      label: 'Forged Dungeon Shackles',
      values: { colorway: 'forged_iron', accentColor: '', chainSpan: 0.78, linkCount: 6, hasManacles: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Short Crypt Tether',
      values: { colorway: 'rusted_crypt', accentColor: '', chainSpan: 0.56, linkCount: 4, hasManacles: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Warden Rack',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', chainSpan: 1.08, linkCount: 9, hasManacles: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Binding Chains',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', chainSpan: 0.84, linkCount: 7, hasManacles: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Weighted Chains',
      values: { colorway: 'rusted_crypt', accentColor: '#FF3B6B', chainSpan: 0.96, linkCount: 5, hasManacles: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_gate',
    'wooden_dungeon_crate',
    'dungeon_iron_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainSpan = clamp(options.chainSpan, 0.56, 1.08, 0.78);
  const linkCount = clampInt(options.linkCount, 4, 9, 6);
  const hasManacles = options.hasManacles !== undefined ? Boolean(options.hasManacles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chainSpan, linkCount, hasManacles, openAmount, nightMode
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
    forged_iron:     { iron: '#3A414A', stone: '#737B87', trim: '#C89B4B', leather: '#5A3A22', rune: '#FF9E2C' },
    rusted_crypt:    { iron: '#574338', stone: '#686A66', trim: '#9B7653', leather: '#473021', rune: '#FF3B6B' },
    arcane_obsidian: { iron: '#2B313E', stone: '#4E5566', trim: '#9CB2C9', leather: '#3A2E42', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const stoneW = chainSpan + 0.16;
  const stoneH = 0.28;
  const stoneD = 0.068;
  const barW = chainSpan + 0.04;
  const barH = 0.115;
  const barD = 0.044;
  const barCenterY = 0.0;
  const barFrontZ = stoneD + barD - 0.012;
  const chainOffsetX = chainSpan * 0.38;
  const anchorZ = barFrontZ + 0.046;
  const anchorY = barCenterY - 0.014;
  const rLinkWire = 0.0145;
  const linkInnerL = 0.064;
  const linkOuterW = 0.056;
  const linkOuterH = linkInnerL + rLinkWire * 2;
  const linkPitch = linkInnerL - 0.005;
  const chainLen = linkCount * linkPitch + linkOuterH * 0.5;
  const rRing = 0.036;
  const rRingTube = 0.012;
  const rRivet = 0.011;
  const rShackle = 0.058;
  const rShackleTube = 0.0135;
  const lockW = 0.145;
  const lockH = 0.165;
  const lockD = 0.042;

  const L = strictLayout({
    stoneW, stoneH, stoneD, barW, barH, barD, barCenterY, barFrontZ,
    chainOffsetX, anchorZ, anchorY,
    rLinkWire, linkInnerL, linkOuterW, linkOuterH, linkPitch, chainLen,
    rRing, rRingTube, rRivet, rShackle, rShackleTube, lockW, lockH, lockD
  });

  const matIron = makeMat('mat_chain_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_mount_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_chain_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matLeather = makeMat('mat_shackle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matRune = makeMat('mat_chain_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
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
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_chain_iron) matByName.mat_chain_iron.color.set(p.iron);
    if (matByName.mat_mount_stone) matByName.mat_mount_stone.color.set(p.stone);
    if (matByName.mat_chain_trim) matByName.mat_chain_trim.color.set(p.trim);
    if (matByName.mat_shackle_leather) matByName.mat_shackle_leather.color.set(p.leather);
    if (matByName.mat_chain_rune) {
      matByName.mat_chain_rune.color.set(gHex);
      setDayEmissive(matByName.mat_chain_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_chain_rune, gHex, 1.45);
    }
  });

  const mountGroup = animGroup;

  // 1. Primary: Chiseled Stone Wall Plinth (chamfered octagonal slab, rear at z=0)
  const hw = L.stoneW * 0.5;
  const hh = L.stoneH * 0.5;
  const ch = 0.042;
  const stonePts = [
    [-hw + ch, hh], [hw - ch, hh],
    [hw, hh - ch], [hw, -hh + ch],
    [hw - ch, -hh], [-hw + ch, -hh],
    [-hw, -hh + ch], [-hw, hh - ch]
  ];
  const stoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stonePts, L.stoneD, 0.012, {
    axis: 'z',
    cornerRadius: 0.008,
    bevelSegments: 2
  }));
  const stoneMesh = markNamedPart(makeMesh('stone_backplate', stoneGeo, matStone));
  stoneMesh.position.set(0, L.barCenterY, L.stoneD * 0.5);
  mountGroup.add(stoneMesh);
  stoneGeo.dispose();

  // Top-down cornice ledge cap on stone plinth
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW - 0.04, 0.028, L.stoneD + 0.016, 0.008, 2, 2.5));
  const topCap = markNamedPart(makeMesh('stone_top_ledge', topCapGeo, matStone));
  topCap.position.set(0, L.barCenterY + L.stoneH * 0.5 + 0.008, L.stoneD * 0.5 + 0.006);
  mountGroup.add(topCap);
  topCapGeo.dispose();

  // Rear iron mounting cleats for back-3/4 visual integrity
  const rearCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.095, 0.018, 0.006, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`rear_wall_cleat_${sx > 0 ? 'l' : 'r'}`, rearCleatGeo, matIron);
    cleat.position.set(sx * (L.stoneW * 0.32), L.barCenterY, 0.009);
    mountGroup.add(cleat);
  }
  rearCleatGeo.dispose();

  // 2. Secondary: Forged Iron Crossbar & Bolted Corner Straps
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, 0.011, 2, 2.4));
  const barMesh = markNamedPart(makeMesh('iron_crossbar', barGeo, matIron));
  barMesh.position.set(0, L.barCenterY, L.barFrontZ - L.barD * 0.5);
  mountGroup.add(barMesh);
  barGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.stoneH - 0.024, 0.022, 0.006, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`iron_mount_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.barW * 0.44), L.barCenterY, L.stoneD + 0.004);
    mountGroup.add(strap);

    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
      bolt.position.set(sx * (L.barW * 0.44), L.barCenterY + sy * (L.stoneH * 0.34), L.stoneD + 0.016);
      mountGroup.add(bolt);
    }

    const barRivet = makeMesh(`bar_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
    barRivet.position.set(sx * (L.barW * 0.44), L.barCenterY, L.barFrontZ + 0.002);
    mountGroup.add(barRivet);
  }
  strapGeo.dispose();

  // 3. Central Lock Escutcheon, Arcane Rune Crystal & Release Lever
  const lockGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.lockW, L.lockH, L.lockD, 0.022, 0.018, 0.007, { upAxis: '+z' }));
  const lockMesh = markNamedPart(makeMesh('central_lock_housing', lockGeo, matIron));
  lockMesh.position.set(0, L.barCenterY + 0.006, L.barFrontZ + L.lockD * 0.5 - 0.010);
  mountGroup.add(lockMesh);
  lockGeo.dispose();

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
  const runeMesh = markNamedPart(makeMesh('lock_rune_gem', runeGeo, matRune, false));
  runeMesh.position.set(0, L.barCenterY + 0.006, L.barFrontZ + L.lockD - 0.018);
  runeMesh.scale.set(0.85, 1.18, 0.65);
  mountGroup.add(runeMesh);
  runeGeo.dispose();

  const matWardDecal = makeCanvasDecal('mat_dungeon_ward_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D5B5';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD IV', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('dungeon_ward_plaque', stoneMesh, matWardDecal, [0.16, 0.056], {
    face: '+z',
    offsetUV: [0, 0.098],
    surfaceOffset: 0.0045,
    parent: mountGroup
  });

  // Hinged Release Lever on right side of central lock housing
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', mountGroup, [L.lockW * 0.5 + 0.012, L.barCenterY + 0.018, L.barFrontZ + 0.012], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.12, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.016], [0.022, -0.016], [0.025, 0], [0.022, 0.016], [0, 0.016]
  ], 12);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matTrim);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('lever_shaft', [0.004, 0, 0], [0.018, 0.098, 0.056], [0.009, 0.008], matIron, {
    embed: 0.012,
    radialSeg: 8,
    parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, 0], [0.013, 0.004], [0.016, 0.022], [0.015, 0.056], [0.018, 0.068], [0, 0.072]
  ], 10);
  const leverGrip = markNamedPart(makeMesh('lever_grip', gripGeo, matLeather));
  leverGrip.position.set(0.018, 0.092, 0.052);
  leverGrip.rotation.set(0.52, 0, -0.14);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.018, 10, 8);
  const leverPommel = makeMesh('lever_pommel', pommelGeo, matTrim);
  leverPommel.position.set(0.024, 0.148, 0.088);
  leverOffset.add(leverPommel);
  pommelGeo.dispose();

  // Asymmetric Storytelling Detail: Forged Key Hook + Warden Key on upper-left crossbar
  const hookGeo = makeTaperedTube([
    [0, 0.012, -0.012],
    [0, 0.008, 0.022],
    [0, -0.012, 0.032],
    [0, 0.002, 0.042]
  ], 0.007, 10, 6, { profile: 'round' });
  const keyHook = makeMesh('warden_key_hook', hookGeo, matIron);
  keyHook.position.set(-L.chainOffsetX * 0.52, L.barCenterY + 0.024, L.barFrontZ);
  mountGroup.add(keyHook);
  hookGeo.dispose();

  const keyBowGeo = new THREE.TorusGeometry(0.018, 0.0055, 8, 12);
  const keyBow = makeMesh('warden_key_bow', keyBowGeo, matTrim);
  keyBow.position.set(-L.chainOffsetX * 0.52, L.barCenterY - 0.002, L.barFrontZ + 0.030);
  keyBow.rotation.set(0.08, 0.22, -0.06);
  mountGroup.add(keyBow);
  keyBowGeo.dispose();

  makeStrutBetween('warden_key_shaft', [-L.chainOffsetX * 0.52, L.barCenterY - 0.016, L.barFrontZ + 0.030], [-L.chainOffsetX * 0.52 - 0.004, L.barCenterY - 0.092, L.barFrontZ + 0.034], [0.005, 0.0045], matTrim, {
    embed: 0.006,
    radialSeg: 6,
    parent: mountGroup
  });

  const keyBitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.018, 0.007, 0.002, 1, 2.4));
  const keyBit = makeMesh('warden_key_bit', keyBitGeo, matTrim);
  keyBit.position.set(-L.chainOffsetX * 0.52 + 0.009, L.barCenterY - 0.078, L.barFrontZ + 0.034);
  mountGroup.add(keyBit);
  keyBitGeo.dispose();

  // Helper to build a single chunky rounded-stadium iron chain link centered at [0,0,0]
  const buildStadiumLinkGeo = () => {
    const hwLink = (L.linkOuterW - L.rLinkWire * 2) * 0.5;
    const hhLink = L.linkInnerL * 0.5;
    const pts = [];
    const arcSteps = 4;
    for (let i = 0; i <= arcSteps; i++) {
      const a = (i / arcSteps) * Math.PI;
      pts.push([Math.cos(a) * hwLink, hhLink - hwLink + Math.sin(a) * hwLink, 0]);
    }
    for (let i = 0; i <= arcSteps; i++) {
      const a = Math.PI + (i / arcSteps) * Math.PI;
      pts.push([Math.cos(a) * hwLink, -hhLink + hwLink + Math.sin(a) * hwLink, 0]);
    }
    return makeTaperedTube(pts, L.rLinkWire, 14, 8, { profile: 'round', closed: true });
  };

  const linkGeo = buildStadiumLinkGeo();
  const bossGeo = makeLatheProfile([
    [0, -0.016], [0.034, -0.016], [0.036, 0.012], [0.026, 0.032], [0.018, 0.044], [0, 0.046]
  ], 12);
  const anchorRingGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 16);
  const swivelGeo = makeLatheProfile([
    [0, -0.024], [0.016, -0.022], [0.022, -0.006], [0.020, 0.012], [0.014, 0.022], [0, 0.024]
  ], 10);
  const weightBobGeo = makeLatheProfile([
    [0, -0.095], [0.018, -0.062], [0.042, -0.020], [0.040, 0.016], [0.024, 0.036], [0, 0.042]
  ], 12);

  // Shackle C-jaw arc geometry builder (half-ring from top [0, +R] around side to bottom [0, -R])
  const buildShackleJawGeo = (sideDir, startAng, endAng, rArc, rTube) => {
    const pts = [];
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = startAng + (endAng - startAng) * t;
      pts.push([Math.sin(a) * rArc * sideDir, Math.cos(a) * rArc, 0]);
    }
    return makeTaperedTube(pts, rTube, 12, 8, { profile: 'round' });
  };

  const chainPivots = {};

  // 4. Twin Articulated Hanging Iron Chains + Hinged Manacles or Weighted Rings
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const xPos = sgn * L.chainOffsetX;

    // Forged anchor eye-bolt boss on crossbar
    const boss = makeMesh(`anchor_boss_${sideTag}`, bossGeo, matIron);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(xPos, L.anchorY, L.barFrontZ - 0.008);
    mountGroup.add(boss);

    const anchorRing = markNamedPart(makeMesh(`anchor_ring_${sideTag}`, anchorRingGeo, matTrim));
    anchorRing.position.set(xPos, L.anchorY - L.rRing * 0.72, L.anchorZ);
    mountGroup.add(anchorRing);

    // Zeroed chain swing pivot at bottom contact of anchor ring
    const chainPivot = markNamedPart(mountPivotAtLocal(`chain_${sideTag}_pivot`, mountGroup, [xPos, L.anchorY - L.rRing * 1.62, L.anchorZ], {
      role: 'chain_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-30, 30], z: [-25, 25] },
      defaultOpenRatio: openAmount
    }));
    chainPivots[sideTag] = chainPivot;

    const chainOffset = makeOffsetGroup(chainPivot, `chain_${sideTag}_sway_offset`, {
      rot: [openAmount * 0.14, 0, sgn * openAmount * 0.12]
    });

    // Interlocking chain links
    for (let i = 0; i < linkCount; i++) {
      const linkMesh = makeMesh(`chain_${sideTag}_link_${i + 1}`, linkGeo, matIron);
      linkMesh.position.set(0, -(i * L.linkPitch + L.linkOuterH * 0.34), 0);
      const baseRotY = (i % 2) * (Math.PI * 0.5);
      const jitterY = (rand() - 0.5) * 0.08;
      const jitterZ = (rand() - 0.5) * 0.04;
      linkMesh.rotation.set(0, baseRotY + jitterY, jitterZ);
      chainOffset.add(linkMesh);
    }

    const bottomY = -(linkCount * L.linkPitch + L.linkOuterH * 0.18);

    // Swivel collar connecting last chain link to shackle or iron weight
    const swivel = makeMesh(`chain_${sideTag}_swivel`, swivelGeo, matTrim);
    swivel.position.set(0, bottomY, 0);
    chainOffset.add(swivel);

    if (hasManacles) {
      const shackleCenterY = bottomY - L.rShackle - 0.016;

      // Fixed outer C-cuff + leather lining
      const fixedJawGeo = buildShackleJawGeo(sgn, 0.0, Math.PI, L.rShackle, L.rShackleTube);
      const fixedJaw = markNamedPart(makeMesh(`shackle_${sideTag}_fixed_jaw`, fixedJawGeo, matIron));
      fixedJaw.position.set(0, shackleCenterY, 0);
      chainOffset.add(fixedJaw);
      fixedJawGeo.dispose();

      const padGeo = buildShackleJawGeo(sgn, 0.22, Math.PI - 0.22, L.rShackle - 0.008, 0.009);
      const padMesh = makeMesh(`shackle_${sideTag}_leather_pad`, padGeo, matLeather);
      padMesh.position.set(0, shackleCenterY, 0);
      chainOffset.add(padMesh);
      padGeo.dispose();

      // Forged hinge knuckle + brass pin at top-inner joint
      const hingeKnuckle = makeMesh(`shackle_${sideTag}_hinge_pin`, rivetGeo, matTrim);
      hingeKnuckle.position.set(0, shackleCenterY + L.rShackle, 0);
      hingeKnuckle.scale.set(1.25, 1.25, 1.65);
      chainOffset.add(hingeKnuckle);

      // Hinged opening jaw pivot at top knuckle
      const shacklePivot = markNamedPart(mountPivotAtLocal(`shackle_${sideTag}_pivot`, chainOffset, [0, shackleCenterY + L.rShackle, 0], {
        role: 'shackle_clasp',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: sgn > 0 ? [-75, 0] : [0, 75] },
        defaultOpenRatio: openAmount
      }));

      const shackleOffset = makeOffsetGroup(shacklePivot, `shackle_${sideTag}_open_offset`, {
        rot: [0, 0, -sgn * openAmount * 1.02]
      });

      const movingJawGeo = buildShackleJawGeo(-sgn, 0.0, Math.PI, L.rShackle, L.rShackleTube);
      const movingJaw = markNamedPart(makeMesh(`shackle_${sideTag}_moving_jaw`, movingJawGeo, matIron));
      movingJaw.position.set(0, -L.rShackle, 0);
      shackleOffset.add(movingJaw);
      movingJawGeo.dispose();

      // Clasp lock lug at bottom of moving jaw
      const claspLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.032, 0.026, 0.005, 1, 2.5));
      const claspLug = makeMesh(`shackle_${sideTag}_clasp_lug`, claspLugGeo, matTrim);
      claspLug.position.set(-sgn * 0.010, -L.rShackle * 2.0 - 0.004, 0);
      shackleOffset.add(claspLug);
      claspLugGeo.dispose();

      addSocket(sideTag === 'l' ? 'slot_1' : 'slot_2', chainOffset, [0, shackleCenterY, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
      });
    } else {
      // Heavy iron tether ring + counterweight plumb bob
      const endRing = makeMesh(`chain_${sideTag}_tether_ring`, anchorRingGeo, matIron);
      endRing.position.set(0, bottomY - L.rRing * 0.9, 0);
      chainOffset.add(endRing);

      const weightBob = markNamedPart(makeMesh(`chain_${sideTag}_weight`, weightBobGeo, matIron));
      weightBob.position.set(0, bottomY - L.rRing * 1.85, 0);
      chainOffset.add(weightBob);

      addSocket(sideTag === 'l' ? 'slot_1' : 'slot_2', chainOffset, [0, bottomY - L.rRing * 2.5, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
      });
    }
  }

  linkGeo.dispose();
  bossGeo.dispose();
  anchorRingGeo.dispose();
  swivelGeo.dispose();
  weightBobGeo.dispose();
  rivetGeo.dispose();

  // Top ledge stack socket
  addSocket('top_stack', mountGroup, [0, L.barCenterY + L.stoneH * 0.5 + 0.022, L.stoneD * 0.5 + 0.006], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical Colliders (1–6 total)
  addAutoCollider([stoneMesh, barMesh, lockMesh], {
    name: 'col_mount_plate',
    type: 'box',
    parentNode: mountGroup,
    layer: 'prop'
  });
  addAutoCollider(chainPivots.l, {
    name: 'col_chain_l',
    type: 'capsule',
    parentNode: chainPivots.l,
    layer: 'prop'
  });
  addAutoCollider(chainPivots.r, {
    name: 'col_chain_r',
    type: 'capsule',
    parentNode: chainPivots.r,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}