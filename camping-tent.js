// Asset: camping_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy vinyl_chibi A-frame camping tent with articulated hinged flaps, hollow interior & camp lantern.
export const meta = {
  id: 'camping_tent',
  name: 'Stylized Camping Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'shelter_camp', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'tent', 'outdoor', 'shelter', 'cozy', 'vinyl_chibi', 'camp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tent floor mat for sleeping bag, backpack, or camp loot',
    top_stack: 'Front ridge hook for hanging camp lantern or signal pennant',
    slot_1: 'Right-front camp ground pad beside tent for campfire gear or cooler'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_amber',
      options: ['pine_amber', 'crimson_trail', 'cobalt_alpine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.7,
      max: 2.6,
      step: 0.15
    },
    hasCampGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pine Amber Camp Tent',
      values: { colorway: 'pine_amber', accentColor: '', tentWidth: 2.1, hasCampGear: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Bivy',
      values: { colorway: 'cobalt_alpine', accentColor: '', tentWidth: 1.7, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Expedition Tent',
      values: { colorway: 'crimson_trail', accentColor: '', tentWidth: 2.6, hasCampGear: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Lit Campsite',
      values: { colorway: 'pine_amber', accentColor: '#FF9E2C', tentWidth: 2.25, hasCampGear: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Trail Tent',
      values: { colorway: 'crimson_trail', accentColor: '#00E5FF', tentWidth: 2.4, hasCampGear: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'camping_lantern_brass',
    'rolled_sleeping_bag',
    'wooden_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_amber', 'crimson_trail', 'cobalt_alpine'], 'pine_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentWidth = clamp(options.tentWidth, 1.7, 2.6, 2.1);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentWidth, hasCampGear, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pine_amber:    { canvas: '#3B8C5A', fly: '#E6B84C', tarp: '#3A414A', wood: '#9C6B3F', leather: '#5A3A22', bag: '#FFF6E5', glow: '#FF9E2C' },
    crimson_trail: { canvas: '#C93B4B', fly: '#FFF6E5', tarp: '#3A414A', wood: '#8B5A32', leather: '#52321C', bag: '#E2C285', glow: '#FF9E2C' },
    cobalt_alpine: { canvas: '#2F6FD6', fly: '#F2A93B', tarp: '#2F3640', wood: '#96653B', leather: '#5C3A21', bag: '#EEF5FB', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tentW = tentWidth * S;
  const halfW = tentW * 0.5;
  const tentD = 2.42 * S;
  const halfD = tentD * 0.5;
  const tentH = 1.56 * S;
  const groundH = 0.085 * S;
  const eaveH = tentH * 0.26;
  const wallT = 0.072 * S;
  const tarpW = tentW + 0.16 * S;
  const tarpD = tentD + 0.16 * S;
  const ridgeY = groundH + tentH;
  const doorHalfW = halfW * 0.34;
  const doorH = tentH * 0.68;
  const flyW = tentW * 0.80;
  const flyD = tentD + 0.34 * S;
  const roofSlope = (tentH - eaveH) / halfW;
  const flyPitchH = (flyW * 0.5) * roofSlope + 0.03 * S;
  const flyBaseY = ridgeY + 0.055 * S - flyPitchH;
  const rPole = 0.034 * S;
  const rStake = 0.022 * S;
  const rLantern = 0.095 * S;
  const rBedroll = 0.135 * S;

  const L = strictLayout({
    S, tentW, halfW, tentD, halfD, tentH, groundH, eaveH, wallT,
    tarpW, tarpD, ridgeY, doorHalfW, doorH, flyW, flyD, flyPitchH, flyBaseY,
    rPole, rStake, rLantern, rBedroll
  });

  const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matFly = makeMat('mat_tent_rainfly', 'secondary_trim', {
    color: pal.fly, roughness: 0.68, metalness: 0.04, microKind: 'cloth'
  });
  const matTarp = makeMat('mat_tent_tarp', 'stone_mineral', {
    color: pal.tarp, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matLeather = makeMat('mat_tent_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tent_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBag = makeMat('mat_tent_sleeping_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_tent_lantern_glass', 'glass_clear', {
    color: '#FFF2CC', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_rainfly) matByName.mat_tent_rainfly.color.set(p.fly);
    if (matByName.mat_tent_tarp) matByName.mat_tent_tarp.color.set(p.tarp);
    if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
    if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
    if (matByName.mat_tent_sleeping_bag) matByName.mat_tent_sleeping_bag.color.set(p.bag);
    if (matByName.mat_tent_lantern_glow) {
      matByName.mat_tent_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_tent_lantern_glow, gHex, 1.55);
    }
  });

  const tarpGeo = makeRecessedPanel(L.tarpW, L.groundH, L.tarpD, 0.085 * S, L.groundH * 0.56, 0.022 * S, { upAxis: '+y' });
  const tarpMesh = markNamedPart(makeMesh('tent_groundsheet', tarpGeo, matTarp));
  tarpMesh.position.set(0, L.groundH * 0.5, 0);
  animGroup.add(tarpMesh);
  tarpGeo.dispose();

  const archPts = [
    [-L.halfW, 0],
    [-L.halfW, L.eaveH],
    [0, L.tentH],
    [L.halfW, L.eaveH],
    [L.halfW, 0],
    [L.halfW - L.wallT, 0],
    [L.halfW - L.wallT, L.eaveH - L.wallT * 0.35],
    [0, L.tentH - L.wallT * 1.28],
    [-(L.halfW - L.wallT), L.eaveH - L.wallT * 0.35],
    [-(L.halfW - L.wallT), 0]
  ];
  const shellGeo = makeBeveledExtrude(archPts, L.tentD, 0.016 * S, { axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2 });
  const shellMesh = markNamedPart(makeMesh('tent_body_shell', shellGeo, matCanvas));
  shellMesh.position.set(0, L.groundH - 0.015 * S, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const frontPortalPts = [
    [-L.doorHalfW, 0],
    [-(L.halfW - 0.018 * S), 0],
    [-(L.halfW - 0.018 * S), L.eaveH],
    [0, L.tentH - 0.018 * S],
    [L.halfW - 0.018 * S, L.eaveH],
    [L.halfW - 0.018 * S, 0],
    [L.doorHalfW, 0],
    [L.doorHalfW, L.doorH],
    [-L.doorHalfW, L.doorH]
  ];
  const frontPortalGeo = makeBeveledExtrude(frontPortalPts, 0.068 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 });
  const frontPortal = markNamedPart(makeMesh('tent_front_portal', frontPortalGeo, matCanvas));
  frontPortal.position.set(0, L.groundH - 0.015 * S, L.halfD - 0.036 * S);
  animGroup.add(frontPortal);
  frontPortalGeo.dispose();

  const rearWallPts = [
    [-(L.halfW - 0.018 * S), 0],
    [-(L.halfW - 0.018 * S), L.eaveH],
    [0, L.tentH - 0.018 * S],
    [L.halfW - 0.018 * S, L.eaveH],
    [L.halfW - 0.018 * S, 0]
  ];
  const rearWallGeo = makeBeveledExtrude(rearWallPts, 0.068 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 });
  const rearWall = markNamedPart(makeMesh('tent_rear_wall', rearWallGeo, matCanvas));
  rearWall.position.set(0, L.groundH - 0.015 * S, -L.halfD + 0.036 * S);
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const rearWinFrame = markNamedPart(makeMesh('tent_rear_window_frame', makeRecessedPanel(0.56 * S, 0.42 * S, 0.09 * S, 0.055 * S, 0.055 * S, 0.012 * S, { upAxis: '-z' }), matLeather));
  rearWinFrame.position.set(0, L.groundH + L.eaveH + 0.34 * S, -L.halfD - 0.016 * S);
  animGroup.add(rearWinFrame);
  const rearWinGlow = makeMesh('tent_rear_window_pane', makeRoundedBox(0.42 * S, 0.28 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlow, false);
  rearWinGlow.position.set(0, L.groundH + L.eaveH + 0.34 * S, -L.halfD - 0.022 * S);
  animGroup.add(rearWinGlow);
  const rearWinAwningGeo = makeLatheProfile([[0, -0.32 * S], [0.055 * S, -0.31 * S], [0.062 * S, 0], [0.055 * S, 0.31 * S], [0, 0.32 * S]], 12);
  const rearWinAwning = makeMesh('tent_rear_window_roll', rearWinAwningGeo, matFly);
  rearWinAwning.rotation.z = Math.PI * 0.5;
  rearWinAwning.position.set(0, L.groundH + L.eaveH + 0.58 * S, -L.halfD - 0.045 * S);
  animGroup.add(rearWinAwning);
  rearWinAwningGeo.dispose();

  const flyGeo = makeFlaredRoof(L.flyW, L.flyPitchH, L.flyD, 0.052 * S, 0.0, { ridgeAxis: 'z' });
  const flyMesh = markNamedPart(makeMesh('tent_rainfly', flyGeo, matFly));
  flyMesh.position.set(0, L.flyBaseY, 0);
  animGroup.add(flyMesh);
  flyGeo.dispose();

  const ridgeBeam = markNamedPart(makeMesh('tent_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.flyD + 0.24 * S, 0.026 * S, 2, 2.4)), matWood));
  ridgeBeam.position.set(0, L.ridgeY + 0.075 * S, 0.04 * S);
  animGroup.add(ridgeBeam);

  const capGeo = makeLatheProfile([[0, -0.025 * S], [0.052 * S, -0.022 * S], [0.054 * S, 0.025 * S], [0.036 * S, 0.042 * S], [0, 0.046 * S]], 12);
  for (const [tag, cz, rx] of [['f', L.flyD * 0.5 + 0.16 * S, Math.PI * 0.5], ['b', -(L.flyD * 0.5 + 0.08 * S), -Math.PI * 0.5]]) {
    const cap = makeMesh(`tent_ridge_cap_${tag}`, capGeo, matBrass);
    cap.rotation.x = rx;
    cap.position.set(0, L.ridgeY + 0.075 * S, cz);
    animGroup.add(cap);
  }
  capGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tent_front_pole_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.doorHalfW + 0.08 * S), L.groundH * 0.5, L.halfD + 0.06 * S],
      [sx * 0.02 * S, L.ridgeY + 0.07 * S, L.halfD + 0.12 * S],
      L.rPole, matWood, { parent: animGroup, embed: 0.03 * S }
    );
  }
  makeStrutBetween('tent_rear_pole', [0, L.groundH * 0.5, -L.halfD - 0.06 * S], [0, L.ridgeY + 0.07 * S, -L.halfD - 0.06 * S], L.rPole, matWood, { parent: animGroup, embed: 0.03 * S });

  const padMesh = makeMesh('tent_sleeping_pad', makeRoundedBox(L.tentW * 0.58, 0.06 * S, L.tentD * 0.72, 0.024 * S, 2, 2.5), matLeather);
  padMesh.position.set(0, L.groundH + 0.022 * S, -0.06 * S);
  animGroup.add(padMesh);

  const bagMesh = markNamedPart(makeMesh('tent_sleeping_bag', makeRoundedBox(L.tentW * 0.44, 0.14 * S, L.tentD * 0.58, 0.055 * S, 2, 2.35), matBag));
  bagMesh.position.set(0, L.groundH + 0.11 * S, -0.04 * S);
  animGroup.add(bagMesh);

  const bagCuff = makeMesh('tent_sleeping_bag_cuff', makeRoundedBox(L.tentW * 0.46, 0.15 * S, 0.22 * S, 0.04 * S, 2, 2.4), matFly);
  bagCuff.position.set(0, L.groundH + 0.115 * S, -0.04 * S + L.tentD * 0.24);
  animGroup.add(bagCuff);

  const pillowGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.52, scaleZ: 0.92, seed: 11 });
  const pillowMesh = makeMesh('tent_pillow', pillowGeo, matFly);
  pillowMesh.position.set(0, L.groundH + 0.20 * S, -L.halfD * 0.55);
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const innerLamp = makeMesh('tent_interior_lamp', new THREE.SphereGeometry(0.065 * S, 10, 8), matGlow, false);
  innerLamp.position.set(0, L.ridgeY - 0.22 * S, 0.05 * S);
  animGroup.add(innerLamp);

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHalfW, L.groundH + L.doorH * 0.5, L.halfD + 0.008 * S], {
    role: 'tent_flap_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 125] }, defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * 1.85, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHalfW, L.groundH + L.doorH * 0.5, L.halfD + 0.008 * S], {
    role: 'tent_flap_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-125, 0] }, defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 1.85, 0] });

  const flapW = L.doorHalfW - 0.006 * S;
  const flapGeo = makeRoundedBox(flapW, L.doorH - 0.02 * S, 0.036 * S, 0.012 * S, 2, 2.45);
  const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.038 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  for (const [side, host, dir] of [['l', doorLOffset, -1], ['r', doorROffset, 1]]) {
    const flap = markNamedPart(makeMesh(`tent_door_flap_${side}`, flapGeo, matFly));
    flap.position.set(dir * (flapW * 0.5), 0, 0);
    host.add(flap);
    const tie = makeMesh(`tent_door_tie_${side}`, tieGeo, matLeather);
    tie.position.set(dir * (flapW * 0.72), -L.doorH * 0.08, 0.006 * S);
    host.add(tie);
  }
  flapGeo.dispose(); tieGeo.dispose();

  const badgeMat = makeCanvasDecal('mat_tent_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.64);
    ctx2d.lineTo(w * 0.44, h * 0.28);
    ctx2d.lineTo(w * 0.62, h * 0.54);
    ctx2d.lineTo(w * 0.72, h * 0.38);
    ctx2d.lineTo(w * 0.82, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP 01', w * 0.5, h * 0.80, w * 0.64);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('tent_front_badge', frontPortal, badgeMat, [0.24 * S, 0.24 * S], {
    face: '+z', shape: 'circle',
    offsetUV: [0, (L.doorH + (L.tentH - L.doorH) * 0.44) - (L.tentH * 0.5)],
    surfaceOffset: 0.006 * S, parent: animGroup
  });

  const stakeGeo = makeLatheProfile([
    [0, 0], [L.rStake * 0.65, 0.02 * S], [L.rStake, 0.16 * S],
    [L.rStake * 1.45, 0.18 * S], [L.rStake * 1.45, 0.21 * S], [0, 0.22 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const st = makeMesh(`tent_corner_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matBrass);
      st.position.set(sx * (L.tarpW * 0.5 + 0.04 * S), 0, sz * (L.tarpD * 0.5 - 0.06 * S));
      st.rotation.z = -sx * 0.18;
      animGroup.add(st);
    }
  }

  if (hasCampGear) {
    const lantZ = L.flyD * 0.5 + 0.11 * S;
    const lantTopY = L.ridgeY + 0.04 * S;
    const lantMidY = lantTopY - 0.22 * S;
    makeStrutBetween('lantern_hook_stem', [0, lantTopY + 0.02 * S, lantZ], [0, lantMidY + 0.10 * S, lantZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

    const lantCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0.01 * S], [L.rLantern * 0.85, 0.055 * S], [L.rLantern * 0.35, 0.08 * S], [0, 0.09 * S]
    ], 14);
    const lantCap = markNamedPart(makeMesh('tent_lantern_cap', lantCapGeo, matBrass));
    lantCap.position.set(0, lantMidY + 0.065 * S, lantZ);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, -0.06 * S], [L.rLantern * 0.95, -0.055 * S], [L.rLantern * 1.05, -0.015 * S], [L.rLantern * 0.82, 0.01 * S], [0, 0.015 * S]
    ], 14);
    const lantBase = makeMesh('tent_lantern_base', lantBaseGeo, matBrass);
    lantBase.position.set(0, lantMidY - 0.065 * S, lantZ);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantGlassGeo = makeLatheProfile([
      [0, -0.065 * S], [L.rLantern * 0.72, -0.062 * S], [L.rLantern * 0.86, 0], [L.rLantern * 0.72, 0.062 * S], [0, 0.065 * S]
    ], 14);
    const lantGlass = makeMesh('tent_lantern_glass', lantGlassGeo, matGlass, false);
    lantGlass.position.set(0, lantMidY, lantZ);
    animGroup.add(lantGlass);
    lantGlassGeo.dispose();

    const lantCore = makeMesh('tent_lantern_core', new THREE.OctahedronGeometry(L.rLantern * 0.42, 1), matGlow, false);
    lantCore.position.set(0, lantMidY, lantZ);
    animGroup.add(lantCore);

    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2;
      const gx = Math.cos(ang) * L.rLantern * 0.92;
      const gz = lantZ + Math.sin(ang) * L.rLantern * 0.92;
      makeStrutBetween(`lantern_guard_${k + 1}`, [gx, lantMidY - 0.06 * S, gz], [gx, lantMidY + 0.07 * S, gz], 0.008 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    }

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const anchorX = sx * (L.flyW * 0.48);
        const anchorZ = sz * (L.flyD * 0.42);
        const stakeX = sx * (L.tarpW * 0.5 + 0.36 * S);
        const stakeZ = sz * (L.tarpD * 0.44);
        const guyStake = makeMesh(`tent_guy_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matBrass);
        guyStake.position.set(stakeX, 0, stakeZ);
        guyStake.rotation.z = -sx * 0.24;
        animGroup.add(guyStake);
        makeStrutBetween(`tent_guy_rope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [anchorX, L.flyBaseY + 0.02 * S, anchorZ], [stakeX, 0.16 * S, stakeZ], 0.009 * S, matLeather, { parent: animGroup, embed: 0.015 * S });
      }
    }

    const crateW = 0.46 * S, crateH = 0.34 * S, crateD = 0.38 * S;
    const crateX = -(L.tarpW * 0.5 + crateW * 0.5 + 0.12 * S);
    const crateZ = L.halfD * 0.36;
    const crateMesh = markNamedPart(makeMesh('camp_supply_crate', makeRecessedPanel(crateW, crateH, crateD, 0.045 * S, 0.03 * S, 0.012 * S, { upAxis: '+z' }), matWood));
    crateMesh.position.set(crateX, crateH * 0.5, crateZ);
    crateMesh.rotation.y = 0.18 + (rand() - 0.5) * 0.06;
    animGroup.add(crateMesh);

    const mugGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.004 * S], [0.056 * S, 0.105 * S], [0.046 * S, 0.108 * S], [0.044 * S, 0.02 * S], [0, 0.018 * S]], 12);
    const mugMesh = makeMesh('camp_tin_mug', mugGeo, matSteel);
    mugMesh.position.set(crateX + 0.04 * S, crateH - 0.004 * S, crateZ + 0.02 * S);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const rollLen = 0.62 * S;
    const rollX = L.tarpW * 0.5 + L.rBedroll + 0.14 * S;
    const rollZ = L.halfD * 0.32;
    const rollGeo = makeLatheProfile([[0, -rollLen * 0.5], [L.rBedroll * 0.94, -rollLen * 0.48], [L.rBedroll, 0], [L.rBedroll * 0.94, rollLen * 0.48], [0, rollLen * 0.5]], 14);
    const rollMesh = markNamedPart(makeMesh('camp_rolled_bedroll', rollGeo, matBag));
    rollMesh.rotation.x = Math.PI * 0.5;
    rollMesh.rotation.z = -0.14;
    rollMesh.position.set(rollX, L.rBedroll - 0.006 * S, rollZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const strapGeo = makeLatheProfile([[0, -0.024 * S], [L.rBedroll + 0.012 * S, -0.022 * S], [L.rBedroll + 0.014 * S, 0], [L.rBedroll + 0.012 * S, 0.022 * S], [0, 0.024 * S]], 14);
    for (const [si, dz] of [[1, -0.17 * S], [2, 0.17 * S]]) {
      const strap = makeMesh(`camp_bedroll_strap_${si}`, strapGeo, matLeather);
      strap.rotation.x = Math.PI * 0.5;
      strap.rotation.z = -0.14;
      strap.position.set(rollX - Math.sin(-0.14) * dz, L.rBedroll - 0.006 * S, rollZ + Math.cos(-0.14) * dz);
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }
  stakeGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.groundH + 0.14 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ridgeY + 0.12 * S, L.flyD * 0.5 + 0.11 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.tarpW * 0.5 + 0.34 * S, 0, L.halfD * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tent_main',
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