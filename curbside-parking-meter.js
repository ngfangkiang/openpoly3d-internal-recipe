// Asset: curbside_parking_meter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'curbside_parking_meter',
  name: 'Curbside Parking Meter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'coin_operated', 'customizable_colorway'],
  sceneTags: ['street', 'parking_meter', 'urban', 'retro_tech', 'coin', 'prop', 'curbside'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower coin vault cavity for coin canisters or collector pouches',
    top_stack: 'Top crown or solar canopy center for birds, traffic cones, or status beacons',
    slot_1: 'Side pole bracket for street notices, flyers, or parking zone tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_slate',
      options: ['municipal_slate', 'retro_mint', 'brass_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.98,
      max: 1.42,
      step: 0.04
    },
    hasSolarTop: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Smart Meter',
      values: { colorway: 'municipal_slate', accentColor: '', postHeight: 1.22, hasSolarTop: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Mint',
      values: { colorway: 'retro_mint', accentColor: '', postHeight: 0.98, hasSolarTop: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heritage Vault Open',
      values: { colorway: 'brass_heritage', accentColor: '', postHeight: 1.42, hasSolarTop: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Street Patrol',
      values: { colorway: 'municipal_slate', accentColor: '#00E5FF', postHeight: 1.26, hasSolarTop: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Coin-Op Collector',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', postHeight: 1.14, hasSolarTop: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_fire_hydrant',
    'curbside_mail_postbox',
    'retro_payphone_booth',
    'urban_trash_receptacle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_slate', 'retro_mint', 'brass_heritage'], 'municipal_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.98, 1.42, 1.22);
  const hasSolarTop = options.hasSolarTop !== undefined ? Boolean(options.hasSolarTop) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSolarTop, openAmount, nightMode, scale: scaleVal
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
    municipal_slate: { body: '#5C6978', post: '#9AA6B4', cast: '#3B424C', brass: '#D4A24C', accent: '#E0434B', led: '#34D399', dialBg: '#F4EFE1' },
    retro_mint:      { body: '#4FA392', post: '#B2BEC8', cast: '#3E474F', brass: '#DFB15B', accent: '#E85D3F', led: '#00E5FF', dialBg: '#FAF4E4' },
    brass_heritage:  { body: '#37483F', post: '#4D555E', cast: '#2D3138', brass: '#E2B44F', accent: '#C93B4B', led: '#FF9E2C', dialBg: '#F6EBD2' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const flangeH = 0.042 * S;
  const rFlange = 0.145 * S;
  const bootH = 0.092 * S;
  const rPost = 0.036 * S;
  const headH = 0.30 * S;
  const headW = 0.225 * S;
  const headD = 0.175 * S;
  const crownH = 0.052 * S;
  const vaultW = 0.185 * S;
  const vaultH = 0.195 * S;
  const vaultD = 0.155 * S;
  const vaultWall = 0.022 * S;
  const vaultRecess = 0.095 * S;
  const midCollarH = 0.028 * S;
  const neckH = 0.055 * S;
  const totalBodyH = neckH + vaultH + midCollarH + headH + crownH;
  const rawPostSpan = Math.max(0.42 * S, postHeight * S - totalBodyH);
  const neckBotY = flangeH + rawPostSpan;
  const vaultBotY = neckBotY + neckH;
  const vaultCenterY = vaultBotY + vaultH * 0.5;
  const vaultTopY = vaultBotY + vaultH;
  const headBotY = vaultTopY + midCollarH - 0.008 * S;
  const headCenterY = headBotY + headH * 0.5;
  const headTopY = headBotY + headH;
  const crownTopY = headTopY + crownH - 0.016 * S;
  const postMidY = flangeH + rawPostSpan * 0.58;
  const dispW = 0.168 * S;
  const dispH = 0.148 * S;
  const dispD = 0.032 * S;
  const dispRecess = 0.014 * S;
  const doorW = vaultW - 0.028 * S;
  const doorH = vaultH - 0.028 * S;
  const doorT = 0.018 * S;
  const rCanister = 0.042 * S;
  const canisterH = 0.105 * S;
  const rBeacon = 0.022 * S;
  const solarTopY = crownTopY + 0.098 * S;

  const L = strictLayout({
    S, smoothness, flangeH, rFlange, bootH, rPost,
    headH, headW, headD, crownH,
    vaultW, vaultH, vaultD, vaultWall, vaultRecess, midCollarH, neckH,
    neckBotY, vaultBotY, vaultCenterY, vaultTopY,
    headBotY, headCenterY, headTopY, crownTopY, postMidY,
    dispW, dispH, dispD, dispRecess,
    doorW, doorH, doorT, rCanister, canisterH, rBeacon, solarTopY
  });

  const matBody = makeMat('mat_meter_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matPost = makeMat('mat_meter_post', 'secondary_trim', {
    color: pal.post, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matCast = makeMat('mat_meter_cast', 'stone_mineral', {
    color: pal.cast, roughness: 0.84, metalness: 0.08,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_meter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_meter_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_meter_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLed = makeMat('mat_meter_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_meter_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    const cx = w * 0.5;
    const cy = h * 0.56;
    const rad = w * 0.34;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, Math.PI * 1.12, Math.PI * 1.88);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 14, Math.PI * 1.12, Math.PI * 1.32);
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 18;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 14, Math.PI * 1.34, Math.PI * 1.88);
    ctx2d.strokeStyle = '#2F9E66';
    ctx2d.lineWidth = 18;
    ctx2d.stroke();

    for (let i = 0; i <= 6; i++) {
      const ang = Math.PI * (1.12 + (i / 6) * 0.76);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * (rad - 28), cy + Math.sin(ang) * (rad - 28));
      ctx2d.lineTo(cx + Math.cos(ang) * (rad + 4), cy + Math.sin(ang) * (rad + 4));
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();
    }

    const needleAng = Math.PI * 1.62;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * (rad - 18), cy + Math.sin(needleAng) * (rad - 18));
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#1D232A';
    ctx2d.fillRect(w * 0.22, h * 0.66, w * 0.56, h * 0.14);
    ctx2d.fillStyle = '#38F2A6';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('00:45 MIN', w * 0.5, h * 0.73, w * 0.50);

    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('25c = 15 MIN · MAX 2 HR', w * 0.5, h * 0.89, w * 0.80);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.36, metalness: 0.04,
    emissive: '#FFF6D8', emissiveIntensity: nightMode ? 0.65 : 0.05,
    dayEmissive: '#FFF6D8', dayEmissiveIntensity: 0.05,
    nightEmissive: '#D6F5FF', nightEmissiveIntensity: 0.65
  });

  const matPlaqueDecal = makeCanvasDecal('mat_meter_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22593E';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#22593E';
    ctx2d.fillRect(10, 10, w - 20, h * 0.28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARKING', w * 0.5, h * 0.17, w * 0.80);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('2 HR MAX', w * 0.5, h * 0.50, w * 0.80);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('8AM - 6PM', w * 0.5, h * 0.72, w * 0.80);
    ctx2d.fillText('MON - SAT', w * 0.5, h * 0.86, w * 0.80);
  }, { width: 256, height: 256, transparent: false, roughness: 0.42, metalness: 0.06 });

  const matSerialDecal = makeCanvasDecal('mat_meter_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9B37E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E7C9';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MUNICIPAL UNIT #0428', w * 0.5, h * 0.36, w * 0.82);
    ctx2d.fillText('ZONE B · PATROLLED', w * 0.5, h * 0.68, w * 0.82);
  }, { width: 256, height: 128, transparent: false, roughness: 0.44, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_meter_body) matByName.mat_meter_body.color.set(p.body);
    if (matByName.mat_meter_post) matByName.mat_meter_post.color.set(p.post);
    if (matByName.mat_meter_cast) matByName.mat_meter_cast.color.set(p.cast);
    if (matByName.mat_meter_brass) matByName.mat_meter_brass.color.set(p.brass);
    if (matByName.mat_meter_accent) matByName.mat_meter_accent.color.set(p.accent);
    if (matByName.mat_meter_led) {
      matByName.mat_meter_led.color.set(lHex);
      setDayEmissive(matByName.mat_meter_led, lHex, 0.22);
      setNightEmissive(matByName.mat_meter_led, lHex, 1.45);
    }
    if (matByName.mat_meter_dial) {
      setDayEmissive(matByName.mat_meter_dial, '#FFF6D8', 0.05);
      setNightEmissive(matByName.mat_meter_dial, '#D6F5FF', 0.65);
    }
  });

  // 1. Base Flange, Anchor Bolts & Protective Boot
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, L.flangeH * 0.58],
    [L.rFlange * 0.84, L.flangeH], [0, L.flangeH]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('meter_base_flange', flangeGeo, matCast));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const bootGeo = makeLatheProfile([
    [0, L.flangeH - 0.010 * S], [L.rFlange * 0.56, L.flangeH - 0.010 * S],
    [L.rFlange * 0.50, L.flangeH + L.bootH * 0.35],
    [L.rPost + 0.014 * S, L.flangeH + L.bootH], [0, L.flangeH + L.bootH]
  ], 16);
  const bootMesh = markNamedPart(makeMesh('meter_base_boot', bootGeo, matCast));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.72, L.flangeH + 0.004 * S, Math.sin(ang) * L.rFlange * 0.72);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Galvanized Steel Post & Ribbed Collars
  const postGeo = makeLatheProfile([
    [0, L.flangeH * 0.5], [L.rPost, L.flangeH * 0.5],
    [L.rPost, L.postMidY - 0.020 * S],
    [L.rPost + 0.008 * S, L.postMidY - 0.014 * S],
    [L.rPost + 0.008 * S, L.postMidY + 0.014 * S],
    [L.rPost, L.postMidY + 0.020 * S],
    [L.rPost, L.neckBotY + 0.018 * S],
    [0, L.neckBotY + 0.018 * S]
  ], 16);
  const postMesh = markNamedPart(makeMesh('meter_steel_post', postGeo, matPost));
  animGroup.add(postMesh);
  postGeo.dispose();

  // Asymmetric Side Rate & Hours Street Plaque (-X side)
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2 + 0.026 * S, 0.036 * S, L.rPost * 2 + 0.026 * S, 0.008 * S, 2, 2.3));
  const clampMesh = makeMesh('plaque_post_clamp', clampGeo, matCast);
  clampMesh.position.set(0, L.postMidY, 0);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const plaqueW = 0.145 * S;
  const plaqueH = 0.185 * S;
  const plaqueT = 0.014 * S;
  const plaqueX = -(L.rPost + 0.042 * S + plaqueW * 0.5);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueT, 0.005 * S, 2, 2.3));
  const plaqueMesh = markNamedPart(makeMesh('rate_sign_plaque', plaqueGeo, matPost));
  plaqueMesh.position.set(plaqueX, L.postMidY, 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  makeStrutBetween('plaque_bracket_top', [-(L.rPost * 0.7), L.postMidY + 0.012 * S, 0.006 * S], [plaqueX + plaqueW * 0.42, L.postMidY + 0.042 * S, 0.006 * S], 0.008 * S, matCast, { embed: 0.012 * S, parent: animGroup });
  makeStrutBetween('plaque_bracket_bot', [-(L.rPost * 0.7), L.postMidY - 0.012 * S, 0.006 * S], [plaqueX + plaqueW * 0.42, L.postMidY - 0.042 * S, 0.006 * S], 0.008 * S, matCast, { embed: 0.012 * S, parent: animGroup });

  mountSurfaceDecal('rate_sign_decal', plaqueMesh, matPlaqueDecal, [plaqueW - 0.014 * S, plaqueH - 0.014 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 3. Stepped Neck Collar & Hollow Lower Coin Vault
  const neckGeo = makeLatheProfile([
    [0, L.neckBotY - 0.012 * S], [L.rPost + 0.018 * S, L.neckBotY - 0.012 * S],
    [L.rPost + 0.022 * S, L.neckBotY + L.neckH * 0.35],
    [L.vaultW * 0.40, L.vaultBotY + 0.014 * S], [0, L.vaultBotY + 0.014 * S]
  ], 16);
  const neckMesh = markNamedPart(makeMesh('meter_neck_collar', neckGeo, matCast));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const vaultGeo = makeRecessedPanel(L.vaultW, L.vaultH, L.vaultD, L.vaultWall, L.vaultRecess, 0.010 * S, { upAxis: '+z' });
  const vaultMesh = markNamedPart(makeMesh('meter_coin_vault', vaultGeo, matBody));
  vaultMesh.position.set(0, L.vaultCenterY, 0);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  const canisterGeo = makeLatheProfile([
    [0, 0], [L.rCanister, 0], [L.rCanister, L.canisterH * 0.85],
    [L.rCanister * 0.84, L.canisterH], [0, L.canisterH]
  ], 12);
  const canisterMesh = markNamedPart(makeMesh('vault_coin_canister', canisterGeo, matBrass));
  canisterMesh.position.set(0, L.vaultBotY + L.vaultWall + 0.004 * S, L.vaultD * 0.5 - L.vaultRecess + L.rCanister + 0.008 * S);
  animGroup.add(canisterMesh);
  canisterGeo.dispose();

  // Articulated Coin Vault Door (Zeroed Rest Pose, Hinge on -X, opens outward with -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.vaultW * 0.5 + 0.012 * S, L.vaultCenterY, L.vaultD * 0.5 + 0.008 * S], {
    role: 'vault_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.006 * S, 2, L.smoothness));
  const doorMesh = markNamedPart(makeMesh('vault_door_plate', doorGeo, matCast));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const keyholeGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.010 * S], [0.013 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const keyholeMesh = makeMesh('vault_keyhole_cylinder', keyholeGeo, matBrass);
  keyholeMesh.rotation.x = Math.PI * 0.5;
  keyholeMesh.position.set(L.doorW * 0.74, 0.012 * S, L.doorT - 0.002 * S);
  doorOffset.add(keyholeMesh);
  keyholeGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const pullMesh = makeMesh('vault_door_pull', pullGeo, matPost);
  pullMesh.position.set(L.doorW * 0.88, -0.015 * S, L.doorT + 0.004 * S);
  doorOffset.add(pullMesh);
  pullGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.028 * S, 8);
  for (const [kIdx, ky] of [-L.doorH * 0.28, L.doorH * 0.28].entries()) {
    const knuckle = makeMesh(`vault_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(0, ky, -0.002 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 4. Stepped Mid-Waist Collar & Domed Upper Meter Head
  const midCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW + 0.022 * S, L.midCollarH, L.vaultD + 0.022 * S, 0.008 * S, 2, L.smoothness));
  const midCollarMesh = markNamedPart(makeMesh('meter_waist_collar', midCollarGeo, matRubber));
  midCollarMesh.position.set(0, L.vaultTopY + L.midCollarH * 0.5 - 0.004 * S, 0);
  animGroup.add(midCollarMesh);
  midCollarGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.032 * S, 2, L.smoothness, 0.94));
  const headMesh = markNamedPart(makeMesh('meter_head_housing', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.crownH, L.headD * 0.82, 0.022 * S, 2, L.smoothness, 0.86));
  const crownMesh = markNamedPart(makeMesh('meter_head_crown', crownGeo, matCast));
  crownMesh.position.set(0, L.headTopY + L.crownH * 0.5 - 0.016 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Side Bumpers / Protective Ribs (Left & Right)
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.headH * 0.62, 0.038 * S, 0.006 * S, 1, 2.3));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`head_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matRubber);
    rib.position.set(sx * (L.headW * 0.5 + 0.004 * S), L.headCenterY + 0.01 * S, -0.018 * S);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 5. Front Recessed Display Window, Backlit Dial & Protective Glass
  const dispCenterY = L.headCenterY + 0.044 * S;
  const dispCenterZ = L.headD * 0.5 + 0.008 * S;
  const dispBezelGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.016 * S, L.dispRecess, 0.006 * S, { upAxis: '+z' });
  const dispBezel = markNamedPart(makeMesh('meter_display_bezel', dispBezelGeo, matCast));
  dispBezel.position.set(0, dispCenterY, dispCenterZ);
  animGroup.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('meter_dial_face', dispBezel, matDialDecal, [L.dispW - 0.038 * S, L.dispH - 0.038 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.dispRecess,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.dispW - 0.034 * S, L.dispH - 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('meter_display_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, dispCenterY, dispCenterZ + L.dispD * 0.5 - 0.005 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Front Coin Slot Escutcheon & Return Button
  const coinPlateY = L.headCenterY - 0.088 * S;
  const coinPlateZ = L.headD * 0.5 + 0.006 * S;
  const coinPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.034 * S], [0.072 * S, 0.034 * S], [0.062 * S, -0.034 * S], [-0.062 * S, -0.034 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const coinPlate = markNamedPart(makeMesh('coin_slot_escutcheon', coinPlateGeo, matBrass));
  coinPlate.position.set(0, coinPlateY, coinPlateZ);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const coinSlitGeo = makeRoundedBox(0.010 * S, 0.034 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const coinSlit = makeMesh('coin_slot_recess', coinSlitGeo, matRubber);
  coinSlit.position.set(-0.024 * S, coinPlateY, coinPlateZ + 0.011 * S);
  animGroup.add(coinSlit);
  coinSlitGeo.dispose();

  const returnBtnGeo = new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.016 * S, 12);
  const returnBtn = markNamedPart(makeMesh('coin_return_button', returnBtnGeo, matAccent));
  returnBtn.rotation.x = Math.PI * 0.5;
  returnBtn.position.set(0.028 * S, coinPlateY, coinPlateZ + 0.012 * S);
  animGroup.add(returnBtn);
  returnBtnGeo.dispose();

  // 6. Articulated Side Coin-Crank / Flag Lever (Zeroed Rest Pose on -X Side)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.headW * 0.5 - 0.006 * S, L.headCenterY - 0.042 * S, 0.012 * S], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 25] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const hubGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.020 * S, 12);
  const leverHub = makeMesh('lever_boss_hub', hubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(-0.004 * S, 0, 0);
  leverOffset.add(leverHub);
  hubGeo.dispose();

  makeStrutBetween('lever_crank_arm', [-0.010 * S, 0, 0], [-0.028 * S, 0.068 * S, 0.022 * S], 0.009 * S, matPost, { embed: 0.008 * S, parent: leverOffset });
  const knobGeo = new THREE.SphereGeometry(0.020 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matAccent));
  leverKnob.position.set(-0.028 * S, 0.072 * S, 0.024 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 7. Rear Service Panel, Bolts & Serial Tag (Back-3/4 Polish)
  const backPanelW = L.headW * 0.72;
  const backPanelH = L.headH * 0.64;
  const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPanelW, backPanelH, 0.016 * S, 0.006 * S, 2, L.smoothness));
  const backPanel = markNamedPart(makeMesh('head_rear_service_panel', backPanelGeo, matCast));
  backPanel.position.set(0, L.headCenterY, -L.headD * 0.5 - 0.004 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', backPanel, matSerialDecal, [backPanelW * 0.76, backPanelH * 0.34], {
    face: '-z', offsetUV: [0, 0.022 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`rear_panel_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (backPanelW * 0.40), L.headCenterY + sy * (backPanelH * 0.38), -L.headD * 0.5 - 0.013 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 8. Top Status Beacon Dome (Localized <= 10% Emissive)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const beaconBase = makeMesh('status_beacon_collar', beaconBaseGeo, matBrass);
  beaconBase.position.set(0, L.crownTopY - 0.004 * S, 0.018 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
  const beaconDome = markNamedPart(makeMesh('status_beacon_led', beaconDomeGeo, matLed, false));
  beaconDome.position.set(0, L.crownTopY + 0.014 * S, 0.018 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 9. Optional Solar Smart-Meter Canopy (Structure Knob Toggle)
  let topSocketY = L.crownTopY + 0.036 * S;
  if (hasSolarTop) {
    const matSolarDecal = makeCanvasDecal('mat_meter_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#142645';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA8DC';
      ctx2d.lineWidth = 4;
      for (let i = 1; i < 4; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w * i) / 4, 8);
        ctx2d.lineTo((w * i) / 4, h - 8);
        ctx2d.stroke();
      }
      for (let j = 1; j < 6; j++) {
        ctx2d.beginPath();
        ctx2d.moveTo(8, (h * j) / 6);
        ctx2d.lineTo(w - 8, (h * j) / 6);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#9BB4CE';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.32 });

    const solarW = L.headW * 0.96;
    const solarD = L.headD * 1.06;
    const solarT = 0.024 * S;
    const solarCenterY = L.solarTopY - 0.014 * S;
    const solarCenterZ = -0.012 * S;
    const solarTiltX = 0.22;

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `solar_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.056 * S, L.crownTopY - 0.008 * S, -0.026 * S],
        [sx * 0.056 * S, solarCenterY - 0.004 * S, solarCenterZ - 0.014 * S],
        0.010 * S,
        matPost,
        { embed: 0.010 * S, parent: animGroup }
      );
    }

    const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, solarT, solarD, 0.007 * S, 2, 2.3));
    const solarMesh = markNamedPart(makeMesh('solar_canopy_panel', solarGeo, matCast));
    solarMesh.position.set(0, solarCenterY, solarCenterZ);
    solarMesh.rotation.x = solarTiltX;
    animGroup.add(solarMesh);
    solarGeo.dispose();

    mountSurfaceDecal('solar_cell_array', solarMesh, matSolarDecal, [solarW - 0.024 * S, solarD - 0.024 * S], {
      face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
    });

    topSocketY = L.solarTopY + 0.010 * S;
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.vaultCenterY, L.vaultD * 0.5 - L.vaultRecess * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [plaqueX, L.postMidY, plaqueT * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([flangeMesh, bootMesh, postMesh], {
    name: 'col_meter_post',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([vaultMesh, headMesh, crownMesh], {
    name: 'col_meter_head',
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