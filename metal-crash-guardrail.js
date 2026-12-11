// Asset: metal_crash_guardrail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m highway W-beam crash barrier with I-beam posts, blockouts, curb & delineators

export const meta = {
  id: 'metal_crash_guardrail',
  name: 'Metal Crash Guardrail',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'crash_barrier', 'roadside_safety', 'customizable_colorway'],
  sceneTags: ['guardrail', 'barrier', 'highway', 'metal', 'fence', 'roadside', 'safety', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular guardrail splice mating port (-X)',
    snap_right: 'Right 2.0m modular guardrail splice mating port (+X)',
    top_mount: 'Center top rail mount for warning beacons or roadside props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'highway_hazard', 'weathered_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.08
    },
    beamTiers: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasReflectorPosts: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasConcreteCurb: {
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
      label: 'Highway W-Beam Guardrail',
      values: {
        colorway: 'galvanized_steel',
        accentColor: '',
        railHeight: 0.88,
        beamTiers: 1,
        hasReflectorPosts: true,
        hasConcreteCurb: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Rural Rail',
      values: {
        colorway: 'weathered_industrial',
        accentColor: '',
        railHeight: 0.72,
        beamTiers: 1,
        hasReflectorPosts: false,
        hasConcreteCurb: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Dual-Tier Barrier',
      values: {
        colorway: 'highway_hazard',
        accentColor: '',
        railHeight: 1.12,
        beamTiers: 2,
        hasReflectorPosts: true,
        hasConcreteCurb: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Highway Delineator',
      values: {
        colorway: 'galvanized_steel',
        accentColor: '#FF9E2C',
        railHeight: 0.96,
        beamTiers: 1,
        hasReflectorPosts: true,
        hasConcreteCurb: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Industrial Double Rail',
      values: {
        colorway: 'weathered_industrial',
        accentColor: '#00E5FF',
        railHeight: 1.04,
        beamTiers: 2,
        hasReflectorPosts: false,
        hasConcreteCurb: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'modular_chainlink_fence',
    'highway_overhead_gantry_sign',
    'roadside_warning_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'highway_hazard', 'weathered_industrial'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railHeight = clamp(options.railHeight, 0.72, 1.12, 0.88);
  const beamTiers = clampInt(options.beamTiers, 1, 2, 1);
  const hasReflectorPosts = options.hasReflectorPosts !== undefined ? Boolean(options.hasReflectorPosts) : true;
  const hasConcreteCurb = options.hasConcreteCurb !== undefined ? Boolean(options.hasConcreteCurb) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, railHeight, beamTiers, hasReflectorPosts, hasConcreteCurb, nightMode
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
    galvanized_steel: {
      steel: '#B6C2CE',
      post: '#4C5562',
      hardware: '#D4A24C',
      curb: '#868E98',
      rubber: '#2C3138',
      glow: '#FF9E2C',
      stripeA: '#F2B83B',
      stripeB: '#262B33'
    },
    highway_hazard: {
      steel: '#E5B236',
      post: '#363D47',
      hardware: '#B8C4D0',
      curb: '#7A828E',
      rubber: '#242930',
      glow: '#FF4D3B',
      stripeA: '#F2F5F8',
      stripeB: '#C93B4B'
    },
    weathered_industrial: {
      steel: '#8B96A2',
      post: '#3E434B',
      hardware: '#B8894A',
      curb: '#6E747C',
      rubber: '#2A2D33',
      glow: '#00E5FF',
      stripeA: '#E5A93B',
      stripeB: '#2F353E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const curbH = hasConcreteCurb ? 0.13 : 0.0;
  const curbD = 0.34;
  const postBaseY = curbH;
  const postH = railHeight - postBaseY;
  const beamH = beamTiers === 2 ? 0.23 : 0.30;
  const upperBeamY = railHeight - beamH * 0.5 - 0.03;
  const lowerBeamY = beamTiers === 2 ? Math.max(postBaseY + beamH * 0.5 + 0.055, upperBeamY - beamH - 0.045) : upperBeamY;
  const postX = 0.64;
  const postZ = -0.075;
  const beamZ = 0.078;
  const totalH = railHeight + (hasReflectorPosts ? 0.22 : 0.04);

  const L = strictLayout({
    spanW: 2.0,
    railHeight,
    beamTiers,
    curbH,
    curbD,
    postBaseY,
    postH,
    beamH,
    upperBeamY,
    lowerBeamY,
    postX,
    postZ,
    beamZ,
    totalH,
    topSocketY: railHeight + (hasReflectorPosts ? 0.11 : 0.02),
    rBolt: 0.013,
    rNut: 0.014,
    rDome: 0.032
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matSteel = makeMat('mat_rail_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    aoYRange: [0, L.totalH]
  });
  const matPost = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.post,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    aoYRange: [0, L.totalH]
  });
  const matHardware = makeMat('mat_bolt_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCurb = makeMat('mat_curb_concrete', 'stone_mineral', {
    color: pal.curb,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    aoYRange: [0, Math.max(0.14, L.curbH)]
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_reflector_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.post);
    if (matByName.mat_bolt_hardware) matByName.mat_bolt_hardware.color.set(p.hardware);
    if (matByName.mat_curb_concrete) matByName.mat_curb_concrete.color.set(p.curb);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_reflector_glow) {
      matByName.mat_reflector_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reflector_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_reflector_glow, gHex, 1.45);
    }
  });

  // 1. Optional 2.000m flush cast-concrete anchor curb
  if (hasConcreteCurb) {
    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.012, {
      segments: 1, smoothness: smooth, flatAxes: ['x']
    });
    const curbMesh = markNamedPart(makeMesh('guardrail_concrete_curb', curbGeo, matCurb));
    curbMesh.position.set(0, L.curbH * 0.5, -0.045);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const lipGeo = makeRoundedBox(L.spanW - 0.016, 0.022, L.curbD - 0.04, 0.008, 1, smooth);
    const lipMesh = makeMesh('guardrail_curb_lip', lipGeo, matCurb);
    lipMesh.position.set(0, L.curbH + 0.004, -0.045);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    const jointGeo = makeRoundedBox(0.016, L.curbH + 0.008, L.curbD + 0.008, 0.003, 1, 2.2);
    for (const [ji, jx] of [[1, -0.50], [2, 0.50]]) {
      const joint = makeMesh(`guardrail_curb_joint_${ji}`, jointGeo, matRubber);
      joint.position.set(jx, L.curbH * 0.5, -0.045);
      animGroup.add(joint);
    }
    jointGeo.dispose();
  }

  // 2. Sculpted W-beam corrugated profile (flat un-beveled x = ±1.000m mating faces)
  const bh = L.beamH * 0.5;
  const wThick = 0.022;
  const wBeamPts = [
    [-0.014, -bh],
    [0.018, -bh * 0.92],
    [0.064, -bh * 0.62],
    [0.064, -bh * 0.34],
    [0.008, -bh * 0.12],
    [0.008, bh * 0.12],
    [0.064, bh * 0.34],
    [0.064, bh * 0.62],
    [0.018, bh * 0.92],
    [-0.014, bh],
    [-0.014 - wThick, bh * 0.95],
    [0.018 - wThick, bh * 0.87],
    [0.064 - wThick, bh * 0.59],
    [0.064 - wThick, bh * 0.36],
    [0.008 - wThick, bh * 0.12],
    [0.008 - wThick, -bh * 0.12],
    [0.064 - wThick, -bh * 0.36],
    [0.064 - wThick, -bh * 0.59],
    [0.018 - wThick, -bh * 0.87],
    [-0.014 - wThick, -bh * 0.95]
  ];

  const beamGeo = makeBeveledExtrude(wBeamPts, L.spanW, 0.0, {
    axis: 'x',
    bevelDepth: 0.0,
    bevelSegments: 1,
    smoothBevel: false,
    creaseDeg: 35
  });
  const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.beamH * 0.42, 0.018, 0.005, 1, 2.6));
  const endTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.beamH * 0.36, 0.016, 0.004, 1, 2.6));
  const boltHeadGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  boltHeadGeo.scale(1.0, 1.0, 0.55);
  const hexNutGeo = new THREE.CylinderGeometry(L.rNut, L.rNut, 0.018, 6);
  hexNutGeo.rotateX(Math.PI * 0.5);

  const tierYs = beamTiers === 2 ? [L.lowerBeamY, L.upperBeamY] : [L.upperBeamY];
  for (let ti = 0; ti < tierYs.length; ti++) {
    const ty = tierYs[ti];
    const tLabel = ti === 0 ? 'main' : 'upper';
    const railMesh = markNamedPart(makeMesh(`guardrail_wbeam_${tLabel}`, beamGeo, matSteel));
    railMesh.position.set(0, ty, L.beamZ);
    animGroup.add(railMesh);

    const spliceFront = makeMesh(`guardrail_splice_${tLabel}`, spliceGeo, matPost);
    spliceFront.position.set(0, ty, L.beamZ + 0.014);
    animGroup.add(spliceFront);

    const spliceBack = makeMesh(`guardrail_splice_back_${tLabel}`, spliceGeo, matPost);
    spliceBack.position.set(0, ty, L.beamZ - 0.022);
    animGroup.add(spliceBack);

    for (const bx of [-0.044, 0.044]) {
      for (const byOff of [-0.028, 0.028]) {
        const bHead = makeMesh(`guardrail_splice_bolt_${tLabel}_${bx > 0 ? 'l' : 'r'}_${byOff > 0 ? 't' : 'b'}`, boltHeadGeo, matHardware);
        bHead.position.set(bx, ty + byOff, L.beamZ + 0.024);
        animGroup.add(bHead);
      }
    }

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const tie = makeMesh(`guardrail_end_tie_${tLabel}_${side}`, endTieGeo, matPost);
      tie.position.set(sgn * 0.915, ty, L.beamZ + 0.013);
      animGroup.add(tie);

      const tieBolt = makeMesh(`guardrail_end_bolt_${tLabel}_${side}`, boltHeadGeo, matHardware);
      tieBolt.position.set(sgn * 0.915, ty, L.beamZ + 0.022);
      animGroup.add(tieBolt);
    }
  }
  beamGeo.dispose();
  spliceGeo.dispose();
  endTieGeo.dispose();

  // 3. Sculpted H/I-beam support posts, baseplates, gussets, blockouts & rear braces
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.postH, 0.022, 0.005, 1, 2.6));
  const webGeo = makeRoundedBox(0.026, L.postH - 0.008, 0.088, 0.004, 1, 2.4);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.124, 0.018, 0.132, 0.005, 1, 2.6));
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.024, 0.22, 0.006, 1, 2.6));
  const anchorNutGeo = new THREE.CylinderGeometry(L.rNut, L.rNut, 0.022, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045, 0], [0.045, 0], [-0.045, 0.085]],
    0.014, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const blockoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.beamH * 0.72, 0.115, 0.008, 1, 2.6));
  const padGeo = makeRoundedBox(0.122, L.beamH * 0.44, 0.018, 0.004, 1, 2.2);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;
    const postCenterY = L.postBaseY + L.postH * 0.5;

    const flangeF = markNamedPart(makeMesh(`post_flange_f_${tag}`, flangeGeo, matPost));
    flangeF.position.set(px, postCenterY, L.postZ + 0.044);
    const flangeB = makeMesh(`post_flange_b_${tag}`, flangeGeo, matPost);
    flangeB.position.set(px, postCenterY, L.postZ - 0.044);
    const web = makeMesh(`post_web_${tag}`, webGeo, matPost);
    web.position.set(px, postCenterY, L.postZ);
    const cap = makeMesh(`post_cap_${tag}`, capGeo, matPost);
    cap.position.set(px, L.railHeight + 0.008, L.postZ);
    animGroup.add(flangeF, flangeB, web, cap);

    const basePlate = markNamedPart(makeMesh(`post_baseplate_${tag}`, basePlateGeo, matPost));
    basePlate.position.set(px, L.postBaseY + 0.012, L.postZ);
    animGroup.add(basePlate);

    for (const gx of [-1, 1]) {
      const gusset = makeMesh(`post_gusset_${tag}_${gx > 0 ? 'l' : 'r'}`, gussetGeo, matPost);
      gusset.position.set(px + gx * 0.056, L.postBaseY + 0.022, L.postZ);
      if (gx < 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }

    for (const ax of [-0.078, 0.078]) {
      for (const az of [-0.078, 0.078]) {
        const nut = makeMesh(`post_anchor_${tag}_${ax > 0 ? 'l' : 'r'}_${az > 0 ? 'f' : 'b'}`, anchorNutGeo, matHardware);
        nut.position.set(px + ax, L.postBaseY + 0.030, L.postZ + az);
        animGroup.add(nut);
      }
    }

    // Diagonal rear structural tension brace for back_34 silhouette richness
    makeStrutBetween(
      `post_rear_brace_${tag}`,
      [px, L.postBaseY + 0.04, L.postZ - 0.095],
      [px, L.upperBeamY - 0.04, L.postZ - 0.032],
      [0.015, 0.013],
      matPost,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );

    // Offset spacer blockouts + elastomeric damper pads + through-bolts per beam tier
    for (let ti = 0; ti < tierYs.length; ti++) {
      const ty = tierYs[ti];
      const tLabel = ti === 0 ? 'main' : 'upper';
      const blockout = markNamedPart(makeMesh(`post_blockout_${tLabel}_${tag}`, blockoutGeo, matPost));
      blockout.position.set(px, ty, (L.postZ + L.beamZ) * 0.5 + 0.010);
      animGroup.add(blockout);

      const damperPad = makeMesh(`post_damper_pad_${tLabel}_${tag}`, padGeo, matRubber);
      damperPad.position.set(px, ty, L.beamZ - 0.026);
      animGroup.add(damperPad);

      const frontBolt = makeMesh(`post_rail_bolt_${tLabel}_${tag}`, boltHeadGeo, matHardware);
      frontBolt.position.set(px, ty, L.beamZ + 0.014);
      const rearNut = makeMesh(`post_rail_nut_${tLabel}_${tag}`, hexNutGeo, matHardware);
      rearNut.position.set(px, ty, L.postZ - 0.062);
      animGroup.add(frontBolt, rearNut);
    }
  }
  flangeGeo.dispose();
  webGeo.dispose();
  capGeo.dispose();
  basePlateGeo.dispose();
  anchorNutGeo.dispose();
  gussetGeo.dispose();
  blockoutGeo.dispose();
  padGeo.dispose();
  boltHeadGeo.dispose();
  hexNutGeo.dispose();

  // 4. High-visibility front hazard chevron placard + canvas decal
  const placardW = 0.34;
  const placardH = Math.min(0.115, L.beamH * 0.44);
  const placardMesh = markNamedPart(makeMesh(
    'guardrail_hazard_placard',
    bakeConvexEdgeHighlight(makeRoundedBox(placardW, placardH, 0.016, 0.004, 1, 2.5)),
    matPost
  ));
  placardMesh.position.set(0, L.upperBeamY, L.beamZ + 0.072);
  animGroup.add(placardMesh);

  const matHazardDecal = makeCanvasDecal('mat_guardrail_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.68);
    ctx2d.strokeStyle = pal.stripeA;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.28 + 3, h * 0.16 + 3, w * 0.44 - 6, h * 0.68 - 6);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.38);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.16, transparent: false });

  mountSurfaceDecal('guardrail_hazard_decal', placardMesh, matHazardDecal, [placardW * 0.92, placardH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Optional roadside delineator reflector paddles & center solar warning beacon
  if (hasReflectorPosts) {
    const bootGeo = makeRoundedBox(0.056, 0.042, 0.056, 0.008, 1, 2.5);
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.165, 0.024, 0.006, 1, 2.5));
    const lensGeo = makeRoundedBox(0.048, 0.088, 0.012, 0.004, 1, 2.4);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.postX;

      const boot = makeMesh(`delineator_boot_${tag}`, bootGeo, matRubber);
      boot.position.set(px, L.railHeight + 0.032, L.postZ);
      const paddle = markNamedPart(makeMesh(`delineator_paddle_${tag}`, paddleGeo, matPost));
      paddle.position.set(px, L.railHeight + 0.128, L.postZ);
      const lensF = makeMesh(`delineator_lens_f_${tag}`, lensGeo, matGlow, false);
      lensF.position.set(px, L.railHeight + 0.140, L.postZ + 0.012);
      const lensB = makeMesh(`delineator_lens_b_${tag}`, lensGeo, matGlow, false);
      lensB.position.set(px, L.railHeight + 0.140, L.postZ - 0.012);
      animGroup.add(boot, paddle, lensF, lensB);
    }
    bootGeo.dispose();
    paddleGeo.dispose();
    lensGeo.dispose();

    // Center solar-charged warning beacon mounted cleanly on top of upper W-beam
    const beaconBase = markNamedPart(makeMesh(
      'guardrail_beacon_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.046, 0.078, 0.008, 1, 2.6)),
      matPost
    ));
    beaconBase.position.set(0, L.upperBeamY + L.beamH * 0.5 + 0.018, L.beamZ + 0.012);
    const beaconDome = markNamedPart(makeMesh(
      'guardrail_beacon_dome',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDome, 1))),
      matGlow,
      false
    ));
    beaconDome.scale.set(1.15, 0.85, 0.95);
    beaconDome.position.set(0, L.upperBeamY + L.beamH * 0.5 + 0.056, L.beamZ + 0.012);
    animGroup.add(beaconBase, beaconDome);
  }

  // 6. Modular 2.0m snap sockets & analytical physics collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_mount', animGroup, [0, L.topSocketY, L.beamZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_guardrail_main',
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