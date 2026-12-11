// Asset: office_desk_organizer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (prismatic_slide drawer)
// Hero Tabletop Caddy: Recessed drawer bay, stepped stationery caddy, mini focus clock & wireless dock

export const meta = {
  id: 'office_desk_organizer',
  name: 'Office Desk Organizer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_drawer', 'stationery_storage', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'organizer', 'stationery', 'storage', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the pull-out lower drawer for small office supplies or pickups',
    top_stack: 'Right-side wireless charging pad surface for phones or small desk props',
    slot_1: 'Front-left shallow tray for sticky notes, keys, or small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_birch', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasStationerySet: {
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
      label: 'Walnut & Brass Caddy',
      values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.38, hasStationerySet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Birch',
      values: { colorway: 'nordic_birch', accentColor: '', widthSpan: 0.30, hasStationerySet: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Wide Studio',
      values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 0.48, hasStationerySet: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Focus Dock',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', widthSpan: 0.40, hasStationerySet: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Shell',
      values: { colorway: 'nordic_birch', accentColor: '#FF9E2C', widthSpan: 0.44, hasStationerySet: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'minimalist_desk_lamp',
    'ergonomic_mechanical_keyboard',
    'ceramic_coffee_mug_warmer',
    'adjustable_monitor_riser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_birch', 'matte_obsidian'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.30, 0.48, 0.38);
  const hasStationerySet = options.hasStationerySet !== undefined ? Boolean(options.hasStationerySet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasStationerySet, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_brass:   { body: '#825432', trim: '#D4A24C', liner: '#4E5B52', dark: '#343A42', accent: '#C93B4B', accentAlt: '#2F6FD6', paper: '#FFF6E5', sticky: '#F6D365', glow: '#FF9E2C' },
    nordic_birch:   { body: '#D9BC92', trim: '#B8C4D0', liner: '#6E7F8D', dark: '#3E4550', accent: '#2F6FD6', accentAlt: '#3B8C5A', paper: '#FAF7F0', sticky: '#FFCC80', glow: '#00E5FF' },
    matte_obsidian: { body: '#3B424D', trim: '#C6D1DC', liner: '#505866', dark: '#242830', accent: '#E05A47', accentAlt: '#38A3A5', paper: '#F2F5F8', sticky: '#7CE0C3', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = widthSpan * S;
  const bodyD = 0.24 * S;
  const footH = 0.012 * S;
  const lowerH = 0.080 * S;
  const deckY = footH + lowerH;
  const leftBayW = bodyW * 0.62;
  const dockGap = 0.008 * S;
  const dockW = bodyW - leftBayW - dockGap;
  const leftBayCenterX = -bodyW * 0.5 + leftBayW * 0.5;
  const seamX = -bodyW * 0.5 + leftBayW + dockGap * 0.5;
  const dockCenterX = bodyW * 0.5 - dockW * 0.5;
  const dockH = lowerH - 0.008 * S;
  const dockTopY = footH + dockH;
  const drawerW = leftBayW - 0.036 * S;
  const drawerH = lowerH - 0.028 * S;
  const drawerD = bodyD - 0.036 * S;
  const drawerStroke = bodyD * 0.56;
  const caddyW = leftBayW - 0.012 * S;
  const caddyD = bodyD * 0.45;
  const caddyH = 0.145 * S;
  const caddyCenterZ = -bodyD * 0.5 + caddyD * 0.5 + 0.008 * S;
  const trayW = leftBayW - 0.016 * S;
  const trayD = bodyD * 0.42;
  const trayH = 0.032 * S;
  const trayCenterZ = bodyD * 0.5 - trayD * 0.5 - 0.012 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, deckY,
    leftBayW, dockGap, dockW, leftBayCenterX, seamX, dockCenterX, dockH, dockTopY,
    drawerW, drawerH, drawerD, drawerStroke,
    caddyW, caddyD, caddyH, caddyCenterZ,
    trayW, trayD, trayH, trayCenterZ,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
  });

  const matBody = makeMat('mat_org_body', 'wood_natural', {
    color: pal.body, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_org_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_org_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.86, metalness: 0.01, microKind: 'cork'
  });
  const matDark = makeMat('mat_org_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.82, metalness: 0.03, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_org_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.54, metalness: 0.02, microKind: 'leather'
  });
  const matAccentAlt = makeMat('mat_org_accent_alt', 'cloth_accent', {
    color: pal.accentAlt, roughness: 0.50, metalness: 0.04
  });
  const matPaper = makeMat('mat_org_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matSticky = makeMat('mat_org_sticky', 'primary_surface', {
    color: pal.sticky, roughness: 0.85, metalness: 0.0
  });
  const matGlow = makeMat('mat_org_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matClockDecal = makeCanvasDecal('mat_org_clock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3342';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10:25', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FOCUS MODE', w * 0.5, h * 0.78, w - 40);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_org_body) matByName.mat_org_body.color.set(p.body);
    if (matByName.mat_org_metal) matByName.mat_org_metal.color.set(p.trim);
    if (matByName.mat_org_liner) matByName.mat_org_liner.color.set(p.liner);
    if (matByName.mat_org_dark) matByName.mat_org_dark.color.set(p.dark);
    if (matByName.mat_org_accent) matByName.mat_org_accent.color.set(p.accent);
    if (matByName.mat_org_accent_alt) matByName.mat_org_accent_alt.color.set(p.accentAlt);
    if (matByName.mat_org_paper) matByName.mat_org_paper.color.set(p.paper);
    if (matByName.mat_org_sticky) matByName.mat_org_sticky.color.set(p.sticky);
    if (matByName.mat_org_glow) {
      matByName.mat_org_glow.color.set(g);
      setDayEmissive(matByName.mat_org_glow, g, 0.22);
      setNightEmissive(matByName.mat_org_glow, g, 1.40);
    }
    if (matByName.mat_org_clock_decal) {
      setDayEmissive(matByName.mat_org_clock_decal, g, 0.24);
      setNightEmissive(matByName.mat_org_clock_decal, g, 1.15);
    }
  });

  // 1. Non-slip rubber corner feet (embedded into lower chassis)
  const rFootBot = 0.015 * S;
  const rFootTop = 0.018 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootTop, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`organizer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.030 * S), 0, sz * (L.bodyD * 0.5 - 0.030 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Left lower pedestal with true recessed +Z drawer cavity
  const drawerHousingGeo = makeRecessedPanel(L.leftBayW, L.lowerH, L.bodyD, 0.012 * S, L.bodyD * 0.86, 0.007 * S, { upAxis: '+z' });
  const drawerHousing = markNamedPart(makeMesh('organizer_drawer_housing', drawerHousingGeo, matBody));
  drawerHousing.position.set(L.leftBayCenterX, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(drawerHousing);
  drawerHousingGeo.dispose();

  // Brushed metal structural bridge & decorative divider strip between left bay and right tech dock
  const seamStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockGap + 0.006 * S, L.lowerH - 0.006 * S, L.bodyD - 0.008 * S, 0.003 * S, 1, 2.6));
  const seamStrip = markNamedPart(makeMesh('organizer_seam_trim', seamStripGeo, matMetal));
  seamStrip.position.set(L.seamX, L.footH + (L.lowerH - 0.006 * S) * 0.5 + 0.002 * S, 0);
  animGroup.add(seamStrip);
  seamStripGeo.dispose();

  // 3. Right lower tech-dock base (stepped slightly lower and shallower than left bay for crisp silhouette)
  const dockBaseGeo = makeRoundedBox(L.dockW, L.dockH, L.bodyD - 0.010 * S, 0.010 * S, 2, L.smoothness);
  const dockBase = markNamedPart(makeMesh('organizer_dock_base', dockBaseGeo, matBody));
  dockBase.position.set(L.dockCenterX, L.footH + L.dockH * 0.5, -0.002 * S);
  animGroup.add(dockBase);
  dockBaseGeo.dispose();

  // 4. Articulated Pull-Out Drawer (prismatic_slide, zeroed pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.leftBayCenterX, L.footH + L.lowerH * 0.5, L.bodyD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('organizer_drawer_box', drawerBoxGeo, matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.015 * S, 0.005 * S, 2, L.smoothness));
  const drawerFront = markNamedPart(makeMesh('organizer_drawer_front', drawerFrontGeo, matBody));
  drawerFront.position.set(0, 0, 0.003 * S);
  drawerFrontGeo.dispose();

  const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.36, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const pullBar = markNamedPart(makeMesh('organizer_drawer_pull', pullBarGeo, matMetal));
  pullBar.position.set(0, 0, 0.022 * S);
  pullBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `organizer_pull_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.drawerW * 0.13, 0, 0.008 * S],
      [sx * L.drawerW * 0.13, 0, 0.022 * S],
      0.0035 * S,
      matMetal,
      { parent: drawerOff, embed: 0.003 * S }
    );
  }

  const drawerLinerGeo = makeRoundedBox(L.drawerW - 0.024 * S, 0.004 * S, L.drawerD - 0.024 * S, 0.0015 * S, 1, 2.5);
  const drawerLiner = makeMesh('organizer_drawer_liner', drawerLinerGeo, matLiner);
  drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
  drawerLinerGeo.dispose();
  drawerOff.add(drawerBox, drawerFront, pullBar, drawerLiner);

  // Small supplies resting inside the pull-out drawer
  if (hasStationerySet) {
    const eraserGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.4);
    const eraser = makeMesh('drawer_eraser', eraserGeo, matPaper);
    eraser.position.set(-L.drawerW * 0.22, -L.drawerH * 0.20, -L.drawerD * 0.38);
    eraser.rotation.y = 0.18;
    const eraserSleeve = makeMesh('drawer_eraser_sleeve', makeRoundedBox(0.026 * S, 0.016 * S, 0.024 * S, 0.002 * S, 1, 2.5), matAccent);
    eraserSleeve.position.set(-L.drawerW * 0.22 + 0.005 * S, -L.drawerH * 0.20, -L.drawerD * 0.38);
    eraserSleeve.rotation.y = 0.18;
    drawerOff.add(eraser, eraserSleeve);
    eraserGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.6));
    for (const [idx, cx, cz, ry] of [[1, 0.032, -0.34, -0.35], [2, 0.056, -0.58, 0.42]]) {
      const clip = makeMesh(`drawer_binder_clip_${idx}`, clipGeo, matDark);
      clip.position.set(cx * S, -L.drawerH * 0.21, cz * L.drawerD);
      clip.rotation.y = ry;
      drawerOff.add(clip);
    }
    clipGeo.dispose();
  }

  // 5. Rear Tall Stationery Caddy (open-top hollow box on deckY)
  const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.012 * S, L.caddyH * 0.86, 0.006 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('organizer_rear_caddy', caddyGeo, matBody));
  caddyMesh.position.set(L.leftBayCenterX, L.deckY + L.caddyH * 0.5 - 0.006 * S, L.caddyCenterZ);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  // Internal brushed metal vertical partition separating notebook bay & pen cup
  const divX = L.leftBayCenterX + L.caddyW * 0.12;
  const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.caddyH * 0.82, L.caddyD - 0.026 * S, 0.003 * S, 1, 2.6));
  const caddyDiv = markNamedPart(makeMesh('organizer_caddy_divider', divGeo, matMetal));
  caddyDiv.position.set(divX, L.deckY + L.caddyH * 0.44, L.caddyCenterZ);
  animGroup.add(caddyDiv);
  divGeo.dispose();

  // 6. Front-Left Shallow Sticky-Note & Accessory Tray
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('organizer_front_tray', trayGeo, matBody));
  trayMesh.position.set(L.leftBayCenterX, L.deckY + L.trayH * 0.5 - 0.005 * S, L.trayCenterZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayMatGeo = makeRoundedBox(L.trayW - 0.024 * S, 0.004 * S, L.trayD - 0.024 * S, 0.0015 * S, 1, 2.5);
  const trayMat = makeMesh('organizer_tray_liner', trayMatGeo, matLiner);
  trayMat.position.set(L.leftBayCenterX, L.deckY + 0.006 * S, L.trayCenterZ);
  animGroup.add(trayMat);
  trayMatGeo.dispose();

  // 7. Right-Side Tech Dock: Mini Focus Clock + Angled Wireless Charging Pad
  const clockW = L.dockW * 0.82;
  const clockH = 0.066 * S;
  const clockD = 0.052 * S;
  const clockZ = -L.bodyD * 0.5 + clockD * 0.5 + 0.018 * S;
  const clockBodyGeo = makeRoundedBox(clockW, clockH, clockD, 0.010 * S, 2, L.smoothness);
  const clockBody = markNamedPart(makeMesh('organizer_focus_clock', clockBodyGeo, matDark));
  clockBody.position.set(L.dockCenterX, L.dockTopY + clockH * 0.5 - 0.005 * S, clockZ);
  animGroup.add(clockBody);
  clockBodyGeo.dispose();

  const clockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(clockW - 0.014 * S, clockH - 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const clockBezel = makeMesh('organizer_clock_bezel', clockBezelGeo, matMetal);
  clockBezel.position.set(L.dockCenterX, L.dockTopY + clockH * 0.5 - 0.004 * S, clockZ + clockD * 0.5 + 0.001 * S);
  animGroup.add(clockBezel);
  clockBezelGeo.dispose();

  mountSurfaceDecal('organizer_clock_screen', clockBezel, matClockDecal, [clockW - 0.022 * S, clockH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Wireless charging pad & front phone retaining lip
  const padW = L.dockW * 0.84;
  const padD = L.bodyD * 0.48;
  const padZ = L.bodyD * 0.5 - padD * 0.5 - 0.018 * S;
  const padGeo = makeRoundedBox(padW, 0.014 * S, padD, 0.006 * S, 2, L.smoothness);
  const chargePad = markNamedPart(makeMesh('organizer_charge_pad', padGeo, matLiner));
  chargePad.position.set(L.dockCenterX, L.dockTopY + 0.004 * S, padZ);
  animGroup.add(chargePad);
  padGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW * 0.72, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const dockLip = makeMesh('organizer_dock_lip', lipGeo, matMetal);
  dockLip.position.set(L.dockCenterX, L.dockTopY + 0.014 * S, padZ + padD * 0.5 - 0.006 * S);
  animGroup.add(dockLip);
  lipGeo.dispose();

  // Localized wireless charger status LED strip
  const ledGeo = makeRoundedBox(padW * 0.42, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const statusLed = markNamedPart(makeMesh('organizer_status_led', ledGeo, matGlow, false));
  statusLed.position.set(L.dockCenterX, L.dockTopY - 0.012 * S, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // 8. Back 3/4 Polish: Rear Cable Management Bar, 3 Routing Clips, USB-C Hub Plate & Brass Nameplate
  const rearZ = -L.bodyD * 0.5;
  const cableBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const cableBar = markNamedPart(makeMesh('organizer_rear_cable_bar', cableBarGeo, matMetal));
  cableBar.position.set(0, L.footH + L.lowerH * 0.62, rearZ - 0.003 * S);
  animGroup.add(cableBar);
  cableBarGeo.dispose();

  const clipLoopGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12);
  for (const [ci, cxFrac] of [[1, -0.24], [2, 0.0], [3, 0.24]]) {
    const loop = makeMesh(`organizer_cable_clip_${ci}`, clipLoopGeo, matDark);
    loop.position.set(cxFrac * L.bodyW, L.footH + L.lowerH * 0.62, rearZ - 0.009 * S);
    animGroup.add(loop);
  }
  clipLoopGeo.dispose();

  const usbPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW * 0.62, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const usbPlate = makeMesh('organizer_rear_usb_plate', usbPlateGeo, matMetal);
  usbPlate.position.set(L.dockCenterX, L.footH + L.dockH * 0.34, rearZ + 0.002 * S);
  animGroup.add(usbPlate);
  usbPlateGeo.dispose();

  const usbPortGeo = makeRoundedBox(0.014 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  for (const [pi, px] of [[1, -0.016 * S], [2, 0.016 * S]]) {
    const port = makeMesh(`organizer_rear_usb_port_${pi}`, usbPortGeo, matDark);
    port.position.set(L.dockCenterX + px, L.footH + L.dockH * 0.34, rearZ - 0.001 * S);
    animGroup.add(port);
  }
  usbPortGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.006 * S, 0.003 * S, 1, 2.6));
  const rearBadge = makeMesh('organizer_rear_badge', badgeGeo, matMetal);
  rearBadge.position.set(L.leftBayCenterX, L.deckY + L.caddyH * 0.68, L.caddyCenterZ - L.caddyD * 0.5 - 0.001 * S);
  animGroup.add(rearBadge);
  badgeGeo.dispose();

  // 9. Toggled Hero Stationery Set (Notebooks, Pens, Ruler & Checklist Sticky Notes)
  if (hasStationerySet) {
    // 2 Standing Hardcover Notebooks in the Rear-Left Caddy Bay
    const nbBayCenterX = L.leftBayCenterX - L.caddyW * 0.18;
    const nbBayW = L.caddyW * 0.52;
    const nbSpecs = [
      { id: 1, zOff: -0.018 * S, h: 0.195 * S, thick: 0.018 * S, mat: matAccent, tiltX: -0.04, tiltZ: 0.02 },
      { id: 2, zOff: 0.012 * S,  h: 0.172 * S, thick: 0.016 * S, mat: matAccentAlt, tiltX: 0.03, tiltZ: -0.025 }
    ];
    for (const nb of nbSpecs) {
      const nbGroup = new THREE.Group();
      nbGroup.name = `stationery_notebook_grp_${nb.id}`;
      const coverGeo = makeRoundedBox(nbBayW - 0.014 * S, nb.h, nb.thick, 0.004 * S, 1, 2.5);
      const cover = markNamedPart(makeMesh(`stationery_notebook_${nb.id}`, coverGeo, nb.mat));
      cover.position.set(0, nb.h * 0.5, 0);
      const pagesGeo = makeRoundedBox(nbBayW - 0.022 * S, nb.h - 0.006 * S, nb.thick - 0.005 * S, 0.002 * S, 1, 2.5);
      const pages = makeMesh(`stationery_notebook_pages_${nb.id}`, pagesGeo, matPaper);
      pages.position.set(0.002 * S, nb.h * 0.5 + 0.004 * S, 0);
      nbGroup.add(cover, pages);
      nbGroup.position.set(nbBayCenterX, L.deckY + 0.014 * S, L.caddyCenterZ + nb.zOff);
      nbGroup.rotation.set(nb.tiltX, (rand() - 0.5) * 0.05, nb.tiltZ);
      animGroup.add(nbGroup);
      coverGeo.dispose(); pagesGeo.dispose();
    }

    // 3 Stylized Pens + Ruler in the Rear-Right Pen Cup Bay
    const penCupX = L.leftBayCenterX + L.caddyW * 0.30;
    const rPen = 0.0065 * S;
    const penBodyGeo = makeLatheProfile([
      [0, 0], [rPen * 0.72, 0], [rPen, 0.016 * S], [rPen, 0.155 * S], [rPen * 0.85, 0.170 * S], [0, 0.174 * S]
    ], 8);
    const penClipGeo = makeRoundedBox(0.003 * S, 0.036 * S, 0.005 * S, 0.001 * S, 1, 2.5);
    const penConfigs = [
      { id: 1, dx: -0.012 * S, dz: -0.014 * S, rx: -0.09, rz: 0.07, mat: matAccent },
      { id: 2, dx: 0.012 * S,  dz: -0.006 * S, rx: -0.06, rz: -0.09, mat: matDark },
      { id: 3, dx: 0.000 * S,  dz: 0.014 * S,  rx: 0.08,  rz: 0.04, mat: matAccentAlt }
    ];
    for (const pc of penConfigs) {
      const pGrp = new THREE.Group();
      pGrp.name = `stationery_pen_grp_${pc.id}`;
      const barrel = markNamedPart(makeMesh(`stationery_pen_${pc.id}`, penBodyGeo, pc.mat));
      const clip = makeMesh(`stationery_pen_clip_${pc.id}`, penClipGeo, matMetal);
      clip.position.set(0, 0.142 * S, rPen + 0.002 * S);
      pGrp.add(barrel, clip);
      pGrp.position.set(penCupX + pc.dx, L.deckY + 0.014 * S, L.caddyCenterZ + pc.dz);
      pGrp.rotation.set(pc.rx, 0.4 * pc.id, pc.rz);
      animGroup.add(pGrp);
    }
    penBodyGeo.dispose(); penClipGeo.dispose();

    // Brushed Metal Desk Ruler leaning in pen bay
    const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.195 * S, 0.005 * S, 0.0015 * S, 1, 2.6));
    const ruler = markNamedPart(makeMesh('stationery_ruler', rulerGeo, matMetal));
    ruler.position.set(penCupX + 0.014 * S, L.deckY + 0.105 * S, L.caddyCenterZ - 0.022 * S);
    ruler.rotation.set(-0.08, -0.18, -0.06);
    animGroup.add(ruler);
    rulerGeo.dispose();

    // Sticky Note Pad + Checklist Decal in Front-Left Shallow Tray
    const stickyW = Math.min(L.trayW * 0.44, 0.082 * S);
    const stickyD = Math.min(L.trayD * 0.72, 0.072 * S);
    const stickyH = 0.020 * S;
    const stickyGeo = makeRoundedBox(stickyW, stickyH, stickyD, 0.0025 * S, 1, 2.5);
    const stickyPad = markNamedPart(makeMesh('stationery_sticky_pad', stickyGeo, matSticky));
    stickyPad.position.set(L.leftBayCenterX - L.trayW * 0.18, L.deckY + 0.008 * S + stickyH * 0.5, L.trayCenterZ);
    stickyPad.rotation.y = 0.06;
    animGroup.add(stickyPad);
    stickyGeo.dispose();

    const matTodoDecal = makeCanvasDecal('mat_org_todo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.sticky;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#3B3428';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('TO DO', 18, 36, w - 36);
      ctx2d.strokeStyle = '#5B503E';
      ctx2d.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        const yLine = 68 + i * 36;
        ctx2d.strokeRect(18, yLine - 12, 16, 16);
        ctx2d.beginPath();
        ctx2d.moveTo(46, yLine - 3);
        ctx2d.lineTo(w - 22, yLine - 3);
        ctx2d.stroke();
      }
    }, { width: 192, height: 192, roughness: 0.85, metalness: 0.0 });
    mountSurfaceDecal('stationery_sticky_checklist', stickyPad, matTodoDecal, [stickyW * 0.88, stickyD * 0.88], {
      face: '+y',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.18, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.dockCenterX, L.dockTopY + 0.012 * S, padZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.leftBayCenterX + L.trayW * 0.22, L.deckY + 0.010 * S, L.trayCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_organizer_main',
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