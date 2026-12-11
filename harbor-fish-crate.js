// Asset: harbor_fish_crate | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Slatted wooden harbor fish crate with hinged lid, crushed ice, sculpted catch, rope handles, and side storm lantern.

export const meta = {
  id: 'harbor_fish_crate',
  name: 'Harbor Fish Crate',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['harbor', 'fishing', 'crate', 'fish', 'dock', 'cozy', 'maritime', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate ice cavity for extra catch, bait buckets, or small maritime pickups',
    top_stack: 'Top center of slatted lid for stacking smaller crates, rope coils, or lanterns',
    slot_1: 'Secondary interior left ice pocket for a prized fish or bottle pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_pine',
      options: ['weathered_pine', 'harbor_blue', 'cedar_market']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasFreshCatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fresh Pier Catch',
      values: { colorway: 'weathered_pine', accentColor: '', crateWidth: 0.94, hasFreshCatch: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Bait Box',
      values: { colorway: 'harbor_blue', accentColor: '', crateWidth: 0.72, hasFreshCatch: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Market Haul',
      values: { colorway: 'cedar_market', accentColor: '', crateWidth: 1.22, hasFreshCatch: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Dock Lantern',
      values: { colorway: 'harbor_blue', accentColor: '#FF9E2C', crateWidth: 0.98, hasFreshCatch: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Crate',
      values: { colorway: 'cedar_market', accentColor: '#00E5FF', crateWidth: 1.10, hasFreshCatch: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'cozy_fishing_rod_rack',
    'wooden_bait_bucket',
    'pier_oil_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLoftSurface, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_pine', 'harbor_blue', 'cedar_market'], 'weathered_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.22, 0.94);
  const hasFreshCatch = options.hasFreshCatch !== undefined ? Boolean(options.hasFreshCatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasFreshCatch, openAmount, nightMode, scale: scaleVal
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
    weathered_pine: {
      wood: '#A67A4E', trim: '#785230', iron: '#3A424D', brass: '#D4A24C',
      rope: '#C9B182', fish: '#4E7EA3', belly: '#DCE8F0', glow: '#FF9E2C', tagBg: '#2C3B48'
    },
    harbor_blue: {
      wood: '#5C7E96', trim: '#3D566B', iron: '#343B45', brass: '#DCA84E',
      rope: '#D2BC90', fish: '#3D6F99', belly: '#E4EEF5', glow: '#FF9E2C', tagBg: '#223344'
    },
    cedar_market: {
      wood: '#945B37', trim: '#663B22', iron: '#3E3936', brass: '#E2B252',
      rope: '#C5AA7A', fish: '#5A859E', belly: '#E6ECEF', glow: '#FFAE42', tagBg: '#3D2719'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.58 * S;
  const skidH = 0.048 * S;
  const wallT = 0.048 * S;
  const lidThick = 0.036 * S;
  const lidRailH = 0.028 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2.2;
  const innerD = baseD - wallT * 2.2;
  const rRivet = 0.011 * S;
  const rRope = 0.014 * S;
  const rLantern = 0.052 * S;
  const rFishEye = 0.011 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, lidThick, lidRailH,
    lidHingeY, lidHingeZ, innerW, innerD, rRivet, rRope, rLantern, rFishEye
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matIce = makeMat('mat_crushed_ice', 'stone_mineral', {
    color: '#D8F1FA', roughness: 0.14, metalness: 0.05,
    clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matFish = makeMat('mat_fish_body', 'organic_skin', {
    color: pal.fish, roughness: 0.22, metalness: 0.32,
    clearcoat: 0.55, clearcoatRoughness: 0.14,
    microTexture: true, microKind: 'scales'
  });
  const matFishFin = makeMat('mat_fish_fin', 'organic_skin', {
    color: pal.belly, roughness: 0.34, metalness: 0.12
  });
  const matFishEye = makeMat('mat_fish_eye', 'organic_skin', {
    color: '#182028', roughness: 0.10, metalness: 0.15
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#CFEAF5', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_fish_body) matByName.mat_fish_body.color.set(p.fish);
    if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.belly);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Pallet Runner Skids (floor contact y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.96, L.skidH, 0.088 * S, 0.012 * S, 2, 2.4));
  for (const [idx, sz] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${idx + 1}`, skidGeo, matTrim));
    skid.position.set(0, L.skidH * 0.5, sz * (L.baseD * 0.5 - 0.072 * S));
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Primary Hollow Crate Body (upward-opening cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_shell', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Exterior Horizontal Planks (proud of base shell for crisp slat relief)
  const frontSlatGeo = makeRoundedBox(L.baseW - 0.055 * S, 0.095 * S, 0.018 * S, 0.006 * S, 2, 2.4);
  const sideSlatGeo = makeRoundedBox(0.018 * S, 0.095 * S, L.baseD - 0.055 * S, 0.006 * S, 2, 2.4);
  const slatYLevels = [0.20, 0.50, 0.80];

  for (const [rowIdx, frac] of slatYLevels.entries()) {
    const sy = L.skidH + L.baseH * frac;
    for (const sz of [-1, 1]) {
      const plank = makeMesh(`crate_plank_${sz > 0 ? 'f' : 'b'}_${rowIdx + 1}`, frontSlatGeo, matWood);
      plank.position.set(0, sy, sz * (L.baseD * 0.5 + 0.006 * S));
      plank.rotation.z = (rand() - 0.5) * 0.022;
      animGroup.add(plank);
    }
    for (const sx of [-1, 1]) {
      const sidePlank = makeMesh(`crate_plank_${sx > 0 ? 'l' : 'r'}_${rowIdx + 1}`, sideSlatGeo, matWood);
      sidePlank.position.set(sx * (L.baseW * 0.5 + 0.006 * S), sy, 0);
      sidePlank.rotation.x = (rand() - 0.5) * 0.022;
      animGroup.add(sidePlank);
    }
  }
  frontSlatGeo.dispose();
  sideSlatGeo.dispose();

  // 4. Corner Battens, Forged Iron Brackets & 1.5x Brass Rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.012 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - 0.008 * S);
      const cz = sz * (L.baseD * 0.5 - 0.008 * S);

      const post = makeMesh(`crate_corner_post_${tag}`, cornerPostGeo, matTrim);
      post.position.set(cx, L.skidH + L.baseH * 0.5, cz);
      animGroup.add(post);

      for (const [bIdx, bFrac] of [0.14, 0.86].entries()) {
        const bracket = makeMesh(`crate_corner_bracket_${tag}_${bIdx + 1}`, bracketGeo, matIron);
        bracket.position.set(cx, L.skidH + L.baseH * bFrac, cz);
        animGroup.add(bracket);

        const rivet = makeMesh(`crate_rivet_${tag}_${bIdx + 1}`, rivetGeo, matBrass);
        rivet.position.set(cx + sx * 0.004 * S, L.skidH + L.baseH * bFrac, cz + sz * 0.036 * S);
        animGroup.add(rivet);
      }
    }
  }
  cornerPostGeo.dispose();
  bracketGeo.dispose();

  // 5. Braided Hemp Rope Carry Handles (left & right flanks)
  const grommetGeo = new THREE.TorusGeometry(0.022 * S, 0.008 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.baseW * 0.5 + 0.012 * S);
    const ropeY = L.skidH + L.baseH * 0.56;
    const ropeSpanZ = 0.11 * S;

    for (const [gIdx, gz] of [-ropeSpanZ, ropeSpanZ].entries()) {
      const grommet = makeMesh(`crate_rope_grommet_${sideTag}_${gIdx + 1}`, grommetGeo, matBrass);
      grommet.rotation.y = Math.PI * 0.5;
      grommet.position.set(wallX, ropeY, gz);
      animGroup.add(grommet);
    }

    const ropePts = [
      [wallX - sx * 0.014 * S, ropeY, -ropeSpanZ],
      [wallX + sx * 0.042 * S, ropeY - 0.032 * S, -ropeSpanZ * 0.55],
      [wallX + sx * 0.056 * S, ropeY - 0.052 * S, 0],
      [wallX + sx * 0.042 * S, ropeY - 0.032 * S, ropeSpanZ * 0.55],
      [wallX - sx * 0.014 * S, ropeY, ropeSpanZ]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 14, 8, { profile: 'round' });
    const ropeHandle = markNamedPart(makeMesh(`crate_rope_handle_${sideTag}`, ropeGeo, matRope));
    animGroup.add(ropeHandle);
    ropeGeo.dispose();
  }
  grommetGeo.dispose();

  // 6. Front Catch Plate & Harbor Stencil Decal
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S], [0.038 * S, -0.042 * S], [0, -0.058 * S], [-0.038 * S, -0.042 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('crate_front_catch', catchGeo, matBrass));
  catchPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  const catchLoop = makeMesh('crate_catch_loop', new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12), matIron);
  catchLoop.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(catchLoop);

  const matFrontStencil = makeCanvasDecal('mat_harbor_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#E6D5B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F4E8D1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH CATCH', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PIER 07  •  HARBOR', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.04 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [Math.min(L.baseW * 0.52, 0.44 * S), 0.16 * S], {
    face: '+z',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.020 * S,
    parent: animGroup
  });

  // 7. Rear Forged Iron Hinge Straps & Knuckles (back_34 detail)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.064 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeXs = [-L.baseW * 0.30, L.baseW * 0.30];

  for (const [hIdx, hx] of hingeXs.entries()) {
    const strap = makeMesh(`crate_rear_hinge_strap_${hIdx + 1}`, rearStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.072 * S, L.lidHingeZ - 0.014 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`crate_hinge_knuckle_${hIdx + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  rearStrapGeo.dispose();
  knuckleGeo.dispose();

  // 8. Asymmetric Hero Accent: Side-Mounted Brass Harbor Storm Lantern (clear of lid sweep!)
  const lanternX = -L.baseW * 0.5 - 0.088 * S;
  const lanternTopY = L.skidH + L.baseH * 0.76;
  const lanternZ = L.baseD * 0.24;

  const hookArm = makeStrutBetween(
    'lantern_wall_bracket',
    [-L.baseW * 0.5 + 0.012 * S, lanternTopY, lanternZ],
    [lanternX, lanternTopY, lanternZ],
    0.012 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(hookArm);

  const hookBrace = makeStrutBetween(
    'lantern_wall_brace',
    [-L.baseW * 0.5 + 0.012 * S, lanternTopY - 0.075 * S, lanternZ],
    [lanternX + 0.025 * S, lanternTopY - 0.004 * S, lanternZ],
    0.009 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );
  void hookBrace;

  const lanternGroup = markNamedPart(makeGroup('harbor_storm_lantern'));
  lanternGroup.position.set(lanternX, lanternTopY - 0.095 * S, lanternZ);
  animGroup.add(lanternGroup);

  const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLantern * 1.9, 0.028 * S, L.rLantern * 1.9, 0.008 * S, 1, 2.5));
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(0, 0.068 * S, 0);
  lanternGroup.add(lanternCap);

  const lanternBase = makeMesh('lantern_base', lanternCapGeo, matBrass);
  lanternBase.position.set(0, -0.068 * S, 0);
  lanternGroup.add(lanternBase);
  lanternCapGeo.dispose();

  const lanternRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 10), matIron);
  lanternRing.position.set(0, 0.092 * S, 0);
  lanternGroup.add(lanternRing);

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.72, 0.115 * S, 12, 1, false);
  const lanternGlass = makeMesh('lantern_glass_sleeve', lanternGlassGeo, matGlass, false);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = new THREE.OctahedronGeometry(0.024 * S, 1);
  const lanternCore = makeMesh('lantern_wick_core', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(0, -0.008 * S, 0);
  lanternGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  for (let gIdx = 0; gIdx < 3; gIdx++) {
    const ang = (gIdx / 3) * Math.PI * 2 + 0.4;
    const gx = Math.cos(ang) * L.rLantern * 0.86;
    const gz = Math.sin(ang) * L.rLantern * 0.86;
    makeStrutBetween(
      `lantern_guard_${gIdx + 1}`,
      [gx, -0.062 * S, gz],
      [gx, 0.062 * S, gz],
      0.004 * S,
      matIron,
      { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup }
    );
  }

  // 9. Interior Crushed Ice & Sculpted Stylized Harbor Fish (structure knob)
  if (hasFreshCatch) {
    const iceBedGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4,
      scaleX: 1.28, scaleY: 0.32, scaleZ: (L.innerD / L.innerW) * 1.18, seed: 19
    });
    const iceBed = markNamedPart(makeMesh('crate_crushed_ice_bed', iceBedGeo, matIce));
    iceBed.position.set(0, L.skidH + L.baseH * 0.56, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const iceChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)));
    const iceOffsets = [
      [-0.32, 0.04, 0.24], [0.28, 0.05, 0.22], [-0.14, 0.06, -0.25],
      [0.34, 0.04, -0.18], [-0.36, 0.03, -0.12], [0.06, 0.06, 0.28]
    ];
    for (const [cIdx, [ix, iy, iz]] of iceOffsets.entries()) {
      const chunk = makeMesh(`crate_ice_chunk_${cIdx + 1}`, iceChunkGeo, matIce);
      chunk.position.set(ix * L.innerW, L.skidH + L.baseH * 0.68 + iy * S, iz * L.innerD);
      chunk.rotation.set(0.5 * cIdx, 0.9 * cIdx, 0.3 * cIdx);
      animGroup.add(chunk);
    }
    iceChunkGeo.dispose();

    // Sculpted Harbor Fish Geometry (reused across 4 nestled fish)
    const fishLen = Math.min(L.innerW * 0.52, 0.42 * S);
    const fishBodyGeo = makeLoftSurface(
      [
        [0, 0, -fishLen * 0.50],
        [0.012 * S, 0.004 * S, -fishLen * 0.18],
        [-0.008 * S, 0.006 * S, fishLen * 0.16],
        [0, 0, fishLen * 0.50]
      ],
      [
        { t: 0.00, profile: 'circle', scaleX: 0.014 * S, scaleY: 0.022 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.038 * S, scaleY: 0.064 * S },
        { t: 0.62, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.072 * S },
        { t: 0.88, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.048 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.010 * S, scaleY: 0.016 * S }
      ],
      { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );

    const tailFinGeo = makeBeveledExtrude(
      [[0, 0.014 * S], [-0.088 * S, 0.072 * S], [-0.056 * S, 0], [-0.088 * S, -0.072 * S], [0, -0.014 * S]],
      0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    );
    const dorsalFinGeo = makeBeveledExtrude(
      [[-0.075 * S, 0], [-0.015 * S, 0.046 * S], [0.065 * S, 0.028 * S], [0.080 * S, 0]],
      0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const fishEyeGeo = new THREE.SphereGeometry(L.rFishEye, 8, 6);

    const fishPlacements = [
      { x: -0.18 * L.innerW, y: L.skidH + L.baseH * 0.74, z: 0.14 * L.innerD, rotY: 1.15, rotZ: 0.22, rotX: -0.08 },
      { x: 0.16 * L.innerW, y: L.skidH + L.baseH * 0.76, z: 0.04 * L.innerD, rotY: -1.32, rotZ: -0.26, rotX: 0.06 },
      { x: -0.06 * L.innerW, y: L.skidH + L.baseH * 0.78, z: -0.15 * L.innerD, rotY: 1.62, rotZ: 0.18, rotX: 0.05 },
      { x: 0.22 * L.innerW, y: L.skidH + L.baseH * 0.73, z: -0.18 * L.innerD, rotY: -0.95, rotZ: -0.18, rotX: -0.06 }
    ];

    for (const [fIdx, fp] of fishPlacements.entries()) {
      const fishGrp = markNamedPart(makeGroup(`harbor_fish_${fIdx + 1}`));
      fishGrp.position.set(fp.x, fp.y, fp.z);
      fishGrp.rotation.set(fp.rotX, fp.rotY, fp.rotZ);
      animGroup.add(fishGrp);

      const body = makeMesh(`harbor_fish_body_${fIdx + 1}`, fishBodyGeo, matFish);
      fishGrp.add(body);

      const tail = makeMesh(`harbor_fish_tail_${fIdx + 1}`, tailFinGeo, matFishFin);
      tail.position.set(0, 0, -fishLen * 0.47);
      fishGrp.add(tail);

      const dorsal = makeMesh(`harbor_fish_dorsal_${fIdx + 1}`, dorsalFinGeo, matFishFin);
      dorsal.position.set(0, 0.054 * S, 0.015 * S);
      fishGrp.add(dorsal);

      for (const esx of [-1, 1]) {
        const eye = makeMesh(`harbor_fish_eye_${fIdx + 1}_${esx > 0 ? 'l' : 'r'}`, fishEyeGeo, matFishEye);
        eye.position.set(esx * 0.032 * S, 0.018 * S, fishLen * 0.32);
        fishGrp.add(eye);
      }
    }

    fishBodyGeo.dispose();
    tailFinGeo.dispose();
    dorsalFinGeo.dispose();
    fishEyeGeo.dispose();
  }

  // 10. Articulated Hinged Slatted Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Under-lid perimeter cleats (stepped cleanly below top slats, zero Z-fighting)
  const lidEndCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.lidRailH, L.baseD * 0.94, 0.008 * S, 1, 2.5));
  for (const [cIdx, sx] of [-1, 1].entries()) {
    const cleat = makeMesh(`crate_lid_cleat_${cIdx + 1}`, lidEndCleatGeo, matTrim);
    cleat.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.lidRailH * 0.5, L.baseD * 0.5);
    lidOffset.add(cleat);
  }
  lidEndCleatGeo.dispose();

  // 3 Chamfered Top Slats (with breathing gaps + top_down stencil on center slat)
  const lidSlatD = (L.baseD - 0.044 * S) / 3;
  const lidSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, L.lidThick, lidSlatD, 0.008 * S, 2, 2.4));
  let centerLidSlat = null;

  for (let i = 0; i < 3; i++) {
    const slatZ = 0.012 * S + lidSlatD * 0.5 + i * (lidSlatD + 0.010 * S);
    const slat = markNamedPart(makeMesh(`crate_lid_slat_${i + 1}`, lidSlatGeo, matWood));
    slat.position.set(0, L.lidRailH + L.lidThick * 0.5, slatZ);
    lidOffset.add(slat);
    if (i === 1) centerLidSlat = slat;
  }
  lidSlatGeo.dispose();

  // Top-Down Stencil Decal on Center Lid Slat
  const matTopStencil = makeCanvasDecal('mat_lid_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2A1A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2A1A';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP ON ICE • DOCK 07', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.02 });

  if (centerLidSlat) {
    mountSurfaceDecal('crate_lid_top_stencil', centerLidSlat, matTopStencil, [Math.min(L.baseW * 0.58, 0.48 * S), lidSlatD * 0.68], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  // Lid Iron Hinge Straps + Rivets + Front Brass Hasp
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, L.baseD * 0.88, 0.004 * S, 1, 2.8));
  for (const [sIdx, hx] of hingeXs.entries()) {
    const topStrap = makeMesh(`crate_lid_strap_${sIdx + 1}`, lidStrapGeo, matIron);
    topStrap.position.set(hx, L.lidRailH + L.lidThick + 0.006 * S, L.baseD * 0.45);
    lidOffset.add(topStrap);

    for (const [rIdx, rz] of [0.16, 0.50, 0.82].entries()) {
      const rvt = makeMesh(`crate_lid_rivet_${sIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rvt.position.set(hx, L.lidRailH + L.lidThick + 0.015 * S, L.baseD * rz);
      lidOffset.add(rvt);
    }
  }
  lidStrapGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.088 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, L.lidRailH - 0.024 * S, L.baseD + 0.016 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 11. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.skidH + L.baseH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidRailH + L.lidThick + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_harbor_fish_crate',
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