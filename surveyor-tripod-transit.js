// Asset: surveyor_tripod_transit | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Panning alidade (turret_yaw_pivot) + tilting optical telescope (barrel_pitch_pivot) on twin-stile surveyor tripod.

export const meta = {
  id: 'surveyor_tripod_transit',
  name: 'Surveyor Tripod Transit',
  pack: 'construction',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_machinery', 'surveying_instrument', 'customizable_colorway'],
  sceneTags: ['construction', 'surveyor', 'tripod', 'transit', 'theodolite', 'machinery', 'optics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical objective lens axis for laser rangefinder beam VFX',
    port_a: 'Side data-collector port on the alidade housing',
    port_b: 'Under-head tripod hook for hanging plumb weight or external battery pack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'survey_orange', 'classic_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLaserTargeter: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Total Station',
      values: {
        colorway: 'safety_yellow',
        accentColor: '',
        tripodHeight: 1.30,
        hasCarryHandle: true,
        hasLaserTargeter: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Level',
      values: {
        colorway: 'survey_orange',
        accentColor: '',
        tripodHeight: 1.05,
        hasCarryHandle: false,
        hasLaserTargeter: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Tall Site Survey Rig',
      values: {
        colorway: 'survey_orange',
        accentColor: '',
        tripodHeight: 1.55,
        hasCarryHandle: true,
        hasLaserTargeter: true,
        nightMode: false,
        scale: 1.18
      }
    },
    night_or_state: {
      label: 'Night Laser Survey Station',
      values: {
        colorway: 'safety_yellow',
        accentColor: '#00E5FF',
        tripodHeight: 1.35,
        hasCarryHandle: true,
        hasLaserTargeter: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Classic Brass Theodolite',
      values: {
        colorway: 'classic_brass',
        accentColor: '#FF9E2C',
        tripodHeight: 1.25,
        hasCarryHandle: true,
        hasLaserTargeter: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'surveyor_prism_rod',
    'construction_safety_cone',
    'portable_site_generator',
    'blueprint_field_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'survey_orange', 'classic_brass'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 1.05, 1.55, 1.30);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const hasLaserTargeter = options.hasLaserTargeter !== undefined ? Boolean(options.hasLaserTargeter) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasCarryHandle, hasLaserTargeter, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    safety_yellow: { body: '#E8B528', leg: '#C98A3A', metal: '#B8C4D0', dark: '#2E333B', glass: '#7ED4F7', glow: '#3FB950' },
    survey_orange: { body: '#E56A28', leg: '#D9A74A', metal: '#C4CED8', dark: '#282D35', glass: '#6EC8F5', glow: '#00E5FF' },
    classic_brass: { body: '#C9963B', leg: '#7E4D28', metal: '#DFB35C', dark: '#3A2D24', glass: '#8FD3F4', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const headY = tripodHeight * S;
  const headThick = 0.036 * S;
  const rHead = 0.108 * S;
  const rFoot = 0.43 * S;
  const footH = 0.032 * S;
  const clampFrac = 0.46;
  const tribrachBotY = headY + headThick * 0.5;
  const tribrachH = 0.088 * S;
  const yawPivotY = tribrachBotY + tribrachH + 0.012 * S;
  const rDrum = 0.086 * S;
  const deckH = 0.052 * S;
  const stdX = 0.084 * S;
  const stdW = 0.044 * S;
  const stdH = 0.225 * S;
  const stdD = 0.084 * S;
  const trunnionLocalY = deckH + 0.148 * S;
  const rBarrel = 0.038 * S;
  const lensFrontZ = (hasCarryHandle ? 0.188 : 0.152) * S;

  const L = strictLayout({
    S,
    headY,
    headThick,
    rHead,
    rFoot,
    footH,
    clampFrac,
    tribrachBotY,
    tribrachH,
    yawPivotY,
    rDrum,
    deckH,
    stdX,
    stdW,
    stdH,
    stdD,
    trunnionLocalY,
    rBarrel,
    lensFrontZ,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_transit_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.18,
    hdrMetalness: 0.38,
    microKind: 'panel_lines'
  });
  const matLeg = makeMat('mat_tripod_leg', 'wood_natural', {
    color: pal.leg,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_transit_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matDrum = makeMat('mat_transit_drum', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoAxis: 'radial_y'
  });
  const matVernierX = makeMat('mat_transit_vernier_x', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoAxis: 'radial_x'
  });
  const matDark = makeMat('mat_transit_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_transit_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const matGlow = makeMat('mat_transit_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLcd = makeCanvasDecal('mat_transit_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14231E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38584E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B8F2D0';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('HZ 142.18', 28, 72, w - 56);
    ctx2d.fillText('V   89.54', 28, 128, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 40px monospace';
    ctx2d.fillText('HD 48.25m', 28, 186, w - 56);
    ctx2d.fillStyle = '#7AA896';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('EDM READY  LVL OK', 28, 228, w - 56);
  }, {
    width: 384,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.10 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matDial = makeCanvasDecal('mat_transit_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#EAE6DC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const inner = i % 3 === 0 ? rad * 0.68 : rad * 0.78;
      ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0°', cx, cy - rad * 0.34, 80);
    ctx2d.fillText('90', cx + rad * 0.44, cy + 12, 64);
    ctx2d.fillText('180', cx, cy + rad * 0.52, 80);
    ctx2d.fillText('270', cx - rad * 0.44, cy + 12, 64);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_transit_body) matByName.mat_transit_body.color.set(p.body);
    if (matByName.mat_tripod_leg) matByName.mat_tripod_leg.color.set(p.leg);
    if (matByName.mat_transit_metal) matByName.mat_transit_metal.color.set(p.metal);
    if (matByName.mat_transit_drum) matByName.mat_transit_drum.color.set(p.metal);
    if (matByName.mat_transit_vernier_x) matByName.mat_transit_vernier_x.color.set(p.metal);
    if (matByName.mat_transit_dark) matByName.mat_transit_dark.color.set(p.dark);
    if (matByName.mat_transit_glass) matByName.mat_transit_glass.color.set(p.glass);
    if (matByName.mat_transit_glow) {
      matByName.mat_transit_glow.color.set(g);
      setDayEmissive(matByName.mat_transit_glow, g, 0.28);
      setNightEmissive(matByName.mat_transit_glow, g, 1.55);
    }
    if (matByName.mat_transit_lcd) {
      setDayEmissive(matByName.mat_transit_lcd, g, 0.18);
      setNightEmissive(matByName.mat_transit_lcd, g, 1.10);
    }
  });

  const tripodGroup = makeGroup('tripod_stand_group');
  animGroup.add(tripodGroup);

  const triHeadPts = [];
  for (let i = 0; i < 3; i++) {
    const a = Math.PI + (i * Math.PI * 2) / 3;
    triHeadPts.push([Math.sin(a) * L.rHead, Math.cos(a) * L.rHead]);
  }
  const headPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triHeadPts, L.headThick, 0.008 * S, {
    axis: 'y',
    cornerRadius: 0.032 * S,
    bevelSegments: 2
  }));
  const headPlate = markNamedPart(makeMesh('tripod_head_plate', headPlateGeo, matDark));
  headPlate.position.set(0, L.headY, 0);
  tripodGroup.add(headPlate);
  headPlateGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.034 * S, -0.022 * S],
    [0.042 * S, -0.008 * S],
    [0.042 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const headCollar = makeMesh('tripod_head_collar', collarGeo, matMetal);
  headCollar.position.set(0, L.headY - 0.012 * S, 0);
  tripodGroup.add(headCollar);
  collarGeo.dispose();

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.046 * S, 0.008 * S, 1, 2.5));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.056 * S, 0.046 * S, 0.009 * S, 2, 2.5));
  const latchGeo = makeRoundedBox(0.018 * S, 0.042 * S, 0.034 * S, 0.005 * S, 1, 2.5);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.footH, 0.064 * S, 0.009 * S, 1, 2.4));
  const spurGeo = makeRoundedBox(0.046 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const ux = Math.sin(ang);
    const uz = Math.cos(ang);
    const tx = Math.cos(ang);
    const tz = -Math.sin(ang);

    const topX = ux * (L.rHead * 0.78);
    const topZ = uz * (L.rHead * 0.78);
    const topY = L.headY - 0.016 * S;

    const botX = ux * L.rFoot;
    const botZ = uz * L.rFoot;
    const botY = L.footH * 0.80;

    const midX = topX + (botX - topX) * L.clampFrac;
    const midY = topY + (botY - topY) * L.clampFrac;
    const midZ = topZ + (botZ - topZ) * L.clampFrac;

    const bracket = makeMesh(`tripod_hinge_${i + 1}`, bracketGeo, matMetal);
    bracket.position.set(topX, topY, topZ);
    bracket.rotation.y = ang;
    tripodGroup.add(bracket);

    for (const sgn of [-1, 1]) {
      const stileOff = 0.024 * S * sgn;
      const pTop = [topX + tx * stileOff, topY, topZ + tz * stileOff];
      const pMid = [midX + tx * (stileOff * 0.82), midY, midZ + tz * (stileOff * 0.82)];
      makeStrutBetween(
        `tripod_leg_${i + 1}_stile_${sgn > 0 ? 'l' : 'r'}`,
        pTop,
        pMid,
        [0.013 * S, 0.012 * S],
        matLeg,
        { embed: 0.016 * S, radialSeg: 8, parent: tripodGroup }
      );
    }

    makeStrutBetween(
      `tripod_leg_${i + 1}_lower`,
      [midX, midY + 0.025 * S, midZ],
      [botX, botY, botZ],
      [0.016 * S, 0.013 * S],
      matMetal,
      { embed: 0.018 * S, radialSeg: 8, parent: tripodGroup }
    );

    const dx = botX - topX;
    const dy = botY - topY;
    const dz = botZ - topZ;
    const legPitch = Math.atan2(Math.hypot(dx, dz), -dy);

    const clampMesh = makeMesh(`tripod_clamp_${i + 1}`, clampGeo, matDark);
    clampMesh.position.set(midX, midY, midZ);
    clampMesh.rotation.order = 'YXZ';
    clampMesh.rotation.y = ang;
    clampMesh.rotation.x = legPitch;
    tripodGroup.add(clampMesh);

    const latch = makeMesh(`tripod_clamp_latch_${i + 1}`, latchGeo, matBody);
    latch.position.set(midX + tx * 0.044 * S, midY, midZ + tz * 0.044 * S);
    latch.rotation.order = 'YXZ';
    latch.rotation.y = ang;
    latch.rotation.x = legPitch;
    tripodGroup.add(latch);

    const foot = makeMesh(`tripod_foot_${i + 1}`, footPadGeo, matDark);
    foot.position.set(botX, L.footH * 0.5, botZ);
    foot.rotation.y = ang;
    tripodGroup.add(foot);

    const spur = makeMesh(`tripod_spur_${i + 1}`, spurGeo, matMetal);
    spur.position.set(botX + ux * 0.028 * S, L.footH + 0.012 * S, botZ + uz * 0.028 * S);
    spur.rotation.y = ang;
    tripodGroup.add(spur);

    const bolt = makeMesh(`tripod_hinge_bolt_${i + 1}`, boltGeo, matBody);
    bolt.position.set(topX + ux * 0.024 * S, topY, topZ + uz * 0.024 * S);
    tripodGroup.add(bolt);
  }
  bracketGeo.dispose();
  clampGeo.dispose();
  latchGeo.dispose();
  footPadGeo.dispose();
  spurGeo.dispose();
  boltGeo.dispose();

  if (hasCarryHandle) {
    const bobTopY = L.headY - 0.028 * S;
    const bobBotY = L.headY - 0.28 * S;
    makeStrutBetween('tripod_plumb_cord', [0, bobTopY, 0], [0, bobBotY, 0], 0.003 * S, matDark, {
      embed: 0.008 * S, radialSeg: 6, parent: tripodGroup
    });
    const bobGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.018 * S, -0.012 * S],
      [0.020 * S, 0.008 * S],
      [0.010 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    const plumbBob = markNamedPart(makeMesh('tripod_plumb_bob', bobGeo, matMetal));
    plumbBob.position.set(0, bobBotY, 0);
    tripodGroup.add(plumbBob);
    bobGeo.dispose();
  }

  const triBasePts = [];
  for (let i = 0; i < 3; i++) {
    const a = Math.PI + (i * Math.PI * 2) / 3;
    triBasePts.push([Math.sin(a) * (L.rHead * 0.90), Math.cos(a) * (L.rHead * 0.90)]);
  }
  const triPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triBasePts, 0.022 * S, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.024 * S,
    bevelSegments: 2
  }));
  const triLower = markNamedPart(makeMesh('tribrach_lower_plate', triPlateGeo, matDark));
  triLower.position.set(0, L.tribrachBotY + 0.010 * S, 0);
  animGroup.add(triLower);

  const triUpper = markNamedPart(makeMesh('tribrach_upper_plate', triPlateGeo, matBody));
  triUpper.position.set(0, L.tribrachBotY + L.tribrachH - 0.010 * S, 0);
  animGroup.add(triUpper);
  triPlateGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.016 * S],
    [0.023 * S, 0.018 * S],
    [0.023 * S, 0.048 * S],
    [0.010 * S, 0.050 * S],
    [0.010 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 12);
  for (let i = 0; i < 3; i++) {
    const a = Math.PI + (i * Math.PI * 2) / 3;
    const screw = makeMesh(`tribrach_level_screw_${i + 1}`, thumbGeo, matDark);
    screw.position.set(Math.sin(a) * (L.rHead * 0.64), L.tribrachBotY + 0.008 * S, Math.cos(a) * (L.rHead * 0.64));
    animGroup.add(screw);
  }
  thumbGeo.dispose();

  const centerPostGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, L.tribrachH + 0.012 * S],
    [0, L.tribrachH + 0.012 * S]
  ], 14);
  const triPost = makeMesh('tribrach_center_post', centerPostGeo, matMetal);
  triPost.position.set(0, L.tribrachBotY + 0.004 * S, 0);
  animGroup.add(triPost);
  centerPostGeo.dispose();

  const bubbleRing = makeMesh('tribrach_bubble_bezel', new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 14), matMetal);
  bubbleRing.rotation.x = Math.PI * 0.5;
  bubbleRing.position.set(0, L.tribrachBotY + L.tribrachH + 0.003 * S, 0.058 * S);
  animGroup.add(bubbleRing);
  const bubbleDome = makeMesh('tribrach_bubble_vial', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
  bubbleDome.scale.set(1, 0.45, 1);
  bubbleDome.position.set(0, L.tribrachBotY + L.tribrachH + 0.003 * S, 0.058 * S);
  animGroup.add(bubbleDome);

  const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const drumGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rDrum * 0.94, -0.012 * S],
    [L.rDrum, 0.002 * S],
    [L.rDrum, 0.036 * S],
    [L.rDrum * 0.90, 0.048 * S],
    [0, 0.048 * S]
  ], 18);
  const baseDrum = markNamedPart(makeMesh('alidade_azimuth_drum', drumGeo, matDrum));
  turretYaw.add(baseDrum);
  drumGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stdX * 2 + L.stdW, L.deckH, 0.118 * S, 0.012 * S, 2, L.smoothness));
  const alidadeDeck = markNamedPart(makeMesh('alidade_bridge_deck', deckGeo, matBody));
  alidadeDeck.position.set(0, 0.044 * S + L.deckH * 0.5, 0);
  turretYaw.add(alidadeDeck);
  deckGeo.dispose();

  const lcdBezelGeo = makeRecessedPanel(0.108 * S, 0.068 * S, 0.022 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const lcdBezelBack = markNamedPart(makeMesh('alidade_lcd_bezel_back', lcdBezelGeo, matDark));
  lcdBezelBack.position.set(0, 0.064 * S, -0.056 * S);
  turretYaw.add(lcdBezelBack);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('alidade_lcd_screen_back', lcdBezelBack, matLcd, [0.084 * S, 0.048 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.002 * S,
    parent: turretYaw
  });

  const frontPanelGeo = makeRecessedPanel(0.096 * S, 0.054 * S, 0.018 * S, 0.009 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' });
  const frontPanel = makeMesh('alidade_front_plate', frontPanelGeo, matDark);
  frontPanel.position.set(0, 0.066 * S, 0.056 * S);
  turretYaw.add(frontPanel);
  frontPanelGeo.dispose();

  mountSurfaceDecal('alidade_lcd_screen_front', frontPanel, matLcd, [0.074 * S, 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.002 * S,
    parent: turretYaw
  });

  const stdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stdW, L.stdH, L.stdD, 0.012 * S, {
    segments: 2,
    smoothness: L.smoothness,
    taper: 0.84,
    taperAnchor: 'bottom'
  }));
  const stdL = markNamedPart(makeMesh('alidade_standard_l', stdGeo, matBody));
  stdL.position.set(L.stdX, L.deckH + 0.032 * S + L.stdH * 0.5, 0);
  const stdR = markNamedPart(makeMesh('alidade_standard_r', stdGeo, matBody));
  stdR.position.set(-L.stdX, L.deckH + 0.032 * S + L.stdH * 0.5, 0);
  turretYaw.add(stdL, stdR);
  stdGeo.dispose();

  const dialDrumGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.052 * S, -0.018 * S],
    [0.056 * S, -0.006 * S],
    [0.056 * S, 0.016 * S],
    [0.048 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  dialDrumGeo.rotateZ(Math.PI * 0.5);
  const dialDrum = markNamedPart(makeMesh('alidade_vertical_circle', dialDrumGeo, matVernierX));
  dialDrum.position.set(-L.stdX - L.stdW * 0.48, L.trunnionLocalY, 0);
  turretYaw.add(dialDrum);
  dialDrumGeo.dispose();

  mountSurfaceDecal('alidade_vertical_dial_face', dialDrum, matDial, [0.084 * S, 0.084 * S], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: turretYaw
  });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.012 * S],
    [0.019 * S, 0.014 * S],
    [0.019 * S, 0.034 * S],
    [0.014 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 12);
  const tangentKnobYaw = makeMesh('alidade_yaw_tangent_knob', knobGeo, matDark);
  tangentKnobYaw.rotation.z = Math.PI * 0.5;
  tangentKnobYaw.position.set(-L.stdX - L.stdW * 0.35, L.deckH + 0.062 * S, 0.024 * S);
  const tangentKnobPitch = makeMesh('alidade_pitch_tangent_knob', knobGeo, matDark);
  tangentKnobPitch.rotation.z = Math.PI * 0.5;
  tangentKnobPitch.position.set(-L.stdX - L.stdW * 0.35, L.trunnionLocalY - 0.064 * S, -0.018 * S);
  turretYaw.add(tangentKnobYaw, tangentKnobPitch);
  knobGeo.dispose();

  if (hasCarryHandle) {
    const handleTopY = L.deckH + L.stdH + 0.088 * S;
    const handlePts = [
      [-L.stdX, L.deckH + L.stdH + 0.012 * S, 0],
      [-L.stdX * 0.92, handleTopY - 0.010 * S, 0],
      [0, handleTopY, 0],
      [L.stdX * 0.92, handleTopY - 0.010 * S, 0],
      [L.stdX, L.deckH + L.stdH + 0.012 * S, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.015 * S, 18, 10, {
      profile: 'd_trim',
      normalHint: [0, 1, 0]
    }));
    const carryHandle = markNamedPart(makeMesh('alidade_carry_handle', handleGeo, matBody));
    turretYaw.add(carryHandle);
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.5);
    const handleGrip = makeMesh('alidade_handle_grip', gripGeo, matDark);
    handleGrip.position.set(0, handleTopY + 0.002 * S, 0);
    turretYaw.add(handleGrip);
    gripGeo.dispose();
  }

  if (hasLaserTargeter) {
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.115 * S, 0.068 * S, 0.008 * S, 2, 2.45));
    const battPack = markNamedPart(makeMesh('alidade_battery_pack', battGeo, matDark));
    battPack.position.set(L.stdX + L.stdW * 0.5 + 0.014 * S, L.deckH + 0.125 * S, -0.004 * S);
    turretYaw.add(battPack);
    battGeo.dispose();

    const battLatch = makeMesh('alidade_battery_latch', makeRoundedBox(0.014 * S, 0.026 * S, 0.032 * S, 0.004 * S, 1, 2.5), matMetal);
    battLatch.position.set(L.stdX + L.stdW * 0.5 + 0.034 * S, L.deckH + 0.158 * S, -0.004 * S);
    turretYaw.add(battLatch);

    const statusLed = makeMesh('alidade_status_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
    statusLed.position.set(L.stdX + L.stdW * 0.5 + 0.034 * S, L.deckH + 0.102 * S, 0.018 * S);
    turretYaw.add(statusLed);
  }

  const portCollarGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.018 * S],
    [0.010 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10);
  portCollarGeo.rotateZ(-Math.PI * 0.5);
  const dataPort = makeMesh('alidade_data_port', portCollarGeo, matMetal);
  dataPort.position.set(L.stdX + L.stdW * 0.45, L.deckH + 0.056 * S, 0.020 * S);
  turretYaw.add(dataPort);
  portCollarGeo.dispose();

  const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));

  const axleGeo = makeLatheProfile([
    [0, -L.stdX],
    [0.018 * S, -L.stdX],
    [0.024 * S, -0.055 * S],
    [0.024 * S, 0.055 * S],
    [0.018 * S, L.stdX],
    [0, L.stdX]
  ], 14);
  axleGeo.rotateZ(Math.PI * 0.5);
  const trunnionAxle = markNamedPart(makeMesh('transit_trunnion_axle', axleGeo, matMetal));
  barrelPitch.add(trunnionAxle);
  axleGeo.dispose();

  const scopeGeo = makeLatheProfile([
    [0, -0.152 * S],
    [0.018 * S, -0.152 * S],
    [0.022 * S, -0.132 * S],
    [0.022 * S, -0.106 * S],
    [0.030 * S, -0.098 * S],
    [0.030 * S, -0.068 * S],
    [L.rBarrel, -0.054 * S],
    [L.rBarrel, 0.062 * S],
    [L.rBarrel * 1.18, 0.088 * S],
    [L.rBarrel * 1.18, 0.146 * S],
    [L.rBarrel * 1.06, 0.152 * S],
    [0, 0.152 * S]
  ], 20);
  scopeGeo.rotateX(Math.PI * 0.5);
  const scopeTube = markNamedPart(makeMesh('transit_telescope_barrel', scopeGeo, matBody));
  barrelPitch.add(scopeTube);
  scopeGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, -0.094 * S],
    [0.034 * S, -0.094 * S],
    [0.034 * S, -0.070 * S],
    [0, -0.070 * S]
  ], 16);
  focusRingGeo.rotateX(Math.PI * 0.5);
  const focusRing = makeMesh('transit_focus_ring', focusRingGeo, matDark);
  barrelPitch.add(focusRing);
  focusRingGeo.dispose();

  const bezelFrontGeo = new THREE.TorusGeometry(L.rBarrel * 1.12, 0.007 * S, 8, 18);
  const bezelFront = makeMesh('transit_objective_bezel', bezelFrontGeo, matDark);
  bezelFront.position.set(0, 0, 0.150 * S);
  barrelPitch.add(bezelFront);
  bezelFrontGeo.dispose();

  const lensFrontGeo = new THREE.SphereGeometry(L.rBarrel * 1.04, 16, 10);
  lensFrontGeo.scale(1, 1, 0.24);
  const lensFront = markNamedPart(makeMesh('transit_objective_lens', lensFrontGeo, matGlass, false));
  lensFront.position.set(0, 0, 0.148 * S);
  barrelPitch.add(lensFront);
  lensFrontGeo.dispose();

  const lensRearGeo = new THREE.SphereGeometry(0.016 * S, 12, 8);
  lensRearGeo.scale(1, 1, 0.28);
  const lensRear = makeMesh('transit_eyepiece_lens', lensRearGeo, matGlass, false);
  lensRear.position.set(0, 0, -0.151 * S);
  barrelPitch.add(lensRear);
  lensRearGeo.dispose();

  const sightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.044 * S, 0.004 * S, 1, 2.5));
  const topSight = makeMesh('transit_peep_sight', sightGeo, matDark);
  topSight.position.set(0, L.rBarrel + 0.012 * S, 0.012 * S);
  barrelPitch.add(topSight);
  sightGeo.dispose();

  if (hasCarryHandle) {
    const hoodGeo = makeLatheProfile([
      [L.rBarrel * 1.12, 0.140 * S],
      [L.rBarrel * 1.22, 0.144 * S],
      [L.rBarrel * 1.22, 0.188 * S],
      [L.rBarrel * 1.10, 0.188 * S],
      [L.rBarrel * 1.10, 0.148 * S]
    ], 18);
    hoodGeo.rotateX(Math.PI * 0.5);
    const sunshadeHood = markNamedPart(makeMesh('transit_sunshade_hood', hoodGeo, matDark));
    barrelPitch.add(sunshadeHood);
    hoodGeo.dispose();
  }

  if (hasLaserTargeter) {
    const laserPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.105 * S, 0.008 * S, 2, 2.5));
    const laserPod = markNamedPart(makeMesh('transit_laser_pod', laserPodGeo, matDark));
    laserPod.position.set(0, -L.rBarrel - 0.012 * S, 0.042 * S);
    barrelPitch.add(laserPod);
    laserPodGeo.dispose();

    const laserDiode = makeMesh('transit_laser_diode', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
    laserDiode.scale.set(1, 1, 0.45);
    laserDiode.position.set(0, -L.rBarrel - 0.012 * S, 0.096 * S);
    barrelPitch.add(laserDiode);
  }

  addSocket('turret_muzzle', barrelPitch, [0, 0, L.lensFrontZ], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('port_a', turretYaw, [L.stdX + L.stdW * 0.5 + 0.022 * S, L.deckH + 0.056 * S, 0.020 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0, L.headY - 0.034 * S, 0], [Math.PI, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(tripodGroup, {
    name: 'col_tripod_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(turretYaw, {
    name: 'col_transit_head',
    type: 'box',
    parentNode: turretYaw,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}