// Asset: stanchion_post | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Crowd-control stanchion post with weighted dome base, retractable belt / draped velvet rope, LED status ring, and double-sided sign topper.

export const meta = {
  id: 'stanchion_post',
  name: 'Crowd Control Stanchion Post',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crowd_barrier', 'wayfinding_signage', 'customizable_colorway'],
  sceneTags: ['stanchion', 'queue', 'barrier', 'signage', 'lobby', 'airport', 'museum', 'vip'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown or sign topper mount for optional status beacon or small prop',
    slot_1: 'Right-side (+X) barrier belt or velvet rope attachment anchor',
    slot_2: 'Left-side (-X) barrier belt or velvet rope receiving dock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'airport_chrome', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.82,
      max: 1.18,
      step: 0.04
    },
    barrierStyle: {
      type: 'select',
      group: 'structure',
      default: 'retractable_belt',
      options: ['retractable_belt', 'velvet_rope', 'standalone_post']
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
      label: 'VIP Brass Queue Stanchion',
      values: { colorway: 'royal_brass', accentColor: '', postHeight: 0.98, barrierStyle: 'retractable_belt', hasSignTopper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Post',
      values: { colorway: 'matte_obsidian', accentColor: '', postHeight: 0.82, barrierStyle: 'standalone_post', hasSignTopper: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gala Velvet Rope',
      values: { colorway: 'royal_brass', accentColor: '', postHeight: 1.14, barrierStyle: 'velvet_rope', hasSignTopper: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Terminal LED Barrier',
      values: { colorway: 'airport_chrome', accentColor: '#00E5FF', postHeight: 1.02, barrierStyle: 'retractable_belt', hasSignTopper: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Red Carpet Rope Post',
      values: { colorway: 'matte_obsidian', accentColor: '#FF3B6B', postHeight: 0.94, barrierStyle: 'velvet_rope', hasSignTopper: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'queue_sign_stand',
    'velvet_rope_segment',
    'airport_check_in_kiosk',
    'digital_wayfinding_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'airport_chrome', 'matte_obsidian'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.82, 1.18, 0.98);
  const barrierStyle = pick(options.barrierStyle, ['retractable_belt', 'velvet_rope', 'standalone_post'], 'retractable_belt');
  const hasSignTopper = options.hasSignTopper !== undefined ? Boolean(options.hasSignTopper) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, barrierStyle, hasSignTopper, nightMode, scale: scaleVal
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
    royal_brass:    { metal: '#D4A24C', darkMetal: '#4A3F32', hardware: '#E8BD68', rubber: '#2B3038', fabric: '#C93B4B', led: '#FF9E2C', signBg: '#1E2430', signInk: '#FFF6E5' },
    airport_chrome: { metal: '#B8C4D0', darkMetal: '#3E4652', hardware: '#D4DEE8', rubber: '#2E333B', fabric: '#2F6FD6', led: '#00E5FF', signBg: '#182A45', signInk: '#EEF5FB' },
    matte_obsidian: { metal: '#3A414A', darkMetal: '#262B33', hardware: '#D4A24C', rubber: '#1F232A', fabric: '#D99B26', led: '#FF3B6B', signBg: '#1C1F26', signInk: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const fabricHex = resolveHex(accentColor, pal.fabric);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBase = 0.175 * S;
  const rubberH = 0.018 * S;
  const rDome = 0.162 * S;
  const baseH = 0.068 * S;
  const collarH = 0.036 * S;
  const rShaft = 0.034 * S;
  const headH = 0.112 * S;
  const rHead = 0.048 * S;
  const postTopY = postHeight * S;
  const headBotY = postTopY - headH;
  const headCenterY = headBotY + headH * 0.5;
  const signStemH = 0.056 * S;
  const signW = 0.255 * S;
  const signH = 0.335 * S;
  const signD = 0.022 * S;
  const signCenterY = postTopY + signStemH + signH * 0.5;
  const signTopY = postTopY + signStemH + signH;
  const beltLen = 0.42 * S;
  const beltH = 0.052 * S;
  const beltT = 0.006 * S;
  const rRope = 0.019 * S;

  const L = strictLayout({
    S, rBase, rubberH, rDome, baseH, collarH, rShaft, headH, rHead,
    postTopY, headBotY, headCenterY, signStemH, signW, signH, signD,
    signCenterY, signTopY, beltLen, beltH, beltT, rRope
  });

  const matMetal = makeMat('mat_stanchion_metal', 'primary_surface', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_stanchion_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_stanchion_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stanchion_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matFabric = makeMat('mat_stanchion_fabric', 'cloth_accent', {
    color: fabricHex, roughness: 0.78, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_stanchion_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const fHex = rHex(applied.accentColor, p.fabric);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_dark_metal) matByName.mat_stanchion_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_stanchion_hardware) matByName.mat_stanchion_hardware.color.set(p.hardware);
    if (matByName.mat_stanchion_rubber) matByName.mat_stanchion_rubber.color.set(p.rubber);
    if (matByName.mat_stanchion_fabric) matByName.mat_stanchion_fabric.color.set(fHex);
    if (matByName.mat_stanchion_led) {
      matByName.mat_stanchion_led.color.set(lHex);
      setDayEmissive(matByName.mat_stanchion_led, lHex, 0.16);
      setNightEmissive(matByName.mat_stanchion_led, lHex, 1.35);
    }
  });

  // 1. Weighted floor-safe rubber rim + sculpted bell dome base
  const rubberGeo = makeLatheProfile([
    [0, 0],
    [L.rBase - 0.004 * S, 0],
    [L.rBase, 0.004 * S],
    [L.rBase, L.rubberH - 0.004 * S],
    [L.rBase - 0.006 * S, L.rubberH],
    [0, L.rubberH]
  ], 28);
  const rubberRim = markNamedPart(makeMesh('stanchion_rubber_rim', rubberGeo, matRubber));
  animGroup.add(rubberRim);
  rubberGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.rubberH - 0.006 * S],
    [L.rDome, L.rubberH - 0.006 * S],
    [L.rDome, L.rubberH + 0.010 * S],
    [L.rDome * 0.88, L.rubberH + 0.026 * S],
    [L.rDome * 0.62, L.baseH - 0.014 * S],
    [0.056 * S, L.baseH - 0.004 * S],
    [0.052 * S, L.baseH],
    [0, L.baseH]
  ], 28);
  const baseDome = markNamedPart(makeMesh('stanchion_base_dome', domeGeo, matMetal));
  animGroup.add(baseDome);
  domeGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH - 0.008 * S],
    [0.058 * S, L.baseH - 0.008 * S],
    [0.058 * S, L.baseH + 0.010 * S],
    [0.048 * S, L.baseH + 0.020 * S],
    [0.044 * S, L.baseH + L.collarH],
    [0, L.baseH + L.collarH]
  ], 22));
  const baseCollar = markNamedPart(makeMesh('stanchion_base_collar', baseCollarGeo, matDarkMetal));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const bolt = makeMesh(`stanchion_base_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.cos(ang) * 0.095 * S, L.baseH - 0.014 * S, Math.sin(ang) * 0.095 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Sculpted upright column with subtle architectural bead rings & dark grip sleeve
  const shaftBotY = L.baseH + L.collarH - 0.010 * S;
  const shaftTopY = L.headBotY + 0.012 * S;
  const midBandY0 = shaftBotY + (shaftTopY - shaftBotY) * 0.44;
  const midBandY1 = midBandY0 + 0.048 * S;
  const shaftGeo = makeLatheProfile([
    [0, shaftBotY],
    [L.rShaft + 0.004 * S, shaftBotY],
    [L.rShaft + 0.004 * S, shaftBotY + 0.016 * S],
    [L.rShaft, shaftBotY + 0.024 * S],
    [L.rShaft, midBandY0 - 0.012 * S],
    [L.rShaft + 0.003 * S, midBandY0 - 0.006 * S],
    [L.rShaft, midBandY0],
    [L.rShaft, midBandY1],
    [L.rShaft + 0.003 * S, midBandY1 + 0.006 * S],
    [L.rShaft, midBandY1 + 0.012 * S],
    [L.rShaft, shaftTopY - 0.016 * S],
    [L.rShaft + 0.005 * S, shaftTopY],
    [0, shaftTopY]
  ], 24);
  const postShaft = markNamedPart(makeMesh('stanchion_post_shaft', shaftGeo, matMetal));
  animGroup.add(postShaft);
  shaftGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, midBandY0],
    [L.rShaft + 0.005 * S, midBandY0],
    [L.rShaft + 0.006 * S, midBandY0 + 0.006 * S],
    [L.rShaft + 0.006 * S, midBandY1 - 0.006 * S],
    [L.rShaft + 0.005 * S, midBandY1],
    [0, midBandY1]
  ], 24);
  const midSleeve = markNamedPart(makeMesh('stanchion_mid_sleeve', sleeveGeo, matRubber));
  animGroup.add(midSleeve);
  sleeveGeo.dispose();

  // 3. Top cassette / crown head housing + localized LED status ring
  const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.headBotY],
    [L.rShaft + 0.006 * S, L.headBotY],
    [L.rHead, L.headBotY + 0.012 * S],
    [L.rHead, L.postTopY - 0.022 * S],
    [L.rHead - 0.005 * S, L.postTopY - 0.018 * S],
    [L.rHead - 0.005 * S, L.postTopY - 0.008 * S],
    [L.rHead - 0.002 * S, L.postTopY - 0.005 * S],
    [L.rHead - 0.008 * S, L.postTopY],
    [0, L.postTopY]
  ], 24));
  const headHousing = markNamedPart(makeMesh('stanchion_head_housing', headGeo, matDarkMetal));
  animGroup.add(headHousing);
  headGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rHead - 0.002 * S, 0.0048 * S, 8, 24);
  const ledRing = markNamedPart(makeMesh('stanchion_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.postTopY - 0.013 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const capTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.postTopY - 0.006 * S],
    [L.rHead - 0.008 * S, L.postTopY - 0.006 * S],
    [L.rHead - 0.012 * S, L.postTopY + 0.008 * S],
    [0, L.postTopY + 0.008 * S]
  ], 22));
  const headCap = markNamedPart(makeMesh('stanchion_head_cap', capTrimGeo, matHardware));
  animGroup.add(headCap);
  capTrimGeo.dispose();

  // 4-way receiving docks or rope collar rings
  const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  const dockSlotGeo = makeRoundedBox(0.008 * S, 0.052 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);

  const dockDirs = [
    { key: 'l', x: -1, z: 0, rotY: Math.PI },
    { key: 'f', x: 0, z: 1, rotY: -Math.PI * 0.5 },
    { key: 'b', x: 0, z: -1, rotY: Math.PI * 0.5 }
  ];
  if (barrierStyle === 'standalone_post') {
    dockDirs.push({ key: 'r', x: 1, z: 0, rotY: 0 });
  }

  if (barrierStyle === 'velvet_rope') {
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
    const lugGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.008 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const [tag, dx, dz, ry] of [['r', 1, 0, 0], ['l', -1, 0, Math.PI], ['f', 0, 1, -Math.PI * 0.5], ['b', 0, -1, Math.PI * 0.5]]) {
      const lug = makeMesh(`stanchion_rope_lug_${tag}`, lugGeo, matHardware);
      lug.position.set(dx * (L.rHead - 0.004 * S), L.headCenterY, dz * (L.rHead - 0.004 * S));
      lug.rotation.z = dx !== 0 ? -dx * Math.PI * 0.5 : 0;
      lug.rotation.x = dz !== 0 ? dz * Math.PI * 0.5 : 0;
      animGroup.add(lug);

      const ring = makeMesh(`stanchion_rope_ring_${tag}`, ringGeo, matHardware);
      ring.position.set(dx * (L.rHead + 0.018 * S), L.headCenterY, dz * (L.rHead + 0.018 * S));
      ring.rotation.y = ry;
      animGroup.add(ring);
    }
    ringGeo.dispose();
    lugGeo.dispose();

    // Draped front catenary plush velvet rope anchored cleanly into +X and -X rings
    const ropePts = [];
    const segCount = 14;
    const anchorX = L.rHead + 0.022 * S;
    for (let i = 0; i <= segCount; i++) {
      const t = i / segCount;
      const ang = t * Math.PI;
      const px = Math.cos(ang) * anchorX;
      const pz = Math.sin(ang) * (0.165 * S);
      const py = L.headCenterY - Math.sin(ang) * (0.24 * S);
      ropePts.push([px, py, pz]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 12, { capEnds: true });
    const velvetRope = markNamedPart(makeMesh('stanchion_velvet_rope', ropeGeo, matFabric));
    animGroup.add(velvetRope);
    ropeGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S], [L.rRope + 0.003 * S, -0.024 * S], [L.rRope + 0.004 * S, 0.010 * S],
      [0.010 * S, 0.026 * S], [0, 0.026 * S]
    ], 14));
    for (const [sideTag, sgn] of [['r', 1], ['l', -1]]) {
      const ferrule = makeMesh(`stanchion_rope_ferrule_${sideTag}`, ferruleGeo, matHardware);
      ferrule.position.set(sgn * anchorX, L.headCenterY - 0.018 * S, 0.018 * S);
      ferrule.rotation.set(0.32, 0, -sgn * 0.24);
      animGroup.add(ferrule);
    }
    ferruleGeo.dispose();

    if (!hasSignTopper) {
      const finialGeo = makeLatheProfile([
        [0, L.postTopY + 0.002 * S],
        [0.022 * S, L.postTopY + 0.002 * S],
        [0.016 * S, L.postTopY + 0.020 * S],
        [0.036 * S, L.postTopY + 0.044 * S],
        [0.042 * S, L.postTopY + 0.064 * S],
        [0.034 * S, L.postTopY + 0.086 * S],
        [0.018 * S, L.postTopY + 0.098 * S],
        [0, L.postTopY + 0.102 * S]
      ], 22);
      const ballFinial = markNamedPart(makeMesh('stanchion_ball_finial', finialGeo, matHardware));
      animGroup.add(ballFinial);
      finialGeo.dispose();
    }
  } else {
    for (const d of dockDirs) {
      const dock = makeMesh(`stanchion_dock_${d.key}`, dockGeo, matMetal);
      dock.position.set(d.x * (L.rHead + 0.004 * S), L.headCenterY, d.z * (L.rHead + 0.004 * S));
      dock.rotation.y = d.rotY;
      animGroup.add(dock);

      const slot = makeMesh(`stanchion_dock_slot_${d.key}`, dockSlotGeo, matRubber);
      slot.position.set(d.x * (L.rHead + 0.011 * S), L.headCenterY, d.z * (L.rHead + 0.011 * S));
      slot.rotation.y = d.rotY;
      animGroup.add(slot);

      const riv = makeMesh(`stanchion_dock_rivet_${d.key}`, rivetGeo, matHardware);
      riv.position.set(d.x * (L.rHead + 0.013 * S), L.headCenterY + 0.026 * S, d.z * (L.rHead + 0.013 * S));
      animGroup.add(riv);
    }

    if (barrierStyle === 'retractable_belt') {
      const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.026 * S, 0.005 * S, 1, 2.5));
      const nozzle = markNamedPart(makeMesh('stanchion_belt_nozzle', nozzleGeo, matHardware));
      nozzle.position.set(L.rHead + 0.006 * S, L.headCenterY, 0);
      animGroup.add(nozzle);
      nozzleGeo.dispose();

      const beltGeo = makeRoundedBox(L.beltLen, L.beltH, L.beltT, 0.0018 * S, 1, 2.4);
      const beltStrap = markNamedPart(makeMesh('stanchion_belt_strap', beltGeo, matFabric));
      beltStrap.position.set(L.rHead + 0.010 * S + L.beltLen * 0.5, L.headCenterY, 0);
      animGroup.add(beltStrap);
      beltGeo.dispose();

      const matBeltDecal = makeCanvasDecal('mat_stanchion_belt_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.globalAlpha = 0.85;
        ctx2d.fillRect(0, h * 0.14, w, h * 0.10);
        ctx2d.fillRect(0, h * 0.76, w, h * 0.10);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PLEASE WAIT HERE', w * 0.5, h * 0.52, w * 0.86);
      }, { width: 256, height: 64, roughness: 0.72, metalness: 0.02 });

      for (const faceDir of ['+z', '-z']) {
        mountSurfaceDecal(`stanchion_belt_text_${faceDir === '+z' ? 'f' : 'b'}`, beltStrap, matBeltDecal, [L.beltLen * 0.82, L.beltH * 0.76], {
          face: faceDir,
          surfaceOffset: 0.003 * S,
          parent: animGroup
        });
      }

      const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.034 * S], [0.018 * S, -0.030 * S], [0.022 * S, 0],
        [0.018 * S, 0.030 * S], [-0.016 * S, 0.034 * S]
      ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
      const beltClasp = markNamedPart(makeMesh('stanchion_belt_clasp', claspGeo, matDarkMetal));
      beltClasp.position.set(L.rHead + 0.010 * S + L.beltLen + 0.010 * S, L.headCenterY, 0);
      animGroup.add(beltClasp);
      claspGeo.dispose();

      const thumbLockGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.028 * S, 0.003 * S, 1, 2.4);
      const thumbLock = makeMesh('stanchion_belt_thumblock', thumbLockGeo, matHardware);
      thumbLock.position.set(L.rHead + 0.010 * S + L.beltLen + 0.012 * S, L.headCenterY + 0.024 * S, 0);
      animGroup.add(thumbLock);
      thumbLockGeo.dispose();
    }
  }
  dockGeo.dispose();
  dockSlotGeo.dispose();
  rivetGeo.dispose();

  // 4. Optional double-sided sign frame topper (unobstructed front + back 512px placards)
  let signFrameMesh = null;
  if (hasSignTopper) {
    const stemGeo = makeLatheProfile([
      [0, L.postTopY - 0.008 * S],
      [0.022 * S, L.postTopY - 0.008 * S],
      [0.022 * S, L.postTopY + 0.014 * S],
      [0.014 * S, L.postTopY + 0.020 * S],
      [0.014 * S, L.postTopY + L.signStemH + 0.012 * S],
      [0, L.postTopY + L.signStemH + 0.012 * S]
    ], 18);
    const signStem = markNamedPart(makeMesh('stanchion_sign_stem', stemGeo, matHardware));
    animGroup.add(signStem);
    stemGeo.dispose();

    const thumbScrewGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.006 * S, 0.012 * S], [0.011 * S, 0.014 * S],
      [0.011 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const thumbScrew = makeMesh('stanchion_sign_thumbscrew', thumbScrewGeo, matDarkMetal);
    thumbScrew.rotation.z = -Math.PI * 0.5;
    thumbScrew.position.set(0.014 * S, L.postTopY + L.signStemH * 0.45, 0);
    animGroup.add(thumbScrew);
    thumbScrewGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, 2, 2.45));
    signFrameMesh = markNamedPart(makeMesh('stanchion_sign_frame', frameGeo, matMetal));
    signFrameMesh.position.set(0, L.signCenterY, 0);
    animGroup.add(signFrameMesh);
    frameGeo.dispose();

    const barHGeo = makeRoundedBox(L.signW + 0.008 * S, 0.014 * S, L.signD + 0.006 * S, 0.004 * S, 1, 2.5);
    const barVGeo = makeRoundedBox(0.014 * S, L.signH - 0.018 * S, L.signD + 0.006 * S, 0.004 * S, 1, 2.5);
    for (const [tag, dy] of [['top', L.signH * 0.5 - 0.005 * S], ['bot', -L.signH * 0.5 + 0.005 * S]]) {
      const bar = makeMesh(`stanchion_sign_bezel_${tag}`, barHGeo, matHardware);
      bar.position.set(0, L.signCenterY + dy, 0);
      animGroup.add(bar);
    }
    for (const [tag, dx] of [['l', -L.signW * 0.5 + 0.005 * S], ['r', L.signW * 0.5 - 0.005 * S]]) {
      const bar = makeMesh(`stanchion_sign_bezel_${tag}`, barVGeo, matHardware);
      bar.position.set(dx, L.signCenterY, 0);
      animGroup.add(bar);
    }
    barHGeo.dispose();
    barVGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_stanchion_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = fabricHex;
      ctx2d.fillRect(0, 0, w, h * 0.22);

      ctx2d.strokeStyle = pal.hardware;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);

      ctx2d.fillStyle = pal.signInk;
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('QUEUE HERE', w * 0.5, h * 0.12, w * 0.80);

      // Clean directional arrow graphic
      ctx2d.fillStyle = ledHex;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.50, h * 0.34);
      ctx2d.lineTo(w * 0.68, h * 0.50);
      ctx2d.lineTo(w * 0.57, h * 0.50);
      ctx2d.lineTo(w * 0.57, h * 0.66);
      ctx2d.lineTo(w * 0.43, h * 0.66);
      ctx2d.lineTo(w * 0.43, h * 0.50);
      ctx2d.lineTo(w * 0.32, h * 0.50);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = pal.signInk;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('PLEASE WAIT', w * 0.5, h * 0.78, w * 0.78);
      ctx2d.font = '24px sans-serif';
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.fillText('NEXT AVAILABLE COUNTER', w * 0.5, h * 0.87, w * 0.78);
    }, {
      width: 512,
      height: 512,
      transparent: false,
      roughness: 0.16,
      metalness: 0.05
    });

    for (const faceDir of ['+z', '-z']) {
      mountSurfaceDecal(`stanchion_sign_placard_${faceDir === '+z' ? 'f' : 'b'}`, signFrameMesh, matSignDecal, [L.signW - 0.032 * S, L.signH - 0.032 * S], {
        face: faceDir,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
  }

  // 5. Sockets & Analytical Colliders
  const topSocketY = hasSignTopper ? L.signTopY : (barrierStyle === 'velvet_rope' ? L.postTopY + 0.102 * S : L.postTopY + 0.008 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rHead + 0.018 * S, L.headCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [-(L.rHead + 0.018 * S), L.headCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider([rubberRim, baseDome], {
    name: 'col_stanchion_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postShaft, headHousing], {
    name: 'col_stanchion_column',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (signFrameMesh) {
    addAutoCollider(signFrameMesh, {
      name: 'col_stanchion_sign',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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