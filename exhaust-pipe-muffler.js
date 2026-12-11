// Asset: exhaust_pipe_muffler | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Performance exhaust pipe & muffler assembly with articulated cutout valve lever, optional heat shield & dual tips.
// Rig: hinge_mechanism (lever_pivot) | Alignment: bottom-only | PBR: brushed metal, rubber isolators, localized ember glow.

export const meta = {
  id: 'exhaust_pipe_muffler',
  name: 'Exhaust Pipe Muffler',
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
  affordances: ['placeable_floor', 'interactive_lever', 'modular_pipe_part', 'customizable_colorway'],
  sceneTags: ['exhaust', 'muffler', 'automotive', 'garage', 'workshop', 'mechanical', 'metal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    pipe_inlet: 'Front-left 3-bolt exhaust manifold inlet port for connecting header pipes',
    exhaust_fx: 'Rear-right tailpipe exit port for exhaust smoke, heat haze, or backfire VFX',
    top_stack: 'Top center of muffler canister or heat shield for stacking small garage tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_titanium',
      options: ['brushed_titanium', 'chrome_street', 'weathered_iron']
    },
    canisterLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.84,
      step: 0.02
    },
    hasHeatShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDualTips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    valveOpen: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Titanium Dual-Tip Sport',
      values: { colorway: 'brushed_titanium', canisterLength: 0.62, hasHeatShield: true, hasDualTips: true, valveOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Single-Tip',
      values: { colorway: 'weathered_iron', canisterLength: 0.46, hasHeatShield: false, hasDualTips: false, valveOpen: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Chrome Twin-Cannon',
      values: { colorway: 'chrome_street', canisterLength: 0.84, hasHeatShield: true, hasDualTips: true, valveOpen: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Hot Afterglow Open-Valve',
      values: { colorway: 'brushed_titanium', canisterLength: 0.68, hasHeatShield: true, hasDualTips: true, valveOpen: 0.9, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Street Dual-Exit',
      values: { colorway: 'chrome_street', canisterLength: 0.56, hasHeatShield: false, hasDualTips: true, valveOpen: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'turbocharger_assembly',
    'automotive_floor_jack',
    'mechanic_socket_wrench_set',
    'workshop_oil_drain_pan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_titanium', 'chrome_street', 'weathered_iron'], 'brushed_titanium');
  const canisterLength = clamp(options.canisterLength, 0.46, 0.84, 0.62);
  const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
  const hasDualTips = options.hasDualTips !== undefined ? Boolean(options.hasDualTips) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, canisterLength, hasHeatShield, hasDualTips, valveOpen, nightMode, scale: scaleVal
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
    brushed_titanium: { body: '#A9B6C4', pipe: '#C6D1DC', iron: '#3A414A', burnt: '#4B6FA8', rubber: '#26292E', grip: '#D94336', ember: '#FF6B1A' },
    chrome_street:    { body: '#D4DCE5', pipe: '#E4EAF0', iron: '#434B56', burnt: '#6476B8', rubber: '#22252A', grip: '#E89B2D', ember: '#FF8C24' },
    weathered_iron:   { body: '#737B84', pipe: '#8C7A68', iron: '#34383F', burnt: '#7E5E48', rubber: '#2A2B2E', grip: '#C93B4B', ember: '#FF5418' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_titanium;

  const S = scaleVal;
  const canL = canisterLength * S;
  const halfCan = canL * 0.5;
  const rCanY = 0.112 * S;
  const rCanZ = 0.146 * S;
  const cradleH = 0.068 * S;
  const centerY = cradleH + rCanY;
  const rPipe = 0.044 * S;
  const inletLen = 0.34 * S;
  const outletLen = 0.28 * S;
  const inletEndX = -halfCan - inletLen;
  const outletEndX = halfCan + outletLen;
  const tipOffsetZ = hasDualTips ? 0.066 * S : 0;
  const rTip = hasDualTips ? 0.046 * S : 0.062 * S;
  const valveX = -halfCan - 0.095 * S;
  const valveY = centerY + 0.025 * S;
  const valveZ = rPipe + 0.048 * S;

  const L = strictLayout({
    S, canL, halfCan, rCanY, rCanZ, cradleH, centerY, rPipe,
    inletLen, outletLen, inletEndX, outletEndX, tipOffsetZ, rTip,
    valveX, valveY, valveZ, hasHeatShield, hasDualTips
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_muffler_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.28,
    weathering: colorway === 'weathered_iron' ? 'subtle' : 'none'
  });
  const matPipe = makeMat('mat_muffler_pipe', 'secondary_trim', {
    color: pal.pipe, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matIron = makeMat('mat_muffler_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', normalScale: 0.35
  });
  const matBurnt = makeMat('mat_muffler_burnt', 'secondary_trim', {
    color: pal.burnt, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_muffler_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matSoot = makeMat('mat_muffler_soot', 'stone_mineral', {
    color: '#1C1E22', roughness: 0.92, metalness: 0.02
  });
  const matGrip = makeMat('mat_muffler_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.40
  });
  const matEmber = makeMat('mat_muffler_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.16, metalness: 0.12,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_titanium;
    if (matByName.mat_muffler_body) matByName.mat_muffler_body.color.set(p.body);
    if (matByName.mat_muffler_pipe) matByName.mat_muffler_pipe.color.set(p.pipe);
    if (matByName.mat_muffler_iron) matByName.mat_muffler_iron.color.set(p.iron);
    if (matByName.mat_muffler_burnt) matByName.mat_muffler_burnt.color.set(p.burnt);
    if (matByName.mat_muffler_rubber) matByName.mat_muffler_rubber.color.set(p.rubber);
    if (matByName.mat_muffler_grip) matByName.mat_muffler_grip.color.set(p.grip);
    if (matByName.mat_muffler_ember) {
      matByName.mat_muffler_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_muffler_ember, p.ember, 0.12);
      setNightEmissive(matByName.mat_muffler_ember, p.ember, 1.45);
    }
  });

  // 1. Primary Oval Muffler Canister (Watertight Lathe scaled to oval cross-section along X)
  const canProfile = [
    [0, -L.halfCan],
    [0.72, -L.halfCan],
    [0.92, -L.halfCan + 0.014 * S],
    [1.04, -L.halfCan + 0.022 * S],
    [1.04, -L.halfCan + 0.044 * S],
    [0.98, -L.halfCan + 0.052 * S],
    [1.0, 0],
    [0.98, L.halfCan - 0.052 * S],
    [1.04, L.halfCan - 0.044 * S],
    [1.04, L.halfCan - 0.022 * S],
    [0.92, L.halfCan - 0.014 * S],
    [0.72, L.halfCan],
    [0, L.halfCan]
  ];
  const canisterGeo = makeLatheProfile(canProfile, lodSeg(24, 16), [L.rCanY, 1, L.rCanZ], 34);
  const canisterMesh = markNamedPart(makeMesh('muffler_canister', canisterGeo, matBody));
  canisterMesh.rotation.z = -Math.PI * 0.5;
  canisterMesh.position.set(0, L.centerY, 0);
  animGroup.add(canisterMesh);
  canisterGeo.dispose();

  // Branded Stamped Spec Plate Decal on front-upper canister face
  const matSpecDecal = makeCanvasDecal('mat_muffler_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D3DF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF7';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TURBO-FLOW EX-01', w * 0.5, h * 0.48, w - 34);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('TI-SPEC · 94dB MAX', w * 0.5, h * 0.78, w - 34);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('muffler_spec_plate', canisterMesh, matSpecDecal, [0.19 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Twin Structural Mounting Clamp Bands + Tension Ears + Floor Cradles
  const bandW = 0.044 * S;
  const bandProfile = [
    [0.99, -bandW * 0.5],
    [1.085, -bandW * 0.5],
    [1.10, -bandW * 0.35],
    [1.10, bandW * 0.35],
    [1.085, bandW * 0.5],
    [0.99, bandW * 0.5]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, lodSeg(22, 16), [L.rCanY, 1, L.rCanZ], 32));
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.056 * S, 6);
  const cradleFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, L.rCanZ * 1.56, 0.008 * S, 2, smoothVal));
  const cradleBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.cradleH + 0.018 * S, L.rCanZ * 1.24, 0.012 * S, 2, smoothVal));
  const hangerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.036 * S, 0.010 * S, 2, smoothVal));

  const bandXs = [-L.halfCan * 0.54, L.halfCan * 0.54];
  for (const [idx, bx] of bandXs.entries()) {
    const tag = idx === 0 ? 'l' : 'r';
    const band = markNamedPart(makeMesh(`muffler_clamp_${tag}`, bandGeo, matIron));
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(bx, L.centerY, 0);
    animGroup.add(band);

    // Top pinch ears & tension bolt
    const ear = makeMesh(`muffler_clamp_ear_${tag}`, earGeo, matIron);
    ear.position.set(bx, L.centerY + L.rCanY + 0.018 * S, 0);
    animGroup.add(ear);

    const tBolt = makeMesh(`muffler_clamp_bolt_${tag}`, boltGeo, matPipe);
    tBolt.rotation.x = Math.PI * 0.5;
    tBolt.position.set(bx, L.centerY + L.rCanY + 0.024 * S, 0);
    animGroup.add(tBolt);

    // Floor-resting rubber-shod workshop cradle (strictly grounded at y = 0)
    const foot = markNamedPart(makeMesh(`muffler_cradle_foot_${tag}`, cradleFootGeo, matRubber));
    foot.position.set(bx, 0.014 * S, 0);
    animGroup.add(foot);

    const cradleBlock = makeMesh(`muffler_cradle_saddle_${tag}`, cradleBlockGeo, matIron);
    cradleBlock.position.set(bx, (L.cradleH + 0.018 * S) * 0.5 + 0.012 * S, 0);
    animGroup.add(cradleBlock);

    // Rear (-Z) steel hanger rod + rubber isolator bushing for rich back_34 silhouette
    const hangerPts = [
      [bx, L.centerY + 0.012 * S, -L.rCanZ + 0.015 * S],
      [bx, L.centerY + 0.026 * S, -L.rCanZ - 0.048 * S],
      [bx, L.centerY + 0.068 * S, -L.rCanZ - 0.056 * S]
    ];
    const rodGeo = makeTaperedTube(hangerPts, 0.009 * S, lodSeg(10, 6), 8, { capEnds: true });
    const rod = makeMesh(`muffler_hanger_rod_${tag}`, rodGeo, matPipe);
    animGroup.add(rod);
    rodGeo.dispose();

    const iso = makeMesh(`muffler_hanger_isolator_${tag}`, hangerBlockGeo, matRubber);
    iso.position.set(bx, L.centerY + 0.068 * S, -L.rCanZ - 0.058 * S);
    animGroup.add(iso);
  }
  bandGeo.dispose(); earGeo.dispose(); boltGeo.dispose();
  cradleFootGeo.dispose(); cradleBlockGeo.dispose(); hangerBlockGeo.dispose();

  // 3. Optional Perforated Upper Heat Shield (Structure Knob: hasHeatShield)
  if (L.hasHeatShield) {
    const shieldHalfL = L.halfCan * 0.80;
    const arcPts = [];
    const arcSteps = 9;
    const rShieldY = L.rCanY + 0.024 * S;
    const rShieldZ = L.rCanZ + 0.024 * S;
    const shieldThick = 0.010 * S;
    for (let i = 0; i <= arcSteps; i++) {
      const a = -Math.PI * 0.36 + (i / arcSteps) * (Math.PI * 0.72);
      arcPts.push([Math.cos(a) * rShieldY, Math.sin(a) * rShieldZ]);
    }
    for (let i = arcSteps; i >= 0; i--) {
      const a = -Math.PI * 0.36 + (i / arcSteps) * (Math.PI * 0.72);
      arcPts.push([Math.cos(a) * (rShieldY + shieldThick), Math.sin(a) * (rShieldZ + shieldThick)]);
    }
    const shieldGeo = bakeConvexEdgeHighlight(makeLoftSurface(
      [[-shieldHalfL, L.centerY, 0], [0, L.centerY, 0], [shieldHalfL, L.centerY, 0]],
      [
        { t: 0, profile: arcPts, scaleX: 1, scaleY: 1 },
        { t: 0.5, profile: arcPts, scaleX: 1, scaleY: 1 },
        { t: 1, profile: arcPts, scaleX: 1, scaleY: 1 }
      ],
      { tubularSeg: lodSeg(10, 6), radialSeg: arcPts.length, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    ));
    const shieldMesh = markNamedPart(makeMesh('muffler_heat_shield', shieldGeo, matPipe));
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    // Raised cooling louver ribs on top of heat shield
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldHalfL * 1.48, 0.012 * S, 0.016 * S, 0.004 * S, 1, smoothVal));
    for (const [rIdx, rz] of [-0.048 * S, 0, 0.048 * S].entries()) {
      const a = Math.asin(Math.max(-0.85, Math.min(0.85, rz / rShieldZ)));
      const ry = L.centerY + Math.cos(a) * (rShieldY + shieldThick + 0.003 * S);
      const rib = makeMesh(`muffler_shield_rib_${rIdx + 1}`, ribGeo, matIron);
      rib.position.set(0, ry, rz);
      rib.rotation.x = a;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4 Standoff pillars + domed fastener bolts bridging canister to heat shield
    const capBoltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * shieldHalfL * 0.72;
        const ang = sz * 0.62;
        const pIn = [px, L.centerY + Math.cos(ang) * (L.rCanY - 0.012 * S), Math.sin(ang) * (L.rCanZ - 0.012 * S)];
        const pOut = [px, L.centerY + Math.cos(ang) * (rShieldY + shieldThick * 0.5), Math.sin(ang) * (rShieldZ + shieldThick * 0.5)];
        makeStrutBetween(`muffler_shield_post_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, pIn, pOut, 0.009 * S, matIron, {
          embed: 0.006 * S, radialSeg: 8, parent: animGroup
        });
        const capBolt = makeMesh(`muffler_shield_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, capBoltGeo, matIron);
        capBolt.position.set(px, L.centerY + Math.cos(ang) * (rShieldY + shieldThick + 0.004 * S), Math.sin(ang) * (rShieldZ + shieldThick + 0.004 * S));
        animGroup.add(capBolt);
      }
    }
    capBoltGeo.dispose();
  }

  // 4. Inlet Header Pipe, Braided Flex Coupler, O2 Sensor & 3-Bolt Triangular Flange (-X)
  const inletPts = [
    [-L.halfCan + 0.032 * S, L.centerY, 0],
    [-L.halfCan - L.inletLen * 0.34, L.centerY, 0.010 * S],
    [-L.halfCan - L.inletLen * 0.68, L.centerY + 0.008 * S, -0.012 * S],
    [L.inletEndX, L.centerY + 0.012 * S, -0.016 * S]
  ];
  const inletGeo = makeTaperedTube(inletPts, L.rPipe, lodSeg(14, 10), lodSeg(14, 10), { capEnds: true });
  const inletMesh = markNamedPart(makeMesh('muffler_inlet_pipe', inletGeo, matPipe));
  animGroup.add(inletMesh);
  inletGeo.dispose();

  // Corrugated Stainless Flex Coupler around inlet mid-section
  const flexLen = 0.115 * S;
  const flexPairs = [[L.rPipe * 0.96, -flexLen * 0.5]];
  const rings = 6;
  for (let i = 0; i < rings; i++) {
    const y0 = -flexLen * 0.44 + (i / rings) * (flexLen * 0.88);
    const yMid = y0 + (flexLen * 0.88) / (rings * 2);
    flexPairs.push([L.rPipe * 1.24, y0]);
    flexPairs.push([L.rPipe * 1.10, yMid]);
  }
  flexPairs.push([L.rPipe * 1.24, flexLen * 0.44], [L.rPipe * 0.96, flexLen * 0.5]);
  const flexGeo = makeLatheProfile(flexPairs, lodSeg(18, 12), null, 38);
  const flexMesh = markNamedPart(makeMesh('muffler_flex_coupler', flexGeo, matIron));
  flexMesh.rotation.z = -Math.PI * 0.5;
  flexMesh.position.set(-L.halfCan - L.inletLen * 0.58, L.centerY + 0.005 * S, -0.006 * S);
  animGroup.add(flexMesh);
  flexGeo.dispose();

  // 3-Bolt Triangular Exhaust Manifold Flange at inlet end
  const rFlange = L.rPipe * 2.15;
  const flangePts2D = [];
  for (let i = 0; i < 3; i++) {
    const a = Math.PI * 0.5 + (i * Math.PI * 2) / 3;
    flangePts2D.push([Math.cos(a) * rFlange, Math.sin(a) * rFlange]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts2D, 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 1
  }));
  const flangeMesh = markNamedPart(makeMesh('muffler_inlet_flange', flangeGeo, matIron));
  flangeMesh.position.set(L.inletEndX + 0.006 * S, L.centerY + 0.012 * S, -0.016 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // Inner dark inlet bore + 3 flange mounting studs
  const inletBoreGeo = new THREE.CylinderGeometry(L.rPipe * 0.78, L.rPipe * 0.78, 0.014 * S, lodSeg(14, 10));
  const inletBore = makeMesh('muffler_inlet_bore', inletBoreGeo, matSoot, false);
  inletBore.rotation.z = Math.PI * 0.5;
  inletBore.position.set(L.inletEndX - 0.004 * S, L.centerY + 0.012 * S, -0.016 * S);
  animGroup.add(inletBore);
  inletBoreGeo.dispose();

  const studGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 6);
  for (let i = 0; i < 3; i++) {
    const a = Math.PI * 0.5 + (i * Math.PI * 2) / 3;
    const stud = makeMesh(`muffler_flange_stud_${i + 1}`, studGeo, matPipe);
    stud.rotation.z = Math.PI * 0.5;
    stud.position.set(
      L.inletEndX + 0.002 * S,
      L.centerY + 0.012 * S + Math.sin(a) * rFlange * 0.66,
      -0.016 * S + Math.cos(a) * rFlange * 0.66
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // O2 Sensor Boss + Probe on top of inlet pipe
  const o2Geo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.014 * S, 0.026 * S],
    [0.014 * S, 0.056 * S], [0.010 * S, 0.064 * S], [0, 0.064 * S]
  ], 8, null, 35);
  const o2Sensor = makeMesh('muffler_o2_sensor', o2Geo, matIron);
  o2Sensor.position.set(-L.halfCan - 0.055 * S, L.centerY + L.rPipe * 0.75, 0.012 * S);
  o2Sensor.rotation.x = 0.28;
  animGroup.add(o2Sensor);
  o2Geo.dispose();

  // 5. Interactive Active Exhaust Cutout Valve & Hinged Lever (hinge_mechanism: lever_pivot)
  const valveHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.058 * S, 0.012 * S, 2, smoothVal));
  const valveHousing = markNamedPart(makeMesh('muffler_valve_housing', valveHousingGeo, matIron));
  valveHousing.position.set(L.valveX, L.valveY, L.valveZ - 0.022 * S);
  animGroup.add(valveHousing);
  valveHousingGeo.dispose();

  // Vacuum diaphragm pod mounted above valve housing
  const podGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.010 * S], [0.032 * S, 0.026 * S],
    [0.024 * S, 0.036 * S], [0.010 * S, 0.040 * S], [0, 0.040 * S]
  ], lodSeg(14, 10), null, 34);
  const podMesh = makeMesh('muffler_valve_actuator', podGeo, matBody);
  podMesh.position.set(L.valveX, L.valveY + 0.048 * S, L.valveZ - 0.018 * S);
  animGroup.add(podMesh);
  podGeo.dispose();

  makeStrutBetween('muffler_valve_pushrod',
    [L.valveX, L.valveY + 0.052 * S, L.valveZ - 0.016 * S],
    [L.valveX, L.valveY + 0.012 * S, L.valveZ - 0.016 * S],
    0.006 * S, matPipe, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  // Localized valve status indicator bezel (glows in nightMode)
  const indicatorGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 10);
  const indicator = makeMesh('muffler_valve_led', indicatorGeo, matEmber, false);
  indicator.rotation.x = Math.PI * 0.5;
  indicator.position.set(L.valveX - 0.018 * S, L.valveY + 0.018 * S, L.valveZ + 0.004 * S);
  animGroup.add(indicator);
  indicatorGeo.dispose();

  // Zeroed Rest-Pose lever_pivot + preview offset group
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-valveOpen * 1.15, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 10);
  const leverHub = makeMesh('muffler_valve_hub', leverHubGeo, matPipe);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.095 * S, 0.018 * S, 0.004 * S, 1, smoothVal));
  const leverArm = markNamedPart(makeMesh('muffler_valve_arm', leverArmGeo, matPipe));
  leverArm.position.set(0, 0.048 * S, 0.008 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, smoothVal));
  const leverGrip = markNamedPart(makeMesh('muffler_valve_grip', gripGeo, matGrip));
  leverGrip.position.set(0, 0.098 * S, 0.010 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 6. Outlet Y-Splitter & Single/Dual Burnt-Titanium Tailpipe Tips (+X) (Structure Knob: hasDualTips)
  const tipOffsets = L.hasDualTips ? [-L.tipOffsetZ, L.tipOffsetZ] : [0];

  if (L.hasDualTips) {
    const splitterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.rPipe * 2.15, L.tipOffsetZ * 2 + L.rTip * 1.65, 0.022 * S, 2, smoothVal));
    const splitter = markNamedPart(makeMesh('muffler_y_splitter', splitterGeo, matBody));
    splitter.position.set(L.halfCan + 0.026 * S, L.centerY, 0);
    animGroup.add(splitter);
    splitterGeo.dispose();
  }

  // Rolled-lip burnt-titanium tip profile (lathe rotated -90 deg Z so +Y -> +X)
  const tipLen = 0.145 * S;
  const tipProfile = [
    [L.rTip * 0.84, 0],
    [L.rTip * 1.04, 0.012 * S],
    [L.rTip * 1.06, tipLen - 0.018 * S],
    [L.rTip * 1.00, tipLen],
    [L.rTip * 0.84, tipLen],
    [L.rTip * 0.80, tipLen - 0.016 * S],
    [L.rTip * 0.78, 0.024 * S],
    [0, 0.024 * S]
  ];
  const tipGeo = makeLatheProfile(tipProfile, lodSeg(20, 14), null, 34);
  const sootCoreGeo = new THREE.CylinderGeometry(L.rTip * 0.74, L.rTip * 0.74, tipLen * 0.65, lodSeg(16, 12));
  const emberRingGeo = new THREE.TorusGeometry(L.rTip * 0.56, 0.008 * S, 8, lodSeg(16, 12));

  for (const [tIdx, tz] of tipOffsets.entries()) {
    const tSuffix = L.hasDualTips ? (tIdx === 0 ? '_l' : '_r') : '';
    const neckPts = [
      [L.halfCan - 0.022 * S, L.centerY, tz * 0.35],
      [L.halfCan + L.outletLen * 0.32, L.centerY, tz],
      [L.outletEndX - tipLen + 0.018 * S, L.centerY + 0.006 * S, tz]
    ];
    const neckGeo = makeTaperedTube(neckPts, L.hasDualTips ? L.rPipe * 0.88 : L.rPipe * 1.06, lodSeg(10, 6), lodSeg(12, 10), { capEnds: true });
    const neckMesh = makeMesh(`muffler_outlet_neck${tSuffix}`, neckGeo, matPipe);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const tipMesh = markNamedPart(makeMesh(`muffler_exhaust_tip${tSuffix}`, tipGeo, matBurnt));
    tipMesh.rotation.z = -Math.PI * 0.5;
    tipMesh.position.set(L.outletEndX - tipLen, L.centerY + 0.006 * S, tz);
    animGroup.add(tipMesh);

    const sootMesh = makeMesh(`muffler_tip_soot${tSuffix}`, sootCoreGeo, matSoot, false);
    sootMesh.rotation.z = -Math.PI * 0.5;
    sootMesh.position.set(L.outletEndX - tipLen * 0.64, L.centerY + 0.006 * S, tz);
    animGroup.add(sootMesh);

    const emberRing = makeMesh(`muffler_tip_ember${tSuffix}`, emberRingGeo, matEmber, false);
    emberRing.rotation.y = Math.PI * 0.5;
    emberRing.position.set(L.outletEndX - tipLen * 0.38, L.centerY + 0.006 * S, tz);
    animGroup.add(emberRing);
  }
  tipGeo.dispose(); sootCoreGeo.dispose(); emberRingGeo.dispose();

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('pipe_inlet', animGroup, [L.inletEndX, L.centerY + 0.012 * S, -0.016 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('exhaust_fx', animGroup, [L.outletEndX, L.centerY + 0.006 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.rCanY + (L.hasHeatShield ? 0.038 * S : 0.006 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_exhaust_muffler',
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