// Asset: cinema_camera_35mm | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Classic 35mm dual-magazine studio cinema camera on a twin-tube tripod with rotary reels & openable film gate.

export const meta = {
  id: 'cinema_camera_35mm',
  name: '35mm Cinema Camera',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway', 'studio_prop'],
  sceneTags: ['cinema', 'camera', '35mm', 'film', 'retro_tech', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the openable 35mm film-gate chamber for a film cartridge or prop core',
    top_stack: 'Top cold-shoe mount on the camera deck for a studio monitor or tally accessory',
    slot_1: 'Front optical axis mount on the lens turret or matte box for studio VFX or filters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_noir',
      options: ['classic_noir', 'hollywood_brass', 'broadcast_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    hasMatteBoxAndReels: {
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
      label: 'Classic Noir Studio Rig',
      values: { colorway: 'classic_noir', accentColor: '', tripodHeight: 0.78, hasMatteBoxAndReels: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low-Angle Broadcast Body',
      values: { colorway: 'broadcast_ivory', accentColor: '', tripodHeight: 0.55, hasMatteBoxAndReels: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Hollywood Brass Rig',
      values: { colorway: 'hollywood_brass', accentColor: '', tripodHeight: 1.05, hasMatteBoxAndReels: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Soundstage Rolling (Night)',
      values: { colorway: 'classic_noir', accentColor: '#FF2A4B', tripodHeight: 0.85, hasMatteBoxAndReels: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Gate Vintage Brass',
      values: { colorway: 'hollywood_brass', accentColor: '#FF9E2C', tripodHeight: 0.95, hasMatteBoxAndReels: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'director_clapperboard',
    'studio_fresnel_spotlight',
    'vintage_film_reel_stack',
    'boom_microphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_noir', 'hollywood_brass', 'broadcast_ivory'], 'classic_noir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.55, 1.05, 0.78);
  const hasMatteBoxAndReels = options.hasMatteBoxAndReels !== undefined ? Boolean(options.hasMatteBoxAndReels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasMatteBoxAndReels, openAmount, nightMode, scale: scaleVal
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
    classic_noir:    { body: '#363C46', dark: '#232830', trim: '#C6CED8', brass: '#D4A24C', rubber: '#26292E', film: '#7B4F2A', tally: '#FF2A4B', glass: '#6EC8F5' },
    hollywood_brass: { body: '#4A3B31', dark: '#2B2420', trim: '#D8A64A', brass: '#E8BC5A', rubber: '#2D2520', film: '#8C5830', tally: '#FF9E2C', glass: '#7BD4F0' },
    broadcast_ivory: { body: '#D9D3C7', dark: '#39404A', trim: '#B8C2CC', brass: '#CFA04E', rubber: '#2A2E34', film: '#6E4726', tally: '#00E5FF', glass: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_noir;
  const tallyHex = resolveHex(accentColor, pal.tally);

  const S = scaleVal;
  const tripH = tripodHeight * S;
  const footH = 0.038 * S;
  const rFoot = 0.036 * S;
  const legSpreadR = (0.28 + tripodHeight * 0.19) * S;
  const crownR = 0.088 * S;
  const crownH = 0.062 * S;
  const headBaseY = tripH + crownH * 0.5;
  const headH = 0.095 * S;
  const plateH = 0.028 * S;

  const bodyW = 0.25 * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.38 * S;
  const bodyBotY = headBaseY + headH + plateH * 0.6;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const lidThick = 0.034 * S;

  const rReel = 0.105 * S;
  const reelW = 0.058 * S;
  const reelOffsetZ = 0.116 * S;
  const reelCenterLocalY = lidThick + 0.042 * S + rReel;
  const rTurret = 0.084 * S;
  const rLens = 0.046 * S;
  const lensLen = 0.135 * S;
  const rCrank = 0.042 * S;
  const rDial = 0.036 * S;

  const L = strictLayout({
    S, tripH, footH, rFoot, legSpreadR, crownR, crownH,
    headBaseY, headH, plateH,
    bodyW, bodyH, bodyD, bodyBotY, bodyCenterY,
    lidHingeY, lidHingeZ, lidThick,
    rReel, reelW, reelOffsetZ, reelCenterLocalY,
    rTurret, rLens, lensLen, rCrank, rDial
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matBody = makeMat('mat_camera_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: 'subtle'
  });
  const matDark = makeMat('mat_camera_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.40
  });
  const matTrim = makeMat('mat_camera_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.28
  });
  const matBrass = makeMat('mat_camera_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_camera_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matFilm = makeMat('mat_camera_film', 'wood_natural', {
    color: pal.film, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.35
  });
  const matLensGlass = makeMat('mat_camera_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matTally = makeMat('mat_camera_tally', 'emissive_core', {
    color: tallyHex, roughness: 0.12, metalness: 0.10,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.22,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSidePlateDecal = makeCanvasDecal('mat_camera_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191D23';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CINE-35M', 28, 66, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('24 FPS · 180° SHUTTER', 28, 114, w - 56);
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(28, 138, w - 56, 82);
    ctx2d.strokeStyle = '#6B7787';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 138, w - 56, 82);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.fillText('0428 FT', 46, 194, w - 92);
  }, {
    width: 512, height: 256, roughness: 0.30, metalness: 0.18, transparent: false,
    dayEmissive: '#3A2610', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.65
  });

  const matRearTimecodeDecal = makeCanvasDecal('mat_camera_timecode_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11151B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF3B5C';
    ctx2d.beginPath();
    ctx2d.arc(36, 42, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('REC  35MM', 60, 50, w - 80);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('01:14:22:08', 24, 102, w - 48);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: '#0B3A44', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matDialDecal = makeCanvasDecal('mat_camera_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1D2229';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EAE6DC';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.68), cy + Math.sin(a) * (r * 0.68));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ASA', cx, cy - 8, w * 0.6);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.fillText('400', cx, cy + 36, w * 0.6);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_noir;
    const tHex = rHex(applied.accentColor, p.tally);
    if (matByName.mat_camera_body) matByName.mat_camera_body.color.set(p.body);
    if (matByName.mat_camera_dark) matByName.mat_camera_dark.color.set(p.dark);
    if (matByName.mat_camera_trim) matByName.mat_camera_trim.color.set(p.trim);
    if (matByName.mat_camera_brass) matByName.mat_camera_brass.color.set(p.brass);
    if (matByName.mat_camera_rubber) matByName.mat_camera_rubber.color.set(p.rubber);
    if (matByName.mat_camera_film) matByName.mat_camera_film.color.set(p.film);
    if (matByName.mat_camera_glass) matByName.mat_camera_glass.color.set(p.glass);
    if (matByName.mat_camera_tally) {
      matByName.mat_camera_tally.color.set(tHex);
      setDayEmissive(matByName.mat_camera_tally, tHex, 0.22);
      setNightEmissive(matByName.mat_camera_tally, tHex, 1.45);
    }
    if (matByName.mat_camera_timecode_decal) {
      setDayEmissive(matByName.mat_camera_timecode_decal, '#0B3A44', 0.15);
      setNightEmissive(matByName.mat_camera_timecode_decal, '#00E5FF', 0.95);
    }
    if (matByName.mat_camera_side_decal) {
      setDayEmissive(matByName.mat_camera_side_decal, '#3A2610', 0.08);
      setNightEmissive(matByName.mat_camera_side_decal, '#FF9E2C', 0.65);
    }
  });

  // ---- 1. Studio Tripod Base & Fluid Head ----
  const tripodGroup = markNamedPart(makeGroup('tripod_assembly'));
  animGroup.add(tripodGroup);

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.62, L.footH], [0, L.footH]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, smooth));
  const spreaderHubGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.058 * S, 0.018 * S], [0.058 * S, 0.036 * S],
    [0.044 * S, 0.046 * S], [0, 0.046 * S]
  ], 16);
  const spreaderY = L.tripH * 0.42;
  const spreaderHub = makeMesh('tripod_spreader_hub', spreaderHubGeo, matDark);
  spreaderHub.position.set(0, spreaderY - 0.023 * S, 0);
  tripodGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
  for (const [idx, ang] of legAngles.entries()) {
    const legTag = idx + 1;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const tx = -sa;
    const tz = ca;

    const footX = ca * L.legSpreadR;
    const footZ = sa * L.legSpreadR;
    const foot = makeMesh(`tripod_foot_${legTag}`, footGeo, matRubber);
    foot.position.set(footX, 0, footZ);
    tripodGroup.add(foot);

    const midR = L.legSpreadR * 0.56 + L.crownR * 0.44;
    const midX = ca * midR;
    const midZ = sa * midR;
    const midY = L.tripH * 0.46;

    const legClamp = makeMesh(`tripod_leg_clamp_${legTag}`, clampGeo, matBrass);
    legClamp.position.set(midX, midY, midZ);
    legClamp.rotation.y = -ang + Math.PI * 0.5;
    tripodGroup.add(legClamp);

    makeStrutBetween(
      `tripod_lower_tube_${legTag}`,
      [footX, L.footH * 0.65, footZ],
      [midX, midY, midZ],
      [0.014 * S, 0.016 * S],
      matDark,
      { embed: 0.014 * S, radialSeg: 10, parent: tripodGroup }
    );

    const twinSep = 0.022 * S;
    for (const [sIdx, sgn] of [-1, 1].entries()) {
      const topX = ca * (L.crownR * 0.82) + tx * sgn * twinSep;
      const topZ = sa * (L.crownR * 0.82) + tz * sgn * twinSep;
      const midOffX = midX + tx * sgn * (twinSep * 0.72);
      const midOffZ = midZ + tz * sgn * (twinSep * 0.72);
      makeStrutBetween(
        `tripod_upper_tube_${legTag}_${sIdx + 1}`,
        [midOffX, midY, midOffZ],
        [topX, L.tripH, topZ],
        [0.011 * S, 0.012 * S],
        matTrim,
        { embed: 0.016 * S, radialSeg: 10, parent: tripodGroup }
      );
    }

    makeStrutBetween(
      `tripod_spreader_arm_${legTag}`,
      [0, spreaderY, 0],
      [midX, midY - 0.010 * S, midZ],
      [0.009 * S, 0.009 * S],
      matDark,
      { embed: 0.014 * S, radialSeg: 8, parent: tripodGroup }
    );
  }
  footGeo.dispose();
  clampGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0], [L.crownR * 0.76, 0], [L.crownR, L.crownH * 0.35],
    [L.crownR * 0.96, L.crownH * 0.85], [L.crownR * 0.78, L.crownH], [0, L.crownH]
  ], 20);
  const crownMesh = markNamedPart(makeMesh('tripod_crown', crownGeo, matDark));
  crownMesh.position.set(0, L.tripH - L.crownH * 0.45, 0);
  tripodGroup.add(crownMesh);
  crownGeo.dispose();

  const fluidHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, L.headH, 0.19 * S, 0.018 * S, 2, smooth));
  const fluidHead = markNamedPart(makeMesh('fluid_pan_head', fluidHeadGeo, matDark));
  fluidHead.position.set(0, L.headBaseY + L.headH * 0.5, -0.01 * S);
  tripodGroup.add(fluidHead);
  fluidHeadGeo.dispose();

  const tiltKnobGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const tiltKnob = makeMesh('fluid_head_tilt_knob', tiltKnobGeo, matBrass);
  tiltKnob.rotation.z = Math.PI * 0.5;
  tiltKnob.position.set(-0.072 * S, L.headBaseY + L.headH * 0.5, -0.01 * S);
  tripodGroup.add(tiltKnob);
  tiltKnobGeo.dispose();

  // Asymmetric Rear Panning Handle Arm (+X, -Z)
  const panArmGeo = makeTaperedTube([
    [0.062 * S, L.headBaseY + L.headH * 0.48, -0.06 * S],
    [0.105 * S, L.headBaseY + L.headH * 0.35, -0.18 * S],
    [0.118 * S, L.headBaseY + L.headH * 0.16, -0.34 * S]
  ], [0.011 * S, 0.010 * S, 0.010 * S], 14, 10);
  const panArm = markNamedPart(makeMesh('tripod_pan_handle_arm', panArmGeo, matTrim));
  tripodGroup.add(panArm);
  panArmGeo.dispose();

  const panGripGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.020 * S, 0.024 * S], [0.019 * S, 0.110 * S], [0.015 * S, 0.125 * S], [0, 0.125 * S]
  ], 14);
  const panGrip = makeMesh('tripod_pan_grip', panGripGeo, matRubber);
  panGrip.position.set(0.118 * S, L.headBaseY + L.headH * 0.16, -0.34 * S);
  panGrip.rotation.set(-Math.PI * 0.58, 0.08, 0);
  tripodGroup.add(panGrip);
  panGripGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, L.plateH, L.bodyD * 0.72, 0.008 * S, 2, smooth));
  const quickPlate = makeMesh('camera_dovetail_plate', plateGeo, matTrim);
  quickPlate.position.set(0, L.headBaseY + L.headH + L.plateH * 0.35, 0);
  tripodGroup.add(quickPlate);
  plateGeo.dispose();

  // ---- 2. Main 35mm Cinema Camera Body (Hollow Film Chamber) ----
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, L.bodyH * 0.64, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('camera_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Interior 35mm Film Transport Mechanism (Visible when lid opens)
  const gatePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const gatePlate = markNamedPart(makeMesh('film_gate_plate', gatePlateGeo, matTrim));
  gatePlate.position.set(0, L.bodyBotY + L.bodyH * 0.56, L.bodyD * 0.28);
  animGroup.add(gatePlate);
  gatePlateGeo.dispose();

  const sprocketGeo = makeLatheProfile([
    [0, -0.026 * S], [0.028 * S, -0.026 * S], [0.032 * S, -0.020 * S],
    [0.026 * S, -0.014 * S], [0.026 * S, 0.014 * S], [0.032 * S, 0.020 * S],
    [0.028 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  for (const [sIdx, sz] of [-0.075 * S, 0.045 * S].entries()) {
    const sprocket = makeMesh(`film_sprocket_${sIdx + 1}`, sprocketGeo, matBrass);
    sprocket.rotation.z = Math.PI * 0.5;
    sprocket.position.set(0, L.bodyBotY + L.bodyH * 0.58, sz);
    animGroup.add(sprocket);
  }
  sprocketGeo.dispose();

  const filmStripGeo = makeTaperedTube([
    [0, L.bodyBotY + L.bodyH * 0.62, -0.095 * S],
    [0, L.bodyBotY + L.bodyH * 0.72, -0.020 * S],
    [0, L.bodyBotY + L.bodyH * 0.66, 0.060 * S],
    [0, L.bodyBotY + L.bodyH * 0.56, 0.105 * S]
  ], 0.008 * S, 14, 8, { profile: 'ribbon', aspect: 2.2, normalHint: [1, 0, 0] });
  const filmStrip = makeMesh('film_celluloid_loop', filmStripGeo, matFilm);
  animGroup.add(filmStrip);
  filmStripGeo.dispose();

  // Exterior Side Plates, Rivets, Decals & Viewfinder
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bodyH * 0.68, L.bodyD * 0.66, 0.006 * S, 2, smooth));
  const sidePlateL = markNamedPart(makeMesh('camera_side_plate_l', sidePlateGeo, matDark));
  sidePlateL.position.set(L.bodyW * 0.5 + 0.005 * S, L.bodyCenterY, -0.01 * S);
  animGroup.add(sidePlateL);
  sidePlateGeo.dispose();

  mountSurfaceDecal('camera_side_spec_decal', sidePlateL, matSidePlateDecal, [L.bodyD * 0.58, L.bodyH * 0.44], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Assistant Side (-X): Circular Film Tension Dial + Carry Handle
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 1.04, 0.012 * S], [L.rDial * 0.94, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const dialBezel = markNamedPart(makeMesh('film_tension_dial', dialBezelGeo, matBrass));
  dialBezel.rotation.z = Math.PI * 0.5;
  dialBezel.position.set(-L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY + 0.018 * S, 0.055 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('film_tension_dial_face', dialBezel, matDialDecal, [L.rDial * 1.65, L.rDial * 1.65], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sideStrapGeo = makeTaperedTube([
    [-L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY - 0.048 * S, -0.105 * S],
    [-L.bodyW * 0.5 - 0.036 * S, L.bodyCenterY - 0.054 * S, -0.085 * S],
    [-L.bodyW * 0.5 - 0.038 * S, L.bodyCenterY - 0.054 * S, 0.005 * S],
    [-L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY - 0.048 * S, 0.025 * S]
  ], 0.011 * S, 16, 10, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
  const sideStrap = markNamedPart(makeMesh('camera_side_carry_strap', sideStrapGeo, matFilm));
  animGroup.add(sideStrap);
  sideStrapGeo.dispose();

  // Chunky 1.5x Corner Hardware Rivets
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rvt = makeMesh(`camera_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY + L.bodyH * 0.38, sz * (L.bodyD * 0.5 - 0.028 * S));
      animGroup.add(rvt);
    }
  }
  rivetGeo.dispose();

  // Operator Rotary Hand-Crank / Focus Wheel (+X side, rear-lower)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.bodyW * 0.5 + 0.014 * S, L.bodyCenterY - 0.035 * S, -0.095 * S], {
    role: 'focus_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankHubGeo = makeLatheProfile([
    [0, 0], [L.rCrank, 0], [L.rCrank, 0.014 * S], [L.rCrank * 0.65, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const crankHub = makeMesh('crank_wheel_hub', crankHubGeo, matTrim);
  crankHub.rotation.z = -Math.PI * 0.5;
  crankPivot.add(crankHub);
  crankHubGeo.dispose();

  const crankKnobGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.013 * S, 0.022 * S], [0.012 * S, 0.044 * S], [0, 0.048 * S]
  ], 12);
  const crankKnob = makeMesh('crank_handle_knob', crankKnobGeo, matBrass);
  crankKnob.rotation.z = -Math.PI * 0.5;
  crankKnob.position.set(0.012 * S, L.rCrank * 0.72, 0);
  crankPivot.add(crankKnob);
  crankKnobGeo.dispose();

  // Optical Eyepiece Viewfinder (+X, -Z)
  const vfTubeGeo = makeTaperedTube([
    [L.bodyW * 0.44, L.bodyCenterY + 0.045 * S, -L.bodyD * 0.36],
    [L.bodyW * 0.62, L.bodyCenterY + 0.055 * S, -L.bodyD * 0.48],
    [L.bodyW * 0.64, L.bodyCenterY + 0.055 * S, -L.bodyD * 0.68]
  ], [0.022 * S, 0.020 * S, 0.022 * S], 14, 12);
  const vfTube = markNamedPart(makeMesh('viewfinder_arm', vfTubeGeo, matDark));
  animGroup.add(vfTube);
  vfTubeGeo.dispose();

  const eyecupGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.018 * S], [0.036 * S, 0.046 * S],
    [0.032 * S, 0.052 * S], [0.018 * S, 0.026 * S], [0, 0.024 * S]
  ], 16);
  const eyecup = markNamedPart(makeMesh('viewfinder_eyecup', eyecupGeo, matRubber));
  eyecup.rotation.x = -Math.PI * 0.5;
  eyecup.position.set(L.bodyW * 0.64, L.bodyCenterY + 0.055 * S, -L.bodyD * 0.67);
  animGroup.add(eyecup);
  eyecupGeo.dispose();

  const vfLensGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.006 * S], [0, 0.010 * S]
  ], 14);
  const vfLens = makeMesh('viewfinder_glass', vfLensGeo, matLensGlass, false);
  vfLens.rotation.x = -Math.PI * 0.5;
  vfLens.position.set(L.bodyW * 0.64, L.bodyCenterY + 0.055 * S, -L.bodyD * 0.69);
  animGroup.add(vfLens);
  vfLensGeo.dispose();

  // Rear Face (-Z): V-Mount Battery Pack + Glowing Timecode Panel (back_34 hero detail)
  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, L.bodyH * 0.56, 0.068 * S, 0.012 * S, 2, smooth));
  const batteryPack = markNamedPart(makeMesh('rear_battery_pack', batteryGeo, matDark));
  batteryPack.position.set(-0.018 * S, L.bodyCenterY - 0.025 * S, -L.bodyD * 0.5 - 0.026 * S);
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const timecodeHousingGeo = makeRecessedPanel(L.bodyW * 0.62, L.bodyH * 0.30, 0.024 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const timecodeHousing = markNamedPart(makeMesh('rear_timecode_panel', timecodeHousingGeo, matTrim));
  timecodeHousing.position.set(-0.018 * S, L.bodyCenterY + L.bodyH * 0.30, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(timecodeHousing);
  timecodeHousingGeo.dispose();

  mountSurfaceDecal('rear_timecode_screen', timecodeHousing, matRearTimecodeDecal, [L.bodyW * 0.50, L.bodyH * 0.21], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Front Optical Assembly (+Z): 3-Lens Rotary Turret + Optional Matte Box ----
  const turretGeo = makeLatheProfile([
    [0, 0], [L.rTurret, 0], [L.rTurret * 1.02, 0.016 * S], [L.rTurret * 0.94, 0.028 * S], [0, 0.028 * S]
  ], 24);
  const turretMesh = markNamedPart(makeMesh('lens_turret_plate', turretGeo, matTrim));
  turretMesh.rotation.x = Math.PI * 0.5;
  turretMesh.position.set(0, L.bodyCenterY + 0.006 * S, L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(turretMesh);
  turretGeo.dispose();

  const lensBaseZ = L.bodyD * 0.5 + 0.014 * S;
  const primaryLensY = L.bodyCenterY + 0.022 * S;
  const primaryLensGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.96, 0], [L.rLens, 0.025 * S], [L.rLens * 0.88, 0.032 * S],
    [L.rLens * 0.98, 0.052 * S], [L.rLens * 0.98, 0.088 * S], [L.rLens * 1.06, 0.098 * S],
    [L.rLens * 1.08, L.lensLen], [L.rLens * 0.92, L.lensLen], [L.rLens * 0.86, L.lensLen - 0.018 * S],
    [0, L.lensLen - 0.020 * S]
  ], 24);
  const primaryLens = markNamedPart(makeMesh('primary_cinema_lens', primaryLensGeo, matDark));
  primaryLens.rotation.x = Math.PI * 0.5;
  primaryLens.position.set(0, primaryLensY, lensBaseZ);
  animGroup.add(primaryLens);
  primaryLensGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.05, 0], [L.rLens * 1.08, 0.006 * S],
    [L.rLens * 1.08, 0.024 * S], [L.rLens * 1.05, 0.030 * S], [0, 0.030 * S]
  ], 20);
  const focusRing = makeMesh('lens_focus_brass_ring', focusRingGeo, matBrass);
  focusRing.rotation.x = Math.PI * 0.5;
  focusRing.position.set(0, primaryLensY, lensBaseZ + 0.052 * S);
  animGroup.add(focusRing);
  focusRingGeo.dispose();

  const frontGlassGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.86, 0], [L.rLens * 0.82, 0.010 * S], [L.rLens * 0.45, 0.018 * S], [0, 0.020 * S]
  ], 20);
  const frontGlass = makeMesh('primary_lens_glass', frontGlassGeo, matLensGlass, false);
  frontGlass.rotation.x = Math.PI * 0.5;
  frontGlass.position.set(0, primaryLensY, lensBaseZ + L.lensLen - 0.020 * S);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  // Two Secondary Vintage Turret Primes
  const secLensGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.026 * S], [0.022 * S, 0.052 * S],
    [0.018 * S, 0.052 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const secGlassGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0, 0.007 * S]], 12);
  for (const [sIdx, sx] of [-1, 1].entries()) {
    const slx = sx * 0.046 * S;
    const sly = L.bodyCenterY - 0.038 * S;
    const secLens = makeMesh(`turret_aux_lens_${sIdx + 1}`, secLensGeo, matDark);
    secLens.rotation.x = Math.PI * 0.5;
    secLens.position.set(slx, sly, lensBaseZ);
    animGroup.add(secLens);

    const secGlass = makeMesh(`turret_aux_glass_${sIdx + 1}`, secGlassGeo, matLensGlass, false);
    secGlass.rotation.x = Math.PI * 0.5;
    secGlass.position.set(slx, sly, lensBaseZ + 0.044 * S);
    animGroup.add(secGlass);
  }
  secLensGeo.dispose();
  secGlassGeo.dispose();

  // Optional Front Matte Box & 15mm Support Rails
  let frontSlotZ = lensBaseZ + L.lensLen + 0.010 * S;
  if (hasMatteBoxAndReels) {
    const railClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, smooth));
    const railClamp = makeMesh('lens_rail_clamp', railClampGeo, matTrim);
    railClamp.position.set(0, L.bodyBotY + 0.016 * S, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(railClamp);
    railClampGeo.dispose();

    const railEndZ = lensBaseZ + L.lensLen + 0.075 * S;
    for (const [rIdx, sx] of [-1, 1].entries()) {
      makeStrutBetween(
        `support_rail_${rIdx + 1}`,
        [sx * 0.048 * S, L.bodyBotY + 0.016 * S, L.bodyD * 0.5 - 0.010 * S],
        [sx * 0.048 * S, L.bodyBotY + 0.016 * S, railEndZ],
        [0.008 * S, 0.008 * S],
        matTrim,
        { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const mbZ = lensBaseZ + L.lensLen + 0.038 * S;
    const mbBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.056 * S, 0.026 * S, 0.006 * S, 1, 2.8));
    const mbBridge = makeMesh('matte_box_rail_bridge', mbBridgeGeo, matDark);
    mbBridge.position.set(0, L.bodyBotY + 0.048 * S, mbZ - 0.012 * S);
    animGroup.add(mbBridge);
    mbBridgeGeo.dispose();

    const mbGeo = makeRecessedPanel(0.175 * S, 0.132 * S, 0.076 * S, 0.016 * S, 0.058 * S, 0.010 * S, { upAxis: '+z' });
    const matteBox = markNamedPart(makeMesh('cinema_matte_box', mbGeo, matDark));
    matteBox.position.set(0, primaryLensY, mbZ);
    animGroup.add(matteBox);
    mbGeo.dispose();

    const flagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.088 * S, 0], [0.088 * S, 0], [0.098 * S, 0.078 * S], [-0.098 * S, 0.078 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const frenchFlag = markNamedPart(makeMesh('matte_box_french_flag', flagGeo, matDark));
    frenchFlag.position.set(0, primaryLensY + 0.064 * S, mbZ + 0.030 * S);
    frenchFlag.rotation.x = 0.58;
    animGroup.add(frenchFlag);
    flagGeo.dispose();

    const ffKnobGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.028 * S, 0.012 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const ffKnob = makeMesh('follow_focus_knob', ffKnobGeo, matBrass);
    ffKnob.rotation.z = -Math.PI * 0.5;
    ffKnob.position.set(0.064 * S, L.bodyBotY + 0.024 * S, lensBaseZ + 0.066 * S);
    animGroup.add(ffKnob);
    ffKnobGeo.dispose();

    frontSlotZ = mbZ + 0.044 * S;
  }

  // ---- 4. Hinged Top Deck Lid + Tally Beacon + Optional Dual 35mm Film Magazines ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.02, L.lidThick, L.bodyD * 1.02, 0.012 * S, 2, smooth));
  const lidDeck = markNamedPart(makeMesh('camera_top_lid', lidDeckGeo, matBody));
  lidDeck.position.set(0, L.lidThick * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidDeck);
  lidDeckGeo.dispose();

  // Front Tally Light Beacon (Localized <= 10% Emissive Focal Affordance)
  const tallyBaseGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const tallyBase = makeMesh('tally_beacon_base', tallyBaseGeo, matBrass);
  tallyBase.position.set(0, L.lidThick - 0.004 * S, L.bodyD - 0.036 * S);
  lidOffset.add(tallyBase);
  tallyBaseGeo.dispose();

  const tallyDomeGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.012 * S], [0.012 * S, 0.024 * S], [0, 0.028 * S]
  ], 14);
  const tallyDome = markNamedPart(makeMesh('tally_rec_beacon', tallyDomeGeo, matTally, false));
  tallyDome.position.set(0, L.lidThick + 0.008 * S, L.bodyD - 0.036 * S);
  lidOffset.add(tallyDome);
  tallyDomeGeo.dispose();

  let topStackY = L.lidThick;
  if (hasMatteBoxAndReels) {
    // Magazine Pedestal Throat bridging top lid cleanly into both film drums
    const throatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.reelW * 1.08, 0.068 * S, L.reelOffsetZ * 1.95, 0.012 * S, 2, smooth));
    const magThroat = markNamedPart(makeMesh('magazine_throat_bridge', throatGeo, matDark));
    magThroat.position.set(0, L.lidThick + 0.028 * S, L.bodyD * 0.5 - 0.015 * S);
    lidOffset.add(magThroat);
    throatGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, -L.reelW * 0.5], [L.rReel, -L.reelW * 0.5], [L.rReel * 1.03, -L.reelW * 0.42],
      [L.rReel * 1.03, L.reelW * 0.42], [L.rReel, L.reelW * 0.5], [0, L.reelW * 0.5]
    ], 24);
    const flangeGeo = makeLatheProfile([
      [0, -0.007 * S], [L.rReel * 0.84, -0.007 * S], [L.rReel * 0.86, 0],
      [L.rReel * 0.84, 0.007 * S], [0, 0.007 * S]
    ], 20);
    const reelSpokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.rReel * 1.56, 0.020 * S, 0.004 * S, 1, 2.8));
    const reelCapGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);

    const reelSpecs = [
      { name: 'reel_front_pivot', tag: 'front', z: L.bodyD * 0.5 - 0.015 * S + L.reelOffsetZ },
      { name: 'reel_rear_pivot', tag: 'rear', z: L.bodyD * 0.5 - 0.015 * S - L.reelOffsetZ }
    ];

    for (const rs of reelSpecs) {
      const drum = markNamedPart(makeMesh(`film_magazine_drum_${rs.tag}`, drumGeo, matBody));
      drum.rotation.z = Math.PI * 0.5;
      drum.position.set(0, L.reelCenterLocalY, rs.z);
      lidOffset.add(drum);

      const reelPivot = markNamedPart(mountPivotAtLocal(rs.name, lidOffset, [0, L.reelCenterLocalY, rs.z], {
        role: 'film_reel_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'x' }
      }));

      for (const sx of [-1, 1]) {
        const flange = makeMesh(`film_reel_flange_${rs.tag}_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        flange.rotation.z = Math.PI * 0.5;
        flange.position.set(sx * (L.reelW * 0.5 + 0.006 * S), 0, 0);
        reelPivot.add(flange);

        for (let k = 0; k < 3; k++) {
          const spoke = makeMesh(`film_reel_spoke_${rs.tag}_${sx > 0 ? 'l' : 'r'}_${k + 1}`, reelSpokeGeo, matBrass);
          spoke.position.set(sx * (L.reelW * 0.5 + 0.011 * S), 0, 0);
          spoke.rotation.x = (k * Math.PI) / 3;
          reelPivot.add(spoke);
        }

        const cap = makeMesh(`film_reel_cap_${rs.tag}_${sx > 0 ? 'l' : 'r'}`, reelCapGeo, matDark);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sx * (L.reelW * 0.5 + 0.010 * S), 0, 0);
        reelPivot.add(cap);
      }
    }
    drumGeo.dispose();
    flangeGeo.dispose();
    reelSpokeGeo.dispose();
    reelCapGeo.dispose();

    // Top Bridge Cold-Shoe between the two film magazines
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.8));
    const coldShoe = makeMesh('magazine_cold_shoe', shoeGeo, matBrass);
    coldShoe.position.set(0, L.lidThick + 0.068 * S, L.bodyD * 0.5 - 0.015 * S);
    lidOffset.add(coldShoe);
    shoeGeo.dispose();
    topStackY = L.lidThick + 0.079 * S;
  } else {
    // Compact Carry Handle when magazines are omitted
    const topHandleGeo = makeTaperedTube([
      [0, L.lidThick - 0.004 * S, L.bodyD * 0.24],
      [0, L.lidThick + 0.058 * S, L.bodyD * 0.30],
      [0, L.lidThick + 0.062 * S, L.bodyD * 0.64],
      [0, L.lidThick - 0.004 * S, L.bodyD * 0.70]
    ], 0.014 * S, 18, 10, { profile: 'strap', aspect: 1.4, normalHint: [1, 0, 0] });
    const topHandle = markNamedPart(makeMesh('camera_top_carry_handle', topHandleGeo, matDark));
    lidOffset.add(topHandle);
    topHandleGeo.dispose();
    topStackY = L.lidThick + 0.072 * S;
  }

  // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topStackY, L.bodyD * 0.5 - 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, primaryLensY, frontSlotZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(tripodGroup, {
    name: 'col_camera_tripod',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bodyMesh, lidDeck], {
    name: 'col_camera_head',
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