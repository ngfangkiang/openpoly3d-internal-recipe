// Asset: gym_barbell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial 4-post Olympic power rack with rubber lifting platform, J-cups,
// safety spotters, loaded barbell, rear weight-plate horns, and LED header bar.

export const meta = {
  id: 'gym_barbell_rack',
  name: 'Gym Barbell Power Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_station', 'barbell_storage', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'barbell', 'squat_rack', 'power_rack', 'weights', 'industrial', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front J-cup cradle anchor for Olympic barbells or fitness props',
    top_stack: 'Top pull-up crossbeam center for hanging gym rings, straps, or signage',
    interior_socket: 'Center rubber lifting platform deck for weight bench or kettlebell placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crimson',
      options: ['iron_crimson', 'volt_cyber', 'stealth_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 1.04,
      max: 1.44,
      step: 0.10
    },
    plateLoadTier: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasPullupBar: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Crimson Power Rack',
      values: { colorway: 'iron_crimson', accentColor: '', rackWidth: 1.24, plateLoadTier: 2, hasPullupBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unloaded Rack',
      values: { colorway: 'stealth_gold', accentColor: '', rackWidth: 1.04, plateLoadTier: 0, hasPullupBar: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Max Competition Cage',
      values: { colorway: 'iron_crimson', accentColor: '', rackWidth: 1.44, plateLoadTier: 3, hasPullupBar: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Midnight Gym',
      values: { colorway: 'volt_cyber', accentColor: '#00E5FF', rackWidth: 1.24, plateLoadTier: 3, hasPullupBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Top Rack',
      values: { colorway: 'stealth_gold', accentColor: '#FF9E2C', rackWidth: 1.34, plateLoadTier: 1, hasPullupBar: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'gym_dumbbell_rack',
    'kettlebell_set_stand',
    'commercial_treadmill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crimson', 'volt_cyber', 'stealth_gold'], 'iron_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.04, 1.44, 1.24);
  const plateLoadTier = clampInt(options.plateLoadTier, 0, 3, 2);
  const hasPullupBar = options.hasPullupBar !== undefined ? Boolean(options.hasPullupBar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, rackWidth, plateLoadTier, hasPullupBar, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    iron_crimson: { frame: '#2B3038', accent: '#C93B4B', wood: '#A87848', rubber: '#22262C', chrome: '#C6D0DA', glow: '#FF5A5F' },
    volt_cyber:   { frame: '#232833', accent: '#2F6FD6', wood: '#7C6248', rubber: '#1C2026', chrome: '#B8C4D0', glow: '#00E5FF' },
    stealth_gold: { frame: '#2A2D34', accent: '#D4A24C', wood: '#8C6239', rubber: '#202328', chrome: '#C8D0D8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crimson;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const rackW = rackWidth * S;
  const rackD = 1.16 * S;
  const rackH = 2.08 * S;
  const postW = 0.082 * S;
  const beamH = 0.072 * S;
  const beamT = 0.066 * S;
  const platformH = 0.036 * S;
  const platformW = rackW + 0.32 * S;
  const platformD = rackD + 0.24 * S;
  const postHalfX = rackW * 0.5 - postW * 0.5;
  const postHalfZ = rackD * 0.5 - postW * 0.5 - 0.06 * S;
  const barY = 1.24 * S;
  const spotterY = 0.78 * S;
  const rBar = 0.017 * S;
  const rSleeve = 0.026 * S;
  const rCollar = 0.038 * S;
  const barHalfLen = rackW * 0.5 + 0.44 * S;
  const sleeveStart = rackW * 0.5 + 0.07 * S;
  const L = strictLayout({
    S, rackW, rackD, rackH, postW, beamH, beamT, platformH, platformW, platformD,
    postHalfX, postHalfZ, barY, spotterY, rBar, rSleeve, rCollar, barHalfLen, sleeveStart,
    smooth: roleProfile.smoothness || 2.55
  });

  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, weathering: 'subtle'
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.74
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_rack_grip', 'metal_hardware', {
    color: '#464E59', roughness: 0.56, metalness: 0.44, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matPlateRed = makeMat('mat_plate_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.64, metalness: 0.04, microKind: 'rubber'
  });
  const matPlateBlue = makeMat('mat_plate_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.64, metalness: 0.04, microKind: 'rubber'
  });
  const matPlateAmber = makeMat('mat_plate_amber', 'cloth_accent', {
    color: '#E0A132', roughness: 0.64, metalness: 0.04, microKind: 'rubber'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(aHex);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.20);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.45);
    }
  });

  // 1. Floor Lifting Platform & Wood Inlay
  const platformGeo = makeRoundedBox(L.platformW, L.platformH, L.platformD, 0.012 * S, 2, 2.4);
  const platformMesh = markNamedPart(makeMesh('rack_floor_platform', platformGeo, matRubber));
  platformMesh.position.set(0, L.platformH * 0.5, 0);
  animGroup.add(platformMesh);
  platformGeo.dispose();

  const inlayW = L.rackW - L.postW * 2.4;
  const inlayD = L.rackD - 0.14 * S;
  const inlayGeo = makeRoundedBox(inlayW, 0.010 * S, inlayD, 0.004 * S, 1, 2.5);
  const inlayMesh = markNamedPart(makeMesh('rack_wood_inlay', inlayGeo, matWood));
  inlayMesh.position.set(0, L.platformH + 0.004 * S, 0.02 * S);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // 2. Side Base Skids, Foot Caps, 4 Uprights & Gusset Plates
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.012 * S, L.beamH, L.rackD, 0.010 * S, 2, L.smooth));
  const footCapGeo = makeRoundedBox(L.postW + 0.028 * S, L.beamH + 0.010 * S, 0.044 * S, 0.010 * S, 1, 2.4);
  const postH = L.rackH - L.platformH - 0.02 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012 * S, 2, L.smooth));
  const postCapGeo = makeRoundedBox(L.postW + 0.012 * S, 0.022 * S, L.postW + 0.012 * S, 0.008 * S, 1, 2.4);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.16 * S, 0.036 * S], [0.036 * S, 0.16 * S], [0, 0.16 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  const matHoleStrip = makeCanvasDecal('mat_rack_hole_strip', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) {
      const cy = 22 + i * 30;
      ctx2d.fillStyle = '#10141A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.36, cy, 8.5, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#9AA6B4';
      ctx2d.lineWidth = 2;
      ctx2d.stroke();
      if (i % 2 === 0) {
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 15px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(16 - i), w * 0.58, cy, w * 0.36);
      }
    }
  }, { width: 64, height: 512, roughness: 0.42, metalness: 0.25 });

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfX;
    const skid = markNamedPart(makeMesh(`rack_base_skid_${tagX}`, skidGeo, matFrame));
    skid.position.set(px, L.platformH + L.beamH * 0.5 - 0.006 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const pz = sz * L.postHalfZ;
      const cap = makeMesh(`rack_skid_cap_${tagX}_${tagZ}`, footCapGeo, matRubber);
      cap.position.set(px, L.platformH + L.beamH * 0.5 - 0.004 * S, sz * (L.rackD * 0.5 + 0.006 * S));
      animGroup.add(cap);

      const post = markNamedPart(makeMesh(`rack_post_${tagX}_${tagZ}`, postGeo, matFrame));
      post.position.set(px, L.platformH + 0.02 * S + postH * 0.5, pz);
      animGroup.add(post);

      const topCap = makeMesh(`rack_post_cap_${tagX}_${tagZ}`, postCapGeo, matRubber);
      topCap.position.set(px, L.rackH + 0.004 * S, pz);
      animGroup.add(topCap);

      if (sz > 0) {
        mountSurfaceDecal(`rack_index_strip_${tagX}`, post, matHoleStrip, [L.postW * 0.72, postH * 0.72], {
          face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });
      }

      const botGusset = makeMesh(`rack_gusset_bot_${tagX}_${tagZ}`, gussetGeo, matAccent);
      botGusset.position.set(px + sx * (L.postW * 0.5 + 0.002 * S), L.platformH + L.beamH - 0.012 * S, pz - sz * (L.postW * 0.5 - 0.004 * S));
      botGusset.rotation.y = sz > 0 ? Math.PI : 0;
      animGroup.add(botGusset);

      const bolt = makeMesh(`rack_bolt_top_${tagX}_${tagZ}`, boltGeo, matChrome);
      bolt.position.set(px + sx * (L.postW * 0.5 + 0.006 * S), L.rackH - L.beamH * 0.65, pz);
      animGroup.add(bolt);
    }

    // Upper side tie-beam (stepped width to prevent coplanar Z-fighting)
    const sideBeamLen = L.postHalfZ * 2 - L.postW * 0.4;
    const sideTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamT, L.beamH, sideBeamLen, 0.010 * S, 2, L.smooth));
    const sideTop = markNamedPart(makeMesh(`rack_top_side_${tagX}`, sideTopGeo, matFrame));
    sideTop.position.set(px, L.rackH - L.beamH * 0.5 - 0.03 * S, 0);
    animGroup.add(sideTop);
    sideTopGeo.dispose();
  }
  skidGeo.dispose(); footCapGeo.dispose(); postGeo.dispose(); postCapGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  // 3. Rear Lower Crossmember, Rear Upper Header & Brand Plaque
  const innerSpanX = L.postHalfX * 2 - L.postW * 0.4;
  const rearLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX, L.beamH - 0.010 * S, L.beamT, 0.010 * S, 2, L.smooth));
  const rearLow = markNamedPart(makeMesh('rack_rear_lower_beam', rearLowGeo, matFrame));
  rearLow.position.set(0, L.platformH + L.beamH * 0.5 - 0.004 * S, -L.postHalfZ);
  animGroup.add(rearLow);
  rearLowGeo.dispose();

  const rearTopGeo = makeRecessedPanel(innerSpanX, 0.14 * S, L.beamT + 0.008 * S, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const rearTop = markNamedPart(makeMesh('rack_rear_header_beam', rearTopGeo, matAccent));
  rearTop.position.set(0, L.rackH - 0.095 * S, -L.postHalfZ);
  animGroup.add(rearTop);
  rearTopGeo.dispose();

  // Rear back-face louver / structural truss panel for rich Back 3/4 detail
  const rearBackPlateGeo = makeRecessedPanel(innerSpanX * 0.76, 0.11 * S, 0.024 * S, 0.016 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const rearBackPlate = markNamedPart(makeMesh('rack_rear_service_plate', rearBackPlateGeo, matFrame));
  rearBackPlate.position.set(0, L.rackH - 0.095 * S, -L.postHalfZ - L.beamT * 0.5 - 0.008 * S);
  animGroup.add(rearBackPlate);
  rearBackPlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TITAN POWER RACK', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#E0A132';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX LOAD 500 KG · PRO SERIES', w * 0.5, h * 0.74, w - 56);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('rack_header_front_decal', rearTop, matBrandDecal, [innerSpanX * 0.68, 0.088 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('rack_header_rear_decal', rearBackPlate, matBrandDecal, [innerSpanX * 0.62, 0.072 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Integrated localized LED light strip under rear header
  const ledGeo = makeRoundedBox(innerSpanX * 0.66, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('rack_header_led_strip', ledGeo, matLed, false));
  ledStrip.position.set(0, L.rackH - 0.172 * S, -L.postHalfZ + 0.012 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  // 4. Front Top Crossbar / Multi-Grip Pull-Up Bar
  const pullupY = L.rackH - 0.055 * S;
  if (hasPullupBar) {
    makeStrutBetween('rack_pullup_bar_main', [-L.postHalfX, pullupY, L.postHalfZ], [L.postHalfX, pullupY, L.postHalfZ], 0.021 * S, matGrip, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 12
    });
    makeStrutBetween('rack_pullup_bar_fwd', [-L.postHalfX * 0.62, pullupY + 0.05 * S, L.postHalfZ + 0.14 * S], [L.postHalfX * 0.62, pullupY + 0.05 * S, L.postHalfZ + 0.14 * S], 0.019 * S, matGrip, {
      parent: animGroup, embed: 0.015 * S, radialSeg: 12
    });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`rack_pullup_arm_${tag}`, [sx * L.postHalfX, pullupY, L.postHalfZ], [sx * L.postHalfX * 0.62, pullupY + 0.05 * S, L.postHalfZ + 0.14 * S], 0.020 * S, matAccent, {
        parent: animGroup, embed: 0.02 * S, radialSeg: 10
      });
      makeStrutBetween(`rack_pullup_neutral_${tag}`, [sx * 0.20 * S, pullupY, L.postHalfZ], [sx * 0.20 * S, pullupY + 0.05 * S, L.postHalfZ + 0.14 * S], 0.017 * S, matGrip, {
        parent: animGroup, embed: 0.015 * S, radialSeg: 10
      });
    }
  } else {
    const frontTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX, L.beamH * 0.82, L.beamT * 0.88, 0.010 * S, 2, L.smooth));
    const frontTie = markNamedPart(makeMesh('rack_front_tie_beam', frontTieGeo, matFrame));
    frontTie.position.set(0, L.rackH - L.beamH * 0.5 - 0.03 * S, L.postHalfZ);
    animGroup.add(frontTie);
    frontTieGeo.dispose();
  }

  // 5. Safety Spotter Bars & Heavy-Duty J-Cups
  const spotterSpan = L.postHalfZ * 2 + L.postW * 0.25;
  const spotterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, spotterSpan, 0.009 * S, 2, L.smooth));
  const spotterPadGeo = makeRoundedBox(0.044 * S, 0.014 * S, spotterSpan - 0.14 * S, 0.005 * S, 1, 2.4);
  const jcupGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.05 * S], [0.105 * S, -0.05 * S], [0.105 * S, 0.055 * S], [0.072 * S, 0.055 * S], [0.072 * S, 0.002 * S], [0.032 * S, 0.002 * S], [0.032 * S, 0.11 * S], [0, 0.11 * S]],
    L.postW + 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const jcupPadGeo = makeRoundedBox(L.postW + 0.008 * S, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.4);
  const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.postW + 0.052 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfX;
    const spotter = markNamedPart(makeMesh(`rack_spotter_bar_${tag}`, spotterGeo, matAccent));
    spotter.position.set(px, L.spotterY, 0);
    const spotPad = makeMesh(`rack_spotter_pad_${tag}`, spotterPadGeo, matRubber);
    spotPad.position.set(px, L.spotterY + 0.030 * S, 0);
    animGroup.add(spotter, spotPad);

    const jcup = markNamedPart(makeMesh(`rack_jcup_${tag}`, jcupGeo, matAccent));
    jcup.position.set(px, L.barY, L.postHalfZ + L.postW * 0.5 - 0.010 * S);
    const jPad = makeMesh(`rack_jcup_pad_${tag}`, jcupPadGeo, matRubber);
    jPad.position.set(px, L.barY + 0.008 * S, L.postHalfZ + L.postW * 0.5 + 0.044 * S);
    const jPin = makeMesh(`rack_jcup_pin_${tag}`, pinGeo, matChrome);
    jPin.position.set(px, L.barY + 0.065 * S, L.postHalfZ);
    animGroup.add(jcup, jPad, jPin);
  }
  spotterGeo.dispose(); spotterPadGeo.dispose(); jcupGeo.dispose(); jcupPadGeo.dispose(); pinGeo.dispose();

  // 6. Olympic Barbell Resting in J-Cups
  const barCenterZ = L.postHalfZ + L.postW * 0.5 + 0.044 * S;
  const barCenterY = L.barY + 0.015 * S + L.rBar;
  const barProfile = [
    [0, -L.barHalfLen],
    [L.rSleeve * 0.92, -L.barHalfLen],
    [L.rSleeve, -L.barHalfLen + 0.012 * S],
    [L.rSleeve, -L.sleeveStart - 0.032 * S],
    [L.rCollar, -L.sleeveStart - 0.032 * S],
    [L.rCollar, -L.sleeveStart],
    [L.rBar, -L.sleeveStart],
    [L.rBar, L.sleeveStart],
    [L.rCollar, L.sleeveStart],
    [L.rCollar, L.sleeveStart + 0.032 * S],
    [L.rSleeve, L.sleeveStart + 0.032 * S],
    [L.rSleeve, L.barHalfLen - 0.012 * S],
    [L.rSleeve * 0.92, L.barHalfLen],
    [0, L.barHalfLen]
  ];
  const barGeo = makeLatheProfile(barProfile, 14);
  barGeo.rotateZ(-Math.PI * 0.5);
  const barMesh = markNamedPart(makeMesh('rack_olympic_barbell', barGeo, matChrome));
  barMesh.position.set(0, barCenterY, barCenterZ);
  animGroup.add(barMesh);
  barGeo.dispose();

  // Knurled grip sleeves on barbell shaft
  const knurlGeo = makeLatheProfile([[0, -0.18 * S], [L.rBar + 0.0025 * S, -0.18 * S], [L.rBar + 0.0025 * S, 0.18 * S], [0, 0.18 * S]], 12);
  knurlGeo.rotateZ(-Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knurl = makeMesh(`rack_bar_knurl_${sx > 0 ? 'l' : 'r'}`, knurlGeo, matGrip);
    knurl.position.set(sx * L.rackW * 0.28, barCenterY, barCenterZ);
    animGroup.add(knurl);
  }
  knurlGeo.dispose();

  // Helper geometry builder for Olympic bumper plates (watertight lathe profile)
  const plateSpecs = [
    { name: '25kg', rPlate: 0.225 * S, thick: 0.048 * S, mat: matPlateRed },
    { name: '20kg', rPlate: 0.215 * S, thick: 0.042 * S, mat: matPlateBlue },
    { name: '15kg', rPlate: 0.198 * S, thick: 0.036 * S, mat: matPlateAmber }
  ];
  const plateGeos = plateSpecs.map((ps) => {
    const ht = ps.thick * 0.5;
    const r = ps.rPlate;
    const g = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -ht],
      [r * 0.42, -ht],
      [r * 0.46, -ht * 0.76],
      [r * 0.84, -ht * 0.76],
      [r * 0.88, -ht],
      [r * 0.96, -ht],
      [r, -ht * 0.65],
      [r, ht * 0.65],
      [r * 0.96, ht],
      [r * 0.88, ht],
      [r * 0.84, ht * 0.76],
      [r * 0.46, ht * 0.76],
      [r * 0.42, ht],
      [0, ht]
    ], 18));
    g.rotateZ(-Math.PI * 0.5);
    return g;
  });

  const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rCollar * 1.12, -0.022 * S], [L.rCollar * 1.16, -0.012 * S],
    [L.rCollar * 1.16, 0.012 * S], [L.rCollar * 1.12, 0.022 * S], [0, 0.022 * S]
  ], 12));
  clampGeo.rotateZ(-Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    let curX = L.sleeveStart + 0.042 * S;
    for (let i = 0; i < plateLoadTier; i++) {
      const ps = plateSpecs[i];
      const pMesh = markNamedPart(makeMesh(`rack_bar_plate_${tag}_${ps.name}`, plateGeos[i], ps.mat));
      pMesh.position.set(sx * (curX + ps.thick * 0.5), barCenterY, barCenterZ);
      animGroup.add(pMesh);
      curX += ps.thick + 0.008 * S;
    }
    const lockClamp = makeMesh(`rack_bar_clamp_${tag}`, clampGeo, matAccent);
    lockClamp.position.set(sx * (curX + 0.024 * S), barCenterY, barCenterZ);
    animGroup.add(lockClamp);
  }
  clampGeo.dispose();

  // 7. Rear Weight-Plate Storage Horns & Spare Plates + Asymmetric Rear Accessories
  const hornLen = 0.24 * S;
  const rHorn = 0.024 * S;
  const hornGeo = makeLatheProfile([
    [0, 0], [rHorn * 1.65, 0], [rHorn * 1.65, 0.024 * S], [rHorn, 0.024 * S],
    [rHorn, hornLen - 0.012 * S], [rHorn * 0.82, hornLen], [0, hornLen]
  ], 12);
  hornGeo.rotateZ(-Math.PI * 0.5);

  const hornHeights = [0.42 * S, 0.92 * S];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hornBaseX = sx * (L.postHalfX + L.postW * 0.5 - 0.008 * S);
    for (const [hi, hy] of hornHeights.entries()) {
      const horn = markNamedPart(makeMesh(`rack_weight_horn_${tag}_${hi + 1}`, hornGeo, matChrome));
      horn.position.set(hornBaseX, hy, -L.postHalfZ);
      if (sx < 0) horn.rotation.y = Math.PI;
      animGroup.add(horn);

      if (plateLoadTier > 0) {
        const spareCount = Math.min(2, plateLoadTier);
        let hx = 0.036 * S;
        for (let pi = 0; pi < spareCount; pi++) {
          const specIdx = Math.min(plateSpecs.length - 1, hi + pi);
          const ps = plateSpecs[specIdx];
          const sp = makeMesh(`rack_stored_plate_${tag}_${hi + 1}_${pi + 1}`, plateGeos[specIdx], ps.mat);
          sp.position.set(hornBaseX + sx * (hx + ps.thick * 0.5), hy, -L.postHalfZ);
          animGroup.add(sp);
          hx += ps.thick + 0.008 * S;
        }
      }
    }
  }
  hornGeo.dispose();
  for (const pg of plateGeos) pg.dispose();

  // Asymmetric rear-right vertical barbell holder tube + rear-left accessory hook
  const tubeGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.24 * S], [0.034 * S, 0.24 * S],
    [0.034 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const barTube = markNamedPart(makeMesh('rack_rear_bar_holder', tubeGeo, matFrame));
  barTube.position.set(-L.postHalfX - 0.088 * S, L.platformH + 0.004 * S, -L.postHalfZ - 0.04 * S);
  animGroup.add(barTube);
  tubeGeo.dispose();

  makeStrutBetween('rack_rear_holder_brace', [-L.postHalfX, L.platformH + 0.08 * S, -L.postHalfZ], [-L.postHalfX - 0.088 * S, L.platformH + 0.08 * S, -L.postHalfZ - 0.04 * S], 0.016 * S, matAccent, {
    parent: animGroup, embed: 0.015 * S
  });

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.5));
  const towelHook = markNamedPart(makeMesh('rack_rear_accessory_hook', hookGeo, matAccent));
  towelHook.position.set(L.postHalfX + L.postW * 0.5 + 0.026 * S, 1.48 * S, -L.postHalfZ);
  animGroup.add(towelHook);
  hookGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, barCenterY, barCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, pullupY + 0.04 * S, L.postHalfZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.platformH + 0.010 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(platformMesh, {
    name: 'col_rack_platform',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_rack_cage',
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