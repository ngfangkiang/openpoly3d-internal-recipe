// Asset: wire_dish_drainer | Pack: interior | OpenPoly3D V1.0 Recipe
// Two-tier countertop wire dish drainer with pull-out ribbed drip tray, swivel drain spout,
// bamboo carry handles, clip-on cutlery caddy, side cup prongs, and optional glazed dishware.

export const meta = {
  id: 'wire_dish_drainer',
  name: 'Wire Dish Drainer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.40,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'kitchen_organizer', 'sliding_drip_tray', 'customizable_colorway'],
  sceneTags: ['kitchen', 'dish_drainer', 'wire_rack', 'interior', 'countertop', 'organizer', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower wire basket drying bay for bowls, pans, or small kitchenware',
    slot_1: 'Clip-on side cutlery caddy compartment for utensils and kitchen tools',
    top_stack: 'Top tier drying deck for stacking plates or kitchen towels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_chrome',
      options: ['brushed_chrome', 'matte_obsidian', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasUpperTier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDishes: {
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
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Two-Tier Chrome Drainer',
      values: { colorway: 'brushed_chrome', accentColor: '', rackWidth: 0.48, hasUpperTier: true, hasDishes: true, openAmount: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Wire Rack',
      values: { colorway: 'matte_obsidian', accentColor: '', rackWidth: 0.38, hasUpperTier: false, hasDishes: false, openAmount: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Family Sage Rack',
      values: { colorway: 'sage_ceramic', accentColor: '', rackWidth: 0.62, hasUpperTier: true, hasDishes: true, openAmount: 0.6, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Tray Extended',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', rackWidth: 0.52, hasUpperTier: true, hasDishes: false, openAmount: 0.8, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Tier Loaded Rack',
      values: { colorway: 'sage_ceramic', accentColor: '#2F6FD6', rackWidth: 0.44, hasUpperTier: false, hasDishes: true, openAmount: 0.2, scale: 1.05 }
    }
  },
  relatedAssets: [
    'kitchen_ceramic_bowl_set',
    'wooden_cutting_board',
    'countertop_knife_block',
    'soap_dispenser_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_chrome', 'matte_obsidian', 'sage_ceramic'], 'brushed_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.38, 0.62, 0.48);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const hasDishes = options.hasDishes !== undefined ? Boolean(options.hasDishes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, rackWidth, hasUpperTier, hasDishes, openAmount, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_chrome: {
      wire: '#C6D0DA', tray: '#58626E', wood: '#B6824C', rubber: '#323842',
      caddy: '#E6EAEF', ceramic: '#F7F3EA', accent: '#3B8C5A', glass: '#9AD8F4'
    },
    matte_obsidian: {
      wire: '#363C46', tray: '#262B33', wood: '#9C6B3F', rubber: '#1E2228',
      caddy: '#454C58', ceramic: '#EFECE6', accent: '#D48A3C', glass: '#A2D6EC'
    },
    sage_ceramic: {
      wire: '#B9C4BC', tray: '#6C8476', wood: '#C89B65', rubber: '#3E4B44',
      caddy: '#DCE5DD', ceramic: '#FAF6EE', accent: '#C95A49', glass: '#A6DFDF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_chrome;
  const accentHex = resolveHex(accentColor, pal.accent);

  const rackW = rackWidth * S;
  const rackD = 0.34 * S;
  const footH = 0.016 * S;
  const rFoot = 0.014 * S;
  const trayH = 0.026 * S;
  const trayY = footH + trayH * 0.5 + 0.004 * S;
  const trayW = rackW + 0.024 * S;
  const trayD = rackD + 0.022 * S;
  const traySlide = 0.14 * S;
  const basketBotY = footH + trayH + 0.016 * S;
  const basketH = 0.125 * S;
  const basketTopY = basketBotY + basketH;
  const upperY = basketTopY + 0.145 * S;
  const upperW = rackW * 0.86;
  const upperD = rackD * 0.78;
  const rWire = 0.0042 * S;
  const rWireThin = 0.0028 * S;
  const caddyW = 0.072 * S;
  const caddyH = 0.112 * S;
  const caddyD = 0.165 * S;
  const slotCount = Math.max(4, Math.min(7, Math.round(rackWidth / 0.082)));

  const L = strictLayout({
    S, rackW, rackD, footH, rFoot, trayH, trayY, trayW, trayD, traySlide,
    basketBotY, basketH, basketTopY, upperY, upperW, upperD,
    rWire, rWireThin, caddyW, caddyH, caddyD, slotCount
  });

  const wireRough = colorway === 'matte_obsidian' ? 0.38 : 0.24;
  const wireMetal = colorway === 'matte_obsidian' ? 0.48 : 0.56;
  const matWire = makeMat('mat_drainer_wire', 'metal_hardware', {
    color: pal.wire, roughness: wireRough, metalness: wireMetal, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_drainer_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.68, metalness: 0.03, microKind: 'rubber'
  });
  const matWood = makeMat('mat_drainer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_drainer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
  });
  const matCaddy = makeMat('mat_caddy_body', 'secondary_trim', {
    color: pal.caddy, roughness: 0.56, metalness: 0.04
  });
  const matCeramic = makeMat('mat_ceramic_main', 'cloth_accent', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.14
  });
  const matAccent = makeMat('mat_ceramic_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.18, metalness: 0.04, clearcoat: 0.38, clearcoatRoughness: 0.16
  });
  const matGlass = makeMat('mat_glass_tumbler', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_chrome;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_drainer_wire) matByName.mat_drainer_wire.color.set(p.wire);
    if (matByName.mat_drainer_tray) matByName.mat_drainer_tray.color.set(p.tray);
    if (matByName.mat_drainer_wood) matByName.mat_drainer_wood.color.set(p.wood);
    if (matByName.mat_drainer_rubber) matByName.mat_drainer_rubber.color.set(p.rubber);
    if (matByName.mat_caddy_body) matByName.mat_caddy_body.color.set(p.caddy);
    if (matByName.mat_ceramic_main) matByName.mat_ceramic_main.color.set(p.ceramic);
    if (matByName.mat_ceramic_accent) matByName.mat_ceramic_accent.color.set(aHex);
    if (matByName.mat_glass_tumbler) matByName.mat_glass_tumbler.color.set(p.glass);
  });

  const wireRadSeg = lodSeg(6, 5);
  const makeRoundedRectLoop = (halfW, halfD, yPos, cornerR) => {
    const cr = Math.min(cornerR, halfW * 0.4, halfD * 0.4);
    const pts = [];
    const corners = [
      [halfW - cr, halfD - cr, 0],
      [-halfW + cr, halfD - cr, Math.PI * 0.5],
      [-halfW + cr, -halfD + cr, Math.PI],
      [halfW - cr, -halfD + cr, Math.PI * 1.5]
    ];
    for (const [cx, cz, a0] of corners) {
      for (let i = 0; i <= 3; i++) {
        const ang = a0 + (i / 3) * (Math.PI * 0.5);
        pts.push([cx + Math.cos(ang) * cr, yPos, cz + Math.sin(ang) * cr]);
      }
    }
    return pts;
  };

  // 1. Anti-slip silicone feet & outer sled runners
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.95, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.85, L.footH], [0, L.footH]
  ], lodSeg(10, 8));
  const fx = L.rackW * 0.5 - 0.022 * S;
  const fz = L.rackD * 0.5 - 0.022 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`drainer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * fx, 0, sz * fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Side wire sled legs + bamboo carry handles
  const handleGeo = makeLatheProfile([
    [0, -0.055 * S], [0.009 * S, -0.055 * S], [0.0115 * S, -0.044 * S],
    [0.0115 * S, 0.044 * S], [0.009 * S, 0.055 * S], [0, 0.055 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xLeg = sx * fx;
    const xHandle = sx * (L.rackW * 0.5 + 0.018 * S);
    const sledPts = [
      [xLeg, L.footH * 0.7, -fz],
      [xLeg, L.footH * 0.7, fz],
      [xLeg, L.basketBotY, fz],
      [xLeg, L.basketTopY, fz],
      [xHandle, L.basketTopY + 0.026 * S, fz * 0.48],
      [xHandle, L.basketTopY + 0.026 * S, -fz * 0.48],
      [xLeg, L.basketTopY, -fz],
      [xLeg, L.basketBotY, -fz]
    ];
    const sledGeo = makeTaperedTube(sledPts, L.rWire * 1.15, lodSeg(26, 18), wireRadSeg, { closed: true });
    const sledMesh = markNamedPart(makeMesh(`drainer_side_frame_${tag}`, sledGeo, matWire));
    animGroup.add(sledMesh);
    sledGeo.dispose();

    const handleMesh = markNamedPart(makeMesh(`drainer_wood_handle_${tag}`, handleGeo, matWood));
    handleMesh.rotation.x = Math.PI * 0.5;
    handleMesh.position.set(xHandle, L.basketTopY + 0.026 * S, 0);
    animGroup.add(handleMesh);
  }
  handleGeo.dispose();

  // 2. Pull-out ribbed drip tray (prismatic_slide) + swivel drain spout
  const dripTrayPivot = markNamedPart(mountPivotAtLocal('drawer_drip_tray_pivot', animGroup, [0, L.trayY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlide] },
    defaultOpenRatio: openAmount
  }));
  const dripTrayOffset = makeOffsetGroup(dripTrayPivot, 'drip_tray_slide_offset', { pos: [0, 0, openAmount * L.traySlide] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.64, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drainer_drip_tray', trayGeo, matTray));
  dripTrayOffset.add(trayMesh);
  trayGeo.dispose();

  // Drainage ribs stepped proudly inside tray basin
  const ribCount = 5;
  const ribGeo = makeRoundedBox(0.008 * S, 0.006 * S, L.trayD - 0.044 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < ribCount; i++) {
    const u = (i / (ribCount - 1)) - 0.5;
    const rib = makeMesh(`drip_tray_rib_${i + 1}`, ribGeo, matTray);
    rib.position.set(u * (L.trayW - 0.08 * S), -L.trayH * 0.14 + 0.004 * S, 0);
    dripTrayOffset.add(rib);
  }
  ribGeo.dispose();

  // Front chrome pull lip & brand emblem decal
  const pullLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const pullLip = makeMesh('drip_tray_pull_lip', pullLipGeo, matWire);
  pullLip.position.set(0, -0.002 * S, L.trayD * 0.5 + 0.007 * S);
  dripTrayOffset.add(pullLip);
  pullLipGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_drainer_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6D0DA';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUAFLOW', w * 0.5, h * 0.5, w - 20);
  }, { width: 160, height: 48, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('drainer_front_badge', trayMesh, matBadgeDecal, [0.088 * S, 0.018 * S], {
    face: '+z',
    offsetUV: [L.trayW * 0.28, 0],
    surfaceOffset: 0.0035 * S,
    parent: dripTrayOffset
  });

  // Swivel drain spout mounted on -X rim of drip tray
  const spoutPivot = markNamedPart(mountPivotAtLocal('drain_spout_pivot', dripTrayOffset, [-L.trayW * 0.5 + 0.006 * S, -0.002 * S, 0], {
    role: 'drain_spout_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const spoutOffset = makeOffsetGroup(spoutPivot, 'drain_spout_offset', { rot: [0, openAmount * 0.55, 0] });
  const spoutCollarGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0, 0.012 * S]], lodSeg(10, 8));
  const spoutCollar = makeMesh('drain_spout_collar', spoutCollarGeo, matRubber);
  spoutCollar.position.set(0, -0.006 * S, 0);
  const spoutChuteGeo = makeRecessedPanel(0.068 * S, 0.015 * S, 0.036 * S, 0.005 * S, 0.010 * S, 0.0025 * S, { upAxis: '+y' });
  const spoutChute = markNamedPart(makeMesh('drain_spout_chute', spoutChuteGeo, matTray));
  spoutChute.position.set(-0.036 * S, -0.004 * S, 0);
  spoutChute.rotation.z = 0.09;
  spoutOffset.add(spoutCollar, spoutChute);
  spoutCollarGeo.dispose(); spoutChuteGeo.dispose();

  // 3. Lower wire basket perimeter loops, floor grid, side struts & plate divider hoops
  const botLoopGeo = makeTaperedTube(makeRoundedRectLoop(L.rackW * 0.5, L.rackD * 0.5, L.basketBotY, 0.028 * S), L.rWire, lodSeg(30, 22), wireRadSeg, { closed: true });
  const topLoopGeo = makeTaperedTube(makeRoundedRectLoop(L.rackW * 0.5, L.rackD * 0.5, L.basketTopY, 0.028 * S), L.rWire * 1.1, lodSeg(30, 22), wireRadSeg, { closed: true });
  const botLoop = markNamedPart(makeMesh('basket_lower_rim', botLoopGeo, matWire));
  const topLoop = markNamedPart(makeMesh('basket_upper_rim', topLoopGeo, matWire));
  animGroup.add(botLoop, topLoop);
  botLoopGeo.dispose(); topLoopGeo.dispose();

  // Mid horizontal belt wire for crisp 4-view structure
  const midLoopY = L.basketBotY + L.basketH * 0.52;
  const midLoopGeo = makeTaperedTube(makeRoundedRectLoop(L.rackW * 0.5, L.rackD * 0.5, midLoopY, 0.028 * S), L.rWireThin, lodSeg(28, 20), wireRadSeg, { closed: true });
  animGroup.add(makeMesh('basket_mid_rim', midLoopGeo, matWire));
  midLoopGeo.dispose();

  // Front & rear vertical wire ribs (ensures rich front_34 & back_34 detail)
  const ribXCount = L.slotCount + 2;
  for (let i = 0; i < ribXCount; i++) {
    const u = (i / (ribXCount - 1)) - 0.5;
    const rx = u * (L.rackW - 0.06 * S);
    for (const sz of [-1, 1]) {
      const zFace = sz * L.rackD * 0.5;
      makeStrutBetween(
        `basket_rib_${sz > 0 ? 'f' : 'b'}_${i + 1}`,
        [rx, L.basketBotY, zFace],
        [rx, L.basketTopY, zFace],
        L.rWireThin, matWire, { parent: animGroup, embed: 0.003 * S, radialSeg: wireRadSeg }
      );
    }
    // Transverse floor cross-wire along Z (offset slightly below X-wires to prevent Z-fighting)
    makeStrutBetween(
      `basket_floor_z_${i + 1}`,
      [rx, L.basketBotY - L.rWire * 0.35, -L.rackD * 0.5 + 0.004 * S],
      [rx, L.basketBotY - L.rWire * 0.35, L.rackD * 0.5 - 0.004 * S],
      L.rWireThin, matWire, { parent: animGroup, embed: 0.003 * S, radialSeg: wireRadSeg }
    );
  }

  // Longitudinal floor wires along X
  const floorZCount = 5;
  for (let i = 0; i < floorZCount; i++) {
    const u = (i / (floorZCount - 1)) - 0.5;
    const rz = u * (L.rackD - 0.055 * S);
    makeStrutBetween(
      `basket_floor_x_${i + 1}`,
      [-L.rackW * 0.5 + 0.004 * S, L.basketBotY + L.rWire * 0.45, rz],
      [L.rackW * 0.5 - 0.004 * S, L.basketBotY + L.rWire * 0.45, rz],
      L.rWireThin, matWire, { parent: animGroup, embed: 0.003 * S, radialSeg: wireRadSeg }
    );
  }

  // Lower arched plate-holder wire hoops (right/center zone)
  const lowerHoopStartX = -L.rackW * 0.06;
  const lowerHoopEndX = L.rackW * 0.38;
  const lowerHoopCount = L.slotCount;
  const hoopHalfZ = L.rackD * 0.36;
  const hoopTopY = L.basketBotY + 0.062 * S;
  const lowerHoopXs = [];
  for (let i = 0; i < lowerHoopCount; i++) {
    const hx = lowerHoopStartX + (i / (lowerHoopCount - 1)) * (lowerHoopEndX - lowerHoopStartX);
    lowerHoopXs.push(hx);
    const hoopPts = [
      [hx, L.basketBotY, -hoopHalfZ],
      [hx, hoopTopY * 0.96, -hoopHalfZ * 0.72],
      [hx, hoopTopY, 0],
      [hx, hoopTopY * 0.96, hoopHalfZ * 0.72],
      [hx, L.basketBotY, hoopHalfZ]
    ];
    const hoopGeo = makeTaperedTube(hoopPts, L.rWireThin, lodSeg(10, 8), wireRadSeg);
    animGroup.add(makeMesh(`lower_plate_hoop_${i + 1}`, hoopGeo, matWire));
    hoopGeo.dispose();
  }

  // 4. Clip-on side cutlery caddy (+X rim)
  const caddyX = L.rackW * 0.5 + L.caddyW * 0.5 + 0.010 * S;
  const caddyY = L.basketBotY + L.caddyH * 0.5 + 0.018 * S;
  const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.009 * S, L.caddyH * 0.80, 0.005 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('utensil_caddy_body', caddyGeo, matCaddy));
  caddyMesh.position.set(caddyX, caddyY, 0);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const caddyDivGeo = makeRoundedBox(L.caddyW - 0.022 * S, L.caddyH * 0.74, 0.008 * S, 0.002 * S, 1, 2.4);
  const caddyDiv = makeMesh('utensil_caddy_divider', caddyDivGeo, matWood);
  caddyDiv.position.set(caddyX, caddyY + 0.004 * S, 0);
  animGroup.add(caddyDiv);
  caddyDivGeo.dispose();

  for (const sz of [-1, 1]) {
    const hz = sz * (L.caddyD * 0.34);
    const hookPts = [
      [caddyX - L.caddyW * 0.44, caddyY + L.caddyH * 0.34, hz],
      [L.rackW * 0.5 + 0.006 * S, L.basketTopY + 0.012 * S, hz],
      [L.rackW * 0.5 - 0.004 * S, L.basketTopY + 0.012 * S, hz],
      [L.rackW * 0.5 - 0.006 * S, L.basketTopY - 0.014 * S, hz]
    ];
    const hookGeo = makeTaperedTube(hookPts, L.rWireThin * 1.1, lodSeg(10, 8), wireRadSeg);
    animGroup.add(makeMesh(`caddy_clip_hook_${sz > 0 ? 'f' : 'b'}`, hookGeo, matWire));
    hookGeo.dispose();
  }

  // 5. Side cup / glass holder prongs (-X rim) with rubber dome tips
  const tipCapGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
  const prongZs = [-0.095 * S, 0, 0.095 * S];
  const prongTips = [];
  for (const [idx, pz] of prongZs.entries()) {
    const tipX = -L.rackW * 0.5 - 0.056 * S;
    const tipY = L.basketTopY + 0.036 * S;
    prongTips.push([tipX, tipY, pz]);
    const prongPts = [
      [-L.rackW * 0.5 + 0.004 * S, L.basketBotY + 0.030 * S, pz],
      [-L.rackW * 0.5 - 0.026 * S, L.basketBotY + 0.042 * S, pz],
      [tipX, tipY, pz]
    ];
    const prongGeo = makeTaperedTube(prongPts, L.rWireThin * 1.15, lodSeg(10, 8), wireRadSeg);
    animGroup.add(makeMesh(`cup_holder_prong_${idx + 1}`, prongGeo, matWire));
    prongGeo.dispose();

    const cap = makeMesh(`cup_prong_tip_${idx + 1}`, tipCapGeo, matRubber);
    cap.position.set(tipX, tipY, pz);
    animGroup.add(cap);
  }
  tipCapGeo.dispose();

  // 6. Optional upper 2nd-tier arched wire rack
  const upperHoopXs = [];
  if (hasUpperTier) {
    const uxHalf = L.upperW * 0.5;
    const uzHalf = L.upperD * 0.5;
    const upperRimGeo = makeTaperedTube(makeRoundedRectLoop(uxHalf, uzHalf, L.upperY, 0.022 * S), L.rWire, lodSeg(26, 20), wireRadSeg, { closed: true });
    const upperRim = markNamedPart(makeMesh('upper_tier_rim', upperRimGeo, matWire));
    animGroup.add(upperRim);
    upperRimGeo.dispose();

    // Twin side arched A-frame struts connecting lower basket rim to upper tier
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const archPts = [
        [sx * (L.rackW * 0.5 - 0.012 * S), L.basketTopY - 0.004 * S, uzHalf],
        [sx * (uxHalf + 0.006 * S), L.upperY, uzHalf * 0.88],
        [sx * (uxHalf + 0.006 * S), L.upperY, -uzHalf * 0.88],
        [sx * (L.rackW * 0.5 - 0.012 * S), L.basketTopY - 0.004 * S, -uzHalf]
      ];
      const archGeo = makeTaperedTube(archPts, L.rWire * 1.1, lodSeg(18, 14), wireRadSeg);
      animGroup.add(makeMesh(`upper_tier_arch_${tag}`, archGeo, matWire));
      archGeo.dispose();
    }

    // Rear diagonal stabilizer bar (adds crisp back_34 engineering detail)
    makeStrutBetween(
      'upper_tier_rear_brace',
      [-uxHalf + 0.01 * S, L.upperY - 0.018 * S, -uzHalf],
      [uxHalf - 0.01 * S, L.upperY - 0.018 * S, -uzHalf],
      L.rWireThin * 1.1, matWire, { parent: animGroup, embed: 0.003 * S, radialSeg: wireRadSeg }
    );

    // Upper floor grid wires
    for (const rz of [-uzHalf * 0.62, 0, uzHalf * 0.62]) {
      makeStrutBetween(
        `upper_floor_x_${rz > 0 ? 'f' : rz < 0 ? 'b' : 'm'}`,
        [-uxHalf + 0.004 * S, L.upperY - 0.003 * S, rz],
        [uxHalf - 0.004 * S, L.upperY - 0.003 * S, rz],
        L.rWireThin, matWire, { parent: animGroup, embed: 0.003 * S, radialSeg: wireRadSeg }
      );
    }

    // Upper plate divider hoops
    const uHoopCount = L.slotCount;
    for (let i = 0; i < uHoopCount; i++) {
      const u = (i / (uHoopCount - 1)) - 0.5;
      const hx = u * (L.upperW - 0.075 * S);
      upperHoopXs.push(hx);
      const uHoopPts = [
        [hx, L.upperY, -uzHalf * 0.78],
        [hx, L.upperY + 0.056 * S, -uzHalf * 0.42],
        [hx, L.upperY + 0.064 * S, 0],
        [hx, L.upperY + 0.056 * S, uzHalf * 0.42],
        [hx, L.upperY, uzHalf * 0.78]
      ];
      const uHoopGeo = makeTaperedTube(uHoopPts, L.rWireThin, lodSeg(10, 8), wireRadSeg);
      animGroup.add(makeMesh(`upper_plate_hoop_${i + 1}`, uHoopGeo, matWire));
      uHoopGeo.dispose();
    }
  }

  // 7. Optional glazed ceramic dishware, mugs, tumbler & drying utensils
  if (hasDishes) {
    const rDinnerPlate = 0.098 * S;
    const plateGeo = makeLatheProfile([
      [0, -0.006 * S], [rDinnerPlate * 0.60, -0.006 * S], [rDinnerPlate * 0.94, 0.004 * S],
      [rDinnerPlate, 0.011 * S], [rDinnerPlate * 0.92, 0.013 * S], [rDinnerPlate * 0.58, 0.002 * S],
      [0, 0.002 * S]
    ], lodSeg(16, 12));

    const rSaladPlate = 0.074 * S;
    const saladGeo = makeLatheProfile([
      [0, -0.005 * S], [rSaladPlate * 0.58, -0.005 * S], [rSaladPlate * 0.94, 0.003 * S],
      [rSaladPlate, 0.009 * S], [rSaladPlate * 0.91, 0.011 * S], [rSaladPlate * 0.56, 0.002 * S],
      [0, 0.002 * S]
    ], lodSeg(14, 10));

    // Place standing plates in upper tier (when active) or lower tier
    if (hasUpperTier && upperHoopXs.length >= 2) {
      const maxPlates = Math.min(4, upperHoopXs.length - 1);
      for (let i = 0; i < maxPlates; i++) {
        const px = (upperHoopXs[i] + upperHoopXs[i + 1]) * 0.5;
        const pMat = i % 2 === 0 ? matCeramic : matAccent;
        const plate = markNamedPart(makeMesh(`upper_dinner_plate_${i + 1}`, plateGeo, pMat));
        plate.rotation.set(0, 0, Math.PI * 0.5 - 0.14);
        plate.position.set(px, L.upperY + rDinnerPlate * 0.86, 0);
        animGroup.add(plate);
      }
      // Small salad plates in lower wire slots
      const maxLower = Math.min(3, lowerHoopXs.length - 1);
      for (let i = 0; i < maxLower; i++) {
        const px = (lowerHoopXs[i] + lowerHoopXs[i + 1]) * 0.5;
        const salad = makeMesh(`lower_salad_plate_${i + 1}`, saladGeo, matCeramic);
        salad.rotation.set(0, 0, Math.PI * 0.5 - 0.12);
        salad.position.set(px, L.basketBotY + rSaladPlate * 0.88, 0.01 * S);
        animGroup.add(salad);
      }
    } else if (lowerHoopXs.length >= 2) {
      const maxPlates = Math.min(4, lowerHoopXs.length - 1);
      for (let i = 0; i < maxPlates; i++) {
        const px = (lowerHoopXs[i] + lowerHoopXs[i + 1]) * 0.5;
        const pMat = i % 2 === 0 ? matCeramic : matAccent;
        const plate = markNamedPart(makeMesh(`lower_dinner_plate_${i + 1}`, plateGeo, pMat));
        plate.rotation.set(0, 0, Math.PI * 0.5 - 0.14);
        plate.position.set(px, L.basketBotY + rDinnerPlate * 0.86, 0);
        animGroup.add(plate);
      }
    }
    plateGeo.dispose(); saladGeo.dispose();

    // Two nested glazed bowls on the lower-left drying bay
    const rBowl = 0.062 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.48, 0], [rBowl * 0.84, 0.022 * S], [rBowl, 0.056 * S],
      [rBowl * 0.90, 0.058 * S], [rBowl * 0.74, 0.026 * S], [rBowl * 0.44, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(14, 10));
    const bowlX = -L.rackW * 0.28;
    const bowl1 = markNamedPart(makeMesh('drying_bowl_1', bowlGeo, matCeramic));
    bowl1.position.set(bowlX, L.basketBotY + 0.054 * S, -0.052 * S);
    bowl1.rotation.set(Math.PI - 0.22, 0.18, 0.10);
    const bowl2 = makeMesh('drying_bowl_2', bowlGeo, matAccent);
    bowl2.position.set(bowlX + 0.014 * S, L.basketBotY + 0.054 * S, 0.058 * S);
    bowl2.rotation.set(Math.PI + 0.24, -0.20, -0.08);
    animGroup.add(bowl1, bowl2);
    bowlGeo.dispose();

    // Two ceramic mugs + 1 clear glass tumbler inverted on the -X cup holder prongs
    const rMug = 0.036 * S;
    const mugH = 0.076 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug * 0.88, 0], [rMug, 0.010 * S], [rMug, mugH],
      [rMug * 0.86, mugH], [rMug * 0.84, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(14, 10));
    const mugHandlePts = [
      [rMug * 0.92, mugH * 0.26, 0],
      [rMug * 1.48, mugH * 0.30, 0],
      [rMug * 1.52, mugH * 0.52, 0],
      [rMug * 1.44, mugH * 0.74, 0],
      [rMug * 0.92, mugH * 0.78, 0]
    ];
    const mugHandleGeo = makeTaperedTube(mugHandlePts, 0.0055 * S, lodSeg(10, 8), wireRadSeg);
    for (const mIdx of [0, 2]) {
      const [tx, ty, tz] = prongTips[mIdx];
      const mugGrp = makeOffsetGroup(animGroup, `drying_mug_grp_${mIdx === 0 ? 'b' : 'f'}`, {
        pos: [tx - 0.008 * S, ty + 0.006 * S, tz],
        rot: [0, mIdx === 0 ? 0.45 : -0.50, Math.PI + 0.42]
      });
      const mMat = mIdx === 0 ? matAccent : matCeramic;
      mugGrp.add(makeMesh(`drying_mug_${mIdx === 0 ? 'b' : 'f'}`, mugGeo, mMat));
      mugGrp.add(makeMesh(`drying_mug_handle_${mIdx === 0 ? 'b' : 'f'}`, mugHandleGeo, mMat));
    }
    mugGeo.dispose(); mugHandleGeo.dispose();

    const rTumbler = 0.032 * S;
    const tumblerH = 0.088 * S;
    const tumblerGeo = makeLatheProfile([
      [0, 0], [rTumbler * 0.82, 0], [rTumbler, tumblerH],
      [rTumbler * 0.90, tumblerH], [rTumbler * 0.74, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(14, 10));
    const [gx, gy, gz] = prongTips[1];
    const tumbler = markNamedPart(makeMesh('drying_glass_tumbler', tumblerGeo, matGlass, false));
    tumbler.position.set(gx - 0.006 * S, gy + 0.008 * S, gz);
    tumbler.rotation.set(0, 0, Math.PI + 0.40);
    animGroup.add(tumbler);
    tumblerGeo.dispose();

    // Drying utensils inside the +X cutlery caddy
    const spoonGeo = makeLatheProfile([
      [0, 0], [0.004 * S, 0], [0.005 * S, 0.135 * S], [0.018 * S, 0.165 * S],
      [0.015 * S, 0.195 * S], [0, 0.200 * S]
    ], lodSeg(10, 8), [1.0, 1.0, 0.45]);
    const spoon = makeMesh('caddy_wooden_spoon', spoonGeo, matWood);
    spoon.position.set(caddyX - 0.004 * S, caddyY - L.caddyH * 0.34, -0.036 * S);
    spoon.rotation.set(-0.10, 0.35, -0.08);
    animGroup.add(spoon);
    spoonGeo.dispose();

    const spatulaHandle = makeStrutBetween(
      'caddy_steel_utensil',
      [caddyX + 0.004 * S, caddyY - L.caddyH * 0.34, 0.032 * S],
      [caddyX + 0.014 * S, caddyY + L.caddyH * 0.95, 0.052 * S],
      0.0042 * S, matWire, { parent: animGroup, radialSeg: wireRadSeg }
    );
    const spatulaHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.048 * S, 0.005 * S, 0.002 * S, 1, 2.4));
    const spatulaHead = makeMesh('caddy_spatula_head', spatulaHeadGeo, matAccent);
    spatulaHead.position.set(caddyX + 0.015 * S, caddyY + L.caddyH * 1.12, 0.056 * S);
    spatulaHead.rotation.set(0.14, 0.4, -0.06);
    animGroup.add(spatulaHead);
    spatulaHeadGeo.dispose();
    void spatulaHandle;
  }

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [-L.rackW * 0.24, L.basketBotY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [caddyX, caddyY + L.caddyH * 0.25, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasUpperTier ? L.upperY + 0.01 * S : L.basketTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_drainer_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  void roleProfile;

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