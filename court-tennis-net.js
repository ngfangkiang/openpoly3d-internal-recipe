// Asset: court_tennis_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized-hero tournament court tennis net with catenary headband, woven alpha-masked nylon mesh,
// articulated ratchet crank winder, center strap ground anchor, optional singles sticks & court extras.

export const meta = {
  id: 'court_tennis_net',
  name: 'Court Tennis Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_barrier', 'ratchet_winder', 'customizable_colorway'],
  sceneTags: ['tennis', 'court', 'net', 'sports', 'minigame', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center headband crest for net-cord VFX or floating score signifiers',
    slot_1: 'Left post finial mount for court camera, sensor, or flag accessory',
    slot_2: 'Right post finial mount for court camera, sensor, or flag accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wimbledon_green',
      options: ['wimbledon_green', 'us_open_navy', 'clay_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 4.8,
      min: 3.2,
      max: 6.4,
      step: 0.4
    },
    hasSinglesSticks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCourtExtras: {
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
      min: 0.7,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tournament Doubles Net',
      values: {
        colorway: 'wimbledon_green',
        accentColor: '',
        netSpan: 4.8,
        hasSinglesSticks: true,
        hasCourtExtras: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Practice Net',
      values: {
        colorway: 'us_open_navy',
        accentColor: '',
        netSpan: 3.2,
        hasSinglesSticks: false,
        hasCourtExtras: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Slam Center Court',
      values: {
        colorway: 'clay_terracotta',
        accentColor: '',
        netSpan: 6.4,
        hasSinglesSticks: true,
        hasCourtExtras: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Night Session Floodlit Net',
      values: {
        colorway: 'us_open_navy',
        accentColor: '#00E5FF',
        netSpan: 5.2,
        hasSinglesSticks: false,
        hasCourtExtras: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Singles Club Match Net',
      values: {
        colorway: 'clay_terracotta',
        accentColor: '#FF9E2C',
        netSpan: 4.0,
        hasSinglesSticks: true,
        hasCourtExtras: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'tennis_umpire_chair',
    'tennis_ball_hopper',
    'court_scoreboard_stand',
    'tennis_racket_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wimbledon_green', 'us_open_navy', 'clay_terracotta'], 'wimbledon_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 3.2, 6.4, 4.8);
  const hasSinglesSticks = options.hasSinglesSticks !== undefined ? Boolean(options.hasSinglesSticks) : true;
  const hasCourtExtras = options.hasCourtExtras !== undefined ? Boolean(options.hasCourtExtras) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, netSpan, hasSinglesSticks, hasCourtExtras, nightMode, scale: scaleVal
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
    wimbledon_green: {
      post: '#24583A',
      trim: '#1E252B',
      band: '#F6F4EC',
      stick: '#A47143',
      brass: '#D4A24C',
      steel: '#B6C2CE',
      beacon: '#56E39F',
      plaqueBg: '#1B432C'
    },
    us_open_navy: {
      post: '#223B68',
      trim: '#252B34',
      band: '#F4F7FB',
      stick: '#C5CED8',
      brass: '#D8AB54',
      steel: '#BCC8D4',
      beacon: '#00E5FF',
      plaqueBg: '#182A4D'
    },
    clay_terracotta: {
      post: '#8A3E2A',
      trim: '#2B2624',
      band: '#FAF5EA',
      stick: '#9E683B',
      brass: '#DDA94A',
      steel: '#B2BCC6',
      beacon: '#FF9E2C',
      plaqueBg: '#6B2E1E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.wimbledon_green;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const spanW = netSpan * S;
  const postX = spanW * 0.5;
  const postW = 0.095 * S;
  const postHalfW = postW * 0.5;
  const postH = 1.12 * S;
  const collarH = 0.045 * S;
  const capH = 0.055 * S;
  const netPostY = 1.045 * S;
  const netCenterY = 0.914 * S;
  const bandH = 0.082 * S;
  const bandHalfH = bandH * 0.5;
  const netInnerHalfW = postX - postHalfW - 0.055 * S;
  const netBottomY = 0.032 * S;
  const crankY = 0.78 * S;
  const singlesX = spanW * 0.36;
  const rBall = 0.036 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, spanW, postX, postW, postHalfW, postH, collarH, capH,
    netPostY, netCenterY, bandH, bandHalfH, netInnerHalfW, netBottomY,
    crankY, singlesX, rBall, smoothness, hasSinglesSticks, hasCourtExtras
  });

  const evalCatenaryY = (x) => {
    const u = Math.min(1, Math.abs(x) / Math.max(0.01, L.postX));
    return L.netCenterY + (L.netPostY - L.netCenterY) * (u * u);
  };

  const matPost = makeMat('mat_net_post', 'primary_surface', {
    color: pal.post, roughness: 0.42, metalness: 0.18, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_net_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.08, microKind: 'rubber'
  });
  const matHeadband = makeMat('mat_net_headband', 'cloth_accent', {
    color: pal.band, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSteel = makeMat('mat_net_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_net_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStick = makeMat('mat_singles_stick', 'wood_natural', {
    color: pal.stick, roughness: 0.70, metalness: 0.04
  });
  const matRubber = makeMat('mat_net_rubber', 'secondary_trim', {
    color: '#23282E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBallFelt = makeMat('mat_tennis_ball', 'cloth_accent', {
    color: '#D9F238', roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matBeacon = makeMat('mat_post_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wimbledon_green;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_net_post) matByName.mat_net_post.color.set(p.post);
    if (matByName.mat_net_trim) matByName.mat_net_trim.color.set(p.trim);
    if (matByName.mat_net_headband) matByName.mat_net_headband.color.set(p.band);
    if (matByName.mat_net_steel) matByName.mat_net_steel.color.set(p.steel);
    if (matByName.mat_net_brass) matByName.mat_net_brass.color.set(p.brass);
    if (matByName.mat_singles_stick) matByName.mat_singles_stick.color.set(p.stick);
    if (matByName.mat_post_beacon) {
      matByName.mat_post_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_post_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_post_beacon, bHex, 1.35);
    }
  });

  // --- Primary Structure: Twin Tournament Posts, Floor Collars, Pulleys & Lacing Rods ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.014 * S, 2, L.smoothness));
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.098 * S, 0],
    [0.098 * S, 0.018 * S],
    [0.082 * S, 0.028 * S],
    [0.072 * S, L.collarH],
    [0, L.collarH]
  ], 16);
  const capGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.060 * S, 0.018 * S],
    [0.048 * S, 0.042 * S],
    [0.020 * S, L.capH],
    [0, L.capH]
  ], 16);
  const ledRingGeo = new THREE.TorusGeometry(0.053 * S, 0.0065 * S, 8, 20);
  const pulleyGeo = makeLatheProfile([
    [0, -0.013 * S],
    [0.028 * S, -0.013 * S],
    [0.028 * S, -0.008 * S],
    [0.020 * S, -0.004 * S],
    [0.020 * S, 0.004 * S],
    [0.028 * S, 0.008 * S],
    [0.028 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 14);
  const boltGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.6));

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`net_post_${tag}`, postGeo, matPost));
    post.position.set(px, L.postH * 0.5, 0);
    animGroup.add(post);

    const collar = makeMesh(`post_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(px, 0, 0);
    animGroup.add(collar);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`post_bolt_${tag}_${bi + 1}`, boltGeo, matSteel);
      bolt.position.set(px + Math.cos(ang) * 0.078 * S, 0.019 * S, Math.sin(ang) * 0.078 * S);
      animGroup.add(bolt);
    }

    const cap = makeMesh(`post_cap_${tag}`, capGeo, matTrim);
    cap.position.set(px, L.postH - 0.008 * S, 0);
    animGroup.add(cap);

    const ledRing = makeMesh(`post_led_${tag}`, ledRingGeo, matBeacon, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(px, L.postH - 0.014 * S, 0);
    animGroup.add(ledRing);

    const pulley = makeMesh(`post_pulley_${tag}`, pulleyGeo, matBrass);
    pulley.rotation.x = Math.PI * 0.5;
    pulley.position.set(px, L.netPostY + 0.028 * S, 0);
    animGroup.add(pulley);

    // Inner lacing rod and 4 lacing ties connecting post to net side-binding
    const rodX = px - sx * (L.postHalfW + 0.014 * S);
    const lacingRod = makeStrutBetween(
      `post_lacing_rod_${tag}`,
      [rodX, 0.08 * S, 0],
      [rodX, L.netPostY - 0.05 * S, 0],
      0.006 * S, matSteel, { embed: 0.008 * S, parent: animGroup }
    );
    void lacingRod;

    for (let ci = 0; ci < 4; ci++) {
      const cy = (0.14 + ci * 0.26) * S;
      const cleat = makeMesh(`post_cleat_${tag}_${ci + 1}`, cleatGeo, matBrass);
      cleat.position.set(px - sx * (L.postHalfW + 0.006 * S), cy, 0);
      animGroup.add(cleat);

      makeStrutBetween(
        `net_lace_${tag}_${ci + 1}`,
        [rodX, cy, 0],
        [sx * L.netInnerHalfW, cy, 0],
        0.0045 * S, matHeadband, { embed: 0.008 * S, parent: animGroup }
      );
    }
  }
  postGeo.dispose(); collarGeo.dispose(); capGeo.dispose(); ledRingGeo.dispose();
  pulleyGeo.dispose(); boltGeo.dispose(); cleatGeo.dispose();

  // --- Asymmetric Detail 1: Articulated Ratchet Crank Winder on Right Post (-X) ---
  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.082 * S, 0.012 * S, 2, 2.5));
  const gearBox = markNamedPart(makeMesh('winder_gearbox', gearBoxGeo, matTrim));
  gearBox.position.set(-L.postX - L.postHalfW - 0.026 * S, L.crankY, 0);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.044 * S, 0.032 * S, 0.45),
    0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const ratchet = markNamedPart(makeMesh('winder_ratchet_gear', ratchetGeo, matBrass));
  ratchet.position.set(-L.postX - L.postHalfW - 0.064 * S, L.crankY, 0);
  animGroup.add(ratchet);
  ratchetGeo.dispose();

  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const pawl = makeMesh('winder_pawl', pawlGeo, matSteel);
  pawl.position.set(-L.postX - L.postHalfW - 0.060 * S, L.crankY + 0.052 * S, 0.016 * S);
  pawl.rotation.x = 0.32;
  animGroup.add(pawl);
  pawlGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [
    -L.postX - L.postHalfW - 0.074 * S, L.crankY, 0
  ], {
    role: 'winder_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const crankHubGeo = makeLatheProfile([
    [0, -0.014 * S], [0.016 * S, -0.014 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const crankHub = makeMesh('crank_hub', crankHubGeo, matSteel);
  crankHub.rotation.z = Math.PI * 0.5;
  crankPivot.add(crankHub);
  crankHubGeo.dispose();

  makeStrutBetween('crank_arm', [-0.008 * S, 0, 0], [-0.014 * S, -0.115 * S, 0.035 * S], [0.010 * S, 0.008 * S], matSteel, {
    embed: 0.008 * S, parent: crankPivot
  });

  const crankGripGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.017 * S, 0.016 * S],
    [0.015 * S, 0.068 * S],
    [0.018 * S, 0.088 * S],
    [0.010 * S, 0.096 * S],
    [0, 0.096 * S]
  ], 12);
  const crankGrip = makeMesh('crank_grip', crankGripGeo, matRubber);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.012 * S, -0.115 * S, 0.035 * S);
  crankPivot.add(crankGrip);
  crankGripGeo.dispose();

  // --- Asymmetric Detail 2: Cable Anchor Cleat & Tension Spec Plate on Left Post (+X) ---
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.12 * S, 0.064 * S, 0.008 * S, 1, 2.5));
  const anchorPlate = markNamedPart(makeMesh('post_anchor_cleat', anchorPlateGeo, matTrim));
  anchorPlate.position.set(L.postX + L.postHalfW + 0.012 * S, L.crankY + 0.04 * S, 0);
  animGroup.add(anchorPlate);
  anchorPlateGeo.dispose();

  const tensionDecalMat = makeCanvasDecal('mat_tension_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E252B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F6F4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO NET', w * 0.5, 34, w - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('0.914m STD', w * 0.5, 58, w - 20);
  }, { width: 128, height: 80, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('tension_spec_decal', anchorPlate, tensionDecalMat, [0.052 * S, 0.075 * S], {
    face: '+x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- Catenary 3D White Vinyl Headband & Braided Steel Tension Cable ---
  const bandPts = [];
  const bandSteps = 18;
  for (let i = 0; i <= bandSteps; i++) {
    const t = i / bandSteps;
    const x = -L.netInnerHalfW + t * (L.netInnerHalfW * 2);
    bandPts.push([x, evalCatenaryY(x), 0]);
  }
  const headbandGeo = makeTaperedTube(bandPts, L.bandHalfH, 24, 8, {
    profile: 'rect',
    aspect: 0.28,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  const headband = markNamedPart(makeMesh('net_headband', headbandGeo, matHeadband));
  animGroup.add(headband);
  headbandGeo.dispose();

  // Steel tension cable running from left anchor cleat over both top pulleys into right ratchet gearbox
  const cablePts = [
    [L.postX + L.postHalfW + 0.014 * S, L.crankY + 0.04 * S, 0],
    [L.postX + 0.020 * S, L.netPostY + 0.032 * S, 0],
    [L.postX - 0.015 * S, L.netPostY + 0.038 * S, 0],
    [L.netInnerHalfW, evalCatenaryY(L.netInnerHalfW) + 0.016 * S, 0],
    [0, L.netCenterY + 0.016 * S, 0],
    [-L.netInnerHalfW, evalCatenaryY(-L.netInnerHalfW) + 0.016 * S, 0],
    [-L.postX + 0.015 * S, L.netPostY + 0.038 * S, 0],
    [-L.postX - 0.020 * S, L.netPostY + 0.032 * S, 0],
    [-L.postX - L.postHalfW - 0.022 * S, L.crankY + 0.04 * S, 0]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0055 * S, 28, 6, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('net_tension_cable', cableGeo, matSteel));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // --- Alpha-Masked Woven Nylon Net Mesh (Catenary-Clipped Canvas Texture) ---
  const netMaxTopY = evalCatenaryY(L.netInnerHalfW);
  const netSheetH = netMaxTopY - L.netBottomY;
  const sagPixelRatio = (netMaxTopY - L.netCenterY) / Math.max(0.01, netSheetH);

  const matNetMesh = makeCanvasDecal('mat_woven_net_mesh', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(0, h);
    const segs = 40;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const nx = (u - 0.5) * 2;
      const topY = (1 - nx * nx) * sagPixelRatio * h;
      ctx2d.lineTo(u * w, topY);
    }
    ctx2d.lineTo(w, h);
    ctx2d.closePath();
    ctx2d.clip();

    const cols = 48;
    const rows = 11;
    // Reinforced double-twine upper 4 rows
    for (let r = 0; r <= rows; r++) {
      const y = (r / rows) * h;
      ctx2d.strokeStyle = r <= 4 ? '#15191F' : '#1E232A';
      ctx2d.lineWidth = r <= 4 ? 3.2 : 2.3;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols) * w;
      ctx2d.strokeStyle = '#1B2027';
      ctx2d.lineWidth = 2.4;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    // Crisp knotted intersections
    ctx2d.fillStyle = '#2B323C';
    for (let r = 1; r < rows; r++) {
      const y = (r / rows) * h;
      for (let c = 1; c < cols; c++) {
        const x = (c / cols) * w;
        ctx2d.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
    }
    ctx2d.restore();
  }, {
    width: 512,
    height: 128,
    roughness: 0.86,
    metalness: 0.0,
    alphaTest: 0.42,
    transparent: false,
    doubleSide: true
  });

  const netSheetGeo = makeSubdividedSheet(L.netInnerHalfW * 2, netSheetH, 0.001 * S, {
    segX: 16, segY: 4, centered: true
  });
  const netSheet = markNamedPart(makeMesh('net_woven_mesh', netSheetGeo, matNetMesh, false));
  netSheet.position.set(0, L.netBottomY + netSheetH * 0.5, 0);
  animGroup.add(netSheet);
  netSheetGeo.dispose();

  // Vertical side bindings & bottom weighted cord
  const sideBindH = netSheetH - L.bandHalfH * 0.4;
  const sideBindGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, sideBindH, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const sx of [1, -1]) {
    const bind = makeMesh(`net_side_binding_${sx > 0 ? 'l' : 'r'}`, sideBindGeo, matTrim);
    bind.position.set(sx * L.netInnerHalfW, L.netBottomY + sideBindH * 0.5, 0);
    animGroup.add(bind);
  }
  sideBindGeo.dispose();

  const bottomCordGeo = makeTaperedTube([
    [-L.netInnerHalfW, L.netBottomY, 0],
    [0, L.netBottomY, 0],
    [L.netInnerHalfW, L.netBottomY, 0]
  ], 0.007 * S, 12, 6, { capEnds: true });
  const bottomCord = makeMesh('net_bottom_cord', bottomCordGeo, matTrim);
  animGroup.add(bottomCord);
  bottomCordGeo.dispose();

  // --- Center Strap, Brass Buckle & Court Floor Anchor Ring ---
  const strapH = L.netCenterY - 0.022 * S;
  const strapGeo = makeRoundedBox(0.052 * S, strapH, 0.008 * S, 0.002 * S, 1, 2.5);
  for (const sz of [1, -1]) {
    const strap = makeMesh(`center_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matHeadband);
    strap.position.set(0, 0.022 * S + strapH * 0.5, sz * 0.015 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const saddleWrapGeo = makeRoundedBox(0.056 * S, L.bandH + 0.016 * S, 0.038 * S, 0.006 * S, 1, 2.4);
  const saddleWrap = markNamedPart(makeMesh('center_strap_wrap', saddleWrapGeo, matHeadband));
  saddleWrap.position.set(0, L.netCenterY, 0);
  animGroup.add(saddleWrap);
  saddleWrapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.042 * S, 0.007 * S, 1, 2.5));
  const buckle = markNamedPart(makeMesh('center_strap_buckle', buckleGeo, matBrass));
  buckle.position.set(0, 0.24 * S, 0);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const anchorDiscGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0],
    [0.055 * S, 0.010 * S],
    [0.044 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const anchorDisc = makeMesh('center_anchor_plate', anchorDiscGeo, matSteel);
  anchorDisc.position.set(0, 0, 0);
  animGroup.add(anchorDisc);
  anchorDiscGeo.dispose();

  const anchorRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
  const anchorRing = makeMesh('center_anchor_ring', anchorRingGeo, matBrass);
  anchorRing.position.set(0, 0.024 * S, 0);
  animGroup.add(anchorRing);
  anchorRingGeo.dispose();

  // --- Structure Knob 1: Detachable Singles Sticks ---
  if (L.hasSinglesSticks) {
    const stickTopY = evalCatenaryY(L.singlesX) - L.bandHalfH + 0.008 * S;
    const stickBodyH = stickTopY - 0.036 * S;
    const stickGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.018 * S, stickBodyH * 0.5],
      [0.015 * S, stickBodyH],
      [0, stickBodyH]
    ], 12);
    const footCapGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.022 * S, 0.018 * S],
      [0.018 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.022 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.024 * S, 0.024 * S],
      [-0.014 * S, 0.024 * S],
      [-0.010 * S, 0.006 * S],
      [0.010 * S, 0.006 * S],
      [0.014 * S, 0.024 * S],
      [0.024 * S, 0.024 * S],
      [0.020 * S, -0.008 * S],
      [-0.020 * S, -0.008 * S]
    ], 0.028 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));

    for (const sx of [1, -1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const stX = sx * L.singlesX;

      const footCap = makeMesh(`singles_foot_${tag}`, footCapGeo, matRubber);
      footCap.position.set(stX, 0, 0);
      animGroup.add(footCap);

      const stick = markNamedPart(makeMesh(`singles_stick_${tag}`, stickGeo, matStick));
      stick.position.set(stX, 0.026 * S, 0);
      animGroup.add(stick);

      const ferrule = makeMesh(`singles_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(stX, stickTopY - 0.032 * S, 0);
      animGroup.add(ferrule);

      const cradle = makeMesh(`singles_cradle_${tag}`, cradleGeo, matBrass);
      cradle.position.set(stX, stickTopY - 0.008 * S, 0);
      animGroup.add(cradle);
    }
    stickGeo.dispose(); footCapGeo.dispose(); ferruleGeo.dispose(); cradleGeo.dispose();
  }

  // --- Structure Knob 2: Court Plaque & Stray Tennis Balls ---
  if (L.hasCourtExtras) {
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const plaqueX = L.postX + L.postHalfW + 0.145 * S;
    const plaqueY = 0.56 * S;
    const plaqueFrame = markNamedPart(makeMesh('court_id_plaque', plaqueFrameGeo, matPost));
    plaqueFrame.position.set(plaqueX, plaqueY, 0);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    makeStrutBetween('plaque_bracket_top', [L.postX + L.postHalfW - 0.01 * S, plaqueY + 0.04 * S, 0], [plaqueX - 0.11 * S, plaqueY + 0.04 * S, 0], 0.007 * S, matSteel, { parent: animGroup });
    makeStrutBetween('plaque_bracket_bot', [L.postX + L.postHalfW - 0.01 * S, plaqueY - 0.04 * S, 0], [plaqueX - 0.11 * S, plaqueY - 0.04 * S, 0], 0.007 * S, matSteel, { parent: animGroup });

    const courtSignMat = makeCanvasDecal('mat_court_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F6F4EC';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F6F4EC';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('COURT 1', w * 0.5, 68, w - 28);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('CHAMPIONSHIP', w * 0.5, 102, w - 28);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.12 });

    mountSurfaceDecal('court_sign_front', plaqueFrame, courtSignMat, [0.21 * S, 0.115 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('court_sign_back', plaqueFrame, courtSignMat, [0.21 * S, 0.115 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Two stylized optic-yellow tennis balls resting on the court floor near the left post collar
    const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
    const seamGeo = new THREE.TorusGeometry(L.rBall * 0.96, 0.0022 * S, 6, 18);
    const ballPositions = [
      [L.postX - 0.16 * S, L.rBall, 0.14 * S, 0.45],
      [L.postX - 0.25 * S, L.rBall, 0.09 * S, 1.85]
    ];
    for (const [bi, [bx, by, bz, rotY]] of ballPositions.entries()) {
      const ball = makeMesh(`tennis_ball_${bi + 1}`, ballGeo, matBallFelt);
      ball.position.set(bx, by, bz);
      animGroup.add(ball);

      const seam = makeMesh(`tennis_ball_seam_${bi + 1}`, seamGeo, matHeadband, false);
      seam.position.set(bx, by, bz);
      seam.rotation.set(0.65, rotY, 0.35);
      animGroup.add(seam);
    }
    ballGeo.dispose(); seamGeo.dispose();
  }

  // --- Standard Sockets & Low-Poly Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.netCenterY + L.bandHalfH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postX, L.postH + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.postX, L.postH + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_net_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.netPostY * 0.5, 0],
    halfExtents: [L.netInnerHalfW, L.netPostY * 0.5, 0.03 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.postX, (L.postH + L.capH) * 0.5, 0],
    halfExtents: [0.10 * S, (L.postH + L.capH) * 0.5, 0.10 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.postX, (L.postH + L.capH) * 0.5, 0],
    halfExtents: [0.12 * S, (L.postH + L.capH) * 0.5, 0.10 * S],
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