// Asset: harbor_warning_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Maritime harbor warning sign with stepped concrete plinth, weathered mast, auxiliary tide board, crown beacon/solar rig, and side life ring.
export const meta = {
  id: 'harbor_warning_sign',
  name: 'Harbor Warning Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'port', 'dock', 'maritime', 'warning', 'sign', 'signage', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown mount above the mast or beacon cage for perched seagulls or status markers',
    front_entry: 'Front dockside ground anchor in front of the concrete plinth',
    slot_1: 'Right-hand mast utility hook for hanging a life ring, lantern, or mooring coil'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maritime_hazard',
      options: ['maritime_hazard', 'weathered_pier', 'coast_guard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    boardCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasBeaconAndSolar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLifeRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Hazard Post',
      values: {
        colorway: 'maritime_hazard',
        accentColor: '',
        signHeight: 2.85,
        boardCount: 2,
        hasBeaconAndSolar: true,
        hasLifeRing: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Pier Marker',
      values: {
        colorway: 'weathered_pier',
        accentColor: '',
        signHeight: 2.40,
        boardCount: 1,
        hasBeaconAndSolar: false,
        hasLifeRing: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Coast Guard Beacon',
      values: {
        colorway: 'coast_guard',
        accentColor: '',
        signHeight: 3.45,
        boardCount: 2,
        hasBeaconAndSolar: true,
        hasLifeRing: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Fog Warning',
      values: {
        colorway: 'maritime_hazard',
        accentColor: '#FF9E2C',
        signHeight: 3.00,
        boardCount: 2,
        hasBeaconAndSolar: true,
        hasLifeRing: false,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Weathered Dock Life-Post',
      values: {
        colorway: 'weathered_pier',
        accentColor: '#00E5FF',
        signHeight: 2.70,
        boardCount: 1,
        hasBeaconAndSolar: false,
        hasLifeRing: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_pier_lantern_post',
    'dockside_cargo_crate_stack',
    'coastal_lifebuoy_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maritime_hazard', 'weathered_pier', 'coast_guard'], 'maritime_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.40, 3.60, 2.85);
  const boardCount = clampInt(options.boardCount, 1, 2, 2);
  const hasBeaconAndSolar = options.hasBeaconAndSolar !== undefined ? Boolean(options.hasBeaconAndSolar) : true;
  const hasLifeRing = options.hasLifeRing !== undefined ? Boolean(options.hasLifeRing) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, signHeight, boardCount, hasBeaconAndSolar, hasLifeRing, nightMode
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
    maritime_hazard: {
      post: '#4C5A68',
      plinth: '#7C848E',
      frame: '#2E3640',
      hardware: '#B4C0CC',
      brass: '#D4A24C',
      rope: '#B89564',
      ring: '#D94336',
      ringBand: '#F2F5F8',
      signBg: '#F4BE2A',
      signAccent: '#1E232A',
      beacon: '#FF9E2C'
    },
    weathered_pier: {
      post: '#7B583B',
      plinth: '#747B84',
      frame: '#3B424C',
      hardware: '#8B96A3',
      brass: '#C49442',
      rope: '#A98A5C',
      ring: '#C9443A',
      ringBand: '#EDE9DF',
      signBg: '#E9B93B',
      signAccent: '#232830',
      beacon: '#FF9E2C'
    },
    coast_guard: {
      post: '#DCE4EC',
      plinth: '#6E7782',
      frame: '#1F3A5F',
      hardware: '#BCC8D4',
      brass: '#DCA948',
      rope: '#C4A472',
      ring: '#E84A27',
      ringBand: '#FFFFFF',
      signBg: '#F6F8FA',
      signAccent: '#C9342B',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.maritime_hazard;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = clamp(signHeight / 2.85, 0.84, 1.25, 1.0);
  const plinthW = 0.62 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.62 * S;
  const capW = 0.50 * S;
  const capH = 0.08 * S;
  const capD = 0.50 * S;
  const flangeH = 0.08 * S;
  const postW = 0.145 * S;
  const postD = 0.145 * S;
  const beaconAllowance = hasBeaconAndSolar ? 0.34 * S : 0.10 * S;
  const postBaseY = plinthH + capH;
  const postH = Math.max(1.55 * S, signHeight - postBaseY - beaconAllowance);
  const postTopY = postBaseY + postH;
  const mainBoardW = 0.92 * S;
  const mainBoardH = 0.62 * S;
  const mainBoardD = 0.058 * S;
  const mainBoardY = postBaseY + postH * 0.78;
  const mainBoardZ = postD * 0.5 + mainBoardD * 0.5 + 0.022 * S;
  const auxBoardW = 0.74 * S;
  const auxBoardH = 0.28 * S;
  const auxBoardD = 0.048 * S;
  const auxBoardY = mainBoardY - mainBoardH * 0.5 - auxBoardH * 0.5 - 0.085 * S;
  const auxBoardZ = postD * 0.5 + auxBoardD * 0.5 + 0.020 * S;
  const rBolt = 0.020 * S;
  const rFlange = 0.135 * S;
  const rBeacon = 0.092 * S;
  const rRing = 0.23 * S;
  const rRingTube = 0.052 * S;
  const rRope = 0.018 * S;

  const L = strictLayout({
    S, signHeight, boardCount, hasBeaconAndSolar, hasLifeRing,
    plinthW, plinthH, plinthD, capW, capH, capD, flangeH,
    postW, postD, postBaseY, postH, postTopY,
    mainBoardW, mainBoardH, mainBoardD, mainBoardY, mainBoardZ,
    auxBoardW, auxBoardH, auxBoardD, auxBoardY, auxBoardZ,
    rBolt, rFlange, rBeacon, rRing, rRingTube, rRope
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);

  const matPlinth = makeMat('mat_harbor_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matPost = makeMat('mat_harbor_post', colorway === 'weathered_pier' ? 'wood_natural' : 'primary_surface', {
    color: pal.post,
    roughness: colorway === 'weathered_pier' ? 0.74 : 0.46,
    metalness: colorway === 'weathered_pier' ? 0.02 : 0.16,
    microKind: colorway === 'weathered_pier' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_harbor_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62, microKind: 'metal'
  });
  const matHardware = makeMat('mat_harbor_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_harbor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_harbor_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matRing = makeMat('mat_harbor_ring', 'secondary_trim', {
    color: pal.ring, roughness: 0.44, metalness: 0.04, microKind: 'rubber'
  });
  const matRingBand = makeMat('mat_harbor_ring_band', 'secondary_trim', {
    color: pal.ringBand, roughness: 0.38, metalness: 0.06
  });
  const matGlass = makeMat('mat_harbor_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_harbor_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maritime_hazard;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_harbor_plinth) matByName.mat_harbor_plinth.color.set(p.plinth);
    if (matByName.mat_harbor_post) matByName.mat_harbor_post.color.set(p.post);
    if (matByName.mat_harbor_frame) matByName.mat_harbor_frame.color.set(p.frame);
    if (matByName.mat_harbor_hardware) matByName.mat_harbor_hardware.color.set(p.hardware);
    if (matByName.mat_harbor_brass) matByName.mat_harbor_brass.color.set(p.brass);
    if (matByName.mat_harbor_rope) matByName.mat_harbor_rope.color.set(p.rope);
    if (matByName.mat_harbor_ring) matByName.mat_harbor_ring.color.set(p.ring);
    if (matByName.mat_harbor_ring_band) matByName.mat_harbor_ring_band.color.set(p.ringBand);
    if (matByName.mat_harbor_beacon) {
      matByName.mat_harbor_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_harbor_beacon, bHex, 0.24);
      setNightEmissive(matByName.mat_harbor_beacon, bHex, 1.48);
    }
  });

  const plinthGroup = [];

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92, taperAnchor: 'bottom'
  }));
  const plinthBase = markNamedPart(makeMesh('sign_plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthGroup.push(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94, taperAnchor: 'bottom'
  }));
  const plinthCap = markNamedPart(makeMesh('sign_plinth_cap', plinthCapGeo, matPlinth));
  plinthCap.position.set(0, L.plinthH + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthGroup.push(plinthCap);
  plinthCapGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.036 * S, 6));
  const boltOff = L.capW * 0.34;
  for (const [bIdx, [bx, bz]] of [[-boltOff, -boltOff], [boltOff, -boltOff], [-boltOff, boltOff], [boltOff, boltOff]].entries()) {
    const bolt = makeMesh(`plinth_anchor_bolt_${bIdx + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, L.postBaseY + 0.004 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange * 1.18, 0],
    [L.rFlange * 1.18, L.flangeH * 0.35],
    [L.rFlange * 0.92, L.flangeH * 0.65],
    [L.rFlange * 0.84, L.flangeH],
    [0, L.flangeH]
  ], 12));
  const baseFlange = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matFrame));
  baseFlange.position.set(0, L.postBaseY - 0.010 * S, 0);
  animGroup.add(baseFlange);
  flangeGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.04 * S, L.postD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90, taperAnchor: 'bottom'
  }));
  const postMesh = markNamedPart(makeMesh('sign_mast_post', postGeo, matPost));
  postMesh.position.set(0, L.postBaseY + L.postH * 0.5 - 0.015 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const ropeTurns = 3;
  const ropeBaseY = L.postBaseY + L.flangeH + 0.035 * S;
  for (let t = 0; t < ropeTurns; t++) {
    const pts = [];
    const segs = 16;
    const rad = L.postW * 0.56 + L.rRope * 0.65;
    const yLoop = ropeBaseY + t * (L.rRope * 1.85);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rad, yLoop + Math.sin(a * 2 + t) * 0.004 * S, Math.sin(a) * rad]);
    }
    const ropeGeo = makeTaperedTube(pts, L.rRope, 18, 7, { closed: true });
    const ropeMesh = makeMesh(`mast_rope_wrap_${t + 1}`, ropeGeo, matRope);
    ropeMesh.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.postW * 0.62, 0],
    [L.postW * 0.66, 0.032 * S],
    [L.postW * 0.52, 0.068 * S],
    [L.postW * 0.24, 0.095 * S],
    [0, 0.105 * S]
  ], 12));
  const mastFinial = markNamedPart(makeMesh('sign_mast_finial', finialGeo, matBrass));
  mastFinial.position.set(0, L.postTopY - 0.012 * S, 0);
  animGroup.add(mastFinial);
  finialGeo.dispose();

  const mainFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBoardW, L.mainBoardH, L.mainBoardD, 0.024 * S, {
    segments: 2, smoothness: 2.30, flatAxes: ['z']
  }));
  const mainFrame = markNamedPart(makeMesh('sign_main_frame', mainFrameGeo, matFrame));
  mainFrame.position.set(0, L.mainBoardY, L.mainBoardZ);
  animGroup.add(mainFrame);
  mainFrameGeo.dispose();

  const mainPanelGeo = makeRoundedBox(L.mainBoardW - 0.056 * S, L.mainBoardH - 0.056 * S, 0.016 * S, 0.014 * S, {
    segments: 1, smoothness: 2.40, flatAxes: ['z']
  });
  const mainPanel = markNamedPart(makeMesh('sign_main_panel', mainPanelGeo, matHardware));
  mainPanel.position.set(0, L.mainBoardY, L.mainBoardZ + L.mainBoardD * 0.5 + 0.002 * S);
  animGroup.add(mainPanel);
  mainPanelGeo.dispose();

  const matMainDecal = makeCanvasDecal('mat_harbor_main_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.signAccent;
    ctx2d.fillRect(28, 28, w - 56, 76);

    ctx2d.fillStyle = pal.signBg;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR CAUTION', w * 0.5, 68, w - 84);

    const cx = w * 0.24;
    const cy = h * 0.62;
    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 68);
    ctx2d.lineTo(cx + 68, cy + 52);
    ctx2d.lineTo(cx - 68, cy + 52);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = pal.signAccent;
    ctx2d.fillRect(cx - 7, cy - 30, 14, 44);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 32, 9, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.signAccent;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TIDAL SURGE', w * 0.42, h * 0.52, w * 0.50);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NO WAKE · 5 KT', w * 0.42, h * 0.72, w * 0.50);

    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    for (let x = w * 0.42; x <= w - 42; x += 18) {
      const y = h * 0.84 + Math.sin((x - w * 0.42) * 0.08) * 6;
      if (x === w * 0.42) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
  }, { width: 512, height: 340, roughness: 0.42, metalness: 0.06, transparent: false });

  mountSurfaceDecal('sign_main_front_decal', mainPanel, matMainDecal, [L.mainBoardW - 0.082 * S, L.mainBoardH - 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const rivetX = L.mainBoardW * 0.44;
  const rivetY = L.mainBoardH * 0.42;
  for (const [rIdx, [rx, ry]] of [[-rivetX, rivetY], [rivetX, rivetY], [-rivetX, -rivetY], [rivetX, -rivetY]].entries()) {
    const rv = makeMesh(`sign_corner_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(rx, L.mainBoardY + ry, L.mainBoardZ + L.mainBoardD * 0.5 + 0.006 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBoardW * 0.78, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const uClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044 * S, 0.044 * S, L.postD + 0.044 * S, 0.008 * S, 1, 2.5));
  for (const [idx, dy] of [-L.mainBoardH * 0.26, L.mainBoardH * 0.26].entries()) {
    const rail = makeMesh(`sign_back_rail_${idx + 1}`, railGeo, matHardware);
    rail.position.set(0, L.mainBoardY + dy, L.mainBoardZ - L.mainBoardD * 0.5 - 0.010 * S);
    animGroup.add(rail);

    const clampBand = makeMesh(`sign_post_clamp_${idx + 1}`, uClampGeo, matHardware);
    clampBand.position.set(0, L.mainBoardY + dy, 0);
    animGroup.add(clampBand);
  }
  railGeo.dispose();
  uClampGeo.dispose();

  const matBackPlateDecal = makeCanvasDecal('mat_harbor_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD8E2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333C46';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#242A32';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT AUTH · SEC-04', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('INSPECTED 2026', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });

  mountSurfaceDecal('sign_back_plate_decal', mainFrame, matBackPlateDecal, [0.30 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  for (const [sIdx, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `sign_diag_strut_${sIdx + 1}`,
      [sx * L.postW * 0.35, L.mainBoardY - L.mainBoardH * 0.58, L.postD * 0.28],
      [sx * L.mainBoardW * 0.28, L.mainBoardY - L.mainBoardH * 0.24, L.mainBoardZ - L.mainBoardD * 0.2],
      0.015 * S,
      matHardware,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  if (L.boardCount >= 2) {
    const auxFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.auxBoardW, L.auxBoardH, L.auxBoardD, 0.018 * S, {
      segments: 2, smoothness: 2.30, flatAxes: ['z']
    }));
    const auxFrame = markNamedPart(makeMesh('sign_aux_frame', auxFrameGeo, matFrame));
    auxFrame.position.set(0, L.auxBoardY, L.auxBoardZ);
    animGroup.add(auxFrame);
    auxFrameGeo.dispose();

    const auxPanelGeo = makeRoundedBox(L.auxBoardW - 0.044 * S, L.auxBoardH - 0.044 * S, 0.014 * S, 0.010 * S, {
      segments: 1, smoothness: 2.40, flatAxes: ['z']
    });
    const auxPanel = markNamedPart(makeMesh('sign_aux_panel', auxPanelGeo, matHardware));
    auxPanel.position.set(0, L.auxBoardY, L.auxBoardZ + L.auxBoardD * 0.5 + 0.002 * S);
    animGroup.add(auxPanel);
    auxPanelGeo.dispose();

    const matAuxDecal = makeCanvasDecal('mat_harbor_aux_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2733';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signBg;
      ctx2d.lineWidth = 12;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 48px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DEEP WATER · PIER 4', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.06, transparent: false });

    mountSurfaceDecal('sign_aux_front_decal', auxPanel, matAuxDecal, [L.auxBoardW - 0.064 * S, L.auxBoardH - 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const auxClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.038 * S, 0.042 * S, L.postD + 0.038 * S, 0.008 * S, 1, 2.5));
    const auxClamp = makeMesh('sign_aux_clamp', auxClampGeo, matHardware);
    auxClamp.position.set(0, L.auxBoardY, 0);
    animGroup.add(auxClamp);
    auxClampGeo.dispose();

    for (const [bIdx, sx] of [-1, 1].entries()) {
      makeStrutBetween(
        `sign_aux_bracket_${bIdx + 1}`,
        [sx * L.postW * 0.36, L.auxBoardY, L.postD * 0.35],
        [sx * L.auxBoardW * 0.30, L.auxBoardY, L.auxBoardZ - L.auxBoardD * 0.25],
        0.013 * S,
        matHardware,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  let crownTopY = L.postTopY + 0.095 * S;
  if (L.hasBeaconAndSolar) {
    const beaconBaseY = L.postTopY + 0.065 * S;
    const beaconFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.15, 0],
      [L.rBeacon * 1.15, 0.032 * S],
      [L.rBeacon * 0.96, 0.052 * S],
      [0, 0.052 * S]
    ], 12));
    const beaconFoot = markNamedPart(makeMesh('beacon_base_collar', beaconFootGeo, matFrame));
    beaconFoot.position.set(0, beaconBaseY, 0);
    animGroup.add(beaconFoot);
    beaconFootGeo.dispose();

    const bulbH = 0.14 * S;
    const bulbGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.56, 0],
      [L.rBeacon * 0.62, bulbH * 0.55],
      [L.rBeacon * 0.44, bulbH * 0.88],
      [0, bulbH]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('beacon_core', bulbGeo, matBeacon, false));
    beaconCore.position.set(0, beaconBaseY + 0.044 * S, 0);
    animGroup.add(beaconCore);
    bulbGeo.dispose();

    const glassH = 0.175 * S;
    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.90, 0],
      [L.rBeacon * 0.94, glassH * 0.5],
      [L.rBeacon * 0.88, glassH],
      [0, glassH]
    ], 14);
    const beaconGlass = markNamedPart(makeMesh('beacon_fresnel_glass', glassGeo, matGlass, false));
    beaconGlass.position.set(0, beaconBaseY + 0.042 * S, 0);
    animGroup.add(beaconGlass);
    glassGeo.dispose();

    const capY = beaconBaseY + 0.042 * S + glassH - 0.008 * S;
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.18, 0],
      [L.rBeacon * 1.12, 0.026 * S],
      [L.rBeacon * 0.68, 0.056 * S],
      [0, 0.068 * S]
    ], 12));
    const beaconDome = markNamedPart(makeMesh('beacon_top_dome', domeGeo, matBrass));
    beaconDome.position.set(0, capY, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = Math.cos(a) * L.rBeacon * 1.04;
      const gz = Math.sin(a) * L.rBeacon * 1.04;
      makeStrutBetween(
        `beacon_guard_rib_${i + 1}`,
        [gx, beaconBaseY + 0.032 * S, gz],
        [gx, capY + 0.012 * S, gz],
        0.009 * S,
        matHardware,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
    crownTopY = capY + 0.068 * S;

    const solarX = -L.postW * 0.5 - 0.16 * S;
    const solarY = L.postTopY - 0.12 * S;
    const solarW = 0.28 * S;
    const solarH = 0.22 * S;
    const solarD = 0.028 * S;
    const solarFrameGeo = makeRecessedPanel(solarW, solarH, solarD, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' });
    const solarPanel = markNamedPart(makeMesh('solar_panel_unit', solarFrameGeo, matFrame));
    solarPanel.position.set(solarX, solarY, 0);
    solarPanel.rotation.set(0.38, 0, 0.24);
    animGroup.add(solarPanel);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_harbor_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14294A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6AA8E8';
      ctx2d.lineWidth = 4;
      for (let x = w / 4; x < w; x += w / 4) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x, h);
        ctx2d.stroke();
      }
      for (let y = h / 3; y < h; y += h / 3) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, y);
        ctx2d.lineTo(w, y);
        ctx2d.stroke();
      }
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.35, transparent: false });

    mountSurfaceDecal('solar_cells_decal', solarPanel, matSolarDecal, [solarW - 0.044 * S, solarH - 0.044 * S], {
      face: '+y',
      insideRecess: true,
      recessDepth: 0.009 * S,
      surfaceOffset: 0.004 * S,
      parent: solarPanel
    });

    makeStrutBetween(
      'solar_mount_arm',
      [-L.postW * 0.36, solarY - 0.09 * S, 0],
      [solarX + 0.02 * S, solarY - 0.01 * S, 0],
      0.015 * S,
      matHardware,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const hookY = L.postBaseY + L.postH * 0.44;
  const hookX = L.postW * 0.5;
  if (L.hasLifeRing) {
    const hookPts = [
      [hookX - 0.025 * S, hookY + 0.03 * S, 0],
      [hookX + 0.045 * S, hookY + 0.03 * S, 0],
      [hookX + 0.068 * S, hookY - 0.01 * S, 0],
      [hookX + 0.068 * S, hookY + 0.045 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.013 * S, 14, 8);
    const hookMesh = markNamedPart(makeMesh('lifering_j_hook', hookGeo, matHardware));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const ringCenterX = hookX + 0.056 * S;
    const ringCenterY = hookY - L.rRing + L.rRingTube * 0.65;
    const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 12, 24);
    const ringMesh = markNamedPart(makeMesh('harbor_life_ring', ringGeo, matRing));
    ringMesh.rotation.y = Math.PI * 0.5;
    ringMesh.position.set(ringCenterX, ringCenterY, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rRingTube * 1.08, 0.014 * S, 8, 12);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const band = makeMesh(`lifering_band_${i + 1}`, bandGeo, matRingBand);
      band.position.set(ringCenterX, ringCenterY + Math.sin(a) * L.rRing, Math.cos(a) * L.rRing);
      band.rotation.x = -a;
      animGroup.add(band);
    }
    bandGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hookX + 0.06 * S, hookY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_sign_structure',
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