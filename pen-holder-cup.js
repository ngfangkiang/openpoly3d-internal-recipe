// Asset: pen_holder_cup | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi desktop pen holder cup with fluted ceramic shell, weighted wood plinth,
// optional side sticky-note caddy, and tilted stationery bouquet (fountain pen, pencils, highlighter, ruler, scissors).

export const meta = {
  id: 'pen_holder_cup',
  name: 'Pen Holder Cup',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.14,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'stationery_organizer', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'pen_holder', 'cup', 'stationery', 'organizer', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cavity of the pen cup for placing extra pens, brushes, or small tools',
    top_stack: 'Top rim center reference for status signifiers or small prop attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_walnut',
      options: ['sage_walnut', 'nordic_cream', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.13,
      min: 0.10,
      max: 0.17,
      step: 0.01
    },
    hasStationery: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage & Walnut Organizer',
      values: { colorway: 'sage_walnut', accentColor: '', cupHeight: 0.13, hasStationery: true, hasSideCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Empty Cup',
      values: { colorway: 'nordic_cream', accentColor: '', cupHeight: 0.10, hasStationery: false, hasSideCaddy: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Studio Caddy',
      values: { colorway: 'studio_slate', accentColor: '', cupHeight: 0.17, hasStationery: true, hasSideCaddy: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Desk Glow',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', cupHeight: 0.14, hasStationery: true, hasSideCaddy: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cream Solo Pen Cup',
      values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', cupHeight: 0.12, hasStationery: true, hasSideCaddy: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desktop_sticky_notes',
    'minimalist_desk_lamp',
    'ergonomic_office_desk',
    'leather_desk_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_walnut', 'nordic_cream', 'studio_slate'], 'sage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.10, 0.17, 0.13);
  const hasStationery = options.hasStationery !== undefined ? Boolean(options.hasStationery) : true;
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupHeight, hasStationery, hasSideCaddy, nightMode, scale: scaleVal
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
    sage_walnut:  { body: '#5E8570', wood: '#7D512D', trim: '#D4A24C', rubber: '#32373F', paper: '#FFF6E5', inkA: '#2F6FD6', inkB: '#FF9E2C', steel: '#B8C4D0', glow: '#FF9E2C' },
    nordic_cream: { body: '#F2E8D8', wood: '#C9A477', trim: '#C8A054', rubber: '#4B525C', paper: '#FFE599', inkA: '#C93B4B', inkB: '#56A846', steel: '#C2CDD8', glow: '#FF9E2C' },
    studio_slate: { body: '#3F4754', wood: '#4D392B', trim: '#B8C4D0', rubber: '#22262E', paper: '#E8F4FA', inkA: '#00A8CC', inkB: '#FF5C8A', steel: '#C8D2DC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCup = 0.048 * S;
  const rCupTop = 0.053 * S;
  const rWall = 0.007 * S;
  const cupH = cupHeight * S;
  const footH = 0.005 * S;
  const baseH = 0.020 * S;
  const cupBotY = footH + baseH * 0.78;
  const cupTopY = cupBotY + cupH;
  const cavityFloorY = cupBotY + 0.014 * S;
  const caddyW = 0.058 * S;
  const caddyH = 0.046 * S;
  const caddyD = 0.058 * S;
  const caddyX = rCup + caddyW * 0.44;
  const caddyZ = 0.014 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rCup, rCupTop, rWall, cupH, footH, baseH, cupBotY, cupTopY, cavityFloorY,
    caddyW, caddyH, caddyD, caddyX, caddyZ, smoothVal
  });

  const matBody = makeMat('mat_cup_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matWood = makeMat('mat_cup_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matTrim = makeMat('mat_cup_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cup_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_cup_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.01
  });
  const matInkA = makeMat('mat_stationery_a', 'secondary_trim', {
    color: pal.inkA, roughness: 0.34, metalness: 0.08
  });
  const matInkB = makeMat('mat_stationery_b', 'secondary_trim', {
    color: pal.inkB, roughness: 0.46, metalness: 0.04
  });
  const matSteel = makeMat('mat_stationery_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_cup_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_cup_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E8D8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DESK CO.', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });

  const matRulerDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D6DFE8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E343E';
    for (let i = 0; i < 16; i++) {
      const y = 18 + i * 28;
      const tickW = i % 2 === 0 ? 44 : 24;
      ctx2d.fillRect(8, y, tickW, 4);
    }
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('CM', w - 12, 34, w - 58);
  }, { width: 128, height: 512, roughness: 0.26, metalness: 0.36 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cup_body) matByName.mat_cup_body.color.set(p.body);
    if (matByName.mat_cup_wood) matByName.mat_cup_wood.color.set(p.wood);
    if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(p.trim);
    if (matByName.mat_cup_rubber) matByName.mat_cup_rubber.color.set(p.rubber);
    if (matByName.mat_cup_paper) matByName.mat_cup_paper.color.set(p.paper);
    if (matByName.mat_stationery_a) matByName.mat_stationery_a.color.set(p.inkA);
    if (matByName.mat_stationery_b) matByName.mat_stationery_b.color.set(p.inkB);
    if (matByName.mat_stationery_steel) matByName.mat_stationery_steel.color.set(p.steel);
    if (matByName.mat_cup_glow) {
      matByName.mat_cup_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cup_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_cup_glow, gHex, 1.35);
    }
  });

  // 1. Weighted Wooden Plinth Base & 4 Silicone Feet
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 1.06, 0],
    [L.rCup * 1.12, L.baseH * 0.28],
    [L.rCup * 1.12, L.baseH * 0.72],
    [L.rCup * 1.04, L.baseH],
    [0, L.baseH]
  ], 24);
  const baseMesh = markNamedPart(makeMesh('cup_base_plinth', baseGeo, matWood));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.012 * S, L.footH * 0.6],
    [0.010 * S, L.footH + 0.002 * S],
    [0, L.footH + 0.002 * S]
  ], 10);
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI) / 2 + Math.PI / 4;
    const rFoot = L.rCup * 0.78;
    const foot = makeMesh(`cup_foot_${fi + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * rFoot, 0, Math.sin(ang) * rFoot);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCup * 1.01, 0.0028 * S, 8, 28);
  const ledRing = markNamedPart(makeMesh('cup_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.set(0, L.footH + L.baseH - 0.001 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // 2. Watertight Double-Walled Hollow Cup Shell
  const rInBot = L.rCup - L.rWall;
  const rInTop = L.rCupTop - L.rWall;
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.94, 0],
    [L.rCup * 0.98, 0.010 * S],
    [L.rCup, L.cupH * 0.25],
    [L.rCupTop * 0.985, L.cupH * 0.86],
    [L.rCupTop, L.cupH - 0.005 * S],
    [L.rCupTop - L.rWall * 0.35, L.cupH],
    [rInTop + L.rWall * 0.22, L.cupH],
    [rInTop, L.cupH - 0.005 * S],
    [rInBot, 0.016 * S],
    [rInBot * 0.85, 0.012 * S],
    [0, 0.012 * S]
  ], 24);
  const cupMesh = markNamedPart(makeMesh('cup_body_shell', cupGeo, matBody));
  cupMesh.position.set(0, L.cupBotY, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // 3. Sculpted Fluting Ribs & Brushed Brass Rim Collar
  const ribH = L.cupH * 0.72;
  const ribGeo = makeRoundedBox(0.009 * S, ribH, 0.008 * S, 0.003 * S, 1, L.smoothVal);
  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri * Math.PI * 2) / 8 + Math.PI / 8;
    const rMid = (L.rCup + L.rCupTop) * 0.5 - 0.0015 * S;
    const rib = makeMesh(`cup_rib_${ri + 1}`, ribGeo, matBody);
    rib.position.set(Math.sin(ang) * rMid, L.cupBotY + L.cupH * 0.50, Math.cos(ang) * rMid);
    rib.rotation.y = ang;
    rib.rotation.x = -Math.atan2(L.rCupTop - L.rCup, L.cupH);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rimCollarGeo = new THREE.TorusGeometry(L.rCupTop - L.rWall * 0.45, L.rWall * 0.58, 10, 28);
  const rimCollar = markNamedPart(makeMesh('cup_rim_collar', rimCollarGeo, matTrim));
  rimCollar.rotation.x = Math.PI / 2;
  rimCollar.position.set(0, L.cupTopY - 0.002 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // 4. Recessed Cross Divider Inside Hollow Cavity (Top-Down Detail)
  const divH = L.cupH * 0.58;
  const divSpan = rInBot * 1.92;
  const divGeoX = makeRoundedBox(divSpan, divH, 0.004 * S, 0.0015 * S, 1, 2.4);
  const divX = makeMesh('cup_divider_x', divGeoX, matWood);
  divX.position.set(0, L.cavityFloorY + divH * 0.5 - 0.002 * S, 0);
  const divGeoZ = makeRoundedBox(0.004 * S, divH - 0.003 * S, divSpan, 0.0015 * S, 1, 2.4);
  const divZ = makeMesh('cup_divider_z', divGeoZ, matWood);
  divZ.position.set(0, L.cavityFloorY + divH * 0.5 - 0.0035 * S, 0);
  animGroup.add(divX, divZ);
  divGeoX.dispose();
  divGeoZ.dispose();

  // 5. Front Nameplate + Decal (+Z) & Rear Cord-Keeper Clip (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.6));
  const plaque = markNamedPart(makeMesh('cup_front_plaque', plaqueGeo, matTrim));
  plaque.position.set(0, L.cupBotY + L.cupH * 0.28, L.rCup + 0.002 * S);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('cup_front_decal', plaque, matBadgeDecal, [0.030 * S, 0.014 * S], {
    face: '+z',
    surfaceOffset: 0.0015 * S,
    parent: animGroup
  });

  const rearClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rearClip = makeMesh('cup_rear_clip', rearClipGeo, matTrim);
  rearClip.position.set(0, L.cupBotY + L.cupH * 0.45, -(L.rCup + 0.003 * S));
  animGroup.add(rearClip);
  rearClipGeo.dispose();

  const rearRivetGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
  for (const [tag, rx] of [['l', 0.006 * S], ['r', -0.006 * S]]) {
    const rv = makeMesh(`cup_rear_rivet_${tag}`, rearRivetGeo, matSteel);
    rv.position.set(rx, L.cupBotY + L.cupH * 0.45, -(L.rCup + 0.008 * S));
    animGroup.add(rv);
  }
  rearRivetGeo.dispose();

  // 6. Optional Attached Side Caddy (Macro Asymmetry + Sticky Notes + Binder Clip)
  if (hasSideCaddy) {
    const bridgeGeo = makeRoundedBox(L.caddyW + 0.036 * S, L.baseH * 0.76, L.caddyD + 0.010 * S, 0.006 * S, 2, L.smoothVal);
    const bridge = markNamedPart(makeMesh('caddy_bridge_base', bridgeGeo, matWood));
    bridge.position.set(L.caddyX - 0.014 * S, L.footH + L.baseH * 0.38, L.caddyZ);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.006 * S, L.caddyH * 0.76, 0.005 * S, { upAxis: '+y' });
    const caddyBox = markNamedPart(makeMesh('caddy_tray_box', caddyGeo, matBody));
    caddyBox.position.set(L.caddyX, L.footH + L.baseH * 0.68 + L.caddyH * 0.5, L.caddyZ);
    animGroup.add(caddyBox);
    caddyGeo.dispose();

    const noteGeo = makeRoundedBox(L.caddyW * 0.70, 0.007 * S, L.caddyD * 0.70, 0.0015 * S, 1, 2.4);
    for (let ni = 0; ni < 3; ni++) {
      const note = makeMesh(`caddy_note_pad_${ni + 1}`, noteGeo, ni === 2 ? matInkB : matPaper);
      note.position.set(
        L.caddyX + (ni - 1) * 0.0015 * S,
        L.footH + L.baseH * 0.72 + 0.014 * S + ni * 0.0075 * S,
        L.caddyZ + (ni - 1) * 0.0012 * S
      );
      note.rotation.y = (rand() - 0.5) * 0.14;
      animGroup.add(note);
    }
    noteGeo.dispose();

    const clipBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.009 * S, 0], [0.009 * S, 0], [0.006 * S, 0.014 * S], [-0.006 * S, 0.014 * S]],
      0.016 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1 }
    ));
    const clipBody = makeMesh('caddy_binder_clip', clipBodyGeo, matRubber);
    clipBody.position.set(L.caddyX + 0.008 * S, L.footH + L.baseH * 0.72 + 0.036 * S, L.caddyZ - 0.008 * S);
    clipBody.rotation.set(0.18, -0.45, -0.22);
    animGroup.add(clipBody);
    clipBodyGeo.dispose();

    const clipWireGeo = new THREE.TorusGeometry(0.0065 * S, 0.0012 * S, 6, 12);
    const clipWire = makeMesh('caddy_clip_wire', clipWireGeo, matSteel);
    clipWire.position.set(L.caddyX + 0.010 * S, L.footH + L.baseH * 0.72 + 0.050 * S, L.caddyZ - 0.008 * S);
    clipWire.rotation.set(0.25, -0.45, 0.15);
    animGroup.add(clipWire);
    clipWireGeo.dispose();
  }

  // 7. Optional Stationery Bouquet (Analytical Tilt Guard Against Wall Clipping)
  if (hasStationery) {
    const maxTilt = Math.min(0.13, Math.max(0.05, (rInTop - 0.024 * S) / Math.max(L.cupH, 0.08 * S)));

    // 7A. Hero Fountain Pen (Front-Left Quadrant)
    const penGroup = makeGroup('stationery_fountain_pen');
    penGroup.position.set(-0.014 * S, L.cavityFloorY, 0.013 * S);
    penGroup.rotation.set(maxTilt * 0.75, 0.25, maxTilt * 0.85);
    const penLen = L.cupH + 0.072 * S;
    const penBodyGeo = makeLatheProfile([
      [0, 0], [0.0042 * S, 0.006 * S], [0.0062 * S, penLen * 0.45],
      [0.0066 * S, penLen * 0.85], [0.0052 * S, penLen * 0.96], [0, penLen]
    ], 12);
    const penBody = markNamedPart(makeMesh('fountain_pen_barrel', penBodyGeo, matInkA));
    const penRingGeo = new THREE.TorusGeometry(0.0066 * S, 0.0014 * S, 6, 14);
    const penRing = makeMesh('fountain_pen_ring', penRingGeo, matTrim);
    penRing.rotation.x = Math.PI / 2;
    penRing.position.set(0, penLen * 0.68, 0);
    const penClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0032 * S, 0.036 * S, 0.0032 * S, 0.001 * S, 1, 2.4));
    const penClip = makeMesh('fountain_pen_clip', penClipGeo, matTrim);
    penClip.position.set(0, penLen * 0.82, 0.0072 * S);
    penGroup.add(penBody, penRing, penClip);
    animGroup.add(penGroup);
    penBodyGeo.dispose(); penRingGeo.dispose(); penClipGeo.dispose();

    // 7B. Twin Sharpened Hexagonal Pencils
    const pencilConfigs = [
      { id: 1, pos: [0.014 * S, L.cavityFloorY, 0.012 * S], rot: [maxTilt * 0.65, -0.3, -maxTilt * 0.80], len: L.cupH + 0.082 * S, mat: matInkB },
      { id: 2, pos: [0.012 * S, L.cavityFloorY, -0.014 * S], rot: [-maxTilt * 0.72, 0.5, -maxTilt * 0.65], len: L.cupH + 0.062 * S, mat: matInkA }
    ];
    for (const pc of pencilConfigs) {
      const pGrp = makeGroup(`stationery_pencil_${pc.id}`);
      pGrp.position.set(pc.pos[0], pc.pos[1], pc.pos[2]);
      pGrp.rotation.set(pc.rot[0], pc.rot[1], pc.rot[2]);
      const pBarrelGeo = makeLatheProfile([
        [0, 0], [0.0046 * S, 0.003 * S], [0.0046 * S, pc.len - 0.022 * S], [0, pc.len - 0.022 * S]
      ], 6);
      const pBarrel = makeMesh(`pencil_barrel_${pc.id}`, pBarrelGeo, pc.mat);
      const pConeGeo = makeLatheProfile([
        [0, pc.len - 0.022 * S], [0.0045 * S, pc.len - 0.022 * S], [0.0012 * S, pc.len - 0.005 * S], [0, pc.len]
      ], 8);
      const pCone = makeMesh(`pencil_tip_${pc.id}`, pConeGeo, matWood);
      const pFerruleGeo = makeLatheProfile([
        [0, 0.010 * S], [0.0048 * S, 0.010 * S], [0.0048 * S, 0.022 * S], [0, 0.022 * S]
      ], 10);
      const pFerrule = makeMesh(`pencil_ferrule_${pc.id}`, pFerruleGeo, matTrim);
      pGrp.add(pBarrel, pCone, pFerrule);
      animGroup.add(pGrp);
      pBarrelGeo.dispose(); pConeGeo.dispose(); pFerruleGeo.dispose();
    }

    // 7C. Chunky Pastel Highlighter (Front-Center-Right)
    const hlGroup = makeGroup('stationery_highlighter');
    hlGroup.position.set(0.002 * S, L.cavityFloorY, 0.016 * S);
    hlGroup.rotation.set(maxTilt * 0.85, 0.12, -maxTilt * 0.25);
    const hlLen = L.cupH + 0.044 * S;
    const hlBodyGeo = makeRoundedBox(0.018 * S, hlLen * 0.72, 0.010 * S, 0.004 * S, 1, 2.4);
    const hlBody = markNamedPart(makeMesh('highlighter_body', hlBodyGeo, matPaper));
    hlBody.position.set(0, hlLen * 0.36, 0);
    const hlCapGeo = makeRoundedBox(0.019 * S, hlLen * 0.30, 0.011 * S, 0.004 * S, 1, 2.4);
    const hlCap = makeMesh('highlighter_cap', hlCapGeo, matInkB);
    hlCap.position.set(0, hlLen * 0.85, 0);
    hlGroup.add(hlBody, hlCap);
    animGroup.add(hlGroup);
    hlBodyGeo.dispose(); hlCapGeo.dispose();

    // 7D. Brushed Steel Desk Ruler (Rear-Left)
    const rulerH = L.cupH + 0.105 * S;
    const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, rulerH, 0.0036 * S, 0.0012 * S, 1, 2.6));
    const ruler = markNamedPart(makeMesh('stationery_ruler', rulerGeo, matSteel));
    ruler.position.set(-0.014 * S, L.cavityFloorY + rulerH * 0.5, -0.014 * S);
    ruler.rotation.set(-maxTilt * 0.55, 0.38, maxTilt * 0.60);
    animGroup.add(ruler);
    rulerGeo.dispose();

    mountSurfaceDecal('ruler_scale_decal', ruler, matRulerDecal, [0.020 * S, rulerH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0008 * S,
      parent: ruler
    });

    // 7E. Craft Scissors (Rear-Right)
    const scGroup = makeGroup('stationery_scissors');
    scGroup.position.set(0.010 * S, L.cavityFloorY + 0.012 * S, -0.008 * S);
    scGroup.rotation.set(-maxTilt * 0.60, -0.42, -maxTilt * 0.70);
    const bladeLen = L.cupH + 0.018 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.005 * S, 0.022 * S], [0.007 * S, bladeLen], [-0.002 * S, bladeLen], [-0.004 * S, 0.018 * S]],
      0.003 * S, 0.0008 * S, { axis: 'z', cornerRadius: 0.001 * S, bevelSegments: 1 }
    ));
    const bladeA = makeMesh('scissors_blade_a', bladeGeo, matSteel);
    bladeA.rotation.z = 0.05;
    const bladeB = makeMesh('scissors_blade_b', bladeGeo, matSteel);
    bladeB.rotation.z = -0.05;
    bladeB.position.z = 0.0032 * S;
    const loopGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 16);
    const loopL = makeMesh('scissors_handle_l', loopGeo, matRubber);
    loopL.position.set(-0.012 * S, bladeLen + 0.012 * S, 0);
    const loopR = makeMesh('scissors_handle_r', loopGeo, matRubber);
    loopR.position.set(0.012 * S, bladeLen + 0.012 * S, 0.003 * S);
    const pivotScrew = makeMesh('scissors_pivot_screw', new THREE.SphereGeometry(0.0035 * S, 8, 6), matTrim);
    pivotScrew.position.set(0, bladeLen * 0.76, 0.0025 * S);
    scGroup.add(bladeA, bladeB, loopL, loopR, pivotScrew);
    animGroup.add(scGroup);
    bladeGeo.dispose(); loopGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cupH * 0.35, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.cupTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_pen_holder_cup',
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