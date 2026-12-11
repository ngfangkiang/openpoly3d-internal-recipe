// Asset: recycling_bin | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Stylized Vinyl Chibi Campus Recycling Bin with Hinged Vaulted Lid, Foot Pedal & Optional Side Caddy

export const meta = {
  id: 'recycling_bin',
  name: 'Recycling Bin',
  pack: 'school_campus',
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
  affordances: ['placeable_floor', 'openable_container', 'waste_sorting', 'customizable_colorway'],
  sceneTags: ['recycling', 'bin', 'campus', 'eco', 'public_fixture', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin cavity for recyclable pickups or liner props',
    top_stack: 'Top crown of the hinged lid for small signage or stacked props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'eco_green',
      options: ['eco_green', 'ocean_blue', 'amber_paper', 'slate_urban']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.40,
      max: 0.64,
      step: 0.04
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Eco Green Recycling Bin',
      values: { colorway: 'eco_green', accentColor: '', binWidth: 0.50, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Blue Plastic Bin',
      values: { colorway: 'ocean_blue', accentColor: '', binWidth: 0.40, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Amber Paper Station',
      values: { colorway: 'amber_paper', accentColor: '', binWidth: 0.64, hasSideCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Urban Sensor Bin',
      values: { colorway: 'slate_urban', accentColor: '#00E5FF', binWidth: 0.52, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Blue Bin',
      values: { colorway: 'ocean_blue', accentColor: '#FF9E2C', binWidth: 0.56, hasSideCaddy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campus_drinking_fountain',
    'outdoor_park_bench',
    'solar_campus_lamp',
    'campus_notice_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['eco_green', 'ocean_blue', 'amber_paper', 'slate_urban'], 'eco_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.40, 0.64, 0.50);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasSideCaddy, openAmount, nightMode, scale: scaleVal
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
    eco_green:   { body: '#3B8C5A', lid: '#2E6F40', badge: '#EEF5FB', symbol: '#2E6F40', rubber: '#2E333B', metal: '#B8C4D0', darkIron: '#3A414A', glow: '#4CE07A', label: 'RECYCLE' },
    ocean_blue:  { body: '#2F6FD6', lid: '#2252A3', badge: '#EEF5FB', symbol: '#2F6FD6', rubber: '#2C313A', metal: '#C2CDD8', darkIron: '#373E47', glow: '#00E5FF', label: 'PLASTIC' },
    amber_paper: { body: '#D9952B', lid: '#B3731B', badge: '#FFF6E5', symbol: '#9E6114', rubber: '#33302E', metal: '#C4C8CE', darkIron: '#403B38', glow: '#FF9E2C', label: 'PAPER' },
    slate_urban: { body: '#525964', lid: '#3B8C5A', badge: '#EEF5FB', symbol: '#2E6F40', rubber: '#252930', metal: '#B8C4D0', darkIron: '#30363F', glow: '#00E5FF', label: 'SORTED' }
  };
  const pal = PALETTES[colorway] || PALETTES.eco_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = binWidth * S;
  const bodyH = 0.64 * S;
  const bodyD = 0.44 * S;
  const wallThick = 0.036 * S;
  const footH = 0.022 * S;
  const plinthH = 0.044 * S;
  const bodyBotY = footH + plinthH - 0.008 * S;
  const bodyTopY = bodyBotY + bodyH;
  const collarH = 0.036 * S;
  const lidW = bodyW + 0.022 * S;
  const lidD = bodyD + 0.022 * S;
  const lidH = 0.072 * S;
  const lidArchH = 0.105 * S;
  const lidHingeY = bodyTopY + collarH * 0.55;
  const lidHingeZ = -bodyD * 0.5 - 0.008 * S;
  const rWheel = 0.052 * S;
  const pedalHingeY = footH + plinthH * 0.58;
  const caddyW = 0.145 * S;
  const caddyH = 0.28 * S;
  const caddyD = 0.22 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, wallThick, footH, plinthH, bodyBotY, bodyTopY, collarH,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ, rWheel, pedalHingeY,
    caddyW, caddyH, caddyD, hasSideCaddy
  });

  const smoothVal = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matLid = makeMat('mat_bin_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.40, metalness: 0.05
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: '#2B3038', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_bin_paper', 'wood_natural', {
    color: '#D8B98E', roughness: 0.84, metalness: 0.0
  });
  const matBottleGlass = makeMat('mat_bin_pet', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
  });
  const matCapAccent = makeMat('mat_bin_cap_accent', 'secondary_trim', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_bin_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRecycleDecal = makeCanvasDecal('mat_bin_recycle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.symbol;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    const cx = w * 0.5;
    const cy = h * 0.42;
    const rad = w * 0.22;
    ctx2d.strokeStyle = pal.symbol;
    ctx2d.fillStyle = pal.symbol;
    ctx2d.lineWidth = 22;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    for (let i = 0; i < 3; i++) {
      const a0 = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      const a1 = a0 + Math.PI * 0.46;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, a0, a1);
      ctx2d.stroke();

      const tipX = cx + Math.cos(a1 + 0.14) * rad;
      const tipY = cy + Math.sin(a1 + 0.14) * rad;
      const nx = Math.cos(a1 + 0.14);
      const ny = Math.sin(a1 + 0.14);
      const tx = -ny;
      const ty = nx;
      ctx2d.beginPath();
      ctx2d.moveTo(tipX + tx * 24, tipY + ty * 24);
      ctx2d.lineTo(tipX + nx * 24 - tx * 16, tipY + ny * 24 - ty * 16);
      ctx2d.lineTo(tipX - nx * 24 - tx * 16, tipY - ny * 24 - ty * 16);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.symbol;
    ctx2d.fillRect(46, h * 0.72, w - 92, h * 0.17);
    ctx2d.fillStyle = pal.badge;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.808, w - 120);
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.eco_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.darkIron);
    if (matByName.mat_bin_status_led) {
      matByName.mat_bin_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_status_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_status_led, gHex, 1.45);
    }
  });

  // 1. Primary Structure: Base Plinth, Rubber Feet & Hollow Bin Body
  const plinthGeo = makeRoundedBox(L.bodyW + 0.032 * S, L.plinthH, L.bodyD + 0.032 * S, 0.014 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.030 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot * 0.86, 0], [rFoot, L.footH * 0.45], [rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), 0, sz * (L.bodyD * 0.5 - 0.036 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyH * 0.78, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Upper Perimeter Collar Rim (stepped cleanly outside body to avoid coplanar overlap)
  const collarThick = 0.022 * S;
  const collarY = L.bodyTopY + L.collarH * 0.25;
  const collarFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.044 * S, L.collarH, collarThick, 0.008 * S, 2, smoothVal));
  const collarSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarThick, L.collarH, L.bodyD + 0.012 * S, 0.008 * S, 2, smoothVal));
  for (const sz of [-1, 1]) {
    const cf = makeMesh(`bin_collar_${sz > 0 ? 'front' : 'back'}`, collarFrontGeo, matLid);
    cf.position.set(0, collarY, sz * (L.bodyD * 0.5 + 0.011 * S));
    animGroup.add(cf);
  }
  for (const sx of [-1, 1]) {
    const cs = makeMesh(`bin_collar_${sx > 0 ? 'l' : 'r'}`, collarSideGeo, matLid);
    cs.position.set(sx * (L.bodyW * 0.5 + 0.011 * S), collarY, 0);
    animGroup.add(cs);
  }
  collarFrontGeo.dispose();
  collarSideGeo.dispose();

  // 2. Secondary Details: Side Molded Ribs, Carry Handles & Front Recycling Plaque
  const sideRibGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.68, 0.026 * S, 0.006 * S, 1, 2.5);
  const handlePostGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, rz] of [-0.11 * S, 0.11 * S].entries()) {
      const rib = makeMesh(`bin_side_rib_${tag}_${rIdx + 1}`, sideRibGeo, matLid);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.bodyBotY + L.bodyH * 0.46, rz);
      animGroup.add(rib);
    }
    const handleY = L.bodyBotY + L.bodyH * 0.80;
    for (const [pIdx, pz] of [-0.075 * S, 0.075 * S].entries()) {
      const post = makeMesh(`bin_handle_bracket_${tag}_${pIdx + 1}`, handlePostGeo, matDarkIron);
      post.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), handleY, pz);
      animGroup.add(post);
    }
    makeStrutBetween(
      `bin_side_handle_${tag}`,
      [sx * (L.bodyW * 0.5 + 0.028 * S), handleY, -0.075 * S],
      [sx * (L.bodyW * 0.5 + 0.028 * S), handleY, 0.075 * S],
      0.010 * S, matMetal, { parent: animGroup, embed: 0.006 * S }
    );
  }
  sideRibGeo.dispose();
  handlePostGeo.dispose();

  const plaqueW = Math.min(L.bodyW * 0.66, 0.34 * S);
  const plaqueH = 0.30 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.007 * S, 2, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matLid));
  plaqueMesh.position.set(0, L.bodyBotY + L.bodyH * 0.54, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('bin_recycle_sign', plaqueMesh, matRecycleDecal, [plaqueW * 0.88, plaqueH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Rear Mobility & Service Details (Back-3/4 Polish)
  const axleY = L.rWheel;
  const axleZ = -L.bodyD * 0.5 - 0.020 * S;
  const wheelSpanX = L.bodyW * 0.5 - 0.048 * S;
  const wheelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel * 0.82, -0.018 * S], [L.rWheel, -0.012 * S],
    [L.rWheel, 0.012 * S], [L.rWheel * 0.82, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const hubGeo = makeLatheProfile([[0, -0.021 * S], [L.rWheel * 0.44, -0.021 * S], [L.rWheel * 0.44, 0.021 * S], [0, 0.021 * S]], 10);
  const wBracketGeo = makeRoundedBox(0.026 * S, 0.064 * S, 0.048 * S, 0.006 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheel = markNamedPart(makeMesh(`bin_rear_wheel_${tag}`, wheelGeo, matRubber));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(sx * wheelSpanX, axleY, axleZ);
    const hub = makeMesh(`bin_wheel_hub_${tag}`, hubGeo, matMetal);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(sx * wheelSpanX, axleY, axleZ);
    const brk = makeMesh(`bin_wheel_bracket_${tag}`, wBracketGeo, matDarkIron);
    brk.position.set(sx * (wheelSpanX - 0.026 * S), axleY + 0.020 * S, axleZ + 0.014 * S);
    animGroup.add(wheel, hub, brk);
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  wBracketGeo.dispose();

  makeStrutBetween(
    'bin_rear_axle',
    [-wheelSpanX, axleY, axleZ],
    [wheelSpanX, axleY, axleZ],
    0.011 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
  );

  // Rear Push Handle Bar (positioned cleanly below lid hinge sweep)
  const pushBarY = L.bodyTopY - 0.045 * S;
  const pushBarZ = -L.bodyD * 0.5 - 0.056 * S;
  const pushSpanX = L.bodyW * 0.36;
  makeStrutBetween('bin_push_bar', [-pushSpanX, pushBarY, pushBarZ], [pushSpanX, pushBarY, pushBarZ], 0.013 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bin_push_stanchion_${sx > 0 ? 'l' : 'r'}`,
      [sx * pushSpanX, pushBarY - 0.028 * S, -L.bodyD * 0.5 + 0.012 * S],
      [sx * pushSpanX, pushBarY, pushBarZ],
      0.012 * S, matDarkIron, { parent: animGroup, embed: 0.008 * S }
    );
  }

  // Rear Ventilation Louvers & Hinge Barrels
  const louverGeo = makeRoundedBox(L.bodyW * 0.62, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`bin_rear_louver_${i + 1}`, louverGeo, matDarkIron);
    lv.position.set(0, L.bodyBotY + L.bodyH * (0.32 + i * 0.11), -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([[0, -0.026 * S], [0.016 * S, -0.026 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (const sx of [-1, 1]) {
    const hb = makeMesh(`bin_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matDarkIron);
    hb.rotation.z = Math.PI * 0.5;
    hb.position.set(sx * L.bodyW * 0.28, L.lidHingeY, L.lidHingeZ);
    animGroup.add(hb);
  }
  hingeBarrelGeo.dispose();

  // 4. Articulated Foot Pedal (Zeroed Rest Pose)
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalHingeY, L.bodyD * 0.5 + 0.004 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.30, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.6));
  const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matMetal);
  pedalArm.position.set(0, 0, 0.032 * S);
  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.022 * S, 0.052 * S, 0.007 * S, 2, smoothVal));
  const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matRubber));
  pedalPad.position.set(0, 0.004 * S, 0.064 * S);
  pedalOffset.add(pedalArm, pedalPad);
  pedalArmGeo.dispose();
  pedalPadGeo.dispose();

  // 5. Interior Liner Rim & Recyclable Contents (Strictly inside hollow cavity below lid plane)
  const innerW = L.bodyW - L.wallThick * 2 - 0.016 * S;
  const innerD = L.bodyD - L.wallThick * 2 - 0.016 * S;
  const cavityFloorY = L.bodyTopY - L.bodyH * 0.78 + 0.010 * S;

  const linerGeo = makeRecessedPanel(innerW, 0.16 * S, innerD, 0.012 * S, 0.14 * S, 0.004 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('bin_interior_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.bodyTopY - 0.09 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const rBottle = 0.034 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle, 0], [rBottle, 0.12 * S], [rBottle * 0.85, 0.155 * S],
    [rBottle * 0.36, 0.185 * S], [rBottle * 0.36, 0.205 * S], [0, 0.205 * S]
  ], 10);
  const capGeo = makeLatheProfile([[0, 0], [rBottle * 0.42, 0], [rBottle * 0.42, 0.022 * S], [0, 0.022 * S]], 8);
  for (const [bIdx, bx, bz, tiltX, tiltZ] of [
    [1, -innerW * 0.24, 0.04 * S, 0.12, 0.16],
    [2, innerW * 0.18, -0.05 * S, -0.14, -0.10]
  ]) {
    const bGroup = makeOffsetGroup(animGroup, `recycle_bottle_grp_${bIdx}`, {
      pos: [bx, cavityFloorY + 0.14 * S, bz],
      rot: [tiltX, rand() * 0.8, tiltZ]
    });
    const bMesh = makeMesh(`recycle_bottle_${bIdx}`, bottleGeo, matBottleGlass, false);
    const cMesh = makeMesh(`recycle_bottle_cap_${bIdx}`, capGeo, matCapAccent);
    cMesh.position.set(0, 0.202 * S, 0);
    bGroup.add(bMesh, cMesh);
  }
  bottleGeo.dispose();
  capGeo.dispose();

  const rCan = 0.028 * S;
  const canGeo = makeLatheProfile([[0, 0], [rCan * 0.88, 0], [rCan, 0.012 * S], [rCan, 0.105 * S], [rCan * 0.88, 0.118 * S], [0, 0.118 * S]], 10);
  for (const [cIdx, cx, cz] of [[1, 0.02 * S, 0.07 * S], [2, -0.06 * S, -0.06 * S]]) {
    const can = makeMesh(`recycle_can_${cIdx}`, canGeo, matMetal);
    can.position.set(cx, cavityFloorY + 0.15 * S, cz);
    can.rotation.set(0.22 * cIdx, 0.5 * cIdx, -0.18);
    animGroup.add(can);
  }
  canGeo.dispose();

  const paperStackGeo = makeRoundedBox(innerW * 0.42, 0.16 * S, innerD * 0.44, 0.008 * S, 1, 2.5);
  const paperStack = makeMesh('recycle_paper_stack', paperStackGeo, matPaper);
  paperStack.position.set(innerW * 0.12, cavityFloorY + 0.085 * S, 0.02 * S);
  paperStack.rotation.y = 0.18;
  animGroup.add(paperStack);
  paperStackGeo.dispose();

  // 6. Articulated Hollow Vaulted Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.92, L.lidH, L.lidD, L.lidD * 0.90, L.lidArchH, {
    hollow: true,
    wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top Drop-Slot Chute Bezel & Recessed Aperture (Top-Down Polish)
  const slotW = L.lidW * 0.48;
  const slotD = 0.105 * S;
  const slotBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(slotW, 0.034 * S, slotD, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }));
  const slotBezel = markNamedPart(makeMesh('bin_lid_drop_slot', slotBezelGeo, matDarkIron));
  slotBezel.position.set(0, L.lidH + L.lidArchH - 0.008 * S, L.lidD * 0.5);
  lidOffset.add(slotBezel);
  slotBezelGeo.dispose();

  const slotBaffleGeo = makeRoundedBox(slotW - 0.044 * S, 0.008 * S, slotD - 0.042 * S, 0.003 * S, 1, 2.4);
  const slotBaffle = makeMesh('bin_lid_slot_baffle', slotBaffleGeo, matRubber);
  slotBaffle.position.set(0, L.lidH + L.lidArchH - 0.016 * S, L.lidD * 0.5);
  lidOffset.add(slotBaffle);
  slotBaffleGeo.dispose();

  // Front Lid Lift Tab & Localized Smart Fill-Sensor LED Bar
  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.042 * S, 0.007 * S, 2, smoothVal));
  const liftTab = makeMesh('bin_lid_lift_tab', liftTabGeo, matMetal);
  liftTab.position.set(0, 0.018 * S, L.lidD + 0.014 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  const ledBezel = makeMesh('bin_status_led_bezel', ledBezelGeo, matDarkIron);
  ledBezel.position.set(0, L.lidH * 0.72, L.lidD - 0.002 * S);
  const ledStripGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const ledStrip = markNamedPart(makeMesh('bin_status_led', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.lidH * 0.72, L.lidD + 0.006 * S);
  lidOffset.add(ledBezel, ledStrip);
  ledBezelGeo.dispose();
  ledStripGeo.dispose();

  // 7. Optional Structure Knob: Clip-On Side Battery / E-Waste Caddy
  if (L.hasSideCaddy) {
    const caddyX = L.bodyW * 0.5 + L.caddyW * 0.5 + 0.024 * S;
    const caddyY = L.bodyBotY + L.bodyH * 0.44;

    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.018 * S, L.caddyH * 0.76, 0.008 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('bin_side_caddy', caddyGeo, matBody));
    caddyMesh.position.set(caddyX, caddyY, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.014 * S, 0.032 * S, L.caddyD + 0.014 * S, 0.008 * S, 2, smoothVal));
    const caddyCap = makeMesh('bin_side_caddy_cap', caddyCapGeo, matLid);
    caddyCap.position.set(caddyX, caddyY + L.caddyH * 0.5 + 0.012 * S, 0);
    animGroup.add(caddyCap);
    caddyCapGeo.dispose();

    const caddySlotGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.075 * S, 0.003 * S, 1, 2.4);
    const caddySlot = makeMesh('bin_side_caddy_slot', caddySlotGeo, matRubber);
    caddySlot.position.set(caddyX, caddyY + L.caddyH * 0.5 + 0.026 * S, 0);
    animGroup.add(caddySlot);
    caddySlotGeo.dispose();

    const caddyMountGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.034 * S, 0.005 * S, 1, 2.5);
    for (const [mIdx, mz] of [-0.065 * S, 0.065 * S].entries()) {
      const cm = makeMesh(`bin_caddy_mount_${mIdx + 1}`, caddyMountGeo, matDarkIron);
      cm.position.set(L.bodyW * 0.5 + 0.014 * S, caddyY + L.caddyH * 0.30, mz);
      animGroup.add(cm);
    }
    caddyMountGeo.dispose();

    const matCaddyDecal = makeCanvasDecal('mat_bin_caddy_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2E333B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(w * 0.36, h * 0.24, w * 0.28, h * 0.44);
      ctx2d.fillRect(w * 0.44, h * 0.16, w * 0.12, h * 0.08);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('E-WASTE', w * 0.5, h * 0.82, w - 48);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.05, transparent: false });

    mountSurfaceDecal('bin_caddy_sign', caddyMesh, matCaddyDecal, [L.caddyD * 0.72, L.caddyH * 0.56], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.016 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_recycling_bin',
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