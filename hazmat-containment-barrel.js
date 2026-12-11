// Asset: hazmat_containment_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Industrial Heavy Hazard Containment Drum

export const meta = {
  id: 'hazmat_containment_barrel',
  name: 'Hazmat Containment Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'hazard_prop',
    'destructible_cover',
    'customizable_colorway'
  ],
  sceneTags: ['hazmat', 'barrel', 'containment', 'industrial', 'toxic', 'hazard', 'prop', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside containment cavity for radioactive cores, samples, or glowing status VFX',
    top_stack: 'Top center of the hinged lid for stacking crates, warning beacons, or small canisters',
    pipe_port: 'Side industrial coupler port on +X flank for connecting hoses or venting VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'bio_olive', 'cryo_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPressureManifold: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Containment Drum',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        barrelHeight: 0.96,
        ribCount: 3,
        hasPressureManifold: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Waste Canister',
      values: {
        colorway: 'bio_olive',
        accentColor: '',
        barrelHeight: 0.78,
        ribCount: 2,
        hasPressureManifold: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Reactor Drum',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF9E2C',
        barrelHeight: 1.22,
        ribCount: 4,
        hasPressureManifold: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Isotope Breach',
      values: {
        colorway: 'bio_olive',
        accentColor: '#39FF14',
        barrelHeight: 1.00,
        ribCount: 3,
        hasPressureManifold: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Cryo Sealed Cylinder',
      values: {
        colorway: 'cryo_white',
        accentColor: '#00E5FF',
        barrelHeight: 1.10,
        ribCount: 2,
        hasPressureManifold: false,
        openAmount: 0.2,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'hazard_caution_barricade',
    'industrial_waste_crate',
    'decontamination_shower_unit',
    'biohazard_sample_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'bio_olive', 'cryo_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.78, 1.22, 0.96);
  const ribCount = clampInt(options.ribCount, 2, 4, 3);
  const hasPressureManifold = options.hasPressureManifold !== undefined ? Boolean(options.hasPressureManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    barrelHeight,
    ribCount,
    hasPressureManifold,
    openAmount,
    nightMode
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
    hazard_yellow: {
      body: '#E2A71C',
      trim: '#353C46',
      rubber: '#23272E',
      steel: '#AEB8C4',
      valve: '#C93B4B',
      core: '#76FF03',
      stencilBg: '#23272E',
      stencilFg: '#F4C430'
    },
    bio_olive: {
      body: '#4F6A44',
      trim: '#2F3630',
      rubber: '#1F2320',
      steel: '#9DA8B4',
      valve: '#D4A24C',
      core: '#39FF14',
      stencilBg: '#262E24',
      stencilFg: '#E2B93B'
    },
    cryo_white: {
      body: '#D6E0EA',
      trim: '#3B4859',
      rubber: '#262D36',
      steel: '#BCC8D4',
      valve: '#2F6FD6',
      core: '#00E5FF',
      stencilBg: '#273444',
      stencilFg: '#63E2FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = barrelHeight / 0.96;
  const footH = 0.028 * S;
  const drumH = barrelHeight - 0.11 * S;
  const rBase = 0.285 * S;
  const rBody = 0.298 * S;
  const rTop = 0.288 * S;
  const rInner = 0.242 * S;
  const innerFloorY = footH + drumH * 0.28;
  const lidHingeY = footH + drumH;
  const lidHingeZ = -(rTop + 0.022 * S);
  const lidDomeH = 0.082 * S;
  const lidTopY = lidDomeH + 0.032 * S;
  const rCore = 0.125 * S;
  const rGauge = 0.056 * S;
  const rWheel = 0.068 * S;
  const smoothness = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S,
    barrelHeight,
    ribCount,
    hasPressureManifold,
    footH,
    drumH,
    rBase,
    rBody,
    rTop,
    rInner,
    innerFloorY,
    lidHingeY,
    lidHingeZ,
    lidDomeH,
    lidTopY,
    rCore,
    rGauge,
    rWheel
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_drum_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.34,
    hdrMetalness: 0.68,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_drum_valve', 'metal_hardware', {
    color: pal.valve,
    roughness: 0.30,
    metalness: 0.46,
    hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
    color: '#A7E4F7',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_hazmat_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.65 : 0.34,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_trim) matByName.mat_drum_trim.color.set(p.trim);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
    if (matByName.mat_drum_valve) matByName.mat_drum_valve.color.set(p.valve);
    if (matByName.mat_hazmat_core) {
      matByName.mat_hazmat_core.color.set(cHex);
      setDayEmissive(matByName.mat_hazmat_core, cHex, 0.34);
      setNightEmissive(matByName.mat_hazmat_core, cHex, 1.65);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(cHex);
      setDayEmissive(matByName.mat_status_led, cHex, 0.25);
      setNightEmissive(matByName.mat_status_led, cHex, 1.45);
    }
  });

  const radSeg = lodSeg(24, 16);

  // 1. Primary Hollow Containment Drum (Watertight Lathe Shell)
  const drumPts = [
    [0, 0],
    [L.rBase - 0.016 * S, 0],
    [L.rBase, 0.014 * S],
    [L.rBase, 0.065 * S],
    [L.rBody, L.drumH * 0.16],
    [L.rBody + 0.004 * S, L.drumH * 0.50],
    [L.rBody, L.drumH * 0.84],
    [L.rTop, L.drumH - 0.048 * S],
    [L.rTop + 0.016 * S, L.drumH - 0.022 * S],
    [L.rTop + 0.016 * S, L.drumH],
    [L.rTop - 0.008 * S, L.drumH],
    [L.rInner, L.drumH - 0.016 * S],
    [L.rInner, L.drumH * 0.28],
    [0, L.drumH * 0.28]
  ];
  const drumGeo = makeLatheProfile(drumPts, radSeg, null, 38);
  const drumMesh = markNamedPart(makeMesh('barrel_drum_body', drumGeo, matBody));
  drumMesh.position.set(0, L.footH, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // 2. Heavy Vulcanized Rubber Base Bumper & 4 Corner Skid Feet
  const baseRingPts = [
    [L.rBase - 0.028 * S, 0],
    [L.rBase + 0.018 * S, 0],
    [L.rBase + 0.024 * S, 0.012 * S],
    [L.rBase + 0.024 * S, 0.056 * S],
    [L.rBase + 0.012 * S, 0.072 * S],
    [L.rBase - 0.018 * S, 0.072 * S],
    [L.rBase - 0.028 * S, 0.010 * S],
    [L.rBase - 0.028 * S, 0]
  ];
  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseRingPts, radSeg, null, 36));
  const baseRing = markNamedPart(makeMesh('barrel_base_bumper', baseRingGeo, matRubber));
  baseRing.position.set(0, L.footH * 0.45, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const skidFootGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.115 * S, L.footH + 0.024 * S, 0.078 * S, 0.012 * S, 2, smoothness)
  );
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const foot = makeMesh(`barrel_skid_foot_${i + 1}`, skidFootGeo, matTrim);
    foot.position.set(
      Math.sin(ang) * (L.rBase - 0.014 * S),
      (L.footH + 0.024 * S) * 0.5,
      Math.cos(ang) * (L.rBase - 0.014 * S)
    );
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  skidFootGeo.dispose();

  // 3. Upper Clamping Collar Ring & Rolling Reinforcement Hoops (ribCount: 2..4)
  const collarPts = [
    [L.rTop - 0.010 * S, -0.026 * S],
    [L.rTop + 0.026 * S, -0.026 * S],
    [L.rTop + 0.032 * S, -0.012 * S],
    [L.rTop + 0.032 * S, 0.016 * S],
    [L.rTop + 0.022 * S, 0.026 * S],
    [L.rTop - 0.010 * S, 0.026 * S],
    [L.rTop - 0.010 * S, -0.026 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarPts, radSeg, null, 36));
  const upperCollar = markNamedPart(makeMesh('barrel_upper_collar', collarGeo, matTrim));
  upperCollar.position.set(0, L.lidHingeY - 0.022 * S, 0);
  animGroup.add(upperCollar);
  collarGeo.dispose();

  const hoopPts = [
    [L.rBody - 0.008 * S, -0.022 * S],
    [L.rBody + 0.018 * S, -0.020 * S],
    [L.rBody + 0.024 * S, -0.009 * S],
    [L.rBody + 0.024 * S, 0.009 * S],
    [L.rBody + 0.018 * S, 0.020 * S],
    [L.rBody - 0.008 * S, 0.022 * S],
    [L.rBody - 0.008 * S, -0.022 * S]
  ];
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPts, radSeg, null, 34));
  for (let rIdx = 0; rIdx < L.ribCount; rIdx++) {
    const t = L.ribCount === 1 ? 0.5 : rIdx / (L.ribCount - 1);
    const hoopY = L.footH + L.drumH * (0.20 + t * 0.58);
    const hoop = makeMesh(`barrel_rolling_hoop_${rIdx + 1}`, hoopGeo, matTrim);
    hoop.position.set(0, hoopY, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  // 4. Vertical Containment Armor Staves (4x Diagonal Bumper Ribs)
  const staveH = L.drumH - 0.08 * S;
  const staveGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.048 * S, staveH, 0.036 * S, 0.009 * S, 2, smoothness)
  );
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const staveAngles = [56, -56, 128, -128];
  for (const [sIdx, deg] of staveAngles.entries()) {
    const rad = (deg * Math.PI) / 180;
    const sx = Math.sin(rad);
    const sz = Math.cos(rad);
    const stave = makeMesh(`barrel_armor_stave_${sIdx + 1}`, staveGeo, matTrim);
    stave.position.set(sx * (L.rBody + 0.006 * S), L.footH + L.drumH * 0.49, sz * (L.rBody + 0.006 * S));
    stave.rotation.y = rad;
    animGroup.add(stave);

    for (const [rvIdx, ryFrac] of [[1, 0.14], [2, 0.86]]) {
      const rv = makeMesh(`stave_rivet_${sIdx + 1}_${rvIdx}`, rivetGeo, matSteel);
      rv.position.set(
        sx * (L.rBody + 0.024 * S),
        L.footH + L.drumH * ryFrac,
        sz * (L.rBody + 0.024 * S)
      );
      animGroup.add(rv);
    }
  }
  staveGeo.dispose();

  // 5. Front Telemetry Sight-Glass Bay (+Z Upper-Mid Hero Focal Point)
  const bayW = 0.145 * S;
  const bayH = 0.255 * S;
  const bayD = 0.056 * S;
  const bayY = L.footH + L.drumH * 0.67;
  const bayZ = L.rBody + 0.004 * S;

  const bayGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(bayW, bayH, bayD, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' })
  );
  const sightBay = markNamedPart(makeMesh('front_sight_bay', bayGeo, matTrim));
  sightBay.position.set(0, bayY, bayZ);
  animGroup.add(sightBay);
  bayGeo.dispose();

  const liquidColGeo = makeRoundedBox(bayW - 0.054 * S, bayH - 0.058 * S, 0.020 * S, 0.006 * S, 2, 2.4);
  const liquidCol = markNamedPart(makeMesh('sight_liquid_column', liquidColGeo, matCore, false));
  liquidCol.position.set(0, bayY, bayZ + 0.008 * S);
  animGroup.add(liquidCol);
  liquidColGeo.dispose();

  const glassGeo = makeRoundedBox(bayW - 0.046 * S, bayH - 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const sightGlass = makeMesh('sight_armored_glass', glassGeo, matGlass, false);
  sightGlass.position.set(0, bayY, bayZ + 0.023 * S);
  animGroup.add(sightGlass);
  glassGeo.dispose();

  const guardBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW - 0.022 * S, 0.011 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [gIdx, gyOff] of [[1, -0.058 * S], [2, 0], [3, 0.058 * S]]) {
    const bar = makeMesh(`sight_guard_bar_${gIdx}`, guardBarGeo, matSteel);
    bar.position.set(0, bayY + gyOff, bayZ + 0.030 * S);
    animGroup.add(bar);
  }
  guardBarGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [lIdx, lx] of [[1, -bayW * 0.34], [2, bayW * 0.34]]) {
    const led = makeMesh(`sight_status_led_${lIdx}`, ledGeo, matLed, false);
    led.position.set(lx, bayY + bayH * 0.42, bayZ + bayD * 0.5 + 0.002 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 6. Front Bolted Hazard Placard & 512x256 Stencil Decal (Unobstructed Across All ribCount)
  const placardW = 0.255 * S;
  const placardH = 0.145 * S;
  const placardD = 0.028 * S;
  const placardY = L.footH + L.drumH * 0.32;
  const placardZ = L.rBody + 0.014 * S;

  const placardGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(placardW, placardH, placardD, 0.008 * S, 2, smoothness)
  );
  const frontPlacard = markNamedPart(makeMesh('front_hazard_placard', placardGeo, matTrim));
  frontPlacard.position.set(0, placardY, placardZ);
  animGroup.add(frontPlacard);
  placardGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`placard_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(
        sx * (placardW * 0.43),
        placardY + sy * (placardH * 0.39),
        placardZ + placardD * 0.5 + 0.002 * S
      );
      animGroup.add(rv);
    }
  }

  const matHazardDecal = makeCanvasDecal('mat_hazmat_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom hazard stripes
    ctx2d.fillStyle = pal.stencilFg;
    const stripeH = 26;
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = pal.stencilBg;
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 6, stripeH);
      ctx2d.lineTo(x - 16, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - stripeH);
      ctx2d.lineTo(x + 22, h - stripeH);
      ctx2d.lineTo(x + 6, h);
      ctx2d.lineTo(x - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Radiation/hazmat trefoil emblem on left
    const cx = 104;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.stencilBg;
    for (let k = 0; k < 3; k++) {
      const a0 = -Math.PI * 0.5 + k * ((Math.PI * 2) / 3) - 0.45;
      const a1 = a0 + 0.90;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, 50, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 17, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();

    // Stencil typography with explicit maxWidth
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HAZMAT', 188, h * 0.40, w - 210);

    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('CLASS-7 // SEALED', 188, h * 0.65, w - 210);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('front_hazard_stencil', frontPlacard, matHazardDecal, [placardW * 0.88, placardH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Back-3/4 Polish (-Z): Heavy Twin-Knuckle Hinge Spine, Grab Bar & Rear Spec Plate
  const hingeSpineGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.115 * S, L.drumH * 0.28, 0.052 * S, 0.010 * S, 2, smoothness)
  );
  const hingeSpine = markNamedPart(makeMesh('rear_hinge_spine', hingeSpineGeo, matTrim));
  hingeSpine.position.set(0, L.lidHingeY - L.drumH * 0.14, -(L.rTop + 0.006 * S));
  animGroup.add(hingeSpine);
  hingeSpineGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.165 * S, 10);
  const hingePin = makeMesh('rear_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const rearBarPts = [
    [-0.088 * S, L.footH + L.drumH * 0.48, -(L.rBody - 0.012 * S)],
    [-0.088 * S, L.footH + L.drumH * 0.48, -(L.rBody + 0.056 * S)],
    [0.088 * S, L.footH + L.drumH * 0.48, -(L.rBody + 0.056 * S)],
    [0.088 * S, L.footH + L.drumH * 0.48, -(L.rBody - 0.012 * S)]
  ];
  const rearBarGeo = makeTaperedTube(rearBarPts, 0.012 * S, 14, 8, { profile: 'round' });
  const rearGrabBar = makeMesh('rear_tie_grab_bar', rearBarGeo, matSteel);
  animGroup.add(rearGrabBar);
  rearBarGeo.dispose();

  const rearPlateW = 0.185 * S;
  const rearPlateH = 0.095 * S;
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW, rearPlateH, 0.022 * S, 0.006 * S, 1, 2.6));
  const rearPlate = makeMesh('rear_spec_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.footH + L.drumH * 0.29, -(L.rBody + 0.012 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#AEB8C4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4C430';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-09B // 4.2 BAR', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DO NOT PUNCTURE', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.18 });
  mountSurfaceDecal('rear_spec_decal', rearPlate, matRearDecal, [rearPlateW * 0.88, rearPlateH * 0.82], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Opposite Flank (-X): Ergonomic Industrial Side Carry Handle
  const sideHandlePts = [
    [-(L.rBody - 0.012 * S), L.footH + L.drumH * 0.62, -0.068 * S],
    [-(L.rBody + 0.050 * S), L.footH + L.drumH * 0.62, -0.068 * S],
    [-(L.rBody + 0.050 * S), L.footH + L.drumH * 0.62, 0.068 * S],
    [-(L.rBody - 0.012 * S), L.footH + L.drumH * 0.62, 0.068 * S]
  ];
  const sideHandleGeo = makeTaperedTube(sideHandlePts, 0.011 * S, 14, 8, { profile: 'round' });
  const sideHandle = makeMesh('side_carry_handle_r', sideHandleGeo, matSteel);
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.040 * S, 0.006 * S, 1, 2.6));
  for (const [bIdx, bz] of [[1, -0.068 * S], [2, 0.068 * S]]) {
    const br = makeMesh(`side_handle_bracket_${bIdx}`, bracketGeo, matTrim);
    br.position.set(-(L.rBody + 0.004 * S), L.footH + L.drumH * 0.62, bz);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  // 9. Hero Asymmetry (+X Flank): Optional Pressure Relief Manifold, Gauge & Valve Handwheel
  if (L.hasPressureManifold) {
    const maniY = L.footH + L.drumH * 0.56;
    const maniX = L.rBody + 0.028 * S;

    const maniBlockGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.088 * S, 0.145 * S, 0.115 * S, 0.012 * S, 2, smoothness)
    );
    const maniBlock = markNamedPart(makeMesh('side_pressure_manifold', maniBlockGeo, matTrim));
    maniBlock.position.set(maniX, maniY, 0);
    animGroup.add(maniBlock);
    maniBlockGeo.dispose();

    // Bypass pressure conduit from lower drum port to manifold
    const pipePts = [
      [L.rBody - 0.015 * S, L.footH + L.drumH * 0.24, 0.036 * S],
      [L.rBody + 0.052 * S, L.footH + L.drumH * 0.24, 0.036 * S],
      [L.rBody + 0.052 * S, maniY - 0.050 * S, 0.036 * S],
      [maniX + 0.004 * S, maniY - 0.040 * S, 0.028 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.014 * S, 16, 10, { profile: 'round' });
    const bypassPipe = makeMesh('manifold_bypass_pipe', pipeGeo, matSteel);
    animGroup.add(bypassPipe);
    pipeGeo.dispose();

    // Angled Analog Pressure Gauge with Circular Decal
    const gaugeGroup = makeGroup('pressure_gauge_group');
    gaugeGroup.position.set(maniX + 0.018 * S, maniY + 0.098 * S, 0.026 * S);
    gaugeGroup.rotation.set(0, Math.PI * 0.28, 0);
    animGroup.add(gaugeGroup);

    const gaugeNeck = makeStrutBetween(
      'pressure_gauge_neck',
      [maniX + 0.012 * S, maniY + 0.055 * S, 0.022 * S],
      [maniX + 0.018 * S, maniY + 0.095 * S, 0.026 * S],
      0.013 * S,
      matSteel,
      { embed: 0.010 * S, parent: animGroup }
    );
    gaugeNeck.castShadow = true;

    const gaugePts = [
      [0, -0.020 * S],
      [L.rGauge * 0.92, -0.020 * S],
      [L.rGauge, -0.012 * S],
      [L.rGauge, 0.014 * S],
      [L.rGauge * 0.88, 0.020 * S],
      [0, 0.020 * S]
    ];
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile(gaugePts, lodSeg(18, 12), null, 34));
    const gaugeBody = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeGeo, matSteel));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.47;
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.lineWidth = 14;
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.48);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#E5A91C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.48, Math.PI * 1.85);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.22);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.58, cy - r * 0.32);
      ctx2d.stroke();

      ctx2d.fillStyle = '#1E242B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + r * 0.44, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05 });

    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.54, L.rGauge * 1.54], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: gaugeGroup
    });

    // Rotary Shutoff Valve Handwheel (valve_pivot)
    const valveStem = makeStrutBetween(
      'valve_stem_shaft',
      [maniX + 0.025 * S, maniY - 0.008 * S, -0.014 * S],
      [maniX + 0.072 * S, maniY - 0.008 * S, -0.014 * S],
      0.012 * S,
      matSteel,
      { embed: 0.010 * S, parent: animGroup }
    );
    valveStem.castShadow = true;

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [maniX + 0.072 * S, maniY - 0.008 * S, -0.014 * S], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.011 * S, 8, 18);
    const wheelRim = makeMesh('valve_handwheel_rim', wheelRimGeo, matValve);
    wheelRim.rotation.y = Math.PI * 0.5;
    valvePivot.add(wheelRim);
    wheelRimGeo.dispose();

    const wheelHubGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.024 * S, 10);
    const wheelHub = makeMesh('valve_handwheel_hub', wheelHubGeo, matSteel);
    wheelHub.rotation.z = Math.PI * 0.5;
    valvePivot.add(wheelHub);
    wheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.010 * S, L.rWheel * 1.92, 0.012 * S, 0.003 * S, 1, 2.4);
    for (let sp = 0; sp < 2; sp++) {
      const spoke = makeMesh(`valve_wheel_spoke_${sp + 1}`, spokeGeo, matValve);
      spoke.rotation.x = sp * Math.PI * 0.5;
      valvePivot.add(spoke);
    }
    spokeGeo.dispose();
  }

  // 10. Interior Glowing Isotope Containment Core (core_pivot inside hollow cavity)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.innerFloorY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
  }));

  const coreCradlePts = [
    [0, 0],
    [L.rCore + 0.036 * S, 0],
    [L.rCore + 0.042 * S, 0.022 * S],
    [L.rCore + 0.012 * S, 0.032 * S],
    [0, 0.032 * S]
  ];
  const coreCradleGeo = bakeConvexEdgeHighlight(makeLatheProfile(coreCradlePts, lodSeg(16, 12), null, 34));
  const coreCradle = makeMesh('core_cradle_base', coreCradleGeo, matSteel);
  corePivot.add(coreCradle);
  coreCradleGeo.dispose();

  const cellH = L.drumH * 0.56;
  const cellPts = [
    [0, 0.024 * S],
    [L.rCore * 0.86, 0.024 * S],
    [L.rCore, 0.045 * S],
    [L.rCore, cellH - 0.038 * S],
    [L.rCore * 0.82, cellH],
    [0, cellH]
  ];
  const cellGeo = makeLatheProfile(cellPts, lodSeg(18, 12), null, 36);
  const coreCell = markNamedPart(makeMesh('hazmat_isotope_core', cellGeo, matCore, false));
  corePivot.add(coreCell);
  cellGeo.dispose();

  const coreCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.054 * S, 0)));
  const coreCap = makeMesh('core_emitter_crystal', coreCapGeo, matCore, false);
  coreCap.position.set(0, cellH + 0.022 * S, 0);
  corePivot.add(coreCap);
  coreCapGeo.dispose();

  for (let rod = 0; rod < 3; rod++) {
    const a = (rod * Math.PI * 2) / 3;
    const rx = Math.sin(a) * (L.rCore + 0.018 * S);
    const rz = Math.cos(a) * (L.rCore + 0.018 * S);
    makeStrutBetween(
      `core_retention_rod_${rod + 1}`,
      [rx, 0.018 * S, rz],
      [rx * 0.88, cellH + 0.010 * S, rz * 0.88],
      0.008 * S,
      matSteel,
      { embed: 0.008 * S, parent: corePivot }
    );
  }

  // 11. Articulated Hinged Containment Lid (Zeroed Rest Pose + Full-Arc Clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Watertight domed lid shell with hollow underside recess
  const lidPts = [
    [0, L.lidDomeH - 0.024 * S],
    [L.rInner - 0.008 * S, L.lidDomeH - 0.024 * S],
    [L.rInner, 0.006 * S],
    [L.rTop + 0.010 * S, 0.006 * S],
    [L.rTop + 0.026 * S, 0.014 * S],
    [L.rTop + 0.026 * S, 0.044 * S],
    [L.rTop - 0.014 * S, 0.056 * S],
    [L.rTop - 0.044 * S, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidPts, radSeg, null, 34));
  const lidMesh = markNamedPart(makeMesh('barrel_containment_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rubber pressure seal gasket ring under lid lip
  const gasketGeo = new THREE.TorusGeometry(L.rTop - 0.006 * S, 0.010 * S, 8, radSeg);
  const lidGasket = makeMesh('lid_pressure_gasket', gasketGeo, matRubber);
  lidGasket.rotation.x = Math.PI * 0.5;
  lidGasket.position.set(0, 0.004 * S, lidCenterZ);
  lidOffset.add(lidGasket);
  gasketGeo.dispose();

  // Hinge strap knuckles connecting lid_offset directly to lid_pivot origin
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.088 * S, 0.006 * S, 1, 2.6));
  for (const [kIdx, kx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const strap = makeMesh(`lid_hinge_strap_${kIdx}`, hingeStrapGeo, matSteel);
    strap.position.set(kx, 0.016 * S, 0.038 * S);
    lidOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  // 4 Radial Cam-Lock Clamps around Lid Rim
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  const clampAngles = [42, -42, 132, -132];
  for (const [cIdx, deg] of clampAngles.entries()) {
    const rad = (deg * Math.PI) / 180;
    const cl = makeMesh(`lid_cam_clamp_${cIdx + 1}`, clampGeo, matSteel);
    cl.position.set(
      Math.sin(rad) * (L.rTop + 0.024 * S),
      0.022 * S,
      lidCenterZ + Math.cos(rad) * (L.rTop + 0.024 * S)
    );
    cl.rotation.y = rad;
    lidOffset.add(cl);
  }
  clampGeo.dispose();

  // Front Heavy Compression Latch (+Z on lid) + Catch Block on Drum
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.045 * S], [0.036 * S, 0.045 * S], [0.028 * S, -0.052 * S], [-0.028 * S, -0.052 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const frontLatch = markNamedPart(makeMesh('lid_front_latch', latchGeo, matValve));
  frontLatch.position.set(0, 0.004 * S, lidCenterZ + L.rTop + 0.028 * S);
  lidOffset.add(frontLatch);
  latchGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.032 * S, 0.007 * S, 1, 2.6));
  const frontCatch = makeMesh('drum_front_catch', catchGeo, matSteel);
  frontCatch.position.set(0, L.lidHingeY - 0.048 * S, L.rTop + 0.020 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  // Top-Down Polish: Twin Bung Plugs, Top Grab Bar & Circular Top Hazard Medallion
  const bungGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.026 * S, 6));
  const fillBung = makeMesh('lid_fill_bung', bungGeo, matSteel);
  fillBung.position.set(-0.125 * S, L.lidDomeH + 0.004 * S, lidCenterZ + 0.065 * S);
  lidOffset.add(fillBung);
  bungGeo.dispose();

  const ventBungGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.022 * S, 6));
  const ventBung = makeMesh('lid_vent_bung', ventBungGeo, matValve);
  ventBung.position.set(0.130 * S, L.lidDomeH + 0.004 * S, lidCenterZ - 0.060 * S);
  lidOffset.add(ventBung);
  ventBungGeo.dispose();

  const lidBarPts = [
    [-0.082 * S, L.lidDomeH - 0.012 * S, lidCenterZ + 0.145 * S],
    [-0.082 * S, L.lidDomeH + 0.034 * S, lidCenterZ + 0.145 * S],
    [0.082 * S, L.lidDomeH + 0.034 * S, lidCenterZ + 0.145 * S],
    [0.082 * S, L.lidDomeH - 0.012 * S, lidCenterZ + 0.145 * S]
  ];
  const lidBarGeo = makeTaperedTube(lidBarPts, 0.011 * S, 12, 8, { profile: 'round' });
  const lidGrabBar = makeMesh('lid_top_grab_bar', lidBarGeo, matTrim);
  lidOffset.add(lidGrabBar);
  lidBarGeo.dispose();

  const matTopMedallion = makeCanvasDecal('mat_lid_top_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.stencilFg;
    for (let k = 0; k < 3; k++) {
      const a0 = -Math.PI * 0.5 + k * ((Math.PI * 2) / 3) - 0.42;
      const a1 = a0 + 0.84;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, r * 0.64, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.14 });

  mountSurfaceDecal('lid_top_hazard_medallion', lidMesh, matTopMedallion, [0.195 * S, 0.195 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  rivetGeo.dispose();

  // 12. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port', animGroup, [L.rBody + 0.085 * S, L.footH + L.drumH * 0.56, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hazmat_barrel',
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