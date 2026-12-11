// Asset: fletching_table | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan medieval fletching workbench with sliding tool drawer, hinged fletching jig, lantern, and optional archery rack/target.

export const meta = {
  id: 'fletching_table',
  name: 'Fletching Table',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['crafting', 'fletching', 'workbench', 'archery', 'arrows', 'table', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Main fletching workbench surface for placing arrows, bows, or crafting tools',
    interior_socket: 'Inside the sliding front fletching drawer for feathers, arrowheads, and sinew',
    slot_1: 'Right-side rack mount for hanging a quiver or spare archery gear',
    slot_2: 'Lower storage shelf center for extra arrow bundles or lumber'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_birch',
      options: ['ranger_birch', 'royal_oak', 'dark_yew']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.86,
      max: 1.30,
      step: 0.04
    },
    hasTargetAndRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Ranger Birch Bench',
      values: { colorway: 'ranger_birch', accentColor: '', tableWidth: 1.06, hasTargetAndRack: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Table',
      values: { colorway: 'dark_yew', accentColor: '', tableWidth: 0.86, hasTargetAndRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Fletcher Station',
      values: { colorway: 'royal_oak', accentColor: '', tableWidth: 1.30, hasTargetAndRack: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Bench',
      values: { colorway: 'dark_yew', accentColor: '#FF9E2C', tableWidth: 1.10, hasTargetAndRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Workbench',
      values: { colorway: 'royal_oak', accentColor: '#3B8C5A', tableWidth: 1.18, hasTargetAndRack: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hunting_longbow',
    'leather_arrow_quiver',
    'feathered_arrow_bundle',
    'archery_practice_target'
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
    makeLatheProfile, makeTaperedTube, makeFeatherGeo,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_birch', 'royal_oak', 'dark_yew'], 'ranger_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 0.86, 1.30, 1.06);
  const hasTargetAndRack = options.hasTargetAndRack !== undefined ? Boolean(options.hasTargetAndRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasTargetAndRack, openAmount, nightMode, scale: scaleVal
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
    ranger_birch: {
      topWood: '#C69B6D',
      frameWood: '#8C5C34',
      darkWood: '#5A3920',
      iron: '#3E4652',
      brass: '#D4A24C',
      leather: '#6A3E24',
      feather: '#C93B4B',
      cream: '#FFF4E0',
      straw: '#DFC07A',
      stone: '#7A828E',
      glow: '#FF9E2C'
    },
    royal_oak: {
      topWood: '#A47144',
      frameWood: '#6E4526',
      darkWood: '#482C18',
      iron: '#363E49',
      brass: '#E4B54E',
      leather: '#54331F',
      feather: '#2F6FD6',
      cream: '#FFF6E8',
      straw: '#E4C886',
      stone: '#848C98',
      glow: '#FF9E2C'
    },
    dark_yew: {
      topWood: '#7D583B',
      frameWood: '#523624',
      darkWood: '#35241A',
      iron: '#2E343D',
      brass: '#BC8C48',
      leather: '#4A2C1D',
      feather: '#3B8C5A',
      cream: '#F5E8D0',
      straw: '#C9AA68',
      stone: '#666E7A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_birch;
  const glowHex = resolveHex(accentColor, pal.glow);
  const featherHex = resolveHex(accentColor, pal.feather);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const tableW = tableWidth * S;
  const tableD = 0.64 * S;
  const tableH = 0.82 * S;
  const topThick = 0.068 * S;
  const topY = tableH - topThick * 0.5;
  const legW = 0.088 * S;
  const footH = 0.044 * S;
  const legInsetX = tableW * 0.5 - 0.082 * S;
  const legInsetZ = tableD * 0.5 - 0.076 * S;
  const legH = tableH - topThick - footH + 0.012 * S;
  const apronW = legInsetX * 2 - legW * 0.72;
  const apronH = 0.175 * S;
  const apronD = legInsetZ * 2 - legW * 0.42;
  const apronY = tableH - topThick - apronH * 0.5 + 0.004 * S;
  const shelfY = 0.21 * S;
  const shelfThick = 0.036 * S;
  const drawerW = apronW - 0.105 * S;
  const drawerH = apronH - 0.056 * S;
  const drawerD = apronD * 0.70;
  const maxDrawerSlide = 0.24 * S;
  const rShaft = 0.0085 * S;
  const rTarget = 0.175 * S;
  const rQuiver = 0.058 * S;
  const rLantern = 0.056 * S;
  const rSpool = 0.048 * S;

  const L = strictLayout({
    S, smooth, tableW, tableD, tableH, topThick, topY,
    legW, footH, legInsetX, legInsetZ, legH,
    apronW, apronH, apronD, apronY,
    shelfY, shelfThick,
    drawerW, drawerH, drawerD, maxDrawerSlide,
    rShaft, rTarget, rQuiver, rLantern, rSpool,
    hasTargetAndRack
  });

  const matTopWood = makeMat('mat_table_top', 'wood_natural', {
    color: pal.topWood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matFrameWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.frameWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matFeather = makeMat('mat_feather_accent', 'cloth_accent', {
    color: featherHex, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_feather_cream', 'primary_surface', {
    color: pal.cream, roughness: 0.64, metalness: 0.02
  });
  const matStraw = makeMat('mat_target_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_whetstone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_birch;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.feather);
    if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.topWood);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frameWood);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather) matByName.mat_leather.color.set(p.leather);
    if (matByName.mat_feather_accent) matByName.mat_feather_accent.color.set(fHex);
    if (matByName.mat_feather_cream) matByName.mat_feather_cream.color.set(p.cream);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_whetstone) matByName.mat_whetstone.color.set(p.stone);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // --- Primary Structure: Tabletop, Corner Legs, Feet, Hollow Apron Bay ---
  const topGeo = makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, L.smooth);
  const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matTopWood));
  topMesh.position.set(0, L.topY, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.044 * S, L.apronD * 0.76, 0.012 * S, { upAxis: '+z' });
  const apronMesh = markNamedPart(makeMesh('table_apron_bay', apronGeo, matFrameWood));
  apronMesh.position.set(0, L.apronY, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const legGeo = makeRoundedBox(L.legW, L.legH, L.legW, 0.014 * S, 2, L.smooth, 1.08);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.016 * S, L.footH, L.legW + 0.016 * S, 0.010 * S, 1, 3.0));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, L.topThick + 0.010 * S, 0.084 * S, 0.012 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`table_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * L.legInsetX, L.footH * 0.5, sz * L.legInsetZ);
      animGroup.add(foot);

      const leg = makeMesh(`table_leg_${tag}`, legGeo, matFrameWood);
      leg.position.set(sx * L.legInsetX, L.footH + L.legH * 0.5 - 0.006 * S, sz * L.legInsetZ);
      animGroup.add(leg);

      const cap = makeMesh(`table_corner_guard_${tag}`, cornerCapGeo, matIron);
      cap.position.set(sx * (L.tableW * 0.5 - 0.036 * S), L.topY, sz * (L.tableD * 0.5 - 0.036 * S));
      animGroup.add(cap);

      const rivet = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.tableW * 0.5 - 0.030 * S), L.tableH + 0.004 * S, sz * (L.tableD * 0.5 - 0.030 * S));
      animGroup.add(rivet);
    }
  }
  legGeo.dispose();
  footGeo.dispose();
  cornerCapGeo.dispose();

  // Rear reinforcement rail + brass maker plaque for back_34 richness
  const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW * 0.92, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const rearBrace = makeMesh('table_rear_iron_brace', rearBraceGeo, matIron);
  rearBrace.position.set(0, L.apronY, -L.apronD * 0.5 - 0.008 * S);
  animGroup.add(rearBrace);
  rearBraceGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_fletcher_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD FLETCHER', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('table_rear_plaque', apronMesh, matPlaqueDecal, [0.28 * S, 0.085 * S], {
    face: '-z',
    offsetUV: [0, 0.046 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Tabletop Fletching Blueprint & Measurement Ruler Mat Decal
  const matRulerDecal = makeCanvasDecal('mat_fletching_blueprint', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C58E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Ruler ticks along bottom edge
    ctx2d.fillStyle = '#F5DFB8';
    for (let i = 0; i <= 20; i++) {
      const tx = 28 + (i / 20) * (w - 56);
      const tickH = i % 5 === 0 ? 28 : 14;
      ctx2d.fillRect(tx - 1.5, h - 14 - tickH, 3, tickH);
    }
    // Stylized arrow fletching schematic
    ctx2d.strokeStyle = '#FFF2D6';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(64, h * 0.44);
    ctx2d.lineTo(w - 64, h * 0.44);
    ctx2d.stroke();
    // Arrowhead
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.beginPath();
    ctx2d.moveTo(w - 52, h * 0.44);
    ctx2d.lineTo(w - 92, h * 0.32);
    ctx2d.lineTo(w - 84, h * 0.44);
    ctx2d.lineTo(w - 92, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    // Fletching vanes
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(64, h * 0.44);
    ctx2d.lineTo(136, h * 0.24);
    ctx2d.lineTo(154, h * 0.44);
    ctx2d.lineTo(136, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F5DFB8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLETCHING SCALE · 28 IN', w * 0.5, 40, w - 48);
  }, { width: 512, height: 256, roughness: 0.68, metalness: 0.04 });
  mountSurfaceDecal('table_top_ruler_mat', topMesh, matRulerDecal, [L.tableW * 0.44, L.tableD * 0.44], {
    face: '+y',
    offsetUV: [-0.04 * S, -0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Lower Slatted Storage Shelf + Arrow Shaft Bundle + Bowstring Spool ---
  const sideRailGeo = makeRoundedBox(0.046 * S, 0.048 * S, L.legInsetZ * 2, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`shelf_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matDarkWood);
    rail.position.set(sx * L.legInsetX, L.shelfY, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const slatW = L.legInsetX * 2 - 0.02 * S;
  const slatD = 0.088 * S;
  const slatGeo = makeRoundedBox(slatW, L.shelfThick, slatD, 0.008 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sz = -0.17 * S + i * 0.114 * S;
    const slat = makeMesh(`shelf_slat_${i + 1}`, slatGeo, matFrameWood);
    slat.position.set(0, L.shelfY + 0.004 * S, sz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Analytical 3-2-1 pyramid bundle of 6 wooden arrow shafts on lower shelf
  const shelfTopY = L.shelfY + L.shelfThick * 0.5 + 0.004 * S;
  const bundleLen = Math.min(L.tableW * 0.54, 0.62 * S);
  const shaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft, bundleLen, 8);
  shaftGeo.rotateZ(Math.PI / 2);
  const bundleCenterX = -L.tableW * 0.10;
  const bundleCenterZ = 0.03 * S;
  const rStep = L.rShaft * 2.08;
  const pyramidOffsets = [
    [0, -rStep], [0, 0], [0, rStep],
    [L.rShaft * Math.sqrt(3), -rStep * 0.5], [L.rShaft * Math.sqrt(3), rStep * 0.5],
    [L.rShaft * 2 * Math.sqrt(3), 0]
  ];
  for (let i = 0; i < pyramidOffsets.length; i++) {
    const [dy, dz] = pyramidOffsets[i];
    const shaft = makeMesh(`shelf_shaft_${i + 1}`, shaftGeo, matTopWood);
    shaft.position.set(bundleCenterX + (rand() - 0.5) * 0.015 * S, shelfTopY + L.rShaft + dy, bundleCenterZ + dz);
    animGroup.add(shaft);
  }
  shaftGeo.dispose();

  // Twin leather perimeter straps wrapping the shaft bundle
  const strapLoopPts = [
    [0, 0.002 * S, -rStep * 1.45],
    [0, L.rShaft * 1.2, -rStep * 1.50],
    [0, L.rShaft * 3.8, -rStep * 0.55],
    [0, L.rShaft * 4.7, 0],
    [0, L.rShaft * 3.8, rStep * 0.55],
    [0, L.rShaft * 1.2, rStep * 1.50],
    [0, 0.002 * S, rStep * 1.45]
  ];
  const bundleStrapGeo = makeTaperedTube(strapLoopPts, 0.008 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.5 });
  for (const [idx, sxOff] of [[1, -bundleLen * 0.28], [2, bundleLen * 0.28]]) {
    const strap = makeMesh(`shelf_bundle_strap_${idx}`, bundleStrapGeo, matLeather);
    strap.position.set(bundleCenterX + sxOff, shelfTopY, bundleCenterZ);
    animGroup.add(strap);
  }
  bundleStrapGeo.dispose();

  // Coiled bowstring spool on right side of lower shelf
  const spoolGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.014 * S],
    [L.rSpool * 0.56, 0.018 * S], [L.rSpool * 0.56, 0.088 * S],
    [L.rSpool, 0.092 * S], [L.rSpool, 0.106 * S], [0, 0.106 * S]
  ], 14);
  const spoolMesh = markNamedPart(makeMesh('bowstring_spool', spoolGeo, matDarkWood));
  spoolMesh.position.set(L.tableW * 0.27, shelfTopY - 0.002 * S, -0.02 * S);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  const cordGeo = makeLatheProfile([
    [0, 0.019 * S], [L.rSpool * 0.80, 0.022 * S], [L.rSpool * 0.86, 0.053 * S], [L.rSpool * 0.80, 0.084 * S], [0, 0.087 * S]
  ], 14);
  const cordMesh = makeMesh('bowstring_cord_wrap', cordGeo, matCream);
  cordMesh.position.copy(spoolMesh.position);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // --- Articulated Joint 1: Sliding Tool Drawer (prismatic_slide) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, L.apronY, L.apronD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxDrawerSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    pos: [0, 0, openAmount * L.maxDrawerSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_tray_box', drawerBoxGeo, matDarkWood));
  drawerBox.position.set(0, -0.002 * S, -L.drawerD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.036 * S, L.drawerH + 0.024 * S, 0.028 * S, 0.009 * S, 2, L.smooth);
  const drawerFace = markNamedPart(makeMesh('drawer_front_panel', drawerFaceGeo, matTopWood));
  drawerFace.position.set(0, 0, 0.012 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const handlePts = [
    [-0.068 * S, 0, 0.022 * S],
    [-0.058 * S, 0, 0.058 * S],
    [0, 0, 0.064 * S],
    [0.058 * S, 0, 0.058 * S],
    [0.068 * S, 0, 0.022 * S]
  ];
  const drawerHandleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.011 * S, 12, 8, { profile: 'round' }));
  const drawerHandle = markNamedPart(makeMesh('drawer_brass_pull', drawerHandleGeo, matBrass));
  drawerOffset.add(drawerHandle);
  drawerHandleGeo.dispose();

  const rosetteGeo = new THREE.CylinderGeometry(0.019 * S, 0.021 * S, 0.012 * S, 10);
  rosetteGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const ros = makeMesh(`drawer_pull_rosette_${sx > 0 ? 'l' : 'r'}`, rosetteGeo, matIron);
    ros.position.set(sx * 0.068 * S, 0, 0.025 * S);
    drawerOffset.add(ros);
  }
  rosetteGeo.dispose();

  // Drawer interior loot: steel arrowheads + spare feathers + wax puck
  const headGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.052 * S, 4)));
  headGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 3; i++) {
    const ah = makeMesh(`drawer_arrowhead_${i + 1}`, headGeo, matIron);
    ah.position.set(-L.drawerW * 0.24 + i * 0.044 * S, -L.drawerH * 0.14, -L.drawerD * 0.34);
    ah.rotation.y = (i - 1) * 0.22;
    drawerOffset.add(ah);
  }
  headGeo.dispose();

  const spareFeatherGeo = makeFeatherGeo(0.14 * S, 0.036 * S, 0.006 * S, { segL: 5, ringPts: 6, droop: 0.04, side: 'r', style: 'avian_organic' });
  for (let i = 0; i < 2; i++) {
    const sf = makeMesh(`drawer_feather_${i + 1}`, spareFeatherGeo, i === 0 ? matFeather : matCream);
    sf.position.set(L.drawerW * 0.16 + i * 0.04 * S, -L.drawerH * 0.10, -L.drawerD * 0.62);
    sf.rotation.set(0.05, -0.35 + i * 0.25, 0.12);
    drawerOffset.add(sf);
  }
  spareFeatherGeo.dispose();

  // --- Articulated Joint 2: Fletching Jig + Hinged Clamp Lever (lever_pivot) ---
  const jigX = -L.tableW * 0.14;
  const jigZ = 0.06 * S;
  const jigBaseW = 0.36 * S;
  const jigBaseH = 0.026 * S;
  const jigBaseD = 0.13 * S;
  const jigBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(jigBaseW, jigBaseH, jigBaseD, 0.008 * S, 1, 2.6));
  const jigBase = markNamedPart(makeMesh('fletching_jig_base', jigBaseGeo, matIron));
  jigBase.position.set(jigX, L.tableH + jigBaseH * 0.5 - 0.004 * S, jigZ);
  animGroup.add(jigBase);
  jigBaseGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.022 * S, 0], [0.018 * S, 0.072 * S], [0.008 * S, 0.072 * S], [0.006 * S, 0.046 * S], [-0.006 * S, 0.046 * S], [-0.008 * S, 0.072 * S], [-0.018 * S, 0.072 * S]],
    0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const [idx, dx] of [[1, -0.13 * S], [2, 0.13 * S]]) {
    const cradle = makeMesh(`jig_nock_cradle_${idx}`, cradleGeo, matBrass);
    cradle.position.set(jigX + dx, L.tableH + jigBaseH - 0.006 * S, jigZ);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // Work-in-progress arrow resting in the fletching jig
  const wipShaftLen = 0.48 * S;
  const wipShaftGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, wipShaftLen, 8);
  wipShaftGeo.rotateZ(Math.PI / 2);
  const wipY = L.tableH + jigBaseH + 0.048 * S;
  const wipShaft = markNamedPart(makeMesh('wip_arrow_shaft', wipShaftGeo, matTopWood));
  wipShaft.position.set(jigX + 0.02 * S, wipY, jigZ);
  animGroup.add(wipShaft);
  wipShaftGeo.dispose();

  const wipTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.015 * S, 0.046 * S, 4)));
  wipTipGeo.rotateZ(-Math.PI / 2);
  const wipTip = makeMesh('wip_arrow_head', wipTipGeo, matIron);
  wipTip.position.set(jigX + 0.02 * S + wipShaftLen * 0.5 + 0.018 * S, wipY, jigZ);
  animGroup.add(wipTip);
  wipTipGeo.dispose();

  const vaneGeo = makeFeatherGeo(0.105 * S, 0.028 * S, 0.005 * S, { segL: 4, ringPts: 6, droop: 0.02, side: 'l', style: 'avian_organic' });
  for (let v = 0; v < 3; v++) {
    const vane = makeMesh(`wip_arrow_vane_${v + 1}`, vaneGeo, v === 0 ? matCream : matFeather);
    const ang = (v * Math.PI * 2) / 3;
    vane.position.set(jigX - 0.18 * S, wipY + Math.cos(ang) * 0.009 * S, jigZ + Math.sin(ang) * 0.009 * S);
    vane.rotation.set(ang, Math.PI / 2, 0);
    animGroup.add(vane);
  }
  vaneGeo.dispose();

  // Hinged Fletching Clamp Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [jigX - 0.04 * S, L.tableH + jigBaseH + 0.018 * S, jigZ - 0.048 * S], {
    role: 'jig_clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [-openAmount * 0.72, 0, 0]
  });

  const clampArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.072 * S, 0.005 * S, 1, 2.6));
  const clampArm = makeMesh('jig_clamp_jaw', clampArmGeo, matBrass);
  clampArm.position.set(0, 0.036 * S, 0.038 * S);
  leverOffset.add(clampArm);
  clampArmGeo.dispose();

  const leverStem = makeStrutBetween('jig_lever_stem', [0, 0, 0], [0, 0.095 * S, -0.012 * S], [0.009 * S, 0.008 * S], matIron, {
    embed: 0.008 * S, parent: leverOffset
  });
  void leverStem;

  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.004 * S], [0.022 * S, 0.020 * S], [0.018 * S, 0.036 * S], [0, 0.040 * S]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('jig_lever_grip', knobGeo, matFeather));
  leverKnob.position.set(0, 0.090 * S, -0.012 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // --- Tabletop Props: Brass Workbench Lantern, Whetstone & Knife, Feather Cup ---
  const lanX = L.tableW * 0.34;
  const lanZ = -L.tableD * 0.21;
  const lanBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 1.05, 0.022 * S], [L.rLantern * 0.85, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const lanBase = markNamedPart(makeMesh('workbench_lantern_base', lanBaseGeo, matBrass));
  lanBase.position.set(lanX, L.tableH - 0.004 * S, lanZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.74, 0.115 * S, 12);
  const lanGlass = makeMesh('workbench_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, L.tableH + 0.086 * S, lanZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lanFlame = markNamedPart(makeMesh('workbench_lantern_core', lanFlameGeo, matGlow, false));
  lanFlame.scale.set(0.85, 1.45, 0.85);
  lanFlame.position.set(lanX, L.tableH + 0.082 * S, lanZ);
  animGroup.add(lanFlame);
  lanFlameGeo.dispose();

  const lanCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.08, 0], [L.rLantern * 0.92, 0.022 * S],
    [L.rLantern * 0.42, 0.052 * S], [L.rLantern * 0.22, 0.068 * S], [0, 0.072 * S]
  ], 14);
  const lanCap = makeMesh('workbench_lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanX, L.tableH + 0.140 * S, lanZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const rx = Math.cos(a) * L.rLantern * 0.88;
    const rz = Math.sin(a) * L.rLantern * 0.88;
    makeStrutBetween(`lantern_strut_${i + 1}`, [lanX + rx, L.tableH + 0.024 * S, lanZ + rz], [lanX + rx, L.tableH + 0.146 * S, lanZ + rz], 0.005 * S, matIron, {
      embed: 0.006 * S, parent: animGroup
    });
  }

  const lanRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 12);
  const lanRing = makeMesh('workbench_lantern_ring', lanRingGeo, matIron);
  lanRing.position.set(lanX, L.tableH + 0.224 * S, lanZ);
  animGroup.add(lanRing);
  lanRingGeo.dispose();

  // Whetstone & Carving Knife on front-right worktop
  const stoneX = L.tableW * 0.28;
  const stoneZ = L.tableD * 0.18;
  const whetGeo = makeRoundedBox(0.145 * S, 0.036 * S, 0.066 * S, 0.008 * S, 2, 2.4);
  const whetMesh = markNamedPart(makeMesh('table_whetstone', whetGeo, matStone));
  whetMesh.position.set(stoneX, L.tableH + 0.015 * S, stoneZ);
  whetMesh.rotation.y = -0.24;
  animGroup.add(whetMesh);
  whetGeo.dispose();

  const knifeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.105 * S, 0.004 * S], [0.125 * S, 0.022 * S], [0, 0.024 * S]],
    0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const knifeBlade = makeMesh('fletching_knife_blade', knifeBladeGeo, matIron);
  knifeBlade.position.set(stoneX - 0.055 * S, L.tableH + 0.036 * S, stoneZ - 0.010 * S);
  knifeBlade.rotation.y = 0.32;
  animGroup.add(knifeBlade);
  knifeBladeGeo.dispose();

  const knifeGripGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.4);
  const knifeGrip = makeMesh('fletching_knife_grip', knifeGripGeo, matLeather);
  knifeGrip.position.set(stoneX - 0.088 * S, L.tableH + 0.038 * S, stoneZ + 0.002 * S);
  knifeGrip.rotation.y = 0.32;
  animGroup.add(knifeGrip);
  knifeGripGeo.dispose();

  // Leather Feather Cup with fanned feathers on rear-left corner
  const cupX = -L.tableW * 0.34;
  const cupZ = -L.tableD * 0.19;
  const cupGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.052 * S, 0.095 * S], [0.044 * S, 0.098 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const cupMesh = markNamedPart(makeMesh('feather_leather_cup', cupGeo, matLeather));
  cupMesh.position.set(cupX, L.tableH - 0.004 * S, cupZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const cupFeatherGeo = makeFeatherGeo(0.18 * S, 0.044 * S, 0.006 * S, { segL: 5, ringPts: 6, droop: 0.06, side: 'l', style: 'avian_organic' });
  for (let f = 0; f < 4; f++) {
    const fMesh = makeMesh(`cup_feather_${f + 1}`, cupFeatherGeo, f % 2 === 0 ? matFeather : matCream);
    const fa = (f / 4) * Math.PI * 2 + 0.4;
    fMesh.position.set(cupX + Math.cos(fa) * 0.014 * S, L.tableH + 0.055 * S, cupZ + Math.sin(fa) * 0.014 * S);
    fMesh.rotation.set(-Math.PI / 2 + 0.24, fa, 0.18);
    animGroup.add(fMesh);
  }
  cupFeatherGeo.dispose();

  // --- Structural Toggle: Side Archery Target Disc + Rear Bow/Arrow Rack + Side Quiver ---
  if (L.hasTargetAndRack) {
    // 1. Side-Mounted Archery Practice Target (+X side)
    const targetX = L.tableW * 0.5 + 0.064 * S;
    const targetY = L.apronY - 0.06 * S;
    const targetZ = 0.02 * S;
    const targetThick = 0.078 * S;
    const targetGeo = makeLatheProfile([
      [0, -targetThick * 0.5],
      [L.rTarget * 0.92, -targetThick * 0.5],
      [L.rTarget, -targetThick * 0.34],
      [L.rTarget, targetThick * 0.34],
      [L.rTarget * 0.92, targetThick * 0.5],
      [0, targetThick * 0.5]
    ], 20);
    targetGeo.rotateZ(-Math.PI / 2);
    const targetDisc = markNamedPart(makeMesh('side_archery_target', targetGeo, matStraw));
    targetDisc.position.set(targetX, targetY, targetZ);
    animGroup.add(targetDisc);
    targetGeo.dispose();

    // Twin iron mounting struts bridging target solidly to right-side legs
    makeStrutBetween('target_mount_top', [L.legInsetX, targetY + 0.07 * S, targetZ], [targetX - 0.01 * S, targetY + 0.07 * S, targetZ], 0.012 * S, matIron, {
      embed: 0.016 * S, parent: animGroup
    });
    makeStrutBetween('target_mount_bot', [L.legInsetX, targetY - 0.07 * S, targetZ], [targetX - 0.01 * S, targetY - 0.07 * S, targetZ], 0.012 * S, matIron, {
      embed: 0.016 * S, parent: animGroup
    });

    // Circular bullseye decal (clipCircle: true + shape: 'circle')
    const matBullseye = makeCanvasDecal('mat_target_bullseye', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rings = [
        [0.48, '#FFF5E1'],
        [0.37, '#2E343D'],
        [0.27, '#2F6FD6'],
        [0.18, '#C93B4B'],
        [0.09, '#F2B83B']
      ];
      for (const [rFrac, col] of rings) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * rFrac, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });
    mountSurfaceDecal('target_bullseye_decal', targetDisc, matBullseye, [L.rTarget * 1.66, L.rTarget * 1.66], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // 2 Test arrows embedded into the archery target
    const testArrowGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.28 * S, 8);
    testArrowGeo.rotateZ(Math.PI / 2);
    const testVaneGeo = makeFeatherGeo(0.075 * S, 0.022 * S, 0.004 * S, { segL: 4, ringPts: 6, droop: 0.02, side: 'r', style: 'avian_organic' });
    for (const [idx, dy, dz, rz, ry] of [[1, 0.018 * S, -0.014 * S, 0.14, -0.10], [2, -0.042 * S, 0.036 * S, -0.08, 0.12]]) {
      const aMesh = makeMesh(`target_test_arrow_${idx}`, testArrowGeo, matTopWood);
      aMesh.position.set(targetX + 0.135 * S, targetY + dy, targetZ + dz);
      aMesh.rotation.set(0, ry, rz);
      animGroup.add(aMesh);

      const vMesh = makeMesh(`target_test_vane_${idx}`, testVaneGeo, idx === 1 ? matFeather : matCream);
      vMesh.position.set(targetX + 0.23 * S, targetY + dy + Math.sin(rz) * 0.09 * S, targetZ + dz - Math.sin(ry) * 0.09 * S);
      vMesh.rotation.set(0, -Math.PI / 2 + ry, rz);
      animGroup.add(vMesh);
    }
    testArrowGeo.dispose();
    testVaneGeo.dispose();

    // 2. Rear Raised Tool & Bow Rack (anchored on rear tabletop edge)
    const rackZ = -L.tableD * 0.42;
    const rackH = 0.44 * S;
    const rackSpanX = L.tableW * 0.38;
    const postGeo = makeRoundedBox(0.046 * S, rackH, 0.046 * S, 0.009 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const post = makeMesh(`rear_rack_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matFrameWood);
      post.position.set(sx * rackSpanX, L.tableH + rackH * 0.5 - 0.014 * S, rackZ);
      animGroup.add(post);

      const pRiv = makeMesh(`rear_rack_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      pRiv.position.set(sx * rackSpanX, L.tableH + rackH - 0.048 * S, rackZ + 0.024 * S);
      animGroup.add(pRiv);
    }
    postGeo.dispose();

    const barGeo = makeRoundedBox(rackSpanX * 2 + 0.10 * S, 0.056 * S, 0.036 * S, 0.009 * S, 1, 2.4);
    const topBar = markNamedPart(makeMesh('rear_rack_crossbar', barGeo, matDarkWood));
    topBar.position.set(0, L.tableH + rackH - 0.052 * S, rackZ);
    animGroup.add(topBar);
    barGeo.dispose();

    // Twin brass bow-holder pegs protruding forward (+Z)
    for (const sx of [-1, 1]) {
      makeStrutBetween(`rack_bow_peg_${sx > 0 ? 'l' : 'r'}`, [sx * rackSpanX * 0.58, L.tableH + rackH - 0.052 * S, rackZ], [sx * rackSpanX * 0.58, L.tableH + rackH - 0.036 * S, rackZ + 0.088 * S], [0.009 * S, 0.007 * S], matBrass, {
        embed: 0.010 * S, parent: animGroup
      });
    }

    // Crafted Recurve Bow resting horizontally on the rear rack pegs
    const bowHalfW = Math.min(L.tableW * 0.44, 0.48 * S);
    const bowY = L.tableH + rackH - 0.030 * S;
    const bowZ = rackZ + 0.056 * S;
    const bowPts = [
      [-bowHalfW, bowY - 0.045 * S, bowZ + 0.010 * S],
      [-bowHalfW * 0.68, bowY + 0.042 * S, bowZ + 0.010 * S],
      [-bowHalfW * 0.25, bowY + 0.015 * S, bowZ + 0.010 * S],
      [0, bowY + 0.008 * S, bowZ + 0.010 * S],
      [bowHalfW * 0.25, bowY + 0.015 * S, bowZ + 0.010 * S],
      [bowHalfW * 0.68, bowY + 0.042 * S, bowZ + 0.010 * S],
      [bowHalfW, bowY - 0.045 * S, bowZ + 0.010 * S]
    ];
    const bowGeo = makeTaperedTube(bowPts, [0.008 * S, 0.014 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.014 * S, 0.008 * S], 22, 8, {
      profile: 'round'
    });
    const bowMesh = markNamedPart(makeMesh('rack_recurve_bow', bowGeo, matTopWood));
    animGroup.add(bowMesh);
    bowGeo.dispose();

    const bowGripGeo = makeRoundedBox(0.082 * S, 0.044 * S, 0.044 * S, 0.010 * S, 1, 2.4);
    const bowGrip = makeMesh('rack_bow_leather_grip', bowGripGeo, matLeather);
    bowGrip.position.set(0, bowY + 0.008 * S, bowZ + 0.010 * S);
    animGroup.add(bowGrip);
    bowGripGeo.dispose();

    makeStrutBetween('rack_bow_string', [-bowHalfW + 0.01 * S, bowY - 0.040 * S, bowZ + 0.010 * S], [bowHalfW - 0.01 * S, bowY - 0.040 * S, bowZ + 0.010 * S], 0.003 * S, matCream, {
      embed: 0.005 * S, parent: animGroup
    });

    // 3. Left-Side Hanging Leather Quiver (-X side) with 3 finished arrows
    const quivX = -L.tableW * 0.5 - 0.056 * S;
    const quivY = L.apronY - 0.14 * S;
    const quivZ = -0.02 * S;
    const quivGeo = makeLatheProfile([
      [0, 0], [L.rQuiver * 0.72, 0], [L.rQuiver * 0.88, 0.16 * S],
      [L.rQuiver, 0.34 * S], [L.rQuiver * 0.84, 0.34 * S], [L.rQuiver * 0.66, 0.04 * S], [0, 0.04 * S]
    ], 14);
    const quivMesh = markNamedPart(makeMesh('side_leather_quiver', quivGeo, matLeather));
    quivMesh.position.set(quivX, quivY, quivZ);
    quivMesh.rotation.z = 0.14;
    animGroup.add(quivMesh);
    quivGeo.dispose();

    makeStrutBetween('quiver_strap_bracket', [-L.legInsetX, quivY + 0.24 * S, quivZ], [quivX + 0.01 * S, quivY + 0.26 * S, quivZ], 0.012 * S, matBrass, {
      embed: 0.016 * S, parent: animGroup
    });

    const qArrowGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.22 * S, 8);
    const qFeatherGeo = makeFeatherGeo(0.088 * S, 0.026 * S, 0.005 * S, { segL: 4, ringPts: 6, droop: 0.03, side: 'l', style: 'avian_organic' });
    for (let i = 0; i < 3; i++) {
      const qa = (i / 3) * Math.PI * 2 + 0.3;
      const qx = quivX - 0.046 * S + Math.cos(qa) * 0.020 * S;
      const qz = quivZ + Math.sin(qa) * 0.020 * S;
      const qShaft = makeMesh(`quiver_arrow_shaft_${i + 1}`, qArrowGeo, matTopWood);
      qShaft.position.set(qx, quivY + 0.36 * S, qz);
      qShaft.rotation.z = 0.14 + (i - 1) * 0.05;
      animGroup.add(qShaft);

      const qVane = makeMesh(`quiver_arrow_vane_${i + 1}`, qFeatherGeo, i === 1 ? matCream : matFeather);
      qVane.position.set(qx - 0.014 * S, quivY + 0.44 * S, qz);
      qVane.rotation.set(-Math.PI / 2, qa, 0.14);
      animGroup.add(qVane);
    }
    qArrowGeo.dispose();
    qFeatherGeo.dispose();
  }

  rivetGeo.dispose();

  // --- Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.tableH, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.10, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.tableW * 0.5 + 0.06 * S, L.apronY, 0], [0, Math.PI / 2, 0], {
    accepts: ['ammo_quiver', 'tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, shelfTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fletching_table_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_fletching_drawer',
    type: 'box',
    parentNode: drawerOffset,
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