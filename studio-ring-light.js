// Asset: studio_ring_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Studio LED ring light on a 3-leg telescoping tripod with tiltable ball-head yoke,
// dual-dial rear control box, inline dimmer remote, and toggleable smartphone creator rig.

export const meta = {
  id: 'studio_ring_light',
  name: 'Studio LED Ring Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tiltable_head', 'customizable_colorway'],
  sceneTags: ['lighting', 'ring_light', 'studio', 'lamp', 'tripod', 'streamer', 'creator', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    phone_mount: 'Center mount inside the LED ring for smartphones or compact cameras',
    cold_shoe_top: 'Top cold-shoe rail on the ring housing for mini mics or fill accessories',
    vfx_emitter: 'Front center of the LED diffuser ring for volumetric studio light beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pro',
      options: ['obsidian_pro', 'pearl_studio', 'cyber_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.10,
      max: 1.95,
      step: 0.05
    },
    hasPhoneRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    headTiltDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -35,
      max: 35,
      step: 5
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
      label: 'Obsidian Pro Studio Ring',
      values: {
        colorway: 'obsidian_pro',
        accentColor: '',
        standHeight: 1.55,
        hasPhoneRig: true,
        headTiltDeg: 0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Table-Edge Fill Ring',
      values: {
        colorway: 'pearl_studio',
        accentColor: '',
        standHeight: 1.15,
        hasPhoneRig: false,
        headTiltDeg: -10,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Broadcast Key Ring',
      values: {
        colorway: 'obsidian_pro',
        accentColor: '',
        standHeight: 1.90,
        hasPhoneRig: true,
        headTiltDeg: 10,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Neon Streamer Key-Light On',
      values: {
        colorway: 'cyber_pastel',
        accentColor: '#FF3B6B',
        standHeight: 1.60,
        hasPhoneRig: true,
        headTiltDeg: -5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Pearl Minimalist Ring (No Rig)',
      values: {
        colorway: 'pearl_studio',
        accentColor: '#00E5FF',
        standHeight: 1.45,
        hasPhoneRig: false,
        headTiltDeg: 20,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'broadcast_boom_mic',
    'creator_tripod_camera',
    'rgb_neon_desk_bar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pro', 'pearl_studio', 'cyber_pastel'], 'obsidian_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.10, 1.95, 1.55);
  const hasPhoneRig = options.hasPhoneRig !== undefined ? Boolean(options.hasPhoneRig) : true;
  const headTiltDeg = clamp(options.headTiltDeg, -35, 35, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasPhoneRig, headTiltDeg, nightMode, scale: scaleVal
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
    obsidian_pro: {
      chassis: '#2C313A',
      rubber: '#1C2026',
      metal: '#9AA6B4',
      accent: '#D4A24C',
      led: '#FFF6E5',
      ledGlow: '#FFE4B5',
      status: '#00E5FF'
    },
    pearl_studio: {
      chassis: '#E8ECF2',
      rubber: '#4A515C',
      metal: '#C4CDD8',
      accent: '#3E8EDE',
      led: '#FFFFFF',
      ledGlow: '#F2F8FF',
      status: '#00E5FF'
    },
    cyber_pastel: {
      chassis: '#353148',
      rubber: '#221F30',
      metal: '#B4BED2',
      accent: '#FF6B9D',
      led: '#FFF2F8',
      ledGlow: '#FF9EC7',
      status: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledGlowHex = resolveHex(accentColor, pal.ledGlow);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const mastTopY = standHeight * S;
  const rTripodSpread = 0.36 * S;
  const footH = 0.032 * S;
  const rFoot = 0.024 * S;
  const spreaderY = 0.22 * S;
  const hubY = 0.50 * S;
  const rMast1 = 0.022 * S;
  const rMast2 = 0.017 * S;
  const rMast3 = 0.013 * S;
  const sec1TopY = Math.min(mastTopY * 0.48, hubY + 0.34 * S);
  const sec2TopY = Math.min(mastTopY * 0.78, mastTopY - 0.18 * S);
  const headPivotY = mastTopY + 0.068 * S;
  const rRingMid = 0.235 * S;
  const rRingTube = 0.028 * S;
  const rRingOuter = rRingMid + rRingTube;
  const rRingInner = rRingMid - rRingTube;
  const ringCenterOffsetY = rRingOuter + 0.052 * S;
  const headTiltRad = (headTiltDeg * Math.PI) / 180;
  const remoteY = Math.min(sec1TopY - 0.08 * S, hubY + 0.22 * S);

  const L = strictLayout({
    S,
    mastTopY,
    rTripodSpread,
    footH,
    rFoot,
    spreaderY,
    hubY,
    rMast1,
    rMast2,
    rMast3,
    sec1TopY,
    sec2TopY,
    headPivotY,
    rRingMid,
    rRingTube,
    rRingOuter,
    rRingInner,
    ringCenterOffsetY,
    headTiltRad,
    remoteY,
    hasPhoneRig
  });

  const matChassis = makeMat('mat_ring_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.14,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_ring_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ring_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_ring_accent', 'metal_hardware', {
    color: accentHex,
    roughness: 0.24,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'knurled_grip'
  });
  const matLedDiffuser = makeMat('mat_led_diffuser', 'emissive_core', {
    color: pal.led,
    roughness: 0.18,
    metalness: 0.04,
    emissive: ledGlowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: ledGlowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledGlowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: statusHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: statusHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: statusHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.ledGlow);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_ring_chassis) matByName.mat_ring_chassis.color.set(p.chassis);
    if (matByName.mat_ring_rubber) matByName.mat_ring_rubber.color.set(p.rubber);
    if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
    if (matByName.mat_ring_accent) matByName.mat_ring_accent.color.set(aHex);
    if (matByName.mat_led_diffuser) {
      matByName.mat_led_diffuser.color.set(p.led);
      setDayEmissive(matByName.mat_led_diffuser, lHex, 0.22);
      setNightEmissive(matByName.mat_led_diffuser, lHex, 1.35);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.35);
      setNightEmissive(matByName.mat_status_led, sHex, 1.45);
    }
  });

  // --- 1. Tripod Base, Feet & Spreader Struts ---
  const segLathe = lodSeg(18, 12);
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, L.footH * 0.35],
    [L.rFoot * 0.78, L.footH * 0.85],
    [L.rFoot * 0.56, L.footH],
    [0, L.footH]
  ], segLathe);

  const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const fx = Math.sin(ang) * L.rTripodSpread;
    const fz = Math.cos(ang) * L.rTripodSpread;
    const footMesh = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    footMesh.position.set(fx, 0, fz);
    animGroup.add(footMesh);

    const legTopX = Math.sin(ang) * (L.rMast1 + 0.012 * S);
    const legTopZ = Math.cos(ang) * (L.rMast1 + 0.012 * S);
    makeStrutBetween(
      `tripod_leg_${i + 1}`,
      [fx, L.footH * 0.62, fz],
      [legTopX, L.hubY, legTopZ],
      [0.013 * S, 0.014 * S],
      matMetal,
      { embed: 0.015 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
    );

    const midT = 0.52;
    const mx = fx + (legTopX - fx) * midT;
    const my = L.footH * 0.62 + (L.hubY - L.footH * 0.62) * midT;
    const mz = fz + (legTopZ - fz) * midT;
    makeStrutBetween(
      `tripod_brace_${i + 1}`,
      [Math.sin(ang) * (L.rMast1 + 0.008 * S), L.spreaderY, Math.cos(ang) * (L.rMast1 + 0.008 * S)],
      [mx, my, mz],
      0.0085 * S,
      matChassis,
      { embed: 0.012 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
  }
  footGeo.dispose();

  const spreaderHubGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rMast1 * 1.45, -0.026 * S],
    [L.rMast1 * 1.72, -0.014 * S],
    [L.rMast1 * 1.72, 0.014 * S],
    [L.rMast1 * 1.45, 0.026 * S],
    [0, 0.026 * S]
  ], segLathe);
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matChassis));
  spreaderHub.position.set(0, L.spreaderY, 0);
  animGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  const upperHubGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rMast1 * 1.62, -0.036 * S],
    [L.rMast1 * 1.88, -0.018 * S],
    [L.rMast1 * 1.88, 0.018 * S],
    [L.rMast1 * 1.50, 0.036 * S],
    [0, 0.036 * S]
  ], segLathe);
  const upperHub = markNamedPart(makeMesh('tripod_upper_hub', upperHubGeo, matChassis));
  upperHub.position.set(0, L.hubY, 0);
  animGroup.add(upperHub);
  upperHubGeo.dispose();

  const hubKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.030 * S, 0.022 * S, 0.006 * S, 2, 2.4));
  const hubKnob = makeMesh('tripod_hub_lock_knob', hubKnobGeo, matAccent);
  hubKnob.position.set(L.rMast1 * 1.92, L.hubY, 0);
  animGroup.add(hubKnob);
  hubKnobGeo.dispose();

  // --- 2. Telescoping Center Mast & Lock Collars ---
  const mastBaseY = L.spreaderY - 0.045 * S;
  const mast1Geo = makeLatheProfile([
    [0, mastBaseY],
    [L.rMast1, mastBaseY],
    [L.rMast1, L.sec1TopY],
    [0, L.sec1TopY]
  ], segLathe);
  const mast1Mesh = markNamedPart(makeMesh('mast_section_lower', mast1Geo, matChassis));
  animGroup.add(mast1Mesh);
  mast1Geo.dispose();

  const mast2Geo = makeLatheProfile([
    [0, L.sec1TopY - 0.02 * S],
    [L.rMast2, L.sec1TopY - 0.02 * S],
    [L.rMast2, L.sec2TopY],
    [0, L.sec2TopY]
  ], segLathe);
  const mast2Mesh = markNamedPart(makeMesh('mast_section_mid', mast2Geo, matMetal));
  animGroup.add(mast2Mesh);
  mast2Geo.dispose();

  const mast3Geo = makeLatheProfile([
    [0, L.sec2TopY - 0.02 * S],
    [L.rMast3, L.sec2TopY - 0.02 * S],
    [L.rMast3, L.mastTopY],
    [0, L.mastTopY]
  ], segLathe);
  const mast3Mesh = markNamedPart(makeMesh('mast_section_upper', mast3Geo, matMetal));
  animGroup.add(mast3Mesh);
  mast3Geo.dispose();

  const collarConfigs = [
    { name: 'mast_collar_1', y: L.sec1TopY, rOuter: L.rMast1 * 1.48, side: 1 },
    { name: 'mast_collar_2', y: L.sec2TopY, rOuter: L.rMast2 * 1.56, side: -1 }
  ];
  for (const cfg of collarConfigs) {
    const colGeo = makeLatheProfile([
      [0, -0.028 * S],
      [cfg.rOuter * 0.90, -0.028 * S],
      [cfg.rOuter, -0.016 * S],
      [cfg.rOuter, 0.016 * S],
      [cfg.rOuter * 0.86, 0.028 * S],
      [0, 0.028 * S]
    ], segLathe);
    const colMesh = makeMesh(cfg.name, colGeo, matRubber);
    colMesh.position.set(0, cfg.y, 0);
    animGroup.add(colMesh);
    colGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    const leverMesh = makeMesh(`${cfg.name}_lever`, leverGeo, matAccent);
    leverMesh.position.set(cfg.side * (cfg.rOuter + 0.006 * S), cfg.y, 0);
    animGroup.add(leverMesh);
    leverGeo.dispose();
  }

  // --- 3. Asymmetric Power Cable & Inline Dimmer Remote ---
  const remoteX = -L.rMast1 - 0.032 * S;
  const remoteBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.115 * S, 0.024 * S, 0.007 * S, 2, 2.35));
  const remoteBody = markNamedPart(makeMesh('inline_dimmer_remote', remoteBodyGeo, matChassis));
  remoteBody.position.set(remoteX, L.remoteY, 0.008 * S);
  animGroup.add(remoteBody);
  remoteBodyGeo.dispose();

  const remoteClipGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const remoteClip = makeMesh('remote_mast_clip', remoteClipGeo, matRubber);
  remoteClip.position.set(remoteX * 0.48, L.remoteY, 0.004 * S);
  animGroup.add(remoteClip);
  remoteClipGeo.dispose();

  const matRemoteDecal = makeCanvasDecal('mat_remote_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5566';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const drawBtn = (cy, label, ringCol) => {
      ctx2d.fillStyle = '#2E3642';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, cy, 26, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = ringCol;
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(label, w * 0.5, cy + 1, 44);
    };
    drawBtn(64, '+', '#00E5FF');
    drawBtn(134, 'K', '#FF9E2C');
    drawBtn(204, '-', '#00E5FF');
    drawBtn(282, 'PWR', '#FF3B6B');
  }, { width: 128, height: 340, roughness: 0.30, metalness: 0.10 });

  mountSurfaceDecal('remote_front_panel', remoteBody, matRemoteDecal, [0.032 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const statusLedGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const statusLed = makeMesh('remote_status_led', statusLedGeo, matStatusLed, false);
  statusLed.position.set(remoteX, L.remoteY + 0.046 * S, 0.022 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const cableUpperPts = [
    [-0.012 * S, L.mastTopY + 0.02 * S, -0.024 * S],
    [-0.042 * S, L.sec2TopY + 0.06 * S, -0.022 * S],
    [-0.038 * S, L.sec1TopY + 0.05 * S, -0.006 * S],
    [remoteX, L.remoteY + 0.055 * S, 0.006 * S]
  ];
  const cableUpperGeo = makeTaperedTube(cableUpperPts, 0.0048 * S, {
    tubularSeg: lodSeg(20, 12),
    radialSeg: 6,
    capEnds: true
  });
  animGroup.add(makeMesh('power_cable_upper', cableUpperGeo, matRubber));
  cableUpperGeo.dispose();

  const cableLowerPts = [
    [remoteX, L.remoteY - 0.054 * S, 0.006 * S],
    [remoteX - 0.025 * S, L.hubY - 0.08 * S, -0.025 * S],
    [-0.08 * S, L.spreaderY * 0.72, -0.10 * S],
    [-0.06 * S, 0.010 * S, -0.22 * S],
    [0.02 * S, 0.008 * S, -0.28 * S]
  ];
  const cableLowerGeo = makeTaperedTube(cableLowerPts, 0.0048 * S, {
    tubularSeg: lodSeg(22, 14),
    radialSeg: 6,
    capEnds: true
  });
  animGroup.add(makeMesh('power_cable_lower', cableLowerGeo, matRubber));
  cableLowerGeo.dispose();

  // --- 4. Ball-Head Tilt Yoke & Zeroed Ring Head Pivot ---
  const yokeBaseGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.024 * S, -0.012 * S],
    [0.028 * S, 0.018 * S],
    [0.022 * S, 0.044 * S],
    [0, 0.044 * S]
  ], segLathe);
  const yokeBase = markNamedPart(makeMesh('yoke_mount_collar', yokeBaseGeo, matChassis));
  yokeBase.position.set(0, L.mastTopY, 0);
  animGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekShape = [
    [-0.022 * S, -0.004 * S],
    [0.022 * S, -0.004 * S],
    [0.018 * S, 0.052 * S],
    [0.0, 0.062 * S],
    [-0.018 * S, 0.052 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekShape, 0.010 * S, 0.003 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matMetal);
    cheek.position.set(sx * 0.024 * S, L.mastTopY + 0.032 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const tiltKnobGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.024 * S, 0.010 * S],
    [0.024 * S, 0.028 * S],
    [0.016 * S, 0.034 * S],
    [0, 0.034 * S]
  ], segLathe);
  const tiltKnob = markNamedPart(makeMesh('yoke_tilt_knob', tiltKnobGeo, matAccent));
  tiltKnob.rotation.z = -Math.PI * 0.5;
  tiltKnob.position.set(0.026 * S, L.headPivotY, 0);
  animGroup.add(tiltKnob);
  tiltKnobGeo.dispose();

  const ringHeadPivot = markNamedPart(mountPivotAtLocal('ring_head_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));
  const ringHeadOffset = makeOffsetGroup(ringHeadPivot, 'ring_head_offset', { rot: [L.headTiltRad, 0, 0] });

  // --- 5. Ring Light Head (Rear Clam-Shell, Front LED Diffuser, Rear Controls, Cold-Shoes) ---
  const neckBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.038 * S, 0.008 * S, 2, 2.3));
  const neckBridge = markNamedPart(makeMesh('ring_neck_bridge', neckBridgeGeo, matChassis));
  neckBridge.position.set(0, 0.032 * S, 0);
  ringHeadOffset.add(neckBridge);
  neckBridgeGeo.dispose();

  const ringSegs = lodSeg(36, 24);
  const ringPts = [];
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    ringPts.push([
      Math.cos(a) * L.rRingMid,
      L.ringCenterOffsetY + Math.sin(a) * L.rRingMid,
      0
    ]);
  }

  const backHousingPts = ringPts.map(([x, y]) => [x, y, -0.005 * S]);
  const backHousingGeo = makeTaperedTube(backHousingPts, L.rRingTube, {
    closed: true,
    profile: 'd_trim',
    aspect: 1.08,
    tubularSeg: lodSeg(40, 26),
    radialSeg: lodSeg(12, 8),
    normalHint: [0, 0, -1]
  });
  const backHousing = markNamedPart(makeMesh('ring_outer_housing', backHousingGeo, matChassis));
  ringHeadOffset.add(backHousing);
  backHousingGeo.dispose();

  const diffuserPts = ringPts.map(([x, y]) => [x, y, 0.005 * S]);
  const diffuserGeo = makeTaperedTube(diffuserPts, L.rRingTube * 0.86, {
    closed: true,
    profile: 'd_trim',
    aspect: 1.05,
    tubularSeg: lodSeg(40, 26),
    radialSeg: lodSeg(12, 8),
    normalHint: [0, 0, 1]
  });
  const diffuserMesh = markNamedPart(makeMesh('ring_led_diffuser', diffuserGeo, matLedDiffuser, false));
  ringHeadOffset.add(diffuserMesh);
  diffuserGeo.dispose();

  const trimBandPts = ringPts.map(([x, y]) => [x, y, 0.0]);
  const trimBandGeo = makeTaperedTube(trimBandPts, L.rRingTube * 0.24, {
    closed: true,
    profile: 'round',
    tubularSeg: lodSeg(36, 24),
    radialSeg: 6
  });
  const trimBandOuter = makeMesh('ring_rim_accent', trimBandGeo, matAccent);
  trimBandOuter.scale.set(1.09, 1.09, 1.0);
  trimBandOuter.position.set(0, -L.ringCenterOffsetY * 0.09, 0);
  ringHeadOffset.add(trimBandOuter);
  trimBandGeo.dispose();

  // Rear Control Box (Back-3/4 Polish)
  const rearBoxW = 0.145 * S;
  const rearBoxH = 0.072 * S;
  const rearBoxD = 0.032 * S;
  const rearBoxY = L.ringCenterOffsetY - L.rRingMid + 0.006 * S;
  const rearBoxZ = -L.rRingTube - 0.012 * S;
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBoxW, rearBoxH, rearBoxD, 0.009 * S, 2, 2.35));
  const rearBox = markNamedPart(makeMesh('ring_rear_control_box', rearBoxGeo, matChassis));
  rearBox.position.set(0, rearBoxY, rearBoxZ);
  ringHeadOffset.add(rearBox);
  rearBoxGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.017 * S, 0.014 * S],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  for (const [dIdx, dx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const dial = makeMesh(`ring_rear_dial_${dIdx}`, dialGeo, matAccent);
    dial.rotation.x = -Math.PI * 0.5;
    dial.position.set(dx, rearBoxY, rearBoxZ - rearBoxD * 0.5);
    ringHeadOffset.add(dial);
  }
  dialGeo.dispose();

  const matBackLabelDecal = makeCanvasDecal('mat_ring_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6D7A8E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RING 18 PRO', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('3200K - 5600K', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.16 });

  mountSurfaceDecal('ring_rear_spec_decal', rearBox, matBackLabelDecal, [0.052 * S, 0.030 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: ringHeadOffset
  });

  // Top & Inner Cold-Shoe Accessory Mounts
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  const topShoe = markNamedPart(makeMesh('cold_shoe_top_mount', shoeGeo, matMetal));
  topShoe.position.set(0, L.ringCenterOffsetY + L.rRingOuter + 0.002 * S, 0);
  ringHeadOffset.add(topShoe);

  const innerShoe = markNamedPart(makeMesh('cold_shoe_inner_mount', shoeGeo, matMetal));
  innerShoe.position.set(0, L.ringCenterOffsetY - L.rRingInner - 0.002 * S, 0);
  ringHeadOffset.add(innerShoe);
  shoeGeo.dispose();

  // --- 6. Toggleable Creator Smartphone Rig & Mini Shotgun Mic (Structure Knob) ---
  if (L.hasPhoneRig) {
    const neckPts = [
      [0, L.ringCenterOffsetY - L.rRingInner, 0],
      [0, L.ringCenterOffsetY - L.rRingInner * 0.56, -0.018 * S],
      [0, L.ringCenterOffsetY - 0.025 * S, -0.006 * S],
      [0, L.ringCenterOffsetY, 0.006 * S]
    ];
    const gooseneckGeo = makeTaperedTube(neckPts, [0.010 * S, 0.0085 * S, 0.0085 * S, 0.011 * S], {
      tubularSeg: lodSeg(16, 10),
      radialSeg: 8,
      capEnds: true
    });
    ringHeadOffset.add(markNamedPart(makeMesh('phone_gooseneck_arm', gooseneckGeo, matRubber)));
    gooseneckGeo.dispose();

    const clampBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    const clampBack = markNamedPart(makeMesh('phone_clamp_bracket', clampBackGeo, matChassis));
    clampBack.position.set(0, L.ringCenterOffsetY, 0.006 * S);
    ringHeadOffset.add(clampBack);
    clampBackGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.030 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const jaw = makeMesh(`phone_clamp_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matRubber);
      jaw.position.set(sx * 0.046 * S, L.ringCenterOffsetY, 0.016 * S);
      ringHeadOffset.add(jaw);
    }
    jawGeo.dispose();

    const phoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.156 * S, 0.012 * S, 0.008 * S, 2, 2.3));
    const phoneMesh = markNamedPart(makeMesh('creator_smartphone', phoneGeo, matChassis));
    phoneMesh.position.set(0, L.ringCenterOffsetY + 0.006 * S, 0.022 * S);
    ringHeadOffset.add(phoneMesh);
    phoneGeo.dispose();

    const matPhoneScreen = makeCanvasDecal('mat_phone_live_ui', (ctx2d, w, h) => {
      const grad = ctx2d.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1B2838');
      grad.addColorStop(1, '#0F1722');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w / 3, 20); ctx2d.lineTo(w / 3, h - 20);
      ctx2d.moveTo((2 * w) / 3, 20); ctx2d.lineTo((2 * w) / 3, h - 20);
      ctx2d.moveTo(12, h / 3); ctx2d.lineTo(w - 12, h / 3);
      ctx2d.moveTo(12, (2 * h) / 3); ctx2d.lineTo(w - 12, (2 * h) / 3);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FF3B6B';
      ctx2d.fillRect(16, 18, 66, 26);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LIVE', 49, 31, 56);

      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText('00:42:18', w * 0.5, h - 26, w - 24);
    }, { width: 160, height: 320, roughness: 0.14, metalness: 0.08, transparent: false });

    mountSurfaceDecal('phone_live_screen', phoneMesh, matPhoneScreen, [0.068 * S, 0.138 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: ringHeadOffset
    });

    const lensGeo = makeLatheProfile([
      [0, 0],
      [0.008 * S, 0],
      [0.008 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 10);
    const camLens = makeMesh('phone_rear_lens', lensGeo, matGlass);
    camLens.rotation.x = -Math.PI * 0.5;
    camLens.position.set(0.020 * S, L.ringCenterOffsetY + 0.058 * S, 0.015 * S);
    ringHeadOffset.add(camLens);
    lensGeo.dispose();

    // Top Cold-Shoe Compact Studio Mic
    const micBaseY = L.ringCenterOffsetY + L.rRingOuter + 0.010 * S;
    const micStemGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.007 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 10);
    const micStem = makeMesh('top_mic_stem', micStemGeo, matAccent);
    micStem.position.set(0, micBaseY, 0);
    ringHeadOffset.add(micStem);
    micStemGeo.dispose();

    const micBodyGeo = makeLatheProfile([
      [0, -0.042 * S],
      [0.015 * S, -0.042 * S],
      [0.016 * S, 0.028 * S],
      [0, 0.028 * S]
    ], lodSeg(14, 10));
    const micBody = markNamedPart(makeMesh('top_studio_mic', micBodyGeo, matChassis));
    micBody.rotation.x = Math.PI * 0.5;
    micBody.position.set(0, micBaseY + 0.040 * S, 0);
    ringHeadOffset.add(micBody);
    micBodyGeo.dispose();

    const foamGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 4.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.55, seed: 19
    });
    const micFoam = makeMesh('top_mic_windscreen', foamGeo, matRubber);
    micFoam.position.set(0, micBaseY + 0.040 * S, 0.038 * S);
    ringHeadOffset.add(micFoam);
    foamGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('phone_mount', ringHeadOffset, [0, L.ringCenterOffsetY, 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cold_shoe_top', ringHeadOffset, [0, L.ringCenterOffsetY + L.rRingOuter + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', ringHeadOffset, [0, L.ringCenterOffsetY, L.rRingTube + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([spreaderHub, upperHub, mast1Mesh, mast2Mesh, mast3Mesh], {
    name: 'col_tripod_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([backHousing, diffuserMesh, rearBox], {
    name: 'col_ring_head',
    type: 'box',
    parentNode: ringHeadOffset,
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