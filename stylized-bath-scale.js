// Asset: stylized_bath_scale | Pack: interior | OpenPoly3D V1.0 Recipe
// Vinyl-chibi analog bathroom scale with spring-loaded platform, sweeping dial needle, and knurled zero-knob.
// Rig: static_diorama with articulated platform_pivot (prismatic Y), dial_needle_pivot (rotary Y), zero_knob_pivot (rotary Z).

export const meta = {
  id: 'stylized_bath_scale',
  name: 'Stylized Bath Scale',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_gauge', 'customizable_colorway'],
  sceneTags: ['bathroom', 'scale', 'interior', 'wellness', 'analog', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the spring-loaded weighing platform for props or foot placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_mint',
      options: ['vintage_mint', 'nordic_bamboo', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasSideHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    loadRatio: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Mint Spa Scale',
      values: { colorway: 'vintage_mint', accentColor: '', platformWidth: 0.34, hasSideHandles: true, loadRatio: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Scale',
      values: { colorway: 'nordic_bamboo', accentColor: '', platformWidth: 0.28, hasSideHandles: false, loadRatio: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Obsidian Pro (Loaded)',
      values: { colorway: 'obsidian_pro', accentColor: '', platformWidth: 0.42, hasSideHandles: true, loadRatio: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backlit Night Readout',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', platformWidth: 0.36, hasSideHandles: true, loadRatio: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Spa Deck',
      values: { colorway: 'nordic_bamboo', accentColor: '#FF9E2C', platformWidth: 0.38, hasSideHandles: false, loadRatio: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bathroom_vanity_mirror',
    'wooden_bath_mat',
    'ceramic_soap_dispenser',
    'folded_spa_towel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_mint', 'nordic_bamboo', 'obsidian_pro'], 'vintage_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformWidth = clamp(options.platformWidth, 0.28, 0.42, 0.34);
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const loadRatio = clamp(options.loadRatio, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformWidth, hasSideHandles, loadRatio, nightMode, scale: scaleVal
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
    vintage_mint: {
      body: '#88C9BA',
      chassis: '#DCE6E3',
      pad: '#3F4B4E',
      metal: '#C8D3DC',
      accent: '#E04F5F',
      glow: '#FFF2A6'
    },
    nordic_bamboo: {
      body: '#C99E67',
      chassis: '#E8DFD1',
      pad: '#4A3B2C',
      metal: '#D4A24C',
      accent: '#C93B4B',
      glow: '#FF9E2C'
    },
    obsidian_pro: {
      body: '#323842',
      chassis: '#22262E',
      pad: '#1A1E24',
      metal: '#B8C4D0',
      accent: '#00E5FF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_mint;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckW = platformWidth * S;
  const deckD = (platformWidth * 0.98) * S;
  const footH = 0.014 * S;
  const chassisW = deckW * 0.88;
  const chassisH = 0.030 * S;
  const chassisD = deckD * 0.86;
  const deckH = 0.024 * S;
  const springGap = 0.012 * S;
  const springTravel = 0.009 * S;
  const platformRestY = footH + chassisH + springGap;
  const rDial = Math.min(deckW, deckD) * 0.21;
  const dialZ = deckD * 0.5 - rDial * 1.12;
  const dialHoodH = 0.018 * S;
  const rFoot = 0.022 * S;
  const rKnob = 0.016 * S;
  const smoothness = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, deckW, deckD, footH, chassisW, chassisH, chassisD,
    deckH, springGap, springTravel, platformRestY,
    rDial, dialZ, dialHoodH, rFoot, rKnob, smoothness,
    hasSideHandles, loadRatio
  });

  const isBamboo = colorway === 'nordic_bamboo';
  const matDeck = makeMat('mat_scale_deck', isBamboo ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isBamboo ? 0.68 : 0.40,
    metalness: isBamboo ? 0.02 : 0.06,
    clearcoat: isBamboo ? 0.15 : 0.45,
    clearcoatRoughness: 0.24
  });
  const matChassis = makeMat('mat_scale_chassis', 'secondary_trim', {
    color: pal.chassis,
    roughness: 0.48,
    metalness: 0.08
  });
  const matPad = makeMat('mat_scale_pad', 'secondary_trim', {
    color: pal.pad,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scale_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_scale_dark_metal', 'metal_hardware', {
    color: '#343B44',
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matNeedle = makeMat('mat_scale_needle', 'cloth_accent', {
    color: accentHex,
    roughness: 0.34,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_scale_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.47;

    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C9C2B4';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#56A846';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx2d.stroke();

    const totalTicks = 24;
    for (let i = 0; i <= totalTicks; i++) {
      const frac = i / totalTicks;
      const ang = (Math.PI * 0.78) + frac * (Math.PI * 1.44);
      const isMajor = i % 4 === 0;
      const rIn = r * (isMajor ? 0.68 : 0.78);
      const rOut = r * 0.89;
      ctx2d.strokeStyle = isMajor ? '#222831' : '#6A727E';
      ctx2d.lineWidth = isMajor ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();

      if (isMajor) {
        const val = String(i * 5);
        const rTxt = r * 0.53;
        ctx2d.fillStyle = '#1E242B';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(val, cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt, 56);
      }
    }

    ctx2d.fillStyle = '#4B5563';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KG / LB', cx, cy + r * 0.34, r * 0.9);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_mint;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_deck) matByName.mat_scale_deck.color.set(p.body);
    if (matByName.mat_scale_chassis) matByName.mat_scale_chassis.color.set(p.chassis);
    if (matByName.mat_scale_pad) matByName.mat_scale_pad.color.set(p.pad);
    if (matByName.mat_scale_metal) matByName.mat_scale_metal.color.set(p.metal);
    if (matByName.mat_scale_needle) matByName.mat_scale_needle.color.set(aHex);
    if (matByName.mat_scale_led) {
      matByName.mat_scale_led.color.set(gHex);
      setDayEmissive(matByName.mat_scale_led, gHex, 0.22);
      setNightEmissive(matByName.mat_scale_led, gHex, 1.45);
    }
    if (matByName.mat_scale_dial_decal) {
      setDayEmissive(matByName.mat_scale_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_scale_dial_decal, gHex, 0.55);
    }
  });

  // 1. Lower Chassis & 4 Non-Slip Leveling Feet
  const chassisGeo = makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.012 * S, {
    segments: 2, smoothness: L.smoothness, taper: 1.04
  });
  const chassisMesh = markNamedPart(makeMesh('scale_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.55],
    [L.rFoot * 0.88, L.footH * 0.55],
    [L.rFoot * 0.84, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.chassisW * 0.5 - 0.042 * S);
      const fz = sz * (L.chassisD * 0.5 - 0.042 * S);
      const foot = makeMesh(`scale_foot_${tag}`, footGeo, matPad);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`scale_foot_collar_${tag}`, footCollarGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);

      makeStrutBetween(
        `scale_load_post_${tag}`,
        [fx * 0.90, L.footH + L.chassisH - 0.006 * S, fz * 0.90],
        [fx * 0.90, L.platformRestY + 0.008 * S, fz * 0.90],
        0.011 * S,
        matDarkMetal,
        { parent: animGroup, embed: 0.006 * S }
      );
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Rear Service Bay, Unit Switch & Knurled Zero-Adjust Thumbwheel (Back 3/4 Polish)
  const rearBayW = L.chassisW * 0.42;
  const rearBayH = L.chassisH * 0.68;
  const rearBayD = 0.016 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, rearBayD, 0.006 * S, 0.008 * S, 0.003 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('scale_rear_bay', rearBayGeo, matDarkMetal));
  rearBay.position.set(0, L.footH + L.chassisH * 0.5, -L.chassisD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBayW * 0.72, rearBayH * 0.72, 0.007 * S, 0.002 * S, 1, 2.6));
  const rearCover = makeMesh('scale_rear_cover', rearCoverGeo, matMetal);
  rearCover.position.set(-rearBayW * 0.10, L.footH + L.chassisH * 0.5, -L.chassisD * 0.5 - 0.006 * S);
  animGroup.add(rearCover);
  rearCoverGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [idx, sx] of [-1, 1].entries()) {
    const screw = makeMesh(`scale_rear_screw_${idx + 1}`, screwGeo, matDarkMetal);
    screw.position.set(-rearBayW * 0.10 + sx * (rearBayW * 0.28), L.footH + L.chassisH * 0.5, -L.chassisD * 0.5 - 0.0095 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const unitSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const unitSwitch = makeMesh('scale_unit_switch', unitSwitchGeo, matNeedle);
  unitSwitch.position.set(rearBayW * 0.34, L.footH + L.chassisH * 0.5, -L.chassisD * 0.5 - 0.007 * S);
  animGroup.add(unitSwitch);
  unitSwitchGeo.dispose();

  const zeroKnobPivot = markNamedPart(mountPivotAtLocal('zero_knob_pivot', animGroup, [0, L.footH + L.chassisH * 0.52, L.chassisD * 0.5 + 0.005 * S], {
    role: 'calibration_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const knobPts = makeCogPoints(14, L.rKnob, L.rKnob * 0.84, 0.48);
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knobPts, 0.014 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }));
  const zeroKnob = makeMesh('scale_zero_knob', knobGeo, matMetal);
  zeroKnob.position.set(0, 0, 0.004 * S);
  zeroKnobPivot.add(zeroKnob);
  knobGeo.dispose();

  // 3. Spring-Loaded Weighing Platform (Prismatic Y Slide)
  const platformPivot = markNamedPart(mountPivotAtLocal('platform_pivot', animGroup, [0, L.platformRestY, 0], {
    role: 'weighing_platform',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.springTravel, 0] },
    defaultOpenRatio: loadRatio
  }));
  const platformOffset = makeOffsetGroup(platformPivot, 'platform_load_offset', {
    pos: [0, -loadRatio * L.springTravel, 0]
  });

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.012 * S, {
    segments: 3, smoothness: L.smoothness
  });
  const deckMesh = markNamedPart(makeMesh('scale_platform', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckH * 0.5, 0);
  platformOffset.add(deckMesh);
  deckGeo.dispose();

  const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.012 * S, L.deckH * 0.42, L.deckD + 0.012 * S, 0.009 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const trimMesh = markNamedPart(makeMesh('scale_platform_trim', trimGeo, matMetal));
  trimMesh.position.set(0, L.deckH * 0.34, 0);
  platformOffset.add(trimMesh);
  trimGeo.dispose();

  // 4. Sculpted Anti-Slip Footpads & Traction Ribs
  const padW = L.deckW * 0.36;
  const padD = L.deckD * 0.58;
  const padH = 0.007 * S;
  const padGeo = makeRoundedBox(padW, padH, padD, 0.006 * S, { segments: 2, smoothness: 2.4 });
  const ribGeo = makeRoundedBox(padW * 0.78, 0.0035 * S, 0.010 * S, 0.002 * S, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.deckW * 0.25);
    const pz = -L.deckD * 0.12;
    const pad = markNamedPart(makeMesh(`scale_grip_pad_${tag}`, padGeo, matPad));
    pad.position.set(px, L.deckH + padH * 0.5 - 0.001 * S, pz);
    platformOffset.add(pad);

    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rz = pz + (rIdx - 1) * (padD * 0.28);
      const rib = makeMesh(`scale_grip_rib_${tag}_${rIdx + 1}`, ribGeo, matDarkMetal);
      rib.position.set(px, L.deckH + padH + 0.001 * S, rz);
      platformOffset.add(rib);
    }
  }
  padGeo.dispose();
  ribGeo.dispose();

  // 5. Optional Side Carry Handles (Structure Knob)
  if (L.hasSideHandles) {
    const railHalfZ = L.deckD * 0.24;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rxBase = sgn * (L.deckW * 0.5 + 0.002 * S);
      const rxOut = sgn * (L.deckW * 0.5 + 0.022 * S);
      const ry = L.deckH * 0.52;
      const railGeo = makeTaperedTube([
        [rxBase, ry, -railHalfZ],
        [rxOut, ry, -railHalfZ * 0.88],
        [rxOut, ry, railHalfZ * 0.88],
        [rxBase, ry, railHalfZ]
      ], 0.0065 * S, 12, 8);
      const rail = markNamedPart(makeMesh(`scale_side_rail_${tag}`, railGeo, matMetal));
      platformOffset.add(rail);
      railGeo.dispose();

      for (const [bIdx, sz] of [-1, 1].entries()) {
        const brk = makeMesh(`scale_rail_bracket_${tag}_${bIdx + 1}`, bracketGeo, matDarkMetal);
        brk.position.set(rxBase, ry, sz * railHalfZ);
        platformOffset.add(brk);
      }
    }
    bracketGeo.dispose();
  }

  // 6. Raised Analog Dial Bezel, Decal Face, Rotating Needle & Domed Glass Lens
  const dialBaseY = L.deckH - 0.003 * S;
  const dialHoodGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.18, 0],
    [L.rDial * 1.12, L.dialHoodH * 0.65],
    [L.rDial * 1.02, L.dialHoodH],
    [0, L.dialHoodH]
  ], 24);
  const dialHood = markNamedPart(makeMesh('scale_dial_hood', dialHoodGeo, matChassis));
  dialHood.position.set(0, dialBaseY, L.dialZ);
  platformOffset.add(dialHood);
  dialHoodGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.90, L.dialHoodH - 0.002 * S],
    [L.rDial * 1.08, L.dialHoodH - 0.002 * S],
    [L.rDial * 1.04, L.dialHoodH + 0.010 * S],
    [L.rDial * 0.92, L.dialHoodH + 0.010 * S],
    [L.rDial * 0.90, L.dialHoodH - 0.002 * S]
  ], 24));
  const dialBezel = markNamedPart(makeMesh('scale_dial_bezel', bezelGeo, matMetal));
  dialBezel.position.set(0, dialBaseY, L.dialZ);
  platformOffset.add(dialBezel);
  bezelGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.92, 0],
    [L.rDial * 0.92, 0.004 * S],
    [0, 0.004 * S]
  ], 24);
  const dialPlate = makeMesh('scale_dial_backing', dialPlateGeo, matChassis);
  dialPlate.position.set(0, dialBaseY + L.dialHoodH - 0.001 * S, L.dialZ);
  platformOffset.add(dialPlate);
  dialPlateGeo.dispose();

  const decalDiam = L.rDial * 1.72;
  mountSurfaceDecal('scale_dial_face_decal', dialPlate, matDialDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: platformOffset
  });

  const needlePivotY = dialBaseY + L.dialHoodH + 0.0055 * S;
  const needlePivot = markNamedPart(mountPivotAtLocal('dial_needle_pivot', platformOffset, [0, needlePivotY, L.dialZ], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-140, 140] },
    defaultOpenRatio: loadRatio
  }));
  const startAngleY = 2.25;
  const sweepAngleY = -loadRatio * 4.50;
  const needleOffset = makeOffsetGroup(needlePivot, 'dial_needle_offset', {
    rot: [0, startAngleY + sweepAngleY, 0]
  });

  const needleGeo = makeBeveledExtrude([
    [-0.0045 * S, -L.rDial * 0.16],
    [0.0045 * S, -L.rDial * 0.16],
    [0.0018 * S, L.rDial * 0.72],
    [0, L.rDial * 0.78],
    [-0.0018 * S, L.rDial * 0.72]
  ], 0.0025 * S, 0.0006 * S, { axis: 'y', bevelSegments: 1 });
  const needleMesh = markNamedPart(makeMesh('scale_dial_needle', needleGeo, matNeedle));
  needleMesh.position.set(0, 0.0015 * S, 0);
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const rNeedleCap = L.rDial * 0.13;
  const needleCapGeo = makeLatheProfile([
    [0, 0],
    [rNeedleCap, 0],
    [rNeedleCap * 0.85, 0.0045 * S],
    [0, 0.006 * S]
  ], 12);
  const needleCap = makeMesh('scale_needle_cap', needleCapGeo, matMetal);
  needleCap.position.set(0, 0.001 * S, 0);
  needleOffset.add(needleCap);
  needleCapGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0.011 * S],
    [L.rDial * 0.45, 0.0095 * S],
    [L.rDial * 0.82, 0.0055 * S],
    [L.rDial * 0.94, 0.001 * S],
    [L.rDial * 0.94, 0],
    [0, 0.009 * S]
  ], 24);
  const dialGlass = markNamedPart(makeMesh('scale_dial_glass', glassGeo, matGlass, false));
  dialGlass.position.set(0, dialBaseY + L.dialHoodH + 0.004 * S, L.dialZ);
  platformOffset.add(dialGlass);
  glassGeo.dispose();

  const ledGeo = makeRoundedBox(0.038 * S, 0.005 * S, 0.007 * S, 0.002 * S, 1, 2.5);
  const statusLed = markNamedPart(makeMesh('scale_status_led', ledGeo, matLed, false));
  statusLed.position.set(0, L.deckH * 0.56, L.deckD * 0.5 + 0.004 * S);
  platformOffset.add(statusLed);
  ledGeo.dispose();

  // 7. Socket & Analytical Collider
  addSocket('top_stack', platformOffset, [0, L.deckH + padH, -L.deckD * 0.10], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bath_scale',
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