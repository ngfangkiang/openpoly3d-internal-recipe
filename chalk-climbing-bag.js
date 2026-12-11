// Asset: chalk_climbing_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized vinyl rock-climbing chalk bag with hollow fleece cavity, chalk ball, hinged dust flap, carabiner & bouldering brush.
// Rig: hinge_mechanism (lid_pivot + optional carabiner_pivot) | Align: bottom-only | 4-view hero polish.

export const meta = {
  id: 'chalk_climbing_bag',
  name: 'Chalk Climbing Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'climbing_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'climbing', 'bouldering', 'chalk_bag', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside fleece-lined chalk cavity for chalk refills or small climbing items',
    top_stack: 'Top center of dust flap for stacking small props when closed',
    slot_1: 'Side elastic tool loop anchor for bouldering brushes or climbing accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_canyon',
      options: ['alpine_canyon', 'summit_cobalt', 'pine_granite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasBrushAndCarabiner: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Alpine Canyon Chalk Bag',
      values: {
        colorway: 'alpine_canyon',
        accentColor: '',
        bagHeight: 0.36,
        hasBrushAndCarabiner: true,
        openAmount: 0.55,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Ultralight Bag',
      values: {
        colorway: 'pine_granite',
        accentColor: '',
        bagHeight: 0.28,
        hasBrushAndCarabiner: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Expedition Bouldering Bucket',
      values: {
        colorway: 'summit_cobalt',
        accentColor: '',
        bagHeight: 0.48,
        hasBrushAndCarabiner: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Crag Glow Bag',
      values: {
        colorway: 'summit_cobalt',
        accentColor: '#00E5FF',
        bagHeight: 0.38,
        hasBrushAndCarabiner: true,
        openAmount: 0.65,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Minimalist Gym Chalk Bag',
      values: {
        colorway: 'alpine_canyon',
        accentColor: '#FF9E2C',
        bagHeight: 0.42,
        hasBrushAndCarabiner: false,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'climbing_quickdraw_set',
    'bouldering_crash_pad',
    'climbing_harness_rack',
    'outdoor_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_canyon', 'summit_cobalt', 'pine_granite'], 'alpine_canyon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.28, 0.48, 0.36);
  const hasBrushAndCarabiner = options.hasBrushAndCarabiner !== undefined ? Boolean(options.hasBrushAndCarabiner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasBrushAndCarabiner, openAmount, nightMode, scale: scaleVal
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
    alpine_canyon: {
      canvas: '#C84E36',
      base: '#4C3628',
      fleece: '#EEEAE1',
      chalk: '#F8FAFC',
      webbing: '#D9B97E',
      metal: '#D4A24C',
      wood: '#A67243',
      glow: '#FF9E2C'
    },
    summit_cobalt: {
      canvas: '#2F6FD6',
      base: '#313844',
      fleece: '#EAEFF5',
      chalk: '#F8FAFC',
      webbing: '#4A5568',
      metal: '#B8C4D0',
      wood: '#9C6B3F',
      glow: '#00E5FF'
    },
    pine_granite: {
      canvas: '#3B8C5A',
      base: '#47362A',
      fleece: '#EDE8DC',
      chalk: '#F7F9FB',
      webbing: '#C7A974',
      metal: '#CFA049',
      wood: '#8F5E34',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_canyon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bagH = bagHeight * S;
  const rBase = 0.118 * S;
  const rBody = 0.138 * S;
  const rTop = 0.124 * S;
  const rInnerTop = 0.104 * S;
  const rInnerBot = 0.096 * S;
  const cupH = bagH * 0.28;
  const floorY = bagH * 0.20;
  const rimY = bagH;
  const lidDomeH = 0.036 * S;
  const lidHingeZ = -rTop * 0.94;
  const beltY = bagH * 0.62;
  const pocketY = bagH * 0.36;
  const L = strictLayout({
    S, bagH, rBase, rBody, rTop, rInnerTop, rInnerBot,
    cupH, floorY, rimY, lidDomeH, lidHingeZ, beltY, pocketY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matCanvas = makeMat('mat_bag_canvas', 'primary_surface', {
    color: pal.canvas,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45
  });
  const matBase = makeMat('mat_bag_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.40
  });
  const matFleece = makeMat('mat_bag_fleece', 'cloth_accent', {
    color: pal.fleece,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.35
  });
  const matChalk = makeMat('mat_chalk_powder', 'stone_mineral', {
    color: pal.chalk,
    roughness: 0.92,
    metalness: 0.0,
    aoBottom: 0.86,
    aoTop: 1.0
  });
  const matWebbing = makeMat('mat_cord_webbing', 'cloth_accent', {
    color: pal.webbing,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.30
  });
  const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_glow_accent', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_canyon;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_canvas) matByName.mat_bag_canvas.color.set(p.canvas);
    if (matByName.mat_bag_base) matByName.mat_bag_base.color.set(p.base);
    if (matByName.mat_bag_fleece) matByName.mat_bag_fleece.color.set(p.fleece);
    if (matByName.mat_chalk_powder) matByName.mat_chalk_powder.color.set(p.chalk);
    if (matByName.mat_cord_webbing) matByName.mat_cord_webbing.color.set(p.webbing);
    if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_glow_accent) {
      matByName.mat_glow_accent.color.set(gHex);
      setDayEmissive(matByName.mat_glow_accent, gHex, 0.16);
      setNightEmissive(matByName.mat_glow_accent, gHex, 1.35);
    }
  });

  // 1. Reinforced abrasion-resistant leather base cup (sits flush at y = 0)
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.88, 0],
    [L.rBase, 0.008 * S],
    [L.rBody + 0.006 * S, L.cupH * 0.45],
    [L.rBody + 0.007 * S, L.cupH],
    [L.rBody - 0.006 * S, L.cupH + 0.004 * S],
    [L.rInnerBot, L.floorY - 0.015 * S],
    [0, L.floorY - 0.015 * S]
  ], 24);
  const cupMesh = markNamedPart(makeMesh('bag_base_cup', cupGeo, matBase));
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // 2. Main hollow ripstop canvas shell
  const shellGeo = makeLatheProfile([
    [0, L.cupH * 0.72],
    [L.rBody - 0.002 * S, L.cupH * 0.72],
    [L.rBody, L.cupH + 0.012 * S],
    [L.rBody * 1.02, L.bagH * 0.56],
    [L.rTop * 1.02, L.bagH * 0.84],
    [L.rTop, L.rimY - 0.014 * S],
    [L.rTop + 0.004 * S, L.rimY - 0.004 * S],
    [L.rInnerTop + 0.006 * S, L.rimY - 0.006 * S],
    [L.rInnerTop + 0.006 * S, L.bagH * 0.60],
    [L.rInnerBot + 0.006 * S, L.floorY],
    [0, L.floorY]
  ], 24);
  const shellMesh = markNamedPart(makeMesh('bag_canvas_shell', shellGeo, matCanvas));
  shellMesh.userData.aoOccluder = false;
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // 3. Stiffened top rim piping collar
  const rimGeo = new THREE.TorusGeometry(L.rTop + 0.005 * S, 0.013 * S, 10, 24);
  const rimMesh = markNamedPart(makeMesh('bag_top_rim', rimGeo, matBase));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.rimY - 0.006 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 4. Inner plush fleece liner (inset >= 6mm from outer shell inner wall)
  const fleeceGeo = makeLatheProfile([
    [0, L.floorY + 0.008 * S],
    [L.rInnerBot - 0.002 * S, L.floorY + 0.008 * S],
    [L.rInnerTop - 0.002 * S, L.bagH * 0.58],
    [L.rInnerTop - 0.001 * S, L.rimY - 0.018 * S],
    [L.rInnerTop - 0.011 * S, L.rimY - 0.014 * S],
    [L.rInnerTop - 0.014 * S, L.bagH * 0.56],
    [L.rInnerBot - 0.014 * S, L.floorY + 0.020 * S],
    [0, L.floorY + 0.020 * S]
  ], 20);
  const fleeceMesh = markNamedPart(makeMesh('bag_fleece_liner', fleeceGeo, matFleece));
  fleeceMesh.userData.aoOccluder = false;
  animGroup.add(fleeceMesh);
  fleeceGeo.dispose();

  // 5. Interior magnesium chalk bed, sock chalk ball & chunky chalk blocks
  const chalkBedGeo = makeSmoothBlob(L.rInnerBot * 0.86, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11
  });
  const chalkBed = markNamedPart(makeMesh('chalk_powder_bed', chalkBedGeo, matChalk));
  chalkBed.position.set(0, L.floorY + L.bagH * 0.16, 0);
  animGroup.add(chalkBed);
  chalkBedGeo.dispose();

  const chalkBallGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.06, scaleY: 0.92, scaleZ: 0.98, seed: 23
  });
  const chalkBall = markNamedPart(makeMesh('chalk_ball_main', chalkBallGeo, matChalk));
  chalkBall.position.set(-0.022 * S, L.floorY + L.bagH * 0.30, 0.014 * S);
  animGroup.add(chalkBall);
  chalkBallGeo.dispose();

  const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.024 * S, 0)));
  for (const [ci, cx, cy, cz, cs] of [
    [1, 0.036, 0.25, 0.022, 1.05],
    [2, 0.018, 0.27, -0.032, 0.88],
    [3, -0.044, 0.23, -0.026, 0.78]
  ]) {
    const chunk = makeMesh(`chalk_chunk_${ci}`, chunkGeo, matChalk);
    chunk.position.set(cx * S, L.floorY + L.bagH * cy, cz * S);
    chunk.scale.setScalar(cs);
    chunk.rotation.set(0.5 * ci, 0.9 * ci, 0.3 * ci);
    animGroup.add(chunk);
  }
  chunkGeo.dispose();

  // 6. Paracord drawstring collar wrap + dangling cord loop + spring cord-lock
  const cordY = L.rimY - 0.036 * S;
  const rCord = L.rTop + 0.008 * S;
  const cordPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cordPts.push([Math.sin(a) * rCord, cordY, Math.cos(a) * rCord]);
  }
  const cordRingGeo = makeTaperedTube(cordPts, 0.0065 * S, 24, 6, { closed: true });
  const cordRing = markNamedPart(makeMesh('drawstring_collar_cord', cordRingGeo, matWebbing));
  animGroup.add(cordRing);
  cordRingGeo.dispose();

  const cordExitX = rCord * Math.sin(0.58);
  const cordExitZ = rCord * Math.cos(0.58);
  const cordTailGeo = makeTaperedTube([
    [cordExitX * 0.94, cordY, cordExitZ * 0.94],
    [cordExitX + 0.024 * S, cordY - 0.018 * S, cordExitZ + 0.022 * S],
    [cordExitX + 0.038 * S, cordY - 0.068 * S, cordExitZ + 0.028 * S],
    [cordExitX + 0.020 * S, cordY - 0.095 * S, cordExitZ + 0.016 * S]
  ], 0.0055 * S, 12, 6);
  const cordTail = makeMesh('drawstring_tail_loop', cordTailGeo, matWebbing);
  animGroup.add(cordTail);
  cordTailGeo.dispose();

  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, L.smoothness));
  const lockBody = markNamedPart(makeMesh('cord_lock_body', lockBodyGeo, matBase));
  lockBody.position.set(cordExitX + 0.022 * S, cordY - 0.020 * S, cordExitZ + 0.020 * S);
  lockBody.rotation.set(0.22, 0.58, -0.18);
  animGroup.add(lockBody);
  lockBodyGeo.dispose();

  const lockPlungerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const lockPlunger = makeMesh('cord_lock_plunger', lockPlungerGeo, matGlow, false);
  lockPlunger.position.set(cordExitX + 0.025 * S, cordY - 0.004 * S, cordExitZ + 0.022 * S);
  lockPlunger.rotation.set(0.22, 0.58, -0.18);
  animGroup.add(lockPlunger);
  lockPlungerGeo.dispose();

  // 7. Front alpine leather emblem patch + 512px crest decal + reflective night beacon strip
  const patchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.044 * S], [0.048 * S, 0.044 * S], [0.044 * S, -0.026 * S], [0, -0.056 * S], [-0.044 * S, -0.026 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const patchMesh = markNamedPart(makeMesh('bag_front_patch', patchGeo, matBase));
  patchMesh.position.set(0, L.bagH * 0.56, L.rBody * 0.99);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_alpine_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.66);
    ctx2d.lineTo(w * 0.42, h * 0.24);
    ctx2d.lineTo(w * 0.58, h * 0.48);
    ctx2d.lineTo(w * 0.70, h * 0.30);
    ctx2d.lineTo(w * 0.86, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E0B45C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRAG 8B+', w * 0.5, h * 0.86, w - 40);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('bag_front_crest', patchMesh, matCrestDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const beaconGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const beaconMesh = markNamedPart(makeMesh('bag_beacon_strip', beaconGeo, matGlow, false));
  beaconMesh.position.set(-0.042 * S, L.bagH * 0.78, L.rTop * 0.96);
  beaconMesh.rotation.y = -0.34;
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // 8. Back-3/4 details: dual belt loops, brass bar-tack rivets, rear zippered pocket & coiled waist webbing
  const loopGeo = makeRoundedBox(0.026 * S, 0.078 * S, 0.024 * S, 0.006 * S, 2, L.smoothness);
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bLoop = markNamedPart(makeMesh(`belt_loop_${side}`, loopGeo, matWebbing));
    bLoop.position.set(sx * 0.048 * S, L.beltY, -L.rBody * 0.94);
    bLoop.rotation.y = -sx * 0.34;
    animGroup.add(bLoop);

    for (const [ri, dy] of [['top', 0.028 * S], ['bot', -0.028 * S]]) {
      const riv = makeMesh(`belt_rivet_${side}_${ri}`, rivetGeo, matMetal);
      riv.position.set(sx * 0.048 * S, L.beltY + dy, -L.rBody * 1.03);
      animGroup.add(riv);
    }
  }
  loopGeo.dispose();
  rivetGeo.dispose();

  const pocketGeo = makeRoundedBox(0.116 * S, 0.092 * S, 0.028 * S, 0.010 * S, 2, L.smoothness);
  const pocketMesh = markNamedPart(makeMesh('rear_zip_pocket', pocketGeo, matBase));
  pocketMesh.position.set(0, L.pocketY, -L.rBody * 0.96);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const zipTrackGeo = makeRoundedBox(0.096 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const zipTrack = makeMesh('rear_zip_track', zipTrackGeo, matMetal);
  zipTrack.position.set(0, L.pocketY + 0.028 * S, -L.rBody * 1.07);
  animGroup.add(zipTrack);
  zipTrackGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const zipPull = makeMesh('rear_zip_pull', zipPullGeo, matMetal);
  zipPull.position.set(0.036 * S, L.pocketY + 0.016 * S, -L.rBody * 1.11);
  zipPull.rotation.z = 0.25;
  animGroup.add(zipPull);
  zipPullGeo.dispose();

  const rBelt = L.rBody + 0.016 * S;
  const beltPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.62 + (i / 10) * Math.PI * 0.76;
    beltPts.push([Math.sin(a) * rBelt, L.beltY, Math.cos(a) * rBelt]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.015 * S, 18, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
  const beltMesh = markNamedPart(makeMesh('waist_belt_strap', beltGeo, matWebbing));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.044 * S, 0.006 * S, 2, L.smoothness));
  const buckleMesh = markNamedPart(makeMesh('waist_belt_buckle', buckleGeo, matBase));
  buckleMesh.position.set(rBelt * Math.sin(Math.PI * 0.62), L.beltY, rBelt * Math.cos(Math.PI * 0.62));
  buckleMesh.rotation.y = Math.PI * 0.62 - Math.PI * 0.5;
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // 9. Structure knob: elastic brush holder + bouldering brush + articulated D-shaped carabiner
  if (hasBrushAndCarabiner) {
    const brushX = -L.rBody - 0.018 * S;
    const brushY = L.bagH * 0.52;
    const brushLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 14);
    const brushLoop = markNamedPart(makeMesh('brush_holder_loop', brushLoopGeo, matBase));
    brushLoop.rotation.x = Math.PI * 0.5;
    brushLoop.position.set(brushX + 0.008 * S, brushY, 0.012 * S);
    animGroup.add(brushLoop);
    brushLoopGeo.dispose();

    const brushGroup = makeOffsetGroup(animGroup, 'bouldering_brush_group', {
      rot: [0.06, 0.0, 0.12],
      pos: [brushX - 0.004 * S, brushY + 0.014 * S, 0.012 * S]
    });
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.175 * S, 0.024 * S, 0.006 * S, 2, L.smoothness, 0.82));
    const handleMesh = markNamedPart(makeMesh('brush_wood_handle', handleGeo, matWood));
    brushGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.5);
    const ferruleMesh = makeMesh('brush_metal_ferrule', ferruleGeo, matMetal);
    ferruleMesh.position.set(0, 0.044 * S, 0);
    brushGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bristleGeo = makeRoundedBox(0.016 * S, 0.056 * S, 0.020 * S, 0.004 * S, 1, 2.2);
    const bristleMesh = markNamedPart(makeMesh('brush_boar_bristles', bristleGeo, matFleece));
    bristleMesh.position.set(-0.012 * S, 0.068 * S, 0);
    brushGroup.add(bristleMesh);
    bristleGeo.dispose();

    const carabinerPivot = markNamedPart(mountPivotAtLocal('carabiner_pivot', animGroup, [0, L.beltY + 0.014 * S, -L.rBody - 0.018 * S], {
      role: 'clip_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-25, 60] }
    }));
    const carabinerOffset = makeOffsetGroup(carabinerPivot, 'carabiner_rest_offset', { rot: [0.18, 0, 0] });

    const carabinerPts = [
      [-0.020 * S, 0.0, 0],
      [0.020 * S, 0.0, 0],
      [0.026 * S, -0.028 * S, 0],
      [0.018 * S, -0.068 * S, 0],
      [-0.014 * S, -0.068 * S, 0],
      [-0.022 * S, -0.032 * S, 0]
    ];
    const carabinerGeo = makeTaperedTube(carabinerPts, 0.0068 * S, 20, 8, { closed: true });
    const carabinerMesh = markNamedPart(makeMesh('climbing_carabiner_frame', carabinerGeo, matMetal));
    carabinerOffset.add(carabinerMesh);
    carabinerGeo.dispose();

    const gateSleeveGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.022 * S, 10);
    const gateSleeve = makeMesh('climbing_carabiner_gate', gateSleeveGeo, matGlow, false);
    gateSleeve.position.set(0.023 * S, -0.034 * S, 0);
    gateSleeve.rotation.z = -0.14;
    carabinerOffset.add(gateSleeve);
    gateSleeveGeo.dispose();
  }

  // 10. Hinged dust-cover lid at upper-rear rim (Z <= baseCenter.z, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rTop * 0.94, 0.002 * S],
    [L.rTop + 0.010 * S, 0.006 * S],
    [L.rTop + 0.010 * S, 0.018 * S],
    [L.rTop * 0.78, L.lidDomeH * 0.82],
    [0, L.lidDomeH]
  ], 24);
  const lidMesh = markNamedPart(makeMesh('bag_dust_lid', lidGeo, matCanvas));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = new THREE.TorusGeometry(L.rTop + 0.008 * S, 0.008 * S, 8, 24);
  const lidTrim = makeMesh('bag_lid_piping', lidTrimGeo, matBase);
  lidTrim.rotation.x = Math.PI * 0.5;
  lidTrim.position.set(0, 0.010 * S, lidCenterZ);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, L.smoothness));
  const lidTab = markNamedPart(makeMesh('bag_lid_pull_tab', lidTabGeo, matWebbing));
  lidTab.position.set(0, 0.010 * S, lidCenterZ + L.rTop + 0.014 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const snapGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.008 * S, 12);
  const snapMesh = makeMesh('bag_lid_snap_stud', snapGeo, matMetal);
  snapMesh.position.set(0, 0.017 * S, lidCenterZ + L.rTop + 0.016 * S);
  lidOffset.add(snapMesh);
  snapGeo.dispose();

  // 11. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + L.bagH * 0.36, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rBody - 0.022 * S, L.bagH * 0.52, 0.012 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_chalk_bag_body',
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