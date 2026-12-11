// Asset: wooden_compost_tumbler | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow Stave Drum + Hinged Hatch + Crank

export const meta = {
  id: 'wooden_compost_tumbler',
  name: 'Wooden Compost Tumbler',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'garden', 'farm', 'compost', 'wood', 'outdoor', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow wooden tumbler drum for organic scraps or finished compost',
    top_stack: 'Top center of the hinged loading hatch for garden tools or small props',
    slot_1: 'Lower catch-tray deck beneath the drum for a harvest bucket or watering can'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_artisan',
      options: ['cedar_artisan', 'weathered_oak', 'painted_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasCatchTray: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Artisan Tumbler',
      values: { colorway: 'cedar_artisan', accentColor: '', drumWidth: 0.86, hasCatchTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Garden Tumbler',
      values: { colorway: 'weathered_oak', accentColor: '', drumWidth: 0.68, hasCatchTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Farmstead Tumbler',
      values: { colorway: 'cedar_artisan', accentColor: '', drumWidth: 1.08, hasCatchTray: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Sage Tumbler',
      values: { colorway: 'painted_sage', accentColor: '#FF9E2C', drumWidth: 0.90, hasCatchTray: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Tumbler',
      values: { colorway: 'weathered_oak', accentColor: '#56A846', drumWidth: 1.00, hasCatchTray: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'garden_hand_trowel',
    'wooden_wheelbarrow',
    'raised_herb_planter',
    'brass_watering_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_artisan', 'weathered_oak', 'painted_sage'], 'cedar_artisan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumWidth = clamp(options.drumWidth, 0.68, 1.08, 0.86);
  const hasCatchTray = options.hasCatchTray !== undefined ? Boolean(options.hasCatchTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumWidth, hasCatchTray, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_artisan: {
      slat: '#A26A3E', frame: '#6B4527', iron: '#3A414A', brass: '#D4A24C',
      soil: '#463322', foliage: '#56A846', bucket: '#8C98A4', glow: '#FF9E2C'
    },
    weathered_oak: {
      slat: '#877562', frame: '#524030', iron: '#2F3540', brass: '#BE9148',
      soil: '#3B2D20', foliage: '#4C8A4B', bucket: '#7B848E', glow: '#FFB347'
    },
    painted_sage: {
      slat: '#6D8F73', frame: '#B58D62', iron: '#3E4652', brass: '#E0B054',
      soil: '#433122', foliage: '#64B552', bucket: '#9BA7B2', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_artisan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drumW = drumWidth * S;
  const rDrum = 0.275 * S;
  const staveThick = 0.026 * S;
  const staveCount = 12;
  const staveW = 2 * rDrum * Math.tan(Math.PI / staveCount) * 0.965;
  const hatchW = drumW * 0.54;
  const sideSegW = (drumW - hatchW) * 0.5;
  const skidH = 0.052 * S;
  const skidW = 0.072 * S;
  const skidD = 0.72 * S;
  const standX = drumW * 0.5 + 0.078 * S;
  const axleY = 0.68 * S;
  const rAxle = 0.022 * S;
  const trayY = skidH + 0.14 * S;
  const trayH = 0.032 * S;
  const trayTopY = trayY + trayH * 0.5;
  const hatchHingeY = Math.cos(-Math.PI / 6) * (rDrum + staveThick * 0.5);
  const hatchHingeZ = Math.sin(-Math.PI / 6) * (rDrum + staveThick * 0.5);
  const hatchD = 2 * Math.sin(Math.PI / 6) * (rDrum + staveThick * 0.5);
  const hatchTopLocalY = (rDrum + staveThick * 0.5) - hatchHingeY;
  const rDial = 0.056 * S;
  const rLantern = 0.044 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, drumW, rDrum, staveThick, staveCount, staveW, hatchW, sideSegW,
    skidH, skidW, skidD, standX, axleY, rAxle, trayY, trayH, trayTopY,
    hatchHingeY, hatchHingeZ, hatchD, hatchTopLocalY, rDial, rLantern, smooth,
    hasCatchTray
  });

  const matSlat = makeMat('mat_tumbler_slat', 'wood_natural', {
    color: pal.slat, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_tumbler_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_tumbler_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tumbler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_compost_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'cork'
  });
  const matFoliage = makeMat('mat_compost_scraps', 'cloth_accent', {
    color: pal.foliage, roughness: 0.62, metalness: 0.02
  });
  const matBucket = makeMat('mat_harvest_bucket', 'secondary_trim', {
    color: pal.bucket, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.22, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_artisan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tumbler_slat) matByName.mat_tumbler_slat.color.set(p.slat);
    if (matByName.mat_tumbler_frame) matByName.mat_tumbler_frame.color.set(p.frame);
    if (matByName.mat_tumbler_iron) matByName.mat_tumbler_iron.color.set(p.iron);
    if (matByName.mat_tumbler_brass) matByName.mat_tumbler_brass.color.set(p.brass);
    if (matByName.mat_compost_soil) matByName.mat_compost_soil.color.set(p.soil);
    if (matByName.mat_compost_scraps) matByName.mat_compost_scraps.color.set(p.foliage);
    if (matByName.mat_harvest_bucket) matByName.mat_harvest_bucket.color.set(p.bucket);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // --- 1. Heavy Timber A-Frame Stand ---
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.011 * S, 2, L.smooth);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.6));
  const apexBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, 0.095 * S, 0.115 * S, 0.014 * S, 2, L.smooth));
  const pillowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, -0.024 * S], [0.052 * S, -0.024 * S], [0.044 * S, 0.024 * S], [0.022 * S, 0.048 * S], [-0.022 * S, 0.048 * S], [-0.044 * S, 0.024 * S]],
    0.046 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.018 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.standX;

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(xPos, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`stand_foot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(xPos, 0.012 * S, sz * (L.skidD * 0.5 - 0.036 * S));
      animGroup.add(cap);

      makeStrutBetween(
        `stand_leg_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [xPos, L.skidH * 0.85, sz * (L.skidD * 0.5 - 0.085 * S)],
        [xPos, L.axleY - 0.025 * S, sz * 0.028 * S],
        [0.032 * S, 0.028 * S],
        matFrame,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const apex = makeMesh(`stand_apex_${tag}`, apexBlockGeo, matFrame);
    apex.position.set(xPos, L.axleY - 0.022 * S, 0);
    animGroup.add(apex);

    const pillow = markNamedPart(makeMesh(`bearing_housing_${tag}`, pillowGeo, matIron));
    pillow.position.set(xPos, L.axleY + 0.012 * S, 0);
    animGroup.add(pillow);

    for (const bz of [-0.036 * S, 0.036 * S]) {
      const bolt = makeMesh(`bearing_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(xPos, L.axleY + 0.038 * S, bz);
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose(); footCapGeo.dispose(); apexBlockGeo.dispose(); pillowGeo.dispose(); boltGeo.dispose();

  const stretcherW = L.standX * 2 - L.skidW + 0.024 * S;
  const stretcherGeo = makeRoundedBox(stretcherW, 0.048 * S, 0.044 * S, 0.008 * S, 1, L.smooth);
  const frontStretcher = markNamedPart(makeMesh('stand_stretcher_front', stretcherGeo, matFrame));
  frontStretcher.position.set(0, L.trayY - 0.018 * S, L.skidD * 0.32);
  animGroup.add(frontStretcher);

  const rearStretcher = markNamedPart(makeMesh('stand_stretcher_rear', stretcherGeo, matFrame));
  rearStretcher.position.set(0, L.trayY - 0.018 * S, -L.skidD * 0.32);
  animGroup.add(rearStretcher);
  stretcherGeo.dispose();

  // Rear X-brace for back_34 visual strength
  makeStrutBetween('stand_rear_brace_a', [-L.standX + 0.02 * S, L.trayY, -L.skidD * 0.32], [L.standX - 0.02 * S, L.axleY * 0.56, -L.skidD * 0.21], 0.014 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('stand_rear_brace_b', [L.standX - 0.02 * S, L.trayY, -L.skidD * 0.32], [-L.standX + 0.02 * S, L.axleY * 0.56, -L.skidD * 0.21], 0.014 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

  // Artisan brand plaque decal on front stretcher
  const matBrandDecal = makeCanvasDecal('mat_tumbler_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2A17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.ellipse(42, h * 0.5, 16, 9, -0.5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORGANIC COMPOST', w * 0.57, h * 0.52, w * 0.68);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('tumbler_brand_plaque', frontStretcher, matBrandDecal, [0.28 * S, 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 2. Asymmetric Thermometer Gauge on Front-Right Stand Leg ---
  const gaugeMountPos = [-L.standX, L.axleY * 0.72, L.skidD * 0.16];
  makeStrutBetween('thermometer_bracket', [-L.standX, L.axleY * 0.72, L.skidD * 0.13], [gaugeMountPos[0] + 0.025 * S, gaugeMountPos[1], gaugeMountPos[2] + 0.065 * S], 0.010 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });

  const dialBezelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rDial, -0.018 * S], [L.rDial * 1.06, 0.0],
    [L.rDial * 1.02, 0.016 * S], [L.rDial * 0.88, 0.018 * S], [L.rDial * 0.86, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(18, 12));
  const dialBezel = markNamedPart(makeMesh('thermometer_bezel', dialBezelGeo, matBrass));
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(gaugeMountPos[0] + 0.028 * S, gaugeMountPos[1], gaugeMountPos[2] + 0.072 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const dialFaceGeo = new THREE.CylinderGeometry(L.rDial * 0.86, L.rDial * 0.86, 0.006 * S, lodSeg(16, 10));
  const dialFace = makeMesh('thermometer_face_backing', dialFaceGeo, matIron);
  dialFace.rotation.x = Math.PI * 0.5;
  dialFace.position.set(gaugeMountPos[0] + 0.028 * S, gaugeMountPos[1], gaugeMountPos[2] + 0.080 * S);
  animGroup.add(dialFace);
  dialFaceGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_thermometer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    const zones = [['#4A90D9', 0.78, 1.15], ['#56A846', 1.15, 1.65], ['#E05A3A', 1.65, 2.22]];
    for (const [col, a0, a1] of zones) {
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 18;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.74, a0 * Math.PI, a1 * Math.PI);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACTIVE', cx, cy + r * 0.48, r * 1.1);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.42, cy - r * 0.48);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

  mountSurfaceDecal('tumbler_thermometer_dial', dialFace, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 3. Asymmetric Brass Solar Garden Lantern on Left Apex (-X / +X balanced focal accent) ---
  const lanternX = -L.standX - 0.018 * S;
  const lanternTopY = L.axleY + 0.145 * S;
  makeStrutBetween('lantern_post', [-L.standX, L.axleY + 0.02 * S, 0], [lanternX, lanternTopY, 0], 0.011 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

  const lanternCapGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rLantern * 1.25, -0.004 * S], [L.rLantern * 0.92, 0.024 * S], [0.012 * S, 0.042 * S], [0, 0.046 * S]
  ], lodSeg(14, 10));
  const lanternCap = markNamedPart(makeMesh('solar_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY + 0.072 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.95, 0], [L.rLantern * 1.05, 0.018 * S], [0, 0.020 * S]
  ], lodSeg(14, 10));
  const lanternBase = makeMesh('solar_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.010 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.42, 0.010 * S], [L.rLantern * 0.48, 0.042 * S], [L.rLantern * 0.24, 0.064 * S], [0, 0.068 * S]
  ], lodSeg(12, 8));
  const lanternCore = makeMesh('solar_lantern_core', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(lanternX, lanternTopY + 0.006 * S, 0);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.88, 0.002 * S], [L.rLantern * 0.94, 0.040 * S], [L.rLantern * 0.86, 0.074 * S], [0, 0.076 * S]
  ], lodSeg(14, 10));
  const lanternGlass = makeMesh('solar_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY + 0.004 * S, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  // --- 4. Rotating Hollow Wooden Stave Drum (`drum_pivot`) ---
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'tumbler_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  // Central steel axle through both pillow blocks to right-side hand crank
  makeStrutBetween('tumbler_axle_shaft', [-L.standX - 0.045 * S, 0, 0], [L.standX + 0.105 * S, 0, 0], L.rAxle, matIron, { embed: 0.0, radialSeg: 10, parent: drumPivot });

  // Build 12 staves; split top 2 staves (i=0 at +15 deg, i=11 at -15 deg) around hatchW for true hollow aperture
  const fullStaveGeo = makeRoundedBox(L.drumW, L.staveThick, L.staveW, 0.006 * S, 1, L.smooth);
  const endCollarStaveGeo = makeRoundedBox(L.sideSegW, L.staveThick, L.staveW, 0.006 * S, 1, L.smooth);
  const dTheta = (Math.PI * 2) / L.staveCount;

  for (let i = 0; i < L.staveCount; i++) {
    const theta = (i + 0.5) * dTheta;
    const cy = Math.cos(theta) * L.rDrum;
    const cz = Math.sin(theta) * L.rDrum;
    const microTilt = (rand() - 0.5) * 0.025;

    if (i === 0 || i === L.staveCount - 1) {
      for (const sx of [-1, 1]) {
        const collarStave = makeMesh(`drum_collar_stave_${i}_${sx > 0 ? 'l' : 'r'}`, endCollarStaveGeo, matSlat);
        collarStave.position.set(sx * (L.hatchW * 0.5 + L.sideSegW * 0.5), cy, cz);
        collarStave.rotation.set(theta, 0, microTilt * 0.5);
        drumPivot.add(collarStave);
      }
    } else {
      const stave = makeMesh(`drum_stave_${i}`, fullStaveGeo, matSlat);
      stave.position.set(0, cy, cz);
      stave.rotation.set(theta, 0, microTilt);
      drumPivot.add(stave);
    }
  }
  fullStaveGeo.dispose(); endCollarStaveGeo.dispose();

  // Drum end-caps (watertight closed lathe discs with beveled rim & brass air-vent rosettes)
  const endCapGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rDrum * 0.98, -0.018 * S], [L.rDrum * 1.01, -0.004 * S],
    [L.rDrum * 1.01, 0.016 * S], [L.rDrum * 0.90, 0.018 * S], [L.rDrum * 0.86, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(18, 12));
  const ventRosetteGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.012 * S], [0.032 * S, 0.015 * S], [0, 0.014 * S]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = markNamedPart(makeMesh(`drum_endcap_${tag}`, endCapGeo, matFrame));
    endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endCap.position.set(sx * (L.drumW * 0.5 - 0.012 * S), 0, 0);
    drumPivot.add(endCap);

    for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
      const vent = makeMesh(`drum_vent_${tag}_${Math.round(ang * 10)}`, ventRosetteGeo, matBrass);
      vent.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      vent.position.set(sx * (L.drumW * 0.5 + 0.004 * S), Math.cos(ang) * L.rDrum * 0.54, Math.sin(ang) * L.rDrum * 0.54);
      drumPivot.add(vent);
    }
  }
  endCapGeo.dispose(); ventRosetteGeo.dispose();

  // Twin forged-iron barrel hoops (outside hatch width) + 1.5x domed brass rivets
  const rHoop = L.rDrum + L.staveThick * 0.5 + 0.007 * S;
  const hoopPts = [];
  const hoopSteps = lodSeg(20, 14);
  for (let k = 0; k < hoopSteps; k++) {
    const a = (k / hoopSteps) * Math.PI * 2;
    hoopPts.push([0, Math.cos(a) * rHoop, Math.sin(a) * rHoop]);
  }
  const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(hoopPts, 0.012 * S, hoopSteps, 6, {
    closed: true, profile: 'strap', aspect: 2.1, normalHint: [1, 0, 0]
  }));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const [hi, hx] of [[1, -(L.hatchW * 0.5 + L.sideSegW * 0.5)], [2, L.hatchW * 0.5 + L.sideSegW * 0.5]]) {
    const hoop = markNamedPart(makeMesh(`drum_hoop_${hi}`, hoopGeo, matIron));
    hoop.position.set(hx, 0, 0);
    drumPivot.add(hoop);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ra = (rIdx / 6) * Math.PI * 2 + 0.25;
      const riv = makeMesh(`drum_hoop_rivet_${hi}_${rIdx}`, rivetGeo, matBrass);
      riv.position.set(hx, Math.cos(ra) * (rHoop + 0.008 * S), Math.sin(ra) * (rHoop + 0.008 * S));
      drumPivot.add(riv);
    }
  }
  hoopGeo.dispose(); rivetGeo.dispose();

  // Interior rich compost mound + organic scraps (visible when hatch opens)
  const compostGeo = makeSmoothBlob(L.rDrum * 0.62, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2,
    scaleX: (L.drumW * 0.42) / (L.rDrum * 0.62), scaleY: 0.46, scaleZ: 0.78, seed: 19
  });
  const compostMound = markNamedPart(makeMesh('interior_compost_mound', compostGeo, matSoil));
  compostMound.position.set(0, -L.rDrum * 0.36, 0);
  drumPivot.add(compostMound);
  compostGeo.dispose();

  const scrapGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.5, scaleX: 1.4, scaleY: 0.55, scaleZ: 0.9, seed: 31 });
  for (const [si, sx, sy, sz] of [[1, -0.10, -0.05, 0.04], [2, 0.09, -0.04, -0.03], [3, -0.01, -0.03, -0.05]]) {
    const scrap = makeMesh(`compost_organic_scrap_${si}`, scrapGeo, matFoliage);
    scrap.position.set(sx * S, sy * S, sz * S);
    scrap.rotation.set(0.4 * si, 0.9 * si, 0.25 * si);
    drumPivot.add(scrap);
  }
  scrapGeo.dispose();

  // Right-side (+X) ratchet gear wheel + forged hand crank + turned wooden grip
  const gearPts = makeCogPoints(12, 0.088 * S, 0.068 * S, 0.48);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetGear = markNamedPart(makeMesh('crank_ratchet_gear', gearGeo, matIron));
  ratchetGear.position.set(L.standX + 0.048 * S, 0, 0);
  drumPivot.add(ratchetGear);
  gearGeo.dispose();

  const crankX = L.standX + 0.092 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.21 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const crankArm = markNamedPart(makeMesh('crank_arm', crankArmGeo, matIron));
  crankArm.position.set(crankX, 0.085 * S, 0);
  drumPivot.add(crankArm);
  crankArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.024 * S, 0.024 * S], [0.026 * S, 0.072 * S],
    [0.021 * S, 0.112 * S], [0.014 * S, 0.122 * S], [0, 0.124 * S]
  ], lodSeg(14, 10));
  const crankGrip = markNamedPart(makeMesh('crank_wood_grip', gripGeo, matSlat));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(crankX + 0.008 * S, 0.172 * S, 0);
  drumPivot.add(crankGrip);
  gripGeo.dispose();

  // --- 5. Hinged Loading Hatch (`lid_pivot` at upper-rear rim Z < 0) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', drumPivot, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hatchStaveGeo = makeRoundedBox(L.hatchW - 0.008 * S, L.staveThick, L.staveW, 0.006 * S, 1, L.smooth);
  for (const [hi, theta] of [[1, -Math.PI / 12], [2, Math.PI / 12]]) {
    const hStave = markNamedPart(makeMesh(`hatch_stave_${hi}`, hatchStaveGeo, matSlat));
    hStave.position.set(0, Math.cos(theta) * L.rDrum - L.hatchHingeY, Math.sin(theta) * L.rDrum - L.hatchHingeZ);
    hStave.rotation.x = theta;
    lidOffset.add(hStave);
  }
  hatchStaveGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, L.hatchD * 0.94, 0.004 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.052 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`hatch_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sx * L.hatchW * 0.32, L.hatchTopLocalY + 0.006 * S, L.hatchD * 0.5);
    lidOffset.add(strap);

    const knuckle = makeMesh(`hatch_hinge_knuckle_${tag}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.hatchW * 0.32, 0.004 * S, 0.004 * S);
    lidOffset.add(knuckle);
  }
  strapGeo.dispose(); hingeKnuckleGeo.dispose();

  // Chunky brass hatch grab handle + front toggle clasp
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hatchHandle = markNamedPart(makeMesh('hatch_grab_handle', handleBarGeo, matBrass));
  hatchHandle.position.set(0, L.hatchTopLocalY + 0.032 * S, L.hatchD * 0.72);
  lidOffset.add(hatchHandle);
  handleBarGeo.dispose();

  for (const hx of [-0.056 * S, 0.056 * S]) {
    makeStrutBetween(`hatch_handle_post_${hx > 0 ? 'l' : 'r'}`, [hx, L.hatchTopLocalY - 0.004 * S, L.hatchD * 0.72], [hx, L.hatchTopLocalY + 0.030 * S, L.hatchD * 0.72], 0.009 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: lidOffset });
  }

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.058 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hatchLatch = markNamedPart(makeMesh('hatch_front_latch', latchGeo, matBrass));
  hatchLatch.position.set(0, -0.012 * S, L.hatchD + 0.010 * S);
  lidOffset.add(hatchLatch);
  latchGeo.dispose();

  // --- 6. Optional Structure Knob: Lower Catch Tray & Harvest Bucket ---
  if (L.hasCatchTray) {
    const trayW = L.drumW * 0.94;
    const trayD = L.skidD * 0.66;
    const traySlats = 5;
    const tSlatD = (trayD / traySlats) * 0.84;
    const traySlatGeo = makeRoundedBox(trayW, L.trayH, tSlatD, 0.006 * S, 1, L.smooth);
    for (let ti = 0; ti < traySlats; ti++) {
      const tz = -trayD * 0.5 + (ti + 0.5) * (trayD / traySlats);
      const tSlat = makeMesh(`catch_tray_slat_${ti + 1}`, traySlatGeo, matSlat);
      tSlat.position.set(0, L.trayY, tz);
      animGroup.add(tSlat);
    }
    traySlatGeo.dispose();

    // Stylized galvanized harvest bucket filled with finished compost (asymmetric right-side placement)
    const bucketX = L.drumW * 0.22;
    const bucketZ = 0.02 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0], [0.082 * S, 0], [0.104 * S, 0.165 * S], [0.112 * S, 0.178 * S],
      [0.098 * S, 0.178 * S], [0.088 * S, 0.125 * S], [0, 0.125 * S]
    ], lodSeg(16, 10));
    const bucket = markNamedPart(makeMesh('harvest_compost_bucket', bucketGeo, matBucket));
    bucket.position.set(bucketX, L.trayTopY - 0.004 * S, bucketZ);
    animGroup.add(bucket);
    bucketGeo.dispose();

    const bucketSoilGeo = makeSmoothBlob(0.084 * S, { wSeg: 10, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 43 });
    const bucketSoil = makeMesh('harvest_bucket_compost', bucketSoilGeo, matSoil);
    bucketSoil.position.set(bucketX, L.trayTopY + 0.132 * S, bucketZ);
    animGroup.add(bucketSoil);
    bucketSoilGeo.dispose();

    const bailPts = [];
    for (let bi = 0; bi <= 10; bi++) {
      const ba = (bi / 10) * Math.PI;
      bailPts.push([Math.cos(ba) * 0.112 * S, Math.sin(ba) * 0.088 * S, 0]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 12, 6, { capEnds: true });
    const bucketBail = makeMesh('harvest_bucket_handle', bailGeo, matIron);
    bucketBail.position.set(bucketX, L.trayTopY + 0.164 * S, bucketZ);
    bucketBail.rotation.x = 0.42;
    animGroup.add(bucketBail);
    bailGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.axleY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchTopLocalY + 0.014 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.drumW * 0.20, L.trayTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_tumbler_stand',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.axleY * 0.5, 0],
    halfExtents: [L.standX + L.skidW * 0.6, L.axleY * 0.5, L.skidD * 0.5],
    layer: 'prop'
  });
  addAutoCollider(drumPivot, {
    name: 'col_tumbler_drum',
    type: 'box',
    parentNode: drumPivot,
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