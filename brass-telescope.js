// Asset: brass_telescope | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Articulated alt-azimuth brass observatory telescope on mahogany tripod with sliding focuser drawtube & finder scope.
// Rig: hinge_mechanism (azimuth_pivot -> elevation_pivot -> drawer_focus_pivot [prismatic_slide] + lever_pivot).

export const meta = {
  id: 'brass_telescope',
  name: 'Brass Observatory Telescope',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'aimable_optics', 'extendable_drawtube', 'customizable_colorway'],
  sceneTags: ['telescope', 'brass', 'observatory', 'nautical', 'retro_tech', 'astronomy', 'interactive_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of tripod accessory spreader tray for star charts, compass, or lantern',
    interior_socket: 'Rear eyepiece optical port for camera, prism, or VFX glint attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'naval_mahogany', 'lunar_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.38,
      step: 0.05
    },
    hasFinderScope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    elevationAngle: {
      type: 'number',
      group: 'state',
      default: 0.28,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Observatory',
      values: { colorway: 'antique_brass', accentColor: '', tripodHeight: 1.12, hasFinderScope: true, elevationAngle: 0.28, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Spyglass',
      values: { colorway: 'naval_mahogany', accentColor: '', tripodHeight: 0.85, hasFinderScope: false, elevationAngle: 0.1, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Meridian Refractor',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', tripodHeight: 1.38, hasFinderScope: true, elevationAngle: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Lunar Scope',
      values: { colorway: 'lunar_silver', accentColor: '#00E5FF', tripodHeight: 1.15, hasFinderScope: true, elevationAngle: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High-Angle Naval Tracker',
      values: { colorway: 'naval_mahogany', accentColor: '#FF9E2C', tripodHeight: 1.25, hasFinderScope: false, elevationAngle: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_armillary_sphere',
    'nautical_compass_box',
    'vintage_star_globe',
    'observatory_oil_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'naval_mahogany', 'lunar_silver'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.85, 1.38, 1.12);
  const hasFinderScope = options.hasFinderScope !== undefined ? Boolean(options.hasFinderScope) : true;
  const elevationAngle = clamp(options.elevationAngle, 0.0, 1.0, 0.28);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasFinderScope, elevationAngle, nightMode, scale: scaleVal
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
    antique_brass:  { brass: '#D4A24C', bronze: '#9E7332', wood: '#7D4B28', leather: '#5A3A22', iron: '#3A414A', lens: '#6BC2EB', glow: '#00E5FF' },
    naval_mahogany: { brass: '#DFB054', bronze: '#8C622B', wood: '#5E2E1D', leather: '#3F271B', iron: '#2F3640', lens: '#79D2F2', glow: '#FF9E2C' },
    lunar_silver:   { brass: '#B8C4D0', bronze: '#7E8A98', wood: '#5A4A3E', leather: '#353C48', iron: '#2B313B', lens: '#8FD3F4', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hubY = tripodHeight * S;
  const hubH = 0.072 * S;
  const rHub = 0.092 * S;
  const footH = 0.044 * S;
  const rFootSpread = Math.max(0.36 * S, hubY * 0.41);
  const spreaderY = hubY * 0.44;
  const rSpreader = rFootSpread * 0.56;
  const yokeBaseH = 0.088 * S;
  const yokeHalfW = 0.094 * S;
  const trunnionLocalY = yokeBaseH + 0.145 * S;
  const rBarrelMid = 0.056 * S;
  const rDewShield = 0.078 * S;
  const tubeRearZ = -0.35 * S;
  const tubeFrontZ = 0.56 * S;
  const focusSlideMax = 0.14 * S;
  const elevRad = 0.08 + elevationAngle * 0.68;
  const focusSlide = -elevationAngle * 0.095 * S;

  const L = strictLayout({
    S, hubY, hubH, rHub, footH, rFootSpread, spreaderY, rSpreader,
    yokeBaseH, yokeHalfW, trunnionLocalY,
    rBarrelMid, rDewShield, tubeRearZ, tubeFrontZ, focusSlideMax, elevRad, focusSlide,
    hasFinderScope
  });

  const matBrass = makeMat('mat_telescope_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_telescope_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_tripod_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_barrel_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_tripod_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.82
  });
  const matLens = makeMat('mat_optical_glass', 'glass_clear', {
    color: pal.lens, roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matOpticCore = makeMat('mat_optical_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.20,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matCompassDecal = makeCanvasDecal('mat_azimuth_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx2d.fillStyle = '#2B2216';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DFB054';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2CF7E';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const rIn = i % 6 === 0 ? r * 0.66 : r * 0.78;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.45, 36);
    ctx2d.fillText('S', cx, cy + r * 0.45, 36);
    ctx2d.fillText('E', cx + r * 0.45, cy, 36);
    ctx2d.fillText('W', cx - r * 0.45, cy, 36);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25,
    dayEmissive: '#3A2A10', dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
  });

  const matChartDecal = makeCanvasDecal('mat_star_chart_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx2d.fillStyle = '#182438';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(212,162,76,0.55)';
    ctx2d.lineWidth = 2;
    for (const frac of [0.35, 0.65]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    const pts = [[0.32, 0.36], [0.46, 0.28], [0.64, 0.34], [0.68, 0.54], [0.50, 0.66], [0.34, 0.58]];
    ctx2d.strokeStyle = '#7CE8FF';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    pts.forEach(([px, py], idx) => {
      if (idx === 0) ctx2d.moveTo(w * px, h * py);
      else ctx2d.lineTo(w * px, h * py);
    });
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    for (const [px, py] of pts) {
      ctx2d.beginPath();
      ctx2d.arc(w * px, h * py, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6C67A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATLAS CELESTIA', cx, h * 0.84, w * 0.68);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12,
    dayEmissive: '#102030', dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_telescope_brass) matByName.mat_telescope_brass.color.set(p.brass);
    if (matByName.mat_telescope_bronze) matByName.mat_telescope_bronze.color.set(p.bronze);
    if (matByName.mat_tripod_wood) matByName.mat_tripod_wood.color.set(p.wood);
    if (matByName.mat_barrel_leather) matByName.mat_barrel_leather.color.set(p.leather);
    if (matByName.mat_tripod_iron) matByName.mat_tripod_iron.color.set(p.iron);
    if (matByName.mat_optical_glass) matByName.mat_optical_glass.color.set(p.lens);
    if (matByName.mat_optical_core) {
      matByName.mat_optical_core.color.set(gHex);
      setDayEmissive(matByName.mat_optical_core, gHex, 0.16);
      setNightEmissive(matByName.mat_optical_core, gHex, 1.25);
    }
    if (matByName.mat_azimuth_dial_decal) {
      setDayEmissive(matByName.mat_azimuth_dial_decal, '#3A2A10', 0.08);
      setNightEmissive(matByName.mat_azimuth_dial_decal, gHex, 0.48);
    }
    if (matByName.mat_star_chart_decal) {
      setDayEmissive(matByName.mat_star_chart_decal, '#102030', 0.05);
      setNightEmissive(matByName.mat_star_chart_decal, gHex, 0.42);
    }
  });

  const segLathe = lodSeg(22, 14);
  const segSmall = lodSeg(14, 10);

  // 1. Tripod Crown Hub + Azimuth Compass Dial
  const hubGeo = makeLatheProfile([
    [0, -L.hubH * 0.5],
    [L.rHub * 0.72, -L.hubH * 0.5],
    [L.rHub * 0.94, -L.hubH * 0.34],
    [L.rHub, -L.hubH * 0.08],
    [L.rHub, L.hubH * 0.22],
    [L.rHub * 0.90, L.hubH * 0.42],
    [L.rHub * 0.84, L.hubH * 0.5],
    [0, L.hubH * 0.5]
  ], segLathe);
  const tripodHub = markNamedPart(makeMesh('tripod_hub', hubGeo, matBrass));
  tripodHub.position.set(0, L.hubY, 0);
  animGroup.add(tripodHub);
  hubGeo.dispose();

  mountSurfaceDecal('azimuth_compass_dial', tripodHub, matCompassDecal, [L.rHub * 1.46, L.rHub * 1.46], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Sculpted 3-Leg Mahogany Tripod with Twin Upper Rails, Brass Clasps & Floor-Planted Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.029 * S, 0],
    [0.032 * S, 0.010 * S],
    [0.025 * S, L.footH * 0.62],
    [0.021 * S, L.footH],
    [0, L.footH]
  ], segSmall);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.048 * S, 0.009 * S, 1, 2.6));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  const legAngles = [Math.PI / 6, Math.PI / 6 + (2 * Math.PI) / 3, Math.PI / 6 + (4 * Math.PI) / 3];
  const spreaderHubGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.042 * S, -0.018 * S],
    [0.048 * S, 0],
    [0.044 * S, 0.018 * S],
    [0, 0.018 * S]
  ], segSmall);
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matBronze));
  spreaderHub.position.set(0, L.spreaderY, 0);
  animGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  for (const [idx, ang] of legAngles.entries()) {
    const legNum = idx + 1;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const tx = -sa;
    const tz = ca;

    const topX = ca * (L.rHub * 0.88);
    const topZ = sa * (L.rHub * 0.88);
    const topY = L.hubY - L.hubH * 0.22;

    const footX = ca * L.rFootSpread;
    const footZ = sa * L.rFootSpread;

    const midT = 0.56;
    const midX = topX + (footX - topX) * midT;
    const midZ = topZ + (footZ - topZ) * midT;
    const midY = L.spreaderY;

    const lug = makeMesh(`tripod_lug_${legNum}`, lugGeo, matBronze);
    lug.position.set(topX, topY, topZ);
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);

    const lugBolt = makeMesh(`tripod_lug_bolt_${legNum}`, rivetGeo, matIron);
    lugBolt.position.set(topX + ca * 0.022 * S, topY, topZ + sa * 0.022 * S);
    animGroup.add(lugBolt);

    const railOff = 0.018 * S;
    for (const [rIdx, sgn] of [[-1], [1]].map((v, i) => [i, v[0]])) {
      const pTop = [topX + tx * railOff * sgn, topY, topZ + tz * railOff * sgn];
      const pMid = [midX + tx * (railOff * 0.62) * sgn, midY, midZ + tz * (railOff * 0.62) * sgn];
      makeStrutBetween(`tripod_leg_upper_${legNum}_${rIdx + 1}`, pTop, pMid, [0.0135 * S, 0.0125 * S], matWood, {
        embed: 0.016 * S, radialSeg: 10, parent: animGroup
      });
    }

    const clasp = makeMesh(`tripod_clasp_${legNum}`, claspGeo, matBrass);
    clasp.position.set(midX, midY, midZ);
    clasp.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clasp);

    makeStrutBetween(
      `tripod_leg_lower_${legNum}`,
      [midX, midY, midZ],
      [footX, L.footH * 0.72, footZ],
      [0.019 * S, 0.014 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );

    const foot = makeMesh(`tripod_foot_${legNum}`, footGeo, matIron);
    foot.position.set(footX, 0, footZ);
    animGroup.add(foot);

    makeStrutBetween(
      `tripod_spreader_arm_${legNum}`,
      [ca * 0.030 * S, L.spreaderY, sa * 0.030 * S],
      [midX, midY, midZ],
      [0.010 * S, 0.009 * S],
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose(); claspGeo.dispose(); lugGeo.dispose();

  if (L.hasFinderScope) {
    const rTray = L.rSpreader * 0.64;
    const trayGeo = makeLatheProfile([
      [0, 0],
      [rTray * 0.88, 0],
      [rTray, 0.012 * S],
      [rTray, 0.026 * S],
      [rTray * 0.90, 0.026 * S],
      [rTray * 0.88, 0.014 * S],
      [0, 0.014 * S]
    ], segLathe);
    const trayMesh = markNamedPart(makeMesh('tripod_accessory_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.spreaderY + 0.014 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayRimGeo = new THREE.TorusGeometry(rTray * 0.96, 0.0065 * S, 8, segLathe);
    const trayRim = makeMesh('tripod_tray_brass_rim', trayRimGeo, matBrass);
    trayRim.rotation.x = Math.PI * 0.5;
    trayRim.position.set(0, L.spreaderY + 0.039 * S, 0);
    animGroup.add(trayRim);
    trayRimGeo.dispose();

    mountSurfaceDecal('tripod_star_chart_decal', trayMesh, matChartDecal, [rTray * 1.48, rTray * 1.48], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const spareCapGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
    ], segSmall);
    const spareCap = makeMesh('tripod_spare_eyepiece', spareCapGeo, matBrass);
    spareCap.position.set(rTray * 0.44, L.spreaderY + 0.026 * S, rTray * 0.24);
    animGroup.add(spareCap);
    spareCapGeo.dispose();
  }

  // 3. Azimuth Gimbal Yoke (Zeroed Rest Pose Yaw Pivot)
  const azimuthPivot = markNamedPart(mountPivotAtLocal('azimuth_pivot', animGroup, [0, L.hubY + L.hubH * 0.5, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const pillarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.038 * S, -0.022 * S],
    [0.044 * S, 0.010 * S],
    [0.034 * S, L.yokeBaseH * 0.55],
    [0.048 * S, L.yokeBaseH],
    [0, L.yokeBaseH]
  ], segLathe);
  const azimuthPillar = markNamedPart(makeMesh('azimuth_pillar', pillarGeo, matBrass));
  azimuthPivot.add(azimuthPillar);
  pillarGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.18, 0.032 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const yokeBar = markNamedPart(makeMesh('gimbal_yoke_base', yokeBarGeo, matBrass));
  yokeBar.position.set(0, L.yokeBaseH + 0.010 * S, 0);
  azimuthPivot.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmH = L.trunnionLocalY - L.yokeBaseH + 0.018 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, yokeArmH, 0.048 * S, 0.008 * S, { segments: 1, smoothness: 2.5, taper: 0.86 }));
  const bossGeo = makeLatheProfile([
    [0, -0.018 * S], [0.028 * S, -0.018 * S], [0.028 * S, 0.012 * S], [0.020 * S, 0.018 * S], [0, 0.018 * S]
  ], segSmall);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`gimbal_yoke_arm_${tag}`, yokeArmGeo, matBrass);
    arm.position.set(sx * L.yokeHalfW, L.yokeBaseH + yokeArmH * 0.5, 0);
    azimuthPivot.add(arm);

    const boss = makeMesh(`trunnion_boss_${tag}`, bossGeo, matBronze);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.yokeHalfW + 0.012 * S), L.trunnionLocalY, 0);
    azimuthPivot.add(boss);

    const rvt = makeMesh(`yoke_rivet_${tag}`, rivetGeo, matBronze);
    rvt.position.set(sx * L.yokeHalfW, L.yokeBaseH + 0.016 * S, 0.025 * S);
    azimuthPivot.add(rvt);
  }
  yokeArmGeo.dispose(); bossGeo.dispose(); rivetGeo.dispose();

  // 4. Brass Altitude Clamp Lever (Hinge Mechanism Affordance)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', azimuthPivot, [-(L.yokeHalfW + 0.026 * S), L.trunnionLocalY, 0], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, -0.35] });
  const leverHandleGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.010 * S, 0.022 * S],
    [0.007 * S, 0.072 * S],
    [0.016 * S, 0.088 * S],
    [0.016 * S, 0.104 * S],
    [0, 0.112 * S]
  ], segSmall);
  const leverMesh = markNamedPart(makeMesh('altitude_clamp_lever', leverHandleGeo, matBronze));
  leverMesh.rotation.z = Math.PI;
  leverMesh.position.set(-0.008 * S, 0, 0);
  leverOffset.add(leverMesh);
  leverHandleGeo.dispose();

  // 5. Elevation Cradle & Main Stepped Brass Optical Tube
  const elevationPivot = markNamedPart(mountPivotAtLocal('elevation_pivot', azimuthPivot, [0, L.trunnionLocalY, 0], {
    role: 'elevation_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: elevationAngle
  }));
  const elevOffset = makeOffsetGroup(elevationPivot, 'elevation_offset', { rot: [-L.elevRad, 0, 0] });

  // Solid trunnion cross-axle bridging barrel cradle into both yoke arms
  makeStrutBetween(
    'trunnion_cross_axle',
    [-L.yokeHalfW, 0, 0],
    [L.yokeHalfW, 0, 0],
    0.016 * S,
    matBronze,
    { embed: 0.014 * S, radialSeg: 12, parent: elevOffset }
  );

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelMid * 2.24, L.rBarrelMid * 2.24, 0.145 * S, 0.014 * S, 1, 2.4));
  const tubeCradle = markNamedPart(makeMesh('optical_tube_cradle', cradleGeo, matBronze));
  tubeCradle.position.set(0, 0, 0);
  elevOffset.add(tubeCradle);
  cradleGeo.dispose();

  // Watertight stepped main brass optical tube (lathe +Y mapped to +Z via rotation.x = +PI/2)
  const mainTubeGeo = makeLatheProfile([
    [0, L.tubeRearZ],
    [0.036 * S, L.tubeRearZ],
    [0.044 * S, L.tubeRearZ + 0.025 * S],
    [0.044 * S, L.tubeRearZ + 0.085 * S],
    [L.rBarrelMid, L.tubeRearZ + 0.115 * S],
    [L.rBarrelMid, 0.15 * S],
    [0.062 * S, 0.175 * S],
    [0.069 * S, 0.42 * S],
    [L.rDewShield, 0.445 * S],
    [L.rDewShield, L.tubeFrontZ],
    [0.068 * S, L.tubeFrontZ],
    [0.065 * S, L.tubeFrontZ - 0.044 * S],
    [0, L.tubeFrontZ - 0.044 * S]
  ], segLathe);
  const mainTube = markNamedPart(makeMesh('telescope_barrel_main', mainTubeGeo, matBrass));
  mainTube.rotation.x = Math.PI * 0.5;
  elevOffset.add(mainTube);
  mainTubeGeo.dispose();

  // Stitched leather barrel grip sleeve (strictly proud of brass barrel to prevent Z-fighting)
  const leatherGeo = makeLatheProfile([
    [0, -0.21 * S],
    [L.rBarrelMid + 0.004 * S, -0.21 * S],
    [L.rBarrelMid + 0.005 * S, -0.195 * S],
    [L.rBarrelMid + 0.005 * S, 0.115 * S],
    [L.rBarrelMid + 0.004 * S, 0.13 * S],
    [0, 0.13 * S]
  ], segLathe);
  const leatherGrip = markNamedPart(makeMesh('barrel_leather_grip', leatherGeo, matLeather));
  leatherGrip.rotation.x = Math.PI * 0.5;
  elevOffset.add(leatherGrip);
  leatherGeo.dispose();

  // Brass reinforcement rings along optical tube
  const ringSpecs = [
    ['barrel_ring_rear', -0.215 * S, L.rBarrelMid + 0.006 * S, 0.009 * S],
    ['barrel_ring_mid', 0.135 * S, L.rBarrelMid + 0.007 * S, 0.010 * S],
    ['barrel_ring_dew', 0.442 * S, L.rDewShield + 0.003 * S, 0.009 * S],
    ['barrel_ring_lip', L.tubeFrontZ - 0.006 * S, L.rDewShield + 0.002 * S, 0.007 * S]
  ];
  for (const [rName, rZ, rMajor, rTube] of ringSpecs) {
    const rGeo = new THREE.TorusGeometry(rMajor, rTube, 8, segLathe);
    const rMesh = makeMesh(rName, rGeo, matBronze);
    rMesh.position.set(0, 0, rZ);
    elevOffset.add(rMesh);
    rGeo.dispose();
  }

  // Objective optical core + convex sapphire lens inside recessed dew shield
  const opticCoreGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.064 * S, 0.008 * S], [0, 0.012 * S]
  ], segLathe);
  const opticCore = markNamedPart(makeMesh('objective_optic_core', opticCoreGeo, matOpticCore, false));
  opticCore.rotation.x = Math.PI * 0.5;
  opticCore.position.set(0, 0, L.tubeFrontZ - 0.038 * S);
  elevOffset.add(opticCore);
  opticCoreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [0.065 * S, 0], [0.063 * S, 0.010 * S], [0.044 * S, 0.022 * S], [0, 0.027 * S]
  ], segLathe);
  const objectiveLens = markNamedPart(makeMesh('objective_lens_glass', lensGeo, matLens, false));
  objectiveLens.rotation.x = Math.PI * 0.5;
  objectiveLens.position.set(0, 0, L.tubeFrontZ - 0.024 * S);
  elevOffset.add(objectiveLens);
  lensGeo.dispose();

  // Rack-and-pinion twin knurled focus knobs beneath rear barrel
  const focusHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.052 * S, 0.007 * S, 1, 2.5));
  const focusHousing = makeMesh('focus_pinion_housing', focusHousingGeo, matBronze);
  focusHousing.position.set(0, -0.046 * S, L.tubeRearZ + 0.055 * S);
  elevOffset.add(focusHousing);
  focusHousingGeo.dispose();

  makeStrutBetween(
    'focus_knob_axle',
    [-0.064 * S, -0.052 * S, L.tubeRearZ + 0.055 * S],
    [0.064 * S, -0.052 * S, L.tubeRearZ + 0.055 * S],
    0.0065 * S,
    matBrass,
    { embed: 0.006 * S, radialSeg: 8, parent: elevOffset }
  );

  const knobGeo = makeLatheProfile([
    [0, -0.010 * S], [0.024 * S, -0.010 * S], [0.026 * S, 0], [0.024 * S, 0.010 * S], [0, 0.010 * S]
  ], segSmall);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`focus_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
    knob.rotation.z = Math.PI * 0.5;
    knob.position.set(sx * 0.064 * S, -0.052 * S, L.tubeRearZ + 0.055 * S);
    elevOffset.add(knob);
  }
  knobGeo.dispose();

  // 6. Extendable Brass Eyepiece Drawtube (Prismatic Slide Pivot)
  const drawerFocusPivot = markNamedPart(mountPivotAtLocal('drawer_focus_pivot', elevOffset, [0, 0, L.tubeRearZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-L.focusSlideMax, 0] },
    defaultOpenRatio: elevationAngle * 0.68
  }));
  const focusOffset = makeOffsetGroup(drawerFocusPivot, 'focus_slide_offset', [0, 0, 0], [0, 0, L.focusSlide]);

  // Drawtube embeds +0.16*S into main barrel so it never detaches even at max slide
  const drawtubeGeo = makeLatheProfile([
    [0, -0.165 * S],
    [0.028 * S, -0.165 * S],
    [0.032 * S, -0.145 * S],
    [0.023 * S, -0.125 * S],
    [0.024 * S, -0.020 * S],
    [0.031 * S, 0.0],
    [0.031 * S, 0.16 * S],
    [0, 0.16 * S]
  ], segSmall);
  const drawtube = markNamedPart(makeMesh('eyepiece_drawtube', drawtubeGeo, matBrass));
  drawtube.rotation.x = Math.PI * 0.5;
  focusOffset.add(drawtube);
  drawtubeGeo.dispose();

  const eyecupGeo = makeLatheProfile([
    [0, -0.182 * S],
    [0.020 * S, -0.182 * S],
    [0.029 * S, -0.162 * S],
    [0.027 * S, -0.148 * S],
    [0, -0.148 * S]
  ], segSmall);
  const eyecup = makeMesh('eyepiece_rubber_cup', eyecupGeo, matIron);
  eyecup.rotation.x = Math.PI * 0.5;
  focusOffset.add(eyecup);
  eyecupGeo.dispose();

  const ocularGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.014 * S, 0.008 * S], [0, 0.010 * S]
  ], segSmall);
  const ocularLens = makeMesh('eyepiece_ocular_lens', ocularGeo, matLens, false);
  ocularLens.rotation.x = -Math.PI * 0.5;
  ocularLens.position.set(0, 0, -0.178 * S);
  focusOffset.add(ocularLens);
  ocularGeo.dispose();

  // 7. Optional Piggyback Brass Finder Scope (Structure Knob)
  if (L.hasFinderScope) {
    const finderY = 0.108 * S;
    const bracketProfile = [
      [-0.016 * S, 0.045 * S], [0.016 * S, 0.045 * S],
      [0.010 * S, finderY + 0.018 * S], [-0.010 * S, finderY + 0.018 * S]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketProfile, 0.018 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, segSmall);

    for (const [bIdx, bZ] of [[1, -0.12 * S], [2, 0.14 * S]]) {
      const brk = makeMesh(`finder_bracket_${bIdx}`, bracketGeo, matBronze);
      brk.position.set(0, 0, bZ);
      elevOffset.add(brk);

      const fRing = makeMesh(`finder_ring_${bIdx}`, ringGeo, matBronze);
      fRing.position.set(0, finderY, bZ);
      elevOffset.add(fRing);
    }
    bracketGeo.dispose(); ringGeo.dispose();

    const finderGeo = makeLatheProfile([
      [0, -0.22 * S],
      [0.015 * S, -0.22 * S],
      [0.018 * S, -0.18 * S],
      [0.017 * S, 0.18 * S],
      [0.024 * S, 0.21 * S],
      [0.024 * S, 0.27 * S],
      [0.019 * S, 0.27 * S],
      [0, 0.255 * S]
    ], segSmall);
    const finderTube = markNamedPart(makeMesh('finder_scope_tube', finderGeo, matBrass));
    finderTube.rotation.x = Math.PI * 0.5;
    finderTube.position.set(0, finderY, 0.02 * S);
    elevOffset.add(finderTube);
    finderGeo.dispose();

    const fLensGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.007 * S], [0, 0.009 * S]], segSmall);
    const fLens = makeMesh('finder_scope_lens', fLensGeo, matLens, false);
    fLens.rotation.x = Math.PI * 0.5;
    fLens.position.set(0, finderY, 0.282 * S);
    elevOffset.add(fLens);
    fLensGeo.dispose();

    const sightGlowGeo = new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 6, segSmall);
    const sightGlow = makeMesh('finder_star_sight_glow', sightGlowGeo, matOpticCore, false);
    sightGlow.position.set(0, finderY, -0.198 * S);
    elevOffset.add(sightGlow);
    sightGlowGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.spreaderY + (L.hasFinderScope ? 0.032 * S : 0.020 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', focusOffset, [0, 0, -0.185 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_telescope_tripod',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(elevOffset, {
    name: 'col_telescope_barrel',
    type: 'capsule',
    axis: 'z',
    parentNode: elevationPivot,
    layer: 'mechanism'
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