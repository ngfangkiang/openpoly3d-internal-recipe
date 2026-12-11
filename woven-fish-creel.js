// Asset: woven_fish_creel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan woven wicker angler's creel with hollow cavity, hinged drop-slot lid,
// leather straps, brass hardware, optional river trout catch, and glowing lantern charm.

export const meta = {
  id: 'woven_fish_creel',
  name: 'Woven Fish Creel',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'creel', 'basket', 'wicker', 'cozy', 'outdoor', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside woven creel cavity for freshly caught fish, bait jars, or small pickups',
    top_stack: 'Top of hinged wicker lid for resting bobbers, tackle tins, or small props',
    slot_1: 'Right-side brass D-ring clip for hanging a bobber, lure, or camp charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_willow',
      options: ['honey_willow', 'river_reed', 'weathered_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    creelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.74,
      step: 0.04
    },
    hasFreshCatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShoulderStrap: {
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
      label: 'Honey Willow Creel',
      values: { colorway: 'honey_willow', accentColor: '', creelWidth: 0.58, hasFreshCatch: true, hasShoulderStrap: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Reed Basket',
      values: { colorway: 'river_reed', accentColor: '', creelWidth: 0.44, hasFreshCatch: false, hasShoulderStrap: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cedar Catch Creel',
      values: { colorway: 'weathered_cedar', accentColor: '', creelWidth: 0.74, hasFreshCatch: true, hasShoulderStrap: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Twilight Firefly Creel',
      values: { colorway: 'river_reed', accentColor: '#FF9E2C', creelWidth: 0.62, hasFreshCatch: true, hasShoulderStrap: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Angler Field Basket',
      values: { colorway: 'honey_willow', accentColor: '#2F6FD6', creelWidth: 0.66, hasFreshCatch: false, hasShoulderStrap: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'wooden_tackle_box',
    'riverside_landing_net',
    'cork_bobber_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLoftSurface, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_willow', 'river_reed', 'weathered_cedar'], 'honey_willow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const creelWidth = clamp(options.creelWidth, 0.44, 0.74, 0.58);
  const hasFreshCatch = options.hasFreshCatch !== undefined ? Boolean(options.hasFreshCatch) : true;
  const hasShoulderStrap = options.hasShoulderStrap !== undefined ? Boolean(options.hasShoulderStrap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, creelWidth, hasFreshCatch, hasShoulderStrap, openAmount, nightMode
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
    honey_willow: {
      wicker: '#B9874E',
      wickerDark: '#875C30',
      leather: '#5E3922',
      brass: '#D4A24C',
      moss: '#4D7F42',
      fish: '#4C7A82',
      fishBelly: '#E7DFC8',
      glow: '#FF9E2C'
    },
    river_reed: {
      wicker: '#A69367',
      wickerDark: '#746646',
      leather: '#4E3828',
      brass: '#C99B52',
      moss: '#3E6E46',
      fish: '#5B8472',
      fishBelly: '#ECE6D4',
      glow: '#00E5FF'
    },
    weathered_cedar: {
      wicker: '#92603C',
      wickerDark: '#623D24',
      leather: '#3F2719',
      brass: '#DFAA4A',
      moss: '#446B38',
      fish: '#3D627A',
      fishBelly: '#E5DCC6',
      glow: '#FF6B4A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_willow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = creelWidth;
  const baseH = 0.34;
  const baseD = 0.34;
  const footH = 0.026;
  const wallT = 0.042;
  const cavityDepth = baseH * 0.76;
  const lidH = 0.068;
  const archH = 0.056;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - cavityDepth;
  const rRivet = 0.0085;
  const rRing = 0.026;
  const rHoop = 0.013;

  const L = strictLayout({
    baseW, baseH, baseD, footH, wallT, cavityDepth,
    lidH, archH, lidHingeY, lidHingeZ, cavityFloorY,
    rRivet, rRing, rHoop
  });

  const matWicker = makeMat('mat_creel_wicker', 'wood_natural', {
    color: pal.wicker,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matWickerDark = makeMat('mat_creel_wicker_dark', 'secondary_trim', {
    color: pal.wickerDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_creel_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_creel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_creel_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matFish = makeMat('mat_creel_fish', 'organic_skin', {
    color: pal.fish,
    roughness: 0.36,
    metalness: 0.12,
    microTexture: true,
    microKind: 'scales'
  });
  const matFishBelly = makeMat('mat_creel_fish_belly', 'primary_surface', {
    color: pal.fishBelly,
    roughness: 0.42,
    metalness: 0.06
  });
  const matDarkSlot = makeMat('mat_creel_slot_inner', 'stone_mineral', {
    color: '#2A1D12',
    roughness: 0.90,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_creel_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const matGlow = makeMat('mat_creel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_willow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_creel_wicker) matByName.mat_creel_wicker.color.set(p.wicker);
    if (matByName.mat_creel_wicker_dark) matByName.mat_creel_wicker_dark.color.set(p.wickerDark);
    if (matByName.mat_creel_leather) matByName.mat_creel_leather.color.set(p.leather);
    if (matByName.mat_creel_brass) matByName.mat_creel_brass.color.set(p.brass);
    if (matByName.mat_creel_moss) matByName.mat_creel_moss.color.set(p.moss);
    if (matByName.mat_creel_fish) matByName.mat_creel_fish.color.set(p.fish);
    if (matByName.mat_creel_fish_belly) matByName.mat_creel_fish_belly.color.set(p.fishBelly);
    if (matByName.mat_creel_glow) {
      matByName.mat_creel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_creel_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_creel_glow, gHex, 1.45);
    }
  });

  // 1. Hollow Woven Creel Body + Plinth + Corner Bumper Feet
  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.018, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('creel_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW * 0.94, L.footH * 0.85, L.baseD * 0.92, 0.008, 2, 2.4);
  const plinthMesh = markNamedPart(makeMesh('creel_base_plinth', plinthGeo, matWickerDark));
  plinthMesh.position.set(0, L.footH * 0.62, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.footH, 0.064, 0.010, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`creel_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLeather);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Horizontal Braided Wicker Hoops & Rolled Top Rim
  const makePerimeterLoop = (halfW, halfD, yPos) => {
    const c = 0.022;
    return [
      [-halfW + c, yPos, halfD],
      [halfW - c, yPos, halfD],
      [halfW, yPos, halfD - c],
      [halfW, yPos, -halfD + c],
      [halfW - c, yPos, -halfD],
      [-halfW + c, yPos, -halfD],
      [-halfW, yPos, -halfD + c],
      [-halfW, yPos, halfD - c]
    ];
  };

  for (const [hIdx, frac, radius, mat] of [
    [1, 0.14, L.rHoop * 1.12, matWickerDark],
    [2, 0.50, L.rHoop * 0.96, matWickerDark],
    [3, 0.86, L.rHoop * 1.05, matWickerDark],
    [4, 0.985, L.rHoop * 1.38, matWicker]
  ]) {
    const yHoop = L.footH + L.baseH * frac;
    const pts = makePerimeterLoop(L.baseW * 0.5 + 0.004, L.baseD * 0.5 + 0.004, yHoop);
    const hoopGeo = makeTaperedTube(pts, radius, 28, 8, { closed: true, profile: 'round' });
    const hoopMesh = makeMesh(hIdx === 4 ? 'creel_top_rim' : `creel_hoop_${hIdx}`, hoopGeo, mat);
    if (hIdx === 4) markNamedPart(hoopMesh);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();
  }

  // 3. Vertical Woven Wicker Stakes (Front, Back & Sides for 4-View Tactility)
  const stakeGeo = makeRoundedBox(0.018, L.baseH * 0.88, 0.014, 0.005, 1, 2.4);
  const frontStakeCount = Math.max(4, Math.round(L.baseW / 0.11));
  for (let i = 0; i < frontStakeCount; i++) {
    const u = frontStakeCount > 1 ? (i / (frontStakeCount - 1)) * 2 - 1 : 0;
    const sx = u * (L.baseW * 0.5 - 0.068);
    if (Math.abs(sx) < 0.055) continue;
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const stake = makeMesh(`creel_stake_${tag}_${i}`, stakeGeo, matWickerDark);
      stake.position.set(sx, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.005));
      stake.rotation.z = (rand() - 0.5) * 0.04;
      animGroup.add(stake);
    }
  }
  for (const sx of [-1, 1]) {
    for (const [sIdx, sz] of [[1, -0.075], [2, 0.075]]) {
      const sideStake = makeMesh(`creel_side_stake_${sx > 0 ? 'l' : 'r'}_${sIdx}`, stakeGeo, matWickerDark);
      sideStake.rotation.y = Math.PI * 0.5;
      sideStake.position.set(sx * (L.baseW * 0.5 + 0.005), L.footH + L.baseH * 0.5, sz);
      sideStake.rotation.x = (rand() - 0.5) * 0.04;
      animGroup.add(sideStake);
    }
  }
  stakeGeo.dispose();

  // 4. Front Leather Buckle Assembly, Brass Clasp & Angler Badge Decal
  const strapFrontGeo = makeRoundedBox(0.052, L.baseH * 0.72, 0.014, 0.004, 1, 2.5);
  const strapFront = markNamedPart(makeMesh('creel_front_strap', strapFrontGeo, matLeather));
  strapFront.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.008);
  animGroup.add(strapFront);
  strapFrontGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036, 0.032], [0.036, 0.032], [0.036, -0.032], [-0.036, -0.032]],
    0.014, 0.004,
    {
      axis: 'z',
      cornerRadius: 0.008,
      bevelSegments: 1,
      holes: [[[-0.020, 0.016], [0.020, 0.016], [0.020, -0.016], [-0.020, -0.016]]]
    }
  ));
  const buckleMesh = markNamedPart(makeMesh('creel_front_buckle', buckleGeo, matBrass));
  buckleMesh.position.set(0, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.018);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const claspStud = makeMesh('creel_clasp_stud', rivetGeo, matGlow, false);
  claspStud.scale.set(1.35, 1.35, 0.9);
  claspStud.position.set(0, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.024);
  animGroup.add(claspStud);

  for (const ry of [L.footH + L.baseH * 0.36, L.footH + L.baseH * 0.50]) {
    const rMesh = makeMesh(`creel_strap_rivet_${Math.round(ry * 100)}`, rivetGeo, matBrass);
    rMesh.position.set(0, ry, L.baseD * 0.5 + 0.015);
    animGroup.add(rMesh);
  }

  const matBadgeDecal = makeCanvasDecal('mat_creel_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EBD8B7';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.44, 34, 15, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62, h * 0.44);
    ctx2d.lineTo(w * 0.76, h * 0.30);
    ctx2d.lineTo(w * 0.76, h * 0.58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#4B2E19';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.33, h * 0.42, 4, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RIVER CREEL', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.14 });

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.068, 0.012, 0.005, 1, 2.6));
  const badgePlate = markNamedPart(makeMesh('creel_badge_plate', badgePlateGeo, matLeather));
  badgePlate.position.set(L.baseW * 0.25, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.010);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('creel_badge_decal', badgePlate, matBadgeDecal, [0.122, 0.056], {
    face: '+z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // 5. Back-3/4 Polish: Leather Belt-Loop Lumbar Pad & Rear Hinge Anchor Straps
  const lumbarPadGeo = makeRoundedBox(L.baseW * 0.46, L.baseH * 0.36, 0.018, 0.008, 2, 2.5);
  const lumbarPad = markNamedPart(makeMesh('creel_back_lumbar_pad', lumbarPadGeo, matLeather));
  lumbarPad.position.set(0, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.010);
  animGroup.add(lumbarPad);
  lumbarPadGeo.dispose();

  const backStrapGeo = makeRoundedBox(0.044, L.baseH * 0.42, 0.014, 0.004, 1, 2.5);
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const bStrap = makeMesh(`creel_back_hinge_strap_${bIdx}`, backStrapGeo, matLeather);
    bStrap.position.set(bx, L.footH + L.baseH * 0.78, -L.baseD * 0.5 - 0.009);
    animGroup.add(bStrap);

    const bRivet = makeMesh(`creel_back_rivet_${bIdx}`, rivetGeo, matBrass);
    bRivet.position.set(bx, L.footH + L.baseH * 0.66, -L.baseD * 0.5 - 0.016);
    animGroup.add(bRivet);
  }
  backStrapGeo.dispose();

  // 6. Interior Moss Bed & Optional Fresh River Trout Catch
  const linerGeo = makeRoundedBox(L.baseW - L.wallT * 2.25, 0.022, L.baseD - L.wallT * 2.25, 0.008, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('creel_interior_liner', linerGeo, matMoss));
  linerMesh.position.set(0, L.cavityFloorY + 0.010, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasFreshCatch) {
    const mossBedGeo = makeSmoothBlob(0.11, {
      wSeg: 10, hSeg: 7, amp: 0.10, freq: 3.2,
      scaleX: (L.baseW * 0.36) / 0.11, scaleY: 0.36, scaleZ: (L.baseD * 0.32) / 0.11, seed: 19
    });
    const mossBed = markNamedPart(makeMesh('creel_moss_bed', mossBedGeo, matMoss));
    mossBed.position.set(0, L.cavityFloorY + 0.046, 0);
    animGroup.add(mossBed);
    mossBedGeo.dispose();

    const fishLen = Math.min(0.28, L.baseW * 0.54);
    const fishBodyGeo = makeLoftSurface(
      [
        [-fishLen * 0.50, 0, 0],
        [-fishLen * 0.22, 0.006, 0],
        [fishLen * 0.08, 0.004, 0],
        [fishLen * 0.34, 0.0, 0],
        [fishLen * 0.50, 0.0, 0]
      ],
      [
        { t: 0.0, profile: 'circle', scaleX: 0.010, scaleY: 0.012 },
        { t: 0.28, profile: 'circle', scaleX: 0.032, scaleY: 0.044 },
        { t: 0.62, profile: 'circle', scaleX: 0.028, scaleY: 0.040 },
        { t: 0.85, profile: 'circle', scaleX: 0.015, scaleY: 0.022 },
        { t: 1.0, profile: 'circle', scaleX: 0.008, scaleY: 0.012 }
      ],
      { tubularSeg: 14, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const fishTailGeo = makeBeveledExtrude(
      [[0, 0.012], [0.056, 0.044], [0.036, 0.0], [0.056, -0.044], [0, -0.012]],
      0.008, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
    );
    const fishFinGeo = makeBeveledExtrude(
      [[-0.032, 0], [0.028, 0], [0.012, 0.028], [-0.018, 0.024]],
      0.007, 0.002, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
    );

    for (const [fIdx, fx, fy, fz, yaw, roll] of [
      [1, -0.035, L.cavityFloorY + 0.095, 0.034, 0.22, 0.28],
      [2, 0.032, L.cavityFloorY + 0.125, -0.038, Math.PI - 0.28, -0.24]
    ]) {
      const fishGrp = makeOffsetGroup(animGroup, `creel_trout_${fIdx}`, {
        pos: [fx, fy, fz],
        rot: [0.08, yaw, roll]
      });
      const body = makeMesh(`creel_trout_body_${fIdx}`, fishBodyGeo, matFish);
      fishGrp.add(body);
      const tail = makeMesh(`creel_trout_tail_${fIdx}`, fishTailGeo, matFishBelly);
      tail.position.set(fishLen * 0.44, 0, 0);
      fishGrp.add(tail);
      const fin = makeMesh(`creel_trout_fin_${fIdx}`, fishFinGeo, matFishBelly);
      fin.position.set(0.0, 0.034, 0);
      fishGrp.add(fin);
    }
    fishBodyGeo.dispose();
    fishTailGeo.dispose();
    fishFinGeo.dispose();
  }

  // 7. Hinged Vaulted Wicker Lid + Signature Fish-Drop Slot + Handle + Hasp
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.016, L.baseW + 0.008, L.lidH,
    L.baseD + 0.016, L.baseD + 0.008, L.archH,
    { hollow: true, wallThickness: 0.028 }
  );
  const lidMesh = markNamedPart(makeMesh('creel_lid', lidGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimPts = makePerimeterLoop(L.baseW * 0.5 + 0.012, L.baseD * 0.5 + 0.012, 0.010);
  const lidRimGeo = makeTaperedTube(lidRimPts, L.rHoop * 1.10, 26, 8, { closed: true, profile: 'round' });
  const lidRim = makeMesh('creel_lid_rim', lidRimGeo, matWickerDark);
  lidRim.position.set(0, 0, L.baseD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Signature Angler Fish-Drop Slot Frame on Top of Lid
  const slotW = Math.min(0.18, L.baseW * 0.34);
  const slotD = 0.072;
  const slotY = L.lidH + L.archH - 0.004;
  const slotZ = L.baseD * 0.50;

  const slotBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-slotW * 0.5 - 0.024, slotD * 0.5 + 0.020],
      [slotW * 0.5 + 0.024, slotD * 0.5 + 0.020],
      [slotW * 0.5 + 0.024, -slotD * 0.5 - 0.020],
      [-slotW * 0.5 - 0.024, -slotD * 0.5 - 0.020]
    ],
    0.018, 0.005,
    {
      axis: 'y',
      cornerRadius: 0.016,
      bevelSegments: 1,
      holes: [[
        [-slotW * 0.5, slotD * 0.5],
        [slotW * 0.5, slotD * 0.5],
        [slotW * 0.5, -slotD * 0.5],
        [-slotW * 0.5, -slotD * 0.5]
      ]]
    }
  ));
  const slotBezel = markNamedPart(makeMesh('creel_drop_slot_frame', slotBezelGeo, matLeather));
  slotBezel.position.set(0, slotY + 0.006, slotZ);
  lidOffset.add(slotBezel);
  slotBezelGeo.dispose();

  const slotDarkGeo = makeRoundedBox(slotW * 0.96, 0.008, slotD * 0.94, 0.003, 1, 2.4);
  const slotDark = makeMesh('creel_drop_slot_opening', slotDarkGeo, matDarkSlot);
  slotDark.position.set(0, slotY + 0.004, slotZ);
  lidOffset.add(slotDark);
  slotDarkGeo.dispose();

  // Leather Lid Hinge Straps + Front Hasp Tab
  const lidStrapGeo = makeRoundedBox(0.044, 0.014, L.baseD * 0.34, 0.004, 1, 2.5);
  const hingePinGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.056, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const lStrap = makeMesh(`creel_lid_hinge_strap_${hIdx}`, lidStrapGeo, matLeather);
    lStrap.position.set(hx, L.lidH + L.archH * 0.45, L.baseD * 0.16);
    lStrap.rotation.x = -0.24;
    lidOffset.add(lStrap);

    const hPin = makeMesh(`creel_hinge_pin_${hIdx}`, hingePinGeo, matBrass);
    hPin.position.set(hx, 0, -0.006);
    lidOffset.add(hPin);
  }
  lidStrapGeo.dispose();
  hingePinGeo.dispose();

  const haspGeo = makeRoundedBox(0.044, 0.088, 0.014, 0.004, 1, 2.5);
  const hasp = markNamedPart(makeMesh('creel_lid_hasp', haspGeo, matLeather));
  hasp.position.set(0, -0.016, L.baseD + 0.014);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspTip = makeMesh('creel_lid_hasp_tip', rivetGeo, matBrass);
  haspTip.position.set(0, -0.044, L.baseD + 0.021);
  lidOffset.add(haspTip);

  // 8. Side Brass D-Rings, Optional Draped Shoulder Strap & Glowing Firefly Lantern Charm
  const dRingGeo = new THREE.TorusGeometry(L.rRing, 0.0065, 8, 14);
  const tabGeo = makeRoundedBox(0.016, 0.068, 0.044, 0.004, 1, 2.5);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const tab = makeMesh(`creel_side_tab_${sideTag}`, tabGeo, matLeather);
    tab.position.set(sx * (L.baseW * 0.5 + 0.010), L.footH + L.baseH * 0.76, 0);
    animGroup.add(tab);

    const dRing = markNamedPart(makeMesh(`creel_dring_${sideTag}`, dRingGeo, matBrass));
    dRing.rotation.y = Math.PI * 0.5;
    dRing.position.set(sx * (L.baseW * 0.5 + 0.026), L.footH + L.baseH * 0.72, 0);
    animGroup.add(dRing);

    const sideRivet = makeMesh(`creel_side_rivet_${sideTag}`, rivetGeo, matBrass);
    sideRivet.position.set(sx * (L.baseW * 0.5 + 0.018), L.footH + L.baseH * 0.80, 0);
    animGroup.add(sideRivet);
  }
  dRingGeo.dispose();
  tabGeo.dispose();

  if (hasShoulderStrap) {
    // Draped shoulder strap sweeping cleanly forward & low around the base (zero lid hinge interference)
    const strapPts = [
      [-L.baseW * 0.5 - 0.026, L.footH + L.baseH * 0.70, 0.0],
      [-L.baseW * 0.5 - 0.075, L.footH + L.baseH * 0.34, 0.095],
      [-L.baseW * 0.34, L.footH + 0.022, L.baseD * 0.5 + 0.115],
      [0.0, L.footH + 0.016, L.baseD * 0.5 + 0.145],
      [L.baseW * 0.34, L.footH + 0.022, L.baseD * 0.5 + 0.115],
      [L.baseW * 0.5 + 0.075, L.footH + L.baseH * 0.34, 0.095],
      [L.baseW * 0.5 + 0.026, L.footH + L.baseH * 0.70, 0.0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.018, 32, 8, {
      profile: 'strap',
      aspect: 0.32,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const shoulderStrap = markNamedPart(makeMesh('creel_shoulder_strap', strapGeo, matLeather));
    animGroup.add(shoulderStrap);
    strapGeo.dispose();

    // Hanging Firefly Lantern Charm on Right (+X) D-Ring (Asymmetric Hero Accent)
    const charmX = L.baseW * 0.5 + 0.036;
    const charmTopY = L.footH + L.baseH * 0.69;
    const charmCenterY = charmTopY - 0.078;

    const charmStem = makeStrutBetween(
      'creel_charm_cord',
      [L.baseW * 0.5 + 0.026, charmTopY, 0],
      [charmX, charmCenterY + 0.032, 0.012],
      0.0045,
      matBrass,
      { embed: 0.008, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(charmStem);

    const capGeo = new THREE.CylinderGeometry(0.022, 0.028, 0.016, 10);
    const charmCapTop = makeMesh('creel_charm_cap_top', capGeo, matBrass);
    charmCapTop.position.set(charmX, charmCenterY + 0.028, 0.012);
    animGroup.add(charmCapTop);

    const charmCapBot = makeMesh('creel_charm_cap_bot', capGeo, matBrass);
    charmCapBot.position.set(charmX, charmCenterY - 0.028, 0.012);
    animGroup.add(charmCapBot);
    capGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.023, 0.023, 0.044, 10);
    const charmGlass = makeMesh('creel_charm_glass', glassGeo, matGlass, false);
    charmGlass.position.set(charmX, charmCenterY, 0.012);
    animGroup.add(charmGlass);
    glassGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(0.013, 10, 8);
    const charmCore = markNamedPart(makeMesh('creel_charm_firefly_core', coreGeo, matGlow, false));
    charmCore.position.set(charmX, charmCenterY, 0.012);
    animGroup.add(charmCore);
    coreGeo.dispose();
  }
  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.036, L.footH + L.baseH * 0.72, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_creel_body',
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