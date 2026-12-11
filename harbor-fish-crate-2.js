// Asset: harbor_fish_crate | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Openable slatted harbor fish crate with crushed ice, stylized catch, hemp handles, and brass dock lantern.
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
    interior_socket: 'Inside crate cavity for fish, ice packs, or maritime loot pickups',
    top_stack: 'Top center of slatted lid for stacking tackle boxes, coils, or small crates',
    slot_1: 'Left exterior side mount for hanging a gaff hook, landing net, or bucket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_pine',
      options: ['weathered_pine', 'nautical_blue', 'cedar_dock']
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
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    catchFill: {
      type: 'select',
      group: 'structure',
      default: 'full_catch',
      options: ['full_catch', 'ice_only', 'empty']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Harbor Catch Crate',
      values: { colorway: 'weathered_pine', accentColor: '', crateWidth: 0.96, catchFill: 'full_catch', openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Empty Crate',
      values: { colorway: 'cedar_dock', accentColor: '', crateWidth: 0.72, catchFill: 'empty', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pier Hauler',
      values: { colorway: 'nautical_blue', accentColor: '', crateWidth: 1.24, catchFill: 'full_catch', openAmount: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pier Lantern Crate',
      values: { colorway: 'nautical_blue', accentColor: '#FF9E2C', crateWidth: 1.00, catchFill: 'full_catch', openAmount: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Chilled Ice Crate',
      values: { colorway: 'cedar_dock', accentColor: '#00E5FF', crateWidth: 1.12, catchFill: 'ice_only', openAmount: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'coiled_harbor_rope',
    'dockside_tackle_box',
    'brass_harbor_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_pine', 'nautical_blue', 'cedar_dock'], 'weathered_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.24, 0.96);
  const catchFill = pick(options.catchFill, ['full_catch', 'ice_only', 'empty'], 'full_catch');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, catchFill, openAmount, nightMode, scale: scaleVal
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
      wood: '#A67C52', trim: '#6E4C2E', iron: '#3A424D', brass: '#D4A24C',
      rope: '#C9B38C', fishA: '#4E7FA8', fishB: '#D97B59', glow: '#FF9E2C',
      stencilBg: '#2C3A47', stencilInk: '#F4E8D1'
    },
    nautical_blue: {
      wood: '#5A7B96', trim: '#384F63', iron: '#343B44', brass: '#E0AE4F',
      rope: '#D4C29E', fishA: '#6898BA', fishB: '#E28C5A', glow: '#FF9E2C',
      stencilBg: '#1F2F3D', stencilInk: '#FFF5E1'
    },
    cedar_dock: {
      wood: '#945B38', trim: '#5C351E', iron: '#3D3B3A', brass: '#D8A44A',
      rope: '#C4AD84', fishA: '#55849E', fishB: '#CC6B4E', glow: '#FFAE42',
      stencilBg: '#3D2518', stencilInk: '#F7E7CE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.58 * S;
  const skidH = 0.046 * S;
  const wallT = 0.048 * S;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidThick = 0.042 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const slatOut = 0.012 * S;
  const lanternX = baseW * 0.5 + 0.145 * S;
  const lanternY = skidH + baseH * 0.62;
  const lanternZ = baseD * 0.18;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, innerW, innerD,
    lidThick, lidHingeY, lidHingeZ, slatOut, lanternX, lanternY, lanternZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_harbor_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matIceBed = makeMat('mat_ice_bed', 'stone_mineral', {
    color: '#CFEAF5', roughness: 0.24, metalness: 0.04
  });
  const matIceCube = makeMat('mat_ice_cube', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
  });
  const matFishA = makeMat('mat_fish_mackerel', 'organic_skin', {
    color: pal.fishA, roughness: 0.32, metalness: 0.18, microKind: 'scales'
  });
  const matFishB = makeMat('mat_fish_snapper', 'organic_skin', {
    color: pal.fishB, roughness: 0.34, metalness: 0.14, microKind: 'scales'
  });
  const matFishEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1A2029', roughness: 0.10, metalness: 0.12
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#E6F4FA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_harbor_rope) matByName.mat_harbor_rope.color.set(p.rope);
    if (matByName.mat_fish_mackerel) matByName.mat_fish_mackerel.color.set(p.fishA);
    if (matByName.mat_fish_snapper) matByName.mat_fish_snapper.color.set(p.fishB);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Hollow Crate Tub + Bottom Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.80, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_tub', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = makeRoundedBox(0.088 * S, L.skidH, L.baseD - 0.03 * S, 0.012 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
    skid.position.set(sx * (L.baseW * 0.5 - 0.105 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Exterior Horizontal Slat Planks (Front, Back, Left, Right)
  const plankH = (L.baseH - 0.056 * S) / 3;
  const frontPlankGeo = makeRoundedBox(L.baseW - 0.092 * S, plankH * 0.86, 0.020 * S, 0.006 * S, 2, smoothVal);
  const sidePlankGeo = makeRoundedBox(0.020 * S, plankH * 0.86, L.baseD - 0.092 * S, 0.006 * S, 2, smoothVal);
  let centerFrontPlank = null;
  let centerBackPlank = null;

  for (let row = 0; row < 3; row++) {
    const py = L.skidH + 0.042 * S + (row + 0.5) * ((L.baseH - 0.084 * S) / 3);
    for (const sz of [-1, 1]) {
      const plank = makeMesh(`crate_slat_${sz > 0 ? 'f' : 'b'}_${row + 1}`, frontPlankGeo, matWood);
      plank.position.set(0, py, sz * (L.baseD * 0.5 + L.slatOut * 0.6));
      plank.rotation.z = (rand() - 0.5) * 0.016;
      animGroup.add(plank);
      if (row === 1 && sz === 1) centerFrontPlank = plank;
      if (row === 1 && sz === -1) centerBackPlank = plank;
    }
    for (const sx of [-1, 1]) {
      const sPlank = makeMesh(`crate_slat_${sx > 0 ? 'l' : 'r'}_${row + 1}`, sidePlankGeo, matWood);
      sPlank.position.set(sx * (L.baseW * 0.5 + L.slatOut * 0.6), py, 0);
      sPlank.rotation.x = (rand() - 0.5) * 0.016;
      animGroup.add(sPlank);
    }
  }
  frontPlankGeo.dispose();
  sidePlankGeo.dispose();

  // 3. Corner Timber Posts, Forged Iron Corner Brackets & 1.5x Brass Rivets
  const postGeo = makeRoundedBox(0.058 * S, L.baseH + 0.008 * S, 0.058 * S, 0.010 * S, 2, smoothVal);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.072 * S, 0.009 * S, 1, 3.0));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - 0.012 * S);
      const cz = sz * (L.baseD * 0.5 - 0.012 * S);

      const post = makeMesh(`crate_post_${tag}`, postGeo, matTrim);
      post.position.set(cx, L.skidH + L.baseH * 0.5, cz);
      animGroup.add(post);

      for (const [bTag, by] of [['bot', L.skidH + 0.044 * S], ['top', L.lidHingeY - 0.042 * S]]) {
        const brk = makeMesh(`crate_bracket_${tag}_${bTag}`, bracketGeo, matIron);
        brk.position.set(cx, by, cz);
        animGroup.add(brk);

        const riv = makeMesh(`crate_rivet_${tag}_${bTag}`, rivetGeo, matBrass);
        riv.position.set(cx + sx * 0.012 * S, by, cz + sz * 0.036 * S);
        animGroup.add(riv);
      }
    }
  }
  postGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 4. Hemp Rope Carry Handles on Left (+X) & Right (-X)
  const rRope = 0.015 * S;
  const eyeBoltGeo = new THREE.TorusGeometry(0.020 * S, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.baseW * 0.5 + L.slatOut * 0.9);
    const handleY = L.skidH + L.baseH * 0.58;
    for (const [ebIdx, ez] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const bolt = makeMesh(`crate_eyebolt_${sideTag}_${ebIdx}`, eyeBoltGeo, matIron);
      bolt.position.set(wallX, handleY, ez);
      animGroup.add(bolt);
    }
    const ropePts = [
      [wallX - sx * 0.015 * S, handleY, -0.095 * S],
      [wallX + sx * 0.034 * S, handleY - 0.048 * S, -0.055 * S],
      [wallX + sx * 0.044 * S, handleY - 0.068 * S, 0],
      [wallX + sx * 0.034 * S, handleY - 0.048 * S, 0.055 * S],
      [wallX - sx * 0.015 * S, handleY, 0.095 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, rRope, 14, 8, { capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${sideTag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  eyeBoltGeo.dispose();

  // 5. Harbor Stencil Decals (Front +Z and Back -Z)
  const matStencilDecal = makeCanvasDecal('mat_harbor_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH CATCH', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PIER 04 · HARBOR', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 96, roughness: 0.65, metalness: 0.05 });

  if (centerFrontPlank) {
    mountSurfaceDecal('crate_front_stencil', centerFrontPlank, matStencilDecal, [Math.min(0.42 * S, L.baseW * 0.46), plankH * 0.72], {
      face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
  }
  if (centerBackPlank) {
    mountSurfaceDecal('crate_back_stencil', centerBackPlank, matStencilDecal, [Math.min(0.36 * S, L.baseW * 0.40), plankH * 0.66], {
      face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
  }

  // 6. Front Lock Catch Plate (Affordance)
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S], [0.038 * S, -0.052 * S], [0, -0.068 * S], [-0.038 * S, -0.052 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('crate_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + L.slatOut + 0.008 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  // 7. Hero Asymmetric Brass Dock Lantern on +X Outer Bracket (Clear of Lid Arc)
  const bracketMountX = L.baseW * 0.5 + L.slatOut * 0.6;
  const hookPts = [
    [bracketMountX - 0.02 * S, L.lanternY + 0.11 * S, L.lanternZ],
    [bracketMountX + 0.065 * S, L.lanternY + 0.145 * S, L.lanternZ],
    [L.lanternX, L.lanternY + 0.135 * S, L.lanternZ],
    [L.lanternX, L.lanternY + 0.095 * S, L.lanternZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.010 * S, 12, 8, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('lantern_wall_hook', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, 0.088 * S],
    [0.022 * S, 0.084 * S],
    [0.048 * S, 0.056 * S],
    [0.064 * S, 0.044 * S],
    [0.058 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const lanternCap = markNamedPart(makeMesh('dock_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(L.lanternX, L.lanternY, L.lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.054 * S, -0.070 * S],
    [0.062 * S, -0.054 * S],
    [0.052 * S, -0.044 * S],
    [0, -0.044 * S]
  ], 14);
  const lanternBase = makeMesh('dock_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(L.lanternX, L.lanternY, L.lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, -0.046 * S],
    [0.046 * S, -0.044 * S],
    [0.050 * S, 0],
    [0.046 * S, 0.038 * S],
    [0, 0.040 * S]
  ], 14);
  const lanternGlass = makeMesh('dock_lantern_glass', lanternGlassGeo, matLanternGlass, false);
  lanternGlass.position.set(L.lanternX, L.lanternY, L.lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.016 * S, -0.010 * S],
    [0.012 * S, 0.012 * S],
    [0, 0.028 * S]
  ], 10);
  const lanternFlame = markNamedPart(makeMesh('dock_lantern_flame', flameGeo, matLanternCore, false));
  lanternFlame.position.set(L.lanternX, L.lanternY - 0.004 * S, L.lanternZ);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  for (let gi = 0; gi < 4; gi++) {
    const ang = gi * (Math.PI * 0.5) + Math.PI * 0.25;
    const gx = L.lanternX + Math.cos(ang) * 0.054 * S;
    const gz = L.lanternZ + Math.sin(ang) * 0.054 * S;
    makeStrutBetween(
      `dock_lantern_guard_${gi + 1}`,
      [gx, L.lanternY - 0.052 * S, gz],
      [gx, L.lanternY + 0.042 * S, gz],
      0.0045 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 8. Interior Crushed Ice Bed & Stylized Harbor Fish
  if (catchFill !== 'empty') {
    const iceBedGeo = makeSmoothBlob(Math.min(L.innerW, L.innerD) * 0.42, {
      wSeg: 14, hSeg: 8, amp: 0.09, freq: 3.2,
      scaleX: (L.innerW * 0.46) / (Math.min(L.innerW, L.innerD) * 0.42),
      scaleY: 0.34,
      scaleZ: (L.innerD * 0.45) / (Math.min(L.innerW, L.innerD) * 0.42),
      seed: 19
    });
    const iceBed = markNamedPart(makeMesh('crate_ice_bed', iceBedGeo, matIceBed));
    iceBed.position.set(0, L.skidH + L.baseH * 0.64, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.052 * S, 0.064 * S, 0.012 * S, 1, 2.2)));
    const cubeSlots = [
      [-0.30, -0.22], [-0.10, 0.24], [0.14, -0.24], [0.30, 0.18],
      [-0.24, 0.06], [0.22, -0.02], [0.02, -0.08], [-0.04, 0.14]
    ];
    for (let ci = 0; ci < cubeSlots.length; ci++) {
      const [fx, fz] = cubeSlots[ci];
      const cube = makeMesh(`crate_ice_chunk_${ci + 1}`, cubeGeo, matIceCube, false);
      cube.position.set(fx * L.innerW, L.skidH + L.baseH * 0.74 + (rand() - 0.5) * 0.014 * S, fz * L.innerD);
      cube.rotation.set(rand() * 0.8, rand() * Math.PI, rand() * 0.8);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    if (catchFill === 'full_catch') {
      const fishCount = crateWidth >= 0.92 ? 4 : 3;
      const fishLen = Math.min(L.innerD * 0.68, 0.32 * S);
      const rFish = 0.046 * S;
      const fishBodyGeo = makeLoftSurface(
        [
          [0, 0, -fishLen * 0.50],
          [0, 0, -fishLen * 0.22],
          [0, 0.004 * S, 0.04 * fishLen],
          [0, 0.002 * S, fishLen * 0.32],
          [0, 0, fishLen * 0.50]
        ],
        [
          { t: 0.0, profile: 'circle', scaleX: rFish * 0.20, scaleY: rFish * 0.34 },
          { t: 0.28, profile: 'circle', scaleX: rFish * 0.58, scaleY: rFish * 0.88 },
          { t: 0.54, profile: 'circle', scaleX: rFish * 0.80, scaleY: rFish * 1.15 },
          { t: 0.82, profile: 'circle', scaleX: rFish * 0.64, scaleY: rFish * 0.94 },
          { t: 1.0, profile: 'circle', scaleX: rFish * 0.16, scaleY: rFish * 0.24 }
        ],
        { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
      );
      const tailFinGeo = makeBeveledExtrude(
        [[0, 0], [-0.072 * S, 0.056 * S], [-0.048 * S, 0], [-0.072 * S, -0.056 * S]],
        0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
      );
      const dorsalFinGeo = makeBeveledExtrude(
        [[-0.042 * S, 0], [0.036 * S, 0], [0.012 * S, 0.038 * S], [-0.030 * S, 0.028 * S]],
        0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
      );
      const fishEyeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

      for (let fi = 0; fi < fishCount; fi++) {
        const u = fishCount === 1 ? 0 : (fi / (fishCount - 1) - 0.5);
        const fishMat = fi % 2 === 0 ? matFishA : matFishB;
        const fishGroup = new THREE.Group();
        fishGroup.name = `crate_fish_group_${fi + 1}`;
        const fx = u * (L.innerW * 0.62);
        const fz = (fi % 2 === 0 ? -0.04 : 0.04) * L.innerD;
        const fy = L.skidH + L.baseH * 0.80 + (fi % 2) * 0.016 * S;
        fishGroup.position.set(fx, fy, fz);
        fishGroup.rotation.set(0.08 * (fi % 2 === 0 ? 1 : -1), (fi % 2 === 0 ? 0.24 : -0.28) + (rand() - 0.5) * 0.14, Math.PI * 0.44 * (fi % 2 === 0 ? 1 : -1));

        const body = markNamedPart(makeMesh(`harbor_fish_${fi + 1}`, fishBodyGeo, fishMat));
        fishGroup.add(body);

        const tail = makeMesh(`harbor_fish_tail_${fi + 1}`, tailFinGeo, fishMat);
        tail.position.set(0, 0, -fishLen * 0.46);
        fishGroup.add(tail);

        const dorsal = makeMesh(`harbor_fish_dorsal_${fi + 1}`, dorsalFinGeo, fishMat);
        dorsal.position.set(0, rFish * 0.92, 0.01 * S);
        fishGroup.add(dorsal);

        for (const es of [-1, 1]) {
          const eye = makeMesh(`harbor_fish_eye_${fi + 1}_${es > 0 ? 'l' : 'r'}`, fishEyeGeo, matFishEye, false);
          eye.position.set(es * rFish * 0.54, rFish * 0.18, fishLen * 0.30);
          fishGroup.add(eye);
        }
        animGroup.add(fishGroup);
      }
      fishBodyGeo.dispose();
      tailFinGeo.dispose();
      dorsalFinGeo.dispose();
      fishEyeGeo.dispose();
    }
  }

  // 9. Hinged Slatted Crate Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const battenGeo = makeRoundedBox(0.056 * S, L.lidThick * 0.56, L.baseD - 0.036 * S, 0.008 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    const batten = makeMesh(`lid_batten_${sx > 0 ? 'l' : 'r'}`, battenGeo, matTrim);
    batten.position.set(sx * (L.baseW * 0.5 - 0.11 * S), L.lidThick * 0.28, L.baseD * 0.5);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const lidSlatCount = 4;
  const lidSlatD = (L.baseD - 0.044 * S) / lidSlatCount;
  const lidSlatGeo = makeRoundedBox(L.baseW + 0.024 * S, L.lidThick * 0.56, lidSlatD * 0.86, 0.007 * S, 2, smoothVal);
  for (let li = 0; li < lidSlatCount; li++) {
    const lz = 0.022 * S + (li + 0.5) * lidSlatD;
    const lSlat = markNamedPart(makeMesh(`lid_slat_${li + 1}`, lidSlatGeo, matWood));
    lSlat.position.set(0, L.lidThick * 0.72, lz);
    lidOffset.add(lSlat);
  }
  lidSlatGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.155 * S, 0.004 * S, 1, 3.0));
  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.068 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.30);
    const strap = makeMesh(`lid_hinge_strap_${hTag}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidThick + 0.006 * S, 0.082 * S);
    lidOffset.add(strap);

    const pin = makeMesh(`lid_hinge_pin_${hTag}`, hingePinGeo, matBrass);
    pin.position.set(hx, 0.004 * S, 0);
    lidOffset.add(pin);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.082 * S, 0.020 * S, 0.006 * S, 1, 3.0));
  const hasp = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014 * S, L.baseD + L.slatOut + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - L.slatOut - 0.025 * S, L.skidH + L.baseH * 0.58, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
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