// Asset: water_filled_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | RigClass: static_diorama | GridSnap: 2.0m Locked
// License: MIT (https://openpoly3d.com)

export const meta = {
  id: 'water_filled_barrier',
  name: 'Water Filled Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'traffic_control_barrier', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['barrier', 'roadblock', 'traffic', 'construction', 'fence', 'modular', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap joint for chaining adjacent barrier segments',
    snap_right: 'Right 2.0m modular snap joint for chaining adjacent barrier segments',
    top_stack: 'Top center socket for mounting hazard flashers, signage, or fence panels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'crimson_white', 'highway_yellow', 'tactical_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.16,
      step: 0.04
    },
    ribBayCount: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasTopFencePanel: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasHazardBeacons: {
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
      label: 'Safety Orange Jersey Barrier',
      values: {
        colorway: 'safety_orange',
        accentColor: '',
        wallHeight: 0.96,
        ribBayCount: 3,
        hasTopFencePanel: false,
        hasHazardBeacons: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Kart Track Curb Barrier',
      values: {
        colorway: 'crimson_white',
        accentColor: '',
        wallHeight: 0.80,
        ribBayCount: 2,
        hasTopFencePanel: false,
        hasHazardBeacons: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Crowd Control Mesh Barrier',
      values: {
        colorway: 'highway_yellow',
        accentColor: '',
        wallHeight: 1.16,
        ribBayCount: 4,
        hasTopFencePanel: true,
        hasHazardBeacons: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Workzone Flasher Barrier',
      values: {
        colorway: 'safety_orange',
        accentColor: '#FF9E2C',
        wallHeight: 0.96,
        ribBayCount: 3,
        hasTopFencePanel: true,
        hasHazardBeacons: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tactical Checkpoint Barrier',
      values: {
        colorway: 'tactical_blue',
        accentColor: '#00E5FF',
        wallHeight: 1.08,
        ribBayCount: 4,
        hasTopFencePanel: true,
        hasHazardBeacons: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'reflective_traffic_cone',
    'foldable_roadwork_sign',
    'galvanized_crowd_barricade',
    'solar_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['safety_orange', 'crimson_white', 'highway_yellow', 'tactical_blue'],
    'safety_orange'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 0.80, 1.16, 0.96);
  const ribBayCount = clampInt(options.ribBayCount, 2, 4, 3);
  const hasTopFencePanel = options.hasTopFencePanel !== undefined ? Boolean(options.hasTopFencePanel) : false;
  const hasHazardBeacons = options.hasHazardBeacons !== undefined ? Boolean(options.hasHazardBeacons) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    wallHeight,
    ribBayCount,
    hasTopFencePanel,
    hasHazardBeacons,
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
    safety_orange: {
      primary: '#E85D24',
      secondary: '#F4F6F9',
      rubber: '#2A2F37',
      steel: '#B8C4D0',
      darkIron: '#3A414A',
      water: '#2F9CEB',
      beacon: '#FF9E2C'
    },
    crimson_white: {
      primary: '#C93B4B',
      secondary: '#EEF5FB',
      rubber: '#282C34',
      steel: '#C2CCD6',
      darkIron: '#3E4652',
      water: '#38B6FF',
      beacon: '#FF3B6B'
    },
    highway_yellow: {
      primary: '#E6A822',
      secondary: '#2E333B',
      rubber: '#23272E',
      steel: '#B8C4D0',
      darkIron: '#363C45',
      water: '#2F89D6',
      beacon: '#FF9E2C'
    },
    tactical_blue: {
      primary: '#2F6FD6',
      secondary: '#E8EEF5',
      rubber: '#262B33',
      steel: '#BCC8D4',
      darkIron: '#343B44',
      water: '#00E5FF',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const fenceH = hasTopFencePanel ? 0.56 : 0.0;
  const totalAoTop = wallHeight + fenceH + 0.18;

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    fenceH,
    totalAoTop,
    ribBayCount,
    hasTopFencePanel,
    hasHazardBeacons,
    baseD: 0.56,
    midD: 0.36,
    topD: 0.24,
    footH: 0.14,
    slopeH: 0.22,
    crestH: 0.12,
    endCollarW: 0.14,
    coreW: 1.72,
    forkSlotW: 0.28,
    forkSlotH: 0.085,
    rFillCap: 0.058,
    rDrainPlug: 0.036,
    rLockPin: 0.026,
    rBeaconLens: 0.046,
    rFencePost: 0.024
  });

  const bodyMainH = L.wallH - L.footH - L.slopeH - L.crestH;

  // Materials (strictly >= 0.22 roughness spread across HDPE polymer, rubber base, brushed steel, clear lens, emissive beacon)
  const matHdpeMain = makeMat('mat_barrier_hdpe_main', 'primary_surface', {
    color: pal.primary,
    roughness: 0.46,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.totalAoTop]
  });

  const matHdpeSecondary = makeMat('mat_barrier_hdpe_secondary', 'secondary_trim', {
    color: pal.secondary,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.30,
    weathering: 'subtle',
    aoYRange: [0, L.totalAoTop]
  });

  const matRubberSkid = makeMat('mat_barrier_rubber_skid', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.55,
    aoYRange: [0, L.totalAoTop]
  });

  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoYRange: [0, L.totalAoTop]
  });

  const matDarkIron = makeMat('mat_barrier_dark_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.84,
    aoYRange: [0, L.totalAoTop]
  });

  const matSightGlass = makeMat('mat_barrier_sight_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });

  const matWaterColumn = makeMat('mat_barrier_water_level', 'emissive_core', {
    color: pal.water,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.water,
    nightEmissiveIntensity: 0.65
  });

  const matBeaconCore = makeMat('mat_barrier_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.10,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.75 : 0.28,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  const matChevronDecal = makeCanvasDecal('mat_barrier_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);

    const stripeW = 44;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.fillStyle = '#FFCA28';
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(x + stripeW * 0.2, 6, stripeW * 0.6, 8);
    }

    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.fillStyle = 'rgba(20, 24, 30, 0.86)';
    ctx2d.fillRect(w * 0.26, h * 0.20, w * 0.48, h * 0.60);
    ctx2d.strokeStyle = '#FFCA28';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.26, h * 0.20, w * 0.48, h * 0.60);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('H2O BALLAST · 450L', w * 0.5, h * 0.50, w * 0.42);
  }, {
    width: 512,
    height: 128,
    roughness: 0.24,
    metalness: 0.18,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.04,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_barrier_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2F9CEB';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 2.2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FULL', w * 0.5, h * 0.68, w * 0.52);

    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
  }, {
    width: 128,
    height: 128,
    clipCircle: true,
    roughness: 0.18,
    metalness: 0.22
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_hdpe_main) matByName.mat_barrier_hdpe_main.color.set(p.primary);
    if (matByName.mat_barrier_hdpe_secondary) matByName.mat_barrier_hdpe_secondary.color.set(p.secondary);
    if (matByName.mat_barrier_rubber_skid) matByName.mat_barrier_rubber_skid.color.set(p.rubber);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_dark_iron) matByName.mat_barrier_dark_iron.color.set(p.darkIron);
    if (matByName.mat_barrier_water_level) {
      matByName.mat_barrier_water_level.color.set(p.water);
      setDayEmissive(matByName.mat_barrier_water_level, p.water, 0.12);
      setNightEmissive(matByName.mat_barrier_water_level, p.water, 0.65);
    }
    if (matByName.mat_barrier_beacon_core) {
      matByName.mat_barrier_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon_core, bHex, 0.28);
      setNightEmissive(matByName.mat_barrier_beacon_core, bHex, 1.75);
    }
    if (matByName.mat_barrier_chevron_decal) {
      setDayEmissive(matByName.mat_barrier_chevron_decal, '#FF9E2C', 0.04);
      setNightEmissive(matByName.mat_barrier_chevron_decal, bHex, 0.42);
    }
  });

  // ---- 1. Primary Mass: Jersey-Profile HDPE Water Tank Core & Mating End Collars (Exact 2.000m Width) ----
  // Center tank core spans x in [-0.86, +0.86] (width 1.72m)
  const y0 = 0.022; // Above anti-skid rubber pads
  const y1 = L.footH;
  const y2 = L.footH + L.slopeH;
  const y3 = L.wallH - L.crestH;
  const y4 = L.wallH;

  // Profile in (Z, Y) extruded along X-axis via makeBeveledExtrude (axis: 'x' maps u -> +Z, v -> +Y)
  const jerseyPoints2D = [
    [-L.baseD * 0.5, y0],
    [L.baseD * 0.5, y0],
    [L.baseD * 0.5, y1],
    [L.midD * 0.5, y2],
    [L.topD * 0.5, y3],
    [L.topD * 0.46, y4],
    [-L.topD * 0.46, y4],
    [-L.topD * 0.5, y3],
    [-L.midD * 0.5, y2],
    [-L.baseD * 0.5, y1]
  ];

  const coreTankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jerseyPoints2D, L.coreW, 0.016, {
    axis: 'x',
    cornerRadius: 0.018,
    cornerSegments: 2,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const coreTankMesh = markNamedPart(makeMesh('barrier_tank_core', coreTankGeo, matHdpeMain));
  animGroup.add(coreTankMesh);
  coreTankGeo.dispose();

  // Flush mating end collars spanning x in [-1.000, -0.860] and [+0.860, +1.000] with flatAxes: ['x'] for zero-gap 2.000m modular tiling
  const endBaseGeo = makeRoundedBox(L.endCollarW, L.footH + L.slopeH * 0.65, L.baseD - 0.016, 0.016, {
    segments: 2,
    smoothness: 2.45,
    taper: 0.72,
    taperAnchor: 'bottom',
    flatAxes: ['x']
  });
  const endUpperH = L.wallH - (L.footH + L.slopeH * 0.55);
  const endUpperGeo = makeRoundedBox(L.endCollarW, endUpperH, L.midD - 0.02, 0.016, {
    segments: 2,
    smoothness: 2.45,
    taper: 0.70,
    taperAnchor: 'bottom',
    flatAxes: ['x']
  });

  for (const sgn of [-1, 1]) {
    const sideTag = sgn < 0 ? 'l' : 'r';
    const xCollar = sgn * (L.wallW * 0.5 - L.endCollarW * 0.5);

    const collarLower = markNamedPart(makeMesh(`barrier_end_collar_low_${sideTag}`, endBaseGeo, matHdpeSecondary));
    collarLower.position.set(xCollar, (L.footH + L.slopeH * 0.65) * 0.5, 0);
    animGroup.add(collarLower);

    const collarUpper = markNamedPart(makeMesh(`barrier_end_collar_high_${sideTag}`, endUpperGeo, matHdpeSecondary));
    collarUpper.position.set(xCollar, L.wallH - endUpperH * 0.5 - 0.008, 0);
    animGroup.add(collarUpper);
  }
  endBaseGeo.dispose();
  endUpperGeo.dispose();

  // ---- 2. Secondary Structural Details: Anti-Skid Rubber Pads, Forklift Slots & Interlocking Hinge Knuckles ----
  // 4 Heavy vulcanized rubber ground contact feet (sitting flat at y = 0..0.028m, inset inside [-0.96, +0.96])
  const skidPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.028, L.baseD + 0.012, 0.008, 1, 2.5));
  for (const [idx, px] of [[-0.68, 1], [-0.22, 2], [0.22, 3], [0.68, 4]].map(([x, i]) => [i, x])) {
    const pad = makeMesh(`barrier_skid_pad_${idx}`, skidPadGeo, matRubberSkid);
    pad.position.set(px, 0.014, 0);
    animGroup.add(pad);
  }
  skidPadGeo.dispose();

  // Twin recessed forklift tine tunnels at lower skirt (front +Z and back -Z)
  const forkTunnelGeo = makeRecessedPanel(L.forkSlotW, L.forkSlotH, 0.08, 0.022, 0.052, 0.008, { upAxis: '+z' });
  const forkTunnelBackGeo = makeRecessedPanel(L.forkSlotW, L.forkSlotH, 0.08, 0.022, 0.052, 0.008, { upAxis: '-z' });
  for (const [idx, fx] of [[1, -0.45], [2, 0.45]]) {
    const forkFront = markNamedPart(makeMesh(`barrier_fork_slot_f_${idx}`, forkTunnelGeo, matRubberSkid));
    forkFront.position.set(fx, L.footH * 0.58, L.baseD * 0.5 - 0.028);
    animGroup.add(forkFront);

    const forkBack = makeMesh(`barrier_fork_slot_b_${idx}`, forkTunnelBackGeo, matRubberSkid);
    forkBack.position.set(fx, L.footH * 0.58, -L.baseD * 0.5 + 0.028);
    animGroup.add(forkBack);
  }
  forkTunnelGeo.dispose();
  forkTunnelBackGeo.dispose();

  // Molded vertical stiffening ribs & recessed ballast expansion bays across ribBayCount
  const baySpanW = (L.coreW - 0.16) / L.ribBayCount;
  const bayPanelW = baySpanW - 0.08;
  const bayPanelH = Math.max(0.22, bodyMainH - 0.06);
  const bayCenterY = L.footH + L.slopeH + bodyMainH * 0.48;
  const bayFrontZ = L.midD * 0.41;

  const bayRecessFrontGeo = makeRecessedPanel(bayPanelW, bayPanelH, 0.055, 0.026, 0.028, 0.008, { upAxis: '+z' });
  const bayRecessBackGeo = makeRecessedPanel(bayPanelW, bayPanelH, 0.055, 0.026, 0.028, 0.008, { upAxis: '-z' });

  for (let i = 0; i < L.ribBayCount; i++) {
    const bx = -((L.ribBayCount - 1) * 0.5) * baySpanW + i * baySpanW;
    const bayMat = i % 2 === 1 ? matHdpeSecondary : matHdpeMain;

    const frontBay = markNamedPart(makeMesh(`barrier_recess_bay_f_${i + 1}`, bayRecessFrontGeo, bayMat));
    frontBay.position.set(bx, bayCenterY, bayFrontZ);
    animGroup.add(frontBay);

    const backBay = makeMesh(`barrier_recess_bay_b_${i + 1}`, bayRecessBackGeo, bayMat);
    backBay.position.set(bx, bayCenterY, -bayFrontZ);
    animGroup.add(backBay);
  }
  bayRecessFrontGeo.dispose();
  bayRecessBackGeo.dispose();

  // Vertical reinforcing buttress ribs between bays (connects lower flared skirt to upper wall)
  const ribProfile2D = [
    [-L.baseD * 0.48, L.footH * 0.75],
    [L.baseD * 0.48, L.footH * 0.75],
    [L.midD * 0.52, L.footH + L.slopeH],
    [L.topD * 0.54, L.wallH - L.crestH * 0.5],
    [-L.topD * 0.54, L.wallH - L.crestH * 0.5],
    [-L.midD * 0.52, L.footH + L.slopeH]
  ];
  const buttressRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile2D, 0.052, 0.008, {
    axis: 'x',
    cornerRadius: 0.010,
    bevelSegments: 2
  }));

  for (let i = 0; i <= L.ribBayCount; i++) {
    const rx = -(L.ribBayCount * 0.5) * baySpanW + i * baySpanW;
    const rib = makeMesh(`barrier_buttress_rib_${i + 1}`, buttressRibGeo, matHdpeSecondary);
    rib.position.set(rx, 0, 0);
    animGroup.add(rib);
  }
  buttressRibGeo.dispose();

  // ---- 3. Interlocking Pin-and-Loop Hinge Couplers & Drop-In Steel Locking Pin (Clamped Strictly Within [-1.0, +1.0]) ----
  const knuckleLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.085, 0.15, 0.022, 2, 2.6));
  const lockPinProfile = [
    [0, 0],
    [L.rLockPin * 0.85, 0],
    [L.rLockPin, 0.015],
    [L.rLockPin, L.wallH * 0.56],
    [L.rLockPin * 1.65, L.wallH * 0.56 + 0.012],
    [L.rLockPin * 1.65, L.wallH * 0.56 + 0.045],
    [0, L.wallH * 0.56 + 0.045]
  ];
  const lockPinGeo = bakeConvexEdgeHighlight(makeLatheProfile(lockPinProfile, 14));

  for (const [li, ly] of [[1, L.wallH * 0.34], [2, L.wallH * 0.68]]) {
    // Left side lugs (-X, inset at x = -0.945 so outer face never exceeds -0.990m)
    const lugL = makeMesh(`barrier_coupler_lug_l_${li}`, knuckleLugGeo, matHdpeMain);
    lugL.position.set(-0.945, ly, 0);
    animGroup.add(lugL);

    // Right side staggered lugs (+X, inset at x = +0.945)
    const lugR = makeMesh(`barrier_coupler_lug_r_${li}`, knuckleLugGeo, matHdpeMain);
    lugR.position.set(0.945, ly - 0.065, 0);
    animGroup.add(lugR);
  }
  knuckleLugGeo.dispose();

  for (const sgn of [-1, 1]) {
    const sideTag = sgn < 0 ? 'l' : 'r';
    const pinMesh = markNamedPart(makeMesh(`barrier_coupler_pin_${sideTag}`, lockPinGeo, matSteel));
    pinMesh.position.set(sgn * 0.945, L.wallH * 0.22, 0);
    animGroup.add(pinMesh);

    const pinHandleRing = makeMesh(
      `barrier_pin_ring_${sideTag}`,
      new THREE.TorusGeometry(0.036, 0.008, 8, 14),
      matDarkIron
    );
    pinHandleRing.position.set(sgn * 0.945, L.wallH * 0.22 + L.wallH * 0.56 + 0.062, 0);
    animGroup.add(pinHandleRing);
  }
  lockPinGeo.dispose();

  // ---- 4. Top Water Fill Port, Knurled Screw Cap, Bottom Drain Valve & Translucent Sight-Glass Level Gauge ----
  const fillNeckProfile = [
    [0, 0],
    [L.rFillCap * 1.12, 0],
    [L.rFillCap * 1.12, 0.032],
    [L.rFillCap * 1.28, 0.038],
    [L.rFillCap * 1.28, 0.072],
    [L.rFillCap * 0.85, 0.082],
    [0, 0.082]
  ];
  const fillCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(fillNeckProfile, 16));
  const fillCapMesh = markNamedPart(makeMesh('barrier_water_fill_cap', fillCapGeo, matDarkIron));
  fillCapMesh.position.set(-0.28, L.wallH - 0.012, 0);
  animGroup.add(fillCapMesh);
  fillCapGeo.dispose();

  // Top pressure-relief vent & circular level dial decal on top of the fill cap
  mountSurfaceDecal('barrier_fill_cap_gauge', fillCapMesh, matGaugeDecal, [L.rFillCap * 1.45, L.rFillCap * 1.45], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Recessed translucent water sight-glass level window on the right-hand collar (+Z & -Z)
  const sightHousingGeo = makeRecessedPanel(0.082, 0.26, 0.042, 0.016, 0.022, 0.005, { upAxis: '+z' });
  const sightHousing = markNamedPart(makeMesh('barrier_sight_glass_frame', sightHousingGeo, matDarkIron));
  sightHousing.position.set(0.76, L.footH + L.slopeH + bodyMainH * 0.46, L.midD * 0.42);
  animGroup.add(sightHousing);
  sightHousingGeo.dispose();

  const waterColGeo = makeRoundedBox(0.042, 0.18, 0.018, 0.005, 1, 2.2);
  const waterColMesh = markNamedPart(makeMesh('barrier_water_level_column', waterColGeo, matWaterColumn));
  waterColMesh.position.set(0.76, L.footH + L.slopeH + bodyMainH * 0.46 - 0.02, L.midD * 0.42 + 0.004);
  animGroup.add(waterColMesh);
  waterColGeo.dispose();

  const sightWindowGeo = makeRoundedBox(0.052, 0.22, 0.012, 0.004, 1, 2.2);
  const sightWindowMesh = makeMesh('barrier_sight_glass_lens', sightWindowGeo, matSightGlass, false);
  sightWindowMesh.position.set(0.76, L.footH + L.slopeH + bodyMainH * 0.46, L.midD * 0.42 + 0.016);
  animGroup.add(sightWindowMesh);
  sightWindowGeo.dispose();

  // Bottom hex drain valve & Tethered Cap on lower right skirt (+Z and -Z)
  const drainValveProfile = [
    [0, 0],
    [L.rDrainPlug * 1.25, 0],
    [L.rDrainPlug * 1.25, 0.024],
    [L.rDrainPlug * 0.92, 0.028],
    [L.rDrainPlug * 0.92, 0.056],
    [L.rDrainPlug * 1.15, 0.062],
    [L.rDrainPlug * 1.15, 0.082],
    [0, 0.082]
  ];
  const drainPlugGeo = bakeConvexEdgeHighlight(makeLatheProfile(drainValveProfile, 8));
  for (const sz of [-1, 1]) {
    const drainPlug = markNamedPart(makeMesh(`barrier_drain_valve_${sz > 0 ? 'f' : 'b'}`, drainPlugGeo, matDarkIron));
    drainPlug.rotation.x = sz * (Math.PI * 0.5);
    drainPlug.position.set(0.74, L.footH * 0.72, sz * (L.baseD * 0.5 - 0.012));
    animGroup.add(drainPlug);
  }
  drainPlugGeo.dispose();

  // ---- 5. High-Visibility Reflective Hazard Chevron Decal Band (Front +Z and Back -Z Upper Crest) ----
  const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW - 0.14, 0.092, L.topD + 0.016, 0.010, 1, 2.5));
  const crestPlateMesh = markNamedPart(makeMesh('barrier_upper_reflector_bar', crestPlateGeo, matDarkIron));
  crestPlateMesh.position.set(0, L.wallH - L.crestH * 0.52, 0);
  animGroup.add(crestPlateMesh);
  crestPlateGeo.dispose();

  mountSurfaceDecal('barrier_chevron_decal_front', crestPlateMesh, matChevronDecal, [L.coreW - 0.22, 0.072], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  mountSurfaceDecal('barrier_chevron_decal_back', crestPlateMesh, matChevronDecal, [L.coreW - 0.22, 0.072], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // ---- 6. Structure Variant A: Removable Galvanized Steel Top Crowd-Control Fence Panel ----
  if (L.hasTopFencePanel) {
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFencePost * 2, L.fenceH + 0.04, L.rFencePost * 2, 0.008, 1, 2.5));
    for (const [pi, px] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
      const post = markNamedPart(makeMesh(`barrier_fence_post_${pi}`, postGeo, matSteel));
      post.position.set(px, L.wallH + L.fenceH * 0.5 - 0.015, 0);
      animGroup.add(post);
    }
    postGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.64, 0.036, 0.038, 0.008, 1, 2.5));
    const bottomRail = makeMesh('barrier_fence_rail_bot', railGeo, matSteel);
    bottomRail.position.set(0, L.wallH + 0.08, 0);
    const topRail = markNamedPart(makeMesh('barrier_fence_rail_top', railGeo, matSteel));
    topRail.position.set(0, L.wallH + L.fenceH - 0.02, 0);
    animGroup.add(bottomRail, topRail);
    railGeo.dispose();

    const picketGeo = makeRoundedBox(0.018, L.fenceH - 0.12, 0.022, 0.004, 1, 2.4);
    for (let k = -4; k <= 4; k++) {
      if (k === 0) continue;
      const picket = makeMesh(`barrier_fence_picket_${k + 5}`, picketGeo, matDarkIron);
      picket.position.set(k * 0.165, L.wallH + L.fenceH * 0.5 + 0.03, 0);
      animGroup.add(picket);
    }
    picketGeo.dispose();
  }

  // ---- 7. Structure Variant B: Twin Solar Strobe Hazard Beacons (Mounted on beacon_l_pivot / beacon_r_pivot) ----
  if (L.hasHazardBeacons) {
    const beaconMountY = L.hasTopFencePanel ? L.wallH + L.fenceH : L.wallH;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.065, 0.095, 0.012, 1, 2.6));
    const beaconCageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.11, 0.072, 0.016, 1, 2.6));
    const beaconLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.082, 0.084, 0.022, 2, 2.4));

    for (const sgn of [-1, 1]) {
      const sideTag = sgn < 0 ? 'l' : 'r';
      const bx = sgn * 0.58;

      const beaconPivot = markNamedPart(mountPivotAtLocal(
        `beacon_${sideTag}_pivot`,
        animGroup,
        [bx, beaconMountY - 0.010, 0],
        {
          role: 'hazard_beacon',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['y'],
          limitsDeg: { y: [-180, 180] }
        }
      ));

      const bBase = makeMesh(`barrier_beacon_base_${sideTag}`, beaconBaseGeo, matDarkIron);
      bBase.position.set(0, 0.032, 0);
      beaconPivot.add(bBase);

      const bCage = makeMesh(`barrier_beacon_hood_${sideTag}`, beaconCageGeo, matHdpeSecondary);
      bCage.position.set(0, 0.11, 0);
      beaconPivot.add(bCage);

      const bLens = markNamedPart(makeMesh(`barrier_beacon_lens_${sideTag}`, beaconLensGeo, matBeaconCore, false));
      bLens.position.set(0, 0.11, 0);
      beaconPivot.add(bLens);
    }
    beaconBaseGeo.dispose();
    beaconCageGeo.dispose();
    beaconLensGeo.dispose();
  }

  // ---- 8. Mandatory 2.0m Modular Sockets & Analytical Physics Colliders ----
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.wallH + L.fenceH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_main',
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