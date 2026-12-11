// Asset: pencil_cup_holder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted desk pencil cup holder with hollow lathe vessel, slide-out tray drawer, stationery set, and optional side caddy.

export const meta = {
  id: 'pencil_cup_holder',
  name: 'Studio Pencil Cup Holder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['surface_placement', 'openable_drawer', 'desk_organizer', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'pencil', 'cup', 'holder', 'stationery', 'organizer', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Upper cup opening for swapping or adding extra pens, brushes, or small tools',
    interior_socket: 'Inside slide-out base drawer for paperclips, thumbtacks, or small pickups',
    tabletop_center: 'Top plinth deck reference for desk-level alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'nordic_ceramic', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.13,
      max: 0.21,
      step: 0.01
    },
    hasSideCaddy: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Organizer',
      values: { colorway: 'warm_walnut', accentColor: '', cupHeight: 0.16, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Cup',
      values: { colorway: 'nordic_ceramic', accentColor: '', cupHeight: 0.13, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Caddy',
      values: { colorway: 'studio_slate', accentColor: '', cupHeight: 0.21, hasSideCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Desk',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', cupHeight: 0.17, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Ceramic Tumbler',
      values: { colorway: 'nordic_ceramic', accentColor: '#FF9E2C', cupHeight: 0.19, hasSideCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desk_sticky_note_dispenser',
    'articulated_desk_lamp',
    'wooden_monitor_riser',
    'ceramic_coffee_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'nordic_ceramic', 'studio_slate'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.13, 0.21, 0.16);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, cupHeight, hasSideCaddy, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_walnut: {
      cup: '#3B6E5C', base: '#7A4F2B', trim: '#D4A24C', rubber: '#333842',
      pencilA: '#F2B83B', pencilB: '#D94E5A', pencilC: '#3B8C5A', pencilD: '#2F6FD6',
      note: '#FFF099', glow: '#FF9E2C'
    },
    nordic_ceramic: {
      cup: '#EDE6DA', base: '#C8A47A', trim: '#B8C4D0', rubber: '#454C56',
      pencilA: '#F4A261', pencilB: '#E76F51', pencilC: '#2A9D8F', pencilD: '#457B9D',
      note: '#B8E4FF', glow: '#FFF2A6'
    },
    studio_slate: {
      cup: '#3A414C', base: '#282D36', trim: '#C2CDD8', rubber: '#1F232A',
      pencilA: '#FFCA3A', pencilB: '#FF595E', pencilC: '#8AC926', pencilD: '#1982C4',
      note: '#FFD6A5', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.010 * S;
  const plinthW = (hasSideCaddy ? 0.255 : 0.165) * S;
  const plinthH = 0.056 * S;
  const plinthD = 0.155 * S;
  const cupH = cupHeight * S;
  const rCupBot = 0.055 * S;
  const rCupTop = 0.060 * S;
  const cupWallT = 0.008 * S;
  const rCupInBot = rCupBot - cupWallT;
  const rCupInTop = rCupTop - cupWallT;
  const cupFloorT = 0.014 * S;
  const cupX = (hasSideCaddy ? -0.044 : 0.0) * S;
  const cupBaseY = footH + plinthH - 0.008 * S;
  const cupFloorY = cupBaseY + cupFloorT;
  const drawerW = plinthW - 0.032 * S;
  const drawerH = plinthH - 0.018 * S;
  const drawerD = plinthD * 0.68;
  const drawerStroke = 0.072 * S;
  const caddyW = 0.088 * S;
  const caddyH = 0.042 * S;
  const caddyD = 0.112 * S;
  const caddyX = plinthW * 0.5 - caddyW * 0.5 - 0.014 * S;
  const rFoot = 0.013 * S;
  const rPencil = 0.0072 * S;
  const rPen = 0.0084 * S;
  const rStylus = 0.0068 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, cupH,
    rCupBot, rCupTop, cupWallT, rCupInBot, rCupInTop, cupFloorT,
    cupX, cupBaseY, cupFloorY,
    drawerW, drawerH, drawerD, drawerStroke,
    caddyW, caddyH, caddyD, caddyX,
    rFoot, rPencil, rPen, rStylus
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matCup = makeMat('mat_holder_cup', 'primary_surface', {
    color: pal.cup, roughness: 0.44, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.35
  });
  const matBase = makeMat('mat_holder_base', 'wood_natural', {
    color: pal.base, roughness: 0.74, metalness: 0.02
  });
  const matTrim = makeMat('mat_holder_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_holder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWoodRaw = makeMat('mat_pencil_wood', 'wood_natural', {
    color: '#DFB98B', roughness: 0.78, metalness: 0.02
  });
  const matGraphite = makeMat('mat_pencil_graphite', 'stone_mineral', {
    color: '#2F343D', roughness: 0.38, metalness: 0.36
  });
  const matEraser = makeMat('mat_pencil_eraser', 'secondary_trim', {
    color: '#F28B96', roughness: 0.86, metalness: 0.0, microKind: 'rubber'
  });
  const matPenBody = makeMat('mat_pen_body', 'primary_surface', {
    color: '#253244', roughness: 0.36, metalness: 0.12
  });
  const matStylus = makeMat('mat_stylus_body', 'primary_surface', {
    color: '#EEF2F6', roughness: 0.32, metalness: 0.06
  });
  const matPencilA = makeMat('mat_pencil_a', 'cloth_accent', { color: pal.pencilA, roughness: 0.44, metalness: 0.04 });
  const matPencilB = makeMat('mat_pencil_b', 'cloth_accent', { color: pal.pencilB, roughness: 0.44, metalness: 0.04 });
  const matPencilC = makeMat('mat_pencil_c', 'cloth_accent', { color: pal.pencilC, roughness: 0.44, metalness: 0.04 });
  const matPencilD = makeMat('mat_pencil_d', 'cloth_accent', { color: pal.pencilD, roughness: 0.44, metalness: 0.04 });
  const matNote = makeMat('mat_sticky_note', 'secondary_trim', { color: pal.note, roughness: 0.84, metalness: 0.0 });
  const matGlow = makeMat('mat_holder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holder_cup) matByName.mat_holder_cup.color.set(p.cup);
    if (matByName.mat_holder_base) matByName.mat_holder_base.color.set(p.base);
    if (matByName.mat_holder_trim) matByName.mat_holder_trim.color.set(p.trim);
    if (matByName.mat_holder_rubber) matByName.mat_holder_rubber.color.set(p.rubber);
    if (matByName.mat_pencil_a) matByName.mat_pencil_a.color.set(p.pencilA);
    if (matByName.mat_pencil_b) matByName.mat_pencil_b.color.set(p.pencilB);
    if (matByName.mat_pencil_c) matByName.mat_pencil_c.color.set(p.pencilC);
    if (matByName.mat_pencil_d) matByName.mat_pencil_d.color.set(p.pencilD);
    if (matByName.mat_sticky_note) matByName.mat_sticky_note.color.set(p.note);
    if (matByName.mat_holder_glow) {
      matByName.mat_holder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_holder_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_holder_glow, gHex, 1.35);
    }
  });

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, L.plinthD * 0.72, 0.008 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('holder_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 1.05, L.footH * 0.65], [L.rFoot * 0.85, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`holder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), 0, sz * (L.plinthD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ledGeo = makeRoundedBox(L.plinthW * 0.42, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('plinth_led_strip', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.footH + L.plinthH - 0.005 * S, L.plinthD * 0.5 + 0.001 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const rearTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.028 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const rearTrim = markNamedPart(makeMesh('plinth_rear_trim', rearTrimGeo, matTrim));
  rearTrim.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearTrim);
  rearTrimGeo.dispose();

  const clipGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, smoothVal);
  for (const [ci, cx] of [[1, -L.plinthW * 0.26], [2, L.plinthW * 0.26]]) {
    const cClip = makeMesh(`rear_cable_clip_${ci}`, clipGeo, matRubber);
    cClip.position.set(cx, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(cClip);
  }
  clipGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.footH + L.plinthH * 0.48, L.plinthD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.008 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drawer_tray_box', trayGeo, matBase));
  trayMesh.position.set(0, 0, -L.drawerD * 0.5);
  const dFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.008 * S, L.drawerH + 0.006 * S, 0.014 * S, 0.005 * S, 2, smoothVal));
  const dFront = makeMesh('drawer_front_plate', dFrontGeo, matBase);
  dFront.position.set(0, 0, 0.006 * S);
  const dPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const dPull = markNamedPart(makeMesh('drawer_pull_handle', dPullGeo, matTrim));
  dPull.position.set(0, 0, 0.016 * S);
  drawerOff.add(trayMesh, dFront, dPull);
  trayGeo.dispose(); dFrontGeo.dispose(); dPullGeo.dispose();

  const paperclipGeo = new THREE.TorusGeometry(0.009 * S, 0.0022 * S, 6, 12);
  for (const [pi, px, pz, ry] of [[1, -0.026 * S, -0.036 * S, 0.4], [2, -0.010 * S, -0.052 * S, -0.7]]) {
    const pClip = makeMesh(`drawer_paperclip_${pi}`, paperclipGeo, matTrim);
    pClip.rotation.set(Math.PI * 0.5, 0, ry);
    pClip.position.set(px, -L.drawerH * 0.22, pz);
    drawerOff.add(pClip);
  }
  paperclipGeo.dispose();

  const miniEraserGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.3);
  const miniEraser = makeMesh('drawer_mini_eraser', miniEraserGeo, matEraser);
  miniEraser.position.set(0.026 * S, -L.drawerH * 0.16, -0.044 * S);
  miniEraser.rotation.y = 0.28;
  drawerOff.add(miniEraser);
  miniEraserGeo.dispose();

  const cupProfile = [
    [0, 0],
    [L.rCupBot - 0.005 * S, 0],
    [L.rCupBot, 0.006 * S],
    [L.rCupTop, L.cupH - 0.008 * S],
    [L.rCupTop + 0.004 * S, L.cupH - 0.002 * S],
    [L.rCupTop - 0.002 * S, L.cupH + 0.003 * S],
    [L.rCupInTop, L.cupH - 0.003 * S],
    [L.rCupInBot, L.cupFloorT],
    [0, L.cupFloorT]
  ];
  const cupGeo = makeLatheProfile(cupProfile, 24);
  const cupMesh = markNamedPart(makeMesh('pencil_cup_body', cupGeo, matCup));
  cupMesh.position.set(L.cupX, L.cupBaseY, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const rimRing = markNamedPart(makeMesh('pencil_cup_rim_ring', new THREE.TorusGeometry(L.rCupTop + 0.001 * S, 0.0042 * S, 10, 28), matTrim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(L.cupX, L.cupBaseY + L.cupH - 0.001 * S, 0);
  const collarRing = makeMesh('pencil_cup_base_collar', new THREE.TorusGeometry(L.rCupBot + 0.001 * S, 0.0048 * S, 10, 28), matTrim);
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(L.cupX, L.cupBaseY + 0.012 * S, 0);
  animGroup.add(rimRing, collarRing);

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.010 * S, 0.004 * S, 2, 2.5));
  const badgeMesh = markNamedPart(makeMesh('cup_front_badge', badgeGeo, matTrim));
  badgeMesh.position.set(L.cupX, L.cupBaseY + L.cupH * 0.56, L.rCupTop - 0.001 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_cup_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2E36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('cup_badge_label', badgeMesh, matBadgeDecal, [0.048 * S, 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const pencilShaftLen = L.cupH * 1.18;
  const pencilShaftGeo = makeLatheProfile([[0, 0], [L.rPencil, 0], [L.rPencil, pencilShaftLen], [0, pencilShaftLen]], 6);
  const pencilConeGeo = makeLatheProfile([[0, 0], [L.rPencil, 0], [L.rPencil * 0.28, 0.024 * S], [0, 0.024 * S]], 6);
  const pencilTipGeo = makeLatheProfile([[0, 0], [L.rPencil * 0.30, 0], [0, 0.010 * S]], 6);
  const ferruleGeo = makeLatheProfile([[0, 0], [L.rPencil * 1.06, 0], [L.rPencil * 1.06, 0.016 * S], [0, 0.016 * S]], 10);
  const eraserDomeGeo = makeLatheProfile([[0, 0], [L.rPencil * 0.98, 0], [L.rPencil * 0.96, 0.012 * S], [L.rPencil * 0.60, 0.017 * S], [0, 0.018 * S]], 10);

  const pencilSpecs = [
    { id: 1, bx: -0.018 * S, bz: 0.012 * S, rx: 0.11, rz: 0.12, mat: matPencilA, tipUp: true },
    { id: 2, bx: 0.016 * S, bz: 0.014 * S, rx: 0.10, rz: -0.11, mat: matPencilB, tipUp: true },
    { id: 3, bx: 0.018 * S, bz: -0.015 * S, rx: -0.11, rz: -0.10, mat: matPencilC, tipUp: false },
    { id: 4, bx: -0.004 * S, bz: -0.018 * S, rx: -0.12, rz: 0.05, mat: matPencilD, tipUp: true }
  ];

  for (const ps of pencilSpecs) {
    const pGroup = new THREE.Group();
    pGroup.name = `pencil_assembly_${ps.id}`;
    const microTilt = (rand() - 0.5) * 0.04;
    pGroup.position.set(L.cupX + ps.bx, L.cupFloorY + 0.001 * S, ps.bz);
    pGroup.rotation.set(ps.rx + microTilt, rand() * Math.PI, ps.rz - microTilt);

    const shaft = markNamedPart(makeMesh(`pencil_shaft_${ps.id}`, pencilShaftGeo, ps.mat));
    pGroup.add(shaft);
    if (ps.tipUp) {
      const cone = makeMesh(`pencil_cone_${ps.id}`, pencilConeGeo, matWoodRaw);
      cone.position.y = pencilShaftLen - 0.002 * S;
      const tip = makeMesh(`pencil_tip_${ps.id}`, pencilTipGeo, matGraphite);
      tip.position.y = pencilShaftLen + 0.020 * S;
      pGroup.add(cone, tip);
    } else {
      const fer = makeMesh(`pencil_ferrule_${ps.id}`, ferruleGeo, matTrim);
      fer.position.y = pencilShaftLen - 0.002 * S;
      const er = makeMesh(`pencil_eraser_${ps.id}`, eraserDomeGeo, matEraser);
      er.position.y = pencilShaftLen + 0.013 * S;
      pGroup.add(fer, er);
    }
    animGroup.add(pGroup);
  }
  pencilShaftGeo.dispose(); pencilConeGeo.dispose(); pencilTipGeo.dispose();
  ferruleGeo.dispose(); eraserDomeGeo.dispose();

  const penLen = L.cupH * 1.12;
  const penGroup = new THREE.Group();
  penGroup.name = 'gel_pen_assembly';
  penGroup.position.set(L.cupX + 0.004 * S, L.cupFloorY + 0.001 * S, 0.018 * S);
  penGroup.rotation.set(0.11, 0.4, -0.03);
  const penBodyGeo = makeLatheProfile([[0, 0], [L.rPen * 0.85, 0], [L.rPen, 0.015 * S], [L.rPen, penLen], [L.rPen * 0.72, penLen + 0.014 * S], [0, penLen + 0.016 * S]], 12);
  const penBody = markNamedPart(makeMesh('gel_pen_body', penBodyGeo, matPenBody));
  const penClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.044 * S, 0.006 * S, 0.0018 * S, 1, 2.5));
  const penClip = makeMesh('gel_pen_clip', penClipGeo, matTrim);
  penClip.position.set(0, penLen - 0.020 * S, L.rPen + 0.002 * S);
  penGroup.add(penBody, penClip);
  animGroup.add(penGroup);
  penBodyGeo.dispose(); penClipGeo.dispose();

  const stylusLen = L.cupH * 1.24;
  const stylusGroup = new THREE.Group();
  stylusGroup.name = 'smart_stylus_assembly';
  stylusGroup.position.set(L.cupX - 0.016 * S, L.cupFloorY + 0.001 * S, -0.010 * S);
  stylusGroup.rotation.set(-0.08, -0.5, 0.09);
  const stylusBodyGeo = makeLatheProfile([[0, 0], [L.rStylus * 0.9, 0], [L.rStylus, 0.010 * S], [L.rStylus, stylusLen], [L.rStylus * 0.6, stylusLen + 0.008 * S], [0, stylusLen + 0.010 * S]], 12);
  const stylusBody = markNamedPart(makeMesh('smart_stylus_body', stylusBodyGeo, matStylus));
  const stylusRing = makeMesh('smart_stylus_led_ring', new THREE.TorusGeometry(L.rStylus + 0.0008 * S, 0.0018 * S, 8, 16), matGlow, false);
  stylusRing.rotation.x = Math.PI * 0.5;
  stylusRing.position.y = stylusLen - 0.014 * S;
  stylusGroup.add(stylusBody, stylusRing);
  animGroup.add(stylusGroup);
  stylusBodyGeo.dispose();

  const rulerH = L.cupH * 1.32;
  const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, rulerH, 0.006 * S, 0.002 * S, 1, 2.6));
  const rulerMesh = markNamedPart(makeMesh('desk_wood_ruler', rulerGeo, matWoodRaw));
  rulerMesh.position.set(L.cupX - 0.022 * S, L.cupFloorY + rulerH * 0.5, -0.016 * S);
  rulerMesh.rotation.set(-0.08, 0.42, 0.07);
  animGroup.add(rulerMesh);
  rulerGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DFB98B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B2818';
    for (let i = 1; i < 20; i++) {
      const y = (h / 20) * i;
      const tickW = i % 5 === 0 ? w * 0.52 : w * 0.30;
      ctx2d.fillRect(0, y - 2, tickW, 4);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CM', w - 8, h * 0.12, w * 0.45);
  }, { width: 64, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('desk_ruler_ticks', rulerMesh, matRulerDecal, [0.024 * S, rulerH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0032 * S,
    parent: animGroup
  });

  if (hasSideCaddy) {
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.008 * S, L.caddyH * 0.74, 0.005 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('side_sticky_caddy', caddyGeo, matCup));
    caddyMesh.position.set(L.caddyX, L.cupBaseY + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const noteBlockGeo = makeRoundedBox(0.064 * S, 0.024 * S, 0.064 * S, 0.003 * S, 1, 2.6);
    const noteBlock = markNamedPart(makeMesh('sticky_note_pad', noteBlockGeo, matNote));
    noteBlock.position.set(L.caddyX, L.cupBaseY + 0.022 * S, -0.012 * S);
    const noteTopGeo = makeRoundedBox(0.064 * S, 0.004 * S, 0.064 * S, 0.0015 * S, 1, 2.6);
    const noteTop = makeMesh('sticky_note_top_sheet', noteTopGeo, matNote);
    noteTop.position.set(L.caddyX + 0.002 * S, L.cupBaseY + 0.036 * S, -0.010 * S);
    noteTop.rotation.y = 0.09;
    animGroup.add(noteBlock, noteTop);
    noteBlockGeo.dispose(); noteTopGeo.dispose();

    const bigEraserGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.3);
    const bigEraser = markNamedPart(makeMesh('caddy_vinyl_eraser', bigEraserGeo, matEraser));
    bigEraser.position.set(L.caddyX, L.cupBaseY + 0.018 * S, 0.032 * S);
    const sleeveGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.026 * S, 0.003 * S, 1, 2.5);
    const sleeve = makeMesh('caddy_eraser_sleeve', sleeveGeo, matPenBody);
    sleeve.position.set(L.caddyX - 0.006 * S, L.cupBaseY + 0.018 * S, 0.032 * S);
    animGroup.add(bigEraser, sleeve);
    bigEraserGeo.dispose(); sleeveGeo.dispose();
  }

  addSocket('cup_slot', animGroup, [L.cupX, L.cupBaseY + L.cupH, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.12, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [0, L.footH + L.plinthH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pencil_cup_holder',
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