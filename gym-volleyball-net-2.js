// Asset: gym_volleyball_net | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'gym_volleyball_net',
  name: 'Gym Volleyball Net',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'court_divider', 'sports_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'volleyball', 'net', 'sports', 'court', 'fitness', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    net_center_top: 'Top center of the net tape for floating score indicators or spike impact VFX',
    court_left_anchor: 'Left stanchion base zone for ball carts or gym bags',
    court_right_anchor: 'Right stanchion base zone for sports coolers or gym props',
    ref_platform_slot: 'Elevated referee stand deck for whistle, clipboard, or character placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_olympic',
      options: ['pro_olympic', 'varsity_crimson', 'neon_cyber_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 4.2,
      min: 3.2,
      max: 5.2,
      step: 0.2
    },
    hasRefereeStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAntennas: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Olympic Court Net',
      values: { colorway: 'pro_olympic', accentColor: '', netSpan: 4.2, hasRefereeStand: true, hasAntennas: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Net',
      values: { colorway: 'varsity_crimson', accentColor: '', netSpan: 3.2, hasRefereeStand: false, hasAntennas: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Wide Net',
      values: { colorway: 'pro_olympic', accentColor: '', netSpan: 5.2, hasRefereeStand: true, hasAntennas: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Arena Match Net',
      values: { colorway: 'neon_cyber_gym', accentColor: '#00E5FF', netSpan: 4.4, hasRefereeStand: true, hasAntennas: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Varsity Training Net',
      values: { colorway: 'varsity_crimson', accentColor: '#FF9E2C', netSpan: 3.8, hasRefereeStand: false, hasAntennas: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_volleyball_ball',
    'gym_ball_storage_cart',
    'gym_digital_scoreboard',
    'gym_player_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_olympic', 'varsity_crimson', 'neon_cyber_gym'], 'pro_olympic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 3.2, 5.2, 4.2);
  const hasRefereeStand = options.hasRefereeStand !== undefined ? Boolean(options.hasRefereeStand) : true;
  const hasAntennas = options.hasAntennas !== undefined ? Boolean(options.hasAntennas) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, netSpan, hasRefereeStand, hasAntennas, nightMode, scale: scaleVal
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
    pro_olympic: {
      pad: '#2563C7',
      padStripe: '#F6C23E',
      steel: '#BCC8D4',
      darkMetal: '#343B45',
      tape: '#F4F7FA',
      antennaRed: '#D93848',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    varsity_crimson: {
      pad: '#B83242',
      padStripe: '#F2E8D5',
      steel: '#B2BECB',
      darkMetal: '#2D323A',
      tape: '#F7F3EA',
      antennaRed: '#E03E2D',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    neon_cyber_gym: {
      pad: '#262F40',
      padStripe: '#00E5FF',
      steel: '#9AA8B8',
      darkMetal: '#1D222B',
      tape: '#E8F0F8',
      antennaRed: '#FF3B6B',
      brass: '#4CC9F0',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_olympic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postX = netSpan * 0.5 * S;
  const netW = (netSpan - 0.52) * S;
  const netHalfW = netW * 0.5;
  const netH = 0.96 * S;
  const netTopY = 2.34 * S;
  const netBotY = netTopY - netH;
  const postTopY = netTopY + 0.14 * S;
  const baseW = 0.44 * S;
  const baseH = 0.055 * S;
  const baseD = 0.52 * S;
  const footH = 0.024 * S;
  const rPost = 0.048 * S;
  const rUpperPost = 0.036 * S;
  const padW = 0.175 * S;
  const padD = 0.185 * S;
  const padBotY = footH + baseH + 0.04 * S;
  const padTopY = 1.88 * S;
  const padH = padTopY - padBotY;
  const refCenterX = postX + 0.48 * S;
  const refDeckY = 1.24 * S;
  const refDeckW = 0.52 * S;
  const refDeckD = 0.56 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, postX, netW, netHalfW, netH, netTopY, netBotY, postTopY,
    baseW, baseH, baseD, footH, rPost, rUpperPost,
    padW, padD, padBotY, padTopY, padH,
    refCenterX, refDeckY, refDeckW, refDeckD, smooth,
    hasRefereeStand, hasAntennas
  });

  const matPad = makeMat('mat_vb_pad', 'primary_surface', {
    color: pal.pad, roughness: 0.68, metalness: 0.02, microKind: 'leather'
  });
  const matSteel = makeMat('mat_vb_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_vb_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'rubber'
  });
  const matTape = makeMat('mat_vb_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_vb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAntennaRed = makeMat('mat_vb_antenna_red', 'secondary_trim', {
    color: pal.antennaRed, roughness: 0.28, metalness: 0.06
  });
  const matGlow = makeMat('mat_vb_led_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matNetMesh = makeCanvasDecal('mat_vb_net_mesh', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 32;
    const rows = 10;
    const dx = w / cols;
    const dy = h / rows;
    ctx2d.strokeStyle = '#242A33';
    ctx2d.lineWidth = 4.2;
    for (let i = 0; i <= cols; i++) {
      const x = Math.round(i * dx) + 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let j = 0; j <= rows; j++) {
      const y = Math.round(j * dy) + 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3B4350';
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        ctx2d.beginPath();
        ctx2d.arc(i * dx, j * dy, 2.8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, {
    width: 512, height: 192, roughness: 0.88, metalness: 0.02,
    alphaTest: 0.35, transparent: false, doubleSide: true
  });

  const matPadDecal = makeCanvasDecal('mat_vb_pad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.padStripe;
    ctx2d.fillRect(16, 24, w - 32, 18);
    ctx2d.fillRect(16, h - 42, w - 32, 18);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillStyle = pal.padStripe;
    ctx2d.fillText('COURT', w * 0.5, h * 0.54, w - 36);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.76, 30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 26, h * 0.76 - 10);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.76 + 10, w * 0.5 + 26, h * 0.76 - 10);
    ctx2d.stroke();
  }, { width: 192, height: 384, roughness: 0.58, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_olympic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vb_pad) matByName.mat_vb_pad.color.set(p.pad);
    if (matByName.mat_vb_steel) matByName.mat_vb_steel.color.set(p.steel);
    if (matByName.mat_vb_dark_metal) matByName.mat_vb_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_vb_tape) matByName.mat_vb_tape.color.set(p.tape);
    if (matByName.mat_vb_brass) matByName.mat_vb_brass.color.set(p.brass);
    if (matByName.mat_vb_antenna_red) matByName.mat_vb_antenna_red.color.set(p.antennaRed);
    if (matByName.mat_vb_led_glow) {
      matByName.mat_vb_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vb_led_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_vb_led_glow, gHex, 1.45);
    }
  });

  // 1. Twin Stanchion Assemblies (Weighted Base, Floor Sleeve, Telescopic Post, Safety Pad, Straps, Pulley Cap)
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, L.smooth));
  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, L.footH * 0.5], [0.036 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6)));
  const sleeveGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.025 * S], [0.068 * S, 0.045 * S], [0.066 * S, 0.14 * S], [0, 0.14 * S]
  ], 14);
  const lowerPostGeo = makeLatheProfile([
    [0, 0], [L.rPost, 0], [L.rPost, 1.94 * S], [L.rPost * 1.18, 1.95 * S], [L.rPost * 1.18, 2.01 * S], [0, 2.01 * S]
  ], 14);
  const upperPostGeo = makeLatheProfile([
    [0, 0], [L.rUpperPost, 0], [L.rUpperPost, L.postTopY - 1.92 * S],
    [L.rUpperPost * 1.24, L.postTopY - 1.90 * S], [L.rUpperPost * 1.15, L.postTopY - 1.86 * S], [0, L.postTopY - 1.85 * S]
  ], 14);
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.038 * S, 2, 2.25);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW + 0.018 * S, 0.042 * S, L.padD + 0.018 * S, 0.010 * S, 1, 2.6));
  const pulleyWheelGeo = makeLatheProfile([
    [0, -0.014 * S], [0.036 * S, -0.014 * S], [0.026 * S, 0], [0.036 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const ledCollarGeo = makeRoundedBox(L.rUpperPost * 2.55, 0.028 * S, L.rUpperPost * 2.55, 0.008 * S, 1, 2.6);

  const stanchionMeshes = { l: [], r: [] };

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const basePlate = markNamedPart(makeMesh(`stanchion_base_${tag}`, basePlateGeo, matDark));
    basePlate.position.set(px, L.footH + L.baseH * 0.5, 0);
    animGroup.add(basePlate);
    stanchionMeshes[tag].push(basePlate);

    for (const fx of [-1, 1]) {
      for (const fz of [-1, 1]) {
        const fTag = `${fx > 0 ? 'a' : 'b'}_${fz > 0 ? 'f' : 'r'}`;
        const foot = makeMesh(`stanchion_foot_${tag}_${fTag}`, footGeo, matDark);
        foot.position.set(px + fx * (L.baseW * 0.36), 0, fz * (L.baseD * 0.38));
        animGroup.add(foot);

        const bolt = makeMesh(`stanchion_bolt_${tag}_${fTag}`, boltGeo, matSteel);
        bolt.position.set(px + fx * (L.baseW * 0.34), L.footH + L.baseH + 0.006 * S, fz * (L.baseD * 0.36));
        animGroup.add(bolt);
      }
    }

    const sleeve = makeMesh(`stanchion_sleeve_${tag}`, sleeveGeo, matSteel);
    sleeve.position.set(px, L.footH + L.baseH - 0.012 * S, 0);
    animGroup.add(sleeve);

    const lowPost = markNamedPart(makeMesh(`stanchion_post_low_${tag}`, lowerPostGeo, matSteel));
    lowPost.position.set(px, L.footH + L.baseH, 0);
    animGroup.add(lowPost);
    stanchionMeshes[tag].push(lowPost);

    const upPost = markNamedPart(makeMesh(`stanchion_post_up_${tag}`, upperPostGeo, matSteel));
    upPost.position.set(px, 1.94 * S, 0);
    animGroup.add(upPost);
    stanchionMeshes[tag].push(upPost);

    const padMesh = markNamedPart(makeMesh(`stanchion_pad_${tag}`, padGeo, matPad));
    padMesh.position.set(px, L.padBotY + L.padH * 0.5, 0);
    animGroup.add(padMesh);
    stanchionMeshes[tag].push(padMesh);

    for (const [si, sy] of [[1, 0.22], [2, 0.50], [3, 0.78]]) {
      const strap = makeMesh(`stanchion_strap_${tag}_${si}`, strapGeo, matDark);
      strap.position.set(px, L.padBotY + L.padH * sy, 0);
      animGroup.add(strap);
    }

    mountSurfaceDecal(`stanchion_decal_front_${tag}`, padMesh, matPadDecal, [L.padW * 0.74, L.padH * 0.24], {
      face: '+z', offsetUV: [0, L.padH * 0.14], surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal(`stanchion_decal_back_${tag}`, padMesh, matPadDecal, [L.padW * 0.74, L.padH * 0.24], {
      face: '-z', offsetUV: [0, L.padH * 0.14], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const ledCollar = makeMesh(`stanchion_led_collar_${tag}`, ledCollarGeo, matGlow, false);
    ledCollar.position.set(px, 2.02 * S, 0);
    animGroup.add(ledCollar);

    const pulleyWheel = makeMesh(`stanchion_pulley_${tag}`, pulleyWheelGeo, matBrass);
    pulleyWheel.rotation.x = Math.PI * 0.5;
    pulleyWheel.position.set(px - sgn * (L.rUpperPost + 0.016 * S), L.netTopY, 0);
    animGroup.add(pulleyWheel);

    const lowerCleat = makeMesh(`stanchion_cleat_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.065 * S, 0.048 * S, 0.010 * S, 1, 2.6)), matDark);
    lowerCleat.position.set(px - sgn * (L.padW * 0.5 + 0.014 * S), L.netBotY, 0);
    animGroup.add(lowerCleat);
  }
  basePlateGeo.dispose(); footGeo.dispose(); boltGeo.dispose(); sleeveGeo.dispose();
  lowerPostGeo.dispose(); upperPostGeo.dispose(); padGeo.dispose();
  strapGeo.dispose(); pulleyWheelGeo.dispose(); ledCollarGeo.dispose();

  // 2. Asymmetric Tension Winch & Crank Assembly on -X (Right) Stanchion
  const winchX = -L.postX - L.padW * 0.5 - 0.048 * S;
  const winchY = 1.18 * S;
  const winchHousing = markNamedPart(makeMesh('winch_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.12 * S, 0.016 * S, 2, L.smooth)), matDark));
  winchHousing.position.set(winchX, winchY, 0);
  animGroup.add(winchHousing);

  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.056 * S, 0.042 * S, 0.45), 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const ratchetGear = markNamedPart(makeMesh('winch_ratchet_gear', ratchetGeo, matBrass));
  ratchetGear.position.set(winchX - 0.012 * S, winchY, 0.072 * S);
  animGroup.add(ratchetGear);
  ratchetGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -0.042 * S], [0.036 * S, -0.042 * S], [0.024 * S, -0.028 * S],
    [0.024 * S, 0.028 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const winchDrum = makeMesh('winch_cable_drum', drumGeo, matSteel);
  winchDrum.rotation.x = Math.PI * 0.5;
  winchDrum.position.set(winchX, winchY, 0);
  animGroup.add(winchDrum);
  drumGeo.dispose();

  makeStrutBetween('winch_crank_arm', [winchX - 0.012 * S, winchY, 0.082 * S], [winchX - 0.012 * S, winchY - 0.14 * S, 0.135 * S], 0.012 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
  const crankHandleGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.018 * S, 0.02 * S], [0.018 * S, 0.085 * S], [0.013 * S, 0.10 * S], [0, 0.10 * S]
  ], 10);
  const crankHandle = makeMesh('winch_crank_handle', crankHandleGeo, matDark);
  crankHandle.rotation.x = Math.PI * 0.5;
  crankHandle.position.set(winchX - 0.012 * S, winchY - 0.14 * S, 0.125 * S);
  animGroup.add(crankHandle);
  crankHandleGeo.dispose();

  makeStrutBetween('winch_tension_lead', [winchX + 0.01 * S, winchY + 0.06 * S, 0], [-L.postX + L.rUpperPost + 0.01 * S, L.netTopY, 0], 0.006 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

  // 3. Volleyball Net Assembly (Top/Bottom/Side Canvas Tapes, Subdivided Mesh Sheet, Cables & Turnbuckles)
  const topTapeH = 0.082 * S;
  const botTapeH = 0.056 * S;
  const sideTapeW = 0.054 * S;

  const topTape = markNamedPart(makeMesh('net_top_tape', makeRoundedBox(L.netW, topTapeH, 0.032 * S, 0.008 * S, 2, 2.5), matTape));
  topTape.position.set(0, L.netTopY - topTapeH * 0.5, 0);
  const botTape = markNamedPart(makeMesh('net_bottom_tape', makeRoundedBox(L.netW, botTapeH, 0.026 * S, 0.007 * S, 2, 2.5), matTape));
  botTape.position.set(0, L.netBotY + botTapeH * 0.5, 0);
  animGroup.add(topTape, botTape);

  const sideBandH = L.netH - topTapeH - botTapeH;
  const sideBandGeo = makeRoundedBox(sideTapeW, sideBandH, 0.024 * S, 0.006 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideBand = makeMesh(`net_side_band_${tag}`, sideBandGeo, matTape);
    sideBand.position.set(sgn * (L.netHalfW - sideTapeW * 0.5), L.netBotY + botTapeH + sideBandH * 0.5, 0);
    animGroup.add(sideBand);
  }
  sideBandGeo.dispose();

  const netSheetGeo = makeSubdividedSheet(L.netW - sideTapeW * 1.7, sideBandH + 0.016 * S, 0.007 * S, {
    segX: 14, segY: 6, centered: true, curveZ: 0.014 * S
  });
  const netSheet = markNamedPart(makeMesh('net_woven_mesh', netSheetGeo, matNetMesh, false));
  netSheet.position.set(0, L.netBotY + botTapeH + sideBandH * 0.5, 0);
  animGroup.add(netSheet);
  netSheetGeo.dispose();

  const turnbuckleGeo = makeLatheProfile([
    [0, -0.048 * S], [0.013 * S, -0.048 * S], [0.018 * S, -0.03 * S],
    [0.018 * S, 0.03 * S], [0.013 * S, 0.048 * S], [0, 0.048 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cableInX = sgn * (L.netHalfW - 0.01 * S);
    const cableOutX = sgn * (L.postX - L.rUpperPost * 0.8);
    makeStrutBetween(`net_top_cable_${tag}`, [cableInX, L.netTopY - topTapeH * 0.45, 0], [cableOutX, L.netTopY, 0], 0.006 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween(`net_bot_cable_${tag}`, [cableInX, L.netBotY + botTapeH * 0.45, 0], [sgn * (L.postX - L.padW * 0.45), L.netBotY, 0], 0.0055 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

    const tbMidX = (cableInX + cableOutX) * 0.5;
    const tbTop = makeMesh(`net_turnbuckle_top_${tag}`, turnbuckleGeo, matBrass);
    tbTop.rotation.z = Math.PI * 0.5;
    tbTop.position.set(tbMidX, L.netTopY - topTapeH * 0.22, 0);
    const tbBot = makeMesh(`net_turnbuckle_bot_${tag}`, turnbuckleGeo, matBrass);
    tbBot.rotation.z = Math.PI * 0.5;
    tbBot.position.set(tbMidX, L.netBotY + botTapeH * 0.22, 0);
    animGroup.add(tbTop, tbBot);
  }
  turnbuckleGeo.dispose();

  const centerClip = makeMesh('net_center_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, topTapeH + 0.016 * S, 0.044 * S, 0.008 * S, 1, 2.6)), matDark);
  centerClip.position.set(0, L.netTopY - topTapeH * 0.5, 0);
  const centerLed = makeMesh('net_center_status_led', makeRoundedBox(0.056 * S, 0.018 * S, 0.050 * S, 0.004 * S, 1, 2.6), matGlow, false);
  centerLed.position.set(0, L.netTopY - topTapeH * 0.5, 0);
  animGroup.add(centerClip, centerLed);

  // 4. Optional Sideline Striped Fiberglass Antennas
  if (L.hasAntennas) {
    const antHeight = L.netH + 0.72 * S;
    const segCount = 8;
    const segH = antHeight / segCount;
    const rAntenna = 0.011 * S;
    const antSegGeo = makeLatheProfile([
      [0, 0], [rAntenna, 0], [rAntenna, segH + 0.002 * S], [0, segH + 0.002 * S]
    ], 10);
    const antClampGeo = makeRoundedBox(0.036 * S, 0.055 * S, 0.042 * S, 0.008 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = sgn * (L.netHalfW - 0.14 * S);
      for (let i = 0; i < segCount; i++) {
        const segMat = i % 2 === 0 ? matAntennaRed : matTape;
        const segMesh = makeMesh(`net_antenna_${tag}_${i + 1}`, antSegGeo, segMat);
        segMesh.position.set(ax, L.netBotY + i * segH, 0.014 * S);
        animGroup.add(segMesh);
      }
      const clampTop = makeMesh(`net_antenna_clamp_top_${tag}`, antClampGeo, matDark);
      clampTop.position.set(ax, L.netTopY - topTapeH * 0.5, 0.006 * S);
      const clampBot = makeMesh(`net_antenna_clamp_bot_${tag}`, antClampGeo, matDark);
      clampBot.position.set(ax, L.netBotY + botTapeH * 0.5, 0.006 * S);
      animGroup.add(clampTop, clampBot);
    }
    antSegGeo.dispose();
    antClampGeo.dispose();
  }

  // 5. Optional Attached Padded Referee Stand (Macro Asymmetry on +X Left Side)
  const refStandMeshes = [];
  if (L.hasRefereeStand) {
    const rx = L.refCenterX;
    const deckW = L.refDeckW;
    const deckD = L.refDeckD;
    const deckY = L.refDeckY;
    const splayX = deckW * 0.5 + 0.06 * S;
    const splayZ = deckD * 0.5 + 0.08 * S;
    const topHalfX = deckW * 0.44;
    const topHalfZ = deckD * 0.44;
    const refFootGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.030 * S, 0.022 * S], [0.020 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);

    for (const lx of [-1, 1]) {
      for (const lz of [-1, 1]) {
        const legTag = `${lx > 0 ? 'out' : 'in'}_${lz > 0 ? 'f' : 'b'}`;
        const bx = rx + lx * splayX;
        const bz = lz * splayZ;
        const tx = rx + lx * topHalfX;
        const tz = lz * topHalfZ;

        const rFoot = makeMesh(`ref_foot_${legTag}`, refFootGeo, matDark);
        rFoot.position.set(bx, 0, bz);
        animGroup.add(rFoot);

        const legStrut = makeStrutBetween(`ref_leg_${legTag}`, [bx, 0.018 * S, bz], [tx, deckY, tz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
        refStandMeshes.push(legStrut);
      }
    }
    refFootGeo.dispose();

    // Side horizontal stretchers for structural continuity
    for (const lx of [-1, 1]) {
      const sideTag = lx > 0 ? 'out' : 'in';
      const u = 0.46;
      const sx = rx + lx * (splayX * (1 - u) + topHalfX * u);
      const sz = splayZ * (1 - u) + topHalfZ * u;
      makeStrutBetween(`ref_stretcher_${sideTag}`, [sx, deckY * u, -sz], [sx, deckY * u, sz], 0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // Rear (-Z) access ladder rungs for back_34 visual polish
    for (const [ri, u] of [[1, 0.26], [2, 0.52], [3, 0.78]]) {
      const lxIn = rx - (splayX * (1 - u) + topHalfX * u);
      const lxOut = rx + (splayX * (1 - u) + topHalfX * u);
      const rz = -(splayZ * (1 - u) + topHalfZ * u);
      makeStrutBetween(`ref_ladder_rung_${ri}`, [lxIn, deckY * u, rz], [lxOut, deckY * u, rz], 0.015 * S, matDark, { parent: animGroup, embed: 0.015 * S });
    }

    // Platform deck + non-slip tread pad
    const refDeck = markNamedPart(makeMesh('ref_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.052 * S, deckD, 0.014 * S, 2, L.smooth)), matSteel));
    refDeck.position.set(rx, deckY, 0);
    const refTread = makeMesh('ref_platform_tread', makeRoundedBox(deckW - 0.06 * S, 0.014 * S, deckD - 0.06 * S, 0.005 * S, 1, 2.6), matDark);
    refTread.position.set(rx, deckY + 0.031 * S, 0);
    animGroup.add(refDeck, refTread);
    refStandMeshes.push(refDeck);

    // Padded U-shaped chest guard rail on +Z/sides
    const railTopY = deckY + 0.88 * S;
    const railPts = [
      [rx - topHalfX, deckY, -topHalfZ * 0.25],
      [rx - topHalfX, railTopY - 0.06 * S, -topHalfZ * 0.25],
      [rx - topHalfX, railTopY, topHalfZ],
      [rx + topHalfX, railTopY, topHalfZ],
      [rx + topHalfX, railTopY - 0.06 * S, -topHalfZ * 0.25],
      [rx + topHalfX, deckY, -topHalfZ * 0.25]
    ];
    const railGeo = makeTaperedTube(railPts, 0.018 * S, 22, 10);
    const refRail = markNamedPart(makeMesh('ref_guard_rail', railGeo, matSteel));
    animGroup.add(refRail);
    refStandMeshes.push(refRail);
    railGeo.dispose();

    const refChestPad = makeMesh('ref_chest_pad', makeRoundedBox(deckW * 0.78, 0.085 * S, 0.082 * S, 0.026 * S, 2, 2.3), matPad);
    refChestPad.position.set(rx, railTopY, topHalfZ);
    animGroup.add(refChestPad);

    const refTimerBox = makeMesh('ref_mini_timer', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.036 * S, 0.008 * S, 1, 2.6)), matDark);
    refTimerBox.position.set(rx + topHalfX * 0.45, railTopY + 0.065 * S, topHalfZ + 0.012 * S);
    const refTimerLed = makeMesh('ref_mini_timer_led', makeRoundedBox(0.105 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlow, false);
    refTimerLed.position.set(rx + topHalfX * 0.45, railTopY + 0.065 * S, topHalfZ + 0.030 * S);
    animGroup.add(refTimerBox, refTimerLed);

    // Twin clamping struts locking referee stand to +X stanchion post
    makeStrutBetween('ref_post_clamp_top', [L.postX, deckY + 0.44 * S, 0], [rx - topHalfX, deckY + 0.44 * S, 0], 0.016 * S, matDark, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ref_post_clamp_bot', [L.postX, deckY - 0.04 * S, 0], [rx - topHalfX, deckY - 0.04 * S, 0], 0.016 * S, matDark, { parent: animGroup, embed: 0.02 * S });
  }

  // 6. Sockets & Analytical Colliders
  addSocket('net_center_top', animGroup, [0, L.netTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'prop_small']
  });
  addSocket('court_left_anchor', animGroup, [L.postX, 0, L.baseD * 0.85], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('court_right_anchor', animGroup, [-L.postX, 0, L.baseD * 0.85], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasRefereeStand) {
    addSocket('ref_platform_slot', animGroup, [L.refCenterX, L.refDeckY + 0.038 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'character_rider']
    });
  }

  addAutoCollider([topTape, botTape, netSheet], {
    name: 'col_net_plane',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stanchionMeshes.l, {
    name: 'col_stanchion_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stanchionMeshes.r, {
    name: 'col_stanchion_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasRefereeStand && refStandMeshes.length > 0) {
    addAutoCollider(refStandMeshes, {
      name: 'col_referee_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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