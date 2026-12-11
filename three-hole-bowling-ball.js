// Asset: three_hole_bowling_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 3-hole bowling ball with carved urethane finger/thumb sockets, pro track band, and optional display cup.
// Zeroed ball_roll_pivot at sphere center for true rolling physics and cosmic night-mode glow accents.

export const meta = {
  id: 'three_hole_bowling_ball',
  name: 'Three-Hole Bowling Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rollable_ball', 'display_prop', 'customizable_colorway'],
  sceneTags: ['bowling', 'sports', 'arcade', 'minigame', 'ball', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    grip_center: 'Center of bowling ball for hand carry, lane launch, or trail VFX attachment',
    top_stack: 'Crown surface of bowling ball for status icons or glow VFX',
    front_entry: 'Front floor contact point for lane impact or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cosmic_cobalt',
      options: ['cosmic_cobalt', 'cherry_strike', 'toxic_emerald', 'retro_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.21,
      min: 0.16,
      max: 0.28,
      step: 0.01
    },
    hasDisplayCup: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasProBand: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cosmic Cobalt Pro',
      values: { colorway: 'cosmic_cobalt', accentColor: '', ballRadius: 0.21, hasDisplayCup: true, hasProBand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cherry House Ball',
      values: { colorway: 'cherry_strike', accentColor: '', ballRadius: 0.16, hasDisplayCup: false, hasProBand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Trophy 16-LB Ball',
      values: { colorway: 'retro_gold', accentColor: '', ballRadius: 0.28, hasDisplayCup: true, hasProBand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cosmic Glow Bowling',
      values: { colorway: 'cosmic_cobalt', accentColor: '#00E5FF', ballRadius: 0.22, hasDisplayCup: true, hasProBand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lane-Ready Toxic Strike',
      values: { colorway: 'toxic_emerald', accentColor: '#FF9E2C', ballRadius: 0.24, hasDisplayCup: false, hasProBand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'classic_bowling_pin',
    'bowling_ball_return_rack',
    'arcade_bowling_lane_segment',
    'retro_bowling_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeImplicitBlob, makeLatheProfile, makeRoundedBox,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cosmic_cobalt', 'cherry_strike', 'toxic_emerald', 'retro_gold'], 'cosmic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballRadius = clamp(options.ballRadius, 0.16, 0.28, 0.21);
  const hasDisplayCup = options.hasDisplayCup !== undefined ? Boolean(options.hasDisplayCup) : true;
  const hasProBand = options.hasProBand !== undefined ? Boolean(options.hasProBand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballRadius, hasDisplayCup, hasProBand, nightMode, scale: scaleVal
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
    cosmic_cobalt: { shell: '#1D4ED8', swirl: '#EEF5FB', insert: '#00B8D9', metal: '#D4A24C', cup: '#2B303A', glow: '#00E5FF', bore: '#12151C' },
    cherry_strike: { shell: '#C92A3E', swirl: '#FFF6E5', insert: '#F4D35E', metal: '#E6B84C', cup: '#3D2E28', glow: '#FF9E2C', bore: '#1A1114' },
    toxic_emerald: { shell: '#1D8A56', swirl: '#D9F99D', insert: '#2E333B', metal: '#B8C4D0', cup: '#323A44', glow: '#3BFF8C', bore: '#111A15' },
    retro_gold:    { shell: '#262B36', swirl: '#D4A24C', insert: '#C93B4B', metal: '#E6B84C', cup: '#7A4E2D', glow: '#FF9E2C', bore: '#121318' }
  };
  const pal = PALETTES[colorway] || PALETTES.cosmic_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballRadius * S;
  const rThumbHole = rBall * 0.145;
  const rFingerHole = rBall * 0.118;
  const holeDepth = rBall * 0.36;
  const cupBaseLift = hasDisplayCup ? 0.048 * S : 0.0;
  const ballCenterY = rBall + cupBaseLift;
  const rCupBase = rBall * 0.74;
  const cupRimY = ballCenterY - rBall * 0.64;
  const weightLbs = Math.round(10 + ((ballRadius - 0.16) / 0.12) * 6);

  const L = strictLayout({
    S, rBall, rThumbHole, rFingerHole, holeDepth,
    cupBaseLift, ballCenterY, rCupBase, cupRimY, weightLbs
  });

  const matShell = makeMat('mat_ball_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
    surfaceFinish: 'glossy',
    weathering: 'none'
  });
  const matSwirl = makeMat('mat_ball_swirl', 'secondary_trim', {
    color: pal.swirl,
    roughness: 0.20,
    metalness: 0.16,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    surfaceFinish: 'glossy'
  });
  const matInsert = makeMat('mat_grip_insert', 'cloth_accent', {
    color: pal.insert,
    roughness: 0.56,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBore = makeMat('mat_bore_dark', 'stone_mineral', {
    color: pal.bore,
    roughness: 0.92,
    metalness: 0.0
  });
  const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCup = makeMat('mat_cup_body', 'wood_natural', {
    color: pal.cup,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matGlow = makeMat('mat_cosmic_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cosmic_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_shell) matByName.mat_ball_shell.color.set(p.shell);
    if (matByName.mat_ball_swirl) matByName.mat_ball_swirl.color.set(p.swirl);
    if (matByName.mat_grip_insert) matByName.mat_grip_insert.color.set(p.insert);
    if (matByName.mat_bore_dark) matByName.mat_bore_dark.color.set(p.bore);
    if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
    if (matByName.mat_cup_body) matByName.mat_cup_body.color.set(p.cup);
    if (matByName.mat_cosmic_glow) {
      matByName.mat_cosmic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cosmic_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cosmic_glow, gHex, 1.45);
    }
  });

  const ballRollPivot = markNamedPart(mountPivotAtLocal('ball_roll_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'ball_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
  }));

  const dirThumb = new THREE.Vector3(0.0, 0.34, 0.94).normalize();
  const dirFingerL = new THREE.Vector3(0.24, 0.72, 0.65).normalize();
  const dirFingerR = new THREE.Vector3(-0.24, 0.72, 0.65).normalize();

  const holeSpecs = [
    { key: 'thumb', dir: dirThumb, rHole: L.rThumbHole, depth: L.holeDepth * 1.12 },
    { key: 'finger_l', dir: dirFingerL, rHole: L.rFingerHole, depth: L.holeDepth },
    { key: 'finger_r', dir: dirFingerR, rHole: L.rFingerHole, depth: L.holeDepth }
  ];

  const blobPrimitives = [{ op: 'add', pos: [0, 0, 0], r: L.rBall }];
  for (const h of holeSpecs) {
    const pOut = h.dir.clone().multiplyScalar(L.rBall * 1.14);
    const pIn = h.dir.clone().multiplyScalar(L.rBall - h.depth * 1.05);
    blobPrimitives.push({
      op: 'sub',
      a: [pOut.x, pOut.y, pOut.z],
      b: [pIn.x, pIn.y, pIn.z],
      r: h.rHole * 1.06,
      blend: 0.010 * S
    });
  }

  const ballGeo = makeImplicitBlob(blobPrimitives, {
    resolution: 34,
    blend: 0.010 * S,
    noiseAmp: 0,
    creaseAO: 0.26,
    seed: 11
  });
  const ballMesh = markNamedPart(makeMesh('bowling_ball_shell', ballGeo, matShell));
  ballRollPivot.add(ballMesh);
  ballGeo.dispose();

  const upAxis = new THREE.Vector3(0, 1, 0);
  for (const h of holeSpecs) {
    const q = new THREE.Quaternion().setFromUnitVectors(upAxis, h.dir);
    const rOuter = h.rHole * 1.08;
    const rInner = h.rHole * 0.84;
    const lipW = 0.011 * S;
    const dHole = h.depth;

    const sleeveGeo = makeLatheProfile([
      [0, -dHole],
      [rInner * 0.96, -dHole],
      [rOuter, -dHole * 0.86],
      [rOuter, -0.005 * S],
      [rOuter + lipW, 0.001 * S],
      [rOuter + lipW * 0.55, 0.008 * S],
      [rInner + 0.003 * S, 0.007 * S],
      [rInner, -0.004 * S],
      [rInner * 0.92, -dHole + 0.011 * S],
      [0, -dHole + 0.011 * S]
    ], 22);
    const sleeveMesh = markNamedPart(makeMesh(`hole_${h.key}_sleeve`, sleeveGeo, matInsert));
    sleeveMesh.quaternion.copy(q);
    sleeveMesh.position.copy(h.dir).multiplyScalar(L.rBall - 0.002 * S);
    ballRollPivot.add(sleeveMesh);
    sleeveGeo.dispose();

    const cavityGeo = makeLatheProfile([
      [0, -dHole + 0.013 * S],
      [rInner * 0.88, -dHole + 0.013 * S],
      [rInner * 0.88, -dHole + 0.020 * S],
      [0, -dHole + 0.020 * S]
    ], 16);
    const cavityMesh = makeMesh(`hole_${h.key}_cavity`, cavityGeo, matBore, false);
    cavityMesh.quaternion.copy(q);
    cavityMesh.position.copy(h.dir).multiplyScalar(L.rBall - 0.002 * S);
    ballRollPivot.add(cavityMesh);
    cavityGeo.dispose();

    const ringR0 = rOuter + lipW * 0.72;
    const ringR1 = ringR0 + 0.006 * S;
    const ringGeo = makeLatheProfile([
      [ringR0, 0.001 * S],
      [ringR1, 0.001 * S],
      [ringR1, 0.007 * S],
      [ringR0, 0.007 * S],
      [ringR0, 0.001 * S]
    ], 22);
    const ringMesh = makeMesh(`hole_${h.key}_ring`, ringGeo, matGlow, false);
    ringMesh.quaternion.copy(q);
    ringMesh.position.copy(h.dir).multiplyScalar(L.rBall - 0.001 * S);
    ballRollPivot.add(ringMesh);
    ringGeo.dispose();
  }

  const placeBallDot = (name, dirVec, rDot, hDot, mat) => {
    const dNorm = dirVec.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(upAxis, dNorm);
    const dotGeo = makeLatheProfile([
      [0, -0.008 * S],
      [rDot, -0.008 * S],
      [rDot, hDot * 0.45],
      [rDot * 0.76, hDot],
      [0, hDot]
    ], 16);
    const dotMesh = markNamedPart(makeMesh(name, dotGeo, mat));
    dotMesh.quaternion.copy(q);
    dotMesh.position.copy(dNorm).multiplyScalar(L.rBall - 0.002 * S);
    ballRollPivot.add(dotMesh);
    dotGeo.dispose();
    return dotMesh;
  };

  placeBallDot('pin_marker_dot', new THREE.Vector3(0.0, 0.90, 0.44), 0.014 * S, 0.007 * S, matGlow);
  placeBallDot('cg_crosshair_medallion', new THREE.Vector3(0.0, 0.56, 0.83), 0.015 * S, 0.006 * S, matMetal);
  placeBallDot('mass_bias_stud', new THREE.Vector3(-0.46, 0.14, 0.88), 0.011 * S, 0.006 * S, matMetal);

  const swirlArcs = [
    { name: 'swirl_accent_arc_1', az0: 0.85, az1: 2.35, el0: -0.25, el1: 0.65, rMid: 0.011 * S },
    { name: 'swirl_accent_arc_2', az0: -2.45, az1: -0.95, el0: 0.55, el1: -0.35, rMid: 0.010 * S },
    { name: 'swirl_accent_arc_3', az0: 2.15, az1: 4.10, el0: -0.58, el1: -0.08, rMid: 0.009 * S }
  ];
  for (const arc of swirlArcs) {
    const pts = [];
    const radii = [];
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const az = arc.az0 + (arc.az1 - arc.az0) * t;
      const el = arc.el0 + (arc.el1 - arc.el0) * t + Math.sin(t * Math.PI) * 0.22;
      const cosEl = Math.cos(el);
      const rSurf = L.rBall - 0.0015 * S;
      pts.push([
        Math.sin(az) * cosEl * rSurf,
        Math.sin(el) * rSurf,
        Math.cos(az) * cosEl * rSurf
      ]);
      radii.push(arc.rMid * (0.28 + 0.72 * Math.sin(t * Math.PI)));
    }
    const swirlGeo = makeTaperedTube(pts, radii, { tubularSeg: 20, radialSeg: 8, profile: 'round' });
    const swirlMesh = makeMesh(arc.name, swirlGeo, matSwirl);
    ballRollPivot.add(swirlMesh);
    swirlGeo.dispose();
  }

  const matBrandCrest = makeCanvasDecal('mat_ball_brand_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#182030';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STRIKE', w * 0.5, h * 0.40, w * 0.72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText(`${L.weightLbs} LB PRO`, w * 0.5, h * 0.64, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.22 });

  mountSurfaceDecal('brand_crest_decal', ballMesh, matBrandCrest, [L.rBall * 0.52, L.rBall * 0.52], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, L.rBall * 0.14],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: ballRollPivot
  });

  const matWeightStamp = makeCanvasDecal('mat_ball_weight_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#202634';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 78px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.weightLbs}`, w * 0.5, h * 0.48, w * 0.66);
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.26, metalness: 0.20 });

  mountSurfaceDecal('weight_stamp_decal', ballMesh, matWeightStamp, [L.rBall * 0.34, L.rBall * 0.34], {
    face: '+x',
    shape: 'circle',
    offsetUV: [0, L.rBall * 0.06],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: ballRollPivot
  });

  if (hasProBand) {
    const nBand = new THREE.Vector3(0.30, 0.86, 0.41).normalize();
    const qBand = new THREE.Quaternion().setFromUnitVectors(upAxis, nBand);
    const bandHalfH = 0.015 * S;
    const bandRIn = L.rBall - 0.005 * S;
    const bandROut = L.rBall + 0.0055 * S;

    const bandGeo = makeLatheProfile([
      [bandRIn, -bandHalfH],
      [bandROut, -bandHalfH * 0.72],
      [bandROut, bandHalfH * 0.72],
      [bandRIn, bandHalfH],
      [bandRIn, -bandHalfH]
    ], 36);
    const bandMesh = markNamedPart(makeMesh('pro_track_band', bandGeo, matSwirl));
    bandMesh.quaternion.copy(qBand);
    ballRollPivot.add(bandMesh);
    bandGeo.dispose();

    const glowStripGeo = makeLatheProfile([
      [bandROut - 0.001 * S, -0.0042 * S],
      [bandROut + 0.0028 * S, -0.0030 * S],
      [bandROut + 0.0028 * S, 0.0030 * S],
      [bandROut - 0.001 * S, 0.0042 * S],
      [bandROut - 0.001 * S, -0.0042 * S]
    ], 36);
    const glowStripMesh = makeMesh('pro_track_glow_strip', glowStripGeo, matGlow, false);
    glowStripMesh.quaternion.copy(qBand);
    ballRollPivot.add(glowStripMesh);
    glowStripGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.005 * S],
      [0.010 * S, -0.005 * S],
      [0.010 * S, 0.004 * S],
      [0.007 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 12));
    for (let si = 0; si < 4; si++) {
      const ang = (si * Math.PI) * 0.5 + 0.35;
      const localDir = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)).applyQuaternion(qBand).normalize();
      const qStud = new THREE.Quaternion().setFromUnitVectors(upAxis, localDir);
      const stud = makeMesh(`pro_track_stud_${si + 1}`, studGeo, matMetal);
      stud.quaternion.copy(qStud);
      stud.position.copy(localDir).multiplyScalar(bandROut - 0.001 * S);
      ballRollPivot.add(stud);
    }
    studGeo.dispose();
  }

  if (hasDisplayCup) {
    const rCupOuterRim = L.rBall * 0.84;
    const rCupInnerRim = L.rBall * 0.745;
    const cupFloorY = L.cupBaseLift - 0.003 * S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCupBase, 0],
      [L.rCupBase + 0.012 * S, 0.014 * S],
      [L.rCupBase * 0.90, L.cupRimY * 0.52],
      [rCupOuterRim, L.cupRimY - 0.010 * S],
      [rCupOuterRim - 0.008 * S, L.cupRimY],
      [rCupInnerRim + 0.010 * S, L.cupRimY],
      [rCupInnerRim, L.cupRimY - 0.012 * S],
      [L.rBall * 0.52, cupFloorY + 0.026 * S],
      [L.rBall * 0.24, cupFloorY + 0.006 * S],
      [0, cupFloorY]
    ], 32);
    const cupMesh = markNamedPart(makeMesh('display_cup_base', cupGeo, matCup));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCupBase * 0.88, L.cupRimY * 0.44],
      [L.rCupBase * 0.95, L.cupRimY * 0.46],
      [L.rCupBase * 0.95, L.cupRimY * 0.58],
      [L.rCupBase * 0.88, L.cupRimY * 0.60],
      [L.rCupBase * 0.88, L.cupRimY * 0.44]
    ], 32));
    const trimRingMesh = markNamedPart(makeMesh('display_cup_trim_ring', trimRingGeo, matMetal));
    animGroup.add(trimRingMesh);
    trimRingGeo.dispose();

    const padGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.032 * S, 0.007 * S, 1, 2.4);
    for (let pi = 0; pi < 4; pi++) {
      const pAng = (pi * Math.PI) * 0.5 + Math.PI * 0.25;
      const pad = makeMesh(`display_cup_pad_${pi + 1}`, padGeo, matInsert);
      pad.position.set(
        Math.cos(pAng) * (rCupInnerRim + 0.016 * S),
        L.cupRimY - 0.002 * S,
        Math.sin(pAng) * (rCupInnerRim + 0.016 * S)
      );
      pad.rotation.y = -pAng + Math.PI * 0.5;
      animGroup.add(pad);
    }
    padGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('display_cup_plaque', plaqueGeo, matMetal));
    plaqueMesh.position.set(0, L.cupRimY * 0.36, L.rCupBase * 0.93);
    plaqueMesh.rotation.x = -0.14;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_cup_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2214';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`PRO SERIES · ${L.weightLbs} LB`, w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('display_cup_plaque_decal', plaqueMesh, matPlaqueDecal, [0.098 * S, 0.026 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    addAutoCollider(cupMesh, {
      name: 'col_display_cup',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('grip_center', ballRollPivot, [0, 0, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_trail']
  });
  addSocket('top_stack', ballRollPivot, [0, L.rBall, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBall + 0.05 * S], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addCollider({
    name: 'col_bowling_ball',
    type: 'sphere',
    parentNode: ballRollPivot,
    center: [0, 0, 0],
    radius: L.rBall,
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