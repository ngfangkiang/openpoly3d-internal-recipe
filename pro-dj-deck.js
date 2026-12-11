// Asset: pro_dj_deck | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pro_dj_deck',
  name: 'Pro DJ Deck Console',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'music_performance', 'customizable_colorway'],
  sceneTags: ['dj', 'turntable', 'music', 'stage', 'mixer', 'console', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center mixer deck surface for headphones, mic, or small stage props',
    interior_socket: 'Inside pull-out vinyl and headphone storage drawer',
    monitor_slot: 'Rear riser shelf for laptop, FX unit, or tablet controller'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'club_obsidian',
      options: ['club_obsidian', 'retro_walnut', 'cyber_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.10,
      max: 1.56,
      step: 0.08
    },
    hasMonitorRiser: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Club Obsidian Deck',
      values: { colorway: 'club_obsidian', accentColor: '', deckWidth: 1.32, hasMonitorRiser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bedroom Deck',
      values: { colorway: 'cyber_white', accentColor: '', deckWidth: 1.10, hasMonitorRiser: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Festival Headliner Rig',
      values: { colorway: 'club_obsidian', accentColor: '#FF3B6B', deckWidth: 1.56, hasMonitorRiser: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Afterhours Neon Set',
      values: { colorway: 'club_obsidian', accentColor: '#00E5FF', deckWidth: 1.40, hasMonitorRiser: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Walnut Console',
      values: { colorway: 'retro_walnut', accentColor: '#FF9E2C', deckWidth: 1.24, hasMonitorRiser: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_subwoofer_stack',
    'studio_dj_headphones',
    'vinyl_record_crate',
    'stage_truss_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['club_obsidian', 'retro_walnut', 'cyber_white'], 'club_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 1.10, 1.56, 1.32);
  const hasMonitorRiser = options.hasMonitorRiser !== undefined ? Boolean(options.hasMonitorRiser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, deckWidth, hasMonitorRiser, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    club_obsidian: { body: '#2B303A', trim: '#3D4452', metal: '#B8C4D0', dark: '#1D2129', rubber: '#262A30', vinyl: '#1A1D22', glowA: '#00E5FF', glowB: '#FF3B6B' },
    retro_walnut:  { body: '#363A42', trim: '#8B5A32', metal: '#D4A24C', dark: '#23262C', rubber: '#2C2826', vinyl: '#1C1B1A', glowA: '#FF9E2C', glowB: '#3FB950' },
    cyber_white:   { body: '#E6ECF2', trim: '#C6D0DC', metal: '#9AA8B8', dark: '#2E3440', rubber: '#39404C', vinyl: '#20242C', glowA: '#00E5FF', glowB: '#7C4DFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.club_obsidian;
  const glowAHex = resolveHex(accentColor, pal.glowA);
  const glowBHex = pal.glowB;

  const deckW = deckWidth * S;
  const deckD = 0.62 * S;
  const tableY = 0.80 * S;
  const chassisH = 0.12 * S;
  const footH = 0.04 * S;
  const legH = tableY - chassisH + 0.015 * S;
  const apronH = 0.13 * S;
  const apronY = tableY - chassisH - apronH * 0.5 + 0.008 * S;
  const drawerW = Math.min(0.46, deckWidth * 0.34) * S;
  const drawerH = 0.105 * S;
  const drawerD = 0.44 * S;
  const drawerStroke = 0.26 * S;
  const mixerW = Math.min(0.34, deckWidth * 0.25) * S;
  const mixerD = 0.48 * S;
  const platterX = deckW * 0.315;
  const rPlatter = Math.min(0.172, deckWidth * 0.128) * S;
  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, deckW, deckD, tableY, chassisH, footH, legH, apronH, apronY,
    drawerW, drawerH, drawerD, drawerStroke, mixerW, mixerD, platterX, rPlatter, smoothVal,
    hasMonitorRiser
  });

  const matBody = makeMat('mat_dj_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_dj_trim', colorway === 'retro_walnut' ? 'wood_natural' : 'secondary_trim', {
    color: pal.trim, roughness: colorway === 'retro_walnut' ? 0.72 : 0.42, metalness: colorway === 'retro_walnut' ? 0.02 : 0.18
  });
  const matMetal = makeMat('mat_dj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_dj_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_dj_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_dj_vinyl', 'primary_surface', {
    color: pal.vinyl, roughness: 0.18, metalness: 0.14
  });
  const matGlowA = makeMat('mat_dj_glow_a', 'emissive_core', {
    color: glowAHex, roughness: 0.14, metalness: 0.06,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlowB = makeMat('mat_dj_glow_b', 'emissive_core', {
    color: glowBHex, roughness: 0.14, metalness: 0.06,
    emissive: glowBHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: glowBHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowBHex, nightEmissiveIntensity: 1.40
  });
  const matGlass = makeMat('mat_dj_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.club_obsidian;
    const gA = rHex(applied.accentColor, p.glowA);
    if (matByName.mat_dj_body) matByName.mat_dj_body.color.set(p.body);
    if (matByName.mat_dj_trim) matByName.mat_dj_trim.color.set(p.trim);
    if (matByName.mat_dj_metal) matByName.mat_dj_metal.color.set(p.metal);
    if (matByName.mat_dj_dark) matByName.mat_dj_dark.color.set(p.dark);
    if (matByName.mat_dj_rubber) matByName.mat_dj_rubber.color.set(p.rubber);
    if (matByName.mat_dj_vinyl) matByName.mat_dj_vinyl.color.set(p.vinyl);
    if (matByName.mat_dj_glow_a) {
      matByName.mat_dj_glow_a.color.set(gA);
      setDayEmissive(matByName.mat_dj_glow_a, gA, 0.32);
      setNightEmissive(matByName.mat_dj_glow_a, gA, 1.55);
    }
    if (matByName.mat_dj_glow_b) {
      matByName.mat_dj_glow_b.color.set(p.glowB);
      setDayEmissive(matByName.mat_dj_glow_b, p.glowB, 0.28);
      setNightEmissive(matByName.mat_dj_glow_b, p.glowB, 1.40);
    }
  });

  // 1. Primary Console Chassis & Side Cheeks
  const chassisGeo = makeRoundedBox(L.deckW, L.chassisH, L.deckD, 0.018 * S, 2, L.smoothVal);
  const chassisMesh = markNamedPart(makeMesh('dj_console_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.tableY - L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.chassisH + 0.022 * S, L.deckD + 0.014 * S, 0.010 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`dj_side_cheek_${tag}`, cheekGeo, matTrim));
    cheek.position.set(sgn * (L.deckW * 0.5 + 0.014 * S), L.tableY - L.chassisH * 0.5 + 0.004 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 2. Stand Legs, Isolation Feet, Stretchers & Front Booth Fascia
  const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, L.footH], [0, L.footH]], 12);
  const legGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.028 * S, L.legH], [0, L.legH]], 12);
  const legX = L.deckW * 0.5 - 0.075 * S;
  const legZ = L.deckD * 0.5 - 0.075 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`dj_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * legX, 0, sz * legZ);
      const leg = markNamedPart(makeMesh(`dj_leg_${tag}`, legGeo, matDark));
      leg.position.set(sx * legX, L.footH * 0.5, sz * legZ);
      animGroup.add(foot, leg);
    }
    makeStrutBetween(
      `dj_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
      [sx * legX, 0.16 * S, -legZ],
      [sx * legX, 0.16 * S, legZ],
      0.016 * S, matMetal, { parent: animGroup, embed: 0.016 * S }
    );
  }
  makeStrutBetween('dj_stretcher_rear', [-legX, 0.16 * S, -legZ], [legX, 0.16 * S, -legZ], 0.016 * S, matMetal, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('dj_stretcher_front', [-legX, 0.16 * S, legZ], [legX, 0.16 * S, legZ], 0.016 * S, matMetal, { parent: animGroup, embed: 0.016 * S });
  footGeo.dispose();
  legGeo.dispose();

  const fasciaW = L.deckW - 0.18 * S;
  const fasciaH = 0.36 * S;
  const fasciaY = 0.36 * S;
  const fasciaGeo = makeRecessedPanel(fasciaW, fasciaH, 0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('dj_front_fascia', fasciaGeo, matBody));
  fasciaMesh.position.set(0, fasciaY, legZ - 0.008 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const plaqueW = fasciaW * 0.62;
  const plaqueH = fasciaH * 0.56;
  const plaqueFrame = makeMesh('dj_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, 2.6)), matDark);
  mountOnBounds(plaqueFrame, fasciaMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);

  const matEqDecal = makeCanvasDecal('mat_dj_eq_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const barCount = 16;
    const barW = (w - 64) / barCount;
    const heights = [0.32, 0.58, 0.78, 0.48, 0.88, 0.64, 0.92, 0.72, 0.84, 0.54, 0.76, 0.42, 0.66, 0.82, 0.50, 0.36];
    for (let i = 0; i < barCount; i++) {
      const bh = heights[i] * (h * 0.52);
      const bx = 32 + i * barW + 3;
      const by = h * 0.76 - bh;
      ctx2d.fillStyle = i % 3 === 0 ? '#FF3B6B' : '#00E5FF';
      ctx2d.fillRect(bx, by, barW - 6, bh);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LIVE MIX · STAGE DECK', w * 0.5, h * 0.92, w - 48);
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.10,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('dj_front_eq_decal', plaqueFrame, matEqDecal, [plaqueW * 0.92, plaqueH * 0.88], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 3. Under-Deck Pull-Out Utility Drawer (Prismatic Slide)
  const apronFrame = makeMesh('dj_apron_housing', makeRoundedBox(L.drawerW + 0.06 * S, L.apronH, L.drawerD + 0.04 * S, 0.008 * S, 1, 2.5), matDark);
  apronFrame.position.set(0, L.apronY, 0.02 * S);
  animGroup.add(apronFrame);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.deckD * 0.5 - 0.06 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh('dj_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('dj_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matBody);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('dj_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matMetal);
  drawerPull.position.set(0, 0, 0.024 * S);
  const stowedSleeve = makeMesh('dj_drawer_vinyl_sleeve', makeRoundedBox(L.drawerW * 0.74, 0.014 * S, L.drawerD * 0.68, 0.003 * S, 1, 2.6), matGlowB);
  stowedSleeve.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
  drawerOff.add(drawerBox, drawerFront, drawerPull, stowedSleeve);

  // 4. Back 3/4 Service Panel, XLR Audio Patch Bay & Cable Tray
  const rearBayW = L.deckW * 0.64;
  const rearBayH = 0.088 * S;
  const rearBay = markNamedPart(makeMesh('dj_rear_patch_bay', makeRecessedPanel(rearBayW, rearBayH, 0.028 * S, 0.014 * S, 0.014 * S, 0.004 * S), matDark));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.tableY - L.chassisH * 0.5, -L.deckD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);

  const jackGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.016 * S], [0, 0.016 * S]], 10);
  for (const jx of [-0.20, -0.13, -0.06, 0.06, 0.13, 0.20]) {
    const jack = makeMesh(`dj_rear_xlr_${Math.round((jx + 1) * 100)}`, jackGeo, matMetal);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx * S, L.tableY - L.chassisH * 0.5, -L.deckD * 0.5 - 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const cableTray = markNamedPart(makeMesh('dj_rear_cable_tray', makeRecessedPanel(L.deckW * 0.66, 0.075 * S, 0.085 * S, 0.010 * S, 0.060 * S, 0.004 * S, { upAxis: '+y' }), matDark));
  cableTray.position.set(0, L.apronY - 0.055 * S, -L.deckD * 0.5 + 0.08 * S);
  animGroup.add(cableTray);

  // 5. Center Mixer Section: OLED Waveform Screen, EQ Knobs, Channel Faders & Crossfader
  const mixerPlate = markNamedPart(makeMesh('dj_mixer_faceplate', bakeConvexEdgeHighlight(makeRoundedBox(L.mixerW, 0.014 * S, L.mixerD, 0.006 * S, 1, 2.6)), matDark));
  mixerPlate.position.set(0, L.tableY + 0.004 * S, 0.01 * S);
  animGroup.add(mixerPlate);

  const oledW = L.mixerW * 0.78;
  const oledD = 0.11 * S;
  const oledFrame = markNamedPart(makeMesh('dj_oled_frame', makeRecessedPanel(oledW, 0.018 * S, oledD, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' }), matMetal));
  oledFrame.position.set(0, L.tableY + 0.012 * S, -0.155 * S);
  animGroup.add(oledFrame);

  const matOledDecal = makeCanvasDecal('mat_dj_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('128.0 BPM', 18, 38, w * 0.45);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SYNC ON', w - 18, 38, w * 0.40);
    for (let i = 0; i < 42; i++) {
      const x = 16 + i * ((w - 32) / 42);
      const h1 = 16 + ((i * 37) % 34);
      const h2 = 12 + ((i * 53) % 30);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.fillRect(x, h * 0.50 - h1 * 0.5, 6, h1);
      ctx2d.fillStyle = '#FF3B6B';
      ctx2d.fillRect(x, h * 0.80 - h2 * 0.5, 6, h2);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('dj_oled_screen', oledFrame, matOledDecal, [oledW * 0.86, oledD * 0.82], {
    face: '+y', surfaceOffset: 0.002 * S, parent: animGroup
  });

  const oledGlass = makeMesh('dj_oled_glass', makeRoundedBox(oledW * 0.88, 0.004 * S, oledD * 0.84, 0.0015 * S, 1, 2.5), matGlass, false);
  oledGlass.position.set(0, L.tableY + 0.025 * S, -0.155 * S);
  animGroup.add(oledGlass);

  const rKnob = 0.016 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.86, 0.024 * S], [0, 0.024 * S]], 10);
  const knobCapGeo = makeLatheProfile([[0, 0], [rKnob * 0.78, 0], [rKnob * 0.72, 0.006 * S], [0, 0.006 * S]], 10);
  for (const sgn of [-1, 1]) {
    const chTag = sgn > 0 ? 'l' : 'r';
    const kx = sgn * (L.mixerW * 0.27);
    for (const [ki, kz] of [[1, -0.055], [2, -0.002], [3, 0.050]]) {
      const kBody = makeMesh(`dj_eq_knob_${chTag}_${ki}`, knobGeo, matRubber);
      kBody.position.set(kx, L.tableY + 0.008 * S, kz * S);
      const kCap = makeMesh(`dj_eq_cap_${chTag}_${ki}`, knobCapGeo, matMetal);
      kCap.position.set(kx, L.tableY + 0.030 * S, kz * S);
      animGroup.add(kBody, kCap);
    }
    const faderTrack = makeMesh(`dj_fader_track_${chTag}`, makeRoundedBox(0.016 * S, 0.008 * S, 0.095 * S, 0.003 * S, 1, 2.5), matBody);
    faderTrack.position.set(sgn * (L.mixerW * 0.22), L.tableY + 0.010 * S, 0.135 * S);
    const faderCap = makeMesh(`dj_fader_cap_${chTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matMetal);
    faderCap.position.set(sgn * (L.mixerW * 0.22), L.tableY + 0.020 * S, (0.12 + sgn * 0.018) * S);
    const vuBar = makeMesh(`dj_vu_meter_${chTag}`, makeRoundedBox(0.012 * S, 0.008 * S, 0.088 * S, 0.003 * S, 1, 2.5), sgn > 0 ? matGlowA : matGlowB, false);
    vuBar.position.set(sgn * 0.018 * S, L.tableY + 0.011 * S, 0.135 * S);
    animGroup.add(faderTrack, faderCap, vuBar);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  const cfTrack = makeMesh('dj_crossfader_track', makeRoundedBox(L.mixerW * 0.56, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matBody);
  cfTrack.position.set(0, L.tableY + 0.010 * S, 0.215 * S);
  animGroup.add(cfTrack);

  const cfStroke = L.mixerW * 0.22;
  const crossfaderPivot = markNamedPart(mountPivotAtLocal('crossfader_pivot', animGroup, [0, L.tableY + 0.018 * S, 0.215 * S], {
    role: 'crossfader_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-cfStroke, cfStroke] },
    defaultOpenRatio: 0.5
  }));
  const cfOff = makeOffsetGroup(crossfaderPivot, 'crossfader_slide_offset', { pos: [(openAmount - 0.5) * cfStroke * 1.2, 0, 0] });
  const cfCap = makeMesh('dj_crossfader_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.032 * S, 0.004 * S, 1, 2.6)), matMetal);
  cfOff.add(cfCap);

  // 6. Dual Spinning Turntable Platters, LED Cue Rings, Tonearms & Performance Pads
  const platterBaseGeo = makeLatheProfile([[0, 0], [L.rPlatter + 0.016 * S, 0], [L.rPlatter + 0.010 * S, 0.018 * S], [0, 0.018 * S]], 24);
  const vinylDiscGeo = makeLatheProfile([[0, 0], [L.rPlatter, 0], [L.rPlatter, 0.014 * S], [L.rPlatter * 0.36, 0.016 * S], [0, 0.016 * S]], 24);
  const spindleGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.007 * S, 0.028 * S], [0, 0.028 * S]], 10);
  const ledRingGeo = new THREE.TorusGeometry(L.rPlatter + 0.007 * S, 0.005 * S, 8, 28);
  const gimbalGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 12);
  const padGeo = makeRoundedBox(0.038 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.5);

  const matLabelL = makeCanvasDecal('mat_dj_vinyl_label_l', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#141820';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#141820';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DECK A', w * 0.5, h * 0.36, w * 0.65);
    ctx2d.fillText('33 RPM', w * 0.5, h * 0.72, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

  const matLabelR = makeCanvasDecal('mat_dj_vinyl_label_r', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#141820';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DECK B', w * 0.5, h * 0.36, w * 0.65);
    ctx2d.fillText('33 RPM', w * 0.5, h * 0.72, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.platterX;
    const pz = -0.025 * S;
    const deckGlowMat = sgn > 0 ? matGlowA : matGlowB;

    const pBase = makeMesh(`dj_platter_base_${tag}`, platterBaseGeo, matMetal);
    pBase.position.set(px, L.tableY - 0.002 * S, pz);
    animGroup.add(pBase);

    const pRing = makeMesh(`dj_platter_ring_${tag}`, ledRingGeo, deckGlowMat, false);
    pRing.rotation.x = Math.PI * 0.5;
    pRing.position.set(px, L.tableY + 0.015 * S, pz);
    animGroup.add(pRing);

    const platterPivot = markNamedPart(mountPivotAtLocal(`platter_${tag}_pivot`, animGroup, [px, L.tableY + 0.016 * S, pz], {
      role: 'rotor_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
    }));
    const vinylMesh = makeMesh(`dj_vinyl_disc_${tag}`, vinylDiscGeo, matVinyl);
    const spindleMesh = makeMesh(`dj_vinyl_spindle_${tag}`, spindleGeo, matMetal);
    platterPivot.add(vinylMesh, spindleMesh);

    const labelDiam = L.rPlatter * 0.64;
    mountSurfaceDecal(`dj_vinyl_label_${tag}`, vinylMesh, sgn > 0 ? matLabelL : matLabelR, [labelDiam, labelDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: platterPivot
    });

    // Tonearm Assembly
    const armOriginX = px + sgn * (L.rPlatter * 0.84);
    const armOriginZ = pz - L.rPlatter * 0.82;
    const gimbal = makeMesh(`dj_tonearm_gimbal_${tag}`, gimbalGeo, matMetal);
    gimbal.position.set(armOriginX, L.tableY - 0.002 * S, armOriginZ);
    animGroup.add(gimbal);

    const toneTubeGeo = makeTaperedTube([
      [armOriginX, L.tableY + 0.032 * S, armOriginZ],
      [armOriginX - sgn * 0.018 * S, L.tableY + 0.036 * S, armOriginZ + 0.095 * S],
      [armOriginX - sgn * 0.055 * S, L.tableY + 0.035 * S, armOriginZ + 0.165 * S]
    ], [0.006 * S, 0.005 * S, 0.0045 * S], 12, 8);
    const toneTube = makeMesh(`dj_tonearm_tube_${tag}`, toneTubeGeo, matMetal);
    animGroup.add(toneTube);
    toneTubeGeo.dispose();

    const headshell = makeMesh(`dj_headshell_${tag}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5), matDark);
    headshell.position.set(armOriginX - sgn * 0.062 * S, L.tableY + 0.034 * S, armOriginZ + 0.178 * S);
    headshell.rotation.y = -sgn * 0.36;
    animGroup.add(headshell);

    // 4 RGB Performance Pads along front edge of each deck
    for (let pi = 0; pi < 4; pi++) {
      const padX = px + (pi - 1.5) * 0.052 * S;
      const pad = makeMesh(`dj_perf_pad_${tag}_${pi + 1}`, padGeo, deckGlowMat, false);
      pad.position.set(padX, L.tableY + 0.006 * S, 0.215 * S);
      animGroup.add(pad);
    }
  }
  platterBaseGeo.dispose();
  vinylDiscGeo.dispose();
  spindleGeo.dispose();
  ledRingGeo.dispose();
  gimbalGeo.dispose();
  padGeo.dispose();

  // 7. Optional Studio Monitor Speaker Riser & Center FX Shelf (Structure Knob)
  if (hasMonitorRiser) {
    const riserZ = -L.deckD * 0.42;
    const spkX = L.deckW * 0.38;
    const spkBaseY = L.tableY + 0.20 * S;
    const shelfY = L.tableY + 0.155 * S;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(`dj_riser_post_${tag}`, [sgn * spkX, L.tableY - 0.015 * S, riserZ], [sgn * spkX, spkBaseY + 0.015 * S, riserZ], 0.016 * S, matDark, { parent: animGroup });

      const spkGroup = new THREE.Group();
      spkGroup.name = `dj_monitor_speaker_${tag}`;
      spkGroup.position.set(sgn * spkX, spkBaseY + 0.105 * S, riserZ);
      spkGroup.rotation.y = -sgn * 0.30;

      const cabGeo = makeRecessedPanel(0.18 * S, 0.22 * S, 0.17 * S, 0.016 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
      const cab = markNamedPart(makeMesh(`dj_speaker_cab_${tag}`, cabGeo, matBody));
      const wooferGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.014 * S], [0.022 * S, 0.004 * S], [0, 0.012 * S]], 16);
      const woofer = makeMesh(`dj_speaker_woofer_${tag}`, wooferGeo, matRubber);
      woofer.rotation.x = Math.PI * 0.5;
      woofer.position.set(0, -0.032 * S, 0.076 * S);
      const tweeter = makeMesh(`dj_speaker_tweeter_${tag}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matMetal);
      tweeter.position.set(0, 0.054 * S, 0.078 * S);
      const spkLed = makeMesh(`dj_speaker_led_${tag}`, new THREE.SphereGeometry(0.007 * S, 8, 6), sgn > 0 ? matGlowA : matGlowB, false);
      spkLed.position.set(0.055 * S, 0.078 * S, 0.084 * S);
      spkGroup.add(cab, woofer, tweeter, spkLed);
      animGroup.add(spkGroup);
      cabGeo.dispose();
      wooferGeo.dispose();
    }

    makeStrutBetween('dj_riser_crossbar', [-spkX, shelfY - 0.012 * S, riserZ], [spkX, shelfY - 0.012 * S, riserZ], 0.013 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    const fxShelf = markNamedPart(makeMesh('dj_fx_riser_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.mixerW * 1.15, 0.020 * S, 0.20 * S, 0.007 * S, 2, 2.5)), matTrim));
    fxShelf.position.set(0, shelfY, riserZ + 0.035 * S);
    animGroup.add(fxShelf);
  }

  // 8. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.tableY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [0, hasMonitorRiser ? L.tableY + 0.165 * S : L.tableY, -L.deckD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dj_console_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_dj_drawer',
    type: 'box',
    parentNode: drawerOff,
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