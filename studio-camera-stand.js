// Asset: studio_camera_stand | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Pro cinema camera tripod stand with twin-tube legs, prismatic elevator column, fluid pan-tilt head,
// toggleable mid-level spreader/dolly casters, and articulating side field monitor with REC tally.

export const meta = {
  id: 'studio_camera_stand',
  name: 'Studio Camera Stand',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'workstation_pro_rig', 'articulated_pan_tilt', 'telescoping_column', 'customizable_colorway'],
  sceneTags: ['camera', 'tripod', 'stand', 'creator', 'studio', 'film', 'broadcast', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Quick-release dovetail plate on the fluid head for mounting cinema cameras, lights, or microphones',
    slot_1: 'Under-column spring hook for hanging studio counterweight sandbags or battery packs',
    monitor_slot: 'Side spider rosette port for attaching articulating arms, wireless receivers, or field monitors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_carbon',
      options: ['matte_carbon', 'cinema_slate', 'arctic_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.12,
      max: 1.72,
      step: 0.10
    },
    kitMode: {
      type: 'select',
      group: 'structure',
      default: 'full_studio',
      options: ['full_studio', 'spreader_only', 'minimal_tripod']
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Full Studio Carbon Rig',
      values: { colorway: 'matte_carbon', accentColor: '', standHeight: 1.42, kitMode: 'full_studio', tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Location Tripod',
      values: { colorway: 'arctic_studio', accentColor: '', standHeight: 1.12, kitMode: 'minimal_tripod', tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Broadcast Dolly Rig',
      values: { colorway: 'cinema_slate', accentColor: '', standHeight: 1.72, kitMode: 'full_studio', tiltAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Live Broadcast Recording',
      values: { colorway: 'matte_carbon', accentColor: '#FF3B6B', standHeight: 1.52, kitMode: 'full_studio', tiltAmount: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Spreader Cinema Stand',
      values: { colorway: 'cinema_slate', accentColor: '#00E5FF', standHeight: 1.32, kitMode: 'spreader_only', tiltAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'cinema_box_camera',
    'broadcast_boom_mic_stand',
    'creator_editing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_carbon', 'cinema_slate', 'arctic_studio'], 'matte_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.12, 1.72, 1.42);
  const kitMode = pick(options.kitMode, ['full_studio', 'spreader_only', 'minimal_tripod'], 'full_studio');
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, standHeight, kitMode, tiltAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    matte_carbon:  { body: '#2B3038', alloy: '#9AA6B4', rubber: '#1F2329', accent: '#E85D2A', brass: '#D4A24C', glow: '#FF3B6B', ui: '#00E5FF' },
    cinema_slate:  { body: '#3B4554', alloy: '#B8C4D0', rubber: '#232830', accent: '#2F6FD6', brass: '#D8AD54', glow: '#00E5FF', ui: '#3FB950' },
    arctic_studio: { body: '#DCE3EC', alloy: '#8F9AA8', rubber: '#2F3540', accent: '#00B4D8', brass: '#D4A24C', glow: '#00E5FF', ui: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_carbon;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const hasSpreader = kitMode !== 'minimal_tripod';
  const hasFullKit = kitMode === 'full_studio';
  const standH = standHeight * S;
  const footH = (hasFullKit ? 0.072 : 0.036) * S;
  const apexY = standH - 0.24 * S;
  const rFoot = clamp(standHeight * 0.28, 0.34, 0.48, 0.40) * S;
  const rApex = 0.088 * S;
  const rCol = 0.024 * S;
  const rTubeUp = 0.0135 * S;
  const rTubeLow = 0.0145 * S;
  const colStroke = 0.26 * S;
  const colLiftPreview = Math.max(0, tiltAmount) * 0.12 * S;
  const spreaderFrac = 0.44;
  const midClampFrac = 0.52;
  const lowClampFrac = 0.22;
  const panBaseH = 0.056 * S;
  const trunnionH = 0.082 * S;
  const rDrum = 0.042 * S;
  const plateYLocal = rDrum + 0.042 * S;
  const sm = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, standH, footH, apexY, rFoot, rApex, rCol, rTubeUp, rTubeLow,
    colStroke, colLiftPreview, spreaderFrac, midClampFrac, lowClampFrac,
    panBaseH, trunnionH, rDrum, plateYLocal, sm, hasSpreader, hasFullKit
  });

  const matBody = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.55,
    microKind: colorway === 'matte_carbon' ? 'carbon_weave' : 'panel_lines'
  });
  const matAlloy = makeMat('mat_stand_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_stand_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLevelDecal = makeCanvasDecal('mat_spirit_level_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#0F2A1E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    const grad = ctx2d.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, r);
    grad.addColorStop(0, '#A8FF60');
    grad.addColorStop(0.7, '#3FB950');
    grad.addColorStop(1, '#1B4D2B');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#11161C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(255,255,255,0.78)';
    ctx2d.beginPath();
    ctx2d.arc(cx - 5, cy - 4, r * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128, height: 128, clipCircle: true, roughness: 0.14, metalness: 0.05,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.12,
    nightEmissive: '#64FF7A', nightEmissiveIntensity: 0.85
  });

  const matMonitorDecal = makeCanvasDecal('mat_monitor_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1017';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.beginPath();
    ctx2d.moveTo(w / 3, 18); ctx2d.lineTo(w / 3, h - 18);
    ctx2d.moveTo((w * 2) / 3, 18); ctx2d.lineTo((w * 2) / 3, h - 18);
    ctx2d.moveTo(18, h / 3); ctx2d.lineTo(w - 18, h / 3);
    ctx2d.moveTo(18, (h * 2) / 3); ctx2d.lineTo(w - 18, (h * 2) / 3);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(46, 42, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('REC 4K 60P', 66, 50, 210);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ISO 800  F2.8  1/120', 34, h - 34, 310);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 108, 30, 74, 22);
    ctx2d.fillStyle = '#0B1017';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('94%', w - 90, 47, 54);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 24; i++) {
      const px = 44 + (i / 24) * (w - 88);
      const py = h * 0.56 - Math.sin(i * 0.7) * 24 - Math.cos(i * 1.3) * 14;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.04,
    dayEmissive: '#3A7CA5', dayEmissiveIntensity: 0.35,
    nightEmissive: '#7CE8FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_carbon;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_alloy) matByName.mat_stand_alloy.color.set(p.alloy);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_accent) matByName.mat_stand_accent.color.set(aHex);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.55);
    }
    if (matByName.mat_spirit_level_decal) {
      setDayEmissive(matByName.mat_spirit_level_decal, '#3FB950', 0.12);
      setNightEmissive(matByName.mat_spirit_level_decal, '#64FF7A', 0.85);
    }
    if (matByName.mat_monitor_ui_decal) {
      setDayEmissive(matByName.mat_monitor_ui_decal, '#3A7CA5', 0.35);
      setNightEmissive(matByName.mat_monitor_ui_decal, '#7CE8FF', 1.15);
    }
  });

  // ---- 1. Central Spider Apex Hub & Under-Column Sleeve ----
  const spiderGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.052 * S, -0.055 * S],
    [0.068 * S, -0.032 * S],
    [L.rApex, -0.022 * S],
    [L.rApex, 0.024 * S],
    [0.072 * S, 0.038 * S],
    [0.044 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 18);
  const spiderHub = markNamedPart(makeMesh('tripod_spider_hub', spiderGeo, matBody));
  spiderHub.position.set(0, L.apexY, 0);
  animGroup.add(spiderHub);
  spiderGeo.dispose();

  const lockRingGeo = makeLatheProfile([
    [0.030 * S, 0], [0.046 * S, 0], [0.048 * S, 0.018 * S], [0.044 * S, 0.036 * S], [0.030 * S, 0.036 * S]
  ], 16);
  const apexLockRing = markNamedPart(makeMesh('column_lock_collar', lockRingGeo, matAccent));
  apexLockRing.position.set(0, L.apexY + 0.046 * S, 0);
  animGroup.add(apexLockRing);
  lockRingGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.38, 0], [L.rCol * 1.44, 0.02 * S], [L.rCol * 1.44, 0.24 * S], [0, 0.24 * S]
  ], 14);
  const colSleeve = makeMesh('column_guide_sleeve', sleeveGeo, matBody);
  colSleeve.position.set(0, L.apexY - 0.26 * S, 0);
  animGroup.add(colSleeve);
  sleeveGeo.dispose();

  const hookTopY = L.apexY - 0.26 * S;
  const hookGeo = makeTaperedTube(
    [[0, hookTopY + 0.01 * S, 0], [0, hookTopY - 0.032 * S, 0], [0, hookTopY - 0.056 * S, 0.022 * S], [0, hookTopY - 0.042 * S, 0.036 * S]],
    [0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S],
    14, 8
  );
  const hookMesh = markNamedPart(makeMesh('counterweight_hook', hookGeo, matAlloy));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // Elevator hand crank on -X side of spider hub
  const crankBase = makeMesh('elevator_crank_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, L.sm)), matAlloy);
  crankBase.position.set(-L.rApex - 0.010 * S, L.apexY - 0.008 * S, 0);
  animGroup.add(crankBase);
  makeStrutBetween('elevator_crank_arm', [-L.rApex - 0.020 * S, L.apexY - 0.008 * S, 0], [-L.rApex - 0.056 * S, L.apexY - 0.068 * S, -0.026 * S], 0.008 * S, matAlloy, { parent: animGroup, embed: 0.008 * S });
  const crankKnob = makeMesh('elevator_crank_knob', makeRoundedBox(0.046 * S, 0.018 * S, 0.018 * S, 0.007 * S, 2, 2.3), matRubber);
  crankKnob.position.set(-L.rApex - 0.072 * S, L.apexY - 0.068 * S, -0.026 * S);
  animGroup.add(crankKnob);

  // ---- 2. Three Telescoping Cinema Tripod Legs + Spreader + Feet/Casters ----
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.016 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [0.028 * S, -0.014 * S], [0.030 * S, 0], [0.028 * S, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.036 * S, 0.009 * S, 2, L.sm));
  const lowClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.038 * S, 0.036 * S, 0.008 * S, 2, L.sm));
  const flipLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.046 * S, 0.010 * S, 2, L.sm));

  const legAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  const legTags = ['front', 'rear_l', 'rear_r'];
  const spreaderY = L.footH + (L.apexY - L.footH) * L.spreaderFrac;

  if (L.hasSpreader) {
    const spreadHubGeo = makeLatheProfile([
      [0, -0.026 * S], [0.046 * S, -0.026 * S], [0.052 * S, 0], [0.046 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const spreadHub = markNamedPart(makeMesh('mid_spreader_hub', spreadHubGeo, matBody));
    spreadHub.position.set(0, spreaderY, 0);
    animGroup.add(spreadHub);
    spreadHubGeo.dispose();

    const spreadRing = makeMesh('mid_spreader_lock', makeLatheProfile([[0.030 * S, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.030 * S, 0.018 * S]], 14), matAccent);
    spreadRing.position.set(0, spreaderY + 0.024 * S, 0);
    animGroup.add(spreadRing);
  }

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const tag = legTags[i];
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const tx = Math.cos(ang);
    const tz = -Math.sin(ang);

    const topP = [dx * L.rApex, L.apexY - 0.006 * S, dz * L.rApex];
    const botP = [dx * L.rFoot, L.footH, dz * L.rFoot];
    const midT = 1.0 - L.midClampFrac;
    const lowT = 1.0 - L.lowClampFrac;
    const midP = [
      topP[0] + (botP[0] - topP[0]) * midT,
      topP[1] + (botP[1] - topP[1]) * midT,
      topP[2] + (botP[2] - topP[2]) * midT
    ];
    const lowP = [
      topP[0] + (botP[0] - topP[0]) * lowT,
      topP[1] + (botP[1] - topP[1]) * lowT,
      topP[2] + (botP[2] - topP[2]) * lowT
    ];

    // Upper apex hinge yoke
    const yoke = markNamedPart(makeMesh(`leg_yoke_${tag}`, yokeGeo, matBody));
    yoke.position.set(dx * (L.rApex - 0.006 * S), L.apexY - 0.004 * S, dz * (L.rApex - 0.006 * S));
    yoke.rotation.y = ang;
    animGroup.add(yoke);

    const yokeBolt = makeMesh(`leg_bolt_${tag}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.074 * S, 8), matAlloy);
    yokeBolt.position.copy(yoke.position);
    yokeBolt.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(yokeBolt);

    // Twin cinema upper tubes
    const twinOff = 0.021 * S;
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'a' : 'b';
      makeStrutBetween(
        `leg_upper_${tag}_${sideTag}`,
        [topP[0] + tx * twinOff * sgn, topP[1], topP[2] + tz * twinOff * sgn],
        [midP[0] + tx * twinOff * 0.85 * sgn, midP[1], midP[2] + tz * twinOff * 0.85 * sgn],
        L.rTubeUp, matBody, { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
      );
    }

    // Mid-stage flip-lock clamp + lever
    const legSlope = Math.atan2(L.rFoot - L.rApex, L.apexY - L.footH);
    const midClamp = markNamedPart(makeMesh(`leg_mid_clamp_${tag}`, clampGeo, matBody));
    midClamp.position.set(midP[0], midP[1], midP[2]);
    midClamp.rotation.order = 'YXZ';
    midClamp.rotation.set(legSlope, ang, 0);
    animGroup.add(midClamp);

    const midLever = makeMesh(`leg_mid_lever_${tag}`, flipLeverGeo, matAccent);
    midLever.position.set(midP[0] + dx * 0.022 * S, midP[1], midP[2] + dz * 0.022 * S);
    midLever.rotation.order = 'YXZ';
    midLever.rotation.set(legSlope, ang, 0);
    animGroup.add(midLever);

    // Middle single alloy stage
    makeStrutBetween(`leg_mid_tube_${tag}`, midP, lowP, L.rTubeLow, matAlloy, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 });

    // Lower flip-lock clamp + lever
    const lowClamp = makeMesh(`leg_low_clamp_${tag}`, lowClampGeo, matBody);
    lowClamp.position.set(lowP[0], lowP[1], lowP[2]);
    lowClamp.rotation.order = 'YXZ';
    lowClamp.rotation.set(legSlope, ang, 0);
    animGroup.add(lowClamp);

    const lowLever = makeMesh(`leg_low_lever_${tag}`, flipLeverGeo, matAccent);
    lowLever.position.set(lowP[0] + dx * 0.020 * S, lowP[1], lowP[2] + dz * 0.020 * S);
    lowLever.rotation.order = 'YXZ';
    lowLever.rotation.set(legSlope, ang, 0);
    animGroup.add(lowLever);

    // Lower telescoping inner leg to foot
    makeStrutBetween(`leg_low_tube_${tag}`, lowP, botP, L.rTubeLow * 0.80, matBody, { parent: animGroup, embed: 0.015 * S, radialSeg: 10 });

    // Mid-level spreader strut
    if (L.hasSpreader) {
      const spT = 1.0 - L.spreaderFrac;
      const spP = [
        topP[0] + (botP[0] - topP[0]) * spT,
        spreaderY,
        topP[2] + (botP[2] - topP[2]) * spT
      ];
      makeStrutBetween(`spreader_strut_${tag}`, [0, spreaderY, 0], spP, 0.010 * S, matAlloy, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
      const spCollar = makeMesh(`spreader_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5)), matBody);
      spCollar.position.set(spP[0], spP[1], spP[2]);
      spCollar.rotation.y = ang;
      animGroup.add(spCollar);
    }

    // Foot pad or lockable studio dolly caster pod
    if (L.hasFullKit) {
      const podYoke = markNamedPart(makeMesh(`dolly_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.068 * S, 0.010 * S, 2, L.sm)), matBody));
      podYoke.position.set(botP[0], 0.054 * S, botP[2]);
      podYoke.rotation.y = ang;
      animGroup.add(podYoke);

      const wheel = makeMesh(`dolly_wheel_${tag}`, wheelGeo, matRubber);
      wheel.position.set(botP[0], 0.030 * S, botP[2]);
      wheel.rotation.set(0, ang, Math.PI * 0.5);
      animGroup.add(wheel);

      const brake = makeMesh(`dolly_brake_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.5)), matAccent);
      brake.position.set(botP[0] + dx * 0.034 * S, 0.044 * S, botP[2] + dz * 0.034 * S);
      brake.rotation.y = ang;
      animGroup.add(brake);
    } else {
      const foot = markNamedPart(makeMesh(`tripod_foot_${tag}`, footPadGeo, matRubber));
      foot.position.set(botP[0], 0, botP[2]);
      animGroup.add(foot);
    }
  }
  footPadGeo.dispose(); wheelGeo.dispose(); clampGeo.dispose(); lowClampGeo.dispose(); flipLeverGeo.dispose(); yokeGeo.dispose();

  // ---- 3. Prismatic Center Column (`column_pivot`) ----
  const columnPivot = markNamedPart(mountPivotAtLocal('column_pivot', animGroup, [0, L.apexY + 0.055 * S, 0], {
    role: 'column_elevator',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.colStroke] },
    defaultOpenRatio: Math.max(0, tiltAmount) * 0.45
  }));
  const columnOff = makeOffsetGroup(columnPivot, 'column_slide_offset', { pos: [0, L.colLiftPreview, 0] });

  const colShaftH = 0.34 * S;
  const colShaftGeo = makeLatheProfile([
    [0, -0.22 * S], [L.rCol, -0.22 * S], [L.rCol, 0.10 * S], [L.rCol * 1.65, 0.115 * S], [L.rCol * 1.65, 0.135 * S], [0, 0.135 * S]
  ], 16);
  const colShaft = markNamedPart(makeMesh('center_column_shaft', colShaftGeo, matAlloy));
  colShaft.position.set(0, 0, 0);
  columnOff.add(colShaft);
  colShaftGeo.dispose();

  const colTopY = 0.135 * S;

  // ---- 4. Fluid Pan-Tilt Head (`pan_pivot` -> `tilt_pivot`) ----
  const panPivot = markNamedPart(mountPivotAtLocal('pan_pivot', columnOff, [0, colTopY, 0], {
    role: 'pan_head',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const panBaseGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.060 * S, 0.012 * S], [0.058 * S, L.panBaseH], [0.048 * S, L.panBaseH + 0.008 * S], [0, L.panBaseH + 0.008 * S]
  ], 20);
  const panBase = markNamedPart(makeMesh('fluid_pan_base', panBaseGeo, matBody));
  panPivot.add(panBase);
  panBaseGeo.dispose();

  const panScaleRing = makeMesh('pan_degree_ring', makeLatheProfile([[0.056 * S, 0], [0.062 * S, 0], [0.062 * S, 0.014 * S], [0.056 * S, 0.014 * S]], 20), matAlloy);
  panScaleRing.position.set(0, 0.014 * S, 0);
  panPivot.add(panScaleRing);

  const panKnobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.022 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]], 12);
  const panDragKnob = makeMesh('pan_drag_knob', panKnobGeo, matRubber);
  panDragKnob.position.set(0.052 * S, 0.032 * S, 0.018 * S);
  panDragKnob.rotation.z = -Math.PI * 0.5;
  const panLockKnob = makeMesh('pan_lock_knob', panKnobGeo, matAccent);
  panLockKnob.position.set(-0.052 * S, 0.032 * S, -0.016 * S);
  panLockKnob.rotation.z = Math.PI * 0.5;
  panPivot.add(panDragKnob, panLockKnob);
  panKnobGeo.dispose();

  // Twin U-shaped trunnion cheeks supporting the tilt drum
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0], [0.038 * S, 0], [0.028 * S, L.trunnionH], [-0.028 * S, L.trunnionH]],
    0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`head_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
    cheek.position.set(sgn * 0.044 * S, L.panBaseH - 0.004 * S, 0);
    panPivot.add(cheek);
  }
  cheekGeo.dispose();

  // Bubble spirit-level bezel on rear-right pan deck
  const levelBezel = makeMesh('spirit_level_bezel', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]], 14), matAlloy);
  levelBezel.position.set(-0.032 * S, L.panBaseH + 0.002 * S, -0.034 * S);
  panPivot.add(levelBezel);
  mountSurfaceDecal('spirit_level_bubble', levelBezel, matLevelDecal, [0.026 * S, 0.026 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: panPivot
  });

  // Tilt pivot & preview offset
  const tiltPivotY = L.panBaseH + L.trunnionH - 0.022 * S;
  const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', panPivot, [0, tiltPivotY, 0], {
    role: 'tilt_head',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 85] },
    defaultOpenRatio: tiltAmount
  }));
  const tiltOff = makeOffsetGroup(tiltPivot, 'tilt_preview_offset', { rot: [tiltAmount * 0.48, 0, 0] });

  const drumGeo = makeLatheProfile([
    [0, -0.038 * S], [L.rDrum, -0.038 * S], [L.rDrum, 0.038 * S], [0, 0.038 * S]
  ], 18);
  const tiltDrum = markNamedPart(makeMesh('fluid_tilt_drum', drumGeo, matBody));
  tiltDrum.rotation.z = Math.PI * 0.5;
  tiltOff.add(tiltDrum);
  drumGeo.dispose();

  const tensionDialGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.012 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]
  ], 16);
  const tensionDial = markNamedPart(makeMesh('tilt_tension_dial', tensionDialGeo, matRubber));
  tensionDial.position.set(0.052 * S, 0, 0);
  tensionDial.rotation.z = -Math.PI * 0.5;
  const tensionCap = makeMesh('tilt_tension_cap', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.008 * S], [0, 0.008 * S]], 14), matAccent);
  tensionCap.position.set(0.076 * S, 0, 0);
  tensionCap.rotation.z = -Math.PI * 0.5;
  tiltOff.add(tensionDial, tensionCap);
  tensionDialGeo.dispose();

  // Quick-release dovetail clamp & padded camera plate
  const qrClamp = markNamedPart(makeMesh('quick_release_clamp', bakeConvexEdgeHighlight(makeRecessedPanel(0.112 * S, 0.028 * S, 0.136 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' })), matBody));
  qrClamp.position.set(0, L.rDrum + 0.006 * S, 0);
  tiltOff.add(qrClamp);

  const qrPlate = markNamedPart(makeMesh('quick_release_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.116 * S, 0.005 * S, 2, L.sm)), matAlloy));
  qrPlate.position.set(0, L.rDrum + 0.022 * S, 0);
  const qrRubberPad = makeMesh('quick_release_pad', makeRoundedBox(0.076 * S, 0.008 * S, 0.100 * S, 0.003 * S, 1, 2.5), matRubber);
  qrRubberPad.position.set(0, L.rDrum + 0.032 * S, 0);
  const mountScrew = makeMesh('camera_mount_screw', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.014 * S], [0.006 * S, 0.022 * S], [0, 0.022 * S]], 10), matBrass);
  mountScrew.position.set(0, L.rDrum + 0.034 * S, 0.010 * S);
  const qrLatch = makeMesh('quick_release_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5)), matAccent);
  qrLatch.position.set(-0.062 * S, L.rDrum + 0.010 * S, 0.012 * S);
  tiltOff.add(qrPlate, qrRubberPad, mountScrew, qrLatch);

  // Telescoping pan handle extending toward operator (-Z)
  const panHandleGeo = makeTaperedTube(
    [[-0.048 * S, 0.004 * S, -0.022 * S], [-0.072 * S, -0.024 * S, -0.145 * S], [-0.082 * S, -0.062 * S, -0.285 * S]],
    [0.011 * S, 0.010 * S, 0.0095 * S],
    14, 10
  );
  const panHandleBar = markNamedPart(makeMesh('pan_handle_bar', panHandleGeo, matAlloy));
  tiltOff.add(panHandleBar);
  panHandleGeo.dispose();

  const panGripGeo = makeTaperedTube(
    [[-0.080 * S, -0.056 * S, -0.260 * S], [-0.088 * S, -0.088 * S, -0.395 * S]],
    [0.017 * S, 0.0155 * S],
    10, 12
  );
  const panHandleGrip = markNamedPart(makeMesh('pan_handle_grip', panGripGeo, matRubber));
  tiltOff.add(panHandleGrip);
  panGripGeo.dispose();

  const rosetteKnob = makeMesh('pan_handle_rosette', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.018 * S], [0, 0.018 * S]], 12), matAccent);
  rosetteKnob.position.set(-0.054 * S, 0.004 * S, -0.016 * S);
  rosetteKnob.rotation.z = Math.PI * 0.5;
  tiltOff.add(rosetteKnob);

  // ---- 5. Hero Asymmetry: Side Magic Arm & Field Monitor (`kitMode === 'full_studio'`) ----
  if (L.hasFullKit) {
    const armAnchor = [L.rApex - 0.004 * S, L.apexY + 0.006 * S, 0.010 * S];
    const armElbow = [L.rApex + 0.135 * S, L.apexY + 0.075 * S, 0.048 * S];
    const armEnd = [L.rApex + 0.215 * S, L.apexY + 0.175 * S, 0.052 * S];

    const armRosette = makeMesh('magic_arm_mount', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 12), matAlloy);
    armRosette.position.set(armAnchor[0], armAnchor[1], armAnchor[2]);
    armRosette.rotation.z = -Math.PI * 0.5;
    animGroup.add(armRosette);

    makeStrutBetween('magic_arm_lower', armAnchor, armElbow, 0.009 * S, matAlloy, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
    makeStrutBetween('magic_arm_upper', armElbow, armEnd, 0.0085 * S, matAlloy, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });

    const elbowKnob = markNamedPart(makeMesh('magic_arm_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.022 * S, 0.007 * S, 2, 2.4)), matAccent));
    elbowKnob.position.set(armElbow[0], armElbow[1], armElbow[2]);
    elbowKnob.rotation.set(0.25, -0.45, 0.30);
    animGroup.add(elbowKnob);

    // 5-inch Studio Field Monitor + Rear Battery Pack + Top Tally LED
    const monGroup = new THREE.Group();
    monGroup.name = 'field_monitor_assembly';
    monGroup.position.set(armEnd[0] + 0.015 * S, armEnd[1] + 0.048 * S, armEnd[2]);
    monGroup.rotation.set(-0.14, -0.32, 0);
    animGroup.add(monGroup);

    const monW = 0.185 * S, monH = 0.115 * S, monD = 0.032 * S;
    const monBody = markNamedPart(makeMesh('field_monitor_housing', bakeConvexEdgeHighlight(makeRecessedPanel(monW, monH, monD, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' })), matBody));
    monGroup.add(monBody);

    mountSurfaceDecal('field_monitor_screen', monBody, matMonitorDecal, [monW - 0.032 * S, monH - 0.032 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.003 * S, parent: monGroup
    });

    const monGlass = makeMesh('field_monitor_glass', makeRoundedBox(monW - 0.028 * S, monH - 0.028 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
    monGlass.position.set(0, 0, monD * 0.5 - 0.002 * S);
    monGroup.add(monGlass);

    // Rear NP-F battery pack & louvers for back_34 visual richness
    const monBattery = markNamedPart(makeMesh('field_monitor_battery', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.034 * S, 0.007 * S, 2, L.sm)), matRubber));
    monBattery.position.set(0, -0.006 * S, -monD * 0.5 - 0.014 * S);
    const monClamp = makeMesh('field_monitor_clamp', makeRoundedBox(0.036 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5), matAlloy);
    monClamp.position.set(0, -monH * 0.5 - 0.008 * S, 0);
    monGroup.add(monBattery, monClamp);

    // Top REC Tally light beacon
    const tallyBase = makeMesh('monitor_tally_base', makeRoundedBox(0.044 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5), matAlloy);
    tallyBase.position.set(0, monH * 0.5 + 0.007 * S, 0);
    const tallyLed = markNamedPart(makeMesh('monitor_tally_led', makeRoundedBox(0.032 * S, 0.012 * S, 0.014 * S, 0.005 * S, 1, 2.2), matGlow, false));
    tallyLed.position.set(0, monH * 0.5 + 0.016 * S, 0);
    monGroup.add(tallyBase, tallyLed);
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', tiltOff, [0, L.plateYLocal, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hookTopY - 0.052 * S, 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [L.rApex + 0.014 * S, L.apexY + 0.006 * S, 0.010 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tiltOff, {
    name: 'col_fluid_head',
    type: 'box',
    parentNode: tiltOff,
    layer: 'mechanism'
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