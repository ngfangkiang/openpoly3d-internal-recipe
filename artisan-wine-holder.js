// Asset: artisan_wine_holder | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted countertop wine holder with scalloped wood cradles, brass tie-rods, and sliding sommelier drawer.
export const meta = {
  id: 'artisan_wine_holder',
  name: 'Artisan Wine Holder',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['storage_display_case', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['wine', 'wine_holder', 'wine_rack', 'bar', 'kitchen', 'interior', 'furniture', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top crown serving tray for wine glasses, decanter, or coaster set',
    interior_socket: 'Inside sliding sommelier drawer for corkscrew, foil cutter, or stoppers',
    slot_1: 'Bottom-left scalloped wine bottle cradle slot',
    slot_2: 'Bottom-right scalloped wine bottle cradle slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'bordeaux_mahogany', 'nordic_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleSlots: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasWineBottles: {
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
      label: '6-Bottle Walnut Holder',
      values: { colorway: 'walnut_brass', accentColor: '', bottleSlots: 3, tierCount: 2, hasWineBottles: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: '2-Slot Countertop Caddy',
      values: { colorway: 'nordic_oak', accentColor: '', bottleSlots: 2, tierCount: 1, hasWineBottles: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: '12-Bottle Cellar Tower',
      values: { colorway: 'bordeaux_mahogany', accentColor: '', bottleSlots: 4, tierCount: 3, hasWineBottles: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Sommelier Bar',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', bottleSlots: 3, tierCount: 3, hasWineBottles: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Display Rack',
      values: { colorway: 'nordic_oak', accentColor: '#FFE29A', bottleSlots: 4, tierCount: 2, hasWineBottles: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_wine_bottle',
    'crystal_wine_glass_set',
    'oak_bar_cabinet',
    'brass_corkscrew_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'bordeaux_mahogany', 'nordic_oak'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleSlots = clampInt(options.bottleSlots, 2, 4, 3);
  const tierCount = clampInt(options.tierCount, 1, 3, 2);
  const hasWineBottles = options.hasWineBottles !== undefined ? Boolean(options.hasWineBottles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bottleSlots, tierCount, hasWineBottles, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:      { wood: '#7A4F2B', darkWood: '#4E3119', brass: '#D4A24C', iron: '#383F49', velvet: '#6B2737', glass: '#28573E', wine: '#4A0E1B', foil: '#9E2A3B', glow: '#FF9E2C' },
    bordeaux_mahogany: { wood: '#6A3326', darkWood: '#3F1E17', brass: '#E0B85A', iron: '#45372E', velvet: '#4D243D', glass: '#234733', wine: '#3D0B16', foil: '#D4A24C', glow: '#FFB347' },
    nordic_oak:        { wood: '#C49A6C', darkWood: '#876240', brass: '#B8C4D0', iron: '#353C46', velvet: '#445566', glass: '#326A52', wine: '#591624', foil: '#2C4975', glow: '#FFE29A' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const slotPitch = 0.112;
  const rackW = bottleSlots * slotPitch + 0.092;
  const rackD = 0.256;
  const footH = 0.026;
  const plinthH = 0.092;
  const plinthTopY = footH + plinthH;
  const tierSpacing = 0.118;
  const crownThick = 0.030;
  const crownY = plinthTopY + tierCount * tierSpacing + 0.048;
  const crownTopY = crownY + crownThick * 0.5;
  const frameH = crownY - plinthTopY;
  const drawerW = rackW - 0.064;
  const drawerH = plinthH - 0.044;
  const drawerD = rackD - 0.036;
  const drawerY = footH + plinthH * 0.5;
  const drawerStroke = 0.165;
  const frontCradleZ = 0.052;
  const rearCradleZ = -0.072;
  const rBottle = 0.040;
  const rCradle = 0.043;

  const L = strictLayout({
    bottleSlots, tierCount, slotPitch, rackW, rackD,
    footH, plinthH, plinthTopY, tierSpacing, crownThick, crownY, crownTopY, frameH,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    frontCradleZ, rearCradleZ, rBottle, rCradle
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matVelvet = makeMat('mat_drawer_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.88, depthWrite: false
  });
  const matWine = makeMat('mat_bottle_liquid', 'primary_surface', {
    color: pal.wine, roughness: 0.14, metalness: 0.06
  });
  const matCork = makeMat('mat_bottle_cork', 'secondary_trim', {
    color: '#C49B66', roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matFoil = makeMat('mat_bottle_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.darkWood);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_drawer_velvet) matByName.mat_drawer_velvet.color.set(p.velvet);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_bottle_liquid) matByName.mat_bottle_liquid.color.set(p.wine);
    if (matByName.mat_bottle_foil) matByName.mat_bottle_foil.color.set(p.foil);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.16);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.45);
    }
  });

  // 1. Plinth base with true hollow +Z drawer cavity & turned feet
  const plinthGeo = makeRecessedPanel(L.rackW, L.plinthH, L.rackD, 0.020, L.rackD - 0.024, 0.008, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('rack_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.017, 0.001], [0.022, 0.012], [0.016, 0.024], [0.019, L.footH + 0.008], [0, L.footH + 0.008]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.018, 0.001], [0.023, 0.010], [0.017, 0.014], [0, 0.014]
  ], 12);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, L.plinthH + 0.006, 0.026, 0.005, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.rackW * 0.5 - 0.036);
      const fz = sz * (L.rackD * 0.5 - 0.036);
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matDarkWood);
      foot.position.set(fx, 0, fz);
      const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
      fer.position.set(fx, 0, fz);
      const brk = makeMesh(`rack_corner_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.rackW * 0.5 - 0.008), L.footH + L.plinthH * 0.5, sz * (L.rackD * 0.5 - 0.008));
      const riv = makeMesh(`rack_corner_rivet_${tag}`, rivetGeo, matIron);
      riv.position.set(sx * (L.rackW * 0.5 - 0.006), L.footH + L.plinthH * 0.78, sz * (L.rackD * 0.5 + 0.006));
      animGroup.add(foot, fer, brk, riv);
    }
  }
  footGeo.dispose(); ferruleGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Rear plinth carved medallion & brass trim plate for back-3/4 visual richness
  const rearTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.58, L.plinthH * 0.52, 0.012, 0.004, 1, 2.6));
  const rearTrim = markNamedPart(makeMesh('rack_rear_panel_trim', rearTrimGeo, matDarkWood));
  rearTrim.position.set(0, L.footH + L.plinthH * 0.5, -L.rackD * 0.5 - 0.004);
  const rearBadgeGeo = makeLatheProfile([[0, 0], [0.022, 0.001], [0.020, 0.007], [0, 0.008]], 14);
  const rearBadge = makeMesh('rack_rear_brass_medallion', rearBadgeGeo, matBrass);
  rearBadge.rotation.x = -Math.PI * 0.5;
  rearBadge.position.set(0, L.footH + L.plinthH * 0.5, -L.rackD * 0.5 - 0.008);
  animGroup.add(rearTrim, rearBadge);
  rearTrimGeo.dispose(); rearBadgeGeo.dispose();

  // 2. Sculpted side cheeks & vertical brass corner tie-rods
  const halfSideD = L.rackD * 0.5 - 0.018;
  const sidePts = [
    [-halfSideD, -0.008],
    [halfSideD, -0.008],
    [halfSideD - 0.012, L.frameH * 0.28],
    [halfSideD - 0.022, L.frameH * 0.52],
    [halfSideD - 0.010, L.frameH * 0.78],
    [halfSideD, L.frameH + 0.008],
    [-halfSideD, L.frameH + 0.008],
    [-halfSideD + 0.010, L.frameH * 0.78],
    [-halfSideD + 0.022, L.frameH * 0.52],
    [-halfSideD + 0.012, L.frameH * 0.28]
  ];
  const sideGeo = makeBeveledExtrude(sidePts, 0.024, 0.005, { axis: 'x', cornerRadius: 0.010, bevelSegments: 2 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.rackW * 0.5 - 0.022);
    const cheek = markNamedPart(makeMesh(`rack_side_cheek_${tag}`, sideGeo, matWood));
    cheek.position.set(sideX, L.plinthTopY, 0);
    animGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const zPost = sz * (L.rackD * 0.5 - 0.024);
      makeStrutBetween(
        `rack_brass_pillar_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.rackW * 0.5 - 0.009), L.plinthTopY - 0.006, zPost],
        [sx * (L.rackW * 0.5 - 0.009), L.crownY + 0.004, zPost],
        0.0055, matBrass, { parent: animGroup, embed: 0.008, radialSeg: 8 }
      );
    }
  }
  sideGeo.dispose();

  // Rear X-brace brass struts (offset in Z to prevent coplanar Z-fighting)
  const braceX = L.rackW * 0.5 - 0.032;
  const braceY0 = L.plinthTopY + 0.012;
  const braceY1 = L.crownY - 0.018;
  makeStrutBetween('rack_rear_xbrace_1', [-braceX, braceY0, -L.rackD * 0.5 + 0.016], [braceX, braceY1, -L.rackD * 0.5 + 0.016], 0.0048, matBrass, { parent: animGroup, embed: 0.010, radialSeg: 8 });
  makeStrutBetween('rack_rear_xbrace_2', [braceX, braceY0, -L.rackD * 0.5 + 0.026], [-braceX, braceY1, -L.rackD * 0.5 + 0.026], 0.0048, matBrass, { parent: animGroup, embed: 0.010, radialSeg: 8 });

  // 3. Scalloped wave cradle rails & brass under-rods for each tier
  const halfBarW = L.rackW * 0.5 - 0.020;
  const yBotBar = -0.032;
  const yTopBar = 0.026;
  const cradlePts = [[-halfBarW, yBotBar], [halfBarW, yBotBar], [halfBarW, yTopBar]];
  const arcSteps = 8;
  for (let i = L.bottleSlots - 1; i >= 0; i--) {
    const cx = -((L.bottleSlots - 1) * 0.5) * L.slotPitch + i * L.slotPitch;
    for (let k = 0; k <= arcSteps; k++) {
      const ang = -0.095 - (k / arcSteps) * (Math.PI - 0.19);
      cradlePts.push([cx + L.rCradle * Math.cos(ang), 0.030 + L.rCradle * Math.sin(ang)]);
    }
  }
  cradlePts.push([-halfBarW, yTopBar]);
  const cradleGeo = makeBeveledExtrude(cradlePts, 0.022, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 });

  for (let t = 0; t < L.tierCount; t++) {
    const yTier = L.plinthTopY + 0.056 + t * L.tierSpacing;
    const frontBar = markNamedPart(makeMesh(`rack_cradle_front_t${t + 1}`, cradleGeo, matWood));
    frontBar.position.set(0, yTier, L.frontCradleZ);
    const rearBar = markNamedPart(makeMesh(`rack_cradle_rear_t${t + 1}`, cradleGeo, matWood));
    rearBar.position.set(0, yTier, L.rearCradleZ);
    animGroup.add(frontBar, rearBar);

    makeStrutBetween(`rack_tier_rod_f_t${t + 1}`, [-halfBarW - 0.004, yTier - 0.024, L.frontCradleZ], [halfBarW + 0.004, yTier - 0.024, L.frontCradleZ], 0.0045, matBrass, { parent: animGroup, embed: 0.010, radialSeg: 8 });
    makeStrutBetween(`rack_tier_rod_r_t${t + 1}`, [-halfBarW - 0.004, yTier - 0.024, L.rearCradleZ], [halfBarW + 0.004, yTier - 0.024, L.rearCradleZ], 0.0045, matBrass, { parent: animGroup, embed: 0.010, radialSeg: 8 });
  }
  cradleGeo.dispose();

  // 4. Crown top serving shelf, brass gallery rails, LED bar & vintage plaque
  const crownGeo = makeRecessedPanel(L.rackW + 0.024, L.crownThick, L.rackD + 0.020, 0.022, 0.010, 0.006, { upAxis: '+y' });
  const crownMesh = markNamedPart(makeMesh('rack_crown_shelf', crownGeo, matWood));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const galleryH = 0.036;
  const gx = L.rackW * 0.5 - 0.006;
  const gzF = L.rackD * 0.5 - 0.006;
  const gzB = -L.rackD * 0.5 + 0.006;
  const finialGeo = makeLatheProfile([[0, 0], [0.007, 0.002], [0.005, galleryH - 0.008], [0.0085, galleryH - 0.002], [0, galleryH + 0.004]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fin = makeMesh(`rack_gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
      fin.position.set(sx * gx, L.crownTopY - 0.004, sz > 0 ? gzF : gzB);
      animGroup.add(fin);
    }
    makeStrutBetween(`rack_gallery_side_${sx > 0 ? 'l' : 'r'}`, [sx * gx, L.crownTopY + galleryH * 0.72, gzB], [sx * gx, L.crownTopY + galleryH * 0.72, gzF], 0.0038, matBrass, { parent: animGroup, embed: 0.006, radialSeg: 8 });
  }
  makeStrutBetween('rack_gallery_rear', [-gx, L.crownTopY + galleryH * 0.72, gzB], [gx, L.crownTopY + galleryH * 0.72, gzB], 0.0038, matBrass, { parent: animGroup, embed: 0.006, radialSeg: 8 });
  finialGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.rackW * 0.68, 0.009, 0.014, 0.003, 1, 2.5);
  const ledBar = markNamedPart(makeMesh('rack_under_crown_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.crownY - L.crownThick * 0.5 - 0.003, L.rackD * 0.5 - 0.036);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.022, 0.007, 0.0025, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('rack_front_plaque', plaqueGeo, matBrass));
  mountOnBounds(plaqueMesh, crownMesh, '+z', 0.0015, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2612';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE CELLAR', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('rack_plaque_decal', plaqueMesh, matPlaqueDecal, [0.104, 0.017], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 5. Sliding sommelier accessory drawer (prismatic_slide with zeroed rest pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_sommelier_pivot', animGroup, [0, L.drawerY, L.rackD * 0.5 - 0.012], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.011, L.drawerH * 0.76, 0.003, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_sommelier_box', drawerBoxGeo, matDarkWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerVelvetGeo = makeRoundedBox(L.drawerW - 0.030, 0.006, L.drawerD - 0.030, 0.002, 1, 2.4);
  const drawerVelvet = makeMesh('drawer_velvet_liner', drawerVelvetGeo, matVelvet);
  drawerVelvet.position.set(0, -L.drawerH * 0.5 + 0.014, -L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014, L.drawerH + 0.010, 0.018, 0.005, 2, 2.5));
  const drawerFront = markNamedPart(makeMesh('drawer_sommelier_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, 0.012);
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.014, 0.016, 0.004, 1, 2.6));
  const drawerPull = markNamedPart(makeMesh('drawer_brass_pull', pullGeo, matBrass));
  drawerPull.position.set(0, 0, 0.026);
  drawerOff.add(drawerBox, drawerVelvet, drawerFront, drawerPull);
  drawerBoxGeo.dispose(); drawerVelvetGeo.dispose(); drawerFrontGeo.dispose(); pullGeo.dispose();

  // Sommelier tools inside drawer (corkscrew + 2 brass-topped stoppers)
  const toolY = -L.drawerH * 0.5 + 0.023;
  const csHandleGeo = makeRoundedBox(0.084, 0.012, 0.014, 0.004, 1, 2.5);
  const csHandle = makeMesh('sommelier_corkscrew_handle', csHandleGeo, matDarkWood);
  csHandle.position.set(-L.drawerW * 0.22, toolY, -L.drawerD * 0.48);
  csHandle.rotation.y = 0.08;
  const csShaftGeo = makeLatheProfile([[0, 0], [0.004, 0.002], [0.003, 0.056], [0, 0.058]], 8);
  const csShaft = makeMesh('sommelier_corkscrew_shaft', csShaftGeo, matBrass);
  csShaft.rotation.x = Math.PI * 0.5;
  csShaft.position.set(-L.drawerW * 0.22, toolY, -L.drawerD * 0.48);
  drawerOff.add(csHandle, csShaft);
  csHandleGeo.dispose(); csShaftGeo.dispose();

  const stopperGeo = makeLatheProfile([
    [0, 0], [0.008, 0.002], [0.010, 0.022], [0.006, 0.026], [0.014, 0.036], [0.012, 0.044], [0, 0.045]
  ], 10);
  for (const [si, sxOff, szOff] of [[1, 0.18, -0.38], [2, 0.28, -0.58]]) {
    const st = makeMesh(`sommelier_stopper_${si}`, stopperGeo, si === 1 ? matBrass : matCork);
    st.rotation.z = Math.PI * 0.5;
    st.rotation.y = 0.14 * si;
    st.position.set(L.drawerW * sxOff, toolY + 0.004, L.drawerD * szOff);
    drawerOff.add(st);
  }
  stopperGeo.dispose();

  // 6. Stylized wine bottles nestled in scalloped cradles (when enabled)
  if (hasWineBottles) {
    const bottleGlassGeo = makeLatheProfile([
      [0, 0], [0.036, 0.002], [0.040, 0.014], [0.040, 0.168],
      [0.036, 0.190], [0.024, 0.214], [0.014, 0.232],
      [0.014, 0.274], [0.016, 0.278], [0.016, 0.284], [0, 0.285]
    ], 12);
    const bottleWineGeo = makeLatheProfile([
      [0, 0.010], [0.035, 0.014], [0.035, 0.166], [0.031, 0.186], [0.018, 0.210], [0.011, 0.230], [0, 0.232]
    ], 10);
    const bottleFoilGeo = makeLatheProfile([
      [0, 0.230], [0.0148, 0.230], [0.0148, 0.274], [0.0168, 0.278], [0.0168, 0.285], [0, 0.286]
    ], 10);
    const bottleCorkGeo = makeLatheProfile([
      [0, 0.282], [0.0102, 0.282], [0.0105, 0.292], [0.009, 0.294], [0, 0.294]
    ], 8);
    const bottleLabelGeo = new THREE.CylinderGeometry(L.rBottle + 0.0012, L.rBottle + 0.0012, 0.076, 12, 1, true, -0.85, 1.7);

    const matLabelDecal = makeCanvasDecal('mat_wine_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#B8893A';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#5E1A26';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CHATEAU', w * 0.5, h * 0.42, w - 28);
      ctx2d.fillStyle = '#7A5628';
      ctx2d.font = 'bold 22px Georgia, serif';
      ctx2d.fillText('1988', w * 0.5, h * 0.72, w - 28);
    }, { width: 192, height: 128, roughness: 0.78, metalness: 0.02, transparent: false });

    const zPunt = -0.105;
    for (let t = 0; t < L.tierCount; t++) {
      const yBottle = L.plinthTopY + 0.056 + t * L.tierSpacing + 0.025;
      for (let i = 0; i < L.bottleSlots; i++) {
        const bx = -((L.bottleSlots - 1) * 0.5) * L.slotPitch + i * L.slotPitch;
        const bGrp = makeGroup(`wine_bottle_t${t + 1}_s${i + 1}`);
        bGrp.position.set(bx, yBottle, zPunt);
        bGrp.rotation.set(Math.PI * 0.5, 0, (rand() - 0.5) * 0.14);

        const wineCore = makeMesh(`wine_liquid_t${t + 1}_s${i + 1}`, bottleWineGeo, matWine, false);
        const glassShell = makeMesh(`wine_glass_t${t + 1}_s${i + 1}`, bottleGlassGeo, matGlass);
        const foilCap = makeMesh(`wine_foil_t${t + 1}_s${i + 1}`, bottleFoilGeo, matFoil);
        const corkTip = makeMesh(`wine_cork_t${t + 1}_s${i + 1}`, bottleCorkGeo, matCork, false);
        const labelBand = makeMesh(`wine_label_t${t + 1}_s${i + 1}`, bottleLabelGeo, matLabelDecal, false);
        labelBand.position.set(0, 0.095, 0);
        labelBand.rotation.y = Math.PI;

        bGrp.add(wineCore, glassShell, foilCap, corkTip, labelBand);
        animGroup.add(bGrp);
      }
    }
    bottleGlassGeo.dispose(); bottleWineGeo.dispose(); bottleFoilGeo.dispose(); bottleCorkGeo.dispose(); bottleLabelGeo.dispose();
  }

  // 7. Standard sockets & analytical collider
  addSocket('tabletop_center', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.008, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  const firstSlotY = L.plinthTopY + 0.056 + 0.025;
  const slot1X = -((L.bottleSlots - 1) * 0.5) * L.slotPitch;
  const slot2X = slot1X + L.slotPitch;
  addSocket('slot_1', animGroup, [slot1X, firstSlotY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_2', animGroup, [slot2X, firstSlotY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_wine_holder_main',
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