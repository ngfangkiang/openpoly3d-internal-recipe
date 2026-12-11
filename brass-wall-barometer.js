// Asset: brass_wall_barometer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted maritime brass aneroid barometer with hinged porthole bezel, 3D pointer needle, and optional thermometer pendant.
// Rig: hinge_mechanism (door_l_pivot + needle_pivot) | Pivot: wall-back (+Z front)

export const meta = {
  id: 'brass_wall_barometer',
  name: 'Brass Wall Barometer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_bezel', 'analog_gauge', 'customizable_colorway'],
  sceneTags: ['barometer', 'brass', 'wall', 'maritime', 'nautical', 'vintage', 'gauge', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting plane flush against vertical bulkhead or wall',
    interior_socket: 'Center of recessed aneroid dial chamber for status VFX or inspection',
    top_stack: 'Upper brass hanging bail ring anchor for wall hook or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maritime_brass',
      options: ['maritime_brass', 'oxidized_verdigris', 'royal_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasWoodPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasThermometerDrop: {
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
      label: 'Maritime Brass Barometer',
      values: { colorway: 'maritime_brass', accentColor: '', dialDiameter: 0.36, hasWoodPlaque: true, hasThermometerDrop: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Porthole Barometer',
      values: { colorway: 'oxidized_verdigris', accentColor: '', dialDiameter: 0.26, hasWoodPlaque: false, hasThermometerDrop: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Admiral Station',
      values: { colorway: 'royal_mahogany', accentColor: '', dialDiameter: 0.48, hasWoodPlaque: true, hasThermometerDrop: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Backlit Cabin Barometer',
      values: { colorway: 'maritime_brass', accentColor: '#FF9E2C', dialDiameter: 0.38, hasWoodPlaque: true, hasThermometerDrop: false, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Face Brass Pendant',
      values: { colorway: 'oxidized_verdigris', accentColor: '#00E5FF', dialDiameter: 0.32, hasWoodPlaque: false, hasThermometerDrop: true, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_ships_chronometer',
    'wall_mounted_ships_bell',
    'antique_brass_compass',
    'nautical_bulkhead_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maritime_brass', 'oxidized_verdigris', 'royal_mahogany'], 'maritime_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.26, 0.48, 0.36);
  const hasWoodPlaque = options.hasWoodPlaque !== undefined ? Boolean(options.hasWoodPlaque) : true;
  const hasThermometerDrop = options.hasThermometerDrop !== undefined ? Boolean(options.hasThermometerDrop) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasWoodPlaque, hasThermometerDrop, openAmount, nightMode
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
    maritime_brass:     { brass: '#D4A24C', bronze: '#8C642A', wood: '#7A4B2A', iron: '#2D343E', enamel: '#F7EFE0', mercury: '#C93B4B', glow: '#FF9E2C' },
    oxidized_verdigris: { brass: '#B69A58', bronze: '#4F6E65', wood: '#4A382B', iron: '#2A3138', enamel: '#ECE7D8', mercury: '#D64550', glow: '#00E5FF' },
    royal_mahogany:     { brass: '#E2B456', bronze: '#9E6E2E', wood: '#5C2B1E', iron: '#262C36', enamel: '#FFF6E5', mercury: '#C42B3B', glow: '#FFB74D' }
  };
  const pal = PALETTES[colorway] || PALETTES.maritime_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = dialDiameter / 0.36;
  const rDial = dialDiameter * 0.5;
  const rDrum = rDial * 1.12;
  const rFlange = rDrum * 1.15;
  const rPlaque = rDrum * 1.32;
  const plaqueDepth = hasWoodPlaque ? 0.032 * S : 0.0;
  const drumDepth = 0.088 * S;
  const drumBaseZ = plaqueDepth > 0 ? plaqueDepth - 0.006 * S : 0.0;
  const drumFrontZ = drumBaseZ + drumDepth;
  const dialZ = drumFrontZ - 0.022 * S;
  const needleZ = dialZ + 0.014 * S;
  const rBezelOuter = rDrum * 1.03;
  const rBezelInner = rDial * 0.94;
  const bezelThick = 0.024 * S;
  const bezelHingeZ = drumFrontZ + 0.004 * S;
  const glassDomeH = 0.024 * S;
  const topCrownY = (hasWoodPlaque ? rPlaque : rFlange) + 0.042 * S;
  const thermoW = 0.088 * S;
  const thermoH = 0.22 * S;
  const thermoD = 0.044 * S;
  const thermoCenterY = -(rDrum + 0.018 * S + thermoH * 0.5);
  const thermoCenterZ = drumBaseZ + thermoD * 0.5 + 0.006 * S;

  const L = strictLayout({
    S, rDial, rDrum, rFlange, rPlaque, plaqueDepth, drumDepth, drumBaseZ, drumFrontZ,
    dialZ, needleZ, rBezelOuter, rBezelInner, bezelThick, bezelHingeZ, glassDomeH,
    topCrownY, thermoW, thermoH, thermoD, thermoCenterY, thermoCenterZ,
    hasWoodPlaque, hasThermometerDrop
  });

  const matBrass = makeMat('mat_barometer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_barometer_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_barometer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_barometer_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matEnamel = makeMat('mat_barometer_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.46, metalness: 0.04
  });
  const matMercury = makeMat('mat_barometer_mercury', 'cloth_accent', {
    color: pal.mercury, roughness: 0.14, metalness: 0.18
  });
  const matGlass = makeMat('mat_barometer_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_barometer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maritime_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barometer_brass) matByName.mat_barometer_brass.color.set(p.brass);
    if (matByName.mat_barometer_bronze) matByName.mat_barometer_bronze.color.set(p.bronze);
    if (matByName.mat_barometer_wood) matByName.mat_barometer_wood.color.set(p.wood);
    if (matByName.mat_barometer_iron) matByName.mat_barometer_iron.color.set(p.iron);
    if (matByName.mat_barometer_enamel) matByName.mat_barometer_enamel.color.set(p.enamel);
    if (matByName.mat_barometer_mercury) matByName.mat_barometer_mercury.color.set(p.mercury);
    if (matByName.mat_barometer_glow) {
      matByName.mat_barometer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barometer_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_barometer_glow, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(32, 16);

  // 1. Wall Mounting Plaque (Wood) or Cast-Brass Porthole Flange
  if (L.hasWoodPlaque) {
    const plaqueGeo = makeLatheProfile([
      [0, 0],
      [L.rPlaque, 0],
      [L.rPlaque, L.plaqueDepth * 0.35],
      [L.rPlaque * 0.96, L.plaqueDepth * 0.62],
      [L.rPlaque * 0.90, L.plaqueDepth * 0.72],
      [L.rPlaque * 0.87, L.plaqueDepth],
      [0, L.plaqueDepth]
    ], radialSeg, null, 45);
    const plaqueMesh = markNamedPart(makeMesh('wall_wood_plaque', plaqueGeo, matWood));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(0, 0, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const brassInlayRing = makeMesh('plaque_brass_trim_ring', new THREE.TorusGeometry(L.rPlaque * 0.92, 0.0055 * S, 8, radialSeg), matBrass);
    brassInlayRing.position.set(0, 0, L.plaqueDepth * 0.76);
    animGroup.add(brassInlayRing);

    if (L.hasThermometerDrop) {
      const dropBackW = L.thermoW * 1.48;
      const dropBackH = L.thermoH + 0.065 * S;
      const dropPlaquePts = [
        [-dropBackW * 0.44, dropBackH * 0.5],
        [dropBackW * 0.44, dropBackH * 0.5],
        [dropBackW * 0.50, -dropBackH * 0.25],
        [dropBackW * 0.28, -dropBackH * 0.48],
        [0, -dropBackH * 0.54],
        [-dropBackW * 0.28, -dropBackH * 0.48],
        [-dropBackW * 0.50, -dropBackH * 0.25]
      ];
      const dropPlaqueGeo = makeBeveledExtrude(dropPlaquePts, L.plaqueDepth * 0.86, 0.007 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
      });
      const dropPlaqueMesh = markNamedPart(makeMesh('thermometer_wood_back', dropPlaqueGeo, matWood));
      dropPlaqueMesh.position.set(0, L.thermoCenterY + 0.012 * S, L.plaqueDepth * 0.43);
      animGroup.add(dropPlaqueMesh);
      dropPlaqueGeo.dispose();
    }
  } else {
    const flangeGeo = makeLatheProfile([
      [0, 0],
      [L.rFlange, 0],
      [L.rFlange, 0.012 * S],
      [L.rFlange * 0.95, 0.018 * S],
      [L.rDrum * 0.98, 0.020 * S],
      [0, 0.020 * S]
    ], radialSeg, null, 40);
    const flangeMesh = markNamedPart(makeMesh('brass_wall_flange', flangeGeo, matBronze));
    flangeMesh.rotation.x = Math.PI * 0.5;
    flangeMesh.position.set(0, 0, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const mountBoltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const rBolt = (L.rFlange + L.rDrum) * 0.5;
      const bolt = makeMesh(`flange_bolt_${bi + 1}`, mountBoltGeo, matBrass);
      bolt.scale.set(1, 1, 0.65);
      bolt.position.set(Math.cos(ang) * rBolt, Math.sin(ang) * rBolt, 0.018 * S);
      animGroup.add(bolt);
    }
    mountBoltGeo.dispose();
  }

  // Rear calibration keyhole plate (back_34 detail flush at back plane)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.078 * S, 0.008 * S, 0.004 * S, 1, 2.8));
  const rearPlate = makeMesh('rear_calibration_plate', rearPlateGeo, matBronze);
  rearPlate.position.set(0, 0.012 * S, 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 2. Main Brass Drum Case (True Recessed Chamber via Lathe)
  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rDrum * 1.05, 0],
    [L.rDrum * 1.05, 0.014 * S],
    [L.rDrum * 1.01, 0.022 * S],
    [L.rDrum * 1.02, L.drumDepth * 0.55],
    [L.rDrum * 0.99, L.drumDepth * 0.88],
    [L.rDrum * 0.96, L.drumDepth],
    [L.rDial * 0.95, L.drumDepth],
    [L.rDial * 0.93, L.drumDepth - 0.024 * S],
    [0, L.drumDepth - 0.024 * S]
  ], radialSeg, null, 42);
  const drumMesh = markNamedPart(makeMesh('brass_drum_case', drumGeo, matBrass));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, 0, L.drumBaseZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Decorative mid-barrel brass molding rib
  const drumRib = makeMesh('drum_mid_rib', new THREE.TorusGeometry(L.rDrum * 1.015, 0.0065 * S, 8, radialSeg), matBronze);
  drumRib.position.set(0, 0, L.drumBaseZ + L.drumDepth * 0.42);
  animGroup.add(drumRib);

  // Top hanging bail & brass crown finial
  const crownBaseY = L.hasWoodPlaque ? L.rPlaque - 0.012 * S : L.rDrum - 0.008 * S;
  const crownGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.014 * S],
    [0.014 * S, 0.024 * S],
    [0.018 * S, 0.036 * S],
    [0.009 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 14, null, 45);
  const crownMesh = markNamedPart(makeMesh('top_brass_crown', crownGeo, matBrass));
  crownMesh.position.set(0, crownBaseY, L.drumBaseZ + L.drumDepth * 0.38);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const bailRing = markNamedPart(makeMesh('top_hanging_bail', new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 18), matBrass));
  bailRing.position.set(0, crownBaseY + 0.052 * S, L.drumBaseZ + L.drumDepth * 0.38);
  animGroup.add(bailRing);

  // 3. Recessed Enamel Dial Plate & High-Res 512px Circular Barometer Decal
  const dialPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.94, 0],
    [L.rDial * 0.94, 0.008 * S],
    [0, 0.008 * S]
  ], radialSeg, null, 45);
  const dialPlate = markNamedPart(makeMesh('barometer_dial_plate', dialPlateGeo, matEnamel));
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, 0, L.dialZ - 0.008 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_barometer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;

    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    grad.addColorStop(0, '#FFF9ED');
    grad.addColorStop(0.82, '#F4E8D1');
    grad.addColorStop(1, '#DFCFAF');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer & inner precision ink tracks
    ctx2d.strokeStyle = '#2B241D';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.93, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    // Pressure scale ticks (960 - 1060 hPa across 270 deg)
    const startDeg = 135;
    const sweepDeg = 270;
    for (let i = 0; i <= 50; i++) {
      const ang = ((startDeg + (i / 50) * sweepDeg) * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const rOut = r * 0.93;
      const rIn = isMajor ? r * 0.80 : r * 0.86;
      ctx2d.strokeStyle = isMajor ? '#1F1A14' : '#574A3B';
      ctx2d.lineWidth = isMajor ? 3.5 : 1.8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();

      if (i % 10 === 0) {
        const val = 960 + i * 2;
        const rTxt = r * 0.69;
        ctx2d.fillStyle = '#231D16';
        ctx2d.font = 'bold 20px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(val), cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt, 48);
      }
    }

    // Weather forecast labels
    const labels = [
      { txt: 'STORMY', deg: 175, color: '#9E2A2B' },
      { txt: 'RAIN', deg: 222, color: '#335C67' },
      { txt: 'CHANGE', deg: 270, color: '#2B241D' },
      { txt: 'FAIR', deg: 318, color: '#2F6F4E' },
      { txt: 'DRY', deg: 365, color: '#B07219' }
    ];
    for (const lb of labels) {
      const ang = (lb.deg * Math.PI) / 180;
      const rLab = r * 0.51;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(ang) * rLab, cy + Math.sin(ang) * rLab);
      ctx2d.rotate(ang + Math.PI * 0.5);
      ctx2d.fillStyle = lb.color;
      ctx2d.font = 'bold 17px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(lb.txt, 0, 0, 88);
      ctx2d.restore();
    }

    // Center compass rose & branding
    ctx2d.strokeStyle = '#8C642A';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#594836';
    ctx2d.font = 'bold 15px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANEROID', cx, cy + r * 0.34, 140);
    ctx2d.font = '13px Georgia, serif';
    ctx2d.fillText('hPa · BAROMETER', cx, cy + r * 0.44, 160);
  }, {
    width: 512, height: 512, roughness: 0.44, metalness: 0.04, clipCircle: true
  });

  const decalDiam = L.rDial * 2 * 0.88;
  mountSurfaceDecal('barometer_dial_face', dialPlate, matDialDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Inner brass chapter ring & night backlight rim (<= 10% emissive accent)
  const chapterRing = makeMesh('dial_chapter_ring', new THREE.TorusGeometry(L.rDial * 0.90, 0.006 * S, 8, radialSeg), matBrass);
  chapterRing.position.set(0, 0, L.dialZ + 0.004 * S);
  animGroup.add(chapterRing);

  const glowRing = makeMesh('dial_night_backlight_ring', new THREE.TorusGeometry(L.rDial * 0.86, 0.0032 * S, 8, radialSeg), matGlow, false);
  glowRing.position.set(0, 0, L.dialZ + 0.006 * S);
  animGroup.add(glowRing);

  // Exposed corrugated brass aneroid center medallion
  const bellowsGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.20, 0],
    [L.rDial * 0.20, 0.004 * S],
    [L.rDial * 0.14, 0.007 * S],
    [L.rDial * 0.09, 0.005 * S],
    [L.rDial * 0.06, 0.011 * S],
    [0, 0.011 * S]
  ], 18, null, 45);
  const bellowsMesh = makeMesh('aneroid_center_medallion', bellowsGeo, matBronze);
  bellowsMesh.rotation.x = Math.PI * 0.5;
  bellowsMesh.position.set(0, 0, L.dialZ);
  animGroup.add(bellowsMesh);
  bellowsGeo.dispose();

  // 4. Articulated 3D Barometer Needle (Zeroed Rest Pose)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, 0, L.needleZ], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_pose_offset', { rot: [0, 0, -0.45] });

  const needleLen = L.rDial * 0.78;
  const tailLen = L.rDial * 0.26;
  const needlePts = [
    [0, needleLen],
    [0.010 * S, needleLen * 0.74],
    [0.005 * S, 0.014 * S],
    [0.011 * S, -tailLen * 0.65],
    [0.016 * S, -tailLen],
    [0, -tailLen * 0.82],
    [-0.016 * S, -tailLen],
    [-0.011 * S, -tailLen * 0.65],
    [-0.005 * S, 0.014 * S],
    [-0.010 * S, needleLen * 0.74]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needlePts, 0.005 * S, 0.0012 * S, {
    axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));
  const needleMesh = markNamedPart(makeMesh('barometer_pointer_needle', needleGeo, matIron));
  needleMesh.position.set(0, 0, 0);
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const needleTipGlow = makeMesh('needle_lume_tip', makeRoundedBox(0.008 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
  needleTipGlow.position.set(0, needleLen * 0.84, 0.0015 * S);
  needleOffset.add(needleTipGlow);

  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.015 * S, 0.006 * S],
    [0.009 * S, 0.011 * S],
    [0, 0.012 * S]
  ], 14, null, 40);
  const hubCap = makeMesh('needle_center_cap', hubCapGeo, matBrass);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0, 0.002 * S);
  needleOffset.add(hubCap);
  hubCapGeo.dispose();

  // 5. Side Hinge Knuckles & Hinged Brass Porthole Bezel Door (door_l_pivot)
  const hingeX = -L.rBezelOuter;
  const knuckleGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.011 * S, -0.022 * S],
    [0.011 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10, null, 45);
  for (const [ki, ky] of [[1, 0.032 * S], [2, -0.032 * S]]) {
    const kn = makeMesh(`bezel_hinge_knuckle_${ki}`, knuckleGeo, matBronze);
    kn.position.set(hingeX, ky, L.bezelHingeZ - 0.004 * S);
    animGroup.add(kn);
    makeStrutBetween(`bezel_hinge_bridge_${ki}`,
      [hingeX + 0.028 * S, ky, L.bezelHingeZ - 0.014 * S],
      [hingeX, ky, L.bezelHingeZ - 0.004 * S],
      0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }
  knuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.056 * S],
    [0.006 * S, -0.056 * S],
    [0.006 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 8, null, 45);
  const hingePin = makeMesh('bezel_hinge_pin', hingePinGeo, matBrass);
  hingePin.position.set(hingeX, 0, L.bezelHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, L.bezelHingeZ], {
    role: 'bezel_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const bezelOffset = makeOffsetGroup(doorLPivot, 'bezel_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  // Center of bezel relative to hinge is [+L.rBezelOuter, 0, 0]
  const bx = L.rBezelOuter;
  const bezelRingGeo = makeLatheProfile([
    [L.rBezelInner, 0],
    [L.rBezelOuter, 0],
    [L.rBezelOuter, L.bezelThick * 0.60],
    [L.rBezelOuter * 0.96, L.bezelThick],
    [L.rBezelInner * 1.03, L.bezelThick],
    [L.rBezelInner, L.bezelThick * 0.72],
    [L.rBezelInner, 0]
  ], radialSeg, null, 40);
  const bezelRing = markNamedPart(makeMesh('brass_porthole_bezel', bezelRingGeo, matBrass));
  bezelRing.rotation.x = Math.PI * 0.5;
  bezelRing.position.set(bx, 0, 0);
  bezelOffset.add(bezelRing);
  bezelRingGeo.dispose();

  // Moving center hinge barrel connecting bezel to hinge pin
  const movingBarrel = makeMesh('bezel_hinge_barrel', makeRoundedBox(0.024 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
  movingBarrel.position.set(0.006 * S, 0, 0.006 * S);
  bezelOffset.add(movingBarrel);

  // 8 chunky 1.5x domed brass porthole rivets around bezel face
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const rRivetRing = (L.rBezelInner + L.rBezelOuter) * 0.51;
  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`bezel_rivet_${ri + 1}`, rivetGeo, matBronze);
    rv.scale.set(1, 1, 0.65);
    rv.position.set(bx + Math.cos(ang) * rRivetRing, Math.sin(ang) * rRivetRing, L.bezelThick + 0.001 * S);
    bezelOffset.add(rv);
  }
  rivetGeo.dispose();

  // Asymmetric opposite-side marine dog-clasp latch & knurled thumb screw (+X edge)
  const claspX = bx + L.rBezelOuter;
  const claspEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const claspEar = markNamedPart(makeMesh('bezel_dog_clasp', claspEarGeo, matBrass));
  claspEar.position.set(claspX + 0.006 * S, 0, L.bezelThick * 0.5);
  bezelOffset.add(claspEar);
  claspEarGeo.dispose();

  const thumbWheelGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.018 * S, 0.005 * S],
    [0.018 * S, 0.012 * S],
    [0.014 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14, null, 45);
  const thumbWheel = makeMesh('clasp_thumb_wheel', thumbWheelGeo, matBronze);
  thumbWheel.rotation.x = Math.PI * 0.5;
  thumbWheel.position.set(claspX + 0.012 * S, 0, L.bezelThick * 0.85);
  bezelOffset.add(thumbWheel);
  thumbWheelGeo.dispose();

  // Domed Crystal Glass Lens (FrontSide, depthWrite: false)
  const glassGeo = makeLatheProfile([
    [0, L.bezelThick * 0.68 + L.glassDomeH],
    [L.rBezelInner * 0.35, L.bezelThick * 0.68 + L.glassDomeH * 0.88],
    [L.rBezelInner * 0.72, L.bezelThick * 0.68 + L.glassDomeH * 0.50],
    [L.rBezelInner * 1.01, L.bezelThick * 0.68]
  ], radialSeg, null, 60);
  const glassMesh = markNamedPart(makeMesh('barometer_domed_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(bx, 0, 0);
  bezelOffset.add(glassMesh);
  glassGeo.dispose();

  // External Brass Reference Set-Hand & Knurled Center Knob mounted on crystal apex
  const setKnobZ = L.bezelThick * 0.68 + L.glassDomeH;
  const setKnobGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.013 * S, -0.004 * S],
    [0.013 * S, 0.006 * S],
    [0.016 * S, 0.008 * S],
    [0.016 * S, 0.016 * S],
    [0.012 * S, 0.019 * S],
    [0, 0.019 * S]
  ], 14, null, 45);
  const setKnob = markNamedPart(makeMesh('bezel_set_hand_knob', setKnobGeo, matBrass));
  setKnob.rotation.x = Math.PI * 0.5;
  setKnob.position.set(bx, 0, setKnobZ);
  bezelOffset.add(setKnob);
  setKnobGeo.dispose();

  const refHandGeo = makeRoundedBox(0.006 * S, L.rBezelInner * 0.78, 0.003 * S, 0.0012 * S, 1, 2.5);
  const refHand = makeMesh('brass_reference_hand', refHandGeo, matBrass);
  refHand.position.set(bx + L.rBezelInner * 0.22, L.rBezelInner * 0.22, setKnobZ - 0.005 * S);
  refHand.rotation.z = -Math.PI * 0.25;
  bezelOffset.add(refHand);
  refHandGeo.dispose();

  // 6. Optional Lower Pendant Thermometer Assembly (hasThermometerDrop)
  let thermoCaseMesh = null;
  if (L.hasThermometerDrop) {
    // Sculpted brass neck bridge connecting main drum to thermometer housing
    makeStrutBetween('thermometer_neck_bridge',
      [0, -L.rDrum * 0.88, L.thermoCenterZ],
      [0, L.thermoCenterY + L.thermoH * 0.45, L.thermoCenterZ],
      [0.022 * S, 0.016 * S], matBronze, { embed: 0.014 * S, radialSeg: 12, parent: animGroup }
    );

    const thermoCaseGeo = makeRecessedPanel(L.thermoW, L.thermoH, L.thermoD, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
    thermoCaseMesh = markNamedPart(makeMesh('thermometer_brass_case', thermoCaseGeo, matBrass));
    thermoCaseMesh.position.set(0, L.thermoCenterY, L.thermoCenterZ);
    animGroup.add(thermoCaseMesh);
    thermoCaseGeo.dispose();

    const matThermoDecal = makeCanvasDecal('mat_thermometer_scale', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B241D';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#2B241D';
      ctx2d.font = 'bold 18px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('°C   °F', w * 0.5, 24, w - 16);
      for (let ti = 0; ti <= 10; ti++) {
        const yy = 42 + (ti / 10) * (h - 76);
        const major = ti % 2 === 0;
        ctx2d.strokeStyle = '#3A2E24';
        ctx2d.lineWidth = major ? 2.5 : 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(12, yy);
        ctx2d.lineTo(major ? 36 : 26, yy);
        ctx2d.moveTo(w - 12, yy);
        ctx2d.lineTo(major ? w - 36 : w - 26, yy);
        ctx2d.stroke();
      }
    }, { width: 128, height: 256, roughness: 0.44, metalness: 0.04, transparent: false });

    mountSurfaceDecal('thermometer_scale_plate', thermoCaseMesh, matThermoDecal, [L.thermoW * 0.66, L.thermoH * 0.80], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.016 * S,
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    // Opaque glossy mercury column & bulb inside glass capillary tube
    const bulbZ = L.thermoCenterZ + L.thermoD * 0.5 - 0.008 * S;
    const bulbMesh = makeMesh('thermometer_mercury_bulb', new THREE.SphereGeometry(0.011 * S, 10, 8), matMercury);
    bulbMesh.position.set(0, L.thermoCenterY - L.thermoH * 0.28, bulbZ);
    animGroup.add(bulbMesh);

    const colMesh = makeMesh('thermometer_mercury_column', makeRoundedBox(0.0055 * S, L.thermoH * 0.44, 0.0055 * S, 0.002 * S, 1, 2.5), matMercury);
    colMesh.position.set(0, L.thermoCenterY - L.thermoH * 0.05, bulbZ);
    animGroup.add(colMesh);

    const tubeGlass = makeMesh('thermometer_glass_tube', makeRoundedBox(0.011 * S, L.thermoH * 0.68, 0.010 * S, 0.004 * S, 1, 2.5), matGlass, false);
    tubeGlass.position.set(0, L.thermoCenterY + 0.002 * S, bulbZ + 0.002 * S);
    animGroup.add(tubeGlass);

    // Lower turned brass acorn finial
    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.019 * S, -0.014 * S],
      [0.014 * S, -0.032 * S],
      [0.006 * S, -0.046 * S],
      [0, -0.052 * S]
    ], 14, null, 45);
    const finialMesh = markNamedPart(makeMesh('thermometer_bottom_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.thermoCenterY - L.thermoH * 0.5 + 0.004 * S, L.thermoCenterZ);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('interior_socket', animGroup, [0, 0, L.dialZ + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, crownBaseY + 0.078 * S, L.drumBaseZ + L.drumDepth * 0.38], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([drumMesh, ...(L.hasWoodPlaque ? [] : [])], {
    name: 'col_barometer_body',
    type: 'box',
    parentNode: animGroup,
    pad: 0.012 * S,
    layer: 'prop'
  });
  if (thermoCaseMesh) {
    addAutoCollider(thermoCaseMesh, {
      name: 'col_thermometer_drop',
      type: 'box',
      parentNode: animGroup,
      pad: 0.008 * S,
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}