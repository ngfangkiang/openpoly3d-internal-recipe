// Asset: contoured_wooden_hanger | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted bespoke contoured wooden suit hanger with 360-deg swivel hook, non-slip pads, trouser bar, and garment clips.

export const meta = {
  id: 'contoured_wooden_hanger',
  name: 'Contoured Wooden Hanger',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floating',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'swivel_hook', 'customizable_colorway'],
  sceneTags: ['hanger', 'wooden', 'contoured', 'boutique', 'wardrobe', 'ecommerce', 'tailor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above swivel hook for boutique price tag or product callout badge',
    pickup_center: 'Central neck yoke grip point for wardrobe rack or handheld inspection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'maple_chrome', 'ebony_rose_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shoulderSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.14,
      step: 0.04
    },
    hasTrouserBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSkirtClips: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Suit Hanger',
      values: { colorway: 'walnut_brass', accentColor: '', shoulderSpan: 0.96, hasTrouserBar: true, hasSkirtClips: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Maple Shirt Hanger',
      values: { colorway: 'maple_chrome', accentColor: '', shoulderSpan: 0.78, hasTrouserBar: false, hasSkirtClips: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Coat Hanger',
      values: { colorway: 'ebony_rose_gold', accentColor: '', shoulderSpan: 1.14, hasTrouserBar: true, hasSkirtClips: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Boutique Illuminated Hanger',
      values: { colorway: 'ebony_rose_gold', accentColor: '#FF9E2C', shoulderSpan: 1.0, hasTrouserBar: true, hasSkirtClips: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Maple Skirt Clip Hanger',
      values: { colorway: 'maple_chrome', accentColor: '#00E5FF', shoulderSpan: 0.92, hasTrouserBar: false, hasSkirtClips: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'boutique_garment_rack',
    'tailor_velvet_mannequin',
    'cedar_shoe_tree_pair',
    'wooden_valet_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'maple_chrome', 'ebony_rose_gold'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shoulderSpan = clamp(options.shoulderSpan, 0.78, 1.14, 0.96);
  const hasTrouserBar = options.hasTrouserBar !== undefined ? Boolean(options.hasTrouserBar) : true;
  const hasSkirtClips = options.hasSkirtClips !== undefined ? Boolean(options.hasSkirtClips) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, shoulderSpan, hasTrouserBar, hasSkirtClips, nightMode, scale: S
  });

  const PALETTES = {
    walnut_brass:    { wood: '#8A5630', darkWood: '#5A341C', metal: '#D4A24C', grip: '#3A322D', glow: '#FF9E2C' },
    maple_chrome:    { wood: '#C89E6B', darkWood: '#9A7042', metal: '#C4CED8', grip: '#3C424A', glow: '#00E5FF' },
    ebony_rose_gold: { wood: '#3E2E28', darkWood: '#261C18', metal: '#D69A7E', grip: '#25262B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const halfSpan = shoulderSpan * 0.5 * S;
  const yokeY = 0.08 * S;
  const dropH = 0.175 * S;
  const contourSweep = 0.115 * S;
  const yokeZ = -contourSweep * 0.55;
  const rBar = 0.0135 * S;
  const rHookWire = 0.0085 * S;
  const hookArchR = 0.056 * S;
  const hookBaseY = yokeY + 0.032 * S;
  const hookTopY = hookBaseY + 0.215 * S;

  const L = strictLayout({
    S, halfSpan, yokeY, dropH, contourSweep, yokeZ,
    rBar, rHookWire, hookArchR, hookBaseY, hookTopY
  });

  const matWood = makeMat('mat_hanger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.64, metalness: 0.02,
    hdrClearcoat: 0.32, hdrClearcoatRoughness: 0.34, weathering: 'none'
  });
  const matDarkWood = makeMat('mat_hanger_wood_dark', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'none'
  });
  const matMetal = makeMat('mat_hanger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, weathering: 'none'
  });
  const matGrip = makeMat('mat_hanger_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: 'none'
  });
  const matGlow = makeMat('mat_hanger_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hanger_wood) matByName.mat_hanger_wood.color.set(p.wood);
    if (matByName.mat_hanger_wood_dark) matByName.mat_hanger_wood_dark.color.set(p.darkWood);
    if (matByName.mat_hanger_metal) matByName.mat_hanger_metal.color.set(p.metal);
    if (matByName.mat_hanger_grip) matByName.mat_hanger_grip.color.set(p.grip);
    if (matByName.mat_hanger_glow) {
      matByName.mat_hanger_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hanger_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_hanger_glow, gHex, 1.40);
    }
  });

  const evalSpine = (u) => {
    const au = Math.abs(u);
    return [
      u * L.halfSpan,
      L.yokeY - L.dropH * Math.pow(au, 1.38),
      L.yokeZ + L.contourSweep * Math.pow(au, 1.75)
    ];
  };

  const evalHalfH = (u) => {
    const au = Math.abs(u);
    if (au > 0.94) {
      const k = (au - 0.94) / 0.06;
      return (0.022 - 0.011 * k * k) * S;
    }
    return (0.036 - 0.014 * Math.pow(au, 0.72)) * S;
  };

  const evalHalfD = (u) => {
    const au = Math.abs(u);
    if (au > 0.92) {
      const k = (au - 0.92) / 0.08;
      return (0.048 - 0.030 * k * k) * S;
    }
    const flare = Math.pow(Math.max(0, (au - 0.22) / 0.70), 1.65);
    return (0.022 + 0.026 * flare) * S;
  };

  const unitSection = [];
  const secPts = 14;
  for (let i = 0; i < secPts; i++) {
    const a = (i / secPts) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78);
    const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78);
    unitSection.push([sx, sy]);
  }

  const uSamples = [-1.0, -0.96, -0.88, -0.76, -0.60, -0.42, -0.22, -0.08, 0.0, 0.08, 0.22, 0.42, 0.60, 0.76, 0.88, 0.96, 1.0];
  const bodyPath = uSamples.map((u) => evalSpine(u));
  const bodyStations = uSamples.map((u) => ({
    t: (u + 1.0) * 0.5,
    profile: unitSection,
    scaleX: evalHalfH(u),
    scaleY: evalHalfD(u)
  }));

  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 38,
    radialSeg: 14,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('hanger_wooden_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const yokeCapGeo = makeRoundedBox(0.165 * S, 0.022 * S, 0.048 * S, 0.008 * S, 2, roleProfile.smoothness);
  const yokeCap = markNamedPart(makeMesh('hanger_yoke_cap', yokeCapGeo, matDarkWood));
  yokeCap.position.set(0, L.yokeY + 0.028 * S, L.yokeZ);
  animGroup.add(yokeCap);
  yokeCapGeo.dispose();

  const underWasherGeo = makeLatheProfile([
    [0, -0.005 * S], [0.018 * S, -0.005 * S], [0.020 * S, 0.0],
    [0.015 * S, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const underWasher = makeMesh('hanger_yoke_under_washer', underWasherGeo, matMetal);
  underWasher.position.set(0, L.yokeY - 0.036 * S, L.yokeZ);
  animGroup.add(underWasher);
  underWasherGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('hanger_front_plaque_bezel', frontPlaqueGeo, matMetal));
  frontPlaque.position.set(0, L.yokeY, L.yokeZ + 0.024 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_hanger_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7C6';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER · 01', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('hanger_front_plaque_face', frontPlaque, matPlaqueDecal, [0.124 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 0)));
  const crestGem = makeMesh('hanger_front_crest_gem', crestGemGeo, matGlow, false);
  crestGem.position.set(0, L.yokeY + 0.025 * S, L.yokeZ + 0.029 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.040 * S, 0.016 * S, 0.005 * S, 2, 2.5));
  const backPlate = markNamedPart(makeMesh('hanger_back_plate', backPlateGeo, matMetal));
  backPlate.position.set(0, L.yokeY, L.yokeZ - 0.023 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const splineGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.046 * S, 0.004 * S, 1, 2.4);
  const notchTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.056 * S, 0.006 * S, 2, 2.4));
  const tipCapGeo = makeRoundedBox(0.024 * S, 0.034 * S, 0.064 * S, 0.010 * S, 2, 2.3);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const frontRivet = makeMesh(`hanger_front_rivet_${tag}`, rivetGeo, matMetal);
    frontRivet.position.set(sx * 0.086 * S, L.yokeY, L.yokeZ + 0.023 * S);
    animGroup.add(frontRivet);

    const backRivet = makeMesh(`hanger_back_rivet_${tag}`, rivetGeo, matMetal);
    backRivet.position.set(sx * 0.044 * S, L.yokeY, L.yokeZ - 0.030 * S);
    animGroup.add(backRivet);

    const pSpline = evalSpine(sx * 0.20);
    const spline = makeMesh(`hanger_yoke_spline_${tag}`, splineGeo, matDarkWood);
    spline.position.set(pSpline[0], pSpline[1], pSpline[2]);
    spline.rotation.set(0, -sx * 0.14, -sx * 0.22);
    animGroup.add(spline);

    const pNotch = evalSpine(sx * 0.58);
    const notch = makeMesh(`hanger_notch_trim_${tag}`, notchTrimGeo, matMetal);
    notch.position.set(pNotch[0], pNotch[1] + evalHalfH(0.58) * 0.62, pNotch[2]);
    notch.rotation.set(0, -sx * 0.26, -sx * 0.34);
    animGroup.add(notch);

    const padPts = [0.68, 0.76, 0.84, 0.91].map((uAbs) => {
      const p = evalSpine(sx * uAbs);
      return [p[0], p[1] + evalHalfH(uAbs) * 0.84, p[2]];
    });
    const padGeo = makeTaperedTube(padPts, [0.009 * S, 0.011 * S, 0.011 * S, 0.008 * S], 12, 8, {
      profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
    });
    const padMesh = markNamedPart(makeMesh(`hanger_shoulder_pad_${tag}`, padGeo, matGrip));
    animGroup.add(padMesh);
    padGeo.dispose();

    const pTip = evalSpine(sx * 0.93);
    const tipCap = makeMesh(`hanger_tip_inlay_${tag}`, tipCapGeo, matDarkWood);
    tipCap.position.set(pTip[0], pTip[1], pTip[2]);
    tipCap.rotation.set(0, -sx * 0.32, -sx * 0.40);
    animGroup.add(tipCap);
  }
  rivetGeo.dispose();
  splineGeo.dispose();
  notchTrimGeo.dispose();
  tipCapGeo.dispose();

  const hookSwivelPivot = markNamedPart(mountPivotAtLocal('hook_swivel_pivot', animGroup, [0, L.hookBaseY, L.yokeZ], {
    role: 'swivel_hook',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const ferruleGeo = makeLatheProfile([
    [0, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, 0.004 * S],
    [0.018 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  hookSwivelPivot.add(markNamedPart(makeMesh('hook_ferrule_base', ferruleGeo, matMetal)));
  ferruleGeo.dispose();

  const nutGeo = makeLatheProfile([
    [0, 0.018 * S], [0.016 * S, 0.018 * S], [0.0175 * S, 0.024 * S],
    [0.0155 * S, 0.030 * S], [0.0175 * S, 0.036 * S], [0.013 * S, 0.042 * S], [0, 0.042 * S]
  ], 16);
  hookSwivelPivot.add(makeMesh('hook_knurled_nut', nutGeo, matMetal));
  nutGeo.dispose();

  const hookPts = [
    [0, 0.030 * S, 0],
    [0, 0.072 * S, 0],
    [-0.004 * S, 0.098 * S, 0],
    [-0.034 * S, 0.120 * S, 0],
    [-0.056 * S, 0.155 * S, 0],
    [-0.046 * S, 0.194 * S, 0],
    [0.0, 0.214 * S, 0],
    [0.044 * S, 0.198 * S, 0],
    [0.062 * S, 0.164 * S, 0],
    [0.056 * S, 0.132 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, L.rHookWire, 28, 10, { profile: 'round', capEnds: true });
  hookSwivelPivot.add(markNamedPart(makeMesh('hook_j_shank', hookGeo, matMetal)));
  hookGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(0.0135 * S, 10, 8);
  const finial = makeMesh('hook_ball_finial', finialGeo, matMetal);
  finial.position.set(0.056 * S, 0.132 * S, 0);
  hookSwivelPivot.add(finial);
  finialGeo.dispose();

  const barAnchor = evalSpine(0.76);
  const barHalfW = barAnchor[0];
  const barY = barAnchor[1] - 0.008 * S;
  const barZ = barAnchor[2];

  if (hasTrouserBar) {
    const barGeo = makeLatheProfile([
      [0, -barHalfW], [L.rBar, -barHalfW], [L.rBar, barHalfW], [0, barHalfW]
    ], 14);
    const barMesh = markNamedPart(makeMesh('hanger_trouser_bar', barGeo, matWood));
    barMesh.rotation.z = -Math.PI * 0.5;
    barMesh.position.set(0, barY, barZ);
    animGroup.add(barMesh);
    barGeo.dispose();

    const sleeveHalfW = barHalfW * 0.72;
    const sleevePairs = [[0, -sleeveHalfW], [L.rBar * 1.24, -sleeveHalfW]];
    const ribCount = 10;
    for (let i = 0; i <= ribCount; i++) {
      const yPos = -sleeveHalfW + (i / ribCount) * (sleeveHalfW * 2);
      const rRib = i % 2 === 0 ? L.rBar * 1.28 : L.rBar * 1.18;
      sleevePairs.push([rRib, yPos]);
    }
    sleevePairs.push([L.rBar * 1.24, sleeveHalfW], [0, sleeveHalfW]);
    const sleeveGeo = makeLatheProfile(sleevePairs, 14);
    const sleeveMesh = markNamedPart(makeMesh('hanger_trouser_sleeve', sleeveGeo, matGrip));
    sleeveMesh.rotation.z = -Math.PI * 0.5;
    sleeveMesh.position.set(0, barY, barZ);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const endSocketGeo = makeLatheProfile([
      [0, 0], [L.rBar * 1.48, 0], [L.rBar * 1.48, 0.018 * S],
      [L.rBar * 1.32, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const ringGeo = makeLatheProfile([
      [0, -0.006 * S], [L.rBar * 1.42, -0.006 * S], [L.rBar * 1.42, 0.006 * S], [0, 0.006 * S]
    ], 14);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const endSocket = makeMesh(`hanger_bar_ferrule_${tag}`, endSocketGeo, matMetal);
      endSocket.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      endSocket.position.set(sx * (barHalfW - 0.004 * S), barY, barZ);
      animGroup.add(endSocket);

      const retRing = makeMesh(`hanger_sleeve_ring_${tag}`, ringGeo, matMetal);
      retRing.rotation.z = -Math.PI * 0.5;
      retRing.position.set(sx * (sleeveHalfW + 0.004 * S), barY, barZ);
      animGroup.add(retRing);
    }
    endSocketGeo.dispose();
    ringGeo.dispose();
  }

  if (hasSkirtClips) {
    const clipJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, 0.022 * S], [0.016 * S, 0.022 * S], [0.019 * S, -0.044 * S], [-0.019 * S, -0.044 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const clipPadGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const clipCollarGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.5);
    const clipSpringGeo = makeLatheProfile([
      [0, -0.022 * S], [0.008 * S, -0.022 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      let cx;
      let cy;
      let cz;
      if (hasTrouserBar) {
        cx = sx * (L.halfSpan * 0.42);
        cy = barY;
        cz = barZ;
      } else {
        const armPt = evalSpine(sx * 0.50);
        cx = armPt[0];
        cy = armPt[1] - 0.056 * S;
        cz = armPt[2];
        makeStrutBetween(
          `hanger_clip_stem_${tag}`,
          [armPt[0], armPt[1] - 0.004 * S, armPt[2]],
          [cx, cy + 0.010 * S, cz],
          0.0075 * S, matMetal, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
        );
      }

      const collar = markNamedPart(makeMesh(`hanger_clip_collar_${tag}`, clipCollarGeo, matMetal));
      collar.position.set(cx, cy, cz);
      animGroup.add(collar);

      const springPin = makeMesh(`hanger_clip_spring_${tag}`, clipSpringGeo, matMetal);
      springPin.rotation.z = -Math.PI * 0.5;
      springPin.position.set(cx, cy - 0.026 * S, cz);
      animGroup.add(springPin);

      for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        const jaw = makeMesh(`hanger_clip_jaw_${tag}_${fTag}`, clipJawGeo, matMetal);
        jaw.position.set(cx, cy - 0.036 * S, cz + sz * 0.011 * S);
        jaw.rotation.x = sz * 0.08;
        animGroup.add(jaw);

        const pad = makeMesh(`hanger_clip_pad_${tag}_${fTag}`, clipPadGeo, matGrip);
        pad.position.set(cx, cy - 0.068 * S, cz + sz * 0.0055 * S);
        animGroup.add(pad);
      }
    }
    clipJawGeo.dispose();
    clipPadGeo.dispose();
    clipCollarGeo.dispose();
    clipSpringGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.hookTopY + 0.06 * S, L.yokeZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pickup_center', animGroup, [0, L.yokeY, L.yokeZ], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_hanger_body',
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
    alignMode: 'locked',
    rigMetrics: {}
  });
}