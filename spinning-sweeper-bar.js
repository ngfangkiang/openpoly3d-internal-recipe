// Asset: spinning_sweeper_bar | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Dual-tier arcade obstacle sweeper with anchored industrial pedestal, rotary hub(s), padded foam bars & localized LED beacons.

export const meta = {
  id: 'spinning_sweeper_bar',
  name: 'Spinning Sweeper Bar',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_obstacle', 'hazard_sweeper', 'customizable_colorway'],
  sceneTags: ['arcade', 'minigame', 'obstacle', 'sweeper', 'spinner', 'hazard', 'party'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of beacon cap for status VFX or mini trophy toppers',
    port_a: 'Power conduit inlet on lower rear-left junction box',
    vfx_tip_1: 'Primary lower sweeper arm tip for motion trail or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'hazard_amber', 'cyber_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barLength: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.40,
      max: 2.60,
      step: 0.05
    },
    armCount: {
      type: 'select',
      group: 'structure',
      default: 'dual',
      options: ['single', 'dual', 'quad']
    },
    hasUpperBar: {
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
      label: 'Arcade Dual-Tier Sweeper',
      values: { colorway: 'arcade_coral', accentColor: '', barLength: 1.95, armCount: 'dual', hasUpperBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Hazard Bar',
      values: { colorway: 'hazard_amber', accentColor: '', barLength: 1.40, armCount: 'single', hasUpperBar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Quad Arena Sweeper',
      values: { colorway: 'arcade_coral', accentColor: '', barLength: 2.55, armCount: 'quad', hasUpperBar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Sweeper',
      values: { colorway: 'cyber_mint', accentColor: '#00E5FF', barLength: 2.05, armCount: 'dual', hasUpperBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Counterweighted Split Sweeper',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barLength: 2.20, armCount: 'single', hasUpperBar: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bouncing_bumper_post',
    'tilting_seesaw_platform',
    'spring_punching_wall',
    'conveyor_boost_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'hazard_amber', 'cyber_mint'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barLength = clamp(options.barLength, 1.40, 2.60, 1.95);
  const armCount = pick(options.armCount, ['single', 'dual', 'quad'], 'dual');
  const hasUpperBar = options.hasUpperBar !== undefined ? Boolean(options.hasUpperBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barLength, armCount, hasUpperBar, nightMode, scale: scaleVal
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
    arcade_coral: {
      housing: '#2F6FD6',
      foam: '#E84A5F',
      stripe: '#FFF3D6',
      upperFoam: '#FF9E2C',
      steel: '#B8C4D0',
      dark: '#38404B',
      rubber: '#2C313A',
      led: '#FF9E2C'
    },
    hazard_amber: {
      housing: '#4A525E',
      foam: '#F2B83B',
      stripe: '#2E333B',
      upperFoam: '#E05A3A',
      steel: '#B0BCC8',
      dark: '#323842',
      rubber: '#262A32',
      led: '#FF5A36'
    },
    cyber_mint: {
      housing: '#3B4268',
      foam: '#2EC4B6',
      stripe: '#EEF5FB',
      upperFoam: '#C84B9B',
      steel: '#BCC8D6',
      dark: '#2D3248',
      rubber: '#232736',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const L = strictLayout({
    S,
    rBasePad: 0.54 * S,
    padH: 0.045 * S,
    rFlange: 0.47 * S,
    flangeH: 0.095 * S,
    rColBot: 0.34 * S,
    rColTop: 0.27 * S,
    colBotY: 0.115 * S,
    colTopY: 0.405 * S,
    rSlew: 0.305 * S,
    slewBotY: 0.385 * S,
    slewTopY: 0.445 * S,
    hubY: 0.56 * S,
    rHub: 0.285 * S,
    hubHalfH: 0.145 * S,
    armLen: barLength * S,
    rArm: 0.105 * S,
    rArmStripe: 0.113 * S,
    upperDeltaY: 0.62 * S,
    rUpperHub: 0.175 * S,
    upperArmLen: barLength * 0.86 * S,
    rUpperArm: 0.072 * S,
    rUpperStripe: 0.079 * S,
    rBeacon: 0.095 * S,
    jBoxW: 0.18 * S,
    jBoxH: 0.20 * S,
    jBoxD: 0.14 * S
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matRubber = makeMat('mat_sweeper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_sweeper_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.16, weathering: 'subtle'
  });
  const matFoam = makeMat('mat_sweeper_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.48, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matUpperFoam = makeMat('mat_sweeper_upper_foam', 'cloth_accent', {
    color: pal.upperFoam, roughness: 0.48, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matStripe = makeMat('mat_sweeper_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.40, metalness: 0.02
  });
  const matSteel = makeMat('mat_sweeper_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_sweeper_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBeaconGlass = makeMat('mat_sweeper_beacon_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_sweeper_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sweeper_rubber) matByName.mat_sweeper_rubber.color.set(p.rubber);
    if (matByName.mat_sweeper_housing) matByName.mat_sweeper_housing.color.set(p.housing);
    if (matByName.mat_sweeper_foam) matByName.mat_sweeper_foam.color.set(p.foam);
    if (matByName.mat_sweeper_upper_foam) matByName.mat_sweeper_upper_foam.color.set(p.upperFoam);
    if (matByName.mat_sweeper_stripe) matByName.mat_sweeper_stripe.color.set(p.stripe);
    if (matByName.mat_sweeper_steel) matByName.mat_sweeper_steel.color.set(p.steel);
    if (matByName.mat_sweeper_dark_metal) matByName.mat_sweeper_dark_metal.color.set(p.dark);
    if (matByName.mat_sweeper_led_core) {
      matByName.mat_sweeper_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_sweeper_led_core, lHex, 0.22);
      setNightEmissive(matByName.mat_sweeper_led_core, lHex, 1.45);
    }
  });

  // 1. Anchored Pedestal Base (Static on animGroup)
  const segRad = lodSeg(20, 12);
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBasePad * 0.96, 0],
    [L.rBasePad, L.padH * 0.35],
    [L.rBasePad * 0.98, L.padH * 0.85],
    [L.rBasePad * 0.90, L.padH],
    [0, L.padH]
  ], segRad);
  const padMesh = markNamedPart(makeMesh('base_rubber_pad', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH - 0.010 * S],
    [L.rFlange, L.padH - 0.010 * S],
    [L.rFlange, L.padH + L.flangeH * 0.62],
    [L.rFlange * 0.86, L.padH + L.flangeH],
    [0, L.padH + L.flangeH]
  ], lodSeg(16, 10)));
  const flangeMesh = markNamedPart(makeMesh('base_flange', flangeGeo, matDarkMetal));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.068 * S, 0.125 * S, 0.014 * S, 1, smooth));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.026 * S, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const cx = Math.cos(ang) * (L.rFlange * 0.97);
    const cz = Math.sin(ang) * (L.rFlange * 0.97);
    const lug = makeMesh(`base_lug_${i}`, lugGeo, matSteel);
    lug.position.set(cx, L.padH + 0.032 * S, cz);
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);

    const bolt = makeMesh(`base_bolt_${i}`, boltGeo, matDarkMetal);
    bolt.position.set(Math.cos(ang) * (L.rFlange * 1.01), L.padH + 0.072 * S, Math.sin(ang) * (L.rFlange * 1.01));
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.colBotY],
    [L.rColBot, L.colBotY],
    [L.rColBot * 0.98, L.colBotY + 0.07 * S],
    [L.rColTop * 1.04, L.colTopY - 0.06 * S],
    [L.rColTop, L.colTopY],
    [0, L.colTopY]
  ], segRad);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matHousing));
  animGroup.add(colMesh);
  colGeo.dispose();

  const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.slewBotY],
    [L.rSlew * 0.94, L.slewBotY],
    [L.rSlew, L.slewBotY + 0.016 * S],
    [L.rSlew, L.slewTopY - 0.012 * S],
    [L.rSlew * 0.92, L.slewTopY],
    [0, L.slewTopY]
  ], segRad));
  const slewMesh = markNamedPart(makeMesh('slew_ring', slewGeo, matSteel));
  animGroup.add(slewMesh);
  slewGeo.dispose();

  // Front Hazard Plate + Canvas Decal (strictly below lower sweeper sweep)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.135 * S, 0.044 * S, 0.010 * S, 1, smooth));
  const hazardPlate = markNamedPart(makeMesh('hazard_plate', plateGeo, matDarkMetal));
  hazardPlate.position.set(0, 0.255 * S, L.rColBot * 0.90);
  animGroup.add(hazardPlate);
  plateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_sweeper_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232730';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.55, h);
      ctx2d.lineTo(x - h * 0.55, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(18, 22, w - 36, h - 44);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 24, w - 40, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWEEP ZONE', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.08 });
  mountSurfaceDecal('hazard_plate_decal', hazardPlate, matHazardDecal, [0.22 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Rear-Left Power Junction Box & Conduit (below sweeper clearance)
  const jGroup = makeGroup('junction_assembly');
  const jAng = Math.PI * 1.18;
  jGroup.position.set(Math.cos(jAng) * (L.rColBot * 0.88), 0.185 * S, Math.sin(jAng) * (L.rColBot * 0.88));
  jGroup.rotation.y = -jAng + Math.PI * 0.5;
  animGroup.add(jGroup);

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jBoxW, L.jBoxH, L.jBoxD, 0.016 * S, 2, smooth));
  const jBoxMesh = markNamedPart(makeMesh('junction_box', jBoxGeo, matDarkMetal));
  jGroup.add(jBoxMesh);
  jBoxGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.048 * S, 0.012 * S],
    [0.042 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 10));
  const gaugeBezel = makeMesh('junction_gauge_bezel', gaugeBezelGeo, matSteel);
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(-0.025 * S, 0.02 * S, L.jBoxD * 0.5 - 0.004 * S);
  jGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_sweeper_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E84A5F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, -Math.PI * 0.25, Math.PI * 0.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#232730';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E84A5F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.18, metalness: 0.05 });
  mountSurfaceDecal('junction_gauge_decal', gaugeBezel, matGaugeDecal, [0.072 * S, 0.072 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeBezel
  });

  const jLedGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const jLed = makeMesh('junction_led', jLedGeo, matLedCore, false);
  jLed.position.set(0.052 * S, 0.048 * S, L.jBoxD * 0.5 + 0.002 * S);
  jGroup.add(jLed);
  jLedGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.04 * S, -L.jBoxH * 0.42, 0.01 * S],
    [0.05 * S, -L.jBoxH * 0.62, -0.02 * S],
    [0.02 * S, -L.jBoxH * 0.72, -0.10 * S]
  ], [0.022 * S, 0.022 * S, 0.024 * S], lodSeg(10, 6), lodSeg(8, 6));
  const conduitMesh = makeMesh('power_conduit', conduitGeo, matRubber);
  jGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 2. Primary Lower Rotary Hub & Sweeper Bar(s)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hubY, 0], {
    role: 'sweeper_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [0, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, -L.hubHalfH],
    [L.rHub * 0.92, -L.hubHalfH],
    [L.rHub, -L.hubHalfH * 0.65],
    [L.rHub * 1.05, 0],
    [L.rHub, L.hubHalfH * 0.65],
    [L.rHub * 0.90, L.hubHalfH],
    [0, L.hubHalfH]
  ], segRad);
  const hubMesh = markNamedPart(makeMesh('rotor_hub', hubGeo, matHousing));
  rotorOffset.add(hubMesh);
  hubGeo.dispose();

  const hubTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.hubHalfH - 0.028 * S],
    [L.rHub * 0.96, L.hubHalfH - 0.028 * S],
    [L.rHub * 0.96, L.hubHalfH + 0.008 * S],
    [L.rHub * 0.86, L.hubHalfH + 0.016 * S],
    [0, L.hubHalfH + 0.016 * S]
  ], segRad));
  const hubTrim = makeMesh('rotor_hub_cap_ring', hubTrimGeo, matSteel);
  rotorOffset.add(hubTrim);
  hubTrimGeo.dispose();

  // Helper to build a single padded sweeper arm along +X inside a rotated group
  const buildSweeperArm = (prefix, parentNode, angleRad, armLengthM, rFoam, rStripe, hubR, foamMat, stripeCount) => {
    const armGrp = makeGroup(`${prefix}_group`);
    armGrp.rotation.y = angleRad;
    parentNode.add(armGrp);

    const yokeW = 0.135 * S;
    const yokeH = rFoam * 1.82;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, yokeH, yokeH, 0.016 * S, 1, smooth));
    const yoke = makeMesh(`${prefix}_yoke`, yokeGeo, matDarkMetal);
    yoke.position.set(hubR + yokeW * 0.22, 0, 0);
    armGrp.add(yoke);
    yokeGeo.dispose();

    const axleStart = hubR + yokeW * 0.45;
    const foamStart = hubR + 0.21 * S;
    const foamEnd = armLengthM - 0.095 * S;
    const axleLen = Math.max(0.12 * S, foamStart - axleStart + 0.06 * S);
    const axleGeo = makeLatheProfile([
      [0, 0],
      [rFoam * 0.56, 0],
      [rFoam * 0.56, axleLen],
      [0, axleLen]
    ], lodSeg(14, 10));
    const axle = makeMesh(`${prefix}_axle`, axleGeo, matSteel);
    axle.rotation.z = -Math.PI * 0.5;
    axle.position.set(axleStart, 0, 0);
    armGrp.add(axle);
    axleGeo.dispose();

    const foamLen = Math.max(0.25 * S, foamEnd - foamStart);
    const foamGeo = makeLatheProfile([
      [0, 0],
      [rFoam * 0.84, 0],
      [rFoam, 0.032 * S],
      [rFoam * 1.02, foamLen * 0.5],
      [rFoam, foamLen - 0.032 * S],
      [rFoam * 0.88, foamLen],
      [0, foamLen]
    ], lodSeg(18, 12));
    const foam = markNamedPart(makeMesh(`${prefix}_foam`, foamGeo, foamMat));
    foam.rotation.z = -Math.PI * 0.5;
    foam.position.set(foamStart, 0, 0);
    armGrp.add(foam);
    foamGeo.dispose();

    const bandW = 0.075 * S;
    const stripeGeo = makeLatheProfile([
      [0, 0],
      [rStripe * 0.96, 0],
      [rStripe, 0.010 * S],
      [rStripe, bandW - 0.010 * S],
      [rStripe * 0.96, bandW],
      [0, bandW]
    ], lodSeg(18, 12));
    for (let si = 0; si < stripeCount; si++) {
      const frac = (si + 1) / (stripeCount + 1);
      const sx = foamStart + foamLen * frac - bandW * 0.5;
      const stripe = makeMesh(`${prefix}_stripe_${si}`, stripeGeo, matStripe);
      stripe.rotation.z = -Math.PI * 0.5;
      stripe.position.set(sx, 0, 0);
      armGrp.add(stripe);
    }
    stripeGeo.dispose();

    const capLen = armLengthM - foamEnd + 0.02 * S;
    const capGeo = makeLatheProfile([
      [0, 0],
      [rFoam * 0.96, 0],
      [rFoam * 1.04, capLen * 0.35],
      [rFoam * 0.84, capLen * 0.78],
      [rFoam * 0.42, capLen * 0.96],
      [0, capLen]
    ], lodSeg(16, 10));
    const cap = makeMesh(`${prefix}_cap`, capGeo, matRubber);
    cap.rotation.z = -Math.PI * 0.5;
    cap.position.set(foamEnd - 0.02 * S, 0, 0);
    armGrp.add(cap);
    capGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(rFoam * 0.98, 0.013 * S, 8, lodSeg(18, 12));
    const ledRing = makeMesh(`${prefix}_tip_led`, ledRingGeo, matLedCore, false);
    ledRing.rotation.y = Math.PI * 0.5;
    ledRing.position.set(foamEnd - 0.005 * S, 0, 0);
    armGrp.add(ledRing);
    ledRingGeo.dispose();

    return armGrp;
  };

  const lowerAngles = armCount === 'single'
    ? [0]
    : armCount === 'quad'
      ? [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]
      : [0, Math.PI];

  for (let i = 0; i < lowerAngles.length; i++) {
    buildSweeperArm(`lower_arm_${i}`, rotorOffset, lowerAngles[i], L.armLen, L.rArm, L.rArmStripe, L.rHub, matFoam, 3);
  }

  // Counterweight pod on opposite side when armCount === 'single'
  if (armCount === 'single') {
    const cwStrutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.14 * S, 0.014 * S, 1, smooth));
    const cwStrut = makeMesh('counterweight_strut', cwStrutGeo, matSteel);
    cwStrut.position.set(-(L.rHub + 0.06 * S), 0, 0);
    rotorOffset.add(cwStrut);
    cwStrutGeo.dispose();

    const cwBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.28 * S, 0.028 * S, 2, smooth));
    const cwBlock = markNamedPart(makeMesh('counterweight_pod', cwBlockGeo, matDarkMetal));
    cwBlock.position.set(-(L.rHub + 0.22 * S), 0, 0);
    rotorOffset.add(cwBlock);
    cwBlockGeo.dispose();

    const cwBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.256 * S, 0.296 * S, 0.012 * S, 1, smooth));
    for (const [bi, bx] of [[0, -0.055 * S], [1, 0.055 * S]]) {
      const band = makeMesh(`counterweight_band_${bi}`, cwBandGeo, matStripe);
      band.position.set(-(L.rHub + 0.22 * S) + bx, 0, 0);
      rotorOffset.add(band);
    }
    cwBandGeo.dispose();
  }

  // 3. Optional Upper Jump/Duck Bar Tier (Counter-Rotating Child Pivot)
  let beaconHost = rotorOffset;
  let beaconBaseY = L.hubHalfH + 0.010 * S;
  let rotorUpperOffset = null;

  if (hasUpperBar) {
    const mastBot = L.hubHalfH - 0.02 * S;
    const mastTop = L.upperDeltaY - 0.05 * S;
    const mastGeo = makeLatheProfile([
      [0, mastBot],
      [0.125 * S, mastBot],
      [0.108 * S, (mastBot + mastTop) * 0.5],
      [0.095 * S, mastTop],
      [0, mastTop]
    ], lodSeg(16, 10));
    const mastMesh = markNamedPart(makeMesh('upper_center_mast', mastGeo, matSteel));
    rotorOffset.add(mastMesh);
    mastGeo.dispose();

    const rotorUpperPivot = markNamedPart(mountPivotAtLocal('rotor_upper_pivot', rotorPivot, [0, L.upperDeltaY, 0], {
      role: 'sweeper_upper_rotor',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -16, spinAxis: 'y' }
    }));
    rotorUpperOffset = makeOffsetGroup(rotorUpperPivot, 'rotor_upper_offset', { rot: [0, Math.PI * 0.25, 0] });

    const uHubGeo = makeLatheProfile([
      [0, -0.095 * S],
      [L.rUpperHub * 0.88, -0.095 * S],
      [L.rUpperHub, -0.045 * S],
      [L.rUpperHub, 0.055 * S],
      [L.rUpperHub * 0.88, 0.10 * S],
      [0, 0.10 * S]
    ], lodSeg(16, 10));
    const uHubMesh = markNamedPart(makeMesh('rotor_upper_hub', uHubGeo, matHousing));
    rotorUpperOffset.add(uHubMesh);
    uHubGeo.dispose();

    buildSweeperArm('upper_arm_0', rotorUpperOffset, 0, L.upperArmLen, L.rUpperArm, L.rUpperStripe, L.rUpperHub, matUpperFoam, 2);
    buildSweeperArm('upper_arm_1', rotorUpperOffset, Math.PI, L.upperArmLen, L.rUpperArm, L.rUpperStripe, L.rUpperHub, matUpperFoam, 2);

    beaconHost = rotorUpperOffset;
    beaconBaseY = 0.095 * S;
  }

  // 4. Top Warning Beacon (Localized Emissive Core + Glass Dome + Guard Cage)
  const bCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.24, 0],
    [L.rBeacon * 1.24, 0.032 * S],
    [L.rBeacon * 1.08, 0.046 * S],
    [0, 0.046 * S]
  ], lodSeg(16, 10)));
  const bCollar = markNamedPart(makeMesh('beacon_collar', bCollarGeo, matDarkMetal));
  bCollar.position.set(0, beaconBaseY, 0);
  beaconHost.add(bCollar);
  bCollarGeo.dispose();

  const bCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 0)));
  const bCore = markNamedPart(makeMesh('beacon_core', bCoreGeo, matLedCore, false));
  bCore.position.set(0, beaconBaseY + 0.095 * S, 0);
  beaconHost.add(bCore);
  bCoreGeo.dispose();

  const bDomeGeo = makeLatheProfile([
    [0, 0.036 * S],
    [L.rBeacon * 0.96, 0.036 * S],
    [L.rBeacon * 0.98, 0.105 * S],
    [L.rBeacon * 0.80, 0.155 * S],
    [L.rBeacon * 0.44, 0.182 * S],
    [0, 0.190 * S]
  ], lodSeg(16, 10));
  const bDome = markNamedPart(makeMesh('beacon_dome', bDomeGeo, matBeaconGlass, false));
  bDome.position.set(0, beaconBaseY, 0);
  beaconHost.add(bDome);
  bDomeGeo.dispose();

  const guardPts = [
    [-L.rBeacon * 1.12, 0.025 * S, 0],
    [-L.rBeacon * 1.10, 0.145 * S, 0],
    [-L.rBeacon * 0.55, 0.210 * S, 0],
    [0, 0.222 * S, 0],
    [L.rBeacon * 0.55, 0.210 * S, 0],
    [L.rBeacon * 1.10, 0.145 * S, 0],
    [L.rBeacon * 1.12, 0.025 * S, 0]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.011 * S, lodSeg(14, 10), 6);
  for (let gi = 0; gi < 2; gi++) {
    const guard = makeMesh(`beacon_guard_${gi}`, guardGeo, matSteel);
    guard.position.set(0, beaconBaseY, 0);
    guard.rotation.y = gi * Math.PI * 0.5;
    beaconHost.add(guard);
  }
  guardGeo.dispose();

  // 5. Sockets & Analytical Physics Colliders
  addSocket('top_stack', beaconHost, [0, beaconBaseY + 0.226 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('port_a', jGroup, [0, -L.jBoxH * 0.25, L.jBoxD * 0.5], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_tip_1', rotorOffset, [L.armLen, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });

  addCollider({
    name: 'col_pedestal_base',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.hubY + L.hubHalfH) * 0.5, 0],
    radius: L.rBasePad * 0.88,
    height: L.hubY + L.hubHalfH,
    axis: 'y',
    layer: 'mechanism'
  });

  if (armCount === 'single') {
    const spanCenter = (L.armLen - (L.rHub + 0.34 * S)) * 0.5;
    const halfSpan = (L.armLen + L.rHub + 0.34 * S) * 0.5;
    addCollider({
      name: 'col_sweeper_bar_1',
      type: 'box',
      parentNode: rotorOffset,
      center: [spanCenter, 0, 0],
      halfExtents: [halfSpan, L.rArmStripe, L.rArmStripe],
      layer: 'mechanism'
    });
  } else {
    addCollider({
      name: 'col_sweeper_bar_1',
      type: 'box',
      parentNode: rotorOffset,
      center: [0, 0, 0],
      halfExtents: [L.armLen, L.rArmStripe, L.rArmStripe],
      layer: 'mechanism'
    });
    if (armCount === 'quad') {
      addCollider({
        name: 'col_sweeper_bar_2',
        type: 'box',
        parentNode: rotorOffset,
        center: [0, 0, 0],
        halfExtents: [L.rArmStripe, L.rArmStripe, L.armLen],
        layer: 'mechanism'
      });
    }
  }

  if (hasUpperBar && rotorUpperOffset) {
    addCollider({
      name: 'col_upper_bar',
      type: 'box',
      parentNode: rotorUpperOffset,
      center: [0, 0, 0],
      halfExtents: [L.upperArmLen, L.rUpperStripe, L.rUpperStripe],
      layer: 'mechanism'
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