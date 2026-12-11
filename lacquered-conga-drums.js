// Asset: lacquered_conga_drums | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted Afro-Cuban lacquered stave conga drums on a double-braced chrome tripod stand
// with comfort-curve hoops, 6-lug tension hardware, rawhide head decals, and optional percussion rack.

export const meta = {
  id: 'lacquered_conga_drums',
  name: 'Lacquered Conga Drums',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'musical_instrument', 'stage_equipment', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'conga', 'drums', 'percussion', 'lacquer', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary stage playing zone center above the conga pair for rhythm VFX or small props',
    slot_1: 'Quinto drumhead center for strike impact VFX or resting mallets',
    slot_2: 'Conga drumhead center for strike impact VFX or resting mallets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_sunburst',
      options: ['crimson_sunburst', 'amber_honey', 'midnight_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.85,
      max: 1.15,
      step: 0.05
    },
    drumCount: {
      type: 'select',
      group: 'structure',
      default: 'pair',
      options: ['pair', 'trio']
    },
    hasAccessoryRack: {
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
      label: 'Crimson Sunburst Pair',
      values: { colorway: 'crimson_sunburst', accentColor: '', drumHeight: 1.00, drumCount: 'pair', hasAccessoryRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Honey Pair',
      values: { colorway: 'amber_honey', accentColor: '', drumHeight: 0.88, drumCount: 'pair', hasAccessoryRack: false, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Stage Trio',
      values: { colorway: 'crimson_sunburst', accentColor: '', drumHeight: 1.12, drumCount: 'trio', hasAccessoryRack: true, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Midnight Stage Trio',
      values: { colorway: 'midnight_ebony', accentColor: '#00E5FF', drumHeight: 1.00, drumCount: 'trio', hasAccessoryRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Acoustic Trio',
      values: { colorway: 'amber_honey', accentColor: '#FF9E2C', drumHeight: 0.95, drumCount: 'trio', hasAccessoryRack: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_bongo_stand',
    'brass_cowbell_rack',
    'vintage_stage_mic',
    'wooden_cajon_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_sunburst', 'amber_honey', 'midnight_ebony'], 'crimson_sunburst');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.85, 1.15, 1.00);
  const drumCount = pick(options.drumCount, ['pair', 'trio'], 'pair');
  const hasAccessoryRack = options.hasAccessoryRack !== undefined ? Boolean(options.hasAccessoryRack) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, drumCount, hasAccessoryRack, nightMode, scale: S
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
    crimson_sunburst: { lacquer: '#9E2228', woodTrim: '#C98A4B', chrome: '#C6D0DC', brass: '#D8A64A', head: '#EADAC0', rubber: '#262A30', glow: '#FF9E2C' },
    amber_honey:      { lacquer: '#B86924', woodTrim: '#6E3F1C', chrome: '#C2CCD8', brass: '#E0B24C', head: '#EFE2CB', rubber: '#2B2D32', glow: '#FFB833' },
    midnight_ebony:   { lacquer: '#2A2F3D', woodTrim: '#8E5C32', chrome: '#B8C4D2', brass: '#D4A24C', head: '#E6D8C2', rubber: '#1E2127', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_sunburst;
  const glowHex = resolveHex(accentColor, pal.glow);

  const isTrio = drumCount === 'trio';
  const playH = drumHeight * S;
  const shellH = 0.68 * S;
  const shellBotY = Math.max(0.16 * S, playH - shellH);
  const standTopY = shellBotY + shellH * 0.56;
  const legSpreadR = (isTrio ? 0.42 : 0.34) * S;
  const legHubY = 0.24 * S;
  const lowerHubY = 0.065 * S;
  const rColLower = 0.024 * S;
  const rColUpper = 0.018 * S;
  const rFootPad = 0.032 * S;

  const L = strictLayout({
    S,
    isTrio,
    playH,
    shellH,
    shellBotY,
    standTopY,
    legSpreadR,
    legHubY,
    lowerHubY,
    rColLower,
    rColUpper,
    rFootPad
  });

  const matLacquer = makeMat('mat_conga_lacquer', 'primary_surface', {
    color: pal.lacquer,
    roughness: 0.26,
    metalness: 0.06,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    hdrClearcoat: 0.92,
    hdrClearcoatRoughness: 0.10,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodTrim = makeMat('mat_conga_wood_trim', 'wood_natural', {
    color: pal.woodTrim,
    roughness: 0.72,
    metalness: 0.02
  });
  const matHead = makeMat('mat_conga_head', 'organic_skin', {
    color: pal.head,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'leather'
  });
  const matChrome = makeMat('mat_conga_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_conga_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_conga_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_conga_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_sunburst;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_conga_lacquer) matByName.mat_conga_lacquer.color.set(p.lacquer);
    if (matByName.mat_conga_wood_trim) matByName.mat_conga_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_conga_chrome) matByName.mat_conga_chrome.color.set(p.chrome);
    if (matByName.mat_conga_brass) matByName.mat_conga_brass.color.set(p.brass);
    if (matByName.mat_conga_head) matByName.mat_conga_head.color.set(p.head);
    if (matByName.mat_conga_rubber) matByName.mat_conga_rubber.color.set(p.rubber);
    if (matByName.mat_conga_glow) {
      matByName.mat_conga_glow.color.set(gHex);
      setDayEmissive(matByName.mat_conga_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_conga_glow, gHex, 1.45);
    }
  });

  const matHeadDecal = makeCanvasDecal('mat_conga_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, 'rgba(242, 226, 198, 0.42)');
    grad.addColorStop(0.75, 'rgba(216, 190, 152, 0.30)');
    grad.addColorStop(1, 'rgba(168, 134, 94, 0.55)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(110, 74, 38, 0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(128, 86, 44, 0.55)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(84, 52, 24, 0.85)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO', cx, cy - 6, rad * 0.56);
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('ARTISAN', cx, cy + 12, rad * 0.54);
  }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.0 });

  const matBadgeDecal = makeCanvasDecal('mat_conga_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2CA66';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO PRO', w * 0.5, h * 0.44, w - 26);
    ctx2d.fillStyle = '#D89A48';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('LATIN SERIES', w * 0.5, h * 0.74, w - 28);
  }, { width: 192, height: 96, roughness: 0.30, metalness: 0.32 });

  // ---- 1. Central Heavy-Duty Chrome Tripod Stand ----
  const standGroup = markNamedPart(makeGroup('conga_tripod_stand'));
  animGroup.add(standGroup);

  const colSeg = lodSeg(16, 12);
  const colGeo = makeLatheProfile([
    [0, L.lowerHubY - 0.015 * S],
    [L.rColLower * 1.15, L.lowerHubY - 0.015 * S],
    [L.rColLower * 1.15, L.lowerHubY + 0.045 * S],
    [L.rColLower, L.lowerHubY + 0.055 * S],
    [L.rColLower, L.standTopY * 0.62],
    [L.rColLower * 1.38, L.standTopY * 0.62],
    [L.rColLower * 1.38, L.standTopY * 0.69],
    [L.rColUpper, L.standTopY * 0.70],
    [L.rColUpper, L.standTopY + 0.04 * S],
    [0, L.standTopY + 0.04 * S]
  ], colSeg);
  const colMesh = markNamedPart(makeMesh('stand_center_column', colGeo, matChrome));
  standGroup.add(colMesh);
  colGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, L.lowerHubY - 0.02 * S],
    [0.052 * S, L.lowerHubY - 0.02 * S],
    [0.056 * S, L.lowerHubY + 0.015 * S],
    [0.048 * S, L.lowerHubY + 0.04 * S],
    [0, L.lowerHubY + 0.04 * S]
  ], colSeg);
  const lowerCollar = makeMesh('stand_lower_hub', lowerCollarGeo, matRubber);
  standGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.058 * S, 0.008 * S, 8, lodSeg(20, 14));
  const ledRing = markNamedPart(makeMesh('stand_stage_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.lowerHubY + 0.012 * S, 0);
  standGroup.add(ledRing);
  ledRingGeo.dispose();

  const midCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.088 * S, 0.014 * S, 1, 2.6));
  const midCollar = makeMesh('stand_leg_collar', midCollarGeo, matChrome);
  midCollar.position.set(0, L.legHubY, 0);
  standGroup.add(midCollar);
  midCollarGeo.dispose();

  const topYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.11 * S, 0.016 * S, 2, 2.5));
  const topYoke = markNamedPart(makeMesh('stand_upper_yoke', topYokeGeo, matChrome));
  topYoke.position.set(0, L.standTopY, 0);
  standGroup.add(topYoke);
  topYokeGeo.dispose();

  const lockKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const lockKnob = makeMesh('stand_height_wingnut', lockKnobGeo, matBrass);
  lockKnob.position.set(0, L.standTopY * 0.655, -L.rColLower * 1.9);
  standGroup.add(lockKnob);

  // Rear tuning wrench & cable clip holder on -Z face of column for back-3/4 detail
  const rearClip = makeMesh('stand_rear_wrench_clip', makeRoundedBox(0.042 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.6), matRubber);
  rearClip.position.set(0, L.standTopY * 0.44, -L.rColLower - 0.014 * S);
  const wrenchShaft = makeMesh('stand_tuning_wrench_shaft', makeRoundedBox(0.014 * S, 0.11 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
  wrenchShaft.position.set(0, L.standTopY * 0.44, -L.rColLower - 0.028 * S);
  const wrenchHandle = makeMesh('stand_tuning_wrench_tbar', makeRoundedBox(0.078 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.6), matBrass);
  wrenchHandle.position.set(0, L.standTopY * 0.44 + 0.055 * S, -L.rColLower - 0.028 * S);
  standGroup.add(rearClip, wrenchShaft, wrenchHandle);
  lockKnobGeo.dispose();

  // 3 Splayed double-braced tripod legs (120 deg apart: rear -Z, front-left, front-right)
  const footGeo = makeRoundedBox(L.rFootPad * 1.9, 0.036 * S, L.rFootPad * 2.2, 0.010 * S, 1, 2.4);
  for (let li = 0; li < 3; li++) {
    const ang = Math.PI + (li * Math.PI * 2) / 3;
    const fx = Math.sin(ang) * L.legSpreadR;
    const fz = Math.cos(ang) * L.legSpreadR;
    const midX = fx * 0.56;
    const midZ = fz * 0.56;
    const midY = L.legHubY * 0.48;

    makeStrutBetween(`stand_tripod_leg_${li + 1}`, [0, L.legHubY, 0], [fx, 0.020 * S, fz], 0.015 * S, matChrome, {
      parent: standGroup, embed: 0.018 * S, radialSeg: 8
    });
    makeStrutBetween(`stand_tripod_brace_${li + 1}`, [0, L.lowerHubY + 0.01 * S, 0], [midX, midY, midZ], 0.011 * S, matChrome, {
      parent: standGroup, embed: 0.016 * S, radialSeg: 8
    });

    const foot = makeMesh(`stand_rubber_foot_${li + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0.018 * S, fz);
    foot.rotation.y = ang;
    standGroup.add(foot);
  }
  footGeo.dispose();

  // ---- 2. Conga Drums (Quinto, Conga, and optional Tumba) ----
  const drumSpecs = isTrio
    ? [
        { key: 'quinto', x: -0.42 * S, z: 0.06 * S, rTop: 0.138 * S, rBelly: 0.170 * S, rBot: 0.106 * S, tiltZ: 0.04, yaw: 0.18 },
        { key: 'conga',  x:  0.00 * S, z: -0.16 * S, rTop: 0.152 * S, rBelly: 0.186 * S, rBot: 0.115 * S, tiltZ: 0.0,  yaw: 0.0 },
        { key: 'tumba',  x:  0.44 * S, z: 0.08 * S, rTop: 0.166 * S, rBelly: 0.202 * S, rBot: 0.124 * S, tiltZ: -0.04, yaw: -0.18 }
      ]
    : [
        { key: 'quinto', x: -0.225 * S, z: 0.02 * S, rTop: 0.140 * S, rBelly: 0.172 * S, rBot: 0.108 * S, tiltZ: 0.035, yaw: 0.12 },
        { key: 'conga',  x:  0.235 * S, z: 0.02 * S, rTop: 0.156 * S, rBelly: 0.192 * S, rBot: 0.118 * S, tiltZ: -0.035, yaw: -0.12 }
      ];

  const shellSeg = lodSeg(24, 16);
  const bandSeg = lodSeg(22, 14);
  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.062 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const lugNutGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.020 * S, 6);
  const mountBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.072 * S, 0.046 * S, 0.008 * S, 1, 2.6));
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.6));

  const headWorldTargets = [];

  for (const [dIdx, ds] of drumSpecs.entries()) {
    const drumGroup = markNamedPart(makeGroup(`conga_${ds.key}_assembly`));
    drumGroup.position.set(ds.x, L.shellBotY, ds.z);
    drumGroup.rotation.set(0.03, ds.yaw, ds.tiltZ);
    animGroup.add(drumGroup);

    const h = L.shellH;
    const shellGeo = makeLatheProfile([
      [0, 0],
      [ds.rBot * 0.94, 0],
      [ds.rBot, h * 0.04],
      [ds.rBot + (ds.rBelly - ds.rBot) * 0.42, h * 0.24],
      [ds.rBelly * 0.96, h * 0.46],
      [ds.rBelly, h * 0.64],
      [ds.rBelly * 0.96, h * 0.78],
      [ds.rTop * 1.03, h * 0.92],
      [ds.rTop, h * 0.985],
      [ds.rTop * 0.93, h * 0.985],
      [0, h * 0.955]
    ], shellSeg);
    const shellMesh = markNamedPart(makeMesh(`conga_${ds.key}_shell`, shellGeo, matLacquer));
    drumGroup.add(shellMesh);
    shellGeo.dispose();

    // Natural rawhide drumhead seated cleanly at top
    const headGeo = makeLatheProfile([
      [0, h * 0.965],
      [ds.rTop * 0.96, h * 0.965],
      [ds.rTop * 0.97, h * 1.004],
      [ds.rTop * 0.90, h * 1.012],
      [ds.rTop * 0.45, h * 1.016],
      [0, h * 1.018]
    ], lodSeg(20, 14));
    const headMesh = markNamedPart(makeMesh(`conga_${ds.key}_head`, headGeo, matHead));
    drumGroup.add(headMesh);
    headGeo.dispose();

    const decalDiam = ds.rTop * 1.66;
    mountSurfaceDecal(`conga_${ds.key}_head_stamp`, headMesh, matHeadDecal, [decalDiam, decalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: drumGroup
    });

    // Comfort-curve chrome rim / counterhoop
    const rimGeo = new THREE.TorusGeometry(ds.rTop + 0.006 * S, 0.015 * S, 8, bandSeg);
    const rimMesh = markNamedPart(makeMesh(`conga_${ds.key}_rim`, rimGeo, matChrome));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, h * 0.992, 0);
    drumGroup.add(rimMesh);
    rimGeo.dispose();

    // Decorative belly inlay bands (wood + brass accent)
    const upperBandGeo = new THREE.TorusGeometry(ds.rBelly + 0.003 * S, 0.007 * S, 6, bandSeg);
    const upperBand = makeMesh(`conga_${ds.key}_band_upper`, upperBandGeo, matBrass);
    upperBand.rotation.x = Math.PI * 0.5;
    upperBand.position.set(0, h * 0.67, 0);
    drumGroup.add(upperBand);
    upperBandGeo.dispose();

    const lowerBandGeo = new THREE.TorusGeometry(ds.rBelly * 0.985 + 0.003 * S, 0.008 * S, 6, bandSeg);
    const lowerBand = makeMesh(`conga_${ds.key}_band_lower`, lowerBandGeo, matWoodTrim);
    lowerBand.rotation.x = Math.PI * 0.5;
    lowerBand.position.set(0, h * 0.57, 0);
    drumGroup.add(lowerBand);
    lowerBandGeo.dispose();

    // Bottom rubber bumper ring
    const bumperGeo = new THREE.TorusGeometry(ds.rBot + 0.002 * S, 0.012 * S, 6, bandSeg);
    const bumper = makeMesh(`conga_${ds.key}_bottom_bumper`, bumperGeo, matRubber);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(0, 0.016 * S, 0);
    drumGroup.add(bumper);
    bumperGeo.dispose();

    // 6-Lug Chrome Tension Hardware around perimeter
    const lugCount = 6;
    for (let k = 0; k < lugCount; k++) {
      const a = (k * Math.PI * 2) / lugCount + Math.PI / 6;
      const sa = Math.sin(a);
      const ca = Math.cos(a);
      const rPlate = ds.rBelly * 0.96 + 0.004 * S;
      const rRodTop = ds.rTop + 0.017 * S;

      const plate = makeMesh(`conga_${ds.key}_lug_plate_${k + 1}`, lugPlateGeo, matChrome);
      plate.position.set(sa * rPlate, h * 0.77, ca * rPlate);
      plate.rotation.y = a;
      drumGroup.add(plate);

      makeStrutBetween(
        `conga_${ds.key}_tension_rod_${k + 1}`,
        [sa * (rPlate + 0.008 * S), h * 0.75, ca * (rPlate + 0.008 * S)],
        [sa * rRodTop, h * 0.995, ca * rRodTop],
        0.0045 * S,
        matChrome,
        { parent: drumGroup, embed: 0.008 * S, radialSeg: 6 }
      );

      const nut = makeMesh(`conga_${ds.key}_lug_nut_${k + 1}`, lugNutGeo, matBrass);
      nut.position.set(sa * (rPlate + 0.008 * S), h * 0.728, ca * (rPlate + 0.008 * S));
      drumGroup.add(nut);
    }

    // Front brass maker badge plaque on +Z belly
    const badgePlate = makeMesh(`conga_${ds.key}_badge_plate`, badgePlateGeo, matBrass);
    badgePlate.position.set(0, h * 0.62, ds.rBelly + 0.004 * S);
    drumGroup.add(badgePlate);
    mountSurfaceDecal(`conga_${ds.key}_badge_decal`, badgePlate, matBadgeDecal, [0.082 * S, 0.038 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: drumGroup
    });

    // Bridge arm from central stand upper yoke into this drum's inner side bracket
    const toCenterLen = Math.hypot(ds.x, ds.z);
    const dirX = toCenterLen > 1e-4 ? -ds.x / toCenterLen : 0;
    const dirZ = toCenterLen > 1e-4 ? -ds.z / toCenterLen : 1;
    const bracketWorldX = ds.x + dirX * (ds.rBelly * 0.94);
    const bracketWorldZ = ds.z + dirZ * (ds.rBelly * 0.94);
    const bracketWorldY = L.standTopY;

    const mountBracket = makeMesh(`conga_${ds.key}_mount_bracket`, mountBracketGeo, matRubber);
    mountBracket.position.set(bracketWorldX, bracketWorldY, bracketWorldZ);
    mountBracket.rotation.y = Math.atan2(dirX, dirZ);
    standGroup.add(mountBracket);

    makeStrutBetween(
      `stand_cradle_arm_${dIdx + 1}`,
      [0, L.standTopY, 0],
      [bracketWorldX, bracketWorldY, bracketWorldZ],
      0.016 * S,
      matChrome,
      { parent: standGroup, embed: 0.022 * S, radialSeg: 8 }
    );

    headWorldTargets.push([ds.x, L.shellBotY + h * 1.02, ds.z]);
  }

  lugPlateGeo.dispose();
  lugNutGeo.dispose();
  mountBracketGeo.dispose();
  badgePlateGeo.dispose();

  // ---- 3. Optional Stage Percussion Accessory Rack (Cowbell + Woodblock + Claves) ----
  if (hasAccessoryRack) {
    const rackGroup = markNamedPart(makeGroup('conga_accessory_rack'));
    animGroup.add(rackGroup);

    const postX = 0;
    const postZ = isTrio ? 0.24 * S : 0.22 * S;
    const postY = L.standTopY + 0.18 * S;

    makeStrutBetween('rack_support_arm', [0, L.standTopY, 0], [postX, L.standTopY, postZ], 0.011 * S, matChrome, {
      parent: rackGroup, embed: 0.018 * S, radialSeg: 8
    });
    makeStrutBetween('rack_upright_post', [postX, L.standTopY - 0.01 * S, postZ], [postX, postY, postZ], 0.010 * S, matChrome, {
      parent: rackGroup, embed: 0.016 * S, radialSeg: 8
    });
    makeStrutBetween('rack_crossbar', [postX - 0.11 * S, postY, postZ], [postX + 0.11 * S, postY, postZ], 0.009 * S, matChrome, {
      parent: rackGroup, embed: 0.012 * S, radialSeg: 8
    });

    const rackClamp = makeMesh('rack_center_clamp', makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.6), matRubber);
    rackClamp.position.set(postX, postY, postZ);
    rackGroup.add(rackClamp);

    // Sculpted Afro-Cuban Cowbell on left side of crossbar
    const cowbellPts = [
      [-0.024 * S, 0.068 * S],
      [ 0.024 * S, 0.068 * S],
      [ 0.044 * S, -0.068 * S],
      [-0.044 * S, -0.068 * S]
    ];
    const cowbellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cowbellPts, 0.056 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const cowbell = markNamedPart(makeMesh('rack_cowbell', cowbellGeo, matBrass));
    cowbell.position.set(postX - 0.085 * S, postY + 0.015 * S, postZ + 0.028 * S);
    cowbell.rotation.set(0.32, 0.15, -0.12);
    rackGroup.add(cowbell);
    cowbellGeo.dispose();

    // Slotted Hardwood Woodblock on right side of crossbar
    const woodblockGeo = makeRecessedPanel(0.115 * S, 0.044 * S, 0.056 * S, 0.010 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' });
    const woodblock = markNamedPart(makeMesh('rack_woodblock', woodblockGeo, matWoodTrim));
    woodblock.position.set(postX + 0.085 * S, postY + 0.012 * S, postZ + 0.016 * S);
    woodblock.rotation.set(-0.18, -0.14, 0.06);
    rackGroup.add(woodblock);
    woodblockGeo.dispose();

    // Pair of Clave sticks clipped under the crossbar
    const claveGeo = makeRoundedBox(0.16 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.6);
    for (const [ci, czOff] of [[-0.014 * S], [0.014 * S]].map((v, i) => [i, v[0]])) {
      const clave = makeMesh(`rack_clave_stick_${ci + 1}`, claveGeo, matWoodTrim);
      clave.position.set(postX, postY - 0.028 * S, postZ + czOff);
      clave.rotation.y = ci === 0 ? 0.06 : -0.06;
      rackGroup.add(clave);
    }
    claveGeo.dispose();
  }

  // ---- 4. Standard Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.playH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  if (headWorldTargets[0]) {
    addSocket('slot_1', animGroup, headWorldTargets[0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_impact']
    });
  }
  if (headWorldTargets[1]) {
    addSocket('slot_2', animGroup, headWorldTargets[1], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_impact']
    });
  }

  addAutoCollider(standGroup, {
    name: 'col_conga_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_conga_drums_envelope',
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