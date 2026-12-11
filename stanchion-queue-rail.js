// Asset: stanchion_queue_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m queue stanchion barrier with retractable belt, double-belt, or velvet rope span & optional sign topper.
// Rig: static_diorama | Grid-locked 2.000m X-span | 4-view polish & day/night LED accents.

export const meta = {
  id: 'stanchion_queue_rail',
  name: 'Stanchion Queue Rail',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'crowd_control_barrier', 'wayfinding_sign', 'customizable_colorway'],
  sceneTags: ['stanchion', 'queue', 'rail', 'barrier', 'airport', 'museum', 'lobby', 'fence', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular tile mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular tile mating anchor at x = +1.0m',
    top_stack: 'Right stanchion finial mount for beacons, sanitizer dispensers, or small toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airport_chrome',
      options: ['airport_chrome', 'vip_velvet_brass', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.84,
      max: 1.12,
      step: 0.04
    },
    barrierStyle: {
      type: 'select',
      group: 'structure',
      default: 'retractable_belt',
      options: ['retractable_belt', 'velvet_rope', 'double_belt']
    },
    hasSignTopper: {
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
      label: 'Airport Queue Belt',
      values: { colorway: 'airport_chrome', accentColor: '', postHeight: 0.96, barrierStyle: 'retractable_belt', hasSignTopper: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Velvet Rope',
      values: { colorway: 'vip_velvet_brass', accentColor: '', postHeight: 0.84, barrierStyle: 'velvet_rope', hasSignTopper: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Double-Belt Guard',
      values: { colorway: 'industrial_hazard', accentColor: '', postHeight: 1.12, barrierStyle: 'double_belt', hasSignTopper: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Terminal LED Queue',
      values: { colorway: 'airport_chrome', accentColor: '#00E5FF', postHeight: 1.00, barrierStyle: 'double_belt', hasSignTopper: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'VIP Velvet Rope & Sign',
      values: { colorway: 'vip_velvet_brass', accentColor: '#C93B4B', postHeight: 1.04, barrierStyle: 'velvet_rope', hasSignTopper: true, nightMode: false }
    }
  },
  relatedAssets: [
    'airport_check_in_kiosk',
    'velvet_carpet_runner',
    'wall_mounted_wayfinding_sign',
    'retractable_safety_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airport_chrome', 'vip_velvet_brass', 'industrial_hazard'], 'airport_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.84, 1.12, 0.96);
  const barrierStyle = pick(options.barrierStyle, ['retractable_belt', 'velvet_rope', 'double_belt'], 'retractable_belt');
  const hasSignTopper = options.hasSignTopper !== undefined ? Boolean(options.hasSignTopper) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, postHeight, barrierStyle, hasSignTopper, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    airport_chrome: {
      metal: '#C2CCD6',
      trim: '#38404B',
      fabric: '#2359B5',
      frame: '#3E4754',
      rubber: '#272B32',
      led: '#00E5FF',
      signBg: '#183A73',
      signStripe: '#00E5FF',
      signTitle: 'WAIT HERE',
      signSub: 'QUEUE LANE'
    },
    vip_velvet_brass: {
      metal: '#D4A24C',
      trim: '#7D5A24',
      fabric: '#A62639',
      frame: '#4D3B22',
      rubber: '#2A2522',
      led: '#FF9E2C',
      signBg: '#4A1622',
      signStripe: '#E6B84C',
      signTitle: 'VIP ACCESS',
      signSub: 'GUEST ENTRY'
    },
    industrial_hazard: {
      metal: '#3A414A',
      trim: '#E8B824',
      fabric: '#E8B824',
      frame: '#2B3038',
      rubber: '#23272D',
      led: '#FF9E2C',
      signBg: '#2B3038',
      signStripe: '#E8B824',
      signTitle: 'CAUTION',
      signSub: 'KEEP CLEAR'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.airport_chrome;
  const fabricHex = resolveHex(accentColor, pal.fabric);
  const ledHex = resolveHex(accentColor, pal.led);

  const isRope = barrierStyle === 'velvet_rope';
  const isDouble = barrierStyle === 'double_belt';
  const finialH = isRope ? 0.074 : 0.036;

  const L = strictLayout({
    tileW: 2.0,
    postX: 0.82,
    rRubber: 0.180,
    rBase: 0.168,
    baseH: 0.094,
    rPost: 0.033,
    rHead: 0.046,
    postH: postHeight,
    headH: 0.152,
    headBotY: postHeight - 0.152,
    beltY: postHeight - 0.078,
    lowerBeltY: postHeight * 0.50,
    finialH,
    finialTopY: postHeight + finialH,
    beltSpanW: 2 * 0.82 - 2 * 0.046 + 0.016,
    beltH: 0.056,
    beltThick: 0.008,
    rRope: 0.022,
    ropeSag: 0.23,
    signW: 0.28,
    signH: 0.36,
    signD: 0.022,
    signStemH: 0.068,
    signBotY: postHeight + finialH + 0.052,
    signCenterY: postHeight + finialH + 0.052 + 0.18,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matMetal = makeMat('mat_stanchion_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoYRange: [0, L.finialTopY]
  });
  const matTrim = makeMat('mat_stanchion_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.50,
    hdrMetalness: 0.82,
    aoYRange: [0, L.finialTopY]
  });
  const matRubber = makeMat('mat_stanchion_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFabric = makeMat('mat_barrier_fabric', 'cloth_accent', {
    color: fabricHex,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.frame,
    roughness: 0.42,
    metalness: 0.36,
    hdrMetalness: 0.64
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airport_chrome;
    const fHex = rHex(applied.accentColor, p.fabric);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_trim) matByName.mat_stanchion_trim.color.set(p.trim);
    if (matByName.mat_stanchion_rubber) matByName.mat_stanchion_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_fabric) matByName.mat_barrier_fabric.color.set(fHex);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.20);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  const rubberGeo = makeLatheProfile([
    [0, 0.0],
    [L.rRubber - 0.006, 0.0],
    [L.rRubber, 0.006],
    [L.rRubber, 0.018],
    [L.rRubber - 0.008, 0.024],
    [0, 0.024]
  ], 28);

  const baseDomeGeo = makeLatheProfile([
    [0, 0.018],
    [L.rBase, 0.018],
    [L.rBase - 0.002, 0.036],
    [L.rBase * 0.86, 0.058],
    [L.rBase * 0.58, 0.080],
    [0.054, L.baseH],
    [0, L.baseH]
  ], 28);

  const baseCollarGeo = makeLatheProfile([
    [0, L.baseH - 0.010],
    [0.056, L.baseH - 0.010],
    [0.052, L.baseH + 0.012],
    [0.042, L.baseH + 0.030],
    [0.037, L.baseH + 0.038],
    [0, L.baseH + 0.038]
  ], 20);

  const shaftGeo = makeLatheProfile([
    [0, L.baseH + 0.020],
    [L.rPost + 0.003, L.baseH + 0.020],
    [L.rPost, L.baseH + 0.075],
    [L.rPost, L.headBotY - 0.035],
    [L.rPost + 0.002, L.headBotY + 0.018],
    [0, L.headBotY + 0.018]
  ], 20);

  const midBandGeo = makeLatheProfile([
    [0, L.lowerBeltY - 0.022],
    [L.rPost + 0.008, L.lowerBeltY - 0.022],
    [L.rPost + 0.010, L.lowerBeltY - 0.014],
    [L.rPost + 0.010, L.lowerBeltY + 0.014],
    [L.rPost + 0.008, L.lowerBeltY + 0.022],
    [0, L.lowerBeltY + 0.022]
  ], 20);

  const headGeo = makeLatheProfile([
    [0, L.headBotY],
    [L.rPost + 0.006, L.headBotY],
    [L.rHead, L.headBotY + 0.018],
    [L.rHead, L.headBotY + 0.052],
    [L.rHead - 0.004, L.headBotY + 0.064],
    [L.rHead - 0.004, L.headBotY + 0.092],
    [L.rHead, L.headBotY + 0.104],
    [L.rHead, L.postH - 0.014],
    [L.rHead - 0.006, L.postH],
    [0, L.postH]
  ], 24);

  const finialGeo = isRope
    ? makeLatheProfile([
        [0, L.postH - 0.010],
        [0.038, L.postH - 0.010],
        [0.024, L.postH + 0.012],
        [0.042, L.postH + 0.034],
        [0.044, L.postH + 0.048],
        [0.030, L.postH + 0.066],
        [0.012, L.finialTopY],
        [0, L.finialTopY]
      ], 22)
    : makeLatheProfile([
        [0, L.postH - 0.010],
        [L.rHead - 0.004, L.postH - 0.010],
        [L.rHead - 0.004, L.postH + 0.010],
        [L.rHead * 0.78, L.postH + 0.028],
        [L.rHead * 0.42, L.finialTopY],
        [0, L.finialTopY]
      ], 22);

  const ledRingGeo = new THREE.TorusGeometry(L.rHead - 0.001, 0.0065, 8, 22);
  const clipLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.068, 0.024, 0.004, 1, L.smoothness));
  const ropeLoopGeo = new THREE.TorusGeometry(0.020, 0.0055, 8, 16);
  const baseStudGeo = new THREE.SphereGeometry(0.008, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const rubber = markNamedPart(makeMesh(`stanchion_rubber_rim_${tag}`, rubberGeo, matRubber));
    rubber.position.set(px, 0, 0);
    animGroup.add(rubber);

    const baseDome = markNamedPart(makeMesh(`stanchion_base_dome_${tag}`, baseDomeGeo, matMetal));
    baseDome.position.set(px, 0, 0);
    animGroup.add(baseDome);

    const baseCollar = makeMesh(`stanchion_base_collar_${tag}`, baseCollarGeo, matTrim);
    baseCollar.position.set(px, 0, 0);
    animGroup.add(baseCollar);

    const shaft = markNamedPart(makeMesh(`stanchion_post_shaft_${tag}`, shaftGeo, matMetal));
    shaft.position.set(px, 0, 0);
    animGroup.add(shaft);

    const midBand = makeMesh(`stanchion_mid_band_${tag}`, midBandGeo, matTrim);
    midBand.position.set(px, 0, 0);
    animGroup.add(midBand);

    const head = markNamedPart(makeMesh(`stanchion_head_housing_${tag}`, headGeo, isRope ? matMetal : matTrim));
    head.position.set(px, 0, 0);
    animGroup.add(head);

    const ledRing = makeMesh(`stanchion_head_led_ring_${tag}`, ledRingGeo, matLed, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(px, L.postH - 0.016, 0);
    animGroup.add(ledRing);

    const finial = markNamedPart(makeMesh(`stanchion_finial_cap_${tag}`, finialGeo, matMetal));
    finial.position.set(px, 0, 0);
    animGroup.add(finial);

    for (const sideSgn of [-1, 1]) {
      const sideTag = sideSgn < 0 ? 'neg' : 'pos';
      if (isRope) {
        const loop = makeMesh(`stanchion_rope_loop_${tag}_${sideTag}`, ropeLoopGeo, matMetal);
        loop.position.set(px + sideSgn * (L.rHead + 0.011), L.beltY, 0);
        animGroup.add(loop);
      } else {
        const lug = makeMesh(`stanchion_clip_lug_${tag}_${sideTag}`, clipLugGeo, matMetal);
        lug.position.set(px + sideSgn * (L.rHead + 0.002), L.beltY, 0);
        animGroup.add(lug);
      }
    }

    for (const zSgn of [-1, 1]) {
      const zTag = zSgn > 0 ? 'f' : 'b';
      const stud = makeMesh(`stanchion_base_stud_${tag}_${zTag}`, baseStudGeo, matTrim);
      stud.position.set(px, 0.056, zSgn * 0.136);
      animGroup.add(stud);
    }
  }

  rubberGeo.dispose();
  baseDomeGeo.dispose();
  baseCollarGeo.dispose();
  shaftGeo.dispose();
  midBandGeo.dispose();
  headGeo.dispose();
  finialGeo.dispose();
  ledRingGeo.dispose();
  clipLugGeo.dispose();
  ropeLoopGeo.dispose();
  baseStudGeo.dispose();

  if (isRope) {
    const innerX = L.postX - L.rHead - 0.068;
    const ropePts = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const u = t * 2 - 1;
      const rx = -innerX + t * (2 * innerX);
      const ry = (L.beltY - 0.012) - L.ropeSag * (1 - u * u);
      ropePts.push([rx, ry, 0]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 10, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh('velvet_rope_span', ropeGeo, matFabric));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.026],
      [L.rRope + 0.004, -0.026],
      [L.rRope + 0.006, 0.004],
      [0.015, 0.026],
      [0.012, 0.036],
      [0, 0.036]
    ], 16);
    const snapHookGeo = new THREE.TorusGeometry(0.017, 0.005, 8, 14);
    const collarRingGeo = new THREE.TorusGeometry(L.rRope + 0.005, 0.0045, 6, 14);

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const endX = sgn * innerX;
      const endY = L.beltY - 0.012;

      const ferrule = markNamedPart(makeMesh(`rope_ferrule_${tag}`, ferruleGeo, matMetal));
      ferrule.position.set(endX + sgn * 0.018, endY + 0.008, 0);
      ferrule.rotation.z = sgn < 0 ? Math.PI * 0.36 : -Math.PI * 0.36;
      animGroup.add(ferrule);

      const hook = makeMesh(`rope_snap_hook_${tag}`, snapHookGeo, matMetal);
      hook.position.set(sgn * (L.postX - L.rHead - 0.030), L.beltY, 0);
      hook.rotation.y = Math.PI * 0.5;
      animGroup.add(hook);

      const collar = makeMesh(`rope_braid_collar_${tag}`, collarRingGeo, matTrim);
      collar.position.set(endX - sgn * 0.012, endY - 0.014, 0);
      collar.rotation.y = Math.PI * 0.5;
      collar.rotation.x = sgn < 0 ? 0.35 : -0.35;
      animGroup.add(collar);
    }

    ferruleGeo.dispose();
    snapHookGeo.dispose();
    collarRingGeo.dispose();
  } else {
    const matBeltDecal = makeCanvasDecal('mat_belt_stripe_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.fabric;
      ctx2d.fillRect(0, 0, w, h);
      if (colorway === 'industrial_hazard') {
        ctx2d.fillStyle = '#1E2228';
        for (let x = -h; x < w + h; x += 64) {
          ctx2d.beginPath();
          ctx2d.moveTo(x, 0);
          ctx2d.lineTo(x + 30, 0);
          ctx2d.lineTo(x + 30 - h * 0.65, h);
          ctx2d.lineTo(x - h * 0.65, h);
          ctx2d.closePath();
          ctx2d.fill();
        }
      } else {
        ctx2d.fillStyle = 'rgba(255,255,255,0.22)';
        ctx2d.fillRect(0, 6, w, 5);
        ctx2d.fillRect(0, h - 11, w, 5);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.signSub, w * 0.5, h * 0.5, w - 48);
      }
    }, { width: 512, height: 64, roughness: 0.72, metalness: 0.02 });

    const beltYs = isDouble ? [L.beltY, L.lowerBeltY] : [L.beltY];
    const beltGeo = makeRoundedBox(L.beltSpanW, L.beltH, L.beltThick, 0.002, 1, 2.4);
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.076, 0.026, 0.005, 1, L.smoothness));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.068, 0.022, 0.005, 1, L.smoothness));

    for (let bi = 0; bi < beltYs.length; bi++) {
      const by = beltYs[bi];
      const bTag = bi === 0 ? 'upper' : 'lower';
      const belt = markNamedPart(makeMesh(`retractable_belt_${bTag}`, beltGeo, matFabric));
      belt.position.set(0, by, 0);
      animGroup.add(belt);

      mountSurfaceDecal(`belt_decal_${bTag}_front`, belt, matBeltDecal, [L.beltSpanW * 0.90, L.beltH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045,
        parent: animGroup
      });
      mountSurfaceDecal(`belt_decal_${bTag}_back`, belt, matBeltDecal, [L.beltSpanW * 0.90, L.beltH * 0.84], {
        face: '-z',
        surfaceOffset: 0.0045,
        parent: animGroup
      });

      for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bezel = makeMesh(`belt_bezel_${bTag}_${tag}`, bezelGeo, matTrim);
        bezel.position.set(sgn * (L.postX - L.rHead - 0.004), by, 0);
        animGroup.add(bezel);
      }

      const clasp = makeMesh(`belt_clasp_${bTag}`, claspGeo, matMetal);
      clasp.position.set(L.postX - L.rHead - 0.032, by, 0);
      animGroup.add(clasp);
    }

    beltGeo.dispose();
    bezelGeo.dispose();
    claspGeo.dispose();
  }

  if (hasSignTopper) {
    const sx = -L.postX;

    const stemGeo = makeLatheProfile([
      [0, L.finialTopY - 0.016],
      [0.016, L.finialTopY - 0.016],
      [0.016, L.signBotY + 0.016],
      [0, L.signBotY + 0.016]
    ], 16);
    const stem = markNamedPart(makeMesh('sign_mount_stem', stemGeo, matMetal));
    stem.position.set(sx, 0, 0);
    animGroup.add(stem);
    stemGeo.dispose();

    const collarNutGeo = makeLatheProfile([
      [0, L.finialTopY - 0.004],
      [0.028, L.finialTopY - 0.004],
      [0.028, L.finialTopY + 0.022],
      [0.022, L.finialTopY + 0.028],
      [0, L.finialTopY + 0.028]
    ], 16);
    const collarNut = makeMesh('sign_collar_nut', collarNutGeo, matTrim);
    collarNut.position.set(sx, 0, 0);
    animGroup.add(collarNut);
    collarNutGeo.dispose();

    const signBodyGeo = makeRoundedBox(L.signW - 0.012, L.signH - 0.012, L.signD, 0.006, 1, L.smoothness);
    const signBody = markNamedPart(makeMesh('sign_topper_board', signBodyGeo, matFrame));
    signBody.position.set(sx, L.signCenterY, 0);
    animGroup.add(signBody);
    signBodyGeo.dispose();

    const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, 0.020, L.signD + 0.012, 0.005, 1, L.smoothness));
    const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, L.signH - 0.024, L.signD + 0.012, 0.005, 1, L.smoothness));
    const topRail = makeMesh('sign_frame_top', railHGeo, matMetal);
    topRail.position.set(sx, L.signCenterY + L.signH * 0.5 - 0.010, 0);
    const botRail = makeMesh('sign_frame_bot', railHGeo, matMetal);
    botRail.position.set(sx, L.signCenterY - L.signH * 0.5 + 0.010, 0);
    const leftRail = makeMesh('sign_frame_l', railVGeo, matMetal);
    leftRail.position.set(sx - L.signW * 0.5 + 0.010, L.signCenterY, 0);
    const rightRail = makeMesh('sign_frame_r', railVGeo, matMetal);
    rightRail.position.set(sx + L.signW * 0.5 - 0.010, L.signCenterY, 0);
    animGroup.add(topRail, botRail, leftRail, rightRail);
    railHGeo.dispose();
    railVGeo.dispose();

    const signLedGeo = makeRoundedBox(L.signW - 0.048, 0.010, L.signD + 0.016, 0.003, 1, 2.2);
    const signLed = makeMesh('sign_topper_led', signLedGeo, matLed, false);
    signLed.position.set(sx, L.signCenterY + L.signH * 0.5 + 0.003, 0);
    animGroup.add(signLed);
    signLedGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_sign_topper_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = pal.signStripe;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);

      ctx2d.fillStyle = pal.signStripe;
      ctx2d.fillRect(36, 46, w - 72, 16);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.signTitle, w * 0.5, 134, w - 84);

      ctx2d.fillStyle = pal.signStripe;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, 248);
      ctx2d.lineTo(w * 0.58, 248);
      ctx2d.lineTo(w * 0.58, 212);
      ctx2d.lineTo(w * 0.78, 272);
      ctx2d.lineTo(w * 0.58, 332);
      ctx2d.lineTo(w * 0.58, 296);
      ctx2d.lineTo(w * 0.24, 296);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#E8EEF5';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText(pal.signSub, w * 0.5, 412, w - 84);
    }, { width: 384, height: 512, roughness: 0.22, metalness: 0.06 });

    mountSurfaceDecal('sign_front_decal', signBody, matSignDecal, [L.signW - 0.052, L.signH - 0.052], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('sign_back_decal', signBody, matSignDecal, [L.signW - 0.052, L.signH - 0.052], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [L.postX, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_stanchion_barrier',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}