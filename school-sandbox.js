// Asset: school_sandbox | Pack: school_campus | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'school_sandbox',
  name: 'School Playground Sandbox',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_rim', 'openable_storage_bench', 'play_zone', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'playground', 'sandbox', 'kindergarten', 'furniture', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Front wooden rim seat for child or campus characters',
    tabletop_center: 'Center of the play sand bed for additional buckets, blocks, or props',
    interior_socket: 'Inside the hinged rear toy-storage bench cavity',
    top_stack: 'Top surface of the closed rear toy-storage bench lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_primary',
      options: ['cedar_primary', 'pastel_kindergarten', 'forest_montessori']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sandboxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.50,
      max: 2.30,
      step: 0.10
    },
    hasSunCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSandToys: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Primary Sandbox',
      values: { colorway: 'cedar_primary', accentColor: '', sandboxWidth: 1.90, hasSunCanopy: true, hasSandToys: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Open Montessori Pit',
      values: { colorway: 'forest_montessori', accentColor: '', sandboxWidth: 1.50, hasSunCanopy: false, hasSandToys: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Pastel Canopy Sandbox',
      values: { colorway: 'pastel_kindergarten', accentColor: '', sandboxWidth: 2.30, hasSunCanopy: true, hasSandToys: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Campus Lantern Pit',
      values: { colorway: 'cedar_primary', accentColor: '#FF9E2C', sandboxWidth: 2.00, hasSunCanopy: true, hasSandToys: true, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Air Toy Sandbox',
      values: { colorway: 'pastel_kindergarten', accentColor: '#00E5FF', sandboxWidth: 1.80, hasSunCanopy: false, hasSandToys: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'school_playground_slide',
    'kindergarten_cubby_shelf',
    'campus_wooden_picnic_bench',
    'school_art_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeFlaredRoof, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_primary', 'pastel_kindergarten', 'forest_montessori'], 'cedar_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sandboxWidth = clamp(options.sandboxWidth, 1.50, 2.30, 1.90);
  const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
  const hasSandToys = options.hasSandToys !== undefined ? Boolean(options.hasSandToys) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, sandboxWidth, hasSunCanopy, hasSandToys, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_primary: {
      wood: '#9E6A3E', woodDark: '#6D4424', sand: '#E6CA8E', sandWet: '#C9A86A',
      canopy: '#2F6FD6', canopyStripe: '#FFF6E5', toyA: '#D9434E', toyB: '#F2B83B',
      toyC: '#3B8C5A', metal: '#3B424D', brass: '#D4A24C', glow: '#FF9E2C'
    },
    pastel_kindergarten: {
      wood: '#D6B68B', woodDark: '#9A7852', sand: '#EBD6A7', sandWet: '#D2B783',
      canopy: '#5BB8A9', canopyStripe: '#FFF8EC', toyA: '#FF7B7B', toyB: '#6FA8DC',
      toyC: '#F6C85F', metal: '#4B5563', brass: '#DFB35C', glow: '#FFE082'
    },
    forest_montessori: {
      wood: '#8D6744', woodDark: '#593E27', sand: '#DEC288', sandWet: '#BF9E62',
      canopy: '#3B8C5A', canopyStripe: '#F5EFE0', toyA: '#C85A38', toyB: '#D9A23D',
      toyC: '#4D7C8A', metal: '#363C42', brass: '#C79B46', glow: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boxW = sandboxWidth;
  const boxD = sandboxWidth * 0.80;
  const skidH = 0.035;
  const basinH = 0.335;
  const wallThick = 0.095;
  const rimH = 0.042;
  const rimW = 0.165;
  const rimTopY = skidH + basinH + rimH - 0.012;
  const sandY = skidH + basinH * 0.62;
  const innerW = boxW - wallThick * 2;
  const innerD = boxD - wallThick * 2;
  const benchW = boxW * 0.52;
  const benchD = 0.34;
  const benchH = 0.34;
  const benchBotY = skidH;
  const benchTopY = benchBotY + benchH;
  const benchCenterZ = -boxD * 0.5 - benchD * 0.5 + 0.03;
  const benchHingeZ = benchCenterZ - benchD * 0.5;
  const lidThick = 0.038;
  const postW = 0.088;
  const postH = 1.92;
  const postX = boxW * 0.5 - 0.055;
  const postZ = boxD * 0.5 - 0.055;
  const canopyW = boxW + 0.24;
  const canopyD = boxD + 0.28;
  const roofPitchH = 0.32;

  const L = strictLayout({
    boxW, boxD, skidH, basinH, wallThick, rimH, rimW, rimTopY, sandY,
    innerW, innerD, benchW, benchD, benchH, benchBotY, benchTopY,
    benchCenterZ, benchHingeZ, lidThick, postW, postH, postX, postZ,
    canopyW, canopyD, roofPitchH,
    smooth: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_sandbox_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matWoodDark = makeMat('mat_sandbox_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matSand = makeMat('mat_sandbox_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.0 });
  const matSandWet = makeMat('mat_sandbox_sand_wet', 'stone_mineral', { color: pal.sandWet, roughness: 0.86, metalness: 0.0 });
  const matCanopy = makeMat('mat_sandbox_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
  const matCanopyStripe = makeMat('mat_sandbox_canopy_stripe', 'cloth_accent', { color: pal.canopyStripe, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matToyA = makeMat('mat_sandbox_toy_a', 'primary_surface', { color: pal.toyA, roughness: 0.36, metalness: 0.04 });
  const matToyB = makeMat('mat_sandbox_toy_b', 'secondary_trim', { color: pal.toyB, roughness: 0.38, metalness: 0.04 });
  const matToyC = makeMat('mat_sandbox_toy_c', 'cloth_accent', { color: pal.toyC, roughness: 0.42, metalness: 0.03 });
  const matMetal = makeMat('mat_sandbox_metal', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_sandbox_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matGlass = makeMat('mat_sandbox_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_sandbox_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_primary;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sandbox_wood) matByName.mat_sandbox_wood.color.set(p.wood);
    if (matByName.mat_sandbox_wood_dark) matByName.mat_sandbox_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sandbox_sand) matByName.mat_sandbox_sand.color.set(p.sand);
    if (matByName.mat_sandbox_sand_wet) matByName.mat_sandbox_sand_wet.color.set(p.sandWet);
    if (matByName.mat_sandbox_canopy) matByName.mat_sandbox_canopy.color.set(p.canopy);
    if (matByName.mat_sandbox_canopy_stripe) matByName.mat_sandbox_canopy_stripe.color.set(p.canopyStripe);
    if (matByName.mat_sandbox_toy_a) matByName.mat_sandbox_toy_a.color.set(p.toyA);
    if (matByName.mat_sandbox_toy_b) matByName.mat_sandbox_toy_b.color.set(p.toyB);
    if (matByName.mat_sandbox_toy_c) matByName.mat_sandbox_toy_c.color.set(p.toyC);
    if (matByName.mat_sandbox_metal) matByName.mat_sandbox_metal.color.set(p.metal);
    if (matByName.mat_sandbox_brass) matByName.mat_sandbox_brass.color.set(p.brass);
    if (matByName.mat_sandbox_glow) {
      matByName.mat_sandbox_glow.color.set(g);
      setDayEmissive(matByName.mat_sandbox_glow, g, 0.18);
      setNightEmissive(matByName.mat_sandbox_glow, g, 1.55);
    }
  });

  // 1. Ground Foundation Skids (4 continuous timber sleepers)
  const skidGeo = makeRoundedBox(L.boxW - 0.10, L.skidH + 0.012, 0.085, 0.008, 1, L.smooth);
  for (const [si, sz] of [[1, -L.boxD * 0.36], [2, 0], [3, L.boxD * 0.36]]) {
    const skid = makeMesh(`sandbox_skid_${si}`, skidGeo, matWoodDark);
    skid.position.set(0, L.skidH * 0.5, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Main Hollow Timber Sandbox Basin (upward recessed cavity)
  const basinGeo = makeRecessedPanel(L.boxW, L.basinH, L.boxD, L.wallThick, L.basinH * 0.78, 0.016, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('sandbox_basin', basinGeo, matWood));
  basinMesh.position.set(0, L.skidH + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Horizontal exterior timber strake trim bands for planked silhouette
  const strakeFrontGeo = makeRoundedBox(L.boxW + 0.022, 0.032, 0.022, 0.006, 1, L.smooth);
  const strakeSideGeo = makeRoundedBox(0.022, 0.032, L.boxD + 0.022, 0.006, 1, L.smooth);
  for (const [ti, ty] of [[1, L.skidH + 0.08], [2, L.skidH + 0.22]]) {
    for (const sz of [-1, 1]) {
      const st = makeMesh(`sandbox_strake_fb_${ti}_${sz > 0 ? 'f' : 'b'}`, strakeFrontGeo, matWoodDark);
      st.position.set(0, ty, sz * (L.boxD * 0.5 + 0.004));
      animGroup.add(st);
    }
    for (const sx of [-1, 1]) {
      const st = makeMesh(`sandbox_strake_lr_${ti}_${sx > 0 ? 'l' : 'r'}`, strakeSideGeo, matWoodDark);
      st.position.set(sx * (L.boxW * 0.5 + 0.004), ty, 0);
      animGroup.add(st);
    }
  }
  strakeFrontGeo.dispose();
  strakeSideGeo.dispose();

  // Wide Rounded Ergonomic Seating Rim (top at y = 0.40 m)
  const rimY = L.rimTopY - L.rimH * 0.5;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.08, L.rimH, L.rimW, 0.014, 2, L.smooth));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimW, L.rimH, L.boxD - L.rimW * 1.65, 0.014, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const rim = markNamedPart(makeMesh(`sandbox_rim_${sz > 0 ? 'front' : 'back'}`, rimFBGeo, matWood));
    rim.position.set(0, rimY, sz * (L.boxD * 0.5 - L.rimW * 0.36));
    animGroup.add(rim);
  }
  for (const sx of [-1, 1]) {
    const rim = makeMesh(`sandbox_rim_${sx > 0 ? 'left' : 'right'}`, rimLRGeo, matWood);
    rim.position.set(sx * (L.boxW * 0.5 - L.rimW * 0.36), rimY, 0);
    animGroup.add(rim);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // 4 Corner Triangular Seats + Heavy Iron Corner Brackets & Brass Bolts
  const seatPts = [[0, 0], [0.28, 0], [0, 0.28]];
  const cornerSeatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(seatPts, L.rimH * 0.88, 0.008, { axis: 'y', cornerRadius: 0.025, bevelSegments: 1 }));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.basinH * 0.86, 0.068, 0.008, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.014, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const seat = makeMesh(`sandbox_corner_seat_${tag}`, cornerSeatGeo, matWoodDark);
      const rotY = (sx > 0 && sz > 0) ? Math.PI : (sx < 0 && sz > 0) ? -Math.PI * 0.5 : (sx > 0 && sz < 0) ? Math.PI * 0.5 : 0;
      seat.rotation.y = rotY;
      seat.position.set(sx * (L.innerW * 0.5 + 0.01), rimY - 0.006, sz * (L.innerD * 0.5 + 0.01));
      animGroup.add(seat);

      const brk = makeMesh(`sandbox_corner_bracket_${tag}`, bracketGeo, matMetal);
      brk.position.set(sx * (L.boxW * 0.5 - 0.012), L.skidH + L.basinH * 0.48, sz * (L.boxD * 0.5 - 0.012));
      animGroup.add(brk);

      const bolt = makeMesh(`sandbox_corner_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.boxW * 0.5 - 0.05), L.rimTopY + 0.004, sz * (L.boxD * 0.5 - 0.05));
      animGroup.add(bolt);
    }
  }
  cornerSeatGeo.dispose();
  bracketGeo.dispose();
  boltGeo.dispose();

  // Front School Plaque (mounted proud of front wall + 512px Canvas Decal)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.14, 0.024, 0.008, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('sandbox_front_plaque', plaqueFrameGeo, matWoodDark));
  mountOnBounds(plaqueFrame, basinMesh, '+z', 0.004, [0, 0.01, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_sandbox_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D9434E';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(w - 54, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A3342';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SANDBOX 01', w * 0.5, h * 0.38, w - 160);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PLAY & EXPLORE', w * 0.5, h * 0.72, w - 160);
  }, { width: 512, height: 160, roughness: 0.40, metalness: 0.05 });

  mountSurfaceDecal('sandbox_plaque_text', plaqueFrame, matPlaqueDecal, [0.41, 0.115], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // Asymmetric Side Detail: Hanging Wooden Brush & Hook on +X side wall
  const hookGeo = makeRoundedBox(0.036, 0.042, 0.036, 0.008, 1, 2.6);
  const sideHook = makeMesh('sandbox_side_hook', hookGeo, matBrass);
  sideHook.position.set(L.boxW * 0.5 + 0.016, L.skidH + 0.25, 0.14);
  const brushHandle = makeMesh('sandbox_brush_handle', makeRoundedBox(0.022, 0.18, 0.045, 0.008, 1, 2.4), matWoodDark);
  brushHandle.position.set(L.boxW * 0.5 + 0.032, L.skidH + 0.16, 0.14);
  brushHandle.rotation.z = -0.06;
  const brushBristle = makeMesh('sandbox_brush_bristles', makeRoundedBox(0.026, 0.065, 0.058, 0.008, 1, 2.2), matCanopyStripe);
  brushBristle.position.set(L.boxW * 0.5 + 0.038, L.skidH + 0.075, 0.14);
  brushBristle.rotation.z = -0.06;
  animGroup.add(sideHook, brushHandle, brushBristle);
  hookGeo.dispose();

  // 3. Sculpted Play Sand Bed (filling hollow cavity + organic dunes)
  const sandSlabGeo = makeRoundedBox(L.innerW - 0.01, 0.16, L.innerD - 0.01, 0.03, 2, 2.2);
  const sandSlab = markNamedPart(makeMesh('sandbox_sand_bed', sandSlabGeo, matSand));
  sandSlab.position.set(0, L.sandY - 0.08, 0);
  animGroup.add(sandSlab);
  sandSlabGeo.dispose();

  const duneSpecs = [
    [1, -L.innerW * 0.20, -L.innerD * 0.12, 0.34, 1.30, 0.26, 1.05, 11],
    [2, L.innerW * 0.18, L.innerD * 0.14, 0.28, 1.15, 0.22, 0.95, 23],
    [3, 0.02, L.innerD * 0.02, 0.25, 1.40, 0.18, 0.85, 37]
  ];
  for (const [di, dx, dz, rDune, sx, sy, sz, dSeed] of duneSpecs) {
    const duneGeo = makeSmoothBlob(rDune, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: dSeed });
    const dune = makeMesh(`sandbox_sand_dune_${di}`, duneGeo, di === 1 ? matSandWet : matSand);
    dune.position.set(dx, L.sandY - 0.015, dz);
    animGroup.add(dune);
    duneGeo.dispose();
  }

  // 4. Rear Hinged Toy-Storage Bench (hinge_mechanism with hollow recessed cavity & rear louvers)
  const benchBaseGeo = makeRecessedPanel(L.benchW, L.benchH, L.benchD, 0.032, L.benchH * 0.74, 0.012, { upAxis: '+y' });
  const benchBase = markNamedPart(makeMesh('sandbox_toy_bench', benchBaseGeo, matWood));
  benchBase.position.set(0, L.benchBotY + L.benchH * 0.5, L.benchCenterZ);
  animGroup.add(benchBase);
  benchBaseGeo.dispose();

  // Rear feet under toy bench for solid ground continuity
  const benchFootGeo = makeRoundedBox(0.085, L.skidH + 0.012, L.benchD - 0.04, 0.008, 1, 2.6);
  for (const sx of [-1, 1]) {
    const bf = makeMesh(`sandbox_bench_foot_${sx > 0 ? 'l' : 'r'}`, benchFootGeo, matWoodDark);
    bf.position.set(sx * (L.benchW * 0.5 - 0.075), L.skidH * 0.5, L.benchCenterZ);
    animGroup.add(bf);
  }
  benchFootGeo.dispose();

  // Rear Louvered Vent Slats & Back Paneling on -Z face (prevents blank BACK 3/4 view)
  const louverFrameGeo = makeRecessedPanel(L.benchW * 0.76, L.benchH * 0.56, 0.022, 0.022, 0.012, 0.005, { upAxis: '-z' });
  const louverFrame = makeMesh('sandbox_bench_rear_panel', louverFrameGeo, matWoodDark);
  louverFrame.position.set(0, L.benchBotY + L.benchH * 0.50, L.benchHingeZ - 0.008);
  animGroup.add(louverFrame);
  louverFrameGeo.dispose();

  const slatGeo = makeRoundedBox(L.benchW * 0.68, 0.018, 0.014, 0.004, 1, 2.6);
  for (let si = 0; si < 3; si++) {
    const slat = makeMesh(`sandbox_rear_louver_${si + 1}`, slatGeo, matWood);
    slat.position.set(0, L.benchBotY + L.benchH * (0.36 + si * 0.14), L.benchHingeZ - 0.014);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Interior stored blocks/molds inside the hollow bench cavity
  const storedBlockGeo = makeRoundedBox(0.11, 0.09, 0.11, 0.014, 1, 2.4);
  const storedA = makeMesh('sandbox_stored_block_1', storedBlockGeo, matToyA);
  storedA.position.set(-L.benchW * 0.22, L.benchBotY + 0.125, L.benchCenterZ + 0.02);
  storedA.rotation.y = 0.24;
  const storedB = makeMesh('sandbox_stored_block_2', storedBlockGeo, matToyB);
  storedB.position.set(L.benchW * 0.16, L.benchBotY + 0.125, L.benchCenterZ - 0.02);
  storedB.rotation.y = -0.35;
  animGroup.add(storedA, storedB);
  storedBlockGeo.dispose();

  // Zeroed lid_pivot at upper-rear rim (Z <= baseCenter.z), opens upward around -X
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.benchTopY, L.benchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.045, L.lidThick, L.benchD + 0.045, 0.012, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('sandbox_bench_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, L.benchD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.024, 0.028, 0.008, 1, 2.6));
  const lidPull = makeMesh('sandbox_lid_handle', lidPullGeo, matBrass);
  lidPull.position.set(0, L.lidThick * 0.5, L.benchD + 0.028);
  lidOffset.add(lidPull);
  lidPullGeo.dispose();

  // Twin brass strap hinges on rear edge
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.026, 0.085, 0.006, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`sandbox_bench_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hinge.position.set(sx * L.benchW * 0.30, L.lidThick + 0.006, 0.032);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  // 5. Optional Sun Canopy + Bunting Pennants + Solar Campus Lanterns
  if (hasSunCanopy) {
    const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.014, 2, L.smooth);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.11, L.postW + 0.028, 0.008, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * L.postX;
        const pz = sz * L.postZ;
        const post = markNamedPart(makeMesh(`sandbox_canopy_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, L.postH * 0.5, pz);
        const shoe = makeMesh(`sandbox_post_shoe_${tag}`, shoeGeo, matMetal);
        shoe.position.set(px, 0.055, pz);
        animGroup.add(post, shoe);
      }
    }
    postGeo.dispose();
    shoeGeo.dispose();

    // Top Perimeter Eave Beams + Corner Knee Braces
    const beamY = L.postH - 0.055;
    const beamFBGeo = makeRoundedBox(L.boxW + 0.06, 0.075, 0.065, 0.010, 1, L.smooth);
    const beamLRGeo = makeRoundedBox(0.065, 0.075, L.boxD - 0.02, 0.010, 1, L.smooth);
    for (const sz of [-1, 1]) {
      const bm = makeMesh(`sandbox_eave_beam_${sz > 0 ? 'f' : 'b'}`, beamFBGeo, matWoodDark);
      bm.position.set(0, beamY, sz * L.postZ);
      animGroup.add(bm);
    }
    for (const sx of [-1, 1]) {
      const bm = makeMesh(`sandbox_eave_beam_${sx > 0 ? 'l' : 'r'}`, beamLRGeo, matWoodDark);
      bm.position.set(sx * L.postX, beamY, 0);
      animGroup.add(bm);
    }
    beamFBGeo.dispose();
    beamLRGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `sandbox_brace_x_${tag}`,
          [sx * L.postX, beamY - 0.26, sz * L.postZ],
          [sx * (L.postX - 0.26), beamY, sz * L.postZ],
          0.022, matWoodDark, { parent: animGroup, embed: 0.018 }
        );
      }
    }

    // Flared Canvas Shade Canopy + Ridge Cap + Stripe Panels
    const roofGeo = makeFlaredRoof(L.canopyW, L.roofPitchH, L.canopyD, 0.036, 0.035, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('sandbox_canopy_roof', roofGeo, matCanopy));
    roofMesh.position.set(0, L.postH - 0.01, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = makeRoundedBox(L.canopyW + 0.03, 0.048, 0.068, 0.014, 2, 2.4);
    const ridgeCap = makeMesh('sandbox_canopy_ridge', ridgeGeo, matCanopyStripe);
    ridgeCap.position.set(0, L.postH + L.roofPitchH + 0.008, 0);
    animGroup.add(ridgeCap);
    ridgeGeo.dispose();

    // Decorative Canopy Stripes & Front/Back Scalloped Valance Bunting
    const stripeGeo = makeFlaredRoof(0.18, L.roofPitchH + 0.006, L.canopyD + 0.014, 0.016, 0.035, { ridgeAxis: 'x' });
    for (const [si, sx] of [[1, -L.canopyW * 0.28], [2, 0], [3, L.canopyW * 0.28]]) {
      const stripe = makeMesh(`sandbox_canopy_stripe_${si}`, stripeGeo, matCanopyStripe);
      stripe.position.set(sx, L.postH + 0.014, 0);
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    const flagGeo = makeBeveledExtrude([[-0.065, 0.0], [0.065, 0.0], [0.0, -0.115]], 0.012, 0.003, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });
    const flagMats = [matToyA, matToyB, matToyC];
    const flagCount = 5;
    for (let fi = 0; fi < flagCount; fi++) {
      const fx = (-0.5 + (fi + 0.5) / flagCount) * (L.boxW - 0.26);
      const flag = makeMesh(`sandbox_bunting_flag_${fi + 1}`, flagGeo, flagMats[fi % flagMats.length]);
      flag.position.set(fx, beamY - 0.038, L.postZ + 0.036);
      flag.rotation.x = -0.12 + (rand() - 0.5) * 0.08;
      animGroup.add(flag);
    }
    flagGeo.dispose();

    // Twin Solar Campus Post Lanterns on Front Posts
    const lCapGeo = makeLatheProfile([[0, 0.075], [0.072, 0.015], [0.078, 0], [0, 0]], 10);
    const lGlassGeo = makeLatheProfile([[0, 0], [0.052, 0.008], [0.058, 0.095], [0.048, 0.115], [0, 0.115]], 10);
    const lBulbGeo = new THREE.SphereGeometry(0.028, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.postX;
      const lz = L.postZ + 0.115;
      const ly = 1.54;
      makeStrutBetween(`sandbox_lantern_arm_${tag}`, [lx, ly + 0.07, L.postZ], [lx, ly + 0.07, lz], 0.014, matMetal, { parent: animGroup, embed: 0.015 });
      const lCap = makeMesh(`sandbox_lantern_cap_${tag}`, lCapGeo, matMetal);
      lCap.position.set(lx, ly + 0.045, lz);
      const lGlass = makeMesh(`sandbox_lantern_glass_${tag}`, lGlassGeo, matGlass, false);
      lGlass.position.set(lx, ly - 0.065, lz);
      const lBulb = makeMesh(`sandbox_lantern_bulb_${tag}`, lBulbGeo, matGlow, false);
      lBulb.position.set(lx, ly - 0.005, lz);
      animGroup.add(lCap, lGlass, lBulb);
    }
    lCapGeo.dispose();
    lGlassGeo.dispose();
    lBulbGeo.dispose();
  } else {
    // Low-profile Corner Solar Bollards when canopy is disabled (ensures nightMode glow)
    const bolPostGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.032, 0.12], [0, 0.12]], 10);
    const bolGlassGeo = makeLatheProfile([[0, 0], [0.034, 0.005], [0.034, 0.07], [0, 0.07]], 10);
    const bolCapGeo = makeLatheProfile([[0, 0.04], [0.048, 0.008], [0.050, 0], [0, 0]], 10);
    const bolBulbGeo = new THREE.SphereGeometry(0.018, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.boxW * 0.5 - 0.055);
      const bz = -L.boxD * 0.5 + 0.055;
      const bPost = makeMesh(`sandbox_bollard_post_${tag}`, bolPostGeo, matMetal);
      bPost.position.set(bx, L.rimTopY - 0.01, bz);
      const bGlass = makeMesh(`sandbox_bollard_glass_${tag}`, bolGlassGeo, matGlass, false);
      bGlass.position.set(bx, L.rimTopY + 0.105, bz);
      const bCap = makeMesh(`sandbox_bollard_cap_${tag}`, bolCapGeo, matMetal);
      bCap.position.set(bx, L.rimTopY + 0.17, bz);
      const bBulb = makeMesh(`sandbox_bollard_bulb_${tag}`, bolBulbGeo, matGlow, false);
      bBulb.position.set(bx, L.rimTopY + 0.14, bz);
      animGroup.add(bPost, bGlass, bCap, bBulb);
    }
    bolPostGeo.dispose();
    bolGlassGeo.dispose();
    bolCapGeo.dispose();
    bolBulbGeo.dispose();
  }

  // 6. Optional Sculpted Sandcastle & Play Toys (sum-of-radii spaced inside inner sand bed)
  if (hasSandToys) {
    // Hero Sandcastle (left-rear quadrant for macro asymmetry)
    const cx = -L.innerW * 0.21;
    const cz = -L.innerD * 0.12;
    const keepGeo = makeLatheProfile([[0, 0], [0.165, 0], [0.142, 0.20], [0.155, 0.23], [0, 0.23]], 12);
    const keepMesh = markNamedPart(makeMesh('sandbox_castle_keep', keepGeo, matSandWet));
    keepMesh.position.set(cx, L.sandY - 0.025, cz);
    animGroup.add(keepMesh);
    keepGeo.dispose();

    const turretGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.056, 0.17], [0.064, 0.19], [0, 0.19]], 10);
    const spireGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.032, 0.065], [0, 0.115]], 10);
    for (const [ti, ox, oz] of [[1, -0.14, 0.09], [2, 0.14, 0.09], [3, 0.0, -0.13]]) {
      const tur = makeMesh(`sandbox_castle_turret_${ti}`, turretGeo, matSandWet);
      tur.position.set(cx + ox, L.sandY - 0.025, cz + oz);
      const spi = makeMesh(`sandbox_castle_spire_${ti}`, spireGeo, matSand);
      spi.position.set(cx + ox, L.sandY + 0.155, cz + oz);
      animGroup.add(tur, spi);
    }
    turretGeo.dispose();
    spireGeo.dispose();

    const mast = makeMesh('sandbox_castle_flagpole', makeRoundedBox(0.012, 0.18, 0.012, 0.004, 1, 2.4), matWoodDark);
    mast.position.set(cx, L.sandY + 0.26, cz);
    mast.rotation.z = -0.06;
    const castleFlagGeo = makeBeveledExtrude([[0, 0.04], [0.10, 0.02], [0, 0]], 0.008, 0.002, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 });
    const castleFlag = makeMesh('sandbox_castle_flag', castleFlagGeo, matToyA);
    castleFlag.position.set(cx + 0.008, L.sandY + 0.305, cz);
    animGroup.add(mast, castleFlag);
    castleFlagGeo.dispose();

    // Toy Sand Bucket (front-right quadrant)
    const bkx = L.innerW * 0.22;
    const bkz = L.innerD * 0.16;
    const bucketGeo = makeLatheProfile([
      [0, 0], [0.088, 0], [0.115, 0.19], [0.125, 0.205], [0.110, 0.212],
      [0.100, 0.19], [0.076, 0.018], [0, 0.018]
    ], 14);
    const bucketMesh = markNamedPart(makeMesh('sandbox_toy_bucket', bucketGeo, matToyA));
    bucketMesh.position.set(bkx, L.sandY - 0.018, bkz);
    bucketMesh.rotation.set(0.05, 0.4, -0.04);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const bailPts = [
      [-0.118, 0.19, 0], [-0.112, 0.26, 0.06], [0, 0.295, 0.09],
      [0.112, 0.26, 0.06], [0.118, 0.19, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.008, 12, 8);
    const bailMesh = makeMesh('sandbox_bucket_handle', bailGeo, matToyB);
    bailMesh.position.set(bkx, L.sandY - 0.018, bkz);
    bailMesh.rotation.set(0.05, 0.4, -0.04);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // Toy Shovel stuck playfully into the center-right sand mound
    const shx = L.innerW * 0.05;
    const shz = L.innerD * 0.22;
    const shovelGroup = makeOffsetGroup(animGroup, 'sandbox_toy_shovel_grp', { rot: [0.36, -0.45, 0.18], pos: [shx, L.sandY + 0.06, shz] });
    const shHandle = makeMesh('sandbox_shovel_shaft', makeRoundedBox(0.022, 0.26, 0.022, 0.008, 1, 2.4), matToyB);
    shHandle.position.set(0, 0.11, 0);
    const shGrip = makeMesh('sandbox_shovel_grip', makeRoundedBox(0.088, 0.032, 0.026, 0.010, 1, 2.4), matToyA);
    shGrip.position.set(0, 0.245, 0);
    const shBladeGeo = makeBeveledExtrude([[-0.052, 0.06], [0.052, 0.06], [0.044, -0.06], [0, -0.085], [-0.044, -0.06]], 0.014, 0.004, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 });
    const shBlade = makeMesh('sandbox_shovel_blade', shBladeGeo, matToyB);
    shBlade.position.set(0, -0.05, 0.006);
    shovelGroup.add(shHandle, shGrip, shBlade);
    shBladeGeo.dispose();

    // Star Sand Mold resting near front-left sand bed
    const starPts = [];
    for (let k = 0; k < 10; k++) {
      const ang = (k / 10) * Math.PI * 2;
      const rStar = k % 2 === 0 ? 0.082 : 0.038;
      starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.038, 0.006, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 });
    const starMold = makeMesh('sandbox_star_mold', starGeo, matToyC);
    starMold.position.set(-L.innerW * 0.22, L.sandY - 0.004, L.innerD * 0.24);
    starMold.rotation.set(0.04, 0.55, -0.05);
    animGroup.add(starMold);
    starGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.rimTopY, L.boxD * 0.5 - L.rimW * 0.36], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [0, L.sandY + 0.02, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.benchBotY + 0.12, L.benchCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.benchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_sandbox_basin',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rimTopY * 0.5, 0],
    halfExtents: [L.boxW * 0.5 + 0.04, L.rimTopY * 0.5, L.boxD * 0.5 + 0.04],
    layer: 'prop'
  });
  addCollider({
    name: 'col_sandbox_bench',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.benchTopY + L.lidThick) * 0.5, L.benchCenterZ],
    halfExtents: [L.benchW * 0.5 + 0.02, (L.benchTopY + L.lidThick) * 0.5, L.benchD * 0.5 + 0.02],
    layer: 'prop'
  });
  if (hasSunCanopy) {
    addCollider({
      name: 'col_sandbox_canopy',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.postH + L.roofPitchH * 0.5, 0],
      halfExtents: [L.canopyW * 0.5, L.roofPitchH * 0.5 + 0.04, L.canopyD * 0.5],
      layer: 'architecture'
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