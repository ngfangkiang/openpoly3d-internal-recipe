// Asset: coffee_thermos_flask | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Insulated outdoor coffee thermos with hinged flip-top thermal lid, leather grip sleeve,
// embossed front badge, top temperature dial, smart LED collar ring, and optional side handle.

export const meta = {
  id: 'coffee_thermos_flask',
  name: 'Coffee Thermos Flask',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.16,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'beverage_vessel', 'customizable_colorway'],
  sceneTags: ['camping', 'coffee', 'thermos', 'flask', 'outdoor', 'prop', 'beverage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside thermos pouring neck for hot coffee steam VFX or liquid fill',
    top_stack: 'Top center of closed thermos cap for stacking small camp mugs or props',
    slot_1: 'Side carabiner ring anchor for clipping camp tags, keychains, or lanyards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_enamel',
      options: ['forest_enamel', 'matte_obsidian', 'copper_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flaskHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasSideHandle: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forest Enamel Thermos',
      values: { colorway: 'forest_enamel', accentColor: '', flaskHeight: 0.32, hasSideHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Flask',
      values: { colorway: 'matte_obsidian', accentColor: '', flaskHeight: 0.24, hasSideHandle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Copper Carafe',
      values: { colorway: 'copper_heritage', accentColor: '', flaskHeight: 0.42, hasSideHandle: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Campfire Smart Thermos',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', flaskHeight: 0.34, hasSideHandle: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Sleek Vacuum Bottle',
      values: { colorway: 'copper_heritage', accentColor: '#00E5FF', flaskHeight: 0.38, hasSideHandle: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'enamel_camp_mug',
    'pour_over_coffee_dripper',
    'camp_stove_burner',
    'insulated_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_enamel', 'matte_obsidian', 'copper_heritage'], 'forest_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flaskHeight = clamp(options.flaskHeight, 0.24, 0.42, 0.32);
  const hasSideHandle = options.hasSideHandle !== undefined ? Boolean(options.hasSideHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, flaskHeight, hasSideHandle, openAmount, nightMode, scale: scaleVal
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
    forest_enamel:   { body: '#2E5E44', sleeve: '#7A4B2A', metal: '#C2CCD6', brass: '#D4A24C', rubber: '#2B3038', led: '#FF9E2C', badgeBg: '#233B2E' },
    matte_obsidian:  { body: '#303640', sleeve: '#4A3A2E', metal: '#A8B3C0', brass: '#C89B4B', rubber: '#1F2329', led: '#00E5FF', badgeBg: '#222730' },
    copper_heritage: { body: '#A85D3B', sleeve: '#5A3622', metal: '#D4A67C', brass: '#E2B45A', rubber: '#332B26', led: '#FF9E2C', badgeBg: '#4A2B1D' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_enamel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const H = flaskHeight * S;
  const footH = 0.022 * S;
  const rBase = 0.055 * S;
  const rBody = 0.058 * S;
  const rBelly = 0.060 * S;
  const rSleeve = rBody + 0.004 * S;
  const rNeck = 0.043 * S;
  const rCollar = 0.046 * S;
  const rLid = 0.048 * S;
  const rMedallion = 0.032 * S;
  const shoulderBotY = H * 0.67;
  const neckBotY = H * 0.77;
  const lidHingeY = H * 0.85;
  const lidH = H * 0.15;
  const sleeveBotY = H * 0.22;
  const sleeveTopY = H * 0.56;
  const sleeveMidY = (sleeveBotY + sleeveTopY) * 0.5;
  const rRivet = 0.0042 * S;
  const rHandleTube = 0.0095 * S;

  const L = strictLayout({
    S, H, footH, rBase, rBody, rBelly, rSleeve, rNeck, rCollar, rLid, rMedallion,
    shoulderBotY, neckBotY, lidHingeY, lidH, sleeveBotY, sleeveTopY, sleeveMidY,
    rRivet, rHandleTube, hasSideHandle
  });

  const matBody = makeMat('mat_thermos_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.14,
    clearcoat: 0.18,
    clearcoatRoughness: 0.36
  });
  const matSleeve = makeMat('mat_thermos_sleeve', 'cloth_accent', {
    color: pal.sleeve,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.45
  });
  const matMetal = makeMat('mat_thermos_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_thermos_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_thermos_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matCoffee = makeMat('mat_thermos_coffee', 'glass_clear', {
    color: '#2B160B',
    roughness: 0.10,
    metalness: 0.08
  });
  const matLed = makeMat('mat_thermos_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_enamel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_thermos_body) matByName.mat_thermos_body.color.set(p.body);
    if (matByName.mat_thermos_sleeve) matByName.mat_thermos_sleeve.color.set(p.sleeve);
    if (matByName.mat_thermos_metal) matByName.mat_thermos_metal.color.set(p.metal);
    if (matByName.mat_thermos_brass) matByName.mat_thermos_brass.color.set(p.brass);
    if (matByName.mat_thermos_rubber) matByName.mat_thermos_rubber.color.set(p.rubber);
    if (matByName.mat_thermos_led) {
      matByName.mat_thermos_led.color.set(gHex);
      setDayEmissive(matByName.mat_thermos_led, gHex, 0.22);
      setNightEmissive(matByName.mat_thermos_led, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);
  const smoothK = roleProfile.smoothness || 2.35;

  // 1. Rubber bumper base (watertight lathe)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase, 0.004 * S],
    [L.rBase * 1.03, L.footH * 0.62],
    [L.rBody * 1.01, L.footH],
    [0, L.footH]
  ], radialSeg);
  const footMesh = markNamedPart(makeMesh('thermos_rubber_foot', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Main insulated vacuum body + curved shoulder (watertight lathe)
  const bodyGeo = makeLatheProfile([
    [0, L.footH * 0.72],
    [L.rBody * 0.96, L.footH * 0.72],
    [L.rBody, L.footH + 0.006 * S],
    [L.rBelly, L.H * 0.36],
    [L.rBelly, L.H * 0.56],
    [L.rBody, L.shoulderBotY],
    [L.rBody * 0.92, L.shoulderBotY + (L.neckBotY - L.shoulderBotY) * 0.42],
    [L.rNeck * 1.05, L.shoulderBotY + (L.neckBotY - L.shoulderBotY) * 0.78],
    [L.rNeck, L.neckBotY],
    [0, L.neckBotY]
  ], radialSeg);
  const bodyMesh = markNamedPart(makeMesh('thermos_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Lower & upper stainless steel protective trim rings
  const lowerRingGeo = makeLatheProfile([
    [L.rBody - 0.003 * S, L.footH - 0.002 * S],
    [L.rBody + 0.003 * S, L.footH],
    [L.rBody + 0.003 * S, L.footH + 0.011 * S],
    [L.rBody - 0.003 * S, L.footH + 0.013 * S]
  ], radialSeg);
  const lowerRing = makeMesh('thermos_lower_ring', lowerRingGeo, matMetal);
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  const upperRingGeo = makeLatheProfile([
    [L.rBody - 0.003 * S, L.shoulderBotY - 0.010 * S],
    [L.rBody + 0.003 * S, L.shoulderBotY - 0.007 * S],
    [L.rBody + 0.003 * S, L.shoulderBotY + 0.004 * S],
    [L.rBody * 0.97, L.shoulderBotY + 0.007 * S]
  ], radialSeg);
  const upperRing = makeMesh('thermos_upper_ring', upperRingGeo, matMetal);
  animGroup.add(upperRing);
  upperRingGeo.dispose();

  // 4. Leather grip sleeve + stitched clamp bands + back seam + rivets
  const sleeveGeo = makeLatheProfile([
    [L.rBody - 0.002 * S, L.sleeveBotY],
    [L.rSleeve, L.sleeveBotY + 0.005 * S],
    [L.rSleeve + 0.0015 * S, L.sleeveMidY],
    [L.rSleeve, L.sleeveTopY - 0.005 * S],
    [L.rBody - 0.002 * S, L.sleeveTopY]
  ], radialSeg);
  const sleeveMesh = markNamedPart(makeMesh('thermos_grip_sleeve', sleeveGeo, matSleeve));
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rSleeve + 0.0012 * S, 0.0032 * S, 8, radialSeg);
  bandGeo.rotateX(Math.PI / 2);
  for (const [bName, by] of [['thermos_sleeve_band_bot', L.sleeveBotY + 0.007 * S], ['thermos_sleeve_band_top', L.sleeveTopY - 0.007 * S]]) {
    const band = makeMesh(bName, bandGeo, matBrass);
    band.position.set(0, by, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const backSeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.sleeveTopY - L.sleeveBotY - 0.012 * S, 0.008 * S, 0.0025 * S, 2, smoothK));
  const backSeam = makeMesh('thermos_sleeve_seam_back', backSeamGeo, matRubber);
  backSeam.position.set(0, L.sleeveMidY, -(L.rSleeve + 0.001 * S));
  animGroup.add(backSeam);
  backSeamGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ry = L.sleeveBotY + (L.sleeveTopY - L.sleeveBotY) * (0.2 + i * 0.2);
    const rev = makeMesh(`thermos_back_rivet_${i + 1}`, rivetGeo, matBrass);
    rev.position.set(0, ry, -(L.rSleeve + 0.004 * S));
    animGroup.add(rev);
  }

  // 5. Front embossed metal badge plate + crisp canvas decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.008 * S, 0.003 * S, 2, smoothK));
  const badgePlate = markNamedPart(makeMesh('thermos_badge_plate', badgePlateGeo, matBrass));
  badgePlate.position.set(0, L.sleeveMidY, L.rSleeve + 0.002 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_thermos_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C275';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.22);
    ctx2d.lineTo(w * 0.56, h * 0.44);
    ctx2d.lineTo(w * 0.68, h * 0.28);
    ctx2d.lineTo(w * 0.80, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6C275';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP ROAST', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('thermos_badge_decal', badgePlate, matBadgeDecal, [0.042 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 6. Stainless collar, hollow pouring mouth, gasket, coffee surface & front latch
  const collarGeo = makeLatheProfile([
    [L.rNeck - 0.003 * S, L.neckBotY - 0.004 * S],
    [L.rCollar, L.neckBotY],
    [L.rCollar * 1.03, L.lidHingeY - 0.004 * S],
    [L.rCollar * 0.96, L.lidHingeY],
    [L.rCollar * 0.76, L.lidHingeY],
    [L.rCollar * 0.72, L.lidHingeY - 0.016 * S],
    [0, L.lidHingeY - 0.016 * S]
  ], radialSeg);
  const collarMesh = markNamedPart(makeMesh('thermos_collar', collarGeo, matMetal));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rCollar * 0.84, 0.0032 * S, 8, radialSeg);
  gasketGeo.rotateX(Math.PI / 2);
  const gasketMesh = makeMesh('thermos_gasket_ring', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.lidHingeY + 0.0005 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const coffeeGeo = new THREE.CylinderGeometry(L.rCollar * 0.72, L.rCollar * 0.70, 0.005 * S, radialSeg);
  const coffeeMesh = makeMesh('thermos_coffee_liquid', coffeeGeo, matCoffee, false);
  coffeeMesh.position.set(0, L.lidHingeY - 0.010 * S, 0);
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.0035 * S, 2, smoothK));
  const spoutMesh = makeMesh('thermos_pour_spout', spoutGeo, matMetal);
  spoutMesh.position.set(0, L.lidHingeY - 0.002 * S, L.rCollar * 0.86);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const latchBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.011 * S, 0.0035 * S, 2, smoothK));
  const latchBtn = markNamedPart(makeMesh('thermos_latch_button', latchBtnGeo, matBrass));
  latchBtn.position.set(0, (L.neckBotY + L.lidHingeY) * 0.5, L.rCollar + 0.003 * S);
  animGroup.add(latchBtn);
  latchBtnGeo.dispose();

  // Smart temperature LED accent indicator on front collar
  const ledGeo = new THREE.TorusGeometry(0.0075 * S, 0.0022 * S, 8, 16);
  const ledMesh = markNamedPart(makeMesh('thermos_led_ring', ledGeo, matLed, false));
  ledMesh.position.set(0, (L.neckBotY + L.lidHingeY) * 0.5, L.rCollar + 0.0085 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Rear hinge anchor knuckle & pin bridging collar to lid
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.016 * S, 0.0035 * S, 2, smoothK));
  const hingeBase = makeMesh('thermos_hinge_base', hingeBaseGeo, matRubber);
  hingeBase.position.set(0, L.lidHingeY - 0.008 * S, -(L.rCollar + 0.002 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.032 * S, 10);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('thermos_hinge_pin', hingePinGeo, matBrass);
  hingePin.position.set(0, L.lidHingeY, -L.rLid);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Side carabiner D-ring loop on -X collar
  const caraLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.014 * S, 0.0025 * S, 2, smoothK));
  const caraLug = makeMesh('thermos_carabiner_lug', caraLugGeo, matRubber);
  caraLug.position.set(-(L.rCollar + 0.003 * S), (L.neckBotY + L.lidHingeY) * 0.5, 0);
  animGroup.add(caraLug);
  caraLugGeo.dispose();

  const caraRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0028 * S, 8, 16);
  caraRingGeo.rotateY(Math.PI / 2);
  const caraRing = makeMesh('thermos_carabiner_ring', caraRingGeo, matBrass);
  caraRing.position.set(-(L.rCollar + 0.014 * S), (L.neckBotY + L.lidHingeY) * 0.5 - 0.004 * S, 0);
  animGroup.add(caraRing);
  caraRingGeo.dispose();

  // 7. Hinged flip-top thermal lid (Zeroed Rest Pose at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCapGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rLid * 0.80, 0.004 * S],
    [L.rLid * 0.86, 0],
    [L.rLid, 0],
    [L.rLid * 1.02, L.lidH * 0.25],
    [L.rLid * 0.98, L.lidH * 0.72],
    [L.rLid * 0.86, L.lidH * 0.92],
    [L.rMedallion, L.lidH],
    [0, L.lidH]
  ], radialSeg);
  const lidCap = markNamedPart(makeMesh('thermos_lid_cap', lidCapGeo, matBody));
  lidCap.position.set(0, 0, L.rLid);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLid + 0.0015 * S, 0.0036 * S, 8, radialSeg);
  lidRimGeo.rotateX(Math.PI / 2);
  const lidRim = makeMesh('thermos_lid_rim', lidRimGeo, matRubber);
  lidRim.position.set(0, 0.005 * S, L.rLid);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Radial grip ribs around the cap for crisp silhouette & top-down detail
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0055 * S, L.lidH * 0.56, 0.0055 * S, 0.0016 * S, 1, 2.8));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`thermos_lid_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(Math.sin(ang) * (L.rLid + 0.001 * S), L.lidH * 0.46, L.rLid + Math.cos(ang) * (L.rLid + 0.001 * S));
    rib.rotation.y = ang;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Top medallion + circular temperature dial decal (top-down hero detail)
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion, 0.005 * S],
    [L.rMedallion * 0.94, 0.007 * S],
    [0, 0.007 * S]
  ], radialSeg);
  const lidMedallion = markNamedPart(makeMesh('thermos_lid_medallion', medallionGeo, matMetal));
  lidMedallion.position.set(0, L.lidH - 0.001 * S, L.rLid);
  lidOffset.add(lidMedallion);
  medallionGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_thermos_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1D232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t < 12; t++) {
      const a = (t / 12) * Math.PI * 2;
      ctx2d.strokeStyle = t % 3 === 0 ? '#FF9E2C' : '#9AA6B2';
      ctx2d.lineWidth = t % 3 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('92°C', cx, cy, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.18 });
  mountSurfaceDecal('thermos_lid_dial_decal', lidMedallion, matDialDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0022 * S,
    parent: lidOffset
  });

  // Top folding carry bail loop + twin lugs on lid
  const lidLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, 0.014 * S, 0.0025 * S, 2, smoothK));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`thermos_lid_lug_${sx > 0 ? 'l' : 'r'}`, lidLugGeo, matMetal);
    lug.position.set(sx * (L.rLid * 0.84), L.lidH * 0.86, L.rLid);
    lidOffset.add(lug);
  }
  lidLugGeo.dispose();

  const bailGeo = makeTaperedTube([
    [-L.rLid * 0.84, L.lidH * 0.88, L.rLid],
    [-L.rLid * 0.78, L.lidH + 0.022 * S, L.rLid - 0.016 * S],
    [0, L.lidH + 0.032 * S, L.rLid - 0.026 * S],
    [L.rLid * 0.78, L.lidH + 0.022 * S, L.rLid - 0.016 * S],
    [L.rLid * 0.84, L.lidH * 0.88, L.rLid]
  ], 0.0042 * S, 20, 10, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('thermos_carry_bail', bailGeo, matMetal));
  lidOffset.add(bailMesh);
  bailGeo.dispose();

  const latchTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, 0.010 * S, 0.0025 * S, 2, smoothK));
  const latchTongue = makeMesh('thermos_lid_latch_tongue', latchTongueGeo, matBrass);
  latchTongue.position.set(0, 0.006 * S, L.rLid * 2.0 + 0.002 * S);
  lidOffset.add(latchTongue);
  latchTongueGeo.dispose();

  // 8. Optional heavy-duty side pouring handle (structure knob adds/removes meshes)
  if (L.hasSideHandle) {
    const topBrkY = L.sleeveTopY + 0.026 * S;
    const botBrkY = L.sleeveBotY - 0.022 * S;
    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, smoothK));
    for (const [hName, hy] of [['thermos_handle_bracket_top', topBrkY], ['thermos_handle_bracket_bot', botBrkY]]) {
      const brk = makeMesh(hName, brkGeo, matMetal);
      brk.position.set(L.rBody + 0.006 * S, hy, 0);
      animGroup.add(brk);
      for (const sz of [-1, 1]) {
        const hr = makeMesh(`${hName}_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        hr.position.set(L.rBody + 0.016 * S, hy, sz * 0.006 * S);
        animGroup.add(hr);
      }
    }
    brkGeo.dispose();

    const handlePts = [
      [L.rBody + 0.010 * S, topBrkY, 0],
      [L.rBody + 0.044 * S, topBrkY - 0.004 * S, 0],
      [L.rBody + 0.052 * S, (topBrkY + botBrkY) * 0.5, 0],
      [L.rBody + 0.044 * S, botBrkY + 0.004 * S, 0],
      [L.rBody + 0.010 * S, botBrkY, 0]
    ];
    const handleBarGeo = makeTaperedTube(handlePts, L.rHandleTube, 22, 10, {
      profile: 'strap',
      aspect: 1.45,
      normalHint: [0, 0, 1]
    });
    const handleBar = markNamedPart(makeMesh('thermos_side_handle', handleBarGeo, matRubber));
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    const gripPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, (topBrkY - botBrkY) * 0.54, 0.022 * S, 0.0035 * S, 2, smoothK));
    const gripPad = makeMesh('thermos_handle_grip_pad', gripPadGeo, matSleeve);
    gripPad.position.set(L.rBody + 0.052 * S, (topBrkY + botBrkY) * 0.5, 0);
    animGroup.add(gripPad);
    gripPadGeo.dispose();
  }
  rivetGeo.dispose();

  // 9. Standard Sockets & Collider
  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.006 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rCollar + 0.026 * S), (L.neckBotY + L.lidHingeY) * 0.5 - 0.004 * S, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_thermos_body',
    type: 'capsule',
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