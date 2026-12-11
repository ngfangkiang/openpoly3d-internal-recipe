// Asset: safety_hazard_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Industrial freestanding safety hazard signboard with ballast base, twin stanchions,
// recessed double-sided hazard graphics, optional sub-plaque, and caged night beacons.

export const meta = {
  id: 'safety_hazard_sign',
  name: 'Safety Hazard Sign',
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
  affordances: ['placeable_floor', 'hazard_signifier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['signage', 'safety', 'hazard', 'warning', 'industrial', 'construction', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for additional status beacons, sensors, or VFX signifiers',
    slot_1: 'Front ballast base ledge for small safety props or portable pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'caution_yellow',
      options: ['caution_yellow', 'danger_crimson', 'high_voltage_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.90,
      max: 3.10,
      step: 0.10
    },
    hasWarningBeacons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubPlaque: {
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
      label: 'Caution Hazard Sign',
      values: {
        colorway: 'caution_yellow',
        accentColor: '',
        signHeight: 2.45,
        hasWarningBeacons: true,
        hasSubPlaque: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Utility Sign',
      values: {
        colorway: 'caution_yellow',
        accentColor: '',
        signHeight: 1.90,
        hasWarningBeacons: false,
        hasSubPlaque: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand High-Voltage Sign',
      values: {
        colorway: 'high_voltage_orange',
        accentColor: '',
        signHeight: 3.10,
        hasWarningBeacons: true,
        hasSubPlaque: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Danger Beacon Sign',
      values: {
        colorway: 'danger_crimson',
        accentColor: '#FF9E2C',
        signHeight: 2.55,
        hasWarningBeacons: true,
        hasSubPlaque: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Beacon-Only Warning Sign',
      values: {
        colorway: 'high_voltage_orange',
        accentColor: '#00E5FF',
        signHeight: 2.25,
        hasWarningBeacons: true,
        hasSubPlaque: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'industrial_barricade_gate',
    'portable_work_light_tower',
    'hazard_stripe_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['caution_yellow', 'danger_crimson', 'high_voltage_orange'], 'caution_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 1.90, 3.10, 2.45);
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const hasSubPlaque = options.hasSubPlaque !== undefined ? Boolean(options.hasSubPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasWarningBeacons, hasSubPlaque, nightMode, scale: scaleVal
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
    caution_yellow: {
      body: '#F2B83B',
      rubber: '#262A30',
      steel: '#9AA6B4',
      iron: '#3A414A',
      accent: '#FF9E2C',
      decalBg: '#F4BE37',
      decalFg: '#1D2127',
      title: 'CAUTION',
      sub: 'HAZARD AREA'
    },
    danger_crimson: {
      body: '#C93B4B',
      rubber: '#22262C',
      steel: '#B8C4D0',
      iron: '#353C46',
      accent: '#FF3B6B',
      decalBg: '#C93B4B',
      decalFg: '#FFF6E5',
      title: 'DANGER',
      sub: 'KEEP CLEAR'
    },
    high_voltage_orange: {
      body: '#E86A2C',
      rubber: '#24282E',
      steel: '#94A1AF',
      iron: '#383F48',
      accent: '#00E5FF',
      decalBg: '#E86A2C',
      decalFg: '#1B1F24',
      title: 'WARNING',
      sub: 'HIGH VOLTAGE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.caution_yellow;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = signHeight * S;
  const baseW = 1.08 * S;
  const baseD = 0.62 * S;
  const baseH = 0.14 * S;
  const plinthW = 0.88 * S;
  const plinthD = 0.44 * S;
  const plinthH = 0.09 * S;
  const postHalfSpanX = 0.31 * S;
  const rPost = 0.036 * S;
  const boardW = 0.98 * S;
  const boardH = 0.78 * S;
  const boardD = 0.088 * S;
  const boardY = totalH - 0.56 * S;
  const postBotY = baseH + plinthH - 0.03 * S;
  const postTopY = hasWarningBeacons ? (totalH - 0.14 * S) : (boardY + boardH * 0.5 + 0.05 * S);
  const subW = 0.86 * S;
  const subH = 0.24 * S;
  const subD = 0.064 * S;
  const subY = boardY - boardH * 0.5 - 0.075 * S - subH * 0.5;
  const beaconBarY = totalH - 0.12 * S;
  const beaconHalfX = postHalfSpanX;
  const rBeacon = 0.056 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const L = strictLayout({
    S, totalH, baseW, baseD, baseH, plinthW, plinthD, plinthH,
    postHalfSpanX, rPost, boardW, boardH, boardD, boardY, postBotY, postTopY,
    subW, subH, subD, subY, beaconBarY, beaconHalfX, rBeacon, smoothness
  });

  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_base_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_post_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_frame_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: accentHex, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_reflector_strip', 'emissive_core', {
    color: pal.body, roughness: 0.22, metalness: 0.14,
    emissive: accentHex, emissiveIntensity: nightMode ? 0.92 : 0.05,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.05,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.caution_yellow;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_base_rubber) matByName.mat_base_rubber.color.set(p.rubber);
    if (matByName.mat_post_steel) matByName.mat_post_steel.color.set(p.steel);
    if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(aHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(aHex);
      setDayEmissive(matByName.mat_beacon_core, aHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, aHex, 1.55);
    }
    if (matByName.mat_reflector_strip) {
      matByName.mat_reflector_strip.color.set(p.body);
      setDayEmissive(matByName.mat_reflector_strip, aHex, 0.05);
      setNightEmissive(matByName.mat_reflector_strip, aHex, 0.92);
    }
  });

  // 1. Weighted Rubber & Steel Ballast Base
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smoothness, 0.92);
  const baseMesh = markNamedPart(makeMesh('base_rubber_slab', baseGeo, matRubber));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothness, 0.90));
  const plinthMesh = markNamedPart(makeMesh('base_steel_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.baseH + L.plinthH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const anchorBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 6));
  const cornerPadGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.14 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`base_corner_pad_${tag}`, cornerPadGeo, matIron);
      pad.position.set(sx * (L.baseW * 0.5 - 0.10 * S), L.baseH + 0.004 * S, sz * (L.baseD * 0.5 - 0.10 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`base_anchor_bolt_${tag}`, anchorBoltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.10 * S), L.baseH + 0.014 * S, sz * (L.baseD * 0.5 - 0.10 * S));
      animGroup.add(bolt);
    }

    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.03 * S), L.baseH * 0.55, -0.10 * S],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.baseH * 0.55, -0.075 * S],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.baseH * 0.55, 0.075 * S],
      [sx * (L.baseW * 0.5 - 0.03 * S), L.baseH * 0.55, 0.10 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 14, 8, { profile: 'round' });
    const handleMesh = makeMesh(`base_carry_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  anchorBoltGeo.dispose();
  cornerPadGeo.dispose();

  const reflGeo = makeRoundedBox(L.plinthW * 0.62, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const refl = makeMesh(`base_reflector_${tag}`, reflGeo, matReflector, false);
    refl.position.set(0, L.baseH + L.plinthH * 0.45, sz * (L.plinthD * 0.5 + 0.004 * S));
    animGroup.add(refl);
  }
  reflGeo.dispose();

  // 2. Twin Steel Stanchion Posts & Cross-Bracing
  const postLen = L.postTopY - L.postBotY;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.95, 0],
    [L.rPost * 1.95, 0.038 * S],
    [L.rPost * 1.35, 0.056 * S],
    [L.rPost, 0.072 * S],
    [L.rPost, postLen - 0.024 * S],
    [L.rPost * 1.18, postLen - 0.012 * S],
    [L.rPost * 0.85, postLen],
    [0, postLen]
  ], 14);
  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.42, 0], [L.rPost * 1.42, 0.06 * S], [0, 0.06 * S]
  ], 12));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stanchion_post_${side}`, postGeo, matSteel));
    post.position.set(sx * L.postHalfSpanX, L.postBotY, 0);
    animGroup.add(post);

    const collar = makeMesh(`stanchion_collar_${side}`, midCollarGeo, matIron);
    collar.position.set(sx * L.postHalfSpanX, L.postBotY + postLen * 0.34, 0);
    animGroup.add(collar);
  }
  postGeo.dispose();
  midCollarGeo.dispose();

  const braceLowY = L.postBotY + Math.min(0.42 * S, (L.boardY - L.boardH * 0.5 - L.postBotY) * 0.42);
  const lowBar = markNamedPart(makeStrutBetween(
    'stanchion_crossbar_low',
    [-L.postHalfSpanX, braceLowY, 0],
    [L.postHalfSpanX, braceLowY, 0],
    0.022 * S,
    matIron,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  ));
  if (lowBar) {
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.052 * S, 0.010 * S, 1, 2.5));
    const gusset = makeMesh('crossbar_center_gusset', gussetGeo, matBody);
    gusset.position.set(0, braceLowY, 0);
    animGroup.add(gusset);
    gussetGeo.dispose();
  }

  // 3. Main Recessed Hazard Signboard (Front + Back Detailed)
  const signFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, 0.054 * S, 0.020 * S, 0.016 * S, { upAxis: '+z' }
  ));
  const signFrame = markNamedPart(makeMesh('sign_main_frame', signFrameGeo, matBody));
  signFrame.position.set(0, L.boardY, 0.036 * S);
  animGroup.add(signFrame);
  signFrameGeo.dispose();

  const frontPlateGeo = makeRoundedBox(
    L.boardW - 0.116 * S, L.boardH - 0.116 * S, 0.014 * S, 0.005 * S, 1, 2.4
  );
  const frontPlate = markNamedPart(makeMesh('sign_front_plate', frontPlateGeo, matIron));
  frontPlate.position.set(0, L.boardY, 0.036 * S + L.boardD * 0.5 - 0.020 * S + 0.008 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    // Perimeter hazard chevron border
    const bw = Math.round(w * 0.085);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(0, 0, w, h);
    ctx2d.rect(bw, bw, w - bw * 2, h - bw * 2);
    ctx2d.clip('evenodd');
    ctx2d.fillStyle = pal.decalFg;
    const step = 44;
    for (let x = -h; x < w + h; x += step * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + step, 0);
      ctx2d.lineTo(x + step - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Inner framing border
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(bw + 6, bw + 6, w - (bw + 6) * 2, h - (bw + 6) * 2);

    // Top banner bar
    const banH = Math.round(h * 0.20);
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.fillRect(bw + 16, bw + 16, w - (bw + 16) * 2, banH);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, bw + 16 + banH * 0.52, w - (bw + 32) * 2);

    // Hazard warning triangle
    const cx = w * 0.5;
    const triTopY = bw + 16 + banH + 26;
    const triBotY = h - bw - 34;
    const triHalfW = (triBotY - triTopY) * 0.62;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, triTopY);
    ctx2d.lineTo(cx + triHalfW, triBotY);
    ctx2d.lineTo(cx - triHalfW, triBotY);
    ctx2d.closePath();
    ctx2d.lineJoin = 'round';
    ctx2d.lineWidth = 22;
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.stroke();
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fill();

    // Exclamation mark inside triangle
    ctx2d.fillStyle = pal.decalFg;
    const barTop = triTopY + (triBotY - triTopY) * 0.30;
    const barBot = triTopY + (triBotY - triTopY) * 0.70;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 18, barTop);
    ctx2d.lineTo(cx + 18, barTop);
    ctx2d.lineTo(cx + 11, barBot);
    ctx2d.lineTo(cx - 11, barBot);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(cx, triTopY + (triBotY - triTopY) * 0.83, 15, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 408, roughness: 0.36, metalness: 0.06, transparent: false });

  mountSurfaceDecal('sign_front_graphic', frontPlate, matFrontDecal, [L.boardW - 0.132 * S, L.boardH - 0.132 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-3/4 structural rails, post clamps, and rear spec plate
  const backPlateGeo = makeRoundedBox(L.boardW * 0.76, L.boardH * 0.64, 0.018 * S, 0.006 * S, 1, 2.5);
  const backPlate = markNamedPart(makeMesh('sign_back_panel', backPlateGeo, matIron));
  backPlate.position.set(0, L.boardY, 0.036 * S - L.boardD * 0.5 - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(24, 24, w - 48, 36);
    ctx2d.fillStyle = '#1D2127';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAFETY SPEC · ISO-7010', w * 0.5, 42, w - 64);
    ctx2d.fillStyle = '#DDE5EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS-A INDUSTRIAL SIGN', w * 0.5, 92, w - 64);
    ctx2d.fillText('REFLECTIVE · ZONE 01', w * 0.5, 124, w - 64);
  }, { width: 384, height: 160, roughness: 0.44, metalness: 0.14, transparent: false });

  mountSurfaceDecal('sign_back_spec_plate', backPlate, matBackDecal, [L.boardW * 0.56, L.boardH * 0.30], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.88, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.75, 0.068 * S, L.rPost * 2.85, 0.012 * S, 1, 2.5));
  for (const [rTag, ry] of [['top', L.boardY + L.boardH * 0.28], ['bot', L.boardY - L.boardH * 0.28]]) {
    const rail = makeMesh(`sign_rear_rail_${rTag}`, railGeo, matSteel);
    rail.position.set(0, ry, 0.036 * S - L.boardD * 0.5 - 0.022 * S);
    animGroup.add(rail);

    for (const sx of [-1, 1]) {
      const clampMesh = makeMesh(`sign_post_clamp_${rTag}_${sx > 0 ? 'l' : 'r'}`, clampGeo, matIron);
      clampMesh.position.set(sx * L.postHalfSpanX, ry, -0.006 * S);
      animGroup.add(clampMesh);
    }
  }
  railGeo.dispose();
  clampGeo.dispose();

  // Chunky 1.5x corner bumpers & domed rivets on main board
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.018 * S, 0.016 * S, 1, 2.5));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`board_corner_${cTag}`, bumperGeo, matIron);
      bumper.position.set(sx * (L.boardW * 0.5 - 0.028 * S), L.boardY + sy * (L.boardH * 0.5 - 0.028 * S), 0.036 * S);
      animGroup.add(bumper);

      const rivet = makeMesh(`board_rivet_${cTag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.028 * S), L.boardY + sy * (L.boardH * 0.5 - 0.028 * S), 0.036 * S + L.boardD * 0.5 + 0.011 * S);
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();

  // 4. Optional Lower Auxiliary Sub-Plaque
  if (hasSubPlaque) {
    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.016 * S, 2, L.smoothness));
    const subMesh = markNamedPart(makeMesh('sign_sub_plaque', subGeo, matIron));
    subMesh.position.set(0, L.subY, 0.032 * S);
    animGroup.add(subMesh);
    subGeo.dispose();

    const matSubDecal = makeCanvasDecal('mat_sub_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D2127';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.decalBg;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.sub, w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 144, roughness: 0.36, metalness: 0.08, transparent: false });

    mountSurfaceDecal('sign_sub_graphic', subMesh, matSubDecal, [L.subW - 0.06 * S, L.subH - 0.05 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const subClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.5, 0.06 * S, L.rPost * 2.6, 0.010 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sc = makeMesh(`sub_plaque_clamp_${sx > 0 ? 'l' : 'r'}`, subClampGeo, matSteel);
      sc.position.set(sx * L.postHalfSpanX, L.subY, -0.004 * S);
      animGroup.add(sc);
    }
    subClampGeo.dispose();
  }

  // 5. Optional Twin Caged Warning Beacons + Asymmetric Power Conduit
  if (hasWarningBeacons) {
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postHalfSpanX * 2 + 0.14 * S, 0.056 * S, 0.068 * S, 0.012 * S, 1, 2.5));
    const barMesh = markNamedPart(makeMesh('beacon_crossbar', barGeo, matIron));
    barMesh.position.set(0, L.beaconBarY, 0);
    animGroup.add(barMesh);
    barGeo.dispose();

    const bBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.036 * S], [L.rBeacon * 0.96, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const bCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.52, 0)));
    const bDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.92, 0.068 * S], [L.rBeacon * 0.72, 0.105 * S], [L.rBeacon * 0.36, 0.124 * S], [0, 0.130 * S]
    ], 16);
    const bCapGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.42, 0], [L.rBeacon * 0.38, 0.014 * S], [0, 0.018 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * L.beaconHalfX;
      const by = L.beaconBarY + 0.022 * S;

      const bBase = markNamedPart(makeMesh(`beacon_housing_${side}`, bBaseGeo, matIron));
      bBase.position.set(bx, by, 0);
      animGroup.add(bBase);

      const bCore = makeMesh(`beacon_core_${side}`, bCoreGeo, matBeaconCore, false);
      bCore.position.set(bx, by + 0.095 * S, 0);
      bCore.scale.set(0.85, 1.35, 0.85);
      animGroup.add(bCore);

      const bDome = markNamedPart(makeMesh(`beacon_dome_${side}`, bDomeGeo, matGlass, false));
      bDome.position.set(bx, by + 0.046 * S, 0);
      animGroup.add(bDome);

      const bCap = makeMesh(`beacon_cap_${side}`, bCapGeo, matSteel);
      bCap.position.set(bx, by + 0.172 * S, 0);
      animGroup.add(bCap);

      for (let ri = 0; ri < 3; ri++) {
        const ang = (ri * Math.PI * 2) / 3 + Math.PI / 6;
        const rCage = L.rBeacon * 1.06;
        makeStrutBetween(
          `beacon_cage_${side}_${ri + 1}`,
          [bx + Math.cos(ang) * rCage, by + 0.032 * S, Math.sin(ang) * rCage],
          [bx + Math.cos(ang) * (L.rBeacon * 0.34), by + 0.176 * S, Math.sin(ang) * (L.rBeacon * 0.34)],
          0.006 * S,
          matSteel,
          { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    bBaseGeo.dispose();
    bCoreGeo.dispose();
    bDomeGeo.dispose();
    bCapGeo.dispose();

    // Asymmetric left-side power junction box + conduit cable
    const jBoxY = L.boardY - L.boardH * 0.18;
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.14 * S, 0.072 * S, 0.012 * S, 1, 2.5));
    const jBox = markNamedPart(makeMesh('power_junction_box', jBoxGeo, matIron));
    jBox.position.set(L.postHalfSpanX + L.rPost + 0.032 * S, jBoxY, -0.022 * S);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const jLed = makeMesh('power_status_led', rivetGeo, matBeaconCore, false);
    jLed.position.set(L.postHalfSpanX + L.rPost + 0.076 * S, jBoxY + 0.032 * S, -0.022 * S);
    animGroup.add(jLed);

    const conduitPts = [
      [L.postHalfSpanX + L.rPost + 0.032 * S, jBoxY + 0.055 * S, -0.022 * S],
      [L.postHalfSpanX + L.rPost + 0.062 * S, L.boardY + L.boardH * 0.25, -0.035 * S],
      [L.postHalfSpanX + L.rPost + 0.052 * S, L.beaconBarY - 0.05 * S, -0.025 * S],
      [L.postHalfSpanX + 0.02 * S, L.beaconBarY, 0]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.011 * S, 16, 8, { profile: 'round' });
    const conduitMesh = makeMesh('power_conduit_cable', conduitGeo, matRubber);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Sockets & Analytical Colliders
  const topSocketY = hasWarningBeacons ? (L.beaconBarY + 0.21 * S) : (L.boardY + L.boardH * 0.5 + 0.015 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.baseH + L.plinthH - 0.01 * S, L.baseD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_sign_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.baseH + L.plinthH) * 0.5, 0],
    halfExtents: [L.baseW * 0.5, (L.baseH + L.plinthH) * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_sign_upper',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.baseH + L.plinthH + topSocketY) * 0.5, 0.02 * S],
    halfExtents: [L.boardW * 0.5, (topSocketY - L.baseH - L.plinthH) * 0.5, 0.12 * S],
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}