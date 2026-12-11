// Asset: bass_trap_corner | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Corner-mounted studio broadband bass trap with sculpted acoustic foam wedges,
// parametric hardwood diffuser slats, isolation spike plinth, and ambient LED channels.

export const meta = {
  id: 'bass_trap_corner',
  name: 'Corner Studio Bass Trap',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'acoustic_treatment', 'corner_fixture', 'customizable_colorway'],
  sceneTags: ['studio', 'acoustic', 'bass_trap', 'corner', 'audio', 'creator_studio', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top cap for stacking a second corner bass trap module, studio monitor, or ambient lamp',
    wall_mount: 'Front acoustic bezel mounting point for clip-on studio light or room calibration mic'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_walnut',
      options: ['charcoal_walnut', 'studio_navy_oak', 'nordic_felt_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.90,
      max: 1.80,
      step: 0.10
    },
    slatCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 0,
      max: 7,
      step: 1
    },
    hasFloorStand: {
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
      label: 'Charcoal & Walnut Pro',
      values: { colorway: 'charcoal_walnut', accentColor: '', trapHeight: 1.32, slatCount: 5, hasFloorStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall-Mount Foam',
      values: { colorway: 'nordic_felt_ash', accentColor: '', trapHeight: 0.90, slatCount: 0, hasFloorStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tower Studio Mastering Trap',
      values: { colorway: 'charcoal_walnut', accentColor: '', trapHeight: 1.80, slatCount: 7, hasFloorStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Session LED Glow',
      values: { colorway: 'studio_navy_oak', accentColor: '#00E5FF', trapHeight: 1.40, slatCount: 5, hasFloorStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Height 3-Slat Module',
      values: { colorway: 'studio_navy_oak', accentColor: '#FF9E2C', trapHeight: 1.20, slatCount: 3, hasFloorStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'acoustic_wall_diffuser',
    'studio_monitor_stand',
    'condenser_mic_boom',
    'studio_mixing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_walnut', 'studio_navy_oak', 'nordic_felt_ash'], 'charcoal_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapHeight = clamp(options.trapHeight, 0.90, 1.80, 1.32);
  const slatCount = clampInt(options.slatCount, 0, 7, 5);
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapHeight, slatCount, hasFloorStand, nightMode, scale: scaleVal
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
    charcoal_walnut: { foam: '#282C34', fabric: '#3B414D', wood: '#7A4E2D', steel: '#2E343E', brass: '#D4A24C', led: '#FF9E2C' },
    studio_navy_oak: { foam: '#1F2B3D', fabric: '#2C4263', wood: '#A97848', steel: '#343D4B', brass: '#C2CDD8', led: '#00E5FF' },
    nordic_felt_ash: { foam: '#4A505A', fabric: '#7D8694', wood: '#D4B78F', steel: '#424954', brass: '#C8A158', led: '#FFF2A6' }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_walnut;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = trapHeight * S;
  const halfFrontW = 0.28 * S;
  const outerX = 0.34 * S;
  const frontZ = 0.20 * S;
  const midZ = 0.12 * S;
  const backZ = 0.28 * S;
  const rearFlatHalfW = 0.048 * S;
  const footH = hasFloorStand ? 0.046 * S : 0.008 * S;
  const plinthH = hasFloorStand ? 0.036 * S : 0.0;
  const baseY = footH + plinthH;
  const capH = 0.042 * S;
  const capOverhang = 0.014 * S;
  const coreH = Math.max(0.45 * S, totalH - baseY - 2 * capH);
  const coreMidY = baseY + capH + coreH * 0.5;
  const bayW = halfFrontW * 2 - 0.036 * S;
  const bayH = coreH - 0.032 * S;
  const bayD = 0.048 * S;
  const bayBorder = 0.028 * S;
  const bayRecess = bayD * 0.72;
  const bayZ = frontZ + bayD * 0.5 - 0.012 * S;
  const smoothness = roleProfile.smoothness || 2.45;
  const wedgeCount = Math.max(6, Math.min(12, Math.round(bayH / (0.115 * S))));

  const L = strictLayout({
    S, totalH, halfFrontW, outerX, frontZ, midZ, backZ, rearFlatHalfW,
    footH, plinthH, baseY, capH, capOverhang, coreH, coreMidY,
    bayW, bayH, bayD, bayBorder, bayRecess, bayZ, smoothness, wedgeCount,
    slatCount, hasFloorStand
  });

  const matFoam = makeMat('mat_trap_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.90, metalness: 0.0, microKind: 'rubber', weathering: 'none'
  });
  const matFabric = makeMat('mat_trap_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', weathering: 'none'
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_trap_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLed = makeMat('mat_trap_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_walnut;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_trap_foam) matByName.mat_trap_foam.color.set(p.foam);
    if (matByName.mat_trap_fabric) matByName.mat_trap_fabric.color.set(p.fabric);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_led) {
      matByName.mat_trap_led.color.set(gHex);
      setDayEmissive(matByName.mat_trap_led, gHex, 0.18);
      setNightEmissive(matByName.mat_trap_led, gHex, 1.45);
    }
  });

  const makeCornerPentagon = (pad) => [
    [-L.halfFrontW - pad, -(L.frontZ + pad)],
    [L.halfFrontW + pad, -(L.frontZ + pad)],
    [L.outerX + pad, -(L.midZ + pad * 0.4)],
    [L.rearFlatHalfW + pad * 0.6, L.backZ + pad],
    [-L.rearFlatHalfW - pad * 0.6, L.backZ + pad],
    [-L.outerX - pad, -(L.midZ + pad * 0.4)]
  ];

  const coreGeo = makeBeveledExtrude(makeCornerPentagon(0), L.coreH + 0.012 * S, 0.010 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  coreGeo.computeBoundingBox();
  const needsFlipY = Math.abs(coreGeo.boundingBox.max.z) > Math.abs(coreGeo.boundingBox.min.z);
  const orientY = needsFlipY ? Math.PI : 0;

  const coreMesh = markNamedPart(makeMesh('trap_acoustic_core', coreGeo, matFabric));
  coreMesh.position.set(0, L.coreMidY, 0);
  coreMesh.rotation.y = orientY;
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCornerPentagon(L.capOverhang), L.capH, 0.008 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const botCap = markNamedPart(makeMesh('trap_cap_bottom', capGeo, matWood));
  botCap.position.set(0, L.baseY + L.capH * 0.5, 0);
  botCap.rotation.y = orientY;
  const topCap = markNamedPart(makeMesh('trap_cap_top', capGeo, matWood));
  topCap.position.set(0, L.totalH - L.capH * 0.5, 0);
  topCap.rotation.y = orientY;
  animGroup.add(botCap, topCap);
  capGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bayW, L.bayH, L.bayD, L.bayBorder, L.bayRecess, 0.007 * S, { upAxis: '+z' }
  ));
  const frontFrame = markNamedPart(makeMesh('trap_front_frame', frameGeo, matWood));
  frontFrame.position.set(0, L.coreMidY, L.bayZ);
  animGroup.add(frontFrame);
  frameGeo.dispose();

  const bayInnerW = L.bayW - L.bayBorder * 2 - 0.010 * S;
  const bayInnerH = L.bayH - L.bayBorder * 2 - 0.010 * S;
  const wedgePitch = bayInnerH / L.wedgeCount;
  const wedgeHalfH = wedgePitch * 0.46;
  const wedgeDepth = L.bayRecess - 0.004 * S;
  const wedgeGeo = makeBeveledExtrude(
    [[-wedgeDepth * 0.5, -wedgeHalfH], [wedgeDepth * 0.5, 0], [-wedgeDepth * 0.5, wedgeHalfH]],
    bayInnerW, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const bayFloorZ = L.bayZ + L.bayD * 0.5 - L.bayRecess;
  for (let i = 0; i < L.wedgeCount; i++) {
    const wy = L.coreMidY - bayInnerH * 0.5 + wedgePitch * (i + 0.5);
    const wedge = makeMesh(`trap_foam_wedge_${i + 1}`, wedgeGeo, matFoam);
    wedge.position.set(0, wy, bayFloorZ + wedgeDepth * 0.5 - 0.002 * S);
    animGroup.add(wedge);
  }
  wedgeGeo.dispose();

  if (L.slatCount > 0) {
    const slatSpanW = bayInnerW - 0.016 * S;
    const slatW = Math.min(0.044 * S, (slatSpanW / L.slatCount) * 0.54);
    const slatH = L.bayH - 0.018 * S;
    const slatD = 0.018 * S;
    const slatZ = L.bayZ + L.bayD * 0.5 + slatD * 0.5 + 0.004 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, slatD, 0.004 * S, 2, L.smoothness));
    const rPin = 0.0055 * S;
    for (let i = 0; i < L.slatCount; i++) {
      const frac = L.slatCount === 1 ? 0.5 : i / (L.slatCount - 1);
      const sx = -slatSpanW * 0.5 + slatW * 0.5 + frac * (slatSpanW - slatW);
      const slat = markNamedPart(makeMesh(`trap_diffuser_slat_${i + 1}`, slatGeo, matWood));
      slat.position.set(sx, L.coreMidY, slatZ);
      animGroup.add(slat);
      for (const [pIdx, py] of [[1, L.coreMidY + slatH * 0.44], [2, L.coreMidY - slatH * 0.44]]) {
        makeStrutBetween(
          `trap_slat_pin_${i + 1}_${pIdx}`,
          [sx, py, L.bayZ + L.bayD * 0.5 - 0.008 * S],
          [sx, py, slatZ],
          rPin, matBrass, { parent: animGroup, embed: 0.004 * S, radialSeg: 8 }
        );
      }
    }
    slatGeo.dispose();
  }

  const sideDx = L.outerX - L.halfFrontW;
  const sideDz = L.frontZ - L.midZ;
  const sideLen = Math.hypot(sideDx, sideDz);
  const sideMidX = (L.halfFrontW + L.outerX) * 0.5;
  const sideMidZ = (L.frontZ + L.midZ) * 0.5;
  const sideNx = sideDz / sideLen;
  const sideNz = sideDx / sideLen;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.coreH - 0.014 * S, 0.020 * S, 0.004 * S, 2, 2.5));
  const ledGeo = makeRoundedBox(0.008 * S, L.coreH - 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const rBolt = 0.006 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 8);
  boltGeo.rotateX(Math.PI / 2);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideYaw = Math.atan2(sgn * sideNx, sideNz);
    const rail = markNamedPart(makeMesh(`trap_side_rail_${tag}`, railGeo, matSteel));
    rail.position.set(sgn * (sideMidX + sideNx * 0.004 * S), L.coreMidY, sideMidZ + sideNz * 0.004 * S);
    rail.rotation.y = sideYaw;
    animGroup.add(rail);

    const ledStrip = markNamedPart(makeMesh(`trap_led_strip_${tag}`, ledGeo, matLed, false));
    ledStrip.position.set(sgn * (sideMidX + sideNx * 0.013 * S), L.coreMidY, sideMidZ + sideNz * 0.013 * S);
    ledStrip.rotation.y = sideYaw;
    animGroup.add(ledStrip);

    for (const [bIdx, byFrac] of [[1, 0.38], [2, 0.0], [3, -0.38]]) {
      const bolt = makeMesh(`trap_side_bolt_${tag}_${bIdx}`, boltGeo, matBrass);
      bolt.position.set(sgn * (sideMidX + sideNx * 0.012 * S), L.coreMidY + L.coreH * byFrac, sideMidZ + sideNz * 0.012 * S);
      bolt.rotation.y = sideYaw;
      animGroup.add(bolt);
    }
  }
  railGeo.dispose(); ledGeo.dispose(); boltGeo.dispose();

  const plaqueW = 0.14 * S;
  const plaqueH = 0.028 * S;
  const plaqueD = 0.014 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.003 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('trap_brand_plaque', plaqueGeo, matSteel));
  plaqueMesh.position.set(0, L.baseY + L.capH * 0.5, L.frontZ + L.capOverhang + plaqueD * 0.5 - 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const statusLed = makeMesh('trap_status_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matLed, false);
  statusLed.position.set(plaqueW * 0.40, L.baseY + L.capH * 0.5, L.frontZ + L.capOverhang + plaqueD - 0.002 * S);
  animGroup.add(statusLed);

  const matBrandDecal = makeCanvasDecal('mat_trap_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let x = 18; x <= 68; x += 4) {
      const t = (x - 18) / 50;
      const y = h * 0.5 + Math.sin(t * Math.PI * 4) * (h * 0.22);
      if (x === 18) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASS-TRAP 45', 78, h * 0.5, w - 96);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('trap_brand_decal', plaqueMesh, matBrandDecal, [plaqueW * 0.86, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rMedallion = 0.056 * S;
  const medGeo = makeLatheProfile([
    [0, 0], [rMedallion, 0], [rMedallion, 0.007 * S], [rMedallion * 0.78, 0.010 * S],
    [rMedallion * 0.72, 0.005 * S], [0, 0.005 * S]
  ], 16);
  const topMedallion = markNamedPart(makeMesh('trap_top_medallion', medGeo, matBrass));
  topMedallion.position.set(0, L.totalH - 0.003 * S, -0.02 * S);
  animGroup.add(topMedallion);
  medGeo.dispose();

  if (L.hasFloorStand) {
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCornerPentagon(L.capOverhang + 0.022 * S), L.plinthH, 0.006 * S, {
      axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('trap_plinth_base', plinthGeo, matSteel));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    plinthMesh.rotation.y = orientY;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rPuck = 0.024 * S;
    const rSpike = 0.018 * S;
    const puckGeo = makeLatheProfile([
      [0, 0], [rPuck, 0], [rPuck, 0.010 * S], [rPuck * 0.82, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const spikeGeo = makeLatheProfile([
      [0, 0.009 * S], [0.004 * S, 0.012 * S], [rSpike, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    const footCoords = [
      ['fl', L.halfFrontW - 0.04 * S, L.frontZ - 0.04 * S],
      ['fr', -L.halfFrontW + 0.04 * S, L.frontZ - 0.04 * S],
      ['bl', L.rearFlatHalfW + 0.03 * S, -L.backZ + 0.06 * S],
      ['br', -L.rearFlatHalfW - 0.03 * S, -L.backZ + 0.06 * S]
    ];
    for (const [ftag, fx, fz] of footCoords) {
      const puck = makeMesh(`trap_foot_puck_${ftag}`, puckGeo, matFoam);
      puck.position.set(fx, 0, fz);
      const spike = markNamedPart(makeMesh(`trap_foot_spike_${ftag}`, spikeGeo, matBrass));
      spike.position.set(fx, 0, fz);
      animGroup.add(puck, spike);
    }
    puckGeo.dispose(); spikeGeo.dispose();
  } else {
    const padGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]], 10);
    for (const [ptag, px, pz] of [['fl', L.halfFrontW - 0.05 * S, L.frontZ - 0.05 * S], ['fr', -L.halfFrontW + 0.05 * S, L.frontZ - 0.05 * S], ['b', 0, -L.backZ + 0.08 * S]]) {
      const pad = makeMesh(`trap_rubber_pad_${ptag}`, padGeo, matFoam);
      pad.position.set(px, 0, pz);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  const rearDx = L.outerX - L.rearFlatHalfW;
  const rearDz = L.midZ + L.backZ;
  const rearLen = Math.hypot(rearDx, rearDz);
  const rearMidX = (L.outerX + L.rearFlatHalfW) * 0.5;
  const rearMidZ = (L.midZ - L.backZ) * 0.5;
  const rearNx = rearDz / rearLen;
  const rearNz = -rearDx / rearLen;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const ventGeo = makeRecessedPanel(0.20 * S, 0.24 * S, 0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rearYaw = Math.atan2(sgn * rearNx, rearNz);
    for (const [cIdx, cyOff] of [[1, L.coreH * 0.34], [2, -L.coreH * 0.34]]) {
      const cleat = markNamedPart(makeMesh(`trap_rear_cleat_${tag}_${cIdx}`, cleatGeo, matSteel));
      cleat.position.set(sgn * (rearMidX + rearNx * 0.004 * S), L.coreMidY + cyOff, rearMidZ + rearNz * 0.004 * S);
      cleat.rotation.y = rearYaw;
      animGroup.add(cleat);
    }
    const vent = markNamedPart(makeMesh(`trap_rear_vent_${tag}`, ventGeo, matSteel));
    vent.position.set(sgn * (rearMidX + rearNx * 0.003 * S), L.coreMidY, rearMidZ + rearNz * 0.003 * S);
    vent.rotation.y = rearYaw;
    animGroup.add(vent);
  }
  cleatGeo.dispose(); ventGeo.dispose();

  const cableChanGeo = makeRecessedPanel(0.056 * S, L.coreH - 0.06 * S, 0.020 * S, 0.010 * S, 0.014 * S, 0.003 * S, { upAxis: '+z' });
  const cableChan = markNamedPart(makeMesh('trap_rear_cable_channel', cableChanGeo, matSteel));
  cableChan.position.set(0, L.coreMidY, -L.backZ - 0.004 * S);
  cableChan.rotation.y = Math.PI;
  animGroup.add(cableChan);
  cableChanGeo.dispose();

  const clipGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (const [cIdx, cyFrac] of [[1, 0.25], [2, -0.25]]) {
    const clip = makeMesh(`trap_cable_clip_${cIdx}`, clipGeo, matBrass);
    clip.position.set(0, L.coreMidY + L.coreH * cyFrac, -L.backZ - 0.014 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const specPlateW = 0.14 * S;
  const specPlateH = 0.075 * S;
  const specPlateGeo = makeRoundedBox(specPlateW, specPlateH, 0.010 * S, 0.002 * S, 1, 2.6);
  const specPlate = markNamedPart(makeMesh('trap_rear_spec_plate', specPlateGeo, matSteel));
  const specYaw = Math.atan2(rearNx, rearNz);
  specPlate.position.set(rearMidX + rearNx * 0.006 * S, L.coreMidY - L.coreH * 0.20, rearMidZ + rearNz * 0.006 * S);
  specPlate.rotation.y = specYaw;
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_trap_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CORNER BASS TRAP', w * 0.5, h * 0.34, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('40Hz-250Hz · NRC 1.05', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('trap_rear_spec_decal', specPlate, matSpecDecal, [specPlateW * 0.88, specPlateH * 0.84], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: specPlate
  });

  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.coreMidY + L.bayH * 0.42, L.bayZ + L.bayD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bass_trap_body',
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