// Asset: arena_trophy_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Ceremonial arena trophy display pedestal with rotating trophy chalice, archive drawer, optional glass vitrine & velvet stanchions.

export const meta = {
  id: 'arena_trophy_stand',
  name: 'Arena Trophy Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['storage_display_case', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['arena', 'trophy', 'stand', 'pedestal', 'display', 'museum', 'championship', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the trophy pedestal plinth for swapping trophies or display relics',
    interior_socket: 'Inside the sliding front championship archive drawer for medals or certificates',
    top_stack: 'Crown apex above the display hood or trophy for floating arena status VFX or small ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_arena',
      options: ['grand_arena', 'esports_cyber', 'olympia_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.64,
      max: 1.00,
      step: 0.04
    },
    hasGlassCase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideStanchions: {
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
      label: 'Grand Arena Trophy Stand',
      values: { colorway: 'grand_arena', accentColor: '', standWidth: 0.80, hasGlassCase: true, hasSideStanchions: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Podium Stand',
      values: { colorway: 'olympia_marble', accentColor: '', standWidth: 0.64, hasGlassCase: false, hasSideStanchions: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Championship Showcase',
      values: { colorway: 'grand_arena', accentColor: '#FFCA3A', standWidth: 1.00, hasGlassCase: true, hasSideStanchions: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Cyber Arena Night',
      values: { colorway: 'esports_cyber', accentColor: '#00E5FF', standWidth: 0.88, hasGlassCase: true, hasSideStanchions: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Ceremonial Pedestal',
      values: { colorway: 'olympia_marble', accentColor: '#FF9E2C', standWidth: 0.72, hasGlassCase: false, hasSideStanchions: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'champion_laurel_trophy',
    'velvet_rope_stanchion',
    'arena_hall_banner',
    'esports_podium_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_arena', 'esports_cyber', 'olympia_marble'], 'grand_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.64, 1.00, 0.80);
  const hasGlassCase = options.hasGlassCase !== undefined ? Boolean(options.hasGlassCase) : true;
  const hasSideStanchions = options.hasSideStanchions !== undefined ? Boolean(options.hasSideStanchions) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, standWidth, hasGlassCase, hasSideStanchions, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    grand_arena:    { body: '#6B3E26', dark: '#36261E', brass: '#D4A24C', gold: '#F2C14E', velvet: '#A62639', glow: '#FF9E2C', glass: '#9ED8F5' },
    esports_cyber:  { body: '#2C323D', dark: '#1B2028', brass: '#B8C4D0', gold: '#E2E9F0', velvet: '#244A8E', glow: '#00E5FF', glass: '#8FD3F4' },
    olympia_marble: { body: '#D9D3C7', dark: '#545B66', brass: '#C79248', gold: '#F4C95D', velvet: '#2F6FD6', glow: '#FFE082', glass: '#B5E2FA' }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_arena;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standW = standWidth;
  const standD = standW * 0.76;
  const step1H = 0.056;
  const step2H = 0.048;
  const step1W = standW + 0.16;
  const step1D = standD + 0.16;
  const step2W = standW + 0.08;
  const step2D = standD + 0.08;
  const baseTopY = step1H + step2H;
  const bodyH = 0.646;
  const bodyTopY = baseTopY + bodyH;
  const crownH = 0.070;
  const crownW = standW + 0.08;
  const crownD = standD + 0.08;
  const plinthTopY = bodyTopY + crownH;
  const velvetH = 0.024;
  const turntableY = plinthTopY + velvetH;
  const rTurntable = Math.min(standW, standD) * 0.33;
  const caseW = standW - 0.04;
  const caseD = standD - 0.04;
  const caseH = 0.58;
  const caseTopY = plinthTopY + caseH;
  const drawerW = standW * 0.58;
  const drawerH = 0.145;
  const drawerD = standD * 0.72;
  const drawerY = baseTopY + 0.16;
  const drawerStroke = 0.26;
  const stanchionX = step1W * 0.5 + 0.22;
  const stanchionZ = step1D * 0.18;
  const stanchionH = 0.66;

  const L = strictLayout({
    standW, standD, step1H, step2H, step1W, step1D, step2W, step2D,
    baseTopY, bodyH, bodyTopY, crownH, crownW, crownD, plinthTopY,
    velvetH, turntableY, rTurntable, caseW, caseD, caseH, caseTopY,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    stanchionX, stanchionZ, stanchionH, hasGlassCase, hasSideStanchions
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_stand_body', colorway === 'olympia_marble' ? 'stone_mineral' : 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDark = makeMat('mat_stand_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.76, microKind: 'metal'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_trophy_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_arena;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_trophy_gold) matByName.mat_trophy_gold.color.set(p.gold);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_stand_glass) matByName.mat_stand_glass.color.set(p.glass);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Plinth Base & Localized Underglow Accent
  const step1Mesh = markNamedPart(makeMesh('stand_base_tier_1', bakeConvexEdgeHighlight(makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.014, 2, smoothVal)), matDark));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  const step2Mesh = markNamedPart(makeMesh('stand_base_tier_2', bakeConvexEdgeHighlight(makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.012, 2, smoothVal)), matBody));
  step2Mesh.position.set(0, L.step1H + L.step2H * 0.5, 0);
  const baseGlowStrip = makeMesh('stand_base_glow_strip', makeRoundedBox(L.step2W + 0.014, 0.012, L.step2D + 0.014, 0.004, 1, 2.6), matGlow, false);
  baseGlowStrip.position.set(0, L.step1H + 0.008, 0);
  animGroup.add(step1Mesh, step2Mesh, baseGlowStrip);

  // 2. Main Pedestal Column, Corner Pilasters & Molded Crown
  const bodyMesh = markNamedPart(makeMesh('stand_pedestal_body', makeRoundedBox(L.standW, L.bodyH, L.standD, 0.016, 2, smoothVal), matBody));
  bodyMesh.position.set(0, L.baseTopY + L.bodyH * 0.5, 0);
  const crownMesh = markNamedPart(makeMesh('stand_plinth_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.014, 2, smoothVal)), matDark));
  crownMesh.position.set(0, L.bodyTopY + L.crownH * 0.5, 0);
  const crownTrim = makeMesh('stand_crown_brass_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW + 0.016, 0.016, L.crownD + 0.016, 0.005, 1, 2.8)), matBrass);
  crownTrim.position.set(0, L.bodyTopY + L.crownH * 0.52, 0);
  animGroup.add(bodyMesh, crownMesh, crownTrim);

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.bodyH - 0.02, 0.068, 0.012, 2, 2.6));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.026, 0.084, 0.008, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.standW * 0.5 - 0.020);
      const pz = sz * (L.standD * 0.5 - 0.020);
      const pilaster = makeMesh(`stand_pilaster_${tag}`, pilasterGeo, matDark);
      pilaster.position.set(px, L.baseTopY + L.bodyH * 0.5, pz);
      const colBot = makeMesh(`stand_pilaster_cap_bot_${tag}`, collarGeo, matBrass);
      colBot.position.set(px, L.baseTopY + 0.018, pz);
      const colTop = makeMesh(`stand_pilaster_cap_top_${tag}`, collarGeo, matBrass);
      colTop.position.set(px, L.bodyTopY - 0.018, pz);
      animGroup.add(pilaster, colBot, colTop);
    }
  }
  pilasterGeo.dispose();
  collarGeo.dispose();

  // 3. Front Championship Plaque (MountOnBounds + Surface Decal)
  const plaqueW = L.standW * 0.58;
  const plaqueH = 0.175;
  const plaqueFrame = markNamedPart(makeMesh('stand_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026, 0.008, 2, 2.6)), matBrass));
  mountOnBounds(plaqueFrame, bodyMesh, '+z', 0.004, [0, 0.155, 0], animGroup);

  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`stand_plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matGold);
      rv.position.set(sx * (plaqueW * 0.5 - 0.022), L.baseTopY + L.bodyH * 0.5 + 0.155 + sy * (plaqueH * 0.5 - 0.022), L.standD * 0.5 + 0.024);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#B88930';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F4C95D';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA CHAMPION', w * 0.5, h * 0.38, w - 84);
    ctx2d.fillStyle = '#E6D8B8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('GRAND FINALS HALL', w * 0.5, h * 0.68, w - 96);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('stand_front_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Sliding Front Archive / Medal Drawer (Prismatic Slide + Hollow Cavity)
  const drawerBayBezel = makeMesh('stand_drawer_bay_bezel', makeRecessedPanel(L.drawerW + 0.044, L.drawerH + 0.040, 0.040, 0.022, 0.032, 0.006, { upAxis: '+z' }), matDark);
  drawerBayBezel.position.set(0, L.drawerY, L.standD * 0.5 - 0.008);
  animGroup.add(drawerBayBezel);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_records_pivot', animGroup, [0, L.drawerY, L.standD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('stand_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' }), matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerVelvet = makeMesh('stand_drawer_velvet', makeRoundedBox(L.drawerW - 0.044, 0.014, L.drawerD - 0.044, 0.004, 1, 2.5), matVelvet);
  drawerVelvet.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
  const drawerFront = makeMesh('stand_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020, L.drawerH + 0.014, 0.024, 0.008, 2, 2.6)), matBody);
  drawerFront.position.set(0, 0, 0.010);
  const drawerPull = makeMesh('stand_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, 0.024, 0.006, 1, 2.8)), matBrass);
  drawerPull.position.set(0, 0, 0.028);
  drawerOff.add(drawerBox, drawerVelvet, drawerFront, drawerPull);

  const medalGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.038, 0.006], [0.034, 0.012], [0, 0.012]], 12);
  for (const [mIdx, mx] of [[1, -0.065], [2, 0.065]]) {
    const medal = makeMesh(`stand_drawer_medal_${mIdx}`, medalGeo, matGold);
    medal.position.set(mx, -L.drawerH * 0.21, -L.drawerD * 0.48);
    const ribbon = makeMesh(`stand_drawer_ribbon_${mIdx}`, makeRoundedBox(0.024, 0.006, 0.075, 0.002, 1, 2.4), matVelvet);
    ribbon.position.set(mx, -L.drawerH * 0.22, -L.drawerD * 0.48 - 0.055);
    drawerOff.add(medal, ribbon);
  }
  medalGeo.dispose();

  // 5. Side Wainscoting Panels & Detailed Rear Service Panel (-Z)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sidePanel = makeMesh(`stand_side_panel_${tag}`, makeRecessedPanel(0.026, L.bodyH * 0.68, L.standD * 0.66, 0.032, 0.014, 0.006, { upAxis: sx > 0 ? '+x' : '-x' }), matBody);
    sidePanel.position.set(sx * (L.standW * 0.5 + 0.010), L.baseTopY + L.bodyH * 0.5, 0);
    const sideMedallion = makeMesh(`stand_side_emblem_${tag}`, bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.045, 0.055], [0.045, 0.055], [0.055, 0], [0, -0.068], [-0.055, 0]],
      0.016, 0.004, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }
    )), matBrass);
    sideMedallion.position.set(sx * (L.standW * 0.5 + 0.014), L.baseTopY + L.bodyH * 0.56, 0);
    animGroup.add(sidePanel, sideMedallion);
  }

  const rearServicePanel = markNamedPart(makeMesh('stand_rear_service_panel', makeRecessedPanel(L.standW * 0.66, L.bodyH * 0.68, 0.028, 0.034, 0.014, 0.006, { upAxis: '-z' }), matDark));
  rearServicePanel.position.set(0, L.baseTopY + L.bodyH * 0.5, -L.standD * 0.5 - 0.010);
  animGroup.add(rearServicePanel);

  const louverGeo = makeRoundedBox(L.standW * 0.42, 0.014, 0.016, 0.004, 1, 2.6);
  for (let li = 0; li < 3; li++) {
    const lv = makeMesh(`stand_rear_louver_${li + 1}`, louverGeo, matBrass);
    lv.position.set(0, L.baseTopY + L.bodyH * 0.62 - li * 0.038, -L.standD * 0.5 - 0.018);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const rearLockGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.014], [0.012, 0.018], [0, 0.018]], 10);
  const rearLock = makeMesh('stand_rear_service_lock', rearLockGeo, matBrass);
  rearLock.rotation.x = -Math.PI * 0.5;
  rearLock.position.set(L.standW * 0.22, L.baseTopY + L.bodyH * 0.5, -L.standD * 0.5 - 0.018);
  const rearConduit = makeMesh('stand_rear_power_port', makeRoundedBox(0.085, 0.048, 0.022, 0.006, 1, 2.6), matDark);
  rearConduit.position.set(0, L.baseTopY + 0.085, -L.standD * 0.5 - 0.014);
  animGroup.add(rearLock, rearConduit);
  rearLockGeo.dispose();

  // 6. Top Velvet Cushion, Rotating Brass Turntable & Hero Arena Trophy Cup
  const velvetPad = markNamedPart(makeMesh('stand_top_velvet_pad', makeRoundedBox(L.standW - 0.06, L.velvetH, L.standD - 0.06, 0.010, 2, 2.3), matVelvet));
  velvetPad.position.set(0, L.plinthTopY + L.velvetH * 0.5, 0);
  animGroup.add(velvetPad);

  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [0, L.turntableY, 0], {
    role: 'display_turntable',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const discGeo = makeLatheProfile([
    [0, 0], [L.rTurntable, 0], [L.rTurntable + 0.008, 0.010],
    [L.rTurntable, 0.026], [L.rTurntable - 0.014, 0.032], [0, 0.032]
  ], 18);
  const turntableDisc = markNamedPart(makeMesh('trophy_turntable_disc', discGeo, matDark));
  const turntableRing = makeMesh('trophy_turntable_glow_ring', new THREE.TorusGeometry(L.rTurntable + 0.005, 0.006, 8, 24), matGlow, false);
  turntableRing.rotation.x = Math.PI * 0.5;
  turntableRing.position.set(0, 0.016, 0);
  turntablePivot.add(turntableDisc, turntableRing);
  discGeo.dispose();

  const trophyBaseGeo = makeLatheProfile([
    [0, 0.028], [0.115, 0.028], [0.115, 0.056], [0.092, 0.064], [0.084, 0.095], [0, 0.095]
  ], 16);
  const trophyBase = markNamedPart(makeMesh('trophy_pedestal_base', trophyBaseGeo, matDark));
  const trophyCupGeo = makeLatheProfile([
    [0, 0.092], [0.072, 0.092], [0.044, 0.116], [0.028, 0.165], [0.048, 0.188],
    [0.030, 0.210], [0.062, 0.238], [0.106, 0.295], [0.128, 0.375], [0.138, 0.422],
    [0.124, 0.432], [0.112, 0.420], [0.096, 0.345], [0.060, 0.285], [0, 0.268]
  ], 22);
  const trophyCup = markNamedPart(makeMesh('trophy_hero_chalice', trophyCupGeo, matGold));
  const trophyCollar = makeMesh('trophy_waist_collar', new THREE.TorusGeometry(0.088, 0.011, 8, 20), matBrass);
  trophyCollar.rotation.x = Math.PI * 0.5;
  trophyCollar.position.set(0, 0.275, 0);
  turntablePivot.add(trophyBase, trophyCup, trophyCollar);
  trophyBaseGeo.dispose();
  trophyCupGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const handlePts = [
      [sx * 0.114, 0.398, 0],
      [sx * 0.186, 0.408, 0],
      [sx * 0.205, 0.345, 0],
      [sx * 0.162, 0.272, 0],
      [sx * 0.078, 0.242, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.013, 0.015, 0.014, 0.012, 0.011], 14, 8, {
      profile: 'strap', aspect: 0.62, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh(`trophy_handle_${tag}`, handleGeo, matBrass));
    turntablePivot.add(handleMesh);
    handleGeo.dispose();
  }

  // Asymmetric Ceremonial Sash Ribbon on Left Handle (+X)
  const sashPts = [
    [0.172, 0.378, 0.016],
    [0.198, 0.312, 0.028],
    [0.182, 0.228, 0.022],
    [0.168, 0.155, 0.032]
  ];
  const sashGeo = makeTaperedTube(sashPts, [0.014, 0.017, 0.019, 0.012], 10, 6, {
    profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, 1]
  });
  const sashMesh = makeMesh('trophy_ceremonial_sash', sashGeo, matVelvet);
  turntablePivot.add(sashMesh);
  sashGeo.dispose();

  // Energy Core Emblem (`core_pivot`) on Chalice Front
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turntablePivot, [0, 0.335, 0.118], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreBezel = makeMesh('trophy_core_bezel', new THREE.TorusGeometry(0.032, 0.007, 8, 16), matBrass);
  const coreGem = makeMesh('trophy_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0))), matGlow, false);
  coreGem.scale.set(0.85, 1.15, 0.65);
  corePivot.add(coreBezel, coreGem);

  // 7. Optional Glass Showcase Vitrine Hood (`hasGlassCase`)
  if (L.hasGlassCase) {
    const rPost = 0.011;
    const postGeo = new THREE.CylinderGeometry(rPost, rPost, L.caseH, 8);
    const shoeGeo = makeRoundedBox(0.038, 0.024, 0.038, 0.006, 1, 2.8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.caseW * 0.5);
        const cz = sz * (L.caseD * 0.5);
        const post = makeMesh(`case_corner_post_${tag}`, postGeo, matBrass);
        post.position.set(cx, L.plinthTopY + L.caseH * 0.5, cz);
        const shoe = makeMesh(`case_corner_shoe_${tag}`, shoeGeo, matDark);
        shoe.position.set(cx, L.plinthTopY + 0.012, cz);
        animGroup.add(post, shoe);
      }
    }
    postGeo.dispose();
    shoeGeo.dispose();

    const glassInset = 0.018;
    const paneThick = 0.006;
    const paneFBGeo = new THREE.BoxGeometry(L.caseW - glassInset * 2, L.caseH - 0.044, paneThick);
    const paneLRGeo = new THREE.BoxGeometry(paneThick, L.caseH - 0.044, L.caseD - glassInset * 2);
    for (const sz of [-1, 1]) {
      const pane = makeMesh(`case_glass_${sz > 0 ? 'front' : 'back'}`, paneFBGeo, matGlass, false);
      pane.position.set(0, L.plinthTopY + L.caseH * 0.5, sz * (L.caseD * 0.5));
      animGroup.add(pane);
    }
    for (const sx of [-1, 1]) {
      const pane = makeMesh(`case_glass_${sx > 0 ? 'left' : 'right'}`, paneLRGeo, matGlass, false);
      pane.position.set(sx * (L.caseW * 0.5), L.plinthTopY + L.caseH * 0.5, 0);
      animGroup.add(pane);
    }
    paneFBGeo.dispose();
    paneLRGeo.dispose();

    const canopyCap = markNamedPart(makeMesh('case_canopy_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.056, 0.046, L.caseD + 0.056, 0.012, 2, smoothVal)), matDark));
    canopyCap.position.set(0, L.caseTopY + 0.016, 0);
    const canopyTrim = makeMesh('case_canopy_brass_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.068, 0.014, L.caseD + 0.068, 0.004, 1, 2.8)), matBrass);
    canopyTrim.position.set(0, L.caseTopY + 0.002, 0);
    const finialGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.042, 0.018], [0.016, 0.036], [0.022, 0.052], [0, 0.068]], 14);
    const canopyFinial = makeMesh('case_canopy_finial', finialGeo, matGold);
    canopyFinial.position.set(0, L.caseTopY + 0.036, 0);
    animGroup.add(canopyCap, canopyTrim, canopyFinial);
    finialGeo.dispose();

    const spotGeo = new THREE.CylinderGeometry(0.016, 0.020, 0.014, 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const spot = makeMesh(`case_spotlight_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spotGeo, matGlow, false);
        spot.position.set(sx * (L.caseW * 0.32), L.caseTopY - 0.008, sz * (L.caseD * 0.30));
        animGroup.add(spot);
      }
    }
    spotGeo.dispose();
  }

  // 8. Optional Ceremonial Side Stanchions & Velvet Ropes (`hasSideStanchions`)
  if (L.hasSideStanchions) {
    const stBaseGeo = makeLatheProfile([[0, 0], [0.112, 0], [0.106, 0.020], [0.072, 0.044], [0.032, 0.068], [0, 0.068]], 14);
    const stPoleGeo = makeLatheProfile([[0, 0.058], [0.020, 0.058], [0.017, L.stanchionH - 0.05], [0.026, L.stanchionH - 0.035], [0.018, L.stanchionH - 0.018], [0, L.stanchionH - 0.018]], 12);
    const stBallGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const eyeRingGeo = new THREE.TorusGeometry(0.018, 0.005, 8, 12);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const stBase = markNamedPart(makeMesh(`stanchion_base_${tag}`, stBaseGeo, matBrass));
      stBase.position.set(sx * L.stanchionX, 0, L.stanchionZ);
      const stPole = makeMesh(`stanchion_pole_${tag}`, stPoleGeo, matBrass);
      stPole.position.set(sx * L.stanchionX, 0, L.stanchionZ);
      const stBall = makeMesh(`stanchion_finial_${tag}`, stBallGeo, matGold);
      stBall.position.set(sx * L.stanchionX, L.stanchionH + 0.004, L.stanchionZ);

      const eyeRing = makeMesh(`stand_rope_ring_${tag}`, eyeRingGeo, matBrass);
      eyeRing.rotation.y = Math.PI * 0.5;
      eyeRing.position.set(sx * (L.standW * 0.5 + 0.014), L.stanchionH - 0.048, L.stanchionZ);

      const ropePts = [];
      const xStart = sx * (L.standW * 0.5 + 0.018);
      const xEnd = sx * (L.stanchionX - 0.022);
      const yAnchor = L.stanchionH - 0.048;
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const rx = xStart + (xEnd - xStart) * t;
        const sag = 4 * t * (1 - t) * 0.115;
        ropePts.push([rx, yAnchor - sag, L.stanchionZ]);
      }
      const ropeGeo = makeTaperedTube(ropePts, 0.013, 12, 8, { profile: 'round' });
      const ropeMesh = markNamedPart(makeMesh(`stanchion_velvet_rope_${tag}`, ropeGeo, matVelvet));
      animGroup.add(stBase, stPole, stBall, eyeRing, ropeMesh);
      ropeGeo.dispose();
    }
    stBaseGeo.dispose();
    stPoleGeo.dispose();
    stBallGeo.dispose();
    eyeRingGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.016, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasGlassCase ? L.caseTopY + 0.042 : L.turntableY + 0.44, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([step1Mesh, step2Mesh, bodyMesh, crownMesh], {
    name: 'col_stand_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([turntableDisc, trophyCup], {
    name: 'col_trophy_display',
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