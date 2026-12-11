// Asset: hanging_wing_silhouette | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted wall-mounted hanging wing silhouette pendant with forged T-bracket, twin chains, layered beveled wings, and backlit central medallion.
export const meta = {
  id: 'hanging_wing_silhouette',
  name: 'Hanging Wing Silhouette',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'ambient_light_source', 'pendulum_sway', 'customizable_colorway'],
  sceneTags: ['hanging', 'wing', 'silhouette', 'lantern', 'ornament', 'wall_decor', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor centered on the forged iron backplate',
    slot_1: 'Center medallion aura mount for ambient VFX or hanging charm accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gilded',
      options: ['obsidian_gilded', 'celestial_ivory', 'crimson_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasHangingCharms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swayAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Gilded Sanctuary Wing',
      values: { colorway: 'obsidian_gilded', accentColor: '', wingSpan: 1.18, hasHangingCharms: true, swayAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tavern Emblem',
      values: { colorway: 'crimson_tavern', accentColor: '', wingSpan: 0.85, hasHangingCharms: false, swayAngle: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Span',
      values: { colorway: 'celestial_ivory', accentColor: '', wingSpan: 1.55, hasHangingCharms: true, swayAngle: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Backlit Wing',
      values: { colorway: 'celestial_ivory', accentColor: '#00E5FF', wingSpan: 1.25, hasHangingCharms: true, swayAngle: -0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Silhouette',
      values: { colorway: 'obsidian_gilded', accentColor: '#FF9E2C', wingSpan: 1.40, hasHangingCharms: false, swayAngle: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wrought_iron_wall_sconce',
    'celestial_hanging_mobile',
    'gilded_tavern_signboard',
    'stained_glass_pendant_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFeatherGeo, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gilded', 'celestial_ivory', 'crimson_tavern'], 'obsidian_gilded');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpan = clamp(options.wingSpan, 0.85, 1.55, 1.18);
  const hasHangingCharms = options.hasHangingCharms !== undefined ? Boolean(options.hasHangingCharms) : true;
  const swayAngle = clamp(options.swayAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wingSpan, hasHangingCharms, swayAngle, nightMode, scale: scaleVal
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
    obsidian_gilded: { primary: '#2F3640', covert: '#5A4332', iron: '#343B44', trim: '#D4A24C', glow: '#FF9E2C' },
    celestial_ivory: { primary: '#ECE5D8', covert: '#C8D4E3', iron: '#4B5563', trim: '#B8C4D0', glow: '#00E5FF' },
    crimson_tavern:  { primary: '#8F2D38', covert: '#6E4726', iron: '#3A322E', trim: '#E0AE4E', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gilded;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = wingSpan * S;
  const halfSpan = spanW * 0.5;
  const wingH = 0.54 * S;
  const wingThick = 0.036 * S;
  const bracketY = 0.78 * S;
  const plateD = 0.028 * S;
  const beamLen = 0.34 * S;
  const hangZ = 0.25 * S;
  const crossbarHalfW = Math.min(halfSpan * 0.58, 0.38 * S);
  const chainHalfX = crossbarHalfW * 0.72;
  const chainLen = 0.22 * S;
  const wingCenterY = -(chainLen + 0.19 * S);
  const rMedallion = 0.115 * S;
  const rCore = 0.052 * S;
  const rLink = 0.020 * S;
  const rLinkTube = 0.0065 * S;
  const L = strictLayout({
    S, spanW, halfSpan, wingH, wingThick, bracketY, plateD, beamLen, hangZ,
    crossbarHalfW, chainHalfX, chainLen, wingCenterY, rMedallion, rCore, rLink, rLinkTube
  });

  const matPrimary = makeMat('mat_wing_primary', 'primary_surface', {
    color: pal.primary,
    roughness: Math.max(0.56, roleProfile.roughnessLadder.primary),
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matCovert = makeMat('mat_wing_covert', 'wood_natural', {
    color: pal.covert,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_bracket_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_wing_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_wing_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gilded;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wing_primary) matByName.mat_wing_primary.color.set(p.primary);
    if (matByName.mat_wing_covert) matByName.mat_wing_covert.color.set(p.covert);
    if (matByName.mat_bracket_iron) matByName.mat_bracket_iron.color.set(p.iron);
    if (matByName.mat_wing_trim) matByName.mat_wing_trim.color.set(p.trim);
    if (matByName.mat_wing_glow) {
      matByName.mat_wing_glow.color.set(gHex);
      setDayEmissive(matByName.mat_wing_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_wing_glow, gHex, 1.45);
    }
  });

  // ---- 1. Forged Wall Bracket & Cantilever T-Bar (Static on animGroup) ----
  const bracketNodes = [];

  const backplatePts = [
    [0, 0.20 * S],
    [0.095 * S, 0.15 * S],
    [0.088 * S, -0.18 * S],
    [0.052 * S, -0.32 * S],
    [0, -0.37 * S],
    [-0.052 * S, -0.32 * S],
    [-0.088 * S, -0.18 * S],
    [-0.095 * S, 0.15 * S]
  ];
  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backplatePts, L.plateD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', backplateGeo, matIron));
  backplateMesh.position.set(0, L.bracketY, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  bracketNodes.push(backplateMesh);
  backplateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [ri, rx, ry] of [
    [1, -0.058 * S, 0.115 * S],
    [2, 0.058 * S, 0.115 * S],
    [3, -0.052 * S, -0.155 * S],
    [4, 0.052 * S, -0.155 * S]
  ]) {
    const rivet = makeMesh(`wall_rivet_${ri}`, rivetGeo, matTrim);
    rivet.position.set(rx, L.bracketY + ry, L.plateD + 0.005 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.5));
  const collarMesh = markNamedPart(makeMesh('bracket_wall_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.bracketY, L.plateD + 0.012 * S);
  animGroup.add(collarMesh);
  bracketNodes.push(collarMesh);
  collarGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.beamLen, 0.010 * S, 2, 2.4));
  const beamMesh = markNamedPart(makeMesh('bracket_cantilever_beam', beamGeo, matIron));
  beamMesh.position.set(0, L.bracketY, L.plateD * 0.5 + L.beamLen * 0.5);
  animGroup.add(beamMesh);
  bracketNodes.push(beamMesh);
  beamGeo.dispose();

  const finialProfile = [
    [0, 0],
    [0.024 * S, 0.004 * S],
    [0.032 * S, 0.024 * S],
    [0.018 * S, 0.046 * S],
    [0.024 * S, 0.064 * S],
    [0.010 * S, 0.084 * S],
    [0, 0.092 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 14));
  const beamTipFinial = markNamedPart(makeMesh('bracket_tip_finial', finialGeo, matTrim));
  beamTipFinial.rotation.x = Math.PI * 0.5;
  beamTipFinial.position.set(0, L.bracketY, L.plateD * 0.5 + L.beamLen - 0.012 * S);
  animGroup.add(beamTipFinial);
  bracketNodes.push(beamTipFinial);

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossbarHalfW * 2, 0.034 * S, 0.034 * S, 0.009 * S, 2, 2.4));
  const crossbarMesh = markNamedPart(makeMesh('bracket_hanger_crossbar', crossbarGeo, matIron));
  crossbarMesh.position.set(0, L.bracketY, L.hangZ);
  animGroup.add(crossbarMesh);
  bracketNodes.push(crossbarMesh);
  crossbarGeo.dispose();

  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTrim);
    endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endCap.position.set(sx * (L.crossbarHalfW - 0.010 * S), L.bracketY, L.hangZ);
    animGroup.add(endCap);
  }
  finialGeo.dispose();

  const lowerScrollPts = [
    [0, L.bracketY - 0.28 * S, L.plateD * 0.5],
    [0, L.bracketY - 0.23 * S, L.hangZ * 0.42],
    [0, L.bracketY - 0.11 * S, L.hangZ * 0.62],
    [0, L.bracketY - 0.012 * S, L.hangZ * 0.88]
  ];
  const lowerScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerScrollPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.016 * S], 18, 8, {
    profile: 'rect', aspect: 1.25, normalHint: [1, 0, 0]
  }));
  const lowerScrollMesh = markNamedPart(makeMesh('bracket_scroll_brace', lowerScrollGeo, matIron));
  animGroup.add(lowerScrollMesh);
  bracketNodes.push(lowerScrollMesh);
  lowerScrollGeo.dispose();

  const upperScrollPts = [
    [0, L.bracketY + 0.13 * S, L.plateD * 0.5],
    [0, L.bracketY + 0.11 * S, L.hangZ * 0.35],
    [0, L.bracketY + 0.045 * S, L.hangZ * 0.58],
    [0, L.bracketY + 0.010 * S, L.hangZ * 0.72]
  ];
  const upperScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperScrollPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.012 * S], 14, 8, {
    profile: 'rect', aspect: 1.15, normalHint: [1, 0, 0]
  }));
  const upperScrollMesh = makeMesh('bracket_upper_scroll', upperScrollGeo, matTrim);
  animGroup.add(upperScrollMesh);
  upperScrollGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `bracket_gusset_${tag}`,
      [sx * 0.068 * S, L.bracketY + 0.095 * S, L.plateD * 0.5],
      [sx * (L.crossbarHalfW * 0.68), L.bracketY, L.hangZ],
      0.010 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    const eyeletGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 8, 14);
    const eyelet = makeMesh(`bracket_eyelet_${tag}`, eyeletGeo, matTrim);
    eyelet.position.set(sx * L.chainHalfX, L.bracketY - 0.022 * S, L.hangZ);
    animGroup.add(eyelet);
    eyeletGeo.dispose();
  }

  // ---- 2. Articulated Pendulum Pivot & Swinging Wing Silhouette ----
  const wingSwingPivot = markNamedPart(mountPivotAtLocal('wing_swing_pivot', animGroup, [0, L.bracketY - 0.032 * S, L.hangZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
  }));
  const wingSwingOffset = makeOffsetGroup(wingSwingPivot, 'wing_swing_offset', {
    rot: [swayAngle * 0.24, 0, swayAngle * 0.08]
  });

  const wingAssemblyNodes = [];

  // Twin forged suspension chains connecting crossbar eyelets to upper wing eyelets
  const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 8, 14);
  const linkCount = 5;
  const linkStep = L.chainLen / (linkCount + 0.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.chainHalfX;
    for (let li = 0; li < linkCount; li++) {
      const linkMesh = makeMesh(`chain_${tag}_link_${li + 1}`, linkGeo, matIron);
      linkMesh.position.set(cx, -(li + 0.65) * linkStep, 0);
      linkMesh.rotation.y = (li % 2 === 0) ? Math.PI * 0.5 : 0;
      wingSwingOffset.add(linkMesh);
      wingAssemblyNodes.push(linkMesh);
    }
    const wingEyelet = makeMesh(`wing_eyelet_${tag}`, linkGeo, matTrim);
    wingEyelet.position.set(cx, -L.chainLen - 0.008 * S, 0);
    wingSwingOffset.add(wingEyelet);
    wingAssemblyNodes.push(wingEyelet);
  }
  linkGeo.dispose();

  // Helper to mirror 2D wing silhouette coordinates cleanly for Left (+X) and Right (-X)
  const buildWingContour = (sgn, spanScale, heightScale) => {
    const wx = L.halfSpan * spanScale;
    const wy = L.wingH * heightScale;
    const raw = [
      [0.04 * S, 0.10 * wy],
      [0.24 * wx, 0.34 * wy],
      [0.54 * wx, 0.48 * wy],
      [0.84 * wx, 0.50 * wy],
      [1.00 * wx, 0.40 * wy],
      [0.92 * wx, 0.22 * wy],
      [0.78 * wx, 0.16 * wy],
      [0.86 * wx, 0.02 * wy],
      [0.70 * wx, -0.08 * wy],
      [0.74 * wx, -0.22 * wy],
      [0.54 * wx, -0.26 * wy],
      [0.56 * wx, -0.40 * wy],
      [0.36 * wx, -0.38 * wy],
      [0.30 * wx, -0.46 * wy],
      [0.14 * wx, -0.32 * wy],
      [0.04 * S, -0.14 * wy]
    ];
    const pts = raw.map(([x, y]) => [sgn * x, y]);
    return sgn > 0 ? pts : pts.reverse();
  };

  const buildCovertContour = (sgn) => {
    const wx = L.halfSpan * 0.66;
    const wy = L.wingH * 0.62;
    const raw = [
      [0.05 * S, 0.12 * wy],
      [0.32 * wx, 0.38 * wy],
      [0.68 * wx, 0.48 * wy],
      [1.00 * wx, 0.34 * wy],
      [0.84 * wx, 0.12 * wy],
      [0.68 * wx, 0.04 * wy],
      [0.72 * wx, -0.12 * wy],
      [0.48 * wx, -0.18 * wy],
      [0.24 * wx, -0.22 * wy],
      [0.05 * S, -0.10 * wy]
    ];
    const pts = raw.map(([x, y]) => [sgn * x, y]);
    return sgn > 0 ? pts : pts.reverse();
  };

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    // Primary beveled wing silhouette plate
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      buildWingContour(sx, 1.0, 1.0),
      L.wingThick,
      0.008 * S,
      { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const wingMesh = markNamedPart(makeMesh(`wing_silhouette_${tag}`, wingGeo, matPrimary));
    wingMesh.position.set(0, L.wingCenterY, 0);
    wingSwingOffset.add(wingMesh);
    wingAssemblyNodes.push(wingMesh);
    wingGeo.dispose();

    // Raised stepped covert relief on both +Z (front) and -Z (back) for 4-view polish
    const covertGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      buildCovertContour(sx),
      0.014 * S,
      0.004 * S,
      { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const sz of [-1, 1]) {
      const covertMesh = makeMesh(`wing_covert_${tag}_${sz > 0 ? 'f' : 'b'}`, covertGeo, matCovert);
      covertMesh.position.set(0, L.wingCenterY + 0.025 * S, sz * (L.wingThick * 0.5 + 0.006 * S));
      wingSwingOffset.add(covertMesh);
      wingAssemblyNodes.push(covertMesh);
    }
    covertGeo.dispose();

    // Sculpted brass leading-edge arch rib
    const archPts = [
      [sx * 0.06 * S, L.wingCenterY + 0.07 * L.wingH, 0],
      [sx * (L.halfSpan * 0.30), L.wingCenterY + 0.37 * L.wingH, 0],
      [sx * (L.halfSpan * 0.62), L.wingCenterY + 0.49 * L.wingH, 0],
      [sx * (L.halfSpan * 0.88), L.wingCenterY + 0.47 * L.wingH, 0],
      [sx * (L.halfSpan * 0.99), L.wingCenterY + 0.39 * L.wingH, 0]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.014 * S, 0.009 * S], 20, 10, {
      profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
    }));
    const archMesh = markNamedPart(makeMesh(`wing_leading_rib_${tag}`, archGeo, matTrim));
    wingSwingOffset.add(archMesh);
    wingAssemblyNodes.push(archMesh);
    archGeo.dispose();

    // Sculpted 3D pinion feather accents fanned along the outer wingtips
    for (const [fi, fFracX, fFracY, fLen, fRoll] of [
      [1, 0.72, 0.14, 0.24 * S, -0.42],
      [2, 0.58, -0.06, 0.22 * S, -0.68],
      [3, 0.42, -0.24, 0.19 * S, -0.96]
    ]) {
      const fGeo = makeFeatherGeo(fLen, 0.056 * S, 0.012 * S, {
        segL: 5, ringPts: 6, droop: 0.016 * S, curveX: sx * 0.012 * S, side: tag, style: 'avian_organic'
      });
      const fMesh = makeMesh(`wing_pinion_${tag}_${fi}`, fGeo, matTrim);
      fMesh.position.set(sx * L.halfSpan * fFracX, L.wingCenterY + L.wingH * fFracY, 0);
      fMesh.rotation.set(0, sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
      fMesh.rotateX(-fRoll);
      wingSwingOffset.add(fMesh);
      wingAssemblyNodes.push(fMesh);
      fGeo.dispose();
    }
  }

  // ---- 3. Central Heraldic Medallion & Backlit Core ----
  const medallionRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rMedallion, 0.024 * S, 10, 24));
  const medallionRim = markNamedPart(makeMesh('wing_medallion_rim', medallionRimGeo, matTrim));
  medallionRim.position.set(0, L.wingCenterY, 0);
  wingSwingOffset.add(medallionRim);
  wingAssemblyNodes.push(medallionRim);
  medallionRimGeo.dispose();

  const medallionBodyProfile = [
    [0, -0.028 * S],
    [L.rMedallion * 0.90, -0.028 * S],
    [L.rMedallion * 0.96, -0.016 * S],
    [L.rMedallion * 0.96, 0.016 * S],
    [L.rMedallion * 0.90, 0.028 * S],
    [0, 0.028 * S]
  ];
  const medallionBodyGeo = makeLatheProfile(medallionBodyProfile, 24);
  const medallionBody = markNamedPart(makeMesh('wing_medallion_housing', medallionBodyGeo, matIron));
  medallionBody.rotation.x = Math.PI * 0.5;
  medallionBody.position.set(0, L.wingCenterY, 0);
  wingSwingOffset.add(medallionBody);
  wingAssemblyNodes.push(medallionBody);
  medallionBodyGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', wingSwingOffset, [0, L.wingCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('wing_core_crystal', coreCrystalGeo, matGlow, false));
  coreCrystal.scale.set(0.86, 1.24, 0.72);
  corePivot.add(coreCrystal);
  wingAssemblyNodes.push(coreCrystal);
  coreCrystalGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rMedallion * 0.62, 0.009 * S, 8, 20);
  const innerRing = makeMesh('wing_core_filigree', innerRingGeo, matTrim);
  corePivot.add(innerRing);
  innerRingGeo.dispose();

  // Circular starburst crest decal mounted cleanly on both front (+Z) and back (-Z) faces
  const matCrestDecal = makeCanvasDecal('mat_wing_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#242A33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F8D47C';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad * 0.25), cy + Math.sin(a) * (rad * 0.25));
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.80), cy + Math.sin(a) * (rad * 0.80));
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });

  const decalDiam = L.rMedallion * 1.62;
  mountSurfaceDecal('medallion_crest_front', medallionBody, matCrestDecal, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: wingSwingOffset
  });
  mountSurfaceDecal('medallion_crest_back', medallionBody, matCrestDecal, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: wingSwingOffset
  });

  // ---- 4. Optional Lower Hanging Feather Charms (Structure Toggle) ----
  if (hasHangingCharms) {
    const charmPts = [
      [0, 0.055 * S],
      [0.026 * S, 0.015 * S],
      [0.018 * S, -0.032 * S],
      [0, -0.072 * S],
      [-0.018 * S, -0.032 * S],
      [-0.026 * S, 0.015 * S]
    ];
    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(charmPts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const beadGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);

    const charmSpecs = [
      ['l', L.halfSpan * 0.34, L.wingCenterY - L.wingH * 0.34, 0.14 * S],
      ['c', 0, L.wingCenterY - L.rMedallion * 0.92, 0.19 * S],
      ['r', -L.halfSpan * 0.34, L.wingCenterY - L.wingH * 0.34, 0.14 * S]
    ];

    for (const [cTag, cx, topY, dropLen] of charmSpecs) {
      const botY = topY - dropLen;
      const rod = makeStrutBetween(
        `charm_rod_${cTag}`,
        [cx, topY, 0],
        [cx, botY + 0.042 * S, 0],
        0.0055 * S,
        matTrim,
        { embed: 0.016 * S, radialSeg: 6, parent: wingSwingOffset }
      );
      wingAssemblyNodes.push(rod);

      const bead = makeMesh(`charm_bead_${cTag}`, beadGeo, matGlow, false);
      bead.position.set(cx, botY + 0.048 * S, 0);
      wingSwingOffset.add(bead);
      wingAssemblyNodes.push(bead);

      const drop = markNamedPart(makeMesh(`charm_feather_${cTag}`, charmGeo, matCovert));
      drop.position.set(cx, botY, 0);
      wingSwingOffset.add(drop);
      wingAssemblyNodes.push(drop);
    }

    charmGeo.dispose();
    beadGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('wall_mount', animGroup, [0, L.bracketY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', wingSwingOffset, [0, L.wingCenterY, 0.045 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(bracketNodes, {
    name: 'col_wall_bracket',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wingAssemblyNodes, {
    name: 'col_wing_silhouette',
    type: 'box',
    parentNode: wingSwingOffset,
    layer: 'prop'
  });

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