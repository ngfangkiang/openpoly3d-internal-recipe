// Asset: tall_drums | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted tall conga percussion rig with stave lathe shells, chrome tuning hardware, tripod stand, and optional cowbell tray.

export const meta = {
  id: 'tall_drums',
  name: 'Tall Conga Drums',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'stage_fixture', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'drums', 'conga', 'percussion', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Accessory tray surface for resting sticks, shakers, or small stage props',
    top_stack: 'Primary conga drumhead center for rhythm VFX or mallet impact anchoring'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunburst_oak',
      options: ['sunburst_oak', 'crimson_lacquer', 'ebony_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.95,
      max: 1.30,
      step: 0.05
    },
    drumCount: {
      type: 'select',
      group: 'structure',
      default: 'duo',
      options: ['duo', 'trio']
    },
    hasCowbellRig: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunburst Oak Duo',
      values: { colorway: 'sunburst_oak', accentColor: '', drumHeight: 1.12, drumCount: 'duo', hasCowbellRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Duo',
      values: { colorway: 'ebony_chrome', accentColor: '', drumHeight: 0.95, drumCount: 'duo', hasCowbellRig: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Trio',
      values: { colorway: 'crimson_lacquer', accentColor: '', drumHeight: 1.25, drumCount: 'trio', hasCowbellRig: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Stage Night Trio',
      values: { colorway: 'ebony_chrome', accentColor: '#00E5FF', drumHeight: 1.15, drumCount: 'trio', hasCowbellRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Concert Trio',
      values: { colorway: 'crimson_lacquer', accentColor: '#FF9E2C', drumHeight: 1.05, drumCount: 'trio', hasCowbellRig: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_drum_throne',
    'studio_mic_stand',
    'stage_wedge_monitor',
    'acoustic_guitar_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunburst_oak', 'crimson_lacquer', 'ebony_chrome'], 'sunburst_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.95, 1.30, 1.12);
  const drumCount = pick(options.drumCount, ['duo', 'trio'], 'duo');
  const hasCowbellRig = options.hasCowbellRig !== undefined ? Boolean(options.hasCowbellRig) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, drumCount, hasCowbellRig, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sunburst_oak:    { wood: '#A46331', band: '#5B3418', head: '#E8D5B5', chrome: '#C6D0DA', brass: '#D4A24C', rubber: '#2B3038', bell: '#3A414A', glow: '#FF9E2C' },
    crimson_lacquer: { wood: '#9E2A36', band: '#4D181E', head: '#EDE0C8', chrome: '#CFD8E2', brass: '#E0B152', rubber: '#262A30', bell: '#2E343D', glow: '#FF3B6B' },
    ebony_chrome:    { wood: '#353A44', band: '#6B7482', head: '#E2D6C2', chrome: '#D2DCE6', brass: '#B8C4D0', rubber: '#1F2329', bell: '#2A3038', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunburst_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const isTrio = drumCount === 'trio';
  const topY = drumHeight * S;
  const shellH = 0.72 * S;
  const shellBotY = Math.max(0.22 * S, topY - shellH);
  const cradleY = shellBotY + shellH * 0.44;
  const tripodSpread = 0.34 * S;
  const legAttachY = 0.25 * S;
  const rColumn = 0.024 * S;
  const rBellyL = 0.175 * S;
  const rBellyR = 0.158 * S;
  const rBellyC = 0.145 * S;
  const drumXL = -0.225 * S;
  const drumXR = 0.210 * S;
  const drumZF = 0.075 * S;
  const drumZC = -0.255 * S;
  const trayX = 0.0;
  const trayY = topY - 0.14 * S;
  const trayZ = -0.02 * S;

  const L = strictLayout({
    S, topY, shellH, shellBotY, cradleY, tripodSpread, legAttachY, rColumn,
    rBellyL, rBellyR, rBellyC, drumXL, drumXR, drumZF, drumZC,
    trayX, trayY, trayZ, isTrio: isTrio ? 1 : 0, hasCowbellRig: hasCowbellRig ? 1 : 0
  });

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.54, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBand = makeMat('mat_drum_band', 'wood_natural', {
    color: pal.band, roughness: 0.62, metalness: 0.04
  });
  const matHead = makeMat('mat_drum_head', 'organic_skin', {
    color: pal.head, roughness: 0.82, metalness: 0.01, microKind: 'leather'
  });
  const matChrome = makeMat('mat_drum_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBell = makeMat('mat_drum_cowbell', 'metal_hardware', {
    color: pal.bell, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunburst_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_band) matByName.mat_drum_band.color.set(p.band);
    if (matByName.mat_drum_head) matByName.mat_drum_head.color.set(p.head);
    if (matByName.mat_drum_chrome) matByName.mat_drum_chrome.color.set(p.chrome);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_cowbell) matByName.mat_drum_cowbell.color.set(p.bell);
    if (matByName.mat_stage_glow) {
      matByName.mat_stage_glow.color.set(g);
      setDayEmissive(matByName.mat_stage_glow, g, 0.18);
      setNightEmissive(matByName.mat_stage_glow, g, 1.45);
    }
  });

  const matHeadDecal = makeCanvasDecal('mat_drum_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    grad.addColorStop(0, '#F6EAD2');
    grad.addColorStop(0.55, '#E4CFA8');
    grad.addColorStop(0.88, '#C9AA7A');
    grad.addColorStop(1, '#A68352');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(110, 74, 38, 0.35)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(110, 74, 38, 0.22)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.01, clipCircle: true });

  const matBadgeDecal = makeCanvasDecal('mat_drum_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E4BE';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE PRO', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.38 });

  const segLathe = lodSeg(18, 12);

  // 1. Heavy-Duty Chrome Tripod Stage Stand
  const colTopY = L.cradleY + 0.09 * S;
  const colGeo = makeLatheProfile([
    [0, 0.055 * S], [L.rColumn * 1.15, 0.055 * S], [L.rColumn * 1.15, L.legAttachY],
    [L.rColumn * 0.95, L.legAttachY + 0.02 * S], [L.rColumn * 0.95, colTopY], [0, colTopY]
  ], lodSeg(14, 10));
  const standCol = markNamedPart(makeMesh('stand_center_column', colGeo, matChrome));
  animGroup.add(standCol);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rColumn * 1.65, -0.028 * S], [L.rColumn * 1.75, 0],
    [L.rColumn * 1.65, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(14, 10));
  const collarLow = markNamedPart(makeMesh('stand_collar_lower', collarGeo, matRubber));
  collarLow.position.set(0, L.legAttachY, 0);
  const collarMid = markNamedPart(makeMesh('stand_collar_upper', collarGeo, matChrome));
  collarMid.position.set(0, L.cradleY, 0);
  animGroup.add(collarLow, collarMid);
  collarGeo.dispose();

  // Rear tension hand-knob on center collar (Back 3/4 detail)
  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.024 * S], [0.026 * S, 0.028 * S],
    [0.028 * S, 0.042 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(10, 8));
  const rearKnob = makeMesh('stand_rear_lock_knob', knobGeo, matRubber);
  rearKnob.rotation.x = -Math.PI * 0.5;
  rearKnob.position.set(0, L.cradleY, -L.rColumn * 1.55);
  animGroup.add(rearKnob);
  knobGeo.dispose();

  // Base stage LED accent puck under center column
  const puckGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.078 * S, 0.018 * S], [0.068 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(16, 10));
  const basePuck = markNamedPart(makeMesh('stand_base_puck', puckGeo, matRubber));
  animGroup.add(basePuck);
  puckGeo.dispose();

  const ledRing = makeMesh('stand_stage_led_ring', new THREE.TorusGeometry(0.064 * S, 0.008 * S, 8, lodSeg(18, 12)), matGlow, false);
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, 0.036 * S, 0);
  animGroup.add(ledRing);

  const footGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.016 * S], [0.020 * S, 0.034 * S], [0, 0.034 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 3; i++) {
    const ang = Math.PI * 0.5 + (i * Math.PI * 2) / 3;
    const fx = Math.cos(ang) * L.tripodSpread;
    const fz = Math.sin(ang) * L.tripodSpread;
    makeStrutBetween(`stand_tripod_leg_${i + 1}`, [0, L.legAttachY, 0], [fx, 0.022 * S, fz], 0.014 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween(`stand_tripod_brace_${i + 1}`, [0, 0.08 * S, 0], [fx * 0.62, L.legAttachY * 0.42, fz * 0.62], 0.009 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
    const foot = makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Helper to build each sculpted Conga Drum + Cradle Arm + 6 Tuning Lugs
  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const lugRodGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.145 * S, 6);
  const lugNutGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.016 * S, 6);

  const buildCongaDrum = (cfg) => {
    const { tag, x, z, yBot, height, rBot, rBelly, rHead, tiltX, tiltZ, isPrimary } = cfg;

    // Support arm from stand center collar to drum cradle
    makeStrutBetween(`stand_arm_${tag}`, [0, L.cradleY, 0], [x, L.cradleY, z], 0.014 * S, matChrome, { parent: animGroup, embed: 0.018 * S });

    const drumGrp = new THREE.Group();
    drumGrp.name = `conga_drum_${tag}_group`;
    drumGrp.position.set(x, yBot, z);
    drumGrp.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(drumGrp);

    // Sculpted stave barrel shell (watertight lathe)
    const shellPts = [
      [0, 0.015 * S],
      [rBot, 0.015 * S],
      [rBot * 1.08, height * 0.16],
      [rBelly * 0.92, height * 0.36],
      [rBelly, height * 0.60],
      [rBelly * 0.97, height * 0.78],
      [rHead * 1.03, height * 0.93],
      [rHead, height - 0.012 * S],
      [0, height - 0.012 * S]
    ];
    const shellGeo = makeLatheProfile(shellPts, segLathe);
    const shellMesh = markNamedPart(makeMesh(`drum_shell_${tag}`, shellGeo, matWood));
    drumGrp.add(shellMesh);
    shellGeo.dispose();

    // Contrasting inlaid stave belly band (stepped +0.006*S proud to avoid Z-fighting)
    const bandGeo = makeLatheProfile([
      [0, height * 0.54],
      [rBelly + 0.006 * S, height * 0.54],
      [rBelly + 0.007 * S, height * 0.63],
      [0, height * 0.63]
    ], segLathe);
    const bandMesh = makeMesh(`drum_belly_band_${tag}`, bandGeo, matBand);
    drumGrp.add(bandMesh);
    bandGeo.dispose();

    // Brass pinstripe rings framing the belly band
    for (const [ri, ry] of [[1, height * 0.535], [2, height * 0.635]]) {
      const stripe = makeMesh(`drum_stripe_${tag}_${ri}`, new THREE.TorusGeometry(rBelly + 0.004 * S, 0.0045 * S, 6, segLathe), matBrass);
      stripe.rotation.x = Math.PI * 0.5;
      stripe.position.set(0, ry, 0);
      drumGrp.add(stripe);
    }

    // Cradle clamping collar around drum waist
    const cradleLocalY = L.cradleY - yBot;
    const rAtCradle = rBelly * 0.96;
    const cradleRing = makeMesh(`drum_cradle_ring_${tag}`, new THREE.TorusGeometry(rAtCradle + 0.010 * S, 0.012 * S, 8, segLathe), matRubber);
    cradleRing.rotation.x = Math.PI * 0.5;
    cradleRing.position.set(0, cradleLocalY, 0);
    drumGrp.add(cradleRing);

    // Bottom rubber floor-guard collar
    const botGuard = makeMesh(`drum_bottom_guard_${tag}`, new THREE.TorusGeometry(rBot + 0.004 * S, 0.014 * S, 8, segLathe), matRubber);
    botGuard.rotation.x = Math.PI * 0.5;
    botGuard.position.set(0, 0.016 * S, 0);
    drumGrp.add(botGuard);

    // Taut rawhide drumhead cap (closed watertight lathe)
    const headGeo = makeLatheProfile([
      [0, height - 0.022 * S],
      [rHead * 0.99, height - 0.022 * S],
      [rHead * 0.99, height - 0.004 * S],
      [rHead * 0.94, height],
      [0, height]
    ], segLathe);
    const headMesh = markNamedPart(makeMesh(`drum_head_${tag}`, headGeo, matHead));
    drumGrp.add(headMesh);
    headGeo.dispose();

    // Circular rawhide tonal decal on drumhead top
    const decalDiam = rHead * 2 * 0.86;
    mountSurfaceDecal(`drum_head_skin_${tag}`, headMesh, matHeadDecal, [decalDiam, decalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: drumGrp
    });

    // Front maker badge decal on primary drum belly
    if (isPrimary) {
      mountSurfaceDecal(`drum_front_badge_${tag}`, shellMesh, matBadgeDecal, [0.11 * S, 0.052 * S], {
        face: '+z',
        offsetUV: [0, 0.02 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: drumGrp
      });
    }

    // Comfort-curve chrome tension hoop
    const hoopMesh = markNamedPart(makeMesh(`drum_hoop_${tag}`, new THREE.TorusGeometry(rHead + 0.011 * S, 0.014 * S, 8, segLathe), matChrome));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, height - 0.008 * S, 0);
    drumGrp.add(hoopMesh);

    // 6 Chrome tuning lugs, tension rods & hex nuts around perimeter
    const lugCount = 6;
    for (let li = 0; li < lugCount; li++) {
      const a = (li * Math.PI * 2) / lugCount + Math.PI / 6;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rPlate = rBelly * 0.985 + 0.004 * S;
      const lugPlate = makeMesh(`drum_lug_plate_${tag}_${li + 1}`, lugPlateGeo, matChrome);
      lugPlate.position.set(ca * rPlate, height * 0.77, sa * rPlate);
      lugPlate.rotation.y = -a + Math.PI * 0.5;
      drumGrp.add(lugPlate);

      const rRod = rHead + 0.018 * S;
      const lugRod = makeMesh(`drum_lug_rod_${tag}_${li + 1}`, lugRodGeo, matBrass);
      lugRod.position.set(ca * rRod, height * 0.86, sa * rRod);
      drumGrp.add(lugRod);

      const lugNut = makeMesh(`drum_lug_nut_${tag}_${li + 1}`, lugNutGeo, matChrome);
      lugNut.position.set(ca * rRod, height - 0.004 * S, sa * rRod);
      drumGrp.add(lugNut);
    }

    return drumGrp;
  };

  buildCongaDrum({
    tag: 'tumba_l', x: L.drumXL, z: L.drumZF, yBot: L.shellBotY,
    height: L.shellH, rBot: 0.108 * S, rBelly: L.rBellyL, rHead: 0.148 * S,
    tiltX: 0.055, tiltZ: -0.04, isPrimary: true
  });

  buildCongaDrum({
    tag: 'conga_r', x: L.drumXR, z: L.drumZF, yBot: L.shellBotY + 0.015 * S,
    height: L.shellH - 0.015 * S, rBot: 0.098 * S, rBelly: L.rBellyR, rHead: 0.134 * S,
    tiltX: 0.055, tiltZ: 0.04, isPrimary: false
  });

  if (isTrio) {
    buildCongaDrum({
      tag: 'quinto_c', x: 0, z: L.drumZC, yBot: L.shellBotY + 0.045 * S,
      height: L.shellH - 0.015 * S, rBot: 0.090 * S, rBelly: L.rBellyC, rHead: 0.122 * S,
      tiltX: 0.075, tiltZ: 0, isPrimary: false
    });
  }

  lugPlateGeo.dispose();
  lugRodGeo.dispose();
  lugNutGeo.dispose();

  // 3. Optional Center Cowbell + Percussion Mallet Tray Rig
  if (hasCowbellRig) {
    const postTopY = L.topY + 0.04 * S;
    makeStrutBetween('cowbell_riser_post', [0, colTopY - 0.02 * S, 0], [0, postTopY, 0.01 * S], 0.011 * S, matChrome, { parent: animGroup, embed: 0.015 * S });

    // Sculpted trapezoidal cowbell mounted at top of center post
    const bellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0.072 * S], [0.036 * S, 0.072 * S], [0.052 * S, -0.072 * S], [-0.052 * S, -0.072 * S]],
      0.046 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ));
    const cowbell = markNamedPart(makeMesh('stage_cowbell', bellGeo, matBell));
    cowbell.position.set(0, postTopY + 0.012 * S, 0.068 * S);
    cowbell.rotation.set(0.22, 0, 0);
    animGroup.add(cowbell);
    bellGeo.dispose();

    const bellClamp = makeMesh('cowbell_clamp_nut', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matBrass);
    bellClamp.position.set(0, postTopY + 0.018 * S, 0.008 * S);
    animGroup.add(bellClamp);

    // Compact rear accessory tray for wooden claves / mallets
    const trayZOff = isTrio ? -0.04 * S : -0.14 * S;
    makeStrutBetween('accessory_tray_arm', [0, L.trayY - 0.02 * S, 0], [0, L.trayY - 0.01 * S, trayZOff], 0.009 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
    const trayMesh = markNamedPart(makeMesh('stage_accessory_tray', makeRoundedBox(0.18 * S, 0.018 * S, 0.11 * S, 0.006 * S, 2, 2.4), matRubber));
    trayMesh.position.set(L.trayX, L.trayY, trayZOff);
    animGroup.add(trayMesh);

    // Pair of wooden claves resting on the tray with subtle organic micro-tilt
    const claveGeo = makeLatheProfile([
      [0, -0.078 * S], [0.010 * S, -0.074 * S], [0.011 * S, 0],
      [0.010 * S, 0.074 * S], [0, 0.078 * S]
    ], lodSeg(10, 8));
    for (const [ci, cz] of [[1, -0.018 * S], [2, 0.018 * S]]) {
      const clave = makeMesh(`stage_clave_${ci}`, claveGeo, matBrass);
      clave.rotation.set(0, (rand() - 0.5) * 0.16, Math.PI * 0.5);
      clave.position.set(L.trayX, L.trayY + 0.019 * S, trayZOff + cz);
      animGroup.add(clave);
    }
    claveGeo.dispose();
  }

  addSocket('top_stack', animGroup, [L.drumXL, L.shellBotY + L.shellH + 0.01 * S, L.drumZF], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('tabletop_center', animGroup, [L.trayX, L.trayY + 0.015 * S, isTrio ? -0.04 * S : -0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tall_drums_main',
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