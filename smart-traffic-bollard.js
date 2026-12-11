// Asset: smart_traffic_bollard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable civic smart traffic bollard with prismatic column lift, LED status crown, RFID cap, and optional IoT pod & bumper guards.

export const meta = {
  id: 'smart_traffic_bollard',
  name: 'Smart Traffic Bollard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retractable_barrier', 'smart_sensor', 'customizable_colorway'],
  sceneTags: ['city', 'traffic', 'bollard', 'smart_city', 'urban', 'signage', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of retractable smart bollard cap for beacon or status VFX',
    slot_1: 'Front sensor mount point on bollard sleeve for external access or status signifier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_slate',
      options: ['civic_slate', 'safety_amber', 'metro_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasSensorPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGuardArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    retractAmount: {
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
      label: 'Civic Slate Smart Bollard',
      values: { colorway: 'civic_slate', accentColor: '', bollardHeight: 1.05, hasSensorPod: true, hasGuardArch: true, retractAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Minimal Bollard',
      values: { colorway: 'safety_amber', accentColor: '', bollardHeight: 0.80, hasSensorPod: false, hasGuardArch: false, retractAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Eco-Transit Bollard',
      values: { colorway: 'metro_emerald', accentColor: '', bollardHeight: 1.35, hasSensorPod: true, hasGuardArch: true, retractAmount: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Alert Partially Retracted',
      values: { colorway: 'civic_slate', accentColor: '#FF3B6B', bollardHeight: 1.10, hasSensorPod: true, hasGuardArch: false, retractAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Guarded Lowered Bollard',
      values: { colorway: 'safety_amber', accentColor: '#FF9E2C', bollardHeight: 0.95, hasSensorPod: false, hasGuardArch: true, retractAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'smart_crosswalk_signal',
    'urban_ev_charging_kiosk',
    'solar_bus_stop_totem',
    'automated_parking_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_slate', 'safety_amber', 'metro_emerald'], 'civic_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.80, 1.35, 1.05);
  const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
  const hasGuardArch = options.hasGuardArch !== undefined ? Boolean(options.hasGuardArch) : true;
  const retractAmount = clamp(options.retractAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, hasSensorPod, hasGuardArch, retractAmount, nightMode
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
    civic_slate:   { housing: '#3A414A', column: '#B8C4D0', stripe: '#F2B83B', dark: '#2A3038', led: '#00E5FF' },
    safety_amber:  { housing: '#323842', column: '#E6A82E', stripe: '#262B33', dark: '#23272E', led: '#FF9E2C' },
    metro_emerald: { housing: '#8D9AA8', column: '#2E7D5E', stripe: '#EEF5FB', dark: '#29323A', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const basePlateH = 0.048;
  const rBase = 0.255;
  const rSleeve = 0.152;
  const sleeveH = Math.max(0.38, bollardHeight * 0.40);
  const sleeveTopY = basePlateH + sleeveH;
  const rCol = 0.122;
  const rColTop = 0.114;
  const capH = 0.056;
  const colStartY = sleeveTopY - 0.08;
  const colH = bollardHeight - colStartY - capH;
  const retractStroke = sleeveH - 0.12;
  const L = strictLayout({
    bollardHeight, hasSensorPod, hasGuardArch,
    basePlateH, rBase, rSleeve, sleeveH, sleeveTopY,
    rCol, rColTop, capH, colStartY, colH, retractStroke
  });

  const matHousing = makeMat('mat_bollard_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matColumn = makeMat('mat_bollard_column', 'metal_hardware', {
    color: pal.column, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matStripe = makeMat('mat_bollard_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.34, metalness: 0.12
  });
  const matRubber = makeMat('mat_bollard_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_bollard_hardware', 'metal_hardware', {
    color: '#48515C', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_bollard_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
  });
  const matLed = makeMat('mat_bollard_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bollard_housing) matByName.mat_bollard_housing.color.set(p.housing);
    if (matByName.mat_bollard_column) matByName.mat_bollard_column.color.set(p.column);
    if (matByName.mat_bollard_stripe) matByName.mat_bollard_stripe.color.set(p.stripe);
    if (matByName.mat_bollard_rubber) matByName.mat_bollard_rubber.color.set(p.dark);
    if (matByName.mat_bollard_led) {
      matByName.mat_bollard_led.color.set(lHex);
      setDayEmissive(matByName.mat_bollard_led, lHex, 0.28);
      setNightEmissive(matByName.mat_bollard_led, lHex, 1.55);
    }
  });

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
  }
  const basePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.basePlateH, 0.008, {
    axis: 'y', cornerRadius: 0.014, bevelSegments: 2
  }));
  const basePlate = markNamedPart(makeMesh('bollard_base_plate', basePlateGeo, matHousing));
  basePlate.position.set(0, L.basePlateH * 0.5, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const washerGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.008, 8);
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 6);
  const rBoltRing = L.rBase - 0.048;
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) / 2 + Math.PI / 4;
    const bx = Math.cos(ang) * rBoltRing;
    const bz = Math.sin(ang) * rBoltRing;
    const washer = makeMesh(`base_washer_${bi + 1}`, washerGeo, matRubber);
    washer.position.set(bx, L.basePlateH + 0.002, bz);
    animGroup.add(washer);
    const bolt = makeMesh(`base_bolt_${bi + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, L.basePlateH + 0.012, bz);
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltGeo.dispose();

  const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSleeve + 0.022, 0],
    [L.rSleeve + 0.022, 0.036],
    [L.rSleeve + 0.006, 0.056],
    [L.rSleeve + 0.006, L.sleeveH * 0.45],
    [L.rSleeve + 0.014, L.sleeveH * 0.48],
    [L.rSleeve + 0.014, L.sleeveH * 0.56],
    [L.rSleeve + 0.004, L.sleeveH * 0.59],
    [L.rSleeve + 0.004, L.sleeveH - 0.036],
    [L.rSleeve + 0.016, L.sleeveH - 0.020],
    [L.rSleeve + 0.012, L.sleeveH],
    [0, L.sleeveH]
  ], 24, null, 38));
  const sleeveMesh = markNamedPart(makeMesh('bollard_lower_sleeve', sleeveGeo, matHousing));
  sleeveMesh.position.set(0, L.basePlateH - 0.006, 0);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve + 0.018, 0],
    [L.rSleeve + 0.022, 0.012],
    [L.rSleeve + 0.018, 0.034],
    [L.rCol + 0.006, 0.042],
    [0, 0.042]
  ], 24, null, 35);
  const collarMesh = markNamedPart(makeMesh('bollard_wiper_collar', collarGeo, matRubber));
  collarMesh.position.set(0, L.sleeveTopY - 0.012, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rearHatchGeo = makeRecessedPanel(0.135, 0.165, 0.032, 0.016, 0.014, 0.005, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matHardware));
  rearHatch.position.set(0, L.basePlateH + L.sleeveH * 0.48, -(L.rSleeve + 0.006));
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.007, 6, 6);
  for (const [rx, ry] of [[-0.052, 0.064], [0.052, 0.064], [-0.052, -0.064], [0.052, -0.064]]) {
    const rv = makeMesh(`rear_hatch_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matColumn);
    rv.position.set(rx, L.basePlateH + L.sleeveH * 0.48 + ry, -(L.rSleeve + 0.022));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const glandGeo = makeRoundedBox(0.046, 0.034, 0.036, 0.007, 1, 2.4);
  const rearGland = makeMesh('rear_conduit_gland', glandGeo, matRubber);
  rearGland.position.set(0, L.basePlateH + 0.048, -(L.rSleeve + 0.018));
  animGroup.add(rearGland);
  glandGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(8, 8, w - 16, 26);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('24V HYDRAULIC', w * 0.5, 27, w - 24);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('ID: STB-04', w * 0.5, 68, w - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 88, w - 48, 8);
  }, { width: 160, height: 120, roughness: 0.42, metalness: 0.15, transparent: false });
  mountSurfaceDecal('rear_service_plate_decal', rearHatch, matRearDecal, [0.095, 0.11], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.014,
    surfaceOffset: 0.003,
    parent: animGroup
  });

  if (L.hasSensorPod) {
    const podX = L.rSleeve + 0.064;
    const podY = L.basePlateH + L.sleeveH * 0.72;
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.135, 0.096, 0.014, 2, 2.4));
    const podBody = markNamedPart(makeMesh('iot_sensor_pod', podBodyGeo, matHousing));
    podBody.position.set(podX, podY, 0.012);
    animGroup.add(podBody);
    podBodyGeo.dispose();

    const podFaceGeo = makeRecessedPanel(0.068, 0.086, 0.022, 0.010, 0.010, 0.004, { upAxis: '+z' });
    const podFace = makeMesh('iot_pod_reader_face', podFaceGeo, matRubber);
    podFace.position.set(podX, podY + 0.004, 0.056);
    animGroup.add(podFace);
    podFaceGeo.dispose();

    const podLedGeo = makeRoundedBox(0.042, 0.010, 0.008, 0.003, 1, 2.2);
    const podLed = makeMesh('iot_pod_status_led', podLedGeo, matLed, false);
    podLed.position.set(podX, podY + 0.032, 0.064);
    animGroup.add(podLed);
    podLedGeo.dispose();

    makeStrutBetween('iot_pod_mount_strut', [L.rSleeve - 0.015, podY, 0.012], [podX - 0.025, podY, 0.012], 0.022, matHardware, {
      embed: 0.012, radialSeg: 10, parent: animGroup
    });

    const antGeo = makeTaperedTube([
      [0, 0, 0], [0, 0.075, -0.004], [0, 0.145, -0.008]
    ], [0.009, 0.007, 0.005], 10, 8, { profile: 'round', capEnds: true });
    const antMesh = markNamedPart(makeMesh('iot_pod_antenna', antGeo, matRubber));
    antMesh.position.set(podX + 0.014, podY + 0.060, -0.012);
    animGroup.add(antMesh);
    antGeo.dispose();
  }

  if (L.hasGuardArch) {
    const archH = L.basePlateH + L.sleeveH * 0.40;
    const archX = L.rBase - 0.042;
    const archZSpan = 0.095;
    const collarFootGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.020, 8);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const hoopPts = [
        [sx * archX, L.basePlateH - 0.012, -archZSpan],
        [sx * archX, archH - 0.036, -archZSpan],
        [sx * archX, archH, -archZSpan * 0.55],
        [sx * archX, archH, archZSpan * 0.55],
        [sx * archX, archH - 0.036, archZSpan],
        [sx * archX, L.basePlateH - 0.012, archZSpan]
      ];
      const hoopGeo = makeTaperedTube(hoopPts, 0.016, 18, 10, { profile: 'round', capEnds: true });
      const hoopMesh = markNamedPart(makeMesh(`guard_arch_${sideTag}`, hoopGeo, matStripe));
      animGroup.add(hoopMesh);
      hoopGeo.dispose();

      for (const sz of [-1, 1]) {
        const footC = makeMesh(`guard_collar_${sideTag}_${sz > 0 ? 'f' : 'b'}`, collarFootGeo, matHardware);
        footC.position.set(sx * archX, L.basePlateH + 0.006, sz * archZSpan);
        animGroup.add(footC);
      }
    }
    collarFootGeo.dispose();
  }

  const bollardPivot = markNamedPart(mountPivotAtLocal('drawer_bollard_pivot', animGroup, [0, L.colStartY, 0], {
    role: 'bollard_lift',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.retractStroke, 0] },
    defaultOpenRatio: retractAmount
  }));
  const bollardOffset = makeOffsetGroup(bollardPivot, 'bollard_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -retractAmount * L.retractStroke, 0]
  });

  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rCol, 0],
    [L.rCol, L.colH * 0.72],
    [L.rColTop + 0.004, L.colH * 0.88],
    [L.rColTop, L.colH],
    [0, L.colH]
  ], 24, null, 40);
  const colMesh = markNamedPart(makeMesh('bollard_retractable_column', colGeo, matColumn));
  bollardOffset.add(colMesh);
  colGeo.dispose();

  for (const [bIdx, bFrac] of [[1, 0.34], [2, 0.56]]) {
    const rBand = L.rCol + 0.0065;
    const bandGeo = makeLatheProfile([
      [0, 0],
      [rBand, 0],
      [rBand + 0.002, 0.006],
      [rBand + 0.002, 0.044],
      [rBand, 0.050],
      [0, 0.050]
    ], 24, null, 35);
    const bandMesh = makeMesh(`reflective_band_${bIdx}`, bandGeo, matStripe);
    bandMesh.position.set(0, L.colH * bFrac, 0);
    bollardOffset.add(bandMesh);
    bandGeo.dispose();
  }

  const ledBezelY = L.colH - 0.072;
  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rColTop + 0.010, 0],
    [L.rColTop + 0.012, 0.012],
    [L.rColTop + 0.006, 0.016],
    [L.rColTop + 0.006, 0.056],
    [L.rColTop + 0.012, 0.060],
    [L.rColTop + 0.010, 0.072],
    [0, 0.072]
  ], 24, null, 35);
  const ledBezel = markNamedPart(makeMesh('led_crown_bezel', bezelGeo, matRubber));
  ledBezel.position.set(0, ledBezelY, 0);
  bollardOffset.add(ledBezel);
  bezelGeo.dispose();

  const ledRingGeo = makeLatheProfile([
    [0, 0],
    [L.rColTop + 0.011, 0],
    [L.rColTop + 0.013, 0.006],
    [L.rColTop + 0.013, 0.030],
    [L.rColTop + 0.011, 0.036],
    [0, 0.036]
  ], 24, null, 35);
  const ledRing = markNamedPart(makeMesh('led_status_ring', ledRingGeo, matLed, false));
  ledRing.position.set(0, ledBezelY + 0.018, 0);
  bollardOffset.add(ledRing);
  ledRingGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColTop + 0.012, 0],
    [L.rColTop + 0.014, 0.016],
    [L.rColTop + 0.004, 0.036],
    [L.rColTop * 0.78, L.capH],
    [0, L.capH]
  ], 24, null, 35));
  const capMesh = markNamedPart(makeMesh('bollard_smart_cap', capGeo, matHousing));
  capMesh.position.set(0, L.colH - 0.004, 0);
  bollardOffset.add(capMesh);
  capGeo.dispose();

  const matRfidDecal = makeCanvasDecal('mat_top_rfid_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#222831';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 7;
    for (const rArc of [24, 44, 64]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + 12, rArc, -Math.PI * 0.78, -Math.PI * 0.22);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 16, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });
  const rCapFlat = L.rColTop * 0.78;
  mountSurfaceDecal('top_rfid_tap_decal', capMesh, matRfidDecal, [rCapFlat * 1.65, rCapFlat * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: bollardOffset
  });

  const frontBayY = L.colH * 0.70;
  const frontBayGeo = makeRecessedPanel(0.118, 0.128, 0.036, 0.014, 0.014, 0.006, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('front_sensor_bay', frontBayGeo, matHousing));
  frontBay.position.set(0, frontBayY, L.rCol - 0.006);
  bollardOffset.add(frontBay);
  frontBayGeo.dispose();

  const lensRingGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.014, 14);
  const lensRing = makeMesh('front_lidar_bezel', lensRingGeo, matHardware);
  lensRing.rotation.x = Math.PI / 2;
  lensRing.position.set(0, frontBayY + 0.026, L.rCol + 0.008);
  bollardOffset.add(lensRing);
  lensRingGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(0.017, 12, 8);
  const lensGlass = makeMesh('front_lidar_lens', lensGlassGeo, matGlass, false);
  lensGlass.scale.set(1, 1, 0.45);
  lensGlass.position.set(0, frontBayY + 0.026, L.rCol + 0.014);
  bollardOffset.add(lensGlass);
  lensGlassGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_front_status_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#131A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SMART PASS', w * 0.5, 42, w - 24);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ACTIVE', w * 0.5, 74, w - 24);
  }, {
    width: 192, height: 96, transparent: false, roughness: 0.22, metalness: 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('front_status_screen', frontBay, matDisplayDecal, [0.084, 0.044], {
    face: '+z',
    offsetUV: [0, -0.026],
    insideRecess: true,
    recessDepth: 0.014,
    surfaceOffset: 0.0025,
    parent: bollardOffset
  });

  const screenGlassGeo = makeRoundedBox(0.088, 0.048, 0.005, 0.002, 1, 2.0);
  const screenGlass = makeMesh('front_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, frontBayY - 0.026, L.rCol + 0.010);
  bollardOffset.add(screenGlass);
  screenGlassGeo.dispose();

  addSocket('top_stack', bollardOffset, [0, L.colH + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.basePlateH + L.sleeveH * 0.52, L.rSleeve + 0.018], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(sleeveMesh, {
    name: 'col_bollard_sleeve',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(colMesh, {
    name: 'col_bollard_column',
    type: 'capsule',
    axis: 'y',
    parentNode: bollardOffset,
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