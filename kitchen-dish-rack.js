// Asset: kitchen_dish_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Two-tier countertop dish drying rack with sliding drip tray, swivel drain spout, utensil caddy, and ceramic tableware.
// Rig: hinge_mechanism (prismatic_slide drip_tray_pivot + rigid_pivot drain_spout_pivot, zeroed rest pose).

export const meta = {
  id: 'kitchen_dish_rack',
  name: 'Kitchen Dish Drying Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'kitchen_organizer', 'sliding_drip_tray', 'customizable_colorway'],
  sceneTags: ['kitchen', 'dish_rack', 'drying_rack', 'interior', 'countertop', 'tableware', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Main drying deck center for placing additional bowls, pots, or kitchenware',
    cup_slot: 'Side mug prong anchor for hanging cups, mugs, or drinking glasses',
    interior_socket: 'Removable side utensil caddy cavity for cutlery, spatulas, or kitchen tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stainless_oak',
      options: ['stainless_oak', 'matte_charcoal', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    rackConfig: {
      type: 'select',
      group: 'structure',
      default: 'two_tier_loaded',
      options: ['two_tier_loaded', 'two_tier_empty', 'single_tier_loaded', 'single_tier_empty']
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
      label: 'Two-Tier Stainless & Oak',
      values: { colorway: 'stainless_oak', accentColor: '', rackWidth: 0.56, rackConfig: 'two_tier_loaded', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Single-Tier',
      values: { colorway: 'matte_charcoal', accentColor: '', rackWidth: 0.44, rackConfig: 'single_tier_empty', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sage Family Rack',
      values: { colorway: 'sage_ceramic', accentColor: '', rackWidth: 0.72, rackConfig: 'two_tier_loaded', openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night UV-Dry Tray Extended',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', rackWidth: 0.56, rackConfig: 'two_tier_empty', openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Tier Loaded',
      values: { colorway: 'sage_ceramic', accentColor: '#FF9E2C', rackWidth: 0.64, rackConfig: 'single_tier_loaded', openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_cutting_board_set',
    'countertop_knife_block',
    'ceramic_mug_tree',
    'kitchen_sink_faucet_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stainless_oak', 'matte_charcoal', 'sage_ceramic'], 'stainless_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.44, 0.72, 0.56);
  const rackConfig = pick(options.rackConfig, ['two_tier_loaded', 'two_tier_empty', 'single_tier_loaded', 'single_tier_empty'], 'two_tier_loaded');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, rackConfig, openAmount, nightMode, scale: S
  });

  const hasUpperTier = rackConfig === 'two_tier_loaded' || rackConfig === 'two_tier_empty';
  const hasLoadedDishes = rackConfig === 'two_tier_loaded' || rackConfig === 'single_tier_loaded';

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    stainless_oak:  { metal: '#BCC6D0', tray: '#E9EEF2', wood: '#A37246', rubber: '#3A414A', ceramic: '#F6F3EC', accent: '#2F6FD6', led: '#00E5FF' },
    matte_charcoal: { metal: '#3B424C', tray: '#4B535F', wood: '#7D5432', rubber: '#252A30', ceramic: '#EDE8DF', accent: '#E07A5F', led: '#00E5FF' },
    sage_ceramic:   { metal: '#C6CED6', tray: '#7FA18C', wood: '#B9895B', rubber: '#46544B', ceramic: '#FFF9F0', accent: '#D4A24C', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.stainless_oak;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const rackW = rackWidth * S;
  const rackD = 0.36 * S;
  const footH = 0.022 * S;
  const rFoot = 0.017 * S;
  const trayW = rackW - 0.044 * S;
  const trayH = 0.032 * S;
  const trayD = rackD - 0.032 * S;
  const trayStroke = 0.17 * S;
  const rTube = 0.008 * S;
  const rWire = 0.004 * S;
  const lowerDeckY = footH + trayH + 0.020 * S;
  const lowerRimH = 0.108 * S;
  const upperDeckY = lowerDeckY + 0.228 * S;
  const upperRimH = 0.068 * S;
  const caddyW = 0.092 * S;
  const caddyH = 0.142 * S;
  const caddyD = 0.186 * S;
  const plateSlots = Math.max(4, Math.floor((rackW * 0.54) / (0.046 * S)));

  const L = strictLayout({
    S, rackW, rackD, footH, rFoot, trayW, trayH, trayD, trayStroke,
    rTube, rWire, lowerDeckY, lowerRimH, upperDeckY, upperRimH,
    caddyW, caddyH, caddyD, plateSlots,
    hasUpperTier: hasUpperTier ? 1 : 0,
    hasLoadedDishes: hasLoadedDishes ? 1 : 0
  });

  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_rack_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.44, metalness: 0.04
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_dish_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.12
  });
  const matAccentCeramic = makeMat('mat_dish_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.18, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.14
  });
  const matGlass = makeMat('mat_dish_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stainless_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_tray) matByName.mat_rack_tray.color.set(p.tray);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_dish_ceramic) matByName.mat_dish_ceramic.color.set(p.ceramic);
    if (matByName.mat_dish_accent) matByName.mat_dish_accent.color.set(aHex);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.16);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.35);
    }
  });

  const frameHalfW = L.rackW * 0.5 - 0.012 * S;
  const frameHalfD = L.rackD * 0.5 - 0.012 * S;
  const topPostY = hasUpperTier ? (L.upperDeckY + L.upperRimH) : (L.lowerDeckY + L.lowerRimH);

  // 1. Non-slip silicone feet + main tubular side frames & rear stabilizer
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, 0.005 * S],
    [L.rFoot * 0.88, L.footH],
    [L.rFoot * 0.68, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const fx = sx * frameHalfW;
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const fz = sz * frameHalfD;
      const foot = markNamedPart(makeMesh(`rack_foot_${xTag}_${zTag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const postTopY = (sz < 0 || hasUpperTier) ? topPostY : (L.lowerDeckY + L.lowerRimH);
      const post = makeStrutBetween(
        `rack_post_${xTag}_${zTag}`,
        [fx, L.footH * 0.7, fz],
        [fx, postTopY, fz],
        L.rTube,
        matMetal,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 8 }
      );
      if (sz > 0) markNamedPart(post);
    }

    // Side bottom runner (leaves front +Z open so drip tray slides out freely)
    makeStrutBetween(`rack_runner_${xTag}`, [fx, L.footH + 0.008 * S, -frameHalfD], [fx, L.footH + 0.008 * S, frameHalfD], L.rTube * 0.92, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    // Lower deck side rail & upper rim side rail
    makeStrutBetween(`rack_lower_side_${xTag}`, [fx, L.lowerDeckY, -frameHalfD], [fx, L.lowerDeckY, frameHalfD], L.rTube, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    makeStrutBetween(`rack_rim_side_${xTag}`, [fx, L.lowerDeckY + L.lowerRimH, -frameHalfD], [fx, L.lowerDeckY + L.lowerRimH, frameHalfD], L.rTube, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });

    // Sculpted warm oak carry handle on each outer side rail
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.rackD * 0.44, 0.009 * S, 2, 2.3));
    const handle = markNamedPart(makeMesh(`rack_wood_handle_${xTag}`, handleGeo, matWood));
    handle.position.set(fx + sx * 0.014 * S, L.lowerDeckY + L.lowerRimH + 0.004 * S, 0);
    animGroup.add(handle);
    handleGeo.dispose();

    for (const hz of [-L.rackD * 0.16, L.rackD * 0.16]) {
      makeStrutBetween(`rack_handle_pin_${xTag}_${hz > 0 ? 'f' : 'b'}`, [fx, L.lowerDeckY + L.lowerRimH, hz], [fx + sx * 0.012 * S, L.lowerDeckY + L.lowerRimH + 0.004 * S, hz], 0.0055 * S, matMetal, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    }
  }
  footGeo.dispose();

  // Rear bottom crossbar + front & rear lower deck and rim rails (stepped slightly in Y to avoid coplanar overlap)
  makeStrutBetween('rack_rear_bottom_bar', [-frameHalfW, L.footH + 0.008 * S, -frameHalfD], [frameHalfW, L.footH + 0.008 * S, -frameHalfD], L.rTube * 0.92, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const fz = sz * frameHalfD;
    makeStrutBetween(`rack_lower_cross_${zTag}`, [-frameHalfW, L.lowerDeckY - 0.003 * S, fz], [frameHalfW, L.lowerDeckY - 0.003 * S, fz], L.rTube * 0.95, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    makeStrutBetween(`rack_rim_cross_${zTag}`, [-frameHalfW, L.lowerDeckY + L.lowerRimH - 0.003 * S, fz], [frameHalfW, L.lowerDeckY + L.lowerRimH - 0.003 * S, fz], L.rTube * 0.95, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    // Mid-height basket guard wire
    makeStrutBetween(`rack_mid_guard_${zTag}`, [-frameHalfW, L.lowerDeckY + L.lowerRimH * 0.5, fz], [frameHalfW, L.lowerDeckY + L.lowerRimH * 0.5, fz], L.rWire * 1.15, matMetal, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
  }

  // Lower deck longitudinal drying wires + upright plate divider arches
  const wireCountZ = 6;
  for (let i = 0; i < wireCountZ; i++) {
    const t = (i + 0.5) / wireCountZ;
    const wz = -frameHalfD + 0.022 * S + t * (frameHalfD * 2 - 0.044 * S);
    makeStrutBetween(`rack_lower_wire_${i + 1}`, [-frameHalfW, L.lowerDeckY + 0.002 * S, wz], [frameHalfW, L.lowerDeckY + 0.002 * S, wz], L.rWire, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
  }

  const plateAreaStartX = -frameHalfW + 0.044 * S;
  const platePitch = 0.046 * S;
  const archHalfZ = frameHalfD - 0.036 * S;
  const archH = 0.072 * S;
  const archGeo = makeTaperedTube([
    [0, -0.004 * S, -archHalfZ],
    [0, archH * 0.85, -archHalfZ * 0.88],
    [0, archH, -archHalfZ * 0.45],
    [0, archH, archHalfZ * 0.45],
    [0, archH * 0.85, archHalfZ * 0.88],
    [0, -0.004 * S, archHalfZ]
  ], L.rWire * 1.05, 14, 6);

  for (let i = 0; i <= L.plateSlots; i++) {
    const ax = plateAreaStartX + i * platePitch;
    if (ax > frameHalfW * 0.25) break;
    const arch = makeMesh(`rack_plate_arch_${i + 1}`, archGeo, matMetal);
    arch.position.set(ax, L.lowerDeckY + 0.002 * S, 0);
    animGroup.add(arch);
  }
  archGeo.dispose();

  // 2. Prismatic sliding drip tray + hinged swivel drain spout
  const trayPivot = markNamedPart(mountPivotAtLocal('drip_tray_pivot', animGroup, [0, L.footH + L.trayH * 0.5 + 0.002 * S, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'drip_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.66, 0.007 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_drip_tray', trayGeo, matTray));
  trayOff.add(trayMesh);
  trayGeo.dispose();

  // Interior drainage ribs on cavity floor
  const ribGeo = makeRoundedBox(L.trayW - 0.068 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let r = 0; r < 5; r++) {
    const rz = (-0.36 + r * 0.18) * L.trayD;
    const rib = makeMesh(`tray_drain_rib_${r + 1}`, ribGeo, matTray);
    rib.position.set(0, -L.trayH * 0.14, rz);
    trayOff.add(rib);
  }
  ribGeo.dispose();

  // Front pull grip lip + brushed badge + UV-dry indicator LED
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.34, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const trayPull = markNamedPart(makeMesh('tray_front_pull', pullGeo, matMetal));
  trayPull.position.set(0, 0, L.trayD * 0.5 + 0.009 * S);
  trayOff.add(trayPull);
  pullGeo.dispose();

  const ledGeo = makeRoundedBox(L.trayW * 0.16, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('tray_uv_led', ledGeo, matLed, false));
  ledMesh.position.set(0, 0.003 * S, L.trayD * 0.5 + 0.020 * S);
  trayOff.add(ledMesh);
  ledGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO DRY · 304', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('rack_brand_badge', trayMesh, matBrandDecal, [0.11 * S, 0.020 * S], {
    face: '+z',
    offsetUV: [L.trayW * 0.30, 0],
    surfaceOffset: 0.0035 * S,
    parent: trayOff
  });

  // Back-3/4 rear tray finger-notch & vent louvers
  const rearNotchGeo = makeRoundedBox(L.trayW * 0.28, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const rearNotch = makeMesh('tray_rear_grip', rearNotchGeo, matRubber);
  rearNotch.position.set(0, -0.002 * S, -L.trayD * 0.5 - 0.004 * S);
  trayOff.add(rearNotch);
  rearNotchGeo.dispose();

  // Hinged swivel drain spout on -X side of drip tray
  const spoutPivot = markNamedPart(mountPivotAtLocal('drain_spout_pivot', trayOff, [-L.trayW * 0.5 + 0.006 * S, -0.002 * S, 0], {
    role: 'spout_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-20, 35] },
    defaultOpenRatio: openAmount
  }));
  const spoutOff = makeOffsetGroup(spoutPivot, 'drain_spout_offset', { rot: [0, 0, openAmount * 0.32] });
  const spoutLen = 0.072 * S;
  const spoutGeo = makeRecessedPanel(spoutLen, 0.018 * S, 0.056 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const spoutMesh = markNamedPart(makeMesh('tray_drain_spout', spoutGeo, matRubber));
  spoutMesh.position.set(-spoutLen * 0.45, -0.004 * S, 0);
  spoutOff.add(spoutMesh);
  spoutGeo.dispose();

  // 3. Side Utensil Caddy (+X exterior) & Mug Prongs (-X exterior)
  const caddyX = frameHalfW + L.caddyW * 0.5 + 0.016 * S;
  const caddyY = L.lowerDeckY + L.caddyH * 0.5 - 0.006 * S;
  const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.011 * S, L.caddyH * 0.84, 0.007 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('rack_utensil_caddy', caddyGeo, matTray));
  caddyMesh.position.set(caddyX, caddyY, 0.01 * S);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const dividerGeo = makeRoundedBox(L.caddyW - 0.026 * S, L.caddyH * 0.78, 0.007 * S, 0.002 * S, 1, 2.4);
  const caddyDivider = makeMesh('caddy_center_divider', dividerGeo, matTray);
  caddyDivider.position.set(caddyX, caddyY + 0.004 * S, 0.01 * S);
  animGroup.add(caddyDivider);
  dividerGeo.dispose();

  for (const hz of [-0.048 * S, 0.068 * S]) {
    makeStrutBetween(`caddy_hook_${hz > 0 ? 'f' : 'b'}`, [frameHalfW, L.lowerDeckY + L.lowerRimH, hz], [caddyX - L.caddyW * 0.44, L.lowerDeckY + L.lowerRimH - 0.006 * S, hz], 0.005 * S, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
  }

  const tipGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const mugProngTips = [];
  for (let m = 0; m < 3; m++) {
    const mz = (-0.095 + m * 0.095) * S;
    const pStart = [-frameHalfW, L.lowerDeckY + L.lowerRimH * 0.72, mz];
    const pEnd = [-frameHalfW - 0.056 * S, L.lowerDeckY + L.lowerRimH + 0.052 * S, mz];
    makeStrutBetween(`rack_mug_prong_${m + 1}`, pStart, pEnd, L.rWire * 1.15, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
    const tip = makeMesh(`rack_mug_tip_${m + 1}`, tipGeo, matRubber);
    tip.position.set(pEnd[0], pEnd[1], pEnd[2]);
    animGroup.add(tip);
    mugProngTips.push(pEnd);
  }
  tipGeo.dispose();

  // 4. Optional Upper Second-Tier Rack (Structure Knob)
  if (hasUpperTier) {
    const upHalfW = frameHalfW;
    const upHalfD = frameHalfD * 0.82;
    const upOffsetZ = -frameHalfD * 0.14;

    for (const sx of [-1, 1]) {
      const xTag = sx > 0 ? 'l' : 'r';
      const ux = sx * upHalfW;
      // Diagonal side brace from front lower rim to upper deck rear/mid
      makeStrutBetween(`rack_upper_brace_${xTag}`, [ux, L.lowerDeckY + L.lowerRimH, frameHalfD * 0.68], [ux, L.upperDeckY, upOffsetZ + upHalfD], L.rTube * 0.88, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
      makeStrutBetween(`rack_upper_side_${xTag}`, [ux, L.upperDeckY, upOffsetZ - upHalfD], [ux, L.upperDeckY, upOffsetZ + upHalfD], L.rTube * 0.92, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
      makeStrutBetween(`rack_upper_rim_${xTag}`, [ux, L.upperDeckY + L.upperRimH, upOffsetZ - upHalfD], [ux, L.upperDeckY + L.upperRimH, upOffsetZ + upHalfD], L.rTube * 0.88, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
      makeStrutBetween(`rack_upper_front_post_${xTag}`, [ux, L.upperDeckY, upOffsetZ + upHalfD], [ux, L.upperDeckY + L.upperRimH, upOffsetZ + upHalfD], L.rTube * 0.88, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    }

    // Upper front & rear rails + rear X-brace for Back 3/4 visual richness
    makeStrutBetween('rack_upper_front_bar', [-upHalfW, L.upperDeckY - 0.003 * S, upOffsetZ + upHalfD], [upHalfW, L.upperDeckY - 0.003 * S, upOffsetZ + upHalfD], L.rTube * 0.88, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    makeStrutBetween('rack_upper_rear_bar', [-upHalfW, L.upperDeckY - 0.003 * S, upOffsetZ - upHalfD], [upHalfW, L.upperDeckY - 0.003 * S, upOffsetZ - upHalfD], L.rTube * 0.88, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    makeStrutBetween('rack_upper_rear_rim', [-upHalfW, L.upperDeckY + L.upperRimH - 0.003 * S, upOffsetZ - upHalfD], [upHalfW, L.upperDeckY + L.upperRimH - 0.003 * S, upOffsetZ - upHalfD], L.rTube * 0.88, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    makeStrutBetween('rack_rear_diag_brace', [-upHalfW, L.lowerDeckY + L.lowerRimH, -frameHalfD], [upHalfW, L.upperDeckY, -frameHalfD], L.rWire * 1.25, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });

    for (let u = 0; u < 5; u++) {
      const ut = (u + 0.5) / 5;
      const uz = (upOffsetZ - upHalfD + 0.018 * S) + ut * (upHalfD * 2 - 0.036 * S);
      makeStrutBetween(`rack_upper_wire_${u + 1}`, [-upHalfW, L.upperDeckY + 0.002 * S, uz], [upHalfW, L.upperDeckY + 0.002 * S, uz], L.rWire, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
    }
  }

  // 5. Optional Loaded Ceramic Plates, Bowls, Glazed Mug, Glass Tumbler & Wooden Utensils
  if (hasLoadedDishes) {
    const rPlate = 0.098 * S;
    const plateGeo = makeLatheProfile([
      [0, 0],
      [rPlate * 0.56, 0],
      [rPlate * 0.62, 0.006 * S],
      [rPlate, 0.018 * S],
      [rPlate * 0.96, 0.023 * S],
      [rPlate * 0.56, 0.011 * S],
      [0, 0.009 * S]
    ], 16);

    const numPlates = Math.min(4, L.plateSlots);
    for (let p = 0; p < numPlates; p++) {
      const px = plateAreaStartX + (p + 0.5) * platePitch;
      if (px > frameHalfW * 0.20) break;
      const plate = markNamedPart(makeMesh(`dish_plate_${p + 1}`, plateGeo, p === 1 ? matAccentCeramic : matCeramic));
      plate.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.05;
      plate.rotation.y = (rand() - 0.5) * 0.04;
      plate.position.set(px + 0.008 * S, L.lowerDeckY + rPlate + 0.004 * S, 0);
      animGroup.add(plate);
    }
    plateGeo.dispose();

    // Sculpted ceramic bowls
    const rBowl = 0.066 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [rBowl * 0.48, 0],
      [rBowl * 0.88, 0.028 * S],
      [rBowl, 0.064 * S],
      [rBowl * 0.90, 0.066 * S],
      [rBowl * 0.78, 0.028 * S],
      [rBowl * 0.44, 0.010 * S],
      [0, 0.010 * S]
    ], 16);

    const bowl1 = markNamedPart(makeMesh('dish_bowl_lower', bowlGeo, matCeramic));
    bowl1.position.set(frameHalfW * 0.54, L.lowerDeckY + 0.004 * S, 0.02 * S);
    animGroup.add(bowl1);

    if (hasUpperTier) {
      const bowl2 = makeMesh('dish_bowl_upper_1', bowlGeo, matAccentCeramic);
      bowl2.position.set(-frameHalfW * 0.34, L.upperDeckY + 0.004 * S, -0.04 * S);
      const bowl3 = makeMesh('dish_bowl_upper_2', bowlGeo, matCeramic);
      bowl3.position.set(frameHalfW * 0.30, L.upperDeckY + 0.004 * S, -0.04 * S);
      animGroup.add(bowl2, bowl3);
    }
    bowlGeo.dispose();

    // Glazed accent mug hung inverted on front-most mug prong
    const rMug = 0.036 * S;
    const mugH = 0.082 * S;
    const mugGeo = makeLatheProfile([
      [0, 0],
      [rMug * 0.88, 0],
      [rMug, 0.014 * S],
      [rMug, mugH],
      [rMug * 0.84, mugH],
      [rMug * 0.84, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const mugGroup = new THREE.Group();
    mugGroup.name = 'dish_mug_group';
    const mugBody = markNamedPart(makeMesh('dish_glazed_mug', mugGeo, matAccentCeramic));
    const mugHandle = makeMesh('dish_mug_handle', new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 12, Math.PI * 1.15), matAccentCeramic);
    mugHandle.position.set(rMug * 0.92, mugH * 0.52, 0);
    mugHandle.rotation.z = -Math.PI * 0.58;
    mugGroup.add(mugBody, mugHandle);
    const prongFront = mugProngTips[2];
    mugGroup.position.set(prongFront[0] - 0.016 * S, prongFront[1] + 0.022 * S, prongFront[2]);
    mugGroup.rotation.z = Math.PI - 0.62;
    animGroup.add(mugGroup);
    mugGeo.dispose();

    // Clear glass tumbler hung inverted on rear mug prong
    const rGlass = 0.032 * S;
    const glassH = 0.092 * S;
    const glassGeo = makeLatheProfile([
      [0, 0],
      [rGlass * 0.80, 0],
      [rGlass, glassH],
      [rGlass * 0.88, glassH],
      [rGlass * 0.72, 0.010 * S],
      [0, 0.010 * S]
    ], 14);
    const tumbler = markNamedPart(makeMesh('dish_glass_tumbler', glassGeo, matGlass, false));
    const prongRear = mugProngTips[0];
    tumbler.position.set(prongRear[0] - 0.014 * S, prongRear[1] + 0.024 * S, prongRear[2]);
    tumbler.rotation.z = Math.PI - 0.62;
    animGroup.add(tumbler);
    glassGeo.dispose();

    // Wooden cooking spoon & spatula resting inside utensil caddy
    const spoonShaft = makeStrutBetween('utensil_wood_spoon_shaft', [caddyX - 0.006 * S, caddyY - L.caddyH * 0.36, -0.028 * S], [caddyX + 0.016 * S, caddyY + L.caddyH * 0.92, -0.044 * S], [0.005 * S, 0.006 * S], matWood, { parent: animGroup, radialSeg: 6 });
    markNamedPart(spoonShaft);
    const spoonHeadGeo = makeRoundedBox(0.032 * S, 0.046 * S, 0.012 * S, 0.006 * S, 2, 2.2);
    const spoonHead = makeMesh('utensil_wood_spoon_head', spoonHeadGeo, matWood);
    spoonHead.position.set(caddyX + 0.020 * S, caddyY + L.caddyH * 1.02, -0.046 * S);
    spoonHead.rotation.set(-0.08, 0.25, -0.14);
    animGroup.add(spoonHead);
    spoonHeadGeo.dispose();

    makeStrutBetween('utensil_spatula_shaft', [caddyX + 0.008 * S, caddyY - L.caddyH * 0.36, 0.052 * S], [caddyX - 0.008 * S, caddyY + L.caddyH * 0.88, 0.068 * S], [0.0045 * S, 0.0055 * S], matMetal, { parent: animGroup, radialSeg: 6 });
    const spatHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.052 * S, 0.006 * S, 0.003 * S, 1, 2.5));
    const spatHead = makeMesh('utensil_spatula_blade', spatHeadGeo, matRubber);
    spatHead.position.set(caddyX - 0.010 * S, caddyY + L.caddyH * 1.00, 0.072 * S);
    spatHead.rotation.set(0.10, -0.22, 0.12);
    animGroup.add(spatHead);
    spatHeadGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('tabletop_center', animGroup, [0, hasUpperTier ? L.upperDeckY : L.lowerDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const midProng = mugProngTips[1];
  addSocket('cup_slot', animGroup, [midProng[0], midProng[1], midProng[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [caddyX, caddyY + L.caddyH * 0.12, 0.01 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dish_rack_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayOff, {
    name: 'col_drip_tray',
    type: 'box',
    parentNode: trayOff,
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