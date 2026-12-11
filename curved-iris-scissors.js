// Asset: curved_iris_scissors | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical surgical curved iris scissors on a recessed showcase tray with articulated shear blades.
export const meta = {
  id: 'curved_iris_scissors',
  name: 'Curved Iris Scissors',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'clinical_instrument', 'articulated_shear', 'customizable_colorway'],
  sceneTags: ['medical', 'surgical', 'scissors', 'iris', 'clinical', 'lab', 'science', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the curved iris scissors for floating telemetry or anatomical callout labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'surgical_tc_gold',
      options: ['surgical_tc_gold', 'matte_titanium', 'emerald_clinic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeCurve: {
      type: 'number',
      group: 'proportion',
      default: 0.35,
      min: 0.15,
      max: 0.55,
      step: 0.05
    },
    hasFingerInserts: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Surgical TC Gold Iris',
      values: { colorway: 'surgical_tc_gold', accentColor: '', bladeCurve: 0.35, hasFingerInserts: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Titanium Micro',
      values: { colorway: 'matte_titanium', accentColor: '', bladeCurve: 0.20, hasFingerInserts: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide-Open Deep Curve',
      values: { colorway: 'surgical_tc_gold', accentColor: '', bladeCurve: 0.55, hasFingerInserts: true, openAmount: 0.70, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Sterile Lab Night Mode',
      values: { colorway: 'emerald_clinic', accentColor: '#00E5FF', bladeCurve: 0.40, hasFingerInserts: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Ring Full Shear',
      values: { colorway: 'matte_titanium', accentColor: '#FF9E2C', bladeCurve: 0.50, hasFingerInserts: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'surgical_scalpel_no11',
    'precision_tissue_forceps',
    'stainless_kidney_tray',
    'clinical_needle_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLoftSurface, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['surgical_tc_gold', 'matte_titanium', 'emerald_clinic'], 'surgical_tc_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeCurve = clamp(options.bladeCurve, 0.15, 0.55, 0.35);
  const hasFingerInserts = options.hasFingerInserts !== undefined ? Boolean(options.hasFingerInserts) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bladeCurve, hasFingerInserts, openAmount, nightMode, scale: S });

  const PALETTES = {
    surgical_tc_gold: { blade: '#CDD7E2', ring: '#D4A24C', plinth: '#252B36', tray: '#E8EFF5', silicone: '#2F6FD6', led: '#00E5FF' },
    matte_titanium:   { blade: '#9AA5B4', ring: '#525C6A', plinth: '#22262E', tray: '#D6DEE6', silicone: '#C93B4B', led: '#FF9E2C' },
    emerald_clinic:   { blade: '#C6D4DB', ring: '#3B8C5A', plinth: '#1E2C2A', tray: '#E6F2EE', silicone: '#2B9E70', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.surgical_tc_gold;
  const ledHex = resolveHex(accentColor, pal.led);
  const siliconeHex = resolveHex(accentColor, pal.silicone);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.026 * S;
  const plinthW = 0.92 * S;
  const plinthH = 0.135 * S;
  const plinthD = 0.54 * S;
  const plinthY = footH + plinthH * 0.5 - 0.004 * S;
  const deckY = plinthY + plinthH * 0.5;
  const trayH = 0.038 * S;
  const trayTopY = deckY + 0.012 * S;
  const trayFloorY = trayTopY - 0.022 * S;
  const pivotX = 0.05 * S;
  const pivotY = trayTopY + 0.40 * S;
  const pivotZ = 0.02 * S;
  const bladeLen = 0.44 * S;
  const shankLen = 0.39 * S;
  const ringSepY = 0.106 * S;
  const rRingX = 0.094 * S;
  const rRingY = 0.072 * S;
  const rRingTube = 0.0145 * S;
  const rHub = 0.036 * S;
  const rScrew = 0.017 * S;
  const openRad = openAmount * 0.36;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthY, deckY, trayH, trayTopY, trayFloorY,
    pivotX, pivotY, pivotZ, bladeLen, shankLen, ringSepY, rRingX, rRingY, rRingTube,
    rHub, rScrew, openRad, bladeCurve
  });

  const matBlade = makeMat('mat_iris_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.35
  });
  const matRing = makeMat('mat_iris_ring', 'metal_hardware', {
    color: pal.ring, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matHardwareDark = makeMat('mat_iris_hardware_dark', 'metal_hardware', {
    color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPlinth = makeMat('mat_iris_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matTray = makeMat('mat_iris_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.40
  });
  const matSilicone = makeMat('mat_iris_silicone', 'cloth_accent', {
    color: siliconeHex, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_iris_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.surgical_tc_gold;
    const gHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.silicone);
    if (matByName.mat_iris_blade) matByName.mat_iris_blade.color.set(p.blade);
    if (matByName.mat_iris_ring) matByName.mat_iris_ring.color.set(p.ring);
    if (matByName.mat_iris_plinth) matByName.mat_iris_plinth.color.set(p.plinth);
    if (matByName.mat_iris_tray) matByName.mat_iris_tray.color.set(p.tray);
    if (matByName.mat_iris_silicone) matByName.mat_iris_silicone.color.set(sHex);
    if (matByName.mat_iris_led) {
      matByName.mat_iris_led.color.set(gHex);
      setDayEmissive(matByName.mat_iris_led, gHex, 0.28);
      setNightEmissive(matByName.mat_iris_led, gHex, 1.45);
    }
    if (matByName.mat_iris_plaque_decal) {
      setDayEmissive(matByName.mat_iris_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_iris_plaque_decal, gHex, 1.15);
    }
  });

  // --- Plinth, Sterile Tray & Calibration Deck ---
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.009 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardwareDark);
      foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayGeo = makeRecessedPanel(L.plinthW * 0.86, L.trayH, L.plinthD * 0.74, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('sterile_tray_bed', trayGeo, matTray));
  trayMesh.position.set(0, L.trayTopY - L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.086 * S, 0.036 * S, 0.010 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueBezelGeo, matHardwareDark));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, -0.006 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_iris_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E141D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('IRIS-115 CURVED', 32, 74, w - 64);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = '600 26px sans-serif';
    ctx2d.fillText('11.5 CM  SURGICAL SHEAR', 32, 122, w - 64);
  }, {
    width: 512, height: 152, transparent: false, roughness: 0.24, metalness: 0.15,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ledBarGeo = makeRoundedBox(0.46 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const ledBar = makeMesh('plinth_led_bar', ledBarGeo, matLed, false);
  ledBar.position.set(0, L.deckY - 0.018 * S, L.plinthD * 0.5 - 0.001 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.48 * S, 0.072 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S);
  const rearVent = makeMesh('plinth_rear_vent', rearVentGeo, matHardwareDark);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.plinthY, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rearPinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 10);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`plinth_rear_pin_${sx > 0 ? 'l' : 'r'}`, rearPinGeo, matRing);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(sx * 0.34 * S, L.plinthY, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(pin);
  }
  rearPinGeo.dispose();

  const rulerGeo = makeRoundedBox(0.56 * S, 0.016 * S, 0.068 * S, 0.005 * S, 2, 2.5);
  const rulerMesh = markNamedPart(makeMesh('tray_cal_ruler', rulerGeo, matHardwareDark));
  rulerMesh.position.set(0.04 * S, L.trayFloorY + 0.006 * S, 0.115 * S);
  animGroup.add(rulerMesh);
  rulerGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_iris_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 20; i++) {
      const x = 24 + (i / 20) * (w - 48);
      const tickH = i % 5 === 0 ? h * 0.52 : h * 0.28;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 6);
      ctx2d.lineTo(x, 6 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('0     25     50     75     100 MM', 24, h - 14, w - 48);
  }, { width: 512, height: 96, transparent: false, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('tray_cal_decal', rulerMesh, matRulerDecal, [0.52 * S, 0.056 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Rear Pedestal Stanchion & Central Box-Lock Hub (Zero Floating, Zero Sweep Clip) ---
  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.15 * S, 0.010 * S, 2, 2.5));
  const cradleBase = markNamedPart(makeMesh('cradle_base_flange', cradleBaseGeo, matHardwareDark));
  cradleBase.position.set(L.pivotX, L.trayFloorY + 0.010 * S, -0.095 * S);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const pillarPts = [
    [L.pivotX, L.trayFloorY + 0.012 * S, -0.095 * S],
    [L.pivotX, L.trayFloorY + 0.16 * S, -0.105 * S],
    [L.pivotX, L.pivotY - 0.04 * S, -0.092 * S],
    [L.pivotX, L.pivotY, -0.068 * S],
    [L.pivotX, L.pivotY, L.pivotZ - 0.018 * S]
  ];
  const pillarGeo = makeTaperedTube(pillarPts, [0.032 * S, 0.024 * S, 0.022 * S, 0.020 * S, 0.022 * S], 20, 12, {
    profile: 'round', capEnds: true
  });
  const pillarMesh = markNamedPart(makeMesh('cradle_rear_stanchion', pillarGeo, matHardwareDark));
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const collarGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.088 * S, 0.008 * S, 2, 2.5);
  const cradleCollar = makeMesh('cradle_stem_collar', collarGeo, matRing);
  cradleCollar.position.set(L.pivotX, L.trayFloorY + 0.034 * S, -0.096 * S);
  animGroup.add(cradleCollar);
  collarGeo.dispose();

  const hubLathePts = [
    [0, -0.026 * S], [L.rHub * 0.85, -0.026 * S], [L.rHub, -0.018 * S],
    [L.rHub, 0.018 * S], [L.rHub * 0.85, 0.026 * S], [0, 0.026 * S]
  ];
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubLathePts, 18));
  const hubMesh = markNamedPart(makeMesh('pivot_hub_housing', hubGeo, matBlade));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(L.pivotX, L.pivotY, L.pivotZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const screwPts = [
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.009 * S], [L.rScrew * 0.78, 0.014 * S], [0, 0.014 * S]
  ];
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile(screwPts, 14));
  const screwHead = markNamedPart(makeMesh('pivot_screw_head', screwGeo, matRing));
  screwHead.rotation.x = Math.PI * 0.5;
  screwHead.position.set(L.pivotX, L.pivotY, L.pivotZ + 0.024 * S);
  animGroup.add(screwHead);
  screwGeo.dispose();

  const slotGeo = makeRoundedBox(L.rScrew * 1.48, 0.0045 * S, 0.006 * S, 0.0012 * S, 1, 2.2);
  const screwSlot = makeMesh('pivot_screw_slot', slotGeo, matHardwareDark);
  screwSlot.rotation.z = 0.42;
  screwSlot.position.set(L.pivotX, L.pivotY, L.pivotZ + 0.0365 * S);
  animGroup.add(screwSlot);
  slotGeo.dispose();

  const nutGeo = new THREE.CylinderGeometry(L.rScrew * 1.05, L.rScrew * 1.05, 0.014 * S, 6);
  const rearNut = makeMesh('pivot_rear_nut', nutGeo, matRing);
  rearNut.rotation.x = Math.PI * 0.5;
  rearNut.position.set(L.pivotX, L.pivotY, L.pivotZ - 0.028 * S);
  animGroup.add(rearNut);
  nutGeo.dispose();

  // --- Helper: Build Curved Iris Blade Geometry & Oval Finger Ring ---
  const buildIrisBladeGeo = (isUpper) => {
    const sgn = isUpper ? 1 : -1;
    const zShear = sgn * 0.0022 * S;
    const pathPts = [];
    const stations = [];
    const segCount = 12;
    const profUpper = [[0, 0], [0.92, 0], [1.0, 0.72], [0.74, 1.0], [0.16, 0.42]];
    const profLower = [[0, 0], [-0.16, -0.42], [-0.74, -1.0], [-1.0, -0.72], [-0.92, 0]];
    const prof = isUpper ? profUpper : profLower;

    for (let i = 0; i <= segCount; i++) {
      const t = i / segCount;
      const x = -0.024 * S + t * (L.bladeLen + 0.024 * S);
      const curvePhase = t <= 0.22 ? 0 : (t - 0.22) / 0.78;
      const zCurve = L.bladeCurve * 0.30 * S * Math.pow(curvePhase, 1.85);
      const yLift = sgn * 0.003 * S * (1 - t * 0.6);
      pathPts.push([x, yLift, zShear + zCurve]);

      const widthT = 1.0 - Math.pow(t, 1.18) * 0.91;
      const thickT = 1.0 - Math.pow(t, 1.08) * 0.76;
      stations.push({
        t,
        profile: prof,
        scaleX: 0.052 * S * widthT,
        scaleY: 0.0155 * S * thickT
      });
    }
    return bakeConvexEdgeHighlight(makeLoftSurface(pathPts, stations, {
      tubularSeg: 18, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
  };

  const buildOvalRingPoints = (cx, cy, cz, rx, ry, count = 24) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      pts.push([cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry, cz]);
    }
    return pts;
  };

  // --- Articulated Half A: Upper Blade (+X, +Y spine) + Lower Shank/Ring (-X, -Y) ---
  const bladeUpperPivot = markNamedPart(mountPivotAtLocal('blade_upper_pivot', animGroup, [L.pivotX, L.pivotY, L.pivotZ], {
    role: 'scissor_blade_upper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 26] },
    defaultOpenRatio: openAmount
  }));
  const bladeUpperOffset = makeOffsetGroup(bladeUpperPivot, 'blade_upper_offset', { rot: [0, 0, L.openRad] });

  const upperBladeGeo = buildIrisBladeGeo(true);
  const upperBladeMesh = markNamedPart(makeMesh('blade_upper_mesh', upperBladeGeo, matBlade));
  bladeUpperOffset.add(upperBladeMesh);
  upperBladeGeo.dispose();

  const upperCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.4));
  const upperCollar = makeMesh('blade_upper_collar', upperCollarGeo, matBlade);
  upperCollar.position.set(-0.026 * S, 0.004 * S, 0.010 * S);
  bladeUpperOffset.add(upperCollar);
  upperCollarGeo.dispose();

  const lowerShankPts = [
    [-0.010 * S, 0.002 * S, 0.010 * S],
    [-0.12 * S, -0.028 * S, 0.010 * S],
    [-0.26 * S, -0.072 * S, 0.010 * S],
    [-L.shankLen, -L.ringSepY, 0.010 * S]
  ];
  const lowerShankGeo = makeTaperedTube(lowerShankPts, [0.019 * S, 0.0165 * S, 0.0145 * S, 0.014 * S], 18, 12, {
    profile: 'round', capEnds: true
  });
  const lowerShankMesh = markNamedPart(makeMesh('shank_lower_mesh', lowerShankGeo, matBlade));
  bladeUpperOffset.add(lowerShankMesh);
  lowerShankGeo.dispose();

  const lowerRingCx = -L.shankLen - L.rRingX * 0.88;
  const lowerRingCy = -L.ringSepY - 0.012 * S;
  const lowerRingPts = buildOvalRingPoints(lowerRingCx, lowerRingCy, 0.010 * S, L.rRingX, L.rRingY, 24);
  const lowerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerRingPts, L.rRingTube, 24, 12, { closed: true, profile: 'round' }));
  const lowerRingMesh = markNamedPart(makeMesh('ring_lower_mesh', lowerRingGeo, matRing));
  bladeUpperOffset.add(lowerRingMesh);
  lowerRingGeo.dispose();

  const bumperGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4);
  const lowerBumper = makeMesh('bumper_lower_mesh', bumperGeo, matRing);
  lowerBumper.position.set(-L.shankLen + 0.036 * S, -L.ringSepY + 0.022 * S, 0.010 * S);
  bladeUpperOffset.add(lowerBumper);

  // --- Articulated Half B: Lower Blade (+X, -Y spine) + Upper Shank/Ring (-X, +Y) ---
  const bladeLowerPivot = markNamedPart(mountPivotAtLocal('blade_lower_pivot', animGroup, [L.pivotX, L.pivotY, L.pivotZ], {
    role: 'scissor_blade_lower',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-26, 0] },
    defaultOpenRatio: openAmount
  }));
  const bladeLowerOffset = makeOffsetGroup(bladeLowerPivot, 'blade_lower_offset', { rot: [0, 0, -L.openRad] });

  const lowerBladeGeo = buildIrisBladeGeo(false);
  const lowerBladeMesh = markNamedPart(makeMesh('blade_lower_mesh', lowerBladeGeo, matBlade));
  bladeLowerOffset.add(lowerBladeMesh);
  lowerBladeGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.4));
  const lowerCollar = makeMesh('blade_lower_collar', lowerCollarGeo, matBlade);
  lowerCollar.position.set(-0.026 * S, -0.004 * S, -0.010 * S);
  bladeLowerOffset.add(lowerCollar);
  lowerCollarGeo.dispose();

  const upperShankPts = [
    [-0.010 * S, -0.002 * S, -0.010 * S],
    [-0.12 * S, 0.028 * S, -0.010 * S],
    [-0.26 * S, 0.072 * S, -0.010 * S],
    [-L.shankLen, L.ringSepY, -0.010 * S]
  ];
  const upperShankGeo = makeTaperedTube(upperShankPts, [0.019 * S, 0.0165 * S, 0.0145 * S, 0.014 * S], 18, 12, {
    profile: 'round', capEnds: true
  });
  const upperShankMesh = markNamedPart(makeMesh('shank_upper_mesh', upperShankGeo, matBlade));
  bladeLowerOffset.add(upperShankMesh);
  upperShankGeo.dispose();

  const upperRingCx = -L.shankLen - L.rRingX * 0.88;
  const upperRingCy = L.ringSepY + 0.012 * S;
  const upperRingPts = buildOvalRingPoints(upperRingCx, upperRingCy, -0.010 * S, L.rRingX, L.rRingY, 24);
  const upperRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperRingPts, L.rRingTube, 24, 12, { closed: true, profile: 'round' }));
  const upperRingMesh = markNamedPart(makeMesh('ring_upper_mesh', upperRingGeo, matRing));
  bladeLowerOffset.add(upperRingMesh);
  upperRingGeo.dispose();

  const upperBumper = makeMesh('bumper_upper_mesh', bumperGeo, matRing);
  upperBumper.position.set(-L.shankLen + 0.036 * S, L.ringSepY - 0.022 * S, -0.010 * S);
  bladeLowerOffset.add(upperBumper);
  bumperGeo.dispose();

  // --- Structure Knob: Ergonomic Silicone Finger Ring Inserts & Shank Grips ---
  if (hasFingerInserts) {
    const insertRx = L.rRingX - 0.016 * S;
    const insertRy = L.rRingY - 0.016 * S;
    const rInsertTube = 0.011 * S;

    const lowerInsPts = buildOvalRingPoints(lowerRingCx, lowerRingCy, 0.010 * S, insertRx, insertRy, 22);
    const lowerInsGeo = makeTaperedTube(lowerInsPts, rInsertTube, 22, 10, { closed: true, profile: 'round' });
    bladeUpperOffset.add(markNamedPart(makeMesh('insert_ring_lower', lowerInsGeo, matSilicone)));
    lowerInsGeo.dispose();

    const upperInsPts = buildOvalRingPoints(upperRingCx, upperRingCy, -0.010 * S, insertRx, insertRy, 22);
    const upperInsGeo = makeTaperedTube(upperInsPts, rInsertTube, 22, 10, { closed: true, profile: 'round' });
    bladeLowerOffset.add(markNamedPart(makeMesh('insert_ring_upper', upperInsGeo, matSilicone)));
    upperInsGeo.dispose();

    const lowerGripGeo = makeTaperedTube(
      [[-0.14 * S, -0.034 * S, 0.010 * S], [-0.27 * S, -0.075 * S, 0.010 * S]],
      [0.020 * S, 0.0185 * S], 10, 10, { profile: 'round', capEnds: true }
    );
    bladeUpperOffset.add(makeMesh('shank_grip_lower', lowerGripGeo, matSilicone));
    lowerGripGeo.dispose();

    const upperGripGeo = makeTaperedTube(
      [[-0.14 * S, 0.034 * S, -0.010 * S], [-0.27 * S, 0.075 * S, -0.010 * S]],
      [0.020 * S, 0.0185 * S], 10, 10, { profile: 'round', capEnds: true }
    );
    bladeLowerOffset.add(makeMesh('shank_grip_upper', upperGripGeo, matSilicone));
    upperGripGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('label_anchor', animGroup, [0, L.pivotY + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_iris_scissors_showcase',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}